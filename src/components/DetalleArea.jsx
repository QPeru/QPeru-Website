import { Fragment, useEffect, useId } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { fotos } from '../data/fotos'
import { iconosContacto } from '../data/socialLinks'
import { PEOPLE, UNIVERSIDADES, UNIVERSIDADES_EN } from '../data/team'
import { Chacana } from './PortadaArea'
import './DetalleArea.css'

const iconos = {
  rol: 'M20 11a8 8 0 1 1-7-7m3 7a4 4 0 1 1-4-3m0 4 8-8m-4 0h4v4',
  areas: 'm12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5',
  avances: 'M3 21h18M5 17v-4h3v4m3 0v-8h3v8m3 0V5h3v12M4 9l5-4 4 1 5-4',
  metodo: 'M9 3h6m-5 0v8l-5 7a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-7V3M8 15h8m-5 3h.01m3-2h.01',
  formacion: 'm2 9 10-5 10 5-10 5L2 9Zm4 2v6c4 3 8 3 12 0v-6m4-2v7',
  talleres: 'M3 3h18v13H3zM6 20l3-4m9 4-3-4M7 12l3-3 3 2 4-5',
  recursos: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1Zm0 0v14',
  equipo: 'M15 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2m18 0v-2a4 4 0 0 0-3-4m-3-11a4 4 0 0 1 0 8M13 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  colabora: 'm2 12 4-6 3 1m13 5-4-6-3 1m-6 2 2-2 3 0 5 5a2 2 0 0 1-2 3l-3-3m-9 0 6 6a2 2 0 0 0 3-1 2 2 0 0 0 3-2m-7 2 2-2m-5-1 2-2m1 6 2-2',
  contacto: 'M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm-2 2 9 6 9-6',
  procesos: 'M4 3h6v6H4zM14 15h6v6h-6zM7 9v6a3 3 0 0 0 3 3h4m-2-2 2 2-2 2M10 6h4a3 3 0 0 1 3 3v3m-2-2 2 2 2-2',
  unete: 'M17 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2M14 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0Zm5 0v6m-3-3h6',
}

export function Ancla({ id, className, children }) {
  const { hash } = useLocation()
  const destino = `#${id}`

  return <Link className={className} to={destino} onClick={(event) => {
    if (event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return
    if (hash === destino) {
      event.preventDefault()
      const apartado = document.getElementById(id)
      if (!apartado) return
      apartado.focus({ preventScroll: true })
      apartado.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    }
  }}>{children}</Link>
}

export function Flecha() {
  return <svg width="23" height="20" viewBox="0 0 24 20" fill="none" aria-hidden="true">
    <path d="M3 10h17m-7-7 7 7-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
}

function Indice({ etiqueta, secciones }) {
  return (
    <nav className="detalle-area__indice detalle-area__ancho" aria-label={etiqueta}>
      <ul className={secciones.length > 7 ? 'detalle-area__indice-amplio' : undefined} style={{ '--columnas': secciones.length }}>
        {secciones.map(({ id, titulo, icono, destino }) => (
          <li key={id}>
            <Ancla id={destino || id}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={iconos[icono]} />
              </svg>
              <span>{titulo}</span>
            </Ancla>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function Separador({ children, emblema }) {
  const oro = useId()
  const clase = children ? 'detalle-area__separador detalle-area__separador--extendido' : 'detalle-area__separador'
  return <div className={clase} aria-hidden="true">
    <svg viewBox="0 0 800 34" preserveAspectRatio="none">
      <defs>
        <linearGradient id={oro} gradientUnits="userSpaceOnUse" x1="0" x2="800">
          <stop stopColor="#E8AE58" stopOpacity="0" />
          <stop offset=".38" stopColor="#E8AE58" />
          <stop offset=".62" stopColor="#E8AE58" />
          <stop offset="1" stopColor="#E8AE58" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 17h354m92 0h354" stroke={`url(#${oro})`} strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
    <span className="detalle-area__rombo" />
    {emblema ?? <Chacana className="detalle-area__chacana-separador" />}
    <span className="detalle-area__rombo" />
    {children}
  </div>
}

export function LineaArea({ titulo, children }) {
  return (
    <li>
      <details>
        <summary>
          {titulo}
          <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="m4 7 6 6 6-6" /></svg>
        </summary>
        <div className="detalle-area__linea-detalle">{children}</div>
      </details>
    </li>
  )
}

export function ListaArea({ items }) {
  return (
    <ul className="detalle-area__lista">
      {items.map(({ t, d }) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}
    </ul>
  )
}

function IconoContacto({ path }) {
  return <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" fillRule="evenodd" aria-hidden="true" focusable="false">
    <path d={path} />
  </svg>
}

export function EnlaceCorreo({ href, asunto }) {
  const destino = asunto ? `${href}?subject=${encodeURIComponent(asunto)}` : href
  return <a className="detalle-area__enlace detalle-area__correo" href={destino}>
    <IconoContacto path={iconosContacto.email} />
    <span>{href.replace('mailto:', '')}</span>
  </a>
}

export function EquipoArea({ area, idioma, cargos }) {
  const equipo = [area.director, area.subdirector, ...(area.destacados || [])]
  const universidades = idioma === 'en' ? UNIVERSIDADES_EN : UNIVERSIDADES
  return <ul className="detalle-area__equipo">
    {equipo.map((id, index) => {
      const persona = PEOPLE[id]
      if (!persona) return null
      const { linkedin, github, orcid, scholar } = persona.cv || {}
      return <li key={id}>
        {fotos[id] && <img src={fotos[id]} width="120" height="136" alt="" loading="lazy" />}
        <div>
          <h3>{persona.nombre}</h3>
          {cargos[index] && <p className="detalle-area__cargo">{cargos[index]}</p>}
          {persona.universidad && <p>{universidades[persona.universidad] || persona.universidad}</p>}
          <div className="detalle-area__perfiles">
            {Object.entries({ LinkedIn: linkedin, GitHub: github, ORCID: orcid, 'Google Scholar': scholar }).map(([nombre, url]) => (
              url && <a key={nombre} href={url} target="_blank" rel="noopener noreferrer" aria-label={`${nombre} · ${persona.nombre}`}>
                {nombre === 'LinkedIn' && <IconoContacto path={iconosContacto.linkedin} />}
                {nombre}
              </a>
            ))}
          </div>
        </div>
      </li>
    })}
  </ul>
}

export default function DetalleArea({ area, idioma, etiqueta, secciones, ornamento, emblema }) {
  const { hash } = useLocation()
  const portada = `area-${area.id}`

  useEffect(() => {
    if (hash !== `#${portada}`) {
      document.getElementById(hash.slice(1))?.focus({ preventScroll: true })
    }
  }, [hash, portada])

  return (
    <div className="detalle-area" lang={idioma}>
      <Indice etiqueta={etiqueta} secciones={secciones} />
      <Separador emblema={emblema}>{ornamento}</Separador>
      <div className="detalle-area__contenido detalle-area__ancho">
        {secciones.map(({ id, titulo, antes, figura, contenido }) => {
          const encabezado = <h2 id={`${id}-titulo`}>{titulo}</h2>
          return (
            <Fragment key={id}>
              {antes}
              <section id={id} className="detalle-area__apartado" tabIndex={-1} aria-labelledby={`${id}-titulo`}>
                {figura ? <div className="detalle-area__titulo-ilustrado">{encabezado}{figura}</div> : encabezado}
                <div>{contenido}</div>
              </section>
            </Fragment>
          )
        })}
      </div>
    </div>
  )
}
