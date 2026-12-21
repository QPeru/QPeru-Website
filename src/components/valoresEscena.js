import { pixelRatio } from '../performance/quality'
import { paintBlochSphere } from './misionIlustraciones'
import { VALORES } from './paletasEscena'

// Las constantes son de los iconos (tarjetas: islas oscuras). La plataforma,
// las chispas y el fondo usan la paleta de la escena (VALORES.oscuro / .claro).

const RED = '#C91F32'
const GOLD = '#E8AE58'
const AMBER = '#FFCF83'
const WHITE = '#F8F6F5'
const TAU = Math.PI * 2

function path(ctx, points, closed = false) {
  ctx.beginPath()
  points.forEach(([x, y], index) => index ? ctx.lineTo(x, y) : ctx.moveTo(x, y))
  if (closed) ctx.closePath()
}

function ellipse(ctx, x, y, rx, ry, rotation = 0) {
  ctx.beginPath()
  ctx.ellipse(x, y, rx, ry, rotation, 0, TAU)
}

function halo(ctx, x, y, rx, ry, color) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(rx, ry)
  const light = ctx.createRadialGradient(0, 0, 0, 0, 0, 1)
  light.addColorStop(0, color)
  light.addColorStop(1, color.slice(0, 7) + '00')
  ctx.fillStyle = light
  ctx.fillRect(-1, -1, 2, 2)
  ctx.restore()
}

function spark(ctx, x, y, size, color, nucleo = WHITE) {
  halo(ctx, x, y, size * 5, size * 5, color + 'ab')
  ctx.fillStyle = color
  ctx.fillRect(x - size * 3.5, y - 0.35, size * 7, 0.7)
  ctx.fillRect(x - 0.35, y - size * 2.7, 0.7, size * 5.4)
  ctx.fillStyle = nucleo
  ctx.fillRect(x - size / 2, y - size / 2, size, size)
}

function drawMachuPicchuIcon(ctx) {
  const skyline = [
    [110, 140], [130, 128], [141, 111], [148, 108], [152, 91], [162, 84],
    [168, 72], [177, 72], [182, 66], [191, 74], [197, 90], [202, 85],
    [210, 68], [218, 57], [224, 47], [229, 43], [233, 30], [244, 25],
    [251, 11], [259, 9], [264, 3], [272, 0], [280, 5], [285, 14],
    [292, 17], [296, 27], [304, 30], [312, 45], [327, 50], [338, 50],
    [343, 63], [359, 72], [372, 74], [378, 81], [397, 83], [404, 90],
    [422, 94], [429, 102], [446, 103], [457, 112], [474, 116], [486, 127],
  ]
  const ink = ctx.createLinearGradient(0, 12, 55, 220)
  ink.addColorStop(0, AMBER)
  ink.addColorStop(0.48, GOLD)
  ink.addColorStop(0.8, GOLD)
  ink.addColorStop(1, RED + '65')
  ctx.strokeStyle = ink
  ctx.lineWidth = 4.2
  ctx.lineJoin = 'round'
  path(ctx, skyline)
  ctx.stroke()
  ctx.shadowBlur *= 0.45
  ctx.lineWidth *= 0.65
  for (const ridge of [
    [[272, 2], [265, 23], [268, 30], [261, 45], [255, 66], [257, 76], [248, 95], [250, 113]],
    [[274, 2], [275, 26], [282, 43], [279, 62], [289, 82], [294, 112], [307, 135]],
    [[273, 6], [282, 26], [293, 40], [301, 46], [310, 67], [311, 81], [323, 106], [328, 131]],
    [[295, 27], [303, 52], [318, 69], [331, 77], [337, 103], [349, 124], [365, 140]],
    [[322, 49], [334, 70], [344, 97], [350, 103], [359, 132], [371, 150]],
    [[343, 63], [351, 89], [360, 107], [370, 121], [380, 160]],
    [[397, 83], [407, 117], [415, 123], [421, 145], [433, 165]],
    [[429, 102], [436, 121], [447, 137], [454, 154]],
    [[473, 116], [476, 133], [489, 152], [499, 181]],
    [[264, 3], [254, 28], [245, 42], [239, 63], [227, 77], [225, 92], [216, 105]],
    [[247, 22], [236, 41], [230, 52], [220, 61], [217, 74], [206, 84]],
    [[181, 69], [176, 87], [166, 97], [158, 119], [143, 132]],
    [[193, 80], [189, 103], [178, 111], [175, 122]],
  ]) {
    path(ctx, ridge)
    ctx.stroke()
  }
  // The terraces widen toward the foreground and follow a shared vanishing point.
  const ledges = [
    [228, 274, 110], [218, 283, 117], [183, 300, 124], [157, 324, 132],
    [131, 344, 141], [110, 369, 150], [88, 395, 159], [66, 413, 170],
    [45, 434, 182], [24, 456, 197], [6, 479, 213],
  ]
  for (const [row, [left, right, y]] of ledges.entries()) {
    ctx.lineWidth = 4
    const frontier = [[left, y + 5], [left + 8, y], [right - 5, y], [right, y + 5]]
    path(ctx, frontier)
    ctx.stroke()
    path(ctx, [[left, y + 5], [left + (246 - left) * 0.24, y + 6], [right - (right - 246) * 0.23, y + 6], [right, y + 5]])
    ctx.stroke()
    ctx.lineWidth *= 0.8
    const blocks = 3 + row * 2
    for (let col = 1; col < blocks; col++) {
      const x = left + (right - left) * col / blocks + (row % 2 ? 4 : 0)
      path(ctx, [[x + (246 - x) * 0.035, y], [x, y + 6]])
      ctx.stroke()
    }
  }
  ctx.lineWidth = 3.7
  for (const [top, bottom] of [[228, 124], [240, 187], [256, 274], [266, 336], [285, 420]]) {
    path(ctx, [[top, 115], [(top + bottom) * 0.5, 159], [bottom, 222]])
    ctx.stroke()
  }
  for (const [[x, y], w, h] of [
    [[155, 123], 23, 8], [[179, 120], 30, 11], [[212, 118], 25, 10],
    [[244, 108], 20, 8], [[140, 139], 25, 7], [[104, 153], 26, 8],
    [[309, 134], 22, 7], [[339, 144], 18, 6], [[381, 158], 27, 8],
  ]) {
    path(ctx, [[x, y], [x + 2, y - h], [x + w - 3, y - h], [x + w, y]], true)
    ctx.stroke()
  }
}

