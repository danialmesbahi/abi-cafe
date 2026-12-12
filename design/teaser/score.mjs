// The teaser's original score and sound design, synthesised from scratch (no samples, no third-party music).
// Reads film/timeline.js so every hit lands on the picture. Writes out/score.wav (48 kHz stereo).
// Palette: a D hijaz-like mode (D Eb F# G A Bb C) heard in Bushehri bandari music; ney-like breath flute,
// plucked oud (Karplus-Strong), dammam-style low drum and frame drum, waves, bubbles, a door bell, a phone bell.
import fs from 'node:fs'; import vm from 'node:vm'
const ctx = {}; vm.runInNewContext(fs.readFileSync('film/timeline.js', 'utf8'), ctx); const TL = ctx.TL
const SR = 48000, N = Math.ceil((TL.end + 1) * SR)
const L = new Float32Array(N), R = new Float32Array(N)        // dry bus
const VL = new Float32Array(N), VR = new Float32Array(N)      // reverb send
let seed = 12345; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296 }
const hz = m => 440 * Math.pow(2, (m - 69) / 12)
const D = 50 // D3 in midi
const MODE = [0, 1, 4, 5, 7, 8, 10] // D Eb F# G A Bb C
const deg = (d, oct = 0) => D + MODE[((d % 7) + 7) % 7] + 12 * (Math.floor(d / 7) + oct)
function add(i, l, r, send = 0) { if (i < 0 || i >= N) return; L[i] += l; R[i] += r; VL[i] += l * send; VR[i] += r * send }
const pan = p => [Math.cos((p + 1) * Math.PI / 4), Math.sin((p + 1) * Math.PI / 4)]
const env = (t, a, d) => t < 0 ? 0 : t < a ? t / a : Math.exp(-(t - a) / d)

