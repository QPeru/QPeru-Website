import { mascotas } from './mascotas'
import { PEOPLE } from './team'

export const reconocimientoQoders = {
  id: 'qoders-qhack-2026',
  noticia: 'qoders-qhack-2026',
  activo: true,
  equipo: 'Qoders',
  ranking: 'Top 70 worldwide',
  anio: 2026,
  competencia: 'QHack 2026 — Quantum Coding Championship',
  qu: {
    ranking: 'Tiqsi muyupi 70 aswan allin huñukunamanta huknin',
    competencia: 'QHack 2026 — Computación cuánticapaq código qillqay atipanakuy',
  },
  organizador: 'Xanadu',
  imagenes: {
    // Volcán Misti · Daniel Reynaga, Pexels photo 27054092.
    paisaje: '/imagenes/reconocimientos/misti.webp',
    mascota: mascotas.find(({ id }) => id === 'oso').src,
  },
  integrantes: [
    { nombre: 'Kelvin Cahuana', url: 'https://www.linkedin.com/in/kelvin-andrei-cahuana-condori/' },
    { nombre: 'Maria Pareja', url: 'https://www.linkedin.com/in/mariajpareja/' },
    { nombre: 'Renzo Cienfuegos', url: PEOPLE.renzo.cv.linkedin },
  ],
  estadisticas: [
    { icono: 'mundo', valor: '113', es: 'Países representados', en: 'Countries represented', qu: 'Mama llaqtakuna' },
    { icono: 'personas', valor: '3,580', es: 'Participantes registrados', en: 'Registered participants', qu: 'Sutinta qillqachikuqkuna' },
    { icono: 'equipos', valor: '1,700', es: 'Equipos', en: 'Teams', qu: 'Huñukuna' },
    { icono: 'rayo', valor: '8', es: 'Días de desafíos cuánticos', en: 'Days of quantum challenges', qu: 'Computación cuánticapi atipanakuy p’unchawkuna' },
  ],
}
