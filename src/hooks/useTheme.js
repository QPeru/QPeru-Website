import { useCallback, useSyncExternalStore } from 'react'

// El tema vive en el atributo data-theme de <html>. public/theme-init.js lo aplica
// antes del primer pintado; aquí solo se lee y se cambia, así el DOM es siempre la
// fuente de verdad. Sin atributo = oscuro (el predeterminado del sitio).
//
// No hay un Provider de React a propósito: si el tema viajara por contexto, su
// cambio durante la hidratación alcanzaría las rutas lazy aún sin hidratar dentro
// de <Suspense> (error #421) y React las volvería a renderizar desde cero. Cada
// componente que muestra el tema se suscribe por su cuenta, y las escenas animadas
// solo escuchan el cambio para repintarse (suscribirTema), sin estado de React.
const CLAVE = 'qperu-theme'
const COLOR_BARRA = { dark: '#0E0E0F', light: '#F5F1E8' }
const oyentes = new Set()

export function leerTema() {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'
}

function alGuardarEnOtraPestana(evento) {
  if (evento.key === CLAVE) aplicarTema(evento.newValue === 'light' ? 'light' : 'dark', false)
}

// Avisa a `oyente` cada vez que cambia el tema; devuelve la función para dejar de escuchar.
export function suscribirTema(oyente) {
  if (oyentes.size === 0) window.addEventListener('storage', alGuardarEnOtraPestana)
  oyentes.add(oyente)
  return () => {
    oyentes.delete(oyente)
    if (oyentes.size === 0) window.removeEventListener('storage', alGuardarEnOtraPestana)
  }
}

export function aplicarTema(tema, guardar = true) {
  const raiz = document.documentElement
  // Sin transiciones durante el cambio: si no, decenas de colores y sombras
  // se animarían a la vez. Se reactivan dos cuadros después (ver index.css).
  raiz.classList.add('tema-cambiando')
  requestAnimationFrame(() => requestAnimationFrame(() => raiz.classList.remove('tema-cambiando')))
  if (tema === 'light') raiz.setAttribute('data-theme', 'light')
  else raiz.removeAttribute('data-theme')
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', COLOR_BARRA[tema])
  if (guardar) {
    try { localStorage.setItem(CLAVE, tema) } catch { /* almacenamiento bloqueado */ }
  }
  oyentes.forEach((oyente) => oyente(tema))
}

// En el servidor y durante la hidratación el tema es 'dark' (igual que el HTML
// prerenderizado); justo después React vuelve a renderizar con el valor real del DOM.
const temaDelServidor = () => 'dark'

export function useTheme() {
  const theme = useSyncExternalStore(suscribirTema, leerTema, temaDelServidor)
  const setTheme = useCallback((tema) => aplicarTema(tema), [])
  const toggleTheme = useCallback(() => aplicarTema(leerTema() === 'dark' ? 'light' : 'dark'), [])
  return { theme, setTheme, toggleTheme }
}
