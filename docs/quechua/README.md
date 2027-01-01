# Referencia de quechua sureño para QPerú

Material de apoyo para la versión en **quechua sureño unificado** que se
activa con el botón **QU** del selector de idioma.

## Fuente

> **URIN QICHWA QILLQAY YACHANA MAYT'U — Manual de escritura quechua sureño**
> Ministerio de Educación del Perú · Dirección de Educación Intercultural Bilingüe (DEIB / Digeibira).
> PDF original: `public/manual-escritura-quechua-sur_comprimido.pdf` (164 páginas).

Los archivos de esta carpeta son **destilados** de ese libro (uno por capítulo), extraídos
con `pdftotext` y revisados contra las páginas del PDF. Cada regla lleva la sección y la
página de origen para poder cotejarla.

## Contenido

| Archivo | Capítulo del libro | Qué contiene |
|---|---|---|
| `01-contexto-y-estandarizacion.md` | I y II | Qué es el quechua sureño, su clasificación, historia de la escritura, alfabeto oficial (RM 4023-75-ED), panalfabeto (RM 1218-85-ED) y los **7 criterios de escritura unificada**. |
| `02-letras-y-fonologia.md` | III | Alfabeto completo, sistema fonológico, vocales, **errores frecuentes de escritura** (§2.4), `<q>` vs `<h>`, letras vetadas y estructura silábica. |
| `03-palabra.md` | IV | Raíz y sufijos, palabras compuestas, **préstamos** (§6), **neologismos** (§7), topónimos y antropónimos. Clave para términos como *coordinador*, *investigación*, *marketing*, *blog*. |
| `04-sufijos-nominal.md` | V (1.ª parte) | Escritura de los sufijos, morfología nominal (persona, número, 12 casos, derivación) e inicio de la verbal. |
| `05-sufijos-verbal.md` | V (2.ª parte) | Flexión verbal y subordinación, derivación deverbativa/denominativa, **sufijos independientes** (validadores y conectores) y su pegado/separación. |
| `06-ortografia.md` | VI | Tilde, mayúsculas/minúsculas, signos de puntuación y auxiliares, **conectores** y un checklist de 12 puntos. |

## Cómo usarlo al traducir

1. **Antes de escribir una traducción**, leer `02-letras-y-fonologia.md` (grafías) y
   `06-ortografia.md` (tilde, mayúsculas, puntuación).
2. Si no existe una palabra quechua, usar el préstamo con su escritura original y
   sufijos quechuas (`glosario.md`, «Préstamos del español y del inglés»). Los
   apartados 6 y 7 de `03-palabra.md` explican los préstamos y neologismos.
3. Para verbos (botones, imperativos, instrucciones) usar `05-sufijos-verbal.md`.
4. Al final, pasar el checklist de `06-ortografia.md` §5.

## Criterios que aplica el sitio

El selector **QU** usa la escritura unificada del quechua sureño con las formas
collao cuando el Minedu presenta dos variantes. Por ejemplo, el genitivo es
`-p` tras vocal y `-pa` tras consonante (Manual, p. 94). El plural inclusivo
incluye a quien lee. Para las acciones que el equipo describe desde su propia
perspectiva se emplea el exclusivo cuando corresponde.

Además del manual, consultar el **Vocabulario pedagógico quechua sureño**
(*Yachachinapaq simikuna, Urin Qichwa*, Minedu, primera edición de 2021).
El archivo local se llama `vocabulario-pedinaria-qechua-sureño.pdf`. Las
páginas impresas 15–64 incluyen entradas y ejemplos, las 65–90 sirven para
buscar desde el castellano y a partir de la 91 se agrupan por campo semántico.
La página 10 explica cómo interpretar las variantes. El [glosario](glosario.md)
distingue los términos documentados de las adaptaciones del sitio.

## Cómo comprobar la traducción

- `npm test` comprueba los textos compartidos, las listas por área, los valores,
  el reglamento, las crónicas y las fechas de la versión QU.
- `npm run build` y `npm run analyze` comprueban la compilación y los límites de carga.
- Tras compilar, `npm run test:ui` prueba, entre otras interacciones, el cambio de
  idioma, su persistencia al navegar y el contenido de noticias y eventos.

Los textos de las tarjetas de valores están en `src/data/valores.js`. Los párrafos
de las noticias nuevas están en `src/data/noticias/<slug>.js` y los de las
anteriores, en `src/data/cuerposNoticias.js`. Las crónicas de eventos están en
`src/data/cronicas.js`. Artículos y Proyectos y avances comparten los resúmenes de
`src/data/publicaciones.js`. Los títulos conservan el idioma de publicación.

Las pruebas comprueban la cobertura y el comportamiento de la interfaz. Una traductora
de quechua revisó los textos y aprobó los sufijos y las palabras quechuas. Sigue
pendiente que confirme los préstamos técnicos que se cambiaron después (`glosario.md`).
