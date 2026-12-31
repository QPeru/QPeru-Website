import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { colaboraciones, impactoConfirmado, obtenerActualidad, presentacion } from '../data/presentacion'
import { AmbienteInstitucional, PaisajeCuantico, useVisibilidad } from './AmbienteInstitucional'
import Origen from './Origen'
import ConvocatoriaAreas from './ConvocatoriaAreas'
import QuantumCurvedCarousel from './QuantumCurvedCarousel'
import { galeria } from '../data/galeria'
import { localizarNoticia } from '../data/noticias'
import { crearFormatoFecha } from '../i18n/formatoFecha'

function Futuro({ copy }) {
  return (
    <section className="qi-futuro qi-capitulo" aria-labelledby="inicio-futuro-titulo">
      <PaisajeCuantico />
      <AmbienteInstitucional />
      <div className="qi-ancho">
        <div className="qi-texto">
          <p className="qi-etiqueta">{copy.etiqueta}</p>
          <h2 id="inicio-futuro-titulo">{copy.titulo}</h2>
          <p className="qi-lede">{copy.texto}</p>
        </div>
      </div>
    </section>
  )
}

const graficos = ['qubit', 'red', 'pulso', 'enlace']
const fotosActividades = { qubit: '/imagenes/noticias/noticias-criostato.webp', enlace: '/imagenes/noticias/noticias-comunidad.webp' }

