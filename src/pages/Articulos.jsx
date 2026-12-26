import { lazy } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { articulosTitulo } from '../data/navegacion'

// El boceto solo existe en desarrollo. La web pública mantiene el estado vacío.
const Boceto = import.meta.env.DEV && lazy(() => import('./BocetoArticulos'))

const estados = {
  es: ['Aún no hay artículos publicados.', 'Ver noticias'],
  en: ['No articles have been published yet.', 'See the news'],
  qu: ['Manaraqmi qillqasqakunata lluqsichiykuchu.', 'Musuq willakuykunata qhaway'],
}

export default function Articulos() {
  const { lang } = useLanguage()
  const [estado, noticias] = estados[lang] || estados.es
  if (Boceto && lang !== 'en') return <Boceto lang={lang} />

  return (
    <section className="section interior-articulos" aria-labelledby="articulos-titulo">
      <div className="container">
        <h1 id="articulos-titulo">{articulosTitulo[lang] || articulosTitulo.es}</h1>
        <p>{estado}</p>
        <Link className="btn btn-linea" to="/noticias">{noticias}</Link>
      </div>
    </section>
  )
}
