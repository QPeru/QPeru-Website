import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { seasonAt, untilMidnight } from '../src/seasons/calendar.js'
import { tiempoParaConvocatoria } from '../src/data/participacionAreas.js'
import { frameMonitor, initialLevel } from '../src/performance/quality.js'
import { layers, motionProfile, reveals } from '../src/animations/animationConfig.js'

const calendar = JSON.parse(await readFile(new URL('../public/seasons.json', import.meta.url), 'utf8'))

test('La cuenta de áreas llega a cero el 1 de enero de 2027 a medianoche en Lima', () => {
  const cuenta = fecha => tiempoParaConvocatoria(Date.parse(fecha))
  assert.deepEqual(cuenta('2026-12-24T05:00:00Z'), [8, 0, 0, 0])
  assert.deepEqual(cuenta('2026-12-31T04:00:01Z'), [1, 0, 59, 59])
  assert.deepEqual(cuenta('2027-01-01T04:59:59.999Z'), [0, 0, 0, 1])
  assert.equal(cuenta('2027-01-01T05:00:00Z'), null)
  assert.equal(cuenta('2027-01-02T00:00:00Z'), null)
})

test('Navidad empieza y termina a medianoche de Lima, inclusive el 1 de enero', () => {
  const cases = [
    ['2026-12-20T04:59:59.999Z', null],
    ['2026-12-20T05:00:00Z', 'christmas'],
    ['2027-01-02T04:59:59.999Z', 'christmas'],
    ['2027-01-02T05:00:00Z', null],
  ]
  for (const [date, result] of cases) assert.equal(seasonAt(calendar, 'AUTO', new Date(date)), result)
  assert.equal(untilMidnight(new Date(cases[2][0]), calendar.timeZone), 1)
  assert.equal(untilMidnight(new Date(cases[3][0]), calendar.timeZone), 86400000)
})

test('La preferencia de temporada se aplica independientemente de la fecha', () => {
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
