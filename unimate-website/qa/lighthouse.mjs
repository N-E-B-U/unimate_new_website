import lighthouse from 'lighthouse'
import * as chromeLauncher from 'chrome-launcher'
import fs from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const BASE = process.env.BASE_URL || 'http://localhost:3002'
const PAGES = [
  { path: '/', slug: 'home' },
  { path: '/terms-of-use', slug: 'terms' },
]

const outDir = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'qa-screenshots')
await fs.mkdir(outDir, { recursive: true })

const chrome = await chromeLauncher.launch({
  chromeFlags: ['--headless=new', '--no-sandbox', '--disable-dev-shm-usage'],
})

const results = []
try {
  for (const page of PAGES) {
    const runnerResult = await lighthouse(
      BASE + page.path,
      {
        port: chrome.port,
        output: 'json',
        logLevel: 'error',
        onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
      },
      {
        extends: 'lighthouse:default',
        settings: {
          formFactor: 'mobile',
          screenEmulation: {
            mobile: true,
            width: 360,
            height: 780,
            deviceScaleFactor: 3,
            disabled: false,
          },
          throttlingMethod: 'simulate',
        },
      }
    )
    const lhr = runnerResult.lhr
    const scores = {
      path: page.path,
      performance:    Math.round((lhr.categories.performance?.score ?? 0) * 100),
      accessibility:  Math.round((lhr.categories.accessibility?.score ?? 0) * 100),
      bestPractices:  Math.round((lhr.categories['best-practices']?.score ?? 0) * 100),
      seo:            Math.round((lhr.categories.seo?.score ?? 0) * 100),
      cls:            lhr.audits['cumulative-layout-shift']?.numericValue ?? 0,
      lcp:            lhr.audits['largest-contentful-paint']?.numericValue ?? 0,
      tbt:            lhr.audits['total-blocking-time']?.numericValue ?? 0,
      fcp:            lhr.audits['first-contentful-paint']?.numericValue ?? 0,
    }
    results.push(scores)
    await fs.writeFile(resolve(outDir, `lh-${page.slug}.json`), JSON.stringify(lhr, null, 2))
  }
} finally {
  await chrome.kill()
}

const lines = ['# Lighthouse (mobile)\n', '| Page | Perf | A11y | BP | SEO | CLS | LCP | TBT | FCP |', '| --- | --- | --- | --- | --- | --- | --- | --- | --- |']
for (const r of results) {
  lines.push(
    `| ${r.path} | ${r.performance} | ${r.accessibility} | ${r.bestPractices} | ${r.seo} | ${r.cls.toFixed(3)} | ${Math.round(r.lcp)}ms | ${Math.round(r.tbt)}ms | ${Math.round(r.fcp)}ms |`
  )
}
const text = lines.join('\n')
await fs.writeFile(resolve(outDir, 'lighthouse.md'), text)
console.log(text)
