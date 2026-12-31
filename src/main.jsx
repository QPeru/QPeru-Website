import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { LanguageProvider } from './context/LanguageContext'
import { normalizePath } from './data/seo'
import { esHashInvestigacion } from './data/navegacionInvestigacion'
import './fonts.css'
import './index.css'

const root = document.getElementById('root')
const application = (
  <React.StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </BrowserRouter>
  </React.StrictMode>
)

const currentPath = normalizePath(location.pathname)
const matchingPage = root.dataset.prerendered === currentPath
let savedLanguage
try { savedLanguage = localStorage.getItem('qperu-lang') } catch { /* Navegación sin almacenamiento. */ }
const routeVariant = ((currentPath === '/noticias' || currentPath === '/eventos') && location.search)
  || (currentPath === '/eventos' && location.hash)
  || (currentPath === '/sobre-nosotros' && (location.hash.startsWith('#area-') || esHashInvestigacion(location.hash)))

// The build renders the default language. Saved language preferences and
// URL-driven routes can render different tree structures on the client. The
// theme does not matter: index.html applies it before paint and useTheme
// hydrates as 'dark'.
if (matchingPage && (!savedLanguage || savedLanguage === 'es') && !routeVariant) {
  ReactDOM.hydrateRoot(root, application)
} else {
  ReactDOM.createRoot(root).render(application)
}
