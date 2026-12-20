import { useLanguage } from '../context/LanguageContext'
import { localizarNoticia } from '../data/noticias'
import { crearFormatoFecha } from '../i18n/formatoFecha'
import '../components/NoticiasSeccion.css'
import './NoticiaDetalle.css'

const CALENDARIO = 'M4 6h16v14H4zM4 10h16M8 4v4m8-4v4'
const RELOJ = 'M12 7v5l3 2m6-2a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z'

function Icono({ d }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor"
      strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

function FotoNoticia({ foto, idioma, loading }) {
  return (
    <figure className="nt-articulo__foto">
      <div className="nt-articulo__mascara">
        <img src={foto.src} alt={foto.alt[idioma] || foto.alt.es} width={foto.width}
          height={foto.height} loading={loading} decoding="async" />
      </div>
      <figcaption>{foto.titulo[idioma] || foto.titulo.es}</figcaption>
    </figure>
  )
}

export default function NoticiaDetalle({ noticia }) {
  const { lang, t } = useLanguage()
  const textos = t.noticiasSeccion
  const { titulo, resumen, cuerpo, autor, cargo, area, idioma, categoria, fecha, foto, fotos, imagen, portada } = localizarNoticia(noticia, lang)
  const formatoFecha = fecha && crearFormatoFecha(lang, {
    day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Lima',
  }).format(new Date(fecha))
  const [principal, ...galeria] = fotos ?? (foto ? [foto] : [])
  const fondo = !portada && (principal?.src || (imagen !== 'fachada' ? imagen : null))
  const parrafos = [cuerpo].flat().filter(Boolean)
  const cargoAutor = cargo || area
  const palabras = [resumen, ...parrafos].join(' ').trim().split(/\s+/u).filter(Boolean).length
  const minutos = Math.max(1, Math.ceil(palabras / 220))

  return (
    <article className="nt nt-articulo" aria-labelledby="nt-articulo-titulo" lang={lang}>
      <header className="nt-articulo__cabecera" data-foto={fondo ? '' : undefined}>
        {fondo && (
          <div className="nt-articulo__fondo" aria-hidden="true">
            <img src={fondo} alt="" style={{ objectPosition: principal?.posicion }} fetchPriority="high" />
          </div>
        )}
        <div className="nt-articulo__cabecera-interior" data-portada={portada ? '' : undefined}>
          <div className="nt-articulo__presentacion">
            <p className="nt-articulo__categoria">{textos.categorias[categoria] ?? textos.categorias.general}</p>
            <h1 id="nt-articulo-titulo" lang={idioma}>{titulo}</h1>
          </div>
          {portada && <img className="nt-articulo__portada" src={portada} alt="" fetchPriority="high" />}
        </div>
      </header>
      <div className="nt-articulo__lectura">
        <div className="nt-articulo__meta">
          {autor && (
            <div className="nt-articulo__autor" lang={idioma}>
              <img src="/favicon.png" width="40" height="40" alt="" />
              <div><strong>{autor}</strong>{cargoAutor && <span>{cargoAutor}</span>}</div>
            </div>
          )}
          <div className="nt-articulo__datos">
            {formatoFecha && <time dateTime={fecha}><Icono d={CALENDARIO} /> {formatoFecha}</time>}
            <span><Icono d={RELOJ} /> {minutos} {textos.acciones.lectura}</span>
          </div>
        </div>
        {(resumen || parrafos.length > 0) && (
          <div className="nt-articulo__texto" lang={idioma}>
            {resumen && <p>{resumen}</p>}
            {parrafos.map((parrafo) => <p key={parrafo}>{parrafo}</p>)}
          </div>
        )}
        {principal && <FotoNoticia foto={principal} idioma={idioma} loading="lazy" />}
        {galeria.length > 0 && (
          <div className="nt-articulo__galeria">
            {galeria.map((item) => <FotoNoticia key={item.id} foto={item} idioma={idioma} loading="lazy" />)}
          </div>
        )}
      </div>
    </article>
  )
}
