// Eventos reales de QPerú (charlas, talleres, concurso y evento en el
// extranjero). Las fotografías se incluyen cuando están disponibles.
// "Fecha" es ISO con huso explícito; la hora se lee tal cual del string.

import { fotoQuantumCTF, fotosUTEC, galeria } from './galeria'
import aficheStage1 from '../assets/qiskit_fall_fest/stage1/ignaguracion_ponentes-698.webp'
import miniaturaStage1 from '../assets/qiskit_fall_fest/stage1/ignaguracion_ponentes-thumb.webp'

const fotoStage1 = {
  id: 'qiskit-fall-fest-2026-stage-1',
  src: aficheStage1,
  miniatura: miniaturaStage1,
  width: 698,
  height: 690,
  posicion: 'center 25%',
  alt: {
    es: 'Afiche de la inauguración virtual y las ponencias del Qiskit Fall Fest 2026, con retratos de los ponentes.',
    en: 'Qiskit Fall Fest 2026 poster for the virtual opening and talks, with speaker portraits.',
    qu: 'Qiskit Fall Fest 2026-pa llikapi kichariynin, rimanakuyninkuna ima. Afichepi rimaqkunapa fotonkuna kachkan.',
  },
}

const [fotoFases, ...fotosFasesDetalle] = galeria.filter(({ id }) => id.startsWith('qiskit-fases-'))
const [fotoFinal, ...fotosFinalDetalle] = galeria.filter(({ id }) => id.startsWith('qiskit-final-'))

// REVISAR: traducciones en quechua sureño unificado.
export const EVENTOS = [
  {
    id: 1,
    titulo: 'Evento Arequipa',
    slug: 'evento-arequipa',
    qu: { titulo: 'Arequipapi llamkanakuy', descripcion: 'QPerúpa rimanakuynin Universidad Católica de Santa María (UCSM) nisqapi. Arequipamanta yachakuqkunaman kuantika yupaypa qallariyninta, QPerú llaqtatapas riqsichirqanku.' },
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
    qu: { titulo: 'Qiskit Fall Fest kimsa rakiyuq', descripcion: 'IEEE Computer Society PUCP, Sociedad de Físicos de la PUCP ima QPerúwan kuska kuantika yupay raymita rurarqanku. Kimsa rakipim huk pachallapi rimanakuykuna, tallerpi ruraykuna, rikuchiykuna ima karqan.' },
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
    qu: { titulo: 'Quantum CTF', descripcion: 'Kuantika amachaymanta Capture the Flag nisqa atipanakuy. Huñukunapi criptografía poscuántica, agilidad criptográfica nisqakunamanta sasachakuykunata paskarqanku. Chaskisqa yupaykunata chay pachallapi rikuchirqanku.' },
    foto: fotoQuantumCTF,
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
    qu: { titulo: 'Huk suyupi llamkanakuy', descripcion: 'QPerú huk suyupi kuantika yupay huñunakuyman rirqan. Chaypi rimanakuykuna karqan, qaylla suyukunamanta llaqtakunawan riqsinakuytapas rurarqanku.' },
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
    qu: { titulo: 'UTECpi kuantika yupay', descripcion: 'UTECpa hatun huñunakuynin wasipi kuantika yupaymanta rimarqanku, SpinQtapas rikuchirqanku.' },
    descripcion: 'Exposición de computación cuántica en el auditorio de UTEC, con una presentación de SpinQ.',
    lugar: 'Universidad de Ingeniería y Tecnología (UTEC)',
    categoria: 'charla',
    foto: fotosUTEC[0],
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
    fotosDetalle: [fotoStage1],
    en: { descripcion: 'Virtual opening and talks for Qiskit Fall Fest 2026.', lugar: 'Online' },
    qu: { descripcion: 'Qiskit Fall Fest 2026-pa llikapi kichariynin, rimanakuyninkuna ima.', lugar: 'Llikapi' },
  },
  {
    id: 7,
    slug: 'qiskit-fall-fest-2026-hackathon-fases',
    titulo: 'Qiskit Fall Fest 2026 · Fases del hackathon',
    descripcion: 'Fotos de los participantes durante las fases del hackathon.',
    fecha_inicio: '2026-10-24',
    categoria: 'hackathon',
    foto: fotoFases,
    fotosDetalle: fotosFasesDetalle,
    en: { titulo: 'Qiskit Fall Fest 2026 · Hackathon stages', descripcion: 'Photos of participants during the hackathon stages.' },
    qu: { titulo: 'Qiskit Fall Fest 2026 · Hackathonpa rakinkuna', descripcion: 'Hackathonpa rakinkunapi huñunakuqkunapa fotonkuna.' },
  },
  {
    id: 8,
    slug: 'qiskit-fall-fest-2026-hackathon-final',
    titulo: 'Qiskit Fall Fest 2026 · Final del hackathon',
    descripcion: 'Fotos de los participantes y ganadores de la final del hackathon.',
    fecha_inicio: '2026-10-25',
    categoria: 'hackathon',
    foto: fotoFinal,
    fotosDetalle: fotosFinalDetalle,
    en: { titulo: 'Qiskit Fall Fest 2026 · Hackathon final', descripcion: 'Photos of participants and winners at the hackathon final.' },
    qu: { titulo: 'Qiskit Fall Fest 2026 · Hackathonpa tukukuynin', descripcion: 'Hackathonpa tukukuyninpi huñunakuqkunapa, atipaqkunapapas fotonkuna.' },
  },
]
