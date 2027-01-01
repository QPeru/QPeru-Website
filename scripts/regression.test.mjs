import test from 'node:test'
import assert from 'node:assert/strict'
import { readdir, readFile } from 'node:fs/promises'
import { seasonAt, untilMidnight } from '../src/seasons/calendar.js'
import { inicioConvocatoria, tiempoParaConvocatoria } from '../src/data/convocatoria.js'
import { frameMonitor, initialLevel } from '../src/performance/quality.js'
import { layers, motionProfile, reveals } from '../src/animations/animationConfig.js'
import { content } from '../src/i18n/content.js'
import { crearFormatoFecha, formatoPeriodo } from '../src/i18n/formatoFecha.js'
import { valores } from '../src/data/valores.js'
import { reglamento } from '../src/data/reglamento.js'
import { cronicas } from '../src/data/cronicas.js'
import { diasEvento } from '../src/data/diasEvento.js'
import { etapa1FallFest } from '../src/data/etapa1FallFest.js'
import { quantumCTF } from '../src/data/quantumCTF.js'
import { WSP_COMUNIDAD } from '../src/data/socialLinks.js'
import { textosAcademica } from '../src/data/academica.js'
import { textosInvestigacion, lineasInvestigacion } from '../src/data/investigacion.js'
import { crearGrafoInvestigacion } from '../src/data/exploradorInvestigacion.js'
import { publicaciones, trabajosQubo } from '../src/data/publicaciones.js'
import { AREAS, PEOPLE } from '../src/data/team.js'
import { tituloPortada } from '../src/data/portadasAreas.js'
import { noticiasBrasil } from '../src/data/noticiasBrasil.js'
import { textosLegal } from '../src/data/legal.js'
import { textosMarketing } from '../src/data/marketing.js'
import { textosOperaciones } from '../src/data/operaciones.js'
import { guiasPostulacion } from '../src/data/participacionAreas.js'
import { paginar } from '../src/data/paginacion.js'

const calendar = JSON.parse(await readFile(new URL('../public/seasons.json', import.meta.url), 'utf8'))

test('Noticias y eventos muestran hasta ocho tarjetas por página, sin omitir ni repetir resultados', () => {
  const tarjetas = Array.from({ length: 49 }, (_, i) => ({ slug: 'nota-' + i }))
  for (const cantidad of [0, 1, 7, 8, 9, 16, 24, 25, 49]) {
    const elementos = tarjetas.slice(0, cantidad)
    const { total } = paginar(elementos, null)
    assert.equal(total, Math.ceil(cantidad / 8))
    const recorrido = []
    for (let i = 1; i <= total; i++) {
      const pagina = paginar(elementos, String(i))
      assert.ok(pagina.numeros.includes(i) && pagina.numeros.length <= 5)
      assert.equal(pagina.tarjetas.length, Math.min(8, cantidad - recorrido.length))
      recorrido.push(...pagina.tarjetas)
    }
    assert.deepEqual(recorrido, elementos)
  }
  assert.equal(paginar(tarjetas, '99').pagina, 7)
  assert.equal(paginar(tarjetas, '-1').pagina, 1)
  assert.equal(paginar(tarjetas, 'texto').pagina, 1)
  assert.equal(paginar(tarjetas, null, '#nota-17').pagina, 3)
})

