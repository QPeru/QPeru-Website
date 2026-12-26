import { useState } from 'react'
import { reglamento } from '../data/reglamento'
import { useLanguage } from '../context/LanguageContext'
import ReglamentoEnergia from '../components/ReglamentoEnergia'
import './Reglamento.css'

const iconos = [
  'M15 6a3 3 0 1 0-6 0 3 3 0 0 0 6 0ZM7 10a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0Zm15 0a2.5 2.5 0 1 0-5 0 2.5 2.5 0 0 0 5 0ZM6.5 21v-3a5.5 5.5 0 0 1 11 0v3Zm-2-1h-3v-2a4 4 0 0 1 4-4m14 6h3v-2a4 4 0 0 0-4-4',
  'm12 3 6 6-5 5-6-6 5-5Zm-1.5-1.5 9 9m-14-4 9 9M9.7 10.7 3 17.4a1.5 1.5 0 0 0 2.1 2.1l6.7-6.7M13 22l1-3h7l1 3Z',
  'M7 2v5m10-5v5M3 9h18M3 5h18v16H3zM8 14h3m2 0h3m-8 3h3',
  'M9 4h10v17H5V4h4m0-2h6v4H9zM8 10h8m-8 4h8m-8 4h5',
  'M4 4v16h16M7 16l4-4 3 2 5-7m-4 0h4v4',
  'm12 2 10 5.2-10 5.2L2 7.2 12 2Zm-6 9L2 13l10 5.2L22 13l-4-2m0 6 4 2-10 5-10-5 4-2',
  'M12 4v17m-4 1h8M3 8c3 0 6-2 9-2s6 2 9 2M5 10l-3 7h6l-3-7Zm14 0-3 7h6l-3-7ZM12 4a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6Z',
  'M12 2c2.4 2.3 5.2 3 8.5 3.8v6.1c0 4.2-3 7.2-8.5 10.1C6.5 19.1 3.5 16.1 3.5 11.9V5.8C6.8 5 9.6 4.3 12 2Zm-3.6 9.7 2.7 2.7 4.8-5.4',
  'M12 3 15 9l6.6 1-4.8 4.8 1.1 6.7-5.9-3.1-5.9 3.1 1.1-6.7L2.4 10 9 9 12 3Z',
  'M5 2h10l4 4v16H5zM14 2v5h5M8 11h8m-8 4h8m-8 4h6',
]

export default function Reglamento() {
  const [abierto, setAbierto] = useState(null)
  const alternar = (i) => setAbierto((actual) => (actual === i ? null : i))
  const { lang } = useLanguage()
  const r = reglamento[lang] || reglamento.es

  return (
    <div className="reglamento-pagina" lang={lang}>
      <section className="reglamento-hero" aria-labelledby="reglamento-titulo">
        <div className="reglamento-hero__palacio" aria-hidden="true">
          <img src="/imagenes/reglamento/reglamento-palacio.webp" srcSet="/imagenes/reglamento/reglamento-palacio-small.webp 960w, /imagenes/reglamento/reglamento-palacio.webp 1840w"
            sizes="100vw" fetchpriority="high" alt="" width="1840" height="1227" />
        </div>
        <ReglamentoEnergia />
        <div className="reglamento-ancho reglamento-hero__texto">
          <p className="reglamento-hero__ceja">{r.eyebrow}</p>
          <h1 id="reglamento-titulo">
            <span>{r.title[0]}</span>{' '}<span>{r.title[1].replace(/\.$/, '')}</span>
          </h1>
          <p className="reglamento-hero__descripcion">{r.descripcion}</p>
        </div>
      </section>

      <section className="reglamento-ancho reglamento" id="reglamento" aria-labelledby="reglamento-titulo">
        <ol className="reglas" role="list" style={{ '--reglas-filas': Math.ceil(r.items.length / 2) }}>
          {r.items.map((regla, i) => {
            const open = abierto === i
            return (
              <li key={i}>
                <span className="regla-n">{String(i + 1).padStart(2, '0')}</span>

                <div className="regla-body">
                  <p>{regla.t}</p>

                  <button
                    type="button"
                    className="regla-btn"
                    onClick={() => alternar(i)}
                    aria-expanded={open}
                    aria-controls={`regla-mas-${i}`}
                  >
                    {open ? r.verMenos : r.verMas}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 12h15m-6-6 6 6-6 6" />
                    </svg>
                  </button>

                  <div id={`regla-mas-${i}`} className={`regla-mas${open ? ' open' : ''}`} aria-hidden={!open}>
                    <div>
                      <p className="regla-mas-texto">{regla.mas}</p>
                    </div>
                  </div>
                </div>
                <div className="regla-icono" aria-hidden="true">
                  <svg viewBox="-1 -1 26 26" fill="none" stroke="currentColor" strokeWidth=".9" strokeLinecap="round" strokeLinejoin="round">
                    <path d={iconos[i] || iconos[9]} />
                  </svg>
                </div>
              </li>
            )
          })}
        </ol>
        <p className="reglamento-credito">
          {r.credito}{' '}
          <a href="https://commons.wikimedia.org/wiki/File:Palacio_de_gobierno_noche_1_-_LIM276_-_04082010.jpg">FotosATP-Pe</a>{' · '}
          <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>
        </p>
      </section>
    </div>
  )
}
