// Instagram / Google profile pictures for Cafe Abi: the approved footer whale, the vector «آبی» mark and
// the official palette, composed for the circle crop (everything stays inside r = 540 of the 1080 square).
// Run from apps/web: node ../../scripts/instagram-avatar.cjs  → design/generated/v2/avatar/*.png
const fs = require('fs')
const sharp = require('sharp')
const A = '../../design/generated/v2/avatar/'
const N = 1080
const d = fs.readFileSync('public/brand/logo-mark.svg', 'utf8').match(/ d="([^"]+)"/)[1]
const T = { ink: '#1b2563', cobalt: '#2b5690', a800: '#223f73', a950: '#0e1238', a600: '#3a70a6', sky: '#6fa5d4', pale: '#98bfe2', cream: '#f4e5bf', paper: '#f6f1e6', saffron: '#e6b43f' }

const mark = (fill, cx, cy, h) => { const s = h / 510; return `<g transform="translate(${cx - (473 * s) / 2} ${cy - (510 * s) / 2}) scale(${s}) translate(-63 -36)"><path fill="${fill}" fill-rule="evenodd" d="${d}"/></g>` }
const dots = (arr, fill, op = 0.9) => arr.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" opacity="${op}"/>`).join('')
const waves = (y0, n, gap, stroke, op, amp = 22, len = 110, w = 9) => Array.from({ length: n }, (_, i) => `<path d="M-40 ${y0 + i * gap} q ${len / 2} ${-amp} ${len} 0${` t ${len} 0`.repeat(12)}" fill="none" stroke="${stroke}" stroke-opacity="${op - i * 0.08}" stroke-width="${w}" stroke-linecap="round"/>`).join('')
const svg = (inner) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${N}" height="${N}" viewBox="0 0 ${N} ${N}">${inner}</svg>`)
const night = `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${T.cobalt}"/><stop offset=".55" stop-color="${T.ink}"/><stop offset="1" stop-color="${T.a950}"/></linearGradient>
<radialGradient id="l" cx=".5" cy=".42" r=".5"><stop offset="0" stop-color="${T.sky}" stop-opacity=".35"/><stop offset="1" stop-color="${T.sky}" stop-opacity="0"/></radialGradient></defs>
<rect width="${N}" height="${N}" fill="url(#g)"/><rect width="${N}" height="${N}" fill="url(#l)"/>`

