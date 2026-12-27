// ── Noticias del blog de QPerú (menú "Blog" → "Noticias") ─────────────
// Cada nota tiene su cuerpo en noticias/<slug>.js. Las entradas anteriores
// siguen en cuerposNoticias.js. Solo el buscador y el detalle los necesitan.
//
// Campos de cada entrada:
//   id         número único (no se repite; sirve de key de React)
//   slug       identificador corto en URL y clave de los párrafos
//   titulo     titular de la tarjeta
//   resumen    entradilla de la noticia
//   fecha      OPCIONAL: ISO con huso explícito; se ordena y formatea sola
//   autor      firma de la noticia
//   categoria  clave de CATEGORIAS (la etiqueta traducida vive en i18n)
//   enlace     OPCIONAL: { href, etiqueta } para consultar una fuente o página relacionada
//   fuentes    OPCIONAL: [{ href, etiqueta }] con etiquetas por idioma
//   imagen     OPCIONAL: URL de portada o 'fachada' para la ilustración de QPerú
//   portada    OPCIONAL: imagen específica para la tarjeta del listado
//
// El orden en el array NO importa: la página ordena por fecha, de más
// nueva a más vieja.
//
// Algunas entradas anteriores son ejemplos. Solo las marcadas como
// verificadas se consideran para destacar en Inicio.

import campusPUCP from '../assets/noticias/campus-pucp-1280.webp'
import valleSagrado from '../assets/noticias/valle-sagrado-pisac-1280.webp'
import campusMiniatura from '../assets/noticias/campus-pucp-thumb.webp'
import valleMiniatura from '../assets/noticias/valle-sagrado-pisac-thumb.webp'
import { fotoQuantumCTF, fotosUTEC } from './galeria'
import { noticiasBrasil } from './noticiasBrasil.js'

export const CATEGORIAS = ['evento', 'competencia', 'convocatoria', 'comunidad', 'alianza']

