import { useEffect, useRef } from 'react'

// Revela un bloque al entrar en viewport: agrega la clase .visto al elemento
// que usa el ref (ver .reveal-group.visto en src/index.css).
export function useReveal() {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return

    // Respect prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      ref.current.classList.add('visto')
      return
    }

    // threshold 0 (y no 0.1): el ratio es el PORCENTAJE del bloque que
    // debe verse a la vez. Si el bloque es mucho más alto que el viewport
    // —la lista de equipo en celular mide ~9000px contra ~750px de
    // pantalla— el ratio máximo alcanzable queda por debajo de 0.1 y el
    // observer nunca dispara: la lista entera se quedaría en opacity:0
    // (invisible) en el celular. Con 0 basta con que entre un pixel.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visto')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0, rootMargin: '0px 0px -80px 0px' }
    )

    observer.observe(ref.current)

    return () => observer.disconnect()
  }, [])

  return ref
}
