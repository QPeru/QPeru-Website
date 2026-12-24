import { EVENTOS } from './eventos'
import { NOTICIAS } from './noticias'
import { galeria } from './galeria'
import { nacionales, internacionales } from './colaboraciones'

const fallFest = EVENTOS.find((evento) => evento.slug === 'qiskit-fall-fest-3-stages')
const fotoFallFest = galeria.find((foto) => foto.id === 'qiskit-fases-grupal')

// Publicar impacto solo con un mapa validado, coordenadas comprobadas e indicadores con fuente.
// Forma esperada: { mapa, nodos: [{ id, x, y }], conexiones: [[id, id]], indicadores: [{ titulo, valor, fuente }] }
export const impactoConfirmado = null
export const colaboraciones = [...nacionales, ...internacionales]

// Artículos todavía no tiene entradas en la fuente de publicaciones del proyecto.
const articulosDestacados = []
export const noticiaDestacada = NOTICIAS.find((noticia) => noticia.destacadaEnInicio)

export function obtenerActualidad(ahora = Date.now()) {
  // El catálogo actual de Noticias está marcado como contenido de ejemplo.
  const noticia = NOTICIAS.filter((item) => item !== noticiaDestacada && item.verificada === true && Date.parse(item.fecha) <= ahora)
    .sort((a, b) => Date.parse(b.fecha) - Date.parse(a.fecha))[0]
  const articulo = articulosDestacados.find((item) => item.verificado === true && item.href)

  return [
    { fecha: fallFest?.fecha_inicio, lugar: fallFest?.lugar, ruta: '/eventos#qiskit-fall-fest-3-stages', imagen: fotoFallFest.miniatura, alt: fotoFallFest.alt },
    { tipo: 'noticia', registro: noticia, fecha: noticia?.fecha, ruta: noticia ? `/noticias?noticia=${encodeURIComponent(noticia.slug)}` : '/noticias', imagen: '/imagenes/noticias/noticias-comunidad.webp' },
    { tipo: 'articulo', registro: articulo, fecha: articulo?.fecha, ruta: articulo?.href || '/articulos', imagen: '/imagenes/noticias/noticias-criostato.webp' },
  ]
}

