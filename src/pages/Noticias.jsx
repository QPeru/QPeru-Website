import { Navigate, useSearchParams } from 'react-router-dom'
import NoticiasSeccion from '../components/NoticiasSeccion'
import { NOTICIAS, rutaNoticia } from '../data/noticias'

// Página de Noticias (subíndice del menú "Blog").
// La maquetación vive en NoticiasSeccion.jsx y los textos en
// src/data/noticias.js, src/data/noticias/ y src/data/cuerposNoticias.js.
export default function Noticias() {
  const [params] = useSearchParams()
  const slug = params.get('noticia')
  if (slug && NOTICIAS.some((noticia) => noticia.slug === slug)) {
    return <Navigate to={rutaNoticia(slug)} replace />
  }
  return <NoticiasSeccion />
}
