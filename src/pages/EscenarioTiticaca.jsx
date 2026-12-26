import { useCallback, useEffect, useRef } from 'react'

const iconos = {
  network: 'M12 8v8m-4-5-4-4m12 4 4-4M8 13l-4 4m12-4 4 4M14 6a2 2 0 1 0-4 0 2 2 0 1 0 4 0Zm0 12a2 2 0 1 0-4 0 2 2 0 1 0 4 0ZM5 5a2 2 0 1 0-4 0 2 2 0 1 0 4 0Zm18 0a2 2 0 1 0-4 0 2 2 0 1 0 4 0ZM5 19a2 2 0 1 0-4 0 2 2 0 1 0 4 0Zm18 0a2 2 0 1 0-4 0 2 2 0 1 0 4 0Z',
  'machine-learning': 'M12 5v14m0-14c-2-4-6-2-6 1-3 0-4 3-3 5-2 3 0 6 3 7 0 3 4 4 6 1m0-14c2-4 6-2 6 1 3 0 4 3 3 5 2 3 0 6-3 7 0 3-4 4-6 1M6 6l2 2m10-2-2 2m-9 8 1-2m8 0 1 2',
  cryptography: 'M12 22S4 18 4 12V6l8-4 8 4v6c0 6-8 10-8 10Zm-3-10 2 2 4-4',
  algorithms: 'M6 6h12v12H6zM9 9h6v6H9zM9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4',
  foundations: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 0c-5 5-5 15 0 20 5-5 5-15 0-20ZM2 12h20m-6-5-4 5 4 5',
  networks: 'M12 15v6m-4 0h8m-1-9a3 3 0 1 0-6 0 3 3 0 1 0 6 0Zm2-5a7 7 0 0 1 0 10M7 7a7 7 0 0 0 0 10M20 4a11 11 0 0 1 0 16M4 4a11 11 0 0 0 0 16',
  subarea: 'm4 15 8-5 8 5-8 5-8-5ZM9 11V6l3-3 3 3v5',
  article: 'M6 2h8l4 4v16H6V2Zm8 0v5h4M9 11h6m-6 4h6m-6 4h4',
  search: 'M10.5 3a7.5 7.5 0 1 0 0 15 7.5 7.5 0 1 0 0-15ZM16 16l5 5',
  graph: 'M5 5l14 2M5 5l6 14m8-12-8 12M7 5a2 2 0 1 0-4 0 2 2 0 0 0 4 0Zm14 2a2 2 0 1 0-4 0 2 2 0 0 0 4 0ZM13 19a2 2 0 1 0-4 0 2 2 0 0 0 4 0Z',
  list: 'M8 5h13M8 12h13M8 19h13M3 5h1m-1 7h1m-1 7h1',
  home: 'm3 10 9-7 9 7m-2-1v12H5V9m5 12v-7h4v7',
  right: 'M4 12h15m-6-6 6 6-6 6',
  close: 'm6 6 12 12M18 6 6 18',
  play: 'm8 4 12 8-12 8V4Z',
}

export function IconoExplorador({ nombre }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={iconos[nombre]} />
  </svg>
}

const centros = [[51, 17], [79, 36], [80, 75], [23, 75], [22, 36]]
const limitar = (valor, min, max) => Math.min(max, Math.max(min, valor))
const asset = '/imagenes/investigacion/explorador/'

function distribuir(nodos, primeraFila, segundaFila) {
  const columnas = nodos.length > 3 ? 4 : Math.max(1, nodos.length)
  return nodos.map((nodo, index) => {
    const fila = Math.floor(index / columnas)
    const total = Math.min(columnas, nodos.length - fila * columnas)
    const x = 50 + ((index % columnas) - (total - 1) / 2) * 22
    return { ...nodo, x, y: fila ? segundaFila : primeraFila, orden: index }
  })
}

