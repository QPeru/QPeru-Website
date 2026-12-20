import { pixelRatio } from '../performance/quality'
import { useEffect, useRef } from 'react'
import CampoEstelar from './CampoEstelar'
import { drawMachuPicchu } from './misionIlustraciones'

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

  useEffect(() => {
    const canvas = ref.current
    const context = canvas.getContext('2d')
    if (!context) return

    let medidas
    let cerca = false
    let escalaAnterior
    const dibujar = () => {
      if (!cerca || !medidas?.width || !medidas.height) return
      const { width, height } = medidas
      const ratio = pixelRatio(1.8)
      const escala = [width, height, ratio].join(':')
      if (escala === escalaAnterior) return
      escalaAnterior = escala
      canvas.width = Math.ceil(width * ratio)
      canvas.height = Math.ceil(height * ratio)
      context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0)
      context.save()
      drawMachuPicchu(context, width, height)
      context.restore()
    }
    const tamano = new ResizeObserver(([entrada]) => {
      medidas = entrada.contentRect
      dibujar()
    })
    const presencia = new IntersectionObserver(([entrada]) => {
      cerca = entrada.isIntersecting
      dibujar()
    })
    tamano.observe(canvas)
    presencia.observe(canvas)
    return () => {
      tamano.disconnect()
      presencia.disconnect()
    }
  }, [])

  return <div className="qi-andes" aria-hidden="true" data-parallax="decoration" data-reveal="graphic">
    <canvas ref={ref} />
  </div>
}
