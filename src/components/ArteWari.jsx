import FranjaArea from './FranjaArea'
import RecorteCultural from './RecorteCultural'

const carpeta = '/imagenes/operaciones/'

const ceramicas = [
  {
    nombre: 'ave', src: carpeta + 'wari3.jpg', ancho: 374, alto: 534,
    ventana: [16, 12, 339, 504],
    contorno: `M96 36Q107 29 187 15Q195 14 196 29L206 112Q209 138 215 137
      L234 97Q251 63 285 65Q313 65 329 83Q342 86 332 106L321 132
      Q314 154 317 174L342 207Q357 228 346 269Q337 301 302 351
      Q286 374 287 390L287 496Q285 508 259 501L239 418Q228 451 231 514
      H202L186 447Q140 480 84 474Q19 481 20 469Q48 435 109 392
      Q79 274 125 194Q136 178 118 125Z`,
  },
  {
    nombre: 'animal', src: carpeta + 'wari2.jpg', ancho: 399, alto: 501,
    ventana: [95, 52, 210, 400],
    contorno: `M188 57Q210 53 254 59L251 85L248 135Q260 168 245 218
      Q298 239 301 301Q305 370 265 416Q248 438 200 447
      Q169 443 133 417Q91 387 101 305Q112 245 161 217L148 205
      L145 182L140 175L144 155L176 133Q176 97 188 102Z`,
  },
]

export function GuardaWari() {
  // Esta hilera completa del tejido conserva el ritmo de sus cuatro motivos.
  return <FranjaArea className="wari-guarda" ancho={420} alto={87}>
    <image href={carpeta + 'wari4.jpg'} width="483" height="635" transform="translate(-31 -69)" />
  </FranjaArea>
}

export function VasijaWari() {
  return <div className="wari-vasija" aria-hidden="true">
    <RecorteCultural className="wari-arcilla" src={carpeta + 'wari1.jpg'} ancho={381} alto={602}
      ventana={[0, 4, 228, 196]}
      contorno="M44 15Q58 6 116 8Q180 7 181 14L181 31L186 45L208 38Q222 35 224 56Q226 70 213 71L191 76Q189 138 154 188Q143 201 91 196Q76 195 69 182Q42 139 38 76L10 70Q0 66 3 50Q5 34 20 38L41 45L47 34Z" />
  </div>
}

export function CeramicaWari() {
  return <div className="wari-ceramicas" aria-hidden="true">
    {ceramicas.map(({ nombre, ...pieza }, i) => (
      <div key={nombre} className={`wari-pieza wari-pieza--${nombre}`} data-parallax="object"
        data-parallax-speed={i ? .72 : .48} data-reveal="graphic" data-reveal-delay={i ? .32 : .12}>
        <RecorteCultural {...pieza} className="wari-arcilla" />
      </div>
    ))}
  </div>
}

export function TextilWari() {
  return <div className="wari-textil" aria-hidden="true" data-parallax="decoration" data-reveal="image">
    <div className="wari-tapiz">
      <RecorteCultural className="wari-trama" src={carpeta + 'wari5.jpg'} ancho={660} alto={330}
        ventana={[50, 2, 595, 326]}
        contorno="M57 95L83 85L96 68L136 66L136 35L129 17L166 17L168 34L183 18L246 12L247 33L258 27L258 5L488 10L491 32L510 33L515 24L533 25L534 10L636 16L637 82L617 84L594 114L637 108L640 227L603 223L618 243L621 271L601 277L594 305L418 314L248 319L173 321L170 294L153 299L155 324L57 324L57 198L72 186L56 155Z" />
    </div>
  </div>
}