export const presentacion = {
  es: {
    futuro: {
      etiqueta: 'Ciencia · Tecnología · Futuro',
      titulo: 'Construyendo el futuro cuántico del Perú',
      texto: 'Entender la cuántica amplía lo que podemos preguntar, investigar y construir. Queremos que más personas en el Perú puedan participar en ese trabajo, compartir lo aprendido y desarrollar sus propias ideas.',
    },
    origen: {
      etiqueta: 'Nuestra historia',
      titulo: 'Toda revolución comienza con una idea',
      texto: 'QPerú nació de una motivación compartida: acercar la computación cuántica al Perú y reunir a quienes querían aprender, investigar y enseñar en comunidad. Las Líneas de Nazca inspiran nuestra identidad.',
      fundadores: 'Cofundadores',
      verFundadores: 'Conoce a los cofundadores',
    },
    convocatoria: {
      titulo: 'Convocatoria de áreas',
      tiempo: 'Tiempo para la convocatoria',
      unidades: [['día', 'días'], ['hora', 'horas'], ['minuto', 'minutos'], ['segundo', 'segundos']],
    },
    actividades: {
      titulo: 'Transformamos el conocimiento en acción',
      bloques: [
        ['Educación cuántica', 'Talleres y espacios de estudio para aprender los fundamentos y practicar con herramientas de computación cuántica.'],
        ['Investigación científica', 'Un espacio para intercambiar preguntas, métodos y conocimiento sobre temas cuánticos y áreas afines.'],
        ['Divulgación científica', 'Charlas y encuentros que acercan la cuántica a personas con distintos niveles de experiencia.'],
        ['Comunidad y colaboración', 'Conectamos a estudiantes, profesionales e investigadores para aprender y compartir lo que hacen.'],
      ],
    },
    impacto: 'Conectando el Perú con el mundo cuántico',
    ecosistema: 'Conectando conocimiento y talento',
    actualidad: {
      titulo: 'Último evento',
      evento: { titulo: 'Qiskit Fall Fest 2025', resumen: 'Charlas, talleres prácticos y demostraciones de computación cuántica en la PUCP.', enlace: 'Ver evento' },
      noticia: ['Noticias', 'Noticias de QPerú', 'Consulta las publicaciones del blog de QPerú.', 'Ver noticias'],
      articulo: ['Artículos', 'Artículos', 'El espacio de artículos del blog de QPerú.', 'Ver artículos'],
    },
  },
  en: {
    futuro: {
      etiqueta: 'Science · Technology · Future',
      titulo: 'Building Peru’s quantum future',
      texto: 'Understanding quantum science expands what we can ask, investigate and build. We want more people in Peru to take part, share what they learn and develop their own ideas.',
    },
    origen: {
      etiqueta: 'Our story',
      titulo: 'Every revolution begins with an idea',
      texto: 'QPerú grew from a shared motivation: bring quantum computing closer to Peru and connect people who want to learn, research and teach together. The Nazca Lines inspire our identity.',
      fundadores: 'Co-founders',
      verFundadores: 'Meet the co-founders',
    },
    convocatoria: {
      titulo: 'Team recruitment',
      tiempo: 'Time until recruitment',
      unidades: [['day', 'days'], ['hour', 'hours'], ['minute', 'minutes'], ['second', 'seconds']],
    },
    actividades: {
      titulo: 'Turning knowledge into action',
      bloques: [
        ['Quantum education', 'Workshops and study spaces for learning the fundamentals and practising with quantum computing tools.'],
        ['Scientific research', 'A space to exchange questions, methods and knowledge about quantum topics and related fields.'],
        ['Science outreach', 'Talks and events that make quantum science accessible to people with different levels of experience.'],
        ['Community and collaboration', 'We connect students, professionals and researchers so they can learn and share their work.'],
      ],
    },
    impacto: 'Connecting Peru with the quantum world',
    ecosistema: 'Connecting knowledge and talent',
    actualidad: {
      titulo: 'Latest event',
      evento: { titulo: 'Qiskit Fall Fest 2025', resumen: 'Quantum computing talks, hands-on workshops and demonstrations at PUCP.', enlace: 'View event' },
      noticia: ['News', 'QPerú news', 'Read the posts on the QPerú blog.', 'See the news'],
      articulo: ['Articles', 'Articles', 'The article section of the QPerú blog.', 'See articles'],
    },
  },
  // REVISAR: versión en quechua sureño unificado según docs/quechua/glosario.md.
  qu: {
    futuro: {
      etiqueta: 'Yachay · Tecnología · Ñawpaq pacha',
      titulo: 'Piruwpa kuantika ñawpaq pachanta rurachkanchik',
      texto: 'Kuantika yachayta hamutayqa aswan tapuyta, maskayta, ruraytapas atichiwanchik. Piruwpi aswan achka runakuna kay llamkaypi yanapanankuta, yachakusqankuta qunakunankuta, yuyayninkutapas wiñachinankuta munanchik.',
    },
    origen: {
      etiqueta: 'Ñuqanchikpa willakuyninchik',
      titulo: 'Hatun tikraykuna huk yuyaymanta qallarin',
      texto: 'Huk munaymantam QPerú qallariq: kuantika yupayta Piruwman asuykachiy, kuska yachakuyta, maskayta, yachachiyta munaq runakunatapas huñuy. Líneas de Nazca nisqakunaqa imayna kasqanchikta rikuchiwanchik.',
      fundadores: 'Qallariqkuna',
      verFundadores: 'Qallariqkunata riqsiy',
    },
    convocatoria: {
      titulo: 'Sinamikunapaq waqyay',
      tiempo: 'Waqyaypaq puchuq pacha',
      unidades: [['punchaw', 'punchaw'], ['hora', 'hora'], ['min', 'min'], ['s', 's']],
    },
    actividades: {
      titulo: 'Yachasqanchikta llamkayman tikrachinchik',
      bloques: [
        ['Kuantika yachachiy', 'Tallerkuna, yachakuna kitikuna ima. Chaykunapi kuantika yupaypa qallariyninta yachakunchik, llamkanakunantapas llamkachinchik.'],
        ['Yachay maskay', 'Kuantika yachaymanta, qayllan yachaykunamantapas tapuykunata, ruray ñankunata, yachasqakunata ima qunakunapaq kiti.'],
        ['Yachay chaninchay', 'Rimanakuykunawan, huñunakuyninchikkunawanpas kuantika yachayta imaymana yachayniyuq runakunaman asuykachinchik.'],
        ['Llaqta, ayninkuy', 'Yachakuqkunata, llamkaqkunata, yachay maskaqkunatapas huñunchik, kuska yachakunankupaq, ruwasqankuta qunakunankupaq.'],
      ],
    },
    impacto: 'Piruwta kuantika pachawan tinkichinchik',
    ecosistema: 'Yachayta, yachaq runakunata tinkichinchik',
    actualidad: {
      titulo: 'Qipa llamkanakuy',
      evento: { titulo: 'Qiskit Fall Fest 2025', resumen: 'PUCP-pi kuantika yupaymanta rimanakuykuna, tallerpi ruraykuna, rikuchiykuna ima.', enlace: 'Llamkanakuyta rikuy' },
      noticia: ['Chaninchikuna', 'QPerúpa chaninchikuna', 'QPerúpa llika qillqananpi qillqakunata ñawinchay.', 'Chaninchikunata rikuy'],
      articulo: ['Qillqakuna', 'Qillqakuna', 'QPerúpa llika qillqananpi qillqakunapa kitin.', 'Qillqakunata rikuy'],
    },
  },
}
