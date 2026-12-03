import type { Metadata } from 'next'
import { FAQSection } from '@/components/ui/FAQSection'
import { SUPPORT_EMAIL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'FAQ — Unimate',
  description: 'Frequently asked questions about the Unimate platform for students.',
}

export default function FAQPage() {
  return (
    <section
      className="relative mx-auto"
      style={{
        maxWidth: 860,
        padding: 'clamp(40px,6vw,80px) clamp(18px,5vw,56px) clamp(50px,7vw,90px)',
      }}
    >
      <div className="mb-[clamp(30px,4vw,48px)] text-center">
        <h1
          className="m-0 mb-[14px]"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 'clamp(48px,9vw,104px)',
          }}
        >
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
            FAQ
          </span>
        </h1>
        <p data-reveal className="m-0 mb-[10px]" style={{ fontSize: 'clamp(17px,1.6vw,20px)', color: 'var(--muted)' }}>
          Frequently Asked Questions
        </p>
        <p
          data-reveal
          className="mx-auto m-0 max-w-[620px] text-[15px] leading-[1.55]"
          style={{ color: 'var(--muted)' }}
        >
          Have more questions? You can also contact support via the chat window at the bottom of the website or via
          email at{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`} style={{ color: 'var(--pink)', fontWeight: 600 }}>
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      </div>

      <FAQSection />
    </section>
  )
}
