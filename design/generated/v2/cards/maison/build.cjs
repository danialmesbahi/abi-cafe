// Cafe Abi "maison" member cards: built from the real logo mark and the real whale silhouette, never redrawn.
// Run from the repo root: node design/generated/v2/cards/maison/build.cjs
const fs = require('fs'), path = require('path')
const root = process.cwd()
const req = (m) => require(path.join(root, 'node_modules', m))
const sharp = req('sharp'), { chromium } = req('playwright')
const OUT = path.join(root, 'design/generated/v2/cards/maison')
const W = 1536, H = 1024
const font = (n) => 'data:font/woff2;base64,' + fs.readFileSync(path.join(root, 'apps/web/src/fonts', n)).toString('base64')

let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647

const markSvg = fs.readFileSync(path.join(root, 'apps/web/public/brand/logo-mark.svg'), 'utf8')
const markPaths = [...markSvg.matchAll(/ d="([^"]+)"/g)].map((m) => m[1])
const MARK = `<symbol id="mark" viewBox="63 36 473 510"><path fill-rule="evenodd" d="${markPaths.join(' ')}"/></symbol>`
const whaleSrc = path.join(root, 'apps/web/public/brand/footer/whale-1000.webp')

async function whaleData(hex) {
  const a = await sharp(whaleSrc).resize({ width: 420 }).extractChannel('alpha').toBuffer()
  const { width, height } = await sharp(a).metadata()
  const png = await sharp({ create: { width, height, channels: 3, background: hex } }).joinChannel(a).png().toBuffer()
  return 'data:image/png;base64,' + png.toString('base64')
}
async function whalePoints() {
  const { data, info } = await sharp(whaleSrc).extractChannel('alpha').raw().toBuffer({ resolveWithObject: true })
  const at = (x, y) => (x < 0 || y < 0 || x >= info.width || y >= info.height ? 0 : data[y * info.width + x])
  const edge = [], inner = []
  for (let y = 0; y < info.height; y += 2) for (let x = 0; x < info.width; x += 2) {
    if (at(x, y) < 128) continue
    const r = 5
    ;(at(x - r, y) < 128 || at(x + r, y) < 128 || at(x, y - r) < 128 || at(x, y + r) < 128 ? edge : inner).push([x, y])
  }
  return { edge, inner, w: info.width, h: info.height }
}

// the eight-point khatam star with a four-point star cut out of it
function star(cx, cy, r) {
  const p = []
  for (let i = 0; i < 16; i++) { const a = (Math.PI / 8) * i - Math.PI / 2, q = i % 2 ? r * 0.72 : r; p.push(`${(cx + q * Math.cos(a)).toFixed(2)} ${(cy + q * Math.sin(a)).toFixed(2)}`) }
  const k = []
  for (let i = 0; i < 8; i++) { const a = (Math.PI / 4) * i - Math.PI / 2, q = i % 2 ? r * 0.16 : r * 0.56; k.push(`${(cx + q * Math.cos(a)).toFixed(2)} ${(cy + q * Math.sin(a)).toFixed(2)}`) }
  return `M${p.join('L')}Z M${k.join('L')}Z`
}
const SAIL = 'M14 92 L58 6 Q98 50 86 92 Q50 80 14 92Z'

const grain = (id, f, oct, s) => `<filter id="${id}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${f}" numOctaves="${oct}" seed="4" result="n"/><feDiffuseLighting in="n" surfaceScale="${s}" lighting-color="#fff" result="l"><feDistantLight azimuth="235" elevation="58"/></feDiffuseLighting></filter>`

