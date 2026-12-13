import { Link } from 'react-router-dom'
import logoClaros from '../assets/LOGO2 FINAL nav.svg'
import logoOscuro from '../assets/LOGO2 FINAL.svg'
import { useLanguage } from '../context/LanguageContext'
import { enlacesFooter, pieInstitucional } from '../data/footer'
import { redesFooter } from '../data/socialLinks'
import './Footer.css'

const contacto = redesFooter.find(({ id }) => id === 'email')

function IconoRed({ id, path }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      {id === 'instagram' ? (
        <g fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </g>
      ) : <path fill="currentColor" d={path} />}
    </svg>
  )
}

export default function Footer() {
  const { lang, t } = useLanguage()
  const pie = pieInstitucional[lang]

  return (
    <footer className="qi-footer" lang={lang}>
      <div className="qi-footer-rejilla">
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
            {enlacesFooter.map(({ href, [lang]: titulo }) => (
              <li key={href}><Link to={href}>{titulo}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h2>{pie.contacto}</h2>
          {contacto && <a href={contacto.href}>{contacto.href.slice('mailto:'.length)}</a>}
          <div className="social-row" role="group" aria-label={t.nav.aria.redes}>
            {redesFooter.map(({ id, label, href, path }) => {
              const externo = !href.startsWith('mailto:')
              const etiqueta = id === 'email' && lang === 'qu' ? t.footer.correo : label
              return (
                <a key={id} className="social-row-btn" href={href}
                  {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  aria-label={etiqueta} title={etiqueta}>
                  <IconoRed id={id} path={path} />
                </a>
              )
            })}
          </div>
        </div>
        <div className="qi-footer-cierre">
          <p>© {new Date().getFullYear()} QPerú. {t.footer.derechos}</p>
          <p>{t.footer.creditoWeb} <strong>Dire Espinal Pecho</strong></p>
        </div>
      </div>
    </footer>
  )
}
