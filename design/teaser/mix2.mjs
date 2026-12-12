// Narration over the vertical teaser's beat (the beat ducks under the voice), loudness for reels, mux with the picture.
//   node mix2.mjs [video] [out]
import fs from 'node:fs'; import vm from 'node:vm'; import { execFileSync } from 'node:child_process'
const ctx = {}; vm.runInNewContext(fs.readFileSync('film2/timeline.js', 'utf8'), ctx); const TL = ctx.TL
const [video = 'out/film2-silent.mp4', out = 'out/abi-teaser-v2.mp4'] = process.argv.slice(2)
const ids = Object.keys(TL.voice).filter(id => fs.existsSync(`out/voice2/${id}.wav`))
const args = ['-y', '-loglevel', 'error', '-i', 'out/score2.wav', ...ids.flatMap(id => ['-i', `out/voice2/${id}.wav`]), '-i', 'out/music/saat-abi.mp3']
const f = ids.map((id, i) => { const ms = Math.round(TL.voice[id] * 1000); return `[${i + 1}]aresample=48000,pan=stereo|c0=c0|c1=c0,adelay=${ms}|${ms},apad[v${i}]` })
f.push(`${ids.map((_, i) => `[v${i}]`).join('')}amix=inputs=${ids.length}:normalize=0:duration=longest,highpass=f=90,equalizer=f=250:t=q:w=1:g=-2,equalizer=f=4200:t=q:w=1.2:g=3,acompressor=threshold=0.06:ratio=4:attack=5:release=120:makeup=2.5,volume=1.25[vo]`)
const S = TL.song, sm = Math.round(S.at * 1000), si = ids.length + 1
// the song: its line «یه جایی بین خنده و سکوت، ساعت آبیه», a soft start on the needle, then it rides under the ending
f.push(`[${si}]atrim=${S.from}:${(S.from + S.len + 7).toFixed(2)},asetpts=PTS-STARTPTS,aresample=48000,afade=t=in:d=0.12,afade=t=out:st=${(S.len - .2).toFixed(2)}:d=6.5,volume=1.15,adelay=${sm}|${sm},apad[song]`)
f.push('[0][song]amix=inputs=2:normalize=0:duration=first[bed]')
f.push('[vo]asplit[vo1][vosc]', '[bed]volume=0.5[m]', '[m][vosc]sidechaincompress=threshold=0.015:ratio=6:attack=15:release=300[mus]')
f.push(`[mus][vo1]amix=inputs=2:normalize=0:duration=first,atrim=0:${TL.end.toFixed(2)},loudnorm=I=-13:TP=-1:LRA=9[a]`)
execFileSync('ffmpeg', [...args, '-filter_complex', f.join(';'), '-map', '[a]', '-ar', '48000', 'out/mix2.wav'], { stdio: 'inherit' })
if (fs.existsSync(video)) execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', video, '-i', 'out/mix2.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '256k', '-shortest', '-movflags', '+faststart', out], { stdio: 'inherit' })
console.log('mixed', ids.length, 'lines →', fs.existsSync(video) ? out : 'out/mix2.wav')
