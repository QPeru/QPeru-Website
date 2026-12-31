import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { diaNoticia, localizarNoticia, NOTICIAS, rutaNoticia } from '../data/noticias'
import { cargarCuerpo, textoPlano } from '../data/lecturaNoticias'
import { crearFormatoFecha } from '../i18n/formatoFecha'
import CampoEstelar from './CampoEstelar'
import NoticiasPlaneta from './NoticiasPlaneta'
import FotoCercana from './FotoCercana'
import ListaPaginada, { useFiltrosListado } from './ListaPaginada'
import './NoticiasSeccion.css'

const ordenFecha = noticia => noticia.orden ?? diaNoticia(noticia) ?? ''
const NOTICIAS_ORDENADAS = [...NOTICIAS].sort((a, b) => ordenFecha(b).localeCompare(ordenFecha(a)))
const normalizar = (texto) => texto.normalize('NFD').replace(/\p{M}/gu, '').replace(/['ʼ]/gu, '’').toLowerCase().trim()

const CALENDARIO = 'M4 6h16v14H4zM4 10h16M8 4v4m8-4v4'
const BUSCAR = 'm15.7 15.7 5 5M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z'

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

function TarjetaNoticia({ noticia, textos, formatoFecha }) {
  const dia = diaNoticia(noticia)
  const foto = noticia.foto || noticia.fotos?.[0]
  const tipo = Object.hasOwn(textos.categorias, noticia.categoria)
    ? textos.categorias[noticia.categoria]
    : textos.categorias.general

  return (
    <article className={noticia.portada ? 'nt-card nt-card--con-portada' : 'nt-card'}>
      {noticia.imagen === 'fachada' && <div className="nt-card__foto nt-fachada" aria-hidden="true" />}
      {noticia.imagen && noticia.imagen !== 'fachada' && (
        <FotoCercana className="nt-card__foto" src={noticia.portadaCompacta || noticia.portada || foto?.miniatura || noticia.imagen} alt=""
          style={{ objectPosition: foto?.posicion }} />
      )}
      <header className="nt-card__meta">
        {noticia.lugar && <span className="nt-card__lugar">{noticia.lugar}</span>}
        {dia && (
          <time className="nt-card__fecha" dateTime={dia}>
            <Icono d={CALENDARIO} /> {formatoFecha(dia)}
          </time>
        )}
        <span className="nt-card__tipo">{tipo}</span>
      </header>
      <div className="nt-card__contenido">
        <h2 className="nt-card__titulo" lang={noticia.idioma}>
          <Link className="nt-card__abrir" to={rutaNoticia(noticia.slug)}>{noticia.titulo}</Link>
        </h2>
        <p className="nt-card__resumen" lang={noticia.idioma}>{noticia.resumen}</p>
      </div>
    </article>
  )
}

export default function NoticiasSeccion() {
  const { lang, t } = useLanguage()
  const textos = t.noticiasSeccion
  const [params, actualizar] = useFiltrosListado()
  const busqueda = params.get('q') || ''
  const [cuerpos, setCuerpos] = useState(null)
  const fechaTarjeta = crearFormatoFecha(lang, {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  })
  const formatoFecha = (fecha) => lang === 'qu' ? fechaTarjeta.format(new Date(fecha)) : fechaCorta(fecha, fechaTarjeta)
  const consulta = normalizar(busqueda)
  const necesitaTextos = Boolean(consulta) && !cuerpos
  useEffect(() => {
    if (!necesitaTextos) return
    let vigente = true
    Promise.all(NOTICIAS.map(async ({ slug }) => {
      try { return [slug, await cargarCuerpo(slug)] }
      catch { return [slug, {}] }
    })).then(entradas => { if (vigente) setCuerpos(Object.fromEntries(entradas)) })
    return () => { vigente = false }
  }, [necesitaTextos])
  const palabras = consulta.split(/\s+/)
  const visibles = NOTICIAS_ORDENADAS
    .map((noticia) => localizarNoticia(noticia, lang))
    .filter((noticia) => {
      if (!consulta) return true
      const detalle = cuerpos?.[noticia.slug]?.[noticia.idioma] ?? []
      const texto = normalizar([noticia.titulo, noticia.resumen, noticia.autor, noticia.lugar, textoPlano(detalle)].join(' '))
      return palabras.every((palabra) => texto.includes(palabra))
    })

  return (
    <div className="nt" id="noticias" lang={lang}>
      <CampoEstelar className="nt-estrellas" />
      <section className="nt-hero" aria-labelledby="nt-titulo">
        <div className="nt-ancho nt-hero__interior">
          <div className="nt-hero__texto">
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

      <div className="nt-ancho nt-cuerpo" id="lista-noticias">
        <header className="nt-lista-cabecera">
          <div className="nt-buscar" role="search" aria-label={textos.filtros.buscar}>
            <Icono d={BUSCAR} />
            <input
              type="search"
              value={busqueda}
              placeholder={textos.filtros.buscarPlaceholder}
              aria-label={textos.filtros.buscar}
              aria-controls="nt-resultados"
              onChange={(event) => actualizar({ q: event.target.value })}
            />
          </div>
        </header>
        <ListaPaginada resultados={visibles} id="nt-resultados" className="nt-grid" aria-busy={necesitaTextos}>
          {noticia => (
            <TarjetaNoticia
              key={noticia.id}
              noticia={noticia}
              textos={textos}
              formatoFecha={formatoFecha}
            />
          )}
        </ListaPaginada>
        {!necesitaTextos && visibles.length === 0 && (
          <div className="nt-vacio" role="status">
            <p><strong>{textos.estados.vacioTitulo}</strong></p>
            <p>{textos.estados.vacioTexto}</p>
          </div>
        )}
      </div>

    </div>
  )
}
