import { useEffect, useMemo, useRef, useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { EVENTOS } from '../data/eventos'
import EventoPropuesta from './EventoPropuesta'
import './EventosSeccion.css'

// Iconos (SVG en línea, sin librerías)
const Icono = ({ d, ...props }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d={d} />
  </svg>
)

const ICONO_CALENDARIO = 'M3.5 5.5h17v14h-17zM3.5 9.5h17M8 3.5v4M16 3.5v4'
const ICONO_RELOJ = 'M12 7.5V12l3 1.8M20.5 12a8.5 8.5 0 1 1-17 0 8.5 8.5 0 0 1 17 0Z'
const ICONO_UBICACION ='M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11ZM12 10.2a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8Z'
const ICONO_BUSCAR = 'M16.5 16.5 21 21M18.5 11a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z'

// Icono por categoría (trazos, misma técnica que Icono)
const ICONO_CATEGORIA = {
  charla:
    'M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0M12 14v3M9 20h6',
  taller:
    'M12 4 3 8.5l9 4.5 9-4.5L12 4ZM7 11v4.5c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5V11',
  concurso:
    'M7 4h10v4a5 5 0 0 1-10 0V4ZM7 5.5H4.5V7a3.5 3.5 0 0 0 3.5 3.5M17 5.5h2.5V7a3.5 3.5 0 0 1-3.5 3.5M12 13v4M9 20h6',
  internacional:
    'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM3.5 9h17M3.5 15h17M12 3c2.2 2.4 3.2 5.4 3.2 9s-1 6.6-3.2 9c-2.2-2.4-3.2-5.4-3.2-9s1-6.6 3.2-9'
}

// Chips de filtro: los iconos siguen el orden de FILTROS
const ICONOS_CHIP = [
  ICONO_CALENDARIO,
  'M12 3.5 4 8l8 4.5L20 8l-8-4.5ZM4 12.5 12 17l8-4.5M4 16.5 12 21l8-4.5', // talleres
  'M12 4a3 3 0 0 1 3 3v3a3 3 0 0 1-6 0V7a3 3 0 0 1 3-3ZM6.5 11a5.5 5.5 0 0 0 11 0M12 16.5V20M9 20h6', // charlas (micrófono)
  'M8 4h8v4a4 4 0 0 1-8 0V4ZM8 5.5H5.5V8a3.5 3.5 0 0 0 3.5 3.5M16 5.5h2.5V8A3.5 3.5 0 0 1 16 11.5M10 13.5h4M12 13.5V17M9 20h6', // hackathones (trofeo)
  'm12 4 2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4-3.9-3.8 5.4-.8L12 4Z' // otros (estrella)
]

// Filtro por categoría. "Otros" = todo lo que no esté en las nombradas.
const FILTROS = [
  { id: 'todos', categorias: null },
  { id: 'talleres', categorias: ['taller'] },
  { id: 'charlas', categorias: ['charla'] },
  { id: 'hackathons', categorias: ['hackathon'] },
  { id: 'otros', excluir: ['taller', 'charla', 'hackathon'] }
]

// Fecha "18 may 2024" · hora literal del ISO ("10:00")
const fechaCorta = (iso, locale) =>
  new Date(iso).toLocaleDateString(locale, { day: 'numeric', month: 'short', year: 'numeric' })

const horaDe = (iso) => (typeof iso === 'string' && iso.length >= 16 ? iso.slice(11, 16) : '')

function TarjetaEvento({ evento, verDetalles, verMenos }) {
  const [abierto, setAbierto] = useState(false)
  const { lang } = useLanguage()
  const locale = lang === 'en' ? 'en-US' : 'es-PE'

  return (
    <article className={`ev-card ev-card--${evento.categoria}`}>
      {/*4·5·6· Esquina inferior derecha: filo del chaflán, banda con
          degradado y rayas paralelas (SVG con unidades de la tarjeta) */}
      <svg className="ev-card__esquinas" viewBox="0 0 100 100" aria-hidden="true">
        <defs>
          <linearGradient
            id={`banda-${evento.id}`}
            gradientUnits="userSpaceOnUse"
            x1="56"
            y1="56"
            x2="67"
            y2="67"
          >
            {/* de la versión oscura del color a su versión plena, hacia el corte */}
            <stop offset="0" className="banda-oscuro" />
            <stop offset="1" className="banda-claro" />
          </linearGradient>
        </defs>

        {/* banda con degradado entre la raya fina y la gruesa */}
        <polygon points="100,12 12,100 34,100 100,34" fill={`url(#banda-${evento.id})`} />

        <g fill="none" strokeLinecap="round">
          {/* raya fina y tenue (la más lejos del corte) */}
          <line className="raya-fina" x1="100" y1="12" x2="12" y2="100" strokeWidth="2.5" opacity="0.5" />
          {/* raya más gruesa */}
          <line className="raya-gruesa" x1="100" y1="34" x2="34" y2="100" strokeWidth="6" />
          {/* filo del chaflán: brillo (la mitad queda fuera y se recorta) */}
          <line className="filo" x1="100" y1="50" x2="50" y2="100" strokeWidth="10" />
        </g>
      </svg>

      {/* Zona superior (foto): pendiente de imagen real, por ahora el
          degradado de la referencia con su corte diagonal */}
      <div className="ev-card__foto">
        {/*1· Fondo de la foto con la esquina inferior derecha cortada a45° */}
        <span className="ev-card__foto-fondo" aria-hidden="true" />
        {/*2· Triángulo de cristal gris en el hueco del corte */}
        <span className="ev-card__cristal" aria-hidden="true" />
        {/*1· Línea fina y clara que marca el corte diagonal */}
        <span className="ev-card__linea-corte" aria-hidden="true" />

        <span className="ev-badge">
          <Icono d={ICONO_CATEGORIA[evento.categoria] || ICONO_CATEGORIA.internacional} />
          {evento.categoriaLabel}
        </span>
      </div>

      <div className="ev-card__cuerpo">
        <div className="ev-card__fila">
          <div className="ev-card__textos">
            <h3 className="ev-card__titulo">{evento.titulo}</h3>
            <p className={`ev-card__desc ${abierto ? 'is-abierto' : ''}`}>
              {evento.descripcion}
            </p>
          </div>

          {/* Botón circular con flecha (abre/cierra la descripción) */}
          <button
            type="button"
            className="ev-card__flecha"
            onClick={() => setAbierto((v) => !v)}
            aria-expanded={abierto}
            aria-label={abierto ? verMenos : verDetalles}
            title={abierto ? verMenos : verDetalles}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9.5 6 6 6-6 6" />
            </svg>
          </button>
        </div>

        <ul className="ev-card__meta">
          <li>
            <Icono d={ICONO_CALENDARIO} />
            {fechaCorta(evento.fecha_inicio, locale)}
          </li>
          <li>
            <Icono d={ICONO_RELOJ} />
            {horaDe(evento.fecha_inicio)} – {horaDe(evento.fecha_fin)}
          </li>
          <li>
            <Icono d={ICONO_UBICACION} />
            <span className="ev-card__meta-txt">{evento.lugar}</span>
          </li>
        </ul>
      </div>
    </article>
  )
}

function CabeceraEventos({ titulo, subtitulo }) {
  const frame = useRef(0)

  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  function moverFondo(evento) {
    if (!evento.isPrimary || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const cabecera = evento.currentTarget
    const { clientX, clientY } = evento
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      const { left, top, width, height } = cabecera.getBoundingClientRect()
      const x = Math.min(1, Math.max(-1, ((clientX - left) / width) * 2 - 1))
      const y = Math.min(1, Math.max(-1, ((clientY - top) / height) * 2 - 1))

      cabecera.style.setProperty('--ev-puntero-x', x.toFixed(3))
      cabecera.style.setProperty('--ev-puntero-y', y.toFixed(3))
      cabecera.dataset.interactivo = 'true'
    })
  }

  function centrarFondo({ currentTarget, isPrimary }) {
    if (!isPrimary) return

    cancelAnimationFrame(frame.current)
    currentTarget.style.removeProperty('--ev-puntero-x')
    currentTarget.style.removeProperty('--ev-puntero-y')
    delete currentTarget.dataset.interactivo
  }

  return (
    <div
      className="ev-hero ev-hero--archivo"
      onPointerMove={moverFondo}
      onPointerDown={moverFondo}
      onPointerLeave={centrarFondo}
      onPointerCancel={centrarFondo}
      onLostPointerCapture={centrarFondo}
      onPointerUp={(evento) => {
        if (evento.pointerType !== 'mouse') centrarFondo(evento)
      }}
    >
      <div className="ev-hero__escena" aria-hidden="true">
        <div className="ev-hero__plano">
          <img src="/eventos_fondo.png" alt="" draggable={false} />
        </div>
        <div className="ev-hero__reflejo" />
      </div>
      <div className="container">
        <span className="ev-hero__barra" aria-hidden="true" />
        <h1 className="ev-hero__titulo">{titulo}</h1>
        <p className="ev-hero__sub">{subtitulo}</p>
      </div>
    </div>
  )
}

