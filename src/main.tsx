import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import SiteApp from './SiteApp'
import AdminApp from './admin/AdminApp'
import { I18nProvider } from './i18n'
import { ThemeProvider } from './theme'
import './styles/site.css'
import './styles/admin.css'

const isAdmin = window.location.pathname.replace(/\/$/, '') === '/admin'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <I18nProvider>
      <ThemeProvider>
        {isAdmin ? <AdminApp /> : <SiteApp />}
      </ThemeProvider>
    </I18nProvider>
  </StrictMode>,
)
