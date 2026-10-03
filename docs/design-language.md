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
- **The menu «منوی آبی»**: drawn drinks standing on coasters; + puts one on the table's
  **tray** (it flies there); the tray becomes a big card to show the barista. A **flavour map**
  (strong ↔ gentle × bitter ↔ sweet) with a draggable pin; suggestions for this hour; a die
  for the undecided; each drink's card shows taste beans / sugar cubes and "what's in the cup".
- **Gramophone**: pick a record from the crate, it flies onto the platter and plays; a mini
  player keeps it spinning across pages.
- **Journal**: a calm reading page: a real back button, a reading bar that replaces the header
  while you read, one clear share box, and "read next".
- **Voices as ink lines**; **rotary dial recorder**; **surveys as postcards**.
- **Moving between pages** (it must feel like an app: no full reloads, an answer to every press):
  the header's lenj sets sail to the pressed section at once and rocks there until the page
  is in; a thin strip of sea with a foam crest runs in along the top edge, right to left
  (`ui/NavProgress`, on the site and in «پشت پیشخوان»); it waits a beat, so pages that arrive
  at once never flash it. A page that is really on its way shows a lenj rocking on a line of
  sea (`ui/HarborWait`, the `loading.tsx` of both spaces). Internal links are always
  `next/link`, never a bare `<a>`.
