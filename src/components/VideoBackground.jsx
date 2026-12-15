import { useEffect, useRef } from 'react'
import { afterPageLoad } from '../hooks/afterPageLoad'
import { mobilePortrait } from '../data/media'

// Fondo de video en bucle: quantum.mp4 (5.088s, 1728x992), mudo y sin
// controles. Donde el navegador admite `playbackRate` negativo (Safari) se
// reproduce "ida y vuelta" para que el reinicio no se note —el mismo
// efecto del archivo boomerang de 17MB que ya no usamos—; el resto
// (Chrome, Firefox…) cae al `loop` nativo. Si la marcha atrás anunciada
// no funciona de verdad, se desactiva sola y manda el loop. Autoplay
// bloqueado → se reintenta en el primer clic o tecla; pestaña oculta →
// se pausa para no gastar CPU.
export default function VideoBackground() {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const reducir = matchMedia('(prefers-reduced-motion: reduce)')
    const compacto = matchMedia(mobilePortrait)
    let montado = true
    let listo = false
    let cerca = window.scrollY < window.innerHeight

    // Firefox lanza NotSupportedError y Chrome/-Edge aceptan el valor pero
    // reproducen hacia adelante: solo confiamos en la marcha atrás si el
    // atributo se queda en negativo (y aun así se verifica en marcha).
    let reverseOK = false
    try {
      video.playbackRate = -1
      reverseOK = video.playbackRate === -1
    } catch {
      reverseOK = false
    }
    video.playbackRate = 1

    const BOUNCE = 0.5 // margen (s) en cada extremo antes de invertir
    let forward = true
    let watchdog = 0

    const heal = () => {
      // El navegador anunció marcha atrás pero no la aplica: volver a
      // avance y dejar que mande el `loop` nativo.
      clearTimeout(watchdog)
      reverseOK = false
      forward = true
      video.playbackRate = 1
    }

    // Si tras poner marcha atrás el tiempo no baja (navegador que no la
    // aplica de verdad, o se quedó helado), se revierte el intento. Un
    // corte de buffer no cuenta: si readyState está bajo, se reintenta.
    const armWatchdog = (pos) => {
      clearTimeout(watchdog)
      watchdog = setTimeout(() => {
        if (forward) return
        if (video.currentTime < pos - 0.1) return // sí está retrocediendo
        if (video.paused || video.readyState < video.HAVE_FUTURE_DATA) {
          return armWatchdog(pos) // pausado o cortando buffer: aún no se sabe
        }
        heal()
      }, 800)
    }

    const onTimeUpdate = () => {
      if (!reverseOK || !Number.isFinite(video.duration)) return
      const t = video.currentTime
      if (forward) {
        if (t >= video.duration - BOUNCE) {
          forward = false
          video.playbackRate = -1
          armWatchdog(t)
        }
      } else if (t <= BOUNCE) {
        clearTimeout(watchdog)
        forward = true
        video.playbackRate = 1
      }
    }

    const retry = () => {
      window.removeEventListener('pointerdown', retry)
      window.removeEventListener('keydown', retry)
      play()
    }

    const play = () => {
      if (!listo || document.hidden || reducir.matches || !cerca) return
      const fuente = compacto.matches ? '/videos/fondos/quantum-mobile.mp4' : '/videos/fondos/quantum.mp4'
      if (video.getAttribute('src') !== fuente) video.src = fuente
      if (!video.paused) return
      video.muted = true
      const p = video.play()
      if (p !== undefined) {
        p.catch((error) => {
          if (!montado || error.name === 'AbortError' || reducir.matches || document.hidden) return
          window.addEventListener('pointerdown', retry, { once: true })
          window.addEventListener('keydown', retry, { once: true })
        })
      }
    }

    // Red de seguridad: si el video se para en un extremo (p. ej. llegando
    // a 0 reproduciendo marcha atrás), se vuelve a avance desde el inicio.
    const onEnded = () => {
      clearTimeout(watchdog)
      forward = true
      video.playbackRate = 1
      video.currentTime = 0
      play()
    }

    const onVisibility = () => (document.hidden || reducir.matches || !cerca ? video.pause() : play())
    const onScroll = () => {
      const siguiente = window.scrollY < window.innerHeight
      if (cerca !== siguiente) {
        cerca = siguiente
        onVisibility()
      }
    }

    video.addEventListener('timeupdate', onTimeUpdate)
    video.addEventListener('ended', onEnded)
    const cancelarInicio = afterPageLoad(() => {
      listo = true
      onVisibility()
    })
    window.addEventListener('scroll', onScroll, { passive: true })
    compacto.addEventListener('change', onVisibility)
    document.addEventListener('visibilitychange', onVisibility)
    reducir.addEventListener('change', onVisibility)
    return () => {
      montado = false
      cancelarInicio()
      window.removeEventListener('scroll', onScroll)
      compacto.removeEventListener('change', onVisibility)
      video.pause()
      if (video.hasAttribute('src')) {
        video.removeAttribute('src')
        video.load()
      }
      clearTimeout(watchdog)
      video.removeEventListener('timeupdate', onTimeUpdate)
      video.removeEventListener('ended', onEnded)
      document.removeEventListener('visibilitychange', onVisibility)
      reducir.removeEventListener('change', onVisibility)
      window.removeEventListener('pointerdown', retry)
      window.removeEventListener('keydown', retry)
    }
  }, [])

  return (
    <video
      ref={videoRef}
      className="video-bg"
      poster="/imagenes/portada/quantum-poster.webp"
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
    />
  )
}
