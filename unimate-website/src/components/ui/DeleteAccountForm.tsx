'use client'

import { useState } from 'react'

type Status = 'idle' | 'submitting' | 'success' | 'error'

export function DeleteAccountForm() {
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('submitting')
    setErrorMsg('')

    const form = e.currentTarget
    const email = (form.elements.namedItem('email') as HTMLInputElement).value
    const reason = (form.elements.namedItem('reason') as HTMLTextAreaElement | null)?.value ?? ''
    const confirmed = (form.elements.namedItem('confirm') as HTMLInputElement).checked

    if (!confirmed) {
      setErrorMsg('Please confirm you want your account deleted.')
      setStatus('error')
      return
    }

    try {
      const res = await fetch('/api/delete-account', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, reason }),
      })
      if (res.ok) {
        setStatus('success')
        form.reset()
      } else {
        const data = await res.json().catch(() => ({}))
        setErrorMsg(data.error ?? '')
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const inputClass =
    'w-full rounded-lg border border-gray-300 px-4 py-3 text-base font-bold text-black placeholder:font-normal placeholder:text-gray-400 transition focus:outline-none focus:ring-2 focus:ring-brand-magenta focus:border-transparent'

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div>
        <label htmlFor="delete-email" className="block text-sm font-bold text-gray-700 mb-1">
          Account email <span aria-hidden="true" className="text-brand-magenta">*</span>
        </label>
        <input
          id="delete-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          placeholder="your@email.com"
          className={inputClass}
        />
        <p className="mt-1 text-xs text-gray-500">
          Enter the email address associated with the Unimate account you want deleted.
        </p>
      </div>

      <div>
        <label htmlFor="delete-reason" className="block text-sm font-bold text-gray-700 mb-1">
          Reason (optional)
        </label>
        <textarea
          id="delete-reason"
          name="reason"
          rows={4}
          placeholder="Let us know why you're leaving (optional)"
          className={`${inputClass} resize-none`}
        />
      </div>

      <label className="flex items-start gap-3 text-sm text-gray-700">
        <input
          type="checkbox"
          name="confirm"
          required
          className="mt-1 h-4 w-4 accent-brand-magenta"
        />
        <span>
          I understand that submitting this request will result in the permanent deletion of my
          Unimate account and associated data. This action cannot be undone.
        </span>
      </label>

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full rounded-full brand-gradient py-3 px-8 text-base font-bold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-magenta focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === 'submitting' ? 'Sending…' : 'Request account deletion'}
      </button>

      {status === 'success' && (
        <div role="alert" className="flex items-start gap-3 rounded-lg border border-green-300 bg-green-50 p-4 text-green-800">
          <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" className="mt-0.5 shrink-0 w-5 h-5 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><path d="m9 11 3 3L22 4" />
          </svg>
          <p className="text-sm font-bold">
            Request received. Our team will review it and delete your account manually. You may
            receive a confirmation email once the deletion is complete.
          </p>
        </div>
      )}

      {status === 'error' && (
        <div role="alert" className="flex items-start gap-3 rounded-lg border border-red-300 bg-red-50 p-4 text-red-800">
          <svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" className="mt-0.5 shrink-0 w-5 h-5 text-red-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" /><line x1="15" x2="9" y1="9" y2="15" /><line x1="9" x2="15" y1="9" y2="15" />
          </svg>
          <div className="text-sm">
            <p className="font-bold">Something went wrong.</p>
            {errorMsg && <p className="mt-1 font-mono text-xs break-all">{errorMsg}</p>}
            <p className="mt-1">Please try again or email us at{' '}
              <a href="mailto:[email protected]" className="underline hover:no-underline">[email protected]</a>
            </p>
          </div>
        </div>
      )}
    </form>
  )
}