test('QCTF y las jornadas universitarias conservan su propio programa en cada idioma', () => {
  const ctf = cronicas['quantum-ctf']
  const ucsp = cronicas['qiskit-fall-fest-2026-ucsp-arequipa']
  const unap = cronicas['qiskit-fall-fest-2026-unap-puno']
  const ucsm = cronicas['qiskit-fall-fest-2026-ucsm-arequipa']
  for (const idioma of ['es', 'en', 'qu']) {
    const torneo = idioma === 'es' ? ctf : ctf[idioma]
    const jornada = idioma === 'es' ? ucsp : ucsp[idioma]
    const puno = idioma === 'es' ? unap : unap[idioma]
    assert.equal(torneo.convocatoria.sesiones.length, 2)
    assert.equal(torneo.convocatoria.desafios.length, 4)
    assert.deepEqual(jornada.convocatoria.sesiones.map(s => [s.hora, s.ponente]), [
      ['09:00', 'Hossam Mohamed'], ['10:00', 'Rodrigo Martín Horna Castillo'],
      ['11:00', 'Jana Ahmed'], ['12:00', 'Iván Barrientos Salas'],
    ])
    assert.deepEqual(jornada.enlaces.map(e => e.href), [WSP_COMUNIDAD, 'https://luma.com/x6irpi2j'])
    assert.deepEqual(puno.convocatoria.sesiones.map(s => [s.hora, s.ponente]), [
      ['16:00', 'Leonid Alemán Gonzales'], ['17:00', 'Marco Mayta'],
    ])
    assert.deepEqual(puno.enlaces.map(e => e.href), [WSP_COMUNIDAD])
    assert.match(puno.transmision, /WhatsApp/)
    const santaMaria = idioma === 'es' ? ucsm : ucsm[idioma]
    const sesiones = santaMaria.convocatoria.sesiones
    assert.equal(sesiones.length, 12)
    assert.equal(sesiones[5].hora, '14:00')
    assert.deepEqual(sesiones.filter(s => s.transmision).map(s => s.hora), ['18:30', '19:30'])
    assert.deepEqual(santaMaria.enlaces.map(e => e.href), [WSP_COMUNIDAD, 'https://luma.com/calendar/cal-ycobIBWn7tuK4xG'])
  }
})

test('La Etapa 1 conserva las sesiones, los horarios de Perú y el respaldo de cada convocatoria', () => {
  assert.deepEqual(etapa1FallFest.map(s => [s.fecha_inicio, s.ponente, s.categoria]), [
    ['2026-09-21T18:00:00-05:00', 'Daniel Mamani', 'charla'],
    ['2026-09-21T20:00:00-05:00', 'Nicole Fernández', 'charla'],
    ['2026-09-22T10:00:00-05:00', 'Dennis Quiso', 'charla'],
    ['2026-09-22T15:00:00-05:00', 'Dire Espinal', 'taller'],
    ['2026-09-23T20:30:00-05:00', 'Renzo Cienfuegos', 'charla'],
    ['2026-09-24T10:00:00-05:00', 'Dennis Quiso', 'charla'],
    ['2026-09-24T12:00:00-05:00', 'Rodrigo Horna', 'charla'],
    ['2026-09-25T10:00:00-05:00', 'Antonio Romero', 'charla'],
    ['2026-09-25T12:00:00-05:00', 'Rodrigo Horna', 'charla'],
    ['2026-09-26T09:30:00-05:00', 'Enrique Cervantes', 'charla'],
    ['2026-09-27T15:30:00-05:00', 'Marino A. Chuquilín', 'charla'],
    ['2026-09-28T15:00:00-05:00', 'Kelvin Cahuana', 'charla'],
    ['2026-09-28T20:00:00-05:00', 'Daniel Mamani', 'charla'],
    ['2026-09-29T19:00:00-05:00', 'Maria Pareja', 'charla'],
    ['2026-09-29T21:00:00-05:00', 'Maria Pareja', 'charla'],
    ['2026-09-30T20:00:00-05:00', 'Maria Pareja', 'charla'],
  ])
  assert.equal(new Set(etapa1FallFest.map(s => s.slug)).size, etapa1FallFest.length)
  assert.equal(etapa1FallFest[0].slug, 'qiskit-fall-fest-2026-stage-1')
  assert.equal(etapa1FallFest[0].titulo, 'Opening & Kick Off | IBM QGSS Advanced Recommendations - Qiskit Fall Fest 2026')
  assert.equal(etapa1FallFest.find(s => s.temario).temario.length, 7)
  assert.equal(new Set(etapa1FallFest.map(s => s.id)).size, etapa1FallFest.length)
  for (const sesion of etapa1FallFest) {
    const conQPeru = sesion.fecha_inicio < '2026-09-23' || sesion.fecha_inicio >= '2026-09-28'
    assert.equal(sesion.respaldo.includes('QPerú'), conQPeru)
    assert.equal(sesion.respaldo.length, conQPeru ? 7 : 6)
    assert.ok(sesion.titulo.endsWith('Qiskit Fall Fest 2026'))
    for (const idioma of [sesion, sesion.en, sesion.qu]) {
      assert.ok(idioma.descripcion.includes(sesion.ponente))
      assert.ok(idioma.lugar)
      assert.equal(!!idioma.perfil, [6, 12, 13, 15, 16, 18, 21].includes(sesion.id))
      assert.equal(idioma.trayectoria?.length ?? 0, [18, 21].includes(sesion.id) ? 3 : 0)
    }
  }
})

