// Tamaños en KiB. Los límites de navegación cubren el mayor perfil y
// ambos temas. Los tiempos se evalúan sobre la mediana de cada escenario.
export const limits = {
  js: 120, css: 18, fonts: 120, three: 140, christmas: 8, models: 512,
  tbt: 100, cls: .05, lcp: 2500, fcp: 1500,
}

// JavaScript inicial gzip, CSS inicial gzip, imágenes y total de navegación.
const article = [102, 15, 450, 650]
const team = [110, 16, 540, 3550]
const budgets = {
  '/': [120, 17, 760, 3700],
  '/mision': [110, 18, 150, 3200],
  '/acerca-de': [103, 12, 95, 280],
  '/organizacion': [100, 10, 150, 3150],
  '/sobre-nosotros': team,
  '/sobre-nosotros#area-investigacion': [110, 16, 510, 735],
  '/eventos': [106, 14, 710, 900],
  '/proximos-eventos': [106, 13, 800, 980],
  '/noticias': [105, 13, 780, 1200],
  '/reglamento': [109, 13, 365, 600],
  '/articulos': [100, 10, 55, 215],
  '/solicitud': [106, 14, 825, 1024],
  '/noticias/computacion-cuantica-utec': [102, 15, 530, 720],
}

export function budgetFor(route) {
  const [js, css, images, total] = budgets[route] ||
    (route.startsWith('/noticias/') ? article : route.startsWith('/sobre-nosotros#') ? team : [120, 18, 550, 1200])
  return { js, css, images, total }
}

export function median(values) {
  const numbers = values.filter(Number.isFinite).sort((a, b) => a - b)
  if (!numbers.length) return null
  const half = Math.floor(numbers.length / 2)
  return numbers.length % 2 ? numbers[half] : (numbers[half - 1] + numbers[half]) / 2
}
