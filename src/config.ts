export const ADMIN_SALT = 'tohir-resume-admin-v1'

// SHA-256 of ADMIN_SALT + the admin password. Change this in the admin panel.
export const ADMIN_PASSWORD_HASH =
  'c5a7ebe0b464710aa308422dad4af4c3a59d910536f99116ee23d65af52832ff'

export const REPO_CONFIG_KEY = 'tohir-resume-repo'
export const DRAFT_KEY = 'tohir-resume-draft'
export const SESSION_KEY = 'tohir-resume-session'

// Production uses the serverless function on Netlify or Vercel.
// Set VITE_CONTACT_ENDPOINT in .env.local only if you are testing another endpoint.
export const CONTACT_ENDPOINT =
  (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) || '/api/contact'

export interface RepoConfig {
  owner: string
  repo: string
  branch: string
  path: string
}

export const DEFAULT_REPO_CONFIG: RepoConfig = {
  owner: '',
  repo: '',
  branch: 'main',
  path: 'public/content.json',
}

export const ACCENTS: Record<string, { color: string; soft: string; dark: string }> = {
  ember: { color: '#a9573b', soft: '#f0e3dc', dark: '#7d3d28' },
  forest: { color: '#3f6b58', soft: '#e2ece6', dark: '#2c4d3f' },
  cobalt: { color: '#3f5f9e', soft: '#e3e9f6', dark: '#2c4374' },
  plum: { color: '#7b527e', soft: '#eee3ef', dark: '#5a3a5d' },
  ink: { color: '#3f3f3c', soft: '#eae9e5', dark: '#262624' },
}
