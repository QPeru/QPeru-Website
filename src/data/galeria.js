import grupalFases from '../assets/qiskit_fall_fest/hackathon_fases/grupal.jpg'
import panoramica from '../assets/qiskit_fall_fest/hackathon_fases/panarama.jpg'
import grupalFinal from '../assets/qiskit_fall_fest/hackathon_final/grupal.jpg'
import ganadores from '../assets/qiskit_fall_fest/hackathon_final/ganadores.jpg'
import grupalUTEC from '../assets/qiskit_fall_fest/utec/grupal_utec.png'
import exposicionUTEC from '../assets/qiskit_fall_fest/utec/expo_utec.png'
const archivosCTF = import.meta.glob('../assets/qiskit_fall_fest/qcf/ganadores.{png,jpg,jpeg,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})
const ganadoresCTF = Object.values(archivosCTF)[0]

export const fotoQuantumCTF = ganadoresCTF ? {
  id: 'qiskit-quantum-ctf-ganadores',
  src: ganadoresCTF,
  width: 1597,
  height: 1048,
  horizontal: true,
  titulo: { es: 'Qiskit Fall Fest · Ganadores del Quantum CTF', en: 'Qiskit Fall Fest · Quantum CTF winners' },
  alt: { es: 'Ganadores del Quantum CTF con sus reconocimientos frente al letrero de Open PUCP.',
    en: 'Quantum CTF winners holding their awards in front of the Open PUCP sign.' },
} : null

export const fotosUTEC = [
  {
    id: 'qiskit-utec-grupal',
    src: grupalUTEC,
    width: 1518,
    height: 912,
    horizontal: true,
    titulo: { es: 'UTEC · Foto grupal', en: 'UTEC · Group photo' },
    alt: { es: 'Participantes reunidos frente a una pantalla con una demostración de SpinQ.',
      en: 'Participants gathered in front of a screen showing a SpinQ demonstration.' },
  },
  {
    id: 'qiskit-utec-exposicion',
    src: exposicionUTEC,
    width: 684,
    height: 912,
    horizontal: true,
    posicion: 'center 76%',
    titulo: { es: 'UTEC · Exposición', en: 'UTEC · Presentation' },
    alt: { es: 'Un expositor se dirige al público en el auditorio de UTEC.',
      en: 'A presenter addresses the audience in the UTEC auditorium.' },
  },
]

export const galeria = [
  ...fotosUTEC,
  ...(fotoQuantumCTF ? [fotoQuantumCTF] : []),
  {
    id: 'qiskit-fases-grupal',
    src: grupalFases,
    horizontal: true,
    titulo: { es: 'Qiskit Fall Fest · Participantes', en: 'Qiskit Fall Fest · Participants' },
    alt: { es: 'Foto grupal de participantes en las fases del hackathon.', en: 'Group photo of participants during the hackathon stages.' },
  },
  {
    id: 'qiskit-fases-panoramica',
    src: panoramica,
    horizontal: true,
    titulo: { es: 'Qiskit Fall Fest · Fases del hackathon', en: 'Qiskit Fall Fest · Hackathon stages' },
    alt: { es: 'Vista panorámica del público reunido frente al escenario.', en: 'Wide view of the audience gathered in front of the stage.' },
  },
  {
    id: 'qiskit-final-grupal',
    src: grupalFinal,
    horizontal: true,
    titulo: { es: 'Qiskit Fall Fest · Final del hackathon', en: 'Qiskit Fall Fest · Hackathon final' },
    alt: { es: 'Foto grupal en el escenario de la final del hackathon.', en: 'Group photo on stage at the hackathon final.' },
  },
  {
    id: 'qiskit-final-ganadores',
    src: ganadores,
    horizontal: true,
    titulo: { es: 'Qiskit Fall Fest · Ganadores', en: 'Qiskit Fall Fest · Winners' },
    alt: { es: 'Ganadores del hackathon posando con el reconocimiento en el escenario.', en: 'Hackathon winners posing on stage with their award.' },
  },
]
