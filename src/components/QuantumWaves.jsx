import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import './QuantumWaves.css'

const CAMERA_DISTANCE = 10
const FOV = 42
const VIEW_SLOPE = Math.tan(THREE.MathUtils.degToRad(FOV / 2))
const LOOP_SECONDS = 36
const RIPPLE_COUNT = 3
const RIPPLE_DURATION = 2.2
const qualityLevels = [1, 0.82, 0.64, 0.50]

const layers = [
  // Base, amplitude, depth, phase, falloff length, defocus, brightness.
  [0.27, 0.12, -3.5, 1.8, 0.37, 0.50, 0.52],
  [0.06, 0.18, -1.2, 0.9, 0.64, 0.09, 1.12],
  [-0.20, 0.15, 0.9, 2.6, 0.68, 0.04, 1.20],
  [-0.58, 0.15, 3.2, 4.1, 0.56, 0.85, 0.78],
]

const projection = /* glsl */ `
  uniform float uAspect;
  uniform float uPhase;
  uniform float uPixels;

  vec3 worldPoint(vec2 screen, float z) {
    return vec3(screen * vec2(uAspect, 1.0) * (${CAMERA_DISTANCE.toFixed(1)} - z) * ${VIEW_SLOPE}, z);
  }

  vec3 waveColor(float x) {
    vec3 red = vec3(1.0, 0.165, 0.102);
    vec3 orange = vec3(1.0, 0.478, 0.102);
    vec3 gold = vec3(1.0, 0.780, 0.353);
    return mix(mix(red, orange, smoothstep(-0.39, 0.54, x)), gold,
      smoothstep(0.05, 0.95, x));
  }
`

const waveVertex = /* glsl */ `
  ${projection}
  uniform vec4 uLayer;
  uniform vec3 uStyle;
  uniform float uCrest;
  uniform vec3 uPointer;
  uniform vec3 uRipples[${RIPPLE_COUNT}];
  attribute float aSeed;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vBlur;
  varying float vCrest;

  void main() {
    float x = position.x;
    float row = position.y;
    float phase = uLayer.w;
    float widthScale = mix(0.68, 1.0, smoothstep(0.45, 1.45, uAspect));
    float bend = sin(x * 3.2 - row * 2.7 + phase + uPhase);
    float swell = sin(x * 5.0 * widthScale - row * 2.1 + phase + uPhase * 2.0);
    swell += 0.39 * sin(x * 8.0 * widthScale + row * 3.0 - phase * 0.72 - uPhase);
    float screenY = uLayer.x + uLayer.y * swell * widthScale - row * uStyle.x;
    float z = uLayer.z + row * 2.4 + bend * 0.33;
    vec3 point = worldPoint(vec2(x + row * 0.10 * bend, screenY), z);
    vec4 view = modelViewMatrix * vec4(point, 1.0);
    vec4 clip = projectionMatrix * view;
    vec2 screen = clip.xy / clip.w;
    vec2 metric = vec2(uAspect, 1.0);

    vec2 offset = (screen - uPointer.xy) * metric;
    float touch = exp(-dot(offset, offset) * 15.0) * uPointer.z;
    float lift = touch * 0.16;
    float glow = touch * 0.44;
    for (int i = 0; i < ${RIPPLE_COUNT}; i++) {
      float age = uRipples[i].z;
      if (age >= 0.0 && age < ${RIPPLE_DURATION}) {
        float distanceToTouch = length((screen - uRipples[i].xy) * metric);
        float ring = distanceToTouch - age * 1.24;
        float energy = exp(-ring * ring * 29.0) * (1.0 - age / ${RIPPLE_DURATION});
        lift += cos(ring * 14.0) * energy * 0.15;
        glow += exp(-ring * ring * 90.0) * energy * 0.82;
      }
    }
    clip.y += lift * clip.w;
    gl_Position = clip;

    float falloff = exp(-row * 3.4);
    float sparkle = pow(aSeed, 9.0);
    float highlight = 0.40 + 0.60 * smoothstep(-0.85, 0.85, swell);
    vBlur = clamp(uStyle.y + row * 0.37, 0.0, 1.0);
    vCrest = uCrest;
    vColor = mix(waveColor(x), vec3(1.0, 0.93, 0.78),
      clamp(sparkle * 0.47 + glow * 0.29 + falloff * 0.09, 0.0, 0.90));
    vAlpha = uStyle.z * mix((0.06 + falloff * 0.45) * highlight + sparkle * 0.50,
      0.75 + sparkle * 0.25, uCrest) + glow * 0.68;
    float pointSize = mix(2.5 + 2.7 * sparkle, 13.0, uCrest);
    gl_PointSize = (pointSize + vBlur * (3.2 + 8.0 * sparkle) + glow * 3.0) * uPixels;
  }
`

