# Rendimiento de QPerú

Se compara el estado inicial de la revisión `c393d43` con la compilación optimizada en este espacio de trabajo. Las mediciones se hicieron el 20 de diciembre de 2026. La evaluación distingue las 18 páginas del sitemap y las seis vistas de áreas. Misión, Visión y Valores comparten una página. Únete corresponde a `/solicitud`. El proyecto enlaza WhatsApp y Discord en esa vista. No hay un formulario de solicitud alojado en el sitio para enviar durante estas pruebas.

Consulta el [resumen de producción](#medición-de-producción), el [desglose por tema](#desglose-por-tema) y las [tablas individuales](#resultados-por-vista). Los CSV de [Lighthouse](metrics/lighthouse.csv), [scroll y caché](metrics/scroll.csv) y [anchos](metrics/widths.csv) permiten revisar los registros por separado.

## Cómo se midió

- Windows, Chrome Headless 159, Node 26.13.0 y Vite Preview sobre dos copias independientes de producción. Se usaron los perfiles móvil y de escritorio de Lighthouse 13.9.1, tres procesos aislados, tres repeticiones por combinación y almacenamiento de resultados separado por revisión. La concurrencia comparte CPU y GPU del host. Las puntuaciones pueden variar frente a mediciones en serie sobre hardware dedicado.
- Cada navegación comprueba el fragmento, el color, la presencia o ausencia del módulo estacional y el título. Se usan las preferencias de la aplicación. Los temas originales se midieron con temporada desactivada y Navidad en manual. Se probaron las fechas de activación con pruebas unitarias independientes. La configuración de producción por defecto es automática.
- Las tablas contienen series completas. Se apartaron las pasadas de diagnóstico y se repitieron las 168 navegaciones de los siete detalles de noticia tras corregir el componente compartido. El resto de módulos y documentos compilados se compararon tras normalizar los identificadores de archivo de Vite. No se filtran puntuaciones bajas. La variabilidad de Performance se muestra con el intervalo observado. Los CSV incluyen las muestras de LCP, FCP, TBT, CLS y Speed Index.
- La cadencia se obtuvo en Chrome durante un recorrido de ida y vuelta a 390 × 844 y 1440 × 900, con un reloj de `requestAnimationFrame`. Un recorrido por combinación aporta FPS medios e intervalo p95. Los FPS representan la cadencia del navegador durante el desplazamiento. Cada lienzo ambiental tiene su propio límite inferior para ahorrar trabajo.
- La columna KiB de las tablas por vista procede de la navegación de Lighthouse. En el CSV de scroll se sumaron los bytes de recursos al completar el recorrido en frío y de nuevo 300 ms después de recargar con caché. Son ventanas distintas. El vídeo puede seguir descargando segmentos. Las cabeceras reales de Apache o Vercel requieren una validación independiente en el destino.
- Los resultados son **de laboratorio**. No se dispuso de CrUX, RUM ni de una serie de usuarios reales para estimar el percentil 75. No se midió INP de campo. El TBT registrado corresponde al trabajo bloqueante de la navegación. La emulación no permite certificar el comportamiento en hardware móvil físico ni descartar todas las fugas de memoria.

## Diagnóstico y cambios

### Pintado y estabilidad

La primera vista prerenderizada se ocultaba hasta 800 ms y a continuación podía volver a entrar mediante máscaras. La preferencia clara provocaba el reemplazo del árbol inicial. En Artículos, las tres pasadas iniciales en modo claro registraron CLS de 0,2249 en móvil y entre 0,1267 y 0,1274 en escritorio. Se conserva la estructura SSR de la paleta predeterminada en la hidratación y se aplica la preferencia de color antes de pintar. El contenido prerenderizado visible permanece en pantalla. Las entradas completas quedan para las secciones que llegan después y las navegaciones internas.

Se corrigieron la jerarquía de encabezados de Académica, Legal y Marketing, y el contraste del enlace de Artículos y de la etiqueta de Convocatoria en modo claro. La navegación controla el foco de sus menús. El controlador de temporada se integra con el botón de tema. Los cambios de ruta mantienen el Navbar y utilizan la posición guardada al retroceder.

### Medios

Los PNG de la noticia de UTEC sumaban 2 834 050 bytes. En una visita móvil inicial se observó un LCP de 13,65 s. La primera versión optimizada redujo ese valor a unos 2,43 s en la prueba piloto. También se encontraron imágenes duplicadas de Sierra en Únete, un póster de escritorio en fondos móviles y una cadena tardía de imágenes en Investigación. Se reutilizó la variante compacta de Sierra, se seleccionó el póster según la pantalla y se adelantó la petición de las imágenes principales solo al abrir el fragmento de Investigación.

| Archivo de partida | Bytes originales | Variante compacta | Variante mayor |
|---|---:|---:|---:|
| grupal_utec.png | 1 936 201 | 96 034 | 318 318 |
| expo_utec.png | 897 849 | — | 121 554 |
| ganadores.png de Quantum CTF | 756 865 | 28 254 | 76 206 |
| qhack_logo.png | 502 305 | 13 672 | 30 078 |
| condor_capucha.png | 1 650 040 | 66 042 | 140 818 |
| mascota.png | 191 120 | 29 822 | 79 072 |
| pinguino.png | 234 335 | 29 584 | 77 546 |
| marco-mayta.png | 60 818 | 6 674 | — |
| unete-sierra.webp | 197 666 | 47 624 | Original |
| agenda-sierra.webp | 180 654 | 81 226 | Original |

En una segunda revisión, la portada y la figura de UTEC pedían a la vez las versiones de 1518 y 800 px en escritorio. Ahora comparten la selección de resolución. La imagen del autor, de 40 px en pantalla, emplea una versión de 96 px que pesa 7104 bytes frente a los 44 284 bytes del favicon original. Las variantes conservan los archivos editoriales. También se derivaron versiones para Costa, Selva, el oso, los ponentes, el campus PUCP y el Valle Sagrado. Los formatos locales WOFF2 se conservaron, incluida la única precarga de League Spartan. Las ilustraciones SVG e iconos siguen siendo vectoriales.

Los cuatro vídeos activos pasaron de **8 303 488 a 6 567 995 bytes** en conjunto, una reducción del 20,9 %. Conservan H.264, resolución, proporción y 24 FPS. Se retiró el audio del fondo que aún lo incluía. Las versiones anteriores están en Git. SSIM corresponde a la comparación de fotogramas de cada vídeo con su fuente.

| Vídeo | Resolución | Duración | Bitrate final | Bytes antes | Bytes después | SSIM |
|---|---|---:|---:|---:|---:|---:|
| fondos/quantum-mobile.mp4 | 590 × 740 | 4,96 s | 1,22 Mbit/s | 905 771 | 760 050 | 0,9803 |
| fondos/quantum.mp4 | 1728 × 992 | 5 s | 4,44 Mbit/s | 3 235 452 | 2 774 041 | 0,9814 |
| portada/quantum-loop-mobile.mp4 | 590 × 740 | 4,21 s | 1,24 Mbit/s | 749 892 | 653 195 | 0,9785 |
| portada/quantum-loop.mp4 | 1728 × 992 | 4,21 s | 4,52 Mbit/s | 3 412 373 | 2 380 709 | 0,9813 |

Se conservaron dos originales sin uso en las rutas medidas. `places.mp4` tiene 1830 × 800, 30 FPS y 15 s. `quantu.mp4` tiene 1280 × 720, 24 FPS, unos 5 s y una pista AAC.

### CPU, GPU y código

Los lienzos de estrellas, nieve, esfera de Bloch, Valores y Reglamento, y el giro automático del globo comparten un reloj de actividad. El reloj se detiene cuando no hay tareas visibles. La calidad se adapta con ventanas de tiempos de fotograma. En Valores solo se restaura la franja animada del fondo en cada fotograma. Los controles manuales del globo conservan su respuesta propia. Se redujo la exigencia de desenfoque de la cabecera de Misión al nivel compartido de las páginas editoriales. Las imágenes de fondo y la página de eventos conservan las máscaras.

Three.js sigue bajo demanda en Noticias. El módulo del globo ocupa 130,83 KiB gzip y supera los 500 kB minificados sin comprimir. Vite avisa de su tamaño. El módulo de Navidad y su CSS suman 5,42 KiB gzip. El JS inicial de Inicio pasó de 113 a 116 KiB gzip y el CSS de 14 a 15 KiB, redondeados hacia arriba. Es el coste de añadir el sistema de temporada y los controles globales. En las demás rutas el crecimiento del JS inicial ronda 3 KiB.

No se añadieron dependencias de ejecución. Se incorporaron `lighthouse@13.9.1`, `puppeteer-core@26.3.0` y `sharp@0.35.6` al entorno de desarrollo. La aplicación usa React, React Router, Vite, Three.js, Web Animations API y CSS. El proyecto ya resuelve el desplazamiento con un reloj amortiguado y observadores.

### Seguimiento por tipo de página

| Páginas | Coste que sigue afectando a la puntuación | Comprobación recomendada |
|---|---|---|
| Inicio, Misión y Organización | El vídeo se carga al estar visible. La decodificación y la composición coinciden con el arranque de los lienzos. En Misión de escritorio se observaron valores aislados de TBT con una dispersión considerable. | Separar en la traza el hilo principal del trabajo del decodificador y comparar con un único proceso de navegador. |
| Equipo, Investigación y demás áreas | El servidor recibe `/sobre-nosotros` sin su fragmento. React resuelve después el área elegida. Los retratos, el módulo de equipo y los medios de cabecera compiten con los recursos del área. | Comparar una navegación por fragmento con una navegación interna ya hidratada. Mantener los enlaces históricos. |
| Noticias | La versión interactiva requiere inicializar WebGL, cargar la textura y compilar shaders al acercarse el globo. | Medir la primera interacción con GPU física y comprobar los tiempos del módulo dinámico. |
| Eventos y Únete | Varias imágenes y máscaras son visibles a la vez. | Revisar el candidato `currentSrc` en pantallas de densidad alta y las imágenes LCP al cambiar el ancho. |
| Artículos, Acerca de, Reglamento y detalles de noticias | La red local sigue teniendo un coste simulado y el TBT varía entre pasadas. | Usar las muestras individuales para distinguir variaciones de laboratorio de cambios continuos del código. |

### Archivos de la intervención

| Área | Archivos |
|---|---|
| Arranque y navegación | `index.html`, `src/main.jsx`, `src/App.jsx`, `src/index.css`, `src/hooks/useTheme.js`, `src/context/LanguageContext.jsx`, `src/components/Navbar.jsx` y `Navbar.css` |
| Movimiento | `src/animations/{animationConfig,parallax,reveal,usePageMotion,useRouteMotion}.js`, `motion.css`, `src/performance/quality.js` |
| Temporada | `public/seasons.json`, `src/seasons/calendar.js`, `SeasonController.jsx`, `SeasonMenu.jsx`, `christmas/{Christmas,Ornaments,Snow}.jsx` y `christmas.css` |
| Gráficos y medios | `src/components/{AmbienteInstitucional,CampoEstelar,MisionVision,NuestrosValores,ReglamentoEnergia,VideoBackground}.jsx`, `{curvedCarouselMotion,noticiasGlobo,valoresEscena}.js`, imágenes en `public/imagenes` y `src/assets`, cuatro MP4 en `public/videos` |
| Contenido existente | `src/components/{EventosSeccion,Miembrosequipo,NoticiasSeccion}.jsx`, `EventosSeccion.css`, `src/data/{eventos,fotos,galeria,mascotas,noticias}.js`, `src/pages/Investigacion.jsx`, `MisionVisionValores.css`, JSX y CSS de NoticiaDetalle, ProximosEventos y Solicitud |
| Generación y auditoría | `package.json`, `package-lock.json`, `scripts/{prerender,media,lab,performance,analyze,budgets,visual,layout,interactions,compare,regression.test}.mjs`, `.gitignore`, `.github/workflows/deploy.yml`, `public/.htaccess`, `vercel.json` y `docs/` |

Para reproducir las pruebas, consulta la [guía de optimización](OPTIMIZATION_GUIDE.md). El [sistema de animaciones](ANIMATION_SYSTEM.md) describe las directivas, la ubicación de los adornos y las fechas. Los [presupuestos](PERFORMANCE_BUDGETS.md) definen las condiciones de regresión.

## Validación adicional

### Comprobación con un único navegador

Para comprobar el efecto de la concurrencia se ejecutaron otras 24 navegaciones en serie. Se usó el perfil móvil oscuro original con tres repeticiones por vista en cada compilación. Se conservan por separado en [serial.csv](metrics/serial.csv). Las columnas de tiempo muestran medianas en milisegundos.

| Vista | Performance inicial → final | LCP inicial → final | TBT inicial → final |
|---|---:|---:|---:|
| Inicio | 100 → 100 | 1681 → 1612 | 14 → 5 |
| Misión | 97 → 100 | 2666 → 930 | 20 → 20 |
| Noticias | 99 → 98 | 1749 → 1750 | 95 → 139 |
| Investigación | 84 → 92 | 4408 → 3397 | 94 → 42 |

El equipo de prueba influye en las mediciones de bloqueo. Al ejecutar en serie, Inicio y Misión mantuvieron un TBT bajo. En Noticias persiste una regresión de 44 ms con el globo WebGL activo. Investigación mejoró su LCP en 1011 ms y todavía supera el límite de 2500 ms. Los resultados de la matriz completa se conservan íntegros.

### Composición en red lenta

Se inspeccionaron las 24 vistas a 390 y 1440 px con caché desactivada, 150 ms de latencia y una descarga de 1600 Kbit/s. El desplazamiento de Artículos en modo claro se atribuyó al pie que cambiaba de posición durante el montaje del contenido. Los registros suman eventos sin entrada reciente del usuario. La puntuación oficial de CLS se toma de Lighthouse.

| Ancho | Suma inicial | Suma final | Grabaciones |
|---|---:|---:|---|
| 390 px | 0,2261 | 0,0000 | [Antes](metrics/initial-articulos-390.webm) · [Después](metrics/final-articulos-390.webm) |
| 1440 px | 0,1269 | 0,0031 | [Antes](metrics/initial-articulos-1440.webm) · [Después](metrics/final-articulos-1440.webm) |

En las 48 cargas finales con red lenta, la mayor suma fue 0,0285. Los registros de [partida](metrics/layout-initial.json) y [llegada](metrics/layout-final.json) identifican cada nodo y su posición.

### Navegación y memoria

Las [pruebas funcionales](metrics/interactions.json) verificaron activación y retirada automáticas en ambas medianoches con el navegador en la zona horaria de Auckland, selección manual, color persistente, ausencia de descargas en modo desactivado, ocultación y reactivación de la pestaña y pausa del vídeo al salir de la cabecera. Se comprobó la ubicación de los adornos en el paisaje posterior al Hero.

También se probaron caracteres combinados, palabras, líneas, escalonado, exclusión dinámica, reducción de movimiento, reversibilidad, foco, teclado, cambio de idioma, filtros, redirección de Actividades, detalle y retroceso, explorador del lago, control del globo, carrusel, menú móvil y diálogos. Sin JavaScript se comprobó el texto de las 18 páginas y el documento 404. Las seis vistas por fragmento necesitan JavaScript para seleccionar el contenido del área.

La primera prueba de memoria conservaba referencias remotas del navegador de pruebas. Tras liberar esas referencias, seis ciclos de navegación, regreso y alternancia de Navidad mantuvieron 5058 nodos y 2328 listeners según CDP. El heap de JavaScript tras GC pasó de 9 803 064 a 10 601 408 bytes. Un recuento estable de nodos permite descartar una acumulación en ese recorrido, pero no certifica la ausencia de fugas de memoria.

En una [prueba prolongada](metrics/stress.json) independiente se alternó la temporada seis veces y se hicieron 22 viajes desde Noticias al detalle y de vuelta mediante el historial. En cada regreso, Chrome registró 1075 nodos y 497 escuchadores de eventos. La página mantuvo 608 elementos HTML, 20 animaciones y una sola capa navideña. Tras la recolección de basura, la memoria de JavaScript pasó de 5097 KiB en el primer regreso a 6086 KiB en el décimo y 6202 KiB en el último. Conviene vigilar ese crecimiento en sesiones más largas.

Las capturas de la compilación final muestran el [Hero con nieve y guirnalda](metrics/navidad-hero.jpg) y el árbol y el reno junto a Machu Picchu en [móvil](metrics/navidad-movil.jpg) y [escritorio](metrics/navidad-escritorio.jpg). La mediana de los recorridos fue de 60 FPS. El valor más bajo fue de 47,4 FPS en Eventos, en escritorio con modo oscuro y Navidad.

### Estado de los controles

Pasaron la compilación, ESLint, las cuatro pruebas unitarias, la inspección de rutas, el análisis de módulos, las interacciones, el recorrido visual y los anchos. El comando `npm run performance:check` devolvió error por LCP o TBT en **57 de 192 escenarios**. Los límites de transferencia, imágenes, fuentes, modelos, FCP y CLS se cumplieron. La comprobación temporal permanece separada de los controles estáticos de despliegue.

<!-- qperu-metrics -->

## Medición de producción

Se completaron 288 navegaciones iniciales y 576 finales de Lighthouse 13.9.1. Hay 24 vistas y 192 combinaciones finales. La mediana de Performance llegó a 100 en **94 de 192**. Alcanzaron 100 en Accesibilidad 192, en Buenas prácticas 192 y en SEO 192.

Para comparar el mismo contenido antes y después se toman las medianas de cada escenario original. La tabla resume la mediana de esos escenarios. La temperatura de la caché y el alcance de las descargas se detallan en el método.

| Perfil original | Performance | LCP | FCP | TBT | Transferencia | FPS de scroll |
|---|---:|---:|---:|---:|---:|---:|
| Móvil | 90,5 → 97,0 | 3362 → 2014 ms | 956 → 950 ms | 86 → 123 ms | 995 → 442 KiB | 60,0 → 60,0 |
| Escritorio | 99,0 → 100,0 | 811 → 625 ms | 294 → 290 ms | 0 → 0 ms | 1008 → 661 KiB | 60,0 → 60,0 |

## Desglose por tema

| Tema | Perfil | P | LCP ms | FCP ms | TBT ms | CLS máximo de las medianas | KiB | FPS |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Oscuro | Móvil | 97,0 | 2014 | 949 | 111 | 0,0036 | 440 | 60,0 |
| Oscuro | Escritorio | 100,0 | 625 | 293 | 0 | 0,0058 | 661 | 60,0 |
| Claro | Móvil | 97,0 | 2020 | 952 | 123 | 0,0036 | 445 | 60,0 |
| Claro | Escritorio | 100,0 | 628 | 288 | 0 | 0,0058 | 663 | 60,0 |
| Oscuro con Navidad | Móvil | 98,0 | 2025 | 948 | 112 | 0,0010 | 446 | 60,0 |
| Oscuro con Navidad | Escritorio | 100,0 | 633 | 290 | 0 | 0,0058 | 667 | 60,0 |
| Claro con Navidad | Móvil | 96,5 | 1992 | 945 | 137 | 0,0036 | 451 | 60,0 |
| Claro con Navidad | Escritorio | 100,0 | 634 | 290 | 0 | 0,0058 | 670 | 60,0 |

## Objetivos pendientes

Entre los 192 escenarios finales, 28 superan 2500 ms de LCP, 0 superan 1500 ms de FCP, 50 superan 100 ms de TBT y 0 superan 0,05 de CLS. En 15 recorridos se midieron menos de 59,5 FPS.

De las 96 comparaciones de Performance entre los modos originales, 63 mejoraron, 27 conservaron la puntuación y 6 bajaron. Los mayores descensos merecen seguimiento en una máquina dedicada.

- / · Oscuro · Móvil · P 99 → 88, TBT 120 → 442 ms, LCP 1743 → 1760 ms.
- /mision · Claro · Móvil · P 92 → 82, TBT 240 → 720 ms, LCP 2697 → 998 ms.
- /articulos · Oscuro · Móvil · P 99 → 95, TBT 27 → 259 ms, LCP 1998 → 816 ms.
- /reglamento · Oscuro · Móvil · P 99 → 97, TBT 94 → 167 ms, LCP 1862 → 1930 ms.
- /noticias · Oscuro · Móvil · P 88 → 87, TBT 458 → 486 ms, LCP 1768 → 1776 ms.

En UTEC móvil se registró una variación de -86,9 % en bytes transferidos al combinar los temas originales. El cambio de LCP fue 13661 → 2293 ms.

## Pruebas de interfaz

Se registraron 192 recorridos de ida y vuelta con recarga, y 1152 combinaciones de ancho, vista y tema. El detector encontró 0 incidencias en los recorridos y 0 en los cambios de tamaño. Comprueba desbordamientos, desplazamiento de Navbar, animaciones de profundidad duplicadas, encabezado, errores y recursos estacionales.

Navegaciones originales con algún recurso del paquete navideño descargado después del cambio — 0.

### Caché y cadencia

Estas medianas proceden de las cargas visuales y usan dos ventanas de observación diferentes. En frío se contabiliza el recorrido completo. En caliente se cuentan únicamente las peticiones terminadas al muestrear la recarga. El p95 corresponde al intervalo entre fotogramas en cada recorrido.

| Tema | Perfil | Recursos en frío KiB | Recursos al recargar KiB | FPS | p95 ms |
|---|---|---:|---:|---:|---:|
| Oscuro | Móvil | 615 | 6 | 60,0 | 16,8 |
| Oscuro | Escritorio | 629 | 6 | 60,0 | 16,8 |
| Claro | Móvil | 618 | 6 | 60,0 | 16,8 |
| Claro | Escritorio | 634 | 6 | 60,0 | 16,8 |
| Oscuro con Navidad | Móvil | 618 | 7 | 60,0 | 16,8 |
| Oscuro con Navidad | Escritorio | 630 | 7 | 60,0 | 16,8 |
| Claro con Navidad | Móvil | 621 | 7 | 60,0 | 16,8 |
| Claro con Navidad | Escritorio | 635 | 7 | 60,0 | 16,8 |

## Resultados por vista

Cada fila contiene la mediana de las pasadas de una combinación. Los corchetes indican mínimo y máximo de Performance cuando varían. P inicial compara con la paleta original del mismo color. Navidad se creó en esta revisión y carece de línea base propia. A, BP y SEO corresponden a las tres categorías restantes. Los tiempos están en ms y la transferencia de navegación en KiB. FPS procede de un recorrido independiente.

### `/`

| Perfil | Tema | P inicial | P final | A | BP | SEO | LCP | FCP | TBT | CLS | FPS | KiB |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Móvil | Oscuro | 99 [93–100] | 88 [87–92] | 100 | 100 | 100 | 1760 | 1129 | 442 | 0,0000 | 51,8 | 1449 |
| Móvil | Claro | 79 [69–81] | 93 [90–99] | 100 | 100 | 100 | 1704 | 954 | 315 | 0,0000 | 59,5 | 1454 |
| Móvil | Oscuro con Navidad | 99 [93–100] | 92 [75–100] | 100 | 100 | 100 | 1714 | 964 | 323 | 0,0000 | 58,8 | 1456 |
| Móvil | Claro con Navidad | 79 [69–81] | 98 [95–98] | 100 | 100 | 100 | 1648 | 1026 | 162 | 0,0000 | 59,3 | 1461 |
| Escritorio | Oscuro | 100 [94–100] | 100 [88–100] | 100 | 100 | 100 | 624 | 308 | 0 | 0,0006 | 58,9 | 3199 |
| Escritorio | Claro | 100 [96–100] | 100 [94–100] | 100 | 100 | 100 | 624 | 304 | 20 | 0,0006 | 59,7 | 3204 |
| Escritorio | Oscuro con Navidad | 100 [94–100] | 100 | 100 | 100 | 100 | 631 | 311 | 0 | 0,0006 | 59,7 | 3205 |
| Escritorio | Claro con Navidad | 100 [96–100] | 100 | 100 | 100 | 100 | 621 | 301 | 0 | 0,0006 | 60,0 | 3210 |

### `/acerca-de`

| Perfil | Tema | P inicial | P final | A | BP | SEO | LCP | FCP | TBT | CLS | FPS | KiB |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Móvil | Oscuro | 99 [96–100] | 100 [97–100] | 100 | 100 | 100 | 1891 | 948 | 47 | 0,0000 | 59,1 | 217 |
| Móvil | Claro | 97 [95–98] | 98 [97–99] | 100 | 100 | 100 | 1888 | 954 | 157 | 0,0000 | 60,0 | 217 |
| Móvil | Oscuro con Navidad | 99 [96–100] | 98 [97–100] | 100 | 100 | 100 | 1887 | 952 | 125 | 0,0000 | 60,0 | 224 |
| Móvil | Claro con Navidad | 97 [95–98] | 99 [99–100] | 100 | 100 | 100 | 1881 | 939 | 71 | 0,0000 | 60,0 | 224 |
| Escritorio | Oscuro | 100 | 100 | 100 | 100 | 100 | 474 | 290 | 0 | 0,0006 | 60,0 | 217 |
| Escritorio | Claro | 100 | 100 | 100 | 100 | 100 | 483 | 282 | 0 | 0,0006 | 60,0 | 217 |
| Escritorio | Oscuro con Navidad | 100 | 100 | 100 | 100 | 100 | 467 | 287 | 0 | 0,0006 | 60,0 | 224 |
| Escritorio | Claro con Navidad | 100 | 100 | 100 | 100 | 100 | 486 | 289 | 0 | 0,0006 | 60,0 | 224 |

### `/articulos`

| Perfil | Tema | P inicial | P final | A | BP | SEO | LCP | FCP | TBT | CLS | FPS | KiB |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Móvil | Oscuro | 99 [98–100] | 95 [95–96] | 100 | 100 | 100 | 816 | 816 | 259 | 0,0000 | 60,0 | 160 |
| Móvil | Claro | 87 [87–88] | 100 [98–100] | 100 | 100 | 100 | 789 | 789 | 82 | 0,0000 | 60,0 | 165 |
| Móvil | Oscuro con Navidad | 99 [98–100] | 100 [99–100] | 100 | 100 | 100 | 793 | 793 | 66 | 0,0000 | 60,0 | 166 |
| Móvil | Claro con Navidad | 87 [87–88] | 100 [99–100] | 100 | 100 | 100 | 791 | 791 | 59 | 0,0000 | 60,0 | 171 |
| Escritorio | Oscuro | 100 | 100 | 100 | 100 | 100 | 250 | 250 | 0 | 0,0006 | 60,0 | 160 |
| Escritorio | Claro | 96 | 100 | 100 | 100 | 100 | 248 | 248 | 0 | 0,0006 | 60,0 | 165 |
| Escritorio | Oscuro con Navidad | 100 | 100 | 100 | 100 | 100 | 263 | 263 | 0 | 0,0006 | 60,0 | 166 |
| Escritorio | Claro con Navidad | 96 | 100 | 100 | 100 | 100 | 243 | 243 | 0 | 0,0006 | 60,0 | 171 |

### `/eventos`

| Perfil | Tema | P inicial | P final | A | BP | SEO | LCP | FCP | TBT | CLS | FPS | KiB |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Móvil | Oscuro | 95 [92–95] | 96 [75–97] | 100 | 100 | 100 | 2606 | 974 | 67 | 0,0000 | 58,3 | 423 |
| Móvil | Claro | 94 [89–95] | 96 [93–97] | 100 | 100 | 100 | 2643 | 962 | 91 | 0,0000 | 60,0 | 428 |
| Móvil | Oscuro con Navidad | 95 [92–95] | 97 [96–97] | 100 | 100 | 100 | 2569 | 950 | 57 | 0,0000 | 60,0 | 430 |
| Móvil | Claro con Navidad | 94 [89–95] | 96 [94–97] | 100 | 100 | 100 | 2572 | 951 | 66 | 0,0000 | 60,0 | 435 |
| Escritorio | Oscuro | 100 [99–100] | 100 [98–100] | 100 | 100 | 100 | 722 | 302 | 0 | 0,0006 | 57,4 | 709 |
| Escritorio | Claro | 99 | 100 [99–100] | 100 | 100 | 100 | 700 | 300 | 0 | 0,0006 | 55,3 | 714 |
| Escritorio | Oscuro con Navidad | 100 [99–100] | 100 | 100 | 100 | 100 | 690 | 305 | 0 | 0,0006 | 47,4 | 716 |
| Escritorio | Claro con Navidad | 99 | 100 | 100 | 100 | 100 | 678 | 298 | 0 | 0,0006 | 56,4 | 721 |

### `/mision`

| Perfil | Tema | P inicial | P final | A | BP | SEO | LCP | FCP | TBT | CLS | FPS | KiB |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Móvil | Oscuro | 85 [73–88] | 97 [86–100] | 100 | 100 | 100 | 948 | 948 | 200 | 0,0000 | 52,3 | 956 |
| Móvil | Claro | 92 [72–95] | 82 [75–97] | 100 | 100 | 100 | 998 | 998 | 720 | 0,0000 | 60,0 | 961 |
| Móvil | Oscuro con Navidad | 85 [73–88] | 92 [92–95] | 100 | 100 | 100 | 947 | 947 | 356 | 0,0000 | 59,6 | 962 |
| Móvil | Claro con Navidad | 92 [72–95] | 93 [90–99] | 100 | 100 | 100 | 945 | 945 | 324 | 0,0000 | 60,0 | 967 |
| Escritorio | Oscuro | 99 [71–100] | 100 [75–100] | 100 | 100 | 100 | 317 | 317 | 0 | 0,0058 | 58,4 | 2985 |
| Escritorio | Claro | 73 [72–100] | 100 [63–100] | 100 | 100 | 100 | 309 | 309 | 16 | 0,0058 | 59,5 | 2990 |
| Escritorio | Oscuro con Navidad | 99 [71–100] | 100 [79–100] | 100 | 100 | 100 | 306 | 306 | 43 | 0,0058 | 60,0 | 2992 |
| Escritorio | Claro con Navidad | 73 [72–100] | 100 [90–100] | 100 | 100 | 100 | 300 | 300 | 53 | 0,0058 | 60,0 | 2997 |

### `/noticias`

| Perfil | Tema | P inicial | P final | A | BP | SEO | LCP | FCP | TBT | CLS | FPS | KiB |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Móvil | Oscuro | 88 [86–96] | 87 [86–88] | 100 | 100 | 100 | 1776 | 951 | 486 | 0,0000 | 60,0 | 568 |
| Móvil | Claro | 83 [76–88] | 92 [87–93] | 100 | 100 | 100 | 1766 | 941 | 337 | 0,0000 | 60,0 | 573 |
| Móvil | Oscuro con Navidad | 88 [86–96] | 87 [83–90] | 100 | 100 | 100 | 1793 | 968 | 509 | 0,0000 | 60,0 | 575 |
| Móvil | Claro con Navidad | 83 [76–88] | 87 [84–93] | 100 | 100 | 100 | 1768 | 943 | 504 | 0,0000 | 60,0 | 580 |
| Escritorio | Oscuro | 99 | 100 | 100 | 100 | 100 | 623 | 302 | 38 | 0,0008 | 60,0 | 921 |
| Escritorio | Claro | 99 [98–100] | 100 [99–100] | 100 | 100 | 100 | 632 | 306 | 43 | 0,0008 | 60,0 | 926 |
| Escritorio | Oscuro con Navidad | 99 | 100 [99–100] | 100 | 100 | 100 | 635 | 304 | 42 | 0,0008 | 60,0 | 928 |
| Escritorio | Claro con Navidad | 99 [98–100] | 100 [99–100] | 100 | 100 | 100 | 628 | 304 | 41 | 0,0008 | 60,0 | 933 |

### `/noticias/alianza-pucp`

| Perfil | Tema | P inicial | P final | A | BP | SEO | LCP | FCP | TBT | CLS | FPS | KiB |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Móvil | Oscuro | 96 [92–96] | 99 [99–100] | 100 | 100 | 100 | 2022 | 939 | 29 | 0,0000 | 60,0 | 248 |
| Móvil | Claro | 95 [93–96] | 99 [98–99] | 100 | 100 | 100 | 2037 | 941 | 28 | 0,0000 | 60,0 | 253 |
| Móvil | Oscuro con Navidad | 96 [92–96] | 99 [97–99] | 100 | 100 | 100 | 2055 | 965 | 14 | 0,0000 | 60,0 | 254 |
| Móvil | Claro con Navidad | 95 [93–96] | 99 [99–100] | 100 | 100 | 100 | 1985 | 928 | 29 | 0,0000 | 60,0 | 259 |
| Escritorio | Oscuro | 100 [92–100] | 100 | 100 | 100 | 100 | 589 | 289 | 0 | 0,0006 | 60,0 | 345 |
| Escritorio | Claro | 100 [91–100] | 100 | 100 | 100 | 100 | 580 | 280 | 0 | 0,0006 | 60,0 | 350 |
| Escritorio | Oscuro con Navidad | 100 [92–100] | 100 | 100 | 100 | 100 | 604 | 284 | 0 | 0,0006 | 60,0 | 352 |
| Escritorio | Claro con Navidad | 100 [91–100] | 100 | 100 | 100 | 100 | 571 | 274 | 0 | 0,0006 | 60,0 | 357 |

### `/noticias/computacion-cuantica-utec`

| Perfil | Tema | P inicial | P final | A | BP | SEO | LCP | FCP | TBT | CLS | FPS | KiB |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Móvil | Oscuro | 75 [74–75] | 99 [98–99] | 100 | 100 | 100 | 2256 | 941 | 17 | 0,0000 | 60,0 | 386 |
| Móvil | Claro | 75 [68–75] | 98 | 100 | 100 | 100 | 2331 | 947 | 33 | 0,0000 | 60,0 | 391 |
| Móvil | Oscuro con Navidad | 75 [74–75] | 98 | 100 | 100 | 100 | 2338 | 945 | 25 | 0,0000 | 60,0 | 393 |
| Móvil | Claro con Navidad | 75 [68–75] | 98 [98–99] | 100 | 100 | 100 | 2278 | 939 | 48 | 0,0000 | 60,0 | 398 |
| Escritorio | Oscuro | 88 [86–88] | 100 | 100 | 100 | 100 | 744 | 284 | 0 | 0,0006 | 60,0 | 603 |
| Escritorio | Claro | 88 [87–88] | 100 | 100 | 100 | 100 | 734 | 274 | 0 | 0,0006 | 60,0 | 608 |
| Escritorio | Oscuro con Navidad | 88 [86–88] | 100 | 100 | 100 | 100 | 738 | 278 | 0 | 0,0006 | 60,0 | 610 |
| Escritorio | Claro con Navidad | 88 [87–88] | 100 | 100 | 100 | 100 | 736 | 276 | 0 | 0,0006 | 60,0 | 615 |

### `/noticias/comunidad-en-tres-idiomas`

| Perfil | Tema | P inicial | P final | A | BP | SEO | LCP | FCP | TBT | CLS | FPS | KiB |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Móvil | Oscuro | 95 [88–95] | 99 | 100 | 100 | 100 | 2101 | 944 | 21 | 0,0000 | 60,0 | 267 |
| Móvil | Claro | 93 [67–94] | 99 | 100 | 100 | 100 | 2163 | 943 | 35 | 0,0000 | 60,0 | 272 |
| Móvil | Oscuro con Navidad | 95 [88–95] | 99 | 100 | 100 | 100 | 2117 | 958 | 21 | 0,0000 | 60,0 | 274 |
| Móvil | Claro con Navidad | 93 [67–94] | 99 [97–99] | 100 | 100 | 100 | 2187 | 937 | 43 | 0,0000 | 60,0 | 279 |
| Escritorio | Oscuro | 100 [99–100] | 100 | 100 | 100 | 100 | 625 | 285 | 0 | 0,0006 | 60,0 | 386 |
| Escritorio | Claro | 100 [99–100] | 100 | 100 | 100 | 100 | 596 | 276 | 0 | 0,0006 | 60,0 | 391 |
| Escritorio | Oscuro con Navidad | 100 [99–100] | 100 | 100 | 100 | 100 | 628 | 289 | 0 | 0,0006 | 60,0 | 392 |
| Escritorio | Claro con Navidad | 100 [99–100] | 100 | 100 | 100 | 100 | 641 | 301 | 0 | 0,0006 | 60,0 | 397 |

### `/noticias/convocatoria-voluntariado`

| Perfil | Tema | P inicial | P final | A | BP | SEO | LCP | FCP | TBT | CLS | FPS | KiB |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Móvil | Oscuro | 97 [97–98] | 100 | 100 | 100 | 100 | 937 | 937 | 27 | 0,0000 | 60,0 | 173 |
| Móvil | Claro | 97 [95–98] | 100 | 100 | 100 | 100 | 942 | 942 | 27 | 0,0000 | 60,0 | 178 |
| Móvil | Oscuro con Navidad | 97 [97–98] | 100 | 100 | 100 | 100 | 932 | 932 | 18 | 0,0000 | 60,0 | 180 |
| Móvil | Claro con Navidad | 97 [95–98] | 100 | 100 | 100 | 100 | 938 | 938 | 51 | 0,0000 | 60,0 | 185 |
| Escritorio | Oscuro | 100 | 100 | 100 | 100 | 100 | 283 | 283 | 0 | 0,0006 | 60,0 | 173 |
| Escritorio | Claro | 100 | 100 | 100 | 100 | 100 | 275 | 275 | 0 | 0,0006 | 60,0 | 178 |
| Escritorio | Oscuro con Navidad | 100 | 100 | 100 | 100 | 100 | 283 | 283 | 0 | 0,0006 | 60,0 | 180 |
| Escritorio | Claro con Navidad | 100 | 100 | 100 | 100 | 100 | 271 | 271 | 0 | 0,0006 | 60,0 | 185 |

### `/noticias/qiskit-fall-fest-tres-stages`

| Perfil | Tema | P inicial | P final | A | BP | SEO | LCP | FCP | TBT | CLS | FPS | KiB |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Móvil | Oscuro | 99 [99–100] | 100 [99–100] | 100 | 100 | 100 | 1859 | 944 | 14 | 0,0000 | 60,0 | 220 |
| Móvil | Claro | 99 | 100 [99–100] | 100 | 100 | 100 | 1893 | 943 | 37 | 0,0000 | 60,0 | 225 |
| Móvil | Oscuro con Navidad | 99 [99–100] | 100 [97–100] | 100 | 100 | 100 | 1882 | 947 | 60 | 0,0000 | 60,0 | 227 |
| Móvil | Claro con Navidad | 99 | 100 | 100 | 100 | 100 | 1833 | 931 | 49 | 0,0000 | 60,0 | 232 |
| Escritorio | Oscuro | 100 | 100 | 100 | 100 | 100 | 499 | 300 | 0 | 0,0006 | 60,0 | 220 |
| Escritorio | Claro | 100 | 100 | 100 | 100 | 100 | 481 | 281 | 0 | 0,0006 | 60,0 | 225 |
| Escritorio | Oscuro con Navidad | 100 | 100 | 100 | 100 | 100 | 412 | 272 | 0 | 0,0006 | 60,0 | 227 |
| Escritorio | Claro con Navidad | 100 | 100 | 100 | 100 | 100 | 475 | 277 | 0 | 0,0006 | 60,0 | 232 |

### `/noticias/qoders-qhack-2026`

| Perfil | Tema | P inicial | P final | A | BP | SEO | LCP | FCP | TBT | CLS | FPS | KiB |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Móvil | Oscuro | 85 [78–86] | 99 [99–100] | 100 | 100 | 100 | 1959 | 948 | 9 | 0,0000 | 60,0 | 242 |
| Móvil | Claro | 83 [80–84] | 99 [99–100] | 100 | 100 | 100 | 1936 | 940 | 33 | 0,0000 | 60,0 | 247 |
| Móvil | Oscuro con Navidad | 85 [78–86] | 100 | 100 | 100 | 100 | 1845 | 936 | 11 | 0,0000 | 60,0 | 248 |
| Móvil | Claro con Navidad | 83 [80–84] | 99 [99–100] | 100 | 100 | 100 | 1934 | 948 | 24 | 0,0000 | 60,0 | 253 |
| Escritorio | Oscuro | 99 | 100 | 100 | 100 | 100 | 508 | 303 | 0 | 0,0006 | 60,0 | 242 |
| Escritorio | Claro | 99 [98–99] | 100 | 100 | 100 | 100 | 504 | 284 | 0 | 0,0006 | 60,0 | 247 |
| Escritorio | Oscuro con Navidad | 99 | 100 | 100 | 100 | 100 | 472 | 276 | 0 | 0,0006 | 60,0 | 248 |
| Escritorio | Claro con Navidad | 99 [98–99] | 100 | 100 | 100 | 100 | 494 | 276 | 0 | 0,0006 | 60,0 | 253 |

### `/noticias/quantum-ctf-2026`

| Perfil | Tema | P inicial | P final | A | BP | SEO | LCP | FCP | TBT | CLS | FPS | KiB |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Móvil | Oscuro | 80 | 100 | 100 | 100 | 100 | 1707 | 935 | 7 | 0,0000 | 60,0 | 201 |
| Móvil | Claro | 79 [76–80] | 100 | 100 | 100 | 100 | 1528 | 928 | 21 | 0,0000 | 60,0 | 206 |
| Móvil | Oscuro con Navidad | 80 | 100 | 100 | 100 | 100 | 1710 | 929 | 6 | 0,0000 | 60,0 | 208 |
| Móvil | Claro con Navidad | 79 [76–80] | 100 | 100 | 100 | 100 | 1789 | 934 | 14 | 0,0000 | 60,0 | 213 |
| Escritorio | Oscuro | 99 [79–99] | 100 | 100 | 100 | 100 | 490 | 277 | 0 | 0,0006 | 60,0 | 248 |
| Escritorio | Claro | 98 [76–98] | 100 | 100 | 100 | 100 | 454 | 274 | 0 | 0,0006 | 60,0 | 253 |
| Escritorio | Oscuro con Navidad | 99 [79–99] | 100 | 100 | 100 | 100 | 488 | 272 | 0 | 0,0006 | 60,0 | 255 |
| Escritorio | Claro con Navidad | 98 [76–98] | 100 | 100 | 100 | 100 | 493 | 275 | 0 | 0,0006 | 60,0 | 260 |

### `/organizacion`

| Perfil | Tema | P inicial | P final | A | BP | SEO | LCP | FCP | TBT | CLS | FPS | KiB |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Móvil | Oscuro | 98 [97–98] | 98 [95–99] | 100 | 100 | 100 | 827 | 827 | 163 | 0,0000 | 60,0 | 935 |
| Móvil | Claro | 95 [93–96] | 99 [92–100] | 100 | 100 | 100 | 825 | 825 | 93 | 0,0000 | 60,0 | 940 |
| Móvil | Oscuro con Navidad | 98 [97–98] | 100 | 100 | 100 | 100 | 875 | 875 | 81 | 0,0000 | 60,0 | 942 |
| Móvil | Claro con Navidad | 95 [93–96] | 95 [95–96] | 100 | 100 | 100 | 816 | 816 | 258 | 0,0000 | 60,0 | 947 |
| Escritorio | Oscuro | 100 | 100 | 100 | 100 | 100 | 260 | 260 | 11 | 0,0006 | 60,0 | 2965 |
| Escritorio | Claro | 100 | 100 | 100 | 100 | 100 | 257 | 257 | 0 | 0,0006 | 60,0 | 2970 |
| Escritorio | Oscuro con Navidad | 100 | 100 | 100 | 100 | 100 | 271 | 271 | 0 | 0,0006 | 60,0 | 2971 |
| Escritorio | Claro con Navidad | 100 | 100 | 100 | 100 | 100 | 272 | 272 | 6 | 0,0006 | 60,0 | 2976 |

### `/proximos-eventos`

| Perfil | Tema | P inicial | P final | A | BP | SEO | LCP | FCP | TBT | CLS | FPS | KiB |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Móvil | Oscuro | 92 | 99 | 100 | 100 | 100 | 2006 | 956 | 29 | 0,0000 | 60,0 | 404 |
| Móvil | Claro | 85 [85–86] | 98 [96–99] | 100 | 100 | 100 | 2003 | 953 | 127 | 0,0000 | 60,0 | 409 |
| Móvil | Oscuro con Navidad | 92 | 99 [97–99] | 100 | 100 | 100 | 1995 | 945 | 96 | 0,0000 | 60,0 | 410 |
| Móvil | Claro con Navidad | 85 [85–86] | 99 | 100 | 100 | 100 | 1999 | 949 | 53 | 0,0000 | 60,0 | 415 |
| Escritorio | Oscuro | 100 | 100 | 100 | 100 | 100 | 650 | 290 | 0 | 0,0006 | 60,0 | 675 |
| Escritorio | Claro | 99 | 100 | 100 | 100 | 100 | 648 | 288 | 0 | 0,0006 | 60,0 | 680 |
| Escritorio | Oscuro con Navidad | 100 | 100 | 100 | 100 | 100 | 652 | 297 | 0 | 0,0006 | 60,0 | 682 |
| Escritorio | Claro con Navidad | 99 | 100 | 100 | 100 | 100 | 655 | 295 | 0 | 0,0006 | 60,0 | 687 |

### `/reglamento`

| Perfil | Tema | P inicial | P final | A | BP | SEO | LCP | FCP | TBT | CLS | FPS | KiB |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Móvil | Oscuro | 99 [92–99] | 97 [97–98] | 100 | 100 | 100 | 1930 | 955 | 167 | 0,0010 | 59,5 | 282 |
| Móvil | Claro | 94 [88–96] | 96 [90–98] | 100 | 100 | 100 | 1920 | 983 | 207 | 0,0000 | 60,0 | 288 |
| Móvil | Oscuro con Navidad | 99 [92–99] | 98 [98–100] | 100 | 100 | 100 | 1843 | 943 | 130 | 0,0010 | 60,0 | 289 |
| Móvil | Claro con Navidad | 94 [88–96] | 95 [92–97] | 100 | 100 | 100 | 1960 | 973 | 246 | 0,0010 | 60,0 | 294 |
| Escritorio | Oscuro | 100 | 100 [98–100] | 100 | 100 | 100 | 687 | 287 | 28 | 0,0010 | 60,0 | 507 |
| Escritorio | Claro | 99 | 100 | 100 | 100 | 100 | 686 | 286 | 0 | 0,0010 | 60,0 | 512 |
| Escritorio | Oscuro con Navidad | 100 | 100 | 100 | 100 | 100 | 681 | 283 | 0 | 0,0010 | 60,0 | 514 |
| Escritorio | Claro con Navidad | 99 | 100 | 100 | 100 | 100 | 723 | 283 | 0 | 0,0010 | 60,0 | 519 |

### `/sobre-nosotros`

| Perfil | Tema | P inicial | P final | A | BP | SEO | LCP | FCP | TBT | CLS | FPS | KiB |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Móvil | Oscuro | 91 [84–91] | 97 [96–99] | 100 | 100 | 100 | 2254 | 970 | 145 | 0,0036 | 60,0 | 1098 |
| Móvil | Claro | 91 [89–91] | 97 [90–98] | 100 | 100 | 100 | 2232 | 966 | 140 | 0,0036 | 60,0 | 1103 |
| Móvil | Oscuro con Navidad | 91 [84–91] | 95 [91–96] | 100 | 100 | 100 | 2220 | 997 | 231 | 0,0000 | 60,0 | 1105 |
| Móvil | Claro con Navidad | 91 [89–91] | 93 [91–96] | 100 | 100 | 100 | 2255 | 946 | 290 | 0,0036 | 60,0 | 1110 |
| Escritorio | Oscuro | 99 | 100 | 100 | 100 | 100 | 298 | 298 | 0 | 0,0028 | 60,0 | 3203 |
| Escritorio | Claro | 99 [98–99] | 100 | 100 | 100 | 100 | 287 | 287 | 8 | 0,0028 | 60,0 | 3208 |
| Escritorio | Oscuro con Navidad | 99 | 100 | 100 | 100 | 100 | 303 | 303 | 0 | 0,0028 | 60,0 | 3210 |
| Escritorio | Claro con Navidad | 99 [98–99] | 100 | 100 | 100 | 100 | 325 | 325 | 5 | 0,0027 | 60,0 | 3215 |

### `/sobre-nosotros#area-academica`

| Perfil | Tema | P inicial | P final | A | BP | SEO | LCP | FCP | TBT | CLS | FPS | KiB |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Móvil | Oscuro | 92 [80–92] | 94 [93–94] | 100 | 100 | 100 | 2194 | 967 | 241 | 0,0000 | 60,0 | 1103 |
| Móvil | Claro | 91 [90–92] | 94 [93–96] | 100 | 100 | 100 | 2156 | 959 | 243 | 0,0000 | 60,0 | 1103 |
| Móvil | Oscuro con Navidad | 92 [80–92] | 98 [97–98] | 100 | 100 | 100 | 2181 | 947 | 100 | 0,0000 | 60,0 | 1110 |
| Móvil | Claro con Navidad | 91 [90–92] | 96 [93–97] | 100 | 100 | 100 | 2209 | 963 | 195 | 0,0000 | 60,0 | 1110 |
| Escritorio | Oscuro | 99 [96–99] | 99 | 100 | 100 | 100 | 859 | 299 | 3 | 0,0000 | 60,0 | 3208 |
| Escritorio | Claro | 98 [71–99] | 99 | 100 | 100 | 100 | 845 | 292 | 0 | 0,0000 | 60,0 | 3208 |
| Escritorio | Oscuro con Navidad | 99 [96–99] | 99 | 100 | 100 | 100 | 856 | 291 | 1 | 0,0000 | 60,0 | 3215 |
| Escritorio | Claro con Navidad | 98 [71–99] | 99 | 100 | 100 | 100 | 910 | 300 | 8 | 0,0000 | 60,0 | 3215 |

### `/sobre-nosotros#area-investigacion`

| Perfil | Tema | P inicial | P final | A | BP | SEO | LCP | FCP | TBT | CLS | FPS | KiB |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Móvil | Oscuro | 81 [72–82] | 83 [80–86] | 100 | 100 | 100 | 3764 | 962 | 298 | 0,0000 | 58,6 | 534 |
| Móvil | Claro | 82 [74–83] | 88 [87–88] | 100 | 100 | 100 | 3729 | 952 | 153 | 0,0000 | 60,0 | 534 |
| Móvil | Oscuro con Navidad | 81 [72–82] | 81 [77–85] | 100 | 100 | 100 | 3831 | 958 | 331 | 0,0000 | 60,0 | 541 |
| Móvil | Claro con Navidad | 82 [74–83] | 84 [80–84] | 100 | 100 | 100 | 3766 | 986 | 257 | 0,0000 | 59,8 | 541 |
| Escritorio | Oscuro | 100 [99–100] | 99 | 100 | 100 | 100 | 911 | 298 | 0 | 0,0000 | 60,0 | 646 |
| Escritorio | Claro | 99 [97–100] | 99 | 100 | 100 | 100 | 918 | 304 | 17 | 0,0006 | 60,0 | 646 |
| Escritorio | Oscuro con Navidad | 100 [99–100] | 99 | 100 | 100 | 100 | 924 | 300 | 0 | 0,0000 | 59,7 | 652 |
| Escritorio | Claro con Navidad | 99 [97–100] | 99 | 100 | 100 | 100 | 914 | 292 | 4 | 0,0000 | 60,0 | 652 |

### `/sobre-nosotros#area-legal`

| Perfil | Tema | P inicial | P final | A | BP | SEO | LCP | FCP | TBT | CLS | FPS | KiB |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Móvil | Oscuro | 90 [88–90] | 93 [88–94] | 100 | 100 | 100 | 2761 | 946 | 182 | 0,0000 | 60,0 | 1136 |
| Móvil | Claro | 85 [76–89] | 93 [90–95] | 100 | 100 | 100 | 2801 | 973 | 171 | 0,0000 | 60,0 | 1136 |
| Móvil | Oscuro con Navidad | 90 [88–90] | 92 [91–94] | 100 | 100 | 100 | 2701 | 946 | 226 | 0,0000 | 60,0 | 1143 |
| Móvil | Claro con Navidad | 85 [76–89] | 94 [92–95] | 100 | 100 | 100 | 2782 | 959 | 168 | 0,0000 | 60,0 | 1143 |
| Escritorio | Oscuro | 99 | 99 | 100 | 100 | 100 | 850 | 294 | 0 | 0,0000 | 60,0 | 3208 |
| Escritorio | Claro | 99 | 99 | 100 | 100 | 100 | 839 | 290 | 1 | 0,0000 | 60,0 | 3208 |
| Escritorio | Oscuro con Navidad | 99 | 99 | 100 | 100 | 100 | 898 | 295 | 43 | 0,0000 | 60,0 | 3215 |
| Escritorio | Claro con Navidad | 99 | 99 | 100 | 100 | 100 | 930 | 311 | 34 | 0,0000 | 60,0 | 3215 |

### `/sobre-nosotros#area-marketing`

| Perfil | Tema | P inicial | P final | A | BP | SEO | LCP | FCP | TBT | CLS | FPS | KiB |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Móvil | Oscuro | 88 [87–88] | 94 [90–96] | 100 | 100 | 100 | 2634 | 953 | 173 | 0,0000 | 60,0 | 1134 |
| Móvil | Claro | 86 [77–89] | 95 [88–96] | 100 | 100 | 100 | 2702 | 952 | 119 | 0,0000 | 60,0 | 1134 |
| Móvil | Oscuro con Navidad | 88 [87–88] | 91 [89–95] | 100 | 100 | 100 | 2788 | 972 | 247 | 0,0000 | 60,0 | 1140 |
| Móvil | Claro con Navidad | 86 [77–89] | 94 [90–95] | 100 | 100 | 100 | 2775 | 945 | 173 | 0,0000 | 60,0 | 1140 |
| Escritorio | Oscuro | 99 [98–99] | 100 | 100 | 100 | 100 | 755 | 293 | 0 | 0,0000 | 60,0 | 3239 |
| Escritorio | Claro | 99 | 100 | 100 | 100 | 100 | 758 | 294 | 2 | 0,0000 | 60,0 | 3239 |
| Escritorio | Oscuro con Navidad | 99 [98–99] | 100 | 100 | 100 | 100 | 794 | 301 | 0 | 0,0006 | 60,0 | 3245 |
| Escritorio | Claro con Navidad | 99 | 100 | 100 | 100 | 100 | 753 | 286 | 2 | 0,0000 | 60,0 | 3245 |

### `/sobre-nosotros#area-operaciones`

| Perfil | Tema | P inicial | P final | A | BP | SEO | LCP | FCP | TBT | CLS | FPS | KiB |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Móvil | Oscuro | 89 [65–92] | 90 [88–92] | 100 | 100 | 100 | 3171 | 955 | 199 | 0,0000 | 60,0 | 1147 |
| Móvil | Claro | 90 [88–91] | 92 [91–92] | 100 | 100 | 100 | 3171 | 953 | 146 | 0,0000 | 60,0 | 1147 |
| Móvil | Oscuro con Navidad | 89 [65–92] | 90 [87–95] | 100 | 100 | 100 | 3258 | 963 | 189 | 0,0000 | 60,0 | 1154 |
| Móvil | Claro con Navidad | 90 [88–91] | 89 [87–90] | 100 | 100 | 100 | 3283 | 957 | 208 | 0,0000 | 60,0 | 1154 |
| Escritorio | Oscuro | 99 | 99 [99–100] | 100 | 100 | 100 | 890 | 307 | 2 | 0,0006 | 60,0 | 3252 |
| Escritorio | Claro | 99 [98–99] | 99 | 100 | 100 | 100 | 926 | 306 | 7 | 0,0000 | 60,0 | 3252 |
| Escritorio | Oscuro con Navidad | 99 | 99 | 100 | 100 | 100 | 869 | 286 | 2 | 0,0000 | 60,0 | 3259 |
| Escritorio | Claro con Navidad | 99 [98–99] | 99 | 100 | 100 | 100 | 904 | 313 | 1 | 0,0000 | 60,0 | 3259 |

### `/sobre-nosotros#area-relaciones`

| Perfil | Tema | P inicial | P final | A | BP | SEO | LCP | FCP | TBT | CLS | FPS | KiB |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Móvil | Oscuro | 87 [81–90] | 92 [89–92] | 100 | 100 | 100 | 3307 | 949 | 78 | 0,0000 | 60,0 | 1155 |
| Móvil | Claro | 83 [81–90] | 87 [81–88] | 100 | 100 | 100 | 3382 | 960 | 266 | 0,0000 | 60,0 | 1155 |
| Móvil | Oscuro con Navidad | 87 [81–90] | 91 [90–91] | 100 | 100 | 100 | 3390 | 980 | 132 | 0,0000 | 60,0 | 1162 |
| Móvil | Claro con Navidad | 83 [81–90] | 89 [88–90] | 100 | 100 | 100 | 3393 | 946 | 184 | 0,0000 | 60,0 | 1162 |
| Escritorio | Oscuro | 99 | 99 | 100 | 100 | 100 | 896 | 295 | 19 | 0,0000 | 60,0 | 3244 |
| Escritorio | Claro | 99 [98–99] | 99 | 100 | 100 | 100 | 985 | 320 | 13 | 0,0000 | 60,0 | 3244 |
| Escritorio | Oscuro con Navidad | 99 | 99 | 100 | 100 | 100 | 958 | 303 | 0 | 0,0000 | 60,0 | 3251 |
| Escritorio | Claro con Navidad | 99 [98–99] | 99 | 100 | 100 | 100 | 931 | 295 | 32 | 0,0000 | 60,0 | 3251 |

### `/solicitud`

| Perfil | Tema | P inicial | P final | A | BP | SEO | LCP | FCP | TBT | CLS | FPS | KiB |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Móvil | Oscuro | 83 [81–83] | 96 [95–97] | 100 | 100 | 100 | 2659 | 967 | 43 | 0,0000 | 59,5 | 456 |
| Móvil | Claro | 82 | 97 [95–97] | 100 | 100 | 100 | 2647 | 950 | 48 | 0,0000 | 60,0 | 461 |
| Móvil | Oscuro con Navidad | 83 [81–83] | 95 [94–97] | 100 | 100 | 100 | 2643 | 958 | 186 | 0,0000 | 60,0 | 463 |
| Móvil | Claro con Navidad | 82 | 97 [96–99] | 100 | 100 | 100 | 2632 | 941 | 111 | 0,0000 | 60,0 | 468 |
| Escritorio | Oscuro | 99 | 100 | 100 | 100 | 100 | 675 | 284 | 0 | 0,0006 | 60,0 | 593 |
| Escritorio | Claro | 99 | 100 | 100 | 100 | 100 | 683 | 290 | 0 | 0,0006 | 60,0 | 598 |
| Escritorio | Oscuro con Navidad | 99 | 100 | 100 | 100 | 100 | 687 | 294 | 0 | 0,0006 | 60,0 | 600 |
| Escritorio | Claro con Navidad | 99 | 100 | 100 | 100 | 100 | 698 | 286 | 0 | 0,0006 | 60,0 | 605 |
