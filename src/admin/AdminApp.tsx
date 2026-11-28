import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Award,
  BookOpen,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  ClipboardCheck,
  CloudUpload,
  Download,
  ExternalLink,
  Eye,
  FileJson,
  Gauge,
  Globe2,
  Image as ImageIcon,
  Languages,
  LayoutDashboard,
  LogOut,
  Mail,
  Palette,
  RefreshCw,
  Save,
  Settings2,
  Sparkles,
  UserRound,
  Users,
} from 'lucide-react'
import {
  ADMIN_PASSWORD_HASH,
  ADMIN_SALT,
  SESSION_KEY,
  type RepoConfig,
} from '../config'
import { clearDraft, fetchPublishedContent, getDraft, saveDraft } from '../content'
import { LanguageSwitcher, useI18n } from '../i18n'
import { ThemeToggle } from '../theme'
import { SECTION_LABELS, type Content, type TelegramConfig } from '../types'
import { encryptTelegramValue } from './telegramCrypto'
import { Field, ObjectList, type FieldSpec, type Uploader } from './Fields'
import {
  getRepoConfig,
  readFile,
  saveRepoConfig,
  uploadImage,
  verifyToken,
  writeFile,
} from './github'

type AnyRow = Record<string, unknown>

interface Session {
  token: string
  user?: string
}

const NAV_GROUPS: { label: string; items: { id: string; label: string; icon: typeof Gauge }[] }[] = [
  {
    label: 'Workspace',
    items: [
      { id: 'dashboard', label: 'Overview', icon: LayoutDashboard },
      { id: 'site', label: 'Site settings', icon: Settings2 },
      { id: 'hero', label: 'Hero', icon: Sparkles },
      { id: 'about', label: 'About', icon: UserRound },
    ],
  },
  {
    label: 'Content',
    items: [
      { id: 'experience', label: 'Experience', icon: BriefcaseBusiness },
      { id: 'projects', label: 'Selected work', icon: ImageIcon },
      { id: 'skills', label: 'Skills', icon: Gauge },
      { id: 'education', label: 'Education', icon: Award },
      { id: 'certifications', label: 'Certifications', icon: ClipboardCheck },
      { id: 'publications', label: 'Publications', icon: BookOpen },
      { id: 'languages', label: 'Languages', icon: Languages },
      { id: 'references', label: 'References', icon: Users },
      { id: 'contact', label: 'Contact', icon: Mail },
    ],
  },
  {
    label: 'Site',
    items: [
      { id: 'sections', label: 'Sections', icon: Globe2 },
      { id: 'appearance', label: 'Appearance', icon: Palette },
      { id: 'publish', label: 'Publish', icon: CloudUpload },
    ],
  },
]

const text = (key: string, label: string, wide = false): FieldSpec => ({
  kind: 'text', key, label, wide,
})
const area = (key: string, label: string, rows = 4, wide = true): FieldSpec => ({
  kind: 'textarea', key, label, rows, wide,
})
const toggle = (key: string, label: string, hint?: string): FieldSpec => ({
  kind: 'toggle', key, label, hint,
})
const list = (key: string, label: string): FieldSpec => ({ kind: 'list', key, label })
const image = (key: string, label: string, hint?: string): FieldSpec => ({
  kind: 'image', key, label, hint,
})

