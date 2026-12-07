// Eventos reales de QPerú (charlas, talleres, concurso y evento en el
// extranjero). Las fotografías se incluyen cuando están disponibles.
// "Fecha" es ISO con huso explícito; la hora se lee tal cual del string.

import { fotoQuantumCTF, fotosUTEC } from './galeria'

export const EVENTOS = [
  {
    id: 1,
    titulo: 'Evento Arequipa',
    slug: 'evento-arequipa',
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
    descripcion: 'Exposición de computación cuántica en el auditorio de UTEC, con una presentación de SpinQ.',
    lugar: 'Universidad de Ingeniería y Tecnología (UTEC)',
    categoria: 'charla',
    foto: fotosUTEC[0],
    fotosDetalle: fotosUTEC.slice(1),
  }
]
