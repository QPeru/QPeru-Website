import Hero from '../components/Hero'
import PresentacionInstitucional from '../components/PresentacionInstitucional'
import AchievementModal from '../components/AchievementModal'
import { reconocimientoQoders } from '../data/reconocimientos'
import './Inicio.css'

export default function Inicio() {
  return (
    <>
      <Hero />
      <PresentacionInstitucional />
      <AchievementModal reconocimiento={reconocimientoQoders} />
    </>
  )
}
