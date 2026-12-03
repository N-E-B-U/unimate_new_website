// Run Lighthouse N times against a path, report per-run + median per metric.
import lighthouse from 'lighthouse'
import * as chromeLauncher from 'chrome-launcher'
import fs from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const BASE = process.env.BASE_URL || 'http://localhost:3002'
const PATH = process.argv[2] || '/'
const N = parseInt(process.argv[3] || '3', 10)
const outDir = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'qa-screenshots')
await fs.mkdir(outDir, { recursive: true })

const chrome = await chromeLauncher.launch({
  chromeFlags: ['--headless=new', '--no-sandbox', '--disable-dev-shm-usage'],
})

const runs = []
try {
  for (let i = 0; i < N; i++) {
    const r = await lighthouse(
      BASE + PATH,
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
    const lhr = r.lhr
    runs.push({
      perf: Math.round((lhr.categories.performance?.score ?? 0) * 100),
      a11y: Math.round((lhr.categories.accessibility?.score ?? 0) * 100),
      bp:   Math.round((lhr.categories['best-practices']?.score ?? 0) * 100),
      seo:  Math.round((lhr.categories.seo?.score ?? 0) * 100),
      cls:  lhr.audits['cumulative-layout-shift']?.numericValue ?? 0,
      lcp:  lhr.audits['largest-contentful-paint']?.numericValue ?? 0,
      tbt:  lhr.audits['total-blocking-time']?.numericValue ?? 0,
      fcp:  lhr.audits['first-contentful-paint']?.numericValue ?? 0,
    })
  }
} finally {
  await chrome.kill()
}

const median = (xs) => {
  const s = [...xs].sort((a, b) => a - b)
  const m = Math.floor(s.length / 2)
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2
}
const m = {
  perf: median(runs.map((r) => r.perf)),
  a11y: median(runs.map((r) => r.a11y)),
  bp:   median(runs.map((r) => r.bp)),
  seo:  median(runs.map((r) => r.seo)),
  cls:  median(runs.map((r) => r.cls)),
  lcp:  median(runs.map((r) => r.lcp)),
  tbt:  median(runs.map((r) => r.tbt)),
  fcp:  median(runs.map((r) => r.fcp)),
}

const lines = []
lines.push(`# Lighthouse ${N}× — ${PATH}\n`)
lines.push('| Run | Perf | A11y | BP | SEO | CLS | LCP | TBT | FCP |')
lines.push('| --- | --- | --- | --- | --- | --- | --- | --- | --- |')
runs.forEach((r, i) => {
  lines.push(`| ${i + 1} | ${r.perf} | ${r.a11y} | ${r.bp} | ${r.seo} | ${r.cls.toFixed(3)} | ${Math.round(r.lcp)}ms | ${Math.round(r.tbt)}ms | ${Math.round(r.fcp)}ms |`)
})
lines.push(`| **med** | **${m.perf}** | ${m.a11y} | ${m.bp} | ${m.seo} | ${m.cls.toFixed(3)} | **${Math.round(m.lcp)}ms** | ${Math.round(m.tbt)}ms | ${Math.round(m.fcp)}ms |`)

const text = lines.join('\n')
const slug = PATH.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'root'
await fs.writeFile(resolve(outDir, `lh-${slug}-x${N}.md`), text)
console.log(text)
