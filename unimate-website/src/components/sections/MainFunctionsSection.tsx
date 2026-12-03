const CARDS = [
  {
    n: '01',
    title: 'Networking',
    body: 'Meet like-minded students and build meaningful connections.',
    icon: '🔗',
    tintA: 'var(--violet)',
    tintB: 'var(--pink)',
  },
  {
    n: '02',
    title: 'Communities',
    body: 'Create or join communities built around your interests.',
    icon: '👥',
    tintA: 'var(--cyan)',
    tintB: 'var(--violet)',
  },
  {
    n: '03',
    title: 'Opportunities',
    body: 'Discover projects, events, and collaborations for students.',
    icon: '🚀',
    tintA: 'var(--pink)',
    tintB: 'var(--yellow)',
  },
]

export function MainFunctionsSection() {
  return (
    <section
      className="mx-auto"
      style={{ maxWidth: 1280, padding: 'clamp(40px,6vw,90px) clamp(18px,5vw,56px)' }}
    >
      <div data-reveal className="mb-[clamp(34px,5vw,56px)]">
        <div
          className="mb-[14px] text-[14px] font-bold uppercase"
          style={{ letterSpacing: '.14em', color: 'var(--accent)' }}
        >
          Main functions
        </div>
        <h2
          className="m-0 max-w-[700px]"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 'clamp(34px,5.5vw,68px)',
            letterSpacing: '-.04em',
            lineHeight: 1,
          }}
        >
          Three core experiences powering your student life
        </h2>
      </div>
      <div
        className="grid gap-[clamp(18px,2vw,26px)]"
        style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(260px,1fr))' }}
      >
        {CARDS.map((c) => (
          <article
            key={c.title}
            data-reveal
            data-tilt
            className="relative flex min-h-[320px] flex-col overflow-hidden"
            style={{
              padding: 'clamp(26px,3vw,38px)',
              borderRadius: 28,
              border: '1px solid var(--border)',
              background: `linear-gradient(165deg, color-mix(in oklab, ${c.tintA} 22%, var(--solid)), var(--solid))`,
            }}
          >
            <span className="text-[13px] font-bold" style={{ color: 'var(--muted)' }}>
              {c.n}
            </span>
            <div
              data-fx
              className="my-[20px] grid place-items-center text-[28px]"
              style={{
                width: 62,
                height: 62,
                borderRadius: 18,
                background: `linear-gradient(135deg, ${c.tintA}, ${c.tintB})`,
                boxShadow: `0 0 34px -6px color-mix(in oklab, ${c.tintA} 70%, transparent)`,
              }}
              aria-hidden="true"
            >
              {c.icon}
            </div>
            <h3
              className="m-0 mb-[10px]"
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 400,
                fontSize: 'clamp(24px,2.6vw,32px)',
                letterSpacing: '-.03em',
              }}
            >
              {c.title}
            </h3>
            <p className="m-0 text-[16px] leading-[1.5]" style={{ color: 'var(--muted)' }}>
              {c.body}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
