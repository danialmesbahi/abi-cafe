# Abi teaser «شبِ نهنگ»

A ~72 s cinematic teaser for the site, built from the site's own art (`apps/web/public/brand`),
the official palette and Persian narration from Gemini TTS. Everything is code: no editing app, no stock music.

| File | What it does |
|---|---|
| `storyboard/` | The three concepts shown to Dani (الف شبِ نهنگ, ب زنگِ قرمز, ج جوهر و کاغذ); «الف» is the one built |
| `narration.json` | The nine narration lines |
| `tts.mjs` | One line → WAV with Gemini TTS (`gemini-3.8-flash-tts`, voice Charon) |
| `voice-batch.mjs` | Generates the missing lines, paced for the free tier (3/min, 10/day per model) |
| `stt.mjs`, `listen.mjs` | Ask Gemini what a clip says / how a mix sounds |
| `build-timeline.mjs` | Measures the clips and writes `film/timeline.js`: every scene and cue time |
| `film/index.html` | The film: `seek(t)` draws any moment. `?t=12` to look at one frame, `?play` to watch silently |
| `score.mjs` | Original score and sound design, synthesised (hijaz-like mode, ney, oud, dammam, waves, bells) → `out/score.wav` |
| `render.mjs` | `video [fps]` renders the frames through ffmpeg; `stills 3 12 40` grabs single frames |
| `mix.mjs` | Narration over the score (music ducks under the voice), loudness −14 LUFS, muxes `out/abi-teaser.mp4` |

Run from this folder (needs `ffmpeg`, Chrome, and `GEMINI_API_KEY` in a local `.env`, never committed):

```bash
node build-timeline.mjs && node score.mjs && node render.mjs video 30 && node mix.mjs
```

Notes
- The free Gemini tier gives the TTS models 10 requests a day; Pro TTS and Lyria (music) have no free quota.
- Gemini TTS sometimes reads the style prompt aloud before the line. Check with `stt.mjs` and trim (`ffmpeg -ss`).
- Renders live in `out/` (git-ignored).
