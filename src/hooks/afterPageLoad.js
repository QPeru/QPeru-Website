// Decorative media can wait until the document's initial resources finish.
export function afterPageLoad(callback) {
  let idleHandle
  const ready = () => {
    idleHandle = 'requestIdleCallback' in window
      ? window.requestIdleCallback(callback, { timeout: 1000 })
      : window.setTimeout(callback, 0)
  }
  if (document.readyState === 'complete') ready()
  else window.addEventListener('load', ready, { once: true })

  return () => {
    window.removeEventListener('load', ready)
    if ('cancelIdleCallback' in window) window.cancelIdleCallback(idleHandle)
    else window.clearTimeout(idleHandle)
  }
}
