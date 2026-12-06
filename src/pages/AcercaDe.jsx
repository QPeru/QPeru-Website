import { useReveal } from '../hooks/useReveal'
import { useLanguage } from '../context/LanguageContext'
import CampoEstelar from '../components/CampoEstelar'
import Colaboraciones from '../components/Colaboraciones'
import logo from '../assets/LOGO2 FINAL nav.svg'
import logoClaro from '../assets/LOGO2 FINAL.svg'
import './AcercaDe.css'

const nombres = {
  es: { vision: 'Visión', mision: 'Misión' },
  en: { vision: 'Vision', mision: 'Mission' },
  qu: { vision: 'Qhaway', mision: 'Kamachiy' },
}

export default function AcercaDe() {
  const descRef = useReveal()
  const propositoRef = useReveal()
  const { t, lang } = useLanguage()
  const a = t.acercaDe
  const { vision, mision } = t.sobreNosotros
  const nombre = nombres[lang] || nombres.es
  return (
    <div className="acerca-pagina">
      <CampoEstelar className="acerca-estrellas" conAtomos />
      <header className="acerca-cabecera acerca-ancho">
        <div className="acerca-presentacion">
          <h1 id="acerca-titulo">
            <span>{t.nav.menu.acercaDe}</span>
            <img className="acerca-marca-oscura" src={logo} width="2000" height="636" alt="QPerú" />
            <img className="acerca-marca-clara" src={logoClaro} width="2000" height="636" alt="QPerú" />
          </h1>
          <p>{a.intro}</p>
        </div>
        <div className="acerca-foto">
          <img src="/noticias-comunidad.webp" width="900" height="450" alt="" fetchPriority="high" />
        </div>
      </header>

      <section className="acerca-descripcion acerca-ancho reveal-group" id="descripcion" aria-labelledby="acerca-descripcion-titulo" ref={descRef}>
        <div>
          <h2 id="acerca-descripcion-titulo">{a.descripcion.title}</h2>
          <p className="acerca-destacado">{a.descripcion.lede}</p>
        </div>
        <div className="acerca-texto">
          {a.descripcion.parrafos.map((p) => <p key={p}>{p}</p>)}
        </div>
      </section>

      <div className="acerca-proposito acerca-ancho reveal-group" ref={propositoRef}>
        {Object.entries({ vision, mision }).map(([id, contenido]) => (
          <section className="acerca-panel" key={id} id={id} aria-labelledby={`acerca-${id}-titulo`}>
            <h2 id={`acerca-${id}-titulo`}>{nombre[id]}</h2>
            <p className="acerca-panel-titulo">{contenido.title1} {contenido.title2}</p>
            <p className="acerca-destacado">{contenido.lede}</p>
            <p>{contenido.texto}</p>
          </section>
        ))}
        <dl className="acerca-atributos" aria-labelledby="acerca-mision-titulo">
          {mision.facts.map(({ k, v }) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <Colaboraciones />
    </div>
  )
}
