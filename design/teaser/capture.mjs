// Captures real phone screens of the site (main preview on :3200) for the teaser.
//   node capture.mjs <path> <name> [fullPage]
import { chromium } from 'playwright'
const [p, name, full] = process.argv.slice(2)
const b = await chromium.launch({ channel: 'chrome' })
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: 'fa-IR' })
const page = await ctx.newPage()
await page.goto('http://localhost:3200' + p, { waitUntil: 'networkidle' })
await page.waitForTimeout(1500)
if (full) { // let lazy images load
  const h = await page.evaluate(() => document.body.scrollHeight)
  for (let y = 0; y < h; y += 500) { await page.evaluate(y => scrollTo(0, y), y); await page.waitForTimeout(250) }
  await page.evaluate(() => scrollTo(0, 0)); await page.waitForTimeout(800)
}
await page.screenshot({ path: `out/screens/${name}.jpg`, type: 'jpeg', quality: 88, fullPage: !!full })
console.log(name, await page.evaluate(() => document.body.scrollHeight))
await b.close()
