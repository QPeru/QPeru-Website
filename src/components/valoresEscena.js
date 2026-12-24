import { useEffect, useRef } from 'react'
import { ambientScene, pixelRatio, watchQuality } from '../performance/quality'
import { usePaletaEscena } from '../hooks/usePaletaEscena'
import { paintBlochSphere } from './misionIlustraciones'
import { MISION } from './paletasEscena'

// Solo la esfera necesita redibujarse. Las órbitas se mantienen en SVG
// y el lienzo transparente deja pasar el fondo de la página en ambos temas.
export function useEsferaValores() {
  const ref = useRef(null)
  const { paleta, alCambiar } = usePaletaEscena(ref, MISION)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let side = 0, ratio = 0
    const clock = ambientScene(canvas, ms => {
      if (!side) return
      ctx.clearRect(0, 0, side, side)
      paintBlochSphere(ctx, side / 2, side / 2, side / 3.5, ms / 1000, {
        geometricRotation: true, paleta: paleta.current,
      })
    }, 40)

    function resize() {
      if (!side) return
      ratio = pixelRatio(1.7)
      canvas.width = canvas.height = Math.ceil(side * ratio)
      const scale = canvas.width / side
      ctx.setTransform(scale, 0, 0, scale, 0, 0)
      clock.invalidate()
    }

    const dimensions = new ResizeObserver(([entry]) => {
      side = entry.contentRect.width
      resize()
    })
    dimensions.observe(canvas)
    alCambiar.current = () => clock.invalidate()
    const stop = watchQuality(() => { if (ratio !== pixelRatio(1.7)) resize() })
    return () => {
      alCambiar.current = null
      stop()
      dimensions.disconnect()
      clock.destroy()
    }
  }, [paleta, alCambiar])
  return ref
}