const waveFragment = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vBlur;
  varying float vCrest;

  void main() {
    vec2 point = (gl_PointCoord - 0.5) * 2.0;
    float radius = length(point);
    float coreSize = mix(mix(0.56, 0.18, vCrest), mix(0.72, 0.48, vCrest), vBlur);
    float core = 1.0 - smoothstep(coreSize * mix(0.44, 0.80, vBlur), coreSize, radius);
    float halo = exp(-radius * radius * 5.6) * (1.0 - smoothstep(0.67, 1.0, radius));
    float alpha = vAlpha * (core * mix(0.95, 0.26, vBlur) + halo * mix(0.14, 0.35, vCrest));
    vec3 color = mix(vColor, vec3(1.0, 0.94, 0.78), core * vCrest * (1.0 - vBlur) * 0.57);
    gl_FragColor = vec4(color, min(alpha, 1.0));
  }
`

const skyVertex = /* glsl */ `
  ${projection}
  attribute vec2 aLight;
  varying vec3 vColor;
  varying vec2 vLight;

  void main() {
    vec2 drift = vec2(sin(uPhase + position.x * 3.0), cos(uPhase + position.x * 2.0));
    vec3 point = worldPoint(position.xy + drift * mix(0.012, 0.045, aLight.y), position.z);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(point, 1.0);
    gl_PointSize = aLight.x * uPixels;
    vColor = mix(waveColor(position.x), vec3(1.0, 0.94, 0.78), mix(0.65, 0.1, aLight.y));
    vLight = aLight;
  }
`

const skyFragment = /* glsl */ `
  uniform bool uLines;
  varying vec3 vColor;
  varying vec2 vLight;

  void main() {
    if (uLines) {
      gl_FragColor = vec4(vColor, 0.055);
    } else {
      float radius = length(gl_PointCoord - 0.5) * 2.0;
      float core = 1.0 - smoothstep(mix(0.18, 0.56, vLight.y), mix(0.36, 0.84, vLight.y), radius);
      float glow = exp(-radius * radius * 5.0) * (1.0 - smoothstep(0.7, 1.0, radius));
      gl_FragColor = vec4(vColor, core * mix(0.86, 0.20, vLight.y) + glow * mix(0.58, 0.25, vLight.y));
    }
  }
