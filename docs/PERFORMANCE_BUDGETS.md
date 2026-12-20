# Presupuestos de rendimiento

La fuente ejecutable es [scripts/budgets.mjs](../scripts/budgets.mjs). El análisis estático controla los recursos que referencia directamente el HTML generado. El análisis de navegación usa los bytes transferidos por Lighthouse para cada recurso. Un KiB equivale a 1024 bytes.

## Coste por ruta

Los dos primeros pares indican el peso comprimido de JavaScript y CSS de la compilación de partida, seguido del límite de regresión. Las otras dos columnas limitan la transferencia total de imágenes y de la navegación. Las vistas de áreas comparten los módulos de arranque de Equipo.

| Página | JS inicial / límite | CSS inicial / límite | Imágenes | Navegación |
|---|---:|---:|---:|---:|
| Inicio | 113 / 120 | 14 / 17 | 760 | 3700 |
| Acerca de | 96 / 103 | 9 / 12 | 95 | 280 |
| Misión, visión y valores | 104 / 110 | 15 / 18 | 150 | 3200 |
| Organización | 94 / 100 | 7 / 10 | 150 | 3150 |
| Equipo | 103 / 110 | 13 / 16 | 540 | 3550 |
| Académica, Relaciones, Legal, Marketing y Operaciones | 103 / 110 | 13 / 16 | 540 | 3550 |
| Investigación | 103 / 110 | 13 / 16 | 510 | 735 |
| Eventos | 100 / 106 | 12 / 14 | 710 | 900 |
| Próximos eventos | 99 / 106 | 10 / 13 | 800 | 980 |
| Noticias | 98 / 105 | 10 / 13 | 780 | 1200 |
| Artículos | 94 / 100 | 7 / 10 | 55 | 215 |
| Reglamento | 102 / 109 | 10 / 13 | 365 | 600 |
| Únete | 99 / 106 | 11 / 14 | 825 | 1024 |
| Detalles de noticias | 95 / 102 | 12 / 15 | 450 | 650 |
| Noticia de UTEC | 95 / 102 | 12 / 15 | 530 | 720 |
| Nueva ruta sin regla propia | — / 120 | — / 18 | 550 | 1200 |

Los límites de arranque admiten unos pocos KiB para el controlador de temporada, los observadores y las transiciones. Los de transferencia contemplan el vídeo de escritorio y la variación en la cantidad de bytes que Chrome alcanza a descargar. La referencia inicial de UTEC fue de hasta 2979 KiB por visita y la de Inicio llegó a 4244 KiB. Cada ampliación debe indicar qué función la necesita y adjuntar las mediciones móvil y escritorio.

## Límites comunes

| Señal | Límite | Método |
|---|---:|---|
| Fuentes precargadas | 30 KiB | Gzip de las referencias del HTML |
| Fuentes solicitadas | 120 KiB | Transferencia de navegación |
| Módulo de Noticias con Three.js | 140 KiB | Gzip del módulo dinámico |
| Decoración de Navidad | 8 KiB | Suma gzip del JS y CSS dinámicos |
| Decoración con la temporada desactivada | 0 descargas | Peticiones de la navegación |
| Modelos externos GLB, glTF y KTX2 | 512 KiB | Transferencia, reserva para recursos futuros |
| FCP | 1500 ms | Mediana por ruta, dispositivo y tema |
| LCP | 2500 ms | Mediana por ruta, dispositivo y tema |
| TBT | 100 ms | Mediana por ruta, dispositivo y tema |
| CLS | 0,05 | Mediana de Lighthouse, con objetivo de campo de 0,1 |
| Fluidez en pantalla de 60 Hz | 16,67 ms por fotograma | Intervalos de rAF y percentil 95 en la prueba de desplazamiento |
| INP | 200 ms | Percentil 75 de usuarios reales cuando existan datos |

La meta de calidad de Lighthouse es 100 en cada categoría. Los controles estáticos son reproducibles durante el despliegue. El control de tiempos e imágenes se ejecuta por separado sobre mediciones del navegador, porque depende de la CPU, la concurrencia y la respuesta del servidor.

## Usar los controles

1. Ejecuta `npm run build` y `npm run analyze`. Si una ruta supera el presupuesto estático, revisa primero los módulos compartidos, enlaces de precarga y hojas de estilo.
2. Ejecuta `npm run performance` y luego `npm run performance:check` con el mismo directorio de resultados. Se exigen al menos tres registros distintos por grupo. La salida muestra cada incumplimiento y el comando devuelve un código de error si queda alguno.
3. Ejecuta `npm run test:visual` y `npm run test:widths`. Compara la cadencia, el consumo con caché y los desplazamientos con la referencia guardada. Usa `npm run test:ui` para revisar la liberación de escenas y la respuesta al teclado.
4. Al cambiar los límites, actualiza tanto el archivo de reglas como esta tabla. Conserva la serie previa y explica la causa de cada diferencia.

Los resultados de la entrega y las desviaciones de estos objetivos se encuentran en [el informe](PERFORMANCE_REPORT.md).
