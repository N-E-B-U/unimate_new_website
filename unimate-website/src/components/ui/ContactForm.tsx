'use client'

import { useState } from 'react'
import { FloatingField } from './FloatingField'

type Status = 'idle' | 'submitting' | 'success' | 'error'

export function ContactForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('submitting')
    setError('')

    const form = e.currentTarget
    const val = (name: string) =>
      (form.elements.namedItem(name) as HTMLInputElement | HTMLTextAreaElement | null)?.value ?? ''

    const firstName = val('firstName').trim()
    const lastName = val('lastName').trim()
    const name = [firstName, lastName].filter(Boolean).join(' ')
    const phone = val('phone').trim()
    const email = val('email').trim()
    const message = val('message').trim()

    if (!name || !email || !message) {
      setError('Please fill in your name, email and message.')
      setStatus('error')
      return
    }

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, phone, email, message }),
      })
      if (res.ok) {
        setStatus('success')
        form.reset()
      } else {
        const data = await res.json().catch(() => ({}))
        setError(data.error ?? 'Something went wrong. Please try again.')
        setStatus('error')
      }
    } catch {
      setError('Network error. Please try again or email us directly.')
      setStatus('error')
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      data-reveal
      className="flex flex-col gap-5"
      style={{
        padding: 'clamp(24px,3vw,36px)',
        borderRadius: 26,
        border: '1px solid var(--border)',
        background: 'var(--surface)',
      }}
    >
      <div className="text-[15px] font-bold" style={{ color: 'var(--text)' }}>
        Name <span style={{ color: 'var(--pink)' }}>*</span>
      </div>
      <div className="grid gap-[14px]" style={{ gridTemplateColumns: '1fr 1fr' }}>
        <FloatingField name="firstName" label="First name" required autoComplete="given-name" />
        <FloatingField name="lastName"  label="Last name"             autoComplete="family-name" />
      </div>

      <FloatingField name="phone"   label="Phone" type="tel"   autoComplete="tel" />
      <FloatingField name="email"   label="Email" type="email" autoComplete="email" required />
      <FloatingField name="message" label="Comment or Message" required multiline rows={4} />

      {status === 'error' && (
        <div role="alert" className="text-[14px] font-semibold" style={{ color: 'var(--pink)' }}>
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        data-magnetic
        className="rounded-[14px] py-[16px] text-[16px] font-bold text-white disabled:cursor-not-allowed disabled:opacity-60"
        style={{ background: 'var(--grad)', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
      >
        {status === 'submitting' ? 'Sending…' : 'Submit'}
      </button>

      {status === 'success' && (
        <div
          role="alert"
          className="flex items-center gap-[10px] rounded-[14px] p-[16px] font-semibold"
          style={{
            background: 'color-mix(in oklab, var(--cyan) 18%, var(--solid))',
            border: '1px solid var(--border)',
            color: 'var(--text)',
          }}
        >
          <span
            className="grid place-items-center text-[15px] text-white"
            style={{ width: 26, height: 26, borderRadius: '50%', background: 'var(--grad)' }}
            aria-hidden="true"
          >
            ✓
          </span>
          Thanks! We&rsquo;ll be in touch soon.
        </div>
      )}
    </form>
  )
}
