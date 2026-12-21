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
    let phase = 0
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
          vx: dx * 0.1,
          vy: dy * 0.1,
          life: 1,
        })
        if (points.length > 34) points.shift()

        // Spawn refractive water-bend droplets when sweeping faster
        if (speed > 7 && droplets.length < 28) {
          droplets.push({
            x: e.clientX + (Math.random() - 0.5) * 14,
            y: e.clientY + (Math.random() - 0.5) * 14,
            vx: dx * 0.06 + (Math.random() - 0.5) * 0.9,
            vy: dy * 0.06 + (Math.random() - 0.3) * 0.7,
            radius: 1.8 + Math.random() * 2.8,
            life: 1,
          })
        }
      }
      lastX = e.clientX
      lastY = e.clientY
    }

    const handleDown = (e: PointerEvent) => {
      ripples.push({ x: e.clientX, y: e.clientY, radius: 5, alpha: 0.55 })
      ripples.push({ x: e.clientX, y: e.clientY, radius: 1, alpha: 0.35 })
    }

    const render = () => {
      phase += 0.11
      ctx.clearRect(0, 0, width, height)

      // 1. Draw flowing water-bending fluid ribbon (filled organic wave polygon + caustic highlight)
      if (points.length > 3) {
        const leftEdge: { x: number; y: number }[] = []
        const rightEdge: { x: number; y: number }[] = []
        const spine: { x: number; y: number; nx: number; ny: number; t: number; life: number }[] = []

        for (let i = 0; i < points.length; i++) {
          const p = points[i]
          const prev = points[Math.max(0, i - 1)]
          const next = points[Math.min(points.length - 1, i + 1)]
          const tx = next.x - prev.x
          const ty = next.y - prev.y
          const len = Math.hypot(tx, ty) || 1
          const nx = -ty / len
          const ny = tx / len

          const t = i / (points.length - 1)
          // Tapered water-stream envelope: swells smoothly toward the head, tapers to 0 at both ends
          const envelope = Math.sin(Math.pow(t, 0.78) * Math.PI)
          const waveRipple = 1 + Math.sin(phase - i * 0.45) * 0.18
          const halfWidth = envelope * 11.5 * waveRipple * p.life
          const sway = Math.sin(phase * 0.85 - i * 0.38) * 3.2 * (1 - t * 0.4)

          const cx = p.x + nx * sway
          const cy = p.y + ny * sway
          spine.push({ x: cx, y: cy, nx, ny, t, life: p.life })
          leftEdge.push({ x: cx + nx * halfWidth, y: cy + ny * halfWidth })
          rightEdge.push({ x: cx - nx * halfWidth, y: cy - ny * halfWidth })
        }

        const head = spine[spine.length - 1]
        const tail = spine[0]
        const grad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y)
        grad.addColorStop(0, 'rgba(56, 189, 248, 0.02)')
        grad.addColorStop(0.45, 'rgba(63, 169, 245, 0.24)')
        grad.addColorStop(0.8, 'rgba(186, 230, 253, 0.40)')
        grad.addColorStop(1, 'rgba(224, 242, 254, 0.48)')

        ctx.save()
        ctx.shadowColor = 'rgba(63, 169, 245, 0.32)'
        ctx.shadowBlur = 12
        ctx.beginPath()
        ctx.moveTo(leftEdge[0].x, leftEdge[0].y)
        for (let i = 1; i < leftEdge.length - 1; i++) {
          const xc = (leftEdge[i].x + leftEdge[i + 1].x) * 0.5
          const yc = (leftEdge[i].y + leftEdge[i + 1].y) * 0.5
          ctx.quadraticCurveTo(leftEdge[i].x, leftEdge[i].y, xc, yc)
        }
        for (let i = rightEdge.length - 1; i > 0; i--) {
          const xc = (rightEdge[i].x + rightEdge[i - 1].x) * 0.5
          const yc = (rightEdge[i].y + rightEdge[i - 1].y) * 0.5
          ctx.quadraticCurveTo(rightEdge[i].x, rightEdge[i].y, xc, yc)
        }
        ctx.closePath()
        ctx.fillStyle = grad
        ctx.fill()
        ctx.restore()

        // Swirling inner white caustic highlight thread (water-bending shimmer)
        ctx.beginPath()
        for (let i = 1; i < spine.length - 1; i++) {
          const s = spine[i]
          const offset = Math.cos(phase * 1.15 - i * 0.5) * 3.5 * s.t
          const hx = s.x + s.nx * offset
          const hy = s.y + s.ny * offset
          if (i === 1) ctx.moveTo(hx, hy)
          else ctx.lineTo(hx, hy)
        }
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.52)'
        ctx.lineWidth = 1.6
        ctx.lineCap = 'round'
        ctx.stroke()
      }

      // Age and drift trail points gently like fluid
      for (let i = points.length - 1; i >= 0; i--) {
        points[i].x += points[i].vx * 0.42
        points[i].y += points[i].vy * 0.42 + 0.14
        points[i].vx *= 0.96
        points[i].vy *= 0.96
        points[i].life -= 0.038
        if (points[i].life <= 0) {
          points.splice(i, 1)
        }
      }

      // 2. Refractive water droplets with top-left specular glint
      for (let i = droplets.length - 1; i >= 0; i--) {
        const d = droplets[i]
        const alpha = d.life * 0.5
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(125, 211, 252, ${alpha.toFixed(3)})`
        ctx.fill()
        ctx.strokeStyle = `rgba(255, 255, 255, ${(alpha * 0.75).toFixed(3)})`
        ctx.lineWidth = 0.75
        ctx.stroke()

        // Tiny white specular dot
        ctx.beginPath()
        ctx.arc(d.x - d.radius * 0.3, d.y - d.radius * 0.3, Math.max(0.6, d.radius * 0.28), 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255, 255, 255, ${(d.life * 0.85).toFixed(3)})`
        ctx.fill()

        d.x += d.vx
        d.y += d.vy
        d.vy += 0.03
        d.life -= 0.032
        if (d.life <= 0) droplets.splice(i, 1)
      }

      // 3. Concentric water ripples on click
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i]
        ctx.beginPath()
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(125, 211, 252, ${r.alpha.toFixed(3)})`
        ctx.lineWidth = 1.8
        ctx.stroke()
        r.radius += 2.4
        r.alpha -= 0.015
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
