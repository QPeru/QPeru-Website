// Diccionario de contenido ES/EN/QU. Nombres propios, universidades y enlaces no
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

    // Página del área "Relaciones Públicas": estructura tomada del archivo
    // de referencia (cabecera + qué hace el área + equipo + consultas).
    areaRelaciones: {
      // Tabla de contenido lateral (columna izquierda)
      tocTitulo: 'Tabla de contenido',
      // Presentación del área
      kicker: 'Sobre nosotros',
      intro:
        'Somos el punto de contacto entre QPerú y quienes quieren conversar, informar o colaborar con la comunidad de computación cuántica en el Perú.',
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

    sobreNosotros: {
      title: 'Organización',
      mvv: {
        title: { firstLine: 'Misión, visión', connector: 'y', emphasis: 'valores' },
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
    },
    equipo: {
      title: 'EQUIPO DE TRABAJO'
    },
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
      acciones: { lectura: 'min de lectura' },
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
      creditoWeb: 'Diseñador y Desarrollador Web: '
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

    sobreNosotros: {
      title: 'Organization',
      mvv: {
        title: { firstLine: 'Mission, vision', connector: 'and', emphasis: 'values' },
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
    },
    equipo: {
      title: 'Our team'
    },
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
      acciones: { lectura: 'min read' },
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
    // Quechua sureño, variante collao. Véanse los criterios y las fuentes en docs/quechua.
    // REVISAR con un especialista el término de trabajo «kuantika kumputasyun».
    meta: {
      titulo: 'QPerú | Piruwpi kuantika kumputasyun ayllu',
      descripcion: 'QPerúpiqa llapanchikmi kuantika kumputasyunta yachakuyta atinchik. Kastilla simipi, inglés simipi, qichwa simipipas rimaykunata, kuska yachakuykunata ima wakichiyku.'
    },
    nav: {
      menu: {
        acercaDe: 'Ñuqaykumanta',
        eventos: 'Huñunakuykuna',
        publicaciones: 'Llika qillqana',
        equipo: 'Llamk’aq masikuna',
        solicitud: 'Huñukuy',
        subindice: 'Kaqninkuna'
      },
      idiomas: { es: 'Kastilla simi', en: 'Inglés simi', qu: 'Qichwa simi' },
      aria: {
        idioma: 'Simi',
        elegirIdioma: 'Simita akllay',
        temaClaro: 'K’anchayniyuqman tikray',
        temaOscuro: 'Tutayaqman tikray',
        abrirMenu: 'Kaqninkunata kichay',
        cerrarMenu: 'Kaqninkunata wichq’ay',
        navegacion: 'Aswan hatun t’aqakuna',
        inicio: 'QPerú · Qallariy',
        redes: 'QPerúp rimanakuna llikankuna'
      }
    },
    hero: {
      scroll: 'Urayman riy',
      bajar: 'Hamuq t’aqaman uraykuy',
      pausarFondo: 'Qhipapi kuyusqanta sayachiy',
      reproducirFondo: 'Qhipapi kuyusqanta yapamanta purichiy'
    },
    intro: {
      altMascota: 'QPerúta riqsichiq urqu kuntur',
      titulo: 'QPerú',
      texto: 'Piruwpi llapa runakuna kuantika kumputasyunta yachakunankupaqmi QPerú paqarirqan. Yachakuqkunapaq, kamayuqkunapaq, yachay munaqkunapaqpas rimaykunata, kuska yachakunapaq huñunakuykunata ima wakichiyku.',
      cta: 'Aswan qhaway'
    },
    origen: {
      title: 'QPerúp qallariynin',
      cta: 'Aswanta riqsiy',
      parrafos: [
        'Kaypim QPerú imayna paqarisqanta willasunchik. Pikunam qallarichirqanku, ima watapim, imaraykum chayta rurarqanku.'
      ]
    },
    contacto: {
      whatsappTitulo: 'WhatsApp',
      discordTitulo: 'Discord',
      discordSub: 'Ayllup Discordnin'
    },
    unete: {
      qrSub: 'WhatsApp huñu'
    },
    acercaDe: {
      intro: 'Nazcap siq’inkunamantam QPerúpaq yuyay paqarirqan. Yachakuqkunata, k’uskiqkunata, yachachiqkunata, kamayuqkunata ima huñuyku, Piruwpi kuantika kumputasyunta kuska wiñachinanchikpaq.',
      descripcion: {
        title: 'QPerúmanta',
        lede: 'QPerúqa Piruwpi llapan runakunapaq kichasqa ayllum. Rimaykunawan, kuska yachakuykunawan, ayllupi yanapanakuspa ima kuantika kumputasyunta llapanman riqsichiyku.',
        parrafos: [
          'Piruwpi kuantika kumputasyunta aswan achka runakuna riqsinankupaqmi kay ayllu paqarirqan. Suyuntinpi yachakuqkunapaq, kamayuqkunapaq, yachay munaqkunapaqpas rimaykunata, kuska yachakunapaq huñunakuykunata ima wakichiyku.',
          'Kastilla simipi, inglés simipi, qichwa simipipas llamk’ayku. Kuantika yachayqa manam wakin k’uskiy wasikunallapaqchu, nitaq huk simillapi rimaqkunallapaqchu kanan.',
          'Kaymanqa manam pipas qhawaqllachu hamun. Sapa huñunakuypiqa qampas llamk’anaykipaq, tapunaykipaq, tarisqaykita masiykikunaman willanaykipaq ima wakichiyku.'
        ]
      }
    },
    colaboraciones: {
      title: 'Kuska llamk’ay',
      texto: 'Piruwpi, huk suyukunapipas qullana yachay wasikunawan, huñukunawan, ayllukunawan ima kuska llamk’ayku.',
      nacionales: 'Piruwpi llamk’aq masikuna',
      internacionales: 'Huk suyukunapi llamk’aq masikuna'
    },
    areaRelaciones: {
      tocTitulo: 'Kaqninkuna',
      kicker: 'Ñuqaykumanta',
      intro: 'Piruwpi kuantika kumputasyun aylluwan rimanakuyta, willayta, kuska llamk’ayta ima munaqkunata QPerúwan tinkuchiyku.',
      funcionesTitulo: '¿Imatataq kay t’aqapi rurayku?',
      funciones: [
        {
          t: 'Huk huñukunawan rimanakuy',
          d: 'Qullana yachay wasikuna, huñukuna, tantanakuykuna ima yuyaychasqankuta uyariyku. Imapi munayninchik tupasqanta maskhayku, hinaspa chay rimayta qatichiy atiqkunata tinkuchiyku.',
        },
        {
          t: 'Willakuqkunata yanapay',
          d: 'QPerúmanta tapuykunata, tapunakunapaq mañakuykunata ima chaskiyku. Imamanta rimanankuta, hayk’ap willakunankuta qhawaspa, sut’ita kutichiy atiq masiykuwan rimanakuyku.',
        },
        {
          t: 'QPerúp rantinpi rimay',
          d: 'Huñunakuykunaman, huñupi rimaykunaman, rimanakuykunaman ima QPerúta waqyamuptinku chaskiyku. Waqyamuqkunawan imapaq rimanaykuta, pikuna uyarinankuta, imayna rimanaykuta ima rimanakuyku.',
        },
      ],
      equipoTitulo: '¿Pikunataq umallinku?',
      rolDir: 'Llaqtawan rimanakuy t’aqap umalliqnin',
      rolSub: 'Llaqtawan rimanakuy t’aqap umalliqninpa yanapaynin',
      consultasTitulo: '¿Imaraykutaq QPerúman hamunki?',
      consultasTexto: 'Imapaq tapuyta munasqaykita akllay. Chayhinam kay t’aqaman qillqaspa ima willanata churanaykita yachanki.',
      consultas: [
        {
          q: 'Kuska llamk’ananchikta yuyaychayta munani',
          d: 'Mayqan huñup rantinpi kasqaykita, QPerúwan imata rurayta munasqaykichikta, pikunata yanapananta ima willamuwayku. Piwan rimanaykupaqpas sutinta, llika chaskintapas churay.',
        },
        {
          q: 'Tapunakuyta utaq rimayta mañakuni',
          d: 'Maypi willakunaykita, imamanta qillqanaykita, hayk’ap tukupunaykita ima willay. Tapunakuyta munaspaqa hatun tapuykunata, imayna tapunakuyta munasqaykitapas apachimuy.',
        },
        {
          q: 'QPerúta huñunakuyman waqyayta munani',
          d: 'Huñunakuypa sutinta, p’unchawninta, imayna kananta, pikuna hamunankuta ima willay. QPerú imata rurananta munasqaykita, pi chay huñunakuyta wakichisqantapas sut’ita willay.',
        },
      ],
    },

    sobreNosotros: {
      title: 'Imayna huñunasqa kasqanchik',
      mvv: {
        title: { firstLine: 'Rurayninchik, aypananchik,', connector: '', emphasis: 'chaninninchikkuna ima' },
        intro: 'QPerúpi imata rurasqanchik, mayman risqanchik, ima chaninkunawan purisqanchik.',
      },
      mision: {
        title1: 'Llapanman',
        title2: 'riqsichiy.',
        lede: 'Piruwpi kuantika kumputasyunta riqsichiy, llapan runapas yachakuyta atinankupaq ñanta kichariy ima rurayninchikmi. Chaypaqmi kuska llamk’aspa yachakunchik, rimanakunchik, ayllunchikpipas yanapanakunchik.',
        texto: 'Kuantika yachayqa manam pisi t’aqwina wasikunallapaqchu. Piruw llaqtanchikpiqa kay rurapayayta hamut’ananchikmi, chaymanta rimanakunanchikmi, hinallataq wiñachinanchikmi. Chayraykum sapa huñunakuypi llapanchik kuska ruraspanchik yachakunchik. Kaymanqa manam pipas qhawaqllachu hamun.',
        facts: [
          { k: 'Kichasqa', v: 'Llapan runam kay ruraykunapi yanapakuyta atin' },
          { k: 'Piruwpi', v: 'Piruwpi yachakuqkunawan llamk’aqkunawan kuska' },
          { k: 'Kimsa simipi', v: 'Kastilla simi · Inglés simi · Qichwa simi' },
        ],
      },
      vision: {
        title1: 'Mayman',
        title2: 'risunchik.',
        lede: 'Piruwpi kuantika kumputasyunmanta yachayta munaqkunap ñawpaqta maskhasqan ayllu kay.',
        texto: 'Piruwpi qhipa wiñaq yachaysapa runakunata yachachiytam munayku. Chayhinapi kuantika yachaypa iskay ñiqin hatun tikrayninpi yachakuqkuna, t’aqwiqkuna utaq kamayuqkuna hina llamk’ayta atinqaku, Piruwpipas hawa llaqtakunapipas.',
      },
    },
    equipo: {
      title: 'Llamk’aq masikuna'
    },
    eventosSeccion: {
      hero: {
        titulo: 'Ñawpaq huñunakuykuna',
      },
      filtros: {
        etiqueta: 'Huñunakuykunata akllay',
        todos: 'Llapan',
        talleres: 'Kuska yachakuykuna',
        charlas: 'Rimaykuna',
        hackathons: 'Hackathonkuna',
        otros: 'Hukkuna',
        buscar: 'Huñunakuykunata maskhay',
        buscarPlaceholder: 'Huñunakuyta maskhay…',
      },
      tarjeta: {
        verDetalles: 'Imayna kasqanta qhaway',
        verMenos: 'Pisillata qhaway',
      },
      estados: {
        vacioTitulo: 'Manam huñunakuykunata tariykuchu',
        vacioTexto: 'Huk simiwan maskhay utaq huk rikch’aq huñunakuyta akllay.',
      },
      categorias: {
        charla: 'Rimay',
        taller: 'Kuska yachakuy',
        concurso: 'Atipanakuy',
        hackathon: 'Hackathon',
        internacional: 'Suyukunapura',
      },
    },
    noticiasSeccion: {
      hero: {
        ceja: 'KUNAN PACHA · QPERÚ',
        titulo: 'Musuq willakuykuna',
      },
      todas: 'Llapan musuq willakuykuna',
      destacada: 'Akllasqa',
      acciones: { lectura: 'tullmi ñawinchanapaq' },
      planeta: {
        etiqueta: 'Muyuchinaykipaq tiqsi muyu',
      },
      filtros: {
        etiqueta: 'Willakuykunata akllay',
        todos: 'Llapan',
        buscar: 'Willakuykunata maskhay',
        buscarPlaceholder: 'Willakuyta maskhay…',
      },
      categorias: {
        evento: 'Huñunakuykuna',
        competencia: 'Atipanakuykuna',
        convocatoria: 'Waqyaykuna',
        comunidad: 'Ayllu',
        alianza: 'Kuska llamk’ay',
        general: 'Musuq willakuykuna',
      },
      tarjeta: {
        leerMas: 'Aswan ñawinchay',
        leerMenos: 'Pisillata ñawinchay',
        ctaExterna: 'Aswanta qhaway',
      },
      estados: {
        vacioTitulo: 'Manam willakuykunata tariykuchu',
        vacioTexto: 'Huk simiwan maskhay.',
      },
    },
    eventosProximos: {
      titulo: 'Hamuq huñunakuykuna',
      subtitulo: 'Kaypim QPerúp hamuq rimayninkunata, kuska yachakuyninkunata, huk rurayninkunatapas qhawanki.',
      vacioTitulo: 'Manaraqmi huñunakuykunapaq p’unchawta akllaykuchu',
      vacioTexto: 'Ñiqipachata wakichichkayku. Kaypi qhawanaykipaq utqaylla kutimuy.',
    },
    solicitud: {
      title: 'QPerúp masinkuna',
      burbujas: [
        '¡Aylluykuman huñukuy, ñuqaykuwan kuska llamk’ay!',
        'QR unanchata celularniykiwan ñawinchay, hinaspa WhatsApp huñuman yaykuy.',
        'Kaypiqa manam pipas sapallanchu yachakun. Tarisqaykita masiykikunaman willay.',
        '¿Huk yuyayniykichu kan? Kuska yachakuykunaman, rimaykunaman ima apamuy.',
        'Llikakunapi qatimuwayku, sapa huñunakuymanta ñawpaqtaraq yachanaykipaq.'
      ],
      cambiarMensaje: 'Willakuyta tikranaykipaq ukumarita llamiy',
      altMascota: 'QPerúta riqsichiq ukumari'
    },
    footer: {
      nombre: 'QPerú · Piruwpi kuantika kumputasyun ayllu',
      correo: 'Llika chaski',
      privacidad: 'Sapanka runap khipuranta waqaychanapaq kamachikuykuna',
      derechos: 'Llapan hayñikuna waqaychasqa.',
      creditoWeb: 'Llika raphita siq’iq, ruraq'
    }
  }
}
