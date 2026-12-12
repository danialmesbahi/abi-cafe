// Generate missing narration lines, 3 requests/min (free tier), retry when the clip is far longer than the text.
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'
const lines = JSON.parse(fs.readFileSync('narration.json', 'utf8'))
const voice = process.argv[2] ?? 'Charon'
const style = 'Narrate in a warm, deep, intimate cinematic voice, native Tehrani Persian, unhurried:'
const wait = ms => new Promise(r => setTimeout(r, ms))
for (const l of lines) {
  const out = `out/voice/${l.id}.wav`; if (fs.existsSync(out)) continue
  const expected = l.text.length * 0.085 + 2.5
  for (let attempt = 0; attempt < 4; attempt++) {
    try {
      const res = execFileSync('node', ['tts.mjs', out, voice, process.env.TTS_MODEL ?? 'gemini-3.8-flash-tts', style, l.text], { encoding: 'utf8' })
      const secs = parseFloat(/([\d.]+)s/.exec(res)[1]); console.log(l.id, secs, 'expected', expected.toFixed(1))
      if (secs <= expected * 1.6) break
      fs.unlinkSync(out); console.log('  too long, retry')
    } catch (e) { console.log(l.id, 'error', String(e.stderr || e).slice(0, 120)) }
    await wait(21000)
  }
  await wait(21000)
}
console.log('done')
