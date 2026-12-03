// Capture Contact + Join at 360, rest + focus + autofilled states.
import { chromium } from '@playwright/test'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import fs from 'node:fs/promises'

const BASE = process.env.BASE_URL || 'http://localhost:3002'
const outDir = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'qa-screenshots', 'forms')
await fs.mkdir(outDir, { recursive: true })

const browser = await chromium.launch()

for (const theme of ['dark', 'light']) {
  const context = await browser.newContext({
    viewport: { width: 360, height: 780 },
    deviceScaleFactor: 2,
  })
  const page = await context.newPage()
  await page.addInitScript((t) => { try { localStorage.setItem('theme', t) } catch {} }, theme)

  for (const route of ['/contact-us', '/join-us']) {
    await page.goto(BASE + route, { waitUntil: 'networkidle' })
    await page.waitForTimeout(400)

    // Rest state — labels should sit INSIDE each field.
    await page.locator('body').evaluate(() => window.scrollTo(0, 0))
    await page.screenshot({
      path: resolve(outDir, `${route.replace(/\//g, '')}__rest__${theme}.png`),
      clip: { x: 0, y: 0, width: 360, height: Math.min(800, (await (async () => (await (await (await (page)).evaluateHandle(() => document.documentElement)).jsonValue()))().length) || 800) },
    }).catch(() => {})
    await page.screenshot({
      path: resolve(outDir, `${route.replace(/\//g, '')}__rest__${theme}.png`),
      fullPage: true,
    })

    // Simulate autofill-like value injection via JS setting + firing input event.
    const emailField = page.locator('input[name=email]').first()
    if (await emailField.count()) {
      await emailField.evaluate((el) => {
        const inp = el
        inp.value = '[email protected]'
        inp.dispatchEvent(new Event('input', { bubbles: true }))
        inp.dispatchEvent(new Event('change', { bubbles: true }))
      })
      // Blur to settle state
      await page.locator('body').click({ position: { x: 10, y: 10 } })
      await page.waitForTimeout(150)
      await page.screenshot({
        path: resolve(outDir, `${route.replace(/\//g, '')}__filled__${theme}.png`),
        fullPage: true,
      })
    }
  }

  await context.close()
}

await browser.close()
console.log('Form screenshots written to', outDir)
