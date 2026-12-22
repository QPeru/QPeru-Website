import { seccionesParticipacion } from '../components/ParticipacionArea'
import { useLanguage } from '../context/LanguageContext'
import DetalleArea, { EquipoArea, LineaArea, ListaArea } from '../components/DetalleArea'
import { CiudadCaral, FigurasCaral, GuardaCaral, TallasCaral } from '../components/ArteCaral'
import './Relaciones.css'

export default function Relaciones({ area }) {
  const { lang, t } = useLanguage()
  const texto = t.areaRelaciones
  const { participa, contacto } = seccionesParticipacion(area, lang)
  const secciones = [
    {
      id: 'area-relaciones-rol', icono: 'rol', titulo: texto.kicker,
      contenido: <div className="detalle-area__presentacion"><p>{texto.intro}</p></div>,
    },
    {
      id: 'area-relaciones-funciones', icono: 'colabora', titulo: texto.funcionesTitulo,
      figura: <CiudadCaral />,
      contenido: <ListaArea items={texto.funciones} />,
    },
    {
      id: 'area-relaciones-equipo', icono: 'equipo', titulo: texto.equipoTitulo,
      contenido: <EquipoArea area={area} idioma={lang} cargos={[texto.rolDir, texto.rolSub]} />,
    },
    {
      id: 'area-relaciones-consultas', icono: 'contacto', titulo: texto.consultasTitulo,
      figura: <TallasCaral />,
      contenido: <>
        <p>{texto.consultasTexto}</p>
        <ul className="detalle-area__lineas">
          {texto.consultas.map(({ q, d }) => (
            <LineaArea key={q} titulo={<span>{q}</span>}><p>{d}</p></LineaArea>
          ))}
        </ul>
      </>,
    },
    participa,
    contacto,
  ]

  return <DetalleArea area={area} idioma={lang} etiqueta={texto.tocTitulo} secciones={secciones}
    emblema={<FigurasCaral />} ornamento={<GuardaCaral />} />
}