test('El calendario incluye la clasificación, la final y los eventos de un solo día', () => {
  assert.deepEqual(diasEvento({ fecha_inicio: quantumCTF.inicio, fecha_fin: quantumCTF.fin }),
    ['2026-10-22', '2026-10-23', '2026-10-24'])
  assert.deepEqual(diasEvento({ fecha_inicio: '2026-10-19T09:00:00-05:00', fecha_fin: '2026-10-19T13:00:00-05:00' }), ['2026-10-19'])
  assert.deepEqual(diasEvento({}), [])
  for (const espacio of [' ', '\u2009']) {
    const formato = { formatRange: () => `22${espacio}–${espacio}24 oct. 2026` }
    assert.equal(formatoPeriodo(formato, quantumCTF.inicio, quantumCTF.fin), '22–24 oct. 2026')
  }
})

test('La portada y los cargos de Asuntos Legales y Finanzas conservan el nombre completo', () => {
  const area = AREAS.find(({ id }) => id === 'legal')
  assert.equal(area.nombre, 'Asuntos Legales y Finanzas')
  for (const [idioma, nombre] of Object.entries({ es: area.nombre, en: area.nombreEn, qu: area.nombreQu })) {
    const titulo = tituloPortada(area, idioma).filter(Boolean).join(' ')
    assert.equal(titulo, idioma === 'es' ? `Área de ${nombre}` : nombre)
    assert.equal(textosLegal[idioma].nombre, nombre)
    assert.ok(textosLegal[idioma].cargos.every(cargo => cargo.includes(nombre)))
  }
})

test('Las tres noticias de Brasil tienen textos, enlaces y traducciones independientes', async () => {
  const notas = new Map()
  for (const nota of noticiasBrasil) {
    const { default: bloques } = await import('../src/data/noticias/' + nota.slug + '.js')
    notas.set(nota.slug, bloques.es)
    for (const lang of ['es', 'en', 'qu']) {
      const texto = lang === 'es' ? nota : nota[lang]
      assert.ok(texto.titulo && texto.resumen.includes(nota.referencia.texto), nota.slug)
      assert.ok(bloques[lang].length > 1, nota.slug)
      assert.ok(bloques[lang].every(b => typeof b === 'string' || b.subtitulo || b.lista?.length))
    }
  }
  assert.equal(notas.size, 3)
  const rio = notas.get('hackathon-cuantica-sostenibilidad-rio')
  assert.ok(rio.some(b => b.subtitulo?.includes('BF-DCQO')))
  assert.match(notas.get('visita-laboratorio-cuantico-cbpf').join(' '), /Rede Rio Quântica/)
  const viaje = notas.get('agente-viajero-ictp-saifr-sao-paulo')
  assert.deepEqual(viaje.find(b => b.lista).lista.map(([tipo]) => tipo), ['One-hot', 'Matriz posicional (GPS)'])
  assert.match(viaje.join(' '), /18 de 20 intentos y GPS en ninguno de los 17/)
})

test('Las portadas de Brasil tienen fotos locales y descripciones en los tres idiomas', async () => {
  const fotos = new Set()
  for (const nota of noticiasBrasil) {
    assert.equal(nota.imagen, nota.album[0].src)
    assert.ok(nota.album.length >= 2)
    for (const foto of nota.album) {
      assert.ok(!fotos.has(foto.src), foto.src)
      fotos.add(foto.src)
      assert.ok((await readFile(new URL('../public' + foto.src, import.meta.url))).length > 0)
      for (const idioma of ['es', 'en', 'qu']) assert.ok(foto.alt[idioma]?.trim())
    }
  }
  assert.ok(fotos.size >= 8)
  assert.equal(noticiasBrasil.find(n => n.slug === 'hackathon-cuantica-sostenibilidad-rio').referencia.href,
    'https://indico.cern.ch/event/1716817/')
})

test('Los trabajos QUBO se conservan fuera del catálogo público y del explorador', () => {
  for (const { id } of trabajosQubo) {
    assert.ok(!publicaciones.some(publicacion => publicacion.id === id))
    for (const idioma of ['es', 'en', 'qu']) {
      const grafo = crearGrafoInvestigacion(lineasInvestigacion, idioma)
      assert.ok(!grafo.nodos.has(id))
      assert.ok(!grafo.conexiones.some(conexion => conexion.target === id))
    }
  }
})

