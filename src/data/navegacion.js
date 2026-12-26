import { AREAS } from './team'
import { esHashInvestigacion } from './navegacionInvestigacion'

// Una sección enlazada conserva la portada y el submenú de su área.
export function areaPorHash(hash) {
  const ancla = esHashInvestigacion(hash) ? '#area-investigacion' : hash
  return AREAS.find(({ id }) => ancla === `#area-${id}` || ancla.startsWith(`#area-${id}-`))
}

export const articulosTitulo = { es: 'Artículos', en: 'Articles', qu: 'Qillqasqakuna' }

export const navegacion = [
  {
    key: 'acercaDe',
    href: '/acerca-de',
    children: [
      { href: '/mision', es: 'Misión y Visión', en: 'Mission and Vision', qu: 'Rurayninchik, aypananchik' },
      { href: '/reglamento', es: 'Reglamentos y Políticas', en: 'Regulations and Policies', qu: 'Kamachikuykuna' },
    ],
  },
  {
    key: 'eventos',
    href: '/eventos',
    children: [
      { href: '/eventos', es: 'Eventos Anteriores', en: 'Past events', qu: 'Ñawpaq huñunakuykuna' },
      { href: '/proximos-eventos', es: 'Próximos Eventos', en: 'Upcoming events', qu: 'Hamuq huñunakuykuna' },
    ],
  },
  {
    key: 'publicaciones',
    children: [
      { href: '/noticias', es: 'Noticias', en: 'News', qu: 'Musuq willakuykuna' },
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
