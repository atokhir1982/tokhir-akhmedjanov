import { useEffect, useState, type ReactNode } from 'react'
import { ArrowUp, ArrowUpRight, Menu, X } from 'lucide-react'
import { LanguageSwitcher, useI18n } from '../i18n'
import { ThemeToggle } from '../theme'
import type { Content } from '../types'

export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const [ref, setRef] = useState<HTMLDivElement | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!ref) return
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
    )
    observer.observe(ref)
    return () => observer.disconnect()
  }, [ref])

  return (
    <div
      ref={setRef}
      className={`reveal ${visible ? 'reveal--visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  return <div className="scroll-progress" style={{ width: `${progress}%` }} />
}

export function BackToTop() {
  const [visible, setVisible] = useState(false)
  const { t } = useI18n()

  useEffect(() => {
    const update = () => setVisible(window.scrollY > 420)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  return (
    <button
      type="button"
      className={`back-to-top-float ${visible ? 'back-to-top-float--visible' : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label={t('Back to top')}
      title={t('Back to top')}
    >
      <ArrowUp size={18} />
    </button>
  )
}

export function Nav({ content }: { content: Content }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { t } = useI18n()

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 24)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])

  const links = content.sectionOrder.filter(
    (id) => id !== 'hero' && id !== 'contact' && content.sectionVisibility[id] !== false,
  )

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="nav-inner shell">
        <a className="brand" href="#hero">
          <span className="brand-mark">{content.site.initials}</span>
          <span className="brand-text">
            <strong>{content.site.name}</strong>
            <small>{content.site.role}</small>
          </span>
        </a>

        <nav className={`nav-links ${open ? 'nav-links--open' : ''}`} aria-label="Main navigation">
          {links.map((id) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {labelFor(id, t)}
            </a>
          ))}
          <a className="nav-link-mobile" href="#contact" onClick={() => setOpen(false)}>
            {t('Contact')}
          </a>
          <div className="nav-links-controls">
            <LanguageSwitcher className="lang-switch--nav" />
            <ThemeToggle className="theme-toggle--nav" />
          </div>
        </nav>

        <div className="nav-actions">
          <span className="nav-availability">
            <span className="pulse-dot" /> {t('Available')}
          </span>
          <div className="nav-desktop-controls">
            <LanguageSwitcher className="lang-switch--nav" />
            <ThemeToggle className="theme-toggle--nav" />
          </div>
          <a className="btn btn--dark btn--small" href="#contact">
            {t("Let's talk")} <ArrowUpRight size={15} />
          </a>
          <button
            className="nav-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  )
}

function labelFor(id: string, t: (key: string) => string) {
  const labels: Record<string, string> = {
    about: 'About',
    experience: 'Experience',
    projects: 'Work',
    skills: 'Skills',
    education: 'Education',
    certifications: 'Certificates',
    publications: 'Research',
    languages: 'Languages',
    references: 'References',
  }
  return labels[id] ? t(labels[id]) : id
}

export function SectionHeading({
  eyebrow,
  title,
  number,
  description,
}: {
  eyebrow: string
  title: string
  number: string
  description?: string
}) {
  return (
    <div className="section-heading">
      <div className="section-heading-top">
        <span className="eyebrow">{eyebrow}</span>
        <span className="section-number">{number}</span>
      </div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  )
}

export function Footer({ content }: { content: Content }) {
  const { t } = useI18n()
  return (
    <footer className="footer">
      <div className="shell footer-inner">
        <div>
          <a className="brand brand--footer" href="#hero">
            <span className="brand-mark">{content.site.initials}</span>
            <span className="brand-text">
              <strong>{content.site.name}</strong>
              <small>{content.site.role}</small>
            </span>
          </a>
          <p className="footer-note">{content.site.footerNote}</p>
        </div>
        <div className="footer-links">
          <a href={`mailto:${content.site.email}`}>{content.site.email}</a>
          {content.hero.socials.map((social) => (
            <a key={social.label} href={social.url} target="_blank" rel="noreferrer">
              {social.label} <ArrowUpRight size={13} />
            </a>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {content.site.name}</span>
          <a href="#hero" className="back-to-top">
            {t('Back to top')} <ArrowUp size={14} />
          </a>
          <a href="/admin" className="admin-link">
            Admin
          </a>
        </div>
      </div>
    </footer>
  )
}
