import { pixelRatio, quality, subscribeFrames, watchQuality } from '../performance/quality'
import * as THREE from 'three'
import costas from '../assets/noticias/costas.png'
import { GLOBO } from './paletasEscena'

const VUELTA = Math.PI * 2
const VELOCIDAD = VUELTA / 52
const PAUSA_MANUAL = 850
const LIMITE_INCLINACION = 0.47
const RADIO = 1
const ENCUADRE = 1.025

const esferaVertex = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vLocal;
  varying vec3 vNormal;
  void main() {
    vUv = uv;
    vLocal = normalize(position);
    vNormal = normalMatrix * normal;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const esferaFragment = /* glsl */ `
  // Natural Earth, 1:110m Land. Red stores the land mask, green the coastline.
  uniform sampler2D uMapa;
  uniform float uClaro; // 0 = noche (suma luz sobre carbón), 1 = día (tinta sobre pergamino)
  varying vec2 vUv;
  varying vec3 vLocal;
  varying vec3 vNormal;

  void main() {
    vec3 local = normalize(vLocal);
    vec3 normal = normalize(vNormal);
    vec2 geo = texture2D(uMapa, vUv).rg;
    vec3 luz = normalize(vec3(-0.73, 0.54, 0.36));
    float luzDirecta = max(dot(normal, luz), 0.0);
    float borde = pow(1.0 - clamp(normal.z, 0.0, 1.0), 3.6);
    float foco = pow(max(dot(normal, normalize(vec3(-0.78, 0.61, 0.16))), 0.0), 155.0);
    float reflejo = pow(max(dot(normal, normalize(vec3(0.98, -0.15, 0.10))), 0.0), 180.0);
    float aureola = pow(max(dot(normal, luz), 0.0), 18.0);
    float relieve = dot(local, vec3(0.23, 0.81, -0.33)) * 47.0;
    relieve += 3.5 * sin(local.x * 7.0 + local.y * 5.0) + 1.2 * cos(local.z * 11.0 + local.y * 8.0);
    float veta = abs(fract(relieve) - 0.5);
    float ancho = max(fwidth(relieve), 0.025);
    float linea = 1.0 - smoothstep(0.018, 0.095 + ancho * 0.6, veta);
    linea *= 1.0 - smoothstep(0.32, 0.74, ancho);

    vec2 celdas = abs(fract(vUv * vec2(208.0, 104.0)) - 0.5);
    float puntos = 1.0 - smoothstep(0.08, 0.24, length(celdas));
    puntos *= 1.0 - smoothstep(0.24, 0.62, max(fwidth(vUv.x) * 208.0, fwidth(vUv.y) * 104.0));

    if (uClaro > 0.5) {
      vec3 papel = vec3(0.945, 0.910, 0.840);
      vec3 arena = vec3(0.850, 0.760, 0.610);
      vec3 tinta = vec3(0.110, 0.106, 0.098);
      vec3 rojo = vec3(0.784, 0.063, 0.180);
      vec3 oroTinta = vec3(0.659, 0.478, 0.078);
      vec3 dia = papel * (0.82 + luzDirecta * 0.24);
      dia = mix(dia, arena * (0.86 + luzDirecta * 0.2), geo.r * 0.6);
      dia = mix(dia, oroTinta, linea * 0.24 * mix(1.0, 0.7, geo.r));
      dia = mix(dia, tinta, puntos * geo.r * 0.28);
      dia = mix(dia, rojo, geo.g * 0.9);
      dia = mix(dia, tinta, borde * 0.42);
      dia += vec3(1.0, 0.97, 0.9) * (foco * 0.5 + reflejo * 0.25);
      gl_FragColor = vec4(dia, 1.0);
      return;
    }

    vec3 carbon = vec3(0.029, 0.024, 0.019);
    vec3 oro = vec3(1.0, 0.51, 0.095);
    vec3 fuego = vec3(1.0, 0.35, 0.017);
    vec3 color = carbon * (0.85 + luzDirecta * 1.65);
    color += oro * geo.r * (0.024 + luzDirecta * 0.07);
    color += oro * linea * (0.10 + luzDirecta * 0.19) * mix(1.0, 0.75, geo.r);
    color += fuego * geo.g * (0.30 + luzDirecta * 0.52);
    color += oro * puntos * geo.r * (0.14 + luzDirecta * 0.11);
    color += vec3(0.47, 0.44, 0.40) * borde * (0.61 + max(normal.y, 0.0) * 0.72);
    color += oro * borde * (0.19 + luzDirecta * 0.46);
    color += oro * aureola * 0.25 + vec3(1.0, 0.78, 0.42) * (foco * 2.9 + reflejo * 1.15);
    gl_FragColor = vec4(color, 1.0);
  }
`

const orbitaVertex = /* glsl */ `
  varying float vPosicion;
  varying float vProfundidad;
  void main() {
    vPosicion = uv.x;
    vec4 vista = modelViewMatrix * vec4(position, 1.0);
    vProfundidad = vista.z;
    gl_Position = projectionMatrix * vista;
  }
`

const orbitaFragment = /* glsl */ `
  uniform float uOpacidad;
  uniform float uClaro;
  varying float vPosicion;
  varying float vProfundidad;
  void main() {
    float tramo = 0.30 + 0.70 * smoothstep(-5.32, -4.33, vProfundidad);
    float destello = pow(max(cos(vPosicion * 6.283185 - 2.35), 0.0), 180.0);
    float colorDestello = clamp(destello + tramo * 0.27, 0.0, 1.0);
    vec3 color = uClaro > 0.5
      ? mix(vec3(0.66, 0.48, 0.08), vec3(0.78, 0.06, 0.18), colorDestello)
      : mix(vec3(1.0, 0.54, 0.06), vec3(1.0, 0.95, 0.70), colorDestello);
    gl_FragColor = vec4(color, uOpacidad * tramo);
  }
`

export async function iniciarGlobo(zona, signal, notificar, paletaInicial = GLOBO.oscuro) {
  const lienzo = document.createElement('canvas')
  const contexto = lienzo.getContext('webgl2', {
    alpha: true, antialias: quality().name !== 'low', powerPreference: 'low-power', stencil: false,
  })
  if (!contexto) return

  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ canvas: lienzo, context: contexto })
  } catch {
    contexto.getExtension('WEBGL_lose_context')?.loseContext()
    return
  }

  let mapa
  try {
    mapa = await new THREE.TextureLoader().loadAsync(costas)
  } catch {
    renderer.dispose()
    renderer.forceContextLoss()
    return
  }
  if (signal.aborted) {
    mapa.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
    return
  }

  renderer.setClearColor(0x000000, 0)
  lienzo.setAttribute('aria-hidden', 'true')
  const compacto = matchMedia('(max-width: 600px)').matches

  const segments = Math.min(compacto ? 56 : 80, quality().segments)
  const camara = new THREE.OrthographicCamera(-2, 2, ENCUADRE, -ENCUADRE, 0.1, 12)
  camara.position.z = 5
  const escena = new THREE.Scene()
  const eje = new THREE.Group()
  eje.rotation.z = 0.27
  escena.add(eje)
  const planeta = new THREE.Mesh(
    new THREE.SphereGeometry(RADIO, segments, Math.round(segments * .7)),
    new THREE.ShaderMaterial({
      uniforms: { uMapa: { value: mapa }, uClaro: { value: paletaInicial.claro } }, vertexShader: esferaVertex, fragmentShader: esferaFragment,
    }),
  )
  planeta.rotation.order = 'XYZ'
  planeta.rotation.set(0.12, -0.32, 0)
  eje.add(planeta)

  const orbita = new THREE.Group()
  orbita.rotation.set(-1.34, 0, 0.30, 'ZYX')
  orbita.position.set(0.04, -0.08, 0)
  escena.add(orbita)
  const mezclaDe = (paleta) => (paleta.mezcla === 'normal' ? THREE.NormalBlending : THREE.AdditiveBlending)
  for (const [grosor, opacidad] of [[0.019, 0.13], [0.006, 0.96]]) {
    orbita.add(new THREE.Mesh(
      new THREE.TorusGeometry(1.59, grosor, 8, compacto ? 144 : 208),
      new THREE.ShaderMaterial({
        uniforms: { uOpacidad: { value: opacidad }, uClaro: { value: paletaInicial.claro } },
        vertexShader: orbitaVertex, fragmentShader: orbitaFragment,
        blending: mezclaDe(paletaInicial), transparent: true, depthWrite: false,
      }),
    ))
  }

  function liberarRecursos() {
    escena.traverse((objeto) => {
      objeto.geometry?.dispose()
      objeto.material?.dispose()
    })
    mapa.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
    lienzo.remove()
  }

  try {
    await renderer.compileAsync(escena, camara)
  } catch {
    liberarRecursos()
    return
  }
  if (signal.aborted) {
    liberarRecursos()
    return
  }
  zona.appendChild(lienzo)

  const preferencia = window.matchMedia('(prefers-reduced-motion: reduce)')
  let pausado = false
  let visible = false
  let perdido = false
  let cancelarGiro
  let cuadroManual = 0
  let temporizador = 0
  let reanudarDesde = 0
  let tiempoAnterior = 0
  let inicioRampa = 0
  let puntero = null

  function comunicar() {
    notificar(!perdido)
  }

  function pintar() {
    if (visible && !document.hidden && !perdido) renderer.render(escena, camara)
  }

  function pedirPintura() {
    if (!cuadroManual) cuadroManual = requestAnimationFrame(() => {
      cuadroManual = 0
      pintar()
    })
  }

  function detener() {
    cancelarGiro?.()
    cancelarGiro = null
    clearTimeout(temporizador)
    tiempoAnterior = 0
  }

  function animar(ahora) {
    if (tiempoAnterior) {
      const delta = (ahora - tiempoAnterior) / 1000
      const rampa = THREE.MathUtils.smoothstep(ahora - inicioRampa, 0, 950)
      planeta.rotation.y = (planeta.rotation.y + VELOCIDAD * delta * rampa) % VUELTA
    }
    tiempoAnterior = ahora
    pintar()
  }

  function sincronizar() {
    detener()
    if (pausado || preferencia.matches || puntero || !visible || perdido || document.hidden) return
    const espera = reanudarDesde - performance.now()
    if (espera > 0) {
      temporizador = setTimeout(sincronizar, espera)
    } else {
      inicioRampa = performance.now()
      cancelarGiro = subscribeFrames(animar, 40)
    }
  }

  function ajustarTamano() {
    const ancho = zona.clientWidth
    const alto = zona.clientHeight
    if (!ancho || !alto) return
    const aspecto = ancho / alto
    const mitad = Math.max(ENCUADRE, 1.62 / aspecto)
    camara.left = -mitad * aspecto
    camara.right = mitad * aspecto
    camara.top = mitad
    camara.bottom = -mitad
    camara.updateProjectionMatrix()
    const escala = Math.min(pixelRatio(ancho <= 520 ? 1.25 : 1.7), Math.sqrt(440_000 / (ancho * alto)))
    renderer.setDrawingBufferSize(ancho, alto, escala)
    pintar()
  }

  function agarrar(evento) {
    if (perdido || !evento.isPrimary || evento.button !== 0) return
    const raton = evento.pointerType === 'mouse'
    puntero = { id: evento.pointerId, x: evento.clientX, y: evento.clientY, activo: raton, raton }
    if (raton) {
      zona.setPointerCapture(evento.pointerId)
      zona.dataset.arrastrando = 'true'
    }
    sincronizar()
  }

  function girarHorizontalmente(pixeles) {
    const sensibilidad = VUELTA / Math.max(320, zona.clientWidth * 1.12)
    planeta.rotation.y = (planeta.rotation.y + pixeles * sensibilidad) % VUELTA
  }

  function girar(evento) {
    if (puntero?.id !== evento.pointerId) return
    const dx = evento.clientX - puntero.x
    const dy = evento.clientY - puntero.y
    if (!puntero.activo) {
      if (Math.abs(dx) < 6 || Math.abs(dx) <= Math.abs(dy)) return
      puntero.activo = true
      zona.setPointerCapture(evento.pointerId)
      zona.dataset.arrastrando = 'true'
    }
    girarHorizontalmente(dx)
    if (puntero.raton) {
      planeta.rotation.x = THREE.MathUtils.clamp(planeta.rotation.x + dy * 0.004, -LIMITE_INCLINACION, LIMITE_INCLINACION)
    }
    puntero.x = evento.clientX
    puntero.y = evento.clientY
    pedirPintura()
  }

  function terminarArrastre() {
    if (puntero?.activo) reanudarDesde = performance.now() + PAUSA_MANUAL
    puntero = null
    delete zona.dataset.arrastrando
  }

  function soltar(evento) {
    if (puntero?.id !== evento.pointerId) return
    terminarArrastre()
    sincronizar()
  }

  function girarConTeclas(evento) {
    if (perdido) return
    if (evento.key === ' ' && !preferencia.matches) {
      evento.preventDefault()
      if (!evento.repeat) {
        pausado = !pausado
        sincronizar()
      }
      return
    }
    const incrementos = { ArrowLeft: [-0.16, 0], ArrowRight: [0.16, 0], ArrowUp: [0, -0.10], ArrowDown: [0, 0.10] }
    const incremento = incrementos[evento.key]
    if (!incremento) return
    evento.preventDefault()
    planeta.rotation.y = (planeta.rotation.y + incremento[0]) % VUELTA
    planeta.rotation.x = THREE.MathUtils.clamp(planeta.rotation.x + incremento[1], -LIMITE_INCLINACION, LIMITE_INCLINACION)
    reanudarDesde = performance.now() + PAUSA_MANUAL
    sincronizar()
    pedirPintura()
  }

  function girarConPanelTactil(evento) {
    if (perdido || puntero || evento.ctrlKey || evento.metaKey) return
    const { deltaMode, deltaX, deltaY, shiftKey } = evento
    const horizontal = shiftKey && deltaX === 0 ? deltaY : deltaX
    if (!horizontal || (!shiftKey && Math.abs(horizontal) <= Math.abs(deltaY))) return

    evento.preventDefault()
    const unidad = deltaMode === WheelEvent.DOM_DELTA_LINE ? 16
      : deltaMode === WheelEvent.DOM_DELTA_PAGE ? zona.clientWidth : 1
    girarHorizontalmente(horizontal * unidad)
    reanudarDesde = performance.now() + PAUSA_MANUAL
    sincronizar()
    pedirPintura()
  }

  const eventos = { signal }
  const pasivo = { signal, passive: true }
  zona.addEventListener('pointerdown', agarrar, pasivo)
  zona.addEventListener('pointermove', girar, pasivo)
  zona.addEventListener('pointerup', soltar, pasivo)
  zona.addEventListener('pointercancel', soltar, pasivo)
  zona.addEventListener('lostpointercapture', soltar, pasivo)
  zona.addEventListener('pointerleave', (evento) => {
    if (!puntero?.activo) soltar(evento)
  }, pasivo)
  zona.addEventListener('keydown', girarConTeclas, eventos)
  zona.addEventListener('wheel', girarConPanelTactil, { signal, passive: false })
  preferencia.addEventListener('change', sincronizar, pasivo)
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) terminarArrastre()
    pintar()
    sincronizar()
  }, pasivo)
  lienzo.addEventListener('webglcontextlost', (evento) => {
    evento.preventDefault()
    perdido = true
    terminarArrastre()
    lienzo.style.visibility = 'hidden'
    comunicar()
    sincronizar()
  }, eventos)
  lienzo.addEventListener('webglcontextrestored', () => {
    perdido = false
    lienzo.style.visibility = ''
    ajustarTamano()
    comunicar()
    sincronizar()
  }, pasivo)

  const dimensiones = new ResizeObserver(ajustarTamano)
  const presencia = new IntersectionObserver(([entrada]) => {
    visible = entrada.isIntersecting
    pintar()
    sincronizar()
  })
  const stop = watchQuality(ajustarTamano)
  dimensiones.observe(zona)
  presencia.observe(zona)
  ajustarTamano()
  comunicar()

  return {
    // Cambio de tema: solo se actualizan uniformes y mezcla; el contexto WebGL
    // no se reconstruye (no hay que volver a cargar textura ni compilar).
    setPaleta(paleta) {
      planeta.material.uniforms.uClaro.value = paleta.claro
      for (const anillo of orbita.children) {
        anillo.material.uniforms.uClaro.value = paleta.claro
        anillo.material.blending = mezclaDe(paleta)
        anillo.material.needsUpdate = true
      }
      pedirPintura()
    },
    desmontar() {
      detener()
      cancelAnimationFrame(cuadroManual)
      stop()
      dimensiones.disconnect()
      presencia.disconnect()
      liberarRecursos()
      delete zona.dataset.arrastrando
    },
  }
}
