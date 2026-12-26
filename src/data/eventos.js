// Eventos reales de QPerú (charlas, talleres, concurso y evento en el
// extranjero). Las fotografías se incluyen cuando están disponibles.
// "Fecha" es ISO con huso explícito; la hora se lee tal cual del string.

import { fotoQuantumCTF, fotosUTEC, galeria } from './galeria'
import ponenciaUCSM from '../assets/charla-1/01-800.webp'
import tarjetaUCSM from '../assets/charla-1/01-480.webp'
import tarjetaFestival from '../assets/qiskit_fall_fest/hackathon_fases/grupal-480.webp'
import tarjetaCTF from '../assets/qiskit_fall_fest/qcf/ganadores-480.webp'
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
    qu: 'Universidad Católica de Santa María nisqapi kuantika t’inkisqamanta rimaq, chaymanta rikuchiq siq’ip ñawpaqninpi.',
  },
}

const fotoStage1 = {
  id: 'qiskit-fall-fest-2026-stage-1',
  src: aficheStage1,
  tarjeta: tarjetaStage1,
  miniatura: miniaturaStage1,
  width: 698,
  height: 690,
  posicion: 'center 25%',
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
      descripcion: 'Universidad Católica de Santa María (UCSM) nisqapi huñunakuspam Arequipamanta yachakuqkunaman kuantika kumputasyunpa qallariyninta, QPerú ayllutapas riqsichirqanku.',
    },
    descripcion:
      'Charla presencial de QPerú en la Universidad Católica de Santa María (UCSM): introducción a la computación cuántica y a la comunidad para estudiantes de Arequipa.',
    fecha_inicio: '2024-05-18T10:00:00-05:00',
    fecha_fin: '2024-05-18T13:00:00-05:00',
    lugar: 'Universidad Católica de Santa María, Arequipa',
    categoria: 'charla'
  },
  {
    id: 2,
    titulo: 'Qiskit Fall Fest con sus 3 stages',
    slug: 'qiskit-fall-fest-3-stages',
    ciudad: 'Lima, Perú', presencial: true,
    // La misma foto de grupo vinculada a los tres stages en Inicio.
    fotoTarjeta: { ...fotoFases, tarjeta: tarjetaFestival },
    qu: {
      titulo: 'Qiskit Fall Fest kimsa rakiyuq', ciudad: 'Lima, Piruw',
      descripcion: 'IEEE Computer Society PUCP, Sociedad de Físicos de la PUCP ima QPerúwan kuska kuantika kumputasyun raymita rurarqanku. Kimsa kitipim huk pachallapi rimaykuna, kuska yachakuykuna, rikuchiykuna ima karqan.',
    },
    descripcion:
      'Festival de computación cuántica junto a IEEE Computer Society PUCP y la Sociedad de Físicos de la PUCP, con tres stages en paralelo: charlas, talleres prácticos y demos.',
    fecha_inicio: '2025-11-15T09:00:00-05:00',
    fecha_fin: '2025-11-15T18:00:00-05:00',
    lugar: 'PUCP, Lima',
    categoria: 'taller'
  },
  {
    id: 3,
    titulo: 'Quantum CTF',
    slug: 'quantum-ctf',
    ciudad: 'Lima, Perú',
    qu: {
      titulo: 'Quantum CTF', ciudad: 'Lima, Piruw',
      descripcion: 'Kuantika amachaymanta Capture the Flag nisqa atipanakuy. Huñukunapi criptografía poscuántica, agilidad criptográfica nisqakunamanta sasachakuykunata paskarqanku. Chaskisqa yupaykunata chay pachallapi rikuchirqanku.',
    },
    foto: { ...fotoQuantumCTF, tarjeta: tarjetaCTF, posicion: '19% center' },
    descripcion:
      'Capture the Flag de seguridad cuántica: retos de criptografía post-cuántica y agilidad criptográfica, en equipos y con puntaje en vivo.',
    fecha_inicio: '2026-03-21T09:00:00-05:00',
    fecha_fin: '2026-03-21T17:00:00-05:00',
    lugar: 'Lima',
    categoria: 'concurso'
  },
  {
    id: 4,
    titulo: 'Evento al extranjero',
    slug: 'evento-al-extranjero',
    // Sin registro fotográfico. La ilustración solo se muestra en el listado.
    ilustracion: {
      tarjeta: '/imagenes/eventos/tarjetas/andes-480.webp',
      src: '/imagenes/eventos/tarjetas/andes-960.webp',
      width: 960, height: 960,
    },
    qu: {
      titulo: 'Huk suyupi huñunakuy',
      descripcion: 'QPerúqa huk suyupi kuantika kumputasyunmanta huñunakuyman rirqan. Chaypiqa rimarqanku, qaylla suyukunamanta ayllukunawanpas riqsinakurqanku.',
    },
    descripcion:
      'Participación de QPerú en un evento internacional de computación cuántica: charlas y networking con comunidades de la región.',
    fecha_inicio: '2026-09-05T10:00:00-04:00',
    fecha_fin: '2026-09-05T16:00:00-04:00',
    lugar: 'Santiago, Chile',
    categoria: 'internacional'
  },
  {
    id: 5,
    titulo: 'Computación cuántica en UTEC',
    slug: 'computacion-cuantica-utec',
    ciudad: 'Lima, Perú', presencial: true,
    qu: {
      titulo: 'UTECpi kuantika kumputasyun', ciudad: 'Lima, Piruw',
      descripcion: 'UTECpa hatun huñunakuna wasinpi kuantika kumputasyunmanta rimarqanku, SpinQtapas rikuchirqanku.',
    },
    descripcion: 'Exposición de computación cuántica en el auditorio de UTEC, con una presentación de SpinQ.',
    lugar: 'Universidad de Ingeniería y Tecnología (UTEC)',
    categoria: 'charla',
    foto: { ...fotosUTEC[0], tarjeta: tarjetaUTEC },
    fotosDetalle: fotosUTEC.slice(1),
  },
  {
    id: 6,
    slug: 'qiskit-fall-fest-2026-stage-1',
    titulo: 'Qiskit Fall Fest 2026 · Stage 1',
    descripcion: 'Inauguración virtual y ponencias del Qiskit Fall Fest 2026.',
    fecha_inicio: '2026-10-01',
    lugar: 'Virtual',
    categoria: 'charla',
    foto: fotoStage1,
    en: { descripcion: 'Virtual opening and talks for Qiskit Fall Fest 2026.', lugar: 'Online' },
    qu: { titulo: 'Qiskit Fall Fest 2026 · Ñawpaq raki', descripcion: 'Qiskit Fall Fest 2026 nisqap llikapi kichariynin, rimayninkuna ima.', lugar: 'Llikapi' },
  },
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