test('Las publicaciones archivadas conservan sus DOI y subáreas en los tres idiomas', () => {
  assert.equal(PEOPLE.marco.cv.orcid, 'https://orcid.org/0009-0009-6019-2925')
  const doi = trabajosQubo.map(({ metadata }) => metadata.doi.toLowerCase())
  assert.equal(new Set(doi).size, doi.length)
  assert.ok(doi.includes('10.14569/ijacsa.2026.01702106'))
  assert.ok(doi.includes('10.1109/icalter69698.2025.11355118'))
  for (const idioma of ['es', 'en', 'qu']) {
    const grafo = crearGrafoInvestigacion(lineasInvestigacion, idioma, trabajosQubo)
    assert.equal(grafo.articulos.length, trabajosQubo.length)
    for (const registro of trabajosQubo) {
      const articulo = grafo.nodos.get(registro.id)
      assert.equal(articulo.title, registro.title)
      assert.ok(articulo.description)
      assert.equal(articulo.description, registro.description[idioma])
      assert.ok(articulo.metadata.citation.includes('https://doi.org/' + registro.metadata.doi))
      assert.deepEqual(articulo.parentIds, registro.relations.map(r => r.source))
      assert.ok(articulo.parentIds.every(id => grafo.nodos.get(id)?.type === 'subarea'))
    }
  }
})

test('QU conserva los textos y las listas de la interfaz, áreas, valores y reglamento', () => {
  function comprobar(es, qu, ruta) {
    if (typeof es === 'string') {
      // En la enumeración quechua «ima» va al final del título, tras el último nombre.
      if (ruta === 'content.sobreNosotros.mvv.title.connector') {
        assert.match(content.qu.sobreNosotros.mvv.title.emphasis, / ima$/)
        return
      }
      if (es.trim()) assert.ok(typeof qu === 'string' && qu.trim(), ruta)
      return
    }
    if (!es || typeof es !== 'object') return
    if (Array.isArray(es)) assert.equal(qu?.length, es.length, ruta)
    for (const [clave, valor] of Object.entries(es)) comprobar(valor, qu?.[clave], ruta + '.' + clave)
  }
  const fuentes = { content, valores, reglamento, textosAcademica, textosInvestigacion, textosLegal,
    textosMarketing, textosOperaciones, guiasPostulacion }
  for (const [nombre, fuente] of Object.entries(fuentes)) comprobar(fuente.es, fuente.qu, nombre)
  for (const linea of lineasInvestigacion) {
    assert.ok(linea.nombreQu, linea.id)
    comprobar(linea.es, linea.qu, linea.id)
  }
  for (const [slug, { qu, en, ...es }] of Object.entries(cronicas)) {
    comprobar(es, qu, slug)
    if (en) comprobar(es, en, slug)
  }
  assert.equal(content.qu.noticiasSeccion.hero.titulo, 'Musuq willakuykuna')
})

test('QU escribe los préstamos del español y del inglés tal como son', async () => {
  assert.equal(content.qu.nav.menu.publicaciones, 'Blog')
  const areas = Object.fromEntries(AREAS.map(({ id, nombreQu }) => [id, nombreQu]))
  assert.equal(areas.marketing, 'Marketing')
  assert.match(areas.operaciones, /logística/)
  const src = new URL('../src/', import.meta.url)
  for (const archivo of await readdir(src, { recursive: true })) {
    if (!/\.jsx?$/.test(archivo)) continue
    const texto = await readFile(new URL(archivo, src), 'utf8')
    assert.doesNotMatch(texto, /kuantika|kumputa|\bisika|\bsimana|\bmakina|\bkarta/i, archivo)
  }
})

test('Las fechas en QU respetan los días de la semana, los meses y la medianoche de Lima', () => {
  const semana = crearFormatoFecha('qu', { weekday: 'short', timeZone: 'UTC' })
  assert.deepEqual(Array.from({ length: 7 }, (_, i) => semana.format(Date.UTC(2024, 0, i + 1))),
    ['Kil', 'Ati', 'Quy', 'Ill', 'Ch’a', 'K’u', 'Int'])
  const mes = crearFormatoFecha('qu', { month: 'long', timeZone: 'UTC' })
  assert.equal(mes.format(Date.UTC(2026, 9, 25)), 'Kantaray')
  const fecha = crearFormatoFecha('qu', { dateStyle: 'long', timeZone: 'America/Lima' })
  assert.equal(fecha.format(Date.parse('2027-01-01T04:59:59Z')), '31 Qhapaq Raymi 2026')
  assert.equal(fecha.format(Date.parse('2027-01-01T05:00:00Z')), '1 Qhulla Puquy 2027')
})

