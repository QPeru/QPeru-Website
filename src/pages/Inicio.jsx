import Hero from '../components/Hero'
import PresentacionInstitucional from '../components/PresentacionInstitucional'
import FestejoInicio from '../components/FestejoInicio'
import { noticiaDestacada } from '../data/presentacion'
import './Inicio.css'

export default function Inicio() {
  return (
    <>
      <Hero />
      <PresentacionInstitucional />
      {noticiaDestacada && <FestejoInicio noticia={noticiaDestacada} />}
    </>
  )
}
