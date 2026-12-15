import { useEffect, useRef } from 'react'
import CampoEstelar from '../components/CampoEstelar'
import { useLanguage } from '../context/LanguageContext'
import { mascotas } from '../data/mascotas'
import { comunidadLinks } from '../data/socialLinks'
import waQr from '../assets/wa-qr.webp'
import './Solicitud.css'

const whatsapp = comunidadLinks.find(({ id }) => id === 'whatsapp')
const discord = comunidadLinks.find(({ id }) => id === 'discord')

const cultura = [
  { id: 'costa', mascota: 'pinguino', origen: '/imagenes/unete/unete-costa.webp', pueblos: 'Nazca · Mochica · Chimú · Paracas · Caral', nombre: 'Pingüino de QPerú', nombreEn: 'QPerú penguin' },
  { id: 'sierra', mascota: 'condor', origen: '/imagenes/unete/unete-sierra.webp', pueblos: 'Inca · Chavín · Wari · Tiahuanaco · Recuay', nombre: 'Cóndor de QPerú con poncho andino', nombreEn: 'QPerú condor in an Andean poncho' },
  { id: 'selva', mascota: 'oso', origen: '/imagenes/unete/unete-selva.webp', pueblos: 'Chachapoyas · Shipibo-Konibo · Asháninka · Awajún · Kukama Kukamiria', nombre: 'Oso de QPerú', nombreEn: 'QPerú bear' },
]

const mensajes = {
  es: {
    etiqueta: 'Únete a QPerú',
    titulo: ['Sé parte de la', 'comunidad', 'cuántica', 'del Perú'],
    regiones: ['Costa', 'Sierra', 'Selva'],
    beneficios: [
      ['Conecta', 'Con una comunidad apasionada.'],
      ['Aprende', 'En talleres, charlas y proyectos.'],
      ['Crea', 'Soluciones con tecnología cuántica.'],
      ['Impulsa', 'La ciencia desde nuestra identidad peruana.'],
    ],
  },
  en: {
    etiqueta: 'Join QPerú',
    titulo: ['Be part of', 'Peru’s', 'quantum', 'community'],
    descripcion: 'Connect, learn, and build the future of quantum computing, inspired by the diversity and heritage of our cultures.',
    regiones: ['Coast', 'Highlands', 'Rainforest'],
    beneficios: [
      ['Connect', 'With a passionate community.'],
      ['Learn', 'In workshops, talks, and projects.'],
      ['Create', 'Solutions with quantum technology.'],
      ['Advance', 'Science rooted in our Peruvian identity.'],
    ],
  },
  qu: {
    etiqueta: 'QPerúman ayninkuy',
    titulo: ['Piruwpa', 'kuantika', 'llaqtanman', 'ayninkuy'],
    descripcion: 'QPerú llaqtapi kuska yachasun, rurasun, kuantika yupayta wiñachisun.',
    regiones: ['Costa', 'Sierra', 'Selva'],
    beneficios: [
      ['Huñunakuy', 'Kuska yachakuq llaqtawan.'],
      ['Yachay', 'Tallerekuna, rimanakuykuna ima.'],
      ['Ruway', 'Kuantika teknuluhiyawan.'],
      ['Wiñachiy', 'Piruwpa yachayninta.'],
    ],
  },
}

const trazos = {
  costa: 'M3 18h18M5 14l3-5 3 5 3-7 5 7M17 6a2 2 0 1 0 4 0 2 2 0 0 0-4 0Z',
  sierra: 'm2 19 7-12 4 6 3-5 6 11H2Zm5-8 2 2 2-2m4 0 1 1 1-1',
  selva: 'M5 19c3-6 7-9 13-12M5 16C2 8 9 4 21 3c0 11-6 17-14 15',
  conecta: 'M3 20v-1.5A4.5 4.5 0 0 1 7.5 14h5A4.5 4.5 0 0 1 17 18.5V20M17 14a4 4 0 0 1 4 4v2M13.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Zm3-3a3 3 0 0 1 0 6',
  aprende: 'M5 17V5h14v12m-14 0-3 3h20l-3-3H5Zm5-9-2 2 2 2m4-4 2 2-2 2',
  crea: 'M12 16c-2-1-3-2-4-4l4-6c2-3 6-4 9-3 1 3 0 7-3 9l-6 4Zm-4-4-3 1-2 5 5-1m4-1-1 3-5 2 1-4m9-10a1.3 1.3 0 1 0 2 2 1.3 1.3 0 0 0-2-2Z',
  impulsa: 'M2 21h20M4 21v-5h16v5M6 16v-4h12v4M8 12V8h8v4m-6-4V4h4v4m-3 13v-3h2v3',
}

