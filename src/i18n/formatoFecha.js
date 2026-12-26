// Minedu, Vocabulario pedagógico quechua sureño, p. 97 (collao).
const meses = [
  'Qhulla Puquy', 'Hatun Puquy', 'Pawqar Waray', 'Ayriwa', 'Aymuray', 'Inti Raymi',
  'Anta Sitwa', 'Qhapaq Sitwa', 'Quya Raymi', 'Kantaray', 'Aya Marq’ay', 'Qhapaq Raymi',
]
const dias = ['Inti', 'Killa', 'Atipa', 'Quyllur', 'Illapa', 'Ch’aska', 'K’uychi']

export function crearFormatoFecha(idioma, opciones = {}) {
  if (idioma !== 'qu') return new Intl.DateTimeFormat(idioma === 'en' ? 'en-US' : 'es-PE', opciones)

  // Intl resuelve la zona horaria. Los nombres de los meses varían entre
  // implementaciones de «qu» y algunas vuelven al idioma del navegador.
  const { dateStyle, timeZone } = opciones
  const { weekday, day, month, year } = dateStyle
    ? { day: 'numeric', month: dateStyle === 'medium' ? 'short' : 'long', year: 'numeric' }
    : opciones
  const calendario = new Intl.DateTimeFormat('en-CA', {
    timeZone, year: 'numeric', month: 'numeric', day: 'numeric',
  })

  return {
    format(fecha) {
      const partes = Object.fromEntries(calendario.formatToParts(fecha).map(({ type, value }) => [type, Number(value)]))
      const texto = []
      if (weekday) {
        const indice = new Date(Date.UTC(partes.year, partes.month - 1, partes.day)).getUTCDay()
        const nombre = dias[indice]
        texto.push(weekday === 'short' ? nombre.slice(0, nombre.startsWith('Ch’') ? 4 : 3) : nombre + ' p’unchaw')
      }
      if (day) texto.push(day === '2-digit' ? String(partes.day).padStart(2, '0') : partes.day)
      if (month) {
        const nombre = meses[partes.month - 1]
        texto.push(month === 'short' ? nombre.split(' ').map(p => p.slice(0, 3)).join(' ') : nombre)
      }
      if (year) texto.push(partes.year)
      return texto.join(' ')
    },
  }
}
