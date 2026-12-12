// Score for the vertical teaser: an original bandari-trap beat at 140 bpm, synthesised from scratch.
// Bandari «org» lead in a D hijaz-like mode (D Eb F# G A Bb C), 808 bass, trap hats with rolls, claps,
// dammam-style 3-3-2 accents, plus the chat pops, the tap, risers and impacts on the picture's cuts.
// Reads film2/timeline.js. Writes out/score2.wav (48 kHz stereo).
import fs from 'node:fs'; import vm from 'node:vm'
const ctx = {}; vm.runInNewContext(fs.readFileSync('film2/timeline.js', 'utf8'), ctx); const TL = ctx.TL
const SR = 48000, N = Math.ceil((TL.end + 1.5) * SR), B = TL.beat, BAR = TL.bar, S16 = B / 4, SEC = TL.sec
const L = new Float32Array(N), R = new Float32Array(N), VL = new Float32Array(N), VR = new Float32Array(N)
let seed = 7; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296 }
const hz = m => 440 * Math.pow(2, (m - 69) / 12)
const MODE = [0, 1, 4, 5, 7, 8, 10], D4 = 62
const deg = (d, oct = 0) => D4 + MODE[((d % 7) + 7) % 7] + 12 * (Math.floor(d / 7) + oct)
const pan = p => [Math.cos((p + 1) * Math.PI / 4), Math.sin((p + 1) * Math.PI / 4)]
function add(i, l, r, send = 0) { if (i < 0 || i >= N) return; L[i] += l; R[i] += r; VL[i] += l * send; VR[i] += r * send }

function bp(f, q = .5) { const w = 2 * Math.PI * f / SR; let a = 0, b = 0; return x => { a += w * (x - a - q * b); b += w * a; return b } }
function lp(c) { let y = 0; return x => (y += c * (x - y)) }

function kick(t0, vol = .9) { const s0 = Math.floor(t0 * SR); let ph = 0
  for (let i = 0; i < SR * .35; i++) { const t = i / SR, f = 48 + 160 * Math.exp(-t * 28); ph += 2 * Math.PI * f / SR; const v = Math.tanh(Math.sin(ph) * Math.exp(-t / .12) * 2.2) * vol * .55; add(s0 + i, v, v, .05) } }
function e808(t0, midi, len, vol = .8, glideFrom) { const s0 = Math.floor(t0 * SR), n = Math.floor((len + .15) * SR); let ph = 0
  for (let i = 0; i < n; i++) { const t = i / SR, m = glideFrom !== undefined ? midi + (glideFrom - midi) * Math.exp(-t * 14) : midi
    ph += 2 * Math.PI * hz(m) / SR; const a = Math.min(1, t / .004) * Math.exp(-t / 1.1) * Math.min(1, (n - i) / (SR * .06))
    const v = Math.tanh(Math.sin(ph) * 2.4 * a) * vol * .5; add(s0 + i, v, v, 0) } }
function clap(t0, vol = .5) { const s0 = Math.floor(t0 * SR), f = bp(1500, .6), body = bp(220, .9)
  for (let i = 0; i < SR * .3; i++) { const t = i / SR, burst = [0, .011, .022].some(o => t >= o && t < o + .009) ? 1 : 0, env = burst + Math.exp(-t / .07) * .8
    const x = (rnd() * 2 - 1) * env; const v = (f(x) * 1.4 + body(x) * .3) * vol; add(s0 + i, v * .95, v, .35) } }
function hat(t0, vol = .16, open = false, p = .2) { const s0 = Math.floor(t0 * SR), [gl, gr] = pan(p), d = open ? .12 : .025; let l1 = 0, l2 = 0; const f = x => { l1 += .55 * (x - l1); l2 += .55 * (l1 - l2); return x - l2 }
  for (let i = 0; i < SR * d * 5; i++) { const v = f(rnd() * 2 - 1) * Math.exp(-i / SR / d) * vol; add(s0 + i, v * gl, v * gr, .1) } }
function dammam(t0, slap = false, vol = .45) { const s0 = Math.floor(t0 * SR); let ph = 0; const f = bp(slap ? 900 : 300, .5)
  for (let i = 0; i < SR * .3; i++) { const t = i / SR; ph += 2 * Math.PI * (slap ? 330 : 95 + 70 * Math.exp(-t * 30)) / SR
    const v = (Math.sin(ph) * (slap ? .25 : 1) * Math.exp(-t / (slap ? .05 : .14)) + f(rnd() * 2 - 1) * Math.exp(-t / .03) * (slap ? 1.2 : .4)) * vol; add(s0 + i, v * (slap ? .7 : 1), v, .25) } }
