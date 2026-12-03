import type { Metadata } from 'next'
import { JoinForm } from '@/components/ui/JoinForm'

export const metadata: Metadata = {
  title: 'Join Us — Unimate',
  description: "Join the Unimate student community. Leave your email and we'll send you an invitation.",
}

const PERKS = [
  {
    icon: '🎓',
    title: 'Verified students only',
    body: 'A closed network — just students on the same journey.',
  },
  {
    icon: '👥',
    title: 'Communities for you',
    body: 'Find your people by interest, faculty, and campus.',
  },
  {
    icon: '🚀',
    title: 'Real opportunities',
    body: 'Events, projects, and connections that go somewhere.',
  },
]

export default function JoinUsPage() {
  return (
    <section
      className="relative mx-auto"
      style={{
        maxWidth: 980,
        padding: 'clamp(40px,6vw,80px) clamp(18px,5vw,56px) clamp(50px,7vw,90px)',
      }}
    >
      <div className="mx-auto mb-[clamp(34px,5vw,54px)] max-w-[720px] text-center">
        <h1
          className="m-0 mb-[16px]"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            lineHeight: '.98',
            fontSize: 'clamp(46px,8.5vw,100px)',
          }}
        >
          Join{' '}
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
            Unimate
          </span>
        </h1>
        <p data-reveal className="m-0" style={{ fontSize: 'clamp(17px,1.6vw,21px)', color: 'var(--muted)' }}>
          Enter your email and we&rsquo;ll send you an invitation.
        </p>
      </div>

      <JoinForm />

      <div
        data-reveal
        className="grid gap-[14px]"
        style={{
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%,220px), 1fr))',
          marginBottom: 'clamp(34px,5vw,54px)',
        }}
      >
        {PERKS.map((p) => (
          <article
            key={p.title}
            style={{
              padding: 24,
              borderRadius: 20,
              border: '1px solid var(--border)',
              background: 'var(--surface)',
            }}
          >
            <div className="mb-[12px] text-[26px]" aria-hidden="true">{p.icon}</div>
            <h3
              className="m-0 mb-[6px]"
              style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 20 }}
            >
              {p.title}
            </h3>
            <p className="m-0 text-[15px] leading-[1.55]" style={{ color: 'var(--muted)' }}>
              {p.body}
            </p>
          </article>
        ))}
      </div>

      <div data-reveal className="text-center">
        <div
          className="mb-[16px] text-[14px] font-bold uppercase"
          style={{ letterSpacing: '.1em', color: 'var(--muted)' }}
        >
          App coming soon
        </div>
        <div className="flex flex-wrap justify-center gap-[13px]">
          <StoreBadge store="App Store" sub="Download on the" />
          <StoreBadge store="Google Play" sub="Get it on" icon="▶" />
        </div>
      </div>
    </section>
  )
}

function StoreBadge({ store, sub, icon }: { store: string; sub: string; icon?: string }) {
  return (
    <div
      data-magnetic
      className="relative flex cursor-pointer items-center gap-[11px] rounded-[15px] px-[22px] py-[14px]"
      style={{ background: 'var(--surface2)', border: '1px solid var(--border)' }}
    >
      {icon && <span className="text-[22px]" aria-hidden="true">{icon}</span>}
      <div className="text-left leading-[1.15]">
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
