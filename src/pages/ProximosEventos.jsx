import { useLanguage } from '../context/LanguageContext'
import '../components/EventosSeccion.css'

// Página del subíndice "Próximos Eventos" (menú Eventos).
// Mantiene la misma cabecera y estilos de la sección Eventos
// (scoped en components/EventosSeccion.css). Por ahora no hay eventos
// próximos cargados: se muestra el estado vacío, sin inventar datos.
export default function ProximosEventos() {
  const { t } = useLanguage()
  const p = t.eventosProximos

  return (
    <section className="ev" id="proximos-eventos">
      <div className="ev-hero ev-hero--proximos">
        <div className="container">
          <span className="ev-hero__barra" aria-hidden="true" />
          <h1 className="ev-hero__titulo">{p.titulo}</h1>
          {/* Mascota bajo el título (decorativa) */}
          <img
            className="ev-hero__pinguino"
            src="/pinguino.png"
            alt=""
            aria-hidden="true"
          />
        </div>
      </div>

    </section>
  )
}
