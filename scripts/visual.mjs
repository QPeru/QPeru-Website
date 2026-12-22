import { appendFile, mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { address, devices, launch, out, routes, serve, themeBeforeLoad, themes, wait } from './lab.mjs'

const server = await serve(4340)
const browser = await launch()
const allWidths = [320,360,375,390,430,768,1024,1280,1366,1440,1920,2560]
const issues = []
const selected = routes.filter(route => !process.env.ROUTE || new RegExp(process.env.ROUTE).test(route))
const responsive = process.argv.includes('--widths')
const widths = responsive ? allWidths : devices.map(device => device === 'mobile' ? 390 : 1440)
const resultFile = join(out, responsive ? 'widths.jsonl' : 'visual.jsonl')
await writeFile(resultFile, '')
const snapshots = process.argv.includes('--screenshots')
if (snapshots) await mkdir(join(out,'screenshots'),{recursive:true})
try {
  for (const theme of themes) {
    const context = await browser.createBrowserContext()
    const page = await context.newPage()
    const cdp = await page.createCDPSession()
    const errors = []
    page.on('pageerror',e => errors.push(e.message))
    page.on('console',msg => { if (msg.type()==='error') errors.push(msg.text()) })
    page.on('response',r => { if (r.status() >= 400) errors.push(r.url()) })
    await themeBeforeLoad(page,theme)
    await page.evaluateOnNewDocument(() => {
      window.qLab = { cls:0, shifts:[], duplicates:0 }
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) if(!entry.hadRecentInput) {
          window.qLab.cls += entry.value
          window.qLab.shifts.push(entry.sources.map(s => s.node?.className?.toString()))
        }
      }).observe({ type:'layout-shift',buffered:true })
    })
    for (const route of selected) {
      for (const width of widths) {
        const height = width <= 430 ? 844 : width < 1280 ? 1024 : 900
        await page.setViewport({width,height,isMobile:width<=430,hasTouch:width<=768})
        if (!responsive || width === widths[0]) {
          await cdp.send('Network.clearBrowserCache')
          await page.goto(address(route,server.base),{waitUntil:'domcontentloaded'})
          await page.waitForFunction(t => document.querySelector('#root[data-q-ready] main h1') &&
            document.documentElement.dataset.theme === t.split('-')[0] &&
            !!document.querySelector('[data-season="christmas"]') === t.endsWith('-xmas'),{timeout:12000},theme)
          await page.evaluate(() => document.fonts.ready)
        }
        if (responsive && width !== widths[0]) await page.waitForSelector('#root[data-q-ready] main h1')
        await wait(responsive ? 110 : 450)
        const row = await page.evaluate(async (responsive) => {
          const result = {overflow:0, nav:0, duplicates:0, errors:[], hidden:[], fps:null}
          const inspect = () => {
            result.overflow = Math.max(result.overflow,document.documentElement.scrollWidth - innerWidth)
            result.nav = Math.max(result.nav,Math.abs(document.querySelector('header.nav').getBoundingClientRect().top))
            const active=new WeakSet()
            for (const animation of document.getAnimations()) if(animation.id.startsWith('qperu-depth-')) {
              if(active.has(animation.effect.target)) result.duplicates++
              active.add(animation.effect.target)
            }
          }
          const close = () => document.querySelector('dialog[open]')?.close()
          const frame = () => new Promise(requestAnimationFrame)
          inspect()
          if (!responsive) {
            const times=[]
            close()
            const start=await frame()
            let time=start,last=start
            const limit=document.documentElement.scrollHeight-innerHeight
            const duration=Math.max(950,Math.min(4000,limit/2.2))
            while(time-start<2*duration) {
              const progress=(time-start)/duration
              scrollTo({top:Math.round(limit*(1-Math.abs(1-progress))),behavior:'instant'})
              if(times.length%12===0){inspect();close()}
              time=await frame()
              times.push(time-last)
              last=time
            }
            scrollTo({top:0,behavior:'instant'})
            close()
            result.fps=1000*times.length/(last-start)
            result.p95=times.sort((a,b)=>a-b)[Math.floor(times.length*.95)]
            await frame()
            await frame()
            inspect()
          }
          const entries=performance.getEntriesByType('resource')
          result.christmas=entries.filter(e=>/Christmas-|christmas-/i.test(e.name)).length
          result.bytes=entries.reduce((n,e)=>n+e.transferSize,0)
          result.cls=window.qLab.cls
          result.shifts=window.qLab.shifts
          result.canvas=document.querySelectorAll('canvas').length
          result.height=document.documentElement.scrollHeight
          result.heading=document.querySelector('main h1')?.textContent
          // La portada recorta sus fotos diagonales. Medir solo el documento
          // no detectaría un título desbordado dentro de ese recorte.
          if (location.hash.startsWith('#area-')) {
            const hero = document.querySelector('.portada-area')
            const title = hero?.querySelector('h1')
            if (!title || document.querySelectorAll('main h1').length !== 1) result.errors.push('Título de área ausente o duplicado')
            else if (title.scrollWidth > title.clientWidth + 1) result.errors.push('El título excede su columna')
            const franja = document.querySelector('.detalle-area__franja')
            if (franja) {
              const banda = franja.getBoundingClientRect()
              if (Math.abs(banda.left) > 1 || Math.abs(banda.right - document.documentElement.clientWidth) > 1) {
                result.errors.push('La franja cultural no llega a ambos bordes de la pantalla')
              }
            }
            const photos = hero?.querySelectorAll('.portada-area__foto img')
            if (photos?.length !== 2 || [...photos].some(photo => !photo.alt || (photo.complete && !photo.naturalWidth))) {
              result.errors.push('Faltan imágenes o descripciones de la portada')
            } else if (!photos[0].closest('.portada-area__foto--cuantica') || !photos[1].closest('.portada-area__foto--referencia') ||
                       photos[0].getBoundingClientRect().left >= photos[1].getBoundingClientRect().left) {
              result.errors.push('La foto cuántica debe quedar a la izquierda de la foto del área')
            }
          }
          result.navHeight=document.querySelector('header.nav').offsetHeight
          return result
        },responsive)
        if (snapshots) await page.screenshot({path:join(out,'screenshots',theme+'-'+width+'-'+route.replaceAll('/','_')+'.png')})
        if(!responsive){
          await page.reload({waitUntil:'load'})
          await wait(300)
          row.warmBytes=await page.evaluate(()=>performance.getEntriesByType('resource').reduce((sum,e)=>sum+e.transferSize,0))
        }
        row.errors.push(...errors.splice(0))
        if(row.overflow>1 || row.nav>1 || row.duplicates || row.errors.length || !row.heading || (!theme.endsWith('xmas') && row.christmas)) {
          issues.push({theme,route,width,overflow:row.overflow,nav:row.nav,duplicates:row.duplicates, errors:row.errors})
        }
        await appendFile(resultFile,JSON.stringify({route,theme,width,...row})+'\n')
      }
      console.log(theme,route,issues.length,'incidencias')
    }
    await context.close()
  }
} finally {
  await browser.close()
  await server.close()
}
if(issues.length) {
  console.error(issues)
  process.exitCode = 1
}
