import { useRef } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { crearFormatoFecha } from '../i18n/formatoFecha'
import { EnlaceEvento } from './EventCard'
import { IconoCalendario } from './EventoFicha'
import './CalendarioEventos.css'

const textos = {
  es: {
    titulo: 'Calendario', anterior: 'Mes anterior con eventos', siguiente: 'Siguiente mes con eventos',
    previo: 'Anterior', proximo: 'Siguiente',
    quitar: 'Quitar filtro de fecha', vacio: 'Sin fechas para esta búsqueda.',
  },
  en: {
    titulo: 'Calendar', anterior: 'Previous month with events', siguiente: 'Next month with events',
    previo: 'Previous', proximo: 'Next',
    quitar: 'Clear date filter', vacio: 'No dates for this search.',
  },
  qu: {
    titulo: 'Ñiqipacha', anterior: 'Huñunakuykunayuq ñawpaq killa', siguiente: 'Huñunakuykunayuq hamuq killa',
    previo: 'Ñawpaq', proximo: 'Hamuq',
    quitar: 'Akllasqa p’unchawta qichuy', vacio: 'Maskhasqaykipaq manam p’unchaw kanchu.',
  },
}

export default function CalendarioEventos({ eventos, fecha, params, actualizar }) {
  const { lang } = useLanguage()
  const t = textos[lang]
  const abierto = params.get('calendario') === '1'
  const botonAbrir = useRef(null)
  const fechaCorta = fecha?.split('-').reverse().join('/')
  // La agenda conserva el orden de las tarjetas. Solo los meses se ordenan
  // de forma ascendente para navegar entre meses.
  const jornadas = eventos.flatMap(ev => ev.dias)
  const meses = [...new Set(jornadas.map(dia => dia.slice(0, 7)))].sort()
  const solicitado = fecha?.slice(0, 7) || params.get('mes')
  const mes = meses.includes(solicitado) ? solicitado : meses.at(-1)
  const indice = meses.indexOf(mes)
  const agenda = eventos.map(evento => ({
    evento, fechas: evento.dias.filter(dia => dia.startsWith(mes)),
  })).filter(({ fechas }) => fechas.length)
  const dias = new Set(agenda.flatMap(({ fechas }) => fechas.map(dia => Number(dia.slice(8)))))
  const primero = mes && new Date(mes + '-01')
  const total = mes && new Date(Date.UTC(primero.getUTCFullYear(), primero.getUTCMonth() + 1, 0)).getUTCDate()
  const semana = crearFormatoFecha(lang, { weekday: 'short', timeZone: 'UTC' })
  const nombreMes = mes && crearFormatoFecha(lang, { month: 'long', timeZone: 'UTC' }).format(primero)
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
          <IconoCalendario />{t.titulo}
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
                onClick={() => cambiarMes(meses[indice - 1])}>{t.previo}</button>
              <button type="button" aria-label={t.siguiente} title={t.siguiente} disabled={indice === meses.length - 1}
                onClick={() => cambiarMes(meses[indice + 1])}>{t.proximo}</button>
            </div>
            <div className="ev-cal__dias">
              {Array.from({ length: 7 }, (_, i) => (
                <small key={i} aria-hidden="true">{semana.format(Date.UTC(2024, 0, 1 + i)).slice(0, lang === 'qu' ? 4 : 3)}</small>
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
              {agenda.map(({ evento, fechas }) => (
                <li key={evento.id}>
                  <EnlaceEvento evento={evento}>
                    <time dateTime={fechas[0]}>
                      {fechas[0].slice(8)}{fechas.length > 1 && '–' + fechas.at(-1).slice(8)}
                      {!evento.fecha_fin && evento.fecha_inicio.length > 10 && (
                        <small>{evento.fecha_inicio.slice(11, 16)}</small>
                      )}
                    </time>
                    <span lang={evento.idiomaTitulo || evento.idioma}>{evento.tituloBreve || evento.titulo}</span>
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
