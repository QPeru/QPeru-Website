import { forwardRef } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { useRutaLocal } from '../context/LanguageContext'

// Link de react-router que apunta a la URL del idioma activo: en inglés, las
// secciones de src/i18n/rutas.js llevan el prefijo /en. Los demás destinos
// (anclas, páginas sin versión inglesa) no cambian.
export const Link = forwardRef(function Link({ to, ...props }, ref) {
  const ruta = useRutaLocal()
  return <RouterLink ref={ref} to={typeof to === 'string' ? ruta(to) : to} {...props} />
})
