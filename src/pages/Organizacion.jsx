import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { AREAS } from '../data/team'

// Página "Organización": por ahora solo el encabezado — el título sobre
// el video con el fundido negro (hero-blend), sin subtítulo y sin la
// lista de equipo. El equipo completo vive en /sobre-nosotros#equipo
// (componente Equipo), que es a donde apunta el navbar.
export default function Organizacion() {
  const { t, lang } = useLanguage()

  return (
    <>
      <section className="section hero-blend">
        <div className="container">
          <h1>{t.sobreNosotros.title}</h1>
        </div>
      </section>
      <section className="section section-humo interior-organizacion" aria-labelledby="organizacion-equipo">
        <div className="container">
          <h2 id="organizacion-equipo"><Link to="/sobre-nosotros#equipo">{t.equipo.title}</Link></h2>
          <ul>
            {AREAS.map((area) => (
              <li key={area.id} style={{ '--area-color': area.color }}>
                <Link to={`/sobre-nosotros#area-${area.id}`}>
                  <span aria-hidden="true">{area.simbolo}</span>
                  {(lang === 'en' && area.nombreEn) || (lang === 'qu' && area.nombreQu) || area.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
