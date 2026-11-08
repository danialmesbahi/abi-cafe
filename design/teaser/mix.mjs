// Mixes the narration over the score (music ducks under the voice), then muxes with the picture.
//   node mix.mjs [video.mp4] [out.mp4]
import fs from 'node:fs'; import vm from 'node:vm'; import { execFileSync } from 'node:child_process'
const ctx = {}; vm.runInNewContext(fs.readFileSync('film/timeline.js', 'utf8'), ctx); const TL = ctx.TL
const [video = 'out/film-silent.mp4', out = 'out/abi-teaser.mp4'] = process.argv.slice(2)
const ids = Object.keys(TL.voice).filter(id => fs.existsSync(`out/voice/${id}.wav`))
const args = ['-y', '-loglevel', 'error', '-i', 'out/score.wav', ...ids.flatMap(id => ['-i', `out/voice/${id}.wav`])]
const f = ids.map((id, i) => { const ms = Math.round(TL.voice[id] * 1000); return `[${i + 1}]aresample=48000,pan=stereo|c0=c0|c1=c0,adelay=${ms}|${ms},apad[v${i}]` })
f.push(`${ids.map((_, i) => `[v${i}]`).join('')}amix=inputs=${ids.length}:normalize=0:duration=longest,highpass=f=70,equalizer=f=180:t=q:w=1:g=2,equalizer=f=3500:t=q:w=1.2:g=2.5,acompressor=threshold=0.08:ratio=3:attack=8:release=180:makeup=2,aecho=0.8:0.5:45|90:0.12|0.07[vo]`)
f.push('[vo]asplit[vo1][vosc]', '[0]volume=0.62[m]', '[m][vosc]sidechaincompress=threshold=0.02:ratio=5:attack=30:release=500[mus]')
f.push(`[mus][vo1]amix=inputs=2:normalize=0:duration=first,atrim=0:${TL.end.toFixed(2)},loudnorm=I=-14:TP=-1.2:LRA=11[a]`)
execFileSync('ffmpeg', [...args, '-filter_complex', f.join(';'), '-map', '[a]', '-ar', '48000', 'out/mix.wav'], { stdio: 'inherit' })
if (fs.existsSync(video)) execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', video, '-i', 'out/mix.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', out], { stdio: 'inherit' })
console.log('mixed', ids.length, 'lines →', fs.existsSync(video) ? out : 'out/mix.wav')
