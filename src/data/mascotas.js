export const mascotas = [
  { id: 'pinguino', src: '/imagenes/mascotas/pinguino-720.webp', small: '/imagenes/mascotas/pinguino-360.webp', width: 912, height: 1146 },
  { id: 'condor', src: '/imagenes/mascotas/mascota-720.webp', small: '/imagenes/mascotas/mascota-360.webp', width: 883, height: 1024 },
  { id: 'oso', src: '/imagenes/mascotas/oso.webp', small: '/imagenes/mascotas/oso-360.webp', width: 533, height: 802 },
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
