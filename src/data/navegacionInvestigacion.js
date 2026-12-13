export const seccionesInvestigacion = [
  ['nuestro-rol', 'Nuestro rol', 'Our role'],
  ['areas-investigacion', 'Áreas de investigación', 'Research areas'],
  ['proyectos-avances', 'Proyectos y avances', 'Projects and progress'],
  ['como-investigamos', 'Cómo investigamos', 'How we research'],
  ['nuestro-equipo', 'Nuestro equipo', 'Our team'],
  ['participa-colabora', 'Participa y colabora', 'Get involved'],
  ['contacto', 'Contacto', 'Contact'],
]

export function esHashInvestigacion(hash) {
  return hash === '#area-investigacion' || hash === '#explorador-investigacion'
    || seccionesInvestigacion.some(([id]) => hash === `#${id}`)
}
