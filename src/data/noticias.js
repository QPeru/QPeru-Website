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
// CONTENIDO DE EJEMPLO — textos de trabajo basados en los eventos ya
// publicados en src/data/eventos.js. Sustituir por noticias reales
// antes de dar la sección por buena.

import campusPUCP from '../assets/noticias/campus-pucp-1280.webp'
import valleSagrado from '../assets/noticias/valle-sagrado-pisac-1280.webp'
import campusMiniatura from '../assets/noticias/campus-pucp-thumb.webp'
import valleMiniatura from '../assets/noticias/valle-sagrado-pisac-thumb.webp'
import { fotoQuantumCTF, fotosUTEC } from './galeria'

export const CATEGORIAS = ['evento', 'competencia', 'convocatoria', 'comunidad', 'alianza']

// REVISAR: traducciones en quechua sureño unificado.
export const NOTICIAS = [
  {
    id: 7,
    slug: 'qoders-qhack-2026',
    titulo: 'Qoders, entre los 70 mejores equipos del QHack 2026',
    resumen: 'Un logro para QPerú en el campeonato mundial de programación cuántica organizado por Xanadu.',
    cuerpo: [
      'Qoders, el equipo de Renzo Cienfuegos, Kelvin Andrei Cahuana Condori y María Pareja, figuró en el tramo del puesto 61 al 70 de la clasificación oficial del QHack 2026.',
      'Durante ocho días, el campeonato reunió a 1.700 equipos y 3.580 personas inscritas de 113 países. El equipo fortaleció sus habilidades en programación cuántica, razonamiento matemático y resolución colaborativa de problemas.',
      'La experiencia también invita a seguir aprendiendo la ciencia que hay detrás del código en un momento en que la inteligencia artificial está cambiando el desarrollo de software cuántico.',
      'Felicitamos a Qoders y agradecemos a Xanadu, PennyLane y al equipo organizador del QHack por impulsar esta experiencia.',
    ],
    en: {
      titulo: 'Qoders places in the global top 70 at QHack 2026',
      resumen: 'A milestone for QPerú at Xanadu’s global quantum coding championship.',
      cuerpo: [
        'Qoders, a team made up of Renzo Cienfuegos, Kelvin Andrei Cahuana Condori, and María Pareja, appeared in the 61–70 band of the official QHack 2026 standings.',
        'Over eight days, the championship brought together 1,700 teams and 3,580 registrants from 113 countries. The team strengthened its skills in quantum programming, mathematical reasoning, and collaborative problem-solving.',
        'The experience also encouraged the team to keep learning the science behind the code as artificial intelligence reshapes quantum software development.',
        'Congratulations to Qoders, and thank you to Xanadu, PennyLane, and the QHack organizers for making this experience possible.',
      ],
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
      alt: { es: 'Certificado de QHack 2026 otorgado a Renzo Cienfuegos.', en: 'QHack 2026 certificate awarded to Renzo Cienfuegos.' },
      titulo: { es: 'Certificado de QHack 2026 compartido por Renzo Cienfuegos en LinkedIn.', en: 'QHack 2026 certificate shared by Renzo Cienfuegos on LinkedIn.' },
    },
    fuentes: [
      { href: 'https://www.pennylane.ai/blog/2026/12/qhack-2026-highlights', etiqueta: { es: 'Resultados oficiales', en: 'Official results' } },
      { href: 'https://cloud.pennylane.ai/profiles/ob/certificates/permalink/5cfbbd9d-621a-42ff-8095-85a9822288b9', etiqueta: { es: 'Ver certificado', en: 'View certificate' } },
      { href: 'https://www.linkedin.com/feed/update/urn:li:activity:7537230777521049600/', etiqueta: { es: 'Publicación original en LinkedIn', en: 'Original LinkedIn post' } },
    ],
  },
  {
    id: 1,
    slug: 'quantum-ctf-2026',
    en: {
      titulo: 'Registration opens for the QPerú Quantum CTF 2026',
      resumen: 'The quantum security Capture the Flag returns in March, with post-quantum cryptography challenges, team play and a live scoreboard.',
      cuerpo: [
        'The Quantum CTF is how we bring quantum security to people who already have a classical background. The challenges cover post-quantum cryptography and cryptographic agility, and they are solved in teams.',
        'This edition is played in person in Lima, with a live scoreboard throughout the day. You can sign up here or in our WhatsApp group.',
        'If you want to compete or help as a mentor, write to us and we’ll tell you how to get your team ready.',
      ],
      autor: 'QPerú team',
    },
    qu: {
      titulo: 'QPerú Quantum CTF 2026-man qillqachikunata kicharin',
      resumen: 'Kuantika amachaymanta Capture the Flag nisqa Marzupi kutimun. Huñukunapi criptografía poscuántica nisqamanta sasachakuykunata paskanku, chaskisqa yupaykunatapas chay pachallapi rikunku.',
      cuerpo: [
        'Quantum CTF nisqawan kuantika amachayta ñawpaq yachayniyuq runakunaman asuykachinchik. Huñukunapi criptografía poscuántica, agilidad criptográfica nisqakunamanta sasachakuykunata paskanku.',
        'Limapim kuska pukllanqaku. Pukllaypa tukukuyninkama chaskisqa yupaykunata chay pachallapi rikunqaku. Kaypi, WhatsApp huñunchikpipas qillqachikunqaku.',
        '¿Pukllayta utaq pusarispayki yanapayta munankichu? Qillqamuyku, huñuykita imayna wakichinaykipaq willasqaykiku.',
      ],
      autor: 'QPerúpa llamkakuna',
    },
    imagen: fotoQuantumCTF?.src || '/imagenes/noticias/noticias-criostato.webp',
    foto: fotoQuantumCTF,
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
    en: {
      titulo: 'Open call: volunteers for the 2026 workshops',
      resumen: 'We’re looking for people who want to lead workshops, help with logistics or translate materials. You don’t need to be an expert.',
      cuerpo: [
        'Volunteering is the way into the QPerú community: work alongside a facilitator, help with the day’s logistics, review exercises or translate materials into English and Quechua.',
        'You don’t need any previous experience in quantum computing, just a wish to share what you learn. We run a preparation session before each cycle.',
        'Leave your name and the area you’re interested in on the Join us page, and we’ll contact you when the next cohort starts.',
      ],
      autor: 'Community coordination',
    },
    qu: {
      titulo: '2026 watapa tallerkunanpaq yanapaqkunata maskayku',
      resumen: 'Tallerkunata pusayta, llamkanakunata wakichiyta utaq qillqakunata huk simiman tikrayta munaq runakunata maskayku. Yachaysapapas mana kanaykichu kan.',
      cuerpo: [
        'Yanapaspa QPerú llaqtaman yaykuyta atinki. Taller pusawan llamkay, chay punchawpa llamkanakunanta wakichiy, ruwanakunata qaway utaq qillqakunata Inglis simiman, Qhichwamanpas tikray.',
        'Manam ñawpaqta kuantika yupayta yachanaykichu. Yachakusqaykita qunakuyta munanaykillam. Sapa mit’a qallarinanpaq kuska wakichikuyku.',
        'Ayninkuy nisqapi sutiykita, munasqayki sinamita ima qillqay. Qipa huñu qallariptin qillqamusqaykiku.',
      ],
      autor: 'Llaqtapa kamachiqkuna',
    },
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
    en: {
      titulo: 'Recap: the Qiskit Fall Fest and its three stages',
      resumen: 'Talks, hands-on workshops and demos running side by side, together with IEEE Computer Society PUCP and the Sociedad de Físicos de la PUCP.',
      cuerpo: [
        'The Fall Fest brought more than a hundred people to PUCP for a full day, with three stages running in parallel: a track of talks, hands-on Qiskit workshops and a demo area.',
        'What set this edition apart was the joint work with IEEE Computer Society PUCP and the Sociedad de Físicos de la PUCP. Each group curated its own stage, and the schedules overlapped on purpose so there was always something to see.',
        'The workshop materials are published in our repository for anyone who wants to run them again at their own university.',
      ],
      autor: 'Events team',
    },
    qu: {
      titulo: 'Imayna karqan Qiskit Fall Festpa kimsa rakinkuna',
      resumen: 'IEEE Computer Society PUCP, Sociedad de Físicos de la PUCP ima yanapaptinku, huk pachallapi rimanakuykuna, tallerpi ruraykuna, rikuchiykuna ima karqan.',
      cuerpo: [
        'Fall Fest nisqa PUCP-pi pachakmanta aswan achka runakunata huk punchaw huntata huñurqan. Kimsa rakipim huk pachallapi rimanakuykuna, Qiskitwan tallerpi ruraykuna, huk kitipitaq rikuchiykuna karqan.',
        'Kay kutipi IEEE Computer Society PUCP, Sociedad de Físicos de la PUCP ima kuska llamkarqanku. Sapa huñum kikin rakinta wakichirqan. Huk pachallapi imaymana ruwanakuy karqan, sapankapaq imapas kananpaq.',
        'Tallerpa qillqankuna waqaychana llikanchikpi kachkan. Munaspaqa yachay wasiykipi yapamanta llamkachiy.',
      ],
      autor: 'Llamkanakuykunapa llamkakuna',
    },
    imagen: '/imagenes/noticias/noticias-comunidad.webp',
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
    en: {
      titulo: 'QPerú in Quechua: why it matters to bring science to our language',
      resumen: 'QPerú’s Southern Quechua version makes the community easier to reach and opens more room to talk about science and technology in this language.',
      cuerpo: [
        'The QPerú language selector lets you choose Qhichwa to browse the menu and read the community’s introduction in Southern Quechua. Several texts in this first version still need review by speakers of the language.',
        'The Ministry of Culture’s Database of Indigenous or Original Peoples records more than 3.8 million people who learned to speak in Quechua. Several varieties are spoken in Peru, including those of Southern Quechua. Recognizing that diversity helps us choose expressions that are clear to the people who use the site.',
        'For students and families who use Quechua, browsing in a familiar language can make the first contact with a scientific community easier and give them more confidence to explore, ask questions and take part. It also widens the spaces where Quechua is used to talk about current topics such as qubits and quantum computing.',
        'Translating technical terms means caring for both scientific accuracy and the natural flow of the language. If you speak Quechua, try the Qhichwa version and tell the community which expressions read well and which could be clearer.',
      ],
      autor: 'Content team',
      enlaceEtiqueta: 'Source: Ministry of Culture profile of the Quechua language',
    },
    qu: {
      titulo: 'QPerú Qhichwapi. Imarayku siminchikpi yachayta asuykachinchik',
      resumen: 'QPerúpa urin Qhichwapi qillqaynin llaqtaman yaykuyta yanapan. Kay simipi yachaymanta, tecnologíamanta ima rimayta mirachin.',
      cuerpo: [
        'QPerúpi Qhichwata akllayta atinki, ñankunata purinaykipaq, llaqtanchikmanta urin Qhichwapi ñawinchaykipaq. Kay ñawpaq qillqakunata Qhichwa rimaqkuna qawarinankuraq.',
        'Ministerio de Culturapa Base de Datos de Pueblos Indígenas u Originarios nisqanpi 3,8 millón runakunamanta aswan achka runakuna Qhichwata rimayta yachakusqanku qillqasqa kachkan. Piruwpim imaymana Qhichwa rimaykunata rimanku, chaykunamanta huknin urin Qhichwam. Chay rakikunata riqsiyqa runakuna hamutananpaq sut’i rimaykunata akllayta yanapan.',
        'Qhichwa rimaq yachakuqkunapas ayllukunapas riqsisqanku simipi aswan allinta yachay llaqtata riqsiyta atinku. Mana manchakuspa maskayta, tapuyta, yanapaytapas atinku. Chaywanmi Qhichwapi qubits nisqakunamanta, kuantika yupaymantapas rimana kiti miran.',
        'Yachay simikunata huk simiman tikraspanchik, yachaypa chiqap kayninta, siminchikpa allin rimaynintapas waqaychananchik. Qhichwata rimaspaqa kay Qhichwa qillqata qaway. Ima simita allinta hamutasqaykita, imakunata sut’inchananchikta ima llaqtaman willay.',
      ],
      autor: 'Qillqaq llamkakuna',
      enlaceEtiqueta: 'Maymanta: Ministerio de Culturapa Qhichwamanta rapin',
    },
    imagen: valleSagrado,
    foto: {
      id: 'valle-sagrado-pisac',
      src: valleSagrado,
      miniatura: valleMiniatura,
      width: 1280,
      height: 960,
      alt: { es: 'Montañas y campos del Valle Sagrado vistos desde el Templo del Sol de Písac.', en: 'Mountains and fields of the Sacred Valley seen from the Temple of the Sun at Písac.', qu: 'Valle Sagradopa urqunkuna chakraqninkunawan, Písacpa Inti Wasinmanta qawasqa.' },
      titulo: { es: 'Valle Sagrado, Písac, Cusco. Foto de Bcasterline, Wikimedia Commons.', en: 'Sacred Valley, Písac, Cusco. Photo by Bcasterline, Wikimedia Commons.', qu: 'Valle Sagrado, Písac, Cusco. Bcasterlinepa foton, Wikimedia Commons.' },
    },
    titulo: 'QPerú en quechua: por qué importa acercar la ciencia en nuestra lengua',
    resumen:
      'La versión en quechua sureño de QPerú facilita el acceso a la comunidad y abre más espacio para hablar de ciencia y tecnología en esta lengua.',
    cuerpo: [
      'El selector de idiomas de QPerú permite elegir Qhichwa para recorrer el menú y consultar la presentación de la comunidad en quechua sureño. Varios textos de esta primera versión todavía requieren revisión por hablantes de la lengua.',
      'La Base de Datos de Pueblos Indígenas u Originarios del Ministerio de Cultura registra más de 3,8 millones de personas que aprendieron a hablar en quechua. En el Perú se hablan distintas variedades, entre ellas las del quechua sureño. Reconocer esa diversidad ayuda a elegir expresiones que resulten claras para quienes usan el sitio.',
      'Para estudiantes y familias que usan el quechua, navegar en una lengua familiar puede facilitar el primer contacto con una comunidad científica y darles más confianza para explorar, preguntar y participar. También amplía los espacios donde el quechua se usa para conversar sobre temas contemporáneos, como los qubits y la computación cuántica.',
      'Traducir términos técnicos requiere cuidar tanto la precisión científica como la naturalidad de la lengua. Si hablas quechua, puedes probar la versión Qhichwa y compartir con la comunidad qué expresiones se entienden bien y cuáles convendría aclarar.'
    ],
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
    en: {
      titulo: 'New partnership with PUCP for training cycles',
      resumen: 'We signed an agreement to run open training cycles on campus, with venues and support from its research groups.',
      cuerpo: [
        'The agreement lets us use university spaces for the open cycles and brings its research groups on board as content partners.',
        'The first cycle is aimed at physics and computer science students, with sessions every two weeks and open materials.',
        'Confirmed venues and dates will be posted in the Upcoming events section.',
      ],
      autor: 'Institutional relations',
    },
    qu: {
      titulo: 'PUCPwan musuq ayninkuy, yachachiy mit’akunapaq',
      resumen: 'Yachay wasipi kichasqa yachachiy mit’akunata wakichinapaq rimanakuyta qillqarqayku. Yachay wasi kitikunata qunqa, yachay maskaq huñunkunapas yanapanqaku.',
      cuerpo: [
        'Kay rimanakuywan yachay wasipa kitinkunata kichasqa yachachiy mit’akunapaq llamkachiyta atiyku. Yachay maskaq huñunkunapas yachachina qillqakunawan yanapanqaku.',
        'Ñawpaq mit’a física, informática nisqakunata yachakuqkunapaqmi kanqa. Sapa iskay simanapi huñunakuy kanqa, yachakuna qillqakunapas kichasqa kanqa.',
        'Kitikunata, punchawkunatapas allinta yachaspa Qhipa llamkanakuykunapi willasqayku.',
      ],
      autor: 'Yachay wasikunawan rimanakuy',
    },
    imagen: campusPUCP,
    foto: {
      id: 'campus-pucp',
      src: campusPUCP,
      miniatura: campusMiniatura,
      width: 1280,
      height: 960,
      posicion: 'center 76%',
      alt: { es: 'Vista elevada de los edificios y áreas verdes del campus de la PUCP.', en: 'Elevated view of the buildings and green areas of the PUCP campus.', qu: 'PUCP yachay wasipa wasinkuna, qumir kitinkunapas hanaqmanta qawasqa.' },
      titulo: { es: 'Campus de la PUCP, Lima.', en: 'PUCP campus, Lima.', qu: 'PUCP yachay wasipa kiti, Lima.' },
    },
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
  },
  {
    id: 6,
    slug: 'computacion-cuantica-utec',
    en: {
      titulo: 'Quantum computing at UTEC',
      resumen: 'Photos from the presentation and of the participants gathered in UTEC’s auditorium.',
      autor: 'QPerú team',
    },
    qu: {
      titulo: 'UTECpi kuantika yupay',
      resumen: 'Rikuchiymanta fotokuna, UTECpa hatun huñunakuynin wasipi huñusqa runakunamantapas.',
      autor: 'QPerúpa llamkakuna',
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
