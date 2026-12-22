import FranjaArea from './FranjaArea'
import RecorteCultural from './RecorteCultural'

const carpeta = '/imagenes/investigacion/'

// Dos ventanas de la misma fotografía, sin duplicar el archivo ni el fondo.
const coleccion = { src: carpeta + 'chavin1.jpg', ancho: 720, alto: 1280 }
const piezas = {
  botella: {
    ...coleccion,
    ventana: [24, 116, 260, 450],
    contorno: `M105 134Q122 118 179 120Q202 123 199 137L193 141L195 207
      L229 220L231 226Q267 232 273 261L280 270L278 280Q285 296 274 304
      L269 343L260 346L254 368L242 377Q280 432 264 492Q242 541 191 557
      L110 557Q70 543 51 502L40 492Q24 426 66 378L50 368L43 343L35 338
      L35 305Q22 298 29 280Q26 267 35 262Q40 236 77 226Q82 210 111 210
      L115 186L113 140Z
      M129 334C120 304 121 277 151 276Q191 276 176 334Z`,
  },
  vaso: {
    ...coleccion,
    ventana: [322, 464, 228, 422],
    contorno: `M328 470Q397 466 543 470L544 755L533 747Q524 750 519 778
      L495 817L490 845L466 870Q450 878 362 879Q349 866 335 836L325 714Z`,
  },
  figura: {
    src: carpeta + 'chavin2.jpg', ancho: 495, alto: 619,
    ventana: [35, 76, 390, 477],
    contorno: `M39 221L56 204Q75 169 144 140L147 114Q164 95 189 136
      Q215 142 231 172L241 180Q258 168 296 162L301 107Q291 96 315 79
      Q388 79 386 112L378 118L370 173Q424 179 419 250Q411 314 297 327
      L291 387L300 408L312 419L310 430L329 450L302 458L311 476L299 482
      Q306 536 283 517L273 510Q267 531 249 515Q242 565 221 531
      L218 521L186 532Q171 566 158 532L148 514L127 523L118 476
      L101 477L109 453L106 434L124 414L117 393L141 386Q134 346 116 323
      Q120 303 144 281L107 266Q106 308 72 265L67 240Q43 237 39 221Z
      M271 232C327 192 402 222 352 261Q319 278 283 269Z`,
  },
  cabeza: {
    src: carpeta + 'chavin4.jpg', ancho: 500, alto: 500,
    ventana: [56, 38, 397, 416],
    contorno: `M62 219Q59 160 93 119Q97 85 134 74Q172 42 198 41L204 47
      L319 51L328 41Q370 45 421 80L431 95L431 117Q460 182 445 235
      Q454 289 428 378L398 410Q392 452 303 449Q126 456 94 427
      L77 373L65 302Q53 247 69 226Z`,
  },
}

export function GuardaChavin() {
  return <FranjaArea className="chavin-guarda" ancho={464} alto={280}>
    <image href={carpeta + 'chavin3.jpg'} width="295" height="473" transform="translate(468 -6) rotate(90)" />
  </FranjaArea>
}

export function CabezaChavin() {
  return <div className="chavin-cabeza" aria-hidden="true">
    <RecorteCultural {...piezas.cabeza} className="chavin-relieve" />
  </div>
}

export function PiezasChavin({ individual = false }) {
  const grupo = individual ? ['figura'] : ['botella', 'vaso']
  return <div className={individual ? 'chavin-piezas chavin-piezas--individual' : 'chavin-piezas'} aria-hidden="true">
    {grupo.map((nombre, indice) => (
      <div key={nombre} className={`chavin-pieza chavin-pieza--${nombre}`} data-parallax="object"
        data-parallax-speed={indice ? .76 : .48} data-reveal="graphic" data-reveal-delay={indice ? .32 : .12}>
        <RecorteCultural {...piezas[nombre]} className="chavin-relieve" />
      </div>
    ))}
  </div>
}
