import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { EVENTOS } from '../data/eventos'
import { mascotaDeEvento, mascotas } from '../data/mascotas'
import { navegacion } from '../data/navegacion'
import { crearFormatoFecha } from '../i18n/formatoFecha'
import './ProximosEventos.css'

const pasados = navegacion.find(({ key }) => key === 'eventos').children[0]
const regiones = { pinguino: 'costa', condor: 'sierra', oso: 'selva' }
const mensajes = {
  es: {
    costa: { region: 'Costa', titulo: 'Próximas charlas cuánticas' },
    sierra: { region: 'Sierra', titulo: 'Próximos talleres prácticos' },
    selva: { region: 'Selva', titulo: 'Próximos encuentros de QPerú' },
  },
  en: {
    costa: { region: 'Coast', titulo: 'Upcoming quantum talks' },
    sierra: { region: 'Highlands', titulo: 'Upcoming hands-on workshops' },
    selva: { region: 'Rainforest', titulo: 'Upcoming QPerú meetups' },
  },
  qu: {
    costa: { region: 'Costa', titulo: 'Qhipa kuantika rimanakuykuna' },
    sierra: { region: 'Sierra', titulo: 'Qhipa tallerekuna' },
    selva: { region: 'Selva', titulo: 'QPerúpa qhipa huñunakuyninkuna' },
  },
}
const controles = {
  es: { agenda: 'Agenda de QPerú', escena: 'Escena', ver: 'Ver evento', pausa: 'Pausar animación', reproducir: 'Reproducir animación' },
  en: { agenda: 'QPerú schedule', escena: 'Scene', ver: 'View event', pausa: 'Pause animation', reproducir: 'Play animation' },
  qu: { agenda: 'QPerúpa llamkanakuyninkuna', escena: 'Rikuchiy', ver: 'Llamkanakuyta rikuy', pausa: 'Samachiy', reproducir: 'Qallariy' },
}

function fechaLocal(iso, fin = false) {
  if (!iso) return NaN
  return Date.parse(iso.length === 10 ? iso + (fin ? 'T23:59:59.999-05:00' : 'T00:00:00-05:00') : iso)
}

function eventosVigentes(ahora) {
  return EVENTOS
    .filter((evento) => Number.isFinite(fechaLocal(evento.fecha_inicio)) && fechaLocal(evento.fecha_fin || evento.fecha_inicio, true) >= ahora)
    .sort((a, b) => fechaLocal(a.fecha_inicio) - fechaLocal(b.fecha_inicio))
}

function crearEscenas(eventos) {
  if (!eventos.length) return []
  const escenas = []
  const sinUsar = new Set(mascotas.map(({ id }) => id))
  const total = Math.max(eventos.length, mascotas.length)

  for (let i = 0; i < total; i++) {
    const evento = eventos[i % eventos.length]
    const preferida = mascotaDeEvento(evento)
    const candidatas = mascotas.filter(({ id }) => id !== escenas.at(-1)?.mascota
      && (i !== total - 1 || id !== escenas[0].mascota))
    const disponibles = total - i === sinUsar.size
      ? candidatas.filter(({ id }) => sinUsar.has(id))
      : candidatas
    const { id } = disponibles.find(({ id }) => id === preferida)
      || disponibles.find(({ id }) => sinUsar.has(id))
      || disponibles[0]
    escenas.push({ evento, mascota: id })
    sinUsar.delete(id)
  }

  return escenas
}

function Flecha() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </svg>
  )
}

function Diapositiva({ evento, estado, region, lang, categorias, texto }) {
  const { titulo, descripcion, categoria, modalidad, lugar } = { ...evento, ...evento[lang] }
  const { fecha_inicio: inicio, fecha_fin: fin } = evento
  const fecha = crearFormatoFecha(lang, { dateStyle: 'long', timeZone: 'UTC' })
  const hora = [inicio, fin].map((iso) => iso?.slice(11, 16)).filter(Boolean).join(' – ')
  const palabras = titulo.split(' ')
  const corte = palabras.length > 4 ? -2 : -1
  const activo = estado === 'activa'

  return (
    <article className="agenda-lamina" data-estado={estado} aria-hidden={!activo} inert={activo ? undefined : ''}>
      <p className="agenda-categoria">{categoria ? `${categorias[categoria] || categoria} · ${region}` : region}</p>
      <h2>{palabras.slice(0, corte).join(' ')} <span>{palabras.slice(corte).join(' ')}</span></h2>
      {descripcion && <p className="agenda-descripcion">{descripcion}</p>}
      <p className="agenda-datos">
        <time dateTime={inicio}>{fecha.format(new Date(inicio.slice(0, 10)))}</time>
        {hora && <span>{hora}</span>}
        {(modalidad || lugar) && <span>{modalidad || lugar}</span>}
      </p>
      <Link className="agenda-enlace" to={`${pasados.href}#${evento.slug}`}>
        {texto.ver}<Flecha />
      </Link>
    </article>
  )
}

