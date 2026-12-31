import assert from 'node:assert/strict'
import { writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { AREAS } from '../src/data/team.js'
import { etapa1FallFest } from '../src/data/etapa1FallFest.js'
import { publicaciones } from '../src/data/publicaciones.js'
import { formulariosArea, correosArea } from '../src/data/participacionAreas.js'
import { inicioConvocatoria } from '../src/data/convocatoria.js'
import { address, launch, out, routes, serve, testClock, wait } from './lab.mjs'

const server = await serve(4350)
const browser = await launch()
const page = await browser.newPage()
const cdp = await page.createCDPSession()
const errors = []
const evidence = { memory: [], errors }
page.on('pageerror', error => errors.push(error.message))
page.on('console', msg => { if (msg.type() === 'error') errors.push(msg.text()) })
// Las referencias remotas de DevTools retienen el árbol de React aun tras
// desmontarlo. Liberar cada elemento evita contaminar el muestreo de memoria.
const visible = async selector => {
  const element = await page.waitForSelector(selector, { visible: true, timeout: 8000 })
  await element.dispose()
}
const press = key => page.keyboard.press(key)
const count = selector => page.$$eval(selector, elements => elements.length)
const center = async selector => {
  await visible(selector)
  await page.$eval(selector, el => el.scrollIntoView({behavior:'instant', block:'center'}))
  await wait(350)
}
const click = async selector => {
  await visible(selector)
  await page.click(selector)
}
async function visit(path) {
  await page.goto(address(path, server.base), { waitUntil: 'domcontentloaded' })
  await visible('#root[data-q-ready] main h1')
  await page.evaluate(() => document.fonts.ready)
}
async function checkPublications(selector) {
  const actual = await page.$$eval(selector, items => items.map(item => ({
    title: item.querySelector('h2 a, h4 a').textContent,
    source: item.querySelector('h2 a, h4 a').href,
    doi: item.querySelector('a[href^="https://doi.org/"]').href,
  })))
  assert.deepEqual(actual, publicaciones.map(({ title, metadata }) => ({
    title, source: metadata.url, doi: 'https://doi.org/' + metadata.doi,
  })))
}
async function season(option) {
  await page.focus('.nav__theme-btn')
  await press('ArrowDown')
  await click('.season-settings[open] button:nth-of-type(' + option + ')')
  await page.waitForFunction(enable => {
    const snow = document.querySelectorAll('.solstice-snow')
    const stars = document.querySelectorAll('canvas.campo-estelar')
    return !document.querySelector('.season-settings[open]') &&
      (enable ? snow.length === 1 && !stars.length : !snow.length && stars.length > 0)
  }, { timeout: 6000 }, option === 2)
}
async function collect(label) {
  await cdp.send('HeapProfiler.collectGarbage')
  await cdp.send('HeapProfiler.collectGarbage')
  const { JSHeapUsedSize, Nodes, JSEventListeners } = await page.metrics()
  evidence.memory.push({ label, JSHeapUsedSize, Nodes, JSEventListeners })
}
async function reduced(value) {
  await page.emulateMediaFeatures([{name:'prefers-reduced-motion', value: value ? 'reduce' : 'no-preference'}])
  await wait(180)
}

async function checkCalendar() {
  const context = await browser.createBrowserContext()
  try {
    const clock = await context.newPage()
    await clock.emulateTimezone('Pacific/Auckland')
    await clock.evaluateOnNewDocument(() => {
      if (location.protocol === 'http:') localStorage.setItem('qperu-theme','light')
    })
    for (const [start, before, after] of [
      [Date.parse('2026-12-20T04:59:58Z'), false, true],
      [inicioConvocatoria - 2000, true, false],
    ]) {
      const fixture = await testClock(clock, start)
      const response = clock.waitForResponse(r => r.url().endsWith('/seasons.json'))
      await clock.goto(address('/articulos', server.base), { waitUntil: 'load' })
      await response
      const check = active => clock.waitForFunction(enabled =>
        document.documentElement.dataset.theme === 'light' &&
        !!document.querySelector('.solstice-snow') === enabled, { timeout: 5500 }, active)
      await check(before)
      await check(after)
      await clock.removeScriptToEvaluateOnNewDocument(fixture.identifier)
    }
    await clock.evaluate(() => localStorage.setItem('qperu-season', 'MANUAL'))
    await testClock(clock, inicioConvocatoria - 1000, true)
    await clock.goto(address('/', server.base), { waitUntil: 'domcontentloaded' })
    await clock.waitForFunction(() => document.querySelector('.solstice-snow') &&
      document.querySelector('.qi-reloj div:last-child span')?.textContent === '01')
    assert.equal(await clock.$$eval('.qi-reloj + .qi-areas .qi-postular:disabled', items => items.length), AREAS.length)
    assert.equal(await clock.$$eval('.qi-areas a, .qi-areas svg', items => items.length), 0)
    await clock.evaluate(opening => { Date.now = () => opening }, inicioConvocatoria)
    await clock.waitForFunction(() => !document.querySelector('.qi-reloj, .solstice-snow, [data-season="christmas"]'),
      { timeout: 3500 })
    const botones = await clock.$$eval('.qi-postular:not(:disabled)', items => items.map(el => ({
      texto: el.textContent, url: el.getAttribute('href'), color: el.parentElement.style.getPropertyValue('--area-color'),
    })))
    assert.deepEqual(botones, AREAS.flatMap(area => formulariosArea[area.id] ? [{
      texto: area.simbolo + area.nombre, url: formulariosArea[area.id], color: area.color,
    }] : []))
    for (const { id } of AREAS.filter(area => !formulariosArea[area.id])) {
      assert.equal(await clock.$eval('.qi-areas li:has(#inicio-' + id + '-estado-postulacion) .qi-postular', el => el.disabled), true)
    }
    for (const { id } of AREAS.filter(area => !formulariosArea[area.id])) {
      const aviso = 'inicio-' + id + '-estado-postulacion'
      await clock.focus('.qi-postular[aria-controls="' + aviso + '"]')
      await clock.keyboard.press('Enter')
      await clock.waitForSelector('#' + aviso, { visible: true, timeout: 2500 })
      await clock.keyboard.press('Enter')
    }
    await clock.focus('.nav__theme-btn')
    await clock.keyboard.press('ArrowDown')
    await clock.waitForSelector('.season-settings[open] button:nth-of-type(2):disabled')
    evidence.calendar = 'AUTO y MANUAL, America/Lima'
  } finally { await context.close() }
}

async function checkSeasons() {
  await visit('/mision')
  await season(3)
  await checkMissionBackground()
  await click('.nav__theme-btn')
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'light')
  await page.reload({ waitUntil: 'load' })
  await visible('.campo-estelar')
  assert.equal(await page.evaluate(() => performance.getEntriesByType('resource')
    .filter(r => /Christmas-|seasons\.json/.test(r.name)).length), 0)
  await season(2)
  await checkMissionBackground()
  // La cabecera de Misión usa una ilustración. La de Equipo conserva
  // el vídeo institucional para comprobar su pausa y reanudación.
  await visit('/sobre-nosotros')
  await visible('.solstice-snow')
  await page.waitForFunction(() => document.querySelector('.video-bg video')?.paused === false)
  const tab = await browser.newPage()
  await tab.bringToFront()
  await wait(450)
  evidence.background = await page.evaluate(() => ({
    hidden: document.hidden,
    paused: document.querySelector('.video-bg video').paused,
    trimStopped: !document.querySelector('.solstice[data-playing]'),
  }))
  await page.bringToFront()
  await tab.close()
  await page.waitForFunction(() => !document.hidden && !document.querySelector('.video-bg video').paused)
  assert.ok(Object.values(evidence.background).every(Boolean), JSON.stringify(evidence.background))
  await center('#equipo-area')
  await page.waitForFunction(() => document.querySelector('.video-bg video').paused)
  await visit('/mision')
  await center('#valores')
  assert.equal(await count('.qv-card-trigger'), 5)
  for (let i = 1; i <= 5; i++) {
    const trigger = '.qv-panel:nth-child(' + i + ') .qv-card-trigger'
    await page.focus(trigger)
    if (i % 2) await press('Enter')
    else await click(trigger)
    await visible('.qv-dialog[open] h3')
    assert.equal(await page.$eval('#qv-detail-title', el => el.textContent),
      await page.$eval('#qv-value-' + i, el => el.textContent))
    assert.ok(await page.$eval('#qv-detail-description', el => el.textContent.trim().length))
    if (i % 2) await press('Escape')
    else {
      await page.$eval('.qv-dialog-panel', el => Promise.all(el.getAnimations().map(a => a.finished)))
      await click('.qv-close')
    }
    await page.waitForFunction(s => !document.querySelector('.qv-dialog[open]') && document.activeElement.matches(s), {}, trigger)
  }
  await season(3)
  assert.equal(await page.evaluate(() => document.documentElement.dataset.theme), 'light')
  await click('.nav__theme-btn')
  await season(2)
  await visit('/')
  await visible('.qi-futuro .solstice-tree')
  assert.equal(await count('.solstice-snow, .qi-futuro .solstice-deer'), 2)
  assert.equal(await count('.qhero .solstice-tree, .qhero .solstice-deer, .campo-estelar'), 0)
  assert.equal(await count('.achievement-modal'), 0)
  assert.match(await page.$eval('.qi-futuro .qi-lede', el => el.textContent), /democratizar.*América Latina/)
  assert.equal(await page.$eval('.qi-publicacion-articulo h3', el => el.textContent), 'Próximamente')
  assert.equal(await count('.qi-publicacion-articulo a'), 0)
  evidence.noticiaInicio = await page.$eval('.qi-publicacion-noticia', el => ({
    titulo: el.querySelector('h3').textContent,
    fecha: el.querySelector('time').dateTime,
    ruta: el.querySelector('a').pathname,
  }))
  await wait(400)
  await reduced(true)
  await page.waitForFunction(() => !document.querySelector('[data-q-wait],[data-q-split]') &&
    !document.getAnimations().some(a => a.id.startsWith('qperu-')) && document.querySelector('.qhero-media__video').paused,
  { timeout: 3000 })
  await reduced(false)
  await center('#galeria')
  await page.focus('.qcc-card[tabindex="0"]')
  await press('ArrowRight')
  await press('Enter')
  await visible('.qcc-zoom[open]')
  await press('Escape')
  await page.waitForSelector('.qcc-zoom[open]', { hidden: true })
}