// ── Sección Eventos ─────────────────────────────────────────
// Título + subtítulo, filtros de categoría y buscador que sí filtran
// (sobre src/data/eventos.js), rejilla de tarjetas sin foto y
// llamada a la acción para proponer un evento.
export default function EventosSeccion() {
  const { t } = useLanguage()
  const s = t.eventosSeccion

  const [filtro, setFiltro] = useState('todos')
  const [busqueda, setBusqueda] = useState('')

  const visibles = useMemo(() => {
    const regla = FILTROS.find((f) => f.id === filtro) || FILTROS[0]
    const q = busqueda.trim().toLowerCase()

    return EVENTOS.filter((ev) => {
      const okCat = regla.categorias
        ? regla.categorias.includes(ev.categoria)
        : regla.excluir
          ? !regla.excluir.includes(ev.categoria)
          : true

      const okQ =
        !q || `${ev.titulo} ${ev.descripcion} ${ev.lugar}`.toLowerCase().includes(q)

      return okCat && okQ
    }).map((ev) => ({ ...ev, categoriaLabel: s.categorias[ev.categoria] || ev.categoria }))
  }, [filtro, busqueda, s.categorias])

  return (
    <section className="ev" id="eventos">
      <CabeceraEventos titulo={s.hero.titulo} subtitulo={s.hero.subtitulo} />

      {/* Filtros + rejilla */}
      <div className="ev-cuerpo">
        <div className="container">
          <div className="ev-filtros">
            <div className="ev-chips" role="group" aria-label={s.filtros.etiqueta}>
              {FILTROS.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  className={`ev-chip ${filtro === item.id ? 'is-activo' : ''}`}
                  aria-pressed={filtro === item.id}
                  onClick={() => setFiltro(item.id)}
                >
                  <Icono d={ICONOS_CHIP[i]} />
                  {s.filtros[item.id]}
                </button>
              ))}
            </div>

            <div className="ev-buscar">
              <Icono className="ev-buscar__icono" d={ICONO_BUSCAR} />
              <input
                type="search"
                className="ev-buscar__input"
                value={busqueda}
                placeholder={s.filtros.buscarPlaceholder}
                aria-label={s.filtros.buscar}
                onChange={(e) => setBusqueda(e.target.value)}
              />
            </div>
          </div>

          {visibles.length > 0 ? (
            <div className="ev-grid" aria-live="polite">
              {visibles.map((evento) => (
                <TarjetaEvento
                  key={evento.id}
                  evento={evento}
                  verDetalles={s.tarjeta.verDetalles}
                  verMenos={s.tarjeta.verMenos}
                />
              ))}
            </div>
          ) : (
            <div className="ev-vacio" role="status">
              <h2>{s.estados.vacioTitulo}</h2>
              <p>{s.estados.vacioTexto}</p>
            </div>
          )}

          <EventoPropuesta />
        </div>
      </div>
    </section>
  )
}
