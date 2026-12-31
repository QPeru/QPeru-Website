import { useEffect, useRef } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { paginar } from '../data/paginacion'
import './ListaPaginada.css'

const etiquetas = {
  es: ['Páginas de resultados', 'Página', 'Página anterior', 'Página siguiente'],
  en: ['Result pages', 'Page', 'Previous page', 'Next page'],
  qu: ['Maskhasqa raphikuna', 'Raphi', 'Ñawpaq raphi', 'Hamuq raphi'],
}

export function useFiltrosListado() {
  const [params, setParams] = useSearchParams()
  function actualizar(cambios) {
    const siguientes = new URLSearchParams(params)
    if ('q' in cambios || 'categoria' in cambios || 'fecha' in cambios) siguientes.delete('pagina')
    for (const [clave, valor] of Object.entries(cambios)) {
      if (valor) siguientes.set(clave, valor)
      else siguientes.delete(clave)
    }
    setParams(siguientes, { replace: true, preventScrollReset: true })
  }
  return [params, actualizar]
}

export default function ListaPaginada({ resultados, children, ...props }) {
  const { lang } = useLanguage()
  const [nombre, etiqueta, anterior, siguiente] = etiquetas[lang]
  const [params, setParams] = useSearchParams()
  const { hash } = useLocation()
  const { pagina, total, tarjetas, numeros } = paginar(resultados, params.get('pagina'), hash)
  const lista = useRef(null)
  const enfocar = useRef(false)

  function irA(numero) {
    const destino = new URLSearchParams(params)
    if (numero === 1) destino.delete('pagina')
    else destino.set('pagina', numero)
    enfocar.current = true
    setParams(destino, { preventScrollReset: true })
  }

  // Al volver de un detalle, el router restaura la posición de lectura.
  useEffect(() => {
    if (!enfocar.current) return
    enfocar.current = false
    lista.current.focus({ preventScroll: true })
    lista.current.scrollIntoView({ block: 'start', behavior: 'instant' })
  }, [pagina])

  return (
    <div className="listado-paginado">
      <div {...props} ref={lista} tabIndex={-1} role="group" aria-label={`${etiqueta} ${pagina}`}>
        {tarjetas.map(children)}
      </div>
      {total > 0 && (
        <nav className="paginacion" aria-label={nombre}>
          <button type="button" aria-label={anterior} disabled={pagina === 1} onClick={() => irA(pagina - 1)}>
            <Flecha />
          </button>
          {numeros.map(numero => (
            <button type="button" key={numero} aria-label={`${etiqueta} ${numero}`}
              aria-current={pagina === numero ? 'page' : undefined}
              disabled={pagina === numero} onClick={() => irA(numero)}>
              {numero}
            </button>
          ))}
          <button type="button" aria-label={siguiente} disabled={pagina === total} onClick={() => irA(pagina + 1)}>
            <Flecha siguiente />
          </button>
        </nav>
      )}
    </div>
  )
}

function Flecha({ siguiente }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={siguiente ? 'm9 6 6 6-6 6' : 'm15 6-6 6 6 6'} />
    </svg>
  )
}
