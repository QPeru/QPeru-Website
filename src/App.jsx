import { lazy, Suspense, useEffect, useRef } from 'react'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { Link } from './i18n/Link'
import SeasonController from './seasons/SeasonController'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import VideoBackground from './components/VideoBackground'
import { useLanguage } from './context/LanguageContext'
import { pageMetadata } from './data/seo'
import { RUTAS_EN, separarRuta } from './i18n/rutas'
import { localizarNoticia, NOTICIAS, rutaNoticia } from './data/noticias'
import { areaPorHash } from './data/navegacion'
import { useRouteMotion } from './animations/useRouteMotion'
import { usePageMotion } from './animations/usePageMotion'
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
// Las secciones con versión inglesa se registran también bajo /en.
const rutasEn = RUTAS_EN.map((url) => [`/en${url}`, routes[url]])
const rutasConVideo = new Set(['/mision', '/organizacion', '/sobre-nosotros'])
const NoticiaDetalle = lazy(() => import('./pages/NoticiaDetalle'))

const interfaceCopy = {
  es: ['Ir al contenido', 'Página no encontrada', 'Volver al inicio'],
  en: ['Skip to content', 'Page not found', 'Back to home'],
  qu: ['Qillqaman riy', 'Manam rapita tariykuchu', 'Qallariyman kutiy'],
}

function ScrollManager() {
  const { pathname } = useLocation()
  useRouteMotion()
  usePageMotion(separarRuta(pathname).base)
  return null
}

export default function App() {
  const { pathname, hash } = useLocation()
  const { base: path } = separarRuta(pathname)
  const portadaDeArea = path === '/sobre-nosotros' && areaPorHash(hash)
  const { t, lang } = useLanguage()
  const [skipLink, missing, back] = interfaceCopy[lang]
  const main = useRef(null)
  const noticia = NOTICIAS.find(({ slug }) => rutaNoticia(slug) === path)
  const noEncontrada = <section className="section container"><h1>{missing}</h1><Link to="/">{back}</Link></section>

  useEffect(() => {
    const { title, description, canonical, alternates } = pageMetadata(path, lang, t, noticia && localizarNoticia(noticia, lang))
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
    for (const alterno of document.querySelectorAll('link[rel="alternate"][hreflang]')) alterno.remove()
    if (alternates) document.head.append(...Object.entries(alternates).map(([hreflang, href]) => Object.assign(
      document.createElement('link'), { rel: 'alternate', hreflang, href })))
  }, [lang, noticia, path, t])

  return (
    <>
      {rutasConVideo.has(path) && !portadaDeArea && <VideoBackground />}
      <a className="skip-link" href="#contenido-principal" onClick={(event) => {
        event.preventDefault()
        main.current.focus()
        main.current.scrollIntoView()
      }}>{skipLink}</a>
      <Navbar />
      <main id="contenido-principal" ref={main} tabIndex={-1} data-interior={path === '/' ? undefined : ''}>
        <Suspense fallback={<div className="route-loading" aria-hidden="true" />}>
          <Routes>
            {[...Object.entries(routes), ...rutasEn].map(([url, Page]) => <Route key={url} path={url} element={<Page />} />)}
            {['/noticias/:slug', '/en/noticias/:slug'].map((url) => (
              <Route key={url} path={url} element={noticia ? <NoticiaDetalle noticia={noticia} /> : noEncontrada} />
            ))}
            <Route path="/actividades" element={<Navigate to="/eventos" replace />} />
            <Route path="*" element={noEncontrada} />
          </Routes>
          <ScrollManager />
          <SeasonController />
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