function disposicion(grafo, area, expandido, documentos) {
  if (expandido && area) {
    const conArticulos = documentos.length > 0
    const y = conArticulos ? 38 : 46
    return [
      { ...area, x: 50, y, arte: area.id },
      ...area.subareas.map((nodo, orden) => {
        const angulo = 2 * Math.PI * orden / area.subareas.length - Math.PI / 2
        return { ...nodo, orden, x: 50 + 36 * Math.cos(angulo), y: y + (conArticulos ? 27 : 34) * Math.sin(angulo) }
      }),
      ...distribuir(documentos, 86, 96),
    ]
  }
  return [
    { ...grafo.raiz, x: 51, y: 53, arte: 'central' },
    ...grafo.areas.map((nodo, i) => ({ ...nodo, x: centros[i][0], y: centros[i][1], arte: nodo.id, orden: i })),
    ...distribuir(documentos, 89, 96),
  ]
}

function Pasarelas({ conexiones, posiciones, ruta }) {
  return <svg className="rex-pasarelas" viewBox="0 0 1000 620" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <pattern id="rex-fibra" width="9" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(25)">
        <path d="M0 1h9m-9 2h9m-9 2h9" stroke="#d0a563" strokeWidth=".7" opacity=".75" />
      </pattern>
    </defs>
    {conexiones.map(({ id, source, target }) => {
      const desde = posiciones.get(source)
      const hasta = posiciones.get(target)
      if (!desde || !hasta) return null
      const inicio = [desde.x * 10, desde.y * 6.2 + 8]
      const fin = [hasta.x * 10, hasta.y * 6.2 + 5]
      const control = [(inicio[0] + fin[0]) / 2 + 20, (inicio[1] + fin[1]) / 2 + 26]
      const linea = `M ${inicio.join(' ')} Q ${control.join(' ')} ${fin.join(' ')}`
      const activa = ruta.has(source) && ruta.has(target)
      return <g key={id} className={activa ? 'rex-pasarela rex-pasarela--activa' : 'rex-pasarela'} data-secundaria={hasta.type !== 'research-area' || undefined}>
        <path className="rex-sombra-camino" d={linea} />
        <path className="rex-canto-camino" d={linea} />
        <path className="rex-base-camino" d={linea} />
        <path className="rex-fibra-camino" d={linea} />
        <path className="rex-luces-camino" d={linea} />
        <path className="rex-flujo-camino" d={linea} />
      </g>
    })}
  </svg>
}

function Isla({ nodo, seleccionado, atenuado, elegir, etiqueta }) {
  return <button type="button" className={`rex-isla rex-isla--${nodo.type}`}
    data-isla={nodo.id} data-atenuada={atenuado || undefined} aria-label={`${etiqueta}: ${nodo.title}`}
    aria-pressed={seleccionado} style={{ '--x': `${nodo.x}%`, '--y': `${nodo.y}%`, '--orden': nodo.orden || 0 }}
    onClick={() => elegir(nodo)}>
    <span className="rex-isla-cuerpo" aria-hidden="true">
      <span className="rex-isla-reflejo" />
      <span className="rex-isla-anillo" />
      {nodo.type === 'article'
        ? <span className="rex-documento"><IconoExplorador nombre="article" /></span>
        : <img className="rex-isla-arte" src={`${asset}isla-${nodo.arte || 'subarea'}.webp`} alt="" draggable="false" />}
      {nodo.type === 'root' && <span className="rex-mastil"><img src={`${asset}pabellon-peru.svg`} width="54" height="36" alt="" draggable="false" /></span>}
    </span>
    <span className="rex-isla-etiqueta" lang={nodo.lang}>
      <span><IconoExplorador nombre={nodo.icon} /></span>
      {nodo.type === 'article' ? `${nodo.metadata.shortVenue} ${nodo.metadata.year}` : nodo.title}
    </span>
  </button>
}

