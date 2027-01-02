// Solo el archivo de eventos y sus fotografías. Noticias contiene borradores
// de ejemplo. El arte cultural de las tarjetas tampoco es material documental.
import { cronicaQuantumCTF } from './cronicaQuantumCTF.js'
import { cronicaUCSP, cronicaUNAP, cronicaUCSM } from './cronicasUniversityTour.js'

export const cronicas = {
  
  'quantum-ctf': cronicaQuantumCTF,
  'qiskit-fall-fest-2026-ucsp-arequipa': cronicaUCSP,
  'qiskit-fall-fest-2026-unap-puno': cronicaUNAP,
  'qiskit-fall-fest-2026-ucsm-arequipa': cronicaUCSM,
  
  'qiskit-fall-fest-2026-hackathon-fases': {
    resumen: 'Los participantes del hackathon del Qiskit Fall Fest 2026 se reunieron en Open PUCP el día previo a la final.',
    qu: { resumen: 'Qiskit Fall Fest 2026 nisqapi hackathonpi atipanakuqkunaqa Open PUCPpi huñunakurqanku. Paqarinnintaqa tukukuy atipanakuy karqan.' },
  },
  'qiskit-fall-fest-2026-hackathon-final': {
    resumen: 'La jornada final del hackathon del Qiskit Fall Fest 2026 reunió a los participantes en NTT DATA.',
    resultados: 'Los ganadores recibieron su reconocimiento en el escenario de la final.',
    qu: {
      resumen: 'Qiskit Fall Fest 2026 nisqapi hackathonpa qhipa p’unchawninpiqa atipanakuqkuna NTT DATApi huñunakurqanku.',
      resultados: 'Chay p’unchawmi rimanapaq patapi atipaqkunata yupaycharqanku.',
    },
  },
}
