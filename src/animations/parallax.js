import { quality, watchQuality } from '../performance/quality'
import { layers, motionProfile, sceneSelector } from './animationConfig'

// Las fotos a sangre se amplían únicamente dentro de sus máscaras. Al pasar
// por el centro de la escena vuelven al encuadre original.
function keyframes(element, layer) {
  const { limit, ratio, speed } = layers[layer]
  const override = Number(element.dataset.parallaxSpeed)
  const velocity = Number.isFinite(override) ? Math.min(1, Math.max(0, override)) : speed
  const depth = motionProfile(innerWidth).depth * quality().depth
  const travel = Math.min(limit, 56 * (1 - velocity)) * depth
  const fraction = Math.min(ratio, .11 * (1 - velocity)) * depth
  const cropped = (layer === 'background' && !element.matches('.unete-panel-imagen img'))
    || element.matches('.nt-card__foto, .qi-andes, .reglamento-energia--campo, .qhero-stars')
    || (layer === 'image' && (['hidden', 'clip'].includes(getComputedStyle(element.parentElement).overflowY)
      || element.parentElement.matches('.ev-card__foto-fondo')))
  const distance = `min(${travel}px, ${fraction * 100}%)`
  // El vídeo institucional ya es fijo. Se desplaza levemente en el sentido
  // opuesto al de la compensación que necesitan las capas en el flujo.
  const directions = element.matches('.video-bg') ? [1, 0, -1] : [-1, 0, 1]
  return directions.map(direction => ({
    translate: `0 calc(${direction} * ${distance})`,
    ...(cropped && { scale: String(direction ? 1 + 2 * fraction : 1) }),
  }))
}

function subjectFor(element, layer) {
  if (element.matches('.video-bg')) return document.querySelector('.hero-blend') || document.querySelector('main')
  if (layer === 'card' && !element.closest('.qv-track')) return element
  return element.closest('.ev-card, .nt-card, .tm-card, .qi-publicacion, .nt-articulo__foto, ' + sceneSelector)
    || element.parentElement
}

export function createParallax() {
  const scenes = new Map()
  const active = new Set()
  const registered = new Map()
  let frame = 0
  let lastTime = 0
  let width = innerWidth
  let scrub = motionProfile(width).scrub

  // Un único reloj para todas las escenas cercanas. No se altera scrollTop
  // ni se consulta la geometría en cada fotograma. Al asentarse se detiene.
  function update(now) {
    frame = 0
    const amount = 1 - Math.exp(-(lastTime ? now - lastTime : 16) / scrub)
    const y = scrollY
    let moving = false
    for (const scene of active) {
      const target = Math.max(0, Math.min(1, (y - scene.start) / scene.span))
      const delta = target - scene.progress
      if (!delta) continue
      if (Math.abs(delta) <= .001) scene.progress = target
      else {
        scene.progress += delta * amount
        moving = true
      }
      for (const animation of scene.animations.values()) animation.currentTime = 1000 * scene.progress
    }
    lastTime = moving ? now : 0
    if (moving) schedule()
  }
  function schedule() {
    if (!frame && active.size) frame = requestAnimationFrame(update)
  }

  function measure() {
    for (const scene of active) {
      // offsetTop ignora las transformaciones de entrada, hover y parallax.
      let top = 0
      for (let node = scene.subject; node; node = node.offsetParent) {
        top += node.offsetTop + (node.offsetParent?.clientTop || 0)
      }
      scene.start = top - innerHeight
      scene.span = scene.subject.offsetHeight + innerHeight
      scene.progress ??= Math.max(0, Math.min(1, (scrollY - scene.start) / scene.span))
    }
    schedule()
  }

  const dimensions = new ResizeObserver(measure)
  dimensions.observe(document.body)
  window.addEventListener('scroll', schedule, { passive: true })

  function start(scene, element, layer) {
    // La composición aditiva conserva translate, scale y transform de la
    // tarjeta, el hover, la cámara y los controles de cada ilustración.
    const animation = element.animate(keyframes(element, layer), {
      id: 'qperu-depth-' + layer, composite: 'add', fill: 'both', duration: 1000,
    })
    animation.pause()
    animation.currentTime = 1000 * scene.progress
    scene.animations.set(element, animation)
  }

  function stop(scene) {
    active.delete(scene)
    dimensions.unobserve(scene.subject)
    scene.animations.forEach(animation => animation.cancel())
    scene.animations.clear()
    scene.progress = null
  }

  // Observar la escena estable evita desmontar las capas mientras una
  // máscara de entrada todavía recorta su imagen por completo.
  const proximity = new IntersectionObserver(entries => {
    const entering = []
    for (const { target, isIntersecting } of entries) {
      const scene = scenes.get(target)
      if (!scene) continue
      if (!isIntersecting) stop(scene)
      else if (!active.has(scene)) {
        active.add(scene)
        dimensions.observe(target)
        entering.push(scene)
      }
    }
    if (!entering.length) return
    measure()
    for (const scene of entering) {
      for (const [element, layer] of scene.layers) start(scene, element, layer)
    }
  }, { rootMargin: '220px 0px' })

  function resize() {
    if (width !== innerWidth) {
      width = innerWidth
      scrub = motionProfile(width).scrub
      for (const scene of active) {
        for (const [element, animation] of scene.animations) {
          animation.effect.setKeyframes(keyframes(element, scene.layers.get(element)))
        }
      }
    }
    measure()
  }
  const stopWatching = watchQuality(() => {
    width = 0
    resize()
  })
  window.addEventListener('resize', resize)

  return {
    observe(element, layer) {
      if (!Object.hasOwn(layers, layer) || layer === 'text' || registered.has(element)) return
      const subject = subjectFor(element, layer)
      if (!scenes.has(subject)) {
        scenes.set(subject, { subject, layers: new Map(), animations: new Map() })
        proximity.observe(subject)
      }
      const scene = scenes.get(subject)
      registered.set(element, scene)
      scene.layers.set(element, layer)
      if (active.has(scene)) start(scene, element, layer)
    },
    remove(element) {
      const scene = registered.get(element)
      if (!scene) return
      registered.delete(element)
      scene.layers.delete(element)
      scene.animations.get(element)?.cancel()
      scene.animations.delete(element)
      if (!scene.layers.size) {
        stop(scene)
        proximity.unobserve(scene.subject)
        scenes.delete(scene.subject)
      }
    },
    destroy() {
      stopWatching()
      proximity.disconnect()
      dimensions.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(frame)
      registered.clear()
      active.forEach(stop)
      scenes.clear()
    },
  }
}
