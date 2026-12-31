import { useSyncExternalStore } from 'react'
import { inicioConvocatoria } from '../data/convocatoria'

const abierta = () => Date.now() >= inicioConvocatoria
const prerender = () => false

// Solo el contador de Inicio necesita actualizarse cada segundo.
function suscribir(notificar) {
  let temporizador
  function actualizar() {
    clearTimeout(temporizador)
    const falta = inicioConvocatoria - Date.now()
    if (falta > 0) temporizador = setTimeout(actualizar, Math.min(falta, 86400000))
    notificar()
  }
  actualizar()
  document.addEventListener('visibilitychange', actualizar)
  window.addEventListener('pageshow', actualizar)
  return () => {
    clearTimeout(temporizador)
    document.removeEventListener('visibilitychange', actualizar)
    window.removeEventListener('pageshow', actualizar)
  }
}

export function useConvocatoriaAbierta() {
  return useSyncExternalStore(suscribir, abierta, prerender)
}
