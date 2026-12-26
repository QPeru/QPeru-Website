// Texto completo de cada noticia. Solo se necesita para el buscador y el detalle.
const cuerpos = {
  'qoders-qhack-2026': {
    es: [
      'Qoders, el equipo de Renzo Cienfuegos, Kelvin Andrei Cahuana Condori y María Pareja, figuró en el tramo del puesto 61 al 70 de la clasificación oficial del QHack 2026.',
      'Durante ocho días, el campeonato reunió a 1.700 equipos y 3.580 personas inscritas de 113 países. El equipo fortaleció sus habilidades en programación cuántica, razonamiento matemático y resolución colaborativa de problemas.',
      'La experiencia también invita a seguir aprendiendo la ciencia que hay detrás del código en un momento en que la inteligencia artificial está cambiando el desarrollo de software cuántico.',
      'Felicitamos a Qoders y agradecemos a Xanadu, PennyLane y al equipo organizador del QHack por impulsar esta experiencia.',
    ],
    en: [
      'Qoders, a team made up of Renzo Cienfuegos, Kelvin Andrei Cahuana Condori, and María Pareja, appeared in the 61–70 band of the official QHack 2026 standings.',
      'Over eight days, the championship brought together 1,700 teams and 3,580 registrants from 113 countries. The team strengthened its skills in quantum programming, mathematical reasoning, and collaborative problem-solving.',
      'The experience also encouraged the team to keep learning the science behind the code as artificial intelligence reshapes quantum software development.',
      'Congratulations to Qoders, and thank you to Xanadu, PennyLane, and the QHack organizers for making this experience possible.',
    ],
    qu: [
      'Renzo Cienfuegos, Kelvin Andrei Cahuana Condori, María Pareja ima Qoders huñuta paqarichirqanku. QHack 2026 wakichiqkunap ñiqichasqankupiqa 61 ñiqimanta 70 ñiqikama kaq huñukunap ukhupim Qoders karqan.',
      'Pusaq p’unchawmi atipanakurqanku. 113 mama llaqtamanta 1 700 huñu, 3 580 runa ima sutinkuta qillqachirqanku. Qoderspiqa kuantika kumputasyunpaq código qillqayta, ñawrayupawan hamut’ayta, sasachakuykunata kuska paskaytapas aswan allinta yachakurqanku.',
      'Kunanqa inteligencia artificial nisqam kuantika kumputasyunpaq software rurayta tikrachkan. Kay atipanakuyqa código qillqanapaq ima yachaykunam kanan chayta aswan ukhunmanta yachakunapaqmi kallpachawanchik.',
      'Qoders huñuta kusisqalla napaykuyku. Xanaduta, PennyLaneta, QHack wakichiqkunatapas añanchayku kay atipanakuyta kallpachasqankurayku.',
    ],
  },
  'quantum-ctf-2026': {
    es: [
      'El Quantum CTF es nuestra forma de acercar la seguridad cuántica a quienes ya tienen base clásica: los retos cubren criptografía post-cuántica y agilidad criptográfica, y se resuelven en equipos.',
      'La edición se juega en formato presencial en Lima, con puntaje en vivo durante toda la jornada. Las inscripciones se abren por este canal y también en nuestro grupo de WhatsApp.',
      'Si quieres participar o apoyar como mentor, escríbenos y te contamos cómo preparar el equipo.',
    ],
    qu: [
      'Quantum CTF nisqawanmi kuantika amachayta riqsichiyku ñawpaqmantapacha kumputarura amachayta yachaqkunaman. Huñukunapiqa criptografía poscuántica nisqamanta, agilidad criptográfica nisqamanta ima sasachakuykunata paskanku.',
      'Limapim huñunakuspa atipanakunqaku. P’unchaw hunt’am hayk’a yupayta chaskisqankuta chay pachallapi rikunqaku. Kay llikapi, WhatsApp huñuykupipas sutiykita qillqachiyta atinki.',
      '¿Atipanakuyta utaq hukkunata pusaspa yanapayta munankichu? Qillqamuwayku. Imaynatam huñuykita wakichiwaq chayta willasqaykiku.',
    ],
  },
  'convocatoria-voluntariado': {
    es: [
      'El voluntariado de QPerú es la puerta de entrada a la comunidad: acompaña a un facilitador, ayuda con la logística del día, revisa ejercicios o traduce materiales al inglés y al quechua.',
      'No se pide experiencia previa en computación cuántica, sino ganas de compartir lo que se aprende. Damos una sesión de preparación antes de cada ciclo.',
      'Déjanos tu nombre y el área que te interesa en el formulario de Únete y te contactamos con la próxima cohorte.',
    ],
    qu: [
      'Yanapaspam QPerú aylluman yaykuyta atinki. Kuska yachakuyta pusaqwan kuska llamk’ay, chay p’unchawpaq llamk’anakunata wakichiy, ruranakunata qhawariy utaq qillqasqakunata inglés simiman, qichwa simimanpas tikray.',
      'Manam ñawpaqta kuantika kumputasyunmanta yachayniyuq kanaykichu. Yachakusqaykita hukkunaman yachachiyta munanaykillam. Sapa mit’a qallarinanpaqqa huk kutita huñunakuspa wakichikuyku.',
      'Aylluman yaykunaykipaq qillqana raphiman sutiykita, maypi llamk’ayta munasqaykitapas qillqay. Hamuq huñu qallariptinmi qillqamusqaykiku.',
    ],
  },
  'qiskit-fall-fest-tres-stages': {
    es: [
      'El Fall Fest reunió a más de cien personas durante una jornada completa en la PUCP, con tres stages en paralelo: una línea de charlas, talleres prácticos con Qiskit y una zona de demos.',
      'La particularidad de esta edición fue el trabajo conjunto con IEEE Computer Society PUCP y la Sociedad de Físicos de la PUCP: cada grupo curó su propio stage y la programación se solapó a propósito para que siempre hubiera algo por ver.',
      'Los materiales de los talleres quedan publicados en nuestro repositorio para quien quiera repetirlos en su universidad.',
    ],
    qu: [
      'Fall Fest nisqapiqa pachakmanta aswan achka runakunam PUCPpi huk p’unchaw hunt’a huñunakurqanku. Kimsa kitipim huk pachallapi rimanakuykuna, Qiskitwan kuska yachakuykuna, rikuchiykuna ima karqan.',
      'Kay kutipiqa IEEE Computer Society PUCP, Sociedad de Físicos de la PUCP ima kuska llamk’arqanku. Sapa huñum kikin rakinta wakichirqan. Tukuy pacha qhawana kananpaqmi ruraykunata huk pachallapi churarqanku.',
      'Kuska yachakuykunap llamk’anankunaqa llikapi waqaychanaykupim kachkan. Munaspaqa qullana yachay wasiykipi yapamanta chaykunawan llamk’ay.',
    ],
  },
  'comunidad-en-tres-idiomas': {
    es: [
      'El selector de idiomas de QPerú permite elegir Qhichwa para recorrer el menú y consultar la presentación de la comunidad en quechua sureño. Varios textos de esta primera versión todavía requieren revisión por hablantes de la lengua.',
      'La Base de Datos de Pueblos Indígenas u Originarios del Ministerio de Cultura registra más de 3,8 millones de personas que aprendieron a hablar en quechua. En el Perú se hablan distintas variedades, entre ellas las del quechua sureño. Reconocer esa diversidad ayuda a elegir expresiones que resulten claras para quienes usan el sitio.',
      'Para estudiantes y familias que usan el quechua, navegar en una lengua familiar puede facilitar el primer contacto con una comunidad científica y darles más confianza para explorar, preguntar y participar. También amplía los espacios donde el quechua se usa para conversar sobre temas contemporáneos, como los qubits y la computación cuántica.',
      'Traducir términos técnicos requiere cuidar tanto la precisión científica como la naturalidad de la lengua. Si hablas quechua, puedes probar la versión Qhichwa y compartir con la comunidad qué expresiones se entienden bien y cuáles convendría aclarar.',
    ],
    qu: [
      'QPerúp simi akllananpi «Qichwa simi» nisqata akllayta atinki. Chaywanmi llikap rakinkunata puriyta, ayllunchikmanta urin qichwapi ñawinchaytapas atinki. Kay ñawpaq qillqasqakunamanta wakintaqa qichwa rimaqkuna qhawarinankuraqmi.',
      'Ministerio de Culturap Base de Datos de Pueblos Indígenas u Originarios nisqanmanhinaqa 3,8 millón runakunamanta aswan achka runakunam qichwapi rimayta yachakurqanku. Piruwpiqa imaymana qichwa simikunatam rimanku, chaykunamanta hukninmi urin qichwa. Chay ñawra rimaykunata riqsiyqa llikata qhawaqkuna allinta hamut’anankupaq sut’i simikunata akllaytam yanapan.',
      'Qichwa rimaq yachakuqkunapas ayllukunapas riqsisqanku simipiqa aswan llamp’ullatam ñiqichasqa yachay aylluta riqsiyta atinku. Mana manchakuspa maskhayta, tapuyta, yanapaytapas atinku. Chaywanmi qichwapi kunan pachap yachayninkunamanta, qubit nisqakunamanta, kuantika kumputasyunmantapas rimanapaq kiti miran.',
      'Sapa yachaypa siminkunata huk simiman tikraspanchikqa yachaypa chiqap kayninta, siminchikpa allin rimaynintapas waqaychananchikmi. Qichwata rimaspaqa kay qillqasqakunata ñawinchay. Mayqan rimaykunatam allinta hamut’anki, mayqankunatataq sut’inchananchik chayta aylluman willay.',
    ],
  },
  'alianza-pucp': {
    es: [
      'El acuerdo nos permite usar espacios de la universidad para los ciclos abiertos y sumar a sus grupos de investigación como aliados de contenido.',
      'El primer ciclo estará orientado a estudiantes de física e informática, con sesiones quincenales y material abierto.',
      'Las sedes y fechas confirmadas se publicarán en la sección de Próximos Eventos.',
    ],
    qu: [
      'Kay rimanakuywanmi qullana yachay wasip kitinkunapi llapanpaq kichasqa yachachiy mit’akunata rurayta atiyku. K’uskiq huñunkunapas yachachina qillqasqakunata wakichiyta yanapanqaku.',
      'Ñawpaq mit’aqa isika, informática nisqakunata yachakuqkunapaqmi kanqa. Sapa iskay qanchischawmanta huñunakusunchik. Yachana qillqasqakunapas llapanpaq kichasqa kanqa.',
      'Maypim, hayk’aptaq kanqa chayta yachaspaqa «Hamuq huñunakuykuna» nisqapi willasqaykiku.',
    ],
  },
}

export function parrafosNoticia({ slug, idioma }) {
  return cuerpos[slug]?.[idioma] ?? []
}
