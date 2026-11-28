import {
  DEFAULT_REPO_CONFIG,
  REPO_CONFIG_KEY,
  type RepoConfig,
} from '../config'

const API = 'https://api.github.com'

export function getRepoConfig(): RepoConfig {
  try {
    const raw = localStorage.getItem(REPO_CONFIG_KEY)
    if (!raw) return { ...DEFAULT_REPO_CONFIG }
    return { ...DEFAULT_REPO_CONFIG, ...JSON.parse(raw) }
  } catch {
    return { ...DEFAULT_REPO_CONFIG }
  }
}

export function saveRepoConfig(config: RepoConfig) {
  localStorage.setItem(REPO_CONFIG_KEY, JSON.stringify(config))
}

function headers(token: string): HeadersInit {
  return {
    Authorization: `Bearer ${token}`,
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'Content-Type': 'application/json',
  }
}

function assertResponse(response: Response, context: string) {
  if (response.ok) return
  if (response.status === 401) {
    throw new Error(`${context}: GitHub rejected the token (401). Check that it is valid and not expired.`)
  }
  if (response.status === 403) {
    throw new Error(`${context}: Access forbidden (403). Check the token's repository permissions and rate limit.`)
  }
  if (response.status === 404) {
    throw new Error(`${context}: Repository or file not found (404). Check owner, repo and branch.`)
  }
  if (response.status === 409) {
    throw new Error(`${context}: Conflict (409). The file changed — reload the published version and try again.`)
  }
  throw new Error(`${context}: GitHub returned ${response.status} ${response.statusText}`)
}

export async function verifyToken(token: string): Promise<{ login: string }> {
  const response = await fetch(`${API}/user`, { headers: headers(token) })
  assertResponse(response, 'Token check')
  const data = (await response.json()) as { login: string }
  return { login: data.login }
}

export async function readFile(
  token: string,
  config: RepoConfig,
): Promise<{ text: string; sha: string }> {
  const path = encodeURIComponent(config.path)
  const response = await fetch(
    `${API}/repos/${config.owner}/${config.repo}/contents/${path}?ref=${encodeURIComponent(config.branch)}`,
    { headers: headers(token) },
  )
  assertResponse(response, 'Reading content')
  const data = (await response.json()) as { content: string; sha: string; encoding: string }
  if (data.encoding !== 'base64') throw new Error('Unexpected GitHub content encoding')
  const bytes = base64ToBytes(data.content.replace(/\s/g, ''))
  return { text: new TextDecoder().decode(bytes), sha: data.sha }
}

export async function writeFile(
  token: string,
  config: RepoConfig,
  text: string,
  message: string,
  sha?: string,
): Promise<void> {
  const response = await fetch(
    `${API}/repos/${config.owner}/${config.repo}/contents/${encodeURIComponent(config.path)}`,
    {
      method: 'PUT',
      headers: headers(token),
      body: JSON.stringify({
        message,
        content: bytesToBase64(new TextEncoder().encode(text)),
        branch: config.branch,
        ...(sha ? { sha } : {}),
      }),
    },
  )
  assertResponse(response, 'Publishing content')
}

// GitHub returns 409 when the file SHA changed between reading and writing.
// Re-read the current SHA and retry instead of failing the publish attempt.
export async function writeFileWithRetry(
  token: string,
  config: RepoConfig,
  text: string,
  message: string,
  attempts = 3,
): Promise<void> {
  let lastError: unknown
  for (let attempt = 0; attempt < attempts; attempt += 1) {
    try {
      const current = await readFile(token, config)
      await writeFile(token, config, text, message, current.sha)
      return
    } catch (cause) {
      lastError = cause
      if (!(cause instanceof Error) || !cause.message.includes('Conflict (409)')) throw cause
      if (attempt < attempts - 1) {
        await new Promise((resolve) => setTimeout(resolve, 250 * (attempt + 1)))
      }
    }
  }
  throw lastError
}

export async function uploadImage(
  token: string,
  config: RepoConfig,
  file: File,
): Promise<string> {
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, '-').toLowerCase()
  const uniqueName = `${Date.now()}-${safeName}`
  const path = `public/images/${uniqueName}`
  const bytes = new Uint8Array(await file.arrayBuffer())
  const response = await fetch(
    `${API}/repos/${config.owner}/${config.repo}/contents/${path}`,
    {
      method: 'PUT',
      headers: headers(token),
      body: JSON.stringify({
        message: `Add image ${uniqueName} from resume admin`,
        content: bytesToBase64(bytes),
        branch: config.branch,
      }),
    },
  )
  assertResponse(response, 'Uploading image')
  return `https://raw.githubusercontent.com/${config.owner}/${config.repo}/${config.branch}/public/images/${uniqueName}`
}

function base64ToBytes(base64: string): Uint8Array {
  const binary = atob(base64)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i)
  return bytes
}

function bytesToBase64(bytes: Uint8Array): string {
  let binary = ''
  const chunk = 8192
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk))
  }
  return btoa(binary)
}
