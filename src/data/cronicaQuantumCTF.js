// Texto de la convocatoria original para la ficha de Eventos anteriores.
const subtitulo = 'The First Quantum Capture The Flag in Peru'
const cierre = 'Access granted. Quantum system initialized. Welcome to IBM Quantum CTF 2026.'
const organizadores = 'QPerú & IEEE Computer Society PUCP'
const temas = [
  'Quantum Cryptography & Post-Quantum',
  'Circuit Exploitation',
  'Quantum Algorithms & Math',
  'Reverse Engineering & Forensics',
]

export const cronicaQuantumCTF = {
  resumen: 'Hackea la realidad cuántica. Rompe los límites del cómputo clásico.',
  convocatoria: {
    subtitulo, idiomaSubtitulo: 'en', cierre, organizadores,
    organizacion: 'Organizado por',
    titulo: 'Convocatoria original',
    introduccion: [
      '¿Alguna vez te has preguntado qué ocurre cuando las reglas de la computación dejan de ser clásicas? ¿Y si tus habilidades de hacking tuvieran que enfrentarse a un sistema donde la información puede existir en superposición, entrelazarse y comportarse de formas que desafían nuestra intuición?',
      'Bienvenido a la IBM Quantum CTF 2026, la primera competencia de ciberseguridad y computación cuántica del país. Aquí, las herramientas tradicionales no serán suficientes. Pondrás a prueba tu lógica, criptografía, desarrollo y pensamiento cuántico para explotar vulnerabilidades en un paradigma totalmente nuevo.',
    ],
    formato: 'Formato del torneo',
    descripcion: 'La competencia se desarrollará en dos fases de alta intensidad.',
    sesiones: [
      {
        nombre: 'Fase clasificatoria (virtual)',
        fecha: 'Jueves 22 de octubre y viernes 23 de octubre',
        detalles: [
          'Modalidad 100 % online y abierta globalmente.',
          'Desafíos Jeopardy de criptoanálisis cuántico, algoritmos cuánticos (Shor, Grover y simulación de circuitos), explotación de sistemas y lógica cuántica.',
          'Tablero de puntuación en vivo con clasificación dinámica.',
        ],
      },
      {
        nombre: 'Gran final (presencial)',
        fecha: 'Sábado 24 de octubre',
        detalles: [
          'En Open PUCP (Lima, Perú).',
          'Exclusiva para los equipos mejor clasificados a nivel mundial en la fase virtual.',
          'Desafíos avanzados en tiempo real.',
        ],
      },
    ],
    areas: 'Áreas de desafío',
    desafios: [
      [temas[0], 'Rompimiento de esquemas clásicos y análisis de protocolos PQC.'],
      [temas[1], 'Inyección de ruido, manipulación de compuertas y reversión de estados.'],
      [temas[2], 'Problemas de búsqueda, optimización y oráculos cuánticos.'],
      [temas[3], 'Análisis de trazas de ejecución en simuladores y QPU.'],
    ],
    publico: '¿A quién está dirigido?',
    destinatarios: [
      'Entusiastas y competidores de CTF y hackers éticos.',
      'Desarrolladores de software e ingenieros en sistemas o computación.',
      'Investigadores y estudiantes de física, matemáticas y computación cuántica.',
      'Cualquier mente curiosa lista para programar circuitos y capturar flags en un entorno no clásico.',
    ],
  },
  en: {
    resumen: 'Hack quantum reality. Break the limits of classical computing.',
    convocatoria: {
      subtitulo, idiomaSubtitulo: 'en', cierre, organizadores,
      organizacion: 'Organized by',
      titulo: 'Original announcement',
      introduccion: [
        'Have you ever wondered what happens when the rules of computing are no longer classical? What if your hacking skills were tested in a system where information can exist in superposition, become entangled and behave in ways that defy intuition?',
        'Welcome to IBM Quantum CTF 2026, Peru’s first cybersecurity and quantum computing competition. Traditional tools alone won’t be enough. You’ll put your logic, cryptography, programming and quantum thinking to the test as you explore vulnerabilities in a whole new setting.',
      ],
      formato: 'Tournament format',
      descripcion: 'The competition will take place in two high-intensity rounds.',
      sesiones: [
        {
          nombre: 'Qualifying round (online)',
          fecha: 'Thursday, October 22 and Friday, October 23',
          detalles: [
            'Fully online and open to teams worldwide.',
            'Jeopardy-style challenges in quantum cryptanalysis, quantum algorithms (Shor, Grover and circuit simulation), system exploitation and quantum logic.',
            'A live leaderboard with real-time rankings.',
          ],
        },
        {
          nombre: 'Grand final (in person)',
          fecha: 'Saturday, October 24',
          detalles: [
            'At Open PUCP in Lima, Peru.',
            'Only the highest-ranked teams worldwide from the online qualifiers will advance.',
            'Advanced challenges in real time.',
          ],
        },
      ],
      areas: 'Challenge categories',
      desafios: [
        [temas[0], 'Breaking classical schemes and analyzing PQC protocols.'],
        [temas[1], 'Noise injection, gate manipulation and state reversal.'],
        [temas[2], 'Search problems, optimization and quantum oracles.'],
        [temas[3], 'Analyzing execution traces from simulators and QPUs.'],
      ],
      publico: 'Who is it for?',
      destinatarios: [
        'CTF enthusiasts, competitors and ethical hackers.',
        'Software developers, systems engineers and computer engineers.',
        'Researchers and students in physics, mathematics and quantum computing.',
        'Anyone curious and ready to program circuits and capture flags in a nonclassical environment.',
      ],
    },
  },
  qu: {
    resumen: 'Kuantika pachata t’aqwiy. Ñawpaq kumputasyunpa sayayninta llalliy.',
    convocatoria: {
      subtitulo, idiomaSubtitulo: 'en', cierre, organizadores,
      organizacion: 'Wakichiqkuna',
      titulo: 'Ñawpaq waqyay',
      introduccion: [
        '¿Imataq kanman kumputasyunpa kamachikuyninkuna tikrakuptin? ¿Imaynatam yachayniykita yanawaq huk sistemapi willakuykuna superposición nisqapi kaspa, t’inkispa, mana yuyasqanchikman hina puriptinku?',
        'IBM Quantum CTF 2026 nisqaman allin hamusqayki. Kaymi Piruwpi ñawpaq kumputarura amachaymanta, kuantika kumputasyunmanta ima atipanakuy. Ñawpaq llamk’anakuna sapallanqa manam aypanqachu. Musuq sistemapi sasachakuykunata tarinaykipaqmi lógica, criptografía, programación, kuantika hamut’ayniykitapas yananki.',
      ],
      formato: 'Atipanakuy imayna kanqa',
      descripcion: 'Iskay rakipim atipanakunqaku.',
      sesiones: [
        {
          nombre: 'Akllanakuy (llikapi)',
          fecha: 'Kantaray killap 22 Illapa, 23 Ch’aska p’unchawninkuna',
          detalles: [
            'Tiqsi muyuntinmanta huñukunam llikapi atipanakuyta atinqaku.',
            'Jeopardy nisqa sasachakuykunaqa criptoanálisis cuántico, algoritmo cuántico (Shor, Grover, circuitokuna yachapayay), sistemakuna t’aqwiy, kuantika lógica nisqakunamantam kanqa.',
            'Sapa huñup hayk’a yupayta chaskisqanta chay pachallapi rikunqaku.',
          ],
        },
        {
          nombre: 'Tukukuq atipanakuy (kikinpi)',
          fecha: 'Kantaray killap 24 K’uychi p’unchawnin',
          detalles: [
            'Open PUCPpi, Lima llaqtapi, Piruwpi.',
            'Llikapi tiqsi muyuntinmanta aswan achka yupayta chaskiq huñukunallam atipanakunqaku.',
            'Aswan sasa llamk’aykunata chay pachallapi ruranqaku.',
          ],
        },
      ],
      areas: 'Sasachakuykunap rikch’ayninkuna',
      desafios: [
        [temas[0], 'Ñawpaq amachaykunata paskay, PQC protocolokunata t’aqwiy.'],
        [temas[1], 'Circuitopi ch’aqwayta yapay, compuertakunata tikray, ñawpaq kayninman kutichiy.'],
        [temas[2], 'Maskhay, aswan allinta akllay, oráculos cuánticos nisqakunapas.'],
        [temas[3], 'Simuladorpi, QPUpipas llamk’asqap yupinta t’aqwiy.'],
      ],
      publico: '¿Pikunapaqmi?',
      destinatarios: [
        'CTF munakuqkunapaq, atipanakuqkunapaq, hackers éticos nisqakunapaqpas.',
        'Software ruwaqkunapaq, sistemas, computación ingenierokunapaqpas.',
        'Física, matemática, kuantika kumputasyun nisqakunata maskhaqkunapaq, yachakuqkunapaqpas.',
        'Circuitokunata programayta, kuantika pachapi flags nisqakunata tariyta munaq llapankupaq.',
      ],
    },
  },
}
