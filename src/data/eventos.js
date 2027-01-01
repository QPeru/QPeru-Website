// Eventos de QPerú. Las fotografías se incluyen cuando están disponibles.
// "Fecha" es ISO con huso explícito; la hora se lee tal cual del string.

import { fotosUTEC, galeria } from './galeria'
import { quantumCTF } from './quantumCTF.js'
import { etapa1FallFest } from './etapa1FallFest.js'
import ponenciaUCSM from '../assets/charla-1/01-800.webp'
import tarjetaUCSM from '../assets/charla-1/01-480.webp'
import tarjetaCTF from '../assets/qiskit_fall_fest/qcf/afiche-ctf-480.webp'
import aficheCTF from '../assets/qiskit_fall_fest/qcf/afiche-ctf-695.webp'
import tarjetaUCSP from '../assets/qiskit_fall_fest/rural/arequipa_UCSP-480.webp'
import aficheUCSP from '../assets/qiskit_fall_fest/rural/arequipa_UCSP-685.webp'
import tarjetaUNAP from '../assets/qiskit_fall_fest/rural/puno_UNAP-480.webp'
import aficheUNAP from '../assets/qiskit_fall_fest/rural/puno_UNAP-697.webp'
import tarjetaTourUCSM from '../assets/qiskit_fall_fest/rural/arequipa_UCSM-480.webp'
import aficheTourUCSM from '../assets/qiskit_fall_fest/rural/arequipa_UCSM-681.webp'
import tarjetaUTEC from '../assets/qiskit_fall_fest/utec/grupal_utec-480.webp'
import tarjetaStage1 from '../assets/qiskit_fall_fest/stage1/ignaguracion_ponentes-480.webp'
import tarjetaFases from '../assets/qiskit_fall_fest/hackathon_fases/panarama-480.webp'
import tarjetaFinal from '../assets/qiskit_fall_fest/hackathon_final/grupal-480.webp'
import aficheStage1 from '../assets/qiskit_fall_fest/stage1/ignaguracion_ponentes-698.webp'
import miniaturaStage1 from '../assets/qiskit_fall_fest/stage1/ignaguracion_ponentes-thumb.webp'

const fotoArequipa = {
  src: ponenciaUCSM,
  tarjeta: tarjetaUCSM,
  width: 800,
  height: 450,
  posicion: 'left center',
  alt: {
    es: 'Ponente frente a una diapositiva sobre entrelazamiento cuántico en la Universidad Católica de Santa María.',
    en: 'Speaker presenting quantum entanglement at Universidad Católica de Santa María.',
    qu: 'Universidad Católica de Santa María nisqapi entrelazamiento cuánticomanta rimaq, chaymanta rikuchiq siq’ip ñawpaqninpi.',
  },
}

const fotoStage1 = {
  id: 'qiskit-fall-fest-2026-stage-1',
  src: aficheStage1,
  tarjeta: tarjetaStage1,
  miniatura: miniaturaStage1,
  width: 698,
  height: 690,
  afiche: true,
  alt: {
    es: 'Afiche de la inauguración virtual y las ponencias del Qiskit Fall Fest 2026, con retratos de los ponentes.',
    en: 'Qiskit Fall Fest 2026 poster for the virtual opening and talks, with speaker portraits.',
    qu: 'Qiskit Fall Fest 2026 nisqap llikapi kichariyninmanta, rimayninkunamanta ima willakuq raphi. Chaypim rimaqkunap fotonkuna kachkan.',
  },
}

const [fotoFases, ...fotosFasesDetalle] = galeria.filter(({ id }) => id.startsWith('qiskit-fases-'))
const [fotoFinal, ...fotosFinalDetalle] = galeria.filter(({ id }) => id.startsWith('qiskit-final-'))

