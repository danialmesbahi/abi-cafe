// Dev helper: full-page screenshots in real Chromium (mobile + desktop).
//   node scripts/shot.mjs /journal out-name [--scroll=0.4]
import { chromium, devices } from '@playwright/test'

const [path = '/', name = 'page'] = process.argv.slice(2)
const base = process.env.SHOT_BASE || 'http://localhost:3000'
const out = (s) => `../../design/generated/v2/_${name}-${s}.png`
const b = await chromium.launch()
for (const [label, opts] of [
  ['m', { ...devices['Pixel 7'] }],
  ['d', { viewport: { width: 1440, height: 900 } }],
]) {
  const ctx = await b.newContext({ ...opts, reducedMotion: 'reduce' })
  const p = await ctx.newPage()
  await p.goto(base + path, { waitUntil: 'networkidle' })
  await p.waitForTimeout(1200)
  await p.screenshot({ path: out(label), fullPage: true })
  await ctx.close()
}
await b.close()
console.log('ok')
