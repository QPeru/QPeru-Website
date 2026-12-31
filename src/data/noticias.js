// ── Noticias del blog de QPerú (menú "Blog" → "Noticias") ─────────────
// Cada nota tiene su cuerpo en noticias/<slug>.js. Las entradas anteriores
// siguen en cuerposNoticias.js. Solo el buscador y el detalle los necesitan.
//
// Campos de cada entrada:
//   id         número único (no se repite; sirve de key de React)
//   slug       identificador corto en URL y clave de los párrafos
//   titulo     titular de la tarjeta
//   resumen    entradilla de la noticia
//   fecha      OPCIONAL: publicación en hora de Lima con huso explícito
//   fechaActividad  OPCIONAL: día de la actividad o de su cierre (AAAA-MM-DD)
//   orden      OPCIONAL: referencia para agrupar una nota sin día confirmado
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
// Marca los ejemplos con verificada: false para excluirlos de Inicio.

import valleSagrado from '../assets/noticias/valle-sagrado-pisac-1280.webp'
import valleMiniatura from '../assets/noticias/valle-sagrado-pisac-thumb.webp'
import { fotoQuantumCTF, fotosUTEC } from './galeria'
import { noticiasBrasil } from './noticiasBrasil.js'
import { quantumCTF } from './quantumCTF.js'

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
    fechaActividad: '2026-10-23', // https://qhack.ai/
    autor: 'Equipo QPerú',
    categoria: 'competencia',
    verificada: true,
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
      titulo: 'IBM Quantum CTF 2026, Piruwpi ñawpaq kuantika Capture the Flag atipanakuy',
      resumen: 'QPerúwan IEEE Computer Society PUCPwanmi IBM Quantum CTF 2026 nisqata wakichirqanku. Llikapi aswan allin qhipaq huñukunaqa Limapi, Open PUCPpi, tukukuq atipanakuyta rurarqanku.',
      autor: 'QPerúp llamk’aq huñun',
    },
    en: {
      titulo: 'IBM Quantum CTF 2026: The First Quantum Capture The Flag in Peru',
      resumen: 'QPerú and IEEE Computer Society PUCP organized IBM Quantum CTF 2026. The top teams from the online qualifiers met for the final at Open PUCP in Lima.',
      autor: 'QPerú team',
    },
    imagen: fotoQuantumCTF.src,
    foto: fotoQuantumCTF,
    titulo: 'IBM Quantum CTF 2026, el primer Capture the Flag cuántico del Perú',
    resumen: 'QPerú e IEEE Computer Society PUCP organizaron el IBM Quantum CTF 2026. Los equipos con mayor puntaje en la clasificación virtual disputaron la final en Open PUCP, Lima.',
    referencia: { texto: 'IBM Quantum CTF 2026', href: quantumCTF.programa },
    fechaActividad: quantumCTF.inicio,
    autor: 'Equipo QPerú',
    categoria: 'competencia'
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
    fechaActividad: '2026-10-23', // https://events.vtools.ieee.org/m/592975
    resumen: 'Fotos de la exposición y de los participantes reunidos en el auditorio de UTEC.',
    autor: 'Equipo QPerú',
    categoria: 'evento',
    enlace: { href: '/eventos#computacion-cuantica-utec' },
  }
]

export const rutaNoticia = (slug) => `/noticias/${encodeURIComponent(slug)}`

export function diaNoticia({ fechaActividad, fecha }) {
  return fechaActividad ?? fecha?.slice(0, 10)
}

const ordenFecha = noticia => noticia.orden ?? diaNoticia(noticia) ?? ''
export const NOTICIAS_ORDENADAS = [...NOTICIAS].sort((a, b) => ordenFecha(b).localeCompare(ordenFecha(a)))

export function localizarNoticia(noticia, idioma) {
  const traduccion = noticia[idioma]
  return { ...noticia, ...traduccion, idioma: traduccion ? idioma : 'es' }
}
