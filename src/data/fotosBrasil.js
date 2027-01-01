function album(carpeta, width, height, fotos) {
  return fotos.map(([archivo, es, en, qu]) => ({
    src: `/imagenes/noticias/${carpeta}/${archivo}.webp`,
    width, height, alt: { es, en, qu },
  }))
}

export const fotosHackathon = album('hackathon-rio', 1280, 854, [
  ['hack2', 'Los seis integrantes del equipo con el trofeo del hackathon en Río.',
    'The six team members with their trophy at the Rio hackathon.',
    'Ríopi atipanakuyta atipaq suqta masikuna, chaskisqanku trofeowan.'],
  ['hack4', 'El equipo trabaja en la propuesta de protección de hábitats.',
    'The team works on its habitat conservation proposal.',
    'Huñup masinkuna kawsaykunap tiyananta waqaychanapaq llamk’achkanku.'],
  ['hack3', 'Presentación de la propuesta ante el público del CBPF.',
    'Presenting the proposal to the audience at CBPF.',
    'CBPFpi huñunasqa runakunaman yuyaychasqankuta riqsichichkanku.'],
  ['hack1', 'Foto de grupo durante la premiación en Río de Janeiro.',
    'Group photograph at the awards ceremony in Rio de Janeiro.',
    'Río de Janeiropi chaninchasqa kaspanku kuska fotota hurquchikunku.'],
])

export const fotosLaboratorio = album('cbpf', 384, 512, [
  ['lab2', 'Visita al laboratorio del CBPF junto al refrigerador de dilución.',
    'A visit to the CBPF laboratory beside the dilution refrigerator.',
    'CBPFpa k’uskiy wasinpi refrigerador de dilución nisqap qayllanpi.'],
  ['lab1', 'Vista de las etapas de enfriamiento del refrigerador de dilución.',
    'The cooling stages inside the dilution refrigerator.',
    'Refrigerador de dilución nisqap ukhumpi chiriyachiq t’aqakuna.'],
])

export const fotosSaoPaulo = album('sao-paulo', 640, 480, [
  ['expo1', 'Presentación del póster en la escuela de computación cuántica de São Paulo.',
    'Presenting the poster at the quantum computing school in São Paulo.',
    'São Paulopi computación cuántica yachay wasipi hatun raphita riqsichichkan.'],
  ['expo2', 'Explicación del problema del agente viajero durante la sesión de pósteres.',
    'Explaining the traveling salesperson problem during the poster session.',
    'Hatun raphikunata riqsichispa puriq qhatuqpa sasachakuyninta sut’inchachkan.'],
])
