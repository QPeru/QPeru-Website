# QPerú · Reporte semanal del 14 al 20 de diciembre de 2026

Durante la semana, QPerú incorporó páginas individuales para las noticias, un reconocimiento a Qoders y un modo navideño compatible con los temas claro y oscuro. También se unificaron las animaciones y se redujo el tiempo de carga del contenido principal en móvil.

La rama `main` registró **29 commits** en horario de Lima. De ellos, **16 corresponden a las dos entregas que realicé el domingo 20**. El listado incluye el resto de los cambios de la semana para dar contexto.

## Actividades por día

### Martes 15 · 5 commits

- Se organizaron las imágenes y los videos por tema y se actualizaron sus rutas en la aplicación.
- Se ajustaron los colores de las áreas de Equipo y los controles de Investigación, Próximos Eventos y Reglamento.
- Se centraron los paneles de Costa, Sierra y Selva en Únete y se añadió una transición diagonal para revelar los paisajes.
- Se publicó la noticia sobre la clasificación de Qoders entre los 70 mejores equipos del mundo en QHack 2026.
- Se preparó una primera celebración en Inicio con globos y confeti.

### Miércoles 16 · 3 commits

- Se unificó la presentación de las noticias en el listado y se conservó la portada de Qoders.
- Se sustituyó la celebración inicial por una ventana de reconocimiento con el volcán Misti, la mascota de QPerú, los integrantes del equipo y las cifras de la competencia.
- Se integró el reconocimiento en Inicio para mostrarlo una vez por sesión.

### Jueves 17 · 3 commits

- Se actualizó el directorio de Equipo y se retiraron las fotografías del perfil dado de baja.
- Cada noticia pasó a tener una página propia con portada, contenido y una dirección que se puede compartir.
- Se generó el HTML de las noticias durante la compilación y se añadieron sus enlaces al mapa del sitio para facilitar la indexación.

### Domingo 20 · 18 commits

#### Primera entrega · Animaciones globales · 8 commits

- Implementé siete capas de parallax con desplazamientos limitados por sección. Ajusté la intensidad según el tamaño de pantalla y la preferencia de movimiento reducido.
- Incorporé revelados por letras, palabras y líneas según la jerarquía del texto. Conservé la selección, la copia y la lectura con tecnologías de asistencia.
- Coordiné las entradas al cambiar de página y al cargar contenido dinámico para evitar que los textos vuelvan a ocultarse al retroceder.
- Integré el movimiento en la portada, las estrellas, los Andes, Misión, Visión, Valores, el lago Titicaca y los modelos de Investigación. En Noticias, limité el desplazamiento de las fotos a sus contenedores.

#### Segunda entrega · Rendimiento, navegación y Navidad · 8 commits

- Corregí los saltos de contenido al cargar el tema claro. Suavicé las transiciones entre páginas y restauré la posición de lectura al volver atrás.
- Preparé imágenes WebP de distintos tamaños para Noticias, Equipo, Eventos y Únete. Los cuatro videos activos redujeron su peso conjunto un **20,9 %** y se pausan cuando salen de pantalla o se oculta la pestaña.
- Incorporé cuatro niveles de calidad gráfica que ajustan la resolución y la cantidad de partículas según el tiempo que tarda el navegador en dibujar cada fotograma.
- Implementé Navidad en los modos claro y oscuro. Los copos y la nevada sustituyen a las estrellas. Añadí luces, guirnaldas, calcetines, regalos y adornos andinos. Retiré a Papá Noel y trasladé el árbol y el reno de la portada al paisaje de Machu Picchu.
- Configuré la activación automática del 20 de diciembre de 2026 al 1 de enero de 2027 inclusive, en horario de Lima. El usuario también puede activar o desactivar la decoración desde el botón de tema.
- Añadí pruebas de navegación, accesibilidad, estabilidad visual y rendimiento. Integré las pruebas unitarias y los controles de tamaño en el flujo previo al despliegue.

#### Otros 2 commits del domingo

- Se ajustaron las cabeceras de Noticias, la navegación y la distribución de los elementos del explorador del Titicaca (`c393d43`).
- Se corrigió la puntuación del crédito de desarrollo web en el pie de página (`78bf773`).

El lunes 14, viernes 18 y sábado 19 no se registraron commits en `main`.

## Resultados de las pruebas

La auditoría del domingo cubrió **18 páginas públicas y 6 vistas de áreas**. Se realizaron 288 mediciones iniciales y 576 finales de Lighthouse. La comparación usa las medianas de los temas originales claro y oscuro antes y después de la optimización del domingo.

| Indicador | Móvil antes | Móvil después | Escritorio antes | Escritorio después |
|---|---:|---:|---:|---:|
| Rendimiento Lighthouse sobre 100 | 90,5 | 97 | 99 | 100 |
| Carga del contenido principal (LCP) | 3362 ms | 2014 ms | 811 ms | 625 ms |
| Tiempo total de bloqueo (TBT) | 86 ms | 123 ms | 0 ms | 0 ms |
| Datos transferidos | 995 KiB | 442 KiB | 1008 KiB | 661 KiB |

- **Calidad.** Las 576 mediciones finales alcanzaron 100 en accesibilidad, buenas prácticas y SEO. En rendimiento, 94 de las 192 combinaciones de vista, tema y dispositivo alcanzaron una mediana de 100.
- **Interfaz.** Se probaron 12 anchos entre 320 y 2560 px. En 1152 comprobaciones no se detectaron desbordamientos horizontales, desplazamientos de la barra de navegación ni duplicaciones de parallax.
- **Fluidez.** La mediana fue de 60 FPS. En 15 de los 192 recorridos se registraron menos de 59,5 FPS.
- **Pendientes.** El bloqueo en móvil aumentó de 86 a 123 ms. En 57 escenarios se superó el límite de carga de 2,5 s o el de bloqueo de 100 ms. Las pruebas se hicieron en laboratorio y no se dispuso de datos de interacción de usuarios reales.

## Fuentes y evidencias

- [Historial de la semana en GitHub](https://github.com/QPeru/QPeru-Website/compare/38336e8...78bf773) · [Primera entrega](https://github.com/QPeru/QPeru-Website/compare/a215d0e...bed31d1) · [Segunda entrega](https://github.com/QPeru/QPeru-Website/compare/c393d43...74c7ef7)
- [Informe por página y tema](../docs/PERFORMANCE_REPORT.md) · [Mediciones de Lighthouse](../docs/metrics/lighthouse.csv) · [Pruebas de desplazamiento](../docs/metrics/scroll.csv)
- [Sistema de animaciones y calendario navideño](../docs/ANIMATION_SYSTEM.md) · [Guía de optimización](../docs/OPTIMIZATION_GUIDE.md) · [Presupuestos de rendimiento](../docs/PERFORMANCE_BUDGETS.md)
- [Captura de la portada](../docs/metrics/navidad-hero.jpg) · [Navidad en móvil](../docs/metrics/navidad-movil.jpg) · [Navidad en escritorio](../docs/metrics/navidad-escritorio.jpg)
