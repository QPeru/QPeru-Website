import FranjaArea from './FranjaArea'
import RecorteCultural from './RecorteCultural'

const carpeta = '/imagenes/relaciones/'

export function GuardaCaral() {
  // Repetir el registro geométrico de la pieza inferior izquierda del collage.
  return <FranjaArea className="caral-guarda" ancho={218} alto={77}>
    <image href={carpeta + 'caral3.jpg'} width="496" height="619" transform="translate(-15 -308)" />
  </FranjaArea>
}

export function FigurasCaral() {
  return <div className="caral-figuras" aria-hidden="true">
    <RecorteCultural src={carpeta + 'caral1.jpg'} ancho={734} alto={417} ventana={[40, 18, 685, 399]}
      className="caral-retratos"
      contorno={`M53 417L60 305C31 228 48 199 96 180L95 155Q80 180 73 165
        L81 83C91 25 193 27 198 96L200 122Q211 133 193 166L182 161
        L175 177C232 185 241 293 195 298L203 417Z
        M267 417Q222 294 278 181L296 108C311 45 395 49 402 114L413 199
        Q467 279 429 363L424 417Z
        M498 417C493 376 471 402 469 354L462 229Q462 207 494 193
        L506 160L501 99Q507 26 550 23L626 25Q665 28 665 76L665 156
        C664 188 725 207 721 251L709 365Q703 398 675 404L672 417Z`} />
  </div>
}

export function CiudadCaral() {
  return <div className="caral-ciudad" aria-hidden="true">
    <div className="caral-plaza" data-parallax="image" data-reveal="image">
      <RecorteCultural src={carpeta + 'caral5.jpg'} ancho={738} alto={415} className="caral-terrazas"
        contorno={`M0 157 29 131 51 126 64 106 79 105 104 78 127 76 146 61
          198 53 213 40 254 40 278 25 332 24 348 18 485 22 502 30
          545 33 558 23 580 37 635 46 651 65 684 74 705 110 738 140
          738 250 635 246 610 321 483 290 451 415 121 415 112 384
          65 407 31 384 29 357 3 341 12 282 0 258Z`} />
    </div>
    <div className="caral-vasija" data-parallax="object" data-reveal="graphic" data-reveal-delay=".48">
      <RecorteCultural src={carpeta + 'caral2.jpg'} ancho={635} alto={314} ventana={[410, 3, 218, 218]}
        className="caral-asa"
        contorno={`M414 110L457 86L467 84L478 75Q495 54 533 58L547 6L567 12
          L555 63Q590 75 592 116Q612 96 625 122L616 142L621 160L609 166
          Q598 226 546 215L497 216Q468 213 461 149L448 134L419 131Z
          M487 96Q509 57 550 77Q580 90 570 122L519 114L502 121Z`} />
    </div>
  </div>
}

// Las cuatro piezas comparten la misma foto y conservan sus orientaciones.
const tallas = [
  {
    ventana: [27, 12, 139, 486],
    contorno: `M150 16Q160 20 154 54L152 125L147 130Q156 136 156 167
      L162 202Q156 215 124 222L119 235L101 246Q100 306 144 487
      Q141 514 120 453Q68 316 62 258Q15 256 41 227L31 217
      Q33 159 59 145L73 144L80 119Q54 92 92 58L124 53Q140 13 150 16Z`,
  },
  {
    ventana: [193, 22, 173, 470],
    contorno: `M204 96C183 41 244-7 276 64L301 63Q332 89 353 145
      L348 149Q385 178 325 198Q312 221 326 425L324 481
      Q312 512 302 441L282 312Q261 222 231 192Q200 158 204 96Z`,
  },
  {
    ventana: [404, 41, 155, 419],
    contorno: `M410 148L407 127Q415 89 439 88C432 41 496 25 490 78
      L482 95Q493 107 490 197L485 220Q505 301 555 446Q553 468 539 447
      L480 307L449 230Q411 227 415 165L424 157L414 142Z`,
  },
  {
    ventana: [570, 35, 159, 431],
    contorno: `M574 56Q601 30 614 43L630 65L625 84Q658 93 673 128
      Q726 211 724 297L711 302Q720 363 670 377L628 460Q617 469 630 419
      L646 362L649 314Q591 259 593 166Q587 129 599 102L584 90Z`,
  },
]

export function TallasCaral() {
  return <div className="caral-tallas" aria-hidden="true">
    {tallas.map(({ ventana, contorno }, i) => (
      <div key={ventana[0]} className="caral-talla" data-parallax="object" data-parallax-speed={i % 2 ? .7 : .48}
        data-reveal="graphic" data-reveal-delay={.12 + i * .08}>
        <RecorteCultural src={carpeta + 'caral4.jpg'} ancho={760} alto={507}
          className="caral-tallado" ventana={ventana} contorno={contorno} />
      </div>
    ))}
  </div>
}
