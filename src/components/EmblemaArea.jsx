// Ilustraciones de las portadas. El trazo principal es dorado y el detalle
// toma el color del área para conservar el contraste en ambos temas.
function Libro() {
  return <>
    <path d="M64 76Q45 61 16 65v38q29-4 48 10 19-14 48-10V65q-29-4-48 11v37" />
    <path d="M16 72H9v39q27-2 50 6h10q23-8 50-6V72h-7" />
    <path d="M26 76q15-1 27 6m-27 6q15-1 27 6m49-18q-15-1-27 6m27 6q-15-1-27 6" strokeWidth="1.5" />
    <path d="m64 11 42 16-42 16-42-16z" fill="var(--portada-luz)" fillOpacity=".13" />
    <path d="M38 34v15q26 17 52 0V34" />
    <g stroke="var(--portada-luz)" strokeWidth="2.8">
      <path d="m64 27 35 8v13m-3 9 3-9 3 9" />
      <circle cx="64" cy="27" r="2" fill="var(--portada-luz)" />
    </g>
  </>
}

function Articulo() {
  return <>
    <path d="M31 52V13h57l19 19v74H63M88 13v19h19M42 30h28M42 41h36M84 54h12M87 65h9M88 76h8M84 87h12" />
    <path d="m25 92-15 15a5 5 0 0 0 7 7l15-15m-10 1 4 4" />
    <circle cx="49" cy="75" r="29" />
    <circle cx="49" cy="75" r="23.5" strokeWidth="1.2" />
    <g stroke="var(--portada-luz)" strokeWidth="2.6">
      <path d="m33 82 10-11 10 7 12-14" />
      <g fill="var(--portada-luz)">
        <circle cx="33" cy="82" r="1.6" /><circle cx="43" cy="71" r="1.6" />
        <circle cx="53" cy="78" r="1.6" /><circle cx="65" cy="64" r="1.6" />
      </g>
    </g>
  </>
}

function Dialogo() {
  return <>
    <path d="M36 21h28c16 0 28 11 28 26S80 73 64 73H47L26 87l3-15C17 69 9 60 9 47c0-15 12-26 27-26Z" />
    <path d="M98 51c13 4 21 13 21 25 0 11-7 20-18 24l3 14-21-12H66c-14 0-24-7-27-16" />
    <path d="M61 83h38M74 92h13" strokeWidth="1.6" />
    <g fill="var(--portada-luz)" stroke="none">
      <circle cx="33" cy="47" r="4.3" /><circle cx="50" cy="47" r="4.3" /><circle cx="67" cy="47" r="4.3" />
    </g>
  </>
}

function Balanza() {
  return <>
    <path d="M61 41v55l-8 6h22l-8-6V41M53 102h-5l-6 8h44l-6-8h-5M36 115h56" />
    <path d="M64 10v11M57 27C43 19 33 39 17 30m54-3c14-8 24 12 40 3" />
    <circle cx="64" cy="30" r="8" />
    <circle cx="64" cy="30" r="3.2" fill="var(--portada-luz)" stroke="none" />
    {[29, 99].map(x => <g key={x} transform={`translate(${x} 0)`}>
      <path d="M-21 72 0 34l21 38M0 34v38" strokeWidth="1.6" />
      <path d="M-22 72h44c-6 20-38 20-44 0Z" fill="var(--portada-luz)" fillOpacity=".14" />
      <path d="M-15 77q15 13 30 0" stroke="var(--portada-luz)" strokeWidth="2.8" />
    </g>)}
  </>
}

function Megafono() {
  return <>
    <g transform="translate(64 64) rotate(-16) scale(.92) translate(-64 -63)">
      <path d="M18 42h24Q67 39 88 23M88 91Q67 75 42 72H18a6 6 0 0 1-6-6V48a6 6 0 0 1 6-6M42 42v30M20 43v28M12 50H7v14h5" />
      <path d="M25 72v29a4 4 0 0 0 4 4h11a3 3 0 0 0 3-4l-5-29m1 10h5l4-9M26 96h14" />
      <rect x="88" y="16" width="9" height="82" rx="4.5" fill="var(--portada-luz)" fillOpacity=".2" />
      <path d="M97 46c10 2 10 20 0 22M51 49q16-3 28-11" />
      <path d="M111 57h11m-15-17 9-6m-9 40 9 6" stroke="var(--portada-luz)" strokeWidth="3.5" />
    </g>
  </>
}

function Calendario() {
  return <>
    <path d="M60 102H20a8 8 0 0 1-8-8V31a8 8 0 0 1 8-8h10m8 0h36m8 0h10a8 8 0 0 1 8 8v24M12 42h88" />
    {[30, 74].map(x => <rect key={x} x={x} y="13" width="8" height="20" rx="4" />)}
    <path d="M44 57h28M44 72h16M44 87h10" />
    <path d="m24 56 4 4 8-9m-12 20 4 4 8-9m-12 20 4 4 8-9" stroke="var(--portada-luz)" strokeWidth="2.8" />
    <g transform="translate(90 89)">
      <path d="M-5-28H5l2 6 5 2 6-3 7 8-4 5 2 5 6 2V6l-6 2-2 5 3 5-7 7-6-3-5 2-2 6H-6l-2-6-5-2-5 3-7-7 3-6-2-5-6-2V-5l6-2 2-5-3-6 7-7 6 3 5-2Z" />
      <circle r="13" stroke="var(--portada-luz)" strokeWidth="2.7" />
      <circle r="7" />
    </g>
  </>
}

const emblemas = {
  academica: Libro,
  investigacion: Articulo,
  relaciones: Dialogo,
  legal: Balanza,
  marketing: Megafono,
  operaciones: Calendario,
}

export default function EmblemaArea({ id }) {
  const Dibujo = emblemas[id]
  if (!Dibujo) return null

  return <svg className="portada-area__emblema" viewBox="0 0 128 128" fill="none" stroke="currentColor"
    strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <Dibujo />
  </svg>
}
