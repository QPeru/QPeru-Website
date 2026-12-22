import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { normalizePath, pageMetadata } from '../data/seo'

export default function PageMetadata({ contenido }) {
  const { pathname } = useLocation()
  const path = normalizePath(pathname)
  const { lang, t } = useLanguage()
  useEffect(() => {
    const { title, description, canonical } = pageMetadata(path, lang, t, contenido)
    document.title = title
    for (const [selector, value] of [
      ['meta[name="description"]', description], ['meta[property="og:title"]', title],
      ['meta[property="og:description"]', description], ['meta[property="og:url"]', canonical],
      ['meta[property="og:locale"]', { es: 'es_PE', en: 'en_US', qu: 'qu_PE' }[lang]],
      ['meta[name="robots"]', canonical ? 'index, follow' : 'noindex, follow'],
    ]) document.querySelector(selector)?.setAttribute('content', value || '')
    let link = document.querySelector('link[rel="canonical"]')
    if (canonical) {
      if (!link) {
        link = document.createElement('link')
        link.rel = 'canonical'
        document.head.append(link)
      }
      link.href = canonical
    } else {
      link?.remove()
    }
  }, [lang, contenido, path, t])

  return null
}
