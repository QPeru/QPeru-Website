import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import SeasonMenu from '../seasons/SeasonMenu'
import { useTheme } from '../hooks/useTheme'
import { areaPorHash, navegacion } from '../data/navegacion'
import { normalizePath } from '../data/seo'
import logo from '../assets/LOGO2 FINAL nav.svg'
import logoClaro from '../assets/LOGO2 FINAL.svg'
import './Navbar.css'

const IDIOMAS = [{ id: 'es', corto: 'ES' }, { id: 'en', corto: 'EN' }, { id: 'qu', corto: 'QU' }]
const ESCRITORIO = '(min-width: 1181px) and (hover: hover)'

function grupoActivo(item, pathname) {
  return item.href?.split('#')[0] === pathname || item.children?.some((sub) => grupoActivo(sub, pathname))
}

export default function Navbar() {
  const [openKey, setOpenKey] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const [seasonMenu, setSeasonMenu] = useState(false)
  const hold = useRef(null)
  const held = useRef(false)
  const navRef = useRef(null)
  useEffect(() => () => clearTimeout(hold.current), [])
  const cierre = useRef(null)
  const enfocarMenu = useRef(null)
  const { pathname: rutaActual, hash, key: locationKey } = useLocation()
  const pathname = normalizePath(rutaActual)
  const { lang, setLang, t } = useLanguage()
  const { theme, toggleTheme } = useTheme()
  const hint = {
    es: 'Mantén pulsado o usa ↓ para elegir temporada',
    en: 'Hold or press ↓ for seasonal themes',
    qu: 'Raymip rikch’ayninta akllanaykipaq ñit’iylla utaq ↓ ñit’iy',
  }[lang]
  const nav = t.nav
  const idiomaActual = IDIOMAS.find((i) => i.id === lang) || IDIOMAS[0]
  const nombreIdioma = nav.idiomas[idiomaActual.id] || idiomaActual.corto
  const temaOscuro = theme !== 'light'

  const closeAll = useCallback(() => {
    clearTimeout(cierre.current)
    setOpenKey(null)
    setLangOpen(false)
    setMobileOpen(false)
  }, [])

  useEffect(() => { closeAll() }, [locationKey, closeAll])

  useEffect(() => {
    const cerrarFuera = (event) => {
      if (!navRef.current.contains(event.target)) closeAll()
    }
    const escritorio = matchMedia('(min-width: 1181px)')
    document.addEventListener('pointerdown', cerrarFuera)
    escritorio.addEventListener('change', closeAll)
    return () => {
      clearTimeout(cierre.current)
      document.removeEventListener('pointerdown', cerrarFuera)
      escritorio.removeEventListener('change', closeAll)
    }
  }, [closeAll])

  function enfocar(id, ultimo = false) {
    const opciones = document.getElementById(id)?.querySelectorAll('a, button')
    if (opciones?.length) opciones[ultimo ? opciones.length - 1 : 0].focus()
  }

  useLayoutEffect(() => {
    const pendiente = enfocarMenu.current
    if (!pendiente) return
    enfocarMenu.current = null
    enfocar(pendiente.id, pendiente.ultimo)
  }, [openKey, langOpen])

  function abrirConFlecha(event, key) {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    event.preventDefault()
    const id = key ? `nav-grupo-${key}` : 'nav-idiomas'
    const ultimo = event.key === 'ArrowUp'
    if (key ? openKey === key : langOpen) {
      enfocar(id, ultimo)
      return
    }
    clearTimeout(cierre.current)
    enfocarMenu.current = { id, ultimo }
    setOpenKey(key)
    setLangOpen(!key)
  }

  function alTeclear(event) {
    if (event.key === 'Escape') {
      let selector
      if (langOpen) {
        setLangOpen(false)
        selector = '.nav__lang-btn'
      } else if (openKey) {
        clearTimeout(cierre.current)
        selector = `[aria-controls="nav-grupo-${openKey}"]`
        setOpenKey(null)
      } else if (mobileOpen) {
        closeAll()
        selector = '.nav__toggle'
      }
      if (selector) {
        event.preventDefault()
        navRef.current.querySelector(selector)?.focus()
      }
      return
    }

    const menu = event.target.closest('.nav__dropdown, .nav__lang-menu')
    if (!menu || !['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return
    const opciones = [...menu.querySelectorAll('a, button')]
    const actual = opciones.indexOf(event.target)
    if (actual < 0) return
    event.preventDefault()
    let siguiente = (actual + (event.key === 'ArrowUp' ? -1 : 1) + opciones.length) % opciones.length
    if (event.key === 'Home') siguiente = 0
    if (event.key === 'End') siguiente = opciones.length - 1
    opciones[siguiente]?.focus()
  }

  function activarHover(event, item) {
    if (event.pointerType !== 'mouse' || !matchMedia(ESCRITORIO).matches) return
    clearTimeout(cierre.current)
    if (!langOpen && !event.currentTarget.parentElement.querySelector('.nav__dropdown:focus-within')) {
      setOpenKey(item.children ? item.key : null)
    }
  }

  function salirHover(event, key) {
    if (event.pointerType !== 'mouse' || !matchMedia(ESCRITORIO).matches) return
    const li = event.currentTarget
    clearTimeout(cierre.current)
    cierre.current = setTimeout(() => {
      if (!li.contains(document.activeElement)) setOpenKey((actual) => actual === key ? null : actual)
    }, 160)
  }

  function elegirIdioma(id) {
    setLang(id)
    setLangOpen(false)
    navRef.current.querySelector('.nav__lang-btn').focus()
  }

  const areaActiva = pathname === '/sobre-nosotros' && areaPorHash(hash)
  const hashActivo = areaActiva ? `#area-${areaActiva.id}` : hash
  function actual(href) {
    const [ruta, ancla] = href.split('#')
    return pathname === ruta && (ancla ? hashActivo === `#${ancla}` : !hashActivo) ? (ancla ? 'location' : 'page') : undefined
  }

  function links(items) {
    return items.map((sub, i) => (
      <li key={sub.href}>
        <Link to={sub.href} aria-current={actual(sub.href)} onClick={closeAll}>
          {sub[lang] || sub.es || `${nav.menu.subindice} ${i + 1}`}
          {sub.simbolo && <span className="nav__simbolo"> {sub.simbolo}</span>}
        </Link>
      </li>
    ))
  }

  return (
    <header className="nav" ref={navRef} onKeyDown={alTeclear} onBlur={(event) => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeAll()
    }}>
      <Link to="/" className="nav__logo" aria-label={nav.aria.inicio} onClick={closeAll}>
        {/* Ambos logos van en el HTML y el CSS muestra uno según el tema: así el
            HTML prerenderizado coincide con la hidratación en los dos temas */}
        <img src={logo} className="solo-oscuro" width="2000" height="636" alt="QPerú" />
        <img src={logoClaro} className="solo-claro" width="2000" height="636" alt="" />
      </Link>

      <div className="nav__actions">
        <div className={`nav__lang ${langOpen ? 'is-open' : ''}`}>
          <button
            type="button"
            className="nav__lang-btn"
            aria-controls="nav-idiomas"
            aria-expanded={langOpen}
            aria-label={`${nav.aria.idioma}: ${nombreIdioma}`}
            onClick={() => { setOpenKey(null); setLangOpen((v) => !v) }}
            onKeyDown={(event) => abrirConFlecha(event, null)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
              <circle cx="12" cy="12" r="9" />
              <path d="M3 12h18M12 3c2.4 2.5 3.6 5.5 3.6 9s-1.2 6.5-3.6 9c-2.4-2.5-3.6-5.5-3.6-9S9.6 5.5 12 3Z" />
            </svg>
            <span className="nav__lang-code">{idiomaActual.corto}</span>
            <span className="nav__lang-caret" aria-hidden="true" />
          </button>

          <ul id="nav-idiomas" className="nav__lang-menu" aria-label={nav.aria.elegirIdioma} inert={langOpen ? undefined : ''}>
            {IDIOMAS.map((idioma) => {
              const activo = idioma.id === lang
              return (
                <li key={idioma.id}>
                  <button
                    type="button"
                    aria-pressed={activo}
                    onClick={() => elegirIdioma(idioma.id)}
                  >
                    <span>{nav.idiomas[idioma.id] || idioma.corto}</span>
                    {activo && (
                      <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2">
                        <path d="m5 12.5 4.5 4.5L19 7" />
                      </svg>
                    )}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>

        {/* Cambio de tema (oscuro / claro): mismo estilo que el selector de idioma */}
        <button
          type="button"
          className="nav__theme-btn"
          aria-label={temaOscuro ? nav.aria.temaClaro : nav.aria.temaOscuro}
          title={`${temaOscuro ? nav.aria.temaClaro : nav.aria.temaOscuro} · ${hint}`}
          aria-description={hint}
          aria-keyshortcuts="ArrowDown"
          onKeyDown={event => {
            if (event.key === 'ArrowDown') {
              event.preventDefault()
              event.stopPropagation()
              setSeasonMenu(true)
            }
          }}
          onContextMenu={event => {
            event.preventDefault()
            clearTimeout(hold.current)
            setSeasonMenu(true)
          }}
          onPointerDown={() => {
            held.current = false
            hold.current = setTimeout(() => { held.current = true; setSeasonMenu(true) }, 550)
          }}
          onPointerLeave={() => clearTimeout(hold.current)}
          onPointerUp={() => clearTimeout(hold.current)}
          onPointerCancel={() => clearTimeout(hold.current)}
          onClick={event => { if (!event.detail || !held.current) toggleTheme() }}
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          >
            {/* sol: al estar en oscuro, el clic pasa a claro */}
            <g className="solo-oscuro">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2.5M12 19.5V22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M2 12h2.5M19.5 12H22M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77" />
            </g>
            {/* luna: al estar en claro, el clic pasa a oscuro */}
            <path className="solo-claro" d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
          </svg>
        </button>
      </div>

      <button type="button" className="nav__toggle" aria-label={mobileOpen ? nav.aria.cerrarMenu : nav.aria.abrirMenu} aria-controls="nav-principal"
        aria-expanded={mobileOpen} onClick={() => {
          clearTimeout(cierre.current)
          setOpenKey(null)
          setLangOpen(false)
          setMobileOpen((abierto) => !abierto)
        }}>
        <span /><span /><span />
      </button>

      <nav id="nav-principal" className={`nav__menu${mobileOpen ? ' is-open' : ''}`} aria-label={nav.aria.navegacion}>
        <ul className="nav__list">
          {navegacion.map((item) => {
            const isOpen = openKey === item.key
            const control = `nav-grupo-${item.key}`
            const label = nav.menu[item.key]
            return (
              <li key={item.key} className={`nav__item${isOpen ? ' is-open' : ''}${grupoActivo(item, pathname) ? ' is-active' : ''}`}
                onPointerEnter={(event) => activarHover(event, item)}
                onPointerLeave={(event) => salirHover(event, item.key)}
                onBlur={(event) => {
                  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
                    setOpenKey((actual) => actual === item.key ? null : actual)
                  }
                }}>
                <div className="nav__fila">
                  {item.href && <Link to={item.href} className="nav__link" aria-current={actual(item.href)}
                    onClick={closeAll} onKeyDown={item.children ? (event) => abrirConFlecha(event, item.key) : undefined}>{label}</Link>}
                  {item.children && <button type="button" className={item.href ? 'nav__disclosure' : 'nav__link nav__disclosure'}
                    aria-label={item.href ? `${isOpen ? nav.aria.cerrarMenu : nav.aria.abrirMenu} · ${label}` : undefined}
                    aria-expanded={isOpen} aria-controls={control}
                    onKeyDown={(event) => abrirConFlecha(event, item.key)}
                    onClick={() => {
                      clearTimeout(cierre.current)
                      setLangOpen(false)
                      setOpenKey(isOpen ? null : item.key)
                    }}>
                    {!item.href && label}
                  </button>}
                </div>
                {item.children && <ul className="nav__dropdown" id={control} inert={isOpen ? undefined : ''}>{links(item.children)}</ul>}
              </li>
            )
          })}
        </ul>
      </nav>
      {seasonMenu && <SeasonMenu lang={lang} close={() => setSeasonMenu(false)} />}
    </header>
  )
}
