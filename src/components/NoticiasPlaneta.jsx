import { useEffect, useRef, useState } from 'react'
import { afterPageLoad } from '../hooks/afterPageLoad'
import { usePaletaEscena } from '../hooks/usePaletaEscena'
import { GLOBO } from './paletasEscena'

export default function NoticiasPlaneta({ textos }) {
  const vista = useRef(null)
  const motor = useRef(null)
  const [disponible, setDisponible] = useState(false)
  const { paleta, alCambiar } = usePaletaEscena(vista, GLOBO)

  useEffect(() => {
    const cancelar = new AbortController()
    const zona = vista.current

    function iniciar() {
      import('./noticiasGlobo')
        .then(({ iniciarGlobo }) => {
          if (!cancelar.signal.aborted) {
            return iniciarGlobo(zona, cancelar.signal, setDisponible, paleta.current)
          }
        })
        .then((globo) => {
          if (cancelar.signal.aborted) globo?.desmontar()
          else {
            motor.current = globo
            // por si el tema cambió mientras se cargaba el módulo
            globo?.setPaleta(paleta.current)
          }
        })
        .catch(() => {
          if (!cancelar.signal.aborted) setDisponible(false)
        })
    }

    let cancelarInicio
    const proximidad = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || !('WebGL2RenderingContext' in window)) return
      proximidad.disconnect()
      cancelarInicio = afterPageLoad(iniciar)
    }, { rootMargin: '160px' })
    proximidad.observe(zona)
    alCambiar.current = (nueva) => motor.current?.setPaleta(nueva)

    return () => {
      alCambiar.current = null
      cancelar.abort()
      proximidad.disconnect()
      cancelarInicio?.()
      motor.current?.desmontar()
      motor.current = null
    }
  }, [paleta, alCambiar])

  return (
    <div className="nt-planeta">
      <div
        ref={vista}
        className="nt-planeta__vista"
        role={disponible ? 'group' : undefined}
        aria-label={disponible ? textos.etiqueta : undefined}
        aria-keyshortcuts={disponible ? 'ArrowLeft ArrowRight ArrowUp ArrowDown Space' : undefined}
        aria-hidden={disponible ? undefined : true}
        tabIndex={disponible ? 0 : undefined}
        data-disponible={disponible || undefined}
      >
        <img className="nt-planeta__estatico solo-oscuro" src="/imagenes/noticias/noticias-planeta.webp" alt="" width="580" height="323" fetchpriority="high" />
        <img className="nt-planeta__estatico solo-claro" src="/imagenes/noticias/noticias-planeta-claro.webp" alt="" width="580" height="323" loading="lazy" />
      </div>
    </div>
  )
}
