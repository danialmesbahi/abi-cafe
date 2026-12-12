#!/usr/bin/env node
/**
 * The café's twelve profile characters: from the flat masters in ./c to the layered SVGs in
 * apps/web/public/brand/avatars. Snaps every pixel to the official palette, cuts the moving parts
 * into layers, traces each colour, and writes three drawings per character:
 *   <slug>.svg (still), <slug>-idle.svg (breath, blink), <slug>-full.svg (+ its own move).
 * Motion is transform and opacity only, in steps, and stops with reduced motion.
 *
 * Needs `potrace` and `sharp` (not project dependencies):
 *   POTRACE_DIR=/some/dir/with/node_modules node design/generated/v2/avatars/build.cjs
 * (run from apps/web, so `sharp` resolves).
 */
const fs = require('fs')
const path = require('path')
const sharp = require(require.resolve('sharp', { paths: [process.cwd()] }))
const { Potrace } = require(require.resolve('potrace', { paths: [process.env.POTRACE_DIR || process.cwd()] }))

const HERE = __dirname
const OUT = path.join(HERE, '../../../../apps/web/public/brand/avatars')
const W = 1024
const NAVY = '#0e1238'
const PALETTE = [NAVY, '#1b2563', '#2b5690', '#4d88c0', '#98bfe2', '#f4e5bf', '#f6f1e6', '#e6b43f', '#85600a', '#1f7074', '#aa4a3a', '#7a4a2a', '#4c6b58']
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))
const lab = ([r, g, b]) => {
  const f = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
  const [R, G, B] = [f(r), f(g), f(b)]
  const g2 = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116)
  const x = g2((0.4124 * R + 0.3576 * G + 0.1805 * B) / 0.95047), y = g2(0.2126 * R + 0.7152 * G + 0.0722 * B), z = g2((0.0193 * R + 0.1192 * G + 0.9505 * B) / 1.08883)
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)]
}
const PAL_LAB = PALETTE.map((h) => lab(rgb(h)))

