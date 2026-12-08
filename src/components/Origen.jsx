import { Link } from 'react-router-dom'
import { fotos } from '../data/fotos'
import { FUNDADORES, PEOPLE } from '../data/team'
import { encuentros } from '../data/presentacion'
import { crearFormatoFecha } from '../i18n/formatoFecha'
import FotoCercana from './FotoCercana'

export default function Origen({ copy, idioma }) {
  const fechas = crearFormatoFecha(idioma, { dateStyle: 'medium', timeZone: 'America/Lima' })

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
        <section className="qi-encuentros" aria-labelledby="qi-encuentros-titulo">
          <h3 id="qi-encuentros-titulo">{copy.encuentros}</h3>
          <ul>
            {encuentros.map(({ href, titulo, detalle, fecha }) => {
              const interno = href.startsWith('/')
              const Enlace = interno ? Link : 'a'
              return (
                <li key={href}>
                  <Enlace className="qi-encuentro" {...(interno ? { to: href } : { href })}>
                    <h4>{titulo[idioma]}</h4>
                    <span aria-hidden="true">↗</span>
                    <p>{detalle[idioma]}</p>
                    <time dateTime={fecha}>{fechas.format(Date.parse(fecha))}</time>
                  </Enlace>
                </li>
              )
            })}
          </ul>
        </section>
      </div>
    </section>
  )
}
