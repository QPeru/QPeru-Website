import { Link } from 'react-router-dom'
import { WSP_COMUNIDAD, DISCORD_COMUNIDAD } from '../data/socialLinks'

// Página del área "Marketing". Usa el diseño de una columna de Relaciones
// Públicas (clases .rp-*, Equipo.css) con la paleta verde del área
// (.mk-pagina). Textos en t.areaMarketing (src/i18n/content.js).
//   Portada → Introducción → Objetivos → Integrantes → Invitación →
//   Preguntas frecuentes

// Portada: va dentro del encabezado sobre el vídeo, debajo del título.
// irA salta a la sección sin tocar el hash (si no, se perdería el área).
export function PortadaMarketing({ d, lema, irA }) {
  return (
    <div className="mk-portada">
      <p className="mk-lema">{lema}</p>
      <p className="mk-intro">{d.intro}</p>
      <div className="mk-ctas">
        <a className="btn area-btn area-btn--solido" href="#invitacion" onClick={(e) => irA(e, 'invitacion')}>
          {d.ctaUnete}
        </a>
        <a className="btn area-btn" href="#preguntas" onClick={(e) => irA(e, 'preguntas')}>
          {d.ctaPreguntas}
        </a>
      </div>
    </div>
  )
}

export default function AreaMarketing({ d, equipo }) {
  return (
    <>
      {/* Introducción: frase destacada | texto de apoyo */}
      <section className="area-seccion" id="introduccion">
        <h2 className="rp-h">{d.introTitulo}</h2>
        <div className="mk-intro-cols">
          <p className="mk-intro-frase">{d.introFrase}</p>
          <p className="mk-texto">{d.introTexto}</p>
        </div>
      </section>

      {/* Objetivos: rejilla de 3 con filete superior y número */}
      <section className="area-seccion" id="objetivos">
        <h2 className="rp-h">{d.objetivosTitulo}</h2>
        <ol className="rp-grid mk-objetivos">
          {d.objetivos.map((o, i) => (
            <li key={o.t}>
              <span className="mk-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3>{o.t}</h3>
              <p>{o.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Integrantes: tarjetas .person (foto · cargo · nombre · universidad) */}
      <section className="area-seccion" id="equipo-area">
        <h2 className="rp-h">{d.equipoTitulo}</h2>
        <div className="rp-people">
          {equipo.map((p) => (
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

      {/* Invitación: recuadro con perfiles y accesos */}
      <section className="area-seccion" id="invitacion">
        <div className="mk-invitacion">
          <h2 className="rp-h">{d.invitacionTitulo}</h2>
          <p className="mk-texto">{d.invitacionTexto}</p>
          <h3 className="mk-perfiles__titulo">{d.perfilesTitulo}</h3>
          <ul className="mk-perfiles">
            {d.perfiles.map((p) => <li key={p}>{p}</li>)}
          </ul>
          <div className="mk-ctas">
            <Link className="btn area-btn area-btn--solido" to="/solicitud">{d.postular}</Link>
            <a className="btn area-btn" href={WSP_COMUNIDAD} target="_blank" rel="noopener noreferrer">{d.whatsapp}</a>
            <a className="btn area-btn" href={DISCORD_COMUNIDAD} target="_blank" rel="noopener noreferrer">{d.discord}</a>
          </div>
        </div>
      </section>

      {/* Preguntas frecuentes: dos columnas + acordeón */}
      <section className="area-seccion rp-query" id="preguntas">
        <div>
          <h2 className="rp-h">{d.preguntasTitulo}</h2>
          <p>{d.preguntasTexto}</p>
        </div>
        <div className="rp-consultas">
          {d.preguntas.map((c) => (
            <details key={c.q}>
              <summary>{c.q}</summary>
              <p>{c.d}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
