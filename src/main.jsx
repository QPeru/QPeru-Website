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
const savedLanguage = localStorage.getItem('qperu-lang')
const savedTheme = localStorage.getItem('qperu-theme')
const routeVariant = (currentPath === '/noticias' && location.search)
  || (currentPath === '/sobre-nosotros' && (location.hash.startsWith('#area-') || esHashInvestigacion(location.hash)))

// The build renders the default language and theme. Saved preferences and
// URL-driven dialogs can render different tree structures on the client.
if (matchingPage && (!savedLanguage || savedLanguage === 'es') && savedTheme !== 'light' && !routeVariant) {
  ReactDOM.hydrateRoot(root, application)
} else {
  ReactDOM.createRoot(root).render(application)
}
