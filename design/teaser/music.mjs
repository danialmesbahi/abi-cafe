// Lyria music → file. Usage: node music.mjs <model> <outBase> "<prompt>"
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'
const here = path.dirname(fileURLToPath(import.meta.url))
const env = Object.fromEntries(fs.readFileSync(path.join(here, '.env'), 'utf8').split('\n').filter(Boolean).map(l => l.split(/=(.*)/s).slice(0, 2)))
const [model, outBase, prompt] = process.argv.slice(2)
const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, { method: 'POST',
  headers: { 'content-type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
  body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseModalities: ['AUDIO'] } }) })
const j = await r.json(); const parts = j?.candidates?.[0]?.content?.parts ?? []
const a = parts.find(p => p.inlineData)
if (!a) { console.error('no audio', r.status, JSON.stringify(j).slice(0, 700)); process.exit(1) }
const ext = /mpeg|mp3/.test(a.inlineData.mimeType) ? 'mp3' : /wav/.test(a.inlineData.mimeType) ? 'wav' : 'bin'
fs.mkdirSync(path.dirname(outBase), { recursive: true }); fs.writeFileSync(`${outBase}.${ext}`, Buffer.from(a.inlineData.data, 'base64'))
console.log('ok', a.inlineData.mimeType, `${outBase}.${ext}`, parts.filter(p => p.text).map(p => p.text).join(' ').slice(0, 300))