test('La cuenta de áreas llega a cero el 1 de enero de 2027 a medianoche en Lima', () => {
  const cuenta = fecha => tiempoParaConvocatoria(Date.parse(fecha))
  assert.deepEqual(cuenta('2026-12-24T05:00:00Z'), [8, 0, 0, 0])
  assert.deepEqual(cuenta('2026-12-31T04:00:01Z'), [1, 0, 59, 59])
  assert.deepEqual(cuenta('2027-01-01T04:59:59.999Z'), [0, 0, 0, 1])
  assert.equal(cuenta('2027-01-01T05:00:00Z'), null)
  assert.equal(cuenta('2027-01-02T00:00:00Z'), null)
})

test('Navidad termina al abrir las postulaciones, incluso con la preferencia manual', () => {
  const cases = [
    ['2026-12-20T04:59:59.999Z', null],
    ['2026-12-20T05:00:00Z', 'christmas'],
    ['2027-01-01T04:59:59.999Z', 'christmas'],
    ['2027-01-01T05:00:00Z', null],
  ]
  for (const [date, result] of cases) assert.equal(seasonAt(calendar, 'AUTO', new Date(date)), result)
  assert.equal(untilMidnight(new Date(cases[2][0]), calendar.timeZone), 1)
  assert.equal(untilMidnight(new Date(cases[3][0]), calendar.timeZone), 86400000)
  const anterior = { ...calendar, seasons: [{ id: 'christmas', from: '2026-12-20', through: '2027-01-01' }] }
  for (const mode of ['AUTO', 'MANUAL']) {
    assert.equal(seasonAt(anterior, mode, new Date(inicioConvocatoria - 1)), 'christmas')
    assert.equal(seasonAt(anterior, mode, new Date(inicioConvocatoria)), null)
    assert.equal(seasonAt(anterior, mode, new Date(inicioConvocatoria + 1)), null)
  }
})

test('El selector permite adelantar Navidad o desactivar la decoración', () => {
  const now = new Date('2026-06-15T12:00:00Z')
  assert.equal(seasonAt(calendar, 'MANUAL', now), 'christmas')
  assert.equal(seasonAt(calendar, 'DISABLED', new Date('2026-12-25')), null)
  assert.equal(seasonAt({ ...calendar, mode: 'DISABLED' }, null, now), null)
  assert.equal(seasonAt({ ...calendar, seasons: [{ id: 'future', from: '2026-06-01', through: '2026-06-30' }] }, 'AUTO', now), 'future')
})

test('La calidad ignora pausas de pestaña y recupera un nivel tras seis ventanas estables', () => {
  const changes = []
  const sample = frameMonitor(3, level => changes.push(level))
  const frames = (n, ms) => { for (let i = 0; i < n; i++) sample(ms) }
  frames(10, 2000)
  frames(50, 30)
  assert.deepEqual(changes, [])
  frames(50, 30)
  assert.deepEqual(changes, [2])
  frames(500, 15)
  assert.deepEqual(changes, [2])
  frames(100, 15)
  assert.deepEqual(changes, [2, 3])
  assert.equal(initialLevel({ hardwareConcurrency: 12, connection: {saveData: true} }), 0)
  assert.equal(initialLevel({ hardwareConcurrency: 4 }), 1)
  assert.equal(initialLevel({}), 2)
  assert.equal(initialLevel({ hardwareConcurrency: 12, deviceMemory: 8 }), 3)
})

test('La profundidad depende del ancho y conserva la lectura natural', () => {
  assert.deepEqual([390, 768, 1440].map(w => motionProfile(w).depth), [.25, .6, 1])
  assert.deepEqual(Object.values(layers).map(layer => layer.speed), [.15, .25, .4, .55, .75, .95, 1])
  assert.equal(layers.text.limit, 0)
  assert.ok(reveals.button.delay > reveals.lines.delay)
  assert.ok(reveals.card.stagger >= 45 && reveals.card.stagger <= 80)
})
