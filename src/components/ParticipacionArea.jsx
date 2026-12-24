import { correosArea, formulariosArea, guiasPostulacion } from '../data/participacionAreas'
import { EnlaceCorreo, LineaArea } from './DetalleArea'

const etiquetas = {
  es: {
    participa: 'Participa y colabora',
    postular: area => `Postula a ${area.nombre}`,
    pendiente: 'Formulario de postulación pendiente.',
    contacto: 'Contacto',
    correoPendiente: 'Correo del área pendiente de confirmación.',
    director: 'Director',
    subdirector: 'Subdirector',
  },
  en: {
    participa: 'Get involved and collaborate',
    postular: area => `Apply to ${area.nombreEn}`,
    pendiente: 'Application form pending.',
    contacto: 'Contact',
    correoPendiente: 'The team email address is awaiting confirmation.',
    director: 'Director',
    subdirector: 'Deputy director',
  },
  qu: {
    participa: 'Kuska llamkasun',
    postular: area => `${area.nombreQu}man qillqakuy`,
    pendiente: 'Qillqakunaqa manaraqmi kanchu.',
    contacto: 'Rimanakuy',
    correoPendiente: 'Kay sinamipa correon manaraqmi takyachisqachu.',
    director: 'Kamachiq',
    subdirector: 'Kamachiq huk',
  },
}

function Postulacion({ area, texto }) {
  const formulario = formulariosArea[area.id]
  const clase = 'detalle-area__cta detalle-area__postular'
  const estado = `area-${area.id}-estado-postulacion`

  if (formulario) {
    return <a className={clase} href={formulario} target="_blank" rel="noopener noreferrer">
      {texto.postular(area)}
    </a>
  }

  return <>
    <button className={clase} type="button" disabled aria-describedby={estado}>{texto.postular(area)}</button>
    <p className="detalle-area__pendiente" id={estado}>{texto.pendiente}</p>
  </>
}

function GuiaPostulacion({ area, idioma }) {
  const lang = guiasPostulacion[idioma]?.areas[area.id] ? idioma : 'es'
  const guia = guiasPostulacion[lang]
  const detalle = guia.areas[area.id]
  if (!detalle) return null

  return <ul className="detalle-area__lineas detalle-area__guia" lang={lang}>
    <LineaArea titulo={<span>{guia.titulo}</span>}>
      <ol className="detalle-area__metodo">
        <li><strong>{guia.datos}.</strong> {guia.basicos}</li>
        <li><strong>{guia.perfil}.</strong> {detalle.perfil} {guia.horas}</li>
        <li><strong>{guia.interes}.</strong> {detalle.interes}</li>
      </ol>
    </LineaArea>
  </ul>
}

function Correos({ area, texto, asunto }) {
  const correos = correosArea[area.id]
  if (!correos) return <p className="detalle-area__pendiente">{texto.correoPendiente}</p>
  return <address className="detalle-area__correos">
    {Object.entries(correos).map(([cargo, direccion]) => (
      <p key={cargo}>
        {texto[cargo] && `${texto[cargo]}: `}
        <EnlaceCorreo href={`mailto:${direccion}`} asunto={asunto} />
      </p>
    ))}
  </address>
}

export function seccionesParticipacion(area, idioma, { invitacion, postula, introduccion, asunto } = {}) {
  const texto = etiquetas[idioma] || etiquetas.es
  return {
    participa: {
      id: `area-${area.id}-participa`, icono: 'colabora', titulo: texto.participa,
      contenido: <>
        {invitacion}
        {formulariosArea[area.id] && postula && <p>{postula}</p>}
        <Postulacion area={area} texto={texto} />
        <GuiaPostulacion area={area} idioma={idioma} />
      </>,
    },
    contacto: {
      id: `area-${area.id}-contacto`, icono: 'contacto', titulo: texto.contacto,
      contenido: <>{introduccion}<Correos area={area} texto={texto} asunto={asunto} /></>,
    },
  }
}
