import { useEffect, useRef } from 'react'
import { suscribirTema } from './useTheme'

// Elige la paleta de una escena según su sección anfitriona: la sección opta por
// la paleta clara declarando --escena: claro (solo en el tema claro). Se lee del
// DOM, así es correcta desde el primer cuadro aunque la página esté hidratando.
export function paletaDe(elemento, paletas) {
  const modo = getComputedStyle(elemento).getPropertyValue('--escena').trim()
  return paletas[modo === 'claro' ? 'claro' : 'oscuro']
}

// Llamar ANTES del useEffect principal de la escena: los efectos corren en orden,
// así el primer cuadro ya sale con la paleta correcta. La escena lee paleta.current
// al dibujar y registra en alCambiar.current cómo repintarse si cambia el tema
// (hace falta con movimiento reducido o fuera de pantalla, donde no hay bucle).
// No usa estado de React: un cambio de tema solo repinta el lienzo.
export function usePaletaEscena(ref, paletas) {
  const paleta = useRef(paletas.oscuro)
  const alCambiar = useRef(null)

  useEffect(() => {
    function actualizar() {
      if (!ref.current) return
      const nueva = paletaDe(ref.current, paletas)
      if (nueva === paleta.current) return
      paleta.current = nueva
      alCambiar.current?.(nueva)
    }
    actualizar()
    return suscribirTema(actualizar)
  }, [ref, paletas])

  return { paleta, alCambiar }
}
