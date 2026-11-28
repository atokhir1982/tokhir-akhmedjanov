import { useState, type ChangeEvent, type FormEvent } from 'react'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  Check,
  Copy,
  Download,
  Globe,
  GraduationCap,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Quote,
  Send,
} from 'lucide-react'
import { CONTACT_ENDPOINT } from '../config'
import { useI18n } from '../i18n'
import { Reveal, SectionHeading } from './Layout'
import type {
  CertificateItem,
  Content,
  EducationItem,
  ExperienceItem,
  LanguageItem,
  ProjectItem,
  PublicationItem,
  ReferenceItem,
  SkillGroup,
} from '../types'

export function Hero({ content }: { content: Content }) {
  const { hero, site } = content
  const { t } = useI18n()
  return (
    <section id="hero" className="hero">
      <div className="shell hero-grid">
        <Reveal className="hero-copy" delay={40}>
          <div className="hero-eyebrow">
            <span className="pulse-dot" />
            {hero.availability}
          </div>
          <p className="hero-kicker">{hero.eyebrow}</p>
          <h1 className="hero-title">
            {hero.headline} <em>{hero.accent}</em> {hero.tail}
          </h1>
          <p className="hero-description">{hero.description}</p>
          <div className="hero-actions">
            <a className="btn btn--dark" href={hero.primaryCtaHref}>
              {hero.primaryCtaLabel} <ArrowRight size={17} />
            </a>
            {site.cvUrl ? (
              <a
                className="btn btn--outline"
                href={site.cvUrl}
                download={`${site.name.replace(/\s+/g, '-')}-CV.pdf`}
                target="_blank"
                rel="noreferrer"
              >
                {t('Download CV')} <Download size={16} />
              </a>
            ) : (
              <a className="btn btn--outline" href={hero.secondaryCtaHref}>
                {hero.secondaryCtaLabel} <ArrowUpRight size={16} />
              </a>
            )}
          </div>
          <div className="hero-socials">
            <span className="hero-socials-label">{t('Find me on')}</span>
            {hero.socials.map((social) => (
              <a key={social.label} href={social.url} target="_blank" rel="noreferrer">
                {social.label} <ArrowUpRight size={12} />
              </a>
            ))}
          </div>
        </Reveal>

        <Reveal className="hero-visual" delay={180}>
          <div className="portrait-frame">
            <div className="portrait-inner">
              {hero.portrait ? (
                <img src={hero.portrait} alt={hero.portraitAlt} />
              ) : (
                <div className="portrait-placeholder" aria-label={hero.portraitAlt}>
                  <span className="portrait-ring" />
                  <span className="portrait-monogram">{site.initials}</span>
                  <span className="portrait-caption">Portrait</span>
                </div>
              )}
            </div>
            <div className="portrait-index">01 / {new Date().getFullYear()}</div>
          </div>
          <div className="floating-card floating-card--top">
            <span className="floating-icon"><GraduationCap size={18} /></span>
            <div>
              <strong>17+</strong>
              <small>{t('in digital education')}</small>
            </div>
          </div>
          <div className="floating-card floating-card--bottom">
            <span className="floating-icon floating-icon--alt"><Award size={18} /></span>
            <div>
              <strong>WCAG 2.1</strong>
              <small>{t('accessible by design')}</small>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="shell">
        <Reveal className="hero-stats" delay={260}>
          {hero.stats.map((stat) => (
            <div className="hero-stat" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
      <a className="scroll-cue" href="#about">
        <span>{t('Scroll to explore')}</span>
        <ArrowDown size={15} />
      </a>
    </section>
  )
}

export function Marquee({ content }: { content: Content }) {
  const { t } = useI18n()
  const words = [
    t('Instructional design'),
    'H5P',
    'Moodle',
    'SCORM',
    t('Accessibility'),
    t('Learning experience'),
    'iSpring Suite',
    t('Blended learning'),
  ]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div className="marquee-group" key={copy}>
            {words.map((word) => (
              <span key={word}>
                {word} <i>✳</i>
              </span>
            ))}
          </div>
        ))}
      </div>
      <span className="sr-only">{content.site.role}</span>
    </div>
  )
}