async function checkMissionBackground() {
  assert.equal(await count('.video-bg'), 0)
  assert.equal(await count('.qmv-panel'), 2)
  assert.equal(await count('.qmv-panel img'), 0)
  assert.equal(await count('.mvv-amanecer img'), 1)
  assert.ok(await page.evaluate(() => {
    const background = getComputedStyle(document.querySelector('.qi-footer')).backgroundColor
    return ['.mvv-pagina', '.mvv-portada', '#mision', '#vision', '#valores'].every(selector =>
      getComputedStyle(document.querySelector(selector)).backgroundColor === background)
  }), 'El fondo de Misión, Visión y Valores debe coincidir con el pie de página')
}

async function checkMotion() {
  await visit('/acerca-de')
  const progress = () => page.$eval('.acerca-foto img', el => el.getAnimations()
    .find(a => a.id.startsWith('qperu-depth'))?.effect.getComputedTiming().progress)
  await page.waitForFunction(() => document.querySelector('.acerca-foto img').getAnimations().some(a => a.id.startsWith('qperu-depth')))
  const initial = await progress()
  await page.evaluate(() => scrollTo({ top: 230, behavior: 'instant' }))
  await wait(180)
  const early = await progress()
  await wait(2800)
  const settled = await progress()
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
  await wait(3200)
  const back = await progress()
  evidence.parallax = { initial, early, settled, back }
  assert.ok(initial < early && early < settled && Math.abs(back - initial) < .002)
  await page.evaluate(() => {
    const section = document.createElement('section')
    section.id = 'motion-sample'
    section.innerHTML = '<h1>Área Ñ 🇵🇪</h1><h2>Dos palabras</h2><h4>Subtítulo</h4>' +
      '<p style="max-width:170px">Estudiamos la computación cuántica y su impacto en la comunidad científica.</p>' +
      '<div data-reveal="stagger"><div>Uno</div><div>Dos</div><div>Tres</div></div>' +
      '<div data-animation-disabled="true"><h3>Sin animación</h3></div>'
    document.querySelector('main').prepend(section)
  })
  await page.waitForSelector('#motion-sample h1 [data-glyph]')
  const motion = await page.$eval('#motion-sample', el => ({
    letters: [...el.querySelectorAll('h1 [data-glyph]')].map(piece => piece.dataset.glyph),
    words: el.querySelectorAll('h2 [data-glyph]').length,
    lines: el.querySelectorAll('p [data-glyph]').length,
    subtitle: el.querySelector('h4').getAnimations().some(a => a.id === 'qperu-reveal-subtitle'),
    stagger: [...el.querySelector('[data-reveal=stagger]').children].map(c => c.getAnimations()[0]?.effect.getTiming().delay),
    hiddenCopies: !!el.querySelector('h1 .q-motion-copy[aria-hidden=true][inert]'),
    disabled: el.querySelector('h3').getAnimations().length === 0,
  }))
  assert.deepEqual(motion.letters, ['Á','r','e','a','Ñ','🇵🇪'])
  assert.ok(motion.words === 2 && motion.lines > 1 && motion.subtitle && motion.hiddenCopies && motion.disabled)
  assert.ok(motion.stagger[2] > motion.stagger[1])
  await reduced(true)
  assert.equal(await count('.q-motion-copy,[data-q-wait]'), 0)
  await reduced(false)
  assert.equal(await count('#motion-sample h1 [data-glyph]'), 0)
  evidence.motion = motion
}

