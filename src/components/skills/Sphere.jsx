import { useEffect, useRef, useState } from 'react'
import { TECH_COLORS, TECH_ICONS } from '../../data/techIcons'
import { fibonacciSphere, multiply, rotationX, rotationY, transform } from '../../utils/sphereMath'
import TechIcon from '../ui/TechIcon'

// Sphère 3D interactive : les logos tournent lentement, on peut la faire tourner avec la souris
// dans toutes les directions (elle continue avec de l'inertie), et survoler un logo le met en avant.
// (Composant désactivé pour l'instant : voir sections/Skills.jsx pour le réactiver.)

const POINT_COUNT = 84 // logos + petits points décoratifs
const RADIUS_RATIO = 0.36 // rayon de la sphère par rapport à la largeur du conteneur
const AUTO_SPIN = 0.001 // vitesse de rotation automatique (rad / image)
const FRICTION = 0.95 // ralentissement après un lancer
const DRAG_SENSITIVITY = 0.008
const INITIAL_TILT = 0.35
const MERIDIANS = 18
const PARALLEL_STEP_DEG = 15

const POINTS = fibonacciSphere(POINT_COUNT)
const TECH_NAMES = Object.keys(TECH_ICONS)

// Pour chaque point de la sphère : le nom de la technologie qui s'y trouve (ou null = simple point décoratif)
const TECH_AT_POINT = (() => {
  const slots = Array(POINT_COUNT).fill(null)
  TECH_NAMES.forEach((name, index) => {
    slots[Math.round((index * POINT_COUNT) / TECH_NAMES.length + 1) % POINT_COUNT] = name
  })
  return slots
})()

// Dessine le maillage (méridiens + parallèles) : les lignes de devant sont un peu plus visibles
function drawMesh(ctx, size, matrix) {
  const center = size / 2
  const radius = size * RADIUS_RATIO
  ctx.clearRect(0, 0, size, size)

  const fill = ctx.createRadialGradient(center, center, radius * 0.3, center, center, radius)
  fill.addColorStop(0, 'rgba(124,140,255,.03)')
  fill.addColorStop(1, 'rgba(124,140,255,.06)')
  ctx.fillStyle = fill
  ctx.beginPath()
  ctx.arc(center, center, radius, 0, Math.PI * 2)
  ctx.fill()

  // Les segments sont regroupés par profondeur (5 niveaux) pour tracer chaque niveau en une seule fois
  const buckets = Array.from({ length: 5 }, () => [])
  const addPath = (points) => {
    for (let i = 1; i < points.length; i += 1) {
      const [x1, y1, z1] = points[i - 1]
      const [x2, y2, z2] = points[i]
      const depth = (z1 + z2 + 2) / 4
      buckets[Math.min(4, Math.floor(depth * 5))].push(
        center + x1 * radius, center + y1 * radius, center + x2 * radius, center + y2 * radius,
      )
    }
  }

  for (let m = 0; m < MERIDIANS; m += 1) {
    const longitude = (m * Math.PI) / (MERIDIANS / 2)
    const path = []
    for (let step = 0; step <= 36; step += 1) {
      const latitude = -Math.PI / 2 + (Math.PI * step) / 36
      path.push(transform(matrix, [
        Math.cos(latitude) * Math.cos(longitude), Math.sin(latitude), Math.cos(latitude) * Math.sin(longitude),
      ]))
    }
    addPath(path)
  }

  for (let degrees = -75; degrees <= 75; degrees += PARALLEL_STEP_DEG) {
    const latitude = (degrees * Math.PI) / 180
    const path = []
    for (let step = 0; step <= 48; step += 1) {
      const longitude = (2 * Math.PI * step) / 48
      path.push(transform(matrix, [
        Math.cos(latitude) * Math.cos(longitude), Math.sin(latitude), Math.cos(latitude) * Math.sin(longitude),
      ]))
    }
    addPath(path)
  }

  ctx.lineWidth = 1
  buckets.forEach((segments, level) => {
    ctx.strokeStyle = `rgba(120,135,255,${0.012 + 0.018 * level})`
    ctx.beginPath()
    for (let i = 0; i < segments.length; i += 4) {
      ctx.moveTo(segments[i], segments[i + 1])
      ctx.lineTo(segments[i + 2], segments[i + 3])
    }
    ctx.stroke()
  })

  ctx.strokeStyle = 'rgba(120,135,255,.12)'
  ctx.beginPath()
  ctx.arc(center, center, radius, 0, Math.PI * 2)
  ctx.stroke()
}

