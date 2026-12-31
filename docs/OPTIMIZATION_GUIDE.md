# Guía de optimización y validación

## Repetir la auditoría

Usa Node compatible con la versión del repositorio, npm y una instalación local de Chrome o Chromium. El flujo de despliegue usa Node 24.11.1. El laboratorio de esta entrega usó Node 26.13.0. Si el ejecutable está en otra carpeta, define `CHROME_PATH`. Las herramientas de auditoría solo se instalan como dependencias de desarrollo.

```sh
npm ci --legacy-peer-deps
npm test
npm run lint
npm run build
npm run audit:routes
npm run analyze
npm run performance
npm run performance:check
npm run test:ui
npm run test:visual
npm run test:widths
npm run test:layout
```

- `build` genera la aplicación, el renderizador SSR, el mapa de sitio, 18 documentos públicos y el documento 404. Los seis fragmentos de áreas comparten el HTML de Equipo. La navegación cliente determina el área correspondiente.
- `audit:routes` lee el sitemap y `AREAS`, comprueba H1, canonical, description, el hash de seguridad y los recursos de inicio. `analyze` añade los módulos opcionales. El flujo de GitHub ejecuta las pruebas de lógica y los presupuestos estáticos antes del paso de FTP.
- `performance` inicia Vite Preview sobre la salida compilada, selecciona cada variante mediante las preferencias públicas y abre una página nueva por medición. Lighthouse ejecuta las cuatro categorías con los perfiles estándar. Un error de ejecución o una vista distinta de la solicitada hace fallar la prueba.
- `performance:mobile` y `performance:desktop` seleccionan un perfil. Usa una carpeta `RESULTS` distinta en ejecuciones independientes. El comando combinado reúne los dos perfiles. `performance:check` valida la cobertura y los presupuestos por mediana, incluso cuando la ruta funciona correctamente.
- `test:ui` automatiza la activación y retirada de Navidad, el teclado, filtros, retroceso, diálogos, globo, cámara del lago, carrusel, controles de vídeo, accesibilidad sin JavaScript y ciclos de navegación con observación de memoria.
- `test:visual` registra desplazamiento, intervalos entre fotogramas, cargas fría y repetida, estabilidad de la barra y errores. Añade `-- --screenshots` para guardar capturas. `test:widths` recorre 320, 360, 375, 390, 430, 768, 1024, 1280, 1366, 1440, 1920 y 2560 px con las cuatro configuraciones. El resultado refleja emulación de Chrome.
- `test:layout` inspecciona las 24 vistas en modo claro con 150 ms de latencia, 1600 Kbit/s de bajada y caché desactivada. El registro suma todos los cambios de layout sin interacción y guarda los nodos y posiciones afectados. Esta suma es un diagnóstico adicional al CLS de Lighthouse. Con `-- --record` y `FFMPEG_PATH` genera dos grabaciones de Artículos para comparar cambios en la hidratación.
- Los datos se guardan en `.audit/` de forma predeterminada. Conserva por separado las carpetas de cada revisión. Evita ejecutar pruebas de FPS durante Lighthouse. La saturación de CPU y el renderizado de vídeo afectan a los resultados.

## Acotar un problema

Este ejemplo de PowerShell deja tres mediciones para Inicio e Investigación en los dos temas oscuros. Usa las mismas variables en la verificación.

```powershell
$env:RESULTS = '.audit/prueba-1'
$env:THEMES = 'dark,dark-xmas'
$env:ROUTE = '^/$|#area-investigacion$'
$env:RUNS = '3'
$env:PARALLEL = '1'
npm run performance:mobile
npm run performance:check -- mobile
```

`DIST` permite apuntar a una copia inmutable de una compilación previa. `PARALLEL` tiene un valor predeterminado de uno. Aumentarlo crea procesos y navegadores independientes. Para comparar dos revisiones, usa el mismo grado de concurrencia. `npm run performance -- --resume` retoma las combinaciones pendientes del mismo directorio. Úsalo solo con la misma compilación, los mismos filtros y la misma concurrencia. Cada invocación normal inicia registros nuevos.

Para generar las tablas de un par de ejecuciones completas, usa `npm run performance:report -- carpeta-inicial carpeta-final carpeta-salida`. La carpeta inicial debe contener los dos temas originales. La final debe contener también sus variantes navideñas. Se necesitan los registros de Lighthouse de ambas versiones, sus recorridos visuales y la matriz de anchos final.

## Diagnóstico por síntoma

