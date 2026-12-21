import { useLanguage } from '../context/LanguageContext'
import DetalleArea, { Ancla, EquipoArea, LineaArea, ListaArea } from '../components/DetalleArea'
import './Relaciones.css'

export default function Relaciones({ area }) {
  const { lang, t } = useLanguage()
  const texto = t.areaRelaciones
  const secciones = [
    {
      id: 'area-relaciones-rol', icono: 'rol', titulo: texto.kicker,
      contenido: <>
        <div className="detalle-area__presentacion"><p>{texto.intro}</p></div>
        <Ancla className="detalle-area__cta" id="area-relaciones-consultas">{texto.cta}</Ancla>
      </>,
    },
    {
      id: 'area-relaciones-funciones', icono: 'colabora', titulo: texto.funcionesTitulo,
      contenido: <ListaArea items={texto.funciones} />,
    },
    {
      id: 'area-relaciones-equipo', icono: 'equipo', titulo: texto.equipoTitulo,
      contenido: <EquipoArea area={area} idioma={lang} cargos={[texto.rolDir, texto.rolSub]} />,
    },
    {
      id: 'area-relaciones-consultas', icono: 'contacto', titulo: texto.consultasTitulo,
      contenido: <>
        <p>{texto.consultasTexto}</p>
        <ul className="detalle-area__lineas">
          {texto.consultas.map(({ q, d }) => (
            <LineaArea key={q} titulo={<span>{q}</span>}><p>{d}</p></LineaArea>
          ))}
        </ul>
      </>,
    },
  ]

  return <DetalleArea area={area} idioma={lang} etiqueta={texto.tocTitulo} secciones={secciones} />
}
