'use client'

import Link from 'next/link'
import { useEffect, useRef } from 'react'

const HEADLINE_LINE_1 = ['The', 'platform', 'where', 'students']
const HEADLINE_LINE_2 = ['meet', 'opportunities']

export function HeroSection() {
  const phoneRef = useRef<HTMLDivElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const touch =
      window.matchMedia('(pointer: coarse)').matches ||
      window.matchMedia('(max-width: 768px)').matches
    if (reduced || touch) return

    const phone = phoneRef.current
    const wrap = wrapRef.current
    if (!phone || !wrap) return

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    let raf = 0

    const loop = () => {
      const r = wrap.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      const dx = (mouse.x - cx) / r.width
      const dy = (mouse.y - cy) / r.height
      const ry = Math.max(-1, Math.min(1, dx)) * 16
      const rx = Math.max(-1, Math.min(1, dy)) * -14
      phone.style.transform = `rotateY(${ry}deg) rotateX(${rx}deg)`
      raf = requestAnimationFrame(loop)
    }

    const onMove = (e: PointerEvent) => { mouse.x = e.clientX; mouse.y = e.clientY }
    window.addEventListener('pointermove', onMove, { passive: true })
    phone.style.transition = 'transform .15s ease-out'
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <header
      className="relative overflow-hidden"
      style={{ padding: 'clamp(40px,7vw,90px) clamp(18px,5vw,56px) clamp(60px,8vw,110px)' }}
    >
      <div className="relative z-[2] mx-auto grid max-w-[1280px] items-center gap-[clamp(30px,5vw,60px)] md:grid-cols-[minmax(0,1fr)_minmax(0,.95fr)]">
        <div>
          {/* Eyebrow pill */}
          <div
            className="mb-[26px] inline-flex items-center gap-[9px] rounded-full px-[15px] py-[8px] text-[13.5px] font-semibold"
            style={{
              border: '1px solid var(--border)',
              background: 'var(--surface)',
              letterSpacing: '.01em',
              color: 'var(--text)',
            }}
          >
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ background: 'var(--cyan)', boxShadow: '0 0 12px var(--cyan)' }}
            />
            For students, by students
          </div>

          {/* Headline */}
          <h1
            className="m-0 mb-6"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              lineHeight: '.95',
              letterSpacing: '-.045em',
              fontSize: 'clamp(44px,7.2vw,96px)',
            }}
          >
            {HEADLINE_LINE_1.map((w, i) => (
              <Word key={`a-${i}`} delay={0.05 + i * 0.08}>{w}</Word>
            ))}
            <br />
            {HEADLINE_LINE_2.map((w, i) => (
              <Word key={`b-${i}`} delay={0.37 + i * 0.08} gradient>{w}</Word>
            ))}
          </h1>

          {/* Subcopy */}
          <p
            className="m-0 mb-[34px] max-w-[480px]"
            style={{
              fontSize: 'clamp(17px,1.5vw,21px)',
              lineHeight: '1.5',
              color: 'var(--muted)',
              opacity: 0,
              animation: 'wordUp .7s ease .6s forwards',
            }}
          >
            Discover friends and communities based on your interests and hobbies.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-wrap gap-[14px]"
            style={{ opacity: 0, animation: 'wordUp .7s ease .72s forwards' }}
          >
            <Link
              href="/join-us"
              data-magnetic
              className="inline-flex items-center gap-[9px] rounded-[15px] px-[30px] py-[16px] text-[17px] font-bold text-white"
              style={{
                background: 'var(--grad)',
                boxShadow: '0 18px 44px -12px color-mix(in oklab, var(--pink) 65%, transparent)',
              }}
            >
              Join Unimate <span className="text-[19px]">→</span>
            </Link>
            <a
              href="#how"
              data-magnetic
              className="inline-flex items-center gap-[9px] rounded-[15px] px-[28px] py-[16px] text-[17px] font-semibold"
              style={{
                border: '1px solid var(--border)',
                background: 'var(--surface)',
                color: 'var(--text)',
              }}
            >
              See how it works
            </a>
          </div>
        </div>

        {/* 3D phone */}
        <div ref={wrapRef} className="flex justify-center" style={{ perspective: '1400px' }}>
          <div
            ref={phoneRef}
            className="relative"
            style={{
              transformStyle: 'preserve-3d',
              animation: 'floatY 6s ease-in-out infinite',
              willChange: 'transform',
            }}
          >
            <picture>
              <source
                type="image/avif"
                srcSet="/images/hero-phones-2-720.avif 720w, /images/hero-phones-2-1240.avif 1240w"
                sizes="(max-width: 768px) 92vw, (max-width: 1280px) 48vw, 620px"
              />
              <source
                type="image/webp"
                srcSet="/images/hero-phones-2-720.webp 720w, /images/hero-phones-2-1240.webp 1240w"
                sizes="(max-width: 768px) 92vw, (max-width: 1280px) 48vw, 620px"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/hero-phones-2.png"
                alt="Unimate app preview: Create Your Student Account and Welcome back screens"
                width={1240}
                height={1126}
                fetchPriority="high"
                decoding="async"
                className="block h-auto w-full max-w-[620px] object-contain"
                style={{
                  aspectRatio: '1493 / 1356',
                  filter:
                    'drop-shadow(0 46px 90px rgba(0,0,0,.5)) drop-shadow(0 0 70px color-mix(in oklab, var(--violet) 38%, transparent))',
                }}
              />
            </picture>
          </div>
        </div>
      </div>

      {/* App download row */}
      <div
        data-reveal
        className="relative z-[2] mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-[24px] rounded-[26px] px-[clamp(22px,3vw,40px)] py-[26px]"
        style={{
          marginTop: 'clamp(50px,7vw,90px)',
          border: '1px solid var(--border)',
          background: 'var(--surface)',
          backdropFilter: 'blur(12px)',
        }}
      >
        <div>
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              fontSize: 'clamp(22px,2.4vw,30px)',
              letterSpacing: '-.03em',
            }}
          >
            Download the app
          </div>
          <div className="mt-1 text-[15px]" style={{ color: 'var(--muted)' }}>
            Available on iOS and Android · Notify me when it&rsquo;s live
          </div>
        </div>
        <div className="flex flex-wrap gap-[13px]">
          <StoreBadge store="App Store" sub="Download on the" icon="⁠" />
          <StoreBadge store="Google Play" sub="Get it on" icon="▶" />
        </div>
      </div>
    </header>
  )
}

