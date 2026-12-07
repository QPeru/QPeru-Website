import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { NOTICIAS } from '../data/noticias'
import CampoEstelar from './CampoEstelar'
import NoticiasPlaneta from './NoticiasPlaneta'
import './NoticiasSeccion.css'

const ordenFecha = ({ fecha }) => fecha ? Date.parse(fecha) : Number.MIN_SAFE_INTEGER
const NOTICIAS_ORDENADAS = [...NOTICIAS].sort((a, b) => ordenFecha(b) - ordenFecha(a))
const [principal, ...secundarias] = NOTICIAS_ORDENADAS
const NOTICIAS_EDITORIAL = [principal, ...secundarias.sort((a, b) => (
  Number(Boolean(b.seleccionEditorial)) - Number(Boolean(a.seleccionEditorial))
))].slice(0, 3)
const normalizar = (texto) => texto.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim()
const INDICE = NOTICIAS_ORDENADAS.map((noticia) => ({
  noticia,
  texto: normalizar([noticia.titulo, noticia.resumen, noticia.autor, noticia.cuerpo].flat().join(' ')),
}))

const FLECHA = 'M6 18 18 6M8 6h10v10'
const DERECHA = 'M4 12h15m-6-6 6 6-6 6'
const CALENDARIO = 'M4 6h16v14H4zM4 10h16M8 4v4m8-4v4'
const BUSCAR = 'm15.7 15.7 5 5M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z'
const CERRAR = 'm6 6 12 12M18 6 6 18'

