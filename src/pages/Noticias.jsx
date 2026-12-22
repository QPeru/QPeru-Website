import { Navigate, useSearchParams } from 'react-router-dom'
import NoticiasSeccion from '../components/NoticiasSeccion'
import { useRutaLocal } from '../context/LanguageContext'
import { NOTICIAS, rutaNoticia } from '../data/noticias'

// Página de Noticias (subíndice del menú "Blog").
// Toda la maquetación vive en NoticiasSeccion.jsx y todo el contenido
// editable en src/data/noticias.js; aquí solo se monta la sección.
export default function Noticias() {
  const [params] = useSearchParams()
  const ruta = useRutaLocal()
  const slug = params.get('noticia')
  if (slug && NOTICIAS.some((noticia) => noticia.slug === slug)) {
    return <Navigate to={ruta(rutaNoticia(slug))} replace />
  }
  return <NoticiasSeccion />
}
