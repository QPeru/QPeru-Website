import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { median } from './budgets.mjs'

const [before, after, destination] = process.argv.slice(2)
if (!before || !after || !destination) throw Error('Indica los directorios de partida, de llegada y de salida')
const dir = resolve(destination)
await mkdir(join(dir, 'metrics'), {recursive:true})

async function records(folder, file) {
  return (await readFile(join(folder, file), 'utf8')).trim().split('\n').filter(Boolean).map(JSON.parse)
}
async function collect(folder) {
  const files = (await readdir(folder)).filter(name => /^lighthouse-\d+\.jsonl$/.test(name))
  const nav = (await Promise.all(files.map(file => records(folder, file)))).flat()
  return { nav, scroll: await records(folder, 'visual.jsonl') }
}
function csv(name, rows, keys) {
  const lines = [keys.join(',')]
  for (const row of rows) lines.push(keys.map(key => {
    const value = row[key]
    if (value == null) return ''
    if (typeof value === 'number') return Number(value.toFixed(6))
    return '"' + String(value).replaceAll('"','""') + '"'
  }).join(','))
  return writeFile(join(dir, 'metrics', name + '.csv'), lines.join('\n') + '\n')
}
const baseline = await collect(before)
const current = await collect(after)
const widths = await records(after, 'widths.jsonl')
const routes = [...new Set(current.nav.map(r => r.route))].sort()
if (!routes.length) throw Error('No hay rutas de producción')
const themeNames = {
  dark: 'Oscuro', light: 'Claro', 'dark-xmas': 'Oscuro con Navidad', 'light-xmas': 'Claro con Navidad',
}
const themes = Object.keys(themeNames)
const devices = ['mobile', 'desktop']
const label = device => device === 'mobile' ? 'Móvil' : 'Escritorio'
const mark = (source, stage) => source.map(row => ({stage, ...row}))
const metric = (rows, key) => median(rows.map(r => r[key]))
const fmt = (number, digits = 0) => Number.isFinite(number) ? number.toFixed(digits).replace('.', ',') : 's/d'
const rate = (a, b) => fmt(100 * (b - a) / a, 1) + ' %'
function scenario(data, route, device, theme) {
  const nav = data.nav.filter(row => row.route === route && row.theme === theme && row.device === device)
  const scroll = data.scroll.filter(row => row.route === route && row.theme === theme && row.width === (device === 'mobile' ? 390 : 1440))
  const valid = nav.length >= 3 && new Set(nav.map(r => r.run)).size === nav.length && scroll.length === 1
  if (!valid) throw Error('Serie incompleta o duplicada ' + [route, theme, device, nav.length, scroll.length].join(' '))
  const summary = { fps:scroll[0].fps, p95:scroll[0].p95, cold:scroll[0].bytes, warm:scroll[0].warmBytes }
  for (const key of ['performance','accessibility','best-practices','seo','lcp','fcp','tbt','cls','bytes']) {
    summary[key] = metric(nav, key)
  }
  const scores = nav.map(r => r.performance)
  const min = Math.min(...scores), max = Math.max(...scores)
  summary.range = min === max ? fmt(min) : fmt(summary.performance, 0) + ' [' + min + '–' + max + ']'
  return summary
}
const groups = []
for (const route of routes) for (const device of devices) for (const theme of themes) {
  const original = theme.split('-')[0]
  groups.push({
    route, device, theme, a:scenario(baseline,route,device,original), b:scenario(current,route,device,theme),
  })
}
const widthsPerRoute = new Set(widths.map(r => r.width))
const widthKeys = new Set(widths.map(r => JSON.stringify([r.theme, r.route, r.width])))
if (widthsPerRoute.size !== 12 || widthKeys.size !== widths.length ||
    routes.some(route => themes.some(theme => [...widthsPerRoute].some(w => !widthKeys.has(JSON.stringify([theme,route,w])))))) {
  throw Error('Faltan anchos, temas o rutas en widths.jsonl')
}
const navigation = [...mark(baseline.nav, 'initial'), ...mark(current.nav, 'final')].map(r => ({
  ...r, issues: Object.keys(r.issues).join(' '), warnings: r.warnings.join(' '),
}))
const scrolls = [...mark(baseline.scroll, 'initial'), ...mark(current.scroll, 'final')]
await csv('lighthouse', navigation, ['stage','route','theme','device','run','version','at','performance','accessibility','best-practices','seo','lcp','fcp','tbt','cls','si','bytes','issues','warnings'])
await csv('scroll', scrolls, ['stage','route','theme','width','fps','p95','bytes','warmBytes','overflow','nav','duplicates','cls','christmas','canvas','height','navHeight','errors'])
await csv('widths', widths, ['route','theme','width','overflow','nav','duplicates','navHeight','errors'])

