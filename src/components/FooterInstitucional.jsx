import { Link } from 'react-router-dom'
import logoClaros from '../assets/LOGO2 FINAL nav.svg'
import logoOscuro from '../assets/LOGO2 FINAL.svg'
import { useLanguage } from '../context/LanguageContext'
import { presentacion } from '../data/presentacion'
import { socialLinks } from '../data/socialLinks'
import SocialDock from './SocialDock'

const contacto = socialLinks.find(({ href }) => href.startsWith('mailto:'))
const enlaces = [
  ['/acerca-de', { es: 'Acerca de', en: 'About us', qu: 'Ñuqanchikmanta' }],
  ['/eventos', { es: 'Eventos Anteriores', en: 'Past events', qu: 'Kanraq llamkanakuykuna' }],
  ['/noticias', { es: 'Noticias', en: 'News', qu: 'Chaninchikuna' }],
  ['/solicitud', { es: 'Únete', en: 'Join us', qu: 'Ayninkuy' }],
]

export default function FooterInstitucional() {
  const { lang: idioma, t } = useLanguage()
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
            {enlaces.map(([ruta, titulo]) => <li key={ruta}><Link to={ruta}>{titulo[idioma]}</Link></li>)}
            <li><Link to="/reglamento">{pie.reglamento}</Link></li>
          </ul>
        </nav>
        <div>
          <h2>{pie.contacto}</h2>
          {contacto && <a href={contacto.href}>{contacto.href.slice(7)}</a>}
          <SocialDock />
        </div>
        <div className="qi-footer-cierre">
          <p>© {new Date().getFullYear()} QPerú. {t.footer.derechos}</p>
          <p>{t.footer.creditoWeb} <strong>Dire Espinal Pecho</strong></p>
        </div>
      </div>
    </footer>
  )
}