async function checkNewestFirst(selector) {
  const dates = await page.$$eval(selector, links =>
    links.map(link => link.querySelector('time')?.dateTime ?? ''))
  assert.ok(dates.some(Boolean), selector + ' no muestra fechas')
  assert.deepEqual(dates, [...dates].sort().reverse(), selector + ' debe mostrar primero los eventos más recientes')
}

async function checkEvents() {
  const tipografia = () => page.$eval('.ev-hero__titulo', titulo => {
    const estilo = getComputedStyle(titulo)
    return [estilo.fontFamily, estilo.fontSize, estilo.fontWeight, estilo.letterSpacing,
      estilo.lineHeight, estilo.color, getComputedStyle(titulo.querySelector('span')).color]
  })
  await visit('/mision')
  const mision = await tipografia()
  assert.ok(await page.$$eval('.qmv h2, .qv h2, .qv h3', (titulos, fuente) =>
    titulos.length === 8 && titulos.every(t => getComputedStyle(t).fontFamily === fuente), mision[0]))
  await visit('/eventos')
  assert.deepEqual(await tipografia(), mision)
  const portada = () => page.$eval('.ev-hero__escena', escena => {
    const img = escena.querySelector('img')
    const r = img.getBoundingClientRect()
    return [img.currentSrc, r.left, r.top - escena.getBoundingClientRect().top,
      r.width, r.height, escena.getAnimations({ subtree: true }).length]
  })
  await page.$eval('.ev-hero__escena img', img => img.decode())
  const inicial = await portada()
  assert.equal(inicial.at(-1), 0)
  await page.mouse.move(1100, 200)
  await page.evaluate(() => scrollTo({ top: 140, behavior: 'instant' }))
  await wait(450)
  assert.deepEqual(await portada(), inicial)
  const rutas = routes.filter(r => r.startsWith('/eventos/'))
  const cards = [], fotos = [], afiches = []
  for (let pagina = 1; pagina <= Math.ceil(rutas.length / 8); pagina++) {
    if (pagina > 1) await click('.paginacion button:last-child')
    await visible(`.paginacion [aria-current="page"][aria-label="Página ${pagina}"]`)
    const actuales = await page.$$eval('a.ev-card', links => links.map(link => ({
      path: link.pathname, title: link.querySelector('h2').textContent,
      fecha: link.querySelector('time')?.dateTime ?? '',
    })))
    assert.equal(actuales.length, Math.min(8, rutas.length - cards.length))
    assert.equal(await count('.ev-card button, .ev-card a'), 0)
    cards.push(...actuales)
    fotos.push(...await page.$$eval('.ev-card__arte img', images => images.map(img => img.src)))
    afiches.push(...await page.$$eval('.ev-card[data-afiche] .ev-card__arte img', images => images.map(img => {
      const estilo = getComputedStyle(img)
      const caja = img.getBoundingClientRect()
      const tarjeta = img.closest('.ev-card').getBoundingClientRect()
      return estilo.objectFit === 'contain' && estilo.filter === 'none' && estilo.maskImage === 'none' &&
        caja.left >= tarjeta.left && caja.right <= tarjeta.right && caja.top >= tarjeta.top && caja.bottom <= tarjeta.bottom
    })))
    await checkEventCards(actuales)
  }
  assert.deepEqual(cards.map(card => card.path).sort(), rutas.sort())
  const fechas = cards.map(card => card.fecha)
  assert.deepEqual(fechas, [...fechas].sort().reverse())
  assert.equal(fotos.length, cards.length)
  assert.equal(new Set(fotos).size, cards.length, 'Hay fotos repetidas en el archivo de eventos')
  assert.ok(afiches.length >= 5 && afiches.every(Boolean), 'Los afiches deben verse completos y nítidos')
  await comprobarFondo('.ev-cuerpo')
  await checkEventFilters(Math.min(8, cards.length))
}

