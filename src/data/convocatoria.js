export const fechaConvocatoria = '2027-01-01T00:00:00-05:00'
export const inicioConvocatoria = Date.parse(fechaConvocatoria)

export function tiempoParaConvocatoria(ahora) {
  const total = Math.ceil((inicioConvocatoria - ahora) / 1000)
  if (total <= 0) return null
  return [Math.floor(total / 86400), Math.floor(total / 3600) % 24, Math.floor(total / 60) % 60, total % 60]
}
