import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useReveal } from '../hooks/useReveal'
import { useLanguage } from '../context/LanguageContext'
import { content } from '../i18n/content'
import { fotos } from '../data/fotos'
import { AREAS, PEOPLE, UNIVERSIDADES, UNIVERSIDADES_EN } from '../data/team'
import MiembrosEquipo from './Miembrosequipo'
import AreaMarketing, { PortadaMarketing } from './AreaMarketing'
import './Equipo.css'

// El hash identifica la vista de área incluso al navegar sin recargar.
function useAreaPorHash() {
  const { hash } = useLocation()

  if (!hash.startsWith('#area-')) return null
  const id = hash.slice('#area-'.length)
  return AREAS.find((a) => a.id === id) || null
}

// Título de sección formal: número dorado + título + filete (formato informe)
function Titulo({ n, children }) {
  return (
    <h2 className="area-h">
      <span className="area-h__num" aria-hidden="true">
        {String(n).padStart(2, '0')}
      </span>
      <span>{children}</span>
      <span className="area-h__linea" aria-hidden="true" />
    </h2>
  )
}

// Sección del equipo dentro de un área. Va en su propio componente (y el
// llamador le pasa key con el id del área) para que useReveal() se vuelva a
// ejecutar al cambiar de área: el ref debe apuntar al nodo nuevo, si no, la
// sección se quedaría en opacity:0 (.reveal-group sin .visto).
function EquipoArea({ n, titulo, area }) {
  const revealRef = useReveal()
  return (
    <section className="area-seccion" id="equipo-area">
      <div className="reveal-group" ref={revealRef}>
        {titulo && <Titulo n={n}>{titulo}</Titulo>}
        <MiembrosEquipo fotos={fotos} tema="oscuro" area={area} />
      </div>
    </section>
  )
}