async function checkEventCards(cards) {
  for (const [index, {path, title}] of cards.entries()) {
    const card = `a.ev-card[href="${path}"]`
    await center(card)
    await page.$eval(card + ' .ev-card__arte img', img => img.decode())
    const saved = await page.evaluate(() => scrollY)
    if (index % 3 === 0) {
      await page.focus(card)
      await press('Enter')
    } else if (index % 3 === 1) {
      const point = await page.$eval(card, el => {
        const box = el.getBoundingClientRect()
        return [box.left + box.width * .88, box.top + box.height * .48]
      })
      await page.mouse.click(...point)
    } else {
      await click(card + ' h2')
    }
    await visible('.evento-detalle h1')
    assert.equal(new URL(page.url()).pathname, path)
    assert.equal(await page.$eval('.evento-detalle h1', h => h.textContent), title)
    assert.equal(await count('.evento-detalle img[src*="/tarjetas/"]'), 0)
    await comprobarFondo('.evento-detalle')
    const programa = {
      '/eventos/quantum-ctf': ['afiche-ctf-', 2],
      '/eventos/qiskit-fall-fest-2026-ucsp-arequipa': ['arequipa_UCSP-', 4],
      '/eventos/qiskit-fall-fest-2026-unap-puno': ['puno_UNAP-', 2],
      '/eventos/qiskit-fall-fest-2026-ucsm-arequipa': ['arequipa_UCSM-', 12],
    }[path]
    if (programa) {
      const [imagen, sesiones] = programa
      assert.equal(await count('.evento-foto img'), 1)
      assert.equal(await count(`.evento-foto img[src*="${imagen}"]`), 1)
      assert.equal(await count('.evento-convocatoria .evento-sesion'), sesiones)
      assert.equal(await count('.evento-detalle__entrada .evento-organizacion'), 1)
    }
    await wait(460) // La instantánea de la transición de ruta deja de cubrir el enlace.
    if (index % 2) await page.goBack()
    else await click('.evento-volver')
    await visible(card)
    await wait(350)
    assert.ok(Math.abs(saved - await page.evaluate(() => scrollY)) < 4, path + ' perdió la posición del listado')
  }

}

async function checkEventFilters(primeraPagina) {
  await center('.ev-filtros')
  assert.equal(await count('.ev-filtros button'), 0)
  await page.select('.ev-categoria', 'hackathons')
  await visible('.paginacion [aria-current="page"][aria-label="Página 1"]')
  assert.ok(!new URL(page.url()).searchParams.has('pagina'))
  await checkNewestFirst('a.ev-card')
  await page.type('.ev-buscar__input', 'final', { delay: 55 })
  await page.waitForFunction(() => document.querySelectorAll('a.ev-card').length === 1)
  const url = page.url()
  await center('a.ev-card')
  const saved = await page.evaluate(() => scrollY)
  await click('a.ev-card')
  await visible('.evento-detalle')
  await wait(460)
  await click('.evento-volver')
  await visible('.ev-categoria')
  assert.equal(await page.$eval('.ev-categoria', el => el.value), 'hackathons')
  assert.equal(page.url(), url)
  assert.equal(await page.$eval('.ev-buscar__input', el => el.value), 'final')
  assert.equal(await count('a.ev-card'), 1)
  assert.ok(Math.abs(saved - await page.evaluate(() => scrollY)) < 4)
  await checkEventDates(primeraPagina)
}

async function comprobarFondo(selector) {
  assert.ok(await page.$eval(selector, el => {
    const fondo = getComputedStyle(el)
    return fondo.backgroundColor === getComputedStyle(document.querySelector('.qi-footer')).backgroundColor &&
      fondo.backgroundImage === 'none'
  }), selector + ' debe conservar el fondo del pie de QPerú')
}

async function checkEventDates(total) {
  await visit('/eventos?mes=2026-10')
  await center('.ev-cal__mes')
  await checkNewestFirst('.ev-cal__agenda a')
  assert.ok(await page.$eval('.ev-cal', cal =>
    cal.getBoundingClientRect().right < document.querySelector('.ev-card').getBoundingClientRect().left))
  await click('.ev-cal__mes button:first-of-type')
  await visible('.ev-cal__agenda a[href="/eventos/qiskit-fall-fest-2026-stage-1"]')
  assert.equal(await count('.ev-cal__agenda a'), etapa1FallFest.length)
  for (const dia of new Set(etapa1FallFest.map(s => s.fecha_inicio.slice(8, 10)))) {
    const sesiones = etapa1FallFest.filter(s => s.fecha_inicio.slice(8, 10) === dia).reverse()
    const horas = sesiones.map(s => s.fecha_inicio.slice(11, 16))
    const boton = `.ev-cal__dias button[aria-label^="${dia} "]`
    await click(boton)
    await visible(boton + '[aria-pressed=true]')
    assert.deepEqual(await page.$$eval('.ev-pieza', items => items.map(item => item.id)), sesiones.map(s => s.slug))
    assert.deepEqual(await page.$$eval('.ev-card time', fechas => fechas.map(t => t.dateTime.slice(11, 16))), horas)
    assert.deepEqual(await page.$$eval(`.ev-cal__agenda time[datetime="2026-09-${dia}"] small`,
      items => items.map(h => h.textContent)), horas)
  }
  await click('.ev-cal__mes button:last-of-type')
  const final = '/eventos/qiskit-fall-fest-2026-hackathon-final'
  const enlace = '.ev-cal__agenda a[href="' + final + '"]'
  await visible(enlace)
  const ucsp = 'qiskit-fall-fest-2026-ucsp-arequipa'
  for (const [numero, esperados] of [
    [19, [ucsp]], [20, ['qiskit-fall-fest-2026-unap-puno']], [21, ['qiskit-fall-fest-2026-ucsm-arequipa']],
    [22, ['quantum-ctf']], [23, ['quantum-ctf']],
    [24, ['qiskit-fall-fest-2026-hackathon-fases', 'quantum-ctf']],
  ]) {
    const boton = `.ev-cal__dias button[aria-label^="${numero} "]`
    await page.focus(boton)
    await press('Enter')
    await visible(boton + '[aria-pressed=true]')
    assert.deepEqual(await page.$$eval('.ev-pieza', items => items.map(item => item.id)), esperados)
  }
  const dia = '.ev-cal__dias button[aria-label^="25 "]'
  await page.focus(dia)
  await press('Enter')
  await visible(dia + '[aria-pressed=true]')
  await visible('.ev-cal__quitar')
  assert.equal(await count('.ev-card'), 1)
  assert.equal(await page.$eval('.ev-card', el => el.pathname), final)
  const fecha = page.url()
  await click(enlace)
  await visible('.evento-detalle h1')
  assert.equal(new URL(page.url()).pathname, final)
  await wait(460)
  await click('.evento-volver')
  await visible(dia + '[aria-pressed=true]')
  assert.equal(page.url(), fecha)
  await wait(460)
  await click('.ev-cal__quitar')
  await page.waitForFunction(n => document.querySelectorAll('.ev-card').length === n, {}, total)
  await checkNewestFirst('a.ev-card')

  await page.setViewport({ width: 390, height: 844, hasTouch: true, isMobile: true })
  await visit('/eventos?mes=2026-10')
  await center('.ev-cal__abrir')
  await page.tap('.ev-cal__abrir')
  await visible(dia)
  await checkNewestFirst('.ev-cal__agenda a')
  await page.tap(dia)
  await visible('.ev-cal__abrir[aria-expanded=false]')
  assert.equal(await page.$eval('.ev-card', el => el.pathname), final)
  assert.ok(await page.$eval('.ev-cal__abrir', el => document.activeElement === el))
  await page.setViewport({ width: 1366, height: 840 })
}

