import { useRef } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { EnlaceEvento } from './EventCard'
import { IconoCalendario } from './EventoFicha'
import './CalendarioEventos.css'

const textos = {
  es: {
    titulo: 'Calendario', anterior: 'Mes anterior con eventos', siguiente: 'Siguiente mes con eventos',
    quitar: 'Quitar filtro de fecha', vacio: 'Sin fechas para esta búsqueda.',
  },
  en: {
    titulo: 'Calendar', anterior: 'Previous month with events', siguiente: 'Next month with events',
    quitar: 'Clear date filter', vacio: 'No dates for this search.',
  },
  qu: {
    titulo: 'Pachawara', anterior: 'Ñawpaq llamkanakuykuna killa', siguiente: 'Qhipa llamkanakuykuna killa',
    quitar: 'P’unchaw suywana pichay', vacio: 'Kay maskhaypaqqa manam p’unchawkuna kanchu.',
  },
}

function Flecha({ anterior }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={anterior ? 'm15 6-6 6 6 6' : 'm9 6 6 6-6 6'} />
    </svg>
  )
}

export default function CalendarioEventos({ eventos, fecha, params, actualizar }) {
  const { lang } = useLanguage()
  const t = textos[lang]
  const locale = { es: 'es-PE', en: 'en-US', qu: 'qu-PE' }[lang]
  const abierto = params.get('calendario') === '1'
  const botonAbrir = useRef(null)
  const fechaCorta = fecha?.split('-').reverse().join('/')
  // El archivo empieza en el último mes con actividad. Las fechas ISO
  // conservan el día de la sede aunque el visitante esté en otro huso.
  const fechados = eventos.filter(ev => ev.fecha_inicio)
    .sort((a, b) => a.fecha_inicio.localeCompare(b.fecha_inicio))
  const meses = [...new Set(fechados.map(ev => ev.fecha_inicio.slice(0, 7)))]
  const solicitado = fecha?.slice(0, 7) || params.get('mes')
  const mes = meses.includes(solicitado) ? solicitado : meses.at(-1)
  const indice = meses.indexOf(mes)
  const agenda = fechados.filter(ev => ev.fecha_inicio.startsWith(mes))
  const dias = new Set(agenda.map(ev => Number(ev.fecha_inicio.slice(8, 10))))
  const primero = mes && new Date(mes + '-01')
  const total = mes && new Date(Date.UTC(primero.getUTCFullYear(), primero.getUTCMonth() + 1, 0)).getUTCDate()
  const semana = new Intl.DateTimeFormat(locale, { weekday: 'short', timeZone: 'UTC' })
  const nombreMes = mes && primero.toLocaleDateString(locale, { month: 'long', timeZone: 'UTC' })
  const cambiarMes = siguiente => actualizar({ mes: siguiente, fecha: null })

  function elegirDia(iso) {
    if (abierto) botonAbrir.current.focus({ preventScroll: true })
    actualizar({ mes, fecha: iso === fecha ? null : iso, calendario: null })
  }

  return (
    <aside className="ev-cal" aria-label={t.titulo} data-animation-disabled="true">
      <div className="ev-cal__cabecera">
        <h2><IconoCalendario />{t.titulo}</h2>
        <button type="button" className="ev-cal__abrir" ref={botonAbrir} aria-expanded={abierto} aria-controls="ev-cal-contenido"
          onClick={() => actualizar({ calendario: abierto ? null : '1' })}>
          <IconoCalendario />{t.titulo}<Flecha />
        </button>
        {fecha && (
          <button type="button" className="ev-cal__quitar" aria-label={`${t.quitar} ${fechaCorta}`}
            onClick={() => actualizar({ fecha: null })}>
            {fechaCorta} <span aria-hidden="true">×</span>
          </button>
        )}
      </div>
      <div id="ev-cal-contenido" className="ev-cal__contenido" data-abierto={abierto}>
        {mes ? (
          <>
            <div className="ev-cal__mes">
              <strong aria-live="polite">{nombreMes} {primero.getUTCFullYear()}</strong>
              <button type="button" aria-label={t.anterior} title={t.anterior} disabled={indice === 0}
                onClick={() => cambiarMes(meses[indice - 1])}><Flecha anterior /></button>
              <button type="button" aria-label={t.siguiente} title={t.siguiente} disabled={indice === meses.length - 1}
                onClick={() => cambiarMes(meses[indice + 1])}><Flecha /></button>
            </div>
            <div className="ev-cal__dias">
              {Array.from({ length: 7 }, (_, i) => (
                <small key={i} aria-hidden="true">{semana.format(Date.UTC(2024, 0, 1 + i)).slice(0, 3)}</small>
              ))}
              {Array.from({ length: total }, (_, i) => {
                const dia = i + 1
                const iso = mes + '-' + String(dia).padStart(2, '0')
                const estilo = i === 0 ? { gridColumnStart: primero.getUTCDay() || 7 } : undefined
                return dias.has(dia) ? (
                  <button key={iso} type="button" style={estilo} aria-pressed={iso === fecha}
                    aria-label={`${dia} ${nombreMes} ${primero.getUTCFullYear()}`}
                    onClick={() => elegirDia(iso)}>
                    {dia}
                  </button>
                ) : <span key={iso} aria-hidden="true" style={estilo}>{dia}</span>
              })}
            </div>
            <ul className="ev-cal__agenda">
              {agenda.map(evento => (
                <li key={evento.id}>
                  <EnlaceEvento evento={evento}>
                    <time dateTime={evento.fecha_inicio}>{evento.fecha_inicio.slice(8, 10)}</time>
                    <span lang={evento.idioma}>{evento.titulo}</span>
                  </EnlaceEvento>
                </li>
              ))}
            </ul>
          </>
        ) : <p>{t.vacio}</p>}
      </div>
    </aside>
  )
}
