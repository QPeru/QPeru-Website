export const seccionesInvestigacion = [
  { id: 'nuestro-rol', icono: 'rol', es: 'Nuestro rol', en: 'Our role', qu: 'Rurayniyku' },
  { id: 'areas-investigacion', icono: 'areas', es: 'Áreas de investigación', en: 'Research areas', qu: 'K’uskiy t’aqakuna' },
  { id: 'proyectos-avances', icono: 'avances', es: 'Proyectos y avances', en: 'Projects and progress', qu: 'Llamk’aykuna, ñawpariykuna' },
  { id: 'como-investigamos', icono: 'metodo', es: 'Cómo investigamos', en: 'How we research', qu: 'Imayna k’uskiyku' },
  { id: 'nuestro-equipo', icono: 'equipo', es: 'Nuestro equipo', en: 'Our team', qu: 'Llamk’aq masiyku' },
  { id: 'participa-colabora', icono: 'colabora', es: 'Participa y colabora', en: 'Get involved', qu: 'Kuska llamk’asunchik' },
  { id: 'contacto', icono: 'contacto', es: 'Contacto', en: 'Contact', qu: 'Rimanakuy' },
]

export function esHashInvestigacion(hash) {
  return hash === '#area-investigacion' || hash === '#explorador-investigacion'
    || seccionesInvestigacion.some(({ id }) => hash === `#${id}`)
}