// REVISAR: traducciones en quechua sureño unificado.
export const NOTICIAS = [
  ...noticiasBrasil,
  {
    id: 7,
    slug: 'qoders-qhack-2026',
    qu: {
      titulo: 'Qodersqa QHack 2026 nisqapi 70 aswan allin huñukunamanta hukninmi',
      resumen: 'Xanadup wakichisqan kuantika kumputasyunpaq código qillqay atipanakuyqa tiqsi muyuntinmantam huñukunata huñurqan. Chaypim QPerúqa ñawpaqman lluqsirqan.',
      autor: 'QPerúp llamk’aq huñun',
    },
    titulo: 'Qoders, entre los 70 mejores equipos del QHack 2026',
    resumen: 'Un logro para QPerú en el campeonato mundial de programación cuántica organizado por Xanadu.',
    en: {
      titulo: 'Qoders places in the global top 70 at QHack 2026',
      resumen: 'A milestone for QPerú at Xanadu’s global quantum coding championship.',
      autor: 'QPerú team',
    },
    fecha: '2026-12-11T14:04:12-05:00',
    autor: 'Equipo QPerú',
    categoria: 'competencia',
    verificada: true,
    destacadaEnInicio: true,
    imagen: '/imagenes/noticias/qhack-2026/qoders.webp',
    portada: '/imagenes/noticias/qhack-2026/qhack_logo-1200.webp',
    portadaCompacta: '/imagenes/noticias/qhack-2026/qhack_logo-640.webp',
    foto: {
      id: 'qoders-qhack-2026-certificado',
      src: '/imagenes/noticias/qhack-2026/qoders.webp',
      miniatura: '/imagenes/noticias/qhack-2026/qoders-miniatura.webp',
      width: 800,
      height: 618,
      alt: { es: 'Certificado de QHack 2026 otorgado a Renzo Cienfuegos.', en: 'QHack 2026 certificate awarded to Renzo Cienfuegos.', qu: 'Renzo Cienfuegosman QHack 2026 nisqapi qusqa sullullchasqa qillqasqa.' },
      titulo: { es: 'Certificado de QHack 2026 compartido por Renzo Cienfuegos en LinkedIn.', en: 'QHack 2026 certificate shared by Renzo Cienfuegos on LinkedIn.', qu: 'QHack 2026 nisqamanta sullullchasqa qillqasqata Renzo Cienfuegosmi LinkedInpi riqsichirqan.' },
    },
    fuentes: [
      { href: 'https://www.pennylane.ai/blog/2026/12/qhack-2026-highlights', etiqueta: { es: 'Resultados oficiales', en: 'Official results', qu: 'Wakichiqkunap riqsichisqan lluqsiyninkuna' } },
      { href: 'https://cloud.pennylane.ai/profiles/ob/certificates/permalink/5cfbbd9d-621a-42ff-8095-85a9822288b9', etiqueta: { es: 'Ver certificado', en: 'View certificate', qu: 'Sullullchasqa qillqasqata qhaway' } },
      { href: 'https://www.linkedin.com/feed/update/urn:li:activity:7537230777521049600/', etiqueta: { es: 'Publicación original en LinkedIn', en: 'Original LinkedIn post', qu: 'LinkedInpi ñawpaqta riqsichisqa qillqasqa' } },
    ],
  },
  {
    id: 1,
    slug: 'quantum-ctf-2026',
    qu: {
      titulo: 'QPerúqa Quantum CTF 2026 nisqapaq sutikunata chaskiyta qallarirqan',
      resumen: 'Kuantika amachaymanta Capture the Flag nisqaqa Pawqar Waray killapim kutimun. Huñukunapim criptografía poscuántica nisqamanta sasachakuykunata paskanku, chaskisqa yupaykunatapas chay pachallapi rikunku.',
      autor: 'QPerúp llamk’aq huñun',
    },
    imagen: fotoQuantumCTF?.src || '/imagenes/noticias/noticias-criostato.webp',
    foto: fotoQuantumCTF,
    titulo: 'QPerú abre inscripciones al Quantum CTF 2026',
    resumen:
      'El Capture the Flag de seguridad cuántica vuelve en marzo: retos de criptografía post-cuántica, equipos y puntaje en vivo.',
    fecha: '2026-03-02T10:00:00-05:00',
    autor: 'Equipo QPerú',
    categoria: 'competencia'
  },
  {
    id: 2,
    slug: 'convocatoria-voluntariado',
    qu: {
      titulo: '2026 watap kuska yachakuyninkunapaq yanapaqkunata maskhayku',
      resumen: 'Kuska yachakuykunata pusayta, llamk’anakunata wakichiyta utaq yachachina qillqasqakunata huk simiman tikrayta munaq runakunatam maskhayku. Manam yachaysapa kanaykichu.',
      autor: 'Ayllup pusaqninkuna',
    },
    imagen: 'fachada',
    titulo: 'Convocatoria: voluntariado para talleres 2026',
    resumen:
      'Buscamos personas que quieran facilitar talleres, ayudar en logística o traducir materiales. No hace falta ser experto.',
    fecha: '2026-01-15T09:00:00-05:00',
    autor: 'Coordinación de comunidad',
    categoria: 'convocatoria',
    enlace: { href: '/solicitud' }
  },
  {
    id: 3,
    slug: 'qiskit-fall-fest-tres-stages',
    qu: {
      titulo: 'Kayhinam Qiskit Fall Festpa kimsa rakinkuna karqan',
      resumen: 'IEEE Computer Society PUCP, Sociedad de Físicos de la PUCP ima yanapaptinku, huk pachallapi rimaykuna, kuska yachakuykuna, rikuchiykuna ima karqan.',
      autor: 'Huñunakuykunata wakichiq huñu',
    },
    imagen: '/imagenes/noticias/noticias-comunidad.webp',
    titulo: 'Así estuvo el Qiskit Fall Fest con sus 3 stages',
    resumen:
      'Charlas, talleres prácticos y demos en paralelo junto a IEEE Computer Society PUCP y la Sociedad de Físicos de la PUCP.',
    fecha: '2025-11-18T14:00:00-05:00',
    autor: 'Equipo de eventos',
    categoria: 'evento',
    enlace: { href: '/eventos' }
  },
  {
    id: 4,
    slug: 'comunidad-en-tres-idiomas',
    qu: {
      titulo: 'QPerú qichwa simipi. ¿Imaraykutaq siminchikpi ñiqichasqa yachayta riqsichinchik?',
      resumen: 'QPerúp urin qichwapi qillqasqankunaqa aylluman yaykuytam yanapan. Kay simipi ñiqichasqa yachaymanta, rurapayaymanta ima rimanapaqpas aswan achka kitita kichan.',
      autor: 'Qillqaq huñu',
      enlaceEtiqueta: 'Ministerio de Culturap qichwamanta raphin',
    },
    imagen: valleSagrado,
    foto: {
      id: 'valle-sagrado-pisac',
      src: valleSagrado,
      miniatura: valleMiniatura,
      width: 1280,
      height: 960,
      alt: { es: 'Montañas y campos del Valle Sagrado vistos desde el Templo del Sol de Písac.', qu: 'Valle Sagradop urqunkuna chakrankunawan, Písacpa Inti Wasinmanta qhawasqa.' },
      titulo: { es: 'Valle Sagrado, Písac, Cusco. Foto de Bcasterline, Wikimedia Commons.', qu: 'Valle Sagrado, Písac, Cusco. Bcasterlinep foton, Wikimedia Commons.' },
    },
    titulo: 'QPerú en quechua: por qué importa acercar la ciencia en nuestra lengua',
    resumen:
      'La versión en quechua sureño de QPerú facilita el acceso a la comunidad y abre más espacio para hablar de ciencia y tecnología en esta lengua.',
    fecha: '2025-10-02T11:00:00-05:00',
    autor: 'Equipo de contenidos',
    categoria: 'comunidad',
    enlace: {
      href: 'https://bdpi.cultura.gob.pe/lenguas/quechua',
      etiqueta: 'Fuente: ficha del quechua del Ministerio de Cultura',
    }
  },
  {
    id: 5,
    slug: 'alianza-pucp',
    qu: {
      titulo: 'Yachachiy mit’akunapaq PUCPwan musuq rimanakuy',
      resumen: 'Qullana yachay wasipi llapanpaq kichasqa yachachiy mit’akunata wakichinapaqmi rimanakuyta qillqarqayku. Yachay wasiqa kitikunata qunqa, k’uskiq huñunkunapas yanapanqaku.',
      autor: 'Huk huñukunawan rimanakuqkuna',
    },
    imagen: campusPUCP,
    foto: {
      id: 'campus-pucp',
      src: campusPUCP,
      miniatura: campusMiniatura,
      width: 1280,
      height: 960,
      posicion: 'center 76%',
      alt: { es: 'Vista elevada de los edificios y áreas verdes del campus de la PUCP.', qu: 'PUCPpa wasinkuna, qumir kitinkunapas hanaqmanta qhawasqa.' },
      titulo: { es: 'Campus de la PUCP, Lima.', qu: 'PUCP qullana yachay wasip kiti, Lima.' },
    },
    titulo: 'Nueva alianza con la PUCP para ciclos de formación',
    resumen:
      'Firmamos un acuerdo para organizar ciclos de formación abierta en campus, con sedes y apoyo de sus grupos de investigación.',
    fecha: '2025-09-10T16:00:00-05:00',
    autor: 'Relaciones institucionales',
    categoria: 'alianza'
  },
  {
    id: 6,
    slug: 'computacion-cuantica-utec',
    qu: {
      titulo: 'UTECpi kuantika kumputasyun',
      resumen: 'Rikuchiymanta fotokuna, UTECpa hatun huñunakuna wasinpi huñusqa runakunamantapas.',
      autor: 'QPerúp llamk’aq huñun',
    },
    imagen: fotosUTEC[0].src,
    fotos: fotosUTEC,
    titulo: 'Computación cuántica en UTEC',
    resumen: 'Fotos de la exposición y de los participantes reunidos en el auditorio de UTEC.',
    autor: 'Equipo QPerú',
    categoria: 'evento',
    enlace: { href: '/eventos#computacion-cuantica-utec' },
  }
]

export const rutaNoticia = (slug) => `/noticias/${encodeURIComponent(slug)}`

export function localizarNoticia(noticia, idioma) {
  const traduccion = noticia[idioma]
  return { ...noticia, ...traduccion, idioma: traduccion ? idioma : 'es' }
}