// ---------- instruments ----------
function pluck(t0, midi, { vol = .25, p = 0, decay = .996, send = .35, bright = .5 } = {}) {   // oud-ish
  const f = hz(midi), n = Math.max(2, Math.round(SR / f)), buf = new Float32Array(n)
  for (let i = 0; i < n; i++) buf[i] = (rnd() * 2 - 1) * (i < n * bright ? 1 : .3)
  const [gl, gr] = pan(p), s0 = Math.floor(t0 * SR), len = Math.floor(SR * 3.2); let k = 0, prev = 0
  for (let i = 0; i < len; i++) {
    const a = buf[k], b = buf[(k + 1) % n], v = decay * .5 * (a + b); buf[k] = v; k = (k + 1) % n
    const o = (a + prev) * .5; prev = a; const fade = (i < 40 ? i / 40 : 1) * Math.min(1, (len - i) / (SR * .4))
    add(s0 + i, o * vol * gl * fade, o * vol * gr * fade, send)
  }
}
function ney(t0, dur, midi, { vol = .12, p = .1, send = .6 } = {}) {   // breathy end-blown flute
  const f = hz(midi), s0 = Math.floor(t0 * SR), n = Math.floor((dur + .4) * SR), [gl, gr] = pan(p); let ph = 0, lp = 0
  for (let i = 0; i < n; i++) {
    const t = i / SR, a = Math.min(1, t / .18) * Math.min(1, Math.max(0, (dur + .4 - t) / .45))
    const vib = 1 + .006 * Math.sin(2 * Math.PI * 5.1 * t) * Math.min(1, t / .6)
    ph += 2 * Math.PI * f * vib / SR
    lp += .08 * ((rnd() * 2 - 1) - lp)
    const v = (Math.sin(ph) + .28 * Math.sin(2 * ph) + .08 * Math.sin(3 * ph)) * (.85 + .15 * Math.sin(t * 3)) + lp * 1.4
    add(s0 + i, v * a * vol * gl, v * a * vol * gr, send)
  }
}
function pad(t0, dur, notes, { vol = .05, send = .7, cut = .04 } = {}) {   // soft detuned saw strings
  const s0 = Math.floor(t0 * SR), n = Math.floor(dur * SR); const ph = notes.flatMap(m => [[hz(m) * .997, 0, -.6], [hz(m) * 1.003, .5, .6]]); let fl = 0, fr = 0
  for (let i = 0; i < n; i++) {
    const t = i / SR, a = Math.min(1, t / 2.5) * Math.min(1, (dur - t) / 2.5)
    let l = 0, r = 0
    for (const o of ph) { o[1] = (o[1] + o[0] / SR) % 1; const s = o[1] * 2 - 1; l += s * (1 - o[2]) * .5; r += s * (1 + o[2]) * .5 }
    fl += cut * (l - fl); fr += cut * (r - fr)
    add(s0 + i, fl * a * vol, fr * a * vol, send)
  }
}
function drone(t0, dur, midi, vol = .12) {
  const s0 = Math.floor(t0 * SR), n = Math.floor(dur * SR), f = hz(midi)
  for (let i = 0; i < n; i++) { const t = i / SR, a = Math.min(1, t / 3) * Math.min(1, (dur - t) / 3), lfo = .75 + .25 * Math.sin(t * .7)
    const v = (Math.sin(2 * Math.PI * f * t) + .5 * Math.sin(2 * Math.PI * f * 2.003 * t) + .25 * Math.sin(2 * Math.PI * f * 3.01 * t)) * a * lfo * vol
    add(s0 + i, v, v * .96, .3) }
}
function thump(t0, { f0 = 120, f1 = 42, vol = .7, d = .35, p = 0, click = .04, send = .15 } = {}) {   // dammam / sub hit
  const s0 = Math.floor(t0 * SR), n = Math.floor(d * 4 * SR), [gl, gr] = pan(p); let ph = 0
  for (let i = 0; i < n; i++) { const t = i / SR, f = f1 + (f0 - f1) * Math.exp(-t * 18); ph += 2 * Math.PI * f / SR
    const v = Math.sin(ph) * Math.exp(-t / d) * vol + (t < .004 ? (rnd() * 2 - 1) * click : 0); add(s0 + i, v * gl, v * gr, send) }
}
function slap(t0, { vol = .22, p = 0, f = 1400, d = .06, send = .3 } = {}) {   // frame drum rim / shaker
  const s0 = Math.floor(t0 * SR), n = Math.floor(d * 6 * SR), [gl, gr] = pan(p); let b1 = 0, b2 = 0; const w = 2 * Math.PI * f / SR, q = .35
  for (let i = 0; i < n; i++) { const x = (rnd() * 2 - 1) * Math.exp(-i / SR / d); b1 += w * (x - b1 - q * b2); b2 += w * b1; add(s0 + i, b2 * vol * gl, b2 * vol * gr, send) }
}
function noiseBed(t0, dur, { vol = .1, cut = .02, mod = 0, modRate = .16, p = 0, send = .2, swell } = {}) {
  const s0 = Math.floor(t0 * SR), n = Math.floor(dur * SR); let a1 = 0, a2 = 0, b = 0
  for (let i = 0; i < n; i++) { const t = i / SR; const x = rnd() * 2 - 1; b = .995 * b + .05 * x // brown-ish
    a1 += cut * (x * .3 + b - a1); a2 += cut * (a1 - a2)
    let a = Math.min(1, t / 1.5) * Math.min(1, (dur - t) / 1.5); if (mod) a *= 1 - mod + mod * Math.pow(.5 + .5 * Math.sin(2 * Math.PI * modRate * t + p), 2)
    if (swell) a *= swell(t / dur)
    add(s0 + i, a2 * a * vol * (1 - p * .3), a2 * a * vol * (1 + p * .3), send) }
}
function whoosh(t0, d = .9, vol = .35, up = true) {
  const s0 = Math.floor(t0 * SR), n = Math.floor(d * SR); let b1 = 0, b2 = 0
  for (let i = 0; i < n; i++) { const x = i / n, f = up ? 300 + 4200 * x * x : 4500 - 4200 * x, w = 2 * Math.PI * f / SR
    const v = rnd() * 2 - 1; b1 += w * (v - b1 - .5 * b2); b2 += w * b1; const a = Math.sin(Math.PI * x) ** 2
    add(s0 + i, b2 * a * vol * (1 - x * .6), b2 * a * vol * (.4 + x * .6), .5) }
}
function bubble(t0, vol = .06) {
  const s0 = Math.floor(t0 * SR), n = Math.floor(.12 * SR), f0 = 500 + rnd() * 900, p = rnd() * 2 - 1, [gl, gr] = pan(p); let ph = 0
  for (let i = 0; i < n; i++) { const t = i / SR; ph += 2 * Math.PI * f0 * (1 + t * 14) / SR; const v = Math.sin(ph) * Math.exp(-t / .03) * vol; add(s0 + i, v * gl, v * gr, .6) }
}
function bell(t0, f = 1318, vol = .18, d = 1.6, p = 0) {   // door bell
  const parts = [[1, 1], [2.76, .5], [5.4, .25], [8.9, .1]], s0 = Math.floor(t0 * SR), n = Math.floor(d * 3 * SR), [gl, gr] = pan(p)
  for (let i = 0; i < n; i++) { const t = i / SR; let v = 0; for (const [m, a] of parts) v += a * Math.sin(2 * Math.PI * f * m * t) * Math.exp(-t / (d / m ** .5)); add(s0 + i, v * vol * gl, v * vol * gr, .6) }
}
function phoneRing(t0, dur = 1.3, vol = .13) {   // a rotary phone's twin bells struck ~20 times a second
  const s0 = Math.floor(t0 * SR), n = Math.floor(dur * SR)
  for (let i = 0; i < n; i++) { const t = i / SR, strike = (t * 20) % 1, a = Math.exp(-strike * 6) * Math.min(1, (dur - t) / .1)
    const v = (Math.sin(2 * Math.PI * 1290 * t) + .7 * Math.sin(2 * Math.PI * 1720 * t) + .3 * Math.sin(2 * Math.PI * 3150 * t)) * a * vol
    add(s0 + i, v * .9, v, .35) }
}
function crackle(t0, dur, vol = .05) { const s0 = Math.floor(t0 * SR), n = Math.floor(dur * SR); for (let i = 0; i < n; i++) if (rnd() < .0009) { const a = (rnd() * 2 - 1) * vol * (.3 + rnd()); for (let j = 0; j < 30; j++) add(s0 + i + j, a * Math.exp(-j / 6), a * Math.exp(-j / 6) * .8, .1) } }
function reverseSwell(tHit, d = 1.6, vol = .25) { noiseBed(tHit - d, d, { vol, cut: .08, swell: x => Math.pow(x, 3), send: .4 }) }