async function checkAcademicAffairs() {
  await visit('/sobre-nosotros#area-academica')
  await visible('.academica-quipu')
  assert.equal(await count('.portada-area img[src*="quipu"]'), 0)
  const indice = await page.$$eval('.detalle-area__indice a', enlaces => enlaces.map(enlace => enlace.hash))
  const secciones = await page.$$eval('.detalle-area__apartado', items => items.map(item => '#' + item.id))
  assert.equal(indice.length, 8)
  assert.deepEqual(indice, secciones)
  assert.ok(!indice.includes('#area-academica-talleres'))
  const recursos = await page.$$eval('#area-academica-recursos a', enlaces => enlaces.map(enlace => [
    enlace.textContent.trim(), enlace.hostname, enlace.querySelectorAll('svg[aria-hidden="true"]').length,
  ]))
  assert.deepEqual(recursos, [['YouTube', 'www.youtube.com', 1], ['GitHub', 'github.com', 1]])
  const abanico = '.academica-quipu--abanico'
  await center(abanico)
  await visible(abanico + '[data-activo]')
  assert.equal(await count('#area-academica .academica-quipu--guarda'), 0)
  assert.equal(await count('#area-academica .academica-quipu--breve'), 2)
  assert.equal(await page.$eval('.quipu-ramal', el => getComputedStyle(el).animationName), 'quipu-abrir')
  await reduced(true)
  assert.ok(await page.$$eval('.academica-quipu', elementos => elementos.every(el =>
    el.getAttribute('aria-hidden') === 'true' && getComputedStyle(el).pointerEvents === 'none' &&
    el.getAnimations({subtree: true}).length === 0)))
  const distancia = () => page.$eval(abanico, el =>
    el.getBoundingClientRect().top - document.querySelector('#area-academica-formacion h2').getBoundingClientRect().bottom)
  const inicial = await distancia()
  assert.ok(inicial > 0)
  await click('#area-academica-formacion summary')
  assert.equal(await distancia(), inicial)
  await reduced(false)
  const contacto = '.detalle-area__indice a[href$="#area-academica-contacto"]'
  await center(contacto)
  await page.focus(contacto)
  await press('Enter')
  await page.waitForFunction(() => document.activeElement.id === 'area-academica-contacto')
  assert.equal(await count('#area-academica-contacto a[href*="forms"]'), 0)
  assert.equal(await count('#area-academica-participa button.detalle-area__postular:disabled'), 1)
}

const artesAreas = {
  academica: { nombre: 'paracas', cantidad: 5, motivos: ['.paracas-emblema', '.paracas-paisaje', '.paracas-ilustracion', '.paracas-figura', '.paracas-manto'] },
  marketing: { nombre: 'moche', cantidad: 6, motivos: ['.moche-pieza--retrato', '.moche-escena', '.moche-pieza--felino', '.moche-pieza--ave'] },
  investigacion: { nombre: 'chavin', cantidad: 4, motivos: ['.chavin-cabeza', '#nuestro-rol .chavin-piezas', '#areas-investigacion .chavin-piezas'] },
  legal: { nombre: 'tiah', cantidad: 6, motivos: ['.tiah-emblema', '.tiah-puerta', '.tiah-figura', '.tiah-ceramicas', '.tiah-vaso'] },
  relaciones: { nombre: 'caral', cantidad: 5, motivos: ['.caral-figuras', '.caral-ciudad', '.caral-tallas'] },
  operaciones: { nombre: 'wari', cantidad: 5, motivos: ['.wari-vasija', '.wari-ceramicas', '.wari-textil'] },
}

async function checkAreaArt(id) {
  const arte = artesAreas[id]
  const franja = '#area-' + id + ' .detalle-area__franja'
  assert.equal(await count(franja), arte ? 1 : 0, id)
  for (const [otra, { nombre }] of Object.entries(artesAreas)) {
    if (!nombre || otra === id) continue
    assert.equal(await count(`img[src*="/${nombre}"], image[href*="/${nombre}"]`), 0, id)
  }
  if (!arte) return

  for (const pieza of ['.detalle-area__separador', franja, ...arte.motivos]) {
    await center(pieza)
    await page.$$eval(pieza + ' :is(img, image)', fotos => Promise.all(fotos.map(img => img.decode())))
    assert.ok(await page.$eval(pieza, el => el.getAnimations({subtree: true}).length === 0 &&
      el.getAttribute('aria-hidden') === 'true' && getComputedStyle(el).pointerEvents === 'none'), pieza)
  }
  assert.ok(await page.$eval(franja, el => {
    const [izquierda, derecha] = [...el.children].map(svg => svg.getBoundingClientRect())
    return Math.abs(izquierda.left) <= 1 && Math.abs(derecha.right - document.documentElement.clientWidth) <= 1 &&
      izquierda.width > 0 && derecha.width > 0
  }), id)
  if (arte.nombre) {
    const archivos = await page.$$eval(`img[src*="/${arte.nombre}"], image[href*="/${arte.nombre}"]`, fotos =>
      fotos.map(img => (img.getAttribute('src') || img.getAttribute('href')).split('/').pop()))
    const esperados = Array.from({ length: arte.cantidad }, (_, i) => `${arte.nombre}${i + 1}.jpg`)
    assert.deepEqual([...new Set(archivos)].sort(), esperados)
    if (id === 'academica' || id === 'marketing') {
      const apartados = await page.$$eval(`.detalle-area__apartado img[src*="/${arte.nombre}"]`, fotos =>
        fotos.map(img => img.closest('section').id))
      assert.equal(apartados.length, 4, id)
      assert.equal(new Set(apartados).size, apartados.length, 'Hay piezas culturales juntas en ' + id)
    }
  }
}