export function About({ content }: { content: Content }) {
  const { about } = content
  const { t } = useI18n()
  return (
    <section id="about" className="section section--about">
      <div className="shell">
        <SectionHeading eyebrow={about.eyebrow} title={about.heading} number="01" />
        <div className="about-grid">
          <Reveal className="about-copy">
            <p className="about-lead">{about.lead}</p>
            {about.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            {about.quote && (
              <blockquote className="about-quote">
                <Quote size={22} />
                <p>{about.quote}</p>
              </blockquote>
            )}
          </Reveal>
          <Reveal className="about-aside" delay={120}>
            <div className="glance-card">
              <div className="glance-title">{t('At a glance')}</div>
              {about.facts.map((fact) => (
                <div className="glance-row" key={fact.label}>
                  <span>{fact.value}</span>
                  <strong>{fact.label}</strong>
                </div>
              ))}
            </div>
            <div className="signature-card">
              <span className="signature-mark">{content.site.initials}</span>
              <div>
                <strong>{content.site.name}</strong>
                <small>{content.site.role}</small>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Experience({ content }: { content: Content }) {
  const [expanded, setExpanded] = useState(false)
  const { t } = useI18n()
  const items = expanded ? content.experience : content.experience.slice(0, 4)
  return (
    <section id="experience" className="section section--experience">
      <div className="shell">
        <SectionHeading
          eyebrow={t("Where I've worked")}
          title={t('A career built around learning.')}
          number="02"
          description={t('From national programmes to enterprise platforms — always close to the learner.')}
        />
        <div className="timeline">
          {items.map((item, index) => (
            <TimelineRow item={item} index={index} key={`${item.role}-${item.company}`} />
          ))}
        </div>
        {content.experience.length > 4 && (
          <button className="show-more" onClick={() => setExpanded((value) => !value)}>
            {expanded
              ? t('Show fewer roles')
              : t('View all {n} roles', { n: content.experience.length })}
            <ArrowDown size={16} className={expanded ? 'rotate' : ''} />
          </button>
        )}
      </div>
    </section>
  )
}

function TimelineRow({ item, index }: { item: ExperienceItem; index: number }) {
  const { t } = useI18n()
  return (
    <Reveal className="timeline-row" delay={Math.min(index * 60, 240)}>
      <div className="timeline-rail">
        <span className="timeline-dot" />
        <span className="timeline-line" />
      </div>
      <div className="timeline-period">
        <span>{item.period}</span>
        {item.current && <em className="current-badge">{t('Current')}</em>}
      </div>
      <div className="timeline-body">
        <div className="timeline-heading">
          <h3>{item.role}</h3>
          <span className="timeline-company">{item.company}</span>
          <span className="timeline-location"><MapPin size={12} /> {item.location}</span>
        </div>
        {item.summary && <p className="timeline-summary">{item.summary}</p>}
        {item.highlights.length > 0 && (
          <ul className="timeline-highlights">
            {item.highlights.map((highlight, i) => (
              <li key={i}>{highlight}</li>
            ))}
          </ul>
        )}
        {item.tags.length > 0 && (
          <div className="tag-row">
            {item.tags.map((tag) => (
              <span className="tag" key={tag}>{tag}</span>
            ))}
          </div>
        )}
      </div>
    </Reveal>
  )
}

export function Projects({ content }: { content: Content }) {
  const { t } = useI18n()
  return (
    <section id="projects" className="section section--projects">
      <div className="shell">
        <SectionHeading
          eyebrow={t('Selected work')}
          title={t('Ideas made tangible.')}
          number="03"
          description={t('A few projects that capture the range of what I do — platforms, programmes and research.')}
        />
        <div className="project-grid">
          {content.projects.map((project, index) => (
            <ProjectCard project={project} index={index} key={project.title} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, index }: { project: ProjectItem; index: number }) {
  const { t } = useI18n()
  const Wrapper = project.link ? 'a' : 'div'
  return (
    <Reveal delay={Math.min(index * 70, 280)}>
      <Wrapper
        {...(project.link ? { href: project.link, target: '_blank', rel: 'noreferrer' } : {})}
        className="project-card"
      >
        <div className={`project-art project-art--${index % 6}`}>
          {project.image ? (
            <img src={project.image} alt={project.title} />
          ) : (
            <span className="project-art-mark">{String(index + 1).padStart(2, '0')}</span>
          )}
          <span className="project-metric">{project.metric}</span>
        </div>
        <div className="project-body">
          <div className="project-meta">
            <span>{project.category}</span>
            <span>{project.year}</span>
          </div>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <div className="tag-row">
            {project.tags.map((tag) => (
              <span className="tag tag--light" key={tag}>{tag}</span>
            ))}
          </div>
          {project.link && <span className="project-link">{t('View project')} <ArrowUpRight size={15} /></span>}
        </div>
      </Wrapper>
    </Reveal>
  )
}

export function Skills({ content }: { content: Content }) {
  const { t } = useI18n()
  return (
    <section id="skills" className="section section--skills">
      <div className="shell">
        <SectionHeading
          eyebrow={t('Toolkit')}
          title={t('The craft behind the work.')}
          number="04"
          description={t('A blend of technical fluency, pedagogical judgement and genuine collaboration.')}
        />
        <div className="skills-grid">
          {content.skills.map((group, index) => (
            <SkillCard group={group} index={index} key={group.title} />
          ))}
        </div>
      </div>
    </section>
  )
}

function SkillCard({ group, index }: { group: SkillGroup; index: number }) {
  return (
    <Reveal delay={Math.min(index * 80, 240)}>
      <div className="skill-card">
        <div className="skill-card-head">
          <span className="skill-card-index">0{index + 1}</span>
          <div>
            <h3>{group.title}</h3>
            <p>{group.note}</p>
          </div>
        </div>
        <div className="skill-list">
          {group.items.map((item) => (
            <div className="skill-row" key={item.name}>
              <div className="skill-row-label">
                <span>{item.name}</span>
                <span>{item.level}%</span>
              </div>
              <div className="skill-bar">
                <span style={{ width: `${Math.max(0, Math.min(100, item.level))}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  )
}

export function Education({ content }: { content: Content }) {
  const { t } = useI18n()
  return (
    <section id="education" className="section section--education">
      <div className="shell">
        <SectionHeading eyebrow={t('Foundation')} title={t('Education & training.')} number="05" />
        <div className="education-grid">
          {content.education.map((item, index) => (
            <EducationCard item={item} index={index} key={item.degree} />
          ))}
        </div>
      </div>
    </section>
  )
}

function EducationCard({ item, index }: { item: EducationItem; index: number }) {
  return (
    <Reveal delay={index * 80}>
      <div className="education-card">
        <span className="education-icon"><GraduationCap size={20} /></span>
        <div className="education-period">{item.period}</div>
        <h3>{item.degree}</h3>
        <strong>{item.school}</strong>
        <p>{item.detail}</p>
        <span className="education-location"><MapPin size={12} /> {item.location}</span>
      </div>
    </Reveal>
  )
}

export function Certifications({ content }: { content: Content }) {
  const { t } = useI18n()
  return (
    <section id="certifications" className="section section--certs">
      <div className="shell">
        <SectionHeading
          eyebrow={t('Continuous learning')}
          title={t('Certificates & professional development.')}
          number="06"
        />
        <div className="cert-grid">
          {content.certifications.map((item, index) => (
            <CertRow item={item} index={index} key={item.title} />
          ))}
        </div>
      </div>
    </section>
  )
}

function CertRow({ item, index }: { item: CertificateItem; index: number }) {
  return (
    <Reveal delay={Math.min(index * 40, 200)}>
      <div className="cert-row">
        <span className="cert-year">{item.year}</span>
        <div>
          <h3>{item.title}</h3>
          <p>{item.issuer}</p>
        </div>
        {item.link ? (
          <a href={item.link} target="_blank" rel="noreferrer" aria-label={`Open ${item.title}`}>
            <ArrowUpRight size={17} />
          </a>
        ) : (
          <Award size={17} className="cert-icon" />
        )}
      </div>
    </Reveal>
  )
}

export function Publications({ content }: { content: Content }) {
  const { t } = useI18n()
  return (
    <section id="publications" className="section section--publications">
      <div className="shell">
        <SectionHeading eyebrow={t('Research')} title={t('Published & presented.')} number="07" />
        <div className="publication-list">
          {content.publications.map((item, index) => (
            <PublicationRow item={item} index={index} key={`${item.title}-${item.venue}-${item.year}`} />
          ))}
        </div>
      </div>
    </section>
  )
}

function PublicationRow({ item, index }: { item: PublicationItem; index: number }) {
  return (
    <Reveal delay={index * 80}>
      <div className="publication-row">
        <BookOpen size={19} />
        <div>
          <h3>{item.title}</h3>
          <p>{item.venue}</p>
        </div>
        <span>{item.year}</span>
      </div>
    </Reveal>
  )
}

export function Languages({ content }: { content: Content }) {
  const { t } = useI18n()
  return (
    <section id="languages" className="section section--languages">
      <div className="shell">
        <SectionHeading eyebrow={t('Communication')} title={t('Languages I work in.')} number="08" />
        <div className="language-grid">
          {content.languages.map((item, index) => (
            <LanguageCard item={item} index={index} key={item.name} />
          ))}
        </div>
      </div>
    </section>
  )
}

function LanguageCard({ item, index }: { item: LanguageItem; index: number }) {
  return (
    <Reveal delay={index * 90}>
      <div className="language-card">
        <Globe size={20} />
        <h3>{item.name}</h3>
        <strong>{item.level}</strong>
        <span>{item.detail}</span>
      </div>
    </Reveal>
  )
}

export function References({ content }: { content: Content }) {
  const { t } = useI18n()
  return (
    <section id="references" className="section section--references">
      <div className="shell">
        <SectionHeading eyebrow={t('Kind words, on request')} title={t('References.')} number="09" />
        <div className="reference-grid">
          {content.references.map((item, index) => (
            <ReferenceCard item={item} index={index} key={item.name} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ReferenceCard({ item, index }: { item: ReferenceItem; index: number }) {
  return (
    <Reveal delay={index * 100}>
      <div className="reference-card">
        <div className="reference-top">
          <span className="reference-avatar">{item.name.split(' ').map((part) => part[0]).slice(0, 2).join('')}</span>
          <span className="reference-index">0{index + 1}</span>
        </div>
        <h3>{item.name}</h3>
        <p>{item.role}</p>
        <div className="reference-contacts">
          <a href={`mailto:${item.email}`}><Mail size={14} /> {item.email}</a>
          <a href={`tel:${item.phone.replace(/\s/g, '')}`}><Phone size={14} /> {item.phone}</a>
        </div>
      </div>
    </Reveal>
  )
}

export function Contact({ content }: { content: Content }) {
  const [copied, setCopied] = useState(false)
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', phone: '', message: '', website: '' })
  const { contact } = content
  const { t, lang } = useI18n()

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const update = (key: keyof typeof form) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((current) => ({ ...current, [key]: event.target.value }))
    setError('')
  }

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSending(true)
    setError('')

    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 12_000)

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          ...form,
          language: lang,
          page: window.location.href,
          telegramConfig: content.contact.telegramConfig,
        }),
        signal: controller.signal,
      })
      const result = await response
        .json()
        .catch(() => ({ ok: false, error: t('Telegram delivery is not configured yet.') }))

      if (!response.ok || !result.ok) {
        setError(result.error || t('Please try again in a moment.'))
        return
      }

      setSent(true)
      setForm({ name: '', phone: '', message: '', website: '' })
    } catch {
      setError(t('Please try again in a moment.'))
    } finally {
      window.clearTimeout(timeout)
      setSending(false)
    }
  }

  return (
    <section id="contact" className="section section--contact">
      <div className="shell">
        <Reveal>
          <div className="contact-panel">
            <div className="contact-panel-glow" />
            <div className="contact-top">
              <span className="eyebrow eyebrow--light">{contact.eyebrow}</span>
              <span className="contact-number">10</span>
            </div>
            <h2>{contact.heading} <em>{contact.accent}</em></h2>
            <p className="contact-description">{contact.description}</p>
            <div className="contact-actions">
              <a className="btn btn--light" href={`mailto:${contact.email}`}>
                {contact.ctaLabel} <ArrowUpRight size={17} />
              </a>
              <button className="btn btn--ghost" onClick={copyEmail}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? t('Copied') : t('Copy email')}
              </button>
            </div>
            <div className="contact-details">
              <div>
                <span>{t('Email')}</span>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </div>
              <div>
                <span>{t('Phone')}</span>
                <a href={`tel:${contact.phone.replace(/\s/g, '')}`}>{contact.phone}</a>
              </div>
              <div>
                <span>{t('Location')}</span>
                <strong>{contact.location}</strong>
              </div>
            </div>

            <div className="contact-form-wrap">
              <div className="contact-form-head">
                <span className="eyebrow eyebrow--light">{t('Send message')}</span>
                <p>{t('Your message will go straight to Telegram.')}</p>
              </div>

              {sent ? (
                <div className="contact-sent" role="status">
                  <Check size={22} />
                  <div>
                    <strong>{t('Message sent')}</strong>
                    <span>{t('Your message will go straight to Telegram.')}</span>
                  </div>
                  <button type="button" onClick={() => setSent(false)}>
                    {t('Send another message')}
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={submit}>
                  <div className="contact-field">
                    <label htmlFor="contact-name">{t('Your name')}</label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      minLength={2}
                      maxLength={100}
                      placeholder={t('Your name')}
                      value={form.name}
                      onChange={update('name')}
                    />
                  </div>
                  <div className="contact-field">
                    <label htmlFor="contact-phone">{t('Phone number')}</label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      minLength={7}
                      maxLength={50}
                      placeholder="+998 90 123 45 67"
                      value={form.phone}
                      onChange={update('phone')}
                    />
                  </div>
                  <div className="contact-field contact-field--wide">
                    <label htmlFor="contact-message">{t('Your message')}</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      required
                      minLength={5}
                      maxLength={3000}
                      rows={4}
                      placeholder={t('Your message')}
                      value={form.message}
                      onChange={update('message')}
                    />
                  </div>
                  <div className="contact-honeypot" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={update('website')}
                    />
                  </div>
                  <div className="contact-form-foot">
                    {error && <span className="contact-form-error" role="alert">{error}</span>}
                    <button className="btn btn--light" type="submit" disabled={sending}>
                      {sending ? <Loader2 size={16} className="spin" /> : <Send size={16} />}
                      {sending ? t('Sending') : t('Send message')}
                    </button>
                  </div>
                </form>
              )}
            </div>

            <div className="contact-socials">
              {contact.socials.map((social) => (
                <a key={social.label} href={social.url} target="_blank" rel="noreferrer">
                  {social.label} <ArrowUpRight size={13} />
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
