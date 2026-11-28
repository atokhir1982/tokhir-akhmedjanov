import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { Moon, Sun } from 'lucide-react'
import { useI18n } from './i18n'
import type { AccentPreset } from './types'

export type ThemeMode = 'light' | 'dark'

const THEME_KEY = 'tohir-resume-theme'

const ACCENTS: Record<AccentPreset, { light: string; dark: string; softLight: string; softDark: string }> = {
  ember: { light: '#a9573b', dark: '#e0a184', softLight: '#f0e3dc', softDark: '#3a2923' },
  forest: { light: '#3f6b58', dark: '#8ac2a6', softLight: '#e2ece6', softDark: '#243a30' },
  cobalt: { light: '#3f5f9e', dark: '#9bb7ee', softLight: '#e3e9f6', softDark: '#25314b' },
  plum: { light: '#7b527e', dark: '#c69ac9', softLight: '#eee3ef', softDark: '#34283a' },
  ink: { light: '#3f3f3c', dark: '#d3d0c7', softLight: '#eae9e5', softDark: '#32312e' },
}

export function applyAccent(preset: AccentPreset, mode: ThemeMode) {
  const accent = ACCENTS[preset] ?? ACCENTS.ember
  const root = document.documentElement
  root.style.setProperty('--accent', mode === 'dark' ? accent.dark : accent.light)
  root.style.setProperty('--accent-soft', mode === 'dark' ? accent.softDark : accent.softLight)
  root.style.setProperty('--accent-dark', mode === 'dark' ? accent.light : accent.dark)
}

interface ThemeValue {
  mode: ThemeMode
  setMode: (mode: ThemeMode) => void
  toggle: () => void
}

const ThemeContext = createContext<ThemeValue | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>(() => {
    const stored = localStorage.getItem(THEME_KEY)
    if (stored === 'dark' || stored === 'light') return stored
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    localStorage.setItem(THEME_KEY, mode)
    document.documentElement.dataset.theme = mode
  }, [mode])

  const value = useMemo<ThemeValue>(
    () => ({
      mode,
      setMode,
      toggle: () => setMode((current) => (current === 'dark' ? 'light' : 'dark')),
    }),
    [mode],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme(): ThemeValue {
  const context = useContext(ThemeContext)
  if (!context) throw new Error('useTheme must be used inside ThemeProvider')
  return context
}

export function ThemeToggle({ className = '' }: { className?: string }) {
  const { mode, toggle } = useTheme()
  const { t } = useI18n()
  const isDark = mode === 'dark'
  return (
    <button
      type="button"
      className={`theme-toggle ${className}`}
      onClick={toggle}
      aria-label={isDark ? t('Switch to light mode') : t('Switch to dark mode')}
      title={isDark ? t('Switch to light mode') : t('Switch to dark mode')}
      aria-pressed={isDark}
    >
      {isDark ? <Sun size={16} /> : <Moon size={16} />}
      <span className="theme-toggle-track">
        <span className="theme-toggle-thumb" />
      </span>
    </button>
  )
}