export function drawValueIcon(canvas, id) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.save()
  ctx.scale(2, 2)
  ctx.lineWidth = 1.7
  ctx.lineCap = ctx.lineJoin = 'round'
  ctx.strokeStyle = GOLD
  ctx.fillStyle = AMBER
  ctx.shadowColor = GOLD
  ctx.shadowBlur = 8
  if (id === 1) {
    for (const [x, y, r] of [[36, 20, 7.7], [19, 26, 5.3], [53, 26, 5.3]]) {
      ellipse(ctx, x, y, r, r)
      ctx.stroke()
    }
    ctx.beginPath()
    ctx.moveTo(22, 50)
    ctx.bezierCurveTo(22, 27, 50, 27, 50, 50)
    ctx.closePath()
    ctx.moveTo(20, 47)
    ctx.lineTo(8, 47)
    ctx.quadraticCurveTo(8, 34, 20, 35)
    ctx.moveTo(52, 47)
    ctx.lineTo(64, 47)
    ctx.quadraticCurveTo(64, 34, 52, 35)
    ctx.stroke()
  } else if (id === 2) {
    ctx.translate(2, 13)
    ctx.scale(0.139, 0.177)
    drawMachuPicchuIcon(ctx)
  } else if (id === 3) {
    for (const rotation of [0, TAU / 6, TAU / 3]) {
      ellipse(ctx, 36, 32, 25, 9.7, rotation)
      ctx.stroke()
    }
    ellipse(ctx, 36, 32, 3.2, 3.2)
    ctx.fill()
  } else if (id === 4) {
    path(ctx, [[6, 25], [36, 11], [66, 25], [36, 39]], true)
    ctx.stroke()
    path(ctx, [[19, 31], [19, 43], [36, 50], [53, 43], [53, 31]])
    ctx.stroke()
    path(ctx, [[61, 28], [61, 45]])
    ctx.stroke()
  } else if (id === 5) {
    path(ctx, [[36, 10], [36, 46], [26, 53], [46, 53], [36, 46]])
    ctx.stroke()
    path(ctx, [[14, 19], [36, 16], [58, 19]])
    ctx.stroke()
    for (const x of [18, 54]) {
      ctx.beginPath()
      ctx.moveTo(x, 19)
      ctx.lineTo(x - 9, 39)
      ctx.quadraticCurveTo(x, 49, x + 9, 39)
      ctx.closePath()
      ctx.moveTo(x - 9, 39)
      ctx.lineTo(x + 9, 39)
      ctx.stroke()
    }
  }
  ctx.restore()
}

function drawPlatform(ctx, x, y, rx, ry, p) {
  const { rojo: RED, vino: DARK_RED, oro: GOLD, ambar: AMBER } = p
  halo(ctx, x, y, rx * 1.12, ry * 1.9, DARK_RED + '5c')
  ctx.save()
  ctx.strokeStyle = GOLD + '19'
  ctx.lineWidth = 0.75
  for (let i = -16; i <= 16; i++) {
    path(ctx, [[x + i * rx * 0.025, y - ry * 1.65], [x + i * rx * 0.112, y + ry * 1.82]])
    ctx.stroke()
  }
  for (const line of [-1.59, -1.35, -1.05, -0.7, -0.3, 0.2, 0.72, 1.3, 1.8]) {
    const span = rx * (0.42 + (line + 1.6) * 0.43)
    path(ctx, [[x - span, y + ry * line], [x + span, y + ry * line]])
    ctx.stroke()
  }
  for (const [scale, near, far, weight] of [
    [1, RED, GOLD, 0.8], [0.92, RED, DARK_RED, 1.75],
    [0.77, GOLD, DARK_RED, 0.78], [0.69, AMBER, RED, 1.15],
    [0.56, RED, DARK_RED, 2], [0.4, GOLD, DARK_RED, 1.45], [0.34, RED, AMBER, 0.9],
  ]) {
    const ring = ctx.createLinearGradient(0, y - ry * scale, 0, y + ry * scale)
    ring.addColorStop(0, far)
    ring.addColorStop(0.65, near + '96')
    ring.addColorStop(1, near)
    ctx.strokeStyle = ring
    ctx.shadowColor = near
    ctx.shadowBlur = weight * 4 * p.sombra
    ctx.lineWidth = weight
    ellipse(ctx, x, y, rx * scale, ry * scale)
    ctx.stroke()
  }
  ctx.restore()
}

