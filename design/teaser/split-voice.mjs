// Cuts one narration take into the lines of narration2.json by its silences, tightening long pauses inside a line.
//   node split-voice.mjs <take.wav> "1|2|3|4,5|6,7|8,9,10|11|12,13" [gap seconds inside a line]
// (speech segments are numbered from 1 in the order silencedetect finds them; check them by ear or with listen.mjs)
import fs from 'node:fs'; import { spawnSync } from 'node:child_process'
const [take, groups, gapArg = '0.45'] = process.argv.slice(2), GAP = +gapArg, PAD = .06
const err = spawnSync('ffmpeg', ['-hide_banner', '-i', take, '-af', 'silencedetect=n=-38dB:d=0.45', '-f', 'null', '-'], { encoding: 'utf8' }).stderr
const wav = fs.readFileSync(take), rate = wav.readUInt32LE(24), pcm = new Int16Array(wav.buffer.slice(wav.byteOffset + 44, wav.byteOffset + wav.length - ((wav.length - 44) % 2)))
const total = pcm.length / rate
const starts = [...err.matchAll(/silence_start: ([\d.]+)/g)].map(m => +m[1]), ends = [...err.matchAll(/silence_end: ([\d.]+)/g)].map(m => +m[1])
// speech = the gaps between silences
const segs = []; let cur = starts[0] > .05 ? 0 : null
if (cur === null) cur = ends.shift()
for (let i = 0; i < starts.length; i++) { if (starts[i] <= cur) continue; segs.push([cur, starts[i]]); cur = ends.find(e => e > starts[i]) ?? total }
if (cur < total - .1) segs.push([cur, total])
console.log('segments:', segs.map((s, i) => `${i + 1}:${s[0].toFixed(2)}-${s[1].toFixed(2)}`).join(' '))
const ids = JSON.parse(fs.readFileSync('narration2.json', 'utf8')).map(l => l.id)
const lines = groups.split('|').map(g => g.split(',').map(n => segs[+n - 1]))
fs.mkdirSync('out/voice2', { recursive: true })
lines.forEach((parts, li) => {
  const chunks = []
  parts.forEach(([a, b], k) => { const s = Math.max(0, Math.floor((a - PAD) * rate)), e = Math.min(pcm.length, Math.floor((b + PAD) * rate)); chunks.push(pcm.slice(s, e)); if (k < parts.length - 1) chunks.push(new Int16Array(Math.floor(GAP * rate))) })
  const n = chunks.reduce((s, c) => s + c.length, 0), out = new Int16Array(n); let o = 0; for (const c of chunks) { out.set(c, o); o += c.length }
  const h = Buffer.alloc(44); h.write('RIFF', 0); h.writeUInt32LE(36 + n * 2, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22)
  h.writeUInt32LE(rate, 24); h.writeUInt32LE(rate * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(n * 2, 40)
  fs.writeFileSync(`out/voice2/${ids[li]}.wav`, Buffer.concat([h, Buffer.from(out.buffer)])); console.log(ids[li], (n / rate).toFixed(2) + 's')
})
