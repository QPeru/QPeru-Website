import { WSP_COMUNIDAD } from './socialLinks.js'
import { programaUCSM } from './programaUCSM.js'

const diaDos = 'https://luma.com/x6irpi2j'
const programaUCSP = [
  {
    hora: '09:00', ponente: 'Hossam Mohamed', titulo: 'Quantum Soft Robotics',
    es: 'Los robots blandos pueden doblarse y moverse dentro del cuerpo humano. ¿Cómo controlarlos en tiempo real? La ponencia explora la optimización cuántica, el aprendizaje automático y la detección cuántica. El caso práctico compara QAOA con métodos clásicos para optimizar las trayectorias de catéteres blandos.',
    en: 'Soft robots can bend and move inside the human body. How can we control them in real time? This talk explores quantum optimization, machine learning and quantum sensing. A case study compares QAOA with classical methods for optimizing soft catheter trajectories.',
    qu: 'Llamp’u robotkunaqa runap ukunpi kumuyta, kuyuytapas atinku. ¿Imaynatam chay pachallapi kuyusqankuta pusawaq? Kay rimaypiqa optimización cuántica, aprendizaje automático, detección cuántica nisqakunamanta yachakunchik. Llamp’u catéterkunap ñanninta allinchapaqmi QAOAta ñawpaq llamk’ay ñankunawan tupachinku.',
  },
  {
    hora: '10:00', ponente: 'Rodrigo Martín Horna Castillo', titulo: 'Sistemas cuánticos abiertos',
    es: 'Una introducción a los sistemas cuánticos abiertos y a cómo describir los efectos del entorno sobre un qubit.',
    en: 'An introduction to open quantum systems and how to describe the effects of the environment on a qubit.',
    qu: 'Kichasqa sistema cuánticokunamanta, muyuriqninpi kaqkuna huk qubit nisqata imayna tikrasqankumanta ima qallariy rimay.',
  },
  {
    hora: '11:00', ponente: 'Jana Ahmed', titulo: 'Quantum Machine Learning (QML)',
    es: '¿Por qué a muchos modelos de QML les cuesta mostrar una ventaja clara sobre el aprendizaje automático clásico? A partir de su experiencia en investigación, aprendizaje y hackathons cuánticos, Jana presenta los conceptos y modelos de QML, sus limitaciones actuales y las preguntas abiertas para lograr aplicaciones útiles.',
    en: 'Why do many QML models struggle to show a clear advantage over classical machine learning? Drawing on her experience in research, learning and quantum hackathons, Jana discusses QML concepts and models, their current limitations and open questions for practical applications.',
    qu: '¿Imaraykutaq achka QML modelokunaqa ñawpaq aprendizaje automático nisqata llallisqankuta sut’inta mana rikuchiyta atinkuchu? Janaqa k’uskiyninpi, yachakuyninpi, hackathon cuánticokunapipas yachasqanmanta pacha QMLpa yuyayninkunata, modelonkunata, sasachakuyninkunata, hamuq tapukuykunatapas riqsichin.',
  },
  {
    hora: '12:00', ponente: 'Iván Barrientos Salas', titulo: 'Panorama de la computación cuántica y oportunidades en Latinoamérica',
    es: 'Un recorrido por la optimización, el QML y la integración con inteligencia artificial y supercomputación, con ejemplos de Qubit.mx. La charla aborda la ventaja cuántica, la corrección de errores y las redes cuánticas, junto con oportunidades de formación, investigación y colaboración para las nuevas generaciones.',
    en: 'Examples from Qubit.mx illustrate optimization, QML and integration with AI and supercomputing. The talk covers quantum advantage, error correction and quantum networks, as well as opportunities for a new generation to learn, conduct research and collaborate in Latin America.',
    qu: 'Qubit.mx nisqap llamk’asqankunawanmi optimización, QML, inteligencia artificial, supercomputación nisqakunawan kuska llamk’ayta riqsichin. Computación cuánticap allinninmanta, pantaykunata allichaymanta, cuántica llikakunamanta, Latinoamericapi wayna sipaskuna yachakunankupaq, k’uskinankupaq, kuska llamk’anankupaqpas riman.',
  },
]

