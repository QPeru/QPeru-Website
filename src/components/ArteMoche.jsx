import RecorteCultural from './RecorteCultural'
import FranjaArea from './FranjaArea'

const tejido = '/imagenes/marketing/moche1.jpg'

// Los contornos se expresan en píxeles de cada foto original. El segundo
// trazado deja ver el fondo de la página a través del asa de la vasija.
const piezas = [
  {
    nombre: 'retrato', archivo: 'moche2', ancho: 420, alto: 600,
    velocidad: .42, demora: .12,
    contorno: `M113 340C101 289 96 243 128 214
      C108 166 110 76 119 48C96 12 134-9 158 15
      C228-1 252 63 256 195C282 202 309 256 315 299
      L330 327Q336 341 332 352L338 374Q369 393 367 424L361 429L350 428
      Q341 453 347 476Q351 505 331 516Q299 531 205 503L283 550L295 557
      C256 588 195 586 156 563C114 570 51 539 74 499
      Q108 434 111 389L108 378Z
      M152 201C142 150 126 57 162 36C201 9 209 147 191 192Q170 195 152 201Z`,
  },
  {
    nombre: 'ave', archivo: 'moche3', ancho: 519, alto: 385,
    velocidad: .74, demora: .32,
    contorno: `M67 298Q69 290 76 280L135 221L126 211L142 197Q156 182 181 168
      L172 148L102 75L113 61L198 121C220 52 295 45 335 100
      Q386 87 419 135C465 167 460 244 399 254L389 249
      Q418 211 389 197L371 191Q366 203 344 207Q330 210 319 225
      C303 246 278 251 266 260Q260 280 265 298Q299 305 293 315
      Q257 321 214 317Q207 310 226 302L226 272
      Q206 270 184 265L76 305Q68 308 67 298Z
      M220 135C241 76 291 72 314 112L301 123Q260 120 220 135Z`,
  },
  {
    nombre: 'felino', archivo: 'moche4', ancho: 554, alto: 554,
    velocidad: .64, demora: .5,
    contorno: `M43 288Q39 273 68 259Q64 227 90 220L113 215
      Q111 190 127 169Q141 168 149 213L170 214Q198 99 298 88L302 6
      Q328 1 356 6L352 91Q470 125 449 259C507 280 546 366 509 431
      C523 479 491 525 425 521Q318 529 234 537
      Q144 541 101 520Q86 501 104 474Q123 462 140 453
      Q138 380 98 354H67Q49 348 61 328L49 319L55 311Z
      M227 195Q244 115 338 136C394 149 403 187 392 256
      C345 269 318 281 283 307L270 311L257 283L269 265L255 255
      C302 174 285 153 227 195Z`,
  },
]

function Pieza({ pieza }) {
  const { nombre, archivo, ancho, alto, contorno, velocidad, demora } = pieza
  return (
    <div className={`moche-pieza moche-pieza--${nombre}`} data-parallax="object"
      data-parallax-speed={velocidad} data-reveal="graphic" data-reveal-delay={demora}>
      <RecorteCultural className="moche-arcilla" src={`/imagenes/marketing/${archivo}.jpg`}
        ancho={ancho} alto={alto} contorno={contorno} />
    </div>
  )
}

export function CeramicaMoche() {
  return <div className="moche-vasija" aria-hidden="true">
    {piezas.map(pieza => <Pieza key={pieza.nombre} pieza={pieza} />)}
  </div>
}

const hilos = ['#a52719', '#dca253', '#28212a', '#efd5a6']

export function TextilMoche() {
  return (
    <div className="moche-tapiz" aria-hidden="true" data-reveal="image" data-parallax="decoration">
      <img src={tejido} width="467" height="657" alt="" loading="lazy" decoding="async" data-animation-disabled="true" />
      <svg className="moche-flecos" viewBox="0 0 352 45" fill="none" strokeLinecap="round">
        {Array.from({ length: 21 }, (_, i) => (
          <g key={i} transform={`translate(${16 + 16 * i} 2)`} stroke={hilos[i % hilos.length]}>
            <g className="moche-hebra">
              <path strokeWidth="2.2" d="M-6 0Q-5 6 0 7Q6 6 6 0M0 7Q-6 12-6 28T0 39Q6 39 6 28T0 7Z" />
              <path strokeWidth="1.6" d="M-2 12Q-5 21-2 35M2 12Q5 22 2 35M0 13v22" />
              <path stroke="#d49a5e" strokeWidth="2.5" d="M-3 7h6m-6 3h6" />
            </g>
          </g>
        ))}
      </svg>
    </div>
  )
}

export function RelieveMoche() {
  return <img className="moche-relieve" src="/imagenes/marketing/moche5.jpg" width="576" height="330"
    alt="" loading="lazy" decoding="async" data-animation-disabled="true" />
}

export function GuardaMoche() {
  return <FranjaArea className="moche-guarda" ancho={467} alto={94}>
    <image href={tejido} width="467" height="657" transform="translate(542 -3) rotate(90)" />
  </FranjaArea>
}
