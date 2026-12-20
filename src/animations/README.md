# Movimiento de QPerú

`usePageMotion` se monta en `ScrollManager`, dentro de Suspense. Una página nueva en `main` hereda las entradas de títulos, párrafos, etiquetas, botones, imágenes y artículos. El pie también participa. La navegación principal y los diálogos conservan sus controles y transiciones.

Cada `section`, `footer` o contenedor con `data-scene` marca una escena. Los elementos que React añade después del montaje se registran automáticamente. Cada entrada se reproduce una vez por elemento durante la visita a la ruta. Cambiar de ancla mantiene los elementos ya vistos. Las capas responden al scroll en ambas direcciones.

```jsx
<section data-scene>
  <p data-reveal="fade">{categoria}</p>
  <h1>{titulo}</h1>
  <p>{descripcion}</p>
  <div data-parallax="object" data-parallax-speed="0.4">
    <ModeloInteractivo />
  </div>
  <ul data-reveal="stagger">{tarjetas}</ul>
  <a className="btn" data-reveal-delay="0.75" href={url}>{accion}</a>
</section>
```

- `data-parallax` acepta `background`, `stars`, `decoration`, `object`, `image`, `card` y `text`. La velocidad relativa va de 0 a 1. El texto acompaña al documento a velocidad 1. Cada capa limita su desplazamiento según el tamaño disponible.
- Para imágenes a sangre, aplica `overflow: hidden` o `overflow: clip` al marco. El motor compensa el desplazamiento dentro de la máscara. Para modelos 3D, coloca la directiva en un contenedor exterior que deje intactas las transformaciones del modelo.
- `data-reveal` acepta `characters`, `words`, `subtitle`, `lines`, `fade`, `graphic`, `image`, `card`, `button` y `stagger`. El último escalona a los hijos directos. `data-reveal-delay` se expresa en segundos.
- `data-animation-disabled="true"` excluye un subárbol completo. El sistema también se desactiva con la preferencia de movimiento reducido.

## Ajustar el ritmo

En `animationConfig.js`, `reveals` controla la duración, el inicio y el intervalo en milisegundos. `maxStagger` limita la suma de intervalos de un texto. `motionProfile` controla la profundidad, la duración relativa, el recorrido vertical y el seguimiento del scroll. Aumentar `scrub` suaviza y alarga la respuesta del parallax sin afectar al desplazamiento nativo.

Para revisar cambios, prueba una entrada lenta, invierte el scroll, redimensiona durante una entrada y navega con Tab. Comprueba también el modo de movimiento reducido y el HTML prerenderizado con JavaScript desactivado.
