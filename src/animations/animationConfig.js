// Distancias máximas en px. El límite proporcional evita descubrir los bordes
// de medios pequeños. El texto conserva el desplazamiento del documento.
export const layers = {
  background: { speed: .15, limit: 48, ratio: .055 },
  stars: { speed: .25, limit: 36, ratio: .045 },
  decoration: { speed: .40, limit: 26, ratio: .065 },
  object: { speed: .55, limit: 20, ratio: .05 },
  image: { speed: .75, limit: 14, ratio: .027 },
  card: { speed: .95, limit: 4, ratio: .02 },
  text: { speed: 1, limit: 0, ratio: 0 },
}

export function motionProfile(width) {
  // scrub es la constante de tiempo del seguimiento en ms. La capa cubre
  // el 90% del recorrido en unos 2,3 × scrub, independientemente de los FPS.
  if (width <= 700) return { depth: .25, time: .72, travel: .55, scrub: 240, compact: true }
  if (width <= 1100) return { depth: .6, time: .85, travel: .8, scrub: 340 }
  return { depth: 1, time: 1, travel: 1, scrub: 460 }
}

// Tiempos en ms salvo data-reveal-delay, que se expresa en segundos.
export const ease = 'cubic-bezier(.22, .88, .36, 1)'
export const maxStagger = 420
export const reveals = {
  graphic:    { delay: 80, duration: 960, y: 0 },
  fade:       { delay: 120, duration: 500, y: 10, stagger: 40 },
  characters: { delay: 160, duration: 1100, percent: 105, stagger: 28, ease: 'cubic-bezier(.22,1,.36,1)' },
  words:      { delay: 180, duration: 900, percent: 100, stagger: 65 },
  subtitle:   { delay: 260, duration: 700, y: 16, stagger: 50 },
  lines:      { delay: 340, duration: 700, y: 18, stagger: 80 },
  image:      { delay: 400, duration: 750, stagger: 55 },
  card:       { delay: 480, duration: 600, y: 20, stagger: 65 },
  button:     { delay: 560, duration: 650, y: 16, stagger: 45 },
}

export const sceneSelector = [
  'section', 'footer', '[data-scene]', '.ev-hero', '.ev-propuesta', '.nt-articulo__cabecera',
  '.investigacion-portada', '.acerca-cabecera', '.nt-articulo__lectura', '.nt-cuerpo', '.unete-cierre',
].join(', ')
const excluded = [
  '[data-animation-disabled="true"]', 'dialog', '[role="dialog"]', '[role="status"]', '.solo-lectores',
  '.qcc-card', '.rex-herramientas', '.rex-recorrido', '.rex-lateral', '.rex-listado', '.rex-mundo', '.rex-camara',
  '.area-toc', '.regla-mas', '.agenda-controles', '.ev-filtros', '.nt-planeta__vista',
].join(', ')

// Elementos internos de una composición que ya se desplaza como una unidad.
const internal = [
  '.qi-footer-logo img', '.agenda-mascota img', '.unete-personaje img', '.qi-mapa img', '.reglamento-hero__palacio img',
  '.ev-hero__plano img', '.agenda-fondo img', '.nt-articulo__autor img', '.unete-acceso img', '.acerca-presentacion h1 img',
  '.qi-evento-meta time', '.nt-articulo__meta time', '.investigacion-foto img', '.unete-acceso small',
].join(', ')

export const cards = [
  'article:not(.nt-articulo, .agenda-lamina)', '.card', '.colab-card', '.acerca-panel', '.acerca-atributos > div',
  '.interior-organizacion li', '.area-lista > li', '.qi-bento > li', '.qi-retratos > li', '.qi-red-confirmada > li',
  '.reglas > li', '.unete-beneficios > li', '.investigacion-equipo > li', '.investigacion-lineas > li',
  '.investigacion-metodo > li', '.investigacion-reclutamiento', '.investigacion-indice li',
].join(', ')

const labels = [
  '.eyebrow', '.qi-etiqueta', '.unete-etiqueta', '.rex-etiqueta', '.investigacion-marca', '.reglamento-hero__ceja',
  '.qmv-kicker', '.nt-articulo__categoria', '.agenda-categoria', '.ev-badge', '.nt-card__tipo', '.qi-evento-meta',
  '.regla-n', '.tm-rol', '.tm-uni', '.investigacion-cargo', '.qi-retratos li > span', '.nt-articulo__meta',
  '.qi-footer li', '.qi-footer .social-row', '.qi-footer-rejilla > div > a[href^="mailto:"]',
  'small', 'label', 'figcaption', 'time', 'dt',
].join(', ')
const actions = [
  'button:not([aria-pressed], [aria-expanded], [aria-controls], [aria-haspopup], .qhero-media-control)',
  '.btn', '.qi-enlace', '.nt-enlace', '.ev-propuesta__btn', '.agenda-enlace', '.unete-acceso', '[role="button"]',
].join(', ')

// Integración con los componentes existentes. Las directivas explícitas tienen
// prioridad. Los controles con animación propia no son llamadas a la acción.
const defaults = [
  [cards, 'card', 'card'],
  [labels, 'fade'],
  ['h1', 'characters'],
  ['h2', 'words'],
  ['h3, h4, .acerca-panel-titulo', 'subtitle'],
  ['p, dd', 'lines'],
  ['.interior-articulos .btn, .investigacion-cta, .investigacion-enlace', 'button', 'card'],
  [actions, 'button'],
  ['.qi-footer-logo', 'graphic', 'decoration'],
  ['.campo-estelar, .agenda-estrellas, .reglamento-energia--campo, .nt-articulo-cielo > div', null, 'stars'],
  ['.qhero-media__poster, .qhero-media__video, .agenda-fondo, .nt-articulo__fondo img, .unete-panel-imagen img, .ev-hero__plano', null, 'background'],
  ['.qi-grafico, .nt-hero__arquitectura, .reglamento-hero__palacio, .agenda-escena, .unete-personaje, .qi-mapa, .investigacion-separador', 'graphic', 'decoration'],
  ['.investigacion-atomo, .investigacion-chacana-lateral, .tm-nivel__bar, .ev-hero__barra, .area-h__num', null, 'decoration'],
  ['.nt-hero__planeta, .qmv-art, .qcc-stage, .rex-escenario', 'graphic', 'object'],
  ['.nt-card__foto, img', 'image', 'image'],
]

export const candidates = ['[data-reveal]', '[data-parallax]', '[data-parallax-speed]', '[data-reveal="stagger"] > *', ...defaults.map(([selector]) => selector)].join(', ')

export function classify(element) {
  const { reveal, parallax, parallaxSpeed } = element.dataset
  if (element.closest(excluded)) return null
  if (!reveal && !parallax && element.matches(internal)) return null
  const [, entry, layer] = defaults.find(([selector]) => element.matches(selector)) || []
  const stagger = element.parentElement?.dataset.reveal === 'stagger'
  return {
    entry: reveal || entry || (stagger ? 'card' : null),
    layer: parallax || layer || (parallaxSpeed != null ? 'decoration' : null),
    stagger,
  }
}
