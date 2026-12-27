// Cada nota nueva se descarga al abrirla. El buscador pide todos los textos
// solo cuando alguien escribe una consulta.
const notas = import.meta.glob('./noticias/*.js', { import: 'default' })

export async function cargarCuerpo(slug) {
  const cargar = notas[`./noticias/${slug}.js`]
  if (cargar) return cargar()
  const { cuerpos } = await import('./cuerposNoticias.js')
  return cuerpos[slug] ?? {}
}

export function textoPlano(bloques) {
  return bloques.map(bloque => typeof bloque === 'string' ? bloque
    : bloque.subtitulo ?? bloque.lista.flat().join(' ')).join(' ')
}
