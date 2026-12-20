import grupalFases from '../assets/qiskit_fall_fest/hackathon_fases/grupal.jpg'
import panoramica from '../assets/qiskit_fall_fest/hackathon_fases/panarama.jpg'
import grupalFinal from '../assets/qiskit_fall_fest/hackathon_final/grupal.jpg'
import ganadores from '../assets/qiskit_fall_fest/hackathon_final/ganadores.jpg'
import grupalUTEC from '../assets/qiskit_fall_fest/utec/grupal_utec-1518.webp'
import exposicionUTEC from '../assets/qiskit_fall_fest/utec/expo_utec-684.webp'
import miniaturaFases from '../assets/qiskit_fall_fest/hackathon_fases/grupal-thumb.webp'
import miniaturaPanoramica from '../assets/qiskit_fall_fest/hackathon_fases/panarama-thumb.webp'
import miniaturaFinal from '../assets/qiskit_fall_fest/hackathon_final/grupal-thumb.webp'
import miniaturaGanadores from '../assets/qiskit_fall_fest/hackathon_final/ganadores-thumb.webp'
import miniaturaCTF from '../assets/qiskit_fall_fest/qcf/ganadores-thumb.webp'
import miniaturaUTEC from '../assets/qiskit_fall_fest/utec/grupal_utec-thumb.webp'
import miniaturaExposicion from '../assets/qiskit_fall_fest/utec/expo_utec-thumb.webp'
import ganadoresCTF from '../assets/qiskit_fall_fest/qcf/ganadores-1597.webp'
import compactoCTF from '../assets/qiskit_fall_fest/qcf/ganadores-800.webp'
import compactoUTEC from '../assets/qiskit_fall_fest/utec/grupal_utec-800.webp'

// REVISAR: pies y descripciones en quechua sureño unificado.
export const fotoQuantumCTF = ganadoresCTF ? {
  id: 'qiskit-quantum-ctf-ganadores',
  src: ganadoresCTF,
  compacto: compactoCTF,
  miniatura: miniaturaCTF,
  width: 1597,
  height: 1048,
  horizontal: true,
  titulo: { es: 'Qiskit Fall Fest · Ganadores del Quantum CTF', en: 'Qiskit Fall Fest · Quantum CTF winners',
    qu: 'Qiskit Fall Fest · Quantum CTF atipaqkuna' },
  alt: { es: 'Ganadores del Quantum CTF con sus reconocimientos frente al letrero de Open PUCP.',
    en: 'Quantum CTF winners holding their awards in front of the Open PUCP sign.',
    qu: 'Quantum CTF atipaqkuna chaskisqankuta hapichkanku, Open PUCP qillqapa ñawpaqninpi.' },
} : null

export const fotosUTEC = [
  {
    id: 'qiskit-utec-grupal',
    src: grupalUTEC,
    compacto: compactoUTEC,
    miniatura: miniaturaUTEC,
    width: 1518,
    height: 912,
    horizontal: true,
    titulo: { es: 'UTEC · Foto grupal', en: 'UTEC · Group photo',
      qu: 'UTEC · Huñusqa runakunapa foton' },
    alt: { es: 'Participantes reunidos frente a una pantalla con una demostración de SpinQ.',
      en: 'Participants gathered in front of a screen showing a SpinQ demonstration.',
      qu: 'Runakuna huñusqa, SpinQ rikuchikuptin pantalla nisqapa ñawpaqninpi.' },
  },
  {
    id: 'qiskit-utec-exposicion',
    src: exposicionUTEC,
    miniatura: miniaturaExposicion,
    width: 684,
    height: 912,
    horizontal: true,
    posicion: 'center 76%',
    titulo: { es: 'UTEC · Exposición', en: 'UTEC · Presentation',
      qu: 'UTEC · Rikuchiy' },
    alt: { es: 'Un expositor se dirige al público en el auditorio de UTEC.',
      en: 'A presenter addresses the audience in the UTEC auditorium.',
      qu: 'Huk rimaq UTECpa hatun huñunakuynin wasipi runakunaman rimachkan.' },
  },
]

export const galeria = [
  ...fotosUTEC,
  ...(fotoQuantumCTF ? [fotoQuantumCTF] : []),
  {
    id: 'qiskit-fases-grupal',
    src: grupalFases,
    miniatura: miniaturaFases,
    width: 1280,
    height: 960,
    horizontal: true,
    titulo: { es: 'Qiskit Fall Fest · Participantes', en: 'Qiskit Fall Fest · Participants',
      qu: 'Qiskit Fall Fest · Huñunakuqkuna' },
    alt: { es: 'Foto grupal de participantes en las fases del hackathon.', en: 'Group photo of participants during the hackathon stages.',
      qu: 'Hackathon nisqapa rakinkunapi huñunakuq runakunapa foton.' },
  },
  {
    id: 'qiskit-fases-panoramica',
    src: panoramica,
    miniatura: miniaturaPanoramica,
    width: 1216,
    height: 912,
    horizontal: true,
    titulo: { es: 'Qiskit Fall Fest · Fases del hackathon', en: 'Qiskit Fall Fest · Hackathon stages',
      qu: 'Qiskit Fall Fest · Hackathonpa rakinkuna' },
    alt: { es: 'Vista panorámica del público reunido frente al escenario.', en: 'Wide view of the audience gathered in front of the stage.',
      qu: 'Rimanapaq patapa ñawpaqninpi huñusqa runakunapa hatun foton.' },
  },
  {
    id: 'qiskit-final-grupal',
    src: grupalFinal,
    miniatura: miniaturaFinal,
    width: 1216,
    height: 912,
    horizontal: true,
    titulo: { es: 'Qiskit Fall Fest · Final del hackathon', en: 'Qiskit Fall Fest · Hackathon final',
      qu: 'Qiskit Fall Fest · Hackathonpa tukukuynin' },
    alt: { es: 'Foto grupal en el escenario de la final del hackathon.', en: 'Group photo on stage at the hackathon final.',
      qu: 'Hackathonpa tukukuyninpi rimanapaq patapi huñusqa runakunapa foton.' },
  },
  {
    id: 'qiskit-final-ganadores',
    src: ganadores,
    miniatura: miniaturaGanadores,
    width: 1216,
    height: 912,
    horizontal: true,
    titulo: { es: 'Qiskit Fall Fest · Ganadores', en: 'Qiskit Fall Fest · Winners',
      qu: 'Qiskit Fall Fest · Atipaqkuna' },
    alt: { es: 'Ganadores del hackathon posando con el reconocimiento en el escenario.', en: 'Hackathon winners posing on stage with their award.',
      qu: 'Hackathon atipaqkuna rimanapaq patapi chaskisqankuta rikuchichkanku.' },
  },
]
