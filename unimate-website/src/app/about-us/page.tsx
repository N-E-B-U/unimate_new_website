import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { PARTNERS } from '@/lib/constants'

export const metadata: Metadata = {
  title: 'About Us — Unimate',
  description:
    'Unimate is a community-driven platform designed for students to connect, build communities, and participate in various activities.',
}

const DO_ITEMS = [
  { title: 'Discover & Join Communities',   body: 'Explore interest-based groups and students.' },
  { title: 'Engage in Events & Activities', body: 'Stay active through events, meetups, and collaborative projects organized by students.' },
  { title: 'Communicate with Ease',         body: 'Use built-in chat and forums for group discussions, direct messaging, and community interactions.' },
  { title: 'Grow Through Challenges',       body: 'Participate in quests, challenges and level up through activity-based rewards.' },
  { title: 'Build Your Network',            body: 'Connect with peers, mentors, and potential employers — all in one place.' },
]

const VALUES = [
  { icon: '🤝', title: 'Community-Driven',    body: 'We believe the best experiences are built together. Students shape Unimate — we just amplify their voices.',       tintA: 'var(--violet)', tintB: 'var(--pink)'   },
  { icon: '🌈', title: 'Radical Inclusivity', body: 'Everyone belongs. Different backgrounds, interests, and personalities make our communities stronger.',               tintA: 'var(--cyan)',   tintB: 'var(--violet)' },
  { icon: '🚪', title: 'Opportunity for All', body: "Whether it's a new friendship, a community, or a career move — we exist to open doors for every student.",           tintA: 'var(--pink)',   tintB: 'var(--yellow)' },
  { icon: '🔍', title: 'Transparency & Trust', body: 'We communicate openly, build responsibly, and grow alongside our users — always with honesty.',                     tintA: 'var(--violet)', tintB: 'var(--cyan)'   },
]

