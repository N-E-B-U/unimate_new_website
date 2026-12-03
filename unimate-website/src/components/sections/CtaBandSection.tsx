'use client'

import Link from 'next/link'
import { useState } from 'react'

export function CtaBandSection() {
  const [notified, setNotified] = useState(false)

  return (
    <section
      className="relative mx-auto overflow-hidden text-center"
      style={{
        maxWidth: 1280,
        margin: 'clamp(30px,5vw,60px) auto',
        padding: 'clamp(50px,8vw,110px) clamp(24px,5vw,70px)',
        borderRadius: 'clamp(28px,4vw,46px)',
        border: '1px solid var(--border)',
        background:
          'radial-gradient(120% 140% at 50% 0%, color-mix(in oklab,var(--violet) 32%, transparent), transparent 60%), var(--solid)',
      }}
    >
      <div data-reveal className="relative z-[2] mx-auto max-w-[860px]">
        <h2
          className="m-0 mb-[22px]"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 'clamp(44px,8vw,110px)',
            letterSpacing: '-.05em',
            lineHeight: '.92',
          }}
        >
          Your campus is{' '}
          <span
            style={{
              background: 'var(--grad)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              animation: 'gradShift 4s linear infinite alternate',
            }}
          >
            waiting.
          </span>
        </h2>
        <p
          className="mx-auto mb-[34px] max-w-[520px]"
          style={{ fontSize: 'clamp(17px,1.7vw,22px)', color: 'var(--muted)' }}
        >
          Join the students already building their campus life on Unimate.
        </p>
        <div className="mb-[30px] flex flex-wrap justify-center gap-[13px]">
          <Link
            href="/join-us"
            data-magnetic
            className="rounded-[16px] px-[36px] py-[17px] text-[18px] font-bold text-white"
            style={{
              background: 'var(--grad)',
              boxShadow: '0 20px 50px -14px color-mix(in oklab,var(--pink) 70%, transparent)',
            }}
          >
            Join Unimate
          </Link>
          <StoreBadge store="App Store" sub="Download on the" />
          <StoreBadge store="Google Play" sub="Get it on" icon="▶" />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            setNotified(true)
          }}
          className="mx-auto flex max-w-[460px] flex-wrap justify-center gap-[10px]"
        >
          <input
            type="email"
            required
            aria-label="Email"
            placeholder="you@uni.edu.ge"
            className="min-w-[210px] flex-1 rounded-[14px] px-[18px] py-[15px] text-[15px] outline-none"
            style={{
              border: '1px solid var(--border)',
              background: 'var(--surface)',
              color: 'var(--text)',
              fontFamily: 'inherit',
            }}
          />
          <button
            type="submit"
            data-magnetic
            className="rounded-[14px] px-[26px] py-[15px] text-[15px] font-bold"
            style={{
              border: '1px solid var(--border)',
              background: 'var(--surface2)',
              color: 'var(--text)',
              fontFamily: 'inherit',
              cursor: 'pointer',
            }}
          >
            {notified ? "You're on the list ✓" : 'Notify me'}
          </button>
        </form>
      </div>
    </section>
  )
}

function StoreBadge({ store, sub, icon }: { store: string; sub: string; icon?: string }) {
  return (
    <div
      data-magnetic
      className="relative flex cursor-pointer items-center gap-[10px] rounded-[16px] px-[24px] py-[16px]"
      style={{ background: 'var(--surface2)', border: '1px solid var(--border)' }}
    >
      {icon && <span className="text-[20px]" aria-hidden="true">{icon}</span>}
      <div className="text-left leading-[1.1]">
        <div className="text-[10.5px]" style={{ color: 'var(--muted)' }}>{sub}</div>
        <div className="text-[15px] font-bold">{store}</div>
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
