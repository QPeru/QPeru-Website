import { quality } from '../performance/quality'
import { cards, ease, maxStagger, motionProfile, reveals, sceneSelector } from './animationConfig'
import { measureText } from './textReveal'

function frames(type, travel, split) {
  const { y, percent } = reveals[type]
  const from = { opacity: 0 }
  if (type === 'image') from.clipPath = 'inset(0 0 100% 0)'
  else if (split) {
    const distance = percent ? `${percent * travel}%` : `${y * travel}px`
    from.transform = `translateY(${distance})${type === 'characters' ? ' rotateX(12deg)' : ''}`
  } else if (type === 'card') from.transform = `translateY(${y * travel}px) scale(.985)`
  else if (type !== 'graphic') {
    from.translate = `0 ${(y ?? 20) * travel}px`
    if (type === 'button') from.scale = '.98'
  }
  // El segundo fotograma implícito recupera los valores reales del tema.
  return [from, type === 'image' ? { clipPath: 'inset(0 0 0% 0)' } : {}]
}

export function createReveals(seen) {
  const pending = new Map()
  const playing = new Map()
  const started = new WeakMap()
  let viewport
  let width

  function finish(element) {
    const run = playing.get(element)
    if (run) {
      playing.delete(element)
      run.animations.forEach(animation => animation.cancel())
      run.split?.remove()
    }
    if (pending.delete(element)) {
      viewport.unobserve(element)
      bottom.unobserve(element)
      delete element.dataset.qWait
    }
  }

  function play({ element, entry, type, delay, split, elapsed = 0 }, profile) {
    const config = reveals[type]
    const parts = split?.pieces || [{ piece: element, index: 0 }]
    const step = Math.min(config.stagger || 0, maxStagger / Math.max(1, parts.at(-1).index))
    // El enlace cubre toda la noticia mediante ::after. Una transformación
    // cambiaría su bloque de referencia y reduciría el área interactiva.
    const keyframes = frames(element.matches('.nt-card__abrir') ? 'graphic' : type, profile.travel, !!split)
    const animations = []
    playing.set(element, { animations, split, entry, delay, start: performance.now() - elapsed })
    split?.mount()
    delete element.dataset.qWait
    for (const { piece, index } of parts) {
      animations.push(piece.animate(keyframes, {
        id: 'qperu-reveal-' + type, duration: config.duration * profile.time,
        easing: config.ease || ease, delay: delay + step * index * profile.time - elapsed,
        fill: 'backwards',
      }))
    }
    animations.at(-1).onfinish = () => {
      if (playing.get(element)?.animations === animations) finish(element)
    }
  }

  function prepare(element, entry, profile) {
    const type = entry === 'characters' && (profile.compact || quality().name === 'low') && element.textContent.length > 10 ? 'words' : entry
    let split
    if (['characters', 'words', 'lines'].includes(type) && element.textContent.length < 1000) {
      try { split = measureText(element, type) } catch { /* Entrada del bloque completo. */ }
    }
    return { element, entry, type, split }
  }

  function enter(entries) {
    const batch = []
    const groups = new Map()
    const cardDelays = new Map()
    const profile = motionProfile(innerWidth)
    const now = performance.now()
    for (const { target: element, isIntersecting, boundingClientRect } of entries) {
      const info = pending.get(element)
      if (!info) continue
      // El HTML prerenderizado ya ha pintado el primer viewport. No volver
      // a ocultarlo al hidratar. Las entradas siguientes mantienen la secuencia.
      if (info.initial) {
        info.initial = false
        if (isIntersecting || (boundingClientRect.top < innerHeight && boundingClientRect.bottom > 0)) {
          seen.add(element)
          finish(element)
          continue
        }
        element.dataset.qWait = ''
      }
      if (!isIntersecting) continue
      if (!element.isConnected || !boundingClientRect.height) {
        finish(element)
        continue
      }
      const { entry, stagger } = info
      const scene = element.closest(sceneSelector) || element.parentElement
      if (!started.has(scene)) started.set(scene, now)
      const group = element.parentElement
      if (!groups.has(group)) groups.set(group, {})
      const counts = groups.get(group)
      const key = stagger ? 'stagger' : entry
      const index = counts[key] || 0
      counts[key] = index + 1
      const customDelay = parseFloat(element.dataset.revealDelay)
      const timing = reveals[entry]
      const offset = Number.isFinite(customDelay) ? customDelay * 1000
        : Math.max(0, timing.delay * profile.time - (now - started.get(scene)))
      const parent = element.parentElement.closest(cards)
      const start = Number.isFinite(customDelay) ? offset : Math.max(offset, cardDelays.get(parent) || 0)
      const delay = start + Math.min(4, index) * (stagger ? reveals.card.stagger : timing.stagger || 0) * profile.time
      if (entry === 'card') cardDelays.set(element, delay)
      // Separar lectura y escritura evita recalcular el layout por fragmento.
      batch.push({ ...prepare(element, entry, profile), delay })
    }
    for (const item of batch) {
      const { element } = item
      seen.add(element)
      viewport.unobserve(element)
      bottom.unobserve(element)
      pending.delete(element)
      try {
        play(item, profile)
      } catch (error) {
        finish(element)
        delete element.dataset.qWait
        console.warn('QPerú: entrada omitida', error)
      }
    }
  }

  // El último texto del pie nunca puede alcanzar el 88% del viewport.
  const bottom = new IntersectionObserver(enter)
  function resize() {
    viewport?.disconnect()
    viewport = new IntersectionObserver(enter, { rootMargin: `0px 0px -${Math.round(innerHeight * .12)}px` })
    for (const element of pending.keys()) watch(element)
    // Al ocultarse la barra del navegador móvil sólo cambia la altura.
    if (width === innerWidth) return
    width = innerWidth
    const refresh = []
    for (const [element, run] of playing) {
      if (!run.split) continue
      refresh.push({ element, ...run })
      finish(element)
    }
    const profile = motionProfile(innerWidth)
    const batch = refresh.map(({ element, entry, delay, start }) => ({
      ...prepare(element, entry, profile), delay, elapsed: performance.now() - start,
    }))
    batch.forEach(item => play(item, profile))
  }
  function watch(element) {
    const observer = element.closest('footer') ? bottom : viewport
    observer.observe(element)
  }
  function interrupt({ target }) {
    // Cancelar una traslación entre pointerdown y click desplazaría el
    // objetivo bajo el puntero. La selección de texto sí puede interrumpirlo.
    if (!target.matches(':focus-visible') && !target.closest('[data-q-split]')) return
    // Mostrar al instante el control enfocado y sus ancestros, incluso si la
    // navegación por teclado se adelanta al observador.
    for (let el = target; el && el !== document.body; el = el.parentElement) {
      if (target.matches(':focus-visible') || playing.get(el)?.split) {
        seen.add(el)
        finish(el)
      }
    }
  }
  resize()
  window.addEventListener('resize', resize)
  document.addEventListener('focusin', interrupt)
  document.addEventListener('pointerdown', interrupt)

  return {
    observe(element, info, initial) {
      if (!Object.hasOwn(reveals, info.entry) || seen.has(element) || pending.has(element)) return
      if (element.matches(':focus-within') || element.closest('[inert], [hidden]')) return
      pending.set(element, { ...info, initial })
      if (!initial) element.dataset.qWait = ''
      watch(element)
    },
    remove: finish,
    destroy() {
      viewport.disconnect()
      bottom.disconnect()
      pending.forEach((_, el) => finish(el))
      playing.forEach((_, el) => finish(el))
      window.removeEventListener('resize', resize)
      document.removeEventListener('focusin', interrupt)
      document.removeEventListener('pointerdown', interrupt)
    },
  }
}
