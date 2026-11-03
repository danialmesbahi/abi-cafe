// The site app's home-screen icon («شب بندر»), drawn from the vector logo mark and rendered to
// every size the phones ask for. Run from the repo root: node scripts/app-icon.cjs
// /brand is cached for a year, so a redrawn icon needs new file names (and manifest.ts/layout.tsx).
const fs = require('fs')
const path = require('path')
const sharp = require('sharp')

const brand = path.join(__dirname, '../apps/web/public/brand')
const d = fs.readFileSync(path.join(brand, 'logo-mark.svg'), 'utf8').match(/ d="([^"]+)"/)[1]

// the mark's own box is 63 36 473 510: centred, its height a share of the 1024 canvas
const mark = (fill, h, cy) => {
  const s = (1024 * h) / 510
  return `<g transform="translate(${512 - (473 * s) / 2} ${cy - (510 * s) / 2}) scale(${s}) translate(-63 -36)"><path fill="${fill}" fill-rule="evenodd" d="${d}"/></g>`
}
const waves = [0, 1, 2]
  .map((i) => `<path d="M-20 ${850 + i * 46} q 64 -26 128 0${' t 128 0'.repeat(8)}" fill="none" stroke="#98bfe2" stroke-opacity="${0.34 - i * 0.06}" stroke-width="10" stroke-linecap="round"/>`)
  .join('')
// blue hour over the harbour (abi-700 → 900 → 950), a sky glow behind the cream mark, the saffron
// moon and three rows of sea; everything sits inside the maskable safe circle
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">
<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b5690"/><stop offset=".55" stop-color="#1b2563"/><stop offset="1" stop-color="#0e1238"/></linearGradient>
<radialGradient id="l" cx=".5" cy=".42" r=".5"><stop offset="0" stop-color="#6fa5d4" stop-opacity=".38"/><stop offset="1" stop-color="#6fa5d4" stop-opacity="0"/></radialGradient></defs>
<rect width="1024" height="1024" fill="url(#g)"/><rect width="1024" height="1024" fill="url(#l)"/>
<circle cx="744" cy="236" r="34" fill="#e6b43f"/>${waves}${mark('#f4e5bf', 0.52, 470)}</svg>`

const corners = (n) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${n}"><rect width="${n}" height="${n}" rx="${n * 0.225}" fill="#fff"/></svg>`)
const out = path.join(brand, 'app')
;(async () => {
  const full = (n) => sharp(Buffer.from(svg)).resize(n).png({ compressionLevel: 9, palette: false })
  // maskable (Android crops it to its own shape) and the iPhone's (iOS rounds it): full bleed
  await full(192).toFile(path.join(out, 'abi-maskable-192.png'))
  await full(512).toFile(path.join(out, 'abi-maskable-512.png'))
  await full(180).flatten({ background: '#0e1238' }).toFile(path.join(out, 'abi-apple-touch.png'))
  // «any»: shown as it is (Chrome on a computer, some launchers), so it brings its own corners
  for (const n of [192, 512]) {
    const b = await full(n).toBuffer()
    await sharp(b).composite([{ input: corners(n), blend: 'dest-in' }]).png({ compressionLevel: 9 }).toFile(path.join(out, `abi-icon-${n}.png`))
  }
})()