async function whale({ w, rot = 0, flip = false, src = 'public/brand/footer/whale-1000.webp' }) {
  let s = sharp(src).resize(w); if (flip) s = s.flop()
  return s.rotate(rot, { background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer()
}
// furthest opaque pixel of a layer from the centre: must stay under 540 (Instagram's circle)
async function reach(buf, x, y) {
  const { data, info } = await sharp(buf).ensureAlpha().raw().toBuffer({ resolveWithObject: true }); let m = 0
  for (let j = 0; j < info.height; j += 2) for (let i = 0; i < info.width; i += 2) if (data[(j * info.width + i) * 4 + 3] > 40) m = Math.max(m, Math.hypot(x + i - 540, y + j - 540))
  return Math.round(m)
}
async function out(name, layers) {
  const comps = []
  for (const l of layers) {
    if (l.svg) comps.push({ input: svg(l.svg) })
    else { const b = await whale(l); comps.push({ input: b, left: l.x, top: l.y }); console.log(name, 'reach', await reach(b, l.x, l.y)) }
  }
  const [base, ...rest] = comps
  await sharp(base.input).composite(rest).png({ compressionLevel: 9 }).toFile(A + name + '.png')
}

;(async () => {
  // 1 «ماه شب بندر»: the blue hour of the app icon, a cream full moon carrying the mark, the whale passing in front
  await out('v4-night-moon', [
    { svg: night + dots([[250, 260, 4], [310, 190, 3], [830, 230, 4], [880, 320, 3], [190, 400, 3]], T.saffron, 0.85) + `<circle cx="540" cy="455" r="275" fill="${T.cream}"/>` + mark(T.ink, 540, 388, 250) + waves(905, 3, 40, T.pale, 0.38) + dots([[900, 470, 10], [923, 438, 7], [910, 410, 5]], T.cream) },
    { w: 800, x: 150, y: 505, rot: -9 },
  ])
  // 2 «زیر آب»: the mark in the night sky above the waterline, the whale swimming in the sea below
  const sea = `<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${T.a600}"/><stop offset="1" stop-color="${T.a800}"/></linearGradient></defs>`
  await out('v4-underwater', [
    { svg: night + sea + `<circle cx="780" cy="190" r="34" fill="${T.saffron}"/>` + mark(T.cream, 520, 300, 360) + `<path d="M0 560 q 60 -22 120 0${' t 120 0'.repeat(9)} V ${N} H 0 Z" fill="url(#s)"/>` + `<path d="M-20 560 q 60 -22 120 0${' t 120 0'.repeat(10)}" fill="none" stroke="${T.pale}" stroke-width="10" stroke-linecap="round" stroke-opacity=".7"/>` + dots([[870, 650, 9], [892, 622, 6], [880, 598, 4]], T.pale, 0.8) },
    { w: 680, x: 200, y: 640, rot: -4 },
  ])
  // 3 «روشن»: paper ground, the mark large in navy, the whale swimming under it, a thin navy ring
  await out('v4-paper', [
    { svg: `<rect width="${N}" height="${N}" fill="${T.paper}"/><circle cx="540" cy="540" r="508" fill="none" stroke="${T.ink}" stroke-width="6"/><circle cx="540" cy="540" r="490" fill="none" stroke="${T.sky}" stroke-width="3"/>` + mark(T.ink, 540, 330, 330) + `<clipPath id="c"><circle cx="540" cy="540" r="470"/></clipPath><g clip-path="url(#c)">` + waves(880, 2, 36, T.sky, 0.55, 18, 100, 7) + '</g>' + dots([[860, 600, 9], [882, 572, 6], [870, 548, 4]], T.sky, 0.8) },
    { w: 760, x: 160, y: 560, rot: -5 },
  ])
  // 4 «دم نهنگ»: the whale's tail rising out of the harbour at night under the mark (needs fluke.png from Codex)
  if (fs.existsSync(A + 'fluke.png')) {
    await out('v4-fluke', [
      { svg: night + `<defs><radialGradient id="h" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${T.pale}" stop-opacity=".55"/><stop offset="1" stop-color="${T.pale}" stop-opacity="0"/></radialGradient></defs><ellipse cx="540" cy="700" rx="380" ry="260" fill="url(#h)"/><circle cx="790" cy="215" r="34" fill="${T.saffron}"/>` + mark(T.cream, 540, 285, 330) },
      { src: A + 'fluke-cut.png', w: 560, x: 260, y: 530 },
      { svg: `<path d="M0 858 q 60 -20 120 0${' t 120 0'.repeat(9)} V ${N} H 0 Z" fill="${T.a950}" fill-opacity=".55"/>` + waves(858, 4, 40, T.pale, 0.6, 20, 120, 9) + dots([[300, 820, 6], [770, 812, 5], [745, 790, 3]], T.pale, 0.8) },
    ])
  }
  // v5 (Dani: «آبی» must read clearly): the mark large and lit, the whale smaller, finer detail
  const glow = (cx, cy, rx, ry, op) => `<defs><radialGradient id="gl${cx}${cy}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${T.pale}" stop-opacity="${op}"/><stop offset="1" stop-color="${T.pale}" stop-opacity="0"/></radialGradient></defs><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#gl${cx}${cy})"/>`
  const stars = dots([[230, 300, 4], [282, 228, 3], [170, 430, 3], [868, 420, 3], [905, 330, 4], [760, 140, 3], [345, 150, 3]], T.saffron, 0.8)
  const moon = (x, y, r) => `${glow(x, y, r * 2.4, r * 2.4, 0.3)}<circle cx="${x}" cy="${y}" r="${r}" fill="${T.saffron}"/>`
  const reflect = (x, y0) => [[56, 0], [40, 9], [30, -7], [16, 4]].map(([w, dx], i) => `<rect x="${x - w / 2 + dx}" y="${y0 + i * 20}" width="${w}" height="5" rx="2.5" fill="${T.saffron}" opacity="${0.6 - i * 0.13}"/>`).join('')
  const Mh = 440
  await out('v5-fluke', [
    { svg: night + glow(540, 330, 360, 300, 0.32) + stars + moon(842, 262, 30) + mark(T.cream, 540, 318, Mh) },
    { src: A + 'fluke-cut.png', w: 380, x: 350, y: 584 },
    { svg: `<path d="M0 808 q 55 -16 110 0${' t 110 0'.repeat(10)} V ${N} H 0 Z" fill="${T.a950}" fill-opacity=".6"/>`
        + `<ellipse cx="540" cy="816" rx="150" ry="16" fill="none" stroke="${T.pale}" stroke-width="5" stroke-opacity=".75"/><ellipse cx="540" cy="822" rx="240" ry="26" fill="none" stroke="${T.pale}" stroke-width="4" stroke-opacity=".4"/>`
        + waves(860, 3, 38, T.pale, 0.5, 16, 110, 8) + reflect(842, 838) + dots([[372, 790, 6], [712, 784, 5], [690, 760, 3], [395, 765, 3]], T.pale, 0.85) },
  ])
  const deep = `<defs><linearGradient id="d" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${T.a600}"/><stop offset=".5" stop-color="${T.a800}"/><stop offset="1" stop-color="${T.a950}"/></linearGradient></defs>`
  const beams = [[380, 300, 210], [560, 470, 330], [720, 640, 520]].map(([x1, x2, x3]) => `<path d="M${x1} 600 L${x1 + 70} 600 L${x3 + 60} ${N} L${x2 - 60} ${N} Z" fill="${T.pale}" opacity=".07"/>`).join('')
  await out('v5-underwater', [
    { svg: night + deep + glow(540, 300, 360, 270, 0.32) + stars + moon(850, 250, 30) + mark(T.cream, 540, 300, 420)
        + `<path d="M0 600 q 55 -18 110 0${' t 110 0'.repeat(10)} V ${N} H 0 Z" fill="url(#d)"/>` + beams
        + `<path d="M-20 600 q 55 -18 110 0${' t 110 0'.repeat(11)}" fill="none" stroke="${T.pale}" stroke-width="9" stroke-linecap="round" stroke-opacity=".8"/>`
        + dots([[742, 660, 8], [756, 636, 6], [748, 616, 4]], T.pale, 0.85) },
    { w: 600, x: 230, y: 650, rot: -6 },
  ])
})()
