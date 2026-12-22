import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { ogImage, pageMetadata, pages, siteOrigin } from '../src/data/seo.js'
import { rutaAlterna, separarRuta, tieneIngles } from '../src/i18n/rutas.js'
import { mobilePortrait } from '../src/data/media.js'

process.env.NODE_ENV = 'production'
const { renderPage, NOTICIAS, rutaNoticia, localizarNoticia } = await import('../.vite/ssr/entry-server.js')
const output = process.argv[2] ?? 'dist'
const template = await readFile(join(output, 'index.html'), 'utf8')
const manifest = JSON.parse(await readFile(join(output, '.vite/manifest.json'), 'utf8'))

const routeFiles = {
  '/': 'Inicio', '/acerca-de': 'AcercaDe', '/mision': 'MisionVisionValores', '/organizacion': 'Organizacion',
  '/sobre-nosotros': 'SobreNosotros', '/eventos': 'Eventos', '/proximos-eventos': 'ProximosEventos',
  '/noticias': 'Noticias', '/articulos': 'Articulos', '/reglamento': 'Reglamento', '/solicitud': 'Solicitud',
}
const articles = new Map(NOTICIAS.map((noticia) => [rutaNoticia(noticia.slug), noticia]))
const publicPaths = [...Object.keys(pages), ...articles.keys()]
// Secciones con URL inglesa (src/i18n/rutas.js), incluidas todas las noticias.
const englishPaths = publicPaths.filter(tieneIngles).map((path) => rutaAlterna(path, 'en'))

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
  const page = articles.has(path) ? 'NoticiaDetalle' : routeFiles[path]
  if (page) {
    // Al compartir módulos entre entradas dinámicas, Vite puede generar
    // una clave con hash y conservar el nombre de página en la entrada.
    const source = `src/pages/${page}.jsx`
    const key = manifest[source] ? source : Object.keys(manifest).find(key =>
      manifest[key].isDynamicEntry && manifest[key].name === page)
    collect(key ?? source)
  }
  return [...assets]
}

function socialGraph(path, metadata) {
  if (!metadata.canonical) return ''
  const name = metadata.title.replace(/ \| QPerú$/, '')
  const data = path === '/' ? {
    '@context': 'https://schema.org', '@type': 'Organization', name: 'QPerú', url: siteOrigin,
    logo: `${siteOrigin}/favicon.png`, image: ogImage,
  } : {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'QPerú', item: siteOrigin },
      { '@type': 'ListItem', position: 2, name, item: metadata.canonical },
    ],
  }
  return `<script type="application/ld+json">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>`
}

const hreflang = (alternates) => Object.entries(alternates ?? {}).map(([lang, href]) =>
  `<link rel="alternate" hreflang="${lang}" href="${href}">`)

for (const path of [...publicPaths, ...englishPaths, '/404']) {
  const { base, en } = separarRuta(path)
  const lang = en ? 'en' : 'es'
  const article = articles.get(base)
  const metadata = pageMetadata(path, lang, undefined, article && localizarNoticia(article, lang))
  const preload = routeAssets(base)
  if (base === '/') preload.unshift(
    `<link rel="preload" as="image" href="/imagenes/portada/quantum-poster-mobile.webp" media="${mobilePortrait}" fetchpriority="high">`,
    '<link rel="preload" as="image" href="/imagenes/portada/quantum-poster.webp" media="(width > 600px), (aspect-ratio > 3/4)" fetchpriority="high">',
  )
  if (base === '/proximos-eventos') preload.unshift(
    '<link rel="preload" as="image" href="/imagenes/eventos/proximos/agenda-costa-900.webp" media="(max-width: 700px)" fetchpriority="high">',
    '<link rel="preload" as="image" href="/imagenes/eventos/proximos/agenda-costa.webp" media="(width > 700px)" fetchpriority="high">',
  )
  if (base === '/noticias') preload.unshift('<link rel="preload" as="image" href="/imagenes/noticias/noticias-planeta.webp" fetchpriority="high">')
  let head = template
    .replace(/<title>.*?<\/title>/, `<title>${escape(metadata.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${escape(metadata.description ?? '')}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${escape(metadata.title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${escape(metadata.description ?? '')}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${metadata.canonical ?? ''}`)
    .replace(/<link rel="canonical" href="[^"]*">/, metadata.canonical ? `<link rel="canonical" href="${metadata.canonical}">` : '')
    .replace('<meta name="robots" content="index, follow">', `<meta name="robots" content="${metadata.canonical ? 'index' : 'noindex'}, follow">`)
    .replace('</head>', `${[...preload, ...hreflang(metadata.canonical && metadata.alternates), socialGraph(base, metadata)]
      .filter(Boolean).join('\n  ')}\n</head>`)
  if (en) head = head.replace('<html lang="es">', '<html lang="en">')
    .replace('<meta property="og:locale" content="es_PE">', '<meta property="og:locale" content="en_US">')
  const markup = await renderPage(path)
  const html = head.replace('<div id="root"></div>', () => `<div id="root" data-prerendered="${path}">${markup}</div>`)
  const file = path === '/404' ? join(output, '404.html') : join(output, path.slice(1), 'index.html')
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
}

const urls = [...publicPaths, ...englishPaths].map((path) => {
  const { alternates } = pageMetadata(path, separarRuta(path).en ? 'en' : 'es', undefined, articles.get(separarRuta(path).base))
  const links = Object.entries(alternates ?? {}).map(([lang, href]) =>
    `\n    <xhtml:link rel="alternate" hreflang="${lang}" href="${href}"/>`).join('')
  return `  <url><loc>${siteOrigin}${path}</loc>${links}${links && '\n  '}</url>`
}).join('\n')
await writeFile(join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`)
await writeFile(join(output, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${siteOrigin}/sitemap.xml\n`)
console.log(`Prerendered ${publicPaths.length} Spanish and ${englishPaths.length} English pages and a 404 page.`)
