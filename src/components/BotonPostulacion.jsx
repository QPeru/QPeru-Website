import { useState } from 'react'
import { formulariosArea } from '../data/formulariosArea'

const textos = {
  es: {
    nombre: 'nombre',
    postular: nombre => `Postula a ${nombre}`,
    espera: 'Las postulaciones se habilitarán al terminar la cuenta regresiva.',
    pendiente: 'Formulario de postulación pendiente.',
  },
  en: {
    nombre: 'nombreEn',
    postular: nombre => `Apply to ${nombre}`,
    espera: 'Applications will open when the countdown ends.',
    pendiente: 'Application form pending.',
  },
  qu: {
    nombre: 'nombreQu',
    postular: nombre => `${nombre} t’aqaman qillqakuy`,
    espera: 'Yupay tukukuptinmi qillqakuyta atinki.',
    pendiente: 'Manaraqmi suti qillqana raphi kanchu.',
  },
}

export default function BotonPostulacion({ area, idioma, abierta, portada = false, postula }) {
  const [mostrarAviso, setMostrarAviso] = useState(false)
  const texto = textos[idioma] || textos.es
  const nombre = area[texto.nombre]
  const etiqueta = texto.postular(nombre)
  const formulario = formulariosArea[area.id]
  const estado = `${portada ? 'inicio' : 'area'}-${area.id}-estado-postulacion`
  const clase = portada ? 'qi-postular' : 'detalle-area__cta detalle-area__postular'
  const contenido = portada ? <><span aria-hidden="true">{area.simbolo}</span>{nombre}</> : etiqueta

  if (abierta && formulario) return <>
    {postula && <p>{postula}</p>}
    <a className={clase} aria-label={etiqueta} href={formulario} target="_blank" rel="noopener noreferrer">
      {contenido}
    </a>
  </>

  return <>
    <button className={clase} type="button" disabled={!abierta} aria-label={etiqueta}
      aria-describedby={abierta ? undefined : estado}
      aria-controls={abierta ? estado : undefined} aria-expanded={abierta ? mostrarAviso : undefined}
      onClick={() => setMostrarAviso(visible => !visible)}>{contenido}</button>
    <p id={estado} className={!abierta && portada ? 'solo-lectores' : portada ? 'qi-aviso' : 'detalle-area__pendiente'}
      hidden={abierta && !mostrarAviso}>{abierta ? texto.pendiente : texto.espera}</p>
  </>
}
