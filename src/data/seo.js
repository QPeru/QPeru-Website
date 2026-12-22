import { normalizePath, rutaAlterna, separarRuta, tieneIngles } from '../i18n/rutas.js'

export const siteOrigin = 'https://www.qperu.net'
export const ogImage = `${siteOrigin}/imagenes/marca/og-image.jpg`

// Textos estáticos de la versión indexable en español. Las secciones de
// src/i18n/rutas.js tienen además una URL inglesa (/en/...); en el resto, y
// para el quechua, las lenguas comparten la URL y el canonical español.
export const pages = {
  '/': ['QPerú | Comunidad de computación cuántica del Perú', 'Comunidad peruana abierta de computación cuántica. Conoce sus talleres, charlas, equipo y actividades en español, inglés y quechua.'],
  '/acerca-de': ['Acerca de QPerú', 'Conoce el origen de QPerú, sus colaboraciones y su trabajo para acercar la computación cuántica al Perú.'],
  '/mision': ['Misión, visión y valores', 'La misión, la visión y los valores de QPerú para promover el acceso al conocimiento y a la educación cuántica en el Perú.'],
  '/organizacion': ['Organización', 'Consulta cómo se organiza QPerú y conoce los departamentos que forman su comunidad de computación cuántica.'],
  '/sobre-nosotros': ['Equipo de trabajo', 'Conoce a los cofundadores, integrantes y coordinadores de las áreas que sostienen el trabajo de QPerú.'],
  '/eventos': ['Eventos anteriores', 'Explora las charlas, talleres y hackatones de QPerú, incluido el Qiskit Fall Fest. Consulta las fechas, detalles y fotografías.'],
  '/proximos-eventos': ['Próximos eventos', 'Consulta la agenda de próximas actividades de computación cuántica de QPerú y accede al archivo de eventos anteriores.'],
  '/noticias': ['Noticias', 'Lee las noticias de QPerú sobre eventos, convocatorias, alianzas y su comunidad de computación cuántica.'],
  '/articulos': ['Artículos', 'Consulta el espacio de artículos de QPerú y explora las noticias de la comunidad mientras se publican nuevos textos.'],
  '/reglamento': ['Reglamentos y políticas', 'Consulta el reglamento interno de QPerú, sus áreas de trabajo, responsabilidades y principios de participación.'],
  '/solicitud': ['Únete a QPerú', 'Conéctate con la comunidad de computación cuántica de QPerú en WhatsApp y Discord y conoce cómo participar.'],
}

const localized = {
  en: {
    '/acerca-de': 'About QPerú', '/mision': 'Mission, vision and values', '/organizacion': 'Organization',
    '/sobre-nosotros': 'Our team', '/eventos': 'Past events', '/proximos-eventos': 'Upcoming events',
    '/noticias': 'News', '/articulos': 'Articles', '/reglamento': 'Regulations and policies', '/solicitud': 'Join QPerú',
  },
  qu: {
    '/acerca-de': 'Ñuqanchikmanta', '/mision': 'Kamachiy, ñawpaq, yupaychaykuna', '/organizacion': 'Kamachiy',
    '/sobre-nosotros': 'Llamkakuna', '/eventos': 'Kanraq llamkanakuykuna', '/proximos-eventos': 'Qhipa llamkanakuykuna',
    '/noticias': 'Chaninchikuna', '/articulos': 'Qillqakuna', '/reglamento': 'Kamachiykuna política', '/solicitud': 'QPerúman ayninkuy',
  },
}

// Descripciones de las secciones con URL propia en inglés (src/i18n/rutas.js).
const descripcionesEn = {
  '/mision': 'The mission, vision and values that guide QPerú as it opens up quantum computing knowledge and education in Peru.',
  '/reglamento': 'Read QPerú’s internal regulations: its work areas, responsibilities and the principles for taking part.',
  '/proximos-eventos': 'See QPerú’s upcoming quantum computing activities and browse the archive of past events.',
  '/noticias': 'News from QPerú about events, open calls, partnerships and its quantum computing community.',
  '/sobre-nosotros': 'Meet the co-founders, members and area coordinators who keep QPerú running.',
  '/solicitud': 'Join QPerú’s quantum computing community on WhatsApp and Discord and find out how to take part.',
}

export { normalizePath }

/** URLs de las dos versiones de una sección con gemela inglesa, para hreflang. */
export function alternatesOf(base) {
  if (!tieneIngles(base)) return null
  return { es: `${siteOrigin}${base}`, en: `${siteOrigin}${rutaAlterna(base, 'en')}`, 'x-default': `${siteOrigin}${base}` }
}

// `path` puede llevar el prefijo /en; el quechua comparte la URL española.
export function pageMetadata(path, lang = 'es', copy, noticia) {
  const { base: route } = separarRuta(path)
  const canonicalPath = route === '/actividades' ? '/eventos' : route
  const alternates = alternatesOf(canonicalPath)
  const page = Object.hasOwn(pages, canonicalPath) ? pages[canonicalPath] : null
  const canonical = alternates ? alternates[lang === 'en' ? 'en' : 'es'] : page ? `${siteOrigin}${canonicalPath}` : null
  if (noticia) return { title: `${noticia.titulo} | QPerú`, description: noticia.resumen, canonical, alternates }
  const base = localized[lang]?.[canonicalPath] ?? page?.[0]
  const title = canonicalPath === '/' ? (lang === 'es' ? page[0] : copy?.meta.titulo)
    : base ? `${base} | QPerú` : 'QPerú'
  const description = lang === 'es' ? page?.[1] : (lang === 'en' && descripcionesEn[canonicalPath]) || copy?.meta.descripcion
  return { title, description, canonical: page ? canonical : null, alternates: page ? alternates : null }
}
