// Transcribe a WAV with Gemini to check what the TTS actually said. Usage: node stt.mjs <file.wav>
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'
const here = path.dirname(fileURLToPath(import.meta.url))
const env = Object.fromEntries(fs.readFileSync(path.join(here, '.env'), 'utf8').split('\n').filter(Boolean).map(l => l.split(/=(.*)/s).slice(0, 2)))
const data = fs.readFileSync(process.argv[2]).toString('base64')
const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:generateContent', { method: 'POST',
  headers: { 'content-type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
  body: JSON.stringify({ contents: [{ parts: [{ inlineData: { mimeType: 'audio/wav', data } }, { text: 'Transcribe this Persian audio verbatim with timestamps per sentence [mm:ss]. Then in one English line rate pronunciation naturalness and accent (native Tehrani? Afghan/Dari? foreign?).' }] }] }) })
const j = await r.json(); console.log(j?.candidates?.[0]?.content?.parts?.map(p => p.text).join('') ?? JSON.stringify(j).slice(0, 500))
