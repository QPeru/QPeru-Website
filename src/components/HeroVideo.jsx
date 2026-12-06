import { useEffect, useRef, useState } from 'react'

const videoUrl = `${import.meta.env.BASE_URL}quantum-loop.mp4`
const posterUrl = `${import.meta.env.BASE_URL}quantum-poster.webp`

export default function HeroVideo({ pausar, reproducir }) {
  const videoRef = useRef(null)
  const alternarRef = useRef(null)
  const [mostrarVideo, setMostrarVideo] = useState(false)
  const [pausado, setPausado] = useState(true)

  useEffect(() => {
    const video = videoRef.current
    const hero = video.closest('.qhero')
    const movimientoReducido = window.matchMedia('(prefers-reduced-motion: reduce)')
    const eventos = new AbortController()
    const opciones = { signal: eventos.signal }
    let eleccion
    let visible = false
    let bloqueado = false
    let solicitud = 0

    video.defaultMuted = true
    video.muted = true

    const quiereReproducir = () => eleccion ?? !movimientoReducido.matches
    const puedeReproducir = () => quiereReproducir() && !bloqueado && visible && !document.hidden
    const actualizarControl = () => setPausado(!quiereReproducir() || bloqueado)

    function sincronizar() {
      if (!puedeReproducir()) {
        solicitud++
        video.pause()
        return
      }
      if (!video.hasAttribute('src')) video.src = videoUrl
      if (!video.paused) return

      const intento = ++solicitud
      video.play().catch((error) => {
        if (eventos.signal.aborted || solicitud !== intento || error.name === 'AbortError') return
        bloqueado = true
        actualizarControl()
      })
    }

    alternarRef.current = () => {
      eleccion = !quiereReproducir() || bloqueado
      bloqueado = false
      if (eleccion && video.error) video.load()
      if (!eleccion && movimientoReducido.matches) setMostrarVideo(false)
      actualizarControl()
      sincronizar()
    }

    video.addEventListener('playing', () => {
      if (puedeReproducir()) setMostrarVideo(true)
    }, opciones)
    video.addEventListener('error', () => {
      bloqueado = true
      setMostrarVideo(false)
      actualizarControl()
    }, opciones)
    document.addEventListener('visibilitychange', sincronizar, opciones)
    movimientoReducido.addEventListener('change', ({ matches }) => {
      if (matches) {
        if (eleccion === true) eleccion = undefined
        setMostrarVideo(false)
      }
      actualizarControl()
      sincronizar()
    }, opciones)

    const observador = new IntersectionObserver(([entrada]) => {
      visible = entrada.isIntersecting
      sincronizar()
    })
    observador.observe(hero)
    actualizarControl()

    return () => {
      eventos.abort()
      observador.disconnect()
      alternarRef.current = null
      video.pause()
      if (video.hasAttribute('src')) {
        video.removeAttribute('src')
        video.load()
      }
    }
  }, [])

  const etiqueta = pausado ? reproducir : pausar

  return (
    <>
      <div className="qhero-media" aria-hidden="true">
        <img className="qhero-media__poster" src={posterUrl} alt="" />
        <video
          ref={videoRef}
          className={`qhero-media__video${mostrarVideo ? ' is-visible' : ''}`}
          poster={posterUrl}
          muted
          loop
          playsInline
          disablePictureInPicture
          preload="none"
        />
      </div>
      <button
        className="qhero-media-control"
        type="button"
        aria-label={etiqueta}
        title={etiqueta}
        onClick={() => alternarRef.current?.()}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d={pausado ? 'M8 5v14l12-7z' : 'M7 5h4v14H7zM14 5h4v14h-4z'} />
        </svg>
      </button>
    </>
  )
}