`

function createWaveGeometry(columns, rows, random) {
  const positions = []
  const seeds = []
  for (let row = 0; row < rows; row++) {
    const depth = row / Math.max(1, rows - 1)
    for (let column = 0; column < columns; column++) {
      positions.push((column / (columns - 1) - 0.5) * 2.26, depth, 0)
      seeds.push(random())
    }
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
  geometry.setAttribute('aSeed', new THREE.Float32BufferAttribute(seeds, 1))
  return geometry
}

function addSky(add, random, compact) {
  const nodes = [
    [-0.96, 0.52], [-0.88, 0.74], [-0.72, 0.59], [-0.61, 0.43], [-0.50, 0.63],
    [-0.39, 0.34], [-0.31, 0.51], [0.19, 0.69], [0.23, 0.42], [0.39, 0.77],
    [0.41, 0.54], [0.44, 0.33], [0.56, 0.47], [0.66, 0.71], [0.72, 0.56],
    [0.85, 0.85], [0.96, 0.61],
  ].map(([x, y]) => [x, y, -4.5 + random() * 1.6, 5 + random() * 10, 0])
  const edges = [
    [0, 2], [1, 2], [2, 3], [2, 4], [3, 5], [4, 6], [5, 6], [7, 8], [7, 9],
    [7, 10], [8, 11], [9, 10], [9, 13], [10, 11], [10, 12], [11, 12],
    [12, 14], [13, 14], [13, 15], [14, 16], [15, 16],
  ]
  const bokeh = Array.from({ length: compact ? 30 : 63 }, (_, index) => {
    const y = index % 4 === 0 ? random() * 0.88 : -1.1 + random() * 0.83
    return [random() * 2.2 - 1.1, y, 4 + random(), 8 + Math.pow(random(), 2) * 54, 1]
  })

  function skyGeometry(points) {
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(points.flatMap((point) => point.slice(0, 3)), 3))
    geometry.setAttribute('aLight', new THREE.Float32BufferAttribute(points.flatMap((point) => point.slice(3)), 2))
    return geometry
  }

  add(THREE.LineSegments, skyGeometry(edges.flatMap(([start, end]) => [nodes[start], nodes[end]])),
    skyVertex, skyFragment, { uLines: { value: true } })
  add(THREE.Points, skyGeometry([...nodes, ...bokeh]), skyVertex, skyFragment, { uLines: { value: false } })
}

export default function QuantumWaves() {
  const hostRef = useRef(null)

  useEffect(() => {
    const host = hostRef.current
    const surface = host.parentElement
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('webgl2', {
      alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance',
    })
    if (!context) return

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas, context })
    } catch {
      context.getExtension('WEBGL_lose_context')?.loseContext()
      return
    }
    renderer.setClearColor(0x050303)
    host.appendChild(canvas)

    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 30)
    camera.position.z = CAMERA_DISTANCE
    const scene = new THREE.Scene()
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const compact = window.matchMedia('(max-width: 700px), (hover: none)')
    const pointer = new THREE.Vector3()
    const target = new THREE.Vector3()
    const ripples = Array.from({ length: RIPPLE_COUNT }, () => new THREE.Vector3(0, 0, -1))
    let quality = 0
    const uniforms = {
      uAspect: { value: 1 },
      uPhase: { value: 0 },
      uPixels: { value: 1 },
      uPointer: { value: pointer },
      uRipples: { value: ripples },
    }

    function add(Type, geometry, vertexShader, fragmentShader, localUniforms) {
      const material = new THREE.ShaderMaterial({
        uniforms: { ...uniforms, ...localUniforms }, vertexShader, fragmentShader,
        transparent: true, blending: THREE.AdditiveBlending, depthTest: false, depthWrite: false,
      })
      const object = new Type(geometry, material)
      object.frustumCulled = false
      scene.add(object)
    }

    function clearScene() {
      for (const object of scene.children) {
        object.geometry.dispose()
        object.material.dispose()
      }
      scene.clear()
    }

    function buildScene() {
      clearScene()
      let seed = 6427
      const random = () => {
        seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
        return seed / 0x100000000
      }
      addSky(add, random, compact.matches)
      const density = Math.sqrt(qualityLevels[quality])
      const [columns, rows, crestPoints] = (compact.matches ? [116, 19, 270] : [244, 34, 520])
        .map((count) => Math.round(count * density))
      for (const [base, amplitude, depth, phase, spread, blur, brightness] of layers) {
        const layer = {
          uLayer: { value: new THREE.Vector4(base, amplitude, depth, phase) },
          uStyle: { value: new THREE.Vector3(spread, blur, brightness) },
        }
        add(THREE.Points, createWaveGeometry(columns, rows, random), waveVertex, waveFragment,
          { ...layer, uCrest: { value: 0 } })
        add(THREE.Points, createWaveGeometry(crestPoints, 1, random), waveVertex, waveFragment,
          { ...layer, uCrest: { value: 1 } })
      }
    }

    let frame = 0
    let lastTime = 0
    let active = true
    let contextLost = false
    let phaseTime = 0
    let nextRipple = 0
    let sampleStart = 0
    let sampleFrames = 0

    function draw() {
      if (!contextLost) renderer.render(scene, camera)
    }

    function animate(now) {
      const step = lastTime ? Math.min((now - lastTime) / 1000, 0.10) : 0
      lastTime = now
      phaseTime = (phaseTime + step) % LOOP_SECONDS
      uniforms.uPhase.value = phaseTime * (Math.PI * 2 / LOOP_SECONDS)
      pointer.lerp(target, 1 - Math.exp(-8 * step))
      camera.position.x = pointer.x * pointer.z * 0.23
      camera.position.y = pointer.y * pointer.z * 0.15
      for (const ripple of ripples) {
        if (ripple.z >= 0) ripple.z = ripple.z + step < RIPPLE_DURATION ? ripple.z + step : -1
      }

      if (quality < qualityLevels.length - 1) {
        if (!sampleStart) sampleStart = now
        const sampleDuration = now - sampleStart
        if (sampleDuration >= 900) {
          if (sampleFrames * 1000 / sampleDuration < 53) {
            quality++
            buildScene()
            resize()
          }
          sampleStart = now
          sampleFrames = 0
        }
        sampleFrames++
      }
      draw()
      frame = requestAnimationFrame(animate)
    }

    function syncAnimation() {
      cancelAnimationFrame(frame)
      lastTime = 0
      sampleStart = 0
      sampleFrames = 0
      if (contextLost || document.hidden || !active) return
      if (motion.matches) {
        pointer.set(0, 0, 0)
        target.set(0, 0, 0)
        camera.position.set(0, 0, CAMERA_DISTANCE)
        ripples.forEach((ripple) => { ripple.z = -1 })
        uniforms.uPhase.value = 0
        draw()
      } else {
        frame = requestAnimationFrame(animate)
      }
    }

    function resize() {
      const width = host.clientWidth
      const height = host.clientHeight
      if (!width || !height) return
      const pixelBudget = compact.matches ? 800_000 : 2_200_000
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(pixelBudget / (width * height)))
        * qualityLevels[quality]
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      uniforms.uAspect.value = camera.aspect
      uniforms.uPixels.value = ratio * THREE.MathUtils.clamp(Math.min(width / 950, height / 650), 0.72, 1.30)
      renderer.setDrawingBufferSize(width, height, ratio)
      if (motion.matches && active && !document.hidden) draw()
    }

    function onDensityChange() {
      quality = 0
      buildScene()
      resize()
      syncAnimation()
    }

    function trackPointer(event) {
      if (!event.isPrimary || motion.matches) return
      const bounds = host.getBoundingClientRect()
      target.set(
        ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
        1 - ((event.clientY - bounds.top) / bounds.height) * 2,
        1,
      )
    }

    function addRipple(event) {
      if (!event.isPrimary || event.button !== 0 || motion.matches || event.target.closest('button, a')) return
      trackPointer(event)
      ripples[nextRipple].set(target.x, target.y, 0)
      nextRipple = (nextRipple + 1) % RIPPLE_COUNT
    }

    const clearPointer = () => { target.z = 0 }
    const releaseTouch = (event) => { if (event.isPrimary && event.pointerType !== 'mouse') clearPointer() }
    const onContextLost = (event) => {
      event.preventDefault()
      contextLost = true
      canvas.style.visibility = 'hidden'
      syncAnimation()
    }
    const onContextRestored = () => {
      contextLost = false
      canvas.style.visibility = ''
      resize()
      syncAnimation()
    }

    const listeners = new AbortController()
    const options = { signal: listeners.signal, passive: true }
    surface.addEventListener('pointermove', trackPointer, options)
    surface.addEventListener('pointerdown', addRipple, options)
    surface.addEventListener('pointerleave', clearPointer, options)
    surface.addEventListener('pointerup', releaseTouch, options)
    surface.addEventListener('pointercancel', releaseTouch, options)
    document.addEventListener('visibilitychange', syncAnimation, options)
    motion.addEventListener('change', syncAnimation, options)
    compact.addEventListener('change', onDensityChange, options)
    canvas.addEventListener('webglcontextlost', onContextLost, { signal: listeners.signal })
    canvas.addEventListener('webglcontextrestored', onContextRestored, options)

    const sizing = new ResizeObserver(resize)
    sizing.observe(host)
    const visibility = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting
      syncAnimation()
    })
    visibility.observe(host)
    buildScene()
    resize()
    syncAnimation()

    return () => {
      listeners.abort()
      cancelAnimationFrame(frame)
      visibility.disconnect()
      sizing.disconnect()
      clearScene()
      renderer.dispose()
      renderer.forceContextLoss()
      canvas.remove()
    }
  }, [])

  return <div ref={hostRef} className="quantum-waves" aria-hidden="true" />
}
