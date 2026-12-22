import { Link, useLocation } from 'react-router-dom'
import logo from '../assets/LOGO2 FINAL nav.svg'
import { rutaEvento } from '../data/eventos'
import { CategoriaEvento, DatosEvento, TituloEvento } from './EventoFicha'
import './EventCard.css'

export function EnlaceEvento({ evento, ...props }) {
  const { pathname, search, hash } = useLocation()
  return <Link to={rutaEvento(evento.slug)} state={{ desdeEventos: pathname + search + hash }} {...props} />
}

export default function EventCard({ evento }) {
  const foto = evento.fotoTarjeta || evento.foto
  const imagen = foto || evento.ilustracion
  const grande = imagen?.miniatura || imagen?.src
  const archivo = imagen?.tarjeta || grande

  return (
    <article className="ev-pieza" id={evento.slug}>
      <EnlaceEvento className="ev-card" evento={evento} data-animation-disabled="true">
        {archivo && (
          <div className="ev-card__arte" data-foto={foto ? '' : undefined} aria-hidden="true">
            <img src={archivo} srcSet={grande && archivo !== grande ? `${archivo} 1x, ${grande} 2x` : undefined}
              width={imagen.width} height={imagen.height} style={{ objectPosition: imagen.posicion }}
              alt="" loading="lazy" decoding="async" />
          </div>
        )}
        <div className="ev-card__cabecera">
          <span className="ev-card__marca"><img src={logo} width="2000" height="636" alt="QPerú" /></span>
          <CategoriaEvento evento={evento} />
        </div>
        <TituloEvento evento={evento} as="h2" />
        <DatosEvento evento={evento} compacto />
      </EnlaceEvento>
    </article>
  )
}
