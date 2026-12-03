'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { FAQ_ITEMS, SUPPORT_EMAIL } from '@/lib/constants'

export function FAQSection() {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState<number | null>(null)

  const q = query.trim().toLowerCase()
  const filtered = useMemo(() => {
    if (!q) return FAQ_ITEMS
    return FAQ_ITEMS.filter(
      (it) => it.question.toLowerCase().includes(q) || it.answer.toLowerCase().includes(q)
    )
  }, [q])

  return (
    <>
      {/* Search */}
      <div data-reveal className="relative mb-[22px]">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search questions…"
          aria-label="Search questions"
          className="w-full rounded-[14px] py-[15px] pl-[46px] pr-[18px] text-[15px] outline-none"
          style={{
            border: '1px solid var(--border)',
            background: 'var(--surface)',
            color: 'var(--text)',
            fontFamily: 'inherit',
          }}
        />
        <span
          className="absolute left-[17px] top-1/2 -translate-y-1/2"
          style={{ color: 'var(--muted)' }}
          aria-hidden="true"
        >
          ⌕
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="p-[30px] text-center text-[16px]" style={{ color: 'var(--muted)' }}>
          No questions match your search.
        </div>
      ) : (
        <div className="flex flex-col gap-[12px]">
          {filtered.map((it) => {
            const isOpen = open === it.id
            const panelId = `faq-panel-${it.id}`
            const btnId = `faq-btn-${it.id}`
            return (
              <div
                key={it.id}
                style={{
                  border: '1px solid var(--border)',
                  borderRadius: 18,
                  background: 'var(--surface)',
                  overflow: 'hidden',
                }}
              >
                <button
                  id={btnId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : it.id)}
                  className="flex w-full items-center justify-between gap-[16px] bg-transparent px-[22px] py-[20px] text-left font-bold"
                  style={{
                    border: 'none',
                    color: 'var(--text)',
                    fontSize: 'clamp(16px,1.5vw,18px)',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                  }}
                >
                  {it.question}
                  <span
                    className="flex-none text-[22px]"
                    aria-hidden="true"
                    style={{
                      color: 'var(--accent)',
                      transition: 'transform .35s',
                      transform: isOpen ? 'rotate(135deg)' : 'rotate(0deg)',
                      display: 'inline-block',
                    }}
                  >
                    +
                  </span>
                </button>
                {/* Height-animated panel via grid-template-rows 0fr → 1fr */}
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={btnId}
                  style={{
                    display: 'grid',
                    gridTemplateRows: isOpen ? '1fr' : '0fr',
                    transition: 'grid-template-rows .4s cubic-bezier(.2,.8,.2,1)',
                  }}
                >
                  <div style={{ minHeight: 0, overflow: 'hidden' }}>
                    <p
                      className="m-0 px-[22px] pb-[22px] text-[16px] leading-[1.6]"
                      style={{ color: 'var(--muted)' }}
                    >
                      {it.answer}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Still have questions CTA */}
      <div
        data-reveal
        className="mt-[clamp(34px,5vw,54px)] text-center"
        style={{
          padding: 'clamp(30px,4vw,48px)',
          borderRadius: 26,
          border: '1px solid var(--border)',
          background:
            'radial-gradient(120% 140% at 50% 0%, color-mix(in oklab, var(--violet) 26%, transparent), transparent 60%), var(--solid)',
        }}
      >
        <h2
          className="m-0 mb-[16px]"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 'clamp(26px,4vw,40px)',
          }}
        >
          Still have questions?
        </h2>
        <Link
          href="/contact-us"
          data-magnetic
          className="inline-flex rounded-[14px] px-[30px] py-[15px] text-[16px] font-bold text-white"
          style={{ background: 'var(--grad)' }}
        >
          Contact us
        </Link>
        <p className="mx-auto mt-[18px] text-[14px]" style={{ color: 'var(--muted)' }}>
          Or email us at{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`} style={{ color: 'var(--pink)', fontWeight: 600 }}>
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      </div>
    </>
  )
}
