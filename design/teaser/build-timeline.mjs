// Reads the narration clip lengths and writes film/timeline.js (shared by the film, the score and the mix).
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'
const dur = f => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], { encoding: 'utf8' }))
const ids = JSON.parse(fs.readFileSync('narration.json', 'utf8')).map(l => l.id)
const d = Object.fromEntries(ids.map(id => [id, fs.existsSync(`out/voice/${id}.wav`) ? dur(`out/voice/${id}.wav`) : 4.5]))
// RMS envelope of the phone line (drives the red waveform bars), 30 values per second
function envelope(file) {
  if (!fs.existsSync(file)) return []
  const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', file, '-ac', '1', '-ar', '12000', '-f', 's16le', '-'], { maxBuffer: 1 << 28 })
  const s = new Int16Array(raw.buffer, raw.byteOffset, raw.length >> 1), step = 400, out = []
  for (let i = 0; i < s.length; i += step) { let a = 0; for (let j = i; j < Math.min(s.length, i + step); j++) a += s[j] * s[j]; out.push(+Math.sqrt(a / step / 1e8).toFixed(3)) }
  const m = Math.max(...out, 1e-6); return out.map(v => +(v / m).toFixed(3))
}
const T = { fps: 30, voice: {} }
T.s1 = 0; T.voice.n01 = 1.6
T.rise = Math.max(8.2, T.voice.n01 + d.n01 + 0.2); T.surface = T.rise + 2.2
T.harbour = T.surface; T.voice.n02 = T.harbour + 0.9
T.prom = Math.max(T.harbour + 10, T.voice.n02 + d.n02 + 0.3)
T.voice.n03 = T.prom + 1.0; T.lights = T.prom + 3.6
T.door = Math.max(T.prom + 7, T.voice.n03 + d.n03 - 0.4); T.inside = T.door + 2.2
T.ch = []; let t = T.inside
for (const id of ['n04', 'n05', 'n06', 'n07', 'n08']) { T.ch.push(t); T.voice[id] = t + 0.55; t += Math.max(5.6, d[id] + 1.5) }
T.fin = t; T.voice.n09 = T.fin + 1.1; T.end = Math.max(T.fin + 7, T.voice.n09 + d.n09 + 1.8)
T.dur = d; T.env06 = envelope('out/voice/n06.wav')
fs.writeFileSync('film/timeline.js', `globalThis.TL = ${JSON.stringify(T)}\n`)
console.log(JSON.stringify({ ...T, env06: T.env06.length }, null, 0))
