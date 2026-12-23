import FranjaArea from './FranjaArea'
import RecorteCultural from './RecorteCultural'

const carpeta = '/imagenes/legal/'

export function GuardaTiahuanaco() {
  // El registro central del tejido se repite desde ambos extremos de la pantalla.
  return <FranjaArea className="tiah-guarda" ancho={485} alto={78}>
    <image href={carpeta + 'tiah4.jpg'} width="694" height="442" transform="translate(-122 -150)" />
  </FranjaArea>
}

export function VasijaTiahuanaco() {
  // Figura con vaso del panel central derecho. El kero inferior se usa en la convocatoria.
  return <div className="tiah-emblema" aria-hidden="true">
    <RecorteCultural src={carpeta + 'tiah1.jpg'} ancho={381} alto={602} ventana={[204, 201, 175, 196]}
      className="tiah-vasija"
      contorno={`M294 205L306 210L320 205L329 210L337 208L341 231L338 234
        Q345 247 344 277Q374 283 377 313Q377 359 359 383
        C349 397 291 399 268 385Q254 375 254 334Q231 337 220 331
        L214 302L206 264L211 256L220 258Q226 247 263 250Q278 250 271 266
        L271 291L277 291Q278 280 291 275L290 262L293 249L290 241L295 228Z`} />
  </div>
}

export function PuertaDelSol() {
  return <div className="tiah-puerta" aria-hidden="true">
    <div className="tiah-piedra" data-parallax="decoration" data-reveal="graphic">
      <RecorteCultural src={carpeta + 'tiah6.jpg'} ancho={547} alto={365} ventana={[58, 15, 368, 311]}
        contorno={`M62 178L63 41L68 25L113 22L170 23L172 21L216 19L276 23L298 27
          L338 40L388 53L410 61L416 67L418 129L416 135L419 136L419 300
          L289 310L289 138L226 136L227 315L80 322L80 310L73 309L72 201L69 187Z`} />
    </div>
    <LlamaTiahuanaco />
  </div>
}

export function FiguraTiahuanaco() {
  return <div className="tiah-figura" aria-hidden="true" data-parallax="object" data-reveal="graphic">
    <RecorteCultural src={carpeta + 'tiah5.jpg'} ancho={486} alto={631} ventana={[85, 3, 288, 628]}
      contorno={`M93 23L108 18Q121 41 149 55L141 47L154 44L176 28L194 24L190 9
        L204 24L211 24L210 11L223 27Q262 34 287 64Q312 52 324 24L338 26
        Q332 70 289 94L307 106L248 111L249 160Q289 164 297 179L332 247
        L370 390L344 397L345 411L355 415L365 440L362 457L353 460L345 485
        L345 525L340 526L338 478Q323 461 326 432L305 442L301 471L315 528
        L303 531L298 579Q316 604 311 625L302 630L260 622L253 601L263 588
        L260 540L241 536L236 531L230 579L235 602L225 608L136 612L150 602
        L183 582L188 570L191 541L174 531L179 473L155 470L154 405L166 317
        L151 332L141 365L148 449L140 445L134 368Q110 356 128 339L124 296
        L113 295L118 286L121 257L116 234L121 219L129 222L134 240L145 201
        L157 187L183 174L190 117L113 116L121 91L136 90Q102 72 93 23Z
        M141 296L145 330L156 306Z M342 395L342 411L328 421L329 394Z`} />
  </div>
}

function LlamaTiahuanaco() {
  return <div className="tiah-llama" data-parallax="object" data-reveal="graphic" data-reveal-delay=".4">
    <RecorteCultural src={carpeta + 'tiah2.jpg'} ancho={554} alto={554} ventana={[92, 16, 380, 527]}
      contorno={`M101 518Q89 482 145 470L146 430Q126 391 151 342L166 301L200 133
        Q207 112 194 101Q144 37 215 72L190 38Q191 14 215 26L238 37
        Q261 22 292 81L323 128Q313 138 294 133Q251 268 302 286L359 287
        Q394 232 426 256Q440 269 435 303Q469 345 441 433L461 464
        Q484 505 400 513L371 508L383 486L359 496L349 516L223 540
        Q199 534 212 510Q227 490 287 480L303 462Q263 431 160 479L143 516Z`} />
  </div>
}

export function CeramicasTiahuanaco() {
  return <div className="tiah-ceramicas" aria-hidden="true">
    <div data-parallax="object" data-reveal="graphic">
      <RecorteCultural src={carpeta + 'tiah3.jpg'} ancho={462} alto={520} ventana={[0, 0, 270, 325]}
        contorno={`M14 65Q33 39 77 45L139 36L144 30Q212 78 252 21L265 6L247 75
          Q213 174 239 301Q225 325 108 321Q23 319 27 297L38 260L35 201
          L10 208Q0 194 9 151L6 129L26 121Z`} />
    </div>
    <div data-parallax="object" data-parallax-speed=".68" data-reveal="graphic" data-reveal-delay=".3">
      <RecorteCultural src={carpeta + 'tiah3.jpg'} ancho={462} alto={520} ventana={[241, 190, 221, 330]}
        contorno={`M248 255L260 253Q271 170 326 203L368 226Q386 166 428 212
          Q442 226 439 256L455 264L446 327L429 331Q449 378 413 461
          L436 493L435 501L397 509L374 496L327 500L320 513L272 505
          L286 478L271 419L263 380L260 329Z`} />
    </div>
  </div>
}

export function VasoTiahuanaco() {
  return <div className="tiah-vaso" aria-hidden="true" data-parallax="object" data-reveal="graphic">
    <RecorteCultural src={carpeta + 'tiah1.jpg'} ancho={381} alto={602} ventana={[246, 398, 135, 204]}
      contorno={`M251 406Q267 399 303 401L373 404Q383 404 376 419L364 458L356 542
        L358 591Q315 605 272 593L269 555L263 457Z`} />
  </div>
}
