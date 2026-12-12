// «صدا زدن»: the spoken lines the counter plays (modules/counter/components/CallAlerts.tsx), made once with Gemini TTS.
//   node scripts/call-voices.mjs [model] [voice]
// Reads GEMINI_API_KEY from the environment or design/teaser/.env (git-ignored); never prints it.
// A take of many lines is cut at its silences into one small mp3 per line (public/brand/calls/v1).
// /brand is cached for a year: changed clips need a new folder (v2) and CLIPS in CallAlerts.tsx.
import { spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const envFile = path.join(root, 'design/teaser/.env')
const key = process.env.GEMINI_API_KEY ?? (fs.existsSync(envFile) ? /GEMINI_API_KEY=(.*)/.exec(fs.readFileSync(envFile, 'utf8'))?.[1]?.trim() : undefined)
if (!key) throw new Error('GEMINI_API_KEY is not set')
const [model = 'gemini-3.8-flash-tts', voice = 'Zephyr'] = process.argv.slice(2)
const out = path.join(root, 'apps/web/public/brand/calls/v1')
const work = path.join(root, 'design/teaser/out/calls')
fs.mkdirSync(out, { recursive: true })
fs.mkdirSync(work, { recursive: true })

const ones = ['', 'یک', 'دو', 'سه', 'چهار', 'پنج', 'شش', 'هفت', 'هشت', 'نه', 'ده', 'یازده', 'دوازده', 'سیزده', 'چهارده', 'پونزده', 'شونزده', 'هیفده', 'هیجده', 'نوزده']
const tens = { 2: 'بیست', 3: 'سی', 4: 'چهل' }
const word = (n) => (n < 20 ? ones[n] : n % 10 ? `${tens[Math.floor(n / 10)]} و ${ones[n % 10]}` : tens[n / 10])
const tables = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => ({ id: `table-${a + i}`, text: `میز ${word(a + i)}` }))
const takes = [
  [
    { id: 'table-any', text: 'یه میز' },
    { id: 'reason-order', text: 'سفارش داره' },
    { id: 'reason-bill', text: 'حساب می‌خواد' },
    { id: 'reason-water', text: 'آب یا دستمال می‌خواد' },
    { id: 'reason-other', text: 'کارتون داره' },
    ...tables(1, 20),
  ],
  tables(21, 40),
  [{ id: 'reason-urgent', text: 'کار خیلی فوری داره' }],
]
const only = process.env.TAKE ? [Number(process.env.TAKE)] : takes.map((_, i) => i)

for (const t of only) {
  const lines = takes[t]
  const prompt = `Read each line in warm, clear, native Tehrani Persian, friendly and unhurried, with a full two-second silence after every line.\n\n${lines.map((l) => l.text).join('\n')}`
  // RESPLIT=1 SILENCE=0.25 TAKE=0: cut a take already made again, with a different silence length
  const kept = path.join(work, `take-${t}.pcm`)
  const ask = () =>
    fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: voice } } } } }),
    })
  // the way to Google drops often here: a dropped connection never reached the quota, so try again
  let res
  for (let attempt = 1; !process.env.RESPLIT; attempt++) {
    try {
      res = await ask()
      break
    } catch (e) {
      if (attempt >= 5) throw e
      console.log(`dropped, trying again (${attempt})`)
      await new Promise((r) => setTimeout(r, 4000 * attempt))
    }
  }
  let pcm
  if (process.env.RESPLIT) pcm = fs.readFileSync(kept)
  else {
    const json = await res.json()
    const part = json?.candidates?.[0]?.content?.parts?.find((p) => p.inlineData)
    if (!part) throw new Error(`no audio (${res.status}): ${JSON.stringify(json).slice(0, 300)}`)
    pcm = Buffer.from(part.inlineData.data, 'base64')
    fs.writeFileSync(kept, pcm)
  }
  const raw = kept
  const input = ['-f', 's16le', '-ar', '24000', '-ac', '1', '-i', raw]
  const log = spawnSync('ffmpeg', ['-hide_banner', ...input, '-af', `silencedetect=n=-38dB:d=${process.env.SILENCE ?? 0.5}`, '-f', 'null', '-'], { encoding: 'utf8' }).stderr
  const total = pcm.length / 2 / 24000
  const starts = [...log.matchAll(/silence_start: ([\d.]+)/g)].map((m) => +m[1])
  const ends = [...log.matchAll(/silence_end: ([\d.]+)/g)].map((m) => +m[1])
  const segs = []
  let cur = starts[0] < 0.05 ? ends.shift() : 0
  for (const s of starts) {
    if (s <= cur) continue
    segs.push([cur, s])
    cur = ends.find((e) => e > s) ?? total
  }
  if (cur < total - 0.15) segs.push([cur, total])
  console.log(`take ${t}: ${lines.length} lines, ${segs.length} segments, ${total.toFixed(1)}s`)
  if (segs.length !== lines.length) {
    console.log('segments do not match the lines; left the take in', raw)
    process.exitCode = 1
    continue
  }
  lines.forEach((l, i) => {
    const [a, b] = segs[i]
    const from = Math.max(0, a - 0.05)
    spawnSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', ...input, '-ss', String(from), '-t', String(b + 0.08 - from), '-af', 'loudnorm=I=-14:TP=-1.5', '-ar', '44100', '-ac', '1', '-b:a', '64k', path.join(out, `${l.id}.mp3`)])
  })
}
