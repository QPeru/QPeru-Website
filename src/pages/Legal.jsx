import { useLanguage } from '../context/LanguageContext'
import { textosLegal } from '../data/legal'
import { seccionesParticipacion } from '../components/ParticipacionArea'
import DetalleArea, { EquipoArea, ListaArea } from '../components/DetalleArea'
import { CeramicasTiahuanaco, FiguraTiahuanaco, GuardaTiahuanaco, PuertaDelSol, VasijaTiahuanaco, VasoTiahuanaco } from '../components/ArteTiahuanaco'
import './Legal.css'

function Pilares({ texto }) {
  return <table className="legal-pilares">
    <caption><h3>{texto.pilares}</h3></caption>
    <thead>
      <tr><th scope="col">{texto.pilar}</th><th scope="col">{texto.enfoque}</th></tr>
    </thead>
    <tbody>
      {texto.temas.map(({ t, d }, i) => (
        <tr key={t}><th scope="row">{i + 1}. {t}</th><td>{d}</td></tr>
      ))}
    </tbody>
  </table>
}

export default function Legal({ area }) {
  const { lang } = useLanguage()
  const idioma = textosLegal[lang] ? lang : 'es'
  const texto = textosLegal[idioma]
  const asunto = idioma === 'qu' ? `(${area.nombreQu})` : '(Asuntos Legales)'
  const { participa, contacto } = seccionesParticipacion(area, idioma, {
    invitacion: <p><strong>{texto.invitacion}</strong></p>,
    postula: texto.postula,
    introduccion: <p><strong>{texto.consultas}.</strong> {texto.escribir} <strong>{asunto}</strong>.</p>,
    asunto,
  })
  const secciones = [
    {
      id: 'area-legal-rol', icono: 'rol', titulo: texto.rol,
      contenido: <div className="detalle-area__presentacion">
        <p><strong>{texto.nombre}</strong> {texto.presentacion}</p>
      </div>,
    },
    {
      id: 'area-legal-formacion', icono: 'formacion', titulo: texto.ruta,
      figura: <PuertaDelSol />,
      contenido: <Pilares texto={texto} />,
    },
    {
      id: 'area-legal-recursos', icono: 'recursos', titulo: texto.recursos,
      figura: <FiguraTiahuanaco />,
      contenido: <>
        <p>{texto.descripcionKit}</p>
        <ListaArea items={texto.documentos} />
      </>,
    },
    {
      id: 'area-legal-proyectos', icono: 'procesos', titulo: texto.proyectos,
      figura: <CeramicasTiahuanaco />,
      contenido: <ListaArea items={texto.actividades} />,
    },
    {
      id: 'area-legal-equipo', icono: 'equipo', titulo: texto.equipo,
      contenido: <EquipoArea area={area} idioma={idioma} cargos={texto.cargos} />,
    },
    { ...participa, figura: <VasoTiahuanaco /> },
    contacto,
  ]

  return <DetalleArea area={area} idioma={idioma} etiqueta={texto.indice} secciones={secciones}
    emblema={<VasijaTiahuanaco />} ornamento={<GuardaTiahuanaco />} />
}
