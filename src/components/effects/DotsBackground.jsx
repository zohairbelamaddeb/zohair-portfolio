import { useEffect, useRef } from 'react'

// Grille de petits points en arrière-plan. Près du curseur, les points grossissent
// légèrement et prennent la couleur d'accent ; un halo doux suit la souris.

const SPACING = 26 // distance entre deux points (px)
const BASE_RADIUS = 1.1
const HOVER_RANGE = 110 // distance d'influence de la souris (px)
const HOVER_GROWTH = 0.9 // agrandissement maximum d'un point
const GLOW_RANGE = 200 // rayon du halo (px)
const OFFSCREEN = -999

const COLORS = {
  light: { dot: '100,116,139', accent: '37,99,235' },
  dark: { dot: '148,163,184', accent: '96,165,250' },
}

export default function DotsBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mouse = { x: OFFSCREEN, y: OFFSCREEN }
    let width = 0
    let height = 0
    let frame = 0

    function paint() {
      frame = 0
      ctx.clearRect(0, 0, width, height)

      const isDark = document.documentElement.classList.contains('dark')
      const { dot, accent } = isDark ? COLORS.dark : COLORS.light
      const mouseVisible = !reduceMotion && mouse.x > OFFSCREEN / 2

      if (mouseVisible) {
        const glow = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, GLOW_RANGE)
        glow.addColorStop(0, `rgba(${accent},.06)`)
        glow.addColorStop(1, `rgba(${accent},0)`)
        ctx.fillStyle = glow
        ctx.fillRect(0, 0, width, height)
      }

      for (let x = SPACING / 2; x < width; x += SPACING) {
        for (let y = SPACING / 2; y < height; y += SPACING) {
          let radius = BASE_RADIUS
          let color = `rgba(${dot},.28)`

          if (mouseVisible) {
            const distance = Math.hypot(mouse.x - x, mouse.y - y)
            if (distance < HOVER_RANGE) {
              const closeness = 1 - distance / HOVER_RANGE
              radius += closeness * HOVER_GROWTH
              color = `rgba(${accent},${0.28 + closeness * 0.3})`
            }
          }

          ctx.fillStyle = color
          ctx.beginPath()
          ctx.arc(x, y, radius, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    const requestPaint = () => {
      if (!frame) frame = requestAnimationFrame(paint)
    }

    function resize() {
      const ratio = window.devicePixelRatio || 1
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width * ratio
      canvas.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      paint()
    }

    const onPointerMove = (event) => {
      mouse.x = event.clientX
      mouse.y = event.clientY
      requestPaint()
    }
    const onPointerLeave = () => {
      mouse.x = OFFSCREEN
      mouse.y = OFFSCREEN
      requestPaint()
    }

    // Quand on passe du mode clair au mode sombre (classe "dark" sur <html>), on repeint
    const themeObserver = new MutationObserver(requestPaint)
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('pointerleave', onPointerLeave)
    window.addEventListener('resize', resize)
    resize()

    return () => {
      cancelAnimationFrame(frame)
      themeObserver.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerleave', onPointerLeave)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 -z-10 size-full" aria-hidden="true" />
}
