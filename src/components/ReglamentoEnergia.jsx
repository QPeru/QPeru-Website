import { useEffect, useRef } from 'react'
import { REGLAMENTO } from './paletasEscena'
import { usePaletaEscena } from '../hooks/usePaletaEscena'

const VUELTA = Math.PI * 2
const CICLO = 24_000
// El color de cada órbita sale de la paleta (REGLAMENTO.*.orbitas[i])
const ORBITAS = [
  { curva: [[.445, 1.02], [.49, .46], [.59, .05], [.735, -.08]], periodo: 8000, fase: .42 },
  { curva: [[.54, .83], [.55, .32], [.66, .20], [.78, .49]], periodo: 12000, fase: .57 },
  { curva: [[.72, .76], [.82, .36], [.94, -.02], [1.035, .28]], periodo: 6000, fase: .71 },
]

function puntoCurva(curva, t) {
  const resto = 1 - t
  const [a, b, c, d] = curva
  return [
    resto ** 3 * a[0] + 3 * resto ** 2 * t * b[0] + 3 * resto * t ** 2 * c[0] + t ** 3 * d[0],
    resto ** 3 * a[1] + 3 * resto ** 2 * t * b[1] + 3 * resto * t ** 2 * c[1] + t ** 3 * d[1],
  ]
}

function ajustarLienzo(lienzo, ctx, limite) {
  const { width, height } = lienzo.getBoundingClientRect()
  if (!width || !height) return null
  const escala = Math.min(window.devicePixelRatio || 1, width < 680 ? 1.25 : 1.65, Math.sqrt(limite / (width * height)))
  lienzo.width = Math.ceil(width * escala)
  lienzo.height = Math.ceil(height * escala)
  ctx.setTransform(escala, 0, 0, escala, 0, 0)
  return { ctx, width, height, compacto: width < 680 }
}

function crearCampo(campo) {
  const { width, height, compacto } = campo
  const origenX = width * (compacto ? .59 : .793)
  const origenY = height * (compacto ? .79 : .66)
  const radio = Math.min(width * (compacto ? .46 : .15), height * .68)
  const cupula = []
  const filas = compacto ? 17 : 27
  const columnas = compacto ? 40 : 79
  for (let fila = 1; fila <= filas; fila++) {
    const latitud = fila / (filas + 1) * (Math.PI * .55)
    const anillo = Math.sin(latitud)
    for (let columna = 0; columna < columnas; columna++) {
      const longitud = (columna + fila * .36) / columnas * Math.PI
      const profundidad = Math.sin(longitud) * anillo
      const x = Math.cos(longitud) * anillo
      const y = Math.cos(latitud) * .96 - profundidad * .13
      const variacion = ((fila * 73 + columna * 37) % 101) / 101
      cupula.push({
        x: origenX + x * radio,
        y: origenY - y * radio,
        fase: longitud * 2 + latitud * 4,
        tamano: .47 + profundidad * .59,
        brillo: .24 + profundidad * .36 + variacion * .22,
        rojo: x > .33,
      })
    }
  }

  const proyectar = ([x, y]) => [
    width * (compacto ? .55 + (x - .69) * 1.63 : x),
    height * (compacto ? .43 + y * .55 : y),
  ]
  const orbitas = ORBITAS.map(({ curva, ...orbita }, indice) => {
    const puntos = curva.map(proyectar)
    const trazo = new Path2D()
    trazo.moveTo(...puntos[0])
    trazo.bezierCurveTo(...puntos[1], ...puntos[2], ...puntos[3])
    return { ...orbita, indice, puntos, trazo }
  })

  return { ...campo, cupula, orbitas }
}

function brillo(ctx, x, y, radio, color, opacidad) {
  const halo = ctx.createRadialGradient(x, y, 0, x, y, radio)
  halo.addColorStop(0, `rgba(${color}, ${opacidad})`)
  halo.addColorStop(.26, `rgba(${color}, ${opacidad * .36})`)
  halo.addColorStop(1, `rgba(${color}, 0)`)
  ctx.fillStyle = halo
  ctx.fillRect(x - radio, y - radio, radio * 2, radio * 2)
}

