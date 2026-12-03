import type { Metadata } from 'next'
import { ContactForm } from '@/components/ui/ContactForm'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { SUPPORT_EMAIL } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'Contact Us — Unimate',
  description: "Get in touch with the Unimate team. We'd love to hear from you.",
}

export default function ContactUsPage() {
  return (
    <section
      className="relative mx-auto"
      style={{
        maxWidth: 1180,
        padding: 'clamp(40px,6vw,80px) clamp(18px,5vw,56px) clamp(50px,7vw,90px)',
      }}
    >
      {/* Hero */}
      <div className="mx-auto mb-[clamp(36px,5vw,56px)] max-w-[760px] text-center">
        <h1
          className="m-0 mb-[16px]"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            lineHeight: '.98',
            fontSize: 'clamp(44px,8vw,92px)',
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
              paddingRight: '.12em',
            }}
          >
            Let&rsquo;s
          </span>{' '}
          Talk!
        </h1>
        <p data-reveal className="m-0" style={{ fontSize: 'clamp(17px,1.6vw,21px)', color: 'var(--muted)' }}>
          We&rsquo;d Love to Hear From You.
        </p>
      </div>

      {/* Form + sidebar */}
      <div
        className="grid items-start gap-[clamp(20px,3vw,36px)]"
        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%,300px), 1fr))' }}
      >
        <ContactForm />

        <aside data-reveal className="flex flex-col gap-5">
          <div
            style={{
              padding: 'clamp(24px,3vw,32px)',
              borderRadius: 26,
              border: '1px solid var(--border)',
              background: 'var(--surface)',
            }}
          >
            <h2
              className="m-0 mb-[16px]"
              style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 'clamp(24px,3vw,34px)' }}
            >
              Contact Us
            </h2>
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              data-magnetic
              className="inline-flex items-center gap-[10px] text-[17px] font-semibold"
              style={{ color: 'var(--text)' }}
            >
              <span
                className="grid place-items-center text-white"
                style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--grad)' }}
                aria-hidden="true"
              >
                ✉
              </span>
              {SUPPORT_EMAIL}
            </a>
          </div>

          <div
            style={{
              padding: 'clamp(24px,3vw,32px)',
              borderRadius: 26,
              border: '1px solid var(--border)',
              background: 'var(--surface)',
            }}
          >
            <h3
              className="m-0 mb-[16px] text-[14px] font-bold uppercase"
              style={{ letterSpacing: '.08em', color: 'var(--muted)' }}
            >
              Follow Us
            </h3>
            <SocialLinks />
          </div>
        </aside>
      </div>
    </section>
  )
}
