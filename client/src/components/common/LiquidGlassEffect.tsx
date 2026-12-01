import React, { useEffect, useRef, useState } from 'react'

interface TrailPoint {
  x: number
  y: number
  vx: number
  vy: number
  life: number
}

interface Droplet {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  life: number
}

interface Ripple {
  x: number
  y: number
  radius: number
  alpha: number
}

/**
 * Flowing Water Mouse Interaction
 * - Renders a slim, organic HTML5 Canvas water-stream ribbon + tiny micro-droplets
 *   that flow smoothly behind the cursor like water gliding across glass.
 * - Spawns subtle water ripples on click.
 * - Respects prefers-reduced-motion and pointer: fine devices.
 */
const LiquidGlassEffect: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(pointer: fine)').matches
    if (reducedMotion || !finePointer) return

    setEnabled(true)
  }, [])

  useEffect(() => {
    if (!enabled) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const points: TrailPoint[] = []
    const droplets: Droplet[] = []
    const ripples: Ripple[] = []
    let lastX = -100
    let lastY = -100
    let rafId = 0

    const handleResize = () => {
      if (!canvasRef.current) return
      width = canvasRef.current.width = window.innerWidth
      height = canvasRef.current.height = window.innerHeight
    }

    const handleMove = (e: PointerEvent) => {
      const dx = e.clientX - lastX
      const dy = e.clientY - lastY
      const speed = Math.hypot(dx, dy)
      if (lastX >= 0 && speed > 1.5) {
        points.push({
          x: e.clientX,
          y: e.clientY,
          vx: dx * 0.08,
          vy: dy * 0.08,
          life: 1,
        })
        if (points.length > 26) points.shift()

        // Spawn tiny glistening water droplets when moving faster
        if (speed > 8 && droplets.length < 24) {
          droplets.push({
            x: e.clientX + (Math.random() - 0.5) * 6,
            y: e.clientY + (Math.random() - 0.5) * 6,
            vx: dx * 0.05 + (Math.random() - 0.5) * 0.5,
            vy: dy * 0.05 + Math.random() * 0.45,
            radius: 1.2 + Math.random() * 1.8,
            life: 1,
          })
        }
      }
      lastX = e.clientX
      lastY = e.clientY
    }

    const handleDown = (e: PointerEvent) => {
      ripples.push({ x: e.clientX, y: e.clientY, radius: 4, alpha: 0.45 })
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      // 1. Draw flowing tapered water stream ribbon
      if (points.length > 2) {
        for (let i = 1; i < points.length; i++) {
          const p0 = points[i - 1]
          const p1 = points[i]
          const t = i / points.length
          const alpha = Math.min(p0.life, p1.life) * 0.34 * t

          ctx.beginPath()
          ctx.moveTo(p0.x, p0.y)
          ctx.lineTo(p1.x, p1.y)
          ctx.strokeStyle = `rgba(63, 169, 245, ${alpha.toFixed(3)})`
          ctx.lineWidth = 1.5 + t * 5.5
          ctx.lineCap = 'round'
          ctx.stroke()

          // Inner bright specular water highlight
          ctx.beginPath()
          ctx.moveTo(p0.x, p0.y)
          ctx.lineTo(p1.x, p1.y)
          ctx.strokeStyle = `rgba(255, 255, 255, ${(alpha * 0.7).toFixed(3)})`
          ctx.lineWidth = 0.8 + t * 1.8
          ctx.lineCap = 'round'
          ctx.stroke()
        }
      }

      // Age and drift trail points gently like fluid
      for (let i = points.length - 1; i >= 0; i--) {
        points[i].x += points[i].vx * 0.35
        points[i].y += points[i].vy * 0.35 + 0.12
        points[i].life -= 0.048
        if (points[i].life <= 0) {
          points.splice(i, 1)
        }
      }

      // 2. Micro water droplets
      for (let i = droplets.length - 1; i >= 0; i--) {
        const d = droplets[i]
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(63, 169, 245, ${(d.life * 0.42).toFixed(3)})`
        ctx.fill()
        d.x += d.vx
        d.y += d.vy
        d.life -= 0.035
        if (d.life <= 0) droplets.splice(i, 1)
      }

      // 3. Delicate click water ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i]
        ctx.beginPath()
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(63, 169, 245, ${r.alpha.toFixed(3)})`
        ctx.lineWidth = 1.5
        ctx.stroke()
        r.radius += 2.2
        r.alpha -= 0.016
        if (r.alpha <= 0) ripples.splice(i, 1)
      }

      rafId = window.requestAnimationFrame(render)
    }

    window.addEventListener('resize', handleResize)
    window.addEventListener('pointermove', handleMove, { passive: true })
    window.addEventListener('pointerdown', handleDown, { passive: true })
    rafId = window.requestAnimationFrame(render)

    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('pointermove', handleMove)
      window.removeEventListener('pointerdown', handleDown)
      window.cancelAnimationFrame(rafId)
    }
  }, [enabled])

  if (!enabled) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50"
    />
  )
}

export default LiquidGlassEffect
