export const mascotas = [
  { id: 'pinguino', src: '/pinguino.webp', width: 912, height: 1146 },
  { id: 'condor', src: '/mascota.png', width: 883, height: 1024 },
  { id: 'oso', src: '/oso.webp', width: 533, height: 802 },
]

const mascotaPorCategoria = {
  charla: 'pinguino',
  taller: 'oso',
  concurso: 'oso',
  hackathon: 'oso',
  internacional: 'condor',
}

export function mascotaDeEvento(evento) {
  return evento.mascota || mascotaPorCategoria[evento.categoria]
}
