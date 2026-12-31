import { lazy, Suspense, useEffect, useState } from 'react'
import { inicioConvocatoria } from '../data/convocatoria'
import { preferenceKey, readPreference, seasonAt, untilMidnight } from './calendar'

const themes = {
  christmas: lazy(() => import('./christmas/Christmas').catch(() => ({ default: () => null }))),
}

export default function SeasonController() {
  const [id, setId] = useState(null)
  useEffect(() => {
    let preference = readPreference()
    let timer, request, calendar
    function refresh() {
      clearTimeout(timer)
      if (preference === 'DISABLED') return setId(null)
      if (!calendar) return
      const now = new Date()
      const season = seasonAt(calendar, preference, now)
      setId(season)
      if ((preference || calendar.mode) === 'AUTO' || season === 'christmas') {
        const midnight = untilMidnight(now, calendar.timeZone)
        const delay = season === 'christmas' ? Math.min(midnight, inicioConvocatoria - now.getTime()) : midnight
        timer = setTimeout(load, delay)
      }
    }
    async function load() {
      request?.abort()
      refresh()
      if (preference === 'DISABLED') return
      const controller = new AbortController()
      request = controller
      try {
        const response = await fetch('/seasons.json', { cache: 'no-store', signal: controller.signal })
        if (!response.ok) return
        const next = await response.json()
        if (controller.signal.aborted || !Array.isArray(next.seasons)) return
        calendar = next
        refresh()
      } catch (error) {
        if (error.name !== 'AbortError') setId(null)
      }
    }
    function update(event) {
      if (event.type === 'storage' && event.key && event.key !== preferenceKey) return
      preference = event.type === 'storage' ? readPreference() : event.detail
      load()
    }
    function resume(event) {
      if (document.hidden || (event.type === 'pageshow' && !event.persisted)) return
      refresh()
      if (!calendar || event.persisted) load()
    }
    const events = new AbortController()
    const options = { signal: events.signal }
    window.addEventListener('storage', update, options)
    window.addEventListener('qperu:season', update, options)
    window.addEventListener('pageshow', resume, options)
    document.addEventListener('visibilitychange', resume, options)
    load()
    return () => {
      request?.abort()
      events.abort()
      clearTimeout(timer)
    }
  }, [])
  const Decoration = Object.hasOwn(themes, id) && themes[id]
  return Decoration ? <Suspense fallback={null}><Decoration /></Suspense> : null
}
