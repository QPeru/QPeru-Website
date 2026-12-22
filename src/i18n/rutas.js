// Secciones con versión en inglés en su propia URL (/en/...). El resto del
// sitio comparte una sola URL para todas las lenguas y el idioma se elige en
// el navbar. Módulo sin dependencias: lo usan el cliente, el servidor y los
// scripts de Node (prerender, pruebas).
export const RUTAS_EN = ['/mision', '/reglamento', '/proximos-eventos', '/noticias', '/sobre-nosotros', '/solicitud']

export const normalizePath = (path) => path.replace(/\/+$/, '').toLowerCase() || '/'

/** Indica si una ruta sin prefijo tiene gemela en inglés (incluye /noticias/:slug). */
export const tieneIngles = (base) => RUTAS_EN.some((ruta) => base === ruta || base.startsWith(`${ruta}/`))

/** Separa el prefijo /en: devuelve la ruta base normalizada y si la URL está en inglés. */
export function separarRuta(pathname) {
  const ruta = normalizePath(pathname)
  if (ruta === '/en' || ruta.startsWith('/en/')) {
    const base = ruta.slice(3) || '/'
    if (tieneIngles(base)) return { base, en: true }
  }
  return { base: ruta, en: false }
}

/** Enlace interno en el idioma activo: añade /en a las secciones con versión inglesa. */
export function rutaLocal(href, lang) {
  if (lang !== 'en' || !href?.startsWith('/') || href.startsWith('/en/')) return href
  const corte = href.search(/[?#]/)
  const ruta = corte < 0 ? href : href.slice(0, corte)
  return tieneIngles(normalizePath(ruta)) ? `/en${ruta}${corte < 0 ? '' : href.slice(corte)}` : href
}

/** Ruta equivalente de una ruta base en otra lengua (es y qu comparten la URL sin prefijo). */
export const rutaAlterna = (base, lang) => (lang === 'en' && tieneIngles(base) ? `/en${base}` : base)
