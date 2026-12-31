# Movimiento y temporadas de QPerú

## Qué se ve en la primera carga

El servidor entrega el contenido en HTML. El primer encuadre prerenderizado conserva su texto y sus fotografías visibles durante la hidratación. Esto evita que el visitante vea primero el contenido, luego un hueco y por último una repetición de la entrada. El revelado completo se aplica al entrar en las secciones siguientes, al navegar dentro de la aplicación y al montar contenido nuevo. El navegador gestiona el desplazamiento y la selección de texto.

El Navbar conserva su altura. La transición entre páginas usa View Transitions para el contenido de `main` cuando el navegador ofrece las API necesarias. Al cambiar de ruta se descarta una transición pendiente después de 320 ms. En navegadores sin soporte se anima la opacidad del contenido nuevo durante 300 ms. El historial guarda hasta 50 posiciones por clave de React Router. Los enlaces con ancla conservan su destino.

## Cómo integrar una página

`ScrollManager` se monta con la página dentro de Suspense. El hook `usePageMotion` registra los elementos semánticos de `main` y `footer`, observa los cambios de contenido y cancela las animaciones al salir. El pie se incluye en la misma visita. Los diálogos y los controles que ya gestionan su propio movimiento se excluyen. Para una página con HTML semántico basta con añadir su ruta y su entrada de prerenderizado.

```jsx
<section data-scene>
  <p data-reveal="fade">{categoria}</p>
  <h1>{titulo}</h1>
  <p>{descripcion}</p>
  <div data-parallax="object" data-parallax-speed="0.4">
    <ModeloInteractivo />
  </div>
  <ul data-reveal="stagger">{tarjetas}</ul>
  <a className="btn" href={url} data-reveal-delay="0.75">{accion}</a>
  <div data-animation-disabled="true">{controlConMovimientoPropio}</div>
</section>
```

Cada capa sigue el progreso de su escena. El intervalo empieza cuando el borde superior de la escena alcanza la parte inferior de la ventana y acaba al salir por arriba. Las tarjetas tienen su propio intervalo. Se conserva el encuadre central y se limita la escala de los medios recortados. Aplica `overflow: clip` al marco de una imagen a sangre y asigna las capas de modelos interactivos al contenedor exterior.

| data-parallax | Velocidad de referencia | Límite de desplazamiento |
|---|---:|---:|
| background | 0,15 | 48 px |
| stars | 0,25 | 36 px |
| decoration | 0,40 | 26 px |
| object | 0,55 | 20 px |
| image | 0,75 | 14 px |
| card | 0,95 | 4 px |
| text | 1 | 0 px |

`src/animations/animationConfig.js` centraliza las velocidades, los porcentajes máximos y la composición de escenas. `parallax.js` interpola el progreso con una constante de tiempo de 460 ms en escritorio, 340 ms en tableta y 240 ms en móvil. Un único listener pasivo agenda trabajo cuando hay escenas próximas. El reloj se detiene al alcanzar el destino. El cambio de tamaño recalcula los límites sin leer la geometría en cada fotograma.

| data-reveal | Uso | Inicio | Duración | Intervalo |
|---|---|---:|---:|---:|
| graphic | Objetos gráficos | 80 ms | 960 ms | — |
| fade | Etiquetas | 120 ms | 500 ms | 40 ms |
| characters | H1 | 160 ms | 1100 ms | 28 ms |
| words | H2 | 180 ms | 900 ms | 65 ms |
| subtitle | H3 y H4 | 260 ms | 700 ms | 50 ms |
| lines | Párrafos | 340 ms | 700 ms | 80 ms |
| image | Imágenes con máscara | 400 ms | 750 ms | 55 ms |
| card | Artículos y tarjetas | 480 ms | 600 ms | 65 ms |
| button | Llamadas a la acción | 560 ms | 650 ms | 45 ms |

