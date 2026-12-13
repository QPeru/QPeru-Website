// Diccionario de contenido ES/EN. Nombres propios, universidades y enlaces no
// se traducen. El selector de idioma en el navbar cambia `lang` vía contexto.
export const content = {
  es: {
    // Título de la pestaña y meta description (se actualizan al cambiar de idioma)
    meta: {
      titulo: 'QPeru - Comunidad de computación cuántica y áreas afines',
      descripcion: 'QPerú es una comunidad peruana abierta que divulga y democratiza la computación cuántica con talleres, charlas y comunidad activa - en español, inglés y quechua.'
    },
    nav: {
      // Menú hamburguesa, selector de idioma y textos de accesibilidad
      menu: {
        acercaDe: 'Acerca de',
        eventos: 'Eventos',
        publicaciones: 'Blog',
        equipo: 'Equipo',
        solicitud: 'Únete',
        subindice: 'Subíndice'
      },
      idiomas: { es: 'Español', en: 'Inglés', qu: 'Quechua' },
      aria: {
        idioma: 'Idioma',
        elegirIdioma: 'Elegir idioma',
        temaClaro: 'Cambiar a tema claro',
        temaOscuro: 'Cambiar a tema oscuro',
        abrirMenu: 'Abrir menú',
        cerrarMenu: 'Cerrar menú',
        navegacion: 'Navegación principal',
        inicio: 'QPerú - inicio',
        redes: 'Redes sociales de QPerú'
      }
    },
    hero: {
      scroll: 'Scroll down',
      bajar: 'Bajar a la siguiente sección',
      pausarFondo: 'Pausar la animación de fondo',
      reproducirFondo: 'Reproducir la animación de fondo'
    },
    intro: {
      altMascota: 'Mascota de QPerú: un cóndor andino',
      titulo: 'QPeru',
      texto: 'QPerú nació para acercar la computación cuántica al Perú: una comunidad abierta que organiza talleres, charlas y espacios de estudio para estudiantes, profesionales y curiosos de todo el país.',
      cta: 'Ver más'
    },
    origen: {
      title: 'Origen de QPeru',
      cta: 'Conoce más',
      parrafos: [
        'Aquí va la historia de cómo nació QPerú: quiénes lo impulsaron, en qué año y con qué motivación.',
        
      ]
    },
    contacto: {
      whatsappTitulo: 'WhatsApp',
      discordTitulo: 'Discord',
      discordSub: 'Servidor de la comunidad'
    },
    unete: {
      qrSub: 'Grupo de WhatsApp'
    },
    acercaDe: {
      intro: 'Inspirado en las Líneas de Nazca, QPerú nació con el fin de conectar a estudiantes, investigadores, educadores y profesionales para dar forma al futuro cuántico del país.',
      descripcion: {
        title: 'Descripción de QPerú',
        lede: 'QPerú es una comunidad peruana abierta que divulga y democratiza la computación cuántica con talleres, charlas y comunidad activa.',
        parrafos: [
          'Nació para acercar la computación cuántica al Perú: una comunidad abierta que organiza talleres, charlas y espacios de estudio para estudiantes, profesionales y curiosos de todo el país.',
          'Trabajamos en español, inglés y quechua, porque creemos que el conocimiento cuántico no debería estar reservado a unos pocos laboratorios ni a quienes hablan un solo idioma.',
          'Aquí nadie viene solo a mirar: cada actividad está pensada para que participes, preguntes y compartas lo que descubres.'
        ]
      }
    },
    colaboraciones: {
      title: 'Colaboraciones',
      texto: 'Colaboramos con universidades, organizaciones y comunidades tanto dentro como fuera del Perú.',
      nacionales: 'Colaboraciones nacionales',
      internacionales: 'Colaboraciones internacionales'
    },
    // Contenido de la página de un área (hoy solo "Operaciones y Logística").
    // Estructura OBLIGATORIA (misma para la tabla de contenido y el cuerpo):
    //   Título → Nuestro rol → Áreas de trabajo → Cómo trabajamos →
    //   Qué hemos logrado → Nuestro equipo → Aliados y colaboradores →
    //   Únete al área → Contacto del área
    // Los textos marcados CONTENIDO POR DEFINIR son de relleno: sustituir por
    // datos reales del área antes de publicar.
    // La versión en inglés usa este texto hasta que tenga traducción propia.
    areaOperaciones: {
      // Tabla de contenido lateral (columna izquierda)
      tocTitulo: 'Tabla de contenido',
      // 1. Nuestro rol
      rolTitulo: 'Nuestro rol',
      rol: 'Hacemos posible que las iniciativas de educación cuántica de QPeru se planifiquen, coordinen y ejecuten con solidez en todo el Perú.',
      rolTexto:
        'Somos el equipo que sostiene la operación detrás de cada taller, charla y campaña: ordenamos las prioridades, coordinamos con las demás áreas de QPeru y cuidamos que cada actividad llegue a su fecha con los recursos listos. Trabajamos con un responsable claro por iniciativa, de modo que siempre se sabe a quién preguntar y qué sigue.',
      // 2. Áreas de trabajo
      areasTitulo: 'Áreas de trabajo',
      areas: [
        {
          titulo: 'Programas y eventos',
          desc: 'Cronogramas, sedes y plataformas. Definimos fechas, responsables y logística de cada actividad: reservamos los espacios, preparamos la plataforma y damos seguimiento hasta el cierre del evento.',
          dato: null // N.º de eventos: pendiente de definir (se oculta)
        },
        {
          titulo: 'Alianzas',
          desc: 'Enlace con universidades y grupos de investigación. Construimos y mantenemos relaciones con las instituciones que aportan sedes, ponentes, difusión y apoyo técnico para las actividades.',
          dato: null // N.º de alianzas: pendiente de definir (se oculta)
        },
        {
          titulo: 'Recursos y soporte',
          desc: 'Materiales, presupuesto y soporte técnico. Gestionamos lo que cada actividad necesita y acompañamos a quienes organizan, desde la compra de materiales hasta el soporte el día del evento.',
          dato: null // Recursos gestionados: pendiente de definir (se oculta)
        }
      ],
      // 3. Cómo trabajamos
      comoTrabajamosTitulo: 'Cómo trabajamos',
      comoTrabajamos:
        'Trabajamos por ciclos. Primero acordamos el objetivo, el calendario y el responsable de la iniciativa; después repartimos tareas con las demás áreas de QPeru y con el equipo del área; y por último hacemos seguimiento de cada hito hasta el cierre. Cada actividad nace con un punto de contacto definido, así que quien participa sabe a quién preguntar en cada etapa y qué se espera de él.',
      // 4. Qué hemos logrado — CONTENIDO POR DEFINIR
      logrosTitulo: 'Qué hemos logrado',
      logros: [
        {
          t: 'Actividades planificadas',
          d: 'Cronograma, sedes y plataformas definidos para cada iniciativa del área, con responsables y fechas acordadas antes de arrancar.'
        },
        {
          t: 'Coordinación con las áreas',
          d: 'Un punto de contacto claro por proyecto para trabajar junto al resto de QPeru, evitando tareas duplicadas y retrasos.'
        },
        {
          t: 'Soporte entregado a tiempo',
          d: 'Materiales, presupuesto y acompañamiento técnico disponibles para cada actividad, con seguimiento desde la planificación hasta el cierre.'
        }
      ], // REVISAR: sustituir por logros reales
      // 5. Nuestro equipo: van las tarjetas que ya existen
      equipoTitulo: 'Nuestro equipo',
      // 6. Aliados y colaboradores — CONTENIDO POR DEFINIR
      aliadosTitulo: 'Aliados y colaboradores',
      aliados: [
        {
          t: 'Universidades',
          d: 'Sedes, audiencia y apoyo académico para las actividades del área; también ponentes y espacios de práctica para los talleres.'
        },
        {
          t: 'Grupos de investigación',
          d: 'Colaboración técnica y referentes en computación cuántica que enriquecen el contenido de las charlas y de los talleres.'
        },
        {
          t: 'Comunidades',
          d: 'Difusión y participación en los talleres y charlas de QPeru, para que la información llegue a quienes quieren aprender.'
        }
      ], // REVISAR: sustituir por aliados reales
      // 7. Únete al área
      uneteTitulo: 'Únete al área',
      unete: {
        texto:
          'Súmate al área como voluntario/a o colabora como institución: buscamos personas que quieran organizar, coordinar y hacer posible cada actividad, y aliados que aporten sedes, contenidos o recursos.',
        voluntariado: 'Voluntariado',
        colaboracion: 'Colaboración'
      },
      // 8. Contacto del área — CONTENIDO POR DEFINIR
      contactoTitulo: 'Contacto del área',
      contacto:
        'Escríbenos por el grupo de WhatsApp o por Discord y te conectamos con la coordinación del área. Respondemos dudas sobre actividades, alianzas y formas de participar; también atendemos propuestas de instituciones que quieran aliarse con QPeru.' // REVISAR: dato real
    },

    // Página del área "Relaciones Públicas": estructura tomada del archivo
    // de referencia (cabecera + qué hace el área + equipo + consultas).
    areaRelaciones: {
      // Tabla de contenido lateral (columna izquierda)
      tocTitulo: 'Tabla de contenido',
      // Cabecera: antetítulo, entradilla y acceso a las consultas
      kicker: 'Sobre nosotros',
      intro:
        'Somos el punto de contacto entre QPerú y quienes quieren conversar, informar o colaborar con la comunidad de computación cuántica en el Perú.',
      cta: 'Orientar mi consulta',
      // 1. Qué hace el área
      funcionesTitulo: 'Qué hace el área',
      funciones: [
        {
          t: 'Relaciones institucionales',
          d: 'Escuchamos propuestas de universidades, asociaciones y organizaciones. Identificamos intereses comunes y ponemos en contacto a las personas que pueden dar continuidad a cada conversación.'
        },
        {
          t: 'Atención a medios',
          d: 'Recibimos pedidos de entrevistas y consultas sobre QPerú. Según el tema y el plazo de publicación, coordinamos con la persona del equipo que pueda responder con precisión.'
        },
        {
          t: 'Representación de QPerú',
          d: 'Canalizamos invitaciones a paneles, encuentros y conversatorios. Acordamos con la organización anfitriona el propósito de la participación, el público y el formato.'
        }
      ],
      // 2. Quiénes están al frente: van las tarjetas que ya existen
      equipoTitulo: 'Quiénes están al frente',
      rolDir: 'Directora de Relaciones Públicas',
      rolSub: 'Subdirector de Relaciones Públicas',
      // 3. Consultas
      consultasTitulo: '¿Qué te trae a QPerú?',
      consultasTexto:
        'Elige el motivo de tu consulta para saber qué información incluir al escribir al área.',
      consultas: [
        {
          q: 'Quiero proponer una colaboración',
          d: 'Cuéntanos a qué organización representas, qué les gustaría hacer junto con QPerú y a quién beneficiaría. Incluye el nombre y correo de la persona con quien podemos conversar.'
        },
        {
          q: 'Necesito una entrevista o declaración',
          d: 'Indica el medio, el enfoque de la nota y tu fecha de cierre. Si buscas una entrevista, comparte las preguntas principales y el formato que necesitas.'
        },
        {
          q: 'Quiero invitar a QPerú a un evento',
          d: 'Comparte el nombre del encuentro, la fecha, la modalidad y el público previsto. Precisa qué participación esperas de QPerú y quién coordina el evento.'
        }
      ]
    },

    // Página del área "Marketing": mismo diseño de una columna que
    // Relaciones Públicas, con seis secciones:
    //   Portada → Introducción → Objetivos → Integrantes → Invitación →
    //   Preguntas frecuentes
    // REVISAR: confirmar con el área los datos concretos (plazos, kit de
    // marca, perfiles que buscan) antes de publicar.
    areaMarketing: {
      // Portada (va sobre el vídeo, junto al título y el lema del área)
      kicker: 'Área de QPerú',
      intro:
        'Contamos lo que pasa en QPerú y por qué la computación cuántica también se aprende en el Perú. Cuidamos la marca, las redes y cada anuncio que sale de la comunidad.',
      ctaUnete: 'Quiero sumarme',
      ctaPreguntas: 'Preguntas frecuentes',
      // Introducción
      introTitulo: 'Introducción',
      introFrase:
        'Lo que la comunidad ve, lee y comparte de QPerú pasa primero por el área de Marketing.',
      introTexto:
        'Trabajamos con todas las áreas para convertir talleres, charlas, investigaciones y alianzas en publicaciones claras. Diseñamos las piezas gráficas, escribimos los textos, programamos las redes y revisamos qué funciona y qué no. La idea es sencilla: que un estudiante de Puno, Trujillo o Lima encuentre en QPerú información confiable y una invitación concreta para empezar.',
      // Objetivos
      objetivosTitulo: 'Objetivos',
      objetivos: [
        {
          t: 'Llegar a más estudiantes',
          d: 'Llevar QPerú a más universidades y regiones del país con presencia constante en Instagram, Facebook, X y YouTube, y en los grupos de WhatsApp y Discord.'
        },
        {
          t: 'Cuidar una marca reconocible',
          d: 'Mantener el mismo tono, los mismos colores y la misma tipografía en cada pieza, desde una historia de Instagram hasta el certificado de un taller.'
        },
        {
          t: 'Explicar sin complicar',
          d: 'Llevar la computación cuántica a formatos breves y fáciles de compartir, en español y en quechua, sin sacrificar el rigor del contenido.'
        }
      ],
      // Integrantes: tarjetas con foto (team.js + fotos.js)
      equipoTitulo: 'Integrantes',
      rolDir: 'Dirección de Marketing',
      rolSub: 'Subdirección de Marketing',
      // Invitación
      invitacionTitulo: 'Únete al equipo de Marketing',
      invitacionTexto:
        'Buscamos personas a las que les guste diseñar, escribir, grabar o leer datos. No hace falta saber de computación cuántica: aquí se aprende sobre la marcha. Trabajarás en campañas reales con estudiantes e investigadores de todo el país y terminarás con piezas publicadas para tu portafolio.',
      perfilesTitulo: 'Perfiles que buscamos',
      perfiles: ['Diseño gráfico', 'Redacción', 'Fotografía y vídeo', 'Redes sociales', 'Análisis de métricas'],
      postular: 'Postular al área',
      whatsapp: 'Comunidad en WhatsApp',
      discord: 'Servidor de Discord',
      // Preguntas frecuentes (acordeón)
      preguntasTitulo: 'Preguntas frecuentes',
      preguntasTexto:
        '¿Tu duda no está aquí? Escríbenos por WhatsApp o Discord y te respondemos.',
      preguntas: [
        {
          q: '¿Necesito saber de computación cuántica para unirme?',
          d: 'No. Buscamos ganas de comunicar. Los contenidos técnicos se preparan junto a las áreas de Asuntos Académicos e Investigación.'
        },
        {
          q: '¿Puedo participar si no vivo en Lima?',
          d: 'Sí. El área trabaja a distancia y se coordina por videollamada y mensajería, así que puedes sumarte desde cualquier región del Perú o desde el extranjero.'
        },
        {
          q: '¿Cuánto tiempo tendría que dedicarle?',
          d: 'Depende del proyecto. Acordamos la carga con cada persona según su horario de estudios o de trabajo.'
        },
        {
          q: '¿Cómo pido que difundan mi evento?',
          d: 'Escríbenos con el nombre de la actividad, la fecha, el público y el enlace de inscripción, con al menos dos semanas de anticipación. Compartimos actividades relacionadas con la computación cuántica o la divulgación científica.'
        },
        {
          q: '¿Puedo usar el logo de QPerú?',
          d: 'Solo en actividades organizadas con QPerú o con su autorización. Si eres aliado, pídenos el kit de marca y te enviamos el logo con sus indicaciones de uso.'
        }
      ]
    },

    sobreNosotros: {
      title: 'Organización',
      mvv: {
        title: 'Misión, visión y valores',
      },
      mision: {
        title1: 'Divulgar y',
        title2: 'democratizar.',
        lede: 'Nuestra misión es divulgar y democratizar la computación cuántica en el Perú a través de talleres, charlas y una comunidad activa.',
        texto: 'Creemos que la cuántica no es un tema reservado a unos pocos laboratorios: es una tecnología que el país necesita entender, discutir y construir. Por eso todas nuestras actividades ponen el énfasis en la participación activa. Aquí nadie viene solo a mirar.',
        facts: [
          { k: 'Abierta', v: 'Actividades accesibles para todo el ecosistema' },
          { k: 'Local', v: 'Enfocada en el ecosistema peruano' },
          { k: 'Trilingüe', v: 'Español · English · Quechua' }
        ]
      },
      vision: {
        title1: 'Hacia dónde',
        title2: 'vamos.',
        lede: 'Ser la comunidad de referencia en computación cuántica del Perú.',
        texto: 'Buscamos formar una nueva generación de talento peruano capaz de participar como estudiantes, investigadores o profesionales en la segunda revolución cuántica, dentro y fuera del país.'
      },
      valores: {
        title: 'Nuestros valores',
        items: [
          { id: 1, title: 'Comunidad', description: 'Unir a las comunidades cuánticas del Perú mediante la colaboración y el conocimiento compartido.' },
          { id: 2, title: 'Identidad', description: 'Dar a las comunidades cuánticas del Perú una voz más fuerte y visibilidad internacional.' },
          { id: 3, title: 'Innovación', description: 'Fomentar la creatividad y la exploración científica.' },
          { id: 4, title: 'Accesibilidad', description: 'Hacer que la educación cuántica sea abierta e inclusiva.' },
          { id: 5, title: 'Rigor científico', description: 'Promover el aprendizaje basado en evidencia, la integridad en la investigación y la excelencia científica.' }
        ]
      }
    },
    equipo: {
      title: 'EQUIPO DE TRABAJO'
    },
    // Sección Eventos: cabecera, filtros con búsqueda, tarjetas sin foto
    // y propuesta de evento. Ver src/components/EventosSeccion.jsx
    eventosSeccion: {
      hero: {
        titulo: 'Eventos Anteriores',
      },
      filtros: {
        etiqueta: 'Filtrar eventos',
        todos: 'Todos',
        talleres: 'Talleres',
        charlas: 'Charlas',
        hackathons: 'Hackathons',
        otros: 'Otros',
        buscar: 'Buscar eventos',
        buscarPlaceholder: 'Buscar eventos...'
      },
      tarjeta: {
        verDetalles: 'Ver detalles',
        verMenos: 'Ver menos'
      },
      estados: {
        vacioTitulo: 'No encontramos eventos',
        vacioTexto: 'Prueba con otra búsqueda o cambia el filtro.'
      },
      categorias: {
        charla: 'Charla',
        taller: 'Taller',
        concurso: 'Concurso',
        hackathon: 'Hackathon',
        internacional: 'Internacional'
      },
      propuesta: {
        titulo: '¿Quieres proponer un evento?',
        texto: 'Comparte tu idea y sé parte de nuestra comunidad.',
        cta: 'Enviar propuesta'
      }
    },

    // Página Noticias (subíndice del menú "Blog").
    // Ver src/components/NoticiasSeccion.jsx; el contenido editable está
    // en src/data/noticias.js.
    noticiasSeccion: {
      hero: {
        ceja: 'ACTUALIDAD · QPERÚ',
        titulo: 'Noticias',
      },
      todas: 'Todas las noticias',
      destacada: 'Destacado',
      acciones: { verTodas: 'Ver todas', volver: 'Volver a noticias', cerrar: 'Cerrar noticia' },
      planeta: {
        etiqueta: 'Planeta interactivo',
      },
      filtros: {
        etiqueta: 'Filtrar noticias',
        todos: 'Todos',
        buscar: 'Buscar noticias',
        buscarPlaceholder: 'Buscar noticias...'
      },
      categorias: {
        evento: 'Eventos',
        competencia: 'Competencias',
        convocatoria: 'Convocatorias',
        comunidad: 'Comunidad',
        alianza: 'Alianzas',
        general: 'Noticias'
      },
      tarjeta: {
        leerMas: 'Leer más',
        leerMenos: 'Leer menos',
        ctaExterna: 'Ver más detalle'
      },
      estados: {
        vacioTitulo: 'No encontramos noticias',
        vacioTexto: 'Prueba con otra búsqueda.'
      }
    },

    // Página "Próximos Eventos" (subíndice del menú Eventos)
    eventosProximos: {
      titulo: 'Próximos Eventos',
      subtitulo: 'Aquí aparecerán las próximas conferencias, talleres y actividades de QPerú.',
      vacioTitulo: 'Aún no hay eventos programados',
      vacioTexto: 'Estamos preparando el calendario; vuelve pronto para verlos aquí.'
    },
    solicitud: {
      title: 'Participantes de QPerú',
      // Mensajes que van apareciendo en la burbuja al tocar al oso
      burbujas: [
        '¡Únete a la comunidad y participa con nosotros!',
        'Escanea el QR y entra al grupo de WhatsApp.',
        'Aquí nadie aprende solo: comparte lo que descubres.',
        '¿Tienes una idea? Tráela a nuestros talleres y charlas.',
        'Síguenos en las redes y entérate primero de cada evento.'
      ],
      cambiarMensaje: 'Toca al oso para cambiar el mensaje',
      altMascota: 'Mascota de QPerú'
    },
    footer: {
      nombre: 'QPerú · Comunidad cuántica peruana',
      correo: 'Correo',
      privacidad: 'Política de privacidad',
      derechos: 'Todos los derechos reservados.',
      creditoWeb: 'Diseñador y Desarrollador Web'
    }
  },
  en: {
    meta: {
      titulo: 'QPeru - Quantum computing and related fields community',
      descripcion: 'QPerú is an open Peruvian community that spreads and democratizes quantum computing through workshops, talks and an active community - in Spanish, English and Quechua.'
    },
    nav: {
      // Hamburger menu, language selector and accessibility labels
      menu: {
        acercaDe: 'About',
        eventos: 'Events',
        publicaciones: 'Blog',
        equipo: 'Team',
        solicitud: 'Join us',
        subindice: 'Item'
      },
      idiomas: { es: 'Spanish', en: 'English', qu: 'Quechua' },
      aria: {
        idioma: 'Language',
        elegirIdioma: 'Choose language',
        temaClaro: 'Switch to light theme',
        temaOscuro: 'Switch to dark theme',
        abrirMenu: 'Open menu',
        cerrarMenu: 'Close menu',
        navegacion: 'Main navigation',
        inicio: 'QPerú - home',
        redes: 'QPerú social media'
      }
    },
    hero: {
      scroll: 'Scroll down',
      bajar: 'Scroll to the next section',
      pausarFondo: 'Pause background animation',
      reproducirFondo: 'Play background animation'
    },
    intro: {
      altMascota: 'QPerú mascot: an Andean condor',
      titulo: 'QPeru',
      texto: 'QPerú was created to bring quantum computing to Peru: an open community that organizes workshops, talks and study spaces for students, professionals and curious minds across the country.',
      cta: 'Learn more'
    },
    origen: {
      title: 'Origin of QPeru',
      cta: 'Learn more',
      parrafos: [
        'Here goes the story of how QPerú was born: who started it, when, and why.',
        'You can add more paragraphs to this list if needed.'
      ]
    },
    contacto: {
      whatsappTitulo: 'WhatsApp',
      discordTitulo: 'Discord',
      discordSub: 'Community server'
    },
    unete: {
      qrSub: 'WhatsApp group'
    },
    acercaDe: {
      intro: 'Inspired by the Nazca Lines, QPerú was born to connect students, researchers, educators and professionals to shape the quantum future of the country.',
      descripcion: {
        title: 'Description of QPerú',
        lede: 'QPerú is an open Peruvian community that spreads and democratizes quantum computing through workshops, talks and an active community.',
        parrafos: [
          'It was born to bring quantum computing closer to Peru: an open community that runs workshops, talks and study spaces for students, professionals and the curious from all over the country.',
          'We work in Spanish, English and Quechua, because we believe quantum knowledge should not be reserved for a few labs or for those who speak a single language.',
          'Nobody here just watches: every activity is designed for you to take part, ask questions and share what you discover.'
        ]
      }
    },
    colaboraciones: {
      title: 'Collaborations',
      texto: 'We collaborate with universities, organizations and communities both inside and outside Peru.',
      nacionales: 'National collaborations',
      internacionales: 'International collaborations'
    },

    // "Public Relations" area page: structure taken from the reference file
    // (header + what the area does + team + enquiries).
    areaRelaciones: {
      tocTitulo: 'Table of contents',
      kicker: 'About us',
      intro:
        'We are the point of contact between QPerú and those who want to talk, share news or collaborate with the quantum computing community in Peru.',
      cta: 'Start your enquiry',
      funcionesTitulo: 'What the area does',
      funciones: [
        {
          t: 'Institutional relations',
          d: 'We listen to proposals from universities, associations and organizations. We identify shared interests and connect the people who can carry each conversation forward.'
        },
        {
          t: 'Media enquiries',
          d: 'We receive interview requests and enquiries about QPerú. Depending on the topic and the publication deadline, we coordinate with the team member who can answer precisely.'
        },
        {
          t: 'Representing QPerú',
          d: 'We route invitations to panels, meetups and conversations. With the host organisation we agree on the purpose of the participation, the audience and the format.'
        }
      ],
      equipoTitulo: 'Who leads the area',
      rolDir: 'Director of Public Relations',
      rolSub: 'Deputy Director of Public Relations',
      consultasTitulo: 'What brings you to QPerú?',
      consultasTexto:
        'Choose the reason for your enquiry to know what information to include when writing to the area.',
      consultas: [
        {
          q: 'I want to propose a collaboration',
          d: 'Tell us which organization you represent, what you would like to do with QPerú and who would benefit. Include the name and email of the person we can talk to.'
        },
        {
          q: 'I need an interview or a statement',
          d: 'Indicate the outlet, the angle of the story and your deadline. If you are looking for an interview, share the main questions and the format you need.'
        },
        {
          q: 'I want to invite QPerú to an event',
          d: 'Share the name of the event, the date, the modality and the expected audience. Specify what participation you expect from QPerú and who coordinates the event.'
        }
      ]
    },

    // "Marketing" area page: same one-column layout as Public Relations.
    areaMarketing: {
      kicker: 'A QPerú area',
      intro:
        'We tell the story of QPerú and show that quantum computing can be learned in Peru too. We look after the brand, the social channels and every announcement the community puts out.',
      ctaUnete: 'I want to join',
      ctaPreguntas: 'FAQ',
      introTitulo: 'Introduction',
      introFrase:
        'Everything the community sees, reads and shares from QPerú goes through the Marketing area first.',
      introTexto:
        'We work with every area to turn workshops, talks, research and partnerships into clear posts. We design the graphics, write the copy, schedule the social channels and check what works and what does not. The goal is simple: a student in Puno, Trujillo or Lima should find reliable information at QPerú and a concrete invitation to get started.',
      objetivosTitulo: 'Goals',
      objetivos: [
        {
          t: 'Reach more students',
          d: 'Bring QPerú to more universities and regions with a steady presence on Instagram, Facebook, X and YouTube, and in our WhatsApp and Discord groups.'
        },
        {
          t: 'Keep the brand recognisable',
          d: 'Use the same tone, colours and typography in every piece, from an Instagram story to a workshop certificate.'
        },
        {
          t: 'Explain without overcomplicating',
          d: 'Turn quantum computing into short, shareable formats in Spanish and Quechua without giving up accuracy.'
        }
      ],
      equipoTitulo: 'Members',
      rolDir: 'Director of Marketing',
      rolSub: 'Deputy Director of Marketing',
      invitacionTitulo: 'Join the Marketing team',
      invitacionTexto:
        'We are looking for people who enjoy designing, writing, filming or reading data. You do not need to know quantum computing: you will pick it up along the way. You will work on real campaigns with students and researchers from across the country and end up with published work for your portfolio.',
      perfilesTitulo: 'Profiles we are looking for',
      perfiles: ['Graphic design', 'Copywriting', 'Photo and video', 'Social media', 'Metrics analysis'],
      postular: 'Apply to the area',
      whatsapp: 'WhatsApp community',
      discord: 'Discord server',
      preguntasTitulo: 'Frequently asked questions',
      preguntasTexto:
        'Can’t find your question? Message us on WhatsApp or Discord and we will get back to you.',
      preguntas: [
        {
          q: 'Do I need to know quantum computing to join?',
          d: 'No. What we look for is a wish to communicate. Technical content is prepared together with the Academic Affairs and Research areas.'
        },
        {
          q: 'Can I take part if I don’t live in Lima?',
          d: 'Yes. The area works remotely and coordinates through video calls and messaging, so you can join from any region of Peru or from abroad.'
        },
        {
          q: 'How much time would I need to commit?',
          d: 'It depends on the project. We agree on the workload with each person based on their study or work schedule.'
        },
        {
          q: 'How do I ask you to promote my event?',
          d: 'Send us the name of the activity, the date, the audience and the sign-up link at least two weeks in advance. We share activities related to quantum computing or science outreach.'
        },
        {
          q: 'Can I use the QPerú logo?',
          d: 'Only for activities organised with QPerú or with its permission. If you are a partner, ask us for the brand kit and we will send you the logo and its usage guidelines.'
        }
      ]
    },

    sobreNosotros: {
      title: 'Organization',
      mvv: {
        title: 'Mission, vision and values',
        intro: 'What drives us, where we are headed and the principles we build QPerú on.'
      },
      mision: {
        title1: 'Spread and',
        title2: 'democratize.',
        lede: 'Our mission is to spread and democratize quantum computing in Peru through workshops, talks and an active community.',
        texto: "We believe quantum computing isn't a topic reserved for a few labs: it's a technology the country needs to understand, discuss and build. That's why all our activities emphasize active participation - nobody just watches here.",
        facts: [
          { k: 'Open', v: 'Activities accessible to the whole ecosystem' },
          { k: 'Local', v: 'Focused on the Peruvian ecosystem' },
          { k: 'Trilingual', v: 'Spanish · English · Quechua' }
        ]
      },
      vision: {
        title1: 'Where we’re',
        title2: 'headed.',
        lede: "To be Peru's leading community in quantum computing.",
        texto: 'We want to build a new generation of Peruvian talent able to take part - as students, researchers or professionals - in the second quantum revolution, in Peru and abroad.'
      },
      valores: {
        title: 'Our core values',
        items: [
          { id: 1, title: 'Community', description: 'Uniting quantum communities across Peru through collaboration and shared knowledge.' },
          { id: 2, title: 'Identity', description: "Giving Peru's quantum communities a stronger voice and international visibility." },
          { id: 3, title: 'Innovation', description: 'Encouraging creativity and scientific exploration.' },
          { id: 4, title: 'Accessibility', description: 'Making quantum education open and inclusive.' },
          { id: 5, title: 'Scientific Rigor', description: 'Promoting evidence-based learning, research integrity, and scientific excellence.' }
        ]
      }
    },
    equipo: {
      title: 'Our team'
    },
    // Events section: header, filters with search, cards without photo
    // and proposal CTA. See src/components/EventosSeccion.jsx
    eventosSeccion: {
      hero: {
        titulo: 'Past events',
        subtitulo:
          'Conferences, workshops and activities to keep learning and building together in quantum computing.'
      },
      filtros: {
        etiqueta: 'Filter events',
        todos: 'All',
        talleres: 'Workshops',
        charlas: 'Talks',
        hackathons: 'Hackathons',
        otros: 'Other',
        buscar: 'Search events',
        buscarPlaceholder: 'Search events...'
      },
      tarjeta: {
        verDetalles: 'View details',
        verMenos: 'Show less'
      },
      estados: {
        vacioTitulo: 'No events found',
        vacioTexto: 'Try another search or change the filter.'
      },
      categorias: {
        charla: 'Talk',
        taller: 'Workshop',
        concurso: 'Contest',
        hackathon: 'Hackathon',
        internacional: 'International'
      },
      propuesta: {
        titulo: 'Want to propose an event?',
        texto: 'Share your idea and be part of our community.',
        cta: 'Send proposal'
      }
    },

    // News page (Blog submenu).
    // See src/components/NoticiasSeccion.jsx; editable content lives in
    // src/data/noticias.js.
    noticiasSeccion: {
      hero: {
        ceja: 'UPDATES · QPERÚ',
        titulo: 'News',
        subtitulo:
          'Community updates: calls, partnerships, events and everything happening at QPerú.'
      },
      todas: 'All news',
      destacada: 'Featured',
      acciones: { verTodas: 'View all', volver: 'Back to news', cerrar: 'Close story' },
      planeta: {
        etiqueta: 'Interactive globe',
      },
      filtros: {
        etiqueta: 'Filter news',
        todos: 'All',
        buscar: 'Search news',
        buscarPlaceholder: 'Search news...'
      },
      categorias: {
        evento: 'Events',
        competencia: 'Competitions',
        convocatoria: 'Open calls',
        comunidad: 'Community',
        alianza: 'Partnerships',
        general: 'News'
      },
      tarjeta: {
        leerMas: 'Read more',
        leerMenos: 'Read less',
        ctaExterna: 'See full details'
      },
      estados: {
        vacioTitulo: 'No news found',
        vacioTexto: 'Try another search.'
      }
    },

    // "Upcoming events" page (Events submenu)
    eventosProximos: {
      titulo: 'Upcoming events',
      subtitulo: 'Upcoming QPerú conferences, workshops and activities will appear here.',
      vacioTitulo: 'No events scheduled yet',
      vacioTexto: 'We are putting the calendar together; come back soon to see them here.'
    },
    solicitud: {
      title: 'QPeru Participants',
      // Messages shown in the speech bubble when you tap the bear
      burbujas: [
        'Join the community and take part with us!',
        'Scan the QR code and join the WhatsApp group.',
        'Nobody learns quantum alone: share what you discover.',
        'Got an idea? Bring it to our workshops and talks.',
        'Follow us on social media and hear about every event first.'
      ],
      cambiarMensaje: 'Tap the bear to change the message',
      altMascota: 'QPerú mascot'
    },
    footer: {
      nombre: 'QPerú · Peruvian quantum community',
      correo: 'Email',
      privacidad: 'Privacy policy',
      derechos: 'All rights reserved.',
      creditoWeb: 'Web Designer and Developer'
    }
  },
  qu: {
    // BORRADOR en quechua sureño unificado (Qhichwa) — primer bloque del sitio QPerú.
    // Traduce solo textos visibles; claves, id, horario y href se conservan tal cual.
    // Requiere REVISIÓN POR UN HABLANTE NATIVO antes de publicarse: siguiendo
    // docs/quechua/glosario.md, lo dudoso lleva el comentario `// REVISAR` en su línea.
    meta: {
      titulo: 'QPeru - Kuantika yupay llaqta, sinami hukkunawan', // REVISAR
      descripcion: 'QPerú kichasqa Piruw llaqtam, kuantika yupayta chaninchan hina llapanraykuchin: tallerwan, rimanakuykunawan, llaqta kallpanwan - Kastillapi, Inglispi Qhichwapi.' // REVISAR
    },
    nav: {
      // Menú hamburguesa, selector de idioma y textos de accesibilidad
      menu: {
        acercaDe: 'Ñuqanchikmanta', // REVISAR
        eventos: 'Llamkanakuykuna', // REVISAR
        publicaciones: 'Llika qillqana', // "Blog" — término acordado por QPerú
        equipo: 'Llamkakuna',
        solicitud: 'Ayninkuy', // REVISAR
        subindice: 'Siku' // REVISAR
      },
      idiomas: { es: 'Kastilla', en: 'Inglis', qu: 'Qhichwa' },
      aria: {
        idioma: 'Simi',
        elegirIdioma: 'Simi akllay',
        temaClaro: 'Wachkay', // REVISAR
        temaOscuro: 'Yana tikray', // REVISAR
        abrirMenu: 'Menuta kichay',
        cerrarMenu: 'Menuta wichqay', // REVISAR
        navegacion: 'Ñawpaq puriy', // REVISAR
        inicio: 'QPerú - qallapi', // REVISAR
        redes: 'QPerú rimanakuykuna' // REVISAR
      }
    },
    hero: {
      scroll: 'Urayman puriy', // REVISAR
      bajar: 'Qhipa secciónman awiy', // REVISAR (glosario §3)
      pausarFondo: 'Qhipa kuyuyta samachiy', // REVISAR
      reproducirFondo: 'Qhipa kuyuyta pukllachiy' // REVISAR
    },
    intro: {
      altMascota: 'QPerú ruwaycham: huk kuntur', // REVISAR
      titulo: 'QPeru',
      texto: 'QPerúqa kuantika yupayta Piruwman hukllachiypaq qallarirqan: kichasqa llaqta, tallerwan, rimanakuykunawan, yachay wasikunata kamachisqan, yachakuqkunapaq, llamkakunapaq, yachay munakuqkunapaq, tukuy Piruwpi.', // REVISAR
      cta: 'Aswan rikuy'
    },
    origen: {
      title: 'QPeru qallariy', // REVISAR
      cta: 'Aswan yachay',
      parrafos: [
        'Kaypi QPeru imayna qallarirqan willakuyta: piykuna apaykurqanku, hayk\'a watapi, ima yuyaywan.', // REVISAR
        'Kay listaman aswan yuyaykuna taqiyta munankichu, chayta kamachinankapas.' // REVISAR
      ]
    },
    contacto: {
      whatsappTitulo: 'WhatsApp',
      discordTitulo: 'Discord',
      discordSub: 'Llaqtan servidor' // REVISAR
    },
    unete: {
      qrSub: 'WhatsApp grupo'
    },
    acercaDe: {
      intro: 'Líneas de Nazca kiksimuspa, QPerú yachakuqkuna, yachay churakuqkuna, yachachiqkuna, llamkakunata hukllachiykarqan: Piruw kuantika ñawpaqta ruraypaq.', // REVISAR
      descripcion: {
        title: 'QPerú willakuy', // REVISAR
        lede: 'QPerú kichasqa Piruw llaqtam, kuantika yupayta chaninchan hina llapanraykuchin: tallerwan, rimanakuykunawan, llaqta kallpanwan.', // REVISAR
        parrafos: [
          'QPerúqa kuantika yupayta Piruwman hukllachiypaq qallarirqan: kichasqa llaqta, tallerwan, rimanakuykunawan, yachay wasikunata kamachisqan, yachakuqkunapaq, llamkakunapaq, yachay munakuqkunapaq, tukuy Piruwpi.', // REVISAR
          'Kastillapi, Inglispi Qhichwapi llamkanchik, ichaqa chaninchanchik: kuantika yachayqa yachay wasikuna hukllakunapi, huk simi rimakuqkunallapas, mana apaychakuyta kanqachu.', // REVISAR
          'Kaypi huklla rikuyta qamtaq hamuychu: tukuy llamkanakuykuna qampaq kanqa kiknay, tapuy, yachakusqaykita yupaychay.' // REVISAR
        ]
      }
    },
    colaboraciones: {
      title: 'Ayninkuykuna',
      texto: 'Yachay wasikuna, kamachiykuna, llaqtakunawan ayninkuyku: Piruw ukupi hawapipas.', // REVISAR
      nacionales: 'Piruw ayninkuykuna', // REVISAR
      internacionales: 'Huk suyu ayninkuykuna' // REVISAR
    },

    // Rimanakuykuna sinampi (estructura hucraykuyta willarishka)
    // REVISAR: traducción de Operaciones y Logística y sus términos técnicos.
    areaOperaciones: {
      tocTitulo: 'Kaq qillqakunapa sinrin',
      rolTitulo: 'Ñuqaykupa llamkayninku',
      rol: 'Tukuy Piruwpi QPerúpa kuantika yachachiy llamkayninkunata wakichiyku, kamachiyku, allinta ruwananpaq yanapayku.',
      rolTexto: 'Sapa taller, rimanakuy, hatun llamkay ima allin lluqsinanpaq yanapayku. Ima ñawpaqta ruwanata akllayku, QPerúpa huk sinaminkunawan llamkayku, sapa llamkanakuy punchawninpaq tukuy llamkanakuna wakisqa kananpaq. Sapa llamkaypaq huk kamachiqta churayku. Chaymi pipas piman tapunanta, ima qipanta hamunanta yachan.',
      areasTitulo: 'Llamkay sinamikuna',
      areas: [
        { titulo: 'Wakichisqa llamkaykuna', desc: 'Punchawkunata, kitikunata, llika kitikunata ima wakichiyku. Sapa llamkaypaq kamachiqkunata akllayku, kitikunata allichayku, llika kitikunata wakichiyku. Llamkanakuy tukukunankama qatiykuchik.', dato: null },
        { titulo: 'Ayninkuykuna', desc: 'Hatun yachay wasikunawan, yachay maskaq huñukunawan rimanakuyku. Llamkanakuykunapaq kitikunata, rimaqkunata, chaninchayta, yanapayta ima quq yachay wasikunawan kuska llamkayku.', dato: null },
        { titulo: 'Llamkanakuna, yanapay', desc: 'Sapa llamkaypaq llamkanakunata, qullqita, yanapayta ima wakichiyku. Llamkanakunata rantiy qallariymanta llamkanakuy punchawpi yanapaykama kamachiqkunawan kuska llamkayku.', dato: null },
      ],
      comoTrabajamosTitulo: 'Imayna llamkayku',
      comoTrabajamos: 'Mit’akunapi llamkayku. Ñawpaqta imaman chayanaykuta, punchawkunata, kamachiqta ima akllayku. Chaymanta QPerúpa huk sinaminkunawan llamkaykunata rakiyku. Tukuypitaq sapa ruwanakuyta tukukunankama qatiykuchik. Sapa llamkanakuy huk tapuna runayuq qallarin, chaymi huñunakuqkuna piman tapunankuta, ima ruwanankuta ima yachanku.',
      logrosTitulo: 'Imakunata ruwarqayku',
      logros: [
        { t: 'Wakichisqa llamkanakuykuna', d: 'Sapa llamkanakuyta qallarispa, punchawkunata, kitikunata, llika kitikunata, kamachiqkunata ima wakichisqa kapuyku.' },
        { t: 'Huk sinamikunawan kuska llamkay', d: 'Sapa llamkaypi huk tapuna runa kan, QPerúpa huk sinaminkunawan kuska llamkanaykupaq, llamkayta mana kutipakunapaq, mana qipanapaq ima.' },
        { t: 'Pachanpi yanapay', d: 'Sapa llamkanakuyta wakichiymanta tukukuyninkama llamkanakuna, qullqi, yanapay ima kan.' },
      ],
      equipoTitulo: 'Ñuqaykupa llamkakuna',
      aliadosTitulo: 'Ayninkuqkuna, yanapaqkuna',
      aliados: [
        { t: 'Hatun yachay wasikuna', d: 'Kitikunata, uyariqkunata, yachay yanapayta, rimaqkunata ima qunku. Tallerkunapaq llamkana kitikunatapas qunku.' },
        { t: 'Yachay maskaq huñukuna', d: 'Kuantika yupayta yachaq runakuna yanapanku, rimanakuykunata, tallerkunata ima allinchanku.' },
        { t: 'Llaqtakuna', d: 'QPerúpa tallerkunanta, rimanakuyninkunata chaninchanku, chaykunapipas llamkanku. Chaywanmi yachayqa yachakuy munaqkunaman chayan.' },
      ],
      uneteTitulo: 'Kay sinamiman ayninkuy',
      unete: {
        texto: 'Yanapaq hina ayninkuy, utaq yachay wasiykiwan yanapay. Llamkanakuykunata wakichiyta, kamachiyta munaqkunata maskayku. Kitikunata, qillqakunata, llamkanakunata quqkunatapas maskayku.',
        voluntariado: 'Yanapay',
        colaboracion: 'Ayninkuy',
      },
      contactoTitulo: 'Kay sinamiwan rimanakuy',
      contacto: 'WhatsApp huñunchikpi utaq Discordpi qillqamuwayku. Kay sinamipa kamachiqninwan tinkichisqaykiku. Llamkanakuykunamanta, ayninkuykunamanta, imayna yanapanamantapas tapuykunata kutichiyku. QPerúwan ayninkuyta munaq yachay wasikunapa yuyayninkunatapas chaskiyku.',
    },
    // REVISAR: redacción y términos de Relaciones Públicas.
    areaRelaciones: {
      tocTitulo: 'Kaq qillqakunapa sinrin',
      kicker: 'Ñuqanchikmanta',
      intro: 'QPerúwan, Piruwpa kuantika yupay llaqtanwan rimayta, willayta, ayninkuyta munaqkunata tinkichiyku.',
      cta: 'Tapuyniyta wakichiy',
      funcionesTitulo: 'Imata kay sinami ruwan',
      funciones: [
        {
          t: 'Kamachiykunawan rimanakuy',
          d: 'Hatun yachay wasikunapa, huñukunapa, kamachiykunapa yuyayninkunata uyariyku. Ima munaypi tupasqaykuta maskayku, rimanakuyta qatiq runakunatapas tinkichiyku.',
        },
        {
          t: 'Willakuqkunata yanapay',
          d: 'QPerúmanta tapuykunata, rimanakuy mañaykunata ima chaskiyku. Ima rimay kasqanta, hayk’aq lluqsinanta qawaspa, chiqapta kutichiq runawan rimanakuyku.',
        },
        {
          t: 'QPerúpa rantinpi llamkay',
          d: 'Huñunakuykunaman, rimanakuykunaman QPerúta waqyaptinku, chayta kamachiyku. Waqyaqkunawan imapaq rimanata, pikuna uyarinanta, imayna rimanata ima rimanakuyku.',
        },
      ],
      equipoTitulo: 'Pikunataq kamachinku',
      rolDir: 'Rimanakuykunapa kamachiqnin',
      rolSub: 'Rimanakuykunapa huk kamachiqnin',
      consultasTitulo: '¿Imaraykutaq QPerúman hamunki?',
      consultasTexto: 'Tapuyniykipa imaraykunta akllay. Chaywanmi kay sinamiman ima willakuyta qillqanaykita yachanki.',
      consultas: [
        {
          q: 'Ayninkuyta yuyaychayta munani',
          d: 'Ima kamachiypa rantinpi kasqaykita, QPerúwan imata rurayta munasqaykita, pikunata yanapananta ima willamuwayku. Piwan rimanaykupaq runapa sutinta, qillqananta ima churay.',
        },
        {
          q: 'Tapunakuyta utaq willakuyta munani',
          d: 'Maypi willanaykita, imamantataq qillqanaykita, hayk’aq tukuyninta ima willay. Tapunakuyta munaspaqa, aswan hatun tapuykunata, imayna rimanaykitapas apachimuy.',
        },
        {
          q: 'QPerúta llamkanakuyman waqyayta munani',
          d: 'Huñunakuypa sutinta, punchawninta, imayna kananta, pikuna hamunanta ima willay. QPerú ima rurananta munasqaykita, pi llamkanakuyta kamachinanta ima willay.',
        },
      ],
    },
    // REVISAR: redacción y términos de Marketing (Riqsichiy). Borrador que
    // reutiliza el vocabulario de las otras áreas; requiere revisión nativa.
    areaMarketing: {
      kicker: 'QPerúpa sinamin',
      intro: 'QPerúpi ima kasqanta willayku, Piruwpipas kuantika yupay yachakusqanta rikuchiyku. QPerúpa sutinta, llika kitikunata, llaqtanchikpa sapa willakuyninta ima qawayku.',
      ctaUnete: 'Ayninkuyta munani',
      ctaPreguntas: 'Tapuykuna',
      introTitulo: 'Qallariy',
      introFrase: 'QPerúmanta llaqtanchik rikusqan, ñawinchasqan, rakisqan ima ñawpaqta Riqsichiy sinamipi wakichikun.',
      introTexto: 'Tukuy sinamikunawan kuska llamkayku: tallerkunata, rimanakuykunata, yachay maskaykunata, ayninkuykunata ima sut’i willakuykunaman tukuchiyku. Siq’ikunata ruwayku, qillqakunata qillqayku, llika kitikunapi churayku, ima allin lluqsisqantapas qawayku. Punupi, Trujillopi utaq Limapi yachakuqpas QPerúpi chiqap willakuyta, qallarinanpaq waqyaytapas tarinan.',
      objetivosTitulo: 'Imaman chayayta munayku',
      objetivos: [
        { t: 'Aswan yachakuqkunaman chayay', d: 'Aswan hatun yachay wasikunaman, suyukunaman QPerúta apay: Instagrampi, Facebookpi, Xpi, YouTubepi, WhatsApp, Discord huñukunapipas sapa kuti kaspa.' },
        { t: 'Riqsisqa suti', d: 'Sapa ruwasqapi kikin rimayta, kikin llimp’ikunata, kikin qillqa sinrita ima churay: Instagrampa willakuyninmanta tallerpa qillqanmankama.' },
        { t: 'Mana sasachaspa willay', d: 'Kuantika yupayta pisi, rakinalla ruwasqakunaman tukuchiy, runasimipi kastillanu simipi ima, chiqap kayninta mana chinkachispa.' },
      ],
      equipoTitulo: 'Llamkaqkuna',
      rolDir: 'Riqsichiypa kamachiqnin',
      rolSub: 'Riqsichiypa huk kamachiqnin',
      invitacionTitulo: 'Riqsichiy sinamiman ayninkuy',
      invitacionTexto: 'Siq’iyta, qillqayta, rikch’akunata hap’iyta utaq yupaykunata qawayta munaq runakunata maskayku. Kuantika yupayta yachanaykiqa manam wakisqachu: kaypi llamkaspa yachakunki. Tukuy Piruwmanta yachakuqkunawan, yachay maskaqkunawan kuska chiqap llamkaykunapi llamkanki.',
      perfilesTitulo: 'Pikunata maskayku',
      perfiles: ['Siq’iy', 'Qillqay', 'Rikch’akuna', 'Llika kitikuna', 'Yupaykunata qawariy'],
      postular: 'Sinamiman mañakuy',
      whatsapp: 'WhatsApp huñu',
      discord: 'Discord huñu',
      preguntasTitulo: 'Sapa kuti tapukuqkuna',
      preguntasTexto: '¿Manachu tapuyniyki kaypi kan? WhatsApppi utaq Discordpi qillqamuwayku, kutichisqaykiku.',
      preguntas: [
        { q: '¿Kuantika yupayta yachanaychu ayninkunaypaq?', d: 'Manam. Willayta munaqkunata maskayku. Yachay qillqakunataqa Yachachiy, Yachay sinamikunawan kuska wakichiyku.' },
        { q: '¿Limapi mana tiyaspa yanapayta atinichu?', d: 'Arí. Kay sinamiqa karumanta llamkan, rikch’ay rimanakuykunawan, willakuykunawan ima. Piruwpa mayqin suyunmantapas, hawa llaqtakunamantapas ayninkuyta atinki.' },
        { q: '¿Hayk’a pachatataq quyta atini?', d: 'Llamkaymanta kanqa. Sapa runawan, yachakuyninman utaq llamkayninman hina, rimanakuyku.' },
        { q: '¿Imaynatam llamkanakuyniyta willachiyta mañakuyta atini?', d: 'Llamkanakuypa sutinta, punchawninta, pikunapaq kasqanta, qillqakuna llikantapas iskay simana ñawpaqta apachimuwayku. Kuantika yupaywan utaq yachay willaywan tupaq llamkanakuykunata rakiyku.' },
        { q: '¿QPerúpa unanchanta llamk’achiyta atinichu?', d: 'QPerúwan wakichisqa llamkanakuykunapi utaq QPerú saqiptinlla. Ayninkuq kaspaqa, unanchata, imayna llamk’achinanta ima mañakamuwayku.' },
      ],
    },

    sobreNosotros: {
      title: 'Kamachiy',
      mvv: {
        title: 'Kamachiy, ñawpaq, yupaychaykuna', // REVISAR
        intro: 'Ñuqanchikta makisqan, maykaman risunchik, QPerúta rurasunpaq yuyaykuna.' // REVISAR
      },
      mision: {
        title1: 'Chaninchay',
        title2: 'llapanraykuy.', // REVISAR
        lede: 'Ñuqanchik kamachiyqa kuantika yupayta Piruwpi chaninchaymi llapanraykuy, tallerkunawan, rimanakuykunawan kanan llaqtawan.', // REVISAR
        texto: 'Ñuqanchik yuyaychanchikmi kuantikaqa manam uchillakuna yachay wasikunaman churakusqachu: huk yachaymi kay suyuqa, chayta yachayta, rimanakuyta, rurayta munan. Chayrayku tukuy ñuqanchik llamkanakuykunapi kanan kikunakuyta munanchik. Kaypimqa mana hukllapachu rikuyta hamuchkan.', // REVISAR
        facts: [
          { k: 'Kichasqa', v: 'Tukuy llaqtakunaman kichasqa llamkanakuykuna' }, // REVISAR
          { k: 'Llaqta', v: 'Piruw llaqtakunan kawsaypi kanan' }, // REVISAR
          { k: 'Kimsa simiyuq', v: 'Kastilla simi · Inglis simi · Qhichwa' } // REVISAR
        ]
      },
      vision: {
        title1: 'Maykaman',
        title2: 'risunchik.',
        lede: 'Piruw kuantika yupaypi ñawpaq llaqta kankay.', // REVISAR
        texto: 'Ñuqanchik musuq piruw kallpay runakuna, yachakuqkuna, yachachiqkuna, llamkakunahina iskay kuantika tikraypi kikunakuyta munanchik, kay suyupi karupipas.' // REVISAR
      },
      valores: {
        title: 'Ñuqanchik yupaychaykuna', // REVISAR
        items: [
          { id: 1, title: 'Llaqta', description: 'Piruwpa kuantika llaqtakunata ayninkuywan yupanchasqan yachaywan huñuy.' }, // REVISAR
          { id: 2, title: 'Kikin', description: 'Piruwpa kuantika llaqtakunaman hatun siminta churay, tukuy suyukunapi rikuchiykunawan.' }, // REVISAR
          { id: 3, title: 'Musuqyachiy', description: 'Musuq yuyaykunata, yachay qhawaykunata kallpachay.' }, // REVISAR
          { id: 4, title: 'Kichasqay', description: 'Kuantika yachachiyta kichasqay, tukuykunaman llapanchiywan.' }, // REVISAR
          { id: 5, title: 'Yachay chiqap', description: 'Chiqapmanta yachakuyta, yachaypi chiqapkanata, yachay sumakta kallpachay.' } // REVISAR
        ]
      }
    },
    equipo: {
      title: 'LLAMKAKUNA'
    },
    // Sección Llamkanakuykuna: cabecera, filtros maskhiwan, tarjetakuna
    // (iman nisqa) y propuesta. Yaqay: src/components/EventosSeccion.jsx
    eventosSeccion: {
      hero: {
        titulo: 'Kanraq llamkanakuykuna', // REVISAR
        subtitulo:
          'Rimanakuykuna, tallerekuna llapanta yachaykuna, kuantika yupayta ñawpaq tukuykichikwan yachachinakuypaq.', // REVISAR
      },
      filtros: {
        etiqueta: 'Llamkanakuykuna suywa', // REVISAR
        todos: 'Tukuy', // REVISAR
        talleres: 'Tallerkuna', // REVISAR
        charlas: 'Rimanakuykuna', // REVISAR
        hackathons: 'Hackathons', // REVISAR
        otros: 'Hukkuna', // REVISAR
        buscar: 'Llamkanakuy maskhay', // REVISAR
        buscarPlaceholder: 'Llamkanakuy maskhay...', // REVISAR
      },
      tarjeta: {
        verDetalles: 'Sichus rikuy', // REVISAR
        verMenos: 'Aswan man rikuyta', // REVISAR
      },
      estados: {
        vacioTitulo: 'Manam llamkanakuykuna tarukanchu', // REVISAR
        vacioTexto: 'Huk maskhaywan llamkay, utaq suytachu suywa.', // REVISAR
      },
      categorias: {
        charla: 'Rimanakuy', // REVISAR
        taller: 'Taller',
        concurso: 'Yupaychanakuy', // REVISAR
        hackathon: 'Hackathon', // Préstamo técnico según docs/quechua/03-palabra.md.
        internacional: 'Huk suyu', // REVISAR
      },
      propuesta: {
        titulo: '¿Huk llamkanakuyta yuyaychayta munankichu?', // REVISAR
        texto: 'Yuyaykita rikuchiy, qamqa llaqtanchikmi.', // REVISAR
        cta: 'Yuyaykita apachimuy', // REVISAR
      },
    },

    // Chaninchikuna (subíndice del menú Blog)
    noticiasSeccion: {
      hero: {
        ceja: 'MUSUQ WILLAKUYKUNA · QPERÚ', // REVISAR
        titulo: 'Chaninchikuna', // REVISAR
        subtitulo:
          'Llaqtanchikpa willakuykuna: yuyaq chaninakuykuna, hukkunawan llapankuykuna, llamkanakuykuna QPerúpi kaq tukuyta.', // REVISAR
      },
      todas: 'Tukuy chaninchikuna', // REVISAR
      destacada: 'Aqllasqa', // REVISAR
      acciones: { verTodas: 'Tukuyta rikuy', volver: 'Chaninchikunaman kutiy', cerrar: 'Willakuyta wisqay' }, // REVISAR
      planeta: { // REVISAR
        etiqueta: 'Pachamama muyuq',
      },
      filtros: {
        etiqueta: 'Chaninchikuna suywa', // REVISAR
        todos: 'Tukuy', // REVISAR
        buscar: 'Chaninchikuna maskhay', // REVISAR
        buscarPlaceholder: 'Chaninchikuna maskhay...', // REVISAR
      },
      categorias: {
        evento: 'Llamkanakuykuna', // REVISAR
        competencia: 'Atipanakuykuna', // REVISAR
        convocatoria: 'Yuyay chaninakuykuna', // REVISAR
        comunidad: 'Llaqtanchik', // REVISAR
        alianza: 'Hukkunawan tikraykuy', // REVISAR
        general: 'Chaninchikuna', // REVISAR
      },
      tarjeta: {
        leerMas: 'Aswan qillqay', // REVISAR
        leerMenos: 'Aswan man qillqayta', // REVISAR
        ctaExterna: 'Aswan rikuyta', // REVISAR
      },
      estados: {
        vacioTitulo: 'Manam chaninchikuna tarukanchu', // REVISAR
        vacioTexto: 'Huk simiwan maskhay.', // REVISAR
      },
    },

    // Qhipa llamkanakuykuna (subíndice del menú Eventos)
    eventosProximos: {
      titulo: 'Qhipa llamkanakuykuna', // REVISAR
      subtitulo: 'Kaypi QPerúpaq qhipa rimanakuykuna, tallerekuna llapanta willakuykuna rikunqa.', // REVISAR
      vacioTitulo: 'Manaraq qhipa llamkanakuykuna wakichisqachu', // REVISAR
      vacioTexto: 'Qhipa punchawkunata wakichichkayku. Chaykama ñawpaq llamkanakuykunata rikuy.', // REVISAR
    },
    solicitud: {
      title: 'QPerú kikinkuna', // REVISAR
      // Mensajes que van apareciendo en la burbuja al tocar al oso
      burbujas: [
        '¡Llaqtaman ayninkuy, ñuqanchikwan kikunakuy!', // REVISAR
        'QR-ta skenay, WhatsApp grupo-man yayki.', // REVISAR
        'Kaypimqa mana hukllapachu yachan: imata rikusqaykita yupanchay.', // REVISAR
        '¿Huk yuyaykiyuqkanki? Chayta apamuy ñuqanchik tallerkunaman, rimanakuykunaman.', // REVISAR
        'Ñuqanchikta rimanakuykunapi qhawakuy, tukuy llamkanakuykunata ñawpaq yuyaychayki.' // REVISAR
      ],
      cambiarMensaje: 'Willakuyta tikraypaq Ursota makuy.', // REVISAR
      altMascota: 'QPerú michuq' // REVISAR
    },
    footer: {
      nombre: 'QPerú · Piruw kuantika llaqta',
      correo: 'Qillqanakuy', // REVISAR
      privacidad: 'Mana rikukuy política', // REVISAR
      derechos: 'Tukuy hayñikuna waqaychasqa.', // REVISAR
      creditoWeb: 'Llika ruraq, allichaq', // REVISAR
    }
  }
}
