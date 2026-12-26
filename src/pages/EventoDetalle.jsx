import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import { CategoriaEvento, DatosEvento, TituloEvento } from '../components/EventoFicha'
import PageMetadata from '../components/PageMetadata'
import { useLanguage } from '../context/LanguageContext'
import { EVENTOS, eventoVigente, localizarEvento } from '../data/eventos'
import { cronicas } from '../data/cronicas'
import './EventoDetalle.css'

const textos = {
  es: {
    volver: 'Volver a Eventos', actividades: 'La jornada', instituciones: 'Instituciones participantes',
    resultados: 'Resultados', ponentes: 'Ponentes', aprendizajes: 'Aprendizajes', galeria: 'Galería de fotos',
    recursos: 'Grabaciones y materiales', inscripcion: 'Inscripción',
  },
  en: {
    volver: 'Back to events', actividades: 'Activities', instituciones: 'Participating institutions',
    resultados: 'Results', ponentes: 'Speakers', aprendizajes: 'Key takeaways', galeria: 'Photo gallery',
    recursos: 'Recordings and resources', inscripcion: 'Registration',
  },
  qu: {
    volver: 'Huñunakuykunaman kutiy', actividades: 'Chay p’unchaw rurasqakuna', instituciones: 'Yanapaq huñukuna',
    resultados: 'Lluqsiyninkuna', ponentes: 'Rimaqkuna', aprendizajes: 'Yachasqakuna', galeria: 'Fotokuna',
    recursos: 'Waqaychasqa rimaykunawan llamk’anakunawan', inscripcion: 'Sutiykita qillqay',
  },
}

function Volver({ texto }) {
  const { state } = useLocation()
  const navegar = useNavigate()
  const origen = state?.desdeEventos
  function regresar(event) {
    // POP reutiliza la entrada del listado y la posición que guarda useRouteMotion.
    if (!origen || !window.history.state?.idx || event.button !== 0 ||
      event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navegar(-1)
  }
  return (
    <Link className="evento-volver" to={origen || '/eventos'} onClick={regresar}>
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 12H4m7-7-7 7 7 7" />
      </svg>
      {texto}
    </Link>
  )
}

function Fotografia({ foto, portada }) {
  const { lang } = useLanguage()
  const imagen = foto.compacto || (foto.width > 800 && foto.miniatura) || foto.src
  // Los originales de la galería siguen disponibles al abrir cada imagen.
  return (
    <figure className="evento-foto" data-vertical={foto.height > foto.width || undefined}>
      <a href={foto.src}>
        <img src={imagen}
          srcSet={foto.compacto ? `${foto.compacto} 800w, ${foto.src} ${foto.width}w` : undefined}
          sizes="(max-width: 820px) 94vw, (max-width: 1400px) 46vw, 640px"
          width={foto.width} height={foto.height} alt={foto.alt[lang] || foto.alt.es}
          decoding="async" loading={portada ? 'eager' : 'lazy'} />
      </a>
      {foto.titulo && <figcaption>{foto.titulo[lang] || foto.titulo.es}</figcaption>}
    </figure>
  )
}

export default function EventoDetalle({ noEncontrada }) {
  const { slug } = useParams()
  const { lang } = useLanguage()
  const [ahora, setAhora] = useState(null)
  useEffect(() => { setAhora(Date.now()) }, [slug])

  const registro = EVENTOS.find(item => item.slug === slug.toLowerCase())
  if (!registro) return <><PageMetadata />{noEncontrada}</>

  const evento = localizarEvento(registro, lang)
  const vigente = ahora !== null && eventoVigente(evento, ahora)
  const cronica = !vigente && cronicas[evento.slug]
  const relato = evento.idioma === 'es' ? cronica : cronica?.[evento.idioma]
  const texto = textos[lang]
  const fotos = evento.fotosDetalle?.filter(foto => foto.src !== evento.foto?.src)
  const secciones = ['actividades', 'ponentes', 'instituciones', 'aprendizajes', 'resultados']

  return (
    <article className="evento-detalle" data-animation-disabled="true">
      <PageMetadata contenido={evento} />
      <div className="evento-detalle__interior container">
        <Volver texto={texto.volver} />
        <div className="evento-detalle__entrada">
          <header>
            <CategoriaEvento evento={evento} />
            <TituloEvento evento={evento} as="h1" />
            <DatosEvento evento={evento} />
            <p className="evento-resumen" lang={evento.idioma}>{relato?.resumen || evento.descripcion}</p>
            {vigente && evento.inscripcion && <a href={evento.inscripcion}>{texto.inscripcion}</a>}
          </header>
          {evento.foto && <Fotografia foto={evento.foto} portada />}
        </div>

        {secciones.map(clave => {
          const valor = relato?.[clave]
          if (!valor?.length) return null
          return (
            <section key={clave} className="evento-detalle__bloque">
              <h2>{texto[clave]}</h2>
              {Array.isArray(valor)
                ? <ul>{valor.map(item => <li key={item}>{item}</li>)}</ul>
                : <p lang={evento.idioma}>{valor}</p>}
            </section>
          )
        })}
        {!!fotos?.length && (
          <section className="evento-detalle__bloque">
            <h2>{texto.galeria}</h2>
            <div className="evento-galeria">
              {fotos.map(foto => <Fotografia key={foto.id} foto={foto} />)}
            </div>
          </section>
        )}
        {!!evento.recursos?.length && (
          <section className="evento-detalle__bloque">
            <h2>{texto.recursos}</h2>
            <ul>{evento.recursos.map(({ href, titulo }) => <li key={href}><a href={href}>{titulo}</a></li>)}</ul>
          </section>
        )}
      </div>
    </article>
  )
}
