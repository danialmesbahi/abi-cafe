# Design language v2: «آبی»

Blue is the protagonist. The café is literally called "blue": the sky of its own
illustration, the cobalt of its ceiling light frames and the indigo of its logo. Cream,
a clean paper white and one red (the barista's shirt, the rotary phone) keep it company.

## Where it comes from (the café's own DNA)

| Found in the café | Became |
|---|---|
| Deep indigo calligraphic «آبی» logo | `--abi-900` #1b2563: header capsule, buttons, sheets, the menu masthead |
| The sky-blue / cream avatar illustration (barista at the counter) | the whole illustration system (see below) and `--abi-400` #6fa5d4 |
| Storefront with a blue-and-white striped awning | scalloped awning trims: under the header capsule, above the footer, at the foot of the menu masthead |
| The whale-shark and dhow stamps on the paper menu, the whale-tail necklace, the logo's little fish | the pattern family (`design/patterns/`): «دریای آبی» on the staff wall, «دفترچه‌ی کافه» (estekan, cup, bean, steam) on the menu masthead, «لنج» behind a drink and on the homepage plates. Hand-scattered, faint (≈0.3), never a grid and never a star |
| Cobalt ceiling light frames | the navy frame of the flavour map, the barista card |
| Portrait wall (saffron, blue, vermilion grounds) | the spotlight wall and the accent inks |
| Red rotary telephone | the voice recorder, and the single red of the dice / tray badge |
| «آبی منتظرته» (the café's own line) | the homepage headline, editable |
| The walls: expressionist portraits on saffron, cobalt and vermilion grounds in black frames; white-matted frames; track lights (`design/references/11.jpg`) | the homepage's gallery wall: picks and seasonal items hang as framed paintings under a warm light |
| Live-edge walnut slab tables, a cream and a red rotary phone, a brass lamp, a ceramic head with fish, a fiddle-leaf fig, a walnut bookcase with turquoise cubbies, an orange retro TV, a leather suitcase, a palm painting (`design/references/9.jpg`, `10.jpg`, `12.jpg`–`14.jpg`) | warm accents (walnut, brass, cream) and the objects future rooms and scenes can draw from |
| The humpback whale hanging under the cobalt beams (`design/references/11.jpg`) | the whale motif (necklace, journal covers) |

## Illustration, not photography

Nothing on the public site is a photograph. Every picture is drawn in one style so the site
reads as one piece of work:

- flat fills in sky blue, cobalt, cream and whitewash; loose navy ink outlines; a little
  risograph texture; warm accents only where the subject needs them
- menu items: one object, three-quarter view, same scale, **transparent PNG** (they stand
  on CSS coasters and fly into the tray)
- scenes: 16:10 journal covers, the 4:5 portrait wall, the hero's parallax layers

The art is generated with Codex CLI from prompts kept in `design/generated/v2/prompt-*.txt`,
always with existing illustrations attached as style references, then exported to
`apps/web/public/brand/{items,scenes,hero,art}` as WebP. To add a drink: generate
`items/<slug>.png` with the same prompt, export it, and upload it as the item's image in
the admin (the seed does this automatically for files it finds).

## Rules

- **Type**: Lalezar for display, Vazirmatn for UI and reading. Never letter-space Persian.
  Persian digits in prose. Separators are «،» or «•», never «·» (it reads as the Persian zero).
- **Navigation**: one header on every screen size: a floating navy capsule with every section
  always visible (no hidden menu), that tucks away while you scroll down and returns when you
  scroll up. A small lenj rides its lower edge and sails to the section you are in (under the
  logo on the homepage). There is no second, bottom bar.
  The bottom edge belongs to the page's own action (the menu's tray, the mini player).
- **Contrast**: category colours never carry small text on their own tint; small labels
  are navy on the tint. Sticky bars are navy so they never blend with content.
- **Motion**: only transforms and opacity. Things that land overshoot a little (stamp);
  sheets settle softly (slide). `prefers-reduced-motion` turns it all off.
- **Phones first**: every control is at least 44px, sticky UI follows the header's state,
  and Safari/WebKit is part of the test suite (`--project=iphone`).

## Signature interactions

- **Hero «بندر آبی»**: one screen tall on every device, one wide drawing everywhere (palm on
  the left, the shop with its door on the right; phones see it cut to their width). The words
  sit in the open sky; two keys: «منوی امروز» (a navy key, a cup whose steam rises) and
  «صدا بگذار، صدا بشنو» (a cream key to the voices, the red phone's handset lifts; at night a
  navy key with a cream rim, never see-through). Keys sit on a
  base and sink onto it when pressed; on desktop they lean toward the pointer. The day's line
  stands on the sidewalk chalkboard in front of the café.
- **Hero «بندر آبی»** (scene): the storefront on the Bushehr seafront. The sky follows the hour in
  Bushehr (dawn, sun, golden hour, moon and stars); a lenj sails across; layers drift with
  the pointer and scroll.
- **«پیشنهاد امروز»** (right after the hero, written for guests): **the café's own gallery
  wall**. A display title and the navy menu key (`MenuKey`). A seasonal item («فقط تیرماه»,
  `modules/menu/season.ts`) hangs first as the exhibit of the moment (`SeasonFeature`): a black
  frame, a cut white mat, a painted ground (saffron, cobalt, vermilion, like the portrait wall),
  the warm pool of a track light on the wall above, and beside it a large gallery label: a red
  dot, its season, the story, the days left in display type with a ticking clock, a thin line
  from its first day to its last showing how much is gone (red in its last three days), and
  «بعد از … دیگر سرو نمی‌شود». Then the day's picks hang as a row of the same framed paintings,
  each with a small white gallery label (name, the red dot saying why it is here, price). No
  stamps, ribbons or badges: the frame, the light and one red dot carry it.
  On the menu, a seasonal card wears a red tab and a red rim; its sheet says how long is left.
- **The menu «منوی آبی»**: drawn drinks standing on coasters; + puts one on the table's
  **tray** (it flies there); the tray becomes a big card to show the barista. A **flavour map**
  (strong ↔ gentle × bitter ↔ sweet) with a draggable pin; suggestions for this hour; a die
  for the undecided; each drink's card shows taste beans / sugar cubes and "what's in the cup".
- **Gramophone**: pick a record from the crate, it flies onto the platter and plays; a mini
  player keeps it spinning across pages.
- **Journal**: a calm reading page: a real back button, a reading bar that replaces the header
  while you read, one clear share box, and "read next".
- **Voices as ink lines**; **rotary dial recorder**; **surveys as postcards**.
- **Moving between pages** (it must feel like an app: no full reloads, no loading screens):
  every public page is built ahead (static or ISR; the journal's later pages are
  `/journal/page/2`, never `?page=`) and its links are prefetched, so a press shows the next
  page at once and the old page stays until then. The only sign of travel on the site is the
  header's lenj, which sets sail to the pressed section immediately. In «پشت پیشخوان» (rooms are
  read live) the pressed door answers instead: its key turns on its shaft until the room is in
  (`ui/Pending`, also on the side nav and the back link). No page-wide loaders, no progress
  bars. Internal links are always `next/link`, never a bare `<a>`. Dev mode (`npm run dev`)
  compiles pages on demand and is never the place to judge speed: use `npm run preview`.
