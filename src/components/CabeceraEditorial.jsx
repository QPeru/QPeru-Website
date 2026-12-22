import './EventosSeccion.css'

export default function CabeceraEditorial({ titulo, subtitulo, imagen, imagenMovil, fondoVideo = false }) {
  return (
    <div className={`ev-hero ev-hero--archivo${fondoVideo ? ' ev-hero--video hero-blend' : ''}`}>
      {imagen && (
        <div className="ev-hero__escena" aria-hidden="true" data-animation-disabled="true">
          <div className="ev-hero__plano">
            <picture>
              {imagenMovil && <source media="(max-width: 600px)" srcSet={imagenMovil} />}
              <img src={imagen} width="2048" height="768" fetchpriority="high" alt="" draggable={false} />
            </picture>
          </div>
        </div>
      )}
      <div className="container">
        <span className="ev-hero__barra" aria-hidden="true" />
        <h1 className="ev-hero__titulo">{titulo}</h1>
        {subtitulo && <p className="ev-hero__sub">{subtitulo}</p>}
      </div>
    </div>
  )
}
