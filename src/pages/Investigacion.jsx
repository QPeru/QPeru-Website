import { Fragment, lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { fotos } from '../data/fotos'
import { lineasInvestigacion, textosInvestigacion } from '../data/investigacion'
import { seccionesInvestigacion } from '../data/navegacionInvestigacion'
import { socialLinks } from '../data/socialLinks'
import { AREAS, PEOPLE, UNIVERSIDADES, UNIVERSIDADES_EN } from '../data/team'
import './Investigacion.css'

const area = AREAS.find(({ id }) => id === 'investigacion')
const equipo = [area.director, area.subdirector, ...(area.destacados || [])]
const correo = socialLinks.find(({ id }) => id === 'email').href
const Explorador = lazy(() => import('./ExploradorInvestigacion'))
const iconos = [
  'M20 11a8 8 0 1 1-7-7m3 7a4 4 0 1 1-4-3m0 4 8-8m-4 0h4v4',
  'm12 3 10 5-10 5L2 8l10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5',
  'M3 21h18M5 17v-4h3v4m3 0v-8h3v8m3 0V5h3v12M4 9l5-4 4 1 5-4',
  'M9 3h6m-5 0v8l-5 7a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-7V3M8 15h8m-5 3h.01m3-2h.01',
  'M15 21v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2m18 0v-2a4 4 0 0 0-3-4m-3-11a4 4 0 0 1 0 8M13 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  'm2 12 4-6 3 1m13 5-4-6-3 1m-6 2 2-2 3 0 5 5a2 2 0 0 1-2 3l-3-3m-9 0 6 6a2 2 0 0 0 3-1 2 2 0 0 0 3-2m-7 2 2-2m-5-1 2-2m1 6 2-2',
  'M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Zm-2 2 9 6 9-6',
]

const chacana = 'M35 4h30v15h16v16h15v30H81v16H65v15H35V81H19V65H4V35h15V19h16Z'

function Ancla({ id, className, children }) {
  const { hash } = useLocation()
  const destino = `#${id}`

  return <Link className={className} to={destino} onClick={(event) => {
    if (event.metaKey || event.altKey || event.ctrlKey || event.shiftKey) return
    if (hash === destino) {
      event.preventDefault()
      const apartado = document.getElementById(id)
      apartado.focus({ preventScroll: true })
      apartado.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    }
  }}>{children}</Link>
}

function Flecha() {
  return <svg width="23" height="20" viewBox="0 0 24 20" fill="none" aria-hidden="true">
    <path d="M3 10h17m-7-7 7 7-7 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
}

function Chacana({ className }) {
  return <svg className={className} viewBox="0 0 100 100" fill="none" aria-hidden="true">
    <path d={chacana} stroke="currentColor" strokeWidth="4.5" strokeLinejoin="round" />
    <circle cx="50" cy="50" r="11" stroke="currentColor" strokeWidth="4" />
  </svg>
}

function Atomo() {
  return <svg className="investigacion-atomo" viewBox="0 0 160 160" fill="none" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="1">
      {[0, 60, 120].map((giro) => <ellipse key={giro} cx="80" cy="80" rx="71" ry="23" transform={`rotate(${giro} 80 80)`} />)}
    </g>
    <g fill="#E21B36"><circle cx="30" cy="64" r="3.5" /><circle cx="121" cy="30" r="3.5" /><circle cx="112" cy="129" r="3" /></g>
    <circle cx="80" cy="80" r="4" fill="currentColor" />
  </svg>
}

function Composicion({ texto }) {
  function mover(event) {
    if (event.pointerType !== 'mouse' || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return
    const marco = event.currentTarget
    const { left, top, width, height } = marco.getBoundingClientRect()
    marco.style.setProperty('--foto-x', `${((event.clientX - left) / width - 0.5) * 8}px`)
    marco.style.setProperty('--foto-y', `${((event.clientY - top) / height - 0.5) * 8}px`)
  }

  return (
    <figure className="investigacion-figura">
      <div className="investigacion-composicion" onPointerMove={mover} onPointerLeave={({ currentTarget }) => {
        currentTarget.style.removeProperty('--foto-x')
        currentTarget.style.removeProperty('--foto-y')
      }}>
        <div className="investigacion-bandas" aria-hidden="true" />
        <div className="investigacion-fotos">
          <div className="investigacion-foto investigacion-foto--uros">
            <div data-parallax="image">
              <img src="/imagenes/investigacion/uros.webp" srcSet="/imagenes/investigacion/uros-640.webp 640w, /imagenes/investigacion/uros.webp 1350w" sizes="(max-width: 900px) 65vw, 34vw" width="1350" height="695" alt={texto.uros} fetchPriority="high" />
            </div>
          </div>
          <div className="investigacion-foto investigacion-foto--criostato">
            <div data-parallax="object">
              <img src="/imagenes/investigacion/criostato.webp" srcSet="/imagenes/investigacion/criostato-640.webp 640w, /imagenes/investigacion/criostato.webp 1120w" sizes="(max-width: 900px) 47vw, 25vw" width="1120" height="935" alt={texto.criostato} />
            </div>
          </div>
          <div className="investigacion-union" aria-hidden="true" />
        </div>
        <Atomo />
        <Chacana className="investigacion-chacana-lateral" />
      </div>
    </figure>
  )
}

function Indice({ idioma, etiqueta }) {
  return (
    <nav className="investigacion-indice investigacion-ancho" aria-label={etiqueta}>
      <ul>
        {seccionesInvestigacion.map(([id, es, en], index) => (
          <li key={id}>
            <Ancla id={id === 'areas-investigacion' ? 'explorador-investigacion' : id}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={iconos[index]} />
              </svg>
              <span>{idioma === 'en' ? en : es}</span>
            </Ancla>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function ExploradorDiferido({ idioma }) {
  const contenedor = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const observador = new IntersectionObserver(([entrada]) => {
      if (!entrada.isIntersecting) return
      setVisible(true)
      observador.disconnect()
    }, { rootMargin: '480px' })
    observador.observe(contenedor.current)
    return () => observador.disconnect()
  }, [])

  return <section id="explorador-investigacion" className="investigacion-explorador" ref={contenedor} tabIndex={-1}
    aria-label={idioma === 'en' ? 'Research explorer' : 'Explorador de Investigación'}>
    {visible && <Suspense fallback={null}><Explorador idioma={idioma} lineas={lineasInvestigacion} /></Suspense>}
  </section>
}

function Separador() {
  return <div className="investigacion-separador" aria-hidden="true">
    <svg viewBox="0 0 800 34" preserveAspectRatio="none">
      <defs>
        <linearGradient id="investigacion-oro">
          <stop stopColor="#E8AE58" stopOpacity="0" />
          <stop offset=".38" stopColor="#E8AE58" />
          <stop offset=".62" stopColor="#E8AE58" />
          <stop offset="1" stopColor="#E8AE58" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M0 17h354m92 0h354" stroke="url(#investigacion-oro)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
    <span className="investigacion-rombo" />
    <Chacana className="investigacion-chacana-separador" />
    <span className="investigacion-rombo" />
  </div>
}

function EquipoInvestigacion({ idioma, cargos }) {
  const universidades = idioma === 'en' ? UNIVERSIDADES_EN : UNIVERSIDADES
  return <ul className="investigacion-equipo">
    {equipo.map((id, index) => {
      const persona = PEOPLE[id]
      if (!persona) return null
      const { linkedin, orcid, scholar } = persona.cv || {}
      return <li key={id}>
        {fotos[id] && <img src={fotos[id]} width="120" height="136" alt="" loading="lazy" />}
        <div>
          <h3>{persona.nombre}</h3>
          {cargos[index] && <p className="investigacion-cargo">{cargos[index]}</p>}
          {persona.universidad && <p>{universidades[persona.universidad] || persona.universidad}</p>}
          <div className="investigacion-perfiles">
            {Object.entries({ LinkedIn: linkedin, ORCID: orcid, 'Google Scholar': scholar }).map(([nombre, url]) => (
              url && <a key={nombre} href={url} aria-label={`${nombre} · ${persona.nombre}`}>{nombre}</a>
            ))}
          </div>
        </div>
      </li>
    })}
  </ul>
}

export default function Investigacion() {
  const { lang } = useLanguage()
  const { hash } = useLocation()
  const idioma = lang === 'en' ? 'en' : 'es'
  const texto = textosInvestigacion[idioma]

  useEffect(() => {
    if (hash !== '#area-investigacion') {
      document.getElementById(hash.slice(1))?.focus({ preventScroll: true })
    }
  }, [hash])

  const apartados = {
    'nuestro-rol': <p>{texto.rol}</p>,
    'areas-investigacion': <>
      <p>{texto.agenda}</p>
      <ul className="investigacion-lineas">
        {lineasInvestigacion.map(({ id, nombre, [idioma]: temas }) => (
          <li key={id}>
            <details>
              <summary>
                <span lang="en">{nombre}</span>
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true"><path d="m4 7 6 6 6-6" /></svg>
              </summary>
              <div className="investigacion-linea-detalle">
                <ul>{temas.map((tema) => <li key={tema}>{tema}</li>)}</ul>
              </div>
            </details>
          </li>
        ))}
      </ul>
    </>,
    'proyectos-avances': <p>{texto.proyectos}</p>,
    'como-investigamos': <ol className="investigacion-metodo">{texto.metodo.map((paso) => <li key={paso}>{paso}</li>)}</ol>,
    'nuestro-equipo': <EquipoInvestigacion idioma={idioma} cargos={texto.cargos} />,
    'participa-colabora': <>
      <p>{texto.colabora}</p>
      <Link className="investigacion-enlace" to="/solicitud">{texto.unete}<Flecha /></Link>
    </>,
    contacto: <>
      <p>{texto.contacto}</p>
      <a className="investigacion-enlace" href={correo}>{correo.replace('mailto:', '')}</a>
      <div className="investigacion-reclutamiento">
        <h3>{texto.reclutamiento}</h3>
        <p>{texto.formularioPendiente}</p>
      </div>
    </>,
  }

  return (
    <div className="investigacion" id="area-investigacion" lang={idioma} style={{ '--area-color': area.color }}>
      <header className="investigacion-portada investigacion-ancho">
        <div className="investigacion-intro">
          <p className="investigacion-marca">QPerú Investigación <span aria-hidden="true">{area.simbolo}</span></p>
          <h1>{texto.titulo[0]}{' '}<span>{texto.titulo[1]}</span></h1>
          <div className="investigacion-presentacion">
            {texto.presentacion.map((parrafo) => <p key={parrafo}>{parrafo}</p>)}
          </div>
          <Ancla className="investigacion-cta" id="contacto">{texto.botonContacto}</Ancla>
        </div>
        <Composicion texto={texto} />
      </header>

      <Indice idioma={idioma} etiqueta={texto.indice} />
      <Separador />

      <div className="investigacion-contenido investigacion-ancho">
        {seccionesInvestigacion.map(([id, es, en]) => (
          <Fragment key={id}>
            {id === 'contacto' && <ExploradorDiferido idioma={idioma} />}
            <section id={id} className="investigacion-apartado" tabIndex={-1} aria-labelledby={`${id}-titulo`}>
              <h2 id={`${id}-titulo`}>{idioma === 'en' ? en : es}</h2>
              <div>{apartados[id]}</div>
            </section>
          </Fragment>
        ))}
      </div>
    </div>
  )
}
