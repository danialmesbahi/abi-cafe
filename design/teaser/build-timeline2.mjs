// Vertical teaser: sections snap to whole bars of the 140 bpm beat; each section is long enough for its line.
// Writes film2/timeline.js (shared by film2, score2 and mix2).
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'
const dur = f => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], { encoding: 'utf8' }))
const lines = JSON.parse(fs.readFileSync('narration2.json', 'utf8'))
const d = Object.fromEntries(lines.map(l => [l.id, fs.existsSync(`out/voice2/${l.id}.wav`) ? dur(`out/voice2/${l.id}.wav`) : l.text.length * .075 + .6]))
const BPM = 140, beat = 60 / BPM, bar = beat * 4
// [section, minimum bars, line]
const plan = [['hook', 2, 'v1'], ['link', 2, 'v2'], ['home', 2, null], ['menu', 3, 'v3'], ['ask', 3, 'v4'], ['games', 3, 'v5'], ['card', 4, 'v6'], ['voice', 3, 'v7'], ['record', 3, null], ['end', 4, 'v8']]
const T = { bpm: BPM, beat, bar, sec: {}, voice: {}, dur: d, order: plan.map(p => p[0]) }
let t = 0
// the café's own song «ساعت آبیه» plays from the needle drop: its line «یه جایی بین خنده و سکوت، ساعت آبیه»
T.song = { from: 188.95, len: 8.6 }
for (const [name, minBars, id] of plan) {
  let lead = name === 'hook' ? .5 : .12
  if (name === 'record') T.song.at = t
  if (name === 'end') lead = Math.max(.12, T.song.at + T.song.len + .1 - t)
  const need = id ? Math.ceil((d[id] + lead + (name === 'end' ? 1.9 : .35)) / bar) : 0
  const bars = Math.max(minBars, need)
  T.sec[name] = { t0: t, t1: t + bars * bar, bars }
  if (id) T.voice[id] = t + lead
  t += bars * bar
}
T.end = t + .6
fs.writeFileSync('film2/timeline.js', `globalThis.TL = ${JSON.stringify(T)}\n`)
console.log(Object.entries(T.sec).map(([k, v]) => `${k} ${v.t0.toFixed(2)}-${v.t1.toFixed(2)} (${v.bars})`).join('\n'), '\nend', T.end.toFixed(2))
