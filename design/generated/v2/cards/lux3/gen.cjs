// Five rank-card masters: a quiet monogram ground and one hero motif, built from the real logo and the approved footer whale.
// Run from the repo root: node design/generated/v2/cards/lux3/gen.cjs
const fs = require('fs'), path = require('path')
const root = process.cwd(), req = (m) => require(path.join(root, 'node_modules', m))
const sharp = req('sharp'), { chromium } = req('playwright')
const OUT = path.join(root, 'design/generated/v2/cards/lux3/masters')
const W = 900, H = 600
const C = { n950: '#0e1238', n900: '#1b2563', n800: '#223f73', n700: '#2b5690', n500: '#4d88c0', n300: '#98bfe2', n50: '#f1f6fb', cream: '#f4e5bf', paper: '#f6f1e6', saffron: '#e6b43f', brass: '#85600a', siniz: '#1f7074' }
const LOGO = /d="([^"]+)"/.exec(fs.readFileSync(path.join(root, 'apps/web/public/brand/logo-mark.svg'), 'utf8'))[1]
const FLUKE = 'M0 20C-.6 16-1.2 13-2.4 11C-4.5 9.5-8 8.6-12 5.2C-10 4.4-7 4.2-4.6 5C-2.6 5.6-1 6.6 0 8.2C1 6.6 2.6 5.6 4.6 5C7 4.2 10 4.4 12 5.2C8 8.6 4.5 9.5 2.4 11C1.2 13 .6 16 0 20Z'
const whaleSrc = path.join(root, 'apps/web/public/brand/footer/whale-1000.webp')
let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647

const DEFS = `<symbol id="logo" viewBox="63 36 473 510"><path fill-rule="evenodd" d="${LOGO}"/></symbol>
<symbol id="fluke" viewBox="-12.5 0 25 21"><path d="${FLUKE}"/></symbol>
<symbol id="star" viewBox="-10 -10 20 20"><path d="M0-9.5Q1.1-1.1 9.5 0Q1.1 1.1 0 9.5Q-1.1 1.1-9.5 0Q-1.1-1.1 0-9.5Z"/></symbol>
<symbol id="wave" viewBox="-12 -12 24 24"><circle r="10.6" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M-7.4 1.6Q-5.4-2.4-3.2 .4Q-1 3.2 1 0Q3-3.2 5.2 .2Q6.4 2 7.6 1" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></symbol>
<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.brass}"/><stop offset=".35" stop-color="${C.saffron}"/><stop offset=".55" stop-color="${C.cream}"/><stop offset=".75" stop-color="${C.saffron}"/><stop offset="1" stop-color="${C.brass}"/></linearGradient>`

const LOGO_S = 66, LOGO_Y = 58, CY = LOGO_Y + (LOGO_S * 1.08) / 2, MARG = 60
const logo = (f) => `<use href="#logo" x="${W - MARG - LOGO_S}" y="${LOGO_Y}" width="${LOGO_S}" height="${LOGO_S * 1.08}" fill="${f}"/>`
const medallion = (f) => { const cx = MARG + LOGO_S / 2; return `<circle cx="${cx}" cy="${CY}" r="34" fill="none" stroke="${f}" stroke-width="1.6"/><circle cx="${cx}" cy="${CY}" r="28" fill="none" stroke="${f}" stroke-width=".8" opacity=".7"/><use href="#fluke" x="${cx - 17}" y="${CY - 19}" width="34" height="34" fill="${f}"/>` }
const coach = (c, w = 1.4) => `<rect x="24" y="24" width="${W - 48}" height="${H - 48}" rx="16" fill="none" stroke="${c}" stroke-width="${w}"/>`

async function exclusion(browser, markup) {
  const p = await browser.newPage({ viewport: { width: W, height: H } })
  await p.setContent(`<!doctype html><body style="margin:0;background:transparent"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" style="display:block"><defs>${DEFS}</defs>${markup}</svg>`)
  const b = await p.screenshot({ omitBackground: true }); await p.close()
  const { data, info } = await sharp(b).extractChannel('alpha').raw().toBuffer({ resolveWithObject: true })
  return (x, y) => { const X = Math.round(x), Y = Math.round(y); return X >= 0 && Y >= 0 && X < info.width && Y < info.height ? data[Y * info.width + X] : 0 }
}

