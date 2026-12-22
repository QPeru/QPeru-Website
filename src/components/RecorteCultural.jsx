import { useId } from 'react'

// Las coordenadas del contorno y la ventana corresponden a la foto original.
// Se reserva espacio antes de cargarla, incluso si se usa un detalle de ella.
export default function RecorteCultural({ src, ancho, alto, contorno, ventana = [0, 0, ancho, alto], className }) {
  const id = useId()
  const [x, y, w, h] = ventana
  return <>
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <clipPath id={id} clipPathUnits="objectBoundingBox">
          <path d={contorno} transform={`scale(${1 / w} ${1 / h}) translate(${-x} ${-y})`} clipRule="evenodd" />
        </clipPath>
      </defs>
    </svg>
    <div className={className} style={{ position: 'relative', aspectRatio: `${w} / ${h}`, clipPath: `url(#${id})` }}>
      <img src={src} width={ancho} height={alto} alt="" loading="lazy" decoding="async" data-animation-disabled="true"
        style={{
          position: 'absolute', maxWidth: 'none', width: `${100 * ancho / w}%`, height: 'auto',
          left: `${-100 * x / w}%`, top: `${-100 * y / h}%`,
        }} />
    </div>
  </>
}
