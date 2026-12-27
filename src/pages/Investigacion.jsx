import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { seccionesParticipacion } from '../components/ParticipacionArea'
import { useLanguage } from '../context/LanguageContext'
import { lineasInvestigacion, textosInvestigacion } from '../data/investigacion'
import { publicaciones, sinPublicaciones } from '../data/publicaciones'
import { seccionesInvestigacion } from '../data/navegacionInvestigacion'
import { socialLinks } from '../data/socialLinks'
import DetalleArea, { EnlaceCorreo, EquipoArea, LineaArea } from '../components/DetalleArea'
import { CabezaChavin, GuardaChavin, PiezasChavin } from '../components/ArteChavin'
import './Investigacion.css'

const correo = socialLinks.find(({ id }) => id === 'email').href
const Explorador = lazy(() => import('./ExploradorInvestigacion'))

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
    aria-label={textosInvestigacion[idioma].explorador}>
    {visible && <Suspense fallback={null}><Explorador idioma={idioma} lineas={lineasInvestigacion} /></Suspense>}
  </section>
}

export default function Investigacion({ area }) {
  const { lang: idioma } = useLanguage()
  const texto = textosInvestigacion[idioma]

  const { participa } = seccionesParticipacion(area, idioma, {
    invitacion: <p>{texto.colabora}</p>,
  })

  const apartados = {
    'nuestro-rol': <div className="detalle-area__presentacion">
      {texto.presentacion.map((parrafo) => <p key={parrafo}>{parrafo}</p>)}
    </div>,
    'areas-investigacion': <>
      <p>{texto.agenda}</p>
      <ul className="detalle-area__lineas">
        {lineasInvestigacion.map(({ id, nombre, nombreQu, [idioma]: temas }) => (
          <LineaArea key={id} titulo={<span lang={idioma === 'qu' ? 'qu' : 'en'}>{idioma === 'qu' ? nombreQu : nombre}</span>}>
            <ul>{temas.map((tema) => <li key={tema}>{tema}</li>)}</ul>
          </LineaArea>
        ))}
      </ul>
    </>,
    'proyectos-avances': publicaciones.length === 0 ? <p>{sinPublicaciones[idioma]}</p> : <>
      <h3>{texto.proyectos}</h3>
      <ol className="investigacion-publicaciones">
        {publicaciones.map(({ title, metadata }) => (
          <li key={metadata.doi}>
            <p className="investigacion-publicacion-fuente">{metadata.year} · {metadata.shortVenue}</p>
            <h4 lang="en"><a href={metadata.url} target="_blank" rel="noopener noreferrer">{title}</a></h4>
            <p>{metadata.authors.join(', ')}</p>
            <a className="detalle-area__enlace" href={`https://doi.org/${metadata.doi}`} target="_blank" rel="noopener noreferrer">
              DOI {metadata.doi}
            </a>
          </li>
        ))}
      </ol>
    </>,
    'como-investigamos': <ol className="detalle-area__metodo">{texto.metodo.map((paso) => <li key={paso}>{paso}</li>)}</ol>,
    'nuestro-equipo': <EquipoArea area={area} idioma={idioma} cargos={texto.cargos} />,
    'participa-colabora': participa.contenido,
    contacto: <>
      <p>{texto.contacto}</p>
      <EnlaceCorreo href={correo} />
    </>,
  }

  const figuras = {
    'nuestro-rol': <PiezasChavin />,
    'areas-investigacion': <PiezasChavin individual />,
  }
  const secciones = seccionesInvestigacion.map(({ id, icono, [idioma]: titulo }) => ({
    id,
    titulo,
    icono,
    contenido: apartados[id],
    figura: figuras[id],
    destino: id === 'areas-investigacion' ? 'explorador-investigacion' : id,
    antes: id === 'contacto' && <ExploradorDiferido idioma={idioma} />,
  }))

  return <DetalleArea area={area} idioma={idioma} etiqueta={texto.indice} secciones={secciones}
    emblema={<CabezaChavin />} ornamento={<GuardaChavin />} />
}