// ---------- arrangement ----------
const S = TL.surface, IN = TL.inside, F = TL.fin, END = TL.end
// 1. under water
drone(0, S + .4, D - 24, .16); drone(0, S + .4, D - 12 + 7, .05)
noiseBed(0, S + .3, { vol: .5, cut: .006, mod: .5, modRate: .12, send: .3 })
for (let t = .6; t < S; t += .15 + rnd() * .5) if (rnd() < .55) bubble(t, .03 + rnd() * .05)
for (let t = 1.0; t < S - .5; t += 1.7) { thump(t, { f0: 70, f1: 38, vol: .45, d: .18 }); thump(t + .26, { f0: 70, f1: 38, vol: .3, d: .16 }) }
pad(1.0, S + 1, [D - 12, D - 5, D + 3], { vol: .035, cut: .02 })
// 2. the surface breaks
reverseSwell(S, 2.2, .5); whoosh(S - .25, .7, .4, false); noiseBed(S - .05, 1.6, { vol: .9, cut: .3, swell: x => Math.exp(-x * 5), send: .3 })
// 3. harbour and promenade: waves, pad, ney, oud
noiseBed(S, IN - S + .5, { vol: .38, cut: .03, mod: .7, modRate: .15, send: .25 })
noiseBed(S, IN - S + .5, { vol: .22, cut: .05, mod: .7, modRate: .11, p: 1.4, send: .25 })
pad(S, IN - S + 2, [D - 12, D - 5, D, D + 4], { vol: .05 })
const neyLine = [[4, 1.6], [5, .7], [4, 1.2], [3, .8], [2, 2.2], [3, .6], [4, .6], [5, 1.0], [4, 2.4]]
{ let t = S + 1.8; for (const [d, len] of neyLine) { ney(t, len, deg(d, 1), { vol: .085 }); t += len + .15 } }
for (let t = S + 3.0, i = 0; t < IN - 1.5; t += .9, i++) if (i % 4 !== 3) pluck(t, deg([0, 4, 2, 4][i % 4], 0), { vol: .16, p: -.3 })
bell(IN - 1.15, 1318, .14, 1.5, .2); bell(IN - .95, 1568, .1, 1.5, -.2)
whoosh(IN - .9, 1.0, .3, true)
// 4. behind the door: a bandari groove, 6/8 at about 104 bpm
const beat = 60 / 104 / 2
const oud = [0, 0, 1, 2, 3, 2, 1, 0, 4, 3, 2, 1]
let bar = 0
for (let t = IN + .1; t < F - .2; t += beat * 6, bar++) {
  for (let s = 0; s < 6; s++) { const tt = t + s * beat; if (tt > F - .25) break
    if (s === 0) thump(tt, { vol: .6, d: .3 }); if (s === 3) thump(tt, { vol: .42, d: .22, f0: 140, f1: 55 })
    if (s === 2 || s === 5) slap(tt, { vol: .2, p: .3 }); slap(tt, { vol: .05, f: 6000, d: .02, p: -.4, send: .1 })
    if (bar % 2 === 0 || s % 2 === 0) pluck(tt, deg(oud[(bar * 6 + s) % 12], 0), { vol: .13, p: -.25, decay: .993 })
  }
}
pad(IN, F - IN + 1.5, [D - 12, D - 5, D, D + 7], { vol: .04 })
TL.ch.forEach((c, i) => { if (i) whoosh(c - .45, .75, .28, i % 2 === 0) })
phoneRing(TL.ch[2] + .05, 1.2); phoneRing(TL.ch[2] + 1.6, .25, .06)
crackle(TL.ch[3] + 2.6, TL.ch[4] - TL.ch[3] - 2.4); thump(TL.ch[3] + 2.75, { f0: 300, f1: 90, vol: .2, d: .05 })
thump(TL.ch[4] + 1.92, { f0: 160, f1: 50, vol: .7, d: .12, click: .4 }); slap(TL.ch[4] + 1.92, { vol: .4, f: 900, d: .05 })
// 5. the mark
reverseSwell(F + .9, 1.6, .45); thump(F + .9, { f0: 90, f1: 30, vol: 1.0, d: .9, send: .5 })
drone(F + .6, END - F - .4, D - 24, .14); pad(F + .6, END - F, [D - 12, D - 5, D, D + 4, D + 7], { vol: .055 })
{ let t = F + 2.4; for (const [d, len] of [[4, 1.4], [2, 1.0], [0, 3.2]]) { ney(t, len, deg(d, 1), { vol: .08 }); t += len + .2 } }
pluck(F + 5.0, deg(0, -1), { vol: .2 }); pluck(F + 5.0, deg(4, -1), { vol: .14 })

