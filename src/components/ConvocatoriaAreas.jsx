import { useEffect, useState } from 'react'
import { fechaConvocatoria, tiempoParaConvocatoria } from '../data/convocatoria'
import { AREAS } from '../data/team'
import BotonPostulacion from './BotonPostulacion'

export default function ConvocatoriaAreas({ copy, idioma }) {
  // El HTML prerenderizado reserva el espacio de los dígitos sin congelar una hora de compilación.
  const [restante, setRestante] = useState()

  useEffect(() => {
    let temporizador
    function actualizar() {
      clearTimeout(temporizador)
      if (document.hidden) return
      const ahora = Date.now()
      const tiempo = tiempoParaConvocatoria(ahora)
      setRestante(tiempo)
      if (tiempo) temporizador = setTimeout(actualizar, 1000 - ahora % 1000)
      else document.removeEventListener('visibilitychange', actualizar)
    }
    document.addEventListener('visibilitychange', actualizar)
    actualizar()
    return () => {
      clearTimeout(temporizador)
      document.removeEventListener('visibilitychange', actualizar)
    }
  }, [])

  const abierta = restante === null
  return (
    <section className="qi-convocatoria qi-ancho" aria-labelledby="inicio-convocatoria" data-animation-disabled="true">
      <h2 id="inicio-convocatoria">
        {copy.titulo} <span>QPerú {fechaConvocatoria.slice(0, 4)}</span>
      </h2>
      {!abierta && <div className="qi-reloj" role="timer" aria-label={copy.tiempo} aria-live="off">
        {copy.unidades.map(([singular, plural], i) => (
          <div key={plural}>
            <span>{restante ? String(restante[i]).padStart(2, '0') : '––'}</span>
            {restante?.[i] === 1 ? singular : plural}
          </div>
        ))}
      </div>}
      <ul className="qi-areas">
        {AREAS.map(area => (
          <li key={area.id} style={{ '--area-color': area.color, '--area-tinta': area.tinta }}>
            <BotonPostulacion area={area} idioma={idioma} abierta={abierta} portada />
          </li>
        ))}
      </ul>
    </section>
  )
}
