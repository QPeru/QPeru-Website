import { ambientScene, pixelRatio, watchQuality } from '../performance/quality'
import { useEffect, useRef } from 'react'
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

    let width = 0, height = 0, ratio = 0
    const scene = ambientScene(canvas, elapsed => {
      if (width && height) draw(ctx, width, height, elapsed / 1000, paleta.current)
    }, animated ? 40 : 0)

    function size() {
      if (!width || !height) return
      ratio = pixelRatio()
      canvas.width = Math.ceil(width * ratio)
      canvas.height = Math.ceil(height * ratio)
      ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0)
      scene.invalidate()
    }
    const dimensions = new ResizeObserver(([entry]) => {
      width = entry.contentRect.width
      height = entry.contentRect.height
      size()
    })
    dimensions.observe(canvas)
    // cambio de tema: repinta el cuadro actual si está a la vista (también sin
    // bucle); fuera de vista se pinta con la paleta nueva al volver
    alCambiar.current = () => scene.invalidate()
    const stop = watchQuality(() => { if (ratio !== pixelRatio()) size() })
    return () => {
      alCambiar.current = null
      stop()
      dimensions.disconnect()
      scene.destroy()
    }
  }, [draw, animated, paleta, alCambiar])

  return ref
}

function NarrativePanel({ id, label, content, illustration }) {
  const headline = `${id}-titulo`
  const hasPeriod = content.title2.endsWith('.')
  return (
    <section id={id} className={`qmv-panel qmv-${id}`} aria-labelledby={headline}>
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
        illustration={<div className="qmv-art qmv-sphere" aria-hidden="true"><canvas ref={sphere} /></div>}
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
