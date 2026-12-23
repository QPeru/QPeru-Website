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

const emblemas = {
  academica: Libro,
  investigacion: Articulo,
}

export default function EmblemaArea({ id, children }) {
  const Dibujo = emblemas[id]
  if (!Dibujo) return children

  return <svg className="portada-area__emblema" viewBox="0 0 128 128" fill="none" stroke="currentColor"
    strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <Dibujo />
  </svg>
}