const output = []
function line(s = '') { output.push(s) }
const paired = groups.filter(g => !g.theme.endsWith('-xmas'))
function compare(items, key, digits, unit, factor = 1) {
  const a = metric(items.map(item => item.a), key) / factor
  const b = metric(items.map(item => item.b), key) / factor
  return fmt(a, digits) + ' → ' + fmt(b, digits) + unit
}
const all = groups.map(g => g.b)
const above = (key, value) => all.filter(x => x[key] > value).length
const equal = key => all.filter(x => x[key] === 100).length
const failed = rows => rows.filter(r => r.overflow > 1 || r.nav > 1 || r.duplicates || r.errors.length || !r.heading || (!r.theme.endsWith('-xmas') && r.christmas))
line('## Medición de producción')
line()
line('Se completaron ' + baseline.nav.length + ' navegaciones iniciales y ' + current.nav.length + ' finales de Lighthouse ' + current.nav[0].version + '. Hay ' + routes.length + ' vistas y ' + groups.length + ' combinaciones finales. La mediana de Performance llegó a 100 en **' + equal('performance') + ' de ' + groups.length + '**. Alcanzaron 100 en Accesibilidad ' + equal('accessibility') + ', en Buenas prácticas ' + equal('best-practices') + ' y en SEO ' + equal('seo') + '.')
line()
line('Para comparar el mismo contenido antes y después se toman las medianas de cada escenario original. La tabla resume la mediana de esos escenarios. La temperatura de la caché y el alcance de las descargas se detallan en el método.')
line()
line('| Perfil original | Performance | LCP | FCP | TBT | Transferencia | FPS de scroll |')
line('|---|---:|---:|---:|---:|---:|---:|')
for (const device of devices) {
  const items = paired.filter(x => x.device === device)
  line('| ' + [label(device), compare(items,'performance',1,''),compare(items,'lcp',0,' ms'),compare(items,'fcp',0,' ms'),
    compare(items,'tbt',0,' ms'),compare(items,'bytes',0,' KiB',1024),compare(items,'fps',1,'')].join(' | ') + ' |')
}
line()
line('## Desglose por tema')
line()
line('| Tema | Perfil | P | LCP ms | FCP ms | TBT ms | CLS máximo de las medianas | KiB | FPS |')
line('|---|---|---:|---:|---:|---:|---:|---:|---:|')
for (const theme of themes) for (const device of devices) {
  const rows = groups.filter(x => x.theme === theme && x.device === device).map(x => x.b)
  line('| ' + [themeNames[theme],label(device),fmt(metric(rows,'performance'),1),fmt(metric(rows,'lcp')),fmt(metric(rows,'fcp')),fmt(metric(rows,'tbt')),
    fmt(Math.max(...rows.map(x => x.cls)),4),fmt(metric(rows,'bytes')/1024),fmt(metric(rows,'fps'),1)].join(' | ') + ' |')
}
line()
line('## Objetivos pendientes')
line()
line('Entre los ' + groups.length + ' escenarios finales, ' + above('lcp',2500) + ' superan 2500 ms de LCP, ' + above('fcp',1500) + ' superan 1500 ms de FCP, ' + above('tbt',100) + ' superan 100 ms de TBT y ' + above('cls',.05) + ' superan 0,05 de CLS. En ' + all.filter(r => r.fps < 59.5).length + ' recorridos se midieron menos de 59,5 FPS.')
line()
const gains = paired.map(r => ({...r, delta: r.b.performance - r.a.performance}))
line('De las ' + gains.length + ' comparaciones de Performance entre los modos originales, ' + gains.filter(r => r.delta > 0).length + ' mejoraron, ' + gains.filter(r => r.delta === 0).length + ' conservaron la puntuación y ' + gains.filter(r => r.delta < 0).length + ' bajaron. Los mayores descensos merecen seguimiento en una máquina dedicada.')
line()
for (const item of gains.filter(r => r.delta < 0).sort((a,b) => a.delta-b.delta).slice(0,5)) {
  line('- ' + item.route + ' · ' + themeNames[item.theme] + ' · ' + label(item.device) + ' · P ' + item.a.performance + ' → ' + item.b.performance + ', TBT ' + fmt(item.a.tbt) + ' → ' + fmt(item.b.tbt) + ' ms, LCP ' + fmt(item.a.lcp) + ' → ' + fmt(item.b.lcp) + ' ms.')
}
line()
const utec = paired.filter(g => g.route.endsWith('computacion-cuantica-utec') && g.device === 'mobile')
if (utec.length) {
  const start = metric(utec.map(x => x.a),'bytes')
  const end = metric(utec.map(x => x.b),'bytes')
  line('En UTEC móvil se registró una variación de ' + rate(start, end) + ' en bytes transferidos al combinar los temas originales. El cambio de LCP fue ' + compare(utec, 'lcp', 0, ' ms') + '.')
  line()
}
line('## Pruebas de interfaz')
line()
line('Se registraron ' + current.scroll.length + ' recorridos de ida y vuelta con recarga, y ' + widths.length + ' combinaciones de ancho, vista y tema. El detector encontró ' + failed(current.scroll).length + ' incidencias en los recorridos y ' + failed(widths).length + ' en los cambios de tamaño. Comprueba desbordamientos, desplazamiento de Navbar, animaciones de profundidad duplicadas, encabezado, errores y recursos estacionales.')
line()
line('Navegaciones originales con algún recurso del paquete navideño descargado después del cambio — ' + current.nav.filter(r => !r.theme.endsWith('-xmas') && r.resources.some(([name]) => /Christmas-/.test(name))).length + '.')
line()
line('### Caché y cadencia')
line()
line('Estas medianas proceden de las cargas visuales y usan dos ventanas de observación diferentes. En frío se contabiliza el recorrido completo. En caliente se cuentan únicamente las peticiones terminadas al muestrear la recarga. El p95 corresponde al intervalo entre fotogramas en cada recorrido.')
line()
line('| Tema | Perfil | Recursos en frío KiB | Recursos al recargar KiB | FPS | p95 ms |')
line('|---|---|---:|---:|---:|---:|')
for (const theme of themes) for (const device of devices) {
  const rows = groups.filter(x => x.theme === theme && x.device === device).map(x => x.b)
  line('| ' + [themeNames[theme],label(device),fmt(metric(rows,'cold')/1024),fmt(metric(rows,'warm')/1024),
    fmt(metric(rows,'fps'),1),fmt(metric(rows,'p95'),1)].join(' | ') + ' |')
}
line()
line('## Resultados por vista')
line()
line('Cada fila contiene la mediana de las pasadas de una combinación. Los corchetes indican mínimo y máximo de Performance cuando varían. P inicial compara con la paleta original del mismo color. Navidad se creó en esta revisión y carece de línea base propia. A, BP y SEO corresponden a las tres categorías restantes. Los tiempos están en ms y la transferencia de navegación en KiB. FPS procede de un recorrido independiente.')
line()
for (const route of routes) {
  line('### `' + route + '`')
  line()
  line('| Perfil | Tema | P inicial | P final | A | BP | SEO | LCP | FCP | TBT | CLS | FPS | KiB |')
  line('|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|')
  for (const {device,theme,a,b} of groups.filter(g => g.route === route)) {
    line('| ' + [label(device),themeNames[theme],a.range,b.range,b.accessibility,b['best-practices'],b.seo,
      fmt(b.lcp),fmt(b.fcp),fmt(b.tbt),fmt(b.cls,4),fmt(b.fps,1),fmt(b.bytes/1024)].join(' | ') + ' |')
  }
  line()
}
const report = join(dir, 'PERFORMANCE_REPORT.md')
const marker = '<!-- qperu-metrics -->'
const previous = await readFile(report, 'utf8').catch(error => {
  if (error.code !== 'ENOENT') throw error
  return '# Resultados de producción'
})
if (!previous.includes(marker) && previous !== '# Resultados de producción') throw Error('Falta el marcador de resultados en el informe')
await writeFile(report, previous.split(marker)[0].trimEnd() + '\n\n' + marker + '\n\n' + output.join('\n'))
console.log(report, baseline.nav.length, current.nav.length, groups.length, widths.length)
