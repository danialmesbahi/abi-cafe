// Gemini TTS → WAV. Usage: node tts.mjs <out.wav> <voice> <model> "<style prompt>" "<text>"
// Reads GEMINI_API_KEY from design/teaser/.env (gitignored). Never prints the key.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'
const here = path.dirname(fileURLToPath(import.meta.url))
const env = Object.fromEntries(fs.readFileSync(path.join(here, '.env'), 'utf8').split('\n').filter(Boolean).map(l => l.split(/=(.*)/s).slice(0, 2)))
const [out, voice = 'Charon', model = 'gemini-2.5-pro-preview-tts', style = '', text] = process.argv.slice(2)
const body = { contents: [{ parts: [{ text: style ? `${style}\n\n${text}` : text }] }],
  generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } } } }
const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
  method: 'POST', headers: { 'content-type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY }, body: JSON.stringify(body) })
const j = await r.json()
const part = j?.candidates?.[0]?.content?.parts?.find(p => p.inlineData)
if (!part) { console.error('no audio', r.status, JSON.stringify(j).slice(0, 600)); process.exit(1) }
const pcm = Buffer.from(part.inlineData.data, 'base64'); const rate = Number(/rate=(\d+)/.exec(part.inlineData.mimeType)?.[1] ?? 24000)
const h = Buffer.alloc(44); h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16)
h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22); h.writeUInt32LE(rate, 24); h.writeUInt32LE(rate * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(pcm.length, 40)
fs.mkdirSync(path.dirname(out), { recursive: true }); fs.writeFileSync(out, Buffer.concat([h, pcm]))
console.log('ok', out, (pcm.length / 2 / rate).toFixed(2) + 's')