const programaUNAP = [
  {
    hora: '16:00', ponente: 'Leonid Alemán Gonzales',
    titulo: 'Computación cuántica e inteligencia artificial: avances científicos, aplicaciones y nuevas fronteras',
    es: '¿Cómo se cruzan la computación cuántica y la inteligencia artificial? La charla recorre investigaciones recientes, hitos científicos y aplicaciones en medicina, optimización y ciencia de datos. También aborda los desafíos actuales y las oportunidades que abren estas tecnologías para la investigación y la innovación.',
    en: 'How do quantum computing and artificial intelligence intersect? The talk explores recent research, scientific milestones and applications in medicine, optimization and data science. It also covers current challenges and new opportunities for research and innovation.',
    qu: '¿Imaynatam computación cuánticawan inteligencia artificial nisqawan tinkunku? Kay rimaypiqa musuq k’uskiykunamanta, ciencia nisqap ñawpaqman risqanmanta, hampiy, optimización, ciencia de datos nisqakunapi rurasqankumanta ima rimanku. Kunan sasachakuykunata, k’uskinapaq, musuqkunata ruranapaq ñankunatapas riqsichinku.',
  },
  {
    hora: '17:00', ponente: 'Marco Mayta',
    titulo: 'De los bits a los qubits: explorando la computación cuántica con Qiskit',
    es: 'Transmisión en vivo. Desde los qubits, la superposición y el entrelazamiento hasta la programación de circuitos con Qiskit. Las demostraciones muestran cómo ejecutar algoritmos cuánticos en simuladores y procesadores reales, qué problemas causa el ruido y qué oportunidades hay para optimizar los circuitos e investigar.',
    en: 'Live broadcast. From qubits, superposition and entanglement to programming circuits with Qiskit. Practical demonstrations show how quantum algorithms run on simulators and real processors, the challenges posed by noise and opportunities for optimization and research.',
    qu: 'Llikapi chay pachallapi rimasqa. Qubit, superposición, entrelazamiento nisqakunamanta qallarispa Qiskitwan circuitokunata programaykama. Simuladorkunapi, kikin procesadorkunapipas algoritmo cuánticokuna imayna purisqanta rikuchinku. Ch’aqwaypa sasachakuyninmanta, circuitokunata allinchaymanta, k’uskiymantapas rimanku.',
  },
]

const comunes = {
  es: {
    organizacion: 'Organizado por', titulo: 'Acerca del evento',
    formato: 'Ponencias', descripcion: 'Hora de Perú (UTC−5).',
    publico: '¿A quién está dirigido?',
    destinatarios: ['Estudiantes y profesionales con curiosidad por la computación cuántica.', 'Desarrolladores que recién empiezan. No se requiere experiencia previa.'],
    apoyo: 'El encuentro contó con el apoyo de IBM Quantum, IEEE CS PUCP y ASDF PUCP.',
    whatsapp: 'Unirse a la comunidad QPerú en WhatsApp',
  },
  en: {
    organizacion: 'Organized by', titulo: 'About the event',
    formato: 'Talks', descripcion: 'Peru time (UTC−5).',
    publico: 'Who is it for?',
    destinatarios: ['Students and professionals curious about quantum computing.', 'Developers just getting started. No prior experience required.'],
    apoyo: 'IBM Quantum, IEEE CS PUCP and ASDF PUCP supported the event.',
    whatsapp: 'Join the QPerú community on WhatsApp',
  },
  qu: {
    organizacion: 'Wakichiqkuna', titulo: 'Huñunakuymanta',
    formato: 'Rimaykuna', descripcion: 'Piruwpi kaq hora (UTC−5).',
    publico: '¿Pikunapaqmi?',
    destinatarios: ['Computación cuánticata riqsiyta munaq yachakuqkunapaq, llamk’aqkunapaqpas.', 'Programación qallariqkunapaq. Manam ñawpaqmanta yachayniyuq kanaykichu.'],
    apoyo: 'IBM Quantum, IEEE CS PUCP, ASDF PUCP ima yanaparqanku.',
    whatsapp: 'WhatsApppi QPerú aylluman huñukuy',
  },
}

function jornada(programa, organizadores, textos) {
  function localizar(idioma) {
    const { apoyo, whatsapp, ...secciones } = comunes[idioma]
    const { resumen, subtitulo, introduccion, segundaJornada, transmision, calendario, desdeLima } = textos[idioma]
    const enlaces = [{ href: WSP_COMUNIDAD, titulo: whatsapp }]
    if (segundaJornada) enlaces.push({ href: diaDos, titulo: segundaJornada })
    if (calendario) enlaces.push({ href: 'https://luma.com/calendar/cal-ycobIBWn7tuK4xG', titulo: calendario })
    return {
      resumen, enlaces, transmision,
      convocatoria: {
        ...secciones, organizadores, subtitulo: 'IBM Quantum | Qiskit Fall Fest 2026 · ' + subtitulo,
        introduccion: [introduccion, apoyo],
        sesiones: programa.map(item => ({
          hora: item.hora, ponente: item.ponente, nombre: item.titulo[idioma] ?? item.titulo,
          texto: item[idioma], transmision: item.desdeLima ? desdeLima : undefined,
        })),
      },
    }
  }
  return { ...localizar('es'), en: localizar('en'), qu: localizar('qu') }
}

