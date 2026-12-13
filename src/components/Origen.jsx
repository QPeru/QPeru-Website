import { Link } from 'react-router-dom'
import { fotos } from '../data/fotos'
import { FUNDADORES, PEOPLE } from '../data/team'
import FotoCercana from './FotoCercana'

export default function Origen({ copy }) {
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
                  {fotos[id] && <FotoCercana src={fotos[id]} alt="" />}
                </div>
                <span>{PEOPLE[id].nombre}</span>
              </li>
            ))}
          </ul>
          <Link to="/sobre-nosotros#tm-fundadores" className="qi-enlace">
            {copy.verFundadores}<span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
