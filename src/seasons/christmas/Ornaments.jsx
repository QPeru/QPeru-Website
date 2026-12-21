import { useId } from 'react'

export function Garland() {
  const base = useId()
  return (
    <svg className="solstice-garland" width="100%" height="32" aria-hidden="true">
      <defs>
        <radialGradient id={base + 'halo'}>
          <stop stopColor="currentColor" stopOpacity=".8" />
          <stop offset="1" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
        <pattern id={base} width="210" height="32" patternUnits="userSpaceOnUse">
          <path d="M0 1Q105 26 210 1" stroke="#E8AE58" strokeWidth=".85" opacity=".65" fill="none" />
          {[0, 1, 2, 3, 4, 5, 6].map(n => {
            const x = 15 + n * 30
            return (
              <g key={n} transform={`translate(${x} ${1 + 50 * (x / 210) * (1 - x / 210)})`} color={n % 3 === 2 ? '#C91F32' : '#FFCF83'}>
                <path d="M0 0v4" stroke="#E8AE58" strokeWidth="1.3"/>
                <circle cy="6" r="8" fill={`url(#${base}halo)`} opacity=".68"/>
                <path d="M0 3q4 5 0 6q-4-1 0-6" fill="currentColor"/>
                <circle cy="6" r=".9" fill="#F8F6F5"/>
              </g>
            )
          })}
        </pattern>
      </defs>
      <rect width="100%" height="32" fill={`url(#${base})`} />
    </svg>
  )
}

export function Stocking({ side }) {
  return (
    <svg viewBox="0 0 52 86" className={'solstice-stocking ' + side} aria-hidden="true">
      <path d="M17 0v24m23-24v38" stroke="#E8AE58" fill="none" />
      <path d="M6 29h22v22l10 5q9 6 2 15T22 76L6 65q-3-3-2-11Z" fill="#C91F32" stroke="#E8AE58" strokeWidth="1.2"/>
      <path d="M7 34h20v3H7zM5 55l13 2-7 11-6-5Z" fill="#510E18"/>
      <path d="M5 42l5 5 7-7 7 7 4-4M14 49l3-3 3 3-3 3z" stroke="#FFCF83" strokeWidth="1.8" fill="none"/>
      <path d="M38 56q-10 1-11 20 11 3 15-6 5-9-4-14" fill="#FFCF83"/>
      <rect x="2" y="22" width="30" height="12" rx="4" fill="#F8F6F5" stroke="#E8AE58"/>
      <rect x="38" y="33" width="5" height="5" rx="1" fill="#E8AE58"/>
      <circle cx="40.5" cy="43" r="7" fill="#E8AE58" stroke="#FFCF83"/>
      <circle cx="38" cy="40" r="1.8" fill="#F8F6F5"/>
    </svg>
  )
}

// Caras independientes para conservar la perspectiva y la iluminación del lazo.
function Gift({ transform, gold }) {
  const ribbon = gold ? '#C91F32' : '#FFCF83'
  return (
    <g transform={transform}>
      <path d="M0 8 20 0 39 7 20 16Z" fill={gold ? '#FFCF83' : '#C91F32'}/>
      <path d="M0 8 20 16V38L0 29Z" fill={gold ? '#E8AE58' : '#C91F32'}/>
      <path d="M20 16 39 7v22L20 38Z" fill={gold ? '#E8AE58' : '#510E18'}/>
      <path d="M20 16 39 7v22L20 38Z" fill="#0B080A" opacity=".24"/>
      <path d="M10 33V12l20-8m-1 30V12L9 4" stroke={ribbon} strokeWidth="3.4" fill="none"/>
      <path d="M20 8C1 5 13-12 20 8 27-10 38 4 20 8Z" fill="none" stroke={ribbon} strokeWidth="2.8"/>
      <path d="M0 8l20 8 19-9M20 16v22" stroke="#F8F6F5" opacity=".6" fill="none"/>
    </g>
  )
}

