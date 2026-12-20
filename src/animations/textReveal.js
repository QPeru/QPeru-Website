// Los rangos miden la composición real de la fuente, incluso con text-wrap:
// balance, saltos explícitos, énfasis, espacios y textos en varios idiomas.
// Nunca se reemplazan los nodos de texto que React y la selección utilizan.
const graphemes = typeof Intl.Segmenter === 'function'
  ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null

function* tokens(text, characters) {
  if (characters && graphemes) {
    for (const { segment, index } of graphemes.segment(text)) {
      if (/\S/u.test(segment)) yield { index, end: index + segment.length }
    }
  } else {
    for (const match of text.matchAll(/\S+/gu)) yield { index: match.index, end: match.index + match[0].length }
  }
}

function fragments(target, type) {
  const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT)
  const range = document.createRange()
  if (type === 'lines') {
    range.selectNodeContents(target)
    if (range.getClientRects().length < 2) return []
  }
  const parts = []
  let row = -1
  let top = -Infinity
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (node.parentElement.closest('svg, [aria-hidden="true"], .solo-lectores')) continue
    const style = getComputedStyle(node.parentElement)
    for (const { index, end } of tokens(node.data, type === 'characters')) {
      range.setStart(node, index)
      range.setEnd(node, end)
      const rects = range.getClientRects()
      // No reconstruir una palabra que el navegador dividió entre dos filas.
      if (rects.length > 1 || parts.length >= 100) return []
      const rect = rects[0]
      if (!rect?.width) continue
      if (Math.abs(top - rect.top) > rect.height * .45) {
        top = rect.top
        row++
      }
      const previous = parts.at(-1)
      if (type === 'lines' && previous?.node === node && previous.row === row) {
        previous.end = end
      } else {
        parts.push({ node, style, rect, row, index, end })
      }
    }
  }
  return parts
}

export function measureText(target, type) {
  const style = getComputedStyle(target)
  if (style.display === 'inline' || style.webkitLineClamp > 0 || target.querySelector('button, input, [data-animation-disabled="true"]')) return
  const parts = fragments(target, type)
  if (!parts.length || (parts.length === 1 && type === 'lines')) return

  const bounds = target.getBoundingClientRect()
  // offsetWidth redondea a píxeles enteros. Conservar las fracciones del
  // tipo y compensar la escala horizontal de los titulares de Misión.
  const sx = bounds.width / parseFloat(style.width)
  const sy = bounds.height / parseFloat(style.height)
  if (!sx || !sy) return
  const overlay = document.createElement('div')
  overlay.className = 'q-motion-copy'
  overlay.setAttribute('aria-hidden', 'true')
  overlay.inert = true
  const left = bounds.left + target.clientLeft * sx
  const top = bounds.top + target.clientTop * sy
  const pieces = parts.map(({ node, style: font, rect, index, end, row }, i) => {
    const mask = document.createElement('div')
    const piece = document.createElement('div')
    // El texto generado no se agrega a textContent ni al portapapeles.
    piece.dataset.glyph = node.data.slice(index, end)
    Object.assign(mask.style, {
      left: `${(rect.left - left) / sx}px`,
      top: `${(rect.top - top) / sy}px`,
      fontFamily: font.fontFamily, fontWeight: font.fontWeight, fontStyle: font.fontStyle,
      fontSize: font.fontSize, letterSpacing: font.letterSpacing, textTransform: font.textTransform,
      lineHeight: `${rect.height / sy}px`, color: font.color,
      textShadow: type === 'characters' ? 'none' : font.textShadow,
    })
    mask.append(piece)
    overlay.append(mask)
    return { piece, index: type === 'lines' ? row : i }
  })
  const position = style.position
  return {
    pieces,
    mount() {
      target.dataset.qSplit = position === 'static' ? 'relative' : ''
      target.append(overlay)
    },
    remove() {
      delete target.dataset.qSplit
      overlay.remove()
    },
  }
}
