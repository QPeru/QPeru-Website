import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { navegacion } from '../data/navegacion'
import '../components/EventosSeccion.css'

// Página del subíndice "Próximos Eventos" (menú Eventos).
// Mantiene la misma cabecera y estilos de la sección Eventos
// (scoped en components/EventosSeccion.css). Por ahora no hay eventos
// próximos cargados: se muestra el estado vacío, sin inventar datos.
export default function ProximosEventos() {
  const { t, lang } = useLanguage()
  const p = t.eventosProximos
  const pasados = navegacion.find((grupo) => grupo.key === 'eventos').children[0]

  return (
    <section className="ev" id="proximos-eventos">
      <div className="ev-hero ev-hero--proximos">
        <div className="container">
          <span className="ev-hero__barra" aria-hidden="true" />
          <h1 className="ev-hero__titulo">{p.titulo}</h1>
          {/* Mascota bajo el título (decorativa) */}
          <img
            className="ev-hero__pinguino"
            src="/pinguino.webp"
            width="912"
            height="1146"
            alt=""
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="ev-cuerpo">
        <section className="container interior-estado" aria-labelledby="proximos-estado">
          <h2 id="proximos-estado">{p.vacioTitulo}</h2>
          <p>{p.vacioTexto}</p>
          <Link className="btn btn-linea" to={pasados.href}>{pasados[lang] || pasados.es}</Link>
        </section>
      </div>
    </section>
  )
}