function monogram(id, colours, cell = 84) {
  // four rows; each motif sits on a staggered diagonal, the way a house canvas repeats
  const T = cell * 4, m = T / 4 / 2, c = (i) => colours[i % colours.length]
  const mark = (x, y, col) => `<use href="#mark" x="${x - 37}" y="${y - 40}" width="74" height="80" fill="${col}"/>`
  const wh = (x, y, col) => `<use href="#whale-${col.slice(1)}" x="${x - 48}" y="${y - 21}"/>`
  const st = (x, y, col) => `<path d="${star(x, y, 26)}" fill="${col}" fill-rule="evenodd"/>`
  const sa = (x, y, col) => `<path d="${SAIL}" transform="translate(${x - 23} ${y - 24}) scale(.48)" fill="${col}"/>`
  const rows = [[mark, st], [wh, sa], [st, mark], [sa, wh]]
  let body = '', n = 0
  rows.forEach((r, ry) => r.forEach((f, ci) => {
    const x = (ry % 2 ? cell : 0) + ci * cell * 2 + m, y = ry * cell + m
    const col = c(n++)
    body += f(x, y, col)
  }))
  return `<pattern id="${id}" width="${T}" height="${T}" patternUnits="userSpaceOnUse">${body}</pattern>`
}

const sheen = `<div class="sheen"></div>`
const css = `
@font-face{font-family:Lalezar;src:url(${font('lalezar-arabic-400-normal.woff2')}) format('woff2')}
@font-face{font-family:Vazirmatn;src:url(${font('vazirmatn-arabic-wght-normal.woff2')}) format('woff2');font-weight:100 900}
*{box-sizing:border-box;margin:0}html,body{background:transparent}
.card{width:${W}px;height:${H}px;position:relative;border-radius:58px;overflow:hidden;font-family:Vazirmatn;direction:rtl}
.card>svg{position:absolute;inset:0;width:100%;height:100%}
.sheen{position:absolute;inset:0;background:linear-gradient(118deg,#fff0 30%,#ffffff0c 44%,#ffffff16 50%,#ffffff07 58%,#fff0 72%);pointer-events:none}
.tex{position:absolute;inset:0;mix-blend-mode:multiply;pointer-events:none}
.band{position:absolute;inset-block:0;inset-inline-start:0;width:430px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:96px 40px 90px;box-shadow:0 0 0 1px #0004,14px 0 34px #0006}
.band::before{content:'';position:absolute;inset:20px;border-radius:30px;border:3px dashed var(--st);opacity:.95;border-inline-end:0;border-start-end-radius:0;border-end-end-radius:0;inset-inline-end:-10px}
.band svg.t{position:absolute;inset:0;width:100%;height:100%;mix-blend-mode:multiply}
.stud{position:absolute;inset-inline-end:44px;width:34px;height:34px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#fff3c9,#e6b43f 40%,#85600a 88%);box-shadow:0 2px 6px #0007,inset 0 -2px 3px #5a3f06}
.gold{background:linear-gradient(170deg,#fff0bf 0%,#e6b43f 36%,#a87c1b 66%,#f4dc97 100%);-webkit-background-clip:text;background-clip:text;color:transparent}
.markg{width:112px;height:122px;background:linear-gradient(170deg,#fff0bf,#e6b43f 40%,#a87c1b 70%,#f4dc97);-webkit-mask:var(--m) center/contain no-repeat;mask:var(--m) center/contain no-repeat;filter:drop-shadow(0 1.5px 0 #0005)}
.rank{font-family:Lalezar;font-size:96px;line-height:1.1}
.rule{width:118px;height:2px;background:linear-gradient(90deg,#0000,var(--r),#0000);margin-block:14px}
.name{font-size:46px;font-weight:800;line-height:1.35}
.num{font-size:27px;font-weight:600;opacity:.9;direction:ltr;unicode-bidi:isolate;margin-block-start:6px}
.center{text-align:center;display:flex;flex-direction:column;align-items:center}
`
const defs = (extra) => `<defs>${MARK}${extra}</defs>`
const wh = (h, d) => `<image id="whale-${h.slice(1)}" href="${d}" width="96" height="40"/>`

function band({ bg, st, tex, tone, r }) {
  const stud = `<i class="stud" style="inset-block-start:48px"></i><i class="stud" style="inset-block-end:48px"></i>`
  return `<div class="band" style="background:${bg};--st:${st};--r:${r}">
    <svg class="t" aria-hidden="true"><rect width="100%" height="100%" filter="url(#${tex})"/></svg>${stud}
    <div class="markg" style="--m:url('data:image/svg+xml;utf8,${encodeURIComponent(markSvg)}')"></div>
    <div class="center"><div class="rank ${tone}">ناخدا</div><div class="rule"></div><div class="name ${tone}">سارا احمدی</div><div class="num ${tone}">۰۰۰۷ • ۱۴۰۵</div></div>
    <div></div></div>`
}

