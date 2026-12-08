export function crearFormatoFecha(idioma, opciones) {
  if (idioma === 'qu') {
    // El formato numérico evita mostrar nombres de meses en otro idioma.
    return new Intl.DateTimeFormat('es-PE', {
      day: '2-digit', month: '2-digit', year: 'numeric', timeZone: opciones.timeZone,
    })
  }

  return new Intl.DateTimeFormat(idioma === 'en' ? 'en-US' : 'es-PE', opciones)
}