function Actividades({ copy }) {
  if (copy.texto) {
    return (
      <section className="qi-actividades qi-capitulo qi-ancho" aria-labelledby="inicio-actividades-titulo">
        <div className="qi-texto">
          <h2 id="inicio-actividades-titulo">{copy.titulo}</h2>
          <p className="qi-lede qi-nazca-texto">{copy.texto}</p>
        </div>
      </section>
    )
  }
  return (
    <section className="qi-actividades qi-capitulo qi-ancho" aria-labelledby="inicio-actividades-titulo">
      <div>
        <h2 id="inicio-actividades-titulo">{copy.titulo}</h2>
        <ul className="qi-bento">
          {copy.bloques.map(([titulo, texto], index) => (
            <li key={graficos[index]} className={`qi-bento-${graficos[index]}`}>
              {fotosActividades[graficos[index]] ? (
                <div className="qi-foto-actividad" aria-hidden="true">
                  <img src={fotosActividades[graficos[index]]} alt="" loading="lazy" decoding="async" />
                </div>
              ) : <div className={`qi-grafico qi-grafico-${graficos[index]}`} aria-hidden="true"><i /><i /><i /></div>}
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Indicador({ valor, nombre, fuente, idioma }) {
  const ref = useRef(null)
  const numero = new Intl.NumberFormat(idioma)
  const final = numero.format(valor)

  useEffect(() => {
    const indicador = ref.current
    const movimiento = matchMedia('(prefers-reduced-motion: reduce)')
    const formato = new Intl.NumberFormat(idioma)
    let frame
    const observer = new IntersectionObserver(([entrada]) => {
      if (!entrada.isIntersecting) {
        cancelAnimationFrame(frame)
        indicador.textContent = formato.format(valor)
        return
      }
      if (movimiento.matches) return
      const inicio = performance.now()
      const avanzar = (ahora) => {
        const progreso = Math.min((ahora - inicio) / 850, 1)
        indicador.textContent = formato.format(Math.round(valor * progreso))
        if (progreso < 1) frame = requestAnimationFrame(avanzar)
        else observer.disconnect()
      }
      frame = requestAnimationFrame(avanzar)
    })
    const detener = () => {
      if (!movimiento.matches && !document.hidden) return
      cancelAnimationFrame(frame)
      indicador.textContent = formato.format(valor)
    }
    movimiento.addEventListener('change', detener)
    document.addEventListener('visibilitychange', detener)
    observer.observe(indicador)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      movimiento.removeEventListener('change', detener)
      document.removeEventListener('visibilitychange', detener)
    }
  }, [valor, idioma])

  return (
    <li>
      <a href={fuente} aria-label={`${final} ${nombre}`}>
        <strong className="qi-indicador" data-total={final} aria-hidden="true"><span ref={ref}>{final}</span></strong>
        {nombre}
      </a>
    </li>
  )
}

function Impacto({ titulo, datos, idioma }) {
  if (!datos?.mapa || !datos.indicadores?.some(({ valor, fuente }) => Number.isFinite(valor) && fuente)) return null
  return <MapaImpacto titulo={titulo} datos={datos} idioma={idioma} />
}

function MapaImpacto({ titulo, datos, idioma }) {
  const ref = useVisibilidad()
  const { mapa, nodos = [], conexiones = [] } = datos
  const indicadores = datos.indicadores?.filter(({ valor, fuente }) => Number.isFinite(valor) && fuente)
  return (
    <section className="qi-capitulo qi-ancho qi-impacto" aria-labelledby="inicio-impacto-titulo">
      <h2 id="inicio-impacto-titulo">{titulo}</h2>
      <div className="qi-mapa" ref={ref}>
        <img src={mapa} alt="" loading="lazy" decoding="async" />
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {conexiones.map(([a, b]) => {
            const origen = nodos.find((nodo) => nodo.id === a)
            const destino = nodos.find((nodo) => nodo.id === b)
            return origen && destino && <line key={`${a}-${b}`} x1={origen.x} y1={origen.y} x2={destino.x} y2={destino.y} vectorEffect="non-scaling-stroke" />
          })}
          {nodos.map(({ id, x, y }) => <circle key={id} cx={x} cy={y} r=".55" />)}
        </svg>
      </div>
      <ul className="qi-red-confirmada">
        {indicadores.map(({ titulo: nombre, valor, fuente }) => (
          <Indicador key={nombre} nombre={nombre} valor={valor} fuente={fuente} idioma={idioma} />
        ))}
      </ul>
    </section>
  )
}

function Ecosistema({ titulo }) {
  if (!colaboraciones.length) return null
  return (
    <section className="qi-capitulo qi-ancho qi-ecosistema" aria-labelledby="inicio-ecosistema-titulo">
      <h2 id="inicio-ecosistema-titulo">{titulo}</h2>
      <ul className="qi-red-confirmada qi-red-aliados">
        {colaboraciones.map(({ id, nombre, tipo, href, foto }) => (
          <li key={id}>
            {foto && <img src={foto} alt="" loading="lazy" decoding="async" />}
            {href ? <a href={href}>{nombre}</a> : <strong>{nombre}</strong>}
            {tipo && <small>{tipo}</small>}
          </li>
        ))}
      </ul>
    </section>
  )
}

function Actualidad({ copy, idioma }) {
  const [evento, ...ediciones] = obtenerActualidad()
  const formato = (fecha) => crearFormatoFecha(idioma, {
    dateStyle: 'medium', timeZone: fecha.length === 10 ? 'UTC' : 'America/Lima',
  }).format(Date.parse(fecha))
  return (
    <section className="qi-actualidad qi-capitulo qi-ancho" aria-labelledby="inicio-actualidad-titulo">
      <div>
        <h2 id="inicio-actualidad-titulo">{copy.titulo}</h2>
        <div className="qi-editorial">
          <article className="qi-publicacion qi-publicacion-evento" aria-labelledby="inicio-evento-titulo">
            <header>
              <h3 id="inicio-evento-titulo">{copy.evento.titulo}</h3>
              <p className="qi-evento-meta">
                {evento.fecha && <time dateTime={evento.fecha}>{formato(evento.fecha)}</time>}
                {evento.lugar && <span>{evento.lugar}</span>}
              </p>
            </header>
            <div className="qi-publicacion-foto">
              <img src={evento.imagen} alt={evento.alt?.[idioma] || ''} loading="lazy" decoding="async" />
            </div>
            <div>
              <p>{copy.evento.resumen}</p>
              <Link to={evento.ruta} className="qi-enlace">{copy.evento.enlace}</Link>
            </div>
          </article>
          {ediciones.map(({ tipo, registro, fecha, ruta, imagen, alt }) => {
            const [categoria, titulo, archivo, leer] = copy[tipo]
            const contenido = registro && tipo === 'noticia' ? localizarNoticia(registro, idioma) : registro
            return (
              <article className={`qi-publicacion qi-publicacion-${tipo}`} key={tipo}>
                <div className="qi-publicacion-foto">
                  <img src={imagen} alt={alt?.[idioma] || ''} loading="lazy" decoding="async" />
                </div>
                <div>
                  {categoria && <p className="qi-etiqueta">{categoria}</p>}
                  {fecha && Number.isFinite(Date.parse(fecha)) && <time dateTime={fecha}>{formato(fecha)}</time>}
                  <h3 lang={contenido?.idioma}>{contenido?.titulo || titulo}</h3>
                  {contenido?.resumen && <p lang={contenido.idioma}>{contenido.resumen}</p>}
                  {ruta && <Link to={ruta} className="qi-enlace">{contenido ? leer : archivo}</Link>}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default function PresentacionInstitucional() {
  const { lang: idioma } = useLanguage()
  const copy = presentacion[idioma]
  return (
    <section id="presentacion" className="qi-presentacion" aria-labelledby="inicio-futuro-titulo" lang={idioma}>
      <div className="qi-cielo" data-parallax="stars" aria-hidden="true" />
      <Futuro copy={copy.futuro} />
      <Origen copy={copy.origen} />
      <ConvocatoriaAreas copy={copy.convocatoria} idioma={idioma} />
      <Actividades copy={copy.actividades} />
      <Impacto titulo={copy.impacto} datos={impactoConfirmado} idioma={idioma} />
      <Ecosistema titulo={copy.ecosistema} />
      <Actualidad copy={copy.actualidad} idioma={idioma} />
      <QuantumCurvedCarousel slides={galeria} idioma={idioma} />
    </section>
  )
}