async function build() {
  const C = { cream: '#e9d3a0', saff: '#e6b43f', teal: '#2d9aa0', brick: '#d0553f', sky: '#6fa5d4', paper: '#f6f1e6', cobalt: '#2b5690' }
  const whales = {}
  for (const h of Object.values(C)) whales[h] = await whaleData(h)
  const WH = Object.entries(whales).map(([h, d]) => wh(h, d)).join('')

  const canvas = (bg, pat, extra = '') => `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${defs(WH + extra)}<rect width="${W}" height="${H}" fill="${bg}"/><rect width="${W}" height="${H}" fill="url(#${pat})"/><rect width="${W}" height="${H}" filter="url(#cv)" style="mix-blend-mode:multiply"/></svg>`
  const G = grain('cv', '.85', 3, 1.05) + grain('lea', '.5', 4, 2.1) + grain('lacq', '.9', 2, .35)

  const blue = `<div class="card">${canvas('#1c3d82', 'm', G + monogram('m', [C.cream]))}${sheen}${band({ bg: 'linear-gradient(90deg,#c58a3f,#d9a35a 55%,#bf8439)', st: '#f4e5bf', tex: 'lea', tone: 'gold', r: '#7a4d16' }).replace(/class="(rank|name|num) gold"/g, 'class="$1" style="color:#3f2610;text-shadow:0 1.5px 0 #f3cf96"').replace('class="markg" style="', 'class="markg" style="background:#4a2c11;filter:drop-shadow(0 1.5px 0 #f3cf96);')}</div>`

  const multi = `<div class="card">${canvas('#101116', 'm', G + monogram('m', [C.saff, C.teal, C.brick, C.sky, C.paper, C.saff, C.brick, C.teal]))}${sheen}${band({ bg: 'linear-gradient(90deg,#17181e,#23242c 55%,#15161c)', st: '#e6b43f', tex: 'lea', tone: 'gold', r: '#e6b43f' })}</div>`

  // the café's real tablecloth (design/references/15.jpg) as the house check
  const sq = 64, ck = `<pattern id="ck" width="${sq * 2}" height="${sq * 2}" patternUnits="userSpaceOnUse">
    <rect width="${sq * 2}" height="${sq * 2}" fill="#f4f7fb"/><rect width="${sq}" height="${sq * 2}" fill="#6fa5d4" opacity=".62"/><rect width="${sq * 2}" height="${sq}" fill="#6fa5d4" opacity=".62"/></pattern>
    <pattern id="ckm" width="${sq * 8}" height="${sq * 4}" patternUnits="userSpaceOnUse"><use href="#mark" x="${sq * 1 + 8}" y="${sq * 1 + 6}" width="48" height="52" fill="#1b2563"/><use href="#mark" x="${sq * 5 + 8}" y="${sq * 3 + 6}" width="48" height="52" fill="#1b2563"/></pattern>`
  const lace = Array.from({ length: 34 }, (_, i) => `<circle cx="1108" cy="${i * 31 + 8}" r="13" fill="none" stroke="#fff" stroke-width="2.4"/><circle cx="1108" cy="${i * 31 + 8}" r="3.4" fill="#fff"/>`).join('')
  const check = `<div class="card"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${defs(G + ck)}<rect width="${W}" height="${H}" fill="url(#ck)"/><rect width="${W}" height="${H}" fill="url(#ckm)"/><rect width="${W}" height="${H}" filter="url(#cv)" style="mix-blend-mode:multiply"/>${lace}</svg>${sheen}${band({ bg: 'linear-gradient(90deg,#1c2a6b,#26357e 55%,#182564)', st: '#f4e5bf', tex: 'lea', tone: 'gold', r: '#e6b43f' })}</div>`

  // Rolls-Royce starlight: the real whale as a constellation on midnight lacquer, one hand-painted coachline
  const P = await whalePoints()
  const sc = 1.02, ox = 150, oy = 262
  const dots = []
  const pick = (a, n) => Array.from({ length: n }, () => a[Math.floor(rnd() * a.length)])
  for (const [x, y] of pick(P.edge, 620)) dots.push([ox + x * sc, oy + y * sc, .9 + rnd() * 1.5, .75 + rnd() * .25])
  for (const [x, y] of pick(P.inner, 520)) dots.push([ox + x * sc, oy + y * sc, .5 + rnd() * 1.1, .3 + rnd() * .55])
  for (let i = 0; i < 260; i++) dots.push([rnd() * W, rnd() * H, .4 + rnd() * .8, .12 + rnd() * .3])
  const stars = dots.map(([x, y, r, o]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="#fff8e6" opacity="${o.toFixed(2)}"/>`).join('')
  const big = pick(P.edge, 26).map(([x, y]) => { const X = ox + x * sc, Y = oy + y * sc, q = 5 + rnd() * 7; return `<path d="M${X} ${Y - q}Q${X} ${Y} ${X + q} ${Y}Q${X} ${Y} ${X} ${Y + q}Q${X} ${Y} ${X - q} ${Y}Q${X} ${Y} ${X} ${Y - q}Z" fill="#fff" filter="url(#glow)"/>` }).join('')
  const coach = `<path d="M66 ${H - 66}H${W - 66}" stroke="url(#co)" stroke-width="3.2" fill="none"/><path d="M66 ${H - 54}H${W - 66}" stroke="url(#co)" stroke-width="1.1" fill="none"/>`
  const lacq = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${defs(G + `<radialGradient id="lq" cx=".32" cy=".3" r="1.05"><stop offset="0" stop-color="#1d2a6a"/><stop offset=".5" stop-color="#101848"/><stop offset="1" stop-color="#070a26"/></radialGradient><linearGradient id="co" gradientUnits="userSpaceOnUse" x1="66" x2="${W - 66}" y1="0" y2="0"><stop offset="0" stop-color="#e6b43f" stop-opacity="0"/><stop offset=".06" stop-color="#e6b43f"/><stop offset=".94" stop-color="#f4dc97"/><stop offset="1" stop-color="#e6b43f" stop-opacity="0"/></linearGradient><filter id="glow" x="-200%" y="-200%" width="500%" height="500%"><feGaussianBlur stdDeviation="2.6"/></filter>`)}<rect width="${W}" height="${H}" fill="url(#lq)"/>${stars}${big}${coach}</svg>`
  const star_ = `<div class="card" style="color:#f4e5bf">${lacq}<div class="sheen" style="opacity:.8"></div>
    <div class="markg" style="position:absolute;inset-block-start:70px;inset-inline-start:74px;width:92px;height:100px;--m:url('data:image/svg+xml;utf8,${encodeURIComponent(markSvg)}')"></div>
    <div style="position:absolute;inset-block-end:96px;inset-inline-start:74px"><div class="rank gold" style="font-size:80px">ناخدا</div><div class="name" style="color:#f4e5bf;font-size:40px;margin-block-start:4px">سارا احمدی</div></div>
    <div class="num" style="position:absolute;inset-block-end:100px;inset-inline-end:78px;color:#f4e5bf;opacity:.6">۰۰۰۷ • ۱۴۰۵</div></div>`

  const cards = { 'monogram-blue': blue, 'monogram-multi': multi, 'house-check': check, starlight: star_ }
  const b = await chromium.launch()
  for (const [n, c] of Object.entries(cards)) {
    const p = await b.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 })
    await p.setContent(`<!doctype html><html lang="fa"><meta charset="utf-8"><style>${css}</style><body>${c}</body></html>`)
    await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500)
    const out = path.join(OUT, n + '.png')
    await p.screenshot({ path: out, omitBackground: true })
    await sharp(out).flatten({ background: '#f6f1e6' }).resize({ width: 900 }).jpeg({ quality: 84 }).toFile(path.join(OUT, n + '.jpg'))
    await p.close()
  }
  await b.close(); console.log('done')
}
build()
