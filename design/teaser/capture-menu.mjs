// Menu screens: a tall strip of the first part of the menu (for a thumb-scroll), plus the flavour map key.
import { chromium } from 'playwright'
const b = await chromium.launch({ channel: 'chrome' })
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: 'fa-IR' })
const page = await ctx.newPage()
await page.goto('http://localhost:3200/menu', { waitUntil: 'networkidle' }); await page.waitForTimeout(1500)
for (let y = 0; y < 5200; y += 400) { await page.evaluate(y => scrollTo(0, y), y); await page.waitForTimeout(200) }
await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(800)
await page.screenshot({ path: 'out/screens/menu.jpg', type: 'jpeg', quality: 88, fullPage: true, clip: { x: 0, y: 0, width: 390, height: 5000 } })
const btns = await page.$$eval('button, a', els => els.map(e => (e.getAttribute('aria-label') || e.textContent || '').trim().slice(0, 30)).filter(Boolean))
console.log([...new Set(btns)].slice(0, 80).join(' | '))
await b.close()
