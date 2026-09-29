# Design language: "Paper, Ink & Light"

## Where it comes from (the café's own DNA)

| Found in the café | Became |
|---|---|
| Deep indigo calligraphic «آبی» logo, navy Instagram type | `--ink` #1f2466, the voice of the site |
| Storefront lettering laid in blue tiles, with grout lines | **tile-cut** display type (`.tile-cut` mask) |
| Cobalt ceiling light frames with a white light line | the **light frame** drawn over photographs and around the menu overlay |
| Cream printed menu, terracotta headings, hairline rules | `--paper`, `--clay`, dotted leaders, bordered note boxes |
| Watercolour stamps on the printed menu (dhow at sunset, whale shark) | **stamps**: perforated cards for specials, the menu's category rail |
| Portrait wall (saffron, blue, vermilion grounds) | the accent inks and the six mood colours of voices |
| Red rotary telephone in the palm corner | the voice recorder: **leave a message on Abi's red phone** |
| Barista line illustration behind the stone counter | the "counter" section, presented as a coaster |
| «آبی منتظرته» (the café's own line) | the homepage headline, editable |
| Film grain in the photographs | the paper grain behind everything |

Bushehr is present through light, paper and objects (the dhow and whale-shark stamps,
Karak tea and Taroneh on the menu, the postmark that says «بوشهر»), not through waves
and palm-tree clip art.

## Rules

- **Type**: Lalezar for display (what the café already uses), Vazirmatn for UI, Noto Naskh
  for long reading. Never letter-space Persian. Persian digits everywhere in prose.
  Separators are «،» or «✦», never «·»: a middle dot reads as the Persian zero (۰).
- **Shape**: mostly square, like paper and tile. Pills only for tappable chips.
- **Depth**: paper on a table (soft shadows, slight rotation), never glass or neon.
- **Motion**:
  - *stamp*: fast in, slight overshoot, for things that land (specials, receipts, "رسید")
  - *slide*: long, soft settle, for sheets and cards moving on the table
  - *light*: a fluorescent flicker, used once, on the light frame
  - Scroll-driven reveals are CSS-only (no JS) and absent from anything that is LCP.
  - `prefers-reduced-motion` collapses all durations.
- **Colour for meaning**: category inks on the menu; mood inks on voices.

## Signature interactions

- **Menu rail of stamps** in the thumb zone; the current category gets postmarked.
- **Item card** slides up like a postcard; ingredients "pour" in one by one.
- **"نمی‌دونم چی بخورم"** picks from today's specials.
- **Voices as ink lines**: each recording is drawn as its own loudness, filled with its
  mood's ink as it plays; lines are indented by a hash of their id (controlled randomness).
- **Surveys as airmail postcards**, one question per card, progress as stamps.
- **Rotary dial recorder**: the ring fills as the three-minute tape runs out; holes glow with
  your voice level.
