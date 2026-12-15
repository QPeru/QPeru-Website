import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { localizarNoticia } from '../data/noticias'

let festejoVisto = false
const colores = ['#ffcf83', '#e8ae58', '#c91f32', '#f8f6f5']
const confeti = Array.from({ length: 40 }, (_, i) => ({
  '--festejo-x': `${(i * 37 % 97) + 1}%`,
  '--festejo-viento': `${(i * 17 % 91) - 45}px`,
  '--festejo-giro': `${i % 2 ? 380 : -380}deg`,
  '--festejo-espera': `-${i * 359 % 3600}ms`,
  '--festejo-duracion': `${2700 + i * 173 % 1700}ms`,
  backgroundColor: colores[i % colores.length],
}))
const globos = Array.from({ length: 8 }, (_, i) => ({
  '--globo-x': `${[5, 12, 24, 36, 64, 76, 88, 95][i]}%`,
  '--globo-viento': `${(i * 29 % 81) - 40}px`,
  '--globo-espera': `-${[4500, 1400, 6300, 300, 6200, 800, 3100, 5100][i]}ms`,
  '--globo-duracion': `${7000 + i * 383 % 2000}ms`,
  '--globo-color': colores[i % 3],
}))

export default function FestejoInicio({ noticia }) {
  const dialogo = useRef(null)
  const { lang } = useLanguage()
  const { titulo, resumen, slug, idioma } = localizarNoticia(noticia, lang)
  const ingles = idioma === 'en'

  useEffect(() => {
    const ventana = dialogo.current
    if (!festejoVisto && !ventana.open) ventana.showModal()
  }, [])

  function cerrar() {
    festejoVisto = true
    dialogo.current.close()
  }

  return (
    <dialog className="inicio-festejo" ref={dialogo} lang={idioma} aria-labelledby="inicio-festejo-titulo"
      aria-describedby="inicio-festejo-resumen" onClose={() => { festejoVisto = true }}>
      <div className="inicio-confeti" aria-hidden="true">
        {confeti.map((style, i) => <i key={i} style={style} />)}
        {globos.map((style, i) => <span className="inicio-globo" key={i} style={style} />)}
      </div>
      <div className="inicio-festejo__contenido">
        <button className="inicio-festejo__cerrar" type="button" onClick={cerrar} aria-label={ingles ? 'Close celebration' : 'Cerrar festejo'}>
          <span aria-hidden="true">×</span>
        </button>
        <p className="inicio-festejo__etiqueta">{ingles ? 'Breaking news' : 'Última hora'}</p>
        <h2 id="inicio-festejo-titulo">{titulo}</h2>
        <p id="inicio-festejo-resumen">{resumen}</p>
        <Link className="inicio-festejo__enlace" to={`/noticias?noticia=${encodeURIComponent(slug)}`} onClick={cerrar}>
          {ingles ? 'Read more' : 'Ver más'}
        </Link>
      </div>
    </dialog>
  )
}