async function checkAreaLinks() {
  await reduced(true)
  const destinos = new Set()
  const iconosParticipacion = new Set()
  const perfiles = new Set()
  const intereses = new Set()
  const emblemas = new Set()
  for (const path of routes.filter(route => route.includes('#area-'))) {
    // Los cambios de fragmento reutilizan el documento y su reloj anterior.
    await page.goto('about:blank')
    await visit(path)
    assert.equal(await page.evaluate(() => Date.now()), inicioConvocatoria - 1000)
    const area = path.slice(path.indexOf('#'))
    await visible(area + ' :is(.detalle-area__equipo, .tm-area)')
    const emblema = area + ' .portada-area__emblema'
    assert.equal(await count(emblema), 1, path)
    emblemas.add(await page.$eval(emblema, svg => {
      const caja = svg.getBBox()
      const marco = svg.viewBox.baseVal
      if (caja.width <= 0 || caja.height <= 0 || caja.x < 0 || caja.y < 0 ||
        caja.x + caja.width > marco.width || caja.y + caja.height > marco.height ||
        svg.getAttribute('aria-hidden') !== 'true' || svg.getAnimations().length) return null
      return svg.innerHTML
    }))
    assert.ok(!emblemas.has(null), path)
    const { id, nombre } = AREAS.find(item => area === '#area-' + item.id)
    const formulario = formulariosArea[id]
    const postular = area + ' .detalle-area__postular'
    const aviso = area + '-estado-postulacion'
    assert.equal(await count(postular + ':disabled'), 1, path)
    assert.match(await page.$eval(aviso, el => el.textContent), /cuenta regresiva/)
    assert.equal(await count(area + ' a:is([href*="forms.gle"], [href*="docs.google.com/forms"], [href*="opnform.com"])'), 0, path)
    await page.evaluate(opening => { Date.now = () => opening }, inicioConvocatoria)
    await page.waitForSelector(postular + ':not(:disabled)', { timeout: 3500 })
    await page.waitForSelector('.solstice-snow', { hidden: true, timeout: 3500 })
    const apartado = await page.$eval(postular, el => el.closest('section').id)
    const tarjeta = area + ' .detalle-area__indice a[href$="#' + apartado + '"]'
    iconosParticipacion.add(await page.$eval(tarjeta + ' svg path', el => el.getAttribute('d')))
    if (id === 'operaciones') {
      assert.equal(await count('#area-operaciones-areas, a[href$="#area-operaciones-areas"]'), 0)
      assert.equal(await count('#area-operaciones-aliados, a[href$="#area-operaciones-aliados"]'), 0)
      assert.equal(await count('#area-operaciones-unete a'), formulario ? 1 : 0)
      for (const selector of ['#area-operaciones-contacto h2', '.detalle-area__indice a[href$="#area-operaciones-contacto"]']) {
        assert.equal(await page.$eval(selector, el => el.textContent.trim()), 'Contactos')
      }
    }
    assert.equal(await count(area + ' section[id$="-rol"] :is(a, button)'), 0, path)
    assert.equal(await count(postular), 1, path)
    const accion = await page.$eval(postular, el => ({
      seccion: el.closest('section').querySelector('h2').textContent,
      texto: el.textContent.trim(), url: el.getAttribute('href'), destino: el.target,
      seguro: el.relList?.contains('noopener'),
    }))
    assert.equal(accion.seccion, 'Participa y colabora', path)
    assert.equal(accion.texto, 'Postula a ' + nombre, path)
    assert.equal(accion.url, formulario, path)
    assert.equal(await count(area + ' .detalle-area__apartado a[href$="/solicitud"]'), 0, path)
    if (formulario) {
      assert.equal(new URL(formulario).protocol, 'https:')
      assert.ok(accion.seguro && accion.destino === '_blank', path)
      assert.ok(!destinos.has(formulario), path)
      destinos.add(formulario)
    } else {
      assert.equal(await count(aviso + '[hidden]'), 1, path)
      await page.focus(postular)
      await press('Enter')
      await visible(aviso)
      assert.match(await page.$eval(aviso, el => el.textContent), /pendiente/)
      await press('Enter')
      assert.equal(await count(aviso + '[hidden]'), 1, path)
      assert.equal(await count(area + ' a:is([href*="forms.gle"], [href*="docs.google.com/forms"], [href*="opnform.com"])'), 0, path)
    }
    const guide = '#' + apartado + ' .detalle-area__guia details'
    assert.equal(await count(area + ' .detalle-area__guia'), 1, path)
    assert.equal(await page.$eval(guide + ' summary', el => el.textContent.trim()), 'Guía breve para postular')
    await page.focus(guide + ' summary')
    await press('Enter')
    const pasos = await page.$$eval(guide + '[open] ol li', items => items.map(item => item.textContent.trim()))
    assert.equal(pasos.length, 3, path)
    assert.match(pasos[0], /^Datos básicos\. Nombre completo, correo, ciudad o región y universidad o institución\.$/)
    assert.ok(pasos[1].startsWith('Perfil y disponibilidad.') && pasos[1].includes('3–5 h'), path)
    assert.ok(pasos[2].startsWith('Pilar de mayor interés.'), path)
    assert.equal(pasos[1].includes('Derecho o afines'), id === 'legal', path)
    assert.equal(pasos[2].includes('Protección de datos e imagen'), id === 'legal', path)
    perfiles.add(pasos[1])
    intereses.add(pasos[2])
    await press('Enter')
    assert.equal(await count(guide + '[open]'), 0, path)
    const contacto = area + ' section:is([id$="-contacto"], #contacto)'
    assert.equal(await count(contacto + ' .detalle-area__postular'), 0, path)
    if (id === 'investigacion') {
      assert.equal(await count('#contacto a[href^="mailto:"]'), 1)
    } else if (correosArea[id]) {
      const correos = await page.$$eval(contacto + ' a', items => items.map(a => a.href))
      const asunto = id === 'legal' ? '?subject=' + encodeURIComponent(`(${nombre})`) : ''
      assert.deepEqual(correos, Object.values(correosArea[id]).map(email => 'mailto:' + email + asunto))
    } else {
      assert.equal(await count(contacto + ' .detalle-area__pendiente'), 1, path)
    }
    const enlaces = area + ' :is(a[href*="linkedin.com"], a[href^="mailto:"])'
    assert.ok(await page.$$eval(enlaces, links => links.every(a =>
      a.querySelectorAll('svg').length === 1 && a.querySelector('svg[aria-hidden="true"]') &&
      (a.getAttribute('aria-label') || a.textContent.trim()))), path)
    await checkAreaArt(id)
    if (id === 'legal') {
      const index = await page.$$eval(area + ' .detalle-area__indice a', links => links.map(link => link.hash))
      const sections = await page.$$eval(area + ' .detalle-area__apartado', els => els.map(el => '#' + el.id))
      assert.deepEqual(index, ['rol', 'formacion', 'recursos', 'proyectos', 'equipo', 'participa', 'contacto']
        .map(id => '#area-legal-' + id))
      assert.deepEqual(index, sections)
      assert.equal(await count('#area-legal .detalle-area__separador img[src$="/tiah1.jpg"]'), 1)
      assert.equal(await count('#area-legal-formacion .tiah-puerta img[src$="/tiah6.jpg"]'), 1)
      assert.equal(await count('#area-legal-formacion tbody th[scope="row"]'), 3)
      assert.deepEqual(await page.$$eval('#area-legal-equipo h3', els => els.map(el => el.textContent)), ['Ariana Ticona'])
      assert.deepEqual(await page.$$eval('#area-legal-equipo .detalle-area__cargo', els => els.map(el => el.textContent)), [`Subdirección de ${nombre}`])
      assert.equal(await count('#area-legal-equipo > div > p, #area-legal-equipo li em'), 0)
    }
    if (id === 'relaciones') {
      const subdirector = '#area-relaciones-equipo li:nth-child(2)'
      assert.equal(await page.$eval(subdirector + ' h3', el => el.textContent), 'Mario Leyser Vilca Zamora')
      assert.equal(await page.$eval(subdirector + ' .detalle-area__cargo', el => el.textContent), 'Subdirector de Relaciones Públicas')
      assert.equal(await page.$eval(subdirector + ' a', el => el.href), 'https://www.linkedin.com/in/mario-leyser-vilca-zamora-b686a3240/')
      await page.$eval(subdirector + ' img', img => img.decode())
      const consulta = '#area-relaciones-consultas details'
      assert.equal(await count(consulta), 3)
      await page.focus(consulta + ' summary')
      await press('Enter')
      assert.equal(await count(consulta + '[open]'), 1)
      await press('Enter')
      assert.equal(await count(consulta + '[open]'), 0)
    }
    if (id === 'investigacion') assert.equal(await count('#explorador-investigacion [class*="chavin-"]'), 0)
    if (id === 'marketing') {
      assert.equal(await count('#area-marketing-contacto a[href^="mailto:"]'), 2)
      assert.equal(await count('#area-marketing-contacto a[href*="linkedin.com"]'), 0)
    }
  }
  assert.equal(perfiles.size, AREAS.length)
  assert.equal(intereses.size, AREAS.length)
  assert.equal(iconosParticipacion.size, 1)
  assert.equal(emblemas.size, AREAS.length)
  await reduced(false)
}