export function Tree() {
  const id = useId()
  const beads = [[92,66],[80,88],[111,95],[70,116],[100,123],[124,139],[50,145],[84,162],[118,166],[150,181],[75,193]]
  return (
    <svg className="solstice-tree" viewBox="0 0 200 242" aria-hidden="true">
      <defs>
        <linearGradient id={id} x2="1" y2=".65">
          <stop stopColor="#C91F32"/><stop offset=".6" stopColor="#510E18"/><stop offset="1" stopColor="#0B080A"/>
        </linearGradient>
        <radialGradient id={id + 'glow'}>
          <stop stopColor="#FFCF83" stopOpacity=".55"/><stop offset="1" stopColor="#E8AE58" stopOpacity="0"/>
        </radialGradient>
      </defs>
      <ellipse cx="99" cy="221" rx="97" ry="16" fill={`url(#${id}glow)`}/>
      <path d="M92 181h15v40H92z" fill="#510E18" stroke="#E8AE58"/>
      {[4,3,2,1,0].map(n => (
        <g key={n} transform={`translate(99 ${31 + 21 * n}) scale(${.39 + .15 * n})`}>
          <path d="M0 0Q-29 68-88 89L-47 85-53 97-27 91-32 101 0 95 35 101 30 91 58 97 52 85 88 89Q28 65 0 0Z" fill={`url(#${id})`} stroke="#E8AE58" strokeWidth="1.6"/>
          <path d="M-64 79Q0 119 65 78M-46 64l22 10 10-6 14 12 14-12 10 6 22-10M-9 50l9-9 9 9-9 10z" fill="none" stroke="#FFCF83" strokeWidth="2" opacity=".86"/>
          <path d="M-56 77Q-19 50 0 9" stroke="#F8F6F5" strokeWidth="2" opacity=".35" fill="none"/>
        </g>
      ))}
      <g fill="none" stroke="#FFCF83" strokeWidth="1.45">
        <ellipse cx="99" cy="136" rx="75" ry="17" transform="rotate(-18 99 136)" />
        <ellipse cx="99" cy="106" rx="57" ry="12" transform="rotate(21 99 106)" />
      </g>
      {beads.map(([x,y],i)=><g transform={`translate(${x} ${y})`} key={x}>
        <circle r="9" fill={`url(#${id}glow)`}/>
        <circle r={i % 2 ? 4.6 : 3.8} fill={i % 2 ? '#C91F32' : '#E8AE58'} stroke="#FFCF83"/>
        <circle cx="-1.6" cy="-1.7" r="1.2" fill="#F8F6F5"/>
      </g>)}
      <circle cx="99" cy="28" r="28" fill={`url(#${id}glow)`}/>
      <g transform="translate(99 27) scale(1.25)"><Crystal /></g>
      <Gift transform="translate(40 195) scale(.92)" gold/>
      <Gift transform="translate(111 181) scale(1.28)"/>
      <Gift transform="translate(94 208) scale(.82)" gold/>
    </svg>
  )
}

export function Reindeer() {
  return (
    <svg className="solstice-deer" viewBox="0 0 204 182" aria-hidden="true">
      <g fill="#510E18" stroke="#E8AE58" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M91 109 80 136 74 171H64l5-5 1-37 4-19M144 108l11 34 23 23-9 1-23-18-16-28"/>
        <path d="M85 80Q109 94 144 86 173 85 166 110L153 133 147 165 139 173h-7l7-9 3-36-9-14Q114 129 92 119L93 166 85 174h-8l7-10-5-40Q63 116 61 91Z"/>
        <path d="M164 94q13-18 25-10-15 19-24 17" fill="#FFCF83"/>
        <g className="solstice-head">
          <path d="M92 107Q77 89 77 65L60 54 43 57 29 65 14 66Q13 79 41 79L56 106 74 119" />
          <path d="M67 64Q74 43 95 49 81 66 67 64M45 57Q27 47 28 41 46 43 49 55" fill="#C91F32"/>
          <path d="M55 56C44 45 39 28 51 10M45 35Q24 32 19 19M44 23Q28 21 30 9M62 56Q89 36 77 9M76 38Q103 32 105 16M80 25Q91 23 91 8" strokeWidth="3.2" fill="none"/>
          <path d="M47 57Q27 73 17 71M38 76 49 73 57 93 54 91" fill="#FFCF83" stroke="#FFCF83"/>
          <circle cx="47" cy="64" r="2.5" fill="#0B080A"/>
          <circle cx="15" cy="68" r="4.4" fill="#C91F32"/>
          <path d="M51 91Q65 91 80 77" stroke="#C91F32" strokeWidth="8" fill="none"/>
          <path d="M52 91l4 3 3-5 6 2 2-6 6 1 2-6 5 1" stroke="#FFCF83" fill="none"/>
          <circle cx="57" cy="98" r="4" fill="#E8AE58"/>
        </g>
        <path d="M101 91l14 14 14-14-4 21-11 5-10-6Z" fill="#C91F32"/>
        <path d="M106 100l8 8 9-9-3 11-6 3-6-3Z" fill="#FFCF83"/>
        <path d="M84 152h8m49-2h8" stroke="#FFCF83" strokeWidth="3"/>
      </g>
    </svg>
  )
}


