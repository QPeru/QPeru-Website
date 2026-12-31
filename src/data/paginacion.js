const porPagina = 8

export function paginar(resultados, solicitada, hash = '') {
  const total = Math.ceil(resultados.length / porPagina)
  // Los enlaces antiguos a /eventos#slug deben abrir la página de esa tarjeta.
  const posicion = hash ? resultados.findIndex(item => '#' + item.slug === hash) : -1
  const numero = posicion >= 0 ? Math.floor(posicion / porPagina) + 1 : Number(solicitada)
  const pagina = Number.isSafeInteger(numero) ? Math.max(1, Math.min(numero, total)) : 1
  const inicio = (pagina - 1) * porPagina
  const primera = Math.max(1, Math.min(pagina - 2, total - 4))
  return {
    pagina,
    total,
    tarjetas: resultados.slice(inicio, inicio + porPagina),
    numeros: Array.from({ length: Math.min(total, 5) }, (_, i) => primera + i),
  }
}
