import { lazy, Suspense, useEffect, useRef } from 'react'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import VideoBackground from './components/VideoBackground'
import { useLanguage } from './context/LanguageContext'
import { normalizePath, pageMetadata } from './data/seo'
import { localizarNoticia, NOTICIAS, rutaNoticia } from './data/noticias'
import { esHashInvestigacion } from './data/navegacionInvestigacion'
import './paginasInternas.css'

const routes = {
  '/': lazy(() => import('./pages/Inicio')),
  '/sobre-nosotros': lazy(() => import('./pages/SobreNosotros')),
  '/organizacion': lazy(() => import('./pages/Organizacion')),
  '/eventos': lazy(() => import('./pages/Eventos')),
  '/proximos-eventos': lazy(() => import('./pages/ProximosEventos')),
  '/reglamento': lazy(() => import('./pages/Reglamento')),
  '/mision': lazy(() => import('./pages/MisionVisionValores')),
  '/solicitud': lazy(() => import('./pages/Solicitud')),
  '/acerca-de': lazy(() => import('./pages/AcercaDe')),
  '/noticias': lazy(() => import('./pages/Noticias')),
  '/articulos': lazy(() => import('./pages/Articulos')),
}
const rutasConVideo = new Set(['/mision', '/organizacion', '/sobre-nosotros'])
const NoticiaDetalle = lazy(() => import('./pages/NoticiaDetalle'))

const interfaceCopy = {
  es: ['Ir al contenido', 'Página no encontrada', 'Volver al inicio'],
  en: ['Skip to content', 'Page not found', 'Back to home'],
  qu: ['Qillqaman riy', 'Manam rapita tariykuchu', 'Qallariyman kutiy'],
}

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
        el.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])

  return null
}

export default function App() {
  const { pathname, hash } = useLocation()
  const path = normalizePath(pathname)
  const { t, lang } = useLanguage()
  const [skipLink, missing, back] = interfaceCopy[lang]
  const main = useRef(null)
  const noticia = NOTICIAS.find(({ slug }) => rutaNoticia(slug) === path)
  const noEncontrada = <section className="section container"><h1>{missing}</h1><a href="/">{back}</a></section>

  useEffect(() => {
    const { title, description, canonical } = pageMetadata(path, lang, t, noticia && localizarNoticia(noticia, lang))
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
  }, [lang, noticia, path, t])

  useEffect(() => {
    if (pathname === '/' || matchMedia('(prefers-reduced-motion: reduce)').matches || !main.current.animate) return
    const entrada = main.current.animate([{ opacity: 0.94 }, { opacity: 1 }], { duration: 210, easing: 'ease-out' })
    return () => entrada.cancel()
  }, [pathname])

  return (
    <>
      {rutasConVideo.has(path) && !(path === '/sobre-nosotros' && esHashInvestigacion(hash)) && <VideoBackground />}
      <a className="skip-link" href="#contenido-principal" onClick={(event) => {
        event.preventDefault()
        main.current.focus()
        main.current.scrollIntoView()
      }}>{skipLink}</a>
      <Navbar />
      <main id="contenido-principal" ref={main} tabIndex={-1} data-interior={path === '/' ? undefined : ''}>
        <Suspense fallback={<div className="route-loading" aria-hidden="true" />}>
          <Routes>
            {Object.entries(routes).map(([url, Page]) => <Route key={url} path={url} element={<Page />} />)}
            <Route path="/noticias/:slug" element={noticia ? <NoticiaDetalle noticia={noticia} /> : noEncontrada} />
            <Route path="/actividades" element={<Navigate to="/eventos" replace />} />
            <Route path="*" element={noEncontrada} />
          </Routes>
          <ScrollManager />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
