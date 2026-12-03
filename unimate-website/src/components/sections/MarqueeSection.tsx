'use client'

import { useEffect, useRef } from 'react'

const ITEMS = ['Networking', 'Communities', 'Events', 'Projects', 'Study groups']

export function MarqueeSection() {
  const trackRef = useRef<HTMLDivElement>(null)
  const g1Ref = useRef<HTMLDivElement>(null)
  const g2Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const track = trackRef.current
    const g1 = g1Ref.current
    const g2 = g2Ref.current
    if (!track || !g1 || !g2) return

    const baseSet = g1.innerHTML

    const pxPerSec = () => (window.innerWidth <= 480 ? 22 : window.innerWidth <= 820 ? 24 : 26)

    const build = () => {
      const target = Math.max(2560, window.innerWidth) + 480
      g1.innerHTML = baseSet
      let guard = 0
      while (g1.scrollWidth < target && guard++ < 40) g1.insertAdjacentHTML('beforeend', baseSet)
      g2.innerHTML = g1.innerHTML
      g2.setAttribute('aria-hidden', 'true')
      const half = g1.scrollWidth
      track.style.setProperty('--marquee-duration', Math.max(8, half / pxPerSec()).toFixed(2) + 's')
    }

    build()
    const onResize = () => build()
    window.addEventListener('resize', onResize, { passive: true })

    let io: IntersectionObserver | null = null
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (ents) => ents.forEach((en) => track.setAttribute('data-offscreen', en.isIntersecting ? '0' : '1')),
        { threshold: 0 }
      )
      io.observe(track)
    }

    return () => {
      window.removeEventListener('resize', onResize)
      io?.disconnect()
    }
  }, [])

  return (
    <div
      data-marquee-wrap
      tabIndex={0}
      aria-label="Unimate highlights"
      className="overflow-hidden whitespace-nowrap py-[18px]"
      style={{ borderBlock: '1px solid var(--border)', background: 'var(--surface)' }}
    >
      <div ref={trackRef} data-marquee className="inline-flex gap-0" style={{ willChange: 'transform' }}>
        <div ref={g1Ref} data-mq-group>
          {ITEMS.map((t) => (
            <span key={`a-${t}`} className="mq-item">{t}</span>
          ))}
        </div>
        <div ref={g2Ref} data-mq-group aria-hidden="true">
          {ITEMS.map((t) => (
            <span key={`b-${t}`} className="mq-item">{t}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
