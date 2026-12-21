export const seccionesInvestigacion = [
  ['nuestro-rol', 'Nuestro rol', 'Our role', 'rol'],
  ['areas-investigacion', 'Áreas de investigación', 'Research areas', 'areas'],
  ['proyectos-avances', 'Proyectos y avances', 'Projects and progress', 'avances'],
  ['como-investigamos', 'Cómo investigamos', 'How we research', 'metodo'],
  ['nuestro-equipo', 'Nuestro equipo', 'Our team', 'equipo'],
  ['participa-colabora', 'Participa y colabora', 'Get involved', 'colabora'],
  ['contacto', 'Contacto', 'Contact', 'contacto'],
]

export function esHashInvestigacion(hash) {
  return hash === '#area-investigacion' || hash === '#explorador-investigacion'
    || seccionesInvestigacion.some(([id]) => hash === `#${id}`)
}
