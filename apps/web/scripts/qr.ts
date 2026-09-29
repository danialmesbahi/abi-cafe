/**
 * QR generator for table cards, posters, packaging.
 *
 *   npm run qr                        → menu QR (/m) + table cards for t1..t12
 *   npm run qr -- --codes t1,bar,poster-autumn --survey one-minute
 *
 * Output (apps/web/print/):
 *   qr-menu.svg                 bare vector QR (navy on white, ECC "H", 4-module quiet zone): for designers
 *   qr-menu-<code>.svg          per-table / per-campaign QR
 *   card-<code>.svg             A6 table card (fonts embedded)  → open in a browser to print, or
 *   card-<code>.pdf             print-ready PDF (when Playwright's Chromium is installed)
 *   qr-survey-<slug>.svg        survey QR (/s/<slug>)
 *
 * URLs are short on purpose (fewer modules → scans from further away, in dim café light).
 * The QR encodes NEXT_PUBLIC_SITE_URL: set the real domain before printing.
 */
import 'dotenv/config'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import QRCode from 'qrcode'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const out = path.resolve(dirname, '../print')
const SITE = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '')

const args = process.argv.slice(2)
const arg = (name: string) => {
  const i = args.indexOf(`--${name}`)
  return i >= 0 ? args[i + 1] : undefined
}
const codes = (arg('codes') ?? Array.from({ length: 12 }, (_, i) => `t${i + 1}`).join(','))
  .split(',')
  .map((c) => c.trim())
  .filter((c) => /^[a-z0-9-]{1,40}$/.test(c))
const survey = arg('survey')

const INK = '#1f2466'
const PAPER = '#f6efe4'

/** Build a crisp SVG QR as one path (no anti-aliasing seams between modules). */
function qrPath(text: string) {
  const qr = QRCode.create(text, { errorCorrectionLevel: 'H' })
  const n = qr.modules.size
  let d = ''
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (qr.modules.get(x, y)) d += `M${x} ${y}h1v1h-1z`
  return { d, n }
}

function bareSvg(text: string, { fg = INK, bg = '#ffffff' } = {}) {
  const { d, n } = qrPath(text)
  const q = 4 // quiet zone
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-q} ${-q} ${n + 2 * q} ${n + 2 * q}" shape-rendering="crispEdges" role="img" aria-label="${text}"><title>${text}</title><rect x="${-q}" y="${-q}" width="${n + 2 * q}" height="${n + 2 * q}" fill="${bg}"/><path fill="${fg}" d="${d}"/></svg>`
}

const font = (file: string) => fs.readFileSync(path.resolve(dirname, '../src/fonts', file)).toString('base64')
const logoInk = (() => {
  const svg = fs.readFileSync(path.resolve(dirname, '../public/brand/logo-mark.svg'), 'utf8')
  return { viewBox: svg.match(/viewBox="([^"]+)"/)![1]!, d: svg.match(/ d="([^"]+)"/)![1]! }
})()

