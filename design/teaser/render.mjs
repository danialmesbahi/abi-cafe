// Renders film/index.html frame by frame into ffmpeg.
//   node render.mjs stills 1 4.5 12 …   → out/stills/t-<sec>.jpg (quick look)
//   node render.mjs video [fps] [from] [to] → out/film-silent.mp4
import { chromium } from 'playwright'; import { spawn } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path'
const [mode = 'video', ...rest] = process.argv.slice(2)
const FILM = process.env.FILM ?? 'film', OUT = process.env.OUT ?? 'out/film-silent.mp4', SDIR = process.env.SDIR ?? 'out/stills'
const url = 'file://' + path.resolve(FILM + '/index.html')
const browser = await chromium.launch({ channel: 'chrome', args: ['--disable-web-security', '--allow-file-access-from-files'] })
const vertical = FILM === 'film2'
const page = await browser.newPage({ viewport: vertical ? { width: 1080, height: 1920 } : { width: 1920, height: 1080 }, deviceScaleFactor: 1 })
page.on('pageerror', e => console.error('page error:', e.message))
await page.goto(url); await page.evaluate(() => window.ready)
const stage = await page.$('#stage')
if (mode === 'stills') {
  fs.mkdirSync(SDIR, { recursive: true })
  for (const s of rest) { await page.evaluate(t => seek(t), +s); await stage.screenshot({ path: `${SDIR}/t-${s}.jpg`, type: 'jpeg', quality: 80 }) }
} else {
  const fps = +(rest[0] ?? 30), end = await page.evaluate(() => window.TLend)
  const from = +(rest[1] ?? 0), to = +(rest[2] ?? end), n = Math.round((to - from) * fps)
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', OUT], { stdio: ['pipe', 'inherit', 'inherit'] })
  const t0 = Date.now()
  for (let i = 0; i < n; i++) {
    await page.evaluate(t => seek(t), from + i / fps)
    const buf = await stage.screenshot({ type: 'jpeg', quality: 94 })
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r))
    if (i % 150 === 0) console.log(`frame ${i}/${n}  ${((Date.now() - t0) / 1000).toFixed(0)}s`)
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); console.log('done', n, 'frames')
}
await browser.close()
