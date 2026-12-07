import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { articulosTitulo } from '../data/navegacion'

const estados = {
  es: ['Aún no hay artículos publicados.', 'Ver noticias'],
  en: ['No articles have been published yet.', 'See the news'],
  qu: ['Manaraq qillqakuna lluqsichisqachu.', 'Chaninchikunata qhaway'],
}

export default function Articulos() {
  const { lang } = useLanguage()
  const [estado, noticias] = estados[lang] || estados.es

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
