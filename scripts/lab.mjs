import { existsSync } from 'node:fs'
import { readFile, mkdir } from 'node:fs/promises'
import { resolve, join } from 'node:path'
import { preview } from 'vite'
import { AREAS } from '../src/data/team.js'
import { inicioConvocatoria } from '../src/data/convocatoria.js'
import puppeteer from 'puppeteer-core'

export const dist = resolve(process.env.DIST || 'dist')
export const out = resolve(process.env.RESULTS || '.audit')
const map = await readFile(join(dist, 'sitemap.xml'), 'utf8')
export const routes = [...map.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname)
routes.push(...AREAS.map(({ id }) => '/sobre-nosotros#area-' + id))
export const themes = (process.env.THEMES || 'dark,light,dark-xmas,light-xmas').split(',')
export const devices = ['mobile','desktop'].filter(device =>
  !process.argv.some(arg => ['mobile','desktop'].includes(arg)) || process.argv.includes(device))
export const wait = ms => new Promise(resolve => setTimeout(resolve, ms))
export const chrome = process.env.CHROME_PATH || [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
].find(existsSync)
export function address(path, base) {
  const url = new URL(path, base)
  if (!url.pathname.endsWith('/') && !url.pathname.endsWith('.html')) url.pathname += '/'
  return url.href
}

export async function serve(port) {
  await mkdir(out, {recursive:true})
  const server = await preview({ configFile:false, logLevel:'error', build:{outDir:dist}, preview:{host:'127.0.0.1',open:false,port} })
  return { base: 'http://127.0.0.1:' + server.httpServer.address().port, close: () => server.close() }
}

export function launch() {
  if (!chrome) throw Error('Configura CHROME_PATH con la ruta de Chrome o Chromium')
  return puppeteer.launch({executablePath:chrome,headless:true,args:['--no-first-run','--enable-unsafe-swiftshader']})
}

export function testClock(page, start, frozen = false) {
  return page.evaluateOnNewDocument((target, fixed) => {
    const NativeDate = Date
    const then = NativeDate.now()
    window.Date = class extends NativeDate {
      static now() { return fixed ? target : target + NativeDate.now() - then }
      constructor(...args) { super(...(args.length ? args : [Date.now()])) }
    }
  }, start, frozen)
}

export async function themeBeforeLoad(page, theme) {
  // Las mediciones que piden expresamente Navidad reproducen una fecha de la temporada.
  if (theme.endsWith('-xmas')) await testClock(page, inicioConvocatoria - 86400000)
  return page.evaluateOnNewDocument(t => {
    if (location.protocol !== 'http:') return
    localStorage.setItem('qperu-theme', t.split('-')[0])
    localStorage.setItem('qperu-season', t.endsWith('-xmas') ? 'MANUAL' : 'DISABLED')
  }, theme)
}
