import CabeceraEditorial from '../components/CabeceraEditorial'
import { useLanguage } from '../context/LanguageContext'
import { mostrarTrabajosQubo, publicaciones, sinPublicaciones } from '../data/publicaciones'
import portada from '../assets/nazca/portada.avif'
import seleccion from '../assets/articulos/seleccion-qubo.avif'
import deteccion from '../assets/articulos/deteccion-ransomware.avif'
import creditos from '../assets/articulos/creditos.txt?url&no-inline'
import './Articulos.css'

const ilustraciones = mostrarTrabajosQubo ? { 'qubo-stability': seleccion, 'qubo-ransomware': deteccion } : {}

const textos = {
  es: { titulo: <>Artículos <span>de QPerú</span></>, fotos: 'Créditos de imágenes' },
  en: { titulo: <>QPerú <span>Articles</span></>, fotos: 'Image credits' },
  qu: { titulo: <>QPerúp <span>qillqasqankuna</span></>, fotos: 'Rikch’ay hurquqkuna' },
}

export default function Articulos() {
  const { lang } = useLanguage()
  const texto = textos[lang]

  return (
    <section className="articulos" lang={lang} data-animation-disabled="true">
      <header className="ev">
        <CabeceraEditorial titulo={texto.titulo} imagen={portada} />
        <a className="articulos-creditos" href={creditos} target="_blank" rel="noopener noreferrer">{texto.fotos}</a>
      </header>
      <div className="articulos-lista">
        {publicaciones.length === 0 && <p className="articulos-vacio">{sinPublicaciones[lang]}</p>}
        {publicaciones.map(({ id, title, description, metadata }) => (
          <article className="articulos-tarjeta" key={id} aria-labelledby={id}>
            {ilustraciones[id] && <img src={ilustraciones[id]} alt="" width="780" height="300" />}
            <div className="articulos-cuerpo">
              <p className="articulos-fuente">{metadata.shortVenue} · {metadata.year}</p>
              <h2 id={id} lang="en">
                <a href={metadata.url} target="_blank" rel="noopener noreferrer">{title}</a>
              </h2>
              <p className="articulos-autores">{metadata.authors.join(', ')}</p>
              <p>{description[lang]}</p>
              <a className="articulos-doi" href={`https://doi.org/${metadata.doi}`} target="_blank" rel="noopener noreferrer">
                DOI {metadata.doi.slice(0, metadata.doi.lastIndexOf('.') + 1)}<wbr />{metadata.doi.split('.').at(-1)}
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
