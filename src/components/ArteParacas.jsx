import RecorteCultural from './RecorteCultural'

const carpeta = '/imagenes/academica/'

export function VasijaParacas() {
  return <div className="paracas-emblema" aria-hidden="true">
    <RecorteCultural src={carpeta + 'paracas1.jpg'} ancho={350} alto={320}
      ventana={[0, 8, 350, 305]} className="paracas-vasija"
      contorno={`M58 19Q72 11 87 15L97 49Q148 31 182 31Q214 32 258 51L269 10
        Q289 12 295 21Q289 78 289 102L294 123Q337 148 347 215L346 258
        Q313 310 217 310Q116 315 41 286Q3 276 2 238Q0 188 32 145L62 121
        L64 108Q47 97 63 81L65 67Z
        M112 77C119 45 228 33 242 77Q244 90 231 99Q175 84 123 99Q109 94 112 77Z`} />
  </div>
}

export function PaisajeParacas() {
  return <div className="paracas-paisaje" aria-hidden="true" data-reveal="image" data-parallax="image">
    <img src={carpeta + 'paracas5.jpg'} width="626" height="427" alt=""
      loading="lazy" decoding="async" data-animation-disabled="true" />
  </div>
}

export function FiguraParacas() {
  return <div className="paracas-figura" aria-hidden="true" data-reveal="graphic" data-parallax="object">
    <RecorteCultural src={carpeta + 'paracas2.jpg'} ancho={585} alto={525} className="paracas-ceramica"
      contorno={`M184 4L211 6L217 74Q325 35 406 101Q452 86 498 116L564 165
        Q581 161 578 185C579 242 545 273 465 259Q484 331 427 395L424 450
        Q410 458 396 452L387 411L374 410L351 522L307 524L298 415L295 424
        L222 427L209 397L190 393L155 488Q121 495 109 480L124 364
        C94 349 88 318 81 276Q57 302 31 354L13 353Q2 312 85 221
        Q114 164 164 154L177 85Z
        M218 88Q311 59 378 111L355 174L244 158Z`} />
  </div>
}

export function IlustracionParacas() {
  return <div className="paracas-ilustracion" aria-hidden="true" data-reveal="graphic" data-parallax="object">
    {/* Se conserva la firma del dibujo en el borde inferior. */}
    <RecorteCultural src={carpeta + 'paracas4.jpg'} ancho={439} alto={455} className="paracas-lamina"
      contorno={`M85 380C104 261 239 80 305 32Q321 20 332 35
        C380 92 391 195 405 316Q418 421 366 432Q336 441 133 433
        C106 433 79 412 85 380Z
        M18 405L38 392L35 386L51 390L55 386L58 394L67 396L80 411
        Q91 417 87 431Q77 441 54 434L46 429L24 425Z
        M377 441H438V455H377Z`} />
  </div>
}

export function MantoParacas() {
  return <div className="paracas-manto" aria-hidden="true" data-reveal="image" data-parallax="decoration">
    <img src={carpeta + 'paracas3.jpg'} width="715" height="429" alt=""
      loading="lazy" decoding="async" data-animation-disabled="true" />
  </div>
}
