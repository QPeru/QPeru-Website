const BLACK = '#080505'
const RED = '#c91f32'
const GOLD = '#e8ae58'
const AMBER = '#ffcf83'
const WHITE = '#f8f6f5'
const TAU = Math.PI * 2

function fit(ctx, w, h, vw, vh, align = 0.5) {
  ctx.clearRect(0, 0, w, h)
  const scale = Math.min(w / vw, h / vh)
  ctx.save()
  ctx.translate((w - vw * scale) / 2, (h - vh * scale) * align)
  ctx.scale(scale, scale)
}

function path(ctx, points, closed = false) {
  ctx.beginPath()
  points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))
  if (closed) ctx.closePath()
}

function ellipse(ctx, x, y, rx, ry, angle = 0) {
  ctx.beginPath()
  ctx.ellipse(x, y, rx, ry, angle, 0, TAU)
}

function linear(ctx, ax, ay, bx, by, stops) {
  const gradient = ctx.createLinearGradient(ax, ay, bx, by)
  stops.forEach(([position, color]) => gradient.addColorStop(position, color))
  return gradient
}

function halo(ctx, x, y, rx, ry, color) {
  ctx.save()
  ctx.translate(x, y)
  ctx.scale(rx, ry)
  const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 1)
  gradient.addColorStop(0, color)
  gradient.addColorStop(1, color.slice(0, 7) + '00')
  ctx.fillStyle = gradient
  ctx.fillRect(-1, -1, 2, 2)
  ctx.restore()
}

function spark(ctx, x, y, size, color) {
  halo(ctx, x, y, size * 6, size * 4, color + 'ed')
  halo(ctx, x, y, size * 9, size * 0.9, color + 'da')
  ctx.fillStyle = WHITE
  ellipse(ctx, x, y, size, size)
  ctx.fill()
}

