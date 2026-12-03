const REASONS = [
  {
    icon: '🎓',
    title: 'Built only for students',
    body: 'No outsiders, no noise — just students on the same journey, with the same interests and opportunities.',
  },
  {
    icon: '💜',
    title: 'Student experience, first',
    body: 'Built around real student needs — communities, events, and connections tied to your daily campus life.',
  },
  {
    icon: '🚀',
    title: 'Fun learning and real growth',
    body: 'Study groups, friendly challenges, and projects — grow alongside peers while actually having fun.',
  },
]

export function WhyUnimateSection() {
  return (
    <section
      className="mx-auto"
      style={{ maxWidth: 1280, padding: 'clamp(40px,6vw,90px) clamp(18px,5vw,56px)' }}
    >
      <div data-reveal className="mb-[clamp(34px,5vw,56px)]">
        <div
          className="mb-[14px] text-[14px] font-bold uppercase"
          style={{ letterSpacing: '.14em', color: 'var(--accent2)' }}
        >
          Why Unimate
        </div>
        <h2
          className="m-0 max-w-[720px]"
          style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 400,
            fontSize: 'clamp(34px,5.5vw,68px)',
            letterSpacing: '-.04em',
            lineHeight: 1,
          }}
        >
          What makes us different from every other student platform
        </h2>
      </div>
      <div
        className="grid gap-[clamp(16px,2vw,22px)]"
        style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))' }}
      >
        {REASONS.map((r) => (
          <article
            key={r.title}
            data-reveal
            data-why
            style={{
              padding: 'clamp(26px,3vw,40px)',
              borderRadius: 26,
              border: '1px solid var(--border)',
              background: 'var(--surface)',
              transition: '.4s cubic-bezier(.2,.8,.2,1)',
            }}
          >
            <div className="mb-[18px] text-[30px]" aria-hidden="true">{r.icon}</div>
            <h3
              className="m-0 mb-[10px]"
              style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 400,
                fontSize: 'clamp(22px,2.3vw,28px)',
                letterSpacing: '-.03em',
              }}
            >
              {r.title}
            </h3>
            <p className="m-0 text-[16px] leading-[1.55]" style={{ color: 'var(--muted)' }}>
              {r.body}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}
