'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

type Step = { title: string; body: string; src: string; alt: string }

const STEPS: Step[] = [
  {
    title: 'Sign Up',
    body: 'Register with your university email and verify your student status.',
    src: '/images/step-1.png',
    alt: 'Step 1: Sign Up',
  },
  {
    title: 'Set Your Profile',
    body: 'Set up your profile with your interests and what you’re looking for.',
    src: '/images/step-2.png',
    alt: 'Step 2: Set Your Profile',
  },
  {
    title: 'Explore',
    body: 'Explore communities, join activities, and discover events.',
    src: '/images/step-3.png',
    alt: 'Step 3: Explore',
  },
  {
    title: 'Connect',
    body: 'Collaborate with students, level up, and grow together.',
    src: '/images/step-4.png',
    alt: 'Step 4: Connect',
  },
]

const N = STEPS.length
const PIN_OFFSET = 24
const HEAD_FALLBACK = 79
const CLICK_GUARD_MS = 650

export function FourStepsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const pinRef = useRef<HTMLDivElement>(null)
  const colRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const progFillRef = useRef<HTMLSpanElement>(null)
  const liveRef = useRef<HTMLSpanElement>(null)
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([])

  const [active, setActive] = useState(0)
  const activeRef = useRef(0)
  const [fallback, setFallback] = useState(false)
  const fallbackRef = useRef(false)
  const reducedRef = useRef(false)
  const progScrollRef = useRef(false)
  const progTORef = useRef<ReturnType<typeof setTimeout> | null>(null)
  // Exposed so onClick/onKeyDown can call the effect-scoped activator.
  const activateRef = useRef<(i: number, focus: boolean) => void>(() => {})

  useEffect(() => { activeRef.current = active }, [active])
  useEffect(() => { fallbackRef.current = fallback }, [fallback])

  useEffect(() => {
    reducedRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const nav = document.querySelector('header')
    const headH = () => {
      const h = nav ? (nav as HTMLElement).offsetHeight : 0
      return h > 0 ? h : HEAD_FALLBACK
    }
    const pinTop = () => headH() + PIN_OFFSET
    const setHeadVar = () => document.documentElement.style.setProperty('--head', headH() + 'px')

    const isFallbackNow = () =>
      reducedRef.current ||
      window.matchMedia('(max-width:768px)').matches ||
      !trackRef.current ||
      !pinRef.current

    const progress = () => {
      const track = trackRef.current
      const pin = pinRef.current
      if (!track || !pin) return 0
      const dist = track.offsetHeight - pin.offsetHeight
      if (dist <= 0) return 0
      const top = track.getBoundingClientRect().top
      return Math.min(1, Math.max(0, (pinTop() - top) / dist))
    }

    const scrollToStep = (i: number) => {
      const track = trackRef.current
      const pin = pinRef.current
      if (!track || !pin) return
      const dist = track.offsetHeight - pin.offsetHeight
      const target = (i + 0.5) / N
      const docTop = track.getBoundingClientRect().top + window.scrollY
      const y = docTop - pinTop() + target * dist
      window.scrollTo({ top: Math.round(y), behavior: reducedRef.current ? 'auto' : 'smooth' })
    }

    const commit = (i: number) => {
      if (i === activeRef.current) return
      activeRef.current = i
      setActive(i)
      if (liveRef.current) liveRef.current.textContent = STEPS[i].alt || STEPS[i].title
      if (panelRef.current) panelRef.current.setAttribute('aria-labelledby', 'step-tab-' + i)
    }

    const activate = (i: number, focus: boolean) => {
      if (isFallbackNow()) {
        commit(i)
        if (focus) stepRefs.current[i]?.focus()
        const panel = panelRef.current
        if (!panel) return
        const r = panel.getBoundingClientRect()
        if (r.bottom < 40 || r.top > window.innerHeight - 40) {
          window.scrollTo({ top: window.scrollY + r.top - pinTop(), behavior: reducedRef.current ? 'auto' : 'smooth' })
        }
        return
      }
      if (i === activeRef.current) { if (focus) stepRefs.current[i]?.focus(); return }
      commit(i)
      if (focus) stepRefs.current[i]?.focus()
      progScrollRef.current = true
      if (progTORef.current) clearTimeout(progTORef.current)
      scrollToStep(i)
      progTORef.current = setTimeout(() => { progScrollRef.current = false }, CLICK_GUARD_MS)
    }
    activateRef.current = activate

    const releaseGuard = () => {
      if (progScrollRef.current) {
        progScrollRef.current = false
        if (progTORef.current) clearTimeout(progTORef.current)
      }
    }
    window.addEventListener('scrollend', releaseGuard)
    window.addEventListener('wheel', releaseGuard, { passive: true })
    window.addEventListener('touchstart', releaseGuard, { passive: true })

    // rAF scroll-spy
    let running = false
    let raf = 0
    let lastP = -1
    const update = () => {
      if (isFallbackNow() || progScrollRef.current) return
      const p = progress()
      if (Math.abs(p - lastP) < 0.0004) return
      lastP = p
      const band = 1 / N
      const hy = band * 0.18
      let idx = activeRef.current < 0 ? Math.floor(p * N) : activeRef.current
      if (p < idx * band - hy || p > (idx + 1) * band + hy) idx = Math.floor(p * N)
      idx = Math.min(N - 1, Math.max(0, idx))
      if (idx !== activeRef.current) commit(idx)
      if (progFillRef.current) progFillRef.current.style.transform = 'scaleY(' + p.toFixed(4) + ')'
    }
    const frame = () => { if (!running) return; update(); raf = requestAnimationFrame(frame) }
    const startLoop = () => { if (!running && !isFallbackNow()) { running = true; raf = requestAnimationFrame(frame) } }
    const stopLoop = () => { running = false; cancelAnimationFrame(raf) }

    let io: IntersectionObserver | null = null
    if ('IntersectionObserver' in window && trackRef.current) {
      io = new IntersectionObserver(
        (ents) => ents.forEach((en) => {
          if (en.isIntersecting) { applyMode(); startLoop() } else stopLoop()
        }),
        { threshold: 0 }
      )
      io.observe(trackRef.current)
    }

    const applyMode = () => {
      setHeadVar()
      const fb = isFallbackNow()
      fallbackRef.current = fb
      setFallback(fb)
      const section = sectionRef.current
      const track = trackRef.current
      const pin = pinRef.current
      const col = colRef.current
      if (section) {
        if (fb) section.setAttribute('data-steps-fallback', '')
        else section.removeAttribute('data-steps-fallback')
      }
      if (track) track.style.height = fb ? 'auto' : '400vh'
      if (pin) {
        pin.style.position = fb ? 'static' : 'sticky'
        pin.style.height = fb ? 'auto' : 'calc(100svh - var(--head,72px) - 32px)'
      }
      if (col) col.style.display = fb ? 'none' : 'flex'
      if (fb) stopLoop()
      else { lastP = -1; startLoop(); update() }
    }

    const onResize = () => applyMode()
    window.addEventListener('resize', onResize, { passive: true })

    setHeadVar()
    applyMode()
    const reinit = () => { setHeadVar(); applyMode() }
    let ro: ResizeObserver | null = null
    if ('ResizeObserver' in window) {
      ro = new ResizeObserver(() => reinit())
      ro.observe(document.documentElement)
      if (nav) ro.observe(nav as Element)
    }
    requestAnimationFrame(() => requestAnimationFrame(reinit))
    window.addEventListener('load', reinit)
    document.fonts?.ready?.then(reinit).catch(() => {})
    const t1 = setTimeout(reinit, 150)
    const t2 = setTimeout(reinit, 600)

    return () => {
      stopLoop()
      io?.disconnect()
      ro?.disconnect()
      window.removeEventListener('resize', onResize)
      window.removeEventListener('load', reinit)
      window.removeEventListener('scrollend', releaseGuard)
      window.removeEventListener('wheel', releaseGuard)
      window.removeEventListener('touchstart', releaseGuard)
      clearTimeout(t1); clearTimeout(t2)
      if (progTORef.current) clearTimeout(progTORef.current)
    }
  }, [])

  const onCardKeyDown = (i: number) => (e: React.KeyboardEvent<HTMLButtonElement>) => {
    const k = e.key
    if (k === 'Enter' || k === ' ' || k === 'Spacebar') { e.preventDefault(); activateRef.current(i, false) }
    else if (k === 'ArrowDown' || k === 'ArrowRight') { e.preventDefault(); activateRef.current((i + 1) % N, true) }
    else if (k === 'ArrowUp' || k === 'ArrowLeft') { e.preventDefault(); activateRef.current((i - 1 + N) % N, true) }
    else if (k === 'Home') { e.preventDefault(); activateRef.current(0, true) }
    else if (k === 'End') { e.preventDefault(); activateRef.current(N - 1, true) }
  }

  return (
    <section
      id="how"
      ref={sectionRef}
      className="relative mx-auto"
      style={{
        maxWidth: 1280,
        margin: 'clamp(40px,6vw,90px) auto',
        padding: '0 clamp(18px,5vw,56px)',
        scrollMarginTop: 'calc(var(--head,72px) + 24px)',
      }}
    >
      <div data-reveal className="mb-[clamp(24px,4vw,48px)] text-center">
        <div
          className="mb-3 text-[14px] font-bold uppercase"
          style={{ letterSpacing: '.14em', color: 'var(--accent2)' }}
        >
          How Unimate works
        </div>
        <h2
          className="m-0"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 'clamp(34px,5.5vw,68px)',
            letterSpacing: '-.04em',
            lineHeight: 1,
          }}
        >
          Four steps to your people
        </h2>
      </div>

      <div ref={trackRef} className="relative" style={{ height: '400vh' }}>
        <div
          ref={pinRef}
          className="flex items-center"
          style={{
            position: 'sticky',
            top: 'calc(var(--head,72px) + 16px)',
            height: 'calc(100svh - var(--head,72px) - 32px)',
          }}
        >
          <div
            className="grid w-full items-center gap-[clamp(30px,5vw,80px)]"
            style={{ gridTemplateColumns: 'minmax(0,.9fr) minmax(0,1.1fr)' }}
          >
            {/* Phone column (hidden in fallback) */}
            <div ref={colRef} className="flex items-center justify-center">
              <div style={{ perspective: '1200px' }}>
                <div
                  ref={panelRef}
                  role="tabpanel"
                  id="step-panel"
                  aria-live="polite"
                  aria-labelledby={`step-tab-${active}`}
                  className="relative"
                  style={{
                    height: 'min(72svh, 700px)',
                    width: 'auto',
                    maxWidth: '42vw',
                    aspectRatio: '874 / 1799',
                    filter:
                      'drop-shadow(0 40px 80px rgba(0,0,0,.45)) drop-shadow(0 0 60px color-mix(in oklab, var(--violet) 32%, transparent))',
                  }}
                >
                  {STEPS.map((s, i) => {
                    const on = i === active
                    const style: React.CSSProperties = {
                      opacity: on ? 1 : 0,
                      visibility: on ? 'visible' : 'hidden',
                      zIndex: on ? 2 : 1,
                      transition: on
                        ? 'opacity .26s ease, transform .26s ease'
                        : 'opacity .15s ease, transform .15s ease, visibility 0s linear .15s',
                      transform: on ? 'translateY(0) scale(1)' : 'translateY(0) scale(1.03)',
                      backfaceVisibility: 'hidden',
                      willChange: 'opacity, transform',
                    }
                    // Use <picture> so mobile (<= 768px) browsers never request these full-size
                    // step PNGs — only the per-card fallback thumbnails below are loaded.
                    return (
                      <picture key={s.src} className="absolute inset-0 block h-full w-full">
                        <source media="(min-width: 769px)" srcSet={s.src} />
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          alt={s.alt}
                          width={700}
                          height={1438}
                          loading={i === 0 ? 'eager' : 'lazy'}
                          decoding="async"
                          fetchPriority={i === 0 ? 'high' : 'low'}
                          className="absolute inset-0 h-full w-full object-contain"
                          style={style}
                          src={
                            // 1×1 transparent GIF: zero-byte fallback when the <source> doesn't match.
                            'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw=='
                          }
                        />
                      </picture>
                    )
                  })}
                  <span
                    ref={liveRef}
                    className="pointer-events-none absolute"
                    style={{ width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap' }}
                  />
                </div>
              </div>
            </div>

            {/* Cards */}
            <div
              role="tablist"
              aria-orientation="vertical"
              aria-label="Four steps to your people"
              className="relative flex flex-col gap-[clamp(14px,2vw,22px)]"
            >
              {STEPS.map((s, i) => {
                const on = i === active
                return (
                  <button
                    key={s.title}
                    ref={(el) => { stepRefs.current[i] = el }}
                    role="tab"
                    id={`step-tab-${i}`}
                    aria-controls="step-panel"
                    aria-selected={on}
                    tabIndex={on ? 0 : -1}
                    type="button"
                    onClick={() => activateRef.current(i, false)}
                    onKeyDown={onCardKeyDown(i)}
                    className="relative cursor-pointer overflow-hidden text-left"
                    style={{
                      padding: 'clamp(20px,2.6vw,30px)',
                      borderRadius: 24,
                      border: `1px solid ${on ? 'color-mix(in oklab, var(--pink) 55%, var(--border))' : 'var(--border)'}`,
                      background: on ? 'var(--surface2)' : 'var(--surface)',
                      opacity: fallback ? 1 : on ? 1 : 0.5,
                      transform: fallback ? 'none' : on ? 'scale(1)' : 'scale(.985)',
                      transition: 'background-color .2s ease, border-color .2s ease, transform .2s ease, opacity .2s ease',
                    }}
                  >
                    <div className="flex items-center gap-4">
                      <span
                        className="relative grid flex-none place-items-center"
                        style={{
                          width: 46,
                          height: 46,
                          borderRadius: 14,
                          background: 'var(--surface2)',
                          fontFamily: 'var(--font-display)',
                          fontWeight: 400,
                          fontSize: 22,
                        }}
                      >
                        <i
                          className="absolute inset-0"
                          style={{
                            borderRadius: 14,
                            background: 'var(--grad)',
                            opacity: on ? 1 : 0,
                            transition: 'opacity .2s ease',
                          }}
                        />
                        <span
                          className="relative z-[1]"
                          style={{ color: on ? '#fff' : 'var(--muted)', transition: 'color .2s ease' }}
                        >
                          {i + 1}
                        </span>
                      </span>
                      <h3
                        className="m-0"
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontWeight: 400,
                          fontSize: 'clamp(23px,2.6vw,32px)',
                          letterSpacing: '-.03em',
                        }}
                      >
                        {s.title}
                      </h3>
                    </div>
                    <div className="mt-3 min-h-[46px]">
                      <p
                        className="m-0 max-w-[440px]"
                        style={{ color: 'var(--muted)', fontSize: 'clamp(15px,1.3vw,18px)', lineHeight: 1.5 }}
                      >
                        {s.body}
                      </p>
                      {fallback && (
                        <Image
                          src={s.src}
                          alt={s.alt}
                          width={700}
                          height={1438}
                          loading="lazy"
                          sizes="(max-width: 768px) 240px, 240px"
                          className="mt-4 w-full max-w-[240px] rounded-[18px]"
                        />
                      )}
                    </div>
                  </button>
                )
              })}
              {/* Progress rail */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute"
                style={{
                  top: 0,
                  right: -10,
                  width: 3,
                  height: '100%',
                  borderRadius: 3,
                  background: 'var(--border)',
                  overflow: 'hidden',
                  display: fallback ? 'none' : 'block',
                }}
              >
                <span
                  ref={progFillRef}
                  className="block h-full w-full"
                  style={{
                    background: 'var(--grad)',
                    transform: 'scaleY(0)',
                    transformOrigin: 'top',
                    willChange: 'transform',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
