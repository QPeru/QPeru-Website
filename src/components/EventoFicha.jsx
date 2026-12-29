import { useLanguage } from '../context/LanguageContext'
import { crearFormatoFecha, formatoPeriodo } from '../i18n/formatoFecha'
import './EventoFicha.css'

const calendario = 'M4.5 5h15A1.5 1.5 0 0 1 21 6.5v13a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 19.5v-13A1.5 1.5 0 0 1 4.5 5ZM3 10h18M7.5 2.5v5m9-5v5'
const ubicacion = 'M19 9c0 5-7 13-7 13S5 14 5 9a7 7 0 1 1 14 0ZM15 9a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z'

function Icono({ trazo }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5"
      strokeLinecap="round" strokeLinejoin="round">
      <path d={trazo} />
    </svg>
  )
}

export function IconoCalendario() {
  return <Icono trazo={calendario} />
}

export function CategoriaEvento({ evento }) {
  const { lang, t } = useLanguage()
  const categoria = t.eventosSeccion.categorias[evento.categoria] || evento.categoria
  const presencial = { es: 'presencial', en: 'In person', qu: 'Kikinpi' }
  return (
    <span className="evento-categoria">
      {categoria}{evento.presencial && ` ${presencial[lang]}`}
    </span>
  )
}

export function TituloEvento({ evento, as: Encabezado }) {
  const titulo = evento.tituloBreve || evento.titulo
  const palabras = titulo.split(' ')
  const pausa = palabras.findIndex(palabra => /[:?]$/.test(palabra)) + 1
  const corte = titulo.startsWith('Qiskit Fall Fest ') ? 3 : pausa || Math.max(1, Math.floor(palabras.length / 2))
  const inicio = palabras.slice(0, corte).join(' ')
  const final = palabras.slice(corte).join(' ')
  const longitud = Math.max(inicio.length, final.length)
  return (
    <Encabezado className="evento-titulo" lang={evento.idiomaTitulo || evento.idioma}
      data-largo={longitud > 18 ? 'largo' : longitud > 10 ? 'medio' : 'corto'}>
      {inicio}{final && <> <span>{final}</span></>}
    </Encabezado>
  )
}

export function DatosEvento({ evento, compacto = false }) {
  const { lang } = useLanguage()
  const { fecha_inicio: inicio, fecha_fin: fin, ciudad, lugar, modalidad } = evento
  // Tomar el día y las horas locales de la sede, sin convertirlos al huso del visitante.
  const periodo = month => formatoPeriodo(crearFormatoFecha(lang, {
    day: 'numeric', month, year: 'numeric', timeZone: 'UTC',
  }), inicio, fin)
  const fecha = inicio && periodo('long')
  const fechaBreve = compacto && inicio && periodo('short')
  const horario = [inicio, fin].map(iso => iso?.slice(11, 16)).filter(Boolean).join('–')
  const sitio = (compacto && ciudad) || lugar || modalidad || ciudad
  if (!fecha && !sitio) return null

  return (
    <ul className="evento-datos">
      {fecha && (
        <li>
          <IconoCalendario />
          <time dateTime={inicio}>
            <span className="evento-fecha">{fecha}</span>
            {fechaBreve && <span className="evento-fecha-breve">{fechaBreve}</span>}
            {horario && <> <span className="evento-hora">· {horario} h</span></>}
          </time>
        </li>
      )}
      {sitio && <li><Icono trazo={ubicacion} /><span>{sitio}</span></li>}
    </ul>
  )
}
