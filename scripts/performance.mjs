import { fork } from 'node:child_process'
import { appendFile, readFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import lighthouse from 'lighthouse'
import desktop from 'lighthouse/core/config/desktop-config.js'
import { address, devices, launch, out, routes, serve, themeBeforeLoad, themes } from './lab.mjs'

const runs = Number(process.env.RUNS || 3)
const parallel = Number(process.env.PARALLEL || 1)
const shard = Number(process.env.AUDIT_SHARD || 0)
if (![runs, parallel].every(n => Number.isInteger(n) && n > 0)) throw Error('RUNS y PARALLEL deben ser enteros positivos')

// Lighthouse no admite navegaciones simultáneas en el mismo proceso.
// Cada proceso mantiene su propio navegador, puerto y registro de resultados.
if (parallel > 1 && !process.env.AUDIT_SHARD) {
  const workers = Array.from({ length: parallel }, (_, i) => new Promise((resolve, reject) => {
    const child = fork(new URL(import.meta.url), process.argv.slice(2), {
      env: { ...process.env, AUDIT_SHARD: String(i) }, windowsHide: true,
    })
    child.once('error', reject)
    child.once('exit', resolve)
  }))
  process.exit((await Promise.all(workers)).every(code => code === 0) ? 0 : 1)
}

const key = r => [r.route, r.device, r.theme, r.run].join('|')
const filter = new RegExp(process.env.ROUTE || '')
const file = join(out, 'lighthouse-' + shard + '.jsonl')
const server = await serve(4290 + shard)
const base = server.base

function record(lhr, test, heading) {
  const metric = id => lhr.audits[id]?.numericValue
  const scores = Object.fromEntries(Object.entries(lhr.categories).map(([key, category]) => [key, Math.round(category.score * 100)]))
  const issues = {}
  for (const [category, group] of Object.entries(lhr.categories)) {
    for (const { id, weight } of group.auditRefs) {
      const audit = lhr.audits[id]
      if (audit?.score == null || audit.score === 1 || (!weight && !(category === 'performance' && audit.score === 0))) continue
      const hints = audit.details?.items?.slice(0, 3).map(item =>
        item.node?.selector || item.node?.snippet || item.url?.split('/').at(-1) || item.description || item.source?.url?.split('/').at(-1))
      issues[id] = [audit.displayValue || audit.title, hints?.filter(Boolean)]
    }
  }
  const resources = lhr.audits['network-requests'].details.items.map(item =>
    [item.url.replace(base, '').slice(0, 150), item.resourceType, item.transferSize])
  return {
    ...test, version: lhr.lighthouseVersion, ua: lhr.environment.hostUserAgent, at: lhr.fetchTime, heading, ...scores,
    lcp: metric('largest-contentful-paint'), fcp: metric('first-contentful-paint'), tbt: metric('total-blocking-time'),
    cls: metric('cumulative-layout-shift'), si: metric('speed-index'), bytes: metric('total-byte-weight'),
    issues, resources, warnings: lhr.runWarnings,
  }
}

async function audit(page, task) {
  const { route, device, theme } = task
  const url = new URL(address(route, base))
  await themeBeforeLoad(page, theme)
  const { lhr } = await lighthouse(url.href, {
    logLevel: 'error', output: 'json', disableFullPageScreenshot: true,
    onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
  }, device === 'desktop' ? desktop : undefined, page)
  if (lhr.runtimeError) throw Error(lhr.runtimeError.message)
  const state = await page.evaluate(() => ({
    hash: location.hash, theme: document.documentElement.dataset.theme,
    christmas: !!document.querySelector('[data-season="christmas"]'),
    heading: document.querySelector('main h1')?.textContent,
  }))
  if (state.hash !== url.hash || state.theme !== theme.split('-')[0] || state.christmas !== theme.endsWith('-xmas') || !state.heading) {
    throw Error('Vista incorrecta ' + JSON.stringify(state))
  }
  return record(lhr, task, state.heading)
}

let browser
try {
  const resume = process.argv.includes('--resume')
  const existing = resume ? await readFile(file, 'utf8').catch(error => {
    if (error.code !== 'ENOENT') throw error
    return ''
  }) : ''
  const done = new Set(existing.trim().split('\n').filter(Boolean).map(line => key(JSON.parse(line))))
  if (!resume) await writeFile(file, '')
  const tasks = []
  for (let run = 1; run <= runs; run++) {
    for (const route of routes) for (const theme of themes) for (const device of devices) {
      const test = { route, device, theme, run }
      const worker = (routes.indexOf(route) + run + devices.indexOf(device) + themes.indexOf(theme)) % parallel
      if (worker === shard && filter.test(route) && !done.has(key(test))) tasks.push(test)
    }
  }
  if (tasks.length) browser = await launch()
  for (const [index, task] of tasks.entries()) {
    const page = await browser.newPage()
    try {
      const row = await audit(page, task)
      await appendFile(file, JSON.stringify(row) + '\n')
      console.log(shard, (index + 1) + '/' + tasks.length, key(task), row.performance, Math.round(row.lcp), Math.round(row.tbt))
    } catch (error) {
      process.exitCode = 1
      console.error(key(task), error)
    } finally {
      await page.close().catch(() => {})
    }
  }
} finally {
  await browser?.close()
  await server.close()
}
