import { inicioConvocatoria } from '../data/convocatoria.js'

export const preferenceKey = 'qperu-season'
export const modes = ['AUTO', 'MANUAL', 'DISABLED']

// Comparar fechas civiles evita que el huso horario del dispositivo cambie
// el día de inicio o de cierre. El último día también pertenece a la temporada.
export function seasonAt(calendar, preference, now = new Date()) {
  const mode = preference || calendar.mode
  if (mode === 'DISABLED') return null
  // Una preferencia guardada o un calendario antiguo no deben prolongar la Navidad.
  const disponible = id => id === 'christmas' && now.getTime() >= inicioConvocatoria ? null : id
  if (mode === 'MANUAL') return disponible(calendar.manual)
  if (mode !== 'AUTO') return null
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: calendar.timeZone, year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(now)
  const get = name => parts.find(part => part.type === name).value
  const day = [get('year'), get('month'), get('day')].join('-')
  return disponible(calendar.seasons.find(item => item.from <= day && day <= item.through)?.id ?? null)
}

export function untilMidnight(now = new Date(), timeZone = 'America/Lima') {
  const clock = new Intl.DateTimeFormat('en-GB', {
    timeZone, hourCycle: 'h23', hour: '2-digit', minute: '2-digit', second: '2-digit',
  }).format(now)
  const [hour, minute, second] = clock.split(':').map(Number)
  return (86400 - hour * 3600 - minute * 60 - second) * 1000 - now.getMilliseconds()
}

export function readPreference() {
  try {
    const value = localStorage.getItem(preferenceKey)
    return modes.includes(value) ? value : null
  } catch { return null }
}

export function selectSeason(mode) {
  if (!modes.includes(mode)) return
  try { localStorage.setItem(preferenceKey, mode) } catch { /* Preferencia de la sesión actual. */ }
  window.dispatchEvent(new CustomEvent('qperu:season', { detail: mode }))
}