Los intervalos de texto suman como máximo 420 ms. El inicio se mide desde la entrada de la escena. Los elementos que llegan después evitan la espera ya transcurrida. `data-reveal-delay` se expresa en segundos. `stagger` aplica un intervalo a los hijos directos.

## Lectura y accesibilidad

- La entrada se activa aproximadamente al 88 % de la ventana. El pie usa la ventana completa para alcanzar el último elemento. Cada elemento entra una vez durante la visita.
- Los rangos de texto se miden tras la carga de las fuentes. Las máscaras usan una copia temporal inerte con `aria-hidden` y contenido generado. El original conserva la selección, las tildes y los espacios. El foco y la selección pueden terminar la animación. Las copias se retiran al acabar, cambiar de idioma o desmontar.
- Un cambio del ancho de la ventana recompone las líneas en curso y conserva el tiempo transcurrido. Para párrafos de 1000 caracteres o más, palabras partidas y elementos con controles se usa la entrada del bloque.
- A 700 px o menos, la profundidad baja al 25 % y la duración al 72 %. Entre 701 y 1100 px se usa el 60 % de profundidad y el 85 % de duración. Los títulos largos pasan a palabras en móvil y en calidad baja.
- Con movimiento reducido se cancelan las entradas y el parallax. Las escenas ambientales dibujan un estado estático y las acciones manuales continúan disponibles. Los adornos navideños tienen `aria-hidden` y dejan pasar el puntero.

## Navidad

El botón de sol o luna conserva el clic para cambiar entre claro y oscuro. Para abrir **Tema estacional**, usa clic derecho, una pulsación de 550 ms o la flecha abajo con el botón enfocado. El diálogo ofrece Automático, Navidad y Desactivado. Escape lo cierra. La preferencia de temporada se almacena en `qperu-season`, separada de `qperu-theme`.

El controlador consulta `/seasons.json` en ejecución. En `AUTO`, Navidad comienza el 20 de diciembre de 2026 a las 00:00 de Lima. El último día incluido es el 31 de diciembre. Al abrir las postulaciones el 1 de enero de 2027 a las 00:00 de Lima, la decoración se retira incluso si había una preferencia `MANUAL` guardada. Desde ese instante el selector deshabilita Navidad. `DISABLED` permite retirarla antes.

Solo se importa `src/seasons/christmas/Christmas.jsx` mientras Navidad está activa. La nieve reutiliza un sprite de seis ramas y tres planos de velocidad. Se desmontan los lienzos de estrellas y se ocultan sus equivalentes CSS. El vídeo original conserva su fotografía. La guirnalda, los calcetines y las ramas se colocan debajo del Navbar. El árbol y el reno pertenecen al paisaje de Machu Picchu en la sección posterior al Hero y al pie. El Hero queda libre de ambos.

El calendario usa fechas civiles inclusivas. Para esta campaña, `fechaConvocatoria` en `src/data/convocatoria.js` fija también el límite de Navidad aunque se reciba un calendario anterior. Si se reprograma la apertura, revisa el último día de `public/seasons.json` y vuelve a compilar. Los botones de Inicio y los de las seis áreas usan la misma apertura. Los enlaces se configuran en `src/data/formulariosArea.js`. Un valor `null` muestra un aviso al pulsar el botón.

```json
{
  "mode": "AUTO",
  "manual": "christmas",
  "timeZone": "America/Lima",
  "seasons": [
    {
      "id": "christmas",
      "from": "2026-12-20",
      "through": "2026-12-31"
    }
  ]
}
```

El primer intervalo coincidente gana. Para una nueva identidad visual crea un módulo con exportación predeterminada, registra la importación dinámica en `src/seasons/SeasonController.jsx`, adapta los nombres del selector y publícala una vez. A partir de ahí sus fechas se modifican sin recompilar. Los identificadores sin módulo registrado conservan la apariencia original. Halloween, Fiestas Patrias, Aniversario y Año Nuevo quedan pendientes de implementación.
