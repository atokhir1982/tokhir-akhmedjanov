import { useEffect, useState } from 'react'
import { BackToTop, Footer, Nav, ScrollProgress } from './components/Layout'
import {
  About,
  Certifications,
  Contact,
  Education,
  Experience,
  Hero,
  Languages,
  Marquee,
  Projects,
  Publications,
  References,
  Skills,
} from './components/Sections'
import { loadSiteContent } from './content'
import { useLocalizedContent } from './contentI18n'
import { useI18n } from './i18n'
import { applyAccent, useTheme } from './theme'
import type { Content } from './types'

export default function SiteApp() {
  const [rawContent, setRawContent] = useState<Content | null>(null)
  const [error, setError] = useState<string | null>(null)
  const { t } = useI18n()
  const { mode } = useTheme()
  const content = useLocalizedContent(rawContent)

  useEffect(() => {
    loadSiteContent()
      .then(setRawContent)
      .catch((cause: unknown) => setError(cause instanceof Error ? cause.message : 'Unknown error'))
  }, [])

  useEffect(() => {
    if (!content) return
    applyAccent(content.theme.accent, mode)
    document.documentElement.dataset.grain = content.theme.showGrain ? 'true' : 'false'
    document.title = `${content.site.name} — ${content.site.role}`
  }, [content, mode])

  useEffect(() => {
    if (!content) return
    const hash = window.location.hash.slice(1)
    if (!hash) return
    const timer = window.setTimeout(() => {
      document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' })
    }, 120)
    return () => window.clearTimeout(timer)
  }, [content])

  if (error) {
    return (
      <div className="app-error">
        <h1>{t('Content could not be loaded')}</h1>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>{t('Try again')}</button>
      </div>
    )
  }

  if (!content) {
    return (
      <div className="app-loading">
        <span className="loading-mark">TA</span>
      </div>
    )
  }

  return (
    <>
      <ScrollProgress />
      <Nav content={content} />
      <main>
        {content.sectionOrder.map((id) => renderSection(id, content))}
      </main>
      <Footer content={content} />
      <BackToTop />
    </>
  )
}

function renderSection(id: string, content: Content) {
  if (content.sectionVisibility[id] === false) return null

  switch (id) {
    case 'hero':
      return <Hero content={content} key="hero" />
    case 'about':
      return (
        <div key="about">
          <Marquee content={content} />
          <About content={content} />
        </div>
      )
    case 'experience':
      return <Experience content={content} key="experience" />
    case 'projects':
      return <Projects content={content} key="projects" />
    case 'skills':
      return <Skills content={content} key="skills" />
    case 'education':
      return <Education content={content} key="education" />
    case 'certifications':
      return <Certifications content={content} key="certifications" />
    case 'publications':
      return <Publications content={content} key="publications" />
    case 'languages':
      return <Languages content={content} key="languages" />
    case 'references':
      return <References content={content} key="references" />
    case 'contact':
      return <Contact content={content} key="contact" />
    default:
      return null
  }
}

