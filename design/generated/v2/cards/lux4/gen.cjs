// Five deep metallic rank-card masters: a tone-on-tone monogram and one hero motif, built from the real logo, the approved footer whale and the hero dhow.
// Run from the repo root: node design/generated/v2/cards/lux4/gen.cjs
const fs = require('fs'), path = require('path')
const root = process.cwd(), req = (m) => require(path.join(root, 'node_modules', m))
const sharp = req('sharp'), { chromium } = req('playwright')
const OUT = path.join(root, 'design/generated/v2/cards/lux4/masters')
const W = 900, H = 600
const dhowSrc = path.join(root, 'design/generated/v2/hero/dhow.png')
const C = { n950: '#0e1238', n900: '#1b2563', n800: '#223f73', n700: '#2b5690', n500: '#4d88c0', n300: '#98bfe2', n50: '#f1f6fb', cream: '#f4e5bf', paper: '#f6f1e6', saffron: '#e6b43f', brass: '#85600a', siniz: '#1f7074' }
const LOGO = /d="([^"]+)"/.exec(fs.readFileSync(path.join(root, 'apps/web/public/brand/logo-mark.svg'), 'utf8'))[1]
const FLUKE = 'M0 20C-.6 16-1.2 13-2.4 11C-4.5 9.5-8 8.6-12 5.2C-10 4.4-7 4.2-4.6 5C-2.6 5.6-1 6.6 0 8.2C1 6.6 2.6 5.6 4.6 5C7 4.2 10 4.4 12 5.2C8 8.6 4.5 9.5 2.4 11C1.2 13 .6 16 0 20Z'
const whaleSrc = path.join(root, 'apps/web/public/brand/footer/whale-1000.webp')
let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647

const DEFS = `<symbol id="logo" viewBox="63 36 473 510"><path fill-rule="evenodd" d="${LOGO}"/></symbol>
<symbol id="fluke" viewBox="-12.5 0 25 21"><path d="${FLUKE}"/></symbol>
<symbol id="star" viewBox="-10 -10 20 20"><path d="M0-9.5Q1.1-1.1 9.5 0Q1.1 1.1 0 9.5Q-1.1 1.1-9.5 0Q-1.1-1.1 0-9.5Z"/></symbol>
<symbol id="wave" viewBox="-12 -12 24 24"><circle r="10.6" fill="none" stroke="currentColor" stroke-width="1.3"/><path d="M-7.4 1.6Q-5.4-2.4-3.2 .4Q-1 3.2 1 0Q3-3.2 5.2 .2Q6.4 2 7.6 1" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></symbol>
<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.brass}"/><stop offset=".35" stop-color="${C.saffron}"/><stop offset=".55" stop-color="${C.cream}"/><stop offset=".75" stop-color="${C.saffron}"/><stop offset="1" stop-color="${C.brass}"/></linearGradient>
<linearGradient id="brass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b98a2c"/><stop offset=".45" stop-color="#f3d68a"/><stop offset=".75" stop-color="#d7a63f"/><stop offset="1" stop-color="#a87c1b"/></linearGradient>
<filter id="gw" x="-3%" y="-3%" width="106%" height="106%"><feMorphology in="SourceAlpha" operator="dilate" radius="2.4" result="d"/><feFlood flood-color="#e6b43f"/><feComposite in2="d" operator="in" result="g"/><feMerge><feMergeNode in="g"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="sp" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="1.8"/></filter>`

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
function monogram(alpha, colour, op, wire) {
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
    const sw = wire ? { logo: 9, star: .8, fluke: .6, wave: 0 }[kind] : 0
    out += `<use href="#${kind}" x="${x - size / 2}" y="${y - h / 2}" width="${size}" height="${h}"${sw ? ` stroke="${wire}" stroke-width="${sw}"` : ''}/>`
  }
  return `<g fill="${colour}" color="${colour}" opacity="${op}">${out}</g>`
}

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
async function gradientMap(src, stops, width) {
  const { data, info } = await sharp(src).resize({ width }).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const n = Buffer.from(data), S = stops.map(([t, h]) => [t, hex(h)])
  for (let i = 0; i < n.length; i += 4) {
    const l = (0.3 * data[i] + 0.59 * data[i + 1] + 0.11 * data[i + 2]) / 255
    let k = 0; while (k < S.length - 2 && l > S[k + 1][0]) k++
    const [t0, c0] = S[k], [t1, c1] = S[k + 1], t = Math.min(1, Math.max(0, (l - t0) / (t1 - t0)))
    for (let c = 0; c < 3; c++) n[i + c] = c0[c] + (c1[c] - c0[c]) * t
  }
  const png = await sharp(n, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer()
  return { href: 'data:image/png;base64,' + png.toString('base64'), w: info.width, h: info.height }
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
  for (const [x, y] of pick(edge, 34)) { const X = ox + x * sc, Y = oy + y * sc, q = 5 + rnd() * 8; s += `<path d="M${X} ${Y - q}Q${X} ${Y} ${X + q} ${Y}Q${X} ${Y} ${X} ${Y + q}Q${X} ${Y} ${X - q} ${Y}Q${X} ${Y} ${X} ${Y - q}Z" fill="#fff6d8"/><circle cx="${X}" cy="${Y}" r="${(q * .55).toFixed(1)}" fill="${C.saffron}" opacity=".55" filter="url(#sp)"/>` }
  return s
}

// a family of fine lines between two matching curves: one crest
function waveCrest(colour) {
  const outer = [[70, 556], [210, 548, 305, 452, 372, 356], [414, 296, 462, 244, 526, 250], [592, 256, 618, 318, 590, 356], [572, 380, 538, 372, 530, 346]]
  const inner = [[622, 556], [566, 548, 526, 482, 530, 418], [533, 380, 548, 344, 566, 332], [582, 322, 596, 338, 588, 352], [582, 362, 566, 364, 560, 354]]
  const lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)
  let s = ''
  const N = 46
  for (let k = 0; k <= N; k++) {
    const t = k / N, P = outer.map((p, i) => lerp(p, inner[i], t))
    s += `<path d="M${P[0].join(' ')}C${P[1].join(' ')} ${P[2].join(' ')} ${P[3].join(' ')} ${P[4].join(' ')}" fill="none" stroke="${colour}" stroke-width="${(k === 0 ? 1.8 : .75 + (1 - t) * .35).toFixed(2)}" stroke-linecap="round"/>`
  }
  return s
}

