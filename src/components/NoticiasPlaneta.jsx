import { useEffect, useId, useRef, useState } from 'react'

export default function NoticiasPlaneta({ textos }) {
  const vista = useRef(null)
  const motor = useRef(null)
  const ayuda = useId()
  const [disponible, setDisponible] = useState(false)

  useEffect(() => {
    const cancelar = new AbortController()
    const zona = vista.current

    if ('WebGL2RenderingContext' in window) {
      import('./noticiasGlobo')
        .then(({ iniciarGlobo }) => {
          if (!cancelar.signal.aborted) {
            return iniciarGlobo(zona, cancelar.signal, setDisponible)
          }
        })
        .then((globo) => {
          if (cancelar.signal.aborted) globo?.desmontar()
          else motor.current = globo
        })
        .catch(() => {
          if (!cancelar.signal.aborted) setDisponible(false)
        })
    }

    return () => {
      cancelar.abort()
      motor.current?.desmontar()
      motor.current = null
    }
  }, [])

  return (
    <div className="nt-planeta">
      <div
        ref={vista}
        className="nt-planeta__vista"
        role={disponible ? 'group' : undefined}
        aria-label={disponible ? textos.etiqueta : undefined}
        aria-describedby={disponible ? ayuda : undefined}
        aria-keyshortcuts={disponible ? 'ArrowLeft ArrowRight ArrowUp ArrowDown Space' : undefined}
        aria-hidden={disponible ? undefined : true}
        tabIndex={disponible ? 0 : undefined}
      >
        {!disponible && <div className="nt-planeta__estatico" />}
      </div>
      {disponible && (
        <div className="nt-planeta__controles">
          <span>{textos.arrastrar}</span>
          <span className="nt-lector" id={ayuda}>{textos.teclado}</span>
        </div>
      )}
    </div>
  )
}