// the canvas: centred on the card, no motif cut by the coachline, none touching the logo, medallion or hero
function monogram(alpha, colour, op) {
  const cellX = 75, rowY = 75, r = 19, clear = 12
  let out = ''
  for (let k = -6; k <= 6; k++) for (let i = -10; i <= 10; i++) {
    if ((i + k) % 2) continue
    const x = W / 2 + i * cellX, y = H / 2 + k * rowY
    if (x - r < 40 || x + r > W - 40 || y - r < 40 || y + r > H - 40) continue
    let hit = false
    for (let a = 0; a < 24 && !hit; a++) for (const q of [0, .5, 1]) { const R = (r + clear) * q; if (alpha(x + R * Math.cos((a / 24) * 6.283), y + R * Math.sin((a / 24) * 6.283)) > 12) { hit = true; break } }
    if (hit) continue
    const kind = ((k % 2) + 2) % 2 ? (((i + 20 - k) / 2) % 2 ? 'fluke' : 'wave') : (((i + 20 - k) / 2) % 2 ? 'star' : 'logo')
    const size = { logo: 36, star: 20, fluke: 32, wave: 28 }[kind], h = kind === 'logo' ? size * 1.08 : size
    out += `<use href="#${kind}" x="${x - size / 2}" y="${y - h / 2}" width="${size}" height="${h}"/>`
  }
  return `<g fill="${colour}" color="${colour}" opacity="${op}">${out}</g>`
}

async function whale(hexA, hexB) {
  const { data, info } = await sharp(whaleSrc).raw().ensureAlpha().toBuffer({ resolveWithObject: true })
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
  const A = hex(hexA), B = hex(hexB), n = Buffer.from(data)
  for (let i = 0; i < n.length; i += 4) { const l = (0.3 * data[i] + 0.59 * data[i + 1] + 0.11 * data[i + 2]) / 255, t = Math.min(1, Math.max(0, (l - 0.12) / 0.75)); for (let c = 0; c < 3; c++) n[i + c] = A[c] + (B[c] - A[c]) * t }
  const png = await sharp(n, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer()
  return 'data:image/png;base64,' + png.toString('base64')
}
async function constellation(ox, oy, sc) {
  const { data, info } = await sharp(whaleSrc).extractChannel('alpha').raw().toBuffer({ resolveWithObject: true })
  const at = (x, y) => (x < 0 || y < 0 || x >= info.width || y >= info.height ? 0 : data[y * info.width + x])
  const edge = [], inner = []
  for (let y = 0; y < info.height; y += 2) for (let x = 0; x < info.width; x += 2) { if (at(x, y) < 128) continue; const r = 5; (at(x - r, y) < 128 || at(x + r, y) < 128 || at(x, y - r) < 128 || at(x, y + r) < 128 ? edge : inner).push([x, y]) }
  const pick = (a, n) => Array.from({ length: n }, () => a[Math.floor(rnd() * a.length)])
  const col = () => { const v = rnd(); return v < .45 ? C.saffron : v < .8 ? C.cream : '#fff8e6' }
  let s = ''
  for (const [x, y] of pick(edge, 760)) s += `<circle cx="${(ox + x * sc).toFixed(1)}" cy="${(oy + y * sc).toFixed(1)}" r="${(.9 + rnd() * 1.2).toFixed(2)}" fill="${col()}" opacity="${(.8 + rnd() * .2).toFixed(2)}"/>`
  for (const [x, y] of pick(inner, 640)) s += `<circle cx="${(ox + x * sc).toFixed(1)}" cy="${(oy + y * sc).toFixed(1)}" r="${(.5 + rnd() * .9).toFixed(2)}" fill="${col()}" opacity="${(.3 + rnd() * .55).toFixed(2)}"/>`
  return s
}

// a family of fine lines between two matching curves: one crest
function waveCrest(colour) {
  const outer = [[70, 556], [210, 548, 305, 452, 372, 356], [414, 296, 462, 244, 526, 250], [592, 256, 618, 318, 590, 356], [572, 380, 538, 372, 530, 346]]
  const inner = [[622, 556], [566, 548, 526, 482, 530, 418], [533, 380, 548, 344, 566, 332], [582, 322, 596, 338, 588, 352], [582, 362, 566, 364, 560, 354]]
  const lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)
  let s = ''
  const N = 34
  for (let k = 0; k <= N; k++) {
    const t = k / N, P = outer.map((p, i) => lerp(p, inner[i], t))
    s += `<path d="M${P[0].join(' ')}C${P[1].join(' ')} ${P[2].join(' ')} ${P[3].join(' ')} ${P[4].join(' ')}" fill="none" stroke="${colour}" stroke-width="${(k === 0 ? 2.2 : 1 + (1 - t) * .4).toFixed(2)}" stroke-linecap="round"/>`
  }
  return s
}

