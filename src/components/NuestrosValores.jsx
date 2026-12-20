import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createValuesScene, drawValueIcon } from './valoresEscena'
import { VALORES } from './paletasEscena'
import { usePaletaEscena } from '../hooks/usePaletaEscena'
import './NuestrosValores.css'

const closeLabels = { es: 'Cerrar', en: 'Close', qu: 'Wichqay' }

function ValueIcon({ id }) {
  const icon = useRef(null)
  useEffect(() => {
    const canvas = icon.current
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      drawValueIcon(canvas, id)
      observer.disconnect()
    }, { rootMargin: '100px' })
    observer.observe(canvas)
    return () => observer.disconnect()
  }, [id])
  return <canvas className="qv-icon" width="144" height="128" ref={icon} aria-hidden="true" />
}

export default function NuestrosValores({ title, items, lang }) {
  const section = useRef(null)
  const canvas = useRef(null)
  const sphere = useRef(null)
  const core = useRef(null)
  const dialog = useRef(null)
  const opener = useRef(null)
  const [selected, setSelected] = useState(null)
  const { paleta, alCambiar } = usePaletaEscena(canvas, VALORES)

  useEffect(() => {
    const root = section.current
    const anchor = core.current
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const compact = matchMedia('(max-width: 960px)')
    let scene
    let frame = 0
    let visible = false
    let last = null
    let elapsed = 0

    function render(time) {
      frame = 0
      if (last !== null && !motion.matches) elapsed += Math.min(time - last, 64) / 1000
      last = time
      scene.draw(elapsed)
      if (scene && visible && !document.hidden && !motion.matches) frame = requestAnimationFrame(render)
    }

    function sync() {
      cancelAnimationFrame(frame)
      frame = 0
      last = null
      if (scene && visible && !document.hidden && !motion.matches) frame = requestAnimationFrame(render)
    }

    function resize() {
      if (!scene) return
      const width = root.clientWidth
      const height = root.clientHeight
      const small = compact.matches
      const radius = small ? Math.min(70, width * 0.139) : width * 0.046
      const centerY = anchor.offsetTop + anchor.offsetHeight * 0.43
      scene.resize(width, height, small, centerY, radius)
      scene.draw(elapsed)
      sync()
    }

    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      sync()
    })
    const dimensions = new ResizeObserver(resize)
    const proximity = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      proximity.disconnect()
      scene = createValuesScene(canvas.current, sphere.current, paleta.current)
      if (scene) {
        dimensions.observe(root)
        dimensions.observe(anchor)
      }
    }, { rootMargin: '140px' })
    // cambio de tema: repinta el fondo fijo y el cuadro actual (aunque no haya bucle)
    alCambiar.current = (nueva) => {
      if (!scene) return
      scene.setPalette(nueva)
      scene.draw(elapsed)
    }
    proximity.observe(root)
    intersection.observe(root)
    motion.addEventListener('change', sync)
    compact.addEventListener('change', resize)
    document.addEventListener('visibilitychange', sync)
    return () => {
      alCambiar.current = null
      cancelAnimationFrame(frame)
      dimensions.disconnect()
      intersection.disconnect()
      proximity.disconnect()
      motion.removeEventListener('change', sync)
      compact.removeEventListener('change', resize)
      document.removeEventListener('visibilitychange', sync)
    }
  }, [paleta, alCambiar])

  useLayoutEffect(() => {
    if (selected === null) return

    const modal = dialog.current
    const origin = opener.current?.getBoundingClientRect()
    if (!modal.open) modal.showModal()

    const panel = modal.firstElementChild
    if (!origin || !panel.animate || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const target = panel.getBoundingClientRect()
    const x = origin.left + origin.width / 2 - target.left - target.width / 2
    const y = origin.top + origin.height / 2 - target.top - target.height / 2
    const scaleX = origin.width / target.width
    const scaleY = origin.height / target.height
    const animation = panel.animate([
      { transform: `translate(${x}px, ${y}px) scale(${scaleX}, ${scaleY})`, opacity: 0.72 },
      { transform: 'translate(0, 0) scale(1)', opacity: 1 },
    ], { duration: 320, easing: 'cubic-bezier(0.22, 0.61, 0.36, 1)' })

    return () => animation.cancel()
  }, [selected])

  const detail = items.find((item) => item.id === selected)

  return (
    <section id="valores" className="qv" ref={section} aria-labelledby="qv-title">
      <div className="qv-scene" data-parallax="object" aria-hidden="true">
        <canvas ref={canvas} />
      </div>
      <h2 id="qv-title">{title}</h2>
      <div className="qv-track">
        {items.map((item) => (
          <article key={item.id} className={`qv-panel${item.id % 2 === 0 ? ' qv-metal' : ''}`}>
            <div className="qv-card">
              <ValueIcon id={item.id} />
              <h3 className="qv-name" id={`qv-value-${item.id}`}>{item.title}</h3>
            </div>
            <button
              className="qv-card-trigger"
              type="button"
              aria-haspopup="dialog"
              aria-labelledby={`qv-value-${item.id}`}
              onClick={(event) => {
                opener.current = event.currentTarget
                setSelected(item.id)
              }}
            />
          </article>
        ))}
      </div>
      <div className="qv-core-space" ref={core} aria-hidden="true" />
      <div className="qv-sphere-layer" aria-hidden="true" data-parallax="object" data-reveal="graphic">
        <canvas ref={sphere} className="qv-sphere" />
      </div>
      <dialog className={`qv-dialog${detail && detail.id % 2 === 0 ? ' qv-metal' : ''}`} ref={dialog} aria-labelledby="qv-detail-title" aria-describedby="qv-detail-description" onClose={() => {
        setSelected(null)
        opener.current?.focus({ preventScroll: true })
      }}>
        <div className="qv-dialog-panel">
          <div className="qv-dialog-face">
            <form method="dialog">
              <button className="qv-close" type="submit" aria-label={closeLabels[lang] || closeLabels.es}>
                <span aria-hidden="true">×</span>
              </button>
            </form>
            {detail && (
              <div className="qv-dialog-content">
                <ValueIcon id={detail.id} />
                <h3 id="qv-detail-title" className="qv-name">{detail.title}</h3>
                <p id="qv-detail-description" className="qv-description">{detail.description}</p>
              </div>
            )}
          </div>
        </div>
      </dialog>
    </section>
  )
}
