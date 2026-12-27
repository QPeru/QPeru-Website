import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { crearGrafoInvestigacion } from '../data/exploradorInvestigacion'
import EscenarioTiticaca, { IconoExplorador } from './EscenarioTiticaca'
import './ExploradorInvestigacion.css'

const interfaz = {
  es: {
    etiqueta: 'Áreas de investigación', titulo: 'Explorador de', enfasis: 'Investigación',
    buscar: 'Buscar área, subárea o artículo...', buscarAreas: 'Buscar área o subárea…', resultados: 'Resultados de búsqueda', sinResultados: 'No encontramos coincidencias.',
    todas: 'Todas las áreas', todos: 'Todos los artículos', vista: 'Visualización', grafo: 'Grafo', lista: 'Lista',
    presentar: 'Presentar', anterior: 'Anterior', siguiente: 'Siguiente', pausar: 'Pausar', reanudar: 'Reanudar', salir: 'Salir de presentación',
    cerrar: 'Cerrar inspector', inspector: 'Detalle científico', subareas: 'Subáreas', articulos: 'Artículos', explorar: 'Explorar área',
    vacio: 'Todavía no hay artículos registrados para esta línea de investigación',
    sinFiltrados: 'No hay artículos que coincidan con el filtro.', areaDe: 'Área de investigación',
    escena: 'Ilustración del lago Titicaca con islas de totora conectadas',
    camara: 'Mapa interactivo. Pellizca para ampliar o reducir. Arrastra en la pantalla o desplázate con dos dedos en el trackpad. Usa las flechas y cero para ajustar.',
    inicio: 'Volver al nodo principal',
    leyenda: 'Leyenda', conexion: 'Camino de totora',
    tipos: { root: 'Nodo principal', 'research-area': 'Área de investigación', subarea: 'Subárea científica', article: 'Artículo científico' },
    leer: 'Leer artículo', doi: 'Ver DOI', arxiv: 'Consultar arXiv', pdf: 'Ver PDF', copiar: 'Copiar cita', copiado: 'Cita copiada', errorCopia: 'No se pudo copiar la cita.',
    palabras: 'Palabras clave', metodos: 'Métodos', relaciones: 'Subáreas relacionadas',
  },
  en: {
    etiqueta: 'Research areas', titulo: 'Research', enfasis: 'Explorer',
    descripcion: 'Explore our research areas and how their subareas connect.',
    buscar: 'Search areas, subareas or articles...', buscarAreas: 'Search areas or subareas…', resultados: 'Search results', sinResultados: 'No matches found.',
    todas: 'All research areas', todos: 'All articles', vista: 'View', grafo: 'Graph', lista: 'List',
    presentar: 'Present', anterior: 'Previous', siguiente: 'Next', pausar: 'Pause', reanudar: 'Resume', salir: 'Exit presentation',
    cerrar: 'Close details', inspector: 'Scientific details', subareas: 'Subareas', articulos: 'Articles', explorar: 'Explore area',
    vacio: 'No articles have been recorded for this research area yet',
    sinFiltrados: 'No articles match this filter.', areaDe: 'Research area',
    escena: 'Illustration of Lake Titicaca with connected floating reed islands',
    camara: 'Interactive map. Pinch to zoom. Drag on the touchscreen or pan with two fingers on the trackpad. Use arrow keys to pan and zero to fit.',
    inicio: 'Return to the main node',
    leyenda: 'Legend', conexion: 'Totora reed walkway', credito: 'Illustrated scene inspired by the Uros. Flag from Wikimedia Commons.',
    tipos: { root: 'Main node', 'research-area': 'Research area', subarea: 'Research subarea', article: 'Research article' },
    leer: 'Read article', doi: 'View DOI', arxiv: 'View arXiv', pdf: 'View PDF', copiar: 'Copy citation', copiado: 'Citation copied', errorCopia: 'Could not copy the citation.',
    palabras: 'Keywords', metodos: 'Methods', relaciones: 'Related subareas',
  },
  qu: {
    etiqueta: 'K’uskiy t’aqakuna', titulo: 'K’uskiy t’aqakunata', enfasis: 'riqsiy',
    descripcion: 'Kay siq’ipi k’uskiy t’aqakunata, huch’uy t’aqakunatapas akllay, imayna t’inkisqa kasqankuta qhawanaykipaq.',
    buscar: 'T’aqata, huch’uy t’aqata utaq qillqasqata maskhay', buscarAreas: 'T’aqata maskhay…', pista: 'T’aqa, qillqasqa…', resultados: 'Maskhaspa tarisqakuna', sinResultados: 'Manam maskhasqaykita tariykuchu.',
    todas: 'Llapan t’aqakuna', todos: 'Llapan qillqasqakuna', vista: 'Imayna qhawana', grafo: 'Siq’i', lista: 'Sinri',
    presentar: 'Rikuchiy', anterior: 'Ñawpaq', siguiente: 'Qhipa', pausar: 'Sayachiy', reanudar: 'Purichillay', salir: 'Rikuchiymanta lluqsiy',
    cerrar: 'Willanata wichq’ay', inspector: 'K’uskiymanta willana', subareas: 'Huch’uy t’aqakuna', articulos: 'Qillqasqakuna', explorar: 'T’aqata riqsiy',
    vacio: 'Kay k’uskiy t’aqapiqa manaraqmi qillqasqakunata churaykuchu',
    sinFiltrados: 'Manam akllasqaykiman hina qillqasqakuna kanchu.', areaDe: 'K’uskiy t’aqa',
    escena: 'Titicaca quchapi tuturamanta rurasqa wat’akuna, ñankunawan t’inkisqa.',
    camara: 'Kuyuchina pacha t’iktusqa. Hatunyachinapaq iskay ruk’anaykita t’aqay, huch’uyyachinapaqtaq huñuy. Pantallapi aysay utaq trackpad nisqapi iskay ruk’anaykiwan kuyuchiy. Wach’ikunawan kuyuchiy, 0 ñit’inawanqa hunt’ata qhaway.',
    inicio: 'Chawpi wat’aman kutiy',
    leyenda: 'Unanchakuna', conexion: 'Tutura ñan', credito: 'Uros ayllup kawsayninman hina siq’isqa. Unanchaqa Wikimedia Commons nisqamanta.',
    tipos: { root: 'Chawpi wat’a', 'research-area': 'K’uskiy t’aqa', subarea: 'Huch’uy k’uskiy t’aqa', article: 'K’uskiymanta qillqasqa' },
    leer: 'Qillqasqata ñawinchay', doi: 'DOI nisqata qhaway', arxiv: 'arXiv nisqapi maskhay', pdf: 'PDF nisqata qhaway', copiar: 'Pukyumanta willanata kikinchay', copiado: 'Willana kikinchasqaña', errorCopia: 'Manam willanata kikinchayta atikurqanchu.',
    palabras: 'Kuraq simikuna', metodos: 'Llamk’ay ñankuna', relaciones: 'T’inkisqa huch’uy t’aqakuna',
  },
}

