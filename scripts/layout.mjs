import { appendFile, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { address, launch, out, routes, serve, themeBeforeLoad, wait } from './lab.mjs'

const server = await serve(Number(process.env.PORT) || 4360)
const browser = await launch()
const output = join(out, 'layout.jsonl')
const video = process.argv.includes('--record')
const filter = new RegExp(process.env.ROUTE || '')
await writeFile(output, '')
try {
  for (const width of [390, 1440]) {
    const page = await browser.newPage()
    await page.setViewport({ width, height: width === 390 ? 844 : 900, isMobile: width === 390, hasTouch: width === 390 })
    const cdp = await page.createCDPSession()
    await cdp.send('Network.enable')
    await page.setCacheEnabled(false)
    await cdp.send('Network.emulateNetworkConditions', {
      offline: false, latency: 150, downloadThroughput: 1600 * 1024 / 8,
      uploadThroughput: 750 * 1024 / 8, connectionType: 'cellular4g',
    })
    await themeBeforeLoad(page, 'light')
    await page.evaluateOnNewDocument(() => {
      window.qShifts = []
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) {
          if (entry.hadRecentInput) continue
          window.qShifts.push({
            time: entry.startTime, value: entry.value,
            sources: entry.sources.map(({node, previousRect, currentRect}) => ({
              node: node?.nodeName, name: node?.id || node?.className?.toString(),
              from: [previousRect.x, previousRect.y], to: [currentRect.x, currentRect.y],
            })),
          })
        }
      }).observe({type:'layout-shift', buffered:true})
    })
    for (const route of routes.filter(route => filter.test(route))) {
      let recorder
      if (video && route === '/articulos') {
        await page.goto('about:blank')
        recorder = await page.screencast({
          path: join(out, 'articulos-' + width + '.webm'), fps: 20, ffmpegPath: process.env.FFMPEG_PATH,
        })
      }
      try {
        await page.goto(address(route, server.base), {waitUntil:'domcontentloaded',timeout:45000})
        await page.waitForSelector('#root[data-q-ready] main h1', {timeout:30000})
        await page.evaluate(() => document.fonts.ready)
        await wait(1500)
        const shifts = await page.evaluate(() => window.qShifts)
        const total = shifts.reduce((sum, item) => sum + item.value, 0)
        await appendFile(output, JSON.stringify({route, width, shifts, total}) + '\n')
        console.log(route, width, total.toFixed(5))
        if (total > .1) process.exitCode = 1
      } finally { await recorder?.stop() }
    }
    await page.close()
  }
} finally {
  await browser.close()
  await server.close()
}
