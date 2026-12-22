import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { LanguageProvider } from './context/LanguageContext'
import { rutaAlterna, separarRuta, tieneIngles } from './i18n/rutas'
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

let savedLanguage
try { savedLanguage = localStorage.getItem('qperu-lang') } catch { /* Navegación sin almacenamiento. */ }
let { base, en } = separarRuta(location.pathname)
// A saved English preference opens the English twin of a section before the
// first render (see src/i18n/rutas.js).
if (!en && savedLanguage === 'en' && tieneIngles(base)) {
  history.replaceState(history.state, '', `${rutaAlterna(base, 'en')}${location.search}${location.hash}`)
  en = true
}
const currentPath = en ? rutaAlterna(base, 'en') : base
const matchingPage = root.dataset.prerendered === currentPath
const routeVariant = (base === '/noticias' && location.search)
  || (base === '/sobre-nosotros' && (location.hash.startsWith('#area-') || esHashInvestigacion(location.hash)))

// The build renders Spanish, plus English under /en for the sections in
// src/i18n/rutas.js. Other saved languages and URL-driven routes can render
// different tree structures on the client. The theme does not matter:
// index.html applies it before paint and useTheme hydrates as 'dark'.
if (matchingPage && (en || !savedLanguage || savedLanguage === 'es') && !routeVariant) {
  ReactDOM.hydrateRoot(root, application)
} else {
  ReactDOM.createRoot(root).render(application)
}