function Orbita() {
  return <svg className="rex-orbita" viewBox="0 0 180 180" fill="none" aria-hidden="true">
    {[0, 60, 120].map((angulo) => <ellipse key={angulo} cx="90" cy="90" rx="80" ry="27" transform={`rotate(${angulo} 90 90)`} stroke="currentColor" />)}
    <circle cx="48" cy="56" r="4" fill="currentColor" /><circle cx="147" cy="74" r="4" fill="currentColor" /><circle cx="89" cy="90" r="4" fill="currentColor" />
  </svg>
}

function Leyenda({ texto, hayArticulos }) {
  const tipos = Object.entries(texto.tipos).filter(([tipo]) => tipo !== 'article' || hayArticulos)
  return <details className="rex-leyenda" open>
    <summary className="desplegable">{texto.leyenda}</summary>
    <ul>
      {tipos.map(([tipo, etiqueta]) => <li key={tipo}><i className={`rex-marca-leyenda rex-marca-leyenda--${tipo}`} aria-hidden="true">
        {tipo === 'article' || tipo === 'subarea' ? <IconoExplorador nombre={tipo} /> : null}
      </i>{etiqueta}</li>)}
      <li><i className="rex-marca-leyenda rex-marca-leyenda--camino" aria-hidden="true" />{texto.conexion}</li>
    </ul>
  </details>
}

