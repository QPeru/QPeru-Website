import { useLanguage } from '../context/LanguageContext'
import HeroVideo from './HeroVideo'

export default function Hero() {
  const { t } = useLanguage()
  const h = t.hero

  const bajar = () => {
    // La portada no tiene ancla fija: baja a la segunda sección del main
    const siguiente = document.querySelector('main > section:nth-of-type(2)')
    const behavior = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
    if (siguiente) siguiente.scrollIntoView({ behavior, block: 'start' })
    else window.scrollTo({ top: window.innerHeight, behavior })
  }

  return (
    <section className="qhero" id="inicio">
      <div className="qhero-inner">

        <h1 className="qhero-title">
        <span className="qhero-line1"><span>Q</span>Peru</span>
        </h1>

      </div>

      <button type="button" className="qhero-scroll" onClick={bajar} aria-label={h.bajar}>
        <span>{h.scroll}</span>
        <i aria-hidden="true" />
      </button>
      <HeroVideo pausar={h.pausarFondo} reproducir={h.reproducirFondo} />
    </section>
  )
}
