import { useEffect, useRef } from 'react'
import { ESTELAR } from './paletasEscena'
import { usePaletaEscena } from '../hooks/usePaletaEscena'
import './CampoEstelar.css'

// Cada estrella y átomo guarda un índice de tono; el color sale de la paleta
// activa al dibujar (ver paletasEscena.js).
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
      tono: i % 3,
      destello: i % 31 === 0,
    }
  })
}

function crearAtomos(ancho, alto) {
  const columnas = ancho < 680 ? [0.11, 0.88] : [0.12, 0.49, 0.87]
  const filas = Math.max(3, Math.ceil(alto / 290))

  return Array.from({ length: filas }, (_, fila) =>
    columnas.map((columna, i) => ({
      x: columna + (Math.random() - 0.5) * 0.095,
      y: (fila + 0.19 + Math.random() * 0.62) / filas,
      radio: (25 + Math.random() * 25) * (ancho < 680 ? 0.68 : 1),
      fase: Math.random() * vuelta,
      tono: (fila + i) % 3,
    }))
  ).flat()
}

function dibujarAtomo(ctx, atomo, ancho, alto, tiempo, paleta) {
  const { x, y, radio, fase } = atomo
  const color = paleta.tonos[atomo.tono]
  ctx.save()
  ctx.translate(x * ancho + Math.sin(tiempo * 0.34 + fase) * 9, y * alto + Math.cos(tiempo * 0.42 + fase) * 11)
  ctx.rotate(fase + tiempo * 0.16)
  ctx.strokeStyle = color
  ctx.fillStyle = color
  ctx.globalAlpha = (0.33 + Math.sin(tiempo * 0.9 + fase) * 0.09) * paleta.opacidad
  ctx.lineWidth = 1

  for (let i = 0; i < 3; i++) {
    ctx.beginPath()
    ctx.ellipse(0, 0, radio, radio * 0.36, i * vuelta / 6, 0, vuelta)
    ctx.stroke()
  }

  const angulo = fase + tiempo * 1.1
  ctx.globalAlpha = 0.65 * paleta.opacidad
  ctx.beginPath()
  ctx.arc(0, 0, radio * 0.075, 0, vuelta)
  ctx.moveTo(Math.cos(angulo) * radio + 2, Math.sin(angulo) * radio * 0.36)
  ctx.arc(Math.cos(angulo) * radio, Math.sin(angulo) * radio * 0.36, 2, 0, vuelta)
  ctx.fill()
  ctx.restore()
}

export default function CampoEstelar({ className, conAtomos = false }) {
  const ref = useRef(null)
  const { paleta, alCambiar } = usePaletaEscena(ref, ESTELAR)

  useEffect(() => {
    const canvas = ref.current
    const pagina = canvas.parentElement
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducir = matchMedia('(prefers-reduced-motion: reduce)')
    let estrellas = []
    let atomos = []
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
      const { tonos, opacidad } = paleta.current
      for (const estrella of estrellas) {
        const { tamano, brillo } = estrella
        const x = (estrella.x * ancho + tiempo * estrella.velocidadX % ancho + desplazamientoX * tamano + ancho * 2) % ancho
        const y = (estrella.y * alto - tiempo * estrella.velocidadY % alto + desplazamientoY * tamano + alto * 2) % alto
        const luz = 0.76 + Math.sin(estrella.fase + tiempo * estrella.frecuencia) * 0.24
        ctx.fillStyle = tonos[estrella.tono]

        if (estrella.destello) {
          ctx.globalAlpha = brillo * luz * 0.25 * opacidad
          ctx.fillRect(x - tamano * 2.2, y - 0.36, tamano * 4.4, 0.72)
          ctx.fillRect(x - 0.36, y - tamano * 1.75, 0.72, tamano * 3.5)
        }
        ctx.globalAlpha = brillo * luz * opacidad
        ctx.fillRect(x - tamano / 2, y - tamano / 2, tamano, tamano)
      }
      ctx.globalAlpha = 1
      for (const atomo of atomos) dibujarAtomo(ctx, atomo, ancho, alto, tiempo, paleta.current)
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
      if (conAtomos) atomos = crearAtomos(ancho, alto)
      dibujar()
      sincronizar()
    })
    const vista = new IntersectionObserver(([entrada]) => {
      visible = entrada.isIntersecting
      sincronizar()
    })
    // cambio de tema: repinta ya (sin bucle con movimiento reducido o fuera de vista)
    alCambiar.current = () => { if (ancho && alto) dibujar() }
    tamano.observe(pagina)
    vista.observe(pagina)
    reducir.addEventListener('change', sincronizar)
    document.addEventListener('visibilitychange', sincronizar)
    pagina.addEventListener('pointermove', moverPuntero)
    pagina.addEventListener('pointerleave', centrarPuntero)

    return () => {
      alCambiar.current = null
      cancelAnimationFrame(frame)
      tamano.disconnect()
      vista.disconnect()
      reducir.removeEventListener('change', sincronizar)
      document.removeEventListener('visibilitychange', sincronizar)
      pagina.removeEventListener('pointermove', moverPuntero)
      pagina.removeEventListener('pointerleave', centrarPuntero)
    }
  }, [conAtomos, paleta, alCambiar])

  return <canvas className={`campo-estelar ${className}`} aria-hidden="true" ref={ref} />
}
