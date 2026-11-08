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

## Version 2: «یه شب، یه گوشی» (vertical 9:16, Gen Z, 60 fps)

A group chat → a link → the real site on a phone, cut to an original 140 bpm bandari-trap beat; narration by Zephyr;
the café's own song «ساعت آبیه» plays when the record lands on the gramophone and carries the ending.

| File | What it does |
|---|---|
| `capture*.mjs` | Real phone screens of the site from the main preview (:3200) → `out/screens` |
| `narration2.json`, `out/voice2/script-fa.txt` | The eight lines (the take is read from the vowel-marked script) |
| `split-voice.mjs` | Cuts one narration take into lines by its silences |
| `build-timeline2.mjs` | Sections snapped to whole bars, long enough for each line → `film2/timeline.js` |
| `film2/index.html` | The vertical film (`seek(t)`) |
| `score2.mjs` | The beat, chat pops, risers, impacts, tape stop → `out/score2.wav` |
| `mix2.mjs` | Narration + beat + the song excerpt (from the site's own track) → `out/abi-teaser-v2.mp4` |

```bash
node build-timeline2.mjs && node score2.mjs && FILM=film2 OUT=out/film2-silent.mp4 node render.mjs video 60 && node mix2.mjs
```

The ranks (موج، مد، توفان، عمق، نهنگ) and «وایب» come from the card concept that is not final yet: change them in
`film2/index.html` (`RANKS`, the stickers) and in `narration2.json`.
