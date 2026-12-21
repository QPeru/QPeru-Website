import { AREAS } from './team'
import { esHashInvestigacion } from './navegacionInvestigacion'

// Una sección enlazada conserva la portada y el submenú de su área.
export function areaPorHash(hash) {
  const ancla = esHashInvestigacion(hash) ? '#area-investigacion' : hash
  return AREAS.find(({ id }) => ancla === `#area-${id}` || ancla.startsWith(`#area-${id}-`))
}

export const articulosTitulo = { es: 'Artículos', en: 'Articles', qu: 'Qillqakuna' }

export const navegacion = [
  {
    key: 'acercaDe',
    href: '/acerca-de',
    children: [
      { href: '/mision', es: 'Misión y Visión', en: 'Mission and Vision', qu: 'Kamachiy ñawpaq' },
      { href: '/reglamento', es: 'Reglamentos y Políticas', en: 'Regulations and Policies', qu: 'Kamachiykuna política' },
    ],
  },
  {
    key: 'eventos',
    href: '/eventos',
    children: [
      { href: '/eventos', es: 'Eventos Anteriores', en: 'Past events', qu: 'Kanraq llamkanakuykuna' },
      { href: '/proximos-eventos', es: 'Próximos Eventos', en: 'Upcoming events', qu: 'Qhipa llamkanakuykuna' },
    ],
  },
  {
    key: 'publicaciones',
    children: [
      { href: '/noticias', es: 'Noticias', en: 'News', qu: 'Chaninchikuna' },
      { href: '/articulos', ...articulosTitulo },
    ],
  },
  {
    key: 'equipo',
    href: '/sobre-nosotros#equipo',
    children: AREAS.map((area) => ({
      href: `/sobre-nosotros#area-${area.id}`,
      es: area.nombre,
      en: area.nombreEn,
      qu: area.nombreQu,
      simbolo: area.simbolo,
    })),
  },
  { key: 'solicitud', href: '/solicitud' },
]
