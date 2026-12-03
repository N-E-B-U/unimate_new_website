import type { Metadata } from 'next'
import { Anton, Noto_Sans_Georgian } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { GlobalBackground } from '@/components/layout/GlobalBackground'
import { InteractionsRoot } from '@/components/layout/InteractionsRoot'
import { RouteTransition } from '@/components/layout/RouteTransition'
import { themeScript } from '@/lib/theme-script'

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
  display: 'swap',
})

const notoGeorgian = Noto_Sans_Georgian({
  weight: ['400', '500', '700'],
  subsets: ['georgian'],
  variable: '--font-noto-georgian',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Unimate — Where Students Meet Opportunities',
  description:
    'A community-driven platform designed for students to connect, build communities, and participate in various activities.',
  openGraph: {
    title: 'Unimate — Where Students Meet Opportunities',
    description:
      'Discover friends and communities based on your interests and hobbies.',
    url: 'https://unimate.ge',
    siteName: 'Unimate',
    locale: 'en_US',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${notoGeorgian.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/* Runs before paint so --text / --bg resolve correctly on first frame. */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        {/* Preload the hero AVIF so LCP starts fetching before JS parses. */}
        <link
          rel="preload"
          as="image"
          type="image/avif"
          // @ts-expect-error — React's typings don't have imagesrcset / imagesizes yet; browsers do.
          imagesrcset="/images/hero-phones-2-720.avif 720w, /images/hero-phones-2-1240.avif 1240w"
          imagesizes="(max-width: 768px) 92vw, (max-width: 1280px) 48vw, 620px"
          fetchPriority="high"
        />
      </head>
      <body className="relative flex min-h-screen flex-col" suppressHydrationWarning>
        <a href="#main-content" className="skip-link">Skip to main content</a>

        <GlobalBackground />
        <InteractionsRoot />

        <Header />
        <main id="main-content" className="relative z-10 flex-1">
          <RouteTransition>{children}</RouteTransition>
        </main>
        <Footer />
      </body>
    </html>
  )
}
