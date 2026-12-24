import { lazy } from 'react'
import { useLocation } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'
import { areaPorHash } from '../data/navegacion'
import Equipo from '../components/Equipo'
import PortadaArea from '../components/PortadaArea'

const paginas = {
  academica: lazy(() => import('./Academica')),
  investigacion: lazy(() => import('./Investigacion')),
  legal: lazy(() => import('./Legal')),
  marketing: lazy(() => import('./Marketing')),
  relaciones: lazy(() => import('./Relaciones')),
  operaciones: lazy(() => import('./Operaciones')),
}

export default function SobreNosotros() {
  const { hash } = useLocation()
  const { lang } = useLanguage()
  const area = areaPorHash(hash)
  if (!area) return <Equipo />

  const Contenido = paginas[area.id] || Equipo
  return (
    <div key={area.id} id={`area-${area.id}`} style={{ '--area-color': area.color }}>
      <PortadaArea area={area} idioma={lang} />
      <Contenido area={area} />
    </div>
  )
}
