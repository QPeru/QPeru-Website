// Minedu, Vocabulario pedagógico quechua sureño, p. 97 (collao).
const meses = [
  'Qhulla Puquy', 'Hatun Puquy', 'Pawqar Waray', 'Ayriwa', 'Aymuray', 'Inti Raymi',
  'Anta Sitwa', 'Qhapaq Sitwa', 'Quya Raymi', 'Kantaray', 'Aya Marq’ay', 'Qhapaq Raymi',
]
const dias = ['Inti', 'Killa', 'Atipa', 'Quyllur', 'Illapa', 'Ch’aska', 'K’uychi']

// Intervalos de días civiles. El formateador recibe fechas sin hora en UTC.
export function formatoPeriodo(formato, inicio, fin) {
  const desde = new Date(inicio.slice(0, 10))
  const hasta = fin ? new Date(fin.slice(0, 10)) : desde
  if (+desde === +hasta) return formato.format(desde)
  // Las versiones de ICU de Node y del navegador pueden usar espacios
  // finos o normales alrededor de la raya. El HTML inicial debe coincidir.
  if (formato.formatRange) return formato.formatRange(desde, hasta).replace(/\s*–\s*/gu, '–')
  if (inicio.slice(0, 7) === fin.slice(0, 7)) {
    return desde.getUTCDate() + '–' + formato.format(hasta)
  }
  return formato.format(desde) + ' – ' + formato.format(hasta)
}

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