// the bandari «org»: two detuned squares through a soft filter, vibrato after the attack, short glide between notes
function org(t0, midi, len, vol = .11, from, cut = .18) { const s0 = Math.floor(t0 * SR), n = Math.floor((len + .05) * SR); let p1 = 0, p2 = 0; const f = lp(cut)
  for (let i = 0; i < n; i++) { const t = i / SR, m = from !== undefined ? midi + (from - midi) * Math.exp(-t * 40) : midi
    const vib = 1 + .009 * Math.sin(2 * Math.PI * 6.2 * t) * Math.min(1, Math.max(0, (t - .08) / .1)), fr = hz(m) * vib
    p1 = (p1 + fr / SR) % 1; p2 = (p2 + fr * 1.006 / SR) % 1
    const sq = (p1 < .5 ? 1 : -1) * .6 + (p2 < .42 ? 1 : -1) * .4
    const a = Math.min(1, t / .006) * Math.min(1, (n - i) / (SR * .025)) * (.85 + .15 * Math.exp(-t * 8))
    const v = f(sq) * a * vol; add(s0 + i, v * .9, v, .3) } }
function pad(t0, dur, notes, vol = .04) { const s0 = Math.floor(t0 * SR), n = Math.floor(dur * SR), ph = notes.map(m => [hz(m), 0, hz(m) * 1.004, .3]); const fl = lp(.03), fr = lp(.03)
  for (let i = 0; i < n; i++) { const t = i / SR, a = Math.min(1, t / .6) * Math.min(1, (dur - t) / .8); let l = 0, r = 0
    for (const o of ph) { o[1] = (o[1] + o[0] / SR) % 1; o[3] = (o[3] + o[2] / SR) % 1; l += o[1] * 2 - 1; r += o[3] * 2 - 1 }
    add(s0 + i, fl(l) * a * vol, fr(r) * a * vol, .6) } }
function riser(t1, d, vol = .3) { const s0 = Math.floor((t1 - d) * SR), n = Math.floor(d * SR); let ph = 0
  let a1 = 0, b1 = 0
  for (let i = 0; i < n; i++) { const x = i / n, w = 2 * Math.PI * (400 + 7000 * x * x) / SR; ph += 2 * Math.PI * (200 + 900 * x * x) / SR
    a1 += w * ((rnd() * 2 - 1) - a1 - .3 * b1); b1 += w * a1
    const v = (b1 * .8 + Math.sin(ph) * .15) * Math.pow(x, 2.2) * vol; add(s0 + i, v * (1 - x * .5), v * (.5 + x * .5), .4) } }
function impact(t0, vol = 1) { const s0 = Math.floor(t0 * SR); let ph = 0; const f = lp(.05)
  for (let i = 0; i < SR * 2.2; i++) { const t = i / SR; ph += 2 * Math.PI * (30 + 70 * Math.exp(-t * 6)) / SR
    const v = (Math.tanh(Math.sin(ph) * 3) * Math.exp(-t / .7) * .6 + f(rnd() * 2 - 1) * Math.exp(-t / .5) * 1.5) * vol; add(s0 + i, v, v, .5) } }
function whoosh(t0, d = .35, vol = .25) { const s0 = Math.floor(t0 * SR), n = Math.floor(d * SR)
  let a1 = 0, b1 = 0
  for (let i = 0; i < n; i++) { const x = i / n, w = 2 * Math.PI * (800 + 5000 * Math.sin(Math.PI * x)) / SR; a1 += w * ((rnd() * 2 - 1) - a1 - .4 * b1); b1 += w * a1; const v = b1 * Math.sin(Math.PI * x) ** 2 * vol; add(s0 + i, v * (1 - x), v * x, .3) } }
function blip(t0, f0 = 1100, f1 = 1650, vol = .18) { const s0 = Math.floor(t0 * SR); let ph = 0   // message pop
  for (let i = 0; i < SR * .12; i++) { const t = i / SR; ph += 2 * Math.PI * (f0 + (f1 - f0) * Math.min(1, t / .03)) / SR; const v = Math.sin(ph) * Math.exp(-t / .035) * vol; add(s0 + i, v, v, .25) } }
function shimmer(t0, d = 1.5, vol = .07) { for (let k = 0; k < 14; k++) { const t = t0 + k * d / 14, f = hz(deg(k % 7, 2)); const s0 = Math.floor(t * SR); for (let i = 0; i < SR * .5; i++) { const v = Math.sin(2 * Math.PI * f * i / SR) * Math.exp(-i / SR / .18) * vol; add(s0 + i, v * (k % 2 ? 1 : .4), v * (k % 2 ? .4 : 1), .7) } } }

function tapeStop(t0, d) { const s0 = Math.floor(t0 * SR), n = Math.floor(d * SR); let p1 = 0, p2 = 0   // the beat slowing to a halt
  for (let i = 0; i < n; i++) { const x = i / n, sp = Math.pow(1 - x, 1.6); p1 += 2 * Math.PI * hz(deg(0, -3)) * sp / SR; p2 = (p2 + hz(deg(4)) * sp / SR) % 1
    const v = (Math.tanh(Math.sin(p1) * 2) * .5 + (p2 < .5 ? .08 : -.08)) * (1 - x * .7); add(s0 + i, v, v, .1) } }