async function checkNavigation() {
  await visit('/noticias')
  assert.deepEqual(evidence.noticiaInicio, await page.$eval('.nt-card:has(time)', el => ({
    titulo: el.querySelector('h2').textContent,
    fecha: el.querySelector('time').dateTime,
    ruta: el.querySelector('h2 a').pathname,
  })))
  assert.equal(await count('.nt-card'), Math.min(8, routes.filter(r => r.startsWith('/noticias/')).length))
  await visible('.paginacion [aria-current="page"][aria-label="Página 1"]')
  assert.equal(await count('.nt-card__titulo a'), await count('.nt-card'))
  await checkNewestFirst('.nt-card:has(time)')
  const tarjetas = await page.$$eval('.nt-grid .nt-card', cards =>
    cards.map(card => ({ fila: card.offsetTop, columna: card.offsetLeft })))
  for (let i = 1; i < tarjetas.length; i++) {
    const anterior = tarjetas[i - 1]
    const actual = tarjetas[i]
    assert.ok(actual.fila > anterior.fila ||
      (actual.fila === anterior.fila && actual.columna > anterior.columna), 'Noticias debe leerse por filas')
  }
  assert.equal(await count('a[href="/noticias/convocatoria-voluntariado"]'), 0)
  const diaQHack = await page.$eval('.nt-card:has(a[href="/noticias/qoders-qhack-2026"]) time', el => el.dateTime)
  assert.equal(diaQHack, '2026-10-23')
  await visible('.nt-planeta__vista[data-disponible] canvas')
  const planet = await page.$('.nt-planeta__vista')
  const box = await planet.boundingBox()
  await planet.dispose()
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width / 2 + 55, box.y + box.height / 2 + 15, {steps: 5})
  assert.equal(await count('.nt-planeta__vista[data-arrastrando]'), 1)
  await page.mouse.up()
  await page.focus('.nt-planeta__vista')
  await press('Space')
  await press('ArrowRight')
  await page.focus('.nt-buscar input[type=search]')
  await page.keyboard.sendCharacter('zzzznotfound')
  await visible('.nt-vacio')
  assert.equal(await count('.paginacion'), 0)
  await page.keyboard.down('Control')
  await press('a')
  await page.keyboard.up('Control')
  await press('Backspace')
  await visible('.nt-card')
  for (let i = 0; i < 6; i++) {
    await center('.nt-card__abrir')
    const saved = await page.evaluate(() => scrollY)
    await click('.nt-card__abrir')
    await visible('.nt-articulo h1')
    assert.equal(await count('.nt-planeta__vista canvas'), 0)
    await page.goBack()
    await visible('.nt-hero')
    await visible('.nt-planeta__vista[data-disponible] canvas')
    await wait(450)
    assert.equal(await count('.nt-planeta__vista canvas'), 1)
    assert.ok(Math.abs(saved - await page.evaluate(() => scrollY)) < 4, 'El historial no restauró la posición')
    await season(3)
    await season(2)
    await wait(1800)
    await collect('ciclo ' + (i + 1))
  }
  await page.focus('[aria-controls=nav-grupo-acercaDe]')
  await press('ArrowDown')
  await click('#nav-grupo-acercaDe a[href="/mision"]')
  await visible('.qmv')
  await click('.nav__lang-btn')
  await click('#nav-idiomas li:nth-child(2) button')
  await page.waitForFunction(() => document.querySelector('h1').textContent.includes('Mission'))
  await click('.nav__lang-btn')
  await click('#nav-idiomas li:nth-child(3) button')
  await visible('html[lang="qu"] .qmv')
  assert.match(await page.$eval('h1', el => el.textContent), /Rurayninchik/)
  assert.equal(await count('.qv-card-trigger'), 5)
  await visit('/noticias/qoders-qhack-2026')
  await visible('.nt-articulo__texto[lang="qu"]')
  assert.equal(await page.$eval('.nt-articulo__datos time', el => el.dateTime), diaQHack)
  assert.ok(await count('.nt-articulo__texto p') > 1, 'Falta el cuerpo de la noticia en QU')
  await visit('/noticias/quantum-ctf-2026')
  assert.equal(await page.$eval('.nt-articulo__datos time', el => el.dateTime), '2026-10-22')
  assert.equal(await count('.nt-articulo__foto img[src*="ganadores-"]'), 1)
  assert.equal(await count('.nt-articulo img[src*="afiche-ctf-"]'), 0)
  await visit('/articulos')
  await visible('.articulos[lang="qu"]')
  await checkPublications('.articulos-tarjeta')
  assert.deepEqual(await page.$$eval('.articulos-cuerpo > p:last-of-type', items => items.map(p => p.textContent)),
    publicaciones.map(p => p.description.qu))
  await visit('/eventos/quantum-ctf')
  await visible('.evento-resumen[lang="qu"]')
  assert.match(await page.$eval('.evento-volver', el => el.textContent), /Huñunakuykunaman/)
  await click('.nav__lang-btn')
  await click('#nav-idiomas li:nth-child(1) button')
  await visible('.evento-resumen[lang="es"]')
  await visit('/sobre-nosotros#area-investigacion')
  await checkPublications('#proyectos-avances .investigacion-publicaciones > li')
  await center('#explorador-investigacion')
  await visible('.rex-visor')
  await page.focus('.rex-visor')
  const transform = () => page.$eval('.rex-mundo', el => el.style.transform)
  const before = await transform()
  await press('ArrowRight')
  await wait(250)
  assert.notEqual(await transform(), before)
  await press('0')
  await center('.rex-isla--research-area')
  await click('.rex-isla--research-area')
  await visible('.rex-inspector')
  await click('.rex-vistas button:nth-child(2)')
  await visible('.rex-listado')
  await page.goto(server.base + '/actividades')
  await visible('.ev-card')
  assert.match(page.url(), /\/eventos\/?$/)
  await visit('/proximos-eventos')
  await page.focus('.agenda-marco')
  await press('ArrowRight')
  await visible('.agenda-indicadores button:nth-child(2)[aria-current=true]')
  await visit('/reglamento')
  await center('.regla-btn')
  await click('.regla-btn')
  await visible('.regla-mas.open')
  await page.setViewport({width:390,height:844,hasTouch:true,isMobile:true})
  await click('.nav__toggle')
  await visible('.nav__menu.is-open')
  await click('.nav__menu a[href="/solicitud"]')
  await visible('.unete-pagina')
  assert.equal(await count('.nav__menu.is-open'), 0)
}

