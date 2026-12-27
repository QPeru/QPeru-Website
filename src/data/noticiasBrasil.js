import { fotosHackathon, fotosLaboratorio, fotosSaoPaulo } from './fotosBrasil.js'

// El cierre de cada encuentro ordena las notas mientras no tengan fecha de publicación.
// La visita se agrupa con la cobertura de Río, sin atribuirle un día.
const rio = '2026-12-02'
const hackathon = 'Quantum Computing and Sustainability: Hackathon and Workshop'
const poster = 'Efficiency of Positional Matrix Formulation vs. Quadratic Unconstrained Binary Optimization in Hybrid Quantum Computing'

export const noticiasBrasil = [
  {
    id: 8,
    slug: 'hackathon-cuantica-sostenibilidad-rio',
    album: fotosHackathon,
    ciudad: 'Río de Janeiro',
    orden: rio,
    categoria: 'competencia',
    titulo: 'QPerú en Río: tercer lugar en un hackathon de computación cuántica y sostenibilidad',
    resumen: `Del 30 de noviembre al 2 de diciembre de 2026, Maria Julia Pareja Abarca, miembro fundadora de QPerú, participó en ${hackathon}, realizado en el Centro Brasileiro de Pesquisas Físicas (CBPF), en Río de Janeiro. Su equipo, de seis integrantes de distintos países, entre ellos Brasil, Costa Rica y Venezuela, obtuvo el tercer lugar.`,
    referencia: { texto: hackathon, href: 'https://indico.cern.ch/event/1716817/' },
    en: {
      titulo: 'QPerú in Rio earns third place at a quantum computing and sustainability hackathon',
      resumen: `From November 30 to December 2, 2026, QPerú founding member Maria Julia Pareja Abarca took part in ${hackathon} at the Centro Brasileiro de Pesquisas Físicas (CBPF) in Rio de Janeiro. Her six-person team, with members from countries including Brazil, Costa Rica and Venezuela, placed third.`,
    },
    qu: {
      titulo: 'Ríopi kuantika kumputasyunwan pachata waqaychanapaq atipanakuy. QPerúqa kimsa ñiqipim karqan',
      resumen: `2026 watap Aya Marq’ay killanpa 30 p’unchawninmanta Qhapaq Raymi killap 2 p’unchawninkamam QPerúta paqarichiq Maria Julia Pareja Abarcaqa ${hackathon} nisqapi karqan. Río de Janeiro llaqtapi Centro Brasileiro de Pesquisas Físicas (CBPF) nisqapim huñunakurqanku. Brasilmanta, Costa Ricamanta, Venezuelamanta, huk mama llaqtakunamantawan hamuq suqta runap huñunmi kimsa ñiqiman chayarqan.`,
    },
  },
  {
    id: 9,
    slug: 'visita-laboratorio-cuantico-cbpf',
    album: fotosLaboratorio,
    ciudad: 'Río de Janeiro',
    orden: rio,
    categoria: 'comunidad',
    titulo: 'Una visita al Laboratorio de Tecnologías Cuánticas del CBPF',
    resumen: 'En Río de Janeiro, Maria Pareja, miembro fundadora de QPerú, visitó el Laboratorio de Tecnologías Cuánticas del Centro Brasileiro de Pesquisas Físicas (CBPF).',
    referencia: { texto: 'Centro Brasileiro de Pesquisas Físicas (CBPF)', href: 'https://www.gov.br/cbpf/pt-br/assuntos/noticias/laboratorio-de-tecnologias-quanticas-do-cbpf-recebe-equipamento-com-mais-de-seis-toneladas/' },
    en: {
      titulo: 'A visit to the Quantum Technologies Laboratory at CBPF',
      resumen: 'In Rio de Janeiro, QPerú founding member Maria Pareja visited the Quantum Technologies Laboratory at the Centro Brasileiro de Pesquisas Físicas (CBPF).',
    },
    qu: {
      titulo: 'CBPFpa kuantika rurapayaykunata k’uskinan wasiman watukuy',
      resumen: 'QPerúta paqarichiq Maria Parejaqa Río de Janeiropim Centro Brasileiro de Pesquisas Físicas (CBPF) nisqap kuantika rurapayaykunata k’uskinan wasiman watukurqan.',
    },
  },
  {
    id: 10,
    slug: 'agente-viajero-ictp-saifr-sao-paulo',
    album: fotosSaoPaulo,
    ciudad: 'São Paulo',
    orden: '2026-11-27',
    categoria: 'evento',
    titulo: '¿Cómo le explicamos a una computadora cuántica qué es un viaje?',
    resumen: `Maria Pareja, miembro fundadora de QPerú, presentó un póster en la Tercera Escuela sobre Computación Cuántica ICTP-SAIFR, que se realizó del 16 al 27 de noviembre de 2026 en IFT-UNESP, São Paulo. Su título: ${poster}.`,
    referencia: { texto: 'ICTP-SAIFR', href: 'https://www.ictp-saifr.org/3qcs2026/' },
    en: {
      titulo: 'How do we explain a journey to a quantum computer?',
      resumen: `QPerú founding member Maria Pareja presented a poster at the third ICTP-SAIFR Quantum Computing School, held November 16–27, 2026, at IFT-UNESP in São Paulo. Its title was “${poster}”.`,
    },
    qu: {
      titulo: '¿Imaynatataq kuantika kumputaruraman huk puriymanta sut’inchanchik?',
      resumen: `QPerúta paqarichiq Maria Parejaqa ICTP-SAIFR nisqap kimsa kaq kuantika kumputasyun yachay wasinpim k’uskiyninta hatun raphipi riqsichirqan. 2026 watap Aya Marq’ay killanpa 16 p’unchawninmanta 27 p’unchawninkamam São Paulopi IFT-UNESP nisqapi huñunakurqanku. Raphinpa sutinqa “${poster}” nisqam.`,
    },
  },
].map(nota => ({
  ...nota,
  imagen: nota.album[0].src,
  lugar: `${nota.ciudad}, Brasil`,
  autor: 'Equipo QPerú',
  en: { ...nota.en, autor: 'QPerú team', lugar: `${nota.ciudad.replace('Río', 'Rio')}, Brazil` },
  qu: { ...nota.qu, autor: 'QPerúp llamk’aq huñun' },
}))
