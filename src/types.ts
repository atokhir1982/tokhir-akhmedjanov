export type AccentPreset = 'ember' | 'forest' | 'cobalt' | 'plum' | 'ink'

export interface LinkItem {
  label: string
  url: string
}

export interface StatItem {
  value: string
  label: string
}

export interface SiteSettings {
  name: string
  initials: string
  role: string
  email: string
  phone: string
  location: string
  cvUrl: string
  footerNote: string
}

export interface HeroContent {
  eyebrow: string
  headline: string
  accent: string
  tail: string
  description: string
  primaryCtaLabel: string
  primaryCtaHref: string
  secondaryCtaLabel: string
  secondaryCtaHref: string
  portrait: string
  portraitAlt: string
  availability: string
  stats: StatItem[]
  socials: LinkItem[]
}

export interface AboutContent {
  eyebrow: string
  heading: string
  lead: string
  paragraphs: string[]
  facts: StatItem[]
  quote: string
}

export interface ExperienceItem {
  role: string
  company: string
  location: string
  period: string
  summary: string
  highlights: string[]
  tags: string[]
  current?: boolean
}

export interface ProjectItem {
  title: string
  category: string
  year: string
  description: string
  tags: string[]
  link: string
  image: string
  metric: string
}

export interface SkillItem {
  name: string
  level: number
}

export interface SkillGroup {
  title: string
  note: string
  items: SkillItem[]
}

export interface EducationItem {
  degree: string
  school: string
  location: string
  period: string
  detail: string
}

export interface CertificateItem {
  title: string
  issuer: string
  year: string
  link: string
}

export interface PublicationItem {
  title: string
  venue: string
  year: string
  link: string
}

export interface LanguageItem {
  name: string
  level: string
  detail: string
}

export interface ReferenceItem {
  name: string
  role: string
  phone: string
  email: string
}

export interface TelegramConfig {
  botToken: string
  chatId: string
}

export interface ContactContent {
  eyebrow: string
  heading: string
  accent: string
  description: string
  email: string
  phone: string
  location: string
  ctaLabel: string
  socials: LinkItem[]
  telegramConfig?: TelegramConfig
}

export interface ThemeSettings {
  accent: AccentPreset
  showGrain: boolean
}

export interface Content {
  version: number
  site: SiteSettings
  hero: HeroContent
  about: AboutContent
  experience: ExperienceItem[]
  projects: ProjectItem[]
  skills: SkillGroup[]
  education: EducationItem[]
  certifications: CertificateItem[]
  publications: PublicationItem[]
  languages: LanguageItem[]
  references: ReferenceItem[]
  contact: ContactContent
  theme: ThemeSettings
  sectionOrder: string[]
  sectionVisibility: Record<string, boolean>
}

export const SECTION_LABELS: Record<string, string> = {
  hero: 'Hero',
  about: 'About',
  experience: 'Experience',
  projects: 'Selected work',
  skills: 'Skills',
  education: 'Education',
  certifications: 'Certifications',
  publications: 'Publications',
  languages: 'Languages',
  references: 'References',
  contact: 'Contact',
}
