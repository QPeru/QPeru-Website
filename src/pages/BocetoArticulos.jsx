import CabeceraEditorial from '../components/CabeceraEditorial'
import portada from '../assets/nazca/portada.webp'
import colibri from '../assets/nazca/colibri.webp'
import cantalloc from '../assets/nazca/cantalloc.webp'
import arania from '../assets/nazca/arania.webp'
import ceramica from '../assets/nazca/ceramica.webp'
import mono from '../assets/nazca/mono.webp'
import cerro from '../assets/nazca/cerro.webp'
import condor from '../assets/nazca/condor.webp'
import manos from '../assets/nazca/manos.webp'
import creditos from '../assets/nazca/creditos.txt?url'
import creditosQu from '../assets/nazca/creditos-qu.txt?url'
import { useLanguage } from '../context/LanguageContext'
import './BocetoArticulos.css'

// Muestras para evaluar la composición. No son entradas del blog.
const muestras = [
  {
    foto: colibri, alt: 'El colibrí trazado sobre la pampa de Nazca', figura: true,
    titulo: 'El colibrí de Nazca',
    resumen: 'Un pico largo, dos alas abiertas y una cola en abanico. ¿Cómo se dibuja un ave a esta escala?',
    qu: {
      alt: 'Nazca pampapi siq’isqa q’inti',
      titulo: 'Nazcap q’intin',
      resumen: 'Suni tuspayuq, iskay kichasqa raphrachayuq, mast’arisqa chupayuq. ¿Imaynatataq kayhina hatun pisquta siq’inku?',
    },
  },
  {
    foto: cantalloc, alt: 'Acceso en espiral a un acueducto de Cantalloc',
    titulo: 'El agua bajo el desierto',
    resumen: 'Las espirales de piedra de Cantalloc permiten acceder a los canales que llevan agua al valle.',
    qu: {
      alt: 'Cantallocpi unu apana larq’aman muyuspa uraykuq rumimanta ñan',
      titulo: 'Purun pampap uranpi unu',
      resumen: 'Cantallocpi rumimanta muyuq ñankunantam qhichwaman unu apaq larq’akunaman chayayta atinchik.',
    },
  },
  {
    foto: arania, alt: 'Vista aérea del geoglifo de la araña', figura: true,
    titulo: 'La araña vista desde el aire',
    resumen: 'Seguimos el recorrido de la línea que da forma al cuerpo y a las ocho patas de la araña.',
    qu: {
      alt: 'Hanaqmanta qhawasqa kusi kusip siq’in',
      titulo: 'Hanaqmanta qhawasqa kusi kusi',
      resumen: 'Kusi kusip kurkuntawan pusaq chakinkunatawan rikuchiq siq’ita qatinchik.',
    },
  },
  {
    foto: ceramica, alt: 'Cuenco nazca decorado con aves de colores',
    titulo: 'Aves pintadas en arcilla',
    resumen: 'Un cuenco nazca revela cómo sus artesanos usaban el color y la repetición para representar aves.',
    qu: {
      alt: 'Ñawra llimp’iyuq pisqukunawan sumaqchasqa Nazca p’uku',
      titulo: 'Mit’upi llimp’isqa pisqukuna',
      resumen: 'Nazca p’ukupim rikunchik imayna maki kamayuqkuna pisqukunata ñawra llimp’ikunawan kutipaspa siq’isqankuta.',
    },
  },
  {
    foto: mono, alt: 'Figura del mono con la cola en espiral', figura: true,
    titulo: 'La espiral del mono',
    resumen: 'La curva de la cola contrasta con las líneas rectas que atraviesan la pampa a su alrededor.',
    qu: {
      alt: 'Muyusqa chupayuq k’usillup siq’in',
      titulo: 'K’usillup muyusqa chupan',
      resumen: 'Pampanta chimpaykuq chiqan siq’ikunap chawpinpiqa k’usillup muyusqa chupanmi sut’ita rikukun.',
    },
  },
  {
    foto: cerro, alt: 'La carretera hacia Nazca con Cerro Blanco al fondo',
    titulo: 'Cerro Blanco y el valle',
    resumen: 'Desde la carretera, la gran duna asoma detrás de los campos y las casas de Nazca.',
    qu: {
      alt: 'Nazcaman riq ñan, qhipanpi Cerro Blanco',
      titulo: 'Cerro Blancowan qhichwawan',
      resumen: 'Hatun ñanmantaqa Nazcap chakrankunap, wasinkunap qhipanpim hatun aqu urqu rikukun.',
    },
  },
  {
    foto: condor, alt: 'El cóndor con las alas extendidas sobre la pampa', figura: true,
    titulo: 'Las alas del cóndor',
    resumen: 'Las líneas paralelas de las plumas permiten reconocer la silueta del ave en pleno vuelo.',
    qu: {
      alt: 'Pampapi raphrankunata mast’ariq kuntur',
      titulo: 'Kunturpa raphrankuna',
      resumen: 'Purunkunap kuskachasqa siq’inkunamantam phalaq kunturpa rikch’ayninta riqsiyta atinchik.',
    },
  },
  {
    foto: manos, alt: 'La carretera Panamericana junto a los geoglifos del árbol y las manos', figura: true,
    titulo: 'El árbol y las manos',
    resumen: 'Junto a la Panamericana, dos figuras comparten un paisaje de caminos antiguos y modernos.',
    qu: {
      alt: 'Panamericana ñanpa qayllanpi sach’ap, makikunap siq’inkuna',
      titulo: 'Sach’awan makikunawan',
      resumen: 'Panamericana ñanpa qayllanpim iskay siq’i rikukun, ñawpa ñankunap, musuq ñankunap chawpinpi.',
    },
  },
]

export default function BocetoArticulos({ lang }) {
  const { t } = useLanguage()
  const esQu = lang === 'qu'
  return (
    <section className="boceto-articulos" lang={lang} data-animation-disabled="true"
      aria-label={esQu ? 'Manaraq lluqsichisqa qillqasqakunap rikch’aynin' : 'Boceto de artículos sin publicar'}>
      <header className="ev">
        <CabeceraEditorial titulo={esQu ? <>QPerúp <span>qillqasqankuna</span></> : <>Artículos <span>de QPerú</span></>} imagen={portada} />
        <a className="boceto-creditos" href={esQu ? creditosQu : creditos} target="_blank" rel="noopener noreferrer">
          {esQu ? 'Rikch’ay hurquqkuna' : 'Créditos fotográficos'}
        </a>
      </header>
      <div className="boceto-lista">
        {muestras.map(muestra => {
          const { alt, titulo, resumen } = esQu ? muestra.qu : muestra
          return (
            <div className="boceto-tarjeta" key={muestra.foto}>
              <img className="boceto-imagen" data-geoglifo={muestra.figura} src={muestra.foto} alt={alt} width="480" height="240" />
              <div className="boceto-cuerpo">
                <h2>{titulo}</h2>
                <p>{resumen}</p>
                <button type="button" disabled>{t.noticiasSeccion.tarjeta.leerMas}</button>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
