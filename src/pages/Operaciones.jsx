import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { content } from '../i18n/content'
import { cargosDeArea } from '../components/Miembrosequipo'
import DetalleArea, { Ancla, EquipoArea, Flecha, LineaArea, ListaArea } from '../components/DetalleArea'
import './Operaciones.css'

export default function Operaciones({ area }) {
  const { lang, t } = useLanguage()
  const texto = t.areaOperaciones || content.es.areaOperaciones
  const secciones = [
    {
      id: 'area-operaciones-rol', icono: 'rol', titulo: texto.rolTitulo,
      contenido: <>
        <div className="detalle-area__presentacion">
          <p>{texto.rol}</p>
          <p>{texto.rolTexto}</p>
        </div>
        <Ancla id="area-operaciones-contacto" className="detalle-area__cta">{texto.contactoTitulo}</Ancla>
      </>,
    },
    {
      id: 'area-operaciones-areas', icono: 'areas', titulo: texto.areasTitulo,
      contenido: <ul className="detalle-area__lineas">
        {texto.areas.map(({ titulo, desc, dato }) => (
          <LineaArea key={titulo} titulo={<span>{titulo}</span>}>
            <p>{desc}</p>
            {dato != null && <strong>{dato}</strong>}
          </LineaArea>
        ))}
      </ul>,
    },
    {
      id: 'area-operaciones-como-trabajamos', icono: 'procesos', titulo: texto.comoTrabajamosTitulo,
      contenido: <p>{texto.comoTrabajamos}</p>,
    },
    {
      id: 'area-operaciones-logros', icono: 'avances', titulo: texto.logrosTitulo,
      contenido: <ListaArea items={texto.logros} />,
    },
    {
      id: 'area-operaciones-equipo', icono: 'equipo', titulo: texto.equipoTitulo,
      contenido: <EquipoArea area={area} idioma={lang} cargos={cargosDeArea(lang)} />,
    },
    {
      id: 'area-operaciones-aliados', icono: 'colabora', titulo: texto.aliadosTitulo,
      contenido: <ListaArea items={texto.aliados} />,
    },
    {
      id: 'area-operaciones-unete', icono: 'unete', titulo: texto.uneteTitulo,
      contenido: <>
        <p>{texto.unete.texto}</p>
        <div className="detalle-area__enlaces">
          <Link className="detalle-area__enlace" to="/solicitud">{texto.unete.voluntariado}<Flecha /></Link>
          <Link className="detalle-area__enlace" to="/solicitud">{texto.unete.colaboracion}<Flecha /></Link>
        </div>
      </>,
    },
    {
      id: 'area-operaciones-contacto', icono: 'contacto', titulo: texto.contactoTitulo,
      contenido: <p>{texto.contacto}</p>,
    },
  ]

  return <DetalleArea area={area} idioma={t.areaOperaciones ? lang : 'es'} etiqueta={texto.tocTitulo} secciones={secciones} />
}