// positions are percentages of the picture
const CAST = {
  humpback: { disc: NAVY, breath: 3.8, blink: 5.3, special: 9, eyes: [{ c: [48, 42], r: [7, 3.5], lid: '#4d88c0' }],
    parts: [{ poly: [[75, 27], [86, 20], [92, 24], [91, 36], [87, 52], [74, 72], [59, 82], [54, 76], [61, 59], [66, 41]], pivot: [58, 80], keep: 7, rot: -5 }],
    fx: [{ dot: [27, 11], c: '#98bfe2' }, { dot: [33, 7], c: '#98bfe2' }, { dot: [39, 11], c: '#98bfe2' }] },
  'whale-shark': { disc: '#1b2563', breath: 4.1, blink: 6.1, special: 11, eyes: [{ c: [23, 45], r: [6.5, 3], lid: '#2b5690' }, { c: [66, 51], r: [6.5, 3], lid: '#2b5690' }],
    fx: [{ ring: [86, 24], c: '#f4e5bf' }, { ring: [91, 16], c: '#f4e5bf' }] },
  fish: { disc: '#1f7074', breath: 3.2, blink: 4.7, special: 8, glints: [[[62, 36], [56, 50]], [[80, 33], [74, 47]]],
    parts: [{ poly: [[21, 80], [30, 71], [42, 66], [54, 64], [52, 76], [37, 89], [26, 88]], pivot: [52, 68], keep: 4, rot: 7 }],
    fx: [{ ring: [90, 15], c: '#f4e5bf' }, { ring: [84, 8], c: '#f4e5bf' }] },
  gull: { disc: '#aa4a3a', breath: 3.5, blink: 5.7, special: 10, eyes: [{ c: [52, 36], r: [6.5, 3], lid: '#f4e5bf' }, { c: [68, 35], r: [4.5, 2.2], lid: '#f4e5bf' }],
    parts: [{ poly: [[10, 82], [28, 69], [46, 66], [51, 76], [43, 100], [14, 100]], pivot: [46, 70], keep: 5, rot: -4 }] },
  crab: { disc: NAVY, breath: 3.4, blink: 4.9, special: 9.5, eyes: [{ c: [41, 53], r: [5, 2.5], lid: '#aa4a3a' }, { c: [61, 54], r: [5, 2.5], lid: '#aa4a3a' }],
    parts: [{ poly: [[3, 34], [15, 18], [30, 15], [44, 23], [37, 38], [40, 52], [26, 55], [10, 50]], pivot: [37, 50], keep: 5, rot: 6 }, { poly: [[59, 34], [69, 21], [84, 22], [95, 35], [92, 50], [77, 55], [62, 50]], pivot: [66, 48], keep: 5, rot: -6 }] },
  turtle: { disc: '#1f7074', breath: 4.6, blink: 7.1, special: 12, eyes: [{ c: [54, 30], r: [6, 3], lid: '#f4e5bf' }],
    fx: [{ star: [86, 33], c: '#f6f1e6' }] },
  diver: { disc: '#aa4a3a', breath: 3.7, blink: 5.1, special: 10.5, eyes: [{ c: [58, 37], r: [6.5, 2.8], lid: '#e6b43f' }],
    fx: [{ star: [82, 58], c: '#f6f1e6' }] },
  sailor: { disc: '#1b2563', breath: 4.3, blink: 5.9, special: 11.5, eyes: [{ c: [59, 33], r: [6, 2.6], lid: '#e6b43f' }],
    parts: [{ poly: [[51, 26], [60, 23], [70, 26], [70, 28.5], [60, 26.5], [51, 28.5]], hole: '#e6b43f', lift: -9 }] },
  hermit: { disc: '#1f7074', breath: 3.6, blink: 4.4, special: 8.5, eyes: [{ c: [45, 57], r: [5, 2.4], lid: '#aa4a3a' }, { c: [67, 58], r: [5, 2.4], lid: '#aa4a3a' }],
    fx: [{ steam: [46, 10] }, { steam: [56, 9] }, { steam: [66, 10] }] },
  cat: { disc: '#1b2563', breath: 4.8, blink: 6.6, special: 9, eyes: [{ c: [32, 54], r: [7, 3.5], lid: '#e6b43f' }, { c: [60, 46], r: [7, 3.5], lid: '#e6b43f' }],
    parts: [{ poly: [[48, 30], [56, 18], [67, 8], [73, 10], [72, 28], [62, 34], [54, 34]], pivot: [60, 34], keep: 5, rot: 4 }] },
  phone: { disc: '#1f7074', breath: 3.9, blink: 5.5, special: 10, eyes: [{ c: [46, 28], r: [6, 2.6], lid: '#aa4a3a' }, { c: [67, 29], r: [6, 2.6], lid: '#aa4a3a' }],
    parts: [{ circle: [57.5, 57, 20], pivot: [57.5, 57], keep: 0, rot: 16 }] },
  palm: { disc: NAVY, breath: 4.2, blink: 6.3, special: 11, glints: [[[52, 49.5], [48, 57]], [[66, 49.5], [62, 57]]],
    parts: [{ colour: '#4c6b58', pivot: [50, 60], keep: 0, rot: 2 }] },
}

const p = (v) => (v * W) / 100
const near = (i, size) => i >= 0 && i < size

function inPoly(x, y, pts) {
  let c = false
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i], [xj, yj] = pts[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c
  }
  return c
}

async function snapped(slug) {
  const { data } = await sharp(path.join(HERE, 'c', `${slug}.png`)).resize(W, W).removeAlpha().raw().toBuffer({ resolveWithObject: true })
  const cache = new Map()
  const idx = new Uint8Array(W * W)
  for (let i = 0; i < W * W; i++) {
    const key = (data[i * 3] << 16) | (data[i * 3 + 1] << 8) | data[i * 3 + 2]
    let k = cache.get(key)
    if (k === undefined) {
      const L = lab([data[i * 3], data[i * 3 + 1], data[i * 3 + 2]])
      let best = 1e9
      PAL_LAB.forEach((q, n) => {
        const d = Math.hypot(L[0] - q[0], L[1] - q[1], L[2] - q[2])
        if (d < best) (best = d), (k = n)
      })
      cache.set(key, k)
    }
    idx[i] = k
  }
  // the thin fringe of in-between colours along every edge goes to whichever colour surrounds it
  for (let pass = 0; pass < 3; pass++) {
    const src = idx.slice()
    for (let y = 2; y < W - 2; y++)
      for (let x = 2; x < W - 2; x++) {
        const me = src[y * W + x]
        const count = new Array(PALETTE.length).fill(0)
        for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) count[src[(y + dy) * W + x + dx]]++
        if (count[me] <= 7) idx[y * W + x] = count.indexOf(Math.max(...count))
      }
  }
  return idx
}