function Icono({ d }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

function fechaCorta(fecha, formato) {
  const partes = formato.formatToParts(new Date(fecha))
  const [{ value: dia }, { value: mes }, { value: anio }] = ['day', 'month', 'year']
    .map((tipo) => partes.find(({ type }) => type === tipo))
  return `${dia} ${mes.charAt(0).toUpperCase()}${mes.slice(1).replace(/\.$/, '')}. ${anio}`
}

function TarjetaNoticia({ noticia, destacada, destino, textos, formatoFecha }) {
  const tipo = Object.hasOwn(textos.categorias, noticia.categoria)
    ? textos.categorias[noticia.categoria]
    : textos.categorias.general

  return (
    <article className={destacada ? 'nt-card nt-card--destacada' : 'nt-card'}>
      {noticia.imagen === 'fachada' && <div className="nt-card__foto nt-fachada" aria-hidden="true" />}
      {noticia.imagen && noticia.imagen !== 'fachada' && (
        <img className="nt-card__foto" src={noticia.imagen} alt="" decoding="async"
          loading={destacada ? 'eager' : 'lazy'} style={{ objectPosition: noticia.foto?.posicion }} />
      )}
      <header className="nt-card__meta">
        {noticia.fecha && (
          <time className="nt-card__fecha" dateTime={noticia.fecha}>
            <Icono d={CALENDARIO} /> {fechaCorta(noticia.fecha, formatoFecha)}
          </time>
        )}
        <span className="nt-card__tipo">{tipo}</span>
      </header>
      <div className="nt-card__contenido">
        {destacada && <p className="nt-card__etiqueta">{textos.destacada}</p>}
        <h3 lang="es">{noticia.titulo}</h3>
        <p className="nt-card__resumen" lang="es">{noticia.resumen}</p>
        <Link
          className="nt-card__abrir nt-enlace"
          to={destino}
          state={{ desdeListaNoticias: true }}
          aria-label={`${textos.tarjeta.leerMas}: ${noticia.titulo}`}
          aria-haspopup="dialog"
        >
          {textos.tarjeta.leerMas} <Icono d={DERECHA} />
        </Link>
      </div>
    </article>
  )
}

function DetalleNoticia({ noticia, cerrar, textos, locale }) {
  const dialogo = useRef(null)
  useEffect(() => {
    const elemento = dialogo.current
    if (!elemento.open) elemento.showModal()
  }, [])

  const fecha = noticia.fecha && new Intl.DateTimeFormat(locale, {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Lima',
  }).format(new Date(noticia.fecha))
  const fotos = noticia.fotos ?? (noticia.foto ? [noticia.foto] : [])

  return (
    <dialog ref={dialogo} className="nt-dialogo" aria-labelledby="nt-detalle-titulo" onClose={cerrar}>
      <form method="dialog">
        <button type="submit" className="nt-dialogo__cerrar" aria-label={textos.acciones.cerrar}>
          <Icono d={CERRAR} />
        </button>
      </form>
      <div lang="es">
        <p className="nt-dialogo__meta">
          {fecha && <><time dateTime={noticia.fecha}>{fecha}</time> · </>}{noticia.autor}
        </p>
        <h2 id="nt-detalle-titulo">{noticia.titulo}</h2>
        <p className="nt-dialogo__resumen">{noticia.resumen}</p>
        {fotos.map((foto) => (
          <figure className="nt-dialogo__foto" key={foto.id}>
            <img src={foto.src} alt={foto.alt.es} width={foto.width}
              height={foto.height} decoding="async" />
            <figcaption>{foto.titulo.es}</figcaption>
          </figure>
        ))}
        {[noticia.cuerpo].flat().filter(Boolean).map((parrafo) => <p key={parrafo}>{parrafo}</p>)}
      </div>
      {noticia.enlace?.href && (
        <a className="nt-enlace" href={noticia.enlace.href}>
          {noticia.enlace.etiqueta || textos.tarjeta.ctaExterna} <Icono d={FLECHA} />
        </a>
      )}
    </dialog>
  )
}

export default function NoticiasSeccion() {
  const { lang, t } = useLanguage()
  const textos = t.noticiasSeccion
  const ubicacion = useLocation()
  const navegar = useNavigate()
  const params = new URLSearchParams(ubicacion.search)
  const [busqueda, setBusqueda] = useState('')
  const detalle = NOTICIAS.find(({ slug }) => slug === params.get('noticia'))
  const locale = lang === 'en' ? 'en-US' : 'es-PE'
  const formatoFecha = new Intl.DateTimeFormat(locale, {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'America/Lima',
  })
  const todas = params.get('vista') === 'todas'
  const consulta = normalizar(busqueda)
  const editorial = !todas && !consulta
  const visibles = editorial
    ? NOTICIAS_EDITORIAL
    : INDICE.filter(({ texto }) => consulta.split(/\s+/).every((palabra) => texto.includes(palabra)))
      .map(({ noticia }) => noticia)

  function destinoDetalle(slug) {
    const consulta = new URLSearchParams(params)
    if (slug) consulta.set('noticia', slug)
    else consulta.delete('noticia')
    return { pathname: ubicacion.pathname, search: consulta.toString(), hash: ubicacion.hash }
  }

  function cerrarDetalle() {
    if (ubicacion.state?.desdeListaNoticias) navegar(-1)
    else navegar(destinoDetalle(), { replace: true })
  }

  return (
    <div className="nt" id="noticias" lang={lang}>
      <CampoEstelar className="nt-estrellas" />
      <section className="nt-hero" aria-labelledby="nt-titulo">
        <div className="nt-ancho nt-hero__interior">
          <div className="nt-hero__texto">
            <p className="nt-hero__ceja">{textos.hero.ceja}</p>
            <h1 id="nt-titulo">{textos.hero.titulo}</h1>
            <p className="nt-hero__sub">{textos.hero.subtitulo}</p>
          </div>
          <div className="nt-hero__planeta">
            <div className="nt-hero__arco" aria-hidden="true" />
            <NoticiasPlaneta textos={textos.planeta} />
          </div>
          <div className="nt-hero__arquitectura nt-fachada" aria-hidden="true" />
        </div>
      </section>

      <section className="nt-ancho nt-cuerpo" id="lista-noticias" aria-label={textos.todas}>
        <header className="nt-lista-cabecera">
          {todas && <h2>{textos.todas}</h2>}
          <div className="nt-buscar" role="search" aria-label={textos.filtros.buscar}>
            <Icono d={BUSCAR} />
            <input
              type="search"
              value={busqueda}
              placeholder={textos.filtros.buscarPlaceholder}
              aria-label={textos.filtros.buscar}
              aria-controls="nt-resultados"
              onChange={(event) => setBusqueda(event.target.value)}
            />
          </div>
          <Link
            className="nt-enlace nt-ver-todas"
            to={todas ? '/noticias#lista-noticias' : '/noticias?vista=todas#lista-noticias'}
            onClick={() => setBusqueda('')}
          >
            {todas ? textos.acciones.volver : textos.acciones.verTodas} <Icono d={FLECHA} />
          </Link>
        </header>
        <div id="nt-resultados" className={editorial ? 'nt-grid nt-grid--editorial' : 'nt-grid nt-grid--lista'}>
          {visibles.map((noticia, indice) => (
            <TarjetaNoticia
              key={noticia.id}
              noticia={noticia}
              destacada={editorial && indice === 0}
              destino={destinoDetalle(noticia.slug)}
              textos={textos}
              formatoFecha={formatoFecha}
            />
          ))}
        </div>
        {visibles.length === 0 && (
          <div className="nt-vacio" role="status">
            <p><strong>{textos.estados.vacioTitulo}</strong></p>
            <p>{textos.estados.vacioTexto}</p>
          </div>
        )}
      </section>

      {detalle && (
        <DetalleNoticia
          key={detalle.slug}
          noticia={detalle}
          cerrar={cerrarDetalle}
          textos={textos}
          locale={locale}
        />
      )}
    </div>
  )
}