function crackle(t0, d, vol = .04) { const s0 = Math.floor(t0 * SR), n = Math.floor(d * SR); for (let i = 0; i < n; i++) if (rnd() < .0012) { const a = (rnd() * 2 - 1) * vol * (.3 + rnd()); for (let j = 0; j < 24; j++) add(s0 + i + j, a * Math.exp(-j / 5), a * Math.exp(-j / 5) * .8, .05) } }
function thump(t0, f0, f1, vol, d) { const s0 = Math.floor(t0 * SR); let ph = 0; for (let i = 0; i < SR * d * 5; i++) { const t = i / SR; ph += 2 * Math.PI * (f1 + (f0 - f1) * Math.exp(-t * 30)) / SR; const v = Math.sin(ph) * Math.exp(-t / d) * vol; add(s0 + i, v, v, .1) } }
// ---------- the riff (2 bars of 16ths, -1 = rest, [deg, len16]) ----------
const RIFF = [[0, 2], [1, 1], [2, 1], [3, 2], [4, 2], [-1, 1], [4, 1], [5, 1], [4, 1], [3, 2], [2, 2], [1, 2], [2, 1], [1, 1], [0, 3], [-1, 1], [4, 2], [3, 1], [2, 1], [3, 2], [2, 2]]
function riffAt(t0, bars = 2, vol = .11, cut = .18, oct = 0) { let t = t0, prev
  const end = t0 + bars * BAR
  for (const [d, n] of RIFF) { if (t >= end - .01) break; if (d >= 0) { const m = deg(d, oct); org(t, m, n * S16 * .92, vol, prev, cut); prev = m } t += n * S16 } }
const BASS = [0, 0, -3, -2] // per bar: D, D, A(below), Bb(below) roots
function drums(t0, bars, { hats = true, roll = true, claps = true, damm = true, k = true } = {}) {
  for (let b = 0; b < bars; b++) { const bt = t0 + b * BAR
    if (k) { kick(bt); kick(bt + 10 * S16, .7); e808(bt, deg(BASS[b % 4], -3), BAR * .55, .8, b % 4 === 2 ? deg(0, -3) : undefined); e808(bt + 10 * S16, deg(BASS[b % 4], -3), BAR * .35, .65) }
    if (claps) clap(bt + 2 * B)
    if (hats) for (let s = 0; s < 16; s++) { const last = b % 2 === 1 && s >= 12 && roll
      if (last) { const n = s >= 14 ? 3 : 2; for (let j = 0; j < n; j++) hat(bt + s * S16 + j * S16 / n, .09 + .05 * (s - 12) / 4, false, Math.sin(s + j)) }
      else hat(bt + s * S16, s % 4 === 2 ? .2 : .1, s === 14 && b % 4 === 2, s % 2 ? .3 : -.2) }
    if (damm) { for (const s of [0, 3, 6]) dammam(bt + s * S16 + 8 * S16, false, .35); for (const s of [10, 12]) dammam(bt + s * S16 - 8 * S16 + 8 * S16, true, .3) }
  }
}

