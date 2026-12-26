export const siteOrigin = 'https://www.qperu.net'
export const ogImage = `${siteOrigin}/imagenes/marca/og-image.jpg`

// Textos estáticos de la versión indexable en español. Las otras lenguas
// se seleccionan en la misma URL, por lo que comparten su canonical.
export const pages = {
  '/': ['QPerú | Comunidad de computación cuántica del Perú', 'Comunidad peruana abierta de computación cuántica. Conoce sus talleres, charlas, equipo y actividades en español, inglés y quechua.'],
  '/acerca-de': ['Acerca de QPerú', 'Conoce el origen de QPerú, sus colaboraciones y su trabajo para acercar la computación cuántica al Perú.'],
  '/mision': ['Misión, visión y valores', 'La misión, la visión y los valores de QPerú para promover el acceso al conocimiento y a la educación cuántica en el Perú.'],
  '/organizacion': ['Organización', 'Consulta cómo se organiza QPerú y conoce los departamentos que forman su comunidad de computación cuántica.'],
  '/sobre-nosotros': ['Equipo de trabajo', 'Conoce a los cofundadores, integrantes y coordinadores de las áreas que sostienen el trabajo de QPerú.'],
  '/eventos': ['Eventos anteriores', 'Explora las charlas, talleres y hackatones de QPerú, incluido el Qiskit Fall Fest. Consulta las fechas, detalles y fotografías.'],
  '/proximos-eventos': ['Próximos eventos', 'Consulta la agenda de próximas actividades de computación cuántica de QPerú y accede al archivo de eventos anteriores.'],
  '/noticias': ['Noticias', 'Lee las noticias de QPerú sobre eventos, convocatorias, alianzas y su comunidad de computación cuántica.'],
  '/articulos': ['Artículos', 'Explora publicaciones científicas de integrantes de QPerú sobre selección de variables con QUBO, clasificación de datos y detección temprana de ransomware.'],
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
    '/acerca-de': 'Ñuqaykumanta', '/mision': 'Rurayninchik, aypananchik, chaninninchikkuna ima',
    '/organizacion': 'Imayna huñunasqa kasqanchik', '/sobre-nosotros': 'Llamk’aq masikuna',
    '/eventos': 'Ñawpaq huñunakuykuna', '/proximos-eventos': 'Hamuq huñunakuykuna',
    '/noticias': 'Musuq willakuykuna', '/articulos': 'Qillqasqakuna', '/reglamento': 'Kamachikuykuna', '/solicitud': 'QPerúman huñukuy',
  },
}

export const normalizePath = (path) => path.replace(/\/+$/, '').toLowerCase() || '/'

export function pageMetadata(path, lang = 'es', copy, contenido) {
  const route = normalizePath(path)
  if (contenido) return {
    title: `${contenido.titulo} | QPerú`, description: contenido.resumen ?? contenido.descripcion, canonical: `${siteOrigin}${route}`,
  }
  const canonicalPath = route === '/actividades' ? '/eventos' : route
  const page = Object.hasOwn(pages, canonicalPath) ? pages[canonicalPath] : null
  const base = localized[lang]?.[canonicalPath] ?? page?.[0]
  const title = canonicalPath === '/' ? (lang === 'es' ? page[0] : copy?.meta.titulo)
    : base ? `${base} | QPerú` : 'QPerú'
  const description = lang === 'es' ? page?.[1] : copy?.meta.descripcion
  return { title, description, canonical: page ? `${siteOrigin}${canonicalPath}` : null }
}
