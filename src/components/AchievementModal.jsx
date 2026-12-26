import { useEffect, useId, useRef } from 'react'
import { Link, useLocation, useNavigationType } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import logo from '../assets/LOGO2 FINAL nav.svg'
import './AchievementModal.css'

const vistos = new Set()
const aviso = {
  es: {
    etiqueta: 'Reconocimiento internacional',
    organizador: 'Organizado por',
    equipo: 'Felicitaciones a',
    noticias: 'Ver en noticias',
    cerrar: 'Cerrar reconocimiento',
  },
  en: {
    etiqueta: 'International recognition',
    organizador: 'Organized by',
    equipo: 'Congratulations to',
    noticias: 'View in news',
    cerrar: 'Close recognition',
  },
  qu: {
    etiqueta: 'Tiqsi muyupi yupaychasqa',
    organizador: 'Wakichiq',
    equipo: '¡Allin rurasqaykichikmanta kusikuyku!',
    noticias: 'Musuq willakuyta ñawinchay',
    cerrar: 'Yupaychayta wichq’ay',
  },
}

const trazos = {
  mundo: 'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2c-5 5-5 15 0 20 5-5 5-15 0-20Z',
  personas: 'M15 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM3 21v-2a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v2M18 5a3 3 0 0 1 0 6m2 4a4 4 0 0 1 2 4v2',
  equipos: 'M12 3 3 7.5 12 12l9-4.5L12 3ZM3 12l9 4.5 9-4.5M3 16.5l9 4.5 9-4.5',
  rayo: 'm13 2-9 12h7l-1 8 10-12h-7l1-8Z',
}

function Icono({ nombre }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={trazos[nombre]} />
  </svg>
}

function Insignia() {
  const palma = 'M47 89C27 84 15 68 15 49c0-11 4-21 11-29M48 89c-8 1-14 1-18-4 7-2 12 0 18 4ZM35 83c-9-1-15-4-17-10 7 0 12 4 17 10ZM26 75c-8-3-13-8-14-15 7 3 11 8 14 15ZM19 63c-6-5-9-11-8-17 6 4 8 10 8 17ZM15 51c-4-6-4-13-1-19 4 6 4 12 1 19ZM18 38c-2-7-1-13 4-18 2 7 0 13-4 18ZM24 27c1-7 5-12 11-15-1 6-5 12-11 15Z'
  return (
    <div className="achievement-insignia" aria-hidden="true">
      <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d={palma} />
        <path d={palma} transform="translate(100 0) scale(-1 1)" />
        <path d="M35 58h30v24H35zM30 62h5m-5 7h5m-5 7h5m30-14h5m-5 7h5m-5 7h5M43 82v5m7-5v5m7-5v5M41 64h18v12H41z" />
      </svg>
      <div className="achievement-bloch">
        <div className="achievement-bloch__esfera">
          <span /><span /><span />
          <i />
        </div>
      </div>
    </div>
  )
}

export default function AchievementModal({ reconocimiento }) {
  const dialogo = useRef(null)
  const cierre = useRef(null)
  const tituloId = useId()
  const competenciaId = useId()
  const { lang: idioma } = useLanguage()
  const { key: visita, hash } = useLocation()
  const tipoNavegacion = useNavigationType()
  const copy = aviso[idioma]
  const { id, activo, equipo, ranking, anio, competencia, organizador, imagenes, integrantes,
    estadisticas, noticia } = { ...reconocimiento, ...reconocimiento[idioma] }

  useEffect(() => {
    if (!activo || hash) return
    const modal = dialogo.current
    const clave = `qperu:reconocimiento:${id}`
    const claveVisita = `${clave}:${visita}`
    const navegacion = performance.getEntriesByType('navigation')[0]
    const recargaInicio = navegacion?.type === 'reload' && new URL(navegacion.name).pathname === window.location.pathname
    const accesoInicio = tipoNavegacion === 'PUSH' || tipoNavegacion === 'REPLACE'
    let espera

    function yaVisto() {
      if (vistos.has(claveVisita)) return true
      if (recargaInicio || accesoInicio) return false
      try {
        return sessionStorage.getItem(clave) === '1'
      } catch {
        return false
      }
    }

    function abrir() {
      if (yaVisto() || !modal.isConnected) return
      modal.showModal()
      vistos.add(claveVisita)
      try {
        sessionStorage.setItem(clave, '1')
      } catch {
        // The in-memory record still covers navigation in this document.
      }
    }

    function programar() {
      if (!yaVisto()) espera = window.setTimeout(abrir, 1500)
    }

    if (recargaInicio) espera = window.setTimeout(abrir, 0)
    else if (document.readyState === 'complete') programar()
    else window.addEventListener('load', programar, { once: true })

    return () => {
      window.removeEventListener('load', programar)
      window.clearTimeout(espera)
      window.clearTimeout(cierre.current)
      if (modal.open) modal.close()
    }
  }, [activo, hash, id, tipoNavegacion, visita])

  function cerrar() {
    const modal = dialogo.current
    if (!modal.open || modal.hasAttribute('data-cerrando')) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      modal.close()
      return
    }
    modal.setAttribute('data-cerrando', '')
    cierre.current = window.setTimeout(() => modal.close(), 250)
  }

  if (!activo) return null

  return (
    <dialog ref={dialogo} className="achievement-modal" lang={idioma}
      aria-labelledby={tituloId} aria-describedby={competenciaId}
      onCancel={(event) => { event.preventDefault(); cerrar() }}
      onClose={(event) => event.currentTarget.removeAttribute('data-cerrando')}>
      <button className="achievement-cerrar" type="button" onClick={cerrar} aria-label={copy.cerrar}>
        <span aria-hidden="true">×</span>
      </button>
      <div className="achievement-panel">
        <div className="achievement-arte" aria-hidden="true">
          <img className="achievement-paisaje" src={imagenes.paisaje} alt="" decoding="async" />
          <img className="achievement-mascota" src={imagenes.mascota} alt="" decoding="async" />
          <div className="achievement-estrellas" />
        </div>
        <div className="achievement-esquinas" aria-hidden="true">
          <i /><i /><i /><i />
        </div>
        <header className="achievement-cabecera">
          <img className="achievement-logo" src={logo} alt="QPerú" />
          <p className="achievement-etiqueta">{copy.etiqueta} · {anio}</p>
          <Insignia />
          <p className="achievement-equipo">{equipo}</p>
          <h2 id={tituloId}>{ranking}</h2>
          <p className="achievement-competencia" id={competenciaId}>{competencia}</p>
          <p className="achievement-organizador">{copy.organizador} {organizador}</p>
        </header>
        <span className="achievement-chakana" aria-hidden="true"><i /></span>
        <dl className="achievement-estadisticas">
          {estadisticas.map(({ icono, valor, [idioma]: etiqueta }) => (
            <div key={icono}>
              <dt>{etiqueta}</dt>
              <dd><Icono nombre={icono} />{valor}</dd>
            </div>
          ))}
        </dl>
        <div className="achievement-creditos">
          <p>{copy.equipo}</p>
          <ul>
            {integrantes.map(({ nombre, url }) => (
              <li key={nombre}>{url ? <a href={url} target="_blank" rel="noopener noreferrer">{nombre}</a> : nombre}</li>
            ))}
          </ul>
        </div>
        <div className="achievement-acciones">
          <Link to={`/noticias?noticia=${encodeURIComponent(noticia)}`}>{copy.noticias}</Link>
        </div>
      </div>
    </dialog>
  )
}
