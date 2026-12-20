import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { gzipSync } from 'node:zlib'
import { createHash } from 'node:crypto'
import { budgetFor, limits, median } from './budgets.mjs'
import { dist, out, routes, devices, themes } from './lab.mjs'

const headers = await Promise.all(['vercel.json', 'public/.htaccess'].map(file => readFile(file, 'utf8')))
const failures = []
const check = (pass, detail) => { if (!pass) failures.push(detail) }
const sizeCache = new Map()
async function size(file) {
  if (!sizeCache.has(file)) sizeCache.set(file, gzipSync(await readFile(join(dist, file))).length / 1024)
  return sizeCache.get(file)
}

const statics = []
for (const route of routes) {
  const file = join(dist, route.split('#')[0], 'index.html')
  const html = await readFile(file, 'utf8')
  check((html.match(/<h1[ >]/g) || []).length === 1, route + ' debe tener un H1 prerenderizado')
  check(html.includes('rel="canonical"') && html.includes('name="description"'), route + ' sin metadatos')
  check(!/\/(?:assets\/)?(?:Christmas|noticiasGlobo)-[\w-]+\.(?:js|css)/.test(html), route + ' carga escenas opcionales en el HTML')
  const inline = html.match(/<script>(.*?)<\/script>/)?.[1]
  const hash = inline && createHash('sha256').update(inline).digest('base64')
  check(hash && headers.every(source => source.includes('sha256-' + hash)), 'Verificar la CSP de ' + route)
  const files = new Set([...html.matchAll(/(?:href|src)="(\/(?:assets|fonts)\/[^"]+\.(?:js|css|woff2))"/g)].map(m => m[1]))
  const count = { js: 0, css: 0, woff2: 0 }
  for (const file of files) count[file.split('.').at(-1)] += await size(file)
  const budget = budgetFor(route)
  for (const ext of ['js', 'css']) check(count[ext] <= budget[ext], route + ' supera ' + budget[ext] + ' KiB de ' + ext)
  check(count.woff2 <= 30, route + ' supera 30 KiB de fuentes precargadas')
  statics.push({ route, js: Math.ceil(count.js), css: Math.ceil(count.css), font: Math.ceil(count.woff2) })
}
console.table(statics)
if (!process.argv.includes('--routes')) {
  const chunks = await readdir(join(dist, 'assets'))
  for (const [name, limit] of [['noticiasGlobo', limits.three], ['Christmas', limits.christmas]]) {
    const files = chunks.filter(file => file.startsWith(name + '-') && /\.(css|js)$/.test(file))
    const weight = (await Promise.all(files.map(file => size(join('assets', file))))).reduce((a, b) => a + b, 0)
    console.log(name, weight.toFixed(2), 'KiB gzip')
    check(weight > 0 && weight <= limit, name + ' ausente o superior a ' + limit + ' KiB')
  }
}

if (process.argv.includes('--results')) {
  const groups = new Map()
  for (const file of (await readdir(out)).filter(name => /^lighthouse-\d+\.jsonl$/.test(name))) {
    const rows = (await readFile(join(out, file), 'utf8')).trim().split('\n').filter(Boolean).map(JSON.parse)
    for (const r of rows) {
      const id = [r.route, r.device, r.theme].join(' ')
      if (!groups.has(id)) groups.set(id, new Map())
      const group = groups.get(id)
      check(!group.has(r.run), id + ' repetición duplicada ' + r.run)
      group.set(r.run, r)
    }
  }
  for (const route of routes.filter(path => new RegExp(process.env.ROUTE || '').test(path))) {
    for (const device of devices) for (const theme of themes) {
      const id = [route, device, theme].join(' ')
      const rows = [...(groups.get(id)?.values() || [])]
      check(rows.length >= 3, id + ' necesita al menos tres mediciones')
      if (!rows.length) continue
      const { images, total } = budgetFor(route)
      const bytes = test => median(rows.map(row => row.resources.filter(test).reduce((n, r) => n + r[2], 0) / 1024))
      const metrics = {
        images: bytes(([,type]) => type === 'Image'), fonts: bytes(([,type]) => type === 'Font'),
        models: bytes(([url]) => /\.(?:gltf|glb|ktx2)(?:$|\?)/.test(url)), total: median(rows.map(r => r.bytes / 1024)),
        ...Object.fromEntries(['lcp','fcp','cls','tbt'].map(m => [m, median(rows.map(r => r[m]))])),
      }
      const budget = { ...limits, images, total }
      for (const [key, value] of Object.entries(metrics)) check(value !== null && value <= budget[key],
        id + ' ' + key + ' ' + value?.toFixed(3) + ' / ' + budget[key])
      if (!theme.endsWith('-xmas')) check(!rows.some(r => r.resources.some(([url]) => /Christmas-/.test(url))),
        id + ' cargó recursos de Navidad')
    }
  }
}
if (failures.length) {
  console.error(failures.join('\n'))
  process.exitCode = 1
}
