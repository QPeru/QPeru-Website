import { pixelRatio } from '../performance/quality'
import { useEffect, useRef } from 'react'
import CampoEstelar from './CampoEstelar'
import { MISION } from './paletasEscena'
import { usePaletaEscena } from '../hooks/usePaletaEscena'

export function useVisibilidad(margen = '0px') {
  const ref = useRef(null)

  useEffect(() => {
    const elemento = ref.current
    let dentro = false
    const actualizar = () => elemento.toggleAttribute('data-visible', dentro && !document.hidden)
    const observer = new IntersectionObserver(([entrada]) => {
      dentro = entrada.isIntersecting
      actualizar()
    }, { rootMargin: margen })
    observer.observe(elemento)
    document.addEventListener('visibilitychange', actualizar)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', actualizar)
    }
  }, [margen])

  return ref
}

export function AmbienteInstitucional() {
  const ref = useVisibilidad()

  return (
    <div className="qi-ambiente" ref={ref} aria-hidden="true">
      <CampoEstelar className="qi-estrellas" />
    </div>
  )
}

export function PaisajeCuantico() {
  const ref = useRef(null)
  const { paleta, alCambiar } = usePaletaEscena(ref, MISION)

  useEffect(() => {
    const canvas = ref.current
    const context = canvas.getContext('2d')
    if (!context) return

    let medidas
    let cerca = false
    let escalaAnterior
    let dibujarPaisaje
    const dibujar = () => {
      if (!cerca || !dibujarPaisaje || !medidas?.width || !medidas.height) return
      const { width, height } = medidas
      const ratio = pixelRatio(1.8)
      // la paleta forma parte de la clave: un cambio de tema obliga a redibujar
      const escala = [width, height, ratio, paleta.current === MISION.claro ? 'claro' : 'oscuro'].join(':')
      if (escala === escalaAnterior) return
      escalaAnterior = escala
      canvas.width = Math.ceil(width * ratio)
      canvas.height = Math.ceil(height * ratio)
      context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0)
      context.save()
      dibujarPaisaje(context, width, height, paleta.current)
      context.restore()
    }
    const tamano = new ResizeObserver(([entrada]) => {
      medidas = entrada.contentRect
      dibujar()
    })
    const presencia = new IntersectionObserver(async ([entrada]) => {
      cerca = entrada.isIntersecting
      if (!cerca) return
      if (!dibujarPaisaje) {
        try {
          const ilustraciones = await import('./misionIlustraciones')
          dibujarPaisaje = ilustraciones.drawMachuPicchu
        } catch {
          // La ilustración es decorativa. Reintentar al volver a la sección.
          return
        }
      }
      dibujar()
    }, { rootMargin: '200px 0px' })
    alCambiar.current = dibujar // si está lejos de la vista, se dibujará al acercarse
    tamano.observe(canvas)
    presencia.observe(canvas)
    return () => {
      cerca = false
      alCambiar.current = null
      tamano.disconnect()
      presencia.disconnect()
    }
  }, [paleta, alCambiar])

  return <div className="qi-andes" aria-hidden="true" data-parallax="decoration" data-reveal="graphic">
    <canvas ref={ref} />
  </div>
}