/** One layer's outlines, a path per colour, stacked so no seam shows between neighbours. */
async function trace(layer) {
  const area = new Map()
  for (let i = 0; i < W * W; i++) if (layer[i] !== 255) area.set(layer[i], (area.get(layer[i]) ?? 0) + 1)
  const order = [...area.entries()].filter(([, n]) => n > 30).sort((a, b) => b[1] - a[1]).map(([c]) => c)
  let out = ''
  for (let n = 0; n < order.length; n++) {
    const inside = new Set(order.slice(n))
    const px = Buffer.alloc(W * W, 255)
    let any = false
    for (let i = 0; i < W * W; i++) if (inside.has(layer[i])) (px[i] = 0), (any = true)
    if (!any) continue
    const png = await sharp(px, { raw: { width: W, height: W, channels: 1 } }).png().toBuffer()
    const tag = await new Promise((res, rej) => {
      const t = new Potrace({ turdSize: 14, optCurve: true, optTolerance: 0.5, alphaMax: 1, threshold: 128, blackOnWhite: true })
      t.loadImage(png, (e) => (e ? rej(e) : res(t.getPathTag(PALETTE[order[n]]))))
    })
    out += tag.replace(/ stroke="none"/, '').replace(/ fill-rule="evenodd"/, ' fill-rule="evenodd"').replace(/(\d+\.\d)\d+/g, '$1').replace(/\s*\n\s*/g, '')
  }
  return out
}

function lids(c) {
  let s = ''
  for (const e of c.eyes ?? []) {
    const [x, y] = e.c.map(p), [rx, ry] = [p(e.r[0]), p(e.r[1])]
    s += `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${e.lid}"/><path d="M${x - rx} ${y + 2}Q${x} ${y + ry * 0.9} ${x + rx} ${y + 2}" fill="none" stroke="${NAVY}" stroke-width="11" stroke-linecap="round"/>`
  }
  for (const [a, b] of c.glints ?? []) s += `<path d="M${p(a[0])} ${p(a[1])}L${p(b[0])} ${p(b[1])}" stroke="#f6f1e6" stroke-width="16" stroke-linecap="round"/>`
  return s
}

function fx(c) {
  return (c.fx ?? [])
    .map((f, i) => {
      const d = `style="animation-delay:${(i * 0.12).toFixed(2)}s"`
      if (f.dot) return `<circle class="f" ${d} cx="${p(f.dot[0])}" cy="${p(f.dot[1])}" r="14" fill="${f.c}"/>`
      if (f.ring) return `<circle class="f" ${d} cx="${p(f.ring[0])}" cy="${p(f.ring[1])}" r="15" fill="none" stroke="${f.c}" stroke-width="7"/>`
      if (f.star) {
        const [x, y] = f.star.map(p), r = 34, q = 7
        return `<path class="f" ${d} d="M${x} ${y - r}L${x + q} ${y - q}L${x + r} ${y}L${x + q} ${y + q}L${x} ${y + r}L${x - q} ${y + q}L${x - r} ${y}L${x - q} ${y - q}Z" fill="${f.c}"/>`
      }
      const [x, y] = f.steam.map(p)
      return `<path class="f" ${d} d="M${x} ${y + 30}q-16 -16 0 -32t0 -32" fill="none" stroke="#f4e5bf" stroke-width="10" stroke-linecap="round"/>`
    })
    .join('')
}

function css(c, full, parts) {
  const s = c.special
  const special = !full
    ? ''
    : parts
        .map((m, i) => {
          const [x, y] = m.pivot ? m.pivot.map(p) : [0, 0]
          const to = m.lift ? `translateY(${m.lift}px)` : `rotate(${m.rot}deg)`
          const back = m.lift ? 'none' : `rotate(${-m.rot * 0.45}deg)`
          return `.m${i}{transform-origin:${x}px ${y}px;animation:m${i} ${s}s ease-in-out infinite}@keyframes m${i}{0%,86%,100%{transform:none}90%{transform:${to}}94%{transform:${back}}97%{transform:${to}}}`
        })
        .join('') + `.f{opacity:0;animation:f ${s}s linear infinite}@keyframes f{0%,84%,100%{opacity:0;transform:none}88%{opacity:1;transform:none}98%{opacity:0;transform:translateY(-34px)}}`
  return `<style>.b{transform-origin:512px 1024px;animation:b ${c.breath}s steps(9) infinite alternate}@keyframes b{to{transform:scale(1.012,1.02)}}.k{opacity:0;animation:k ${c.blink}s step-end infinite}@keyframes k{0%{opacity:0}95%{opacity:1}98%{opacity:0}}${special}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>`
}

