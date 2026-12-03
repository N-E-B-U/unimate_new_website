// Playwright QA runner: screenshots at 360/768/1440 in dark+light,
// horizontal-scroll check at 360, and axe audit per page/theme.
// Writes PNGs to qa-screenshots/ and prints a markdown report to stdout.

import { chromium } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import fs from 'node:fs/promises'

const BASE = process.env.BASE_URL || 'http://localhost:3002'
const ROUTES = [
  { path: '/', slug: 'home' },
  { path: '/about-us', slug: 'about' },
  { path: '/contact-us', slug: 'contact' },
  { path: '/faq', slug: 'faq' },
  { path: '/join-us', slug: 'join' },
  { path: '/terms-of-use', slug: 'terms' },
  { path: '/privacy-policy', slug: 'privacy' },
  { path: '/child-safety-standards', slug: 'child-safety' },
]
const VIEWPORTS = [
  { name: '360',  width: 360,  height: 780  },
  { name: '768',  width: 768,  height: 1024 },
  { name: '1440', width: 1440, height: 900  },
]
const THEMES = ['dark', 'light']

const outDir = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'qa-screenshots')
await fs.mkdir(outDir, { recursive: true })

const report = {
  hScroll: [],       // { route, width, theme, overflow } where overflow > 0
  axe: [],           // { route, theme, violations: [{id, impact, nodes}] }
  errors: [],
}

const browser = await chromium.launch()

for (const theme of THEMES) {
  for (const route of ROUTES) {
    for (const vp of VIEWPORTS) {
      const context = await browser.newContext({
        viewport: { width: vp.width, height: vp.height },
        colorScheme: theme === 'dark' ? 'dark' : 'light',
        deviceScaleFactor: 1,
        reducedMotion: 'no-preference',
      })
      const page = await context.newPage()
      // Force the theme via the pre-hydration script path: set localStorage before load.
      await page.addInitScript((t) => { try { localStorage.setItem('theme', t) } catch {} }, theme)

      try {
        await page.goto(BASE + route.path, { waitUntil: 'networkidle', timeout: 30_000 })
        await page.waitForTimeout(400) // let fonts settle

        // Trigger IntersectionObserver reveals by scrolling the full page then back.
        await page.evaluate(async () => {
          const step = Math.max(200, window.innerHeight * 0.8)
          const max = document.documentElement.scrollHeight
          for (let y = 0; y < max; y += step) {
            window.scrollTo(0, y)
            await new Promise((r) => requestAnimationFrame(() => r(null)))
          }
          // Force-mark anything still hidden so screenshots show the designed layout.
          document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-revealed'))
          window.scrollTo(0, 0)
          await new Promise((r) => setTimeout(r, 150))
        })

        // Screenshot
        const shotPath = resolve(outDir, `${route.slug}__${vp.name}__${theme}.png`)
        await page.screenshot({ path: shotPath, fullPage: true })

        // Horizontal scroll check (360 only, per prompt)
        if (vp.width === 360) {
          const overflow = await page.evaluate(() => {
            const doc = document.documentElement
            return Math.max(0, doc.scrollWidth - doc.clientWidth)
          })
          if (overflow > 0) {
            report.hScroll.push({ route: route.path, width: vp.width, theme, overflow })
          }
        }

        // Axe run (only at 1440 — rules are viewport-independent for contrast/aria)
        if (vp.width === 1440) {
          const results = await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
            .analyze()
          if (results.violations.length) {
            report.axe.push({
              route: route.path,
              theme,
              violations: results.violations.map((v) => ({
                id: v.id,
                impact: v.impact,
                help: v.help,
                count: v.nodes.length,
                sample: v.nodes[0]?.target?.join(' ') ?? '',
              })),
            })
          }
        }
      } catch (e) {
        report.errors.push({ route: route.path, theme, vp: vp.name, error: String(e) })
      } finally {
        await context.close()
      }
    }
  }
}

await browser.close()

// Report
const lines = []
lines.push('# QA Report\n')
lines.push(`Base: ${BASE}  \nRoutes: ${ROUTES.length}  Viewports: ${VIEWPORTS.map(v => v.name).join(', ')}  Themes: ${THEMES.join(', ')}\n`)

lines.push('## Horizontal scroll at 360px')
if (!report.hScroll.length) lines.push('- OK: no horizontal overflow on any route in either theme.')
else report.hScroll.forEach((h) => lines.push(`- ❌ ${h.route} (${h.theme}): overflow ${h.overflow}px`))
lines.push('')

lines.push('## axe violations (1440px, each theme)')
if (!report.axe.length) lines.push('- OK: no WCAG 2.1 A/AA violations across all pages, both themes.')
else {
  for (const entry of report.axe) {
    lines.push(`### ${entry.route} — ${entry.theme}`)
    entry.violations.forEach((v) => {
      lines.push(`- [${v.impact ?? 'minor'}] **${v.id}** × ${v.count} — ${v.help}`)
      if (v.sample) lines.push(`  - e.g. \`${v.sample}\``)
    })
  }
}
lines.push('')

if (report.errors.length) {
  lines.push('## Errors')
  report.errors.forEach((e) => lines.push(`- ${e.route} (${e.theme}, ${e.vp}): ${e.error}`))
}

const text = lines.join('\n')
await fs.writeFile(resolve(outDir, 'report.md'), text)
console.log(text)
