'use client'

import { useEffect, useRef, useState } from 'react'

type TocItem = { id: string; label: string }

type Props = {
  title: string
  lastUpdated: string
  toc: TocItem[]
  /** Georgian section id — language-switcher anchor */
  kaId: string
  /** English section id — language-switcher anchor */
  enId: string
  /** Override the h1 clamp() size string. Defaults to clamp(38px,6vw,72px). */
  titleSize?: string
  children: React.ReactNode
}

export function LegalLayout({ title, lastUpdated, toc, kaId, enId, titleSize, children }: Props) {
  const [activeId, setActiveId] = useState<string>(toc[0]?.id ?? '')
  const [progress, setProgress] = useState(0)
  const articleRef = useRef<HTMLElement>(null)

  // Scroll-spy for `[data-toc-target]` heading ids
  useEffect(() => {
    const article = articleRef.current
    if (!article) return
    const targets = Array.from(article.querySelectorAll<HTMLElement>('[data-toc-target]'))
    if (!targets.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the topmost heading that is currently intersecting or has just passed the top edge.
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length) {
          visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-20% 0px -70% 0px', threshold: [0, 0.1, 0.5] }
    )
    targets.forEach((t) => observer.observe(t))
    return () => observer.disconnect()
  }, [])

  // Reading-progress bar — ratio of scroll past the hero to end of article
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const h = doc.scrollHeight - doc.clientHeight
      setProgress(h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const onTocClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault()
    const el = document.getElementById(id)
    if (!el) return
    const navH = (document.querySelector('header') as HTMLElement | null)?.offsetHeight ?? 72
    const top = el.getBoundingClientRect().top + window.scrollY - navH - 24
    window.scrollTo({ top, behavior: 'smooth' })
    setActiveId(id)
  }

  return (
    <>
      {/* Reading-progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 h-[3px]"
        style={{
          width: `${(progress * 100).toFixed(2)}%`,
          background: 'var(--grad)',
          zIndex: 70,
          opacity: progress > 0.002 ? 1 : 0,
          transition: 'width .1s linear, opacity .2s',
        }}
      />

      <div
        className="mx-auto"
        style={{
          maxWidth: 1180,
          padding: 'clamp(36px,5vw,64px) clamp(18px,5vw,56px) clamp(50px,7vw,90px)',
        }}
      >
        {/* Header */}
        <div className="mb-[28px]">
          <h1
            className="m-0 mb-[10px]"
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 400,
              fontSize: titleSize ?? 'clamp(38px,6vw,72px)',
            }}
          >
            {title}
          </h1>
          <div className="text-[14px]" style={{ color: 'var(--muted)' }}>
            Last updated · {lastUpdated}
          </div>
        </div>

        {/* Mobile TOC (dropdown) */}
        <details
          className="mb-[20px] md:hidden"
          style={{
            borderRadius: 14,
            border: '1px solid var(--border)',
            background: 'var(--surface)',
          }}
        >
          <summary
            className="cursor-pointer list-none px-[18px] py-[14px] text-[14px] font-bold"
            style={{ color: 'var(--text)' }}
          >
            On this page
          </summary>
          <nav className="flex flex-col gap-[2px] px-[10px] pb-[10px]">
            {toc.map((it) => (
              <a
                key={it.id}
                href={`#${it.id}`}
                onClick={(e) => onTocClick(e, it.id)}
                className="rounded-[8px] px-[10px] py-[6px] text-[13.5px]"
                style={{
                  color: activeId === it.id ? 'var(--text)' : 'var(--muted)',
                  background: activeId === it.id ? 'var(--surface2)' : 'transparent',
                  fontWeight: activeId === it.id ? 700 : 500,
                }}
              >
                {it.label}
              </a>
            ))}
          </nav>
        </details>

        <div className="flex flex-wrap items-start gap-[clamp(24px,4vw,48px)]">
          {/* Desktop TOC */}
          <aside
            className="hidden md:block"
            style={{ position: 'sticky', top: 90, flex: '1 1 190px', maxWidth: 250, alignSelf: 'flex-start' }}
          >
            <div
              className="mb-[12px] text-[12px] font-bold uppercase"
              style={{ letterSpacing: '.1em', color: 'var(--muted)' }}
            >
              On this page
            </div>
            <nav className="flex flex-col gap-[2px]" style={{ maxHeight: '72vh', overflow: 'auto' }}>
              {toc.map((it) => {
                const on = activeId === it.id
                return (
                  <a
                    key={it.id}
                    href={`#${it.id}`}
                    onClick={(e) => onTocClick(e, it.id)}
                    className="px-[10px] py-[6px] text-[13.5px]"
                    style={{
                      borderLeft: `2px solid ${on ? 'var(--accent)' : 'transparent'}`,
                      color: on ? 'var(--text)' : 'var(--muted)',
                      fontWeight: on ? 700 : 500,
                      cursor: 'pointer',
                    }}
                  >
                    {it.label}
                  </a>
                )
              })}
            </nav>
          </aside>

          {/* Article */}
          <article
            ref={articleRef}
            style={{ flex: '3 1 320px', minWidth: 0, maxWidth: 760 }}
          >
            <div className="mb-[26px] flex flex-wrap gap-[10px]">
              <a
                href={`#${kaId}`}
                onClick={(e) => onTocClick(e, kaId)}
                className="rounded-full px-[15px] py-[7px] text-[13px] font-semibold"
                style={{ border: '1px solid var(--border)', background: 'var(--surface)', cursor: 'pointer' }}
              >
                ქართული
              </a>
              <a
                href={`#${enId}`}
                onClick={(e) => onTocClick(e, enId)}
                className="rounded-full px-[15px] py-[7px] text-[13px] font-semibold"
                style={{ border: '1px solid var(--border)', background: 'var(--surface)', cursor: 'pointer' }}
              >
                English
              </a>
            </div>
            {children}
          </article>
        </div>
      </div>
    </>
  )
}