/** A6 (105 × 148 mm) table card in the site's language: paper, ink, a stamp-framed QR. */
function tableCard(url: string, code: string) {
  const { d, n } = qrPath(url)
  const qrSize = 54 // mm
  const s = qrSize / n
  const pad = Math.max(3, 4 * s) // full 4-module quiet zone in white
  const faDigits = (x: string) => x.replace(/\d/g, (c) => '۰۱۲۳۴۵۶۷۸۹'[Number(c)]!)
  const label = code ? faDigits(code.replace(/^t(\d+)$/, 'میز $1')) : ''
  const perforations = Array.from({ length: 22 }, (_, i) => i)
  return `<svg xmlns="http://www.w3.org/2000/svg" width="105mm" height="148mm" viewBox="0 0 105 148">
<style>
@font-face{font-family:Lalezar;src:url(data:font/woff2;base64,${font('lalezar-arabic-400-normal.woff2')}) format('woff2')}
@font-face{font-family:Vazirmatn;src:url(data:font/woff2;base64,${font('vazirmatn-arabic-wght-normal.woff2')}) format('woff2');font-weight:100 900}
.d{font-family:Lalezar,Tahoma,sans-serif}.t{font-family:Vazirmatn,Tahoma,sans-serif}
</style>
<rect width="105" height="148" fill="${PAPER}"/>
<rect x="4" y="4" width="97" height="140" fill="none" stroke="${INK}" stroke-width="0.35"/>
<svg x="41" y="9" width="23" height="25" viewBox="${logoInk.viewBox}"><path fill="${INK}" fill-rule="evenodd" d="${logoInk.d}"/></svg>
<text x="52.5" y="47" text-anchor="middle" direction="rtl" class="d" font-size="15" fill="${INK}">منوی آبی</text>
<text x="52.5" y="54" text-anchor="middle" direction="rtl" class="t" font-size="4" font-weight="600" fill="#4b4f7a">دوربین گوشی را روی کد بگیرید</text>
<g transform="translate(${(105 - qrSize) / 2} ${62 + pad})">
  <rect x="${-pad}" y="${-pad}" width="${qrSize + 2 * pad}" height="${qrSize + 2 * pad}" fill="#fff"/>
  ${perforations.map((i) => { const step = (qrSize + 2 * pad) / 21; return `<circle cx="${-pad + step * i}" cy="${-pad}" r="0.9" fill="${PAPER}"/><circle cx="${-pad + step * i}" cy="${qrSize + pad}" r="0.9" fill="${PAPER}"/><circle cx="${-pad}" cy="${-pad + step * i}" r="0.9" fill="${PAPER}"/><circle cx="${qrSize + pad}" cy="${-pad + step * i}" r="0.9" fill="${PAPER}"/>` }).join('')}
  <g transform="scale(${s})" shape-rendering="crispEdges"><path fill="${INK}" d="${d}"/></g>
</g>
<text x="52.5" y="133" text-anchor="middle" class="t" font-size="3.4" fill="#4b4f7a" direction="ltr">${url.replace(/^https?:\/\//, '')}</text>
${label ? `<text x="52.5" y="140" text-anchor="middle" direction="rtl" class="d" font-size="5" fill="#b24f2b">${label}</text>` : ''}
</svg>`
}

async function main() {
  fs.mkdirSync(out, { recursive: true })
  if (/localhost|127\.0\.0\.1/.test(SITE)) console.warn(`⚠ NEXT_PUBLIC_SITE_URL is ${SITE}: set the production domain before printing.`)

  fs.writeFileSync(path.join(out, 'qr-menu.svg'), bareSvg(`${SITE}/m`))
  const cards: string[] = []
  for (const code of codes) {
    const url = `${SITE}/m/${code}`
    fs.writeFileSync(path.join(out, `qr-menu-${code}.svg`), bareSvg(url))
    const card = path.join(out, `card-${code}.svg`)
    fs.writeFileSync(card, tableCard(url, code))
    cards.push(card)
  }
  if (survey) fs.writeFileSync(path.join(out, `qr-survey-${survey}.svg`), bareSvg(`${SITE}/s/${survey}`))

  // Print-ready PDFs, if a Chromium is available (installed with Playwright for e2e tests).
  try {
    const { chromium } = await import('@playwright/test')
    const browser = await chromium.launch()
    const page = await browser.newPage()
    for (const card of cards) {
      await page.setContent(`<html><body style="margin:0">${fs.readFileSync(card, 'utf8')}</body></html>`)
      await page.pdf({ path: card.replace(/\.svg$/, '.pdf'), width: '105mm', height: '148mm', printBackground: true, pageRanges: '1' })
    }
    await browser.close()
    console.log(`PDF table cards written (${cards.length}).`)
  } catch {
    console.log('Playwright Chromium not available: SVG cards written (open in a browser to print).')
  }
  console.log(`QR files → ${out}`)
}

void main()