function Icono({ nombre, className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={trazos[nombre]} />
    </svg>
  )
}

function Orbita({ frontal = false }) {
  return (
    <svg className={`unete-orbita unete-orbita--${frontal ? 'frontal' : 'posterior'}`} viewBox="0 0 430 150" aria-hidden="true">
      <ellipse cx="215" cy="75" rx="203" ry="67" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <g transform="translate(215 75) scale(1 .33) translate(-215 -75)">
        <g className="unete-orbita-giro" fill="currentColor">
          <circle cx="418" cy="75" r="4" transform="translate(0 75) scale(1 3) translate(0 -75)" />
          <circle cx="12" cy="75" r="2.5" transform="translate(0 75) scale(1 3) translate(0 -75)" />
          <circle cx="215" cy="278" r="3.5" />
          <circle cx="215" cy="-128" r="2" />
        </g>
      </g>
    </svg>
  )
}

function MascotaRegional({ paisaje, lang }) {
  const esCondor = paisaje.mascota === 'condor'
  const imagen = esCondor
    ? { src: '/imagenes/mascotas/condor_capucha.png', width: 1122, height: 1402 }
    : mascotas.find(({ id }) => id === paisaje.mascota)

  return (
    <div className="unete-panel-figura">
      <div className={`unete-personaje unete-personaje--${paisaje.id}`}>
        <Orbita />
        <picture>
          {esCondor && <source srcSet="/imagenes/mascotas/condor_capucha.webp" type="image/webp" />}
          <img src={imagen.src} width={imagen.width} height={imagen.height}
            alt={lang === 'en' ? paisaje.nombreEn : paisaje.nombre} fetchPriority={esCondor ? 'high' : 'auto'} />
        </picture>
        <Orbita frontal />
      </div>
    </div>
  )
}

function Paisajes({ regiones, lang }) {
  return (
    <div className="unete-paisajes">
      <div className="unete-paneles">
        {cultura.map((paisaje, i) => (
          <figure className={`unete-panel unete-panel--${paisaje.id}`} key={paisaje.id} style={{ '--unete-orden': i }}>
            <div className="unete-panel-imagen" aria-hidden="true">
              <img src={paisaje.origen} alt="" decoding="async" fetchPriority={paisaje.id === 'sierra' ? 'high' : 'auto'} />
            </div>
            <figcaption>
              <Icono nombre={paisaje.id} />
              <strong>{regiones[i]}</strong>
              <span>{paisaje.pueblos}</span>
            </figcaption>
            <MascotaRegional paisaje={paisaje} lang={lang} />
          </figure>
        ))}
      </div>
      <a className="unete-credito" href="https://commons.wikimedia.org/wiki/File:80_-_Machu_Picchu_-_Juin_2009_-_edit.2.jpg" target="_blank" rel="noopener noreferrer" title="WebP · Wikimedia Commons">
        Machu Picchu · Martin St-Amant
      </a>
      <a className="unete-licencia" href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener noreferrer">
        CC BY-SA 3.0
      </a>
    </div>
  )
}