function drawRingSparks(ctx, x, y, rx, ry, time, p) {
  for (let i = 0; i < 12; i++) {
    const angle = i * 2.39 + time * (i % 2 ? 0.31 : -0.22)
    const scale = [0.92, 0.69, 0.56, 0.4][i % 4]
    const sx = x + Math.cos(angle) * rx * scale
    const sy = y + Math.sin(angle) * ry * scale
    const color = i % 2 ? p.ambar : p.rojo
    ctx.globalAlpha = 0.52 + (Math.sin(angle) + 1) * 0.24
    halo(ctx, sx, sy, rx * 0.038, 4, color + 'a0')
    spark(ctx, sx, sy, i % 3 ? 1 : 1.6, color, p.nucleo)
  }
  ctx.globalAlpha = 1
}

export function createValuesScene(canvas, sphere, paletaInicial = VALORES.oscuro) {
  let p = paletaInicial
  const ctx = canvas.getContext('2d', { alpha: false })
  const sphereContext = sphere.getContext('2d')
  if (!ctx || !sphereContext) return null
  const backdrop = document.createElement('canvas')
  const background = backdrop.getContext('2d', { alpha: false })
  let w = 0
  let h = 0
  let sphereSize = 0
  let radius = 0
  let platformRadius = 0
  let platformHeight = 0
  let platformY = 0
  let ratio = 1
  let band

  function resize(width, height, mobile, coreY, coreRadius) {
    if (!(width && height)) return
    w = width
    h = height
    radius = coreRadius
    sphereSize = radius * 3.5
    platformRadius = w * (mobile ? 0.44 : 0.326)
    platformHeight = platformRadius * (mobile ? 0.127 : 0.134)
    platformY = coreY + radius * 0.98
    ratio = Math.min(pixelRatio(1.7), 2350 / Math.max(w, h))
    for (const layer of [canvas, backdrop]) {
      layer.width = Math.round(w * ratio)
      layer.height = Math.round(h * ratio)
    }
    for (const context of [ctx, background]) context.setTransform(ratio, 0, 0, ratio, 0, 0)
    sphere.style.top = `${coreY}px`
    sphere.style.width = sphere.style.height = `${sphereSize}px`
    sphere.width = sphere.height = Math.ceil(sphereSize * ratio)
    const sphereRatio = sphere.width / sphereSize
    sphereContext.setTransform(sphereRatio, 0, 0, sphereRatio, 0, 0)
    paintBackdrop()
  }

  // Fondo fijo (se pinta una vez en una capa aparte y se copia en cada cuadro)
  function paintBackdrop() {
    if (!w) return
    background.fillStyle = p.fondo
    background.fillRect(0, 0, w, h)
    halo(background, w * 0.5, platformY, w * 0.39, platformHeight * 2.4, p.vino + '6b')
    halo(background, w * 0.08, h * 0.81, w * 0.17, h * 0.19, p.vino + '67')
    halo(background, w * 0.92, h * 0.77, w * 0.15, h * 0.19, p.vino + '62')
    halo(background, w * 0.83, h * 0.14, w * 0.23, h * 0.18, p.vino + '64')
    drawPlatform(background, w / 2, platformY, platformRadius, platformHeight, p)
    ctx.drawImage(backdrop, 0, 0, w, h)
    // Restaurar solo la banda que contiene las doce chispas animadas.
    const top = Math.max(0, platformY - platformHeight - 10)
    const bandHeight = Math.min(h - top, 2 * platformHeight + 20)
    band = [0, top * ratio, backdrop.width, bandHeight * ratio, 0, top, w, bandHeight]
  }

  function setPalette(nueva) {
    p = nueva
    paintBackdrop()
  }

  function draw(time) {
    if (!w) return
    ctx.drawImage(backdrop, ...band)
    drawRingSparks(ctx, w / 2, platformY, platformRadius, platformHeight, time, p)
    sphereContext.clearRect(0, 0, sphereSize, sphereSize)
    paintBlochSphere(sphereContext, sphereSize / 2, sphereSize / 2, radius, time, { geometricRotation: true, paleta: p.esfera })
  }

  return { resize, draw, setPalette }
}
