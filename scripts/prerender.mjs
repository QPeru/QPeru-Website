import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { ogImage, pageMetadata, pages, siteOrigin } from '../src/data/seo.js'
import { mobilePortrait } from '../src/data/media.js'

process.env.NODE_ENV = 'production'
const { renderPage, NOTICIAS, rutaNoticia, EVENTOS, rutaEvento } = await import('../.vite/ssr/entry-server.js')
const output = process.argv[2] ?? 'dist'
const template = await readFile(join(output, 'index.html'), 'utf8')
const manifest = JSON.parse(await readFile(join(output, '.vite/manifest.json'), 'utf8'))

const routeFiles = {
  '/': 'Inicio', '/acerca-de': 'AcercaDe', '/mision': 'MisionVisionValores', '/organizacion': 'Organizacion',
  '/sobre-nosotros': 'SobreNosotros', '/eventos': 'Eventos', '/proximos-eventos': 'ProximosEventos',
  '/noticias': 'Noticias', '/articulos': 'Articulos', '/reglamento': 'Reglamento', '/solicitud': 'Solicitud',
}
const articles = new Map(NOTICIAS.map((noticia) => [rutaNoticia(noticia.slug), noticia]))
const events = new Map(EVENTOS.map(evento => [rutaEvento(evento.slug), evento]))
const publicPaths = [...Object.keys(pages), ...articles.keys(), ...events.keys()]

const escape = (value) => value.replace(/[&"<>]/g, (char) => ({ '&': '&amp;', '"': '&quot;', '<': '&lt;', '>': '&gt;' }[char]))

function routeAssets(path) {
  const assets = new Set()
  const visited = new Set()
  function collect(key) {
    if (!key || visited.has(key)) return
    visited.add(key)
    const entry = manifest[key]
    if (!entry) throw new Error(`Missing Vite manifest entry for ${key}`)
    for (const dependency of entry.imports ?? []) collect(dependency)
    for (const css of entry.css ?? []) {
      if (!template.includes(`href="/${css}"`)) assets.add(`<link rel="stylesheet" href="/${css}">`)
    }
    if (!template.includes(`"/${entry.file}"`)) assets.add(`<link rel="modulepreload" href="/${entry.file}">`)
  }
  const page = articles.has(path) ? 'NoticiaDetalle' : events.has(path) ? 'EventoDetalle' : routeFiles[path]
  if (page) {
    // Al compartir módulos entre entradas dinámicas, Vite puede generar
    // una clave con hash y conservar el nombre de página en la entrada.
    const source = `src/pages/${page}.jsx`
    const key = manifest[source] ? source : Object.keys(manifest).find(key =>
      manifest[key].isDynamicEntry && manifest[key].name === page)
    collect(key ?? source)
    if (articles.has(path)) {
      const cuerpo = `src/data/noticias/${articles.get(path).slug}.js`
      collect(manifest[cuerpo] ? cuerpo : 'src/data/cuerposNoticias.js')
      if (articles.get(path).album) collect('src/components/GaleriaNoticia.jsx')
    }
  }
  return [...assets]
}

function socialGraph(path, metadata) {
  if (!metadata.canonical) return ''
  const data = path === '/' ? {
    '@context': 'https://schema.org', '@type': 'Organization', name: 'QPerú', url: siteOrigin,
    logo: `${siteOrigin}/imagenes/marca/LOGO_VERSION_F.png`, image: ogImage,
  } : {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'QPerú', item: siteOrigin },
      ...(events.has(path) ? [
        { '@type': 'ListItem', position: 2, name: pages['/eventos'][0], item: siteOrigin + '/eventos' },
        { '@type': 'ListItem', position: 3, name: events.get(path).titulo, item: metadata.canonical },
      ] : [{ '@type': 'ListItem', position: 2, name: articles.get(path)?.titulo ?? pages[path][0], item: metadata.canonical }]),
    ],
  }
  return `<script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`
}

for (const path of [...publicPaths, '/404']) {
  const metadata = pageMetadata(path, 'es', undefined, articles.get(path) ?? events.get(path))
  const preload = routeAssets(path)
  if (path === '/') preload.unshift(
    `<link rel="preload" as="image" href="/imagenes/portada/quantum-poster-mobile.webp" media="${mobilePortrait}" fetchpriority="high">`,
    '<link rel="preload" as="image" href="/imagenes/portada/quantum-poster.webp" media="(width > 600px), (aspect-ratio > 3/4)" fetchpriority="high">',
  )
  if (path === '/proximos-eventos') preload.unshift(
    '<link rel="preload" as="image" href="/imagenes/eventos/proximos/agenda-costa-900.webp" media="(max-width: 700px)" fetchpriority="high">',
    '<link rel="preload" as="image" href="/imagenes/eventos/proximos/agenda-costa.webp" media="(width > 700px)" fetchpriority="high">',
  )
  if (path === '/noticias') preload.unshift('<link rel="preload" as="image" href="/imagenes/noticias/noticias-planeta.webp" fetchpriority="high">')
  const head = template
    .replace(/<title>.*?<\/title>/, `<title>${escape(metadata.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${escape(metadata.description ?? '')}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${escape(metadata.title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${escape(metadata.description ?? '')}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${metadata.canonical ?? ''}`)
    .replace(/<link rel="canonical" href="[^"]*">/, metadata.canonical ? `<link rel="canonical" href="${metadata.canonical}">` : '')
    .replace('<meta name="robots" content="index, follow">', `<meta name="robots" content="${metadata.canonical ? 'index' : 'noindex'}, follow">`)
    .replace('</head>', `${[...preload, socialGraph(path, metadata)].filter(Boolean).join('\n  ')}\n</head>`)
  const markup = await renderPage(path)
  const html = head.replace('<div id="root"></div>', () => `<div id="root" data-prerendered="${path}">${markup}</div>`)
  const file = path === '/404' ? join(output, '404.html') : join(output, path.slice(1), 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
}

const urls = publicPaths.map((path) => `  <url><loc>${siteOrigin}${path}</loc></url>`).join('\n')
await writeFile(join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`)
await writeFile(join(output, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${siteOrigin}/sitemap.xml\n`)
console.log(`Prerendered ${publicPaths.length} public pages and a 404 page.`)
