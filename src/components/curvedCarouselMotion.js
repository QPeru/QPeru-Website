const wrap = (value, length) => ((value % length) + length) % length
const clamp = (value, min, max) => Math.max(min, Math.min(max, value))
const STOP = 0.012
const WHEEL_SETTLE = 160

export function mountCurvedCarousel(stage, { length, cycleSeconds, onPlaybackChange, onPhotoOpen }) {
  const cards = Array.from(stage.children, (element) => ({
    element, image: element.querySelector('img'),
  }))
  const slots = cards.length
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const listeners = new AbortController()
  const options = { signal: listeners.signal }
  let position = 0
  let drift = 0
  let momentum = 0
  let wheelUntil = 0
  let previousTime = 0
  let frame = 0
  let center = -1
  let playing = true
  let photoOpen = false
  let visible = false
  let near = false
  let hovering = false
  let pointer = null
  let step = 1
  let angleStep = 0.32
  let edge = 2.7
  let drawn = new Set()
  let nextDrawn = new Set()

  function render() {
    const nearest = Math.round(position)
    const nextCenter = wrap(nearest, slots)
    const radius = step / angleStep
    nextDrawn.clear()
    const reach = Math.ceil(edge + 0.5)

    for (let offset = -reach; offset <= reach; offset++) {
      if (slots === 1 && offset !== 0) continue
      const index = wrap(nearest + offset, slots)
      const { element, image } = cards[index]
      const distance = slots === 1 ? 0 : nearest + offset - position
      if (near && !image.hasAttribute('src')) image.src = image.dataset.src
      if (Math.abs(distance) >= edge) continue
      const angle = distance * angleStep
      const x = radius * Math.sin(angle)
      const z = radius * (1 - Math.cos(angle))
      element.style.transform = `translate3d(${x}px, 0, ${z}px) rotateY(${-angle}rad)`
      element.style.opacity = Math.min(1, (edge - Math.abs(distance)) * 3) * (1 - Math.abs(angle) * 0.25)
      if (!drawn.has(index)) element.toggleAttribute('data-visible', true)
      nextDrawn.add(index)
    }

    for (const index of drawn) {
      if (!nextDrawn.has(index)) cards[index].element.removeAttribute('data-visible')
    }
    const previous = drawn
    drawn = nextDrawn
    nextDrawn = previous

    if (center !== nextCenter) {
      if (center !== -1) {
        cards[center].element.tabIndex = -1
        cards[center].element.removeAttribute('aria-current')
      }
      center = nextCenter
      cards[center].element.tabIndex = 0
      cards[center].element.setAttribute('aria-current', 'true')
    }
  }

  function measure() {
    const width = stage.clientWidth
    const compact = width <= 600
    step = cards[0].element.offsetWidth + (compact ? 14 : 24)
    angleStep = compact ? 0.22 : 0.32
    edge = compact ? 1.72 : 2.85
    render()
  }

  function speed() {
    return playing && !photoOpen && !hovering && !pointer && !motion.matches && !stage.contains(document.activeElement)
      && performance.now() >= wheelUntil
      && length > 1 && Math.abs(momentum) < 0.2 ? length / cycleSeconds : 0
  }

  function tick(now) {
    frame = 0
    const elapsed = previousTime ? Math.min((now - previousTime) / 1000, 0.05) : 0
    previousTime = now

    if (!pointer && !motion.matches) {
      const target = speed()
      const smoothing = Math.exp(-elapsed / 0.11)
      const friction = Math.exp(-elapsed / 0.22)
      const traveled = target * elapsed + (drift - target) * 0.11 * (1 - smoothing)
        + momentum * 0.22 * (1 - friction)
      position = wrap(position + traveled, slots)
      drift = target + (drift - target) * smoothing
      momentum *= friction
      if (Math.abs(drift - target) < STOP) drift = target
      if (Math.abs(momentum) < STOP) momentum = 0
    }

    render()
    if (!pointer && (speed() || drift || momentum || (!motion.matches && now < wheelUntil))) queue()
    else previousTime = 0
  }

  function queue() {
    if (!frame && visible && !document.hidden) frame = requestAnimationFrame(tick)
  }

  function syncVisibility() {
    if (visible && !document.hidden) queue()
    else {
      cancelAnimationFrame(frame)
      frame = 0
      previousTime = drift = momentum = wheelUntil = 0
    }
  }

  function syncPreference() {
    if (motion.matches) drift = momentum = 0
    syncVisibility()
  }

  function togglePlaying() {
    if (motion.matches || length < 2) return
    playing = !playing
    momentum = 0
    onPlaybackChange(playing)
    queue()
  }

  function startDrag(event) {
    if (!event.isPrimary || event.button !== 0 || pointer || photoOpen) return
    event.preventDefault()
    const { pointerId, clientX, clientY, timeStamp } = event
    pointer = { id: pointerId, startX: clientX, startY: clientY, x: clientX, time: timeStamp, velocity: 0,
      active: false, card: event.target.closest('.qcc-card') }
    drift = momentum = 0
    stage.setPointerCapture(pointerId)
  }

  function moveDrag(event) {
    if (event.pointerId !== pointer?.id) return
    const { clientX, clientY, timeStamp } = event
    if (!pointer.active) {
      const x = Math.abs(clientX - pointer.startX)
      const y = Math.abs(clientY - pointer.startY)
      if (Math.max(x, y) < 6) return
      if (y > x) {
        endDrag(event, false)
        return
      }
      pointer.active = true
      stage.setAttribute('data-dragging', '')
    }
    if (length < 2) return
    const distance = (pointer.x - clientX) / step
    const elapsed = Math.max(4, timeStamp - pointer.time) / 1000
    pointer.velocity = pointer.velocity * 0.26 + (distance / elapsed) * 0.74
    pointer.x = clientX
    pointer.time = timeStamp
    position = wrap(position + distance, slots)
    queue()
  }

  function endDrag(event, coast) {
    if (event.pointerId !== pointer?.id) return
    const card = coast && !pointer.active &&
      Math.hypot(event.clientX - pointer.startX, event.clientY - pointer.startY) < 6 ? pointer.card : null
    if (coast && pointer.active && length > 1 && !motion.matches && event.timeStamp - pointer.time < 95) {
      momentum = clamp(pointer.velocity, -5, 5)
    }
    pointer = null
    stage.removeAttribute('data-dragging')
    if (stage.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId)
    if (card) onPhotoOpen(card)
    queue()
  }

  function syncHover(event) {
    if (event.pointerType !== 'mouse') return
    hovering = Boolean(event.target.closest('.qcc-card'))
    queue()
  }

  function moveWheel(event) {
    if (length < 2 || pointer || photoOpen || event.ctrlKey || event.metaKey) return
    const { deltaMode, deltaX, deltaY, shiftKey } = event
    const horizontal = shiftKey && deltaX === 0 ? deltaY : deltaX
    if (!horizontal || (!shiftKey && Math.abs(horizontal) <= Math.abs(deltaY))) return

    event.preventDefault()
    const unit = deltaMode === WheelEvent.DOM_DELTA_LINE ? 16
      : deltaMode === WheelEvent.DOM_DELTA_PAGE ? stage.clientWidth : 1
    // The trackpad already dispatches its own momentum as wheel events.
    drift = momentum = 0
    wheelUntil = performance.now() + WHEEL_SETTLE
    position = wrap(position + horizontal * unit / step, slots)
    queue()
  }

  const resize = new ResizeObserver(measure)
  const view = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    syncVisibility()
  })
  const preload = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return
    near = true
    render()
    preload.disconnect()
  }, { rootMargin: '400px' })
  resize.observe(stage)
  view.observe(stage)
  preload.observe(stage)
  document.addEventListener('visibilitychange', syncVisibility, options)
  motion.addEventListener('change', syncPreference)
  stage.addEventListener('pointerdown', startDrag, options)
  stage.addEventListener('pointermove', moveDrag, options)
  stage.addEventListener('pointerup', (event) => endDrag(event, true), options)
  stage.addEventListener('pointercancel', (event) => endDrag(event, false), options)
  stage.addEventListener('lostpointercapture', (event) => endDrag(event, false), options)
  stage.addEventListener('pointerover', syncHover, options)
  stage.addEventListener('pointerleave', () => { hovering = false; queue() }, options)
  // Captured mouse events target the stage even after the pointer leaves a card.
  stage.addEventListener('pointerup', (event) => {
    syncHover({ pointerType: event.pointerType, target: document.elementFromPoint(event.clientX, event.clientY) || stage })
  }, options)
  stage.addEventListener('focusin', queue, options)
  stage.addEventListener('focusout', queue, options)
  stage.addEventListener('wheel', moveWheel, { ...options, passive: false })
  measure()
  syncPreference()

  return {
    move(direction) {
      const retainedFocus = stage.contains(document.activeElement)
      drift = momentum = 0
      position = wrap(Math.round(position) + direction, slots)
      render()
      if (retainedFocus) cards[center].element.focus({ preventScroll: true })
      queue()
      return wrap(center, length)
    },
    togglePlaying,
    setPhotoOpen(value) {
      photoOpen = value
      drift = momentum = 0
      queue()
    },
    destroy() {
      cancelAnimationFrame(frame)
      resize.disconnect()
      view.disconnect()
      preload.disconnect()
      listeners.abort()
      motion.removeEventListener('change', syncPreference)
    },
  }
}
