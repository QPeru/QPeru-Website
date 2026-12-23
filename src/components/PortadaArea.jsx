import { portadasAreas, tituloPortada } from '../data/portadasAreas'
import EmblemaArea from './EmblemaArea'
import './PortadaArea.css'

const chacana = 'M35 4h30v15h16v16h15v30H81v16H65v15H35V81H19V65H4V35h15V19h16Z'

export function Chacana({ className }) {
  return <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
    <path d={chacana} stroke="currentColor" strokeWidth="4.5" strokeLinejoin="round" />
    <circle cx="50" cy="50" r="11" stroke="currentColor" strokeWidth="4" />
  </svg>
}

function Atomo() {
  return <svg className="portada-area__emblema" viewBox="0 0 160 160" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="1">
      {[0, 60, 120].map((giro) => <ellipse key={giro} cx="80" cy="80" rx="71" ry="23" transform={`rotate(${giro} 80 80)`} />)}
    </g>
    <g fill="var(--portada-luz)"><circle cx="30" cy="64" r="3.5" /><circle cx="121" cy="30" r="3.5" /><circle cx="112" cy="129" r="3" /></g>
    <circle cx="80" cy="80" r="4" fill="currentColor" />
  </svg>
}

function Composicion({ areaId, cuantica, referencia }) {
  function mover(event) {
    if (event.pointerType !== 'mouse' || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return
    const marco = event.currentTarget
    const { left, top, width, height } = marco.getBoundingClientRect()
    marco.style.setProperty('--foto-x', `${((event.clientX - left) / width - 0.5) * 8}px`)
    marco.style.setProperty('--foto-y', `${((event.clientY - top) / height - 0.5) * 8}px`)
  }

  return (
    <figure className="portada-area__figura">
      <div className="portada-area__composicion" onPointerMove={mover} onPointerLeave={({ currentTarget }) => {
        currentTarget.style.removeProperty('--foto-x')
        currentTarget.style.removeProperty('--foto-y')
      }}>
        <div className="portada-area__bandas" aria-hidden="true" />
        <div className="portada-area__fotos">
          <div className="portada-area__foto portada-area__foto--cuantica">
            <div data-parallax="image">{cuantica}</div>
          </div>
          <div className="portada-area__foto portada-area__foto--referencia">
            <div data-parallax="object">{referencia}</div>
          </div>
          <div className="portada-area__union" aria-hidden="true" />
        </div>
        <EmblemaArea id={areaId}><Atomo /></EmblemaArea>
        <Chacana className="portada-area__chacana-lateral" />
      </div>
    </figure>
  )
}

export default function PortadaArea({ area, idioma }) {
  const [titulo, destacado] = tituloPortada(area, idioma)
  const fotos = portadasAreas[area.id]
  const [cuantica, referencia] = fotos[idioma] || fotos.es

  return (
    <header className="portada-area" lang={idioma} data-area={area.id}>
      <div className="portada-area__interior">
        <div className="portada-area__intro">
          <h1>{titulo && `${titulo} `}<span>{destacado}</span></h1>
        </div>
        <Composicion
          areaId={area.id}
          cuantica={<img {...fotos.cuantica} sizes="(max-width: 900px) 61vw, min(31vw, 608px)" alt={cuantica} fetchpriority="high" />}
          referencia={<img {...fotos.referencia} sizes="(max-width: 900px) 54vw, min(27.5vw, 535px)" alt={referencia} />}
        />
      </div>
    </header>
  )
}
