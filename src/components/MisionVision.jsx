import { useEffect, useRef } from 'react'
import { useReveal } from '../hooks/useReveal'
import { usePaletaEscena } from '../hooks/usePaletaEscena'
import { drawBlochSphere, drawMachuPicchu } from './misionIlustraciones'
import { MISION } from './paletasEscena'
import './MisionVision.css'

const labels = {
  es: ['Misión', 'Visión'],
  en: ['Mission', 'Vision'],
  qu: ['Kamachiy', 'Qhaway'],
}

// La montaña es estática: ignora el tiempo y recibe solo la paleta
const drawMountain = (ctx, width, height, _elapsed, paleta) => drawMachuPicchu(ctx, width, height, paleta)

function useIllustration(draw, animated = false) {
  const ref = useRef(null)
  const { paleta, alCambiar } = usePaletaEscena(ref, MISION)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let elapsed = 0
    let last = null
    let visible = false
    let width = 0
    let height = 0

    function render(now) {
      frame = 0
      if (last !== null) elapsed += Math.min(now - last, 64) / 1000
      last = now
      if (width && height) draw(ctx, width, height, elapsed, paleta.current)
      if (animated && visible && !document.hidden && !motion.matches) frame = requestAnimationFrame(render)
    }

    function sync() {
      cancelAnimationFrame(frame)
      last = null
      if (visible && !document.hidden) render(performance.now())
    }

    const dimensions = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width
      height = entry.contentRect.height
      if (!width || !height) return
      const scale = Math.min(devicePixelRatio || 1, 2)
      canvas.width = Math.ceil(width * scale)
      canvas.height = Math.ceil(height * scale)
      ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0)
      sync()
    })
    dimensions.observe(canvas)
    // cambio de tema: repinta el cuadro actual (aunque no haya bucle)
    alCambiar.current = () => { if (width && height) draw(ctx, width, height, elapsed, paleta.current) }

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    intersection.observe(canvas)
    if (animated) motion.addEventListener('change', sync)
    document.addEventListener('visibilitychange', sync)

    return () => {
      alCambiar.current = null
      cancelAnimationFrame(frame)
      dimensions.disconnect()
      intersection.disconnect()
      motion.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [draw, animated, paleta, alCambiar])

  return ref
}

function NarrativePanel({ id, label, content, illustration }) {
  const ref = useReveal()
  const headline = `${id}-titulo`
  const hasPeriod = content.title2.endsWith('.')
  return (
    <section id={id} className={`qmv-panel qmv-${id}`} aria-labelledby={headline} ref={ref}>
      <div className="qmv-heading">
        <span className="qmv-kicker">{label}</span>
        <h2 id={headline}>
          {content.title1}<br />
          {hasPeriod ? <>{content.title2.slice(0, -1)}<span>.</span></> : content.title2}
        </h2>
      </div>
      {illustration}
      <div className="qmv-copy">
        <p className="qmv-lede">{content.lede}</p>
        <p>{content.texto}</p>
      </div>
    </section>
  )
}

export default function MisionVision({ mision, vision, lang }) {
  const sphere = useIllustration(drawBlochSphere, true)
  const mountain = useIllustration(drawMountain)
  const [missionLabel, visionLabel] = labels[lang] || labels.es

  return (
    <div className="qmv">
      <NarrativePanel
        id="mision"
        label={missionLabel}
        content={mision}
        illustration={<canvas className="qmv-art qmv-sphere" ref={sphere} aria-hidden="true" />}
      />
      <NarrativePanel
        id="vision"
        label={visionLabel}
        content={vision}
        illustration={(
          <div className="qmv-art qmv-landscape" aria-hidden="true">
            <canvas ref={mountain} />
          </div>
        )}
      />
    </div>
  )
}