function Participantes({ t }) {
  const titulo = t.solicitud.title

  return (
    <section className="unete-participantes" id="participantes-qperu" tabIndex={-1}
      aria-labelledby={titulo ? 'unete-participantes-titulo' : undefined}
      aria-label={titulo ? undefined : `${t.contacto.whatsappTitulo} / ${t.contacto.discordTitulo}`}>
      {titulo && <h2 id="unete-participantes-titulo">{titulo}</h2>}
      <div className="unete-accesos">
        <a id="grupo-whatsapp" className="unete-acceso" href={whatsapp.href} target="_blank" rel="noopener noreferrer">
          <span className="unete-acceso-icono unete-acceso-icono--qr">
            <img src={waQr} alt="" width="120" height="120" />
          </span>
          <span><strong>{t.contacto.whatsappTitulo}</strong><small>{t.unete.qrSub}</small></span>
        </a>
        <a id="servidor-discord" className="unete-acceso" href={discord.href} target="_blank" rel="noopener noreferrer">
          <span className="unete-acceso-icono">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d={discord.path} fill="currentColor" /></svg>
          </span>
          <span><strong>{t.contacto.discordTitulo}</strong><small>{t.contacto.discordSub}</small></span>
        </a>
      </div>
    </section>
  )
}

function Beneficios({ mensajes }) {
  const lista = useRef(null)
  const iconos = ['conecta', 'aprende', 'crea', 'impulsa']

  useEffect(() => {
    const elemento = lista.current
    const observer = new IntersectionObserver(([entrada]) => {
      if (entrada.isIntersecting) {
        elemento.dataset.revelado = ''
        observer.disconnect()
      }
    }, { threshold: .18 })
    observer.observe(elemento)
    return () => observer.disconnect()
  }, [])

  return (
    <ul className="unete-beneficios" ref={lista}>
      {mensajes.map(([titulo, descripcion], i) => (
        <li key={iconos[i]} style={{ '--unete-orden': i }}>
          <Icono nombre={iconos[i]} />
          <h2>{titulo}</h2>
          <p>{descripcion}</p>
        </li>
      ))}
    </ul>
  )
}

function PatronAndino() {
  const banda = useRef(null)

  useEffect(() => {
    const elemento = banda.current
    let visible = false
    const actualizar = () => elemento.toggleAttribute('data-en-vista', visible && !document.hidden)
    const observer = new IntersectionObserver(([entrada]) => {
      visible = entrada.isIntersecting
      actualizar()
    })
    observer.observe(elemento)
    document.addEventListener('visibilitychange', actualizar)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', actualizar)
    }
  }, [])

  return (
    <div className="unete-cenefa" ref={banda} aria-hidden="true">
      <svg className="unete-patron" viewBox="0 0 3200 92" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="unete-tinte" x2="0" y2="1">
            <stop stopColor="#510e18" /><stop offset=".44" stopColor="#921528" /><stop offset="1" stopColor="#510e18" />
          </linearGradient>
          <linearGradient id="unete-relieve" x2="0" y2="1">
            <stop stopColor="var(--unete-intenso)" /><stop offset=".49" stopColor="var(--unete-rojo)" /><stop offset="1" stopColor="#981427" />
          </linearGradient>
          <linearGradient id="unete-hilo" x2="0" y2="1">
            <stop stopColor="#ffcf83" /><stop offset=".45" stopColor="#e8ae58" /><stop offset="1" stopColor="#b76837" />
          </linearGradient>
          <radialGradient id="unete-lumbre">
            <stop stopColor="#ffcf83" stopOpacity=".53" /><stop offset="1" stopColor="#ffcf83" stopOpacity="0" />
          </radialGradient>
          <pattern id="unete-trama" width="4" height="4" patternUnits="userSpaceOnUse">
            <path d="M0 .5h4m0 2H0" stroke="#0b080a" strokeOpacity=".25" />
            <circle cx="1" cy="1.5" r=".4" fill="#ffcf83" opacity=".45" />
            <circle cx="3" cy="3.5" r=".35" fill="#ffcf83" opacity=".28" />
          </pattern>
          <pattern id="unete-motivo" width="100" height="78" patternUnits="userSpaceOnUse">
            <path d="M0 0h26L0 26Zm100 0H74l26 26ZM0 78h26L0 52Zm100 0H74l26-26Z" fill="#510e18" />
            <path d="M0 4h18L0 22Zm100 0H82l18 18ZM0 74h18L0 56Zm100 0H82l18-18Z" fill="#e8ae58" opacity=".75" />
            <path d="M43 5h14v8h10v8h10v10h11v16H77v10H67v8H57v8H43v-8H33v-8H23V47H12V31h11V21h10v-8h10Z" fill="url(#unete-hilo)" />
            <path d="M45 10h10v8h10v8h10v9h9v8h-9v9H65v8H55v8H45v-8H35v-8H25v-9h-9v-8h9v-9h10v-8h10Z" fill="url(#unete-relieve)" />
            <path d="m50 22 17 17-17 17-17-17Z" fill="#510e18" />
            <path d="m50 30 9 9-9 9-9-9Z" fill="#e8ae58" />
            <path d="m0 32 7 7-7 7Zm100 0-7 7 7 7Z" fill="#ffcf83" />
          </pattern>
        </defs>
        <rect x="0" y="1" width="3200" height="90" fill="url(#unete-tinte)" />
        <rect className="unete-tejido" x="-100" y="7" width="3400" height="78" fill="url(#unete-motivo)" />
        <path d="M0 2h3200M0 90h3200" stroke="#e8ae58" strokeWidth="2" />
        <path d="M0 6h3200M0 86h3200" stroke="var(--unete-intenso)" strokeWidth="2" />
        <ellipse className="unete-chacana-luz" cx="1600" cy="46" rx="104" ry="45" fill="url(#unete-lumbre)" />
        <g transform="translate(1600 46)">
          <path d="M-16-42h32v10h12v12h13v10h12v20H41v10H28v12H16v10h-32V32h-12V20h-13V10h-12v-20h12v-10h13v-12h12Z" fill="#510e18" stroke="#e8ae58" strokeWidth="2" />
          <path d="M-12-35h24v10h12v11h12v10h10v8H36v10H24v11H12v10h-24V25h-12V14h-12V4h-10v-8h10v-10h12v-11h12Z" fill="#510e18" stroke="var(--unete-intenso)" strokeWidth="2" />
          <path d="M0-16 16 0 0 16-16 0Z" fill="url(#unete-hilo)" />
          <path d="M0-7 7 0 0 7-7 0Z" fill="#ffcf83" />
        </g>
        <rect width="3200" height="92" fill="url(#unete-trama)" />
      </svg>
    </div>
  )
}

