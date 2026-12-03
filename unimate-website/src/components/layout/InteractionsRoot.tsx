'use client'

import { useEffect } from 'react'

/**
 * Attaches the handoff's pointer effects:
 *   [data-magnetic]  → element translates toward the pointer, snaps back on leave
 *   [data-tilt]      → 3D perspective tilt on cards, with [data-fx] child pushed on Z
 *   [data-why]       → lift + brighten border/surface on pointer enter
 *
 * All effects are no-ops on touch devices (pointer: coarse) and under
 * prefers-reduced-motion. Elements are tagged with a WeakSet-style guard so
 * re-scans (after route transitions) don't double-bind.
 */
export function InteractionsRoot() {
  useEffect(() => {
    const noFine = window.matchMedia('(pointer: coarse)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (noFine || reduced) return

    const bound = new WeakSet<HTMLElement>()

    // ─── Magnetic ──────────────────────────────────────────────
    const bindMagnetic = (el: HTMLElement) => {
      if (bound.has(el)) return
      bound.add(el)
      el.style.transition = 'transform .25s cubic-bezier(.2,.8,.2,1)'
      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect()
        const x = (e.clientX - r.left - r.width / 2) * 0.3
        const y = (e.clientY - r.top - r.height / 2) * 0.35
        el.style.transform = `translate(${x}px, ${y}px)`
      }
      const onLeave = () => { el.style.transform = 'translate(0, 0)' }
      el.addEventListener('pointermove', onMove)
      el.addEventListener('pointerleave', onLeave)
    }

    // ─── Tilt ──────────────────────────────────────────────────
    const bindTilt = (el: HTMLElement) => {
      if (bound.has(el)) return
      bound.add(el)
      el.style.transition = 'transform .3s cubic-bezier(.2,.8,.2,1), box-shadow .3s'
      el.style.transformStyle = 'preserve-3d'
      const fx = el.querySelector('[data-fx]') as HTMLElement | null
      if (fx) fx.style.transition = 'transform .3s cubic-bezier(.2,.8,.2,1)'
      const prevBorder = el.style.borderColor
      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect()
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -8
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 8
        el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-5px)`
        el.style.boxShadow = '0 30px 60px -24px rgba(0,0,0,.5)'
        if (fx) fx.style.transform = 'translateZ(34px) scale(1.06)'
      }
      const onLeave = () => {
        el.style.transform = 'perspective(900px) rotateX(0) rotateY(0)'
        el.style.boxShadow = 'none'
        el.style.borderColor = prevBorder
        if (fx) fx.style.transform = 'none'
      }
      el.addEventListener('pointermove', onMove)
      el.addEventListener('pointerleave', onLeave)
    }

    // ─── Why (lift + brighten) ─────────────────────────────────
    const bindWhy = (el: HTMLElement) => {
      if (bound.has(el)) return
      bound.add(el)
      // Capture base styles so we can restore cleanly.
      const baseTransform = el.style.transform
      const baseBorder = el.style.borderColor
      const baseBackground = el.style.background
      el.style.transition =
        'transform .4s cubic-bezier(.2,.8,.2,1), border-color .3s, background .3s'
      const onEnter = () => {
        el.style.transform = baseTransform ? baseTransform + ' translateY(-6px)' : 'translateY(-6px)'
        el.style.borderColor = 'color-mix(in oklab, var(--pink) 50%, var(--border))'
        el.style.background = 'var(--surface2)'
      }
      const onLeave = () => {
        el.style.transform = baseTransform
        el.style.borderColor = baseBorder
        el.style.background = baseBackground
      }
      el.addEventListener('pointerenter', onEnter)
      el.addEventListener('pointerleave', onLeave)
    }

    const scan = () => {
      document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach(bindMagnetic)
      document.querySelectorAll<HTMLElement>('[data-tilt]').forEach(bindTilt)
      document.querySelectorAll<HTMLElement>('[data-why]').forEach(bindWhy)
    }

    // Defer first scan + observer start until the browser is idle so we don't
    // compete with LCP / hydration.
    type IdleFn = (cb: () => void, opts?: { timeout?: number }) => number
    const win = window as unknown as { requestIdleCallback?: IdleFn }
    let mo: MutationObserver | null = null
    const start = () => {
      scan()
      let scanTO: ReturnType<typeof setTimeout> | null = null
      mo = new MutationObserver(() => {
        if (scanTO) return
        scanTO = setTimeout(() => { scanTO = null; scan() }, 150)
      })
      mo.observe(document.body, { childList: true, subtree: true })
    }
    if (typeof win.requestIdleCallback === 'function') win.requestIdleCallback(start, { timeout: 2500 })
    else setTimeout(start, 400)

    return () => { mo?.disconnect() }
  }, [])

  return null
}
