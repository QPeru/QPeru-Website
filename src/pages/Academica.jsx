import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { textosAcademica } from '../data/academica'
import { socialLinks } from '../data/socialLinks'
import DetalleArea, { Ancla, EquipoArea, Flecha, LineaArea } from '../components/DetalleArea'
import { cargosDeArea } from '../components/Miembrosequipo'
import './Academica.css'

const recursos = socialLinks.filter(({ id }) => id === 'youtube' || id === 'github')
const correo = socialLinks.find(({ id }) => id === 'email').href

export default function Academica({ area }) {
  const { lang } = useLanguage()
  const texto = textosAcademica[lang] || textosAcademica.es
  const lema = { es: area.lema, en: area.lemaEn, qu: area.lemaQu }[lang]
  const secciones = [
    {
      id: 'area-academica-rol', icono: 'rol', titulo: texto.rol,
      contenido: <>
        <div className="detalle-area__presentacion">
          <p>{lema}</p>
          <p>{texto.presentacion}</p>
        </div>
        <Ancla className="detalle-area__cta" id="area-academica-contacto">{texto.contacto}</Ancla>
      </>,
    },
    {
      id: 'area-academica-formacion', icono: 'formacion', titulo: texto.formacion,
      contenido: <ul className="detalle-area__lineas">
        {texto.lineas.map(([titulo, descripcion]) => (
          <LineaArea key={titulo} titulo={<span>{titulo}</span>}><p>{descripcion}</p></LineaArea>
        ))}
      </ul>,
    },
    {
      id: 'area-academica-metodo', icono: 'procesos', titulo: texto.metodo,
      contenido: <ol className="detalle-area__metodo">
        {texto.pasos.map((paso) => <li key={paso}>{paso}</li>)}
      </ol>,
    },
    {
      id: 'area-academica-talleres', icono: 'talleres', titulo: texto.talleres,
      contenido: <ul className="detalle-area__lista">
        <li><Link className="detalle-area__enlace" to="/noticias/computacion-cuantica-utec">{texto.utec}<Flecha /></Link></li>
        <li><Link className="detalle-area__enlace" to="/noticias/qiskit-fall-fest-tres-stages">{texto.festival}<Flecha /></Link></li>
      </ul>,
    },
    {
      id: 'area-academica-equipo', icono: 'equipo', titulo: texto.equipo,
      contenido: <EquipoArea area={area} idioma={lang} cargos={cargosDeArea(lang)} />,
    },
    {
      id: 'area-academica-recursos', icono: 'recursos', titulo: texto.recursos,
      contenido: <>
        <p>{texto.materiales}</p>
        <div className="detalle-area__enlaces">
          {recursos.map(({ id, href, label }) => (
            <a key={id} className="detalle-area__enlace" href={href} target="_blank" rel="noopener noreferrer">{label}<Flecha /></a>
          ))}
        </div>
      </>,
    },
    {
      id: 'area-academica-participa', icono: 'unete', titulo: texto.participa,
      contenido: <>
        <p>{texto.invitacion}</p>
        <Link className="detalle-area__enlace" to="/solicitud">{texto.unete}<Flecha /></Link>
      </>,
    },
    {
      id: 'area-academica-contacto', icono: 'contacto', titulo: texto.contacto,
      contenido: <>
        <p>{texto.consultas}</p>
        <a className="detalle-area__enlace" href={correo}>{correo.replace('mailto:', '')}</a>
      </>,
    },
  ]

  return <DetalleArea area={area} idioma={lang} etiqueta={texto.indice} secciones={secciones} />
}
