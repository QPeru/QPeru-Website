import { useEffect, useRef, useState } from 'react'
import CampoEstelar from './CampoEstelar'
import { drawMachuPicchu } from './misionIlustraciones'

const nodosAndinos = [[.52, .31], [.64, .21], [.73, .36], [.84, .18], [.91, .33], [.98, .23]]

function dibujarConexiones(context, width, height) {
  context.save()
  context.lineWidth = .75
  context.strokeStyle = '#e0b04a55'
  context.fillStyle = '#ffc56db0'
  context.beginPath()
  for (const [index, [x, y]] of nodosAndinos.entries()) {
    if (index === 0) context.moveTo(x * width, y * height)
    else context.lineTo(x * width, y * height)
  }
  context.stroke()
  for (const [x, y] of nodosAndinos) {
    context.beginPath()
    context.arc(x * width, y * height, 1.6, 0, Math.PI * 2)
    context.fill()
  }
  context.restore()
}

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
  const [dibujado, marcarDibujado] = useState(false)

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
      const ratio = Math.min(devicePixelRatio || 1, 1.8)
      const escala = [width, height, ratio].join(':')
      if (escala === escalaAnterior) return
      escalaAnterior = escala
      canvas.width = Math.ceil(width * ratio)
      canvas.height = Math.ceil(height * ratio)
      context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0)
      context.save()
      drawMachuPicchu(context, width, height)
      context.restore()
      dibujarConexiones(context, width, height)
      marcarDibujado(true)
    }
    const tamano = new ResizeObserver(([entrada]) => {
      medidas = entrada.contentRect
      dibujar()
    })
    const presencia = new IntersectionObserver(([entrada]) => {
      cerca = entrada.isIntersecting
      dibujar()
    }, { rootMargin: '240px' })
    tamano.observe(canvas)
    presencia.observe(canvas)
    return () => {
      tamano.disconnect()
      presencia.disconnect()
    }
  }, [])

  return <canvas className="qi-andes" data-dibujado={dibujado ? '' : undefined} ref={ref} aria-hidden="true" />
}
