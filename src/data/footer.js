import { navegacion } from './navegacion'

const grupos = Object.fromEntries(navegacion.map((grupo) => [grupo.key, grupo]))

export const enlacesFooter = [
  { href: grupos.acercaDe.href, es: 'Acerca de', en: 'About us', qu: 'Ñuqaykumanta' },
  grupos.eventos.children.find(({ href }) => href === grupos.eventos.href),
  grupos.publicaciones.children.find(({ href }) => href === '/noticias'),
  { href: grupos.solicitud.href, es: 'Únete', en: 'Join us', qu: 'Huñukuy' },
  grupos.acercaDe.children.find(({ href }) => href === '/reglamento'),
]

export const pieInstitucional = {
  es: {
    texto: 'Comunidad peruana que comparte conocimiento y abre espacios para aprender computación cuántica.',
    navegacion: 'Explora QPerú',
    contacto: 'Contacto y redes',
  },
  en: {
    texto: 'A Peruvian community that shares knowledge and creates opportunities to learn quantum computing.',
    navegacion: 'Explore QPerú',
    contacto: 'Contact and social media',
  },
  qu: {
    texto: 'Piruwpi huk ayllum kayku. Yachasqaykuta willayku, computación cuánticata kuska yachakunapaq huñunakuykunata wakichiyku.',
    navegacion: 'QPerúta riqsiy',
    contacto: 'Rimanakuna llikakuna',
  },
}