export default function ProximosEventos() {
  const { t, lang } = useLanguage()
  const p = t.eventosProximos
  const texto = controles[lang]
  // El prerender y la hidratación comparten el estado inicial.
  // El navegador filtra la agenda con la fecha real de la visita.
  const [escenas, setEscenas] = useState([])
  const [{ actual, anterior }, setSeleccion] = useState({ actual: 0, anterior: null })
  const [pausado, setPausado] = useState(false)
  const [reducido, setReducido] = useState(false)
  const [enVista, setEnVista] = useState(false)
  const [visible, setVisible] = useState(true)
  const marco = useRef(null)
  const inicioTactil = useRef(null)
  const vistas = escenas.length ? escenas : mascotas.map(({ id }) => ({ mascota: id }))
  const mascotaActual = vistas[actual]?.mascota || mascotas[0].id
  const adjacent = vistas[(actual + 1) % vistas.length]?.mascota
  const mascotaAnterior = vistas[anterior]?.mascota
  const precargar = id => id === mascotaActual || id === mascotaAnterior || id === adjacent
  const estadoMascota = (id) => id === mascotaActual ? 'activa' : id === mascotaAnterior ? 'saliente' : 'inactiva'
  const movimiento = enVista && visible && !reducido && !pausado

  useEffect(() => {
    setEscenas(crearEscenas(eventosVigentes(Date.now())))
    const preferencia = matchMedia('(prefers-reduced-motion: reduce)')
    const sincronizarMovimiento = () => setReducido(preferencia.matches)
    const sincronizarVisibilidad = () => setVisible(!document.hidden)
    sincronizarMovimiento()
    sincronizarVisibilidad()
    preferencia.addEventListener('change', sincronizarMovimiento)
    document.addEventListener('visibilitychange', sincronizarVisibilidad)
    const observador = new IntersectionObserver(([entrada]) => setEnVista(entrada.isIntersecting))
    observador.observe(marco.current)
    return () => {
      observador.disconnect()
      preferencia.removeEventListener('change', sincronizarMovimiento)
      document.removeEventListener('visibilitychange', sincronizarVisibilidad)
    }
  }, [])

  function seleccionar(destino) {
    setSeleccion((seleccion) => {
      const indice = destino(seleccion.actual)
      return indice === seleccion.actual ? seleccion : { actual: indice, anterior: seleccion.actual }
    })
  }

  function navegar(paso) {
    seleccionar((indice) => (indice + paso + vistas.length) % vistas.length)
  }

  function manejarTecla(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    if (event.target.closest('.agenda-enlace')) marco.current.focus()
    navegar(event.key === 'ArrowLeft' ? -1 : 1)
  }

  function terminarDeslizamiento(event) {
    const inicio = inicioTactil.current
    inicioTactil.current = null
    if (!inicio) return
    const { clientX, clientY } = event.changedTouches[0]
    const x = clientX - inicio.clientX
    const y = clientY - inicio.clientY
    if (Math.abs(x) > 45 && Math.abs(x) > Math.abs(y) * 1.4) navegar(x < 0 ? 1 : -1)
  }

  return (
    <section className="agenda" id="proximos-eventos" aria-labelledby="agenda-titulo">
      <h1 id="agenda-titulo" className="solo-lectores">{lang === 'es' ? 'Próximos eventos' : p.titulo}</h1>
      <div className="agenda-fondos" data-movimiento={movimiento} aria-hidden="true">
        {mascotas.map(({ id }) => (
          <div className={`agenda-fondo agenda-fondo--${regiones[id]}`} key={id}
            data-estado={estadoMascota(id)}>
            {precargar(id) && <picture>
              <source media="(max-width: 700px)" srcSet={`/imagenes/eventos/proximos/agenda-${regiones[id]}-900.webp`} />
              <img src={`/imagenes/eventos/proximos/agenda-${regiones[id]}.webp`} width="1672" height="941" alt="" decoding="async"
                fetchpriority={id === mascotaActual ? 'high' : 'low'} />
            </picture>}
          </div>
        ))}
      </div>
      <div className="agenda-marco" ref={marco} role="group" aria-label={texto.agenda}
        tabIndex={0} data-movimiento={movimiento}
        onKeyDown={manejarTecla}
        onFocusCapture={(event) => {
          if (event.target.matches(':focus-visible') && !event.target.closest('.agenda-pausa')) {
            setPausado(true)
          }
        }}>
        <div className="agenda-estrellas" aria-hidden="true" />
        <div className="agenda-contenido container"
          onTouchStart={(event) => { inicioTactil.current = event.touches.length === 1 ? event.touches[0] : null }}
          onTouchEnd={terminarDeslizamiento}
          onTouchCancel={() => { inicioTactil.current = null }}>
          <div className="agenda-laminas" aria-live={movimiento ? 'off' : 'polite'}>
            {vistas.map(({ evento, mascota }, i) => {
              const estado = i === actual ? 'activa' : i === anterior ? 'saliente' : 'inactiva'
              const mensaje = mensajes[lang][regiones[mascota]]
              const activa = estado === 'activa'
              if (evento) {
                return (
                  <Diapositiva key={`${evento.id}-${mascota}`} evento={evento} estado={estado} region={mensaje.region}
                    lang={lang} categorias={t.eventosSeccion.categorias} texto={texto} />
                )
              }
              return (
                <div key={mascota} className="agenda-lamina agenda-vacio" data-estado={estado}
                  aria-hidden={!activa} inert={activa ? undefined : ''}>
                  <p className="solo-lectores">{mensaje.region}</p>
                  <h2>{mensaje.titulo}</h2>
                  <Link className="agenda-enlace agenda-enlace--archivo" to={pasados.href}>
                    {pasados[lang] || pasados.es}<Flecha />
                  </Link>
                </div>
              )
            })}
          </div>
          <div className="agenda-escena" aria-hidden="true">
            {mascotas.map(({ id, src, small, width, height }) => (
              <div className={`agenda-mascota agenda-mascota--${id}`} key={id}
                data-estado={estadoMascota(id)}>
                <div className="agenda-figura" style={{ aspectRatio: `${width} / ${height}` }}>
                  <img src={src} srcSet={`${small} 360w, ${src} ${Math.min(width, 720)}w`}
                    sizes="(max-width: 800px) 38vw, 30vw"
                    width={width} height={height} alt="" draggable="false" decoding="async" />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="agenda-controles">
          <div className="agenda-indicadores">
            {vistas.map(({ evento, mascota }, i) => {
              const mensaje = mensajes[lang][regiones[mascota]]
              const titulo = evento ? (evento[lang]?.titulo || evento.titulo) : mensaje.titulo
              const posicion = `${i + 1} / ${vistas.length}`
              return (
                <button type="button" key={`${evento?.id ?? 'escena'}-${mascota}`}
                  aria-label={`${texto.escena} ${posicion} · ${mensaje.region} · ${titulo}`}
                  aria-current={i === actual ? 'true' : undefined} onClick={() => seleccionar(() => i)} />
              )
            })}
          </div>
          {!reducido && (
            <button type="button" className="agenda-pausa" aria-label={pausado ? texto.reproducir : texto.pausa}
              title={pausado ? texto.reproducir : texto.pausa}
              onClick={() => setPausado((estado) => !estado)}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={pausado ? 'm9 5 11 7-11 7Z' : 'M9 5v14m6-14v14'} />
              </svg>
            </button>
          )}
        </div>
        {!reducido && (
          <div className="agenda-progreso" aria-hidden="true">
            <span key={actual} data-rotando={movimiento} onAnimationEnd={() => navegar(1)} />
          </div>
        )}
      </div>
    </section>
  )
}
