import { useCallback, useId, useLayoutEffect, useRef, useState } from 'react'
import { mountCurvedCarousel } from './curvedCarouselMotion'
import './QuantumCurvedCarousel.css'

const labels = {
  es: { gallery: 'Galería de fotos de QPerú', carousel: 'carrusel', card: 'foto', of: 'de',
    help: 'Pulsa Intro para ampliar la foto. Usa las flechas para navegar y Espacio para pausar o reanudar.',
    helpSingle: 'Pulsa Intro para ampliar la foto.',
    pause: 'Carrusel en pausa', play: 'Carrusel reanudado', close: 'Cerrar foto ampliada' },
  en: { gallery: 'QPerú photo gallery', carousel: 'carousel', card: 'photo', of: 'of',
    help: 'Press Enter to enlarge the photo. Use the arrow keys to browse and Space to pause or resume.',
    helpSingle: 'Press Enter to enlarge the photo.',
    pause: 'Carousel paused', play: 'Carousel resumed', close: 'Close enlarged photo' },
  // REVISAR: terminología de los controles y préstamos para el teclado.
  qu: { gallery: 'QPerúp fotonkuna', carousel: 'Muyuq fotokuna', card: 'foto', of: '/',
    help: 'Fotota hatunyachinaykipaq «Enter» ñit’iy. Huk fotoman rinaykipaq ichuqman utaq pañaman rikuchiq wach’ita ñit’iy. Samachinaykipaq utaq yapamanta muyuchinaykipaq «Espacio» ñit’iy.',
    helpSingle: 'Fotota hatunyachinaykipaq «Enter» ñit’iy.',
    pause: 'Muyuy samachisqa', play: 'Muyuy yapamanta qallarisqa', close: 'Hatunyachisqa fotota wichq’ay' },
}

function FotoAmpliada({ foto, idioma, titulo, cerrar, etiquetaCerrar }) {
  const dialogo = useRef(null)
  const pulsoFuera = useRef(false)
  const tituloId = useId()

  useLayoutEffect(() => {
    const elemento = dialogo.current
    elemento.showModal()
    return () => {
      elemento.close()
      if (foto.foco?.isConnected) foto.foco.focus({ preventScroll: true })
    }
  }, [foto])

  return (
    <dialog className="qcc-zoom" ref={dialogo} aria-labelledby={tituloId}
      style={{ '--qcc-zoom-proporcion': foto.slide.width && foto.slide.height ? foto.slide.width / foto.slide.height : 4 / 3 }}
      onCancel={(event) => { event.preventDefault(); cerrar() }}
      onPointerDown={(event) => { pulsoFuera.current = event.target === event.currentTarget }}
      onClick={(event) => {
        if (pulsoFuera.current && event.target === event.currentTarget) cerrar()
        pulsoFuera.current = false
      }}>
      <figure className="qcc-zoom-contenido">
        <img src={foto.slide.src} alt={foto.slide.alt?.[idioma] || ''} width={foto.slide.width} height={foto.slide.height} />
        <figcaption id={tituloId}>{titulo}</figcaption>
        <button className="qcc-zoom-cerrar" type="button" onClick={cerrar} aria-label={etiquetaCerrar}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        </button>
      </figure>
    </dialog>
  )
}

export default function QuantumCurvedCarousel({ slides, idioma = 'es', cycleSeconds = 35 }) {
  const stage = useRef(null)
  const controller = useRef(null)
  const helpId = useId()
  const [announcement, setAnnouncement] = useState('')
  const [fotoAmpliada, setFotoAmpliada] = useState(null)
  const copy = labels[idioma] || labels.es
  const count = slides.length
  const repetitions = count > 1 ? Math.ceil(8 / count) : 1

  const ampliar = useCallback((card) => {
    const slide = slides[Number(card.dataset.indice)]
    if (!slide) return
    controller.current?.setPhotoOpen(true)
    setFotoAmpliada({ slide, foco: document.activeElement === card ? card : null })
  }, [slides])

  useLayoutEffect(() => {
    if (!count) return
    const instance = mountCurvedCarousel(stage.current, {
      length: count,
      cycleSeconds,
      onPlaybackChange: (playing) => setAnnouncement(playing ? copy.play : copy.pause),
      onPhotoOpen: ampliar,
    })
    controller.current = instance
    return () => {
      instance.destroy()
      controller.current = null
    }
  }, [slides, count, cycleSeconds, copy, ampliar])

  if (!count) return null

  const name = (slide) => slide.titulo[idioma] || slide.titulo.es
  const describe = (index) => `${name(slides[index])} · ${copy.card} ${index + 1} ${copy.of} ${count}`

  function move(direction) {
    if (!controller.current) return
    const index = controller.current.move(direction)
    setAnnouncement(describe(index))
  }

  function keyboard(event) {
    const card = event.target.closest('.qcc-card')
    if (!card || event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key === 'Enter') {
      event.preventDefault()
      if (!event.repeat) ampliar(card)
      return
    }
    if (count < 2) return
    if (event.key === ' ') {
      event.preventDefault()
      if (!event.repeat) controller.current?.togglePlaying()
      return
    }
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    move(event.key === 'ArrowRight' ? 1 : -1)
  }

  function cerrarFoto() {
    setFotoAmpliada(null)
    controller.current?.setPhotoOpen(false)
  }

  return (
    <section id="galeria" className="qcc" aria-label={copy.gallery} aria-roledescription={copy.carousel} onKeyDown={keyboard}>
      <span className="qcc-sr" id={helpId}>{count > 1 ? copy.help : copy.helpSingle}</span>
      <div className="qcc-stage" ref={stage}>
        {Array.from({ length: repetitions }, (_, repeat) => slides.map((slide, index) => (
          <figure className="qcc-card" key={`${slide.id}-${repeat}`} role="button" aria-haspopup="dialog"
            aria-label={describe(index)} aria-describedby={helpId} tabIndex={-1} data-indice={index}
            onClick={(event) => { if (event.detail === 0) ampliar(event.currentTarget) }}
            data-portrait={slide.vertical || undefined} data-horizontal={slide.horizontal || undefined}>
            <img data-src={slide.miniatura || slide.src} alt={slide.alt?.[idioma] || ''} decoding="async" draggable={false}
              style={{ objectPosition: slide.posicion }}
              onError={(event) => { event.currentTarget.hidden = true }} />
            <figcaption aria-hidden="true"><span>{name(slide)}</span></figcaption>
          </figure>
        )))}
      </div>
      <span className="qcc-sr" role="status">{announcement}</span>
      {fotoAmpliada && (
        <FotoAmpliada foto={fotoAmpliada} idioma={idioma} titulo={name(fotoAmpliada.slide)}
          cerrar={cerrarFoto} etiquetaCerrar={copy.close} />
      )}
    </section>
  )
}
