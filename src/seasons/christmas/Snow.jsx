import { useEffect, useRef } from 'react'
import { ambientScene, pixelRatio, quality, watchQuality } from '../../performance/quality'

// El copo se rasteriza una vez. El movimiento sólo compone el sprite guardado.
function snowCrystal(size) {
  const sprite = document.createElement('canvas')
  sprite.width = sprite.height = size
  const pen = sprite.getContext('2d')
  pen.translate(size / 2, size / 2)
  pen.scale(size / 32, size / 32)
  pen.lineCap = 'round'
  pen.lineWidth = 1.65
  pen.strokeStyle = '#F8F6F5'
  for (let arm = 0; arm < 6; arm++) {
    pen.rotate(Math.PI / 3)
    pen.beginPath()
    pen.moveTo(0, 0)
    pen.lineTo(0, -14)
    pen.moveTo(-4, -11)
    pen.lineTo(0, -7)
    pen.lineTo(4, -11)
    pen.moveTo(-2.6, -6)
    pen.lineTo(0, -3.7)
    pen.lineTo(2.6, -6)
    pen.stroke()
  }
  return sprite
}

export default function Snow() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const flakes = []
    const crystal = snowCrystal(48)
    let width, height, count
    function paint(ms) {
      const t = ms * .001
      ctx.clearRect(0, 0, width, height)
      for (let i = 0; i < count; i++) {
        const f = flakes[i]
        const y = (f.y * height + f.speed * t) % (height + 8) - 4
        const x = f.x * width + Math.sin(f.phase + t * .52) * f.drift
        ctx.fillStyle = f.color
        ctx.globalAlpha = f.opacity * (Math.abs(f.x - .5) < .27 ? .48 : 1)
        if (f.crystal) {
          ctx.save()
          ctx.translate(x, y)
          ctx.rotate(f.phase + t * f.spin)
          const radius = f.radius * 4.5
          ctx.drawImage(crystal, -radius, -radius, radius * 2, radius * 2)
          ctx.restore()
          continue
        }
        ctx.beginPath()
        ctx.arc(x, y, f.radius, 0, 2 * Math.PI)
        ctx.fill()
      }
    }
    function size() {
      width = canvas.clientWidth
      height = canvas.clientHeight
      const ratio = Math.min(pixelRatio(1.25), Math.sqrt(1600000 / (width * height)))
      canvas.width = Math.ceil(width * ratio)
      canvas.height = Math.ceil(height * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      count = Math.round(Math.max(62, Math.min(215, width * height / 6050)) * Math.max(.53, quality().density))
      while (flakes.length < count) {
        const plane = flakes.length % 3
        flakes.push({
          x: Math.random(), y: Math.random(), phase: Math.random() * 6.28,
          radius: .75 + plane * .7 + Math.random() * .45,
          crystal: flakes.length % 4 === 0, spin: Math.random() * .62 - .31,
          opacity: .44 + plane * .19, drift: 6 + plane * 6,
          speed: 18 + plane * 16 + Math.random() * 7,
          color: '#F8F6F5',
        })
      }
      scene.invalidate()
    }
    const scene = ambientScene(canvas, paint, 30)
    const resize = new ResizeObserver(size)
    const stop = watchQuality(size)
    resize.observe(canvas)
    size()
    return () => {
      stop()
      resize.disconnect()
      scene.destroy()
      canvas.width = canvas.height = 0
    }
  }, [])
  return <canvas className="solstice-snow" ref={ref} aria-hidden="true" />
}
