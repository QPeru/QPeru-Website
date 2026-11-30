import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

// Llamada a la acción final: "¿Quieres proponer un evento?".
// El botón lleva al formulario existente del sitio (/solicitud); no se
// crean endpoints ni funciones nuevas.
export default function EventoPropuesta() {
  const { t } = useLanguage()
  const p = t.eventosSeccion.propuesta

  return (
    <div className="ev-propuesta">
      <span className="ev-propuesta__icono" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3.5 5.5h17v14h-17zM3.5 9.5h17M8 3.5v4M16 3.5v4M12 13v4M10 15h4" />
        </svg>
      </span>

      <div className="ev-propuesta__texto">
        <h2 className="ev-propuesta__titulo">{p.titulo}</h2>
        <p className="ev-propuesta__sub">{p.texto}</p>
      </div>

      <Link className="ev-propuesta__btn" to="/solicitud">
        {p.cta}
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M5 12h13M13 6.5 18.5 12 13 17.5" />
        </svg>
      </Link>
    </div>
  )
}