function pintarCampo({ ctx, width, height, compacto, cupula, orbitas }, tiempo, p) {
  ctx.clearRect(0, 0, width, height)
  const fase = tiempo / 12000 * VUELTA
  for (const punto of cupula) {
    const movimiento = fase + punto.fase
    const intensidad = punto.brillo * (.78 + .22 * Math.cos(movimiento))
    ctx.globalAlpha = intensidad
    ctx.fillStyle = punto.rojo ? p.cupula[0] : p.cupula[1]
    ctx.fillRect(punto.x + Math.sin(movimiento) * .85, punto.y + Math.cos(movimiento) * .73, punto.tamano, punto.tamano)
  }
  ctx.globalAlpha = 1
  ctx.lineCap = 'round'
  for (const { indice, fase: desfase, periodo, puntos, trazo } of orbitas) {
    const color = p.orbitas[indice]
    ctx.strokeStyle = `rgba(${color}, .07)`
    ctx.lineWidth = 4
    ctx.stroke(trazo)
    ctx.strokeStyle = `rgba(${color}, .45)`
    ctx.lineWidth = .95
    ctx.stroke(trazo)
    const avance = (desfase + tiempo / periodo) % 1

    // La envolvente llega a cero en los extremos de cada trazo abierto.
    // El siguiente destello comienza en la misma fase de luz, sin reinicio visible.
    for (let i = 0; i < 14; i++) {
      const tramo = (avance - i * .010 + 1) % 1
      const fin = Math.min(1, tramo + .011)
      const intensidad = Math.sin(tramo * Math.PI) ** 2 * (1 - i / 14)
      ctx.beginPath()
      ctx.moveTo(...puntoCurva(puntos, tramo))
      ctx.lineTo(...puntoCurva(puntos, fin))
      ctx.strokeStyle = `rgba(${color}, ${intensidad})`
      ctx.lineWidth = 1.2 + intensidad * 1.7
      ctx.stroke()
    }
    for (const [desplazamiento, fuerza] of [[0, 1], [.34, .37]]) {
      const t = (avance + desplazamiento) % 1
      const [x, y] = puntoCurva(puntos, t)
      const pulso = Math.sin(t * Math.PI) ** 2 * fuerza
      if (p.halo) brillo(ctx, x, y, (compacto ? 15 : 28) * fuerza, color, pulso * .92)
      ctx.fillStyle = `rgba(${p.nucleo}, ${pulso * .93})`
      ctx.beginPath()
      ctx.arc(x, y, 1.2 + pulso * 1.6, 0, VUELTA)
      ctx.fill()
    }
  }
}

function pintarOnda({ ctx, width, height, compacto }, tiempo, p) {
  ctx.clearRect(0, 0, width, height)
  const fase = tiempo / 8000 * VUELTA
  const columnas = compacto ? 76 : 185
  const filas = compacto ? 10 : 16
  for (let fila = 0; fila < filas; fila++) {
    const z = fila / (filas - 1)
    const proyectarY = (x) =>
      height * (.56 + z * .39
        + Math.sin(x * VUELTA * 2.55 - fase + z * 2.6 + .4) * (.20 - z * .08)
        + Math.sin(x * VUELTA * 1.17 + fase - z * 1.7) * .12)
    ctx.beginPath()
    for (let columna = 0; columna <= columnas; columna++) {
      const t = columna / columnas
      ctx.lineTo(t * width, proyectarY(t))
    }
    if (fila === 0) {
      ctx.strokeStyle = `rgba(${p.ondaResplandor}, .21)`
      ctx.lineWidth = 8
      ctx.stroke()
      ctx.strokeStyle = `rgba(${p.ondaLinea}, .9)`
      ctx.lineWidth = 1.65
    } else {
      ctx.strokeStyle = `rgba(${p.ondaFina}, ${.24 * (1 - z) ** 2})`
      ctx.lineWidth = .62
    }
    ctx.stroke()

    ctx.beginPath()
    for (let columna = 0; columna < columnas; columna++) {
      const t = (columna + z * .42) / columnas
      const lado = .61 + z * .38
      ctx.rect(t * width, proyectarY(t), lado, lado)
    }
    const [r, g, b, paso] = p.ondaPuntos
    ctx.fillStyle = `rgba(${r}, ${g + fila * paso}, ${b}, ${(1 - z) ** 1.4 * .72 + .10})`
    ctx.fill()
  }
}

