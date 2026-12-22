import test, { after } from 'node:test'
import assert from 'node:assert/strict'
import { createServer } from 'vite'
import { RUTAS_EN, rutaAlterna, rutaLocal, separarRuta, tieneIngles } from '../src/i18n/rutas.js'
import { pageMetadata, siteOrigin } from '../src/data/seo.js'

// Los datos importan imágenes y rutas sin extensión: Vite los carga como en el build.
const vite = await createServer({ configFile: false, logLevel: 'silent', appType: 'custom', server: { middlewareMode: true, hmr: false } })
after(() => vite.close())
const cargar = (ruta) => vite.ssrLoadModule(ruta)

test('separarRuta quita /en solo en las secciones con versión inglesa', () => {
  assert.deepEqual(separarRuta('/en/mision/'), { base: '/mision', en: true })
  assert.deepEqual(separarRuta('/en/noticias/alianza-pucp'), { base: '/noticias/alianza-pucp', en: true })
  assert.deepEqual(separarRuta('/mision'), { base: '/mision', en: false })
  assert.deepEqual(separarRuta('/en/eventos'), { base: '/en/eventos', en: false })
  assert.deepEqual(separarRuta('/en'), { base: '/en', en: false })
  assert.ok(RUTAS_EN.every(tieneIngles))
  assert.equal(tieneIngles('/eventos'), false)
})

test('rutaLocal y rutaAlterna enlazan la URL del idioma activo', () => {
  assert.equal(rutaLocal('/sobre-nosotros#area-legal', 'en'), '/en/sobre-nosotros#area-legal')
  assert.equal(rutaLocal('/noticias?noticia=x', 'en'), '/en/noticias?noticia=x')
  assert.equal(rutaLocal('/noticias/alianza-pucp', 'en'), '/en/noticias/alianza-pucp')
  assert.equal(rutaLocal('/eventos#quantum-ctf', 'en'), '/eventos#quantum-ctf')
  assert.equal(rutaLocal('/en/mision', 'en'), '/en/mision')
  assert.equal(rutaLocal('#area-legal', 'en'), '#area-legal')
  assert.equal(rutaLocal('/mision', 'qu'), '/mision')
  assert.equal(rutaAlterna('/solicitud', 'en'), '/en/solicitud')
  assert.equal(rutaAlterna('/solicitud', 'qu'), '/solicitud')
  assert.equal(rutaAlterna('/', 'en'), '/')
})

test('las páginas inglesas tienen canonical, descripción propia y hreflang', () => {
  for (const ruta of RUTAS_EN) {
    const es = pageMetadata(ruta, 'es')
    const en = pageMetadata(`/en${ruta}`, 'en')
    assert.equal(en.canonical, `${siteOrigin}/en${ruta}`)
    assert.equal(es.canonical, `${siteOrigin}${ruta}`)
    assert.deepEqual(en.alternates, { es: es.canonical, en: en.canonical, 'x-default': es.canonical })
    assert.ok(en.description && en.description !== es.description, ruta)
    assert.notEqual(en.title, es.title)
  }
  assert.equal(pageMetadata('/mision', 'qu').canonical, `${siteOrigin}/mision`)
  assert.equal(pageMetadata('/eventos', 'en', { meta: { descripcion: 'x' } }).alternates, null)
})

// Compara la forma de dos bloques: mismas claves y misma longitud en las listas.
function forma(es, en, ruta, errores) {
  if (Array.isArray(es)) {
    if (!Array.isArray(en) || en.length !== es.length) errores.push(`${ruta}: ${en?.length} ≠ ${es.length} elementos`)
    else es.forEach((valor, i) => forma(valor, en[i], `${ruta}[${i}]`, errores))
  } else if (es && typeof es === 'object') {
    for (const clave of new Set([...Object.keys(es), ...Object.keys(en ?? {})])) {
      if (!(clave in (en ?? {}))) errores.push(`${ruta}.${clave}: falta en inglés`)
      else if (!(clave in es)) errores.push(`${ruta}.${clave}: sobra en inglés`)
      else forma(es[clave], en[clave], `${ruta}.${clave}`, errores)
    }
  } else if (typeof es === 'string' && es && !en) errores.push(`${ruta}: vacío en inglés`)
  return errores
}

test('los textos ingleses de las seis secciones tienen la misma forma que los españoles', async () => {
  const { content } = await cargar('/src/i18n/content.js')
  const { reglamento } = await cargar('/src/data/reglamento.js')
  const claves = ['sobreNosotros', 'equipo', 'noticiasSeccion', 'eventosProximos', 'solicitud', 'areaOperaciones', 'areaRelaciones']
  const errores = claves.flatMap((clave) => forma(content.es[clave], content.en[clave], clave, []))
  // El crédito de la foto es la atribución CC BY-SA: en español se muestran solo los enlaces.
  const { credito, ...reglamentoEn } = reglamento.en
  assert.ok(credito)
  forma(reglamento.es, reglamentoEn, 'reglamento', errores)
  assert.deepEqual(errores, [])
})

test('todas las noticias y eventos tienen versión inglesa', async () => {
  const { NOTICIAS, localizarNoticia } = await cargar('/src/data/noticias.js')
  for (const noticia of NOTICIAS) {
    const en = localizarNoticia(noticia, 'en')
    assert.equal(en.idioma, 'en', noticia.slug)
    for (const campo of ['titulo', 'resumen', 'autor', 'cuerpo']) {
      if (noticia[campo]) assert.ok(noticia.en[campo], `${noticia.slug}.${campo}`)
    }
    for (const foto of [noticia.foto, ...(noticia.fotos ?? [])].filter(Boolean)) {
      assert.ok(foto.alt?.en, `${noticia.slug}: ${foto.id}.alt`)
      assert.ok(foto.titulo?.en, `${noticia.slug}: ${foto.id}.titulo`)
    }
  }
  const { EVENTOS } = await cargar('/src/data/eventos.js')
  for (const evento of EVENTOS) {
    assert.ok(evento.en?.titulo, `evento ${evento.id}.titulo`)
    if (evento.descripcion) assert.ok(evento.en.descripcion, `evento ${evento.id}.descripcion`)
  }
})