export default function AboutUsPage() {
  return (
    <section
      className="relative mx-auto"
      style={{ maxWidth: 1180, padding: 'clamp(40px,6vw,80px) clamp(18px,5vw,56px) 0' }}
    >
      {/* Hero */}
      <div className="mx-auto mb-[clamp(40px,6vw,70px)] max-w-[820px] text-center">
        <div
          data-reveal
          className="mb-[24px] inline-flex items-center gap-[9px] rounded-full px-[15px] py-[8px] text-[13.5px] font-bold"
          style={{ border: '1px solid var(--border)', background: 'var(--surface)' }}
        >
          <span
            className="inline-block h-2 w-2 rounded-full"
            style={{ background: 'var(--cyan)', boxShadow: '0 0 12px var(--cyan)' }}
          />
          Student Movement
        </div>
        <h1
          className="m-0 mb-[22px]"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            lineHeight: '.98',
            letterSpacing: '-.01em',
            fontSize: 'clamp(40px,7vw,88px)',
          }}
        >
          Where Students
          <br />
          <span
            style={{
              background: 'var(--grad)',
              backgroundSize: '200% auto',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              animation: 'gradShift 4s linear infinite alternate',
              whiteSpace: 'nowrap',
            }}
          >
            Meet Opportunities
          </span>
        </h1>
        <p
          data-reveal
          className="mx-auto m-0 max-w-[620px]"
          style={{ fontSize: 'clamp(17px,1.5vw,20px)', lineHeight: 1.55, color: 'var(--muted)' }}
        >
          Unimate is a community-driven platform designed for students to connect, build communities, and
          participate in various activities.
        </p>
      </div>

      {/* Mission + Who we serve */}
      <div
        className="grid gap-[clamp(18px,2.5vw,28px)]"
        style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%,340px), 1fr))', marginBottom: 'clamp(30px,4vw,48px)' }}
      >
        <article
          data-reveal
          data-tilt
          style={{
            padding: 'clamp(26px,3vw,40px)',
            borderRadius: 26,
            border: '1px solid var(--border)',
            background: 'linear-gradient(165deg, color-mix(in oklab, var(--violet) 22%, var(--solid)), var(--solid))',
          }}
        >
          <div className="mb-[14px] text-[13px] font-bold uppercase" style={{ letterSpacing: '.12em', color: 'var(--accent)' }}>
            Our Mission
          </div>
          <p className="m-0" style={{ fontSize: 'clamp(16px,1.3vw,18px)', lineHeight: 1.6, color: 'var(--text)' }}>
            We&rsquo;re reshaping the student experience by empowering young people to build meaningful connections,
            unlock personal and professional growth, and enjoy university life to the fullest. Our vision is to turn
            everyday campus moments into lifelong friendships, career opportunities, and unforgettable adventures.
          </p>
        </article>
        <article
          data-reveal
          data-tilt
          style={{
            padding: 'clamp(26px,3vw,40px)',
            borderRadius: 26,
            border: '1px solid var(--border)',
            background: 'linear-gradient(165deg, color-mix(in oklab, var(--cyan) 18%, var(--solid)), var(--solid))',
          }}
        >
          <div className="mb-[14px] text-[13px] font-bold uppercase" style={{ letterSpacing: '.12em', color: 'var(--accent2)' }}>
            Who We Serve
          </div>
          <p className="m-0" style={{ fontSize: 'clamp(16px,1.3vw,18px)', lineHeight: 1.6, color: 'var(--text)' }}>
            Unimate is for every student — from curious first-years finding their way to club leaders building
            communities to ambitious upperclassmen preparing for their careers. Whether you&rsquo;re looking for new
            friends, meaningful projects, personal growth, or professional opportunities, there&rsquo;s a place for you here.
          </p>
        </article>
      </div>

      {/* What We Do */}
      <div data-reveal style={{ marginBottom: 'clamp(30px,4vw,48px)' }}>
        <h2
          className="m-0 mb-[22px]"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 'clamp(28px,4vw,46px)',
            letterSpacing: '-.01em',
          }}
        >
          What We Do
        </h2>
        <div
          className="grid gap-[14px]"
          style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%,240px), 1fr))' }}
        >
          {DO_ITEMS.map((d) => (
            <div
              key={d.title}
              data-reveal
              style={{
                padding: 22,
                borderRadius: 20,
                border: '1px solid var(--border)',
                background: 'var(--surface)',
              }}
            >
              <div className="mb-[6px] font-bold" style={{ color: 'var(--text)' }}>{d.title}</div>
              <div className="text-[15px] leading-[1.5]" style={{ color: 'var(--muted)' }}>{d.body}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Our Values */}
      <div data-reveal style={{ marginBottom: 'clamp(30px,4vw,48px)' }}>
        <h2
          className="m-0 mb-[22px]"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 'clamp(28px,4vw,46px)',
            letterSpacing: '-.01em',
          }}
        >
          Our Values
        </h2>
        <div
          className="grid gap-[14px]"
          style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%,240px), 1fr))' }}
        >
          {VALUES.map((v) => (
            <article
              key={v.title}
              data-reveal
              data-tilt
              style={{
                padding: 26,
                borderRadius: 22,
                border: '1px solid var(--border)',
                background: 'var(--surface)',
              }}
            >
              <div
                data-fx
                className="mb-[16px] grid place-items-center text-[24px]"
                aria-hidden="true"
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 15,
                  background: `linear-gradient(135deg, ${v.tintA}, ${v.tintB})`,
                }}
              >
                {v.icon}
              </div>
              <h3
                className="m-0 mb-[8px]"
                style={{ fontFamily: 'var(--font-display)', fontWeight: 400, fontSize: 21 }}
              >
                {v.title}
              </h3>
              <p className="m-0 text-[15px] leading-[1.55]" style={{ color: 'var(--muted)' }}>
                {v.body}
              </p>
            </article>
          ))}
        </div>
      </div>

      {/* Partners & Endorsements */}
      <div data-reveal style={{ marginBottom: 'clamp(30px,4vw,48px)' }}>
        <h2
          className="m-0 mb-[8px]"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 'clamp(28px,4vw,46px)',
            letterSpacing: '-.01em',
          }}
        >
          Partners &amp; Endorsements
        </h2>
        <div
          className="mt-[22px] grid gap-[12px]"
          style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))' }}
        >
          {PARTNERS.map((p) => (
            <div
              key={p.src}
              className="flex items-center justify-center overflow-hidden"
              style={{
                ['--logo-scale' as string]: p.scale,
                height: 84,
                padding: 16,
                borderRadius: 16,
                border: '1px solid var(--border)',
                background: '#fff',
              }}
            >
              <Image
                src={p.src}
                alt={p.alt}
                width={200}
                height={80}
                loading="lazy"
                className="block h-full object-contain"
                style={{
                  width: '84%',
                  objectPosition: 'center',
                  transform: 'scale(var(--logo-scale, 1))',
                  transformOrigin: 'center',
                }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Join the Movement CTA */}
      <div
        data-reveal
        className="relative overflow-hidden text-center"
        style={{
          padding: 'clamp(40px,6vw,70px) clamp(24px,5vw,60px)',
          borderRadius: 32,
          border: '1px solid var(--border)',
          background:
            'radial-gradient(120% 140% at 50% 0%, color-mix(in oklab, var(--violet) 30%, transparent), transparent 60%), var(--solid)',
          marginBottom: 'clamp(50px,7vw,90px)',
        }}
      >
        <h2
          className="m-0 mb-[14px]"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 'clamp(32px,5vw,60px)',
            letterSpacing: '-.01em',
          }}
        >
          Join the Movement
        </h2>
        <p className="mx-auto m-0 mb-[10px] max-w-[560px]" style={{ color: 'var(--muted)', fontSize: 'clamp(16px,1.5vw,19px)' }}>
          Become a Unimate ambassador or partner and help shape the future of student life.
        </p>
        <p className="mx-auto m-0 mb-[28px]" style={{ color: 'var(--text)', fontSize: 'clamp(16px,1.5vw,19px)' }}>
          We&rsquo;d love to connect.
        </p>
        <Link
          href="/contact-us"
          data-magnetic
          className="inline-flex rounded-[15px] px-[32px] py-[16px] text-[17px] font-bold text-white"
          style={{
            background: 'var(--grad)',
            boxShadow: '0 18px 44px -12px color-mix(in oklab, var(--pink) 60%, transparent)',
          }}
        >
          Reach out to us
        </Link>
      </div>
    </section>
  )
}
