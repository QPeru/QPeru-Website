import { useLanguage } from '../context/LanguageContext'
import { fotos } from '../data/fotos'
import MiembrosEquipo from './Miembrosequipo'
import './Equipo.css'

export default function Equipo({ area }) {
  const { t } = useLanguage()
  return (
    <>
      {!area && (
        <section className="section hero-blend" id="equipo">
          <div className="container"><h1>{t.equipo.title}</h1></div>
        </section>
      )}
      <section className="section section-humo equipo-lista" id="equipo-area">
        <div className="container">
          <MiembrosEquipo fotos={fotos} tema="oscuro" area={area} />
        </div>
      </section>
    </>
  )
}