// ─── Shared styled subcomponents for legal content ──────────────────

export function KaBlock({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <section id={id} style={{ fontFamily: 'var(--font-ka)' }}>
      {children}
    </section>
  )
}

export function EnBlock({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <section id={id}>
      {children}
    </section>
  )
}

export function LegalDivider() {
  return <div className="my-[40px] h-px" style={{ background: 'var(--border)' }} />
}

export function KaH2({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="m-0 mb-[16px]"
      style={{
        fontFamily: 'var(--font-ka)',
        fontWeight: 700,
        fontSize: 'clamp(24px,3vw,34px)',
        color: 'var(--text)',
      }}
    >
      {children}
    </h2>
  )
}

export function KaH3({ children }: { children: React.ReactNode }) {
  return (
    <h3
      className="mt-[26px] mb-[10px]"
      style={{
        fontFamily: 'var(--font-ka)',
        fontWeight: 700,
        fontSize: 'clamp(18px,2vw,22px)',
        color: 'var(--text)',
      }}
    >
      {children}
    </h3>
  )
}

export function EnH2({ children }: { children: React.ReactNode }) {
  return (
    <h2
      className="m-0 mb-[16px]"
      style={{
        fontFamily: 'var(--font-display)',
        fontWeight: 400,
        fontSize: 'clamp(24px,3vw,34px)',
        letterSpacing: '-.01em',
        color: 'var(--text)',
      }}
    >
      {children}
    </h2>
  )
}

export function EnH3({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h3
      id={id}
      data-toc-target
      className="mt-[30px] mb-[10px]"
      style={{
        fontFamily: 'var(--font-display)',
        fontWeight: 400,
        fontSize: 'clamp(20px,2.2vw,26px)',
        letterSpacing: '-.01em',
        color: 'var(--text)',
        scrollMarginTop: 'calc(var(--head,72px) + 24px)',
      }}
    >
      {children}
    </h3>
  )
}

export function P({ children, ka }: { children: React.ReactNode; ka?: boolean }) {
  return (
    <p
      className="m-0 mb-[18px]"
      style={{
        color: 'var(--muted)',
        fontSize: 16,
        lineHeight: 1.7,
        fontFamily: ka ? 'var(--font-ka)' : undefined,
      }}
    >
      {children}
    </p>
  )
}

export function UL({ children, ka }: { children: React.ReactNode; ka?: boolean }) {
  return (
    <ul
      className="m-0 mb-[18px] pl-[22px]"
      style={{
        color: 'var(--muted)',
        fontSize: 16,
        lineHeight: 1.7,
        fontFamily: ka ? 'var(--font-ka)' : undefined,
      }}
    >
      {children}
    </ul>
  )
}

export function LI({ children }: { children: React.ReactNode }) {
  return <li className="mb-[6px]">{children}</li>
}
