'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NAV_LINKS } from '@/lib/constants'
import { HamburgerMenu } from './HamburgerMenu'
import { LogoLink } from './LogoLink'
import { Button } from '@/components/ui/Button'

export function Header() {
  const pathname = usePathname()
  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/')

  return (
    <header className="fixed inset-x-3 top-3 z-50 sm:inset-x-6 sm:top-4">
      <div className="relative mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 rounded-full border border-brand-navy/10 bg-white/75 pl-5 pr-2 shadow-lg shadow-brand-navy/10 backdrop-blur-xl backdrop-saturate-150 supports-[backdrop-filter]:bg-white/70">
        {/* Logo */}
        <LogoLink />

        {/* Desktop nav */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-1"
        >
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href)
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={`rounded-full px-4 py-2 text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-magenta ${
                  active
                    ? 'bg-brand-magenta/10 text-brand-magenta font-bold'
                    : 'font-semibold text-gray-700 hover:text-brand-magenta'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center">
          <Button href="/join-us" variant="primary">
            Join Us
          </Button>
        </div>

        {/* Mobile hamburger + dropdown panel */}
        <HamburgerMenu />
      </div>
    </header>
  )
}
