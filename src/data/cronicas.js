// Solo el archivo de eventos y sus fotografías. Noticias contiene borradores
// de ejemplo. El arte cultural de las tarjetas tampoco es material documental.
import { cronicaQuantumCTF } from './cronicaQuantumCTF.js'
import { cronicaUCSP, cronicaUNAP, cronicaUCSM } from './cronicasUniversityTour.js'

export const cronicas = {
  'evento-arequipa': {
    resumen: 'QPerú visitó la Universidad Católica de Santa María para presentar la computación cuántica a estudiantes de Arequipa.',
    actividades: 'La charla presencial combinó una introducción a la computación cuántica con una presentación de la comunidad de QPerú.',
    qu: {
      resumen: 'QPerúqa Universidad Católica de Santa María nisqamanmi rirqan, Arequipapi yachakuqkunaman kuantika kumputasyunta riqsichinanpaq.',
      actividades: 'Chaypi huñunakuspam kuantika kumputasyunpa qallariyninmanta rimarqanku, QPerú ayllutapas riqsichirqanku.',
    },
  },
  'quantum-ctf': cronicaQuantumCTF,
  'qiskit-fall-fest-2026-ucsp-arequipa': cronicaUCSP,
  'qiskit-fall-fest-2026-unap-puno': cronicaUNAP,
  'qiskit-fall-fest-2026-ucsm-arequipa': cronicaUCSM,
  'computacion-cuantica-utec': {
    resumen: 'El auditorio de la Universidad de Ingeniería y Tecnología acogió una exposición de computación cuántica.',
    actividades: 'La presentación incluyó una demostración de SpinQ ante el público del auditorio.',
    qu: {
      resumen: 'Universidad de Ingeniería y Tecnología nisqap hatun huñunakuna wasinpim kuantika kumputasyunmanta rimarqanku.',
      actividades: 'Chaypi huñunakuqkunamanqa imayna SpinQ llamk’asqantapas rikuchirqanku.',
    },
  },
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
