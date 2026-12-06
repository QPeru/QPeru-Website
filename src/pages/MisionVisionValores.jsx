import { useLanguage } from '../context/LanguageContext'
import CabeceraEditorial from '../components/CabeceraEditorial'
import CampoEstelar from '../components/CampoEstelar'
import MisionVision from '../components/MisionVision'
import NuestrosValores from '../components/NuestrosValores'
import './MisionVisionValores.css'

export default function MisionVisionValores() {
  const { t, lang } = useLanguage()

  const s = t.sobreNosotros
  const { mvv, mision, vision, valores } = s

  return (
    <div className="mvv-pagina">
      <CampoEstelar className="mvv-estrellas" />
      <CabeceraEditorial titulo={mvv.title} subtitulo={mvv.intro} fondoVideo />

      <MisionVision mision={mision} vision={vision} lang={lang} />

      {/* 3. Valores */}
      <NuestrosValores title={valores.title} items={valores.items} lang={lang} />
    </div>
  )
}