export default function Equipo() {
  const { t, lang } = useLanguage()
  const eq = t.equipo
  const area = useAreaPorHash()
  const areaId = area ? area.id : null
  const [activa, setActiva] = useState('rol') // sección marcada en la tabla

  // Título del encabezado: el del área si vino de un subíndice, si no el
  // "Equipo de trabajo" de siempre. Cada departamento lleva su símbolo a
  // la derecha del nombre (λ, ∇, ∪, §, ∝, ⊗ → src/data/team.js).
  // En quechua se usa area.nombreQu (docs/quechua/glosario.md §4).
  const titulo = area
    ? (lang === 'qu' && area.nombreQu) ||
      (lang === 'en' ? area.nombreEn || area.nombre : area.nombre)
    : eq.title

  // Contenido de la página del área.
  // · "Relaciones Públicas" tiene estructura propia: cabecera con entradilla,
  //   qué hace el área, equipo y consultas → t.areaRelaciones.
  // · "Marketing" usa el mismo diseño de una columna con sus seis
  //   secciones (portada, introducción, objetivos, integrantes, invitación
  //   y preguntas frecuentes) → t.areaMarketing, AreaMarketing.jsx.
  // · "Operaciones y Logística" usa el modelo de 8 secciones.
  const esRP = areaId === 'relaciones'
  const esMK = areaId === 'marketing'
  const unaColumna = esRP || esMK
  const detalleRP = esRP ? t.areaRelaciones || content.es.areaRelaciones : null
  const detalleMK = esMK ? t.areaMarketing || content.es.areaMarketing : null
  const detalle =
    areaId === 'operaciones' ? t.areaOperaciones || content.es.areaOperaciones : null
  // ¿Hay página de área con contenido? (manda el padding y el color)
  const conDetalle = Boolean(detalleRP || detalleMK || detalle)
  // Clases de las páginas de una columna: .rp-pagina trae el diseño y
  // .mk-pagina cambia la paleta al verde de Marketing.
  const claseColumna = `${unaColumna ? ' rp-pagina' : ''}${esMK ? ' mk-pagina' : ''}`
  const lema = area && ((lang === 'qu' && area.lemaQu) || (lang === 'en' ? area.lemaEn : area.lema))

  // Personas para las tarjetas .person (Relaciones Públicas y Marketing):
  // dirección y subdirección del área, con su foto (fotos.js) y el nombre
  // completo de la universidad.
  const unis = lang === 'en' ? UNIVERSIDADES_EN : UNIVERSIDADES
  const roles = detalleRP || detalleMK
  const equipoAlFrente =
    roles && area
      ? [
          { id: area.director, rol: roles.rolDir },
          { id: area.subdirector, rol: roles.rolSub }
        ]
          .filter((p) => p.id && PEOPLE[p.id])
          .map((p) => ({
            id: p.id,
            rol: p.rol,
            nombre: PEOPLE[p.id].nombre,
            universidad: unis[PEOPLE[p.id].universidad] || PEOPLE[p.id].universidad,
            foto: fotos[p.id]
          }))
      : []

  // Secciones de la tabla de contenido: el MISMO orden que el cuerpo.
  // Relaciones Públicas NO lleva tabla de contenido → se queda vacía y
  // el observer de resaltado no hace nada.
  const secciones = useMemo(() => detalle
    ? [
        { id: 'rol', label: detalle.rolTitulo },
        { id: 'areas', label: detalle.areasTitulo },
        { id: 'como-trabajamos', label: detalle.comoTrabajamosTitulo },
        { id: 'logros', label: detalle.logrosTitulo },
        { id: 'equipo-area', label: detalle.equipoTitulo },
        { id: 'aliados', label: detalle.aliadosTitulo },
        { id: 'unete', label: detalle.uneteTitulo },
        { id: 'contacto', label: detalle.contactoTitulo }
      ]
    : [], [detalle])

  // Resalta la sección que se está leyendo (mismo efecto que la referencia).
  useEffect(() => {
    if (!secciones.length) return
    const els = secciones
      .map((s) => document.getElementById(s.id))
      .filter(Boolean)
    if (!els.length) return

    const obs = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((e) => {
          if (e.isIntersecting) setActiva(e.target.id)
        })
      },
      { rootMargin: '-25% 0px -65% 0px' }
    )
    els.forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [secciones])

  // Salto a la sección SIN tocar el hash (si no, se perdería el área).
  const irA = (e, id) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ block: 'start' })
    setActiva(id)
  }

  return (
    <>
      {/* 1. Encabezado sobre el video. "hero-blend" añade el fundido borroso
          y el degradado hacia el fondo sólido. Al elegir un área se le monta
          encima un fondeado con su color (--area-color). */}
      <section
        className={`section hero-blend${claseColumna}`}
        id="equipo"
        style={area ? { '--area-color': area.color, '--c': area.color } : undefined}
      >
        {area && <span className="area-wash" aria-hidden="true" />}
        <div className="container">
          {detalleMK && <p className="mk-kicker">{detalleMK.kicker}</p>}
          <h1>
            {titulo}
            {area && (
              <span className="tm-simbolo" aria-hidden="true">
                {area.simbolo}
              </span>
            )}
          </h1>
          {detalleMK && <PortadaMarketing d={detalleMK} lema={lema} irA={irA} />}
        </div>
      </section>

      {/* 2. Cuerpo: en Operaciones, índice lateral + secciones; en
          Relaciones Públicas, solo las secciones (una columna); sin área,
          la lista oficial completa de la jerarquía. */}
      <section
        className={`section section-humo ${conDetalle ? 'area-pagina' : 'equipo-lista'}${claseColumna}`}
        style={conDetalle ? { '--c': area.color } : undefined}
      >
        <div className={detalle ? 'container area-layout' : 'container'}>
          {/* ── Tabla de contenido (solo en Operaciones; Relaciones
              Públicas va sin ella, a una sola columna) ── */}
          {detalle && (
            <aside className="area-toc" aria-label={detalle.tocTitulo}>
              <div className="area-toc__inner">
                <span className="area-toc__linea" aria-hidden="true" />
                <p className="area-toc__titulo">{detalle.tocTitulo}</p>
                <ul>
                  {secciones.map((s, i) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                          className={activa === s.id ? 'is-active' : ''}
                          aria-current={activa === s.id ? 'location' : undefined}
                        onClick={(e) => irA(e, s.id)}
                      >
                        <span className="area-toc__num" aria-hidden="true">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span>{s.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          )}

          <div className={unaColumna ? 'area-main rp' : 'area-main'}>
            {/* ── Marketing: introducción · objetivos · integrantes ·
                invitación · preguntas frecuentes (la portada va arriba) ── */}
            {detalleMK && <AreaMarketing d={detalleMK} equipo={equipoAlFrente} />}

            {/* ── Relaciones Públicas: estructura Y diseño del archivo de
                referencia — 1. Qué hace el área · 2. Quiénes están al
                frente · 3. Consultas ── */}
            {esRP && (
              <>
                {/* Rejilla de 3 con filete superior en cada bloque */}
                <section className="area-seccion" id="funciones">
                  <h2 className="rp-h">{detalleRP.funcionesTitulo}</h2>
                  <div className="rp-grid">
                    {detalleRP.funciones.map((f) => (
                      <article key={f.t}>
                        <h3>{f.t}</h3>
                        <p>{f.d}</p>
                      </article>
                    ))}
                  </div>
                </section>

                {/* Tarjetas .person (foto · cargo · nombre · universidad)
                    con los datos de team.js y fotos.js */}
                <section className="area-seccion" id="equipo-area">
                  <h2 className="rp-h">{detalleRP.equipoTitulo}</h2>
                  <div className="rp-people">
                    {equipoAlFrente.map((p) => (
                      <article className="person" key={p.id}>
                        {p.foto && <img src={p.foto} alt="" loading="lazy" decoding="async" />}
                        <div>
                          <p className="role">{p.rol}</p>
                          <h3>{p.nombre}</h3>
                          <p>{p.universidad}</p>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>

                {/* Dos columnas: título + entradilla | acordeón de consultas */}
                <section className="area-seccion rp-query" id="consultas">
                  <div>
                    <h2 className="rp-h">{detalleRP.consultasTitulo}</h2>
                    <p>{detalleRP.consultasTexto}</p>
                  </div>
                  <div className="rp-consultas">
                    {detalleRP.consultas.map((c) => (
                      <details key={c.q}>
                        <summary>{c.q}</summary>
                        <p>{c.d}</p>
                      </details>
                    ))}
                  </div>
                </section>
              </>
            )}

            {/* 1. Nuestro rol */}
            {detalle && (
              <section className="area-seccion" id="rol">
                <Titulo n={1}>{detalle.rolTitulo}</Titulo>
                {/* bloque jerárquico: nivel 1 la frase, nivel 2 el apoyo */}
                <div className="area-rol">
                  <p className="area-rol__frase">{detalle.rol}</p>
                  <p className="area-rol__apoyo">{detalle.rolTexto}</p>
                </div>
              </section>
            )}

            {/* 2. Áreas de trabajo */}
            {detalle && (
              <section className="area-seccion" id="areas">
                <Titulo n={2}>{detalle.areasTitulo}</Titulo>
                <div className="area-detalle__grid">
                  {detalle.areas.map((a) => (
                    <article className="area-card" key={a.titulo}>
                      <h3>{a.titulo}</h3>
                      <p>{a.desc}</p>
                      {/* dato de impacto: si sigue en null, no se muestra */}
                      {a.dato && <span className="area-card__dato">{a.dato}</span>}
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* 3. Cómo trabajamos */}
            {detalle && (
              <section className="area-seccion" id="como-trabajamos">
                <Titulo n={3}>{detalle.comoTrabajamosTitulo}</Titulo>
                <p className="area-texto">{detalle.comoTrabajamos}</p>
              </section>
            )}

            {/* 4. Qué hemos logrado */}
            {detalle && (
              <section className="area-seccion" id="logros">
                <Titulo n={4}>{detalle.logrosTitulo}</Titulo>
                <ul className="area-lista">
                  {detalle.logros.map((l) => (
                    <li key={l.t}>
                      <h3>{l.t}</h3>
                      <p>{l.d}</p>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* 5. Nuestro equipo: las tarjetas que ya existen.
                En Relaciones Públicas esta sección va numerada como 02 y
                vive en la rama de arriba. */}
            {!unaColumna && (
              <EquipoArea
                key={areaId || 'lista'}
                n={5}
                titulo={detalle ? detalle.equipoTitulo : null}
                area={area}
              />
            )}

            {/* 6. Aliados y colaboradores */}
            {detalle && (
              <section className="area-seccion" id="aliados">
                <Titulo n={6}>{detalle.aliadosTitulo}</Titulo>
                <ul className="area-lista">
                  {detalle.aliados.map((al) => (
                    <li key={al.t}>
                      <h3>{al.t}</h3>
                      <p>{al.d}</p>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* 7. Únete al área */}
            {detalle && (
              <section className="area-seccion" id="unete">
                <Titulo n={7}>{detalle.uneteTitulo}</Titulo>
                <p className="area-unete__texto">{detalle.unete.texto}</p>
                <div className="area-unete__btns">
                  <Link className="btn area-btn area-btn--solido" to="/solicitud">
                    {detalle.unete.voluntariado}
                  </Link>
                  <Link className="btn area-btn" to="/solicitud">
                    {detalle.unete.colaboracion}
                  </Link>
                </div>
              </section>
            )}

            {/* 8. Contacto del área */}
            {detalle && (
              <section className="area-seccion" id="contacto">
                <Titulo n={8}>{detalle.contactoTitulo}</Titulo>
                <p className="area-texto">{detalle.contacto}</p>
              </section>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
