'use client'

import { usePathname } from 'next/navigation'

/**
 * Wraps the page children in a 250ms fade + 8px upward slide every time the
 * pathname changes. Using `key={pathname}` re-mounts the wrapper, which replays
 * the CSS animation. Layout size is unchanged, so CLS stays 0.
 */
export function RouteTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  return (
    <div key={pathname} className="route-fade">
      {children}
    </div>
  )
}
