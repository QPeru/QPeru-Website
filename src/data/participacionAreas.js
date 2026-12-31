// Cada convocatoria se reactiva al reemplazar null por el enlace de su área.
export const formulariosArea = {
  academica: null,
  investigacion: null,
  relaciones: 'https://forms.gle/1UcXp6atF9mri1pm7',
  legal: null,
  marketing: null,
  operaciones: null,
}

export const correosArea = {
  legal: {
    general: 'qperuarealegal@gmail.com',
  },
  operaciones: {
    director: 'espinalpechodiredaniel@gmail.com',
  },
  marketing: {
    director: 'ffffaaaabbbbsq@gmail.com',
    subdirector: 'keisybarzolajacobin@gmail.com',
  },
}

// Orientación para preparar la postulación, independiente de los campos de cada formulario.
export const guiasPostulacion = {
  es: {
    titulo: 'Guía breve para postular',
    datos: 'Datos básicos',
    basicos: 'Nombre completo, correo, ciudad o región y universidad o institución.',
    perfil: 'Perfil y disponibilidad',
    horas: 'y cuántas horas semanales puedes dedicar (por ejemplo, 3–5 h).',
    interes: 'Pilar de mayor interés',
    areas: {
      academica: {
        perfil: 'Ciclo o grado académico, qué tema de computación cuántica te gustaría enseñar',
        interes: 'Enseñanza de conceptos cuánticos, talleres prácticos con Qiskit o mentoría de estudiantes.',
      },
      investigacion: {
        perfil: 'Ciclo o grado académico, qué pregunta científica te gustaría investigar',
        interes: 'Aprendizaje automático cuántico, criptografía y seguridad, algoritmos, fundamentos de la información cuántica o redes cuánticas.',
      },
      relaciones: {
        perfil: 'Ciclo o grado académico, con qué comunidades o medios te gustaría conectar a QPerú',
        interes: 'Relaciones institucionales, atención a medios o representación de QPerú en encuentros y paneles.',
      },
      legal: {
        perfil: 'Ciclo o grado académico (Derecho o afines)',
        interes: 'Protección de datos e imagen, Convenios y alianzas o Ética y Código de conducta.',
      },
      marketing: {
        perfil: 'Ciclo o grado académico, qué tipo de contenido te gustaría crear para divulgar la computación cuántica',
        interes: 'Redacción y planificación de contenidos, diseño de piezas gráficas o gestión de redes y campañas.',
      },
      operaciones: {
        perfil: 'Ciclo o grado académico, qué parte de un taller o evento te gustaría organizar',
        interes: 'Coordinación de programas y eventos, alianzas para conseguir sedes y ponentes o gestión de recursos y soporte técnico.',
      },
    },
  },
  en: {
    titulo: 'Quick application guide',
    datos: 'Basic information',
    basicos: 'Full name, email, city or region and university or institution.',
    perfil: 'Background and availability',
    horas: 'and how many hours you can contribute each week (for example, 3–5 hours).',
    interes: 'Preferred pillar',
    areas: {
      academica: {
        perfil: 'Semester or degree, a quantum computing topic you would like to teach',
        interes: 'Teaching quantum concepts, running hands-on Qiskit workshops or mentoring students.',
      },
      investigacion: {
        perfil: 'Semester or degree, a scientific question you would like to investigate',
        interes: 'Quantum machine learning, cryptography and security, algorithms, quantum information and foundations or quantum networks.',
      },
      relaciones: {
        perfil: 'Semester or degree, communities or media outlets you would like to connect with QPerú',
        interes: 'Institutional relations, media inquiries or representing QPerú at meetings and panels.',
      },
      legal: {
        perfil: 'Semester or degree (law or a related field)',
        interes: 'Data protection and image rights, agreements and partnerships or ethics and the Code of Conduct.',
      },
      marketing: {
        perfil: 'Semester or degree, the content you would like to create to explain quantum computing',
        interes: 'Writing and content planning, graphic design or managing social media and campaigns.',
      },
      operaciones: {
        perfil: 'Semester or degree, the part of a workshop or event you would like to organize',
        interes: 'Coordinating events, finding venues and speakers through partnerships or managing resources and technical support.',
      },
    },
  },
  qu: {
    titulo: 'Imayna qillqakunapaq yanapana',
    datos: 'Kikin khipuraykikuna',
    basicos: 'Hunt’asqa sutiyki, llika chaskiyki, llaqtayki utaq suyuyki, qullana yachay wasiyki utaq huñuyki.',
    perfil: 'Yachayniyki, llamk’anaykipaq pachayki',
    horas: 'sapa simanapi hayk’a uratachus yanapayta atinki chaytapas willay (3–5 h hina).',
    interes: 'Aswan munasqayki llamk’ay',
    areas: {
      academica: {
        perfil: 'Mayqan ñiqinpichus yachakuchkanki utaq maykamachus yachakurqanki, kuantika kumputasyunmanta imatachus yachachiyta munanki,',
        interes: 'Kuantika yachayta yachachiy, Qiskitwan ruraspa yachachiy utaq yachakuqkunata pusay.',
      },
      investigacion: {
        perfil: 'Mayqan ñiqinpichus yachakuchkanki utaq maykamachus yachakurqanki, ñiqichasqa yachaypi ima tapukuytachus k’uskiyta munanki,',
        interes: 'Kuantika makinap yachakuynin, pakasqa qillqaywan hark’aywan, ñiqichasqa ruraykuna, kuantika willanap tiqsinkuna utaq kuantika llikakuna.',
      },
      relaciones: {
        perfil: 'Mayqan ñiqinpichus yachakuchkanki utaq maykamachus yachakurqanki, ima ayllukunawan utaq willakuqkunawanchus QPerúta t’inkichiyta munanki,',
        interes: 'Huñukunawan rimanakuy, willakuqkunap tapukuyninkunata kutichiy utaq huñunakuykunapi rimanakuykunapipas QPerúp rantinpi rimay.',
      },
      legal: {
        perfil: 'Kamachiy simikunamanta utaq chaywan t’inkisqa yachaymanta mayqan ñiqinpichus yachakuchkanki utaq maykamachus yachakurqanki,',
        interes: 'Khipurakunatawan rikch’ayninchiktawan hark’ay, rimanakusqakuna, yanapanakuykuna utaq chanin kaywan allin kawsaypaq kamachikuykunawan.',
      },
      marketing: {
        perfil: 'Mayqan ñiqinpichus yachakuchkanki utaq maykamachus yachakurqanki, kuantika kumputasyunta riqsichinapaq ima willanatachus paqarichiyta munanki,',
        interes: 'Willanakunata wakichiywan qillqaywan, siq’ikunata ruray utaq willanakuy llikakunatawan riqsichiykunatawan purichiy.',
      },
      operaciones: {
        perfil: 'Mayqan ñiqinpichus yachakuchkanki utaq maykamachus yachakurqanki, ruraspa yachakuypi utaq huñunakuypi imatachus wakichiyta munanki,',
        interes: 'Llamk’aykunatawan huñunakuykunatawan wakichiy, kitikunatawan rimaqkunatawan tarinapaq masikunawan rimanakuy utaq llamk’anakunata rakiy, makinakunawan yanapay.',
      },
    },
  },
}