function dhow(cx, waterY, sc) {
  const seams = [-.2, .15, .42, .7].map((t) => `<path d="M${-9.3 + t * 15.6} ${-15.1 + t * 8.9}L${-5.9 + t * 11.5} ${-8.4 + t * 2.6}" stroke="${C.siniz}" stroke-width=".09" fill="none"/>`).join('')
  return `<g transform="translate(${cx} ${waterY}) scale(${sc})" stroke-linejoin="round" stroke-linecap="round">
    <path d="M-1.6-1.6V-16.4" stroke="${C.saffron}" stroke-width=".42" fill="none"/>
    <path d="M-9.6-15.4C-5-14 1-11 6.6-6.4L6-6L-1.6-3.2C-4-5-6.6-9-9-14.8Z" fill="url(#gold)"/>${seams}
    <path d="M-12.4-2.4C-8 4.8 6.4 4.8 11-2.8L13-6L11.6-2.3Z" fill="url(#gold)"/>
    <path d="M-11.4-1.4 10.8-1.7" stroke="${C.siniz}" stroke-width=".1" fill="none"/></g>`
}

function necklace() {
  const cx = 315, knotY = 300
  const beads = (x0) => { let s = '', n = 22; for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (cx - x0) * t, y = 26 + (knotY - 26) * t - Math.sin(Math.PI * t) * 6, big = i % 6 === 3; s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${big ? 5.2 : 3.2}" fill="url(#gold)"/>` } return s }
  return `${beads(175)}${beads(455)}
  <circle cx="${cx}" cy="${knotY + 6}" r="7" fill="url(#gold)"/><circle cx="${cx}" cy="${knotY + 19}" r="4.6" fill="url(#gold)"/>
  <g transform="translate(${cx} 600) scale(14 -14)"><path d="${FLUKE}" fill="url(#gold)"/><path d="M0 19.4V8.8" stroke="${C.brass}" stroke-width=".08" fill="none"/><path d="M-3.8 7.2C-6 6.6-8.6 6-10.4 5.6M3.8 7.2C6 6.6 8.6 6 10.4 5.6" stroke="${C.brass}" stroke-width=".06" fill="none"/></g>`
}

async function main() {
  const browser = await chromium.launch()
  const navyWhale = await whale('#0e1238', '#4d88c0')
  const wScale = .56, wW = 1000 * wScale, wH = 420 * wScale, wX = 42, wY = 196
  const whaleImg = `<image href="${navyWhale}" x="${wX}" y="${wY}" width="${wW}" height="${wH}"/>`
  const stars = await constellation(38, 186, .58)
  const dropBox = `<rect x="38" y="186" width="${1000 * .58}" height="${420 * .58}" rx="60"/>`

  const gingham = (() => { let v = '', h = ''; for (let x = 0; x < W; x += 24) v += `<rect x="${x}" width="12" height="${H}"/>`; for (let y = 0; y < H; y += 24) h += `<rect y="${y}" width="${W}" height="12"/>`; return `<rect width="${W}" height="${H}" fill="${C.n50}"/><g fill="${C.n300}" opacity=".42">${v}</g><g fill="${C.n300}" opacity=".42">${h}</g>` })()
  const lace = (() => { let s = `<rect y="${H - 44}" width="${W}" height="44"/>`, holes = ''; for (let x = 14, i = 0; x < W + 28; x += 28, i++) { s += `<circle cx="${x}" cy="${H - 44}" r="15"/>`; holes += `<circle cx="${x}" cy="${H - 44}" r="4.2" fill="${C.n300}" opacity=".55"/><circle cx="${x + 14}" cy="${H - 62}" r="2.2" fill="${C.n300}" opacity=".45"/>` } return `<g fill="${C.paper}">${s}</g>${holes}<rect y="${H - 72}" width="${W}" height="1.4" fill="${C.n700}" opacity=".5"/>` })()
  const top = 430
  const wool = (() => { let w = ''; for (let y = 0; y < H; y += 4) w += `<rect y="${y}" width="${W}" height="1" fill="#000" opacity=".07"/>`; for (let x = 0; x < W; x += 5) w += `<rect x="${x}" width="1" height="${H}" fill="#fff" opacity=".035"/>`; let fr = ''; const L = [6, 10, 14, 20, 30, 46, 70, 100, 12, 8]; seed = 7; for (let x = 0; x <= W; x += 3) fr += `<line x1="${x}" y1="${top - 2}" x2="${x}" y2="${(top + L[Math.floor(rnd() * 10)] * (.7 + rnd() * .5)).toFixed(1)}"/>`; return `<rect width="${W}" height="${H}" fill="${C.siniz}"/><rect y="${top}" width="${W}" height="${H - top}" fill="${C.cream}"/><g stroke="${C.siniz}" stroke-width="2.2" stroke-linecap="round">${fr}</g>${w}` })()

  const cards = [
    ['1-mowj', `<rect width="${W}" height="${H}" fill="${C.cream}"/>`, waveCrest(C.n900), { colour: C.brass, op: .15 }, coach(C.n900, 1.2) + logo(C.n900) + medallion(C.n900)],
    ['2-madd', gingham, whaleImg, null, lace + logo(C.n800) + medallion(C.n800)],
    ['3-toofan', wool, dhow(315, top - 14, 13.5), null, coach('url(#gold)', 1.3) + logo('url(#gold)')],
    ['4-omgh', `<rect width="${W}" height="${H}" fill="${C.n900}"/>`, necklace(), { colour: C.saffron, op: .15 }, coach('url(#gold)', 1.6) + logo('url(#gold)') + medallion('url(#gold)')],
    ['5-nahang', `<rect width="${W}" height="${H}" fill="#07091f"/>`, stars, { colour: C.n800, op: .55, ex: dropBox }, `<rect x="0" y="${H - 64}" width="${W}" height="1.2" fill="url(#gold)"/>` + logo('url(#gold)') + medallion('url(#gold)')],
  ]
  const sheetIn = []
  for (const [name, ground, hero, mono, top_] of cards) {
    let pattern = ''
    if (mono) { const alpha = await exclusion(browser, (mono.ex ?? hero) + logo('#000') + medallion('#000')); pattern = monogram(alpha, mono.colour, mono.op) }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="1536" height="1024" style="display:block"><defs>${DEFS}</defs>${ground}${pattern}${hero}${top_}</svg>`
    fs.writeFileSync(path.join(OUT, `lux3-master-${name}.svg`), svg)
    const p = await browser.newPage({ viewport: { width: 1536, height: 1024 } })
    await p.setContent(`<!doctype html><body style="margin:0">${svg}`)
    const f = path.join(OUT, `lux3-master-${name}.png`)
    await p.screenshot({ path: f }); await p.close(); sheetIn.push(f)
  }
  await browser.close()
  const b = await Promise.all(sheetIn.map((f) => sharp(f).resize({ width: 640 }).toBuffer()))
  await sharp({ create: { width: 1960, height: 880, channels: 3, background: '#777' } }).composite(b.map((x, i) => ({ input: x, left: (i % 3) * 655, top: Math.floor(i / 3) * 440 }))).jpeg({ quality: 88 }).toFile(process.argv[2])
  console.log('done')
}
main()
