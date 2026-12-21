// Un solo reloj para efectos ambientales. Los controles de usuario conservan
// la frecuencia nativa incluso si el presupuesto de las decoraciones baja.
export const profiles = [
  { name: 'low', dpr: 1, density: .34, depth: .55, fps: 18, segments: 40 },
  { name: 'medium', dpr: 1.25, density: .58, depth: .78, fps: 24, segments: 56 },
  { name: 'high', dpr: 1.5, density: .8, depth: 1, fps: 30, segments: 72 },
  { name: 'ultra', dpr: 2, density: 1, depth: 1, fps: 40, segments: 80 },
]

export function initialLevel({ hardwareConcurrency: cores, deviceMemory: memory, connection } = {}) {
  if (connection?.saveData || memory <= 2 || cores <= 2) return 0
  if (memory <= 4 || cores <= 4) return 1
  return memory >= 8 && cores >= 8 ? 3 : 2
}

// Las muestras son de rAF, independientes del límite de FPS de cada dibujo.
export function frameMonitor(initial, change) {
  let level = initial
  let count = 0, elapsed = 0, slow = 0, pressure = 0, stable = 0
  return delta => {
    if (delta <= 0 || delta > 500) return
    elapsed += delta
    count++
    if (delta > 24) slow++
    if (elapsed < 1500) return
    pressure = slow / count > .22 ? pressure + 1 : 0
    stable = slow / count < .04 ? stable + 1 : 0
    const next = pressure >= 2 ? Math.max(0, level - 1) : stable >= 6 ? Math.min(initial, level + 1) : level
    elapsed = count = slow = 0
    if (level === next) return
    pressure = stable = 0
    level = next
    change(level)
  }
}

let level = initialLevel(typeof navigator === 'undefined' ? {} : navigator)
export const quality = () => profiles[level]
export const pixelRatio = (max = 2) => Math.min(devicePixelRatio || 1, max, quality().dpr, innerWidth <= 700 ? 1.25 : 2)
const effects = new Set()
const observers = new Set()
let frame = 0, last = 0
const monitor = frameMonitor(level, next => {
  level = next
  observers.forEach(update => update())
})

export function watchQuality(update) {
  observers.add(update)
  return () => observers.delete(update)
}

function tick(now) {
  frame = 0
  if (last) monitor(now - last)
  last = now
  const profile = quality()
  for (const job of effects) {
    const elapsed = now - job.last
    if (elapsed < 1000 / Math.min(job.fps, profile.fps) - 1) continue
    job.last = now
    job.draw(now, Math.min(80, elapsed), profile)
  }
  if (effects.size && !frame && !document.hidden) frame = requestAnimationFrame(tick)
}

function syncClock() {
  cancelAnimationFrame(frame)
  last = frame = 0
  if (effects.size && !document.hidden) frame = requestAnimationFrame(tick)
}

export function subscribeFrames(draw, fps = 60) {
  const job = { draw, fps, last: performance.now() }
  effects.add(job)
  if (effects.size === 1) {
    document.addEventListener('visibilitychange', syncClock)
    syncClock()
  }
  return () => {
    effects.delete(job)
    if (effects.size) return
    document.removeEventListener('visibilitychange', syncClock)
    syncClock()
  }
}

export function ambientScene(element, draw, fps) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let visible = false, elapsed = 0, stop
  function sync() {
    stop?.()
    stop = undefined
    if (!visible || document.hidden) return
    draw(elapsed)
    if (fps !== 0 && !motion.matches) stop = subscribeFrames((_, delta) => {
      elapsed += delta
      draw(elapsed)
    }, fps)
  }
  const presence = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  })
  presence.observe(element)
  motion.addEventListener('change', sync)
  document.addEventListener('visibilitychange', sync)
  return {
    invalidate() { if (visible && !document.hidden) draw(elapsed) },
    destroy() {
      stop?.()
      presence.disconnect()
      motion.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    },
  }
}
