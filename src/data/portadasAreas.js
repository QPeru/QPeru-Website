// Cada ficha define primero la imagen cuántica (izquierda) y después la
// referencia del área (derecha). Los textos alternativos siguen el mismo orden.
function fotoCuadrada(ruta) {
  const base = `/imagenes/${ruta}`
  return {
    src: `${base}-960.webp`, width: 960, height: 960,
    srcSet: `${base}-480.webp 480w, ${base}-960.webp 960w`,
  }
}

export const portadasAreas = {
  academica: {
    cuantica: fotoCuadrada('academica/esfera-bloch'),
    referencia: fotoCuadrada('academica/birrete'),
    es: ['Esfera de Bloch que representa el estado de un qubit', 'Birrete con borla dorada sobre libros de física cuántica'],
    en: ['Bloch sphere representing the state of a qubit', 'Graduation cap with a gold tassel on quantum physics books'],
    qu: ['Qubitpa imayna kasqanta rikuchiq Bloch rumpu', 'Quri qaytuyuq chuku, maytukunapa hawanpi'],
  },
  investigacion: {
    cuantica: {
      src: '/imagenes/investigacion/criostato.webp', width: 1120, height: 935,
      srcSet: '/imagenes/investigacion/criostato-640.webp 640w, /imagenes/investigacion/criostato.webp 1120w',
    },
    referencia: fotoCuadrada('investigacion/articulos'),
    es: ['Render de un refrigerador de dilución con plataformas metálicas y cableado', 'Artículos científicos impresos con diagramas de circuitos cuánticos'],
    en: ['Render of a dilution refrigerator with metal platforms and cabling', 'Printed research papers with quantum circuit diagrams'],
    qu: ['Qasayachiqpa rikchaynin, qillay patakunawan qaytukunawan', 'Kuantika circuitokunapa siq’inkunayuq yachay qillqakuna'],
  },
  relaciones: {
    cuantica: fotoCuadrada('relaciones/fotonica'),
    referencia: fotoCuadrada('relaciones/alianza'),
    es: ['Fibras ópticas conectadas a un chip de comunicación cuántica', 'Apretón de manos en un encuentro institucional'],
    en: ['Optical fibres connected to a quantum communication chip', 'A handshake at a networking event'],
    qu: ['Kuantika chipman t’inkisqa k’anchay qaytukuna', 'Huñunakuypi iskay runakuna makinkuta haywanakunku'],
  },
  legal: {
    cuantica: fotoCuadrada('legal/trampa'),
    referencia: fotoCuadrada('legal/balanza'),
    es: ['Representación de una trampa de iones para computación cuántica', 'Balanza de la justicia junto a libros de derecho'],
    en: ['Illustration of an ion trap for quantum computing', 'Scales of justice beside law books'],
    qu: ['Kuantika yupanapa ión hap’iqnin', 'Kamachiy qillqakunapa qayllanpi tupana'],
  },
  marketing: {
    cuantica: fotoCuadrada('marketing/optica'),
    referencia: fotoCuadrada('marketing/camara'),
    es: ['Divisor de haz en un montaje de óptica cuántica', 'Cámara fotográfica con un reflejo ámbar en el objetivo'],
    en: ['Beam splitter in a quantum optics experiment', 'Camera with an amber reflection in the lens'],
    qu: ['Kuantika k’anchay yachaypi k’anchay rakina', 'Quri k’anchayniyuq foto hurquna'],
  },
  operaciones: {
    cuantica: fotoCuadrada('operaciones/procesador'),
    referencia: fotoCuadrada('operaciones/puerto'),
    es: ['Representación de un procesador cuántico con conexiones de oro', 'Grúas y buque portacontenedores en una terminal marítima al atardecer'],
    en: ['Illustration of a quantum processor with gold wire bonds', 'Cranes and a container ship at a cargo terminal at sunset'],
    qu: ['Quri qaytukunayuq kuantika yupana', 'Chaqnapakuna hatun lamar quchapi, inti haykuq pacha'],
  },
}

export function tituloPortada(area, idioma) {
  if (idioma === 'es') return ['Área de', area.nombre]
  if (idioma === 'qu') return ['', area.nombreQu]
  if (area.id === 'operaciones') return ['Operations', '& Logistics']
  const [titulo, destacado] = area.nombreEn.split(' ')
  return [titulo, destacado || 'Area']
}
