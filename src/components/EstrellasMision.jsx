import { useEffect, useRef } from 'react'

const colores = ['#c91f32', '#e8ae58', '#ffcf83']
const vuelta = Math.PI * 2

function crearEstrellas(cantidad) {
  return Array.from({ length: cantidad }, (_, i) => {
    const profundidad = Math.random() ** 2
    return {
      x: Math.random(),
      y: Math.random(),
      velocidadX: (Math.random() - 0.5) * (4 + profundidad * 10),
      velocidadY: 3 + profundidad * 11,
      fase: Math.random() * vuelta,
      frecuencia: 0.7 + Math.random() * 1.8,
      tamano: 0.62 + profundidad * 1.25,
      brillo: 0.3 + profundidad * 0.65,
      color: colores[i % colores.length],
      destello: i % 31 === 0,
    }
  })
}

export default function EstrellasMision() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const pagina = canvas.parentElement
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducir = matchMedia('(prefers-reduced-motion: reduce)')
    let estrellas = []
    let ancho = 0
    let alto = 0
    let visible = false
    let frame = 0
    let ultimo = null
    let tiempo = 0
    let punteroX = 0
    let punteroY = 0
    let desplazamientoX = 0
    let desplazamientoY = 0

    function dibujar() {
      desplazamientoX += (punteroX - desplazamientoX) * 0.08
      desplazamientoY += (punteroY - desplazamientoY) * 0.08
      ctx.clearRect(0, 0, ancho, alto)
      for (const estrella of estrellas) {
        const { tamano, brillo } = estrella
        const x = (estrella.x * ancho + tiempo * estrella.velocidadX % ancho + desplazamientoX * tamano + ancho * 2) % ancho
        const y = (estrella.y * alto - tiempo * estrella.velocidadY % alto + desplazamientoY * tamano + alto * 2) % alto
        const luz = 0.76 + Math.sin(estrella.fase + tiempo * estrella.frecuencia) * 0.24
        ctx.fillStyle = estrella.color

        if (estrella.destello) {
          ctx.globalAlpha = brillo * luz * 0.25
          ctx.fillRect(x - tamano * 2.2, y - 0.36, tamano * 4.4, 0.72)
          ctx.fillRect(x - 0.36, y - tamano * 1.75, 0.72, tamano * 3.5)
        }
        ctx.globalAlpha = brillo * luz
        ctx.fillRect(x - tamano / 2, y - tamano / 2, tamano, tamano)
      }
      ctx.globalAlpha = 1
    }

    function animar(ahora) {
      if (ultimo === null || ahora - ultimo >= 30) {
        if (ultimo !== null) tiempo += Math.min(ahora - ultimo, 64) / 1000
        ultimo = ahora
        dibujar()
      }
      frame = requestAnimationFrame(animar)
    }

    function sincronizar() {
      cancelAnimationFrame(frame)
      ultimo = null
      if (visible && !document.hidden && !reducir.matches) frame = requestAnimationFrame(animar)
    }

    function moverPuntero(evento) {
      if (evento.pointerType !== 'mouse' || reducir.matches) return
      const bounds = pagina.getBoundingClientRect()
      punteroX = ((evento.clientX - bounds.left) / bounds.width - 0.5) * 9
      punteroY = ((evento.clientY - bounds.top) / bounds.height - 0.5) * 6
    }

    function centrarPuntero() { punteroX = punteroY = 0 }

    const tamano = new ResizeObserver(([{ contentRect }]) => {
      ancho = contentRect.width
      alto = contentRect.height
      if (!ancho || !alto) return
      const ratio = Math.min(devicePixelRatio || 1, 1.6, 2350 / Math.max(ancho, alto))
      canvas.width = Math.ceil(ancho * ratio)
      canvas.height = Math.ceil(alto * ratio)
      ctx.setTransform(canvas.width / ancho, 0, 0, canvas.height / alto, 0, 0)
      const cantidad = Math.max(380, Math.min(2100, Math.round(ancho * alto / 1170)))
      if (cantidad !== estrellas.length) estrellas = crearEstrellas(cantidad)
      dibujar()
      sincronizar()
    })
    const vista = new IntersectionObserver(([entrada]) => {
      visible = entrada.isIntersecting
      sincronizar()
    })
    tamano.observe(pagina)
    vista.observe(pagina)
    reducir.addEventListener('change', sincronizar)
    document.addEventListener('visibilitychange', sincronizar)
    pagina.addEventListener('pointermove', moverPuntero)
    pagina.addEventListener('pointerleave', centrarPuntero)

    return () => {
      cancelAnimationFrame(frame)
      tamano.disconnect()
      vista.disconnect()
      reducir.removeEventListener('change', sincronizar)
      document.removeEventListener('visibilitychange', sincronizar)
      pagina.removeEventListener('pointermove', moverPuntero)
      pagina.removeEventListener('pointerleave', centrarPuntero)
    }
  }, [])

  return <canvas className="mvv-estrellas" aria-hidden="true" ref={ref} />
}
