import { publicaciones, citaPublicacion } from './publicaciones.js'

const descripciones = {
  'machine-learning': {
    qu: 'Khipurakunata cuántica kaykunawan imayna rikuchinata, modelo variacionalkunata, quantum deep learning nisqata, QGNN llikakunata, kernel nisqawan llamk’ayta, modelo generativokunata, computadorap kallpanta mana usuchispa llamk’aytapas k’uskiyku.',
    es: 'Investigación sobre representaciones cuánticas de datos, modelos variacionales, aprendizaje profundo cuántico, QGNNs, métodos de kernels, modelos generativos y eficiencia de recursos computacionales.',
    en: 'Research on quantum data representations, variational models, quantum deep learning, QGNNs, kernel methods, generative models, and computational resource efficiency.',
    ids: ['representations', 'variational', 'deep-learning', 'qgnn', 'kernels', 'generative', 'efficiency'],
  },
  cryptography: {
    qu: 'Criptografía cuánticapaq protocolokunata k’uskiyku. Criptografía poscuánticata, llamk’anakuna allin hark’asqa kasqanta, willanakunata imayna waqaychanatapas qhawayku.',
    es: 'Estudio de protocolos criptográficos cuánticos, criptografía poscuántica, seguridad de implementaciones y tecnologías para la protección de información.',
    en: 'Study of quantum cryptographic protocols, post-quantum cryptography, implementation security, and information protection technologies.',
    ids: ['protocols', 'post-quantum', 'implementations', 'protection'],
  },
  algorithms: {
    qu: 'Optimizaciónpaq, maskhanapaq, simulaciónpaq, khipurakunata llamk’anapaqpas algoritmo cuánticokunata wakichiyku, chaninchaykupas. Compilacióntawan pantasqakunata allichaytawan k’uskiyku.',
    es: 'Desarrollo y evaluación de algoritmos cuánticos para optimización, búsqueda, simulación y procesamiento computacional, así como técnicas de compilación y corrección de errores.',
    en: 'Development and evaluation of quantum algorithms for optimization, search, simulation, and computation, as well as compilation and error correction techniques.',
    ids: ['optimization', 'search', 'simulation', 'computing', 'compilation', 'error-correction'],
  },
  foundations: {
    qu: 'Cuántica willanamanta yachayta, entrelazamientota, tupuykunata, willana ñankunata, decoherenciata, ñawrayupap físicap tiqsinkunatapas k’uskiyku.',
    es: 'Investigación sobre teoría de la información cuántica, entrelazamiento, mediciones, canales cuánticos, decoherencia y fundamentos matemáticos y físicos.',
    en: 'Research on quantum information theory, entanglement, measurements, quantum channels, decoherence, and mathematical and physical foundations.',
    ids: ['information-theory', 'entanglement', 'measurements', 'channels', 'decoherence', 'foundations'],
  },
  networks: {
    qu: 'Cuántica willanakunapaq protocolokunata, entrelazamiento rakiyta, repetidorkunata, QKD llikakunata, llikakunap simulaciónninta, internet cuánticopaq llamk’anakunatapas k’uskiyku.',
    es: 'Estudio de protocolos de comunicación cuántica, distribución de entrelazamiento, repetidores, redes QKD, simulación de redes e infraestructura para el internet cuántico.',
    en: 'Study of quantum communication protocols, entanglement distribution, repeaters, QKD networks, network simulation, and quantum internet infrastructure.',
    ids: ['protocols', 'entanglement-distribution', 'repeaters', 'qkd', 'simulation', 'infrastructure'],
  },
}

export function crearGrafoInvestigacion(lineasInvestigacion, idioma, registros = publicaciones) {
  const raiz = { id: 'qperu-research', type: 'root', title: idioma === 'qu' ? 'QPerú K’uskiy ∇' : 'QPerú Research ∇', parentIds: [], icon: 'network' }
  const areas = lineasInvestigacion.map((linea) => ({
    id: linea.id,
    type: 'research-area',
    title: idioma === 'qu' ? linea.nombreQu : linea.nombre,
    lang: idioma === 'qu' ? 'qu' : 'en',
    description: descripciones[linea.id][idioma],
    parentIds: [raiz.id],
    icon: linea.id,
    subareas: linea[idioma].map((title, index) => ({
      id: `${linea.id}/${descripciones[linea.id].ids[index]}`,
      type: 'subarea',
      title,
      parentIds: [linea.id],
      icon: 'subarea',
    })),
  }))
  const ramas = areas.flatMap((area) => [area, ...area.subareas])
  const ids = new Set(ramas.map(({ id }) => id))
  const articulos = registros.map(({ id, title, description, metadata, relations }) => ({
    id, title, lang: 'en', description: description[idioma], type: 'article', icon: 'article',
    metadata: { ...metadata, citation: citaPublicacion({ title, metadata }) },
    relaciones: relations.filter(({ source, evidence }) => ids.has(source) && evidence),
  })).map((articulo) => ({
    ...articulo,
    parentIds: [...new Set(articulo.relaciones.map(({ source }) => source))],
  })).filter(({ parentIds }) => parentIds.length)
  const nodos = new Map([raiz, ...ramas, ...articulos].map((nodo) => [nodo.id, nodo]))
  const conexiones = [
    ...ramas.flatMap(({ id, parentIds }) => parentIds.map((source) => ({ id: `${source}:${id}`, source, target: id, relationType: 'belongs-to' }))),
    ...articulos.flatMap(({ id, relaciones }) => relaciones.map((relacion) => ({ ...relacion, id: `${relacion.source}:${id}:${relacion.relationType}`, target: id }))),
  ]

  return { raiz, areas, articulos, nodos, conexiones }
}
