# Glosario de QPerú en quechua sureño

La interfaz usa las formas collao del quechua sureño. Las referencias indican
la página impresa de los dos libros del Minedu descritos en el [README](README.md).

## Escritura

- En palabras propias del quechua se escriben las tres vocales **a, i, u**. La
  pronunciación puede variar junto a **q**. Conservar la distinción entre **q**
  y **k** y, en collao, entre consonantes simples, aspiradas y glotalizadas.
- Conservar los sufijos completos. El genitivo es **-p** tras vocal y **-pa**
  tras consonante, como en *QPerúp* y *Piruwpa* (Manual, pp. 36–37 y 94).
- Diferenciar *ñuqanchik* (incluye al interlocutor) de *ñuqayku* (lo excluye).
  En las invitaciones se puede emplear el exhortativo inclusivo **-sunchik**.
- Escribir *mayqan* para preguntar cuál y *hayk’ap* para preguntar cuándo.
  El acento prosódico suele caer en la penúltima sílaba. Las excepciones se
  explican en el Manual, pp. 140–141.
- Mantener las marcas y nombres de las instituciones, por ejemplo QPerú,
  WhatsApp, Discord, Qiskit, PUCP y Universidad Nacional de Ingeniería.

## Vocabulario documentado

| Castellano | Quechua usado | Vocabulario pedagógico |
|---|---|---|
| Índice | kaqninkuna | p. 22 |
| Noticia | musuq willakuy | p. 25 |
| Leer | ñawinchay | p. 26 |
| Letra o grafía | qillqa | p. 28 |
| Texto, escritura | qillqasqa | p. 28 |
| Contar | yupay | p. 55 |
| Dato, datos | khipura | pp. 48 y 78 |
| Investigar | k’uskiy, t’aqwiy | p. 82 |
| Computación | computación (también registra *kumputasyun*) | p. 92 |
| Computadora | computadora (también registra *kumputarura*) | p. 92 |
| Universidad | qullana yachay wasi | p. 93 |
| Minuto | tullmi | p. 97 |
| Director, directora | umalliq | p. 151 |
| Comunidad | ayllu | p. 154 |
| Costa, sierra y selva | Chala suyu, Anti, Yunka | p. 155 |

Los días y meses de `src/i18n/formatoFecha.js` proceden de la p. 97.
Las formas breves del calendario son abreviaciones de la interfaz.

## Decisiones para la interfaz

Estas equivalencias se adaptan al contexto del sitio. Algunas son frases
construidas a partir de las entradas del vocabulario.

| Castellano | Texto de la interfaz |
|---|---|
| Acerca de | Ñuqaykumanta |
| Misión y visión | Rurayninchik, aypananchik |
| Nuestros valores | Chaninninchikkuna |
| Reglamentos y políticas | Kamachikuykuna |
| Eventos anteriores | Ñawpaq huñunakuykuna |
| Próximos eventos | Hamuq huñunakuykuna |
| Blog | Blog |
| Noticias | Musuq willakuykuna |
| Artículos | Qillqasqakuna |
| Leer más | Aswan ñawinchay |
| Equipo | Llamk’aq masikuna |
| Únete | Huñukuy |
| Asuntos Académicos | Yachachiy |
| Investigación | K’uskiy |
| Relaciones Públicas | Llaqtawan rimanakuy |
| Asuntos Legales y Finanzas | Kamachiy simikuna, qullqi kamachiypas |
| Marketing | Marketing |
| Operaciones y Logística | Ruraykuna, logísticapas |
| Subdirector o subdirectora | Umalliqpa yanapaynin |

## Préstamos del español y del inglés

Una traductora de quechua revisó la versión QU. Aprobó los sufijos y las palabras
quechuas, y pidió escribir los préstamos tal como son, con sufijos quechuas cuando
la frase los necesite. Por ejemplo, *logísticamanta* significa «de la logística».

- Usar el préstamo cuando no exista una palabra quechua. No inventar un calco ni
  adaptar la ortografía. Se escribe *computación cuántica* y *física*, no
  *kuantika kumputasyun* ni *isika*.
- Conservar las palabras quechuas que sí existen, como *khipura* (dato),
  *ñawrayupa* (matemática), *ñiqichasqa yachay* (ciencia) o *rurapayay* (tecnología).
- Poner el sufijo al final del préstamo completo, como en *computación cuánticata*,
  *circuito cuánticokuna* o *algoritmo cuánticowan*. El genitivo depende de la última
  letra, como en *computación cuánticap* y *computaciónpa*.
- Escribir *cuántica* ante un sustantivo quechua (*cuántica yachay*, *cuántica willana*).
- Aplicar la misma regla a los préstamos antiguos (*hora*, *máquina*, *carta*). Si el vocabulario
  registra una palabra quechua, usarla, como *qanchischaw* (semana) y *qiru* (vaso).
  Los nombres de lugares y lenguas mantienen su forma quechua (*Piruw*, *Punu*, *Kastilla simi*).

| Castellano o inglés | Antes | Ahora |
|---|---|---|
| Computación cuántica | kuantika kumputasyun | computación cuántica |
| Computadora cuántica | kuantika kumputarura | computadora cuántica |
| Página web | llika raphi | página web |
| Networking | riqsinakuy | networking |
| Checklist legal | qhawapana kamachikuykuna | checklist legal |
| Plataformas | llika kitikuna | plataformakuna |
| Ciberseguridad | kumputarura amachay | ciberseguridad |
| Código | kumputarurapaq kamachiykuna | código |
| Algoritmo | ñiqichasqa ruray | algoritmo |
| Criptografía | pakasqa qillqay | criptografía |
| Protocolo | kamachikuy | protocolo |
| Simulación | yachapayay | simulación |
| Compilación | kamachiykunata makinap unanchananman t’ikray | compilación |
| Optimización | aswan allinta akllay | optimización |
| Entrelazamiento | kuantika t’inkisqa | entrelazamiento |
| Decoherencia | kuantika hukllachasqa kaypa chinkaynin | decoherencia |
| Repetidor cuántico | kuantika kutichiq | repetidor cuántico |
| Quantum machine learning | kuantika makinap yachakuynin | quantum machine learning |
| Quantum deep learning | kuantika ukhunchasqa yachakuy | quantum deep learning |
| Quantum Graph Neural Networks | t’inkisqa siq’ikunapaq kuantika llikakuna | Quantum Graph Neural Networks (QGNN) |
| Modelo variacional | tupunkuna t’ikrakuq rikch’ana | modelo variacional |
| Modelo generativo | musuq khipurakunata paqarichiq rikch’ana | modelo generativo |
| Criptografía poscuántica | kuantika kumputaruramantapas qillqasqata hark’ay | criptografía poscuántica |
| Circuito cuántico | kuantika muyuriq, kuantika circuito | circuito cuántico |
| Procesador cuántico | kuantika yupana | procesador cuántico |
| Programar | kumputarurapaq kamachiykunata qillqay | programay |
| Física | isika | física |
| Qubit | cúbit | qubit |
| Hora | ura | hora |
| Máquina, carta | makina, karta | máquina, carta |
| Semana | simana | qanchischaw |
| Vaso | wasu | qiru |

Falta que la traductora confirme esta segunda lista, porque en su revisión solo nombró
*blog*, *marketing* y *logística*. El resto se identificó con el mismo criterio.