function useCamara({ mundo, visor, objetivo, expandido, pausar }) {
  const vista = useRef({ x: 0, y: 0, escala: 1 })
  const punteros = useRef(new Map())
  const gesto = useRef(null)

  const aplicar = useCallback(({ x, y, escala }, directo = false) => {
    const ancho = visor.current.clientWidth
    const alto = visor.current.clientHeight
    const limite = Math.max(0, escala - 1) * .5 + .22
    const siguiente = { x: limitar(x, -ancho * limite, ancho * limite), y: limitar(y, -alto * limite, alto * limite), escala }
    vista.current = siguiente
    mundo.current.toggleAttribute('data-arrastrando', directo)
    mundo.current.style.transform = `translate3d(${siguiente.x}px, ${siguiente.y}px, 0) scale(${escala})`
  }, [mundo, visor])

  function ajustar() { aplicar({ x: 0, y: 0, escala: 1 }) }

  useEffect(() => {
    const capa = mundo.current
    const ancho = visor.current.clientWidth
    const alto = visor.current.clientHeight
    const escala = objetivo && !expandido ? 1.1 : 1
    const x = objetivo && !expandido ? (50 - objetivo[0]) * ancho * .002 : 0
    const y = objetivo && !expandido ? (50 - objetivo[1]) * alto * .002 : 0
    vista.current = { x, y, escala }
    capa.removeAttribute('data-arrastrando')
    capa.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${escala})`
  }, [mundo, visor, objetivo, expandido])

  useEffect(() => {
    const elemento = visor.current
    let escalaInicial = null
    function iniciarPinza(event) {
      event.preventDefault()
      escalaInicial = vista.current.escala
    }
    function moverPinza(event) {
      if (escalaInicial === null) return
      event.preventDefault()
      aplicar({ ...vista.current, escala: limitar(escalaInicial * event.scale, .72, 2.4) }, true)
    }
    function terminarPinza(event) {
      event.preventDefault()
      escalaInicial = null
      mundo.current.removeAttribute('data-arrastrando')
    }
    elemento.addEventListener('gesturestart', iniciarPinza, { passive: false })
    elemento.addEventListener('gesturechange', moverPinza, { passive: false })
    elemento.addEventListener('gestureend', terminarPinza, { passive: false })
    return () => {
      elemento.removeEventListener('gesturestart', iniciarPinza)
      elemento.removeEventListener('gesturechange', moverPinza)
      elemento.removeEventListener('gestureend', terminarPinza)
    }
  }, [aplicar, mundo, visor])

  useEffect(() => {
    const elemento = visor.current
    let ultimoDesplazamiento = 0
    function rueda(event) {
      if (event.ctrlKey && event.deltaY) {
        event.preventDefault()
        const escala = limitar(vista.current.escala * Math.exp(-event.deltaY * .008), .72, 2.4)
        aplicar({ ...vista.current, escala }, true)
        pausar()
        return
      }

      const ahora = performance.now()
      const horizontal = Math.abs(event.deltaX) > .5
      const preciso = event.deltaMode === 0 && Math.abs(event.deltaY) < 60
      const enfocado = elemento === document.activeElement || elemento.contains(document.activeElement)
      if (!horizontal && !(preciso && (enfocado || ahora - ultimoDesplazamiento < 160))) return

      event.preventDefault()
      ultimoDesplazamiento = ahora
      aplicar({ ...vista.current, x: vista.current.x - event.deltaX, y: vista.current.y - event.deltaY }, true)
      pausar()
    }
    elemento.addEventListener('wheel', rueda, { passive: false })
    return () => elemento.removeEventListener('wheel', rueda)
  }, [aplicar, pausar, visor])

  function pulsar(event) {
    const enNodo = Boolean(event.target.closest('button'))
    if (event.button !== 0 || (enNodo && event.pointerType !== 'touch')) return
    punteros.current.set(event.pointerId, [event.clientX, event.clientY])
    if (punteros.current.size > 1) {
      punteros.current.forEach((_, id) => event.currentTarget.setPointerCapture(id))
    } else if (!enNodo) {
      event.currentTarget.setPointerCapture(event.pointerId)
      if (event.pointerType !== 'touch') visor.current.focus({ preventScroll: true })
    }
    gesto.current = null
  }

  function mover(event) {
    const puntos = punteros.current
    const anterior = puntos.get(event.pointerId)
    if (!anterior) return
    const siguiente = [event.clientX, event.clientY]
    puntos.set(event.pointerId, siguiente)
    if (puntos.size === 1 && event.currentTarget.hasPointerCapture(event.pointerId)) {
      aplicar({ ...vista.current, x: vista.current.x + siguiente[0] - anterior[0], y: vista.current.y + siguiente[1] - anterior[1] }, true)
    } else if (puntos.size > 1) {
      const [[ax, ay], [bx, by]] = puntos.values()
      const distancia = Math.hypot(ax - bx, ay - by)
      const centro = [(ax + bx) / 2, (ay + by) / 2]
      if (gesto.current && distancia > 0) {
        const { x, y, escala } = vista.current
        aplicar({
          x: x + centro[0] - gesto.current.centro[0],
          y: y + centro[1] - gesto.current.centro[1],
          escala: limitar(escala * distancia / gesto.current.distancia, .72, 2.4),
        }, true)
      }
      gesto.current = distancia > 0 ? { distancia, centro } : null
    }
  }

  function soltar(event) {
    punteros.current.delete(event.pointerId)
    gesto.current = null
    if (!punteros.current.size) mundo.current.removeAttribute('data-arrastrando')
  }

  function teclado(event) {
    if (event.target !== visor.current) return
    const movimientos = { ArrowLeft: [-35, 0], ArrowRight: [35, 0], ArrowUp: [0, -35], ArrowDown: [0, 35] }
    if (movimientos[event.key]) {
      event.preventDefault()
      const [x, y] = movimientos[event.key]
      aplicar({ ...vista.current, x: vista.current.x + x, y: vista.current.y + y })
    } else if (event.key === '0') {
      event.preventDefault()
      ajustar()
    }
  }

  return { ajustar, pulsar, mover, soltar, teclado }
}

export default function EscenarioTiticaca({ grafo, etiquetas, seleccionado, area, ruta, expandido, documentos, elegir, reiniciar, pausar }) {
  const mundo = useRef(null)
  const visor = useRef(null)
  const nodos = disposicion(grafo, area, expandido, documentos)
  const posiciones = new Map(nodos.map((nodo) => [nodo.id, nodo]))
  const objetivo = centros[grafo.areas.findIndex(({ id }) => id === area?.id)]
  const camara = useCamara({ mundo, visor, objetivo, expandido, pausar })

  return <div className="rex-escenario" role="group" aria-label={etiquetas.escena}>
    <div className="rex-visor" ref={visor} tabIndex={0} aria-label={etiquetas.camara}
      onPointerDown={(event) => { pausar(); camara.pulsar(event) }} onPointerMove={camara.mover}
      onPointerUp={camara.soltar} onPointerCancel={camara.soltar}
      onLostPointerCapture={(event) => { if (event.target === event.currentTarget) camara.soltar(event) }}
      onKeyDown={camara.teclado}>
      <div className="rex-mundo" ref={mundo}>
        <Pasarelas conexiones={grafo.conexiones} posiciones={posiciones} ruta={ruta} />
        {nodos.map((nodo) => <Isla key={nodo.id} nodo={nodo} seleccionado={nodo.id === seleccionado.id}
          atenuado={seleccionado.type !== 'root' && !ruta.has(nodo.id)}
          elegir={elegir} etiqueta={etiquetas.tipos[nodo.type]} />)}
      </div>
    </div>
    <div className="rex-camara">
      <button type="button" title={etiquetas.inicio} aria-label={etiquetas.inicio} onClick={() => { pausar(); reiniciar(); camara.ajustar() }}>
        <IconoExplorador nombre="home" />
      </button>
    </div>
  </div>
}
