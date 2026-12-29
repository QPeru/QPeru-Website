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
    enlaces: 'Enlaces del evento', ponente: 'Ponente', respaldo: 'Con el respaldo de', temario: 'Temario previsto',
  },
  en: {
    volver: 'Back to events', actividades: 'Activities', instituciones: 'Participating institutions',
    resultados: 'Results', ponentes: 'Speakers', aprendizajes: 'Key takeaways', galeria: 'Photo gallery',
    recursos: 'Recordings and resources', inscripcion: 'Registration',
    enlaces: 'Event links', ponente: 'Speaker', respaldo: 'Supported by', temario: 'Planned topics',
  },
  qu: {
    volver: 'Huñunakuykunaman kutiy', actividades: 'Chay p’unchaw rurasqakuna', instituciones: 'Yanapaq huñukuna',
    resultados: 'Lluqsiyninkuna', ponentes: 'Rimaqkuna', aprendizajes: 'Yachasqakuna', galeria: 'Fotokuna',
    recursos: 'Waqaychasqa rimaykunawan llamk’anakunawan', inscripcion: 'Sutiykita qillqay',
    enlaces: 'Huñunakuypa t’inkinkuna', ponente: 'Rimaq', respaldo: 'Yanapaq huñukuna', temario: 'Wakichisqa yachaykuna',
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

function Convocatoria({ programa }) {
  return (
    <div className="evento-convocatoria">
      <section className="evento-detalle__bloque">
        <h2>{programa.titulo}</h2>
        <div>
          {programa.introduccion.map(parrafo => <p key={parrafo}>{parrafo}</p>)}
        </div>
      </section>
      <section className="evento-detalle__bloque">
        <h2>{programa.formato}</h2>
        <div>
          <p>{programa.descripcion}</p>
          {programa.sesiones.map(sesion => (
            <div key={sesion.nombre} className="evento-sesion">
              <h3>{sesion.nombre}</h3>
              <p className="evento-sesion__datos">
                {sesion.hora && <time dateTime={sesion.hora}>{sesion.hora}</time>}
                {sesion.ponente && ' · ' + sesion.ponente}
                {sesion.fecha}
                {sesion.transmision && <span className="evento-sesion__origen">{sesion.transmision}</span>}
              </p>
              {sesion.texto && <p>{sesion.texto}</p>}
              {sesion.detalles && <ul>{sesion.detalles.map(detalle => <li key={detalle}>{detalle}</li>)}</ul>}
            </div>
          ))}
        </div>
      </section>
      {programa.desafios && (
        <section className="evento-detalle__bloque">
          <h2>{programa.areas}</h2>
          <dl>
            {programa.desafios.map(([area, descripcion]) => (
              <div key={area}><dt lang="en">{area}</dt><dd>{descripcion}</dd></div>
            ))}
          </dl>
        </section>
      )}
      <section className="evento-detalle__bloque">
        <h2>{programa.publico}</h2>
        <div>
          <ul>{programa.destinatarios.map(item => <li key={item}>{item}</li>)}</ul>
          {programa.cierre && <p lang="en" className="evento-convocatoria__cierre">{programa.cierre}</p>}
        </div>
      </section>
    </div>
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
  const programa = relato?.convocatoria
  const subtitulo = programa?.subtitulo || evento.subtitulo
  const texto = textos[lang]
  const fotos = evento.fotosDetalle?.filter(foto => foto.src !== evento.foto?.src)
  const secciones = ['actividades', 'ponentes', 'instituciones', 'aprendizajes', 'resultados']
  const enlaces = relato?.enlaces || evento.recursos

  return (
    <article className="evento-detalle" data-animation-disabled="true">
      <PageMetadata contenido={evento} />
      <div className="evento-detalle__interior container">
        <Volver texto={texto.volver} />
        <div className="evento-detalle__entrada">
          <header>
            <CategoriaEvento evento={evento} />
            <TituloEvento evento={evento} as="h1" />
            {subtitulo && <p className="evento-subtitulo" lang={programa?.idiomaSubtitulo || evento.idiomaTitulo || evento.idioma}>{subtitulo}</p>}
            <DatosEvento evento={evento} />
            <p className="evento-resumen" lang={evento.idioma}>{relato?.resumen || evento.descripcion}</p>
            {programa && (
              <p className="evento-organizacion">
                <strong>{programa.organizacion}</strong> {programa.organizadores}
              </p>
            )}
            {vigente && evento.inscripcion && <a href={evento.inscripcion}>{texto.inscripcion}</a>}
          </header>
          {evento.foto && <Fotografia foto={evento.foto} portada />}
        </div>

        {programa && <Convocatoria programa={programa} />}
        {evento.temario && (
          <section className="evento-detalle__bloque evento-temario">
            <h2>{texto.temario}</h2>
            <ol lang="en">{evento.temario.map(tema => <li key={tema}>{tema}</li>)}</ol>
          </section>
        )}
        {evento.ponente && (
          <section className="evento-detalle__bloque evento-ponente">
            <h2>{texto.ponente}</h2>
            <div>
              <strong>{evento.ponente}</strong>
              {evento.perfil && <p>{evento.perfil}</p>}
              {evento.trayectoria && <ul>{evento.trayectoria.map(item => <li key={item}>{item}</li>)}</ul>}
            </div>
          </section>
        )}
        {evento.respaldo && (
          <section className="evento-detalle__bloque evento-respaldo">
            <h2>{texto.respaldo}</h2>
            <ul>{evento.respaldo.map(institucion => <li key={institucion}>{institucion}</li>)}</ul>
          </section>
        )}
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
        {!!enlaces?.length && (
          <section className="evento-detalle__bloque">
            <h2>{relato?.enlaces ? texto.enlaces : texto.recursos}</h2>
            <div>
              {relato?.transmision && <p>{relato.transmision}</p>}
              <ul className="evento-enlaces">{enlaces.map(({ href, titulo }) => <li key={href}><a href={href}>{titulo}</a></li>)}</ul>
            </div>
          </section>
        )}
      </div>
    </article>
  )
}
