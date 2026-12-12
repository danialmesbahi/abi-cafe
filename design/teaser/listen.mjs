// Ask Gemini to listen to an audio/video file and answer a question (a second pair of ears for the mix).
//   node listen.mjs <file> "<question>"
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'
const here = path.dirname(fileURLToPath(import.meta.url))
const env = Object.fromEntries(fs.readFileSync(path.join(here, '.env'), 'utf8').split('\n').filter(Boolean).map(l => l.split(/=(.*)/s).slice(0, 2)))
const [file, q] = process.argv.slice(2)
const mime = { '.mp3': 'audio/mp3', '.wav': 'audio/wav', '.m4a': 'audio/mp4', '.mp4': 'video/mp4' }[path.extname(file)]
for (let attempt = 0; attempt < 4; attempt++) {
  try {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${process.env.LISTEN_MODEL ?? 'gemini-3.8-flash'}:generateContent`, { method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
      body: JSON.stringify({ contents: [{ parts: [{ inlineData: { mimeType: mime, data: fs.readFileSync(file).toString('base64') } }, { text: q }] }] }) })
    const j = await r.json(); const t = j?.candidates?.[0]?.content?.parts?.map(p => p.text).join('')
    if (t) { console.log(t); process.exit(0) } console.error(JSON.stringify(j).slice(0, 300))
  } catch (e) { console.error('net', e.message) }
  await new Promise(r => setTimeout(r, 8000))
}
