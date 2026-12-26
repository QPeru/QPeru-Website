const descripciones = {
  'machine-learning': {
    qu: 'Khipurakunata kuantika kaykunawan imayna rikuchinata, tupunkuna t’ikrakuq rikch’anakunata, ukhunchasqa yachakuyta, QGNN llikakunata, kernel nisqawan llamk’ayta, musuq khipurakunata paqarichiyta, kumputarurap kallpanta mana usuchispa llamk’aytapas k’uskiyku.',
    es: 'Investigación sobre representaciones cuánticas de datos, modelos variacionales, aprendizaje profundo cuántico, QGNNs, métodos de kernels, modelos generativos y eficiencia de recursos computacionales.',
    en: 'Research on quantum data representations, variational models, quantum deep learning, QGNNs, kernel methods, generative models, and computational resource efficiency.',
    ids: ['representations', 'variational', 'deep-learning', 'qgnn', 'kernels', 'generative', 'efficiency'],
  },
  cryptography: {
    qu: 'Kuantika pakasqa qillqanapaq kamachikuykunata k’uskiyku. Kuantika kumputaruramantapas imayna qillqasqata hark’anata, llamk’anakuna allin hark’asqa kasqanta, willanakunata imayna waqaychanatapas qhawayku.',
    es: 'Estudio de protocolos criptográficos cuánticos, criptografía poscuántica, seguridad de implementaciones y tecnologías para la protección de información.',
    en: 'Study of quantum cryptographic protocols, post-quantum cryptography, implementation security, and information protection technologies.',
    ids: ['protocols', 'post-quantum', 'implementations', 'protection'],
  },
  algorithms: {
    qu: 'Aswan allinta akllanapaq, maskhanapaq, kuantika kayta yachapayanapaq, khipurakunata llamk’anapaqpas ñiqichasqa ruraykunata wakichiyku, chaninchaykupas. Kamachiykunata makinap unanchananman t’ikraytawan pantasqakunata allichaytawan k’uskiyku.',
    es: 'Desarrollo y evaluación de algoritmos cuánticos para optimización, búsqueda, simulación y procesamiento computacional, así como técnicas de compilación y corrección de errores.',
    en: 'Development and evaluation of quantum algorithms for optimization, search, simulation, and computation, as well as compilation and error correction techniques.',
    ids: ['optimization', 'search', 'simulation', 'computing', 'compilation', 'error-correction'],
  },
  foundations: {
    qu: 'Kuantika willanamanta yachayta, kuantika kaykunap t’inkisqa kayninta, tupuykunata, willana ñankunata, hukllachasqa kaypa chinkayninta, ñawrayupap isikap tiqsinkunatapas k’uskiyku.',
    es: 'Investigación sobre teoría de la información cuántica, entrelazamiento, mediciones, canales cuánticos, decoherencia y fundamentos matemáticos y físicos.',
    en: 'Research on quantum information theory, entanglement, measurements, quantum channels, decoherence, and mathematical and physical foundations.',
    ids: ['information-theory', 'entanglement', 'measurements', 'channels', 'decoherence', 'foundations'],
  },
  networks: {
    qu: 'Kuantika willanakunapaq kamachikuykunata, t’inkisqa kaykunata rakiyta, kutichiqkunata, QKD llikakunata, llikakunap llamk’ayninta yachapayayta, kuantika internetpaq llamk’anakunatapas k’uskiyku.',
    es: 'Estudio de protocolos de comunicación cuántica, distribución de entrelazamiento, repetidores, redes QKD, simulación de redes e infraestructura para el internet cuántico.',
    en: 'Study of quantum communication protocols, entanglement distribution, repeaters, QKD networks, network simulation, and quantum internet infrastructure.',
    ids: ['protocols', 'entanglement-distribution', 'repeaters', 'qkd', 'simulation', 'infrastructure'],
  },
}

// Each verified record has a single id and lists documented connections in
// relations: [{ source: subareaId, relationType, evidence }].
// Metadata can hold authors, year, venue, category, type, keywords, methods,
// doi, arxiv, url, pdf and citation when the source documents them.
const publicaciones = []

export function crearGrafoInvestigacion(lineasInvestigacion, idioma) {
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
  const articulos = publicaciones.map(({ id, title, description, metadata, relations }) => ({
    id, title, description, metadata, type: 'article', icon: 'article',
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
