import { useEffect, useRef } from 'react'
import { useReveal } from '../hooks/useReveal'
import { drawBlochSphere, drawMachuPicchu } from './misionIlustraciones'
import './MisionVision.css'

const labels = {
  es: ['Misión', 'Visión', 'Atributos'],
  en: ['Mission', 'Vision', 'Attributes'],
  qu: ['Kamachiy', 'Qhaway', 'Kaqninkuna'],
}

function useIllustration(draw, animated = false) {
  const ref = useRef(null)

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
      if (width && height) draw(ctx, width, height, elapsed)
      if (animated && visible && !document.hidden && !motion.matches) frame = requestAnimationFrame(render)
    }

    function sync() {
      cancelAnimationFrame(frame)
      last = null
      render(performance.now())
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

    let intersection
    if (animated) {
      intersection = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting
        sync()
      })
      intersection.observe(canvas)
      motion.addEventListener('change', sync)
      document.addEventListener('visibilitychange', sync)
    }

    return () => {
      cancelAnimationFrame(frame)
      dimensions.disconnect()
      intersection?.disconnect()
      motion.removeEventListener('change', sync)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [draw, animated])

  return ref
}

function FeatureIcon({ index }) {
  return (
    <svg viewBox="0 0 72 72" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {index === 0 && <>
        <circle cx="36" cy="22" r="9" />
        <path d="M17 57v-5a19 19 0 0 1 38 0v5Z M13 53H4v-4a15 15 0 0 1 16-15 M59 53h9v-4a15 15 0 0 0-16-15 M25 25a7 7 0 1 1-5-6 M47 25a7 7 0 1 0 5-6" />
      </>}
      {index === 1 && <>
        <path d="M36 53c-2-3-18-20-18-31a18 18 0 1 1 36 0c0 11-16 28-18 31Z M21 49c-9 2-14 5-14 8 0 5 13 9 29 9s29-4 29-9c0-3-5-6-14-8" />
        <circle cx="36" cy="22" r="6" />
      </>}
      {index === 2 && <>
        <path d="M36 9c16 0 29 10 29 23S52 55 36 55c-4 0-8 0-11-2L11 61l5-13C10 44 7 38 7 32 7 19 20 9 36 9Z" />
        <circle cx="24" cy="32" r="2" /><circle cx="36" cy="32" r="2" /><circle cx="48" cy="32" r="2" />
      </>}
    </svg>
  )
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
  const mountain = useIllustration(drawMachuPicchu)
  const features = useReveal()
  const [missionLabel, visionLabel, featuresLabel] = labels[lang] || labels.es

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
      <section className="qmv-features" aria-label={featuresLabel} ref={features}>
        <ul>
          {mision.facts.map(({ k, v }, index) => (
            <li className="qmv-feature" key={k}>
              <FeatureIcon index={index} />
              <span className="qmv-feature-title">{lang === 'es' && index === 0 ? 'Abierto' : k}</span>
              <span className="qmv-feature-copy">{v}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
