import { useId } from 'react'

// Un módulo por lado, repetido desde el borde para que el dibujo conserve sus
// proporciones al redimensionar. La altura de la franja define la unidad em.
function Tramo({ ancho, alto, children }) {
  const id = useId()
  return <svg fill="none" strokeLinecap="round" focusable="false">
    <defs>
      <pattern id={id} patternUnits="userSpaceOnUse" width={`${ancho / alto}em`} height="1em"
        viewBox={`0 0 ${ancho} ${alto}`} preserveAspectRatio="none">
        {children}
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill={`url(#${id})`} />
  </svg>
}

export default function FranjaArea({ className, ...motivo }) {
  return <div className={`detalle-area__franja ${className}`} aria-hidden="true" data-animation-disabled="true">
    <Tramo {...motivo} />
    <Tramo {...motivo} />
  </div>
}
