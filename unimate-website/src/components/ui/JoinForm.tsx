'use client'

import { useState } from 'react'
import { FloatingField } from './FloatingField'

type Status = 'idle' | 'submitting' | 'success' | 'error'

export function JoinForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [error, setError] = useState('')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('submitting')
    setError('')
    const form = e.currentTarget
    const email = (form.elements.namedItem('email') as HTMLInputElement).value.trim()
    if (!email) { setError('Please enter your email.'); setStatus('error'); return }

    try {
      const res = await fetch('/api/join', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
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
      className="mx-auto flex flex-col gap-[14px]"
      style={{ maxWidth: 520, marginBottom: 'clamp(34px,5vw,54px)' }}
    >
      <FloatingField name="email" label="Email" type="email" autoComplete="email" required />

      {status === 'error' && (
        <div role="alert" className="text-[14px] font-semibold" style={{ color: 'var(--pink)' }}>
          {error}
        </div>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        data-magnetic
        className="rounded-[14px] py-[17px] text-[17px] font-bold text-white disabled:cursor-not-allowed disabled:opacity-60"
        style={{ background: 'var(--grad)', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
      >
        {status === 'submitting' ? 'Submitting…' : 'Send'}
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
          Invitation on its way — check your inbox!
        </div>
      )}
    </form>
  )
}
