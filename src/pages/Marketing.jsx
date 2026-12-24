import { seccionesParticipacion } from '../components/ParticipacionArea'
import { useLanguage } from '../context/LanguageContext'
import { textosMarketing } from '../data/marketing'
import DetalleArea, { EquipoArea } from '../components/DetalleArea'
import { cargosDeArea } from '../components/Miembrosequipo'
import { CeramicaMoche, EscenaMoche, GuardaMoche, RelieveMoche } from '../components/ArteMoche'
import './Marketing.css'

function Parrafos({ textos }) {
  return <div className="detalle-area__presentacion">
    {textos.map(texto => <p key={texto}>{texto}</p>)}
  </div>
}

export default function Marketing({ area }) {
  const { lang } = useLanguage()
  const idioma = textosMarketing[lang] ? lang : 'es'
  const texto = textosMarketing[idioma]
  const { participa, contacto } = seccionesParticipacion(area, idioma, {
    invitacion: <Parrafos textos={texto.invitacion} />,
    postula: texto.postula,
    introduccion: <p>{texto.consulta}</p>,
  })
  const secciones = [
    {
      id: 'area-marketing-rol', icono: 'rol', titulo: texto.rol,
      figura: <CeramicaMoche figura="retrato" />,
      contenido: <Parrafos textos={texto.presentacion} />,
    },
    {
      id: 'area-marketing-equipo', icono: 'equipo', titulo: texto.equipo,
      figura: <EscenaMoche />,
      contenido: <EquipoArea area={area} idioma={idioma} cargos={cargosDeArea(idioma)} />,
    },
    { ...participa, figura: <CeramicaMoche figura="felino" /> },
    { ...contacto, figura: <CeramicaMoche figura="ave" /> },
  ]

  return (
    <DetalleArea area={area} idioma={idioma} etiqueta={texto.indice} secciones={secciones}
      emblema={<RelieveMoche />} ornamento={<GuardaMoche />} />
  )
}
