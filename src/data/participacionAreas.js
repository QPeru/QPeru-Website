// Cada formulario pertenece a una sola área. Un valor nulo mantiene la postulación pendiente.
export const formulariosArea = {
  academica: 'https://docs.google.com/forms/d/e/1FAIpQLSdwOvbT285DhdFYopCyo89lHxKY-P8YGeG6cCejQwURXYbZPQ/viewform',
  investigacion: 'https://forms.gle/yQUyrAzPUE1NrU1d6',
  relaciones: null,
  legal: 'https://forms.gle/KWdy4Qu7ttgXuqfY9',
}

export const correosArea = {
  legal: {
    general: 'qperuarealegal@gmail.com',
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
    },
  },
  qu: {
    titulo: 'Qillqakunapaq pisi yanapay',
    datos: 'Ñawpaq willaykuna',
    basicos: 'Llapa sutiyki, correo, llaqtayki utaq suyuyki, hatun yachay wasiyki utaq huñuyki.',
    perfil: 'Yachayniyki, pachayki',
    horas: 'sapa simanapi hayk’a horata yanapayta atinki (3–5 h hina).',
    interes: 'Aswan munasqayki llamkay',
    areas: {
      academica: {
        perfil: 'Mayk’aq yachaypi kachkanki, ima kuantika yachayta yachachiyta munanki,',
        interes: 'Kuantika yachachiy, Qiskitwan yantay utaq yachakuqkunata yanapay.',
      },
      relaciones: {
        perfil: 'Mayk’aq yachaypi kachkanki, ima huñukunawan QPerúta tinkichiyta munanki,',
        interes: 'Kamachiykunawan rimanakuy, willakuqkunata yanapay utaq QPerúpa rantinpi llamkay.',
      },
    },
  },
}
