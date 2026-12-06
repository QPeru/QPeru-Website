import { useEffect } from 'react'
import { Routes, Route, useLocation, Navigate, matchPath } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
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
function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])

  return null
}

export default function App() {
  const { pathname } = useLocation()

  return (
    <>
      {pathname !== '/' && !matchPath('/reglamento', pathname) && <VideoBackground />}
      <ScrollManager />
      <Navbar />
      <main>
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
        </Routes>
      </main>
      <Footer />
    </>
  )
}
