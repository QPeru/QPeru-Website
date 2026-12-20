import { useEffect, useLayoutEffect } from 'react'
import { candidates, classify } from './animationConfig'
import { createParallax } from './parallax'
import { createReveals } from './reveal'
import './motion.css'

const useClientLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

function mount(root, seen) {
  const parallax = createParallax()
  const reveals = createReveals(seen)
  let initial = root.hasAttribute('data-prerendered') && !root.hasAttribute('data-q-ready')

  function register(element) {
    const info = classify(element)
    if (!info) return
    if (info.layer) parallax.observe(element, info.layer)
    if (info.entry) reveals.observe(element, info, initial)
  }
  function scan(node) {
    if (node.matches(candidates)) register(node)
    node.querySelectorAll(candidates).forEach(register)
  }
  function release(node) {
    parallax.remove(node)
    reveals.remove(node)
  }
  function clear(node) {
    release(node)
    node.querySelectorAll('*').forEach(release)
  }

  const changes = new MutationObserver(records => {
    for (const record of records) {
      const { target } = record
      if (target === root) {
        // Al cambiar de área el vídeo puede montarse fuera del main.
        for (const node of record.removedNodes) if (node.matches?.('.video-bg')) release(node)
        for (const node of record.addedNodes) if (node.matches?.('.video-bg')) parallax.observe(node, 'background')
        continue
      }
      if (record.type === 'attributes') {
        clear(target)
        scan(target)
        continue
      }
      for (const node of record.removedNodes) {
        if (node.nodeType === Node.ELEMENT_NODE && !node.matches('.q-motion-copy')) clear(node)
      }
      for (const node of record.addedNodes) {
        if (node.nodeType === Node.ELEMENT_NODE && !node.matches('.q-motion-copy')) scan(node)
      }
      // Una traducción o una actualización de React puede reutilizar el mismo
      // elemento. Retirar su copia visual si cambió el texto durante la entrada.
      if (record.type === 'characterData' || Array.from(record.addedNodes).some(node => node.nodeType === Node.TEXT_NODE)) {
        const owner = target.nodeType === Node.TEXT_NODE ? target.parentElement : target
        const split = owner?.closest('[data-q-split]')
        if (split) reveals.remove(split)
      }
    }
  })

  for (const scope of root.querySelectorAll(':scope > main, :scope > footer')) {
    scan(scope)
    changes.observe(scope, {
      subtree: true, childList: true, characterData: true, attributes: true,
      attributeFilter: ['data-animation-disabled', 'data-reveal', 'data-reveal-delay', 'data-parallax', 'data-parallax-speed'],
    })
  }
  initial = false
  const video = root.querySelector('.video-bg')
  if (video) parallax.observe(video, 'background')
  changes.observe(root, { childList: true })

  return () => {
    changes.disconnect()
    reveals.destroy()
    parallax.destroy()
  }
}

// Se monta junto a las rutas dentro de Suspense, tras hidratar el HTML y
// resolver la página. Una ancla dentro de la misma vista no reinicia la visita.
export function usePageMotion(view) {
  useClientLayoutEffect(() => {
    if (!window.IntersectionObserver || !window.ResizeObserver || !Element.prototype.animate) return
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const seen = new WeakSet()
    let destroy
    let disposed = false
    function sync() {
      destroy?.()
      destroy = null
      const root = document.getElementById('root')
      if (!preference.matches && !disposed) destroy = mount(root, seen)
      root.dataset.qReady = ''
    }
    const ready = document.fonts?.ready ?? Promise.resolve()
    ready.then(() => {
      if (disposed) return
      sync()
      preference.addEventListener('change', sync)
    })
    return () => {
      disposed = true
      preference.removeEventListener('change', sync)
      destroy?.()
    }
  }, [view])
}
