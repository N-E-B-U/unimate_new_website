'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NAV_LINKS } from '@/lib/constants'
import { Button } from '@/components/ui/Button'

export function HamburgerMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/')

  // Close on resize to desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setIsOpen(false)
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Close on Escape
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen])

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  return (
    <div className="md:hidden">
      {/* Hamburger button */}
      <button
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isOpen}
        aria-controls="mobile-nav"
        onClick={() => setIsOpen((v) => !v)}
        className="flex h-11 w-11 flex-col items-center justify-center gap-[6px] rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-magenta"
      >
        <span
          className={`block h-0.5 w-6 bg-black transition-all duration-300 origin-center ${
            isOpen ? 'translate-y-[8px] rotate-45' : ''
          }`}
        />
        <span
          className={`block h-0.5 w-6 bg-black transition-all duration-300 ${
            isOpen ? 'opacity-0 scale-x-0' : ''
          }`}
        />
        <span
          className={`block h-0.5 w-6 bg-black transition-all duration-300 origin-center ${
            isOpen ? '-translate-y-[8px] -rotate-45' : ''
          }`}
        />
      </button>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 md:hidden"
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Dropdown panel */}
      <nav
        id="mobile-nav"
        aria-label="Mobile navigation"
        className={`fixed inset-x-3 top-[84px] z-50 origin-top rounded-3xl border border-brand-navy/10 bg-white/90 p-4 shadow-xl shadow-brand-navy/10 backdrop-blur-xl backdrop-saturate-150 transition-all duration-200 supports-[backdrop-filter]:bg-white/80 md:hidden ${
          isOpen
            ? 'pointer-events-auto scale-100 opacity-100'
            : 'pointer-events-none scale-95 opacity-0'
        }`}
      >
        <ul className="flex flex-col gap-1">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href)
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`block rounded-full px-5 py-3 text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-magenta ${
                    active
                      ? 'bg-brand-magenta/10 text-brand-magenta font-bold'
                      : 'font-semibold text-gray-700 hover:text-brand-magenta'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            )
          })}
          <li className="mt-2 flex">
            <Button
              href="/join-us"
              variant="primary"
              className="w-full"
            >
              Join Us
            </Button>
          </li>
        </ul>
      </nav>
    </div>
  )
}
