import { EVENTOS, localizarEvento, rutaEvento } from './eventos'
import { diaNoticia, NOTICIAS_ORDENADAS, rutaNoticia } from './noticias'
import { nacionales, internacionales } from './colaboraciones'

const fallFest = EVENTOS.find((evento) => evento.slug === 'qiskit-fall-fest-2026-hackathon-final')

function resumenEvento(idioma, enlace) {
  const { titulo, descripcion } = localizarEvento(fallFest, idioma)
  return { titulo, resumen: descripcion, enlace }
}

// Publicar impacto solo con un mapa validado, coordenadas comprobadas e indicadores con fuente.
// Forma esperada: { mapa, nodos: [{ id, x, y }], conexiones: [[id, id]], indicadores: [{ titulo, valor, fuente }] }
export const impactoConfirmado = null
export const colaboraciones = [...nacionales, ...internacionales]

export function obtenerActualidad(ahora = Date.now()) {
  // El campo de agrupación «orden» no acredita la fecha de una noticia.
  const noticia = NOTICIAS_ORDENADAS.find(item => {
    const dia = diaNoticia(item)
    return dia && item.verificada !== false && (!item.fecha || Date.parse(item.fecha) <= ahora) &&
      Date.parse(`${dia}T00:00:00-05:00`) <= ahora
  })
  const foto = noticia?.foto || noticia?.album?.[0] || noticia?.fotos?.[0]

  return [
    { fecha: fallFest.fecha_inicio, lugar: fallFest.lugar, ruta: rutaEvento(fallFest.slug), imagen: fallFest.foto.miniatura, alt: fallFest.foto.alt },
    {
      tipo: 'noticia', registro: noticia, fecha: noticia && diaNoticia(noticia),
      ruta: noticia ? rutaNoticia(noticia.slug) : '/noticias',
      imagen: foto?.miniatura || foto?.src || (noticia?.imagen !== 'fachada' && noticia?.imagen) || '/imagenes/noticias/noticias-comunidad.webp',
      alt: foto?.alt,
    },
    { tipo: 'articulo', imagen: '/imagenes/noticias/noticias-criostato.webp' },
  ]
}

export const presentacion = {
  es: {
    futuro: {
      etiqueta: 'Ciencia · Tecnología · Futuro',
      titulo: 'La cuántica empieza en tu comunidad',
      texto: 'Desde el Perú, trabajamos para democratizar el acceso a la computación cuántica en América Latina. En QPerú compartimos materiales y organizamos talleres para que puedas programar tu primer circuito y enseñar a alguien más a crear el suyo.',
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
      titulo: '¿Por qué elegimos Nazca?',
      texto: 'El logo de QPerú se inspira en las Líneas de Nazca, una expresión del ingenio y la memoria cultural del Perú que sigue despertando preguntas a través del tiempo. Elegimos esta referencia para que nuestra identidad nazca de la historia del territorio y acompañe un propósito compartido: acercar la computación cuántica a más personas, impulsar el aprendizaje y la investigación desde nuestra región, y conectar a América Latina con las ideas que darán forma a su futuro.',
    },
    impacto: 'Conectando el Perú con el mundo cuántico',
    ecosistema: 'Conectando conocimiento y talento',
    actualidad: {
      titulo: 'Último evento',
      evento: resumenEvento('es', 'Ver evento'),
      noticia: ['Noticias', 'Archivo de noticias', 'Ver noticias', 'Leer noticia'],
      articulo: ['Artículos', 'Próximamente'],
    },
  },
  en: {
    futuro: {
      etiqueta: 'Science · Technology · Future',
      titulo: 'Quantum computing starts in your community',
      texto: 'From Peru, we work to make quantum computing accessible across Latin America. At QPerú, we share learning materials and run workshops so you can program your first circuit and teach someone else to build theirs.',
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
      titulo: 'Why did we choose Nazca?',
      texto: 'QPerú’s logo draws inspiration from the Nazca Lines, an expression of Peruvian ingenuity and cultural memory that continues to spark questions across time. We chose this reference so our identity could grow from the history of this land and reflect a shared purpose: making quantum computing accessible to more people, supporting learning and research across our region, and connecting Latin America with the ideas that will shape its future.',
    },
    impacto: 'Connecting Peru with the quantum world',
    ecosistema: 'Connecting knowledge and talent',
    actualidad: {
      titulo: 'Latest event',
      evento: resumenEvento('en', 'View event'),
      noticia: ['News', 'News archive', 'Browse news', 'Read the story'],
      articulo: ['Articles', 'Coming soon'],
    },
  },
  qu: {
    futuro: {
      etiqueta: 'Ñiqichasqa yachay · Rurapayay · Qhipa pacha',
      titulo: 'Aylluykipim cuántica yachay qallarin',
      texto: 'Piruwmanta pacha llamk’ayku América Latinapi llapan runakuna computación cuánticata yachakunankupaq. QPerúpi yachana yanapakunata rakiyku, yachana huñunakuykunata wakichiyku, ñawpaq circuito cuánticoykita ruranaykipaq, huk runatapas yachachinaykipaq.',
    },
    origen: {
      etiqueta: 'Ñawpa willakuyninchik',
      titulo: 'Sapa hatun tikraymi huk yuyaymanta qallarin',
      texto: 'Huk munayllamantam QPerú paqarirqan. Piruwpi computación cuánticata llapanman riqsichiyta munarqayku. Kuska yachakuyta, t’aqwiyta, yachachiyta munaqkunatapas huñuyta munarqayku. Nazcap siq’inkunam QPerúp unanchanta ruranapaq yuyayta qurqan.',
      fundadores: 'Kuska qallarichiqkuna',
      verFundadores: 'Qallarichiqkunata riqsiy',
    },
    convocatoria: {
      titulo: 'Llamk’ay t’aqakunaman waqyay',
      tiempo: 'Waqyanankukama puchuq pacha',
      unidades: [['p’unchaw', 'p’unchaw'], ['hora', 'hora'], ['tullmi', 'tullmi'], ['s', 's']],
    },
    actividades: {
      titulo: '¿Imaraykutaq Nazcata akllarqanchik?',
      texto: 'QPerúp unanchanmi Nazca siq’ikunamanta yuyaychasqa. Piruwpa yuyay atiynintawan ñawpa kawsaynintawan rikuchiq kay siq’ikunaqa kunankamapas tapukuykunata paqarichin. Kay yuyayta akllarqayku Piruwpa ñawpa kawsayninwan QPerúp rikch’ayninta t’inkichinapaq, computación cuántica yachayta aswan achka runakunaman chayachinapaq, k’uskiyta yachayta kallpachinapaq, América Latinapi musuq yuyaykunawan t’inkisqa kanapaq.',
    },
      impacto: 'Piruwta cuántica pachawan tinkuchinchik',
    ecosistema: 'Yachayta yachaysapa runakunawan tinkuchinchik',
    actualidad: {
      titulo: 'Qhipa kaq huñunakuy',
      evento: resumenEvento('qu', 'Huñunakuyta qhaway'),
      noticia: ['Musuq willakuykuna', 'Willakuykunap taqin', 'Willakuykunata qhaway', 'Willakuyta ñawinchay'],
      articulo: ['Qillqasqakuna', 'Pisi pachamanta'],
    },
  },
}
