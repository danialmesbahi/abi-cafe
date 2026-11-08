// Bozorgmehr's flavour map on the real menu: open it, pick a mood, capture each step.
import { chromium } from 'playwright'
const b = await chromium.launch({ channel: 'chrome' })
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: 'fa-IR' })
const page = await ctx.newPage()
const shot = async n => { await page.waitForTimeout(1200); await page.screenshot({ path: `out/screens/${n}.jpg`, type: 'jpeg', quality: 90 }); console.log('shot', n) }
await page.goto('http://localhost:3200/menu', { waitUntil: 'networkidle' }); await page.waitForTimeout(1200)
const face = page.locator('button:has(img[src*="bozorgmehr"])').last()
console.log('face buttons', await page.locator('button:has(img[src*="bozorgmehr"])').count())
await face.click({ timeout: 8000 }).catch(e => console.log('fail', e.message.slice(0, 60)))
await shot('ask-1')
const vis = async () => (await page.$$eval('[role=dialog] button, dialog button', els => els.filter(e => e.offsetParent).map(e => (e.getAttribute('aria-label') || e.textContent || '').trim().slice(0, 24))))
await page.locator('button', { hasText: 'نوشیدنی' }).last().click(); await shot('ask-2'); console.log('2:', (await vis()).join(' | '))
await page.locator('[role=dialog] button, dialog button', { hasText: 'خنک' }).first().click(); await shot('ask-3'); console.log('3:', (await vis()).join(' | '))
const v3 = (await vis()).filter(x => !/بستن|قبل/.test(x)); if (v3[0]) { await page.locator('[role=dialog] button, dialog button', { hasText: v3[0].slice(0, 4) }).first().click(); await shot('ask-4'); console.log('4:', (await vis()).join(' | ')) }
const v4 = (await vis()).filter(x => !/بستن|قبل/.test(x)); if (v4[0]) { await page.locator('[role=dialog] button, dialog button', { hasText: v4[0].slice(0, 4) }).first().click(); await shot('ask-5'); console.log('5:', (await vis()).join(' | ')) }
const labels = await page.$$eval('button', els => els.filter(e => e.offsetParent).map(e => (e.getAttribute('aria-label') || e.textContent || '').trim().slice(0, 24)))
console.log(labels.slice(-30).join(' | '))
await b.close()
