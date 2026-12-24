import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { seccionesParticipacion } from '../components/ParticipacionArea'
import { useLanguage } from '../context/LanguageContext'
import { textosAcademica } from '../data/academica'
import { socialLinks } from '../data/socialLinks'
import DetalleArea, { EquipoArea, Flecha, LineaArea } from '../components/DetalleArea'
import { cargosDeArea } from '../components/Miembrosequipo'
import QuipuAcademico, { QuipuAbanico } from '../components/QuipuAcademico'
import { FiguraParacas, IlustracionParacas, MantoParacas, PaisajeParacas, VasijaParacas } from '../components/ArteParacas'
import './Academica.css'

const recursos = socialLinks.filter(({ id }) => id === 'youtube' || id === 'github')

export default function Academica({ area }) {
  const { lang } = useLanguage()
  const texto = textosAcademica[lang] || textosAcademica.es
  const lema = { es: area.lema, en: area.lemaEn, qu: area.lemaQu }[lang]
  // Un solo observador pausa los cordones fuera de pantalla y al ocultar la pestaña.
  useEffect(() => {
    const quipus = document.querySelectorAll('#area-academica .academica-quipu')
    if (!window.IntersectionObserver) {
      quipus.forEach(quipu => quipu.setAttribute('data-activo', ''))
      return
    }
    const visibles = new Set()
    const sincronizar = () => {
      for (const quipu of visibles) quipu.toggleAttribute('data-activo', !document.hidden)
    }
    const observador = new IntersectionObserver(entradas => {
      for (const { target, isIntersecting } of entradas) {
        if (isIntersecting) visibles.add(target)
        else {
          visibles.delete(target)
          target.removeAttribute('data-activo')
        }
      }
      sincronizar()
    })
    quipus.forEach(quipu => observador.observe(quipu))
    document.addEventListener('visibilitychange', sincronizar)
    return () => {
      observador.disconnect()
      document.removeEventListener('visibilitychange', sincronizar)
    }
  }, [])

  const { participa, contacto } = seccionesParticipacion(area, lang, {
    invitacion: <p>{texto.invitacion}</p>,
  })
  const secciones = [
    {
      id: 'area-academica-rol', icono: 'rol', titulo: texto.rol,
      figura: <PaisajeParacas />,
      contenido: <div className="detalle-area__presentacion">
        <p>{lema}</p>
        <p>{texto.presentacion}</p>
      </div>,
    },
    {
      id: 'area-academica-formacion', icono: 'formacion', titulo: texto.rutas,
      contenido: <>
        <QuipuAbanico />
        <ul className="detalle-area__lineas">
          {texto.lineas.map(([titulo, descripcion]) => (
            <LineaArea key={titulo} titulo={<span>{titulo}</span>}><p>{descripcion}</p></LineaArea>
          ))}
        </ul>
        <h3 id="area-academica-metodo" tabIndex={-1}>{texto.metodo}</h3>
        <ol className="detalle-area__metodo">
          {texto.pasos.map((paso) => <li key={paso}>{paso}</li>)}
        </ol>
      </>,
    },
    {
      id: 'area-academica-talleres', icono: 'talleres', titulo: texto.talleres,
      contenido: <ul className="detalle-area__lista">
        <li><Link className="detalle-area__enlace" to="/noticias/computacion-cuantica-utec">{texto.utec}<Flecha /></Link></li>
        <li><Link className="detalle-area__enlace" to="/noticias/qiskit-fall-fest-tres-stages">{texto.festival}<Flecha /></Link></li>
      </ul>,
    },
    {
      id: 'area-academica-recursos', icono: 'recursos', titulo: texto.recursos,
      figura: <IlustracionParacas />,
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
      id: 'area-academica-proyectos', icono: 'procesos', titulo: texto.proyectos,
      antes: <QuipuAcademico breve />,
      contenido: <p>{texto.idea}</p>,
    },
    {
      id: 'area-academica-inclusion', icono: 'unete', titulo: texto.inclusion,
      figura: <FiguraParacas />,
      contenido: <p>{texto.acceso}</p>,
    },
    {
      id: 'area-academica-equipo', icono: 'equipo', titulo: texto.equipo,
      contenido: <EquipoArea area={area} idioma={lang} cargos={cargosDeArea(lang)} />,
    },
    { ...participa, antes: <QuipuAcademico breve />, figura: <MantoParacas /> },
    { ...contacto, titulo: texto.contacto },
  ]

  return <DetalleArea area={area} idioma={lang} etiqueta={texto.indice} secciones={secciones}
    emblema={<VasijaParacas />} ornamento={<QuipuAcademico />} />
}
