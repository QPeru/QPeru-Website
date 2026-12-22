import { lazy, Suspense, useRef } from 'react'
import { Routes, Route, useLocation, Navigate, matchPath } from 'react-router-dom'
import SeasonController from './seasons/SeasonController'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import VideoBackground from './components/VideoBackground'
import { useLanguage } from './context/LanguageContext'
import { normalizePath } from './data/seo'
import PageMetadata from './components/PageMetadata'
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
const rutasConVideo = new Set(['/mision', '/organizacion', '/sobre-nosotros'])
const NoticiaDetalle = lazy(() => import('./pages/NoticiaDetalle'))
const EventoDetalle = lazy(() => import('./pages/EventoDetalle'))
const eventRoute = '/eventos/:slug'

const interfaceCopy = {
  es: ['Ir al contenido', 'Página no encontrada', 'Volver al inicio'],
  en: ['Skip to content', 'Page not found', 'Back to home'],
  qu: ['Qillqaman riy', 'Manam rapita tariykuchu', 'Qallariyman kutiy'],
}

function ScrollManager() {
  const { pathname } = useLocation()
  useRouteMotion()
  usePageMotion(normalizePath(pathname))
  return null
}

export default function App() {
  const { pathname, hash } = useLocation()
  const path = normalizePath(pathname)
  const portadaDeArea = path === '/sobre-nosotros' && areaPorHash(hash)
  const { lang } = useLanguage()
  const [skipLink, missing, back] = interfaceCopy[lang]
  const main = useRef(null)
  const noticia = NOTICIAS.find(({ slug }) => rutaNoticia(slug) === path)
  const noEncontrada = <section className="section container"><h1>{missing}</h1><a href="/">{back}</a></section>

  return (
    <>
      {!matchPath(eventRoute, path) && <PageMetadata contenido={noticia && localizarNoticia(noticia, lang)} />}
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
            {Object.entries(routes).map(([url, Page]) => <Route key={url} path={url} element={<Page />} />)}
            <Route path="/noticias/:slug" element={noticia ? <NoticiaDetalle noticia={noticia} /> : noEncontrada} />
            <Route path={eventRoute} element={<EventoDetalle noEncontrada={noEncontrada} />} />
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
