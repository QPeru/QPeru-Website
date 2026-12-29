import { useLayoutEffect, useRef, useState } from 'react'
import { useEsferaValores } from './valoresEscena'
import './NuestrosValores.css'

const closeLabels = { es: 'Cerrar', en: 'Close', qu: 'Wichq’ay' }

const ccBy = { name: 'CC BY 2.0', url: 'https://creativecommons.org/licenses/by/2.0/' }
const ccBySa = { name: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/' }

// La foto y el borde comparten silueta. La orla interior se gira para completar la mitad inferior.
const frames = {
  // Olas del litoral
  1: {
    outline: `M0 18 Q0 0 18 0 H48 C64 0 64 8 80 8 S96 0 112 0 H142 Q160 0 160 18
              V206 Q160 224 142 224 H112 C96 224 96 216 80 216 S64 224 48 224 H18 Q0 224 0 206 Z`,
    detail: `M6 112 V19 Q6 6 19 6 H48 C63 6 66 15 80 15 S97 6 112 6 H141 Q154 6 154 19 V112
             M52 12 C62 12 68 22 80 22 S98 12 108 12`,
    inlay: 'M80 25 a2 2 0 1 0 0 4 a2 2 0 1 0 0 -4',
  },
  // Andenes del Valle Sagrado
  2: {
    outline: `M0 24 H8 V16 H16 V8 H24 V0 H136 V8 H144 V16 H152 V24 H160
              V200 H152 V208 H144 V216 H136 V224 H24 V216 H16 V208 H8 V200 H0 Z`,
    detail: `M6 112 V30 H14 V22 H22 V14 H30 V6 H63 V10 H71 L80 19 L89 10 H97 V6 H130 V14 H138 V22 H146 V30 H154 V112
             M12 42 V36 H20 V28 H28 V20 H36 V12 H42 M118 12 H124 V20 H132 V28 H140 V36 H148 V42`,
    inlay: 'M80 5 L85 10 L80 15 L75 10 Z',
  },
  // Aristas de Vinicunca
  3: {
    outline: `M0 20 L15 5 H54 L64 12 L80 0 L96 12 L106 5 H145 L160 20
              V204 L145 219 H106 L96 212 L80 224 L64 212 L54 219 H15 L0 204 Z`,
    detail: `M6 112 V23 L18 11 H52 L64 20 L80 8 L96 20 L108 11 H142 L154 23 V112
             M49 16 L64 27 L80 15 L96 27 L111 16`,
    inlay: 'M80 19 L85 24 L80 29 L75 24 Z M12 25 L20 17 H24 L12 29 Z M148 25 L140 17 H136 L148 29 Z',
  },
  // Ramas del bosque nuboso
  4: {
    outline: 'M0 44 Q0 0 44 0 H152 Q160 0 160 8 V180 Q160 224 116 224 H8 Q0 224 0 216 Z',
    detail: `M6 112 V44 Q6 6 44 6 H150 Q154 6 154 10 V112
             M10 51 Q11 18 50 10 M17 29 Q14 43 23 49 Q28 36 17 29 Z
             M30 17 Q40 13 51 19 Q40 26 30 17 Z`,
    inlay: 'M21 24 Q28 22 34 29 Q26 31 21 24 Z M49 10 Q56 6 62 11 Q56 15 49 10 Z',
  },
  // Reflejos del río
  5: {
    outline: 'M0 14 A14 14 0 0 0 14 0 H146 A14 14 0 0 0 160 14 V210 A14 14 0 0 0 146 224 H14 A14 14 0 0 0 0 210 Z',
    detail: `M6 112 V19 A20 20 0 0 0 19 6 H141 A20 20 0 0 0 154 19 V112
             M12 31 V24 A27 27 0 0 0 24 12 H31 M129 12 H136 A27 27 0 0 0 148 24 V31
             M51 13 Q80 24 109 13 M63 21 Q80 27 97 21`,
    inlay: 'M76 12 Q80 6 84 12 Q80 18 76 12 Z',
  },
}

function CardFrame({ id }) {
  const { outline, detail, inlay } = frames[id]
  const finish = `url(#qv-finish-${id})`
  return (
    <svg className="qv-frame" viewBox="0 0 160 224" preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <clipPath id={`qv-clip-${id}`} clipPathUnits="objectBoundingBox">
          <path d={outline} transform={`scale(${1 / 160} ${1 / 224})`} />
        </clipPath>
        <linearGradient id={`qv-finish-${id}`} x2="100%" y2="100%">
          <stop stopColor="var(--qv-highlight)" />
          <stop offset=".32" stopColor="var(--qv-rim)" />
          <stop offset=".55" stopColor="var(--qv-highlight)" />
          <stop offset=".82" stopColor="var(--qv-rim)" />
          <stop offset="1" stopColor="var(--qv-highlight)" />
        </linearGradient>
      </defs>
      <path d={outline} className="qv-band" />
      <path d={outline} className="qv-outline" stroke={finish} vectorEffect="non-scaling-stroke" />
      {[0, 180].map(angle => (
        <g key={angle} transform={`rotate(${angle} 80 112)`}>
          <path d={detail} className="qv-engraving" vectorEffect="non-scaling-stroke" />
          <path d={inlay} className="qv-inlay" />
        </g>
      ))}
    </svg>
  )
}

const regions = {
  1: { image: '/imagenes/unete/unete-costa-440.webp', color: 'var(--brand)' },
  2: {
    image: '/imagenes/mision/taray.jpg', color: 'var(--accent)',
    author: 'Emmanuel DYAN', license: ccBy,
    source: 'https://commons.wikimedia.org/wiki/File:Sacred_Valley_(around_Pisaq),_Peru.jpg',
  },
  3: {
    image: '/imagenes/mision/vinicunca.jpg', color: 'var(--brand)',
    author: 'PoolPs', license: ccBySa,
    source: 'https://commons.wikimedia.org/wiki/File:Monta%C3%B1a_de_los_7_colores.jpg',
  },
  4: {
    image: '/imagenes/mision/sonche.jpg', color: 'var(--accent)', position: '25% center',
    author: 'Santiago Roose', license: ccBySa,
    source: 'https://commons.wikimedia.org/wiki/File:Ca%C3%B1on_del_Sonche_desde_Mirador_de_Huancas.jpg',
  },
  5: {
    image: '/imagenes/mision/pacaya-samiria.jpg', color: 'var(--brand)', position: 'center 72%',
    author: 'Yndira Hildaura Tornero Cruzatt', license: ccBySa,
    source: 'https://commons.wikimedia.org/wiki/File:Reserva_Pacaya_Samiria-%22La_Selva_de_los_Espejos%22.jpg',
  },
}

function ValuePhoto({ id }) {
  const { image, position } = regions[id]
  return (
    <img className="qv-icon" src={image} style={{ objectPosition: position }}
      alt="" loading="lazy" decoding="async" data-animation-disabled="true" />
  )
}

function PhotoCredit({ id }) {
  const { author, source, license } = regions[id]
  if (!author) return null
  return (
    <small className="qv-credit">
      © <a href={source} target="_blank" rel="noopener noreferrer">{author}</a>
      {' · '}
      <a href={license.url} target="_blank" rel="noopener noreferrer">{license.name}</a>
    </small>
  )
}

function EsferaValores() {
  const sphere = useEsferaValores()
  return (
    <div className="qv-core-space" aria-hidden="true">
      <svg className="qv-orbitas" viewBox="0 0 800 112" fill="none" stroke="currentColor" data-parallax="decoration">
        <ellipse cx="400" cy="56" rx="395" ry="53" />
        <ellipse cx="400" cy="56" rx="375" ry="49" strokeDasharray="2 6" />
        <ellipse cx="400" cy="56" rx="325" ry="41" />
        <ellipse cx="400" cy="56" rx="272" ry="34" stroke="var(--accent)" />
        <ellipse cx="400" cy="56" rx="186" ry="23" stroke="var(--brand)" />
        <path d="m118 56 10-6 10 6-10 6z m544 0 10-6 10 6-10 6z" fill="currentColor" />
      </svg>
      <div className="qv-sphere-layer" data-parallax="object" data-reveal="graphic">
        <canvas ref={sphere} className="qv-sphere" />
      </div>
    </div>
  )
}

export default function NuestrosValores({ title, items, lang }) {
  const dialog = useRef(null)
  const opener = useRef(null)
  const [selected, setSelected] = useState(null)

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
    <section id="valores" className="qv" aria-labelledby="qv-title">
      <h2 id="qv-title">{title}</h2>
      <div className="qv-track">
        {items.map((item) => (
          <article key={item.id} className="qv-panel" style={{ '--qv-rim': regions[item.id].color }}>
            <div className="qv-card" style={{ clipPath: `url(#qv-clip-${item.id})` }}>
              <ValuePhoto id={item.id} />
              <CardFrame id={item.id} />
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
      <EsferaValores />
      <dialog className="qv-dialog" style={{ '--qv-rim': detail && regions[detail.id].color }} ref={dialog} aria-labelledby="qv-detail-title" aria-describedby="qv-detail-description" onClose={event => {
        // El cierre nativo puede llegar después de enfocar o abrir otro valor.
        if (event.currentTarget.open) return
        setSelected(null)
        if (document.activeElement === document.body) opener.current?.focus({ preventScroll: true })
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
                <ValuePhoto id={detail.id} />
                <div className="qv-detail-copy" tabIndex={0} role="region" aria-labelledby="qv-detail-title">
                  <h3 id="qv-detail-title" className="qv-name">{detail.title}</h3>
                  <div id="qv-detail-description" className="qv-description">
                    {detail.description.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                  </div>
                  <PhotoCredit id={detail.id} />
                </div>
              </div>
            )}
          </div>
        </div>
      </dialog>
    </section>
  )
}
