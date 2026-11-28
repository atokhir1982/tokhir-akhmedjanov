import { DRAFT_KEY } from './config'
import type { Content } from './types'

export function getDraft(): Content | null {
  try {
    const raw = localStorage.getItem(DRAFT_KEY)
    return raw ? (JSON.parse(raw) as Content) : null
  } catch {
    return null
  }
}

export function saveDraft(content: Content) {
  localStorage.setItem(DRAFT_KEY, JSON.stringify(content))
}

export function clearDraft() {
  localStorage.removeItem(DRAFT_KEY)
}

export async function fetchPublishedContent(): Promise<Content> {
  const response = await fetch(`${import.meta.env.BASE_URL}content.json?t=${Date.now()}`)
  if (!response.ok) throw new Error(`Could not load content.json (${response.status})`)
  const data = (await response.json()) as Content
  if (!data || !data.site || !Array.isArray(data.sectionOrder)) {
    throw new Error('content.json has an unexpected shape')
  }
  return data
}

export async function loadSiteContent(): Promise<Content> {
  const previewing = new URLSearchParams(window.location.search).get('preview') === '1'
  const draft = previewing ? getDraft() : null
  if (draft) return draft
  return fetchPublishedContent()
}
