// Minimal league cards, two directions (A «شفق»: soft colour light + one line motif; B «پوستر»: flat colour + one big shape).
// Drawn as SVG from the café's palette only, rendered with Playwright, grain baked in. No text in the art.
// Run from the repo root: node design/generated/v2/cards/min/gen.cjs
const fs = require('fs'), path = require('path')
const root = process.cwd(), req = (m) => require(path.join(root, 'node_modules', m))
const { chromium } = req('playwright')
const OUT = path.join(root, 'design/generated/v2/cards/min')
const W = 1200, H = 800
const C = { sky: '#6fa5d4', cobalt: '#2b5690', night: '#0e1238', navy: '#1b2563', cream: '#f4e5bf', paper: '#f6f1e6', saffron: '#e6b43f', siniz: '#1f7074', brick: '#aa4a3a' }
const LOGO = /d="([^"]+)"/.exec(fs.readFileSync(path.join(root, 'apps/web/public/brand/logo-mark.svg'), 'utf8'))[1]
const FLUKE = 'M0 20C-.6 16-1.2 13-2.4 11C-4.5 9.5-8 8.6-12 5.2C-10 4.4-7 4.2-4.6 5C-2.6 5.6-1 6.6 0 8.2C1 6.6 2.6 5.6 4.6 5C7 4.2 10 4.4 12 5.2C8 8.6 4.5 9.5 2.4 11C1.2 13 .6 16 0 20Z'

const defs = `
<symbol id="logo" viewBox="63 36 473 510"><path fill-rule="evenodd" d="${LOGO}"/></symbol>
<symbol id="fluke" viewBox="-12.5 0 25 21"><path d="${FLUKE}"/></symbol>
<filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .9 -.35"/></filter>
<filter id="blur" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="120"/></filter>
<filter id="glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<linearGradient id="holo" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.sky}"/><stop offset=".3" stop-color="${C.cream}"/><stop offset=".5" stop-color="${C.saffron}"/><stop offset=".7" stop-color="${C.brick}"/><stop offset="1" stop-color="${C.siniz}"/></linearGradient>
<linearGradient id="holoLine" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="740" y2="0"><stop offset="0" stop-color="${C.sky}"/><stop offset=".35" stop-color="${C.cream}"/><stop offset=".55" stop-color="${C.saffron}"/><stop offset=".8" stop-color="${C.brick}"/><stop offset="1" stop-color="${C.siniz}"/></linearGradient>
<linearGradient id="sheen" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".10"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient>`

const logo = (fill, op = 1) => `<use href="#logo" x="${W - 70 - 58}" y="58" width="58" height="63" fill="${fill}" opacity="${op}"/>`
const ring = (stroke, op = 1) => `<g opacity="${op}"><circle cx="99" cy="89" r="27" fill="none" stroke="${stroke}" stroke-width="2.5"/><circle cx="99" cy="89" r="6" fill="${stroke}"/></g>`
const finish = ``

