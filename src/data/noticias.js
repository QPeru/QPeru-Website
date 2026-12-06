// ── Noticias del blog de QPerú (menú "Blog" → "Noticias") ─────────────
// FUENTE ÚNICA de la sección: para modificar la página basta con editar
// este archivo (src/pages/Noticias.jsx solo la monta).
//
// Campos de cada entrada:
//   id         número único (no se repite; sirve de key de React)
//   slug       identificador corto en URL (aún sin página de detalle)
//   titulo     titular de la tarjeta
//   resumen    entradilla de la noticia
//   cuerpo     array de párrafos para el detalle
//   fecha      ISO con huso explícito; se ordena y formatea sola
//   autor      firma de la noticia
//   categoria  clave de CATEGORIAS (la etiqueta traducida vive en i18n)
//   enlace     OPCIONAL: { href } para salir a la noticia original
//   imagen     OPCIONAL: URL de portada o 'fachada' para la ilustración de QPerú
//
// El orden en el array NO importa: la página ordena por fecha, de más
// nueva a más vieja.
//
// CONTENIDO DE EJEMPLO — textos de trabajo basados en los eventos ya
// publicados en src/data/eventos.js. Sustituir por noticias reales
// antes de dar la sección por buena.

import charla from '../assets/charla-1/01.jpg'
import campus from '../assets/charla-1/02.webp'

export const CATEGORIAS = ['evento', 'competencia', 'convocatoria', 'comunidad', 'alianza']

export const NOTICIAS = [
  {
    id: 1,
    slug: 'quantum-ctf-2026',
    imagen: '/noticias-criostato.webp',
    titulo: 'QPerú abre inscripciones al Quantum CTF 2026',
    resumen:
      'El Capture the Flag de seguridad cuántica vuelve en marzo: retos de criptografía post-cuántica, equipos y puntaje en vivo.',
    cuerpo: [
      'El Quantum CTF es nuestra forma de acercar la seguridad cuántica a quienes ya tienen base clásica: los retos cubren criptografía post-cuántica y agilidad criptográfica, y se resuelven en equipos.',
      'La edición se juega en formato presencial en Lima, con puntaje en vivo durante toda la jornada. Las inscripciones se abren por este canal y también en nuestro grupo de WhatsApp.',
      'Si quieres participar o apoyar como mentor, escríbenos y te contamos cómo preparar el equipo.'
    ],
    fecha: '2026-03-02T10:00:00-05:00',
    autor: 'Equipo QPerú',
    categoria: 'competencia'
  },
  {
    id: 2,
    slug: 'convocatoria-voluntariado',
    imagen: 'fachada',
    titulo: 'Convocatoria: voluntariado para talleres 2026',
    resumen:
      'Buscamos personas que quieran facilitar talleres, ayudar en logística o traducir materiales. No hace falta ser experto.',
    cuerpo: [
      'El voluntariado de QPerú es la puerta de entrada a la comunidad: acompaña a un facilitador, ayuda con la logística del día, revisa ejercicios o traduce materiales al inglés y al quechua.',
      'No se pide experiencia previa en computación cuántica, sino ganas de compartir lo que se aprende. Damos una sesión de preparación antes de cada ciclo.',
      'Déjanos tu nombre y el área que te interesa en el formulario de Únete y te contactamos con la próxima cohorte.'
    ],
    fecha: '2026-01-15T09:00:00-05:00',
    autor: 'Coordinación de comunidad',
    categoria: 'convocatoria',
    enlace: { href: '/solicitud' }
  },
  {
    id: 3,
    slug: 'qiskit-fall-fest-tres-stages',
    imagen: '/noticias-comunidad.webp',
    titulo: 'Así estuvo el Qiskit Fall Fest con sus 3 stages',
    resumen:
      'Charlas, talleres prácticos y demos en paralelo junto a IEEE Computer Society PUCP y la Sociedad de Físicos de la PUCP.',
    cuerpo: [
      'El Fall Fest reunió a más de cien personas durante una jornada completa en la PUCP, con tres stages en paralelo: una línea de charlas, talleres prácticos con Qiskit y una zona de demos.',
      'La particularidad de esta edición fue el trabajo conjunto con IEEE Computer Society PUCP y la Sociedad de Físicos de la PUCP: cada grupo curó su propio stage y la programación se solapó a propósito para que siempre hubiera algo por ver.',
      'Los materiales de los talleres quedan publicados en nuestro repositorio para quien quiera repetirlos en su universidad.'
    ],
    fecha: '2025-11-18T14:00:00-05:00',
    autor: 'Equipo de eventos',
    categoria: 'evento',
    enlace: { href: '/eventos' }
  },
  {
    id: 4,
    slug: 'comunidad-en-tres-idiomas',
    imagen: charla,
    titulo: 'La comunidad, ahora en español, inglés y quechua',
    resumen:
      'Tradujimos la navegación y las páginas clave al quechua sureño unificado, con revisión de hablantes nativos en curso.',
    cuerpo: [
      'Creemos que el conocimiento cuántico no debería depender de un solo idioma. Por eso el sitio ya funciona en español, inglés y quechua sureño unificado, y seguimos ampliando los textos revisados por hablantes nativos.',
      'El borrador en quechua está marcado en el código con la etiqueta REVISAR: cada línea pendiente de revisión queda visible para que la comunidad pueda corregirla.',
      'Si hablas quechua y quieres revisar un bloque, únete al grupo y te asignamos la sección que prefieras.'
    ],
    fecha: '2025-10-02T11:00:00-05:00',
    autor: 'Equipo de contenidos',
    categoria: 'comunidad'
  },
  {
    id: 5,
    slug: 'alianza-pucp',
    imagen: campus,
    titulo: 'Nueva alianza con la PUCP para ciclos de formación',
    resumen:
      'Firmamos un acuerdo para organizar ciclos de formación abierta en campus, con sedes y apoyo de sus grupos de investigación.',
    cuerpo: [
      'El acuerdo nos permite usar espacios de la universidad para los ciclos abiertos y sumar a sus grupos de investigación como aliados de contenido.',
      'El primer ciclo estará orientado a estudiantes de física e informática, con sesiones quincenales y material abierto.',
      'Las sedes y fechas confirmadas se publicarán en la sección de Próximos Eventos.'
    ],
    fecha: '2025-09-10T16:00:00-05:00',
    autor: 'Relaciones institucionales',
    categoria: 'alianza'
  }
]