// ---------- arrangement ----------
const H = SEC.hook, Lk = SEC.link
// intro: the beat as if from a phone speaker (riff only, muffled) and the chat pops
for (let t = H.t0; t < Lk.t1 - .01; t += 2 * BAR) riffAt(t, 2, .07, .05)
for (let b = 0; b < (Lk.t1 - H.t0) / BAR; b++) for (let s = 0; s < 16; s += 2) hat(H.t0 + b * BAR + s * S16, .04, false)
;[0, 2, 4].forEach(k => blip(H.t0 + .15 + k * B)); blip(Lk.t0, 900, 1400, .2)
;[0, 1, 2].forEach(i => blip(Lk.t0 + .9 + i * B * .5, 1600, 2100, .1))
blip(Lk.t0 + 2.4, 2400, 2000, .14) // the tap
riser(Lk.t1, BAR * 1.2, .35); whoosh(Lk.t1 - .4, .45, .35)
// the drop
const dropEnd = SEC.card.t0
impact(SEC.home.t0, .9)
for (let t = SEC.home.t0; t < dropEnd - .01; t += 2 * BAR) { riffAt(t, Math.min(2, Math.round((dropEnd - t) / BAR)), .11); }
drums(SEC.home.t0, Math.round((dropEnd - SEC.home.t0) / BAR))
pad(SEC.home.t0, dropEnd - SEC.home.t0, [deg(0, -1), deg(4, -1), deg(0)], .03)
// SFX on the cuts inside the phone
for (const [sec, list] of [['menu', [1, 2]], ['ask', [1, 2]], ['games', [1]]]) for (const k of list) whoosh(SEC[sec].t0 + k * BAR - .18, .3, .18)
;[0, 1, 2, 3, 4, 5].forEach(i => blip(SEC.games.t0 + BAR + .1 + i * B * .5, 600 + i * 80, 500 + i * 80, .1))
shimmer(SEC.games.t0 + BAR + 3 * B + .35, .8, .06)
// cards: four swipes on the beat, a breath, the black card slams, the secret card shimmers
const C = SEC.card, LONG = C.bars > 4, whaleAt = C.t0 + (LONG ? 13 : 8) * B, secretAt = C.t0 + (LONG ? 20 : 13) * B
riser(C.t0, BAR * .9, .3); impact(C.t0, .8)
;(LONG ? [0, 3, 6, 9] : [0, 2, 4, 6]).forEach(k => whoosh(C.t0 + k * B - .12, .28, .25))
if (LONG) { drums(C.t0, 3); riffAt(C.t0, 2, .1, .2, 1); riffAt(C.t0 + 2 * BAR, 1, .1, .2, 1) }
else { drums(C.t0, 1); drums(C.t0 + BAR, .75, { roll: false }); riffAt(C.t0, 1, .1, .2, 1); riffAt(C.t0 + BAR, 1, .1, .2, 1) }
riser(whaleAt, B * 1.2, .3); impact(whaleAt, 1.1); kick(whaleAt); e808(whaleAt, deg(0, -3), 1.6, .9)
const after = LONG ? C.t0 + 4 * BAR : whaleAt + B * 0; drums(LONG ? after : C.t0 + 2 * BAR + B * 0, LONG ? 2 : 2, { roll: true }); riffAt(LONG ? after : C.t0 + 2 * BAR, 2, .1)
shimmer(secretAt, 1.4, .08)
// voices: back to the groove, a bit lighter
riffAt(SEC.voice.t0, 2, .1); riffAt(SEC.voice.t0 + 2 * BAR, .75, .1)
drums(SEC.voice.t0, 2, { damm: true }); drums(SEC.voice.t0 + 2 * BAR, .75, { roll: false })
pad(C.t0, SEC.voice.t1 - C.t0, [deg(0, -1), deg(4, -1), deg(2)], .03)
// the needle drops: the beat tape-stops, the café's own song takes over (mixed in mix2.mjs), the end rides on it
const Rr = SEC.record.t0
tapeStop(Rr - B * .9, B * .9)
crackle(Rr - .15, SEC.record.t1 - Rr + 2, .035); thump(Rr - .05, 260, 80, .25, .05)
const v8 = TL.voice.v8
riser(v8 - .3, 1.6, .22); impact(v8 - .3, 1.1); e808(v8 - .3, deg(0, -3), 2.6, .7)
// ---------- reverb + master ----------
function reverb(inp, combs, aps) { const out = new Float32Array(N)
  for (const [len, fb] of combs) { const b = new Float32Array(len); let k = 0, l = 0; for (let i = 0; i < N; i++) { const y = b[k]; l = y * .6 + l * .4; b[k] = inp[i] + l * fb; k = (k + 1) % len; out[i] += y * .25 } }
  for (const len of aps) { const b = new Float32Array(len); let k = 0; for (let i = 0; i < N; i++) { const bv = b[k], x = out[i]; b[k] = x + bv * .5; k = (k + 1) % len; out[i] = -x + bv } }
  return out }
const rl = reverb(VL, [[1557, .8], [1617, .8], [1491, .81], [1422, .81]], [225, 556]), rr = reverb(VR, [[1580, .8], [1640, .8], [1514, .81], [1445, .81]], [248, 579])
let peak = 0; for (let i = 0; i < N; i++) { L[i] += rl[i] * .4; R[i] += rr[i] * .4; peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i])) }
const g = 1 / peak, fs0 = Math.floor((TL.end - .8) * SR), fs1 = Math.floor((TL.end + .4) * SR), pcm = Buffer.alloc(N * 4)
for (let i = 0; i < N; i++) { const f = i < fs0 ? 1 : i > fs1 ? 0 : 1 - (i - fs0) / (fs1 - fs0)
  pcm.writeInt16LE(Math.round(Math.tanh(L[i] * g * 1.4) * f * 30000), i * 4); pcm.writeInt16LE(Math.round(Math.tanh(R[i] * g * 1.4) * f * 30000), i * 4 + 2) }
const h = Buffer.alloc(44); h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(2, 22)
h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * 4, 28); h.writeUInt16LE(4, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(pcm.length, 40)
fs.writeFileSync('out/score2.wav', Buffer.concat([h, pcm])); console.log('score2', (N / SR).toFixed(1) + 's', 'peak', peak.toFixed(2))