// ---------- reverb (Schroeder: 4 combs + 2 allpasses per side), then master ----------
function reverb(inp, sizes) {
  const out = new Float32Array(N)
  for (const [len, fb] of sizes.combs) { const b = new Float32Array(len); let k = 0, lp = 0; for (let i = 0; i < N; i++) { const y = b[k]; lp = y * .7 + lp * .3; b[k] = inp[i] + lp * fb; k = (k + 1) % len; out[i] += y * .25 } }
  for (const len of sizes.aps) { const b = new Float32Array(len); let k = 0; for (let i = 0; i < N; i++) { const bv = b[k], x = out[i]; const y = -x + bv; b[k] = x + bv * .5; k = (k + 1) % len; out[i] = y } }
  return out
}
const rl = reverb(VL, { combs: [[1557, .86], [1617, .86], [1491, .87], [1422, .87]], aps: [225, 556] })
const rr = reverb(VR, { combs: [[1580, .86], [1640, .86], [1514, .87], [1445, .87]], aps: [248, 579] })
let peak = 0; for (let i = 0; i < N; i++) { L[i] += rl[i] * .55; R[i] += rr[i] * .55; peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i])) }
const g = .89 / peak, fadeEnd = Math.floor(END * SR), fadeStart = Math.floor((END - 1.6) * SR)
const pcm = Buffer.alloc(N * 4)
for (let i = 0; i < N; i++) { const f = i < fadeStart ? 1 : i > fadeEnd ? 0 : 1 - (i - fadeStart) / (fadeEnd - fadeStart)
  pcm.writeInt16LE(Math.round(Math.tanh(L[i] * g * 1.1) * f * 32000), i * 4); pcm.writeInt16LE(Math.round(Math.tanh(R[i] * g * 1.1) * f * 32000), i * 4 + 2) }
const h = Buffer.alloc(44); h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22)
h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * 4, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(pcm.length, 40)
fs.mkdirSync('out', { recursive: true }); fs.writeFileSync('out/score.wav', Buffer.concat([h, pcm])); console.log('score', (N / SR).toFixed(1) + 's', 'peak', peak.toFixed(2))