function randomSource(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

export function drawBlochSphere(ctx, w, h, time) {
  fit(ctx, w, h, 465, 294)
  const x = 234
  const y = 145
  const r = 94
  const base = 237
  const pulse = 0.87 + 0.13 * Math.sin(time * 1.65)
  halo(ctx, x, base, 228, 49, RED + '31')
  halo(ctx, x, y, 123, 120, GOLD + '23')
  ctx.save()
  for (const [rx, ry, thickness, alpha] of [
    [213, 34, 0.8, 0.4], [193, 31, 1.4, 0.69], [170, 27, 3.2, 1],
    [158, 24, 1.45, 0.85], [143, 21, 1.2, 0.56], [129, 17, 1, 0.49], [109, 14, 0.8, 0.44],
  ]) {
    ctx.globalAlpha = alpha * pulse
    ctx.strokeStyle = linear(ctx, x - rx, base, x + rx, base, [
      [0, RED], [0.22, RED], [0.51, '#5b1510'], [0.79, GOLD], [1, AMBER],
    ])
    ctx.shadowBlur = thickness * 4
    ctx.shadowColor = RED
    ctx.lineWidth = thickness
    ellipse(ctx, x, base, rx, ry)
    ctx.stroke()
  }
  ctx.restore()
  for (const [rx, ry, angle, color] of [[165, 27, 3.14, RED], [170, 27, 0.23, AMBER], [143, 21, 1.2, GOLD]]) {
    const phase = angle + time * 0.21
    halo(ctx, x + rx * Math.cos(phase), base + ry * Math.sin(phase), 20, 6, color + 'dd')
  }

  paintBlochSphere(ctx, x, y, r, time)
  ctx.restore()
}

// Orthographic projection with a fixed camera tilt and a shared azimuth.
function projectBloch(x, y, radius, polar, azimuth, tilt) {
  const horizontal = radius * Math.sin(polar)
  const vertical = radius * Math.cos(polar)
  const depth = horizontal * Math.sin(azimuth)
  return [
    x + horizontal * Math.cos(azimuth),
    y - vertical * Math.cos(tilt) + depth * Math.sin(tilt),
    vertical * Math.sin(tilt) + depth * Math.cos(tilt),
  ]
}

function drawBlochMeridians(ctx, x, y, radius, yaw, tilt) {
  for (let meridian = 0; meridian < 5; meridian++) {
    const azimuth = yaw + meridian * TAU / 5
    const segments = 24
    ctx.lineWidth = meridian === 0 ? 0.95 : 0.65
    ctx.strokeStyle = meridian === 0 ? AMBER + 'a5' : GOLD + '57'
    ctx.beginPath()
    for (let i = 0; i <= segments; i++) {
      const [px, py] = projectBloch(x, y, radius, Math.PI * i / segments, azimuth, tilt)
      if (i === 0) ctx.moveTo(px, py)
      else ctx.lineTo(px, py)
    }
    ctx.stroke()
  }
}

// The sphere and its notation can sit over different platforms.
export function paintBlochSphere(ctx, centerX, centerY, radius, time, { geometricRotation = false } = {}) {
  const x = 234
  const y = 145
  const r = 94
  const pulse = 0.87 + 0.13 * Math.sin(time * 1.65)
  ctx.save()
  ctx.translate(centerX, centerY)
  ctx.scale(radius / r, radius / r)
  ctx.translate(-x, -y)

  const surface = ctx.createRadialGradient(x - r * 0.34, y - r * 0.39, r * 0.12, x + 8, y, r + 9)
  ;[[0, '#221b18'], [0.65, '#170a0798'], [0.87, '#451409cb'], [1, '#af3d15e0']]
    .forEach(([at, color]) => surface.addColorStop(at, color))
  ellipse(ctx, x, y, r, r)
  ctx.fillStyle = surface
  ctx.fill()
  ctx.save()
  ctx.clip()
  ctx.save()
  ctx.translate(x - 54, y - 59)
  ctx.rotate(-0.78)
  halo(ctx, 0, 0, 42, 10, WHITE + 'e8')
  halo(ctx, 16, -8, 25, 8, WHITE + '9a')
  ctx.restore()
  halo(ctx, x - 57, y + 62, 35, 34, RED + 'b5')
  halo(ctx, x + 28, y + 98, 77, 40, AMBER + 'bd')
  halo(ctx, x + 59, y + 60, 52, 29, GOLD + '58')

  const yaw = time * 0.33
  const tilt = Math.asin(11.5 / r)
  if (geometricRotation) {
    drawBlochMeridians(ctx, x, y, r, yaw, tilt)
  } else {
    for (let i = 0; i < 5; i++) {
      const phase = yaw + i * TAU / 5
      ctx.lineWidth = i === 0 ? 0.95 : 0.65
      ctx.strokeStyle = i === 0 ? AMBER + '96' : GOLD + '43'
      ctx.beginPath()
      ctx.ellipse(x, y, Math.max(1, Math.abs(r * Math.sin(phase))), r, 0,
        Math.cos(phase) > 0 ? -Math.PI / 2 : Math.PI / 2,
        Math.cos(phase) > 0 ? Math.PI / 2 : Math.PI * 1.5)
      ctx.stroke()
    }
  }
  ctx.strokeStyle = AMBER + 'a5'
  ctx.setLineDash([2, 2.2])
  ellipse(ctx, x, geometricRotation ? y : y + 2, r, 11.5)
  ctx.stroke()
  ctx.restore()

  const rim = linear(ctx, x - 39, y - r, x + 33, y + r, [
    [0, WHITE], [0.26, '#d9bba2'], [0.56, RED], [0.82, AMBER], [1, AMBER],
  ])
  ctx.strokeStyle = rim
  ctx.lineWidth = 1.3
  ellipse(ctx, x, y, r, r)
  ctx.stroke()
  ctx.save()
  ctx.strokeStyle = WHITE
  ctx.lineWidth = 1.3
  path(ctx, [[x, 34], [x, 256]])
  ctx.stroke()
  ctx.fillStyle = WHITE
  for (const [tip, baseY] of [[32, 41], [258, 249]]) {
    path(ctx, [[x, tip], [x - 4.2, baseY], [x + 4.2, baseY]], true)
    ctx.fill()
  }
  const [psiX, psiY, depth] = geometricRotation
    ? projectBloch(x, y, r, Math.PI * 0.32, yaw, tilt)
    : [x + 81 + Math.sin(time * 0.45) * 11, y - 45 + Math.sin(time * 0.45 + 1) * 9, 0]
  const front = depth >= 0
  const center = geometricRotation ? y : y + 3
  ctx.shadowColor = AMBER
  ctx.shadowBlur = (front ? 9 : 4) * pulse
  ctx.strokeStyle = linear(ctx, geometricRotation ? x : x - 52, geometricRotation ? center : y + 73, psiX, psiY,
    [[0, RED], [0.45, GOLD], [1, front ? WHITE : AMBER]])
  ctx.lineWidth = 2
  path(ctx, geometricRotation ? [[x, center], [psiX, psiY]] : [[x - 52, y + 72], [x, center], [psiX, psiY]])
  ctx.stroke()
  ctx.restore()
  spark(ctx, psiX, psiY, front ? 3.2 : 2.3, AMBER)
  spark(ctx, x, center, 2, AMBER)
  const equator = (geometricRotation ? yaw : time * 0.65) + 2.5
  const [dotX, dotY] = geometricRotation
    ? projectBloch(x, y, r, Math.PI / 2, equator, tilt)
    : [x + r * Math.cos(equator), y + 2 + 11.5 * Math.sin(equator)]
  spark(ctx, dotX, dotY, 1.65, GOLD)
  ctx.fillStyle = WHITE
  ctx.textAlign = 'center'
  ctx.font = '575 23px system-ui, sans-serif'
  ctx.fillText('|0⟩', x, 25)
  ctx.fillText('|1⟩', x, 284)
  ctx.textAlign = geometricRotation ? 'center' : 'left'
  ctx.fillText('|ψ⟩', geometricRotation ? psiX : psiX + 16, geometricRotation ? psiY - 13 : psiY + 1)
  ctx.restore()
}

const summit = [
  [0, 226], [55, 213], [93, 199], [122, 185], [148, 161], [161, 143], [178, 134],
  [192, 114], [210, 101], [224, 108], [241, 120], [251, 126], [272, 107], [287, 108],
  [301, 112], [313, 97], [329, 84], [345, 58], [364, 34], [382, 17], [400, 8], [411, 12],
  [425, 23], [440, 43], [452, 54], [466, 74], [481, 77], [496, 92], [512, 95],
  [528, 112], [552, 117], [564, 129], [585, 134], [604, 145], [620, 159], [620, 237], [0, 237],
]

const ridges = [
  [[210, 101], [189, 131], [185, 148], [159, 188], [131, 220]],
  [[222, 107], [216, 131], [199, 157], [191, 193], [165, 219]],
  [[273, 108], [266, 131], [245, 154], [231, 183], [213, 221]],
  [[400, 8], [384, 32], [373, 58], [351, 81], [334, 119], [308, 144], [272, 170], [238, 208]],
  [[404, 13], [399, 46], [382, 67], [377, 97], [352, 118], [332, 156], [292, 205]],
  [[405, 13], [414, 46], [410, 73], [414, 105], [403, 134], [405, 162], [410, 204]],
  [[423, 21], [440, 54], [438, 77], [455, 113], [453, 143], [477, 176], [483, 222]],
  [[469, 73], [479, 101], [493, 121], [506, 154], [521, 180], [556, 219]],
  [[527, 112], [536, 142], [552, 157], [567, 190], [596, 214]],
]

function ledge(ctx, [x, y, w, depth, rise], light, clipped = false) {
  const slant = depth * 0.72
  const a = [x, y]
  const b = [x + w, y]
  const c = [x + w + slant, y - depth]
  const d = [x + slant, y - depth]
  path(ctx, [a, b, [b[0], y + rise], [x, y + rise]], true)
  ctx.fillStyle = linear(ctx, x, y, x, y + rise, [[0, light ? GOLD : '#a43610'], [0.21, light ? '#a94214' : '#4a1109'], [1, '#1b0a08']])
  ctx.fill()
  path(ctx, [b, c, [c[0], c[1] + rise], [b[0], y + rise]], true)
  ctx.fillStyle = '#49130c'
  ctx.fill()
  path(ctx, [a, b, c, d], true)
  ctx.fillStyle = linear(ctx, x, y, c[0], c[1], [[0, light ? '#d37924' : '#68210d'], [0.46, light ? '#76320d' : '#43110b'], [1, '#25100b']])
  ctx.fill()
  ctx.strokeStyle = light ? AMBER : RED
  ctx.lineWidth = clipped ? 0.85 : 1.3
  path(ctx, [d, a, b, c])
  ctx.stroke()
}

export function drawMachuPicchu(ctx, w, h) {
  fit(ctx, w, h, 620, 243, 1)
  const random = randomSource(4291)
  halo(ctx, 365, 131, 220, 141, GOLD + '29')
  halo(ctx, 365, 224, 264, 28, RED + '5e')
  path(ctx, summit, true)
  ctx.fillStyle = linear(ctx, 130, 55, 527, 209, [
    [0, '#210b07'], [0.48, '#50200a'], [0.69, '#190a07'], [1, BLACK + '15'],
  ])
  ctx.fill()
  ctx.save()
  ctx.clip()
  for (const [index, ridge] of ridges.entries()) {
    const lit = index < 5
    const fan = ridge.map(([x, y], i) => [x - (lit ? 1 : -1) * (7 + i * (lit ? 7 : 5)), y + 11 + i * 2]).reverse()
    path(ctx, [...ridge, ...fan], true)
    ctx.fillStyle = linear(ctx, ridge[0][0] - 21, ridge[0][1], ridge[0][0] + 31, ridge[0][1] + 132, [
      [0, lit ? AMBER : '#a14a16'], [0.28, lit ? '#d88229' : '#54220d'],
      [0.58, lit ? '#a74710' : '#27120b'], [1, BLACK + '51'],
    ])
    ctx.fill()
    path(ctx, ridge)
    ctx.strokeStyle = lit ? AMBER + 'ce' : GOLD + '59'
    ctx.lineWidth = lit ? 1.55 : 1
    ctx.stroke()
    for (let i = 0; i < ridge.length - 1; i++) {
      const [x, y] = ridge[i]
      const [nextX, nextY] = ridge[i + 1]
      for (let j = 0; j < 7; j++) {
        const shift = random() * 36 - 18
        const jump = random() * 17
        path(ctx, [[x + shift, y + jump], [x * 0.42 + nextX * 0.58 + shift, y * 0.42 + nextY * 0.58 + jump + 3],
          [nextX + shift * 1.4, nextY + jump + random() * 12]])
        ctx.strokeStyle = (lit ? GOLD : RED) + (j % 3 === 0 ? '72' : '35')
        ctx.lineWidth = 0.5 + random() * 0.8
        ctx.stroke()
      }
    }
  }
  for (let i = 0; i < 375; i++) {
    const x = 106 + random() * 490
    const y = 14 + random() * 221
    ctx.fillStyle = i % 9 === 0 ? AMBER + '70' : GOLD + '33'
    ctx.fillRect(x, y, 0.6 + random() * 1.3, 0.6 + random())
  }
  ctx.restore()
  ctx.save()
  ctx.shadowColor = GOLD
  ctx.shadowBlur = 8
  ctx.strokeStyle = linear(ctx, 0, 200, 570, 125, [[0, RED + '00'], [0.3, RED], [0.69, AMBER], [1, GOLD + '30']])
  ctx.lineWidth = 1.55
  path(ctx, summit.slice(0, -2))
  ctx.stroke()
  ctx.restore()

  path(ctx, [[0, 238], [98, 215], [161, 185], [197, 151], [263, 132], [330, 134], [414, 142], [485, 169], [532, 199], [581, 226], [620, 239]], true)
  ctx.fillStyle = linear(ctx, 193, 143, 318, 252, [[0, '#7e300d'], [0.43, '#4c1709'], [0.77, '#1a0805'], [1, BLACK]])
  ctx.fill()

  for (let row = 0; row < 9; row++) {
    const t = row / 8
    const y = 150 + 81 * t
    const left = 232 - 109 * t
    const right = 377 + 144 * t
    const focal = 266 + 36 * t
    ledge(ctx, [left, y, focal - left, 5 + 5 * t, 4 + 3 * t], true)
    ledge(ctx, [focal + 6, y + 1, right - focal - 6, 6 + 5 * t, 4 + 2.5 * t], row % 3 === 1)
    for (let col = 0; col < 7; col++) {
      const x = left + 9 + col * (right - left - 20) / 7 + random() * 7
      const depth = 3 + random() * 4
      if (col !== 2 || row < 4) ledge(ctx, [x, y - 4, 9 + random() * 10, depth, 2.2 + random() * 3], (col + row) % 3 !== 0, true)
    }
  }
  for (const structure of [
    [255, 152, 22, 9, 8], [291, 152, 25, 10, 7], [349, 158, 22, 7, 8], [390, 169, 18, 11, 9],
    [235, 171, 19, 11, 10], [272, 177, 32, 14, 10], [327, 188, 19, 13, 10], [380, 188, 18, 8, 12],
    [208, 204, 21, 12, 11], [255, 197, 21, 10, 8], [306, 215, 55, 13, 13], [426, 211, 23, 11, 10],
  ]) {
    ledge(ctx, structure, true)
  }
  ctx.save()
  ctx.globalCompositeOperation = 'screen'
  halo(ctx, 269, 183, 146, 49, GOLD + '44')
  halo(ctx, 426, 196, 133, 35, RED + '45')
  halo(ctx, 382, 69, 50, 83, AMBER + '33')
  ctx.restore()
  ctx.fillStyle = linear(ctx, 0, 203, 0, 243, [[0, BLACK + '00'], [0.75, BLACK + '05'], [1, BLACK + 'e3']])
  ctx.fillRect(0, 203, 620, 40)
  ctx.restore()
}