async function build(slug) {
  const c = CAST[slug]
  const idx = await snapped(slug)
  const disc = PALETTE.indexOf(c.disc)
  const R2 = (W / 2 - 8) ** 2 // the master's own antialiased rim stays out
  const plate = new Uint8Array(W * W).fill(255)
  for (let i = 0; i < W * W; i++) {
    const x = i % W, y = (i / W) | 0
    if ((x - W / 2) ** 2 + (y - W / 2) ** 2 > R2) continue
    if (idx[i] !== disc) plate[i] = idx[i]
  }
  const cut = []
  for (const m of c.parts ?? []) {
    const layer = new Uint8Array(W * W).fill(255)
    const pts = m.poly?.map(([a, b]) => [p(a), p(b)])
    const piv = m.pivot?.map(p)
    const keep = p(m.keep ?? 0)
    const hole = m.hole ? PALETTE.indexOf(m.hole) : 255
    const colour = m.colour ? PALETTE.indexOf(m.colour) : -1
    const circle = m.circle?.map(p)
    for (let i = 0; i < W * W; i++) {
      const x = i % W, y = (i / W) | 0
      if (plate[i] === 255 && !(hole !== 255)) continue
      const hit = pts ? inPoly(x, y, pts) : circle ? (x - circle[0]) ** 2 + (y - circle[1]) ** 2 <= circle[2] ** 2 : plate[i] === colour
      if (!hit) continue
      if (idx[i] !== disc) layer[i] = idx[i]
      if (!keep || !piv || (x - piv[0]) ** 2 + (y - piv[1]) ** 2 > keep ** 2) plate[i] = hole
    }
    cut.push({ m, layer })
  }
  const base = await trace(plate)
  const moved = await Promise.all(cut.map(async ({ layer }) => trace(layer)))
  const open = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024">'
  const frame = (style, partsMarkup, top, bottom) => `${open}${style}<defs><clipPath id="c"><circle cx="512" cy="512" r="512"/></clipPath></defs><g clip-path="url(#c)"><rect width="1024" height="1024" fill="${c.disc}"/><g class="b" id="body"><g id="plate">${base}</g>${partsMarkup}${bottom}</g>${top}</g></svg>`
  const partsOf = (live) => moved.map((m, i) => `<g id="part-${i}"${live ? ` class="m${i}"` : ''}>${m}</g>`).join('')
  const lidMarkup = `<g class="k" id="lids">${lids(c)}</g>`
  fs.writeFileSync(path.join(OUT, `${slug}.svg`), frame('', partsOf(false), '', ''))
  fs.writeFileSync(path.join(OUT, `${slug}-idle.svg`), frame(css(c, false, []), partsOf(false), '', lidMarkup))
  fs.writeFileSync(path.join(OUT, `${slug}-full.svg`), frame(css(c, true, cut.map((x) => x.m)), partsOf(true), `<g id="fx">${fx(c)}</g>`, lidMarkup))
  // the master, reduced to its palette: this is what is kept in the repository
  const px = Buffer.alloc(W * W * 3)
  for (let i = 0; i < W * W; i++) rgb(PALETTE[idx[i]]).forEach((v, n) => (px[i * 3 + n] = v))
  await sharp(px, { raw: { width: W, height: W, channels: 3 } }).png({ palette: true, colours: 16 }).toFile(path.join(HERE, 'c', `${slug}.tmp.png`))
  fs.renameSync(path.join(HERE, 'c', `${slug}.tmp.png`), path.join(HERE, 'c', `${slug}.png`))
  console.log(slug, Math.round(fs.statSync(path.join(OUT, `${slug}.svg`)).size / 1024) + 'KB', Math.round(fs.statSync(path.join(OUT, `${slug}-full.svg`)).size / 1024) + 'KB')
}

;(async () => {
  fs.mkdirSync(OUT, { recursive: true })
  for (const slug of process.argv[2] ? process.argv.slice(2) : Object.keys(CAST)) await build(slug)
})().catch((e) => {
  console.error(String(e?.stack ?? e).slice(0, 800))
  process.exit(1)
})