export default function AdminApp() {
  const { t } = useI18n()
  const [session, setSession] = useState<Session | null>(() => {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY)
      return raw ? (JSON.parse(raw) as Session) : null
    } catch {
      return null
    }
  })
  const [content, setContent] = useState<Content | null>(null)
  const [active, setActive] = useState('dashboard')
  const [repo, setRepo] = useState<RepoConfig>(() => getRepoConfig())
  const [status, setStatus] = useState('')
  const [busy, setBusy] = useState(false)
  const [preview, setPreview] = useState(false)
  const [mobileNav, setMobileNav] = useState(false)
  const importRef = useRef<HTMLInputElement>(null)

  const token = session?.token ?? ''

  useEffect(() => {
    if (!session) return
    const draft = getDraft()
    if (draft) {
      setContent(draft)
      return
    }
    fetchPublishedContent()
      .then(setContent)
      .catch((cause: unknown) =>
        setStatus(cause instanceof Error ? cause.message : 'Could not load content'),
      )
  }, [session])

  useEffect(() => {
    if (content) saveDraft(content)
  }, [content])

  const uploader = useMemo<Uploader>(
    () => ({ enabled: Boolean(token), upload: (file) => uploadImage(token, repo, file) }),
    [token, repo],
  )

  const update = (path: string[], value: unknown) => {
    setContent((previous) => {
      if (!previous) return previous
      const next = structuredClone(previous) as unknown as AnyRow
      let cursor = next
      for (const key of path.slice(0, -1)) cursor = cursor[key] as AnyRow
      cursor[path[path.length - 1]] = value
      return next as unknown as Content
    })
  }

  const login = async (password: string, providedToken: string) => {
    const encoder = new TextEncoder()
    const hashBuffer = await crypto.subtle.digest('SHA-256', encoder.encode(ADMIN_SALT + password))
    const hash = Array.from(new Uint8Array(hashBuffer))
      .map((byte) => byte.toString(16).padStart(2, '0'))
      .join('')
    if (hash !== ADMIN_PASSWORD_HASH) throw new Error('Incorrect password.')

    let user: string | undefined
    if (providedToken) {
      const result = await verifyToken(providedToken)
      user = result.login
    }
    const nextSession: Session = { token: providedToken, user }
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(nextSession))
    setSession(nextSession)
  }

  const logout = () => {
    sessionStorage.removeItem(SESSION_KEY)
    setSession(null)
    setContent(null)
    setPreview(false)
  }

  const publish = async () => {
    if (!content) return
    if (!token) {
      setStatus('Add a GitHub token in Publish settings before publishing.')
      return
    }
    if (!repo.owner || !repo.repo) {
      setStatus('Enter the GitHub owner and repository name first.')
      setActive('publish')
      return
    }
    setBusy(true)
    setStatus('Publishing…')
    try {
      const current = await readFile(token, repo)
      JSON.parse(current.text) as Content
      await writeFile(
        token,
        repo,
        `${JSON.stringify(content, null, 2)}\n`,
        'Update resume content from admin panel',
        current.sha,
      )
      clearDraft()
      setStatus('Published. Your host will redeploy shortly.')
      setContent(null)
      const fresh = await fetchPublishedContent()
      setContent(fresh)
    } catch (cause) {
      setStatus(cause instanceof Error ? cause.message : 'Publish failed')
    } finally {
      setBusy(false)
    }
  }

  const pullFromGithub = async () => {
    if (!token || !repo.owner || !repo.repo) {
      setStatus('Add a token and repository details first.')
      return
    }
    setBusy(true)
    setStatus('Loading content from GitHub…')
    try {
      const remote = await readFile(token, repo)
      const parsed = JSON.parse(remote.text) as Content
      if (!parsed.site || !Array.isArray(parsed.sectionOrder)) throw new Error('Remote content.json is invalid.')
      setContent(parsed)
      clearDraft()
      setStatus('Loaded the published version. Local draft cleared.')
    } catch (cause) {
      setStatus(cause instanceof Error ? cause.message : 'Could not load from GitHub')
    } finally {
      setBusy(false)
    }
  }

  const download = () => {
    if (!content) return
    const blob = new Blob([`${JSON.stringify(content, null, 2)}\n`], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'content.json'
    link.click()
    URL.revokeObjectURL(url)
    setStatus('content.json downloaded.')
  }

  const importFile = async (file: File | undefined) => {
    if (!file) return
    try {
      const parsed = JSON.parse(await file.text()) as Content
      if (!parsed.site || !Array.isArray(parsed.sectionOrder)) throw new Error('This is not a valid content.json')
      setContent(parsed)
      setStatus('Imported. Review it, then publish when ready.')
    } catch (cause) {
      setStatus(cause instanceof Error ? cause.message : 'Import failed')
    }
  }

  const resetDraft = () => {
    clearDraft()
    setStatus('Draft cleared. Reloading the published content…')
    window.setTimeout(() => window.location.reload(), 400)
  }

  if (!session) {
    return <LoginScreen onLogin={login} repo={repo} onRepoChange={setRepo} />
  }

  if (!content) {
    return (
      <div className="admin-boot">
        <div className="admin-boot-mark">TA</div>
        <p>Loading your workspace…</p>
        {status && <small>{status}</small>}
      </div>
    )
  }

  const currentLabel =
    NAV_GROUPS.flatMap((group) => group.items).find((item) => item.id === active)?.label ?? 'Overview'

  return (
    <div className="admin-root">
      {preview ? (
        <div className="preview-shell">
          <div className="preview-bar">
            <button className="admin-button admin-button--ghost" onClick={() => setPreview(false)}>
              <ArrowLeft size={15} /> Back to editor
            </button>
            <span><span className="preview-dot" /> Previewing unsaved draft</span>
            <button className="admin-button admin-button--dark" onClick={publish} disabled={busy}>
              <CloudUpload size={15} /> {busy ? 'Publishing…' : 'Publish this version'}
            </button>
          </div>
          <iframe src="/?preview=1" title="Site preview" />
        </div>
      ) : (
        <>
          <aside className={`admin-sidebar ${mobileNav ? 'admin-sidebar--open' : ''}`}>
            <div className="admin-sidebar-head">
              <span className="admin-logo">TA<span>.</span></span>
              <div>
                <strong>Resume Studio</strong>
                <small>{session.user ?? 'Local preview mode'}</small>
              </div>
            </div>
            <nav className="admin-nav">
              {NAV_GROUPS.map((group) => (
                <div className="admin-nav-group" key={group.label}>
                  <span>{t(group.label)}</span>
                  {group.items.map((item) => {
                    const Icon = item.icon
                    return (
                      <button
                        key={item.id}
                        className={active === item.id ? 'admin-nav-item admin-nav-item--active' : 'admin-nav-item'}
                        onClick={() => { setActive(item.id); setMobileNav(false) }}
                      >
                        <Icon size={16} />
                        {t(item.label)}
                      </button>
                    )
                  })}
                </div>
              ))}
            </nav>
            <div className="admin-sidebar-foot">
              <button className="admin-nav-item" onClick={() => window.open('/', '_blank')}>
                <ExternalLink size={16} /> {t('View live site')}
              </button>
              <button className="admin-nav-item" onClick={logout}>
                <LogOut size={16} /> {t('Sign out')}
              </button>
            </div>
          </aside>

          <div className="admin-main">
            <header className="admin-topbar">
              <div className="admin-topbar-left">
                <button
                  className="admin-menu-toggle"
                  aria-label="Toggle navigation"
                  onClick={() => setMobileNav((value) => !value)}
                >
                  <LayoutDashboard size={18} />
                </button>
                <div>
                  <span className="admin-breadcrumb">{t('Content /')} {t(currentLabel)}</span>
                  <h1>{t(currentLabel)}</h1>
                </div>
              </div>
              <div className="admin-topbar-actions">
                <LanguageSwitcher className="lang-switch--admin" showIcon={false} />
                <ThemeToggle className="theme-toggle--admin" />
                <span className="save-indicator"><Save size={13} /> {t('Draft saved locally')}</span>
                <button className="admin-button admin-button--ghost" onClick={() => { saveDraft(content); setPreview(true) }}>
                  <Eye size={15} /> {t('Preview')}
                </button>
                <button className="admin-button admin-button--ghost" onClick={download}>
                  <Download size={15} /> {t('Export')}
                </button>
                <button className="admin-button admin-button--dark" onClick={publish} disabled={busy}>
                  <CloudUpload size={15} /> {busy ? t('Publishing…') : t('Publish')}
                </button>
              </div>
            </header>

            <div className="admin-content">
              {status && (
                <div className="admin-status" role="status">
                  <Check size={15} /> {status}
                  <button aria-label="Dismiss" onClick={() => setStatus('')}>×</button>
                </div>
              )}
              {renderPanel(active, content, update, uploader, {
                repo,
                setRepo,
                token,
                publish,
                pullFromGithub,
                download,
                resetDraft,
                importFile,
                importRef,
                busy,
                setActive,
                setStatus,
              })}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

interface PanelTools {
  repo: RepoConfig
  setRepo: (repo: RepoConfig) => void
  token: string
  publish: () => void
  pullFromGithub: () => void
  download: () => void
  resetDraft: () => void
  importFile: (file: File | undefined) => void
  importRef: React.RefObject<HTMLInputElement | null>
  busy: boolean
  setActive: (id: string) => void
  setStatus: (message: string) => void
}

function renderPanel(
  active: string,
  content: Content,
  update: (path: string[], value: unknown) => void,
  uploader: Uploader,
  tools: PanelTools,
) {
  switch (active) {
    case 'dashboard':
      return <Dashboard content={content} tools={tools} />
    case 'site':
      return <FieldsPanel
        title="Site identity"
        description="The details that appear across the header, footer and contact areas."
        fields={[
          text('name', 'Full name', true),
          text('initials', 'Monogram'),
          text('role', 'Professional title', true),
          text('email', 'Email', true),
          text('phone', 'Phone'),
          text('location', 'Location'),
          {
            kind: 'file',
            key: 'cvUrl',
            label: 'CV file (PDF)',
            accept: 'application/pdf,.pdf',
            hint: 'Upload a local PDF to embed it in content.json, paste a URL, or upload to GitHub when a token is connected.',
          },
          area('footerNote', 'Footer note'),
        ]}
        value={content.site as unknown as AnyRow}
        onChange={(key, value) => update(['site', key], value)}
      />
    case 'hero':
      return <FieldsPanel
        title="Hero section"
        description="Your first impression. Keep the headline short and the accent phrase memorable."
        fields={[
          text('availability', 'Availability badge'),
          text('eyebrow', 'Kicker', true),
          text('headline', 'Headline — first part', true),
          text('accent', 'Headline — accent phrase', true),
          text('tail', 'Headline — ending', true),
          area('description', 'Description'),
          text('primaryCtaLabel', 'Primary button label'),
          text('primaryCtaHref', 'Primary button link'),
          text('secondaryCtaLabel', 'Secondary button label'),
          text('secondaryCtaHref', 'Secondary button link'),
          image('portrait', 'Portrait', 'Upload a local image to embed it, or upload to GitHub. A 4:5 crop works best.'),
          text('portraitAlt', 'Portrait alt text', true),
          {
            kind: 'nested', key: 'stats', label: 'Hero statistics',
            schema: [text('value', 'Value'), text('label', 'Label', true)],
            createNew: () => ({ value: '', label: '' }),
            titleKey: 'value', addLabel: 'Add statistic',
          },
          {
            kind: 'nested', key: 'socials', label: 'Social links',
            schema: [text('label', 'Label'), text('url', 'URL', true)],
            createNew: () => ({ label: '', url: '' }),
            titleKey: 'label', addLabel: 'Add link',
          },
        ]}
        value={content.hero as unknown as AnyRow}
        onChange={(key, value) => update(['hero', key], value)}
        uploader={uploader}
      />
    case 'about':
      return <FieldsPanel
        title="About section"
        description="Tell the story behind the work and give visitors a quick way to understand your scope."
        fields={[
          text('eyebrow', 'Eyebrow', true),
          area('heading', 'Heading', 2),
          area('lead', 'Lead paragraph', 3),
          list('paragraphs', 'Body paragraphs'),
          area('quote', 'Pull quote', 3),
          {
            kind: 'nested', key: 'facts', label: 'At-a-glance facts',
            schema: [text('value', 'Label'), text('label', 'Value', true)],
            createNew: () => ({ value: '', label: '' }),
            titleKey: 'value', addLabel: 'Add fact',
          },
        ]}
        value={content.about as unknown as AnyRow}
        onChange={(key, value) => update(['about', key], value)}
      />
    case 'experience':
      return <ArrayPanel
        title="Experience"
        description="Roles are shown newest first on the timeline. Use the arrows to reorder."
        items={content.experience as unknown as AnyRow[]}
        schema={[
          text('role', 'Role', true),
          text('company', 'Company', true),
          text('location', 'Location'),
          text('period', 'Period'),
          area('summary', 'Short summary', 2),
          list('highlights', 'Highlights'),
          list('tags', 'Tags'),
          toggle('current', 'Mark as current'),
        ]}
        createNew={(): AnyRow => ({ role: '', company: '', location: '', period: '', summary: '', highlights: [], tags: [], current: false })}
        titleKey="role"
        addLabel="Add role"
        onChange={(items) => update(['experience'], items)}
      />
    case 'projects':
      return <ArrayPanel
        title="Selected work"
        description="Projects appear as cards. Leave the image blank for a generated gradient cover."
        items={content.projects as unknown as AnyRow[]}
        schema={[
          text('title', 'Title', true),
          text('category', 'Category'),
          text('year', 'Year'),
          text('metric', 'Metric badge'),
          image('image', 'Cover image / upload'),
          area('description', 'Description', 3),
          list('tags', 'Tags'),
          text('link', 'Project link', true),
        ]}
        createNew={(): AnyRow => ({ title: '', category: '', year: '', metric: '', image: '', description: '', tags: [], link: '' })}
        titleKey="title"
        addLabel="Add project"
        onChange={(items) => update(['projects'], items)}
        uploader={uploader}
      />
    case 'skills':
      return <ArrayPanel
        title="Skill groups"
        description="Levels are shown as bars; 100 means expert."
        items={content.skills as unknown as AnyRow[]}
        schema={[
          text('title', 'Group title', true),
          text('note', 'Short note', true),
          {
            kind: 'nested', key: 'items', label: 'Skills',
            schema: [text('name', 'Skill', true), { kind: 'number', key: 'level', label: 'Level %' }],
            createNew: () => ({ name: '', level: 80 }),
            titleKey: 'name', addLabel: 'Add skill', compact: true,
          } as FieldSpec,
        ]}
        createNew={(): AnyRow => ({ title: '', note: '', items: [] })}
        titleKey="title"
        addLabel="Add skill group"
        onChange={(items) => update(['skills'], items)}
      />
    case 'education':
      return <ArrayPanel
        title="Education"
        items={content.education as unknown as AnyRow[]}
        schema={[
          text('degree', 'Degree', true),
          text('school', 'Institution', true),
          text('location', 'Location'),
          text('period', 'Period'),
          area('detail', 'Detail', 2),
        ]}
        createNew={(): AnyRow => ({ degree: '', school: '', location: '', period: '', detail: '' })}
        titleKey="degree"
        addLabel="Add education"
        onChange={(items) => update(['education'], items)}
      />
    case 'certifications':
      return <ArrayPanel
        title="Certifications"
        items={content.certifications as unknown as AnyRow[]}
        schema={[
          text('title', 'Title', true),
          text('issuer', 'Issuer', true),
          text('year', 'Year'),
          text('link', 'Link', true),
        ]}
        createNew={(): AnyRow => ({ title: '', issuer: '', year: '', link: '' })}
        titleKey="title"
        addLabel="Add certificate"
        onChange={(items) => update(['certifications'], items)}
      />
    case 'publications':
      return <ArrayPanel
        title="Publications"
        items={content.publications as unknown as AnyRow[]}
        schema={[
          text('title', 'Title', true),
          text('venue', 'Venue / conference', true),
          text('year', 'Year'),
          text('link', 'Link', true),
        ]}
        createNew={(): AnyRow => ({ title: '', venue: '', year: '', link: '' })}
        titleKey="title"
        addLabel="Add publication"
        onChange={(items) => update(['publications'], items)}
      />
    case 'languages':
      return <ArrayPanel
        title="Languages"
        items={content.languages as unknown as AnyRow[]}
        schema={[
          text('name', 'Language'),
          text('level', 'Level'),
          text('detail', 'Note', true),
        ]}
        createNew={(): AnyRow => ({ name: '', level: '', detail: '' })}
        titleKey="name"
        addLabel="Add language"
        onChange={(items) => update(['languages'], items)}
      />
    case 'references':
      return <ArrayPanel
        title="References"
        description="Make sure you have permission to display these contact details publicly."
        items={content.references as unknown as AnyRow[]}
        schema={[
          text('name', 'Name', true),
          text('role', 'Role / organisation', true),
          text('phone', 'Phone'),
          text('email', 'Email', true),
        ]}
        createNew={(): AnyRow => ({ name: '', role: '', phone: '', email: '' })}
        titleKey="name"
        addLabel="Add reference"
        onChange={(items) => update(['references'], items)}
      />
    case 'contact':
      return (
        <>
          <FieldsPanel
            title="Contact section"
            description="The closing invitation on your page."
            fields={[
              text('eyebrow', 'Eyebrow', true),
              area('heading', 'Heading — first part', 2),
              area('accent', 'Heading — accent phrase', 2),
              area('description', 'Description'),
              text('email', 'Email', true),
              text('phone', 'Phone'),
              text('location', 'Location', true),
              text('ctaLabel', 'Button label'),
              {
                kind: 'nested', key: 'socials', label: 'Social links',
                schema: [text('label', 'Label'), text('url', 'URL', true)],
                createNew: () => ({ label: '', url: '' }),
                titleKey: 'label', addLabel: 'Add link',
              },
            ]}
            value={content.contact as unknown as AnyRow}
            onChange={(key, value) => update(['contact', key], value)}
          />
          <TelegramConfigPanel
            config={content.contact.telegramConfig}
            onChange={(value) => update(['contact', 'telegramConfig'], value)}
          />
        </>
      )
    case 'sections':
      return <SectionsPanel content={content} update={update} />
    case 'appearance':
      return <AppearancePanel content={content} update={update} />
    case 'publish':
      return <PublishPanel content={content} tools={tools} />
    default:
      return <Dashboard content={content} tools={tools} />
  }
}

function TelegramConfigPanel({
  config,
  onChange,
}: {
  config?: TelegramConfig
  onChange: (value: TelegramConfig) => void
}) {
  const { t } = useI18n()
  const [botToken, setBotToken] = useState('')
  const [chatId, setChatId] = useState('')
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
  const saved = Boolean(config?.botToken || config?.chatId)

  const save = async () => {
    setStatus('')
    setError('')
    const nextToken = botToken.trim()
    const nextChatId = chatId.trim()

    if (!nextToken && !nextChatId && !saved) {
      setError(t('Enter both values first.'))
      return
    }
    if ((!nextToken && !config?.botToken) || (!nextChatId && !config?.chatId)) {
      setError(t('Enter both values first.'))
      return
    }

    setBusy(true)
    try {
      const next: TelegramConfig = {
        botToken: nextToken ? await encryptTelegramValue(nextToken) : config?.botToken ?? '',
        chatId: nextChatId ? await encryptTelegramValue(nextChatId) : config?.chatId ?? '',
      }
      onChange(next)
      setBotToken('')
      setChatId('')
      setStatus(t('Encrypted and saved to draft. Publish to apply.'))
    } catch {
      setError(t('Could not encrypt these values in this browser.'))
    } finally {
      setBusy(false)
    }
  }

  const clear = () => {
    onChange({ botToken: '', chatId: '' })
    setBotToken('')
    setChatId('')
    setStatus(t('Saved credentials removed from draft.'))
    setError('')
  }

  return (
    <div className="admin-note admin-note--telegram">
      <Mail size={17} />
      <div className="admin-note-body">
        <strong>{t('Telegram delivery setup')}</strong>
        <p>{t('Where to put your Telegram ID')}</p>
        <div className="admin-note-form">
          <label className="field">
            <span className="field-label">{t('Bot token')}</span>
            <input
              type="password"
              autoComplete="off"
              spellCheck={false}
              value={botToken}
              onChange={(event) => setBotToken(event.target.value)}
              placeholder={saved ? t('Already saved. Leave blank to keep the current value.') : ''}
            />
          </label>
          <label className="field">
            <span className="field-label">Chat ID</span>
            <input
              type="text"
              autoComplete="off"
              spellCheck={false}
              value={chatId}
              onChange={(event) => setChatId(event.target.value)}
              placeholder={saved ? t('Already saved. Leave blank to keep the current value.') : ''}
            />
          </label>
        </div>
        <div className="admin-note-actions">
          <button className="admin-button admin-button--dark" onClick={save} disabled={busy}>
            {busy ? t('Saving…') : t('Encrypt & save')}
          </button>
          {saved && (
            <button className="admin-button admin-button--ghost" onClick={clear} disabled={busy}>
              {t('Clear saved credentials')}
            </button>
          )}
        </div>
        <p className="admin-note-hint">
          {t('TELEGRAM_BOT_TOKEN — bot token from @BotFather. TELEGRAM_CHAT_ID — your personal or group chat ID.')}
        </p>
        <p className="admin-note-hint">
          {t('Set TELEGRAM_CONFIG_PRIVATE_KEY in your hosting environment variables, then redeploy.')}
        </p>
        <p className="admin-note-hint">
          {t('Only encrypted values are stored in content.json.')}
        </p>
        {status && <p className="admin-note-status">{status}</p>}
        {error && <p className="admin-note-error">{error}</p>}
      </div>
    </div>
  )
}

function FieldsPanel({
  title,
  description,
  fields,
  value,
  onChange,
  uploader,
}: {
  title: string
  description: string
  fields: FieldSpec[]
  value: AnyRow
  onChange: (key: string, value: unknown) => void
  uploader?: Uploader
}) {
  return (
    <section className="admin-panel">
      <div className="admin-panel-head">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <div className="admin-card">
        <div className="form-grid">
          {fields.map((field) => (
            <Field
              key={field.key}
              spec={field}
              value={value[field.key]}
              onChange={(next) => onChange(field.key, next)}
              uploader={uploader}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function ArrayPanel({
  title,
  description,
  items,
  schema,
  createNew,
  titleKey,
  addLabel,
  onChange,
  uploader,
}: {
  title: string
  description?: string
  items: AnyRow[]
  schema: FieldSpec[]
  createNew: () => AnyRow
  titleKey: string
  addLabel: string
  onChange: (items: AnyRow[]) => void
  uploader?: Uploader
}) {
  return (
    <section className="admin-panel">
      <div className="admin-panel-head admin-panel-head--row">
        <div>
          <h2>{title}</h2>
          {description && <p>{description}</p>}
        </div>
        <span className="count-pill">{items.length} items</span>
      </div>
      <div className="admin-card">
        <ObjectList
          items={items}
          onChange={onChange}
          schema={schema}
          createNew={createNew}
          titleKey={titleKey}
          addLabel={addLabel}
          uploader={uploader}
        />
      </div>
    </section>
  )
}

function Dashboard({ content, tools }: { content: Content; tools: PanelTools }) {
  const stats = [
    { label: 'Roles', value: content.experience.length, icon: BriefcaseBusiness },
    { label: 'Projects', value: content.projects.length, icon: ImageIcon },
    { label: 'Skills', value: content.skills.reduce((sum, group) => sum + group.items.length, 0), icon: Gauge },
    { label: 'Section visibility', value: `${Object.values(content.sectionVisibility).filter(Boolean).length}/${content.sectionOrder.length}`, icon: Globe2 },
  ]
  return (
    <section className="admin-panel">
      <div className="dashboard-hero">
        <div>
          <span className="admin-eyebrow">Welcome back</span>
          <h2>Your site is looking sharp.</h2>
          <p>Edit any section from the sidebar, preview the draft, then publish to GitHub to redeploy your live site.</p>
        </div>
        <button className="admin-button admin-button--dark" onClick={() => tools.setActive('publish')}>
          Publish changes <ChevronRight size={16} />
        </button>
      </div>
      <div className="dashboard-stats">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <div className="dashboard-stat" key={stat.label}>
              <Icon size={18} />
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          )
        })}
      </div>
      <div className="dashboard-grid">
        <div className="admin-card checklist">
          <h3>Before you publish</h3>
          {[
            { label: 'Add a professional portrait', done: Boolean(content.hero.portrait), section: 'hero' },
            { label: 'Add a downloadable CV link', done: Boolean(content.site.cvUrl), section: 'site' },
            { label: 'Connect a GitHub token', done: Boolean(tools.token), section: 'publish' },
            { label: 'Set repository owner & name', done: Boolean(tools.repo.owner && tools.repo.repo), section: 'publish' },
          ].map((item) => (
            <button key={item.label} onClick={() => tools.setActive(item.section)}>
              <span className={item.done ? 'check-dot check-dot--done' : 'check-dot'}>
                {item.done ? <Check size={12} /> : ''}
              </span>
              {item.label}
              <ChevronRight size={14} />
            </button>
          ))}
        </div>
        <div className="admin-card quick-actions">
          <h3>Quick actions</h3>
          <button onClick={() => tools.importRef.current?.click()}><FileJson size={16} /> Import content.json</button>
          <button onClick={tools.download}><Download size={16} /> Export content.json</button>
          <button onClick={tools.pullFromGithub}><RefreshCw size={16} /> Pull from GitHub</button>
          <button onClick={tools.resetDraft}><RefreshCw size={16} /> Discard local draft</button>
          <input
            ref={tools.importRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(event) => tools.importFile(event.target.files?.[0])}
          />
        </div>
      </div>
      <div className="admin-note">
        <Sparkles size={16} />
        <span>Edits autosave in this browser. <strong>Publish</strong> writes <code>content.json</code> to your repo and triggers a new deploy.</span>
      </div>
    </section>
  )
}

function SectionsPanel({
  content,
  update,
}: {
  content: Content
  update: (path: string[], value: unknown) => void
}) {
  const move = (index: number, direction: -1 | 1) => {
    const order = [...content.sectionOrder]
    const target = index + direction
    if (target < 0 || target >= order.length) return
    ;[order[index], order[target]] = [order[target], order[index]]
    update(['sectionOrder'], order)
  }

  return (
    <section className="admin-panel">
      <div className="admin-panel-head">
        <h2>Section visibility & order</h2>
        <p>Choose which blocks appear on the public page and in what order.</p>
      </div>
      <div className="admin-card section-list">
        {content.sectionOrder.map((id, index) => (
          <div className="section-list-row" key={id}>
            <span className="section-index">{String(index + 1).padStart(2, '0')}</span>
            <strong>{SECTION_LABELS[id] ?? id}</strong>
            <code>#{id}</code>
            <div className="section-controls">
              <button className="icon-button" aria-label="Move up" disabled={index === 0} onClick={() => move(index, -1)}><ArrowUp size={14} /></button>
              <button className="icon-button" aria-label="Move down" disabled={index === content.sectionOrder.length - 1} onClick={() => move(index, 1)}><ArrowDown size={14} /></button>
              <button
                role="switch"
                aria-checked={content.sectionVisibility[id] !== false}
                className={`switch ${content.sectionVisibility[id] !== false ? 'switch--on' : ''}`}
                onClick={() => update(['sectionVisibility', id], content.sectionVisibility[id] === false)}
              >
                <span />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function AppearancePanel({
  content,
  update,
}: {
  content: Content
  update: (path: string[], value: unknown) => void
}) {
  const accents = [
    { id: 'ember', name: 'Ember', color: '#a9573b' },
    { id: 'forest', name: 'Forest', color: '#3f6b58' },
    { id: 'cobalt', name: 'Cobalt', color: '#3f5f9e' },
    { id: 'plum', name: 'Plum', color: '#7b527e' },
    { id: 'ink', name: 'Ink', color: '#3f3f3c' },
  ]
  return (
    <section className="admin-panel">
      <div className="admin-panel-head">
        <h2>Appearance</h2>
        <p>Set the accent colour used across buttons, links and details.</p>
      </div>
      <div className="admin-card">
        <span className="field-label">Accent palette</span>
        <div className="accent-grid">
          {accents.map((accent) => (
            <button
              key={accent.id}
              className={content.theme.accent === accent.id ? 'accent-option accent-option--active' : 'accent-option'}
              onClick={() => update(['theme', 'accent'], accent.id)}
            >
              <span style={{ background: accent.color }} />
              {accent.name}
              {content.theme.accent === accent.id && <Check size={14} />}
            </button>
          ))}
        </div>
        <div className="admin-divider" />
        <Field
          spec={toggle('showGrain', 'Paper grain texture', 'Adds a subtle printed-paper feel to the page.')}
          value={content.theme.showGrain}
          onChange={(value) => update(['theme', 'showGrain'], value)}
        />
      </div>
    </section>
  )
}

function PublishPanel({ tools }: { content: Content; tools: PanelTools }) {
  const { repo, setRepo, token, publish, pullFromGithub, download, resetDraft, importFile, importRef, busy } = tools
  const configured = Boolean(repo.owner && repo.repo)
  return (
    <section className="admin-panel">
      <div className="admin-panel-head">
        <h2>Publish to GitHub</h2>
        <p>Changes are committed to <code>content.json</code> in your repository. Netlify or Vercel will redeploy automatically.</p>
      </div>

      <div className="admin-card publish-grid">
        <div>
          <span className="admin-eyebrow">Repository</span>
          <div className="form-grid form-grid--tight">
            <label className="field">
              <span className="field-label">Owner</span>
              <input
                type="text"
                placeholder="your-github-username"
                value={repo.owner}
                onChange={(event) => {
                  const next = { ...repo, owner: event.target.value }
                  setRepo(next)
                  saveRepoConfig(next)
                }}
              />
            </label>
            <label className="field">
              <span className="field-label">Repository</span>
              <input
                type="text"
                placeholder="my-resume"
                value={repo.repo}
                onChange={(event) => {
                  const next = { ...repo, repo: event.target.value }
                  setRepo(next)
                  saveRepoConfig(next)
                }}
              />
            </label>
            <label className="field">
              <span className="field-label">Branch</span>
              <input
                type="text"
                value={repo.branch}
                onChange={(event) => {
                  const next = { ...repo, branch: event.target.value }
                  setRepo(next)
                  saveRepoConfig(next)
                }}
              />
            </label>
            <label className="field field--wide">
              <span className="field-label">Content file path</span>
              <input
                type="text"
                value={repo.path}
                onChange={(event) => {
                  const next = { ...repo, path: event.target.value }
                  setRepo(next)
                  saveRepoConfig(next)
                }}
              />
            </label>
          </div>
        </div>
        <div className="publish-status-card">
          <div className={token ? 'status-pill status-pill--ok' : 'status-pill'}>
            {token ? <Check size={13} /> : <span className="status-dot" />}
            {token ? 'GitHub token active' : 'Preview-only mode'}
          </div>
          <div className={configured ? 'status-pill status-pill--ok' : 'status-pill'}>
            {configured ? <Check size={13} /> : <span className="status-dot" />}
            {configured ? 'Repository configured' : 'Repository not set'}
          </div>
          <p>Sign out and back in to add or replace your GitHub token.</p>
        </div>
      </div>

      <div className="admin-card publish-actions">
        <button className="admin-button admin-button--dark admin-button--large" onClick={publish} disabled={busy || !token || !configured}>
          <CloudUpload size={17} /> {busy ? 'Publishing…' : 'Publish changes to GitHub'}
        </button>
        <div className="publish-secondary">
          <button className="admin-button admin-button--ghost" onClick={pullFromGithub} disabled={busy}><RefreshCw size={15} /> Pull from GitHub</button>
          <button className="admin-button admin-button--ghost" onClick={download}><Download size={15} /> Export JSON</button>
          <button className="admin-button admin-button--ghost" onClick={() => importRef.current?.click()}><FileJson size={15} /> Import JSON</button>
          <button className="admin-button admin-button--ghost" onClick={resetDraft}><RefreshCw size={15} /> Discard draft</button>
          <input ref={importRef} type="file" accept="application/json,.json" hidden onChange={(event) => importFile(event.target.files?.[0])} />
        </div>
      </div>

      <div className="admin-card setup-steps">
        <h3>One-time setup</h3>
        <ol>
          <li>Create a <strong>fine-grained personal access token</strong> on GitHub with <code>Contents: read and write</code> access to your repository. Set an expiry you are comfortable with.</li>
          <li>Enter the repository owner and name above. Keep the branch and path as shown unless you changed them.</li>
          <li>Sign out, then sign back in with your password and the token to enable publishing.</li>
          <li>Connect the repo to Netlify or Vercel with <code>npm run build</code> and publish directory <code>dist</code>. Every publish triggers a fresh deploy.</li>
        </ol>
        <p className="security-note">
          Security note: this is a database-free static site. The password gate lives in the browser, so real write access is protected by your GitHub token. Never use a broad token you use elsewhere.
        </p>
      </div>
    </section>
  )
}

function LoginScreen({
  onLogin,
  repo,
  onRepoChange,
}: {
  onLogin: (password: string, token: string) => Promise<void>
  repo: RepoConfig
  onRepoChange: (repo: RepoConfig) => void
}) {
  const [password, setPassword] = useState('')
  const [token, setToken] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    setBusy(true)
    setError('')
    try {
      await onLogin(password, token.trim())
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not sign in')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-art">
        <div className="login-art-inner">
          <span className="login-mark">TA<span>.</span></span>
          <h2>Resume<br /><em>Studio</em></h2>
          <p>Edit the story. Publish the site. No database, no friction.</p>
          <div className="login-art-line" />
          <small>Tokhir Akhmedjanov · Personal site CMS</small>
        </div>
      </div>
      <div className="login-form-side">
        <form className="login-form" onSubmit={submit}>
          <span className="admin-eyebrow">Private workspace</span>
          <h1>Sign in to edit</h1>
          <p>Enter your admin password. Add a GitHub token to enable publishing.</p>

          <label className="field">
            <span className="field-label">Password</span>
            <input
              type="password"
              autoComplete="current-password"
              placeholder="Your admin password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </label>

          <label className="field">
            <span className="field-label">GitHub token <em>(optional)</em></span>
            <input
              type="password"
              autoComplete="off"
              placeholder="github_pat_…"
              value={token}
              onChange={(event) => setToken(event.target.value)}
            />
            <small>Fine-grained token with Contents: read &amp; write. Stored for this browser session only.</small>
          </label>

          <details className="login-repo">
            <summary>Repository settings</summary>
            <div className="form-grid form-grid--tight">
              <label className="field">
                <span className="field-label">Owner</span>
                <input value={repo.owner} placeholder="username" onChange={(event) => onRepoChange({ ...repo, owner: event.target.value })} />
              </label>
              <label className="field">
                <span className="field-label">Repo</span>
                <input value={repo.repo} placeholder="resume-site" onChange={(event) => onRepoChange({ ...repo, repo: event.target.value })} />
              </label>
              <label className="field">
                <span className="field-label">Branch</span>
                <input value={repo.branch} onChange={(event) => onRepoChange({ ...repo, branch: event.target.value })} />
              </label>
            </div>
          </details>

          {error && <div className="login-error">{error}</div>}
          <button className="admin-button admin-button--dark admin-button--large" type="submit" disabled={busy}>
            {busy ? 'Signing in…' : 'Enter studio'} <ChevronRight size={16} />
          </button>
          <a className="login-back" href="/">← Back to the site</a>
        </form>
      </div>
    </div>
  )
}
