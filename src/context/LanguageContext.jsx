import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { content } from '../i18n/content'
import { rutaAlterna, rutaLocal, separarRuta, tieneIngles } from '../i18n/rutas'

const LanguageContext = createContext(null)
const STORAGE_KEY = 'qperu-lang'

// Idiomas disponibles en el selector del navbar.
// "qu" = quechua sureño unificado (Qhichwa): bloque propio en
// src/i18n/content.js (borrador con revisión nativa pendiente) y en
// src/data/reglamento.js. Ver docs/quechua/README.md.
export const LANGS = ['es', 'en', 'qu']

// En las secciones de src/i18n/rutas.js el idioma inglés lo decide la URL
// (/en/...), igual en el servidor y en el cliente: así la hidratación nunca
// recibe un cambio de contexto (error #421 de React en las rutas diferidas).
// En el resto de páginas se usa el idioma guardado.
export function LanguageProvider({ children }) {
  const { pathname, search, hash } = useLocation()
  const navigate = useNavigate()
  const { base, en } = separarRuta(pathname)
  const [stored, setStored] = useState(() => {
    let saved
    try { if (typeof window !== 'undefined') saved = localStorage.getItem(STORAGE_KEY) } catch { /* Sin almacenamiento. */ }
    return LANGS.includes(saved) ? saved : 'es'
  })
  const lang = en ? 'en' : stored
  const ubicacion = useRef(null)
  ubicacion.current = { base, en, sufijo: `${search}${hash}`, navigate }

  // Quien entra por una URL inglesa sigue en inglés en las páginas compartidas.
  useEffect(() => { if (en) setStored('en') }, [en])

  // Una sección con gemela inglesa, abierta con el inglés guardado, pasa a /en.
  useEffect(() => {
    if (!en && stored === 'en' && tieneIngles(base)) navigate(`${rutaAlterna(base, 'en')}${search}${hash}`, { replace: true })
  }, [base, en, hash, navigate, search, stored])

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, lang) } catch { /* Mantener el idioma de la sesión. */ }
    document.documentElement.setAttribute('lang', lang)
  }, [lang])

  const setLang = useCallback((id) => {
    const { base: actual, en: enIngles, sufijo, navigate: ir } = ubicacion.current
    setStored(id)
    if (tieneIngles(actual) && (id === 'en') !== enIngles) ir(`${rutaAlterna(actual, id)}${sufijo}`)
  }, [])

  // El valor solo cambia con el idioma: guardar 'en' al hidratar una URL
  // inglesa no avisa a los consumidores.
  const value = useMemo(() => ({ lang, setLang, t: content[lang] || content.es }), [lang, setLang])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage debe usarse dentro de LanguageProvider')
  return ctx
}

/** Convierte enlaces internos a la URL del idioma activo. */
export function useRutaLocal() {
  const { lang } = useLanguage()
  return useCallback((href) => rutaLocal(href, lang), [lang])
}