export default function Sphere() {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const pointRefs = useRef([])
  const hoveredRef = useRef(-1) // même valeur que `hovered`, lisible depuis la boucle d'animation
  const [hovered, setHovered] = useState(-1)

  // État de l'animation : modifié 60 fois par seconde, donc gardé hors de React (pas de re-rendu)
  const motion = useRef({
    matrix: rotationX(INITIAL_TILT),
    spinX: AUTO_SPIN,
    spinY: 0,
    dragging: false,
    lastX: 0,
    lastY: 0,
    visible: true,
  })

  const changeHover = (index) => {
    hoveredRef.current = index
    setHovered(index)
  }

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let frame = 0

    // Place chaque logo / point à sa position 3D projetée à l'écran
    function render() {
      const { matrix } = motion.current
      const size = container.clientWidth
      const ratio = window.devicePixelRatio || 1
      if (canvas.width !== Math.round(size * ratio)) canvas.width = canvas.height = Math.round(size * ratio)
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      drawMesh(ctx, size, matrix)

      const radius = size * RADIUS_RATIO
      POINTS.forEach((point, index) => {
        const element = pointRefs.current[index]
        if (!element) return
        const [x, y, z] = transform(matrix, point)
        const depth = (z + 1) / 2 // 0 = tout au fond, 1 = tout devant
        const isHovered = index === hoveredRef.current
        const isFront = depth > 0.55

        element.style.transform = `translate(-50%, -50%) translate(${x * radius}px, ${y * radius}px) scale(${0.55 + 0.65 * depth})`
        element.style.zIndex = isHovered ? 50 : Math.round(depth * 10)

        if (!TECH_AT_POINT[index]) {
          element.style.opacity = 0.1 + 0.5 * depth
          return
        }
        element.style.opacity = isHovered ? 1 : 0.22 + 0.78 * depth
        element.style.filter = isHovered || isFront ? 'none' : 'grayscale(1)'
        element.style.pointerEvents = isFront ? 'auto' : 'none'
        element.classList.toggle('sphere-point--front', depth > 0.62)
      })
    }

    function tick() {
      const state = motion.current
      if (state.visible && !state.dragging) {
        // Pas de rotation pendant qu'un logo est survolé
        if (hoveredRef.current < 0 && !reduceMotion) {
          state.matrix = multiply(rotationY(state.spinX), multiply(rotationX(state.spinY), state.matrix))
          state.spinX = AUTO_SPIN + (state.spinX - AUTO_SPIN) * FRICTION
          state.spinY *= FRICTION
        }
        render()
      }
      frame = requestAnimationFrame(tick)
    }

    const observer = new IntersectionObserver(([entry]) => {
      motion.current.visible = entry.isIntersecting
    })
    observer.observe(container)
    tick()

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [])

  const startDrag = (event) => {
    const state = motion.current
    state.dragging = true
    state.lastX = event.clientX
    state.lastY = event.clientY
    changeHover(-1)
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  const drag = (event) => {
    const state = motion.current
    if (!state.dragging) return
    state.spinX = (event.clientX - state.lastX) * DRAG_SENSITIVITY
    state.spinY = -(event.clientY - state.lastY) * DRAG_SENSITIVITY
    state.lastX = event.clientX
    state.lastY = event.clientY
    state.matrix = multiply(rotationY(state.spinX), multiply(rotationX(state.spinY), state.matrix))
  }

  const stopDrag = () => {
    motion.current.dragging = false
  }

  return (
    <div
      ref={containerRef}
      className="relative mx-auto aspect-square w-full cursor-grab select-none rounded-full"
      style={{ touchAction: 'pan-y', background: 'radial-gradient(circle, rgb(var(--ac) / 0.10), transparent 70%)' }}
      onPointerDown={startDrag}
      onPointerMove={drag}
      onPointerUp={stopDrag}
      onPointerCancel={stopDrag}
    >
      <canvas ref={canvasRef} className="absolute inset-0 size-full" />

      {POINTS.map((_, index) => {
        const tech = TECH_AT_POINT[index]
        const ref = (element) => { pointRefs.current[index] = element }

        if (!tech) {
          return (
            <div key={index} ref={ref} className="sphere-point">
              <i className="block size-1.5 rounded-full bg-accent/60" />
            </div>
          )
        }

        const isHovered = hovered === index
        return (
          <div
            key={index}
            ref={ref}
            className={`sphere-point ${isHovered ? 'sphere-point--hovered' : ''}`}
            onPointerEnter={() => changeHover(index)}
            onPointerLeave={() => hoveredRef.current === index && changeHover(-1)}
          >
            <div className="flex flex-col items-center gap-1.5 transition-transform duration-200" style={{ transform: isHovered ? 'scale(1.25)' : 'scale(1)' }}>
              <TechIcon name={tech} className="size-12 text-slate-700 drop-shadow-md dark:text-slate-200" />
              <span
                className="sphere-label whitespace-nowrap rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500"
                style={isHovered ? { backgroundColor: TECH_COLORS[tech], color: '#fff' } : undefined}
              >
                {tech}
              </span>
            </div>
          </div>
        )
      })}
    </div>
  )
}
