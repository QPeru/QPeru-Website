import { useLocation } from 'react-router-dom'
import Equipo from '../components/Equipo'
import Investigacion from './Investigacion'
import { esHashInvestigacion } from '../data/navegacionInvestigacion'

export default function SobreNosotros() {
  const { hash } = useLocation()
  return esHashInvestigacion(hash) ? <Investigacion /> : <Equipo />
}
