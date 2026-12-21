import { createContext, useContext, useEffect, useState } from 'react'
import { content } from '../i18n/content'

const LanguageContext = createContext(null)
const STORAGE_KEY = 'qperu-lang'

// Idiomas disponibles en el selector del navbar.
// "qu" = quechua sureño unificado (Qhichwa): bloque propio en
// src/i18n/content.js (borrador con revisión nativa pendiente) y en
// src/data/reglamento.js. Ver docs/quechua/README.md.
export const LANGS = ['es', 'en', 'qu']

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    let saved
    try { if (typeof window !== 'undefined') saved = localStorage.getItem(STORAGE_KEY) } catch { /* Sin almacenamiento. */ }
    return LANGS.includes(saved) ? saved : 'es'
  })

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, lang) } catch { /* Mantener el idioma de la sesión. */ }
    document.documentElement.setAttribute('lang', lang)
  }, [lang])

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: content[lang] || content.es }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage debe usarse dentro de LanguageProvider')
  return ctx
}
