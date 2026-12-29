// Las fechas ya corresponden al día local de la sede. Usamos UTC únicamente
// para avanzar por el calendario sin depender del huso del visitante.
export function diasEvento({ fecha_inicio, fecha_fin }) {
  if (!fecha_inicio) return []
  const inicio = fecha_inicio.slice(0, 10)
  const fin = (fecha_fin || fecha_inicio).slice(0, 10)
  const dias = [inicio]
  const fecha = new Date(inicio)
  while (dias.at(-1) < fin) {
    fecha.setUTCDate(fecha.getUTCDate() + 1)
    dias.push(fecha.toISOString().slice(0, 10))
  }
  return dias
}
