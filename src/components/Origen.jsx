import { Link } from 'react-router-dom'
import { useVisibilidad } from './AmbienteInstitucional'
import { fotos } from '../data/fotos'
import { FUNDADORES, PEOPLE } from '../data/team'
import { hitos } from '../data/presentacion'

export default function Origen({ copy, idioma }) {
  const fechas = new Intl.DateTimeFormat(idioma === 'en' ? 'en-US' : 'es-PE', { dateStyle: 'medium', timeZone: 'America/Lima' })

  return (
    <section className="qi-origen qi-capitulo" id="origen" aria-labelledby="inicio-origen-titulo">
      <div className="qi-ancho qi-origen-rejilla">
        <div className="qi-texto">
          <p className="qi-etiqueta">{copy.etiqueta}</p>
          <h2 id="inicio-origen-titulo">{copy.titulo}</h2>
          <p className="qi-lede">{copy.texto}</p>
        </div>
        <div className="qi-fundadores">
          <h3>{copy.fundadores}</h3>
          <ul className="qi-retratos">
            {FUNDADORES.map((id) => (
              <li key={id}>
                <div className="qi-retrato">
                  {fotos[id] && <img src={fotos[id]} alt="" loading="lazy" decoding="async" />}
                </div>
                <span>{PEOPLE[id].nombre}</span>
              </li>
            ))}
          </ul>
          <Link to="/sobre-nosotros#tm-fundadores" className="qi-enlace">
            {copy.verFundadores}<span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="qi-historia">
          <h3>{copy.hitos}</h3>
          <ol className="qi-linea-tiempo">
            {hitos.map((hito) => (
              <Hito key={hito.fecha} hito={hito} fecha={fechas.format(Date.parse(hito.fecha))} idioma={idioma} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function Hito({ hito, fecha, idioma }) {
  const nodo = useVisibilidad('0px 0px -15%')
  return (
    <li ref={nodo}>
      <time dateTime={hito.fecha}>{fecha}</time>
      <h4>{hito.href.startsWith('/') ?
        <Link to={hito.href}>{hito.titulo[idioma]}</Link> :
        <a href={hito.href}>{hito.titulo[idioma]}</a>}
      </h4>
      <p>{hito.detalle[idioma]}</p>
    </li>
  )
}
