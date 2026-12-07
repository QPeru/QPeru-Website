import { useEffect, useRef } from 'react'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FooterInstitucional from './components/FooterInstitucional'
import Inicio from './pages/Inicio'
import SobreNosotros from './pages/SobreNosotros'
import Eventos from './pages/Eventos'
import ProximosEventos from './pages/ProximosEventos'
import Organizacion from './pages/Organizacion'
import VideoBackground from './components/VideoBackground'
import Reglamento from './pages/Reglamento'
import MisionVisionValores from './pages/MisionVisionValores'
import Solicitud from './pages/Solicitud'
import AcercaDe from './pages/AcercaDe'
import Noticias from './pages/Noticias'
import Articulos from './pages/Articulos'
import './paginasInternas.css'

const rutasConVideo = new Set(['/mision', '/organizacion', '/sobre-nosotros'])

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = pathname === '/' ? document.querySelector(hash) : document.getElementById(hash.slice(1))
      if (el) {
        const reduce = pathname !== '/' && matchMedia('(prefers-reduced-motion: reduce)').matches
        el.scrollIntoView({ behavior: reduce ? 'instant' : 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])

  return null
}

export default function App() {
  const { pathname } = useLocation()
  const main = useRef(null)

  useEffect(() => {
    if (pathname === '/' || matchMedia('(prefers-reduced-motion: reduce)').matches || !main.current.animate) return
    const entrada = main.current.animate([{ opacity: 0.94 }, { opacity: 1 }], { duration: 210, easing: 'ease-out' })
    return () => entrada.cancel()
  }, [pathname])

  return (
    <>
      {rutasConVideo.has(pathname.toLowerCase().replace(/\/$/, '')) && <VideoBackground />}
      <ScrollManager />
      <Navbar />
      <main ref={main} data-interior={pathname === '/' ? undefined : ''}>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/sobre-nosotros" element={<SobreNosotros />} />
          <Route path="/organizacion" element={<Organizacion />} />
          <Route path="/eventos" element={<Eventos />} />
          <Route path="/proximos-eventos" element={<ProximosEventos />} />
          {/* La URL antigua de la sección redirige a la nueva */}
          <Route path="/actividades" element={<Navigate to="/eventos" replace />} />
          <Route path="/reglamento" element={<Reglamento />} />
          <Route path="/mision" element={<MisionVisionValores />} />
          <Route path="/solicitud" element={<Solicitud />} />
          <Route path="/acerca-de" element={<AcercaDe />} />
          {/* Blog → Noticias (subíndice en Navbar, se edita en src/data/noticias.js) */}
          <Route path="/noticias" element={<Noticias />} />
          <Route path="/articulos" element={<Articulos />} />
        </Routes>
      </main>
      {pathname === '/' ? <FooterInstitucional /> : <Footer />}
    </>
  )
}
