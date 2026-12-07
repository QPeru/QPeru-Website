import { Link } from 'react-router-dom'
import logoClaros from '../assets/LOGO2 FINAL nav.svg'
import logoOscuro from '../assets/LOGO2 FINAL.svg'
import { useLanguage } from '../context/LanguageContext'
import { presentacion } from '../data/presentacion'
import { socialLinks } from '../data/socialLinks'
import SocialDock from './SocialDock'

const contacto = socialLinks.find(({ href }) => href.startsWith('mailto:'))
const enlaces = [
  ['/acerca-de', 'Acerca de', 'About us'],
  ['/eventos', 'Eventos Anteriores', 'Past events'],
  ['/noticias', 'Noticias', 'News'],
  ['/solicitud', 'Únete', 'Join us'],
]

export default function FooterInstitucional() {
  const { lang, t } = useLanguage()
  const idioma = lang === 'en' ? 'en' : 'es'
  const { pie } = presentacion[idioma]
  return (
    <footer className="qi-footer" lang={idioma}>
      <div className="qi-ancho qi-footer-rejilla">
        <div>
          <Link to="/" className="qi-footer-logo">
            <img src={logoClaros} className="qi-logo-claro" alt="QPerú" loading="lazy" />
            <img src={logoOscuro} className="qi-logo-oscuro" alt="QPerú" loading="lazy" />
          </Link>
          <p>{pie.texto}</p>
        </div>
        <nav aria-label={pie.navegacion}>
          <h2>{pie.navegacion}</h2>
          <ul>
            {enlaces.map(([ruta, es, en]) => <li key={ruta}><Link to={ruta}>{idioma === 'en' ? en : es}</Link></li>)}
            <li><Link to="/reglamento">{pie.reglamento}</Link></li>
          </ul>
        </nav>
        <div>
          <h2>{pie.contacto}</h2>
          {contacto && <a href={contacto.href}>{contacto.href.slice(7)}</a>}
          <SocialDock />
        </div>
        <div className="qi-footer-cierre">
          <p lang={lang}>© {new Date().getFullYear()} QPerú. {t.footer.derechos}</p>
          <p>{t.footer.creditoWeb || 'Diseñador y Desarrollador Web'} <strong>Dire Espinal Pecho</strong></p>
        </div>
      </div>
    </footer>
  )
}