// fine-line sea under the hull
function sea() {
  let out = ''
  for (let k = 0; k < 9; k++) {
    const y = 482 + k * 9, amp = 5 - k * .28, x0 = 60 + k * 10, x1 = 590 - k * 12, step = 62 - k * 2
    let d = `M${x0} ${y}`, x = x0, up = k % 2 === 0
    while (x < x1) { const nx = Math.min(x + step, x1); d += `Q${(x + nx) / 2} ${y + (up ? -amp : amp)} ${nx} ${y}`; x = nx; up = !up }
    out += `<path d="${d}" fill="none" stroke="url(#brass)" stroke-width="${(1.05 - k * .06).toFixed(2)}" stroke-linecap="round"/>`
  }
  return out
}

function necklace() {
  const cx = 330, knotY = 262
  const beads = (x0) => { let o = '', n = 26; for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (cx - x0) * t, y = 26 + (knotY - 26) * t - Math.sin(Math.PI * t) * 7, big = i % 5 === 2; o += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${big ? 4.8 : 2.7}" fill="url(#gold)"/>` } return o }
  return `${beads(190)}${beads(470)}
  <circle cx="${cx}" cy="${knotY + 10}" r="12" fill="url(#gold)"/><circle cx="${cx}" cy="${knotY + 10}" r="8" fill="${C.n900}"/><circle cx="${cx - 2.4}" cy="${knotY + 7.6}" r="2.1" fill="${C.n300}"/><circle cx="${cx}" cy="${knotY + 28}" r="4.6" fill="url(#gold)"/>
  <g transform="translate(${cx} 612) scale(16 -16)"><path d="${FLUKE}" fill="url(#gold)"/><path d="M0 19.3V8.9" stroke="${C.brass}" stroke-width=".07" fill="none"/><path d="M-1.6 11.4C-4 9.6-7.6 8.6-10.4 5.8M1.6 11.4C4 9.6 7.6 8.6 10.4 5.8" stroke="${C.brass}" stroke-width=".06" fill="none"/></g>`
}

async function main() {
  const browser = await chromium.launch()
  // the whale as cloisonne: its ink lines become gold wires, its body deep enamel
  const enamel = await gradientMap(whaleSrc, [[0, '#e6b43f'], [.17, '#e6b43f'], [.235, '#0b0f2e'], [.5, '#10173f'], [.85, '#1b2563'], [1, '#2b5690']], 1000)
  const wS = .58, wW = 1000 * wS, wH = 420 * wS, wX = 40, wY = 186
  const whaleImg = `<image href="${enamel.href}" x="${wX}" y="${wY}" width="${wW}" height="${wH}" filter="url(#gw)"/>`
  const stars = await constellation(36, 178, .6)
  const dropBox = `<rect x="36" y="178" width="${1000 * .6}" height="${420 * .6}" rx="60"/>`
  // the hero's own lenj, every plank and rope, mapped to engraved gold
  const gd = await gradientMap(dhowSrc, [[0, '#6a4a0c'], [.3, '#a87c1b'], [.62, '#e6b43f'], [1, '#f8e6b0']], 1100)
  const dW = 470, dH = dW * gd.h / gd.w
  const lenj = `<image href="${gd.href}" x="${325 - dW / 2}" y="${490 - dH}" width="${dW}" height="${dH}"/>` + sea()

  const ground = (a, b, c) => `<defs><radialGradient id="g0" cx=".36" cy=".34" r="1"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#g0)"/>`
  const gold = 'url(#gold)'
  const cards = [
    ['1-mowj', ground('#1f7074', '#0c4547', '#041f21'), waveCrest('url(#brass)'), { colour: '#3aa0a4', op: .17 }, coach(gold, 1.3) + logo(gold) + medallion(gold)],
    ['2-madd', ground('#7c2519', '#4a1010', '#1f0505'), whaleImg, { colour: '#d16a55', op: .15 }, coach(gold, 1.3) + logo(gold) + medallion(gold)],
    ['3-toofan', ground('#3b5847', '#1c2e24', '#0c1610'), lenj, { colour: '#7fa08f', op: .14 }, coach(gold, 1.3) + logo(gold) + medallion(gold)],
    ['4-omgh', ground('#223f73', '#1b2563', '#0e1238'), necklace(), { colour: C.n700, op: .95, wire: C.saffron, ex: necklace() + '<path d="M190 26L330 262L470 26" fill="none" stroke="#000" stroke-width="18"/>' }, coach(gold, 1.6) + logo(gold) + medallion(gold)],
    ['5-nahang', ground('#141a3a', '#090b1c', '#04050e'), stars, { colour: C.n800, op: .55, ex: dropBox }, coach(gold, 1.3) + logo(gold) + medallion(gold)],
  ]
  const sheetIn = []
  for (const [name, ground, hero, mono, top_] of cards) {
    let pattern = ''
    if (mono) { const alpha = await exclusion(browser, (mono.ex ?? hero) + logo('#000') + medallion('#000')); pattern = monogram(alpha, mono.colour, mono.op, mono.wire) }
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="1536" height="1024" style="display:block"><defs>${DEFS}</defs>${ground}${pattern}${hero}${top_}</svg>`
    fs.writeFileSync(path.join(OUT, `lux4-master-${name}.svg`), svg)
    const p = await browser.newPage({ viewport: { width: 1536, height: 1024 } })
    await p.setContent(`<!doctype html><body style="margin:0">${svg}`)
    const f = path.join(OUT, `lux4-master-${name}.png`)
    await p.screenshot({ path: f }); await p.close(); sheetIn.push(f)
  }
  await browser.close()
  const b = await Promise.all(sheetIn.map((f) => sharp(f).resize({ width: 640 }).toBuffer()))
  await sharp({ create: { width: 1960, height: 880, channels: 3, background: '#777' } }).composite(b.map((x, i) => ({ input: x, left: (i % 3) * 655, top: Math.floor(i / 3) * 440 }))).jpeg({ quality: 88 }).toFile(process.argv[2])
  console.log('done')
}
main()