try {
  await page.setViewport({ width: 1366, height: 840 })
  for (const check of [checkCalendar, checkSeasons, checkMotion, checkEvents, checkAcademicAffairs, checkAreaLinks, checkNavigation]) {
    // Se prueba cada área un segundo antes de abrir y se avanza sin recargar.
    const fixture = check === checkAreaLinks ? await testClock(page, inicioConvocatoria - 1000, true)
      : [checkSeasons, checkAcademicAffairs, checkNavigation].includes(check) ? await testClock(page, inicioConvocatoria - 86400000) : null
    await check()
    if (fixture) await page.removeScriptToEvaluateOnNewDocument(fixture.identifier)
    console.log('OK', check.name)
  }
  await page.setJavaScriptEnabled(false)
  for (const path of [...routes.filter(route => !route.includes('#')), '/404.html']) {
    await page.goto(address(path, server.base), { waitUntil:'domcontentloaded' })
    assert.ok(await page.evaluate(() => document.querySelector('main h1') &&
      [...document.querySelectorAll('main h1, main h2, main p, footer p')]
        .filter(el => !el.closest('dialog,[aria-hidden="true"],.solo-lectores') && el.getBoundingClientRect().height)
        .every(el => getComputedStyle(el).opacity !== '0' && !el.closest('[data-q-wait],[data-q-split]'))), path)
  }
  console.log('OK HTML sin JavaScript')
  assert.deepEqual(errors, [])
  evidence.complete = true
} finally {
  await writeFile(join(out, 'interactions.json'), JSON.stringify(evidence, null, 2))
  await browser.close()
  await server.close()
}
