'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { NAV_LINKS } from '@/lib/constants'

export function HamburgerMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/')

  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setIsOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setIsOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  return (
    <div className="md:hidden">
      <button
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isOpen}
        aria-controls="mobile-nav"
        onClick={() => setIsOpen((v) => !v)}
        className="flex h-10 w-10 flex-col items-center justify-center gap-[6px] rounded-xl border"
        style={{
          borderColor: 'var(--border)',
          background: 'var(--surface)',
          color: 'var(--text)',
        }}
      >
        <span className={`block h-0.5 w-5 origin-center bg-current transition-all duration-300 ${isOpen ? 'translate-y-[8px] rotate-45' : ''}`} />
        <span className={`block h-0.5 w-5 bg-current transition-all duration-300 ${isOpen ? 'scale-x-0 opacity-0' : ''}`} />
        <span className={`block h-0.5 w-5 origin-center bg-current transition-all duration-300 ${isOpen ? '-translate-y-[8px] -rotate-45' : ''}`} />
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          aria-hidden="true"
          onClick={() => setIsOpen(false)}
          style={{ background: 'color-mix(in oklab, var(--bg) 70%, transparent)' }}
        />
      )}

      <nav
        id="mobile-nav"
        aria-label="Mobile navigation"
        className={`fixed inset-x-3 top-[84px] z-50 origin-top rounded-3xl p-4 transition-all duration-200 ${
          isOpen ? 'pointer-events-auto scale-100 opacity-100' : 'pointer-events-none scale-95 opacity-0'
        }`}
        style={{
          border: '1px solid var(--border)',
          background: 'color-mix(in oklab, var(--bg) 82%, transparent)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          boxShadow: '0 20px 50px -20px color-mix(in oklab, var(--violet) 40%, transparent)',
        }}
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
                  className="block rounded-xl px-5 py-3 text-base transition-colors"
                  style={{
                    color: active ? 'var(--text)' : 'var(--muted)',
                    background: active ? 'var(--surface2)' : 'transparent',
                    fontWeight: active ? 700 : 500,
                  }}
                >
                  {link.label}
                </Link>
              </li>
            )
          })}
          <li className="mt-2">
            <Link
              href="/join-us"
              onClick={() => setIsOpen(false)}
              className="block rounded-xl py-3 text-center text-base font-bold text-white"
              style={{
                background: 'var(--grad)',
                boxShadow: '0 10px 30px -8px color-mix(in oklab, var(--pink) 60%, transparent)',
              }}
            >
              Join Us
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  )
}