| Síntoma | Comprobación | Acción |
|---|---|---|
| LCP elevado | En Network, localizar la imagen candidata y leer el iniciador. Comparar el documento y el CSS del primer encuadre. | Revisar `sizes`, el formato y la prioridad del recurso. Dar prioridad alta solo al recurso protagonista. |
| CLS al cambiar de tema | En Performance, inspeccionar los nodos de cada evento de desplazamiento. Probar una recarga con modo claro guardado. | Conservar la misma estructura SSR y las dimensiones del contenido. Comprobar las métricas de fuentes. |
| TBT o fotogramas largos | Comparar la misma vista con desplazamiento, vídeo y escena 3D. Separar escritura de DOM, composición y JavaScript con una traza. | Revisar `quality.js`, el área de repintado, los filtros y el trabajo al montar. Validar el cambio en la experiencia real. |
| Crecimiento de memoria | Repetir navegación y alternar Navidad. Comparar memoria tras GC, nodos separados, listeners y contextos WebGL. | Desconectar observadores, revertir animaciones y liberar los recursos exclusivos de cada escena. |
| No aparece Navidad | Comprobar `/seasons.json`, fecha de Lima, apertura de la convocatoria y preferencia local. | Tras la apertura, Navidad se desactiva. Usar `npm run test:ui` para simular la transición. Las variantes `-xmas` del laboratorio simulan el día anterior a la apertura. |

## Recursos y renderizado

**Imágenes.** Conserva los originales. Añade las variantes a `scripts/media.mjs` y ejecuta `npm run media` cuando una fuente cambie. Sharp rota según EXIF, conserva el alfa y evita ampliar. Los derivados WebP usan calidad 84 u 87 según el ancho. Verifica en el panel Red la variante que se descargó y comprueba la imagen a escala 1× y 2×.

**Vídeo.** Los cuatro bucles activos usan H.264 sin audio, `faststart` y alternativas de 590 × 740 y 1728 × 992. Conserva los tiempos del bucle y compara los extremos y la calidad con el original antes de sustituir un archivo. Los originales de la entrega anterior están en el historial de Git. Las fuentes y los pósteres usan la misma condición de orientación. Con movimiento reducido no se inicia la reproducción ambiental. El acceso a un vídeo por código debe observar la cabecera que lo contiene, incluso si se monta después de la ruta.

**Fuentes.** Se conservan las seis fuentes locales WOFF2 y sus licencias. Solo se precarga League Spartan variable de 24 020 bytes. Las demás familias se solicitan cuando el CSS las necesita. Revisa español, inglés, quechua, signos matemáticos y selección de texto antes de cambiar los subconjuntos.

**Gráficos.** El globo de Noticias importa Three.js al acercarse al viewport. La esfera usa geometría procedural con textura y dos órbitas. La esfera de Bloch y Machu Picchu se dibujan en Canvas. El explorador cultural mantiene su cámara y sus capas. No hay archivos de modelos GLB a los que aplicar Draco. Reserva el reloj compartido para el movimiento ambiental. Los controles manuales mantienen respuesta independiente. La ilustración estática se repinta cuando cambia su superficie.

| Nivel | DPR máximo general | Densidad de referencia | Profundidad relativa | Cadencia ambiental máxima | Segmentos de esfera |
|---|---:|---:|---:|---:|---:|
| Ultra | 2 | 100 % | 100 % | 40 FPS | 80 |
| Alto | 1,5 | 80 % | 100 % | 30 FPS | 72 |
| Medio | 1,25 | 58 % | 78 % | 24 FPS | 56 |
| Bajo | 1 | 34 % | 55 % | 18 FPS | 40 |

Los límites de cada lienzo pueden ser inferiores. El DPR en móvil nunca supera 1,25. La densidad de nieve mantiene un mínimo para que los copos sean reconocibles. El controlador mide intervalos de rAF en ventanas de 1,5 s mientras hay actividad. Dos ventanas con más del 22 % de intervalos superiores a 24 ms reducen un nivel. Seis ventanas por debajo del 4 % recuperan un nivel hasta el límite inicial. Los periodos de más de 500 ms se excluyen. Los FPS de desplazamiento se miden aparte.

## Publicación

Conserva `public/.htaccess` en el destino Apache y `vercel.json` para Vercel. Las rutas con hash de Vite admiten caché inmutable de un año. Para los archivos públicos estables se usa una semana. En Apache se solicita revalidación del HTML, Brotli si está disponible o gzip en su defecto. El calendario pide `no-store`. Verifica las cabeceras efectivas en el servidor de destino. La vista previa local no reproduce estos servidores.

El arranque de `index.html` restaura la paleta antes de pintar y solicita los dos recursos principales si el fragmento corresponde a Investigación. Si cambia el código inline, actualiza su hash SHA-256 en ambas políticas CSP. El analizador comprueba el HTML compilado.

Para medir INP de campo hace falta instrumentación de interacciones reales o datos de CrUX con cobertura. Separa los percentiles 75 por tipo de dispositivo y revisa el periodo de observación. TBT describe bloqueo durante la carga en laboratorio.
