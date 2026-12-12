// Real interactions on the menu: items into the tray, then «چی سفارش بدم؟» (Bozorgmehr's flavour map).
import { chromium } from 'playwright'
const b = await chromium.launch({ channel: 'chrome' })
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: 'fa-IR' })
const page = await ctx.newPage()
const shot = async n => { await page.waitForTimeout(900); await page.screenshot({ path: `out/screens/${n}.jpg`, type: 'jpeg', quality: 90 }); console.log('shot', n) }
await page.goto('http://localhost:3200/menu', { waitUntil: 'networkidle' }); await page.waitForTimeout(1200)
await shot('menu-top')
const adds = page.locator('button[aria-label^="افزودن"]')
console.log('add buttons', await adds.count())
for (let i = 0; i < 3; i++) { const btn = adds.nth(i); await btn.scrollIntoViewIfNeeded(); await page.evaluate(() => scrollBy(0, -250)); await page.waitForTimeout(300); await btn.tap().catch(e => console.log('tap fail', e.message.slice(0, 80))); await page.waitForTimeout(700); await shot('tray-' + (i + 1)) }
await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(600)
const ask = page.getByText('چی سفارش بدم؟').first()
await ask.tap().catch(e => console.log('ask fail', e.message.slice(0, 80))); await shot('ask-1')
const opts = await page.$$eval('[role=dialog] button, dialog button', els => els.map(e => (e.getAttribute('aria-label') || e.textContent || '').trim().slice(0, 25)))
console.log('dialog:', opts.join(' | '))
await b.close()
