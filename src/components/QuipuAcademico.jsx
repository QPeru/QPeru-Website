import FranjaArea from './FranjaArea'

// Largo, posición del nudo y color de cada cuerda, desde el extremo exterior.
const cuerdas = [
  [29, 14, 'trigo'], [43, 23, 'oro'], [38, 12, 'rojo'], [55, 37, 'trigo'],
  [49, 27, 'oro'], [68, 18, 'rojo'], [57, 36, 'oro'], [73, 27, 'trigo'],
  [48, 22, 'rojo'], [61, 40, 'trigo'], [35, 13, 'oro'], [24, 12, 'trigo'],
]

function Cordones({ breve }) {
  const hilos = breve ? cuerdas.slice(3, 9) : cuerdas
  const ancho = hilos.length * 16
  return (
    <>
      <path d={`M0 0H${ancho}`} stroke="var(--detalle-oro)" strokeWidth="2" />
      {hilos.map(([largo, nudo, color], i) => (
        <g key={largo} transform={`translate(${8 + i * 16} 0)`}>
          <g className={`quipu-hilo quipu-hilo--${color}`} stroke="currentColor"
            style={{ animationDelay: `${(hilos.length - 1 - i) * 45}ms` }}>
            <path d={`M0 5C-5 -3 5 -3 0 5Q${i % 2 ? 1 : -1} ${nudo} 0 ${largo}m0 -4-1.8 4m1.8-4 1.8 4`} strokeWidth="1.55" />
            <path d={`M-2 5l4 -1M-2 ${nudo}l4 -1m-4 4 4 -1m-4 4 4 -1`} strokeWidth="2.65" />
            {largo > 60 && <path d="M0 12q6 6 6 23m-1.5-7 3-1m-3 4 3-1" strokeWidth="1.2" />}
            {largo > 50 && <path d={`M-2 ${largo - 13}l4 1m-4 2 4 1`} strokeWidth="2.6" />}
          </g>
        </g>
      ))}
    </>
  )
}

export default function QuipuAcademico({ breve = false }) {
  if (!breve) {
    return <FranjaArea className="academica-quipu academica-quipu--franja" ancho={cuerdas.length * 16} alto={80}>
      <Cordones />
    </FranjaArea>
  }

  return <div className="academica-quipu academica-quipu--breve" aria-hidden="true" data-animation-disabled="true">
    <svg viewBox="0 0 96 80" preserveAspectRatio="none" fill="none" strokeLinecap="round">
      <Cordones breve />
    </svg>
  </div>
}

// El cordón principal sigue el arco del quipu de referencia. Cada ramal
// gira desde su amarre. Los nudos no codifican datos históricos.
const ramales = [
  [73, 21], [91, 53], [78, 34], [103, 18], [90, 55], [84, 38],
  [108, 62], [92, 23], [100, 48], [88, 57], [110, 31], [99, 46],
  [87, 15], [105, 61], [93, 31], [112, 47], [97, 25], [103, 64],
  [90, 43], [110, 57], [82, 36], [96, 21], [99, 62], [79, 28],
  [108, 59], [83, 38], [93, 18], [101, 64], [77, 27], [89, 46], [71, 19],
]
const tonos = ['trigo', 'oro', 'trigo', 'rojo', 'oro', 'trigo', 'oro', 'trigo']

export function QuipuAbanico() {
  return (
    <div className="academica-quipu academica-quipu--abanico" aria-hidden="true" data-animation-disabled="true">
      <svg viewBox="-156 -17 312 178" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-37 -7V0a37 37 0 0 0 74 0v-7" stroke="var(--detalle-oro)" strokeWidth="5" />
        <path d="M-37 -7V0a37 37 0 0 0 74 0v-7" stroke="var(--detalle-fondo)" strokeWidth="4" strokeDasharray="1 2.2" opacity=".55" />
        <path d="M-37 -6q0-8 11-8m63 8q0-8-11-8" stroke="var(--detalle-oro)" strokeWidth="3" />
        {ramales.map(([largo, nudo], i) => {
          const angulo = (i - 15) * 5.7
          const lado = i % 2 === 0 ? 1 : -1
          return (
            <g key={angulo} transform={`rotate(${angulo}) translate(0 37)`}>
              <g className={`quipu-ramal quipu-hilo--${tonos[i % tonos.length]}`} stroke="currentColor"
                style={{ '--apertura': `${-angulo * .55}deg`, animationDelay: `${Math.abs(i - 15) * 40}ms` }}>
                <path strokeWidth="1.65" d={`M0 4C-5 -5 5 -5 0 4Q${lado * 2.4} ${nudo} 0 ${largo}m0-5-1.7 6m1.7-6 1.7 6`} />
                <path strokeWidth="2.8" d={`M-1.5 5l3-1M-1.6 ${nudo}l3.7 1m-3.7 2 3.7 1m-3.7 2 3.7 1M-2 ${largo - 11}l4-1m-4 4 4-1`} />
                {i % 4 === 1 && <path d="M0 13q7 9 7 33m-1-14 3 1m-3 2 3 1m-3 2 3 1" strokeWidth="1.35" />}
              </g>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

// Franja de rombos escalonados inspirada en el tejido andino.
export function GuardaAndina() {
  return (
    <div className="academica-quipu academica-quipu--guarda" aria-hidden="true" data-animation-disabled="true">
      <svg viewBox="0 0 158 24" strokeLinejoin="round" fill="var(--detalle-fondo)">
        {[0, 1, 2, 3, 4, 5, 6].map(i => (
          <g key={i} transform={`translate(${13 + i * 22} 12)`}>
            <g className="quipu-tejido" style={{ animationDelay: `${i * 65}ms` }}>
              {i % 2 === 1
                ? <path d="M-9 0-4-5 1 0-4 5ZM1 0l5-5 5 5-5 5Z" fill="var(--detalle-oro)" />
                : <>
                  <path d="M-11-2h5v-5h4v-4h4v4h4v5h5v4H6v5H2v4h-4V7h-4V2h-5Z" stroke="var(--detalle-oro)" strokeWidth="1.4" />
                  <path d="M0-5 5 0 0 5-5 0Z" fill="#c91f32" />
                </>}
            </g>
          </g>
        ))}
      </svg>
    </div>
  )
}
