import { useLanguage } from '../context/LanguageContext'
import { valores } from '../data/valores'
import CabeceraEditorial from '../components/CabeceraEditorial'
import CampoEstelar from '../components/CampoEstelar'
import MisionVision from '../components/MisionVision'
import NuestrosValores from '../components/NuestrosValores'
import './MisionVisionValores.css'

export default function MisionVisionValores() {
  const { t, lang } = useLanguage()
  const { mvv, mision, vision } = t.sobreNosotros
  const { title, items } = valores[lang]
  const { firstLine, connector, emphasis } = mvv.title

  return (
    <div className="mvv-pagina" lang={lang}>
      <div className="mvv-portada" data-scene="">
        <CabeceraEditorial
          titulo={<>{firstLine}{' '}<span className="mvv-titulo-final">
            {connector && `${connector} `}<span>{emphasis}</span>
          </span></>}
          subtitulo={mvv.intro}
        />
        <div className="mvv-amanecer" aria-hidden="true">
          <img src="/imagenes/mision/municipalidad-lima.jpg" width="960" height="720" alt="" fetchpriority="high" data-parallax="background" data-reveal="none" />
          <CampoEstelar className="mvv-luces" />
        </div>
      </div>
      <MisionVision mision={mision} vision={vision} lang={lang} />
      <NuestrosValores title={title} items={items} lang={lang} />
    </div>
  )
}