function Word({ children, delay, gradient }: { children: string; delay: number; gradient?: boolean }) {
  const span: React.CSSProperties = {
    display: 'inline-block',
    transform: 'translateY(105%)',
    opacity: 0,
    paddingRight: '.08em',
    animation: `wordUp .8s cubic-bezier(.2,.8,.2,1) ${delay}s forwards${gradient ? ', gradShift 4s linear infinite alternate' : ''}`,
    ...(gradient
      ? {
          background: 'var(--grad)',
          backgroundSize: '200% auto',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          paddingBottom: '.06em',
        }
      : {}),
  }
  return (
    <span data-word style={{ display: 'inline-block', overflow: 'hidden', verticalAlign: 'top' }}>
      <span style={span}>{children}</span>
    </span>
  )
}

function StoreBadge({ store, sub, icon }: { store: string; sub: string; icon: string }) {
  return (
    <div
      data-magnetic
      className="relative flex cursor-pointer items-center gap-[11px] rounded-[15px] px-[20px] py-[13px]"
      style={{
        background: 'var(--surface2)',
        border: '1px solid var(--border)',
      }}
    >
      <span className="text-[22px]" aria-hidden="true">{icon}</span>
      <div className="leading-[1.15]">
        <div className="text-[10.5px]" style={{ color: 'var(--muted)' }}>{sub}</div>
        <div className="text-[16px] font-bold">{store}</div>
      </div>
      <span
        data-soon
        className="absolute -right-[9px] -top-[9px] rounded-full px-[9px] py-[3px] text-[10.5px] font-bold"
        style={{ background: 'var(--yellow)', color: '#180d31' }}
      >
        Soon
      </span>
    </div>
  )
}