function Crystal() {
  return (
    <g fill="none" stroke="#F8F6F5" strokeWidth="1.65" strokeLinecap="round">
      {[0,60,120,180,240,300].map(angle => (
        <path key={angle} transform={`rotate(${angle})`} d="M0 0V-14M-4-11 0-7 4-11M-2.4-6 0-3.5 2.4-6"/>
      ))}
    </g>
  )
}

export function Festoon({ side }) {
  const id = useId()
  return (
    <svg className={'solstice-festoon ' + side} viewBox="0 0 270 140" aria-hidden="true">
      <defs>
        <radialGradient id={id+'red'} cx=".32" cy=".25" r=".8">
          <stop stopColor="#FFCF83"/><stop offset=".19" stopColor="#C91F32"/><stop offset=".8" stopColor="#510E18"/><stop offset="1" stopColor="#C91F32"/>
        </radialGradient>
        <radialGradient id={id+'gold'} cx=".33" cy=".22" r=".8">
          <stop stopColor="#F8F6F5"/><stop offset=".5" stopColor="#FFCF83"/><stop offset=".87" stopColor="#E8AE58"/><stop offset="1" stopColor="#746968"/>
        </radialGradient>
        <g id={id+'sprig'} fill="none" strokeLinecap="round">
          <path d="M0 0Q24 5 63 0" stroke="#E8AE58" strokeWidth="1.25"/>
          {[0,1,2,3,4,5,6,7].map(i => <path key={i} transform={`translate(${i * 6} 0) scale(${1 - i * .055})`}
            d="M0 2Q9 1 22-10M3 2Q14 4 24 13M2 2l20 4M3 1l20-5" stroke={i%2 ? '#E8AE58' : '#FFCF83'} strokeWidth=".95"/>)}
        </g>
      </defs>
      <path d="M0 64Q105 8 270 0H0" fill="#510E18" opacity=".46"/>
      <g stroke="#E8AE58" strokeWidth="1" fill="none">
        <path d="M58 15V80M108 8V58M175 7V33"/>
        <path d="M4 7Q66 117 176 9M34 1Q149 79 252 0" strokeDasharray="1 5" strokeWidth="3" strokeLinecap="round"/>
      </g>
      {[0,1,2,3,4,5,6,7].map(i=><use key={i} href={'#'+id+'sprig'} transform={`translate(${i*27-12} ${11+Math.cos(i*.5)*6}) rotate(${i%2? 14:-14}) scale(${1.3-i*.075})`}/>)}
      <use href={'#'+id+'sprig'} transform="translate(5 3) rotate(69) scale(1.4)"/>
      <use href={'#'+id+'sprig'} transform="translate(5 24) rotate(38) scale(1.15)"/>
      <g transform="translate(58 101)">
        <path d="M-5-23h10v8h-10z" fill="#E8AE58"/>
        <circle r="18.5" fill={`url(#${id}red)`} stroke="#E8AE58"/>
        <path d="M-18 0l6 5 6-5 6 5 6-5 6 5 6-5M-15 8l5 3 5-3 5 3 5-3 5 3 5-3" stroke="#FFCF83" fill="none" strokeWidth="1.3"/>
        <ellipse cx="-7" cy="-9" rx="4.4" ry="2.8" fill="#F8F6F5" opacity=".56" transform="rotate(-35 -7 -9)"/>
      </g>
      <g transform="translate(108 77) scale(1.25)"><Crystal /></g>
      <rect x="172" y="29" width="6" height="9" rx="2" fill="#E8AE58"/>
      <circle cx="175" cy="47" r="12" fill={`url(#${id}gold)`}/>
      <g stroke="#E8AE58" strokeWidth="1.1" fill={`url(#${id}red)`}>
        <path d="M49 18Q10-10 13 21T50 25Q72 56 90 23T50 18"/>
        <path d="M47 21Q51 49 24 68l17-1 7 10 9-50 22 36 3-15 13-2Q71 36 59 19Z"/>
        <ellipse cx="52" cy="21" rx="9" ry="8"/>
      </g>
      {[12,24,93,104,147,158,195,207].map((x,i)=><circle key={x} cx={x} cy={i%2?12:17} r="5" fill={`url(#${id}red)`}/>)}
    </svg>
  )
}