// Cada tarjeta usa la foto de su evento. «fotoTarjeta» permite elegir otra
// toma de la misma galería o una portada editorial sin añadirla a la crónica.
// REVISAR: traducciones en quechua sureño unificado.
export const EVENTOS = [
  {
    id: 1,
    titulo: 'Evento Arequipa',
    slug: 'evento-arequipa',
    ciudad: 'Arequipa, Perú', presencial: true,
    foto: fotoArequipa,
    qu: {
      titulo: 'Arequipapi huñunakuy', ciudad: 'Arequipa, Piruw',
      descripcion: 'Universidad Católica de Santa María (UCSM) nisqapi huñunakuspam Arequipamanta yachakuqkunaman computación cuánticap qallariyninta, QPerú ayllutapas riqsichirqanku.',
    },
    descripcion:
      'Charla presencial de QPerú en la Universidad Católica de Santa María (UCSM): introducción a la computación cuántica y a la comunidad para estudiantes de Arequipa.',
    fecha_inicio: '2024-05-18T10:00:00-05:00',
    fecha_fin: '2024-05-18T13:00:00-05:00',
    lugar: 'Universidad Católica de Santa María, Arequipa',
    categoria: 'charla'
  },
  {
    id: 3,
    titulo: 'IBM Quantum CTF 2026',
    slug: 'quantum-ctf',
    ciudad: 'Lima, Perú',
    qu: {
      ciudad: 'Lima, Piruw', lugar: 'Llikapi, Limapi Open PUCPpipas',
      descripcion: 'Piruwpi ñawpaq Capture the Flag cuántico atipanakuy. Llikapi atipanakusqankumantam aswan allin huñukuna Open PUCPpi huñunakurqanku.',
    },
    en: {
      ciudad: 'Lima, Peru', lugar: 'Online and at Open PUCP, Lima',
      descripcion: 'Peru’s first quantum Capture the Flag competition featured international online qualifiers and an in-person final at Open PUCP.',
    },
    foto: {
      id: 'ibm-quantum-ctf-2026-afiche', afiche: true,
      src: aficheCTF, tarjeta: tarjetaCTF, width: 695, height: 866,
      titulo: {
        es: 'Afiche original del IBM Quantum CTF 2026. La inscripción ya cerró.',
        en: 'Original IBM Quantum CTF 2026 poster. Registration has closed.',
        qu: 'IBM Quantum CTF 2026 nisqap ñawpaq willakuq raphin. Suti qillqachiyqa tukurquñam.',
      },
      alt: {
        es: 'Afiche del IBM Quantum CTF con la clasificación virtual del 22 y 23 de octubre y la final del 24 en Open PUCP.',
        en: 'IBM Quantum CTF poster showing the online qualifiers on October 22 and 23 and the final at Open PUCP on October 24.',
        qu: 'IBM Quantum CTF nisqap Kantaray killap 22, 23 p’unchawninkunapi llikapi atipanakuymanta, 24 p’unchawninpi Open PUCPpi tukukuq atipanakuymanta willakuq raphi.',
      },
    },
    descripcion: 'Primer Capture the Flag cuántico del Perú, con una clasificación virtual abierta a todo el mundo y una final presencial en Open PUCP.',
    fecha_inicio: quantumCTF.inicio,
    fecha_fin: quantumCTF.fin,
    lugar: 'En línea y en Open PUCP, Lima',
    categoria: 'concurso'
  },
  {
    id: 5,
    titulo: 'Computación cuántica en UTEC',
    slug: 'computacion-cuantica-utec',
    ciudad: 'Lima, Perú', presencial: true,
    qu: {
      titulo: 'UTECpi computación cuántica', ciudad: 'Lima, Piruw',
      descripcion: 'UTECpa hatun huñunakuna wasinpi computación cuánticamanta rimarqanku, SpinQtapas rikuchirqanku.',
    },
    descripcion: 'Exposición de computación cuántica en el auditorio de UTEC, con una presentación de SpinQ.',
    lugar: 'Universidad de Ingeniería y Tecnología (UTEC)',
    categoria: 'charla',
    foto: { ...fotosUTEC[0], tarjeta: tarjetaUTEC },
    fotosDetalle: fotosUTEC.slice(1),
  },
  ...etapa1FallFest.map(({ arte, ...sesion }) => ({
    ...sesion,
    foto: fotoStage1,
    fotoTarjeta: arte ? {
      src: `/imagenes/eventos/tarjetas/${arte}.svg`, width: 480, height: 480, afiche: true,
    } : fotoStage1,
  })),
  {
    id: 7,
    slug: 'qiskit-fall-fest-2026-hackathon-fases',
    ciudad: 'Lima, Perú',
    fotoTarjeta: { ...fotosFasesDetalle[0], tarjeta: tarjetaFases },
    lugar: 'Open PUCP',
    titulo: 'Qiskit Fall Fest 2026 · Fases del hackathon',
    descripcion: 'Fotos de los participantes durante las fases del hackathon.',
    fecha_inicio: '2026-10-24',
    categoria: 'hackathon',
    foto: fotoFases,
    fotosDetalle: fotosFasesDetalle,
    en: { titulo: 'Qiskit Fall Fest 2026 · Hackathon stages', descripcion: 'Photos of participants during the hackathon stages.' },
    qu: { titulo: 'Qiskit Fall Fest 2026 · Hackathonpa rakinkuna', ciudad: 'Lima, Piruw', descripcion: 'Hackathonpa rakinkunapi huñunakuqkunap fotonkuna.' },
  },
  {
    id: 8,
    slug: 'qiskit-fall-fest-2026-hackathon-final',
    lugar: 'NTT DATA',
    titulo: 'Qiskit Fall Fest 2026 · Final del hackathon',
    descripcion: 'Fotos de los participantes y ganadores de la final del hackathon.',
    fecha_inicio: '2026-10-25',
    categoria: 'hackathon',
    foto: { ...fotoFinal, tarjeta: tarjetaFinal },
    fotosDetalle: fotosFinalDetalle,
    en: { titulo: 'Qiskit Fall Fest 2026 · Hackathon final', descripcion: 'Photos of participants and winners at the hackathon final.' },
    qu: { titulo: 'Qiskit Fall Fest 2026 · Hackathonpa tukukuynin', descripcion: 'Hackathonpa tukukuyninpi huñunakuqkunap, atipaqkunap ima fotonkuna.' },
  },
  {
    id: 9,
    slug: 'qiskit-fall-fest-2026-ucsp-arequipa',
    titulo: 'IBM Quantum | Qiskit Fall Fest 2026 – UCSP University Tour – Arequipa',
    tituloBreve: 'UCSP University Tour',
    descripcion: 'Día 1 del IBM Quantum University Tour en la UCSP. Cuatro ponencias sobre robótica blanda, sistemas cuánticos abiertos, aprendizaje automático cuántico y oportunidades en Latinoamérica.',
    fecha_inicio: '2026-10-19T09:00:00-05:00',
    fecha_fin: '2026-10-19T13:00:00-05:00',
    ciudad: 'Arequipa, Perú',
    lugar: 'UCSP, aula N318, Arequipa',
    presencial: true,
    categoria: 'charla',
    foto: {
      id: 'university-tour-ucsp-arequipa', afiche: true,
      src: aficheUCSP, tarjeta: tarjetaUCSP, width: 685, height: 851,
      titulo: {
        es: 'IBM Quantum University Tour en la UCSP, Arequipa. Afiche de las dos jornadas.',
        en: 'IBM Quantum University Tour at UCSP, Arequipa. Poster for both days.',
        qu: 'Arequipapi UCSPpi IBM Quantum University Tour nisqap iskay p’unchawninmanta willakuq raphi.',
      },
      alt: {
        es: 'Afiche del IBM Quantum University Tour en la UCSP con la mascota del festival en chullo, el campus y el Misti.',
        en: 'IBM Quantum University Tour poster showing the festival mascot in a chullo, the UCSP campus and the Misti volcano.',
        qu: 'IBM Quantum University Tour nisqamanta willakuq raphi. Chaypim ch’ulluyuq uywacha, UCSP yachay wasi, Misti urqu ima rikukun.',
      },
    },
    en: {
      descripcion: 'Day 1 of the IBM Quantum University Tour at UCSP. Four talks on soft robotics, open quantum systems, quantum machine learning and opportunities in Latin America.',
      ciudad: 'Arequipa, Peru', lugar: 'UCSP, room N318, Arequipa',
    },
    qu: {
      descripcion: 'UCSPpi IBM Quantum University Tour nisqap ñawpaq p’unchawnin. Robótica blanda, kichasqa sistema cuánticokuna, quantum machine learning, Latinoamericapi yachakuykunamanta ima tawa rimaykuna.',
      ciudad: 'Arequipa, Piruw', lugar: 'UCSP, N318 yachana wasi, Arequipa',
    },
  },
  {
    id: 10,
    slug: 'qiskit-fall-fest-2026-unap-puno',
    titulo: 'IBM Quantum | Qiskit Fall Fest 2026 – Puno',
    tituloBreve: 'UNAP University Tour',
    descripcion: 'El Qiskit Fall Fest llegó a Puno con una ponencia de Leonid Alemán Gonzales sobre computación cuántica e inteligencia artificial y una transmisión en vivo de Marco Mayta sobre Qiskit.',
    fecha_inicio: '2026-10-20T16:00:00-05:00',
    fecha_fin: '2026-10-20T18:00:00-05:00',
    ciudad: 'Puno, Perú',
    lugar: 'Auditorio de la Facultad de Ingeniería Estadística e Informática (FINESI), Universidad Nacional del Altiplano (UNAP), Puno',
    presencial: true,
    categoria: 'charla',
    foto: {
      id: 'university-tour-unap-puno', afiche: true,
      src: aficheUNAP, tarjeta: tarjetaUNAP, width: 697, height: 863,
      titulo: {
        es: 'Afiche del IBM Quantum University Tour en la UNAP, Puno.',
        en: 'IBM Quantum University Tour poster for UNAP in Puno.',
        qu: 'Punupi UNAPpi IBM Quantum University Tour nisqamanta willakuq raphi.',
      },
      alt: {
        es: 'La mascota con chullo del Qiskit Fall Fest sobre la entrada de la Universidad Nacional del Altiplano, con montañas nevadas al fondo.',
        en: 'The Qiskit Fall Fest mascot wearing a chullo above the entrance to Universidad Nacional del Altiplano, with snowy mountains behind it.',
        qu: 'Qiskit Fall Festpa ch’ulluyuq uywachan Universidad Nacional del Altiplano nisqap punkunpa hawanpi. Qhipanpiqa rit’iyuq urqukunam rikukun.',
      },
    },
    en: {
      descripcion: 'Qiskit Fall Fest in Puno featured a talk by Leonid Alemán Gonzales about quantum computing and AI and a live broadcast by Marco Mayta about Qiskit.',
      ciudad: 'Puno, Peru', lugar: 'Faculty of Statistical Engineering and Computer Science (FINESI) auditorium, Universidad Nacional del Altiplano (UNAP), Puno',
    },
    qu: {
      descripcion: 'Punupi Qiskit Fall Festpiqa Leonid Alemán Gonzales computación cuánticamanta, inteligencia artificial nisqamanta ima rimarqan. Marco Maytañataq Qiskitmanta llikapi chay pachallapi rimarqan.',
      ciudad: 'Puno, Piruw', lugar: 'Punupi Universidad Nacional del Altiplano (UNAP) nisqap Facultad de Ingeniería Estadística e Informática (FINESI) huñunakuna wasin',
    },
  },
  {
    id: 11,
    slug: 'qiskit-fall-fest-2026-ucsm-arequipa',
    titulo: 'IBM Quantum | Qiskit Fall Fest 2026 – UCSM University Tour – Arequipa',
    tituloBreve: 'UCSM University Tour',
    descripcion: 'Una jornada de computación cuántica en la Universidad Católica de Santa María, con ponentes internacionales y dos transmisiones en vivo desde la UPC Monterrico, Lima.',
    fecha_inicio: '2026-10-21T09:00:00-05:00',
    fecha_fin: '2026-10-21T20:30:00-05:00',
    lugar: 'UCSM, Torre Santa María, aula TSM-701-B, Arequipa',
    ciudad: 'Arequipa, Perú', presencial: true, categoria: 'charla',
    foto: {
      id: 'university-tour-ucsm-arequipa', afiche: true,
      src: aficheTourUCSM, tarjeta: tarjetaTourUCSM, width: 681, height: 853,
      titulo: {
        es: 'Afiche de las jornadas del IBM Quantum University Tour en la UCSM, Arequipa.',
        en: 'Poster for the IBM Quantum University Tour at UCSM in Arequipa.',
        qu: 'Arequipapi UCSMpi IBM Quantum University Tour nisqamanta willakuq raphi.',
      },
      alt: {
        es: 'La mascota del Qiskit Fall Fest con chullo sobre la Torre Santa María, con el Misti al fondo.',
        en: 'The Qiskit Fall Fest mascot in a chullo on Torre Santa María, with the Misti volcano behind it.',
        qu: 'Qiskit Fall Festpa ch’ulluyuq uywachan Torre Santa Maríap hawanpi. Qhipanpiqa Misti urqum rikukun.',
      },
    },
    en: {
      descripcion: 'A full day of quantum computing at Universidad Católica de Santa María with international speakers and two live broadcasts from UPC Monterrico in Lima.',
      lugar: 'UCSM, Torre Santa María, room TSM-701-B, Arequipa', ciudad: 'Arequipa, Peru',
    },
    qu: {
      descripcion: 'Universidad Católica de Santa Maríapi computación cuánticamanta huk p’unchaw hunt’a rimaykuna. Achka suyukunamanta rimaqkunawan, Limapi UPC Monterrico nisqamanta iskay rimaykunawan ima.',
      lugar: 'UCSM, Torre Santa María, TSM-701-B yachana wasi, Arequipa', ciudad: 'Arequipa, Piruw',
    },
  },
]

export const rutaEvento = slug => `/eventos/${encodeURIComponent(slug)}`

export function localizarEvento(evento, lang) {
  const traduccion = evento[lang]
  return { ...evento, ...traduccion, idioma: traduccion ? lang : 'es' }
}

export function fechaLocal(iso, fin = false) {
  if (!iso) return NaN
  return Date.parse(iso.length === 10 ? iso + (fin ? 'T23:59:59.999-05:00' : 'T00:00:00-05:00') : iso)
}

export function eventoVigente(evento, ahora) {
  return Number.isFinite(fechaLocal(evento.fecha_inicio))
    && fechaLocal(evento.fecha_fin || evento.fecha_inicio, true) >= ahora
}
