'use client'

import { useEffect, useState } from 'react'

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setReduced(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])
  return reduced
}

/**
 * Attaches an IntersectionObserver that adds `is-revealed` to every
 * [data-reveal] element the first time it enters the viewport.
 * One global observer — call once near the app root.
 */
export function useGlobalReveal() {
  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-revealed'))
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (en.isIntersecting) {
            en.target.classList.add('is-revealed')
            io.unobserve(en.target)
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    )

    const observeAll = () => {
      document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-revealed)').forEach((el) => io.observe(el))
    }

    observeAll()
    // Debounced re-scan when new nodes appear (route change, dynamic content).
    let scanTO: ReturnType<typeof setTimeout> | null = null
    let mo: MutationObserver | null = null
    type IdleFn = (cb: () => void, opts?: { timeout?: number }) => number
    const win = window as unknown as { requestIdleCallback?: IdleFn }
    const startObserver = () => {
      mo = new MutationObserver(() => {
        if (scanTO) return
        scanTO = setTimeout(() => { scanTO = null; observeAll() }, 150)
      })
      mo.observe(document.body, { childList: true, subtree: true })
    }
    if (typeof win.requestIdleCallback === 'function') win.requestIdleCallback(startObserver, { timeout: 2000 })
    else setTimeout(startObserver, 300)

    return () => {
      io.disconnect()
      mo?.disconnect()
    }
  }, [])
}
