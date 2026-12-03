'use client'

import { useEffect, useRef } from 'react'
import { useGlobalReveal } from '@/lib/hooks'

/**
 * Fixed-position decorative layer: cursor-following glow plus a canvas
 * network of nodes and lines that react to the pointer. Pauses when the
 * page is hidden and when reduced motion is requested.
 */
export function GlobalBackground() {
  const glowRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useGlobalReveal()

  useEffect(() => {
    const canvas = canvasRef.current
    const glow = glowRef.current
    if (!canvas) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // Treat small viewports as "no interactive canvas" — handles Lighthouse mobile mode
    // (which doesn't always set pointer: coarse) as well as real touch devices.
    const touch =
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(max-width: 768px)').matches
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let W = 0, H = 0, dpr = 1
    let nodes: { x: number; y: number; vx: number; vy: number; r: number }[] = []
    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const glowPos = { x: mouse.x, y: mouse.y }
    let rafNet = 0
    let rafLoop = 0
    let paused = false

    const mobile = window.matchMedia('(max-width: 768px)').matches
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      const r = canvas.getBoundingClientRect()
      W = r.width
      H = r.height
      canvas.width = Math.max(1, Math.floor(W * dpr))
      canvas.height = Math.max(1, Math.floor(H * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      // Much sparser graph below 768px — the canvas is decorative only on touch.
      const maxN = mobile ? 24 : 72
      const minN = mobile ? 8 : 26
      const count = Math.min(maxN, Math.max(minN, Math.floor((W * H) / (mobile ? 36000 : 16000))))
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 1.2,
      }))
    }

    const readNetRGB = () => {
      const v = getComputedStyle(document.documentElement).getPropertyValue('--net').trim()
      return v || '255,255,255'
    }

    // Throttle to ~30fps on touch devices (no pointer interaction to drive).
    const minFrameMs = touch ? 33 : 0
    let lastDrawAt = 0

    const draw = (now?: number) => {
      if (paused) { rafNet = requestAnimationFrame(draw); return }
      const t = now ?? performance.now()
      if (minFrameMs && t - lastDrawAt < minFrameMs) {
        rafNet = requestAnimationFrame(draw)
        return
      }
      lastDrawAt = t
      ctx.clearRect(0, 0, W, H)
      const rgb = readNetRGB()
      const rect = canvas.getBoundingClientRect()
      const mx = mouse.x - rect.left
      const my = mouse.y - rect.top

      for (const n of nodes) {
        if (!reduced) {
          if (!touch) {
            const ddx = n.x - mx
            const ddy = n.y - my
            const dist = Math.hypot(ddx, ddy)
            if (dist < 150 && dist > 0.1) {
              const f = ((150 - dist) / 150) * 0.8
              n.x += (ddx / dist) * f
              n.y += (ddy / dist) * f
            }
          }
          n.x += n.vx
          n.y += n.vy
          if (n.x < 0 || n.x > W) n.vx *= -1
          if (n.y < 0 || n.y > H) n.vy *= -1
          n.x = Math.max(0, Math.min(W, n.x))
          n.y = Math.max(0, Math.min(H, n.y))
        }
      }

      ctx.lineWidth = 1
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j]
          const d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < 130) {
            ctx.strokeStyle = `rgba(${rgb},${((1 - d / 130) * 0.28).toFixed(3)})`
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
      }
      ctx.fillStyle = `rgba(${rgb},0.75)`
      for (const n of nodes) {
        ctx.beginPath()
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
        ctx.fill()
      }
      rafNet = requestAnimationFrame(draw)
    }

    const loop = () => {
      if (!reduced && glow) {
        glowPos.x += (mouse.x - glowPos.x) * 0.12
        glowPos.y += (mouse.y - glowPos.y) * 0.12
        glow.style.transform = `translate(${glowPos.x}px, ${glowPos.y}px)`
      }
      rafLoop = requestAnimationFrame(loop)
    }

    const onMove = (e: PointerEvent) => { mouse.x = e.clientX; mouse.y = e.clientY }
    const onVisibility = () => { paused = document.hidden }

    resize()
    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)

    // Defer canvas startup until the browser is idle so it never blocks LCP/TBT.
    const schedule = (cb: () => void) => {
      type IdleFn = (cb: () => void, opts?: { timeout?: number }) => number
      const win = window as unknown as { requestIdleCallback?: IdleFn }
      if (typeof win.requestIdleCallback === 'function') win.requestIdleCallback(cb, { timeout: 2000 })
      else setTimeout(cb, 300)
    }

    schedule(() => {
      if (reduced || touch) {
        // Touch devices get a static background: one paint, no further work.
        draw()
        cancelAnimationFrame(rafNet)
        rafNet = 0
        if (glow) glow.style.display = 'none'
      } else {
        rafNet = requestAnimationFrame(draw)
        rafLoop = requestAnimationFrame(loop)
      }
    })

    return () => {
      cancelAnimationFrame(rafNet)
      cancelAnimationFrame(rafLoop)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      />
      <div
        ref={glowRef}
        data-glow
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[60] h-[520px] w-[520px] rounded-full"
        style={{
          margin: '-260px 0 0 -260px',
          background: 'radial-gradient(circle, color-mix(in oklab, var(--cyan) 30%, transparent) 0%, transparent 70%)',
          filter: 'blur(30px)',
          opacity: 0.5,
          mixBlendMode: 'screen',
          willChange: 'transform',
        }}
      />
    </>
  )
}