const normalizar = (valor) => String(valor).normalize('NFD').replace(/[\p{Diacritic}’'ʼ]/gu, '').toLowerCase()

function coincide(nodo, consulta) {
  const { authors, year, keywords, doi, shortVenue, venue } = nodo.metadata || {}
  const campos = [nodo.title, authors, year, keywords, shortVenue, venue, doi && `https://doi.org/${doi}`]
  return normalizar(campos.flat().join(' ')).includes(normalizar(consulta))
}

function ListaNodos({ nodos, elegir, seleccionado }) {
  return <ul className="rex-lista-nodos">{nodos.map((nodo) => <li key={nodo.id}>
    <button type="button" aria-pressed={seleccionado?.id === nodo.id} onClick={() => elegir(nodo)}>
      <IconoExplorador nombre={nodo.icon} /><span lang={nodo.lang}>{nodo.title}</span>
    </button>
  </li>)}</ul>
}

function Inspector({ texto, grafo, seleccionado, area, expandido, mostrarArticulos, documentos, total, elegir, cerrar, desplegar, alternarArticulos }) {
  const [copia, setCopia] = useState('')
  const metadata = seleccionado.metadata || {}
  const articulo = seleccionado.type === 'article'
  const subarea = seleccionado.type === 'subarea'
  const enlaces = [
    [texto.leer, metadata.url], [texto.doi, metadata.doi && `https://doi.org/${metadata.doi}`],
    [texto.arxiv, metadata.arxiv && `https://arxiv.org/abs/${metadata.arxiv}`], [texto.pdf, metadata.pdf],
  ]

  return <aside className="rex-inspector" aria-label={texto.inspector}>
    <header>
      <span className="rex-icono-inspector"><IconoExplorador nombre={seleccionado.icon} /></span>
      <h3 lang={seleccionado.lang}>{seleccionado.title}</h3>
      <button type="button" className="rex-cerrar" aria-label={texto.cerrar} onClick={cerrar}><IconoExplorador nombre="close" /></button>
    </header>
    {subarea && <p className="rex-contexto">{texto.areaDe} · <span lang={area.lang}>{area.title}</span></p>}
    {seleccionado.description && <p>{seleccionado.description}</p>}
    {articulo ? <>
      {metadata.authors && <p>{metadata.authors.join(', ')}</p>}
      <p>{[metadata.year, metadata.venue, metadata.type, metadata.category].filter(Boolean).join(' · ')}</p>
      {metadata.keywords?.length > 0 && <p><strong>{texto.palabras}</strong> {metadata.keywords.join(', ')}</p>}
      {metadata.methods?.length > 0 && <p><strong>{texto.metodos}</strong> {metadata.methods.join(', ')}</p>}
      <p><strong>{texto.relaciones}</strong></p>
      <ListaNodos nodos={seleccionado.parentIds.map((id) => grafo.nodos.get(id))} elegir={elegir} />
      <div className="rex-enlaces-articulo">
        {enlaces.map(([etiqueta, enlace]) => enlace && <a key={etiqueta} href={enlace} target="_blank" rel="noreferrer">{etiqueta}</a>)}
        {metadata.citation && <button type="button" onClick={async () => {
          try {
            await navigator.clipboard.writeText(metadata.citation)
            setCopia(texto.copiado)
          } catch { setCopia(texto.errorCopia) }
        }}>{texto.copiar}</button>}
      </div>
      {copia && <p role="status">{copia}</p>}
    </> : <>
      {!subarea && <button type="button" className="rex-fila-inspector" aria-expanded={expandido} aria-controls="rex-subareas" onClick={() => desplegar(!expandido)}>
        <IconoExplorador nombre="network" /><span>{texto.subareas} ({area.subareas.length})</span>
      </button>}
      {expandido && !subarea && <div id="rex-subareas"><ListaNodos nodos={area.subareas} elegir={elegir} seleccionado={seleccionado} /></div>}
      {grafo.articulos.length > 0 && <button type="button" className="rex-fila-inspector" aria-expanded={mostrarArticulos} aria-controls="rex-articulos" onClick={alternarArticulos}>
        <IconoExplorador nombre="article" /><span>{texto.articulos} ({total})</span>
      </button>}
      {grafo.articulos.length > 0 && mostrarArticulos && <div id="rex-articulos">
        {documentos.length ? <ListaNodos nodos={documentos} elegir={elegir} seleccionado={seleccionado} />
          : <p className="rex-vacio">{total ? texto.sinFiltrados : `${texto.vacio}.`}</p>}
      </div>}
      {!subarea && <button type="button" className="rex-boton-research" onClick={() => desplegar(true)}>{texto.explorar}</button>}
    </>}
  </aside>
}

export default function ExploradorInvestigacion({ idioma, lineas }) {
  const texto = interfaz[idioma]
  const grafo = useMemo(() => crearGrafoInvestigacion(lineas, idioma), [lineas, idioma])
  const [seleccion, setSeleccion] = useState(grafo.raiz.id)
  const [rama, setRama] = useState(null)
  const [expandido, setExpandido] = useState(false)
  const [mostrarArticulos, setMostrarArticulos] = useState(false)
  const [consulta, setConsulta] = useState('')
  const [filtroArea, setFiltroArea] = useState('')
  const [filtroArticulo, setFiltroArticulo] = useState('')
  const [vista, setVista] = useState('grafo')
  const [recorrido, setRecorrido] = useState(null)
  const [visible, setVisible] = useState(false)
  const [pestanaActiva, setPestanaActiva] = useState(() => !document.hidden)
  const escenario = useRef(null)
  const buscador = useRef(null)
  const area = grafo.nodos.get(rama)
  const seleccionado = grafo.nodos.get(seleccion)

  useEffect(() => {
    const observador = new IntersectionObserver(([entrada]) => setVisible(entrada.isIntersecting), { threshold: .08 })
    observador.observe(escenario.current)
    const visibilidad = () => setPestanaActiva(!document.hidden)
    document.addEventListener('visibilitychange', visibilidad)
    return () => {
      observador.disconnect()
      document.removeEventListener('visibilitychange', visibilidad)
    }
  }, [])

  function padresDeArea(nodo) {
    if (nodo.type === 'research-area') return [nodo.id]
    if (nodo.type === 'subarea') return nodo.parentIds
    return nodo.parentIds.flatMap((id) => grafo.nodos.get(id)?.type === 'research-area' ? [id] : grafo.nodos.get(id)?.parentIds || [])
  }

  const filtroCoincide = ({ metadata }, filtro = filtroArticulo) => {
    if (!filtro) return true
    const separador = filtro.indexOf(':')
    return String(metadata?.[filtro.slice(0, separador)]) === filtro.slice(separador + 1)
  }
  const areasDisponibles = grafo.areas.filter(({ id }) => !filtroArea || id === filtroArea)
  const documentosRelacionados = grafo.articulos.filter((articulo) => seleccionado.type === 'subarea'
    ? articulo.parentIds.includes(seleccion)
    : rama && padresDeArea(articulo).includes(rama))
  const documentos = documentosRelacionados.filter(nodo => filtroCoincide(nodo))
  const resultados = consulta.trim() ? [...grafo.nodos.values()].filter((nodo) => nodo.type !== 'root'
    && (!filtroArea || padresDeArea(nodo).includes(filtroArea))
    && (nodo.type !== 'article' || filtroCoincide(nodo))
    && coincide(nodo, consulta.trim())).slice(0, 10) : []
  const opcionesArticulo = ['category', 'year', 'type'].flatMap((campo) =>
    [...new Set(grafo.articulos.map(({ metadata }) => metadata?.[campo]).filter(Boolean))].map((valor) => [`${campo}:${valor}`, valor]))

  const ruta = new Set([grafo.raiz.id])
  if (rama) ruta.add(rama)
  if (area && expandido && seleccionado.type === 'research-area') area.subareas.forEach(({ id }) => ruta.add(id))
  if (mostrarArticulos) documentos.forEach(({ id }) => ruta.add(id))
  seleccionado.parentIds.forEach((id) => ruta.add(id))
  ruta.add(seleccion)
  const hayArticulos = grafo.articulos.length > 0
  const buscar = hayArticulos ? texto.buscar : texto.buscarAreas
  const nodosDocumento = mostrarArticulos ? documentos : []

  const pausar = useCallback(() => {
    setRecorrido((actual) => actual?.activo ? { ...actual, activo: false } : actual)
  }, [])

  function reiniciar() {
    setSeleccion(grafo.raiz.id)
    setRama(null)
    setExpandido(false)
    setMostrarArticulos(false)
  }

  function elegir(nodo) {
    pausar()
    if (nodo.type === 'root') { setFiltroArea(''); reiniciar(); return }
    const padres = padresDeArea(nodo)
    const destino = padres.includes(rama) ? rama : padres[0]
    if (filtroArea && filtroArea !== destino) setFiltroArea(destino)
    setSeleccion(nodo.id)
    setRama(destino)
    setExpandido(nodo.type !== 'research-area')
    setMostrarArticulos(nodo.type !== 'research-area')
  }

  function elegirResultado(nodo) {
    elegir(nodo)
    setConsulta('')
    buscador.current.focus()
  }

  function filtrarArticulos(filtro) {
    pausar()
    setFiltroArticulo(filtro)
    if (!filtro) return
    const resultados = grafo.articulos.filter(nodo => filtroCoincide(nodo, filtro)
      && (!filtroArea || padresDeArea(nodo).includes(filtroArea)))
    if (resultados.length === 1) elegir(resultados[0])
    else if (area) {
      setSeleccion(area.id)
      setMostrarArticulos(true)
    }
  }

  function seleccionarPaso(indice) {
    const nodo = grafo.areas[indice]
    if (!nodo) {
      reiniciar()
      return
    }
    setSeleccion(nodo.id)
    setRama(nodo.id)
    setExpandido(true)
    setMostrarArticulos(true)
  }

  const paso = recorrido?.indice
  const reproduciendo = recorrido?.activo
  useEffect(() => {
    if (paso === undefined) return
    const nodo = grafo.areas[paso]
    setSeleccion(nodo?.id || grafo.raiz.id)
    setRama(nodo?.id || null)
    setExpandido(Boolean(nodo))
    setMostrarArticulos(Boolean(nodo))
  }, [paso, grafo])

  useEffect(() => {
    if (!reproduciendo || !visible || !pestanaActiva) return
    const ultimo = grafo.areas.length - 1
    const reloj = setTimeout(() => setRecorrido((actual) => actual?.activo
      ? { indice: Math.min(actual.indice + 1, ultimo), activo: actual.indice < ultimo }
      : actual), paso < 0 ? 1900 : 7000)
    return () => clearTimeout(reloj)
  }, [reproduciendo, paso, visible, pestanaActiva, grafo])

  function moverPresentacion(direccion) {
    const indice = Math.max(-1, Math.min(grafo.areas.length - 1, paso + direccion))
    setRecorrido({ indice, activo: false })
    if (indice === paso) seleccionarPaso(indice)
  }

  function comenzarPresentacion() {
    setFiltroArea('')
    setFiltroArticulo('')
    setVista('grafo')
    setRecorrido({ indice: -1, activo: !matchMedia('(prefers-reduced-motion: reduce)').matches })
  }

  return <div className="rex" ref={escenario} data-activo={visible && pestanaActiva} data-vista={vista}
    onKeyDown={(event) => {
      if (event.key !== 'Escape') return
      if (consulta) setConsulta('')
      else if (recorrido) setRecorrido(null)
      else {
        reiniciar()
        escenario.current.querySelector('[data-isla="qperu-research"]')?.focus({ preventScroll: true })
      }
    }}>
    <div className="rex-paisaje" aria-hidden="true">
      <div className="rex-lago" data-parallax="background"><div className="rex-agua" /></div>
    </div>
    <header className="rex-encabezado">
      <Orbita />
      <p className="rex-etiqueta">{texto.etiqueta}</p>
      <h2>{texto.titulo} <span>{texto.enfasis}</span> ∇</h2>
      {texto.descripcion && <p>{texto.descripcion}</p>}
    </header>

    <div className="rex-herramientas">
      <form role="search" className="rex-buscador" onSubmit={(event) => { event.preventDefault(); if (resultados[0]) elegirResultado(resultados[0]) }}>
        <IconoExplorador nombre="search" />
        <input ref={buscador} type="search" autoComplete="off" value={consulta} aria-label={buscar} placeholder={hayArticulos && texto.pista ? texto.pista : buscar}
          aria-controls={consulta.trim() ? 'rex-resultados' : undefined}
          onChange={(event) => { pausar(); setConsulta(event.target.value) }} />
        {consulta.trim() && <div className="rex-resultados" id="rex-resultados" aria-label={texto.resultados}>
          {resultados.length ? <ListaNodos nodos={resultados} elegir={elegirResultado} /> : <p role="status">{texto.sinResultados}</p>}
        </div>}
      </form>
      <select aria-label={texto.todas} value={filtroArea} onChange={(event) => {
        const id = event.target.value
        setFiltroArea(id)
        if (id) elegir(grafo.nodos.get(id))
        else { pausar(); reiniciar() }
      }}>
        <option value="">{texto.todas}</option>
        {grafo.areas.map(({ id, title, lang }) => <option key={id} value={id} lang={lang}>{title}</option>)}
      </select>
      {hayArticulos && <select aria-label={texto.todos} value={filtroArticulo} disabled={opcionesArticulo.length === 0}
        onChange={(event) => filtrarArticulos(event.target.value)}>
        <option value="">{texto.todos}</option>
        {opcionesArticulo.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
      </select>}
      <div className="rex-vistas" role="group" aria-label={texto.vista}>
        {[['grafo', 'graph'], ['lista', 'list']].map(([id, icono]) => <button key={id} type="button" aria-pressed={vista === id}
          onClick={() => { pausar(); setVista(id) }}><IconoExplorador nombre={icono} />{texto[id]}</button>)}
      </div>
      {!recorrido && <button className="rex-presentar" type="button" onClick={comenzarPresentacion}><IconoExplorador nombre="play" />{texto.presentar}</button>}
    </div>

    {recorrido && <div className="rex-recorrido" role="group" aria-label={texto.presentar}>
      <span role="status">{paso < 0 ? grafo.raiz.title : `${paso + 1} / ${grafo.areas.length} · ${grafo.areas[paso].title}`}</span>
      <button type="button" disabled={paso < 0} onClick={() => moverPresentacion(-1)}>{texto.anterior}</button>
      <button type="button" disabled={paso === grafo.areas.length - 1} onClick={() => moverPresentacion(1)}>{texto.siguiente}</button>
      <button type="button" onClick={() => setRecorrido({ ...recorrido, activo: !reproduciendo })}>{reproduciendo ? texto.pausar : texto.reanudar}</button>
      <button type="button" onClick={() => setRecorrido(null)}>{texto.salir}</button>
    </div>}

    <div className="rex-superficie">
      {vista === 'grafo' ? <EscenarioTiticaca grafo={grafo} etiquetas={texto} seleccionado={seleccionado} area={area} ruta={ruta}
        expandido={expandido} documentos={nodosDocumento} elegir={elegir} reiniciar={() => { setFiltroArea(''); reiniciar() }} pausar={pausar} /> : <div className="rex-listado">
        {areasDisponibles.map((nodo) => <details key={nodo.id} open={nodo.id === rama && expandido}>
          <summary className="desplegable" lang={nodo.lang}>{nodo.title}</summary>
          <p>{nodo.description}</p>
          <button type="button" className="rex-ver-area" onClick={() => elegir(nodo)}>{texto.areaDe}</button>
          <ListaNodos nodos={nodo.subareas} elegir={elegir} seleccionado={seleccionado} />
        </details>)}
      </div>}
      <div className="rex-lateral">
        {area && <Inspector key={seleccion} texto={texto} grafo={grafo} seleccionado={seleccionado} area={area}
          expandido={expandido} mostrarArticulos={mostrarArticulos} documentos={documentos} total={documentosRelacionados.length} elegir={elegir}
          cerrar={() => { pausar(); reiniciar(); setFiltroArea(''); escenario.current.querySelector('[data-isla="qperu-research"]')?.focus({ preventScroll: true }) }}
          desplegar={(valor) => { pausar(); setExpandido(valor); if (valor) setMostrarArticulos(false) }}
          alternarArticulos={() => { pausar(); setMostrarArticulos(!mostrarArticulos) }} />}
        {vista === 'grafo' && <Leyenda texto={texto} hayArticulos={hayArticulos} />}
      </div>
    </div>
    <a className="rex-creditos" href="https://commons.wikimedia.org/wiki/File:State_flag_of_Peru_(variant).svg">{texto.credito}</a>
  </div>
}
