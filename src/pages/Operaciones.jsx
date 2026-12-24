import { seccionesParticipacion } from '../components/ParticipacionArea'
import { useLanguage } from '../context/LanguageContext'
import { content } from '../i18n/content'
import { cargosDeArea } from '../components/Miembrosequipo'
import DetalleArea, { EquipoArea, LineaArea, ListaArea } from '../components/DetalleArea'
import { CeramicaWari, GuardaWari, TextilWari, VasijaWari } from '../components/ArteWari'
import './Operaciones.css'

export default function Operaciones({ area }) {
  const { lang, t } = useLanguage()
  const texto = t.areaOperaciones || content.es.areaOperaciones
  const idioma = t.areaOperaciones ? lang : 'es'
  const { participa, contacto } = seccionesParticipacion(area, idioma, {
    invitacion: <p>{texto.invitacion}</p>,
    introduccion: <p>{texto.contacto}</p>,
  })
  const secciones = [
    {
      id: 'area-operaciones-rol', icono: 'rol', titulo: texto.rolTitulo,
      figura: <CeramicaWari />,
      contenido: <div className="detalle-area__presentacion">
        <p>{texto.rol}</p>
        <p>{texto.rolTexto}</p>
      </div>,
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
      figura: <TextilWari />,
      contenido: <ListaArea items={texto.logros} />,
    },
    {
      id: 'area-operaciones-equipo', icono: 'equipo', titulo: texto.equipoTitulo,
      contenido: <EquipoArea area={area} idioma={lang} cargos={cargosDeArea(lang)} />,
    },
    { ...participa, id: 'area-operaciones-unete' },
    { ...contacto, titulo: texto.contactoTitulo },
  ]

  return <DetalleArea area={area} idioma={idioma} etiqueta={texto.tocTitulo} secciones={secciones}
    emblema={<VasijaWari />} ornamento={<GuardaWari />} />
}
