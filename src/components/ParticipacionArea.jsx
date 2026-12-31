import { correosArea, guiasPostulacion } from '../data/participacionAreas'
import { useConvocatoriaAbierta } from '../hooks/useConvocatoriaAbierta'
import BotonPostulacion from './BotonPostulacion'
import { EnlaceCorreo, LineaArea } from './DetalleArea'

const etiquetas = {
  es: {
    participa: 'Participa y colabora',
    contacto: 'Contacto',
    correoPendiente: 'Correo del área pendiente de confirmación.',
    director: 'Director',
    subdirector: 'Subdirector',
  },
  en: {
    participa: 'Get involved and collaborate',
    contacto: 'Contact',
    correoPendiente: 'The team email address is awaiting confirmation.',
    director: 'Director',
    subdirector: 'Deputy director',
  },
  qu: {
    participa: 'Kuska llamk’asunchik',
    contacto: 'Rimanakuy',
    correoPendiente: 'Kay t’aqap llika chaskinqa manaraqmi takyachisqachu.',
    director: 'Umalliq',
    subdirector: 'Umalliqpa yanapaynin',
  },
}

function Postulacion({ area, idioma, postula }) {
  const abierta = useConvocatoriaAbierta()
  return <BotonPostulacion area={area} idioma={idioma} abierta={abierta} postula={postula} />
}

function GuiaPostulacion({ area, idioma }) {
  const guia = guiasPostulacion[idioma]
  const detalle = guia.areas[area.id]
  if (!detalle) return null

  return <ul className="detalle-area__lineas detalle-area__guia" lang={idioma}>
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
        <Postulacion key={area.id} area={area} idioma={idioma} postula={postula} />
        <GuiaPostulacion area={area} idioma={idioma} />
      </>,
    },
    contacto: {
      id: `area-${area.id}-contacto`, icono: 'contacto', titulo: texto.contacto,
      contenido: <>{introduccion}<Correos area={area} texto={texto} asunto={asunto} /></>,
    },
  }
}
