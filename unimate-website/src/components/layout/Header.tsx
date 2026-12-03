'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NAV_LINKS } from '@/lib/constants'
import { HamburgerMenu } from './HamburgerMenu'

export function Header() {
  const pathname = usePathname()
  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/')

  return (
    <header
      className="sticky top-0 z-50 flex items-center justify-between gap-5 px-[clamp(18px,5vw,56px)] py-[18px]"
      style={{
        background: 'color-mix(in oklab, var(--bg) 62%, transparent)',
        borderBottom: '1px solid var(--border)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
      }}
    >
      {/* Logo */}
      <Link
        href="/"
        className="flex items-center gap-[11px] font-[400] text-[22px]"
        style={{ fontFamily: 'var(--font-display)', letterSpacing: '-.03em', color: 'var(--text)' }}
      >
        <Image
          src="/logo/unimate-icon.png"
          alt="Unimate"
          width={34}
          height={34}
          priority
          className="h-[34px] w-auto"
        />
        <span>unimate</span>
      </Link>

      {/* Desktop nav */}
      <nav aria-label="Main navigation" className="hidden items-center gap-[6px] md:flex">
        {NAV_LINKS.map((link) => {
          const active = isActive(link.href)
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? 'page' : undefined}
              className="rounded-[10px] px-[14px] py-[9px] text-[15px] font-medium transition-colors"
              style={{ color: active ? 'var(--text)' : 'var(--muted)' }}
            >
              {link.label}
            </Link>
          )
        })}
      </nav>

      {/* Right cluster */}
      <div className="flex items-center gap-[10px]">
        <Link
          href="/join-us"
          data-magnetic
          className="hidden items-center rounded-[12px] px-[22px] py-[11px] text-[15px] font-bold text-white md:inline-flex"
          style={{
            background: 'var(--grad)',
            boxShadow: '0 10px 30px -8px color-mix(in oklab, var(--pink) 60%, transparent)',
          }}
        >
          Join Us
        </Link>
        <HamburgerMenu />
      </div>
    </header>
  )
}
