import { useEffect, useId, useRef, useState } from 'react'

const ESTATICO = { disponible: false, reducido: false, pausado: false }

export default function NoticiasPlaneta({ textos }) {
  const vista = useRef(null)
  const motor = useRef(null)
  const ayuda = useId()
  const [estado, setEstado] = useState(ESTATICO)

  useEffect(() => {
    const cancelar = new AbortController()
    const zona = vista.current

    if ('WebGL2RenderingContext' in window) {
      import('./noticiasGlobo')
        .then(({ iniciarGlobo }) => {
          if (!cancelar.signal.aborted) {
            return iniciarGlobo(zona, cancelar.signal, setEstado)
          }
        })
        .then((globo) => {
          if (cancelar.signal.aborted) globo?.desmontar()
          else motor.current = globo
        })
        .catch(() => {
          if (!cancelar.signal.aborted) setEstado(ESTATICO)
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
        role={estado.disponible ? 'group' : undefined}
        aria-label={estado.disponible ? textos.etiqueta : undefined}
        aria-describedby={estado.disponible ? ayuda : undefined}
        aria-hidden={estado.disponible ? undefined : true}
        tabIndex={estado.disponible ? 0 : undefined}
      >
        {!estado.disponible && <div className="nt-planeta__estatico" />}
      </div>
      {estado.disponible && (
        <div className="nt-planeta__controles">
          <span>{textos.arrastrar}</span>
          <span className="nt-lector" id={ayuda}>{textos.teclado}</span>
          {!estado.reducido && (
            <button
              type="button"
              className="nt-planeta__control"
              aria-label={estado.pausado ? textos.reanudar : textos.pausar}
              onClick={() => motor.current?.alternarPausa()}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d={estado.pausado ? 'M7 4v16l13-8z' : 'M6 4h4v16H6zM14 4h4v16h-4z'} />
              </svg>
            </button>
          )}
        </div>
      )}
    </div>
  )
}