export default function ReglamentoEnergia() {
  const campoRef = useRef(null)
  const ondaRef = useRef(null)
  const { paleta, alCambiar } = usePaletaEscena(campoRef, REGLAMENTO)

  useEffect(() => {
    const campo = campoRef.current
    const onda = ondaRef.current
    const hero = campo.parentElement
    const ctxCampo = campo.getContext('2d')
    const ctxOnda = onda.getContext('2d')
    if (!ctxCampo || !ctxOnda) return

    const preferencia = window.matchMedia('(prefers-reduced-motion: reduce)')
    const eventos = new AbortController()
    let visible = false
    let escena
    let malla
    let inicio = null
    let transcurrido = 0
    let cuadro = 0

    function dibujar(tiempo) {
      if (escena) pintarCampo(escena, tiempo, paleta.current)
      if (malla) pintarOnda(malla, tiempo, paleta.current)
    }

    function animar(ahora) {
      dibujar((transcurrido + ahora - inicio) % CICLO)
      cuadro = requestAnimationFrame(animar)
    }

    function detener() {
      cancelAnimationFrame(cuadro)
      if (inicio !== null) {
        transcurrido = (transcurrido + performance.now() - inicio) % CICLO
        inicio = null
      }
    }

    function sincronizar() {
      if (!visible || document.hidden || preferencia.matches) {
        detener()
        if (visible && !document.hidden && preferencia.matches) dibujar(0)
        return
      }
      if (inicio === null) {
        dibujar(transcurrido)
        inicio = performance.now()
        cuadro = requestAnimationFrame(animar)
      }
    }

    function redimensionar() {
      const medidasCampo = ajustarLienzo(campo, ctxCampo, 1_200_000)
      escena = medidasCampo && crearCampo(medidasCampo)
      malla = ajustarLienzo(onda, ctxOnda, 310_000)
      if (visible && !document.hidden && inicio === null) dibujar(preferencia.matches ? 0 : transcurrido)
    }

    const tamano = new ResizeObserver(redimensionar)
    const presencia = new IntersectionObserver(([entrada]) => {
      visible = entrada.isIntersecting
      sincronizar()
    })
    const opciones = { signal: eventos.signal }
    preferencia.addEventListener('change', sincronizar, opciones)
    document.addEventListener('visibilitychange', sincronizar, opciones)
    // cambio de tema: con el bucle activo el próximo cuadro ya usa la paleta;
    // si está detenido (movimiento reducido), se repinta el cuadro fijo
    alCambiar.current = () => {
      if (inicio === null && visible && !document.hidden) dibujar(preferencia.matches ? 0 : transcurrido)
    }
    tamano.observe(hero)
    presencia.observe(hero)

    return () => {
      alCambiar.current = null
      eventos.abort()
      tamano.disconnect()
      presencia.disconnect()
      detener()
    }
  }, [paleta, alCambiar])

  return (
    <>
      <canvas ref={campoRef} className="reglamento-energia reglamento-energia--campo" aria-hidden="true" />
      <canvas ref={ondaRef} className="reglamento-energia reglamento-energia--onda" aria-hidden="true" />
    </>
  )
}