export const cronicaUCSP = jornada(programaUCSP, 'QPerú & ACM UCSP Student Chapter', {
  es: {
    resumen: 'La teoría se acaba de poner interesante.', subtitulo: 'Día 1',
    introduccion: 'El lunes 19 de octubre, el IBM Quantum University Tour llegó a la UCSP en Arequipa. Durante la primera jornada, ponentes de varios países compartieron hacia dónde va la computación cuántica.',
    segundaJornada: 'Ver el Día 2 en Luma (martes 20 de octubre)',
  },
  en: {
    resumen: 'Theory just got interesting.', subtitulo: 'Day 1',
    introduccion: 'On Monday, October 19, the IBM Quantum University Tour came to UCSP in Arequipa. Speakers from several countries explored where quantum computing is headed on the first day of the tour.',
    segundaJornada: 'View Day 2 on Luma (Tuesday, October 20)',
  },
  qu: {
    resumen: 'Yachayqa aswan sumaqñam.', subtitulo: 'Ñawpaq p’unchaw',
    introduccion: 'Kantaray killap 19 Killa p’unchawninpim IBM Quantum University Tour nisqa Arequipapi UCSPman chayarqan. Ñawpaq p’unchawpiqa achka suyukunamanta rimaqkuna computación cuánticap hamuq pachanmanta rimarqanku.',
    segundaJornada: 'Iskay ñiqin p’unchawta Lumapi qhaway (Kantaray killap 20 Atipa p’unchawnin)',
  },
})

export const cronicaUNAP = jornada(programaUNAP, 'QPerú', {
  es: {
    resumen: 'El Qiskit Fall Fest llega a Puno.', subtitulo: 'Puno',
    introduccion: 'El martes 20 de octubre, la Universidad Nacional del Altiplano dedicó una tarde a entender cómo funciona la computación cuántica y cómo se cruza con la inteligencia artificial. El programa combinó una ponencia local y una charla transmitida en vivo.',
    transmision: 'Del 19 al 24 de octubre, las charlas del Qiskit Fall Fest de Arequipa se transmitieron en línea para todo el Perú. El enlace privado de la reunión se solicitaba en el grupo de WhatsApp.',
  },
  en: {
    resumen: 'Qiskit Fall Fest comes to Puno.', subtitulo: 'Puno',
    introduccion: 'On Tuesday, October 20, Universidad Nacional del Altiplano hosted an afternoon on how quantum computing works and where it intersects with artificial intelligence. The program featured a local speaker and a live broadcast.',
    transmision: 'From October 19 to 24, Qiskit Fall Fest talks in Arequipa were streamed throughout Peru. The private meeting link was available on request in the WhatsApp group.',
  },
  qu: {
    resumen: 'Qiskit Fall Festqa Punum chayamun.', subtitulo: 'Puno',
    introduccion: 'Kantaray killap 20 Atipa p’unchawninpi, ch’isiyaytam Universidad Nacional del Altiplanopi computación cuántica imayna llamk’asqanmanta, inteligencia artificial nisqawan imayna tinkusqanmanta ima rimarqanku. Huk rimaqqa Punumanta karqan, hukñataq llikapi chay pachallapi rimarqan.',
    transmision: 'Kantaray killap 19 p’unchawninmanta 24 p’unchawninkama Arequipapi Qiskit Fall Fest rimaykunata llapan Piruwpi llikapi qhawayta atirqanku. Huñunakuyman yaykuna sapanchasqa t’inkitaqa WhatsApp huñupim mañakurqanku.',
  },
})

export const cronicaUCSM = jornada(programaUCSM, 'QPerú · Incubadora Innicia · Universidad Católica de Santa María', {
  es: {
    resumen: 'La teoría se acaba de poner interesante.', subtitulo: 'Arequipa',
    introduccion: 'El miércoles 21 de octubre, la Universidad Católica de Santa María recibió a ponentes de varios países para una jornada completa de computación cuántica. El programa cerró con dos transmisiones desde Lima.',
    desdeLima: 'En vivo desde la UPC, sede Monterrico, Lima',
    calendario: 'Ver la semana de charlas, talleres y hackathon en la UCSM',
  },
  en: {
    resumen: 'Theory just got interesting.', subtitulo: 'Arequipa',
    introduccion: 'On Wednesday, October 21, Universidad Católica de Santa María welcomed speakers from several countries for a full day of quantum computing. Two live broadcasts from Lima closed the program.',
    desdeLima: 'Live from UPC’s Monterrico campus in Lima',
    calendario: 'View the week of talks, workshops and hackathon at UCSM',
  },
  qu: {
    resumen: 'Yachayqa aswan sumaqñam.', subtitulo: 'Arequipa',
    introduccion: 'Kantaray killap 21 Quyllur p’unchawninpiqa Universidad Católica de Santa Maríapi achka suyukunamanta rimaqkuna computación cuánticamanta huk p’unchaw hunt’a rimarqanku. Tukukuypiqa Limamanta iskay rimaykunata llikapi qhawarqanku.',
    desdeLima: 'Limapi UPC Monterrico nisqamanta chay pachallapi',
    calendario: 'UCSMpi kay qanchischawpa rimayninkunata, kuska yachakuyninkunata, hackathontapas qhaway',
  },
})
