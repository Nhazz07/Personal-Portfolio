import * as THREE from 'three'
import smokeUrl from '../../../assets/effects/smoke.png'
import { particleVertex, particleFragment, ribbonVertex, ribbonFragment } from './shaders'

const PARTICLES = 420
const TRAIL_LENGTH = 64
const STRANDS = 3
const LIFETIME = 2.3
const random = (min, max) => min + Math.random() * (max - min)

function editable(target) {
  return target instanceof Element && (
    target.isContentEditable || target.closest('input, textarea, select, [role="textbox"]')
  )
}

function dynamicAttribute(size, components = 1) {
  return new THREE.BufferAttribute(new Float32Array(size * components), components)
    .setUsage(THREE.DynamicDrawUsage)
}

export function createSmokeScene(canvas) {
  if (!canvas) return () => {}
  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, depth: false })
  } catch {
    return () => {}
  }
  renderer.setClearColor(0x000000, 0)
  const scene = new THREE.Scene()
  const camera = new THREE.OrthographicCamera(0, 1, 0, 1, -100, 100)
  const geometry = new THREE.BufferGeometry()
  const attributes = {
    position: dynamicAttribute(PARTICLES, 3),
    aSize: dynamicAttribute(PARTICLES),
    aAlpha: dynamicAttribute(PARTICLES),
    aAngle: dynamicAttribute(PARTICLES),
    aKind: dynamicAttribute(PARTICLES),
  }
  for (const [name, attribute] of Object.entries(attributes)) geometry.setAttribute(name, attribute)

  let disposed = false
  let contextLost = false
  const smoke = new THREE.TextureLoader().load(smokeUrl, (texture) => {
    if (disposed) texture.dispose()
  })
  const material = new THREE.ShaderMaterial({
    uniforms: { uSmoke: { value: smoke }, uPixelRatio: { value: 1 } },
    vertexShader: particleVertex,
    fragmentShader: particleFragment,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  })
  const points = new THREE.Points(geometry, material)
  points.frustumCulled = false
  scene.add(points)

  const ribbons = Array.from({ length: STRANDS }, (_, strand) => {
    const ribbonGeometry = new THREE.PlaneGeometry(1, 1, TRAIL_LENGTH - 1, 1)
    ribbonGeometry.attributes.position.setUsage(THREE.DynamicDrawUsage)
    ribbonGeometry.setAttribute('aFade', dynamicAttribute(TRAIL_LENGTH * 2))
    const ribbonMaterial = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uStrand: { value: strand * 2.1 } },
      vertexShader: ribbonVertex,
      fragmentShader: ribbonFragment,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    })
    const mesh = new THREE.Mesh(ribbonGeometry, ribbonMaterial)
    mesh.frustumCulled = false
    mesh.renderOrder = 1
    scene.add(mesh)
    return mesh
  })

  // Fixed pools keep pointer movement allocation-free and GPU memory bounded.
  const particles = Array.from({ length: PARTICLES }, () => ({ life: 0 }))
  const trail = Array.from({ length: TRAIL_LENGTH }, () => ({ x: 0, y: 0 }))
  const pointer = { x: 0, y: 0, initialized: false }
  const head = { x: 0, y: 0 }
  let cursor = 0
  let frame = 0
  let previousTime = 0
  let lastInput = -Infinity
  let lastClick = -Infinity
  let clock = 0
  let trailEnergy = 0

  function spawn(x, y, vx, vy, burst = false, spark = false) {
    const particle = particles[cursor]
    const angle = random(0, Math.PI * 2)
    const speed = burst ? random(24, spark ? 155 : 70) : random(3, 18)
    Object.assign(particle, {
      x, y, z: random(-10, 10),
      vx: Math.cos(angle) * speed + vx * 0.045,
      vy: Math.sin(angle) * speed + vy * 0.045 - 9,
      life: spark ? random(0.45, 1.2) : random(1.3, LIFETIME),
      age: 0,
      size: spark ? random(2, 4.5) : random(35, burst ? 100 : 68),
      angle,
      spin: random(-0.6, 0.6),
      alpha: spark ? random(0.4, 0.8) : (burst ? 0.22 : 0.14),
      spark,
    })
    attributes.aKind.array[cursor] = spark ? 1 : 0
    cursor = (cursor + 1) % PARTICLES
  }

  function resetTrail(x, y) {
    head.x = x
    head.y = y
    for (const point of trail) {
      point.x = x
      point.y = y
    }
    trailEnergy = 0
  }

  function resize() {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
    renderer.setSize(window.innerWidth, window.innerHeight, false)
    material.uniforms.uPixelRatio.value = renderer.getPixelRatio()
    camera.right = window.innerWidth
    camera.bottom = window.innerHeight
    camera.updateProjectionMatrix()
    if (pointer.initialized) resetTrail(pointer.x, pointer.y)
  }

  function wake() {
    if (frame || disposed || contextLost || document.hidden) return
    previousTime = performance.now()
    frame = requestAnimationFrame(animate)
  }

  function move(event) {
    if (event.pointerType === 'touch' || editable(event.target)) {
      pointer.initialized = false
      return
    }
    const now = performance.now()
    if (!pointer.initialized || now - lastInput > 250) resetTrail(event.clientX, event.clientY)
    pointer.x = event.clientX
    pointer.y = event.clientY
    pointer.initialized = true
    lastInput = now
    wake()
  }

  function click(event) {
    if (event.button !== 0 || event.pointerType === 'touch' || editable(event.target)) return
    const now = performance.now()
    if (now - lastClick < 180) return
    move(event)
    lastClick = now
    for (let i = 0; i < 42; i++) spawn(pointer.x, pointer.y, 0, 0, true, i > 13)
    wake()
  }

  function updateRibbons(dt, speed) {
    const follow = 1 - Math.exp(-24 * dt)
    for (let i = TRAIL_LENGTH - 1; i > 0; i--) {
      trail[i].x += (trail[i - 1].x - trail[i].x) * follow
      trail[i].y += (trail[i - 1].y - trail[i].y) * follow
    }
    trail[0].x = head.x
    trail[0].y = head.y
    const targetEnergy = Math.min(speed / 500, 1)
    trailEnergy += (targetEnergy - trailEnergy) * (1 - Math.exp(-dt * 5))

    for (let strand = 0; strand < STRANDS; strand++) {
      const mesh = ribbons[strand]
      const positions = mesh.geometry.attributes.position
      const fades = mesh.geometry.attributes.aFade
      mesh.material.uniforms.uTime.value = clock
      for (let i = 0; i < TRAIL_LENGTH; i++) {
        const t = i / (TRAIL_LENGTH - 1)
        const prev = trail[Math.max(0, i - 1)]
        const next = trail[Math.min(TRAIL_LENGTH - 1, i + 1)]
        const dx = next.x - prev.x
        const dy = next.y - prev.y
        const length = Math.max(0.001, Math.hypot(dx, dy))
        const nx = -dy / length
        const ny = dx / length
        const taper = Math.sin(Math.PI * t) ** 0.7
        const wave = Math.sin(t * 12 - clock * 2.2 + strand * 2.1)
        const offset = wave * (9 + t * 24) * taper * trailEnergy
        const width = (strand === 0 ? 17 : 9) * taper * (0.4 + trailEnergy * 0.6)
        for (let side = 0; side < 2; side++) {
          const index = i + side * TRAIL_LENGTH
          const displacement = offset + (side === 0 ? -width : width)
          positions.setXYZ(index, trail[i].x + nx * displacement,
            trail[i].y + ny * displacement, Math.cos(t * 8 + strand) * 8)
          fades.setX(index, Math.pow(1 - t, 1.4) * taper * trailEnergy)
        }
      }
      positions.needsUpdate = true
      fades.needsUpdate = true
    }
  }

  function animate(now) {
    frame = 0
    if (disposed || contextLost || document.hidden) return
    const dt = Math.min((now - previousTime) / 1000, 0.04)
    previousTime = now
    clock += dt
    const oldX = head.x
    const oldY = head.y
    const smoothing = 1 - Math.exp(-32 * dt)
    head.x += (pointer.x - head.x) * smoothing
    head.y += (pointer.y - head.y) * smoothing
    const dx = head.x - oldX
    const dy = head.y - oldY
    const distance = Math.hypot(dx, dy)
    const speed = distance / Math.max(dt, 0.001)
    if (distance > 0.6 && now - lastInput < 150) {
      const count = Math.min(18, Math.ceil(distance / 7))
      for (let i = 0; i < count; i++) {
        const t = (i + 1) / count
        spawn(oldX + dx * t, oldY + dy * t, dx / dt, dy / dt, false, Math.random() > 0.78)
      }
    }
    updateRibbons(dt, speed)
    let alive = false
    for (let i = 0; i < PARTICLES; i++) {
      const p = particles[i]
      if (p.life <= 0) continue
      p.age += dt
      const progress = p.age / p.life
      if (progress >= 1) {
        p.life = 0
        attributes.aAlpha.array[i] = 0
        continue
      }
      alive = true
      const curl = Math.sin(p.y * 0.018 + clock * 1.3 + p.angle)
      p.vx += curl * dt * (p.spark ? 4 : 15)
      p.vy -= dt * 5
      p.vx *= Math.exp(-dt * 0.8)
      p.x += p.vx * dt
      p.y += p.vy * dt
      const fadeIn = Math.min(p.age * 14, 1)
      attributes.position.setXYZ(i, p.x, p.y, p.z)
      attributes.aSize.array[i] = p.size * (1 + progress * (p.spark ? 0 : 1.4))
      attributes.aAlpha.array[i] = p.alpha * fadeIn * (1 - progress) ** 1.6
      attributes.aAngle.array[i] = p.angle + p.age * p.spin
    }
    for (const attribute of Object.values(attributes)) attribute.needsUpdate = true
    renderer.render(scene, camera)
    if (alive || trailEnergy > 0.005 || now - lastInput < 150) {
      frame = requestAnimationFrame(animate)
    } else {
      renderer.clear()
      pointer.initialized = false
    }
  }

  function clear() {
    cancelAnimationFrame(frame)
    frame = 0
    pointer.initialized = false
    trailEnergy = 0
    for (const p of particles) p.life = 0
    attributes.aAlpha.array.fill(0)
    if (!contextLost) renderer.clear()
  }

  function visibility() {
    if (document.hidden) clear()
  }

  function loseContext(event) {
    event.preventDefault()
    contextLost = true
    clear()
  }

  function restoreContext() {
    contextLost = false
    resize()
  }

  resize()
  window.addEventListener('pointermove', move, { passive: true })
  window.addEventListener('pointerdown', click, { passive: true })
  window.addEventListener('resize', resize)
  window.addEventListener('blur', clear)
  document.addEventListener('visibilitychange', visibility)
  canvas.addEventListener('webglcontextlost', loseContext)
  canvas.addEventListener('webglcontextrestored', restoreContext)

  return () => {
    disposed = true
    clear()
    window.removeEventListener('pointermove', move)
    window.removeEventListener('pointerdown', click)
    window.removeEventListener('resize', resize)
    window.removeEventListener('blur', clear)
    document.removeEventListener('visibilitychange', visibility)
    canvas.removeEventListener('webglcontextlost', loseContext)
    canvas.removeEventListener('webglcontextrestored', restoreContext)
    geometry.dispose()
    material.dispose()
    smoke.dispose()
    for (const mesh of ribbons) {
      mesh.geometry.dispose()
      mesh.material.dispose()
    }
    renderer.dispose()
  }
}