export default function Solicitud() {
  const { lang, t } = useLanguage()
  const copy = mensajes[lang]
  const escena = useRef(null)
  const frame = useRef(0)

  useEffect(() => {
    const principal = escena.current
    let visible = false
    const actualizar = () => principal.toggleAttribute('data-en-vista', visible && !document.hidden)
    const observer = new IntersectionObserver(([entrada]) => {
      visible = entrada.isIntersecting
      actualizar()
    })
    observer.observe(principal)
    document.addEventListener('visibilitychange', actualizar)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', actualizar)
      cancelAnimationFrame(frame.current)
    }
  }, [])

  function mover(event) {
    if (event.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - left) / width - .5) * 18
    const y = ((event.clientY - top) / height - .5) * 12
    cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => {
      escena.current.style.setProperty('--unete-parallax-x', `${x}px`)
      escena.current.style.setProperty('--unete-parallax-y', `${y}px`)
    })
  }

  function centrar() {
    cancelAnimationFrame(frame.current)
    escena.current.style.removeProperty('--unete-parallax-x')
    escena.current.style.removeProperty('--unete-parallax-y')
  }

  return (
    <section className="unete-pagina" id="solicitud" aria-labelledby="unete-titulo" lang={lang}>
      <CampoEstelar className="unete-estrellas" />
      <div className="unete-principal" ref={escena} onPointerMove={mover} onPointerLeave={centrar}>
        <div className="unete-invitacion">
          <p className="unete-etiqueta">{copy.etiqueta}</p>
          <h1 id="unete-titulo">
            <span>{copy.titulo[0]}</span>{' '}
            <span className="unete-titulo-rojo">{copy.titulo[1]}</span>{' '}
            <span className="unete-titulo-ultima">{copy.titulo[2]} <em>{copy.titulo[3]}</em></span>
          </h1>
          <p className="unete-descripcion">{copy.descripcion}</p>
          <Participantes t={t} />
        </div>
        <Paisajes regiones={copy.regiones} lang={lang} />
      </div>
      <div className="unete-cierre">
        <Beneficios mensajes={copy.beneficios} />
        <PatronAndino />
      </div>
    </section>
  )
}
