import { useEffect, useRef } from 'react'
import './EventosSeccion.css'

export default function CabeceraEditorial({ titulo, subtitulo, imagen, imagenMovil, fondoVideo = false }) {
  const frame = useRef(0)

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  function moverFondo(evento) {
    if (!imagen || !evento.isPrimary || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const cabecera = evento.currentTarget
    const { clientX, clientY } = evento
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      const { left, top, width, height } = cabecera.getBoundingClientRect()
      const x = Math.min(1, Math.max(-1, ((clientX - left) / width) * 2 - 1))
      const y = Math.min(1, Math.max(-1, ((clientY - top) / height) * 2 - 1))

      cabecera.style.setProperty('--ev-puntero-x', x.toFixed(3))
      cabecera.style.setProperty('--ev-puntero-y', y.toFixed(3))
      cabecera.dataset.interactivo = 'true'
    })
  }

  function centrarFondo({ currentTarget, isPrimary }) {
    if (!imagen || !isPrimary) return

    cancelAnimationFrame(frame.current)
    currentTarget.style.removeProperty('--ev-puntero-x')
    currentTarget.style.removeProperty('--ev-puntero-y')
    delete currentTarget.dataset.interactivo
  }

  return (
    <div
      className={`ev-hero ev-hero--archivo${fondoVideo ? ' ev-hero--video hero-blend' : ''}`}
      onPointerMove={moverFondo}
      onPointerDown={moverFondo}
      onPointerLeave={centrarFondo}
      onPointerCancel={centrarFondo}
      onLostPointerCapture={centrarFondo}
      onPointerUp={(evento) => {
        if (evento.pointerType !== 'mouse') centrarFondo(evento)
      }}
    >
      {imagen && (
        <div className="ev-hero__escena" aria-hidden="true">
          <div className="ev-hero__plano">
            <picture>
              {imagenMovil && <source media="(max-width: 600px)" srcSet={imagenMovil} />}
              <img src={imagen} width="2048" height="768" fetchpriority="high" alt="" draggable={false} />
            </picture>
          </div>
          <div className="ev-hero__reflejo" />
        </div>
      )}
      <div className="container">
        <span className="ev-hero__barra" aria-hidden="true" />
        <h1 className="ev-hero__titulo">{titulo}</h1>
        {subtitulo && <p className="ev-hero__sub">{subtitulo}</p>}
      </div>
    </div>
  )
}
