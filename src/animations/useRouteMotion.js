import { useEffect, useLayoutEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

const useLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect

export function useRouteMotion() {
  const { key, pathname, hash } = useLocation()
  const action = useNavigationType()
  const previous = useRef()
  const positions = useRef(new Map())
  const transition = useRef(null)

  useEffect(() => {
    const restore = history.scrollRestoration
    history.scrollRestoration = 'manual'
    // El router sigue gestionando el enlace y el historial. La transición
    // solo conserva la vista saliente hasta que Suspense resuelva la ruta.
    function start(event) {
      if (!event.destination.sameDocument || !document.startViewTransition ||
        matchMedia('(prefers-reduced-motion: reduce)').matches ||
        new URL(event.destination.url).pathname === location.pathname) return
      transition.current?.()
      let complete
      const ready = new Promise(resolve => { complete = resolve })
      const view = document.startViewTransition(() => ready)
      const deadline = setTimeout(() => {
        view.skipTransition()
        finish()
      }, 320)
      function finish() {
        clearTimeout(deadline)
        complete()
        transition.current = null
      }
      transition.current = finish
    }
    window.navigation?.addEventListener('navigate', start)
    return () => {
      transition.current?.()
      window.navigation?.removeEventListener('navigate', start)
      history.scrollRestoration = restore
    }
  }, [])

  useLayout(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const changed = previous.current && previous.current !== pathname
    const saved = action === 'POP' && positions.current.get(key)
    const anchor = hash && document.getElementById(hash.slice(1))
    if (typeof saved === 'number') window.scrollTo({ top: saved, behavior: 'instant' })
    else if (anchor) anchor.scrollIntoView({ behavior: reduce || changed ? 'instant' : 'smooth', block: 'start' })
    else if (changed || hash || !previous.current) window.scrollTo({ top: 0, behavior: 'instant' })

    let entrance
    if (transition.current) transition.current()
    else if (changed && !reduce) {
      entrance = document.querySelector('main').animate?.([{ opacity: .74 }, { opacity: 1 }],
        { duration: 300, easing: 'ease-out', id: 'qperu-page' })
    }
    previous.current = pathname
    const savedPositions = positions.current
    const save = () => savedPositions.set(key, window.scrollY)
    if (savedPositions.size >= 50) savedPositions.delete(savedPositions.keys().next().value)
    save()
    window.addEventListener('scroll', save, { passive: true })
    return () => {
      window.removeEventListener('scroll', save)
      entrance?.cancel()
    }
  }, [action, hash, key, pathname])
}
