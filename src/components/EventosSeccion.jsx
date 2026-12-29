import { useMemo, useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { EVENTOS, localizarEvento } from '../data/eventos'
import { diasEvento } from '../data/diasEvento'
import EventCard from './EventCard'
import CalendarioEventos from './CalendarioEventos'
import CabeceraEditorial from './CabeceraEditorial'
import './EventosSeccion.css'

// Iconos (SVG en línea, sin librerías)
const Icono = ({ d, ...props }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d={d} />
  </svg>
)

const ICONO_BUSCAR = 'M16.5 16.5 21 21M18.5 11a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z'

const etiquetaCategoria = { es: 'Categoría', en: 'Category', qu: 'Niraq' }
const normalizar = (texto) => texto.replace(/['ʼ]/gu, '’').toLowerCase().trim()

// La fecha ISO conserva el día y la hora de la sede. Los eventos sin fecha van al final.
const archivoPorFecha = EVENTOS.map(ev => ({ ...ev, dias: diasEvento(ev) })).sort((a, b) =>
  (b.fecha_inicio ?? '').localeCompare(a.fecha_inicio ?? '')
)

// Filtro por categoría. "Otros" = todo lo que no esté en las nombradas.
const FILTROS = [
  { id: 'todos', categorias: null },
  { id: 'talleres', categorias: ['taller'] },
  { id: 'charlas', categorias: ['charla'] },
  { id: 'hackathons', categorias: ['hackathon'] },
  { id: 'otros', excluir: ['taller', 'charla', 'hackathon'] }
]

export default function EventosSeccion() {
  const { t, lang } = useLanguage()
  const s = t.eventosSeccion
  const [primera, ...resto] = s.hero.titulo.split(' ')

  const archivo = useRef(null)
  const [params, setParams] = useSearchParams()
  const filtro = FILTROS.find(item => item.id === params.get('categoria'))?.id || 'todos'
  const busqueda = params.get('q') || ''

  // Una sola entrada en el historial conserva la consulta y la posición
  // del listado al volver de una crónica, incluso con el botón del navegador.
  function actualizar(cambios) {
    const siguientes = new URLSearchParams(params)
    for (const [clave, valor] of Object.entries(cambios)) {
      if (valor) siguientes.set(clave, valor)
      else siguientes.delete(clave)
    }
    // Con el calendario fijo se puede escoger un día desde el final del listado.
    if (cambios.fecha && archivo.current.getBoundingClientRect().top < 0) {
      archivo.current.scrollIntoView({ behavior: 'instant', block: 'start' })
    }
    setParams(siguientes, { replace: true, preventScrollReset: true })
  }

  const coincidencias = useMemo(() => {
    const regla = FILTROS.find((f) => f.id === filtro) || FILTROS[0]
    const q = normalizar(busqueda)

    return archivoPorFecha.map(ev => localizarEvento(ev, lang)).filter((ev) => {
      const okCat = regla.categorias
        ? regla.categorias.includes(ev.categoria)
        : regla.excluir
          ? !regla.excluir.includes(ev.categoria)
          : true

      const okQ =
        !q || normalizar(`${ev.titulo} ${ev.descripcion} ${ev.lugar || ''} ${ev.ciudad || ''}`).includes(q)

      return okCat && okQ
    })
  }, [filtro, busqueda, lang])

  const seleccion = params.get('fecha')
  const delDia = seleccion ? coincidencias.filter(ev => ev.dias.includes(seleccion)) : []
  const fecha = delDia.length ? seleccion : null
  const visibles = fecha ? delDia : coincidencias

  return (
    <section className="ev" id="eventos">
      <CabeceraEditorial titulo={<>{primera} <span>{resto.join(' ')}</span></>} subtitulo={s.hero.subtitulo}
        imagen="/imagenes/eventos/archivo/auditorio-cuantico.webp" imagenMovil="/imagenes/eventos/archivo/auditorio-cuantico-movil.webp" />

      {/* Filtros + rejilla */}
      <div className="ev-cuerpo">
        <div className="container">
          <div className="ev-archivo" ref={archivo}>
            <CalendarioEventos eventos={coincidencias} fecha={fecha} params={params} actualizar={actualizar} />

            <div className="ev-filtros">
              <select className="ev-categoria" aria-label={s.filtros.etiqueta} value={filtro}
                onChange={e => actualizar({ categoria: e.target.value === 'todos' ? '' : e.target.value, fecha: null })}>
                {FILTROS.map(({ id }) => (
                  <option key={id} value={id}>{id === 'todos' ? etiquetaCategoria[lang] : s.filtros[id]}</option>
                ))}
              </select>

              <div className="ev-buscar">
                <Icono className="ev-buscar__icono" d={ICONO_BUSCAR} />
                <input
                  type="search"
                  className="ev-buscar__input"
                  value={busqueda}
                  placeholder={s.filtros.buscarPlaceholder}
                  aria-label={s.filtros.buscar}
                  onChange={(e) => actualizar({ q: e.target.value, fecha: null })}
                />
              </div>
            </div>

            {visibles.length > 0 ? (
              <div className="ev-grid" aria-live="polite">
                {visibles.map((evento) => (
                  <EventCard key={evento.id} evento={evento} />
                ))}
              </div>
            ) : (
              <div className="ev-vacio" role="status">
                <h2>{s.estados.vacioTitulo}</h2>
                <p>{s.estados.vacioTexto}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