/* the five motifs, each kept on the left two thirds: the card's words sit low on the right */
const M = {
  wave: {
    line: (c) => [0, 1, 2].map((i) => `<path d="M-40 ${470 + i * 70}C80 ${470 + i * 70} 140 ${330 + i * 70} 280 ${330 + i * 70}S480 ${470 + i * 70} 620 ${470 + i * 70}S820 ${330 + i * 70} 860 ${360 + i * 70}" fill="none" stroke="${c}" stroke-width="${10 - i * 2}" stroke-linecap="round" opacity="${1 - i * .25}"/>`).join(''),
    flat: (c, base, acc) => `<path d="M-20 820V600C120 600 240 300 430 290C540 284 610 350 600 430C592 490 530 505 505 462C490 436 505 410 530 415C500 470 470 560 600 610C700 650 780 720 830 820Z" fill="${c}"/><circle cx="720" cy="200" r="46" fill="${acc}"/>`,
  },
  moon: {
    line: (c) => `<circle cx="340" cy="330" r="160" fill="none" stroke="${c}" stroke-width="10"/><path d="M60 560H640" stroke="${c}" stroke-width="6" stroke-linecap="round"/>` + [0, 1, 2, 3].map((i) => `<path d="M${340 - (150 - i * 32)} ${605 + i * 40}H${340 + (150 - i * 32)}" stroke="${c}" stroke-width="${8 - i * 1.5}" stroke-linecap="round" opacity="${.9 - i * .18}"/>`).join(''),
    flat: (c, base, acc) => `<circle cx="340" cy="330" r="190" fill="${c}"/><rect x="-20" y="560" width="760" height="260" fill="${base}"/>` + [0, 1, 2, 3, 4].map((i) => `<rect x="${340 - (200 - i * 36)}" y="${590 + i * 40}" width="${2 * (200 - i * 36)}" height="${18 - i * 2}" rx="9" fill="${c}" opacity="${.85 - i * .14}"/>`).join('') + `<path d="M-20 560H740" stroke="${acc}" stroke-width="4"/>`,
  },
  sail: {
    line: (c) => `<path d="M150 330L600 105L470 610Z" fill="none" stroke="${c}" stroke-width="10" stroke-linejoin="round"/><path d="M420 230V640" stroke="${c}" stroke-width="7"/><path d="M70 590Q115 650 180 650H600L660 600L615 715H190Q120 690 70 590Z" fill="none" stroke="${c}" stroke-width="10" stroke-linejoin="round"/>`,
    flat: (c, base, acc) => `<path d="M130 330L620 80L480 620Z" fill="${c}"/><path d="M110 340L640 70" stroke="${acc}" stroke-width="12" stroke-linecap="round"/><path d="M430 210V650" stroke="${acc}" stroke-width="10"/><path d="M40 590Q100 660 180 660H620L690 600L635 740H195Q100 710 40 590Z" fill="${acc}"/>`,
  },
  rings: {
    line: (c, acc) => [70, 140, 210, 280, 350].map((r, i) => `<circle cx="330" cy="430" r="${r}" fill="none" stroke="${c}" stroke-width="${8 - i * 1.2}" opacity="${1 - i * .17}"/>`).join('') + `<circle cx="330" cy="430" r="16" fill="${acc}"/>`,
    flat: (c, base, acc, c2) => [420, 330, 240, 150].map((r, i) => `<circle cx="300" cy="460" r="${r}" fill="${i % 2 ? c2 : c}"/>`).join('') + `<circle cx="300" cy="460" r="60" fill="${base}"/><circle cx="300" cy="460" r="22" fill="${acc}"/>`,
  },
  tail: {
    line: (c) => `<g filter="url(#glow)"><use href="#fluke" x="140" y="118" width="420" height="525" fill="none" stroke="${c}" stroke-width=".32"/></g><path d="M40 540H660" stroke="${c}" stroke-width="6" stroke-linecap="round"/>` + [0, 1, 2].map((i) => `<ellipse cx="350" cy="${575 + i * 38}" rx="${200 - i * 50}" ry="${10 - i * 2}" fill="none" stroke="${c}" stroke-width="${5 - i}" opacity="${.8 - i * .2}"/>`).join('') + [[650, 170], [720, 300], [600, 250], [170, 160], [100, 330], [520, 90]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${4 + (i % 3) * 2}" fill="${c}"/>`).join(''),
    flat: (c, base, acc) => `<use href="#fluke" x="80" y="64" width="540" height="545" fill="url(#holo)"/><rect x="-20" y="540" width="760" height="280" fill="${base}"/><path d="M-20 540H740" stroke="url(#holoLine)" stroke-width="5"/>` + [0, 1, 2].map((i) => `<ellipse cx="350" cy="${572 + i * 38}" rx="${230 - i * 55}" ry="${11 - i * 2}" fill="none" stroke="url(#holoLine)" stroke-width="${6 - i * 1.5}" opacity="${.9 - i * .2}"/>`).join('') + [[700, 140], [760, 260], [650, 330], [160, 140], [90, 420], [560, 110]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${3 + (i % 3) * 2}" fill="${acc}"/>`).join(''),
  },
}

const LEAGUES = ['mowj', 'madd', 'toofan', 'omgh', 'nahang']
const A = {
  mowj: { base: '#0d3a45', blobs: [[C.siniz, 260, 220, 380], [C.sky, 560, 120, 260], [C.cream, 120, 640, 160]], motif: 'wave', ink: C.cream },
  madd: { base: '#12204f', blobs: [[C.cobalt, 300, 300, 420], [C.sky, 620, 140, 240], [C.cream, 320, 360, 120]], motif: 'moon', ink: C.cream },
  toofan: { base: '#341820', blobs: [[C.brick, 280, 260, 420], [C.saffron, 520, 120, 220], [C.cobalt, 120, 700, 220]], motif: 'sail', ink: C.cream },
  omgh: { base: '#0a1230', blobs: [[C.siniz, 320, 440, 380], [C.cobalt, 120, 140, 260], [C.sky, 520, 640, 140]], motif: 'rings', ink: C.sky, acc: C.saffron },
  nahang: { base: '#0b0f2e', blobs: [[C.saffron, 200, 160, 220], [C.brick, 520, 220, 220], [C.siniz, 300, 560, 260], [C.sky, 640, 520, 180]], motif: 'tail', ink: C.cream },
}
const B = {
  mowj: { base: C.siniz, shape: C.sky, acc: C.cream, motif: 'wave' },
  madd: { base: C.cobalt, shape: C.cream, acc: C.sky, motif: 'moon' },
  toofan: { base: C.brick, shape: C.saffron, acc: C.night, motif: 'sail' },
  omgh: { base: C.navy, shape: C.siniz, shape2: C.cobalt, acc: C.saffron, motif: 'rings' },
  nahang: { base: C.night, shape: '', acc: C.cream, motif: 'tail' },
}

const svgA = (k) => { const p = A[k]; return `<rect width="${W}" height="${H}" fill="${p.base}"/><g filter="url(#blur)">${p.blobs.map(([c, x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity=".85"/>`).join('')}</g>${M[p.motif].line(p.ink, p.acc || C.saffron)}${logo(C.cream, .92)}${ring(C.cream, .7)}${finish}` }
const svgB = (k) => { const p = B[k]; return `<rect width="${W}" height="${H}" fill="${p.base}"/>${M[p.motif].flat(p.shape, p.base, p.acc, p.shape2)}${logo(C.cream)}${ring(p.acc === C.night || p.motif === 'rings' ? C.cream : p.acc, .9)}${finish}` }

const page = (inner) => `<!doctype html><body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="display:block"><defs>${defs}</defs>${inner}</svg>`

;(async () => {
  const b = await chromium.launch(process.env.PW_CHROMIUM ? { executablePath: process.env.PW_CHROMIUM } : {})
  const p = await b.newPage({ viewport: { width: W, height: H } })
  for (const [dir, fn] of [['a', svgA], ['b', svgB]]) {
    fs.mkdirSync(path.join(OUT, dir), { recursive: true })
    for (const [i, k] of LEAGUES.entries()) {
      await p.setContent(page(fn(k)))
      await p.screenshot({ path: path.join(OUT, dir, `${i + 1}-${k}.png`) })
    }
  }
  await b.close()
  // the chosen set (B «پوستر») for the site: a new folder, since /brand is cached for a year
  const sharp = require(require.resolve('sharp', { paths: [root, path.join(root, 'apps/web')] })), WEB = path.join(root, 'apps/web/public/brand/cards/v2')
  fs.mkdirSync(WEB, { recursive: true })
  for (const [i, k] of LEAGUES.entries()) await sharp(path.join(OUT, 'b', `${i + 1}-${k}.png`)).webp({ nearLossless: true, quality: 80, effort: 6 }).toFile(path.join(WEB, `${k}.webp`))
  console.log('ok')
})()
