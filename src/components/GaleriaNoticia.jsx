import { useEffect, useRef, useState } from 'react'
import './GaleriaNoticia.css'

const ayuda = {
  es: 'Pulsa Espacio para pausar o reanudar la portada y usa las flechas para cambiar de foto.',
  en: 'Press Space to pause or resume the slideshow and the arrow keys to change photos.',
  qu: 'Fotokunata samachinaykipaq utaq yapamanta muyuchinaykipaq «Espacio» ñit’iy. Huk fotoman rinaykipaq wach’ikunata ñit’iy.',
}

export default function GaleriaNoticia({ fotos, idioma, children }) {
  const galeria = useRef(null)
  const toque = useRef(null)
  const [indice, setIndice] = useState(0)
  const [reproducir, setReproducir] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const reducir = matchMedia('(prefers-reduced-motion: reduce)')
    const ajustar = () => setReproducir(!reducir.matches)
    ajustar()
    reducir.addEventListener('change', ajustar)
    let enPantalla = false
    const visibilidad = () => setVisible(enPantalla && !document.hidden)
    const observador = new IntersectionObserver(([entrada]) => {
      enPantalla = entrada.intersectionRatio >= .3
      visibilidad()
    }, { threshold: .3 })
    observador.observe(galeria.current)
    document.addEventListener('visibilitychange', visibilidad)
    return () => {
      observador.disconnect()
      document.removeEventListener('visibilitychange', visibilidad)
      reducir.removeEventListener('change', ajustar)
    }
  }, [])

  useEffect(() => {
    if (!reproducir || !visible) return
    const temporizador = setInterval(() => setIndice(i => (i + 1) % fotos.length), 5000)
    return () => clearInterval(temporizador)
  }, [reproducir, visible, fotos.length])

  function cambiar(paso) {
    setReproducir(false)
    setIndice(i => (i + paso + fotos.length) % fotos.length)
  }

  function teclado(evento) {
    if (evento.key === ' ' || evento.key === 'Enter') {
      evento.preventDefault()
      if (!evento.repeat) setReproducir(v => !v)
    } else if (evento.key === 'ArrowLeft' || evento.key === 'ArrowRight') {
      evento.preventDefault()
      cambiar(evento.key === 'ArrowRight' ? 1 : -1)
    }
  }

  function deslizar(evento) {
    const origen = toque.current
    toque.current = null
    if (!origen) return
    const fin = evento.changedTouches[0]
    const dx = fin.clientX - origen.clientX
    if (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(fin.clientY - origen.clientY)) cambiar(dx < 0 ? 1 : -1)
  }

  return (
    <div className="nt-album" ref={galeria} role="group" tabIndex={0} aria-label={ayuda[idioma]}
      aria-keyshortcuts="Space Enter ArrowLeft ArrowRight" onKeyDown={teclado}
      onClick={() => { if (window.getSelection()?.isCollapsed) setReproducir(v => !v) }}
      onTouchStart={e => { toque.current = e.touches.length === 1 ? e.touches[0] : null }}
      onTouchCancel={() => { toque.current = null }} onTouchEnd={deslizar}>
      <div className="nt-articulo__fondo nt-album__fotos" aria-hidden="true" data-animation-disabled="true">
        {fotos.map((foto, i) => (
          <img key={foto.src} src={foto.src} width={foto.width} height={foto.height}
            fetchpriority={i === 0 ? 'high' : 'low'} draggable={false}
            alt="" aria-hidden={indice !== i} />
        ))}
      </div>
      {children}
    </div>
  )
}
