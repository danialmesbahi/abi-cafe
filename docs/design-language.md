# Design language v2: «آبی»

Blue is the protagonist. The café is literally called "blue": the sky of its own
illustration, the cobalt of its ceiling light frames and the indigo of its logo. Cream,
a white with a breath of the blue («صدف آبی», `--paper` #f8fafc, the page on every screen, with white cards standing
out on it) and one red (the barista's shirt, the rotary phone) keep it company.

## Where it comes from (the café's own DNA)

| Found in the café | Became |
|---|---|
| Deep indigo calligraphic «آبی» logo | `--abi-900` #1b2563: header capsule, buttons, sheets, the menu's tray and rail |
| The sky-blue / cream avatar illustration (barista at the counter) | the whole illustration system (see below) and `--abi-400` #6fa5d4 |
| Storefront with a blue-and-white striped awning | scalloped awning trims under the header capsule |
| The whale-shark and dhow stamps on the paper menu, the whale-tail necklace, the logo's little fish | the pattern family (`design/patterns/`): «دریای آبی» on the staff wall, «دفترچه‌ی کافه» (estekan, cup, bean, steam) kept for the next surface that needs it, «لنج» behind a drink and on the homepage plates. Hand-scattered, faint (≈0.3), never a grid and never a star |
| Cobalt ceiling light frames | the navy frame of Bozorgmehr's scene (the flavour map), the barista card, the footer's light frame |
| Portrait wall (saffron, blue, vermilion grounds) | the spotlight wall and the accent inks |
| Red rotary telephone | the voice recorder, and the red of time: «الان», the season's signal |
| «آبی منتظرته» (the café's own line) | the homepage headline, editable. Above it, inside the same `<h1>`, the fixed chip «کافه آبی، کافه هنری در بوشهر» (its dot is the hour: dawn, sun, golden, crescent), so search engines read the café's name, who and where once (the name must be in the `<h1>`: people search «کافه آبی»). Then one short line (the manager's, never repeating café or city) and the two keys: chip, title, line, keys, nothing more |
| The walls: expressionist portraits on saffron, cobalt and vermilion grounds in black frames; white-matted frames; track lights (`design/references/11.jpg`) | the accent inks (saffron, cobalt, vermilion) and the spotlight wall |
| Live-edge walnut slab tables, a cream and a red rotary phone, a brass lamp, a ceramic head with fish, a fiddle-leaf fig, a walnut bookcase with turquoise cubbies, an orange retro TV, a leather suitcase, a palm painting (`design/references/9.jpg`, `10.jpg`, `12.jpg`–`14.jpg`) | warm accents (walnut, brass, cream) and the objects future rooms and scenes can draw from |
| The humpback whale hanging under the cobalt beams (`design/references/11.jpg`) | the whale motif (necklace, journal covers) and the footer «زیر نهنگ» |

## Illustration, not photography

Nothing on the public site is a photograph (one exception: the homepage's «تازه‌های آبی» shows the café's real Instagram posts, photos inside rounded tiles beside the navy follow card, `modules/site/components/InstagramShelf.tsx`). Every picture is drawn in one style so the site
reads as one piece of work:

- flat fills in sky blue, cobalt, cream and whitewash; loose navy ink outlines; a little
  risograph texture; warm accents only where the subject needs them
- menu items: one object, three-quarter view, same scale, **transparent PNG** (they stand
  on their own on the cards and fly into the tray)
- scenes: 16:10 journal covers, the 4:5 portrait wall, the hero's parallax layers

The art is generated with Codex CLI from prompts kept in `design/generated/v2/prompt-*.txt`,
always with existing illustrations attached as style references, then exported to
`apps/web/public/brand/{items,scenes,hero,art}` as WebP. To add a drink: generate
`items/<slug>.png` with the same prompt, export it, and upload it as the item's image in
the admin (the seed does this automatically for files it finds).

## Colour: «چهار رنگ، یک دیوار»

Measured from the café's own art and photos (2026-10-13, OKLCH): the portraits' vermilion
(h≈30), their saffron ground (h≈83), the navy and cobalt of the wall (h≈255–265), the counter's
sky (h≈240) and the woods and linens of every photo (h≈70–90). Blue and saffron sit almost
opposite on the wheel, the same cool/warm pair as the cobalt ceiling over the walnut tables.
Four materials, each with one job and one share of a screen:

| Material | Share | Job | Tokens |
|---|---|---|---|
| Paper | ~60% | ground and quiet | `--paper`, white cards, `--cream-soft` (#fbfcfe, despite the old name the one off-white for faces, bars, ghost keys), `--cream` (#eaf1f9: words on the night and light keys), `--sand` |
| Blue | ~30% | the café itself | `--abi-900` ink for words and lines, `--abi-700`/`--abi-600` frames and links, sky fields and the menu's cards |
| Saffron | ~8% | warmth and light | `--saffron` as a fill or a dot (never text: 1.9:1), `--brass` when it has to be words |
| The phone's red | ~2% | time and voice only | `--red`/`--red-ink`: «الان», «فقط این فصل» and the last days, the «ویژه» stamp, leaving a voice, errors |

- **«شب», the dark theme** (`:root[data-mode='dark']` in `packages/tokens`). It follows the device; anyone can pin it on «کارت من» in «تنظیمات سایت» (a sheet of its own, `members/components/SiteSettings.tsx`: «ظاهر», three keys «روز» / «شب» / «مثل گوشی»), reached from the last row of the card's list, and, signed out, from a link under the sign-in sheet. It is a setting of the site, never of the card, and the card's settings don't show it; a signed-in guest's choice is also kept on the card (`members.theme`) so it follows them to another phone. The script in the `<head>` (`lib/theme.ts`) sets `data-mode` before the first paint; the staff rooms never get it. The page is `--night` (#05070c), the exact opposite of the paper, a black with a breath of the blue. Every colour in it is one the light theme already uses, in the same job. Page furniture goes dark: page, cards and bars in the blue hour (`--abi-950`), words the shell's, navy keys stay navy, light keys stay light (never saffron), a selected key is the light key with navy words. Things on the table are objects and keep every colour they have in the light theme: menu cards and their sheets, the printed card on the cloth, drawings and vectors, their inks absolute (never `--fg`); a drawing standing on the night sits in a desk lamp's pool of cobalt light (the record page's phone), and the shadow a thing casts stays a shadow (`--shade-rgb`, black at night). The harbour is a painting and keeps its hour of the day (sun by day, moon by night) in both themes, with its own inks; the tablecloth and its lace are objects too and stay as drawn. Text fields are the paper's field mirrored (`--field-face` the night, `--field-rim` `--abi-200`, `--field-base` `--abi-700`, `--field-hint` `--abi-300`, a cream rim when focused). Solid navy strips that sit on the page (the menu's «پیشنهاد این ساعت») become the menu's boards: the blue hour with a hairline of the shell.
- **Colour roles, so both themes work.** The palette is absolute; what a thing *is* decides its token. Words: `--fg` (never `--abi-900` as `color`, unless on a surface that stays light), `--fg-muted`, `--fg-soft`, and `--fg-deep`/`--fg-cobalt`/`--fg-tile` for blue words. Ink outlines: `--ink-line`. Thin ink washes: `rgb(var(--ink-rgb) / 0.1)`. Grounds: `--bg`, `--bg-raised`, `--bg-soft`, `--tint-1`, `--tint-2`. A surface with its own colours that re-maps a palette token must re-map the matching role too (`season.module.css`, `itemSheet.module.css`). Anything else dark-only goes under `:global(:root[data-mode='dark'])` next to the light rule.
- **Words in ink, meaning in a dot.** Labels stay navy; their meaning sits in a small dot beside
  them: «داغ» a saffron dot, «سرد» a sky dot. Red never decorates and never marks a category.
- **One off-white.** Off-whites are `--cream-soft`; no new near-white hex.
- **Category inks** (`INKS` in `modules/menu/constants.ts`, the menu room's swatches): six inks of
  one weight, all AA as text on paper: brick, tile blue, ink, siniz teal, walnut, brass. A drawing
  not made yet shows its emblem in navy on a cream disc, the same on every card.
- **Card skins** (`SKINS` in `modules/menu/skins.ts`, the one source of their colours; the menu
  room's little-card swatches): fourteen dresses a house card on the menu may wear, chosen per
  category (by default the one of its ink) and per item. Only colour changes: the frame, the
  stitched panel, the well, the flag and the + key; never the size or the make. Each is a thing in
  the café (its six inks, saffron, the turquoise cubbies, the orange TV, the fig, the pink cushion,
  the printed menu's paper, the blue hour), words stay navy (cream on «شب بندر», the one dark
  dress) and a unit test keeps every pair AA. No red: it means time. A seasonal card keeps its month.
  The item's window (`ItemSheet`) wears the same dress as its card: panel as its ground, frame tinting
  the gingham and lace, the card's ink for words, its key colour for the strong fills and the bar at
  the thumb.
- **Feelings** (`MOOD_TAPE`): told apart inside the café's gamut (sea, sky, teals, saffron and
  ochre, walnut, vermilion and coral) by lightness, never by violet, pink or lime.
- **Exempt:** the seasonal cards' monthly themes (`seasonThemes.module.css`) and the illustrations
  carry their own colours inside their frames.
- **The counter** (`/counter`) is the same four materials set for a night room (vars on `.body` in
  `counter.module.css`; every room uses them or the site's tokens, no hex of its own): the blue
  hour `--abi-950` is every dark surface (`--night`: the wall, the side panel, sheets, tiles),
  `--abi-900` raises a tile (`--night-up`); receipts are `--cream-soft` (`--receipt`); saffron is
  the light (`--gold`: lamps, brass fittings, the key shanks); the phone's red only for time, voice
  and errors (`--red-lit` on the night, `--red-wash` behind it on paper); done and open in the
  runner's teal (`--ok-lit`), never green; wood is walnut (`--wood*`). Category and key inks are
  lifted for the night as `--lit-*` (`INK_LIGHT`); a key's bow takes the site's inks (`INK_HEX`: the
  voices' key alone in red, art in clay); a person's tag (`TAG_FACE`) is light enough for a navy
  initial. Layers inside the night come from one ladder on `.body` (`--c-*`), never a room's own
  white wash: `--c-panel` on the wall, `--c-raise`/`-2`/`-3` for keys, fields and tiles in it,
  `--c-edge` round a panel, `--c-hair` inside it, `--c-line`/`--c-line-strong` round controls,
  and three inks for words (`--cream`, `--c-text-2`, `--c-text-3`, plus `--c-label` in sky). They
  are tuned so edges read against a panel and the faintest words stay at 7.5:1. Previews of guest surfaces (the hero's chalkboard, menu cards, seasonal themes, record
  labels) keep the site's own colours. A form that lives in a room (the menu room's item page, its shelf, a category) is
  set on the night too, not on a paper receipt: the kit's fields and keys take their night dress
  under the `night` scope (`rooms.module.css`, `menudesk.module.css`, `picture.module.css`); only the
  guest's card in the preview stays paper. A pull-down is never the browser's own list: it opens a
  night card under its key (a sheet from the bottom on a phone).

## Rules

- **Type**: Lalezar for display, Vazirmatn for UI and reading. Never letter-space Persian.
  Persian digits in prose. Separators are «،» or «•», never «·» (it reads as the Persian zero).
- **Navigation**: one header on every screen size: a floating navy capsule with every section
  always visible (no hidden menu), that tucks away while you scroll down and returns when you
  scroll up. The café's little humpback (`ui/Whale`) swims along its lower edge to the section
  you are in (under the logo on the homepage). At rest it drifts and flicks its fluke, and every
  few seconds does one thing: blows, leaps out of the water, waves a flipper or
  swims out and back. A tap on it makes it blow big. Reduced motion keeps it still.
  There is no second, bottom bar.
  The bottom edge belongs to the page's own action (on a phone, the menu's dock: the flavour
  map, the die and the tray); the back-to-top key and the mini player are only round keys in
  the two corners, and nothing ever covers them.
- **Contrast**: category colours never carry small text on their own tint; small labels
  are navy on the tint. Sticky bars never blend with content: they are navy, or the café's
  cream signboard with its navy ink outline (the header, the menu's bar).
- **Motion**: only transforms and opacity. Things that land overshoot a little (stamp);
  sheets settle softly (slide). `prefers-reduced-motion` turns it all off.
- **Sheets on a phone** (`ui/Sheet/SheetSwipe.tsx`, the site and the counter): every sheet that rises
  from the bottom goes back down when pulled, as in a phone's own apps: it follows the finger from
  wherever its content is at the top, slides away when pulled far or flicked, or springs back. The
  page behind an open sheet holds still, and the header stays as it was under it.
- **Arrival and the skeleton** (`ui/SiteMotion`, `ui/Skeleton`, global.css → «arrival»):
  one neutral look for everything on its way, the site and the staff rooms alike (Dani,
  2026-10-28: a true skeleton, no colour of its own, so it sits on every card's own colour). It
  takes the colour of the words around it (`--skel-paper`/`--skel-line` are `currentColor` at
  8–9%), so it reads as a soft shade on paper, on a blue or walnut card and on the counter's night
  alike, and a light passes over it (still, with reduced motion). Never lined paper, a coloured
  patch, a scene, line art or an empty card. Three shapes only: a picture (`.skel-pic`, or a
  picture already in the page: a rounded block, never a sharp square), a block (`.skel-block`: a
  card, a panel) and a line of words (`.skel-line`). The counter only dims the passing light
  (`--skel-light`); nothing else sets its own skeleton, and no surface invents its own loader.
  - A drawing (the menu's items are transparent PNGs that stand free on their card) waits in a
    frame marked `data-tide-on="ink"`: no box at all, just the café's whale (the header's humpback without its spout, as an inline
    SVG in the colour of the words around it, at a quarter strength) swimming in place where the
    drawing will stand, as a real whale swims: its body rises and dips with a slow pitch, its tail
    beats twice to each rise, its flipper sculls and it glides a little forward and back (Dani,
    2026-10-28: natural motion only, no spinning, orbits, ponds or spouts). SiteMotion puts it in
    the frame (`.skel-whale`) and takes it out when the drawing lands, so when the drawing lands no square or corner
    ever shows. Every place a menu drawing appears is marked: cards, rows, the item
    sheet and its «more» thumbs, the season cards and tiles, the category rail and section heads,
    the choice popover.
    Only a whale near the screen swims (`data-swim`, set by an IntersectionObserver): the menu waits
    with over a hundred of them below the fold, and all of them swimming at once made every scroll
    stutter on a phone (2026-10-30).
  - A frame marked `data-tide-on` (a meal's table banner; `"ink"` for drawings) holds the skeleton itself, behind its picture, in the frame's own shape,
    so it is the same for every item whatever its skin, and moving a drawing in its frame
    (`inkCenter.ts`, which reads each drawing's ink in a worker, `public/ink-worker.js`, off the
    page's thread, and keeps what it read for the next visit) or setting it down (the item sheet) never moves the skeleton. A picture marked
    itself (the Bozorgmehr scene) or from the media library (a voice's photo) holds its own box. A
    picture whose source changes in place (the sheet going to the next item) waits again.
  - When it lands the picture comes up while the skeleton fades from under it.
    A lazy drawing that floats free (season layers, footer art) just fades in. The hero's own
    drawings (high priority) are never touched.
  - A whole page's outline (`loading.tsx` in the staff rooms, `PageLoading`) is built from the same
    three shapes laid out as the page will be, and only fades in if the page takes a moment
    (`.skel-wait`), so a quick page never flashes.
  - Blocks marked `data-reveal`, and the rows of a `data-reveal-kids` list, rise into place as they
    come into view (only those that start below the fold; rows a «more» key adds rise in turn). A
    list that mounts anew (a new tab or order: key the list by it) deals its rows in one after
    another; rows that stand in for others in the same list (a search narrowing) just appear, so
    typing never flickers. The rise is a keyframe animation, so a block's own transition or hover
    can't swallow it. After a link the next page settles in (opacity only). Rows rise everywhere a
    list grows (menu cards, journal, voices, surveys). The staff rooms get the same arrival for
    every picture (not only lazy ones) and the page settling in, but nothing rises there. No
    page-wide loading screens on the site.
- **Loading (the standing rule: the first screen is instant)**:
  - Only what is in the first screen loads eagerly: the hero's drawing (`fetchPriority="high"`)
    and nothing else on a phone. Every other picture is `loading="lazy"` (next/image is lazy
    unless given `priority`/`preload`), with `width`/`height` or a sized box, so layout shift stays
    0. A picture that only appears after a tap (the item sheet) loads eagerly at that moment, at
    high priority, inside its skeleton frame, never as `priority` on a page-level preload.
  - Never make the first cards of a list eager «to be safe»: on a phone they start below the
    menu's head, and a lazy picture in view loads at once anyway.
  - Every picture that holds a box (an item, a photo, a scene, a banner) waits in the skeleton,
    never in an empty or white box; new components mark their frame `data-tide-on` (`"ink"` for a
    transparent drawing).
  - Pages are static or ISR, so their data is in the first HTML; rooms that are read live (the
    staff rooms) have a `loading.tsx` outline. A new room gets one in the same commit.
  - Judge it on the production build (`npm run preview:main`), on a phone-sized window, with the
    images held back if need be: no eager picture below the fold, CLS 0.
- **Phones first**: every control is at least 44px, sticky UI follows the header's state,
  and Safari/WebKit is part of the test suite (`--project=iphone`).
- **Every button is a key** (the hero's keys, `src/ui/HeroLinks`, are the model): a face on a
  darker base of the same ink, lifting a little on hover, sinking onto its base when pressed,
  a warm light passing over it, and leaning toward the mouse. The global `.btn` is such a key
  (variants: navy, blue, clay/red, cream, ghost = cream face with an ink rim, ghost-light; `.btn--small` for a key inside a row of words;
  `.btn--round` makes any of them a round icon key, sized by `--btn-size`: the gramophone's
  deck, the crate's arrows and «همه», the mini player and its card use these, no styles of their
  own); custom buttons (the menu's +, «به سینی اضافه کن», the die, the tray, the journal's
  share) draw their own base with a
  `box-shadow` and add `data-key`; `ui/KeyMagnet` (one listener for the site) gives every
  `.btn` and `[data-key]` the lean. Chips and filters are **toggles** (`.toggle`): a small key that
  stays down while it is on (a cream face with an ink rim on its ink base; pressed, it sinks onto
  the base and takes the ink). Boards that hold controls are the café's **signboard** (`.signboard`:
  the header's cream board, navy ink outline and thin painted frame), and a field on one is a
  **slot** (`.input .input--slot`: a pale cream slot with the board's navy rim). Never one-off
  controls: a new one is added to `styles/global.css` and used everywhere.
- **Switches act at once; boxes wait for «ذخیره»** (the staff rooms, after NN/g's toggle rule): a
  switch () changes the café the moment it is pressed and says so in a toast with
  «برگردون» (an item on the menu or hidden, a barista's pick, prices on the menu); a choice inside a
  form that is kept with «ذخیره» is a ticked box (), never a switch. «On» is the
  runner's teal (`--siniz`). A gap still to fill (no price, no picture) is a quiet dashed slot or a
  crossed sky icon, never the phone's red.
- **Drawings stand on their own**: a drink is shown as its drawing alone, no coaster, plate or
  disc under it (menu cards, the item sheet, the homepage, seasonal cards, staff previews). The
  one exception is the menu's table (below), where the drink of the hour is drawn from above on
  its own saucer.

## Page hierarchy

- The hero is the only full-width, full-screen moment. Nothing below it may read as a second
  hero: no full-bleed banners, no screen-tall feature blocks. Features are contained cards
  inside the content width, under their section's title, and must still work when there are
  several of them.
- The same thing looks the same everywhere: an item on the homepage is the menu's card, a
  section's preview in a staff room is what guests see.

## Signature interactions

- **Footer «زیر نهنگ»** (`SiteFooter`, `footer.module.css`): the page ends under the café's ceiling.
  The humpback (`/brand/footer/whale-*.webp`, lazy), large and rising, swims free and slowly, forward and back,
   up and down; it rises over the frame's first corner, whole on every screen, its swim a few pixels on a phone, in front of a cobalt light frame round a white card. The frame holds the footer:
  «آبی منتظرته», a live line («الان باز است، تا ۱۱ شب», computed in the browser from the hours in
  site settings, Bushehr time), Instagram, hours, place and map, the pages; the signature and
  privacy sit under it. The whale-tail necklace (`pendant.webp`, drawn from `references/6.jpg`) hangs
  from the frame's far bottom corner, in its own corner of the last line, as the way back to the top. The footer stays on the site's
  paper day and night; after sunset (the hero's hours, `?sky=night`) only the frame's strip comes
  on, warm, and lights the whale from below. No rail, no spots: the ceiling is implied.
  Only the home page and the pages a guest reads (about, privacy, the journal) end under it
  (`footerPages.ts`); task pages (the menu and tray, voices, surveys, the games, the visitor card) end with their own work.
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
- **«گوشه تلفن»** (the homepage's voices, `modules/voices/components/PhoneCorner`): the café's real phone
  corner drawn from `references/12-14.jpg` (`/brand/voices/corner2-*`, prompt `prompt-voices-corner-2.txt`): two
  empty bentwood armchairs, the walnut slab, the palm painting, the red phone. The phone itself is drawn again
  over the painted one, faithful to the café's real phone (`references/14.jpg`, prompt `prompt-voices-phone-3.txt`):
  its body with the cream cradle rests (`phone3-body.webp`) and its handset (`phone3-handset.webp`) as separate
  layers; the coiled cord is drawn in code from the body's left side to the handset's left cup, so it stays attached. The phone rings with a guest on
  the line (unheard voices first, `readHeard` in `tapes.ts`). Who is calling sits on the drawing itself, in a
  dark incoming-call strip on the floor under the table (cue, name, title, mood, length). Only its round cream
  key lifts the handset (never a tap on the drawing); while it rings, two cream ripples spread from the key's
  centre (red stays the phone's own). The handset's flight is drawn frame by frame with the cord following it:
  straight up off the cradle with a soft lift click (`sfx.lift`), then turned over (never mirrored) until it is held
  exactly like the call key's icon (earpiece high on the left, mouthpiece low on the right with the cord, the
  grip's back to the lower left, the cups open to the upper right), three
  cream-on-ink arcs of the voice coming out of it while it talks; the same key, now red like a real phone's end
  key («گوشی را بگذار»), puts it back, with a small bounce and the clack (`sfx.clack`) as it lands. A voice that ends or is
  paused elsewhere hangs up too. Picked up, the strip shows the waveform; when the voice ends it offers «نفر
  بعدی», which makes the next guest ring. Nothing is written on the armchairs (no one sits there).
  Beside it (under it below 1200px) is one phone card torn in two, never two look-alike boxes: «نوبت توست» with
  the red «حرفت را بزن» key above the perforation, and below it a navy stub whose whole face links to
  `/voices`, its cover the next three cassettes off that shelf fanned like cards (a record sleeve, cover over
  words, beside the drawing), and under the title the guests on exactly those cassettes plus how many more
  voices the shelf holds (`countPublicVoices`). When a voice ends nothing plays on its own; the card asks for an
  answer. Phones see the drawing square around the table; from 760px it is 3:2, and from 1200px the card
  stands beside it, as tall as it.
- **«به آبی بگو»** (the homepage's «نظرت را بگو», `modules/surveys/components/HomeAsk`; redrawn 2026-12-24): one
  picture across the whole page (`SeaPicture`), the hero's harbour seen from the water. The words stand in the sky
  over the old town, the café's lenj rides the water's edge, and under it, between a school of sardines, a turtle
  and the reef at the foot, are the survey's first question with the survey's own keys (`Answers`) and beside it
  (under it on a phone) «یا از راه دیگری بگو». A tap keeps the answer (`surveys/handoff.ts`) and turns the line of
  facts into one white key, «۶ پرسش دیگر», which opens the survey on its second question; the guest can still change
  the answer first. The other ways (`Ways`, shared with «نظر بده») are the site's own framed list (`ui/NavList`),
  white on the water, each row one link with its drawing, a title and one fact: a voice (the icon in the phone's red),
  a direct message on Instagram (the café's picture), a review on Google Maps. A way that does not exist is not listed.
  Map reviews are never offered only to happy guests (Google forbids review gating). The address and hours
  live in the footer and schema.
- **«پیشنهاد امروز»** (right after the hero, written for guests): the title and the navy menu
  key, then seasonal items («فقط تیرماه», `modules/menu/season.ts`) as **compact cards that
  wear their month** inside the content width (`SeasonFeature`). Each card is decorated like a
  hand-made card, never a picture behind it: an empty inner panel in the month's own sky holds
  the drink and the words, and nothing is ever laid over them. Around that panel, on a frame of
  the same sky a step deeper, the card wears its month's (twelve) or season's (four) own
  decorations (`SeasonLayer`, `public/brand/seasons/layers/<theme>/`, cut from one Codex sheet
  per month and a strip sheet per season by `design/generated/v2/slice_season_layers.py`): a
  garland of its leaves and fruit hung across the top with little pendants, a sprig bursting
  from each top corner, two or three of its things sitting on the panel's top edge, a fan of
  its leaves peeking out from behind the panel, and a strip of its leaves and fruit laid along
  the bottom edge between two sprigs growing up from the bottom corners (colours in `seasonThemes.module.css`; the design is chosen from the dates by
  `seasonTheme`: one month → that month, inside one season → the season, across seasons → its
  middle day, so Yalda wears Azar's pomegranates). No decoration is ever a cup. Under the mouse
  the decorations part a little from the panel, the front ones toward the pointer and the fan
  behind away from it; on a phone they shift as the card travels up the screen; the garland
  sways slowly (none of it with reduced motion). The panel has a fine dashed stitch inside its
  edge, like a hand-made card; the season's word sits on a ribbon across its top; the drink
  stands large in a soft light of its own beside its name (on a phone, kept short: the
  name in big letters on the start side with the season's ribbon under it, just «فقط مهرماه»,
  and the drink large beside them, lifted toward the garland; the key and the price share a row); under them the clock is one little
  frame of four windows (days, hours, minutes, seconds, each a number over its word, the days in
  the month's colour), then the countdown's line, its last day, the key and the price on a tag
  (a wide card sets all of it beside the drink). The key is the site's own `.btn`; it and the line wear the month's own
  colour, taken from its things and never an alarm: on a blue sky the key is the sun, an apricot,
  a lime or green leaves, not a red; red is kept for the last three days only (the day count and
  the last day). Light skies take navy words, dark skies cream ones, every pair at AA contrast.
  The staff rooms show the same garland and sprig on their
  small previews (`SeasonMini`).
  Several items never pile up: on a phone two or more ride a rail swiped by
  hand (one card in view, the next peeking in, dots under it); on a desktop two or three
  share the row, and four or more become **the season's deck**: the card in hand lies on top
  and the next ones under it, turned a little like postcards on the café's table (their own
  colours show at the edges, so you see that there are more and how many). Beside it, the
  season's list is a cream card of its own, «این فصل در آبی», every item a row in its card's
  colours (its drink on a round tile of its sky, name, season, days left on a small pill); the
  one in hand is lit in its card's sky and edged in its colour; no keys or counter under it. A
  row, a card's edge, the arrow keys or a throw with the mouse deal: the top card slides off to the side and slips under the deck while the
  rest move up. **The season turns over by itself**: every six and a half seconds the deck deals
  the next card (on a phone the rail slides to it), a thin line along the lit row (on a phone,
  the dot in view) filling until it does. It waits while the mouse is over it, while a key
  inside has keyboard focus, while it is off screen or the tab is hidden, and for a while after
  a finger touches it, and with reduced motion it never moves by itself (nothing to press: on a
  phone the dots only show which card is in view and how long until the next). The whole card is one link. One card spans the row;
  two or three sit side by side; phones stack them, each about a third of the screen. Then the
  day's picks as **the menu's own cards** (`HomePicks` renders `ItemRow`, the same horizontal
  card, well, price and + key as the menu, one column on a phone, two once wide), so the homepage
  and the menu read as one place; + puts the drink on the same tray the menu shows. On the menu, a
  seasonal card wears a red tab and a red rim; its sheet says how long is left.

- **The menu «منوی آبی»** opens on **«رومیزی آبی»** (`MenuHero`): the café's own tablecloth seen from
  above (sky-blue gingham with a crochet lace edge, `design/references/15.jpg`), drawn with Codex in the
  house style and cut into a gingham tile and a lace strip (`public/brand/table/cloth-gingham-2.webp`,
  `cloth-lace-2.webp`; source and prompt in `design/generated/v2/menu-hero/`). The cloth keeps the real
  one's scale beside the plates (a check is about 1.6 cm next to a 26 cm plate; the lace is a narrow
  band, never a frieze). The lace runs just above the menu's bar. On it: the café's printed menu card
  with the title (the day's chalkboard leans on it), and things drawn whole (no plate ever cut or
  chipped) at one scale (a cup and saucer is about half a plate). A phone keeps the café's whole day in
  three: a Persian breakfast plate, the dinner (pasta; café food, never rice and kebab), and between
  them the cup. A desktop lays a real table of the café around them: the napkin with fork and knife, a
  saucer of dates, and at the far end the glass of water with a pothos cutting and the bamboo napkin
  box, as in the photo. The cup is the drink of this hour on its cream saucer
  with a sky-blue band (morning a cappuccino with a whale in its foam, noon an iced latte, the late
  afternoon karak in an estekan, night a hot chocolate with a cocoa whale; `TABLE_CUP`). Each thing
  drifts with the pointer and the scroll by its own depth; the cup is served once the guest's hour is
  known and turns a little with the scroll. The hours are Bushehr's: morning till 11, noon till 16, the
  late afternoon till 19 (a warmer cloth), then night (the cloth dims under a warm lamp); `?hour=night`
  previews an hour. A phone keeps the card to its title. No keys and no meals on the hero.
  The **meals**: the café's menu is there all day; a kitchen meal (breakfast, lunch, dinner: a
  category's «کی سرو می‌شود؟», hours shared by the meal's categories, Tehran time) is a group of its
  own. The menu reads in groups, each under one framed piece: a strip of its own table drawn from
  above (the café's wool runner, the breakfast's gingham, the dinner's walnut slab; `/brand/meals/*`,
  3:1, at least 108px and at most 240px tall, a wide desktop column trimming the table's far edges),
  over a name band in that table's own deepest tone (honey wood, gingham cobalt, night walnut) that
  the drawing's near edge fades into: the meal's sign in a small ring of light and its name in
  Lalezar at the start, its hours on a quiet chip at the end (outlined when out of hours). A hairline frame and a soft shadow, no thick outline and nothing laid over the drawing.
  Each category under it opens with its own little drawing standing alone beside its name (no
  tile or coaster), a hairline running from the name to how many («۴ مورد», never joined to the
  meal's name with «•»), the way a printed menu leads the eye to a price; its line under the name.
  The meal being served now comes first (a red dot and «الان سرو می‌شود • تا ساعت ۱۲» in the band),
  then the café («از صبح تا شب»), then the meals out of their hours
  (the table's colours softened, «فردا ۸ تا ۱۲ • الان سرو نمی‌شود», their cards with no +). In the bar the meals are a navy
  track above the categories (breakfast, café, dinner with their hours; the one you are in a cream
  key standing on it; «الان» on the one being served): pressing one opens its
  categories under it and goes to its head on the page; reading down, the tab follows the group in
  view (`mood.ts` `mealsNow`; `?at=09:30` previews a time; `scripts/demo-meals.ts` with
  SEED_DEMO=true puts a sample breakfast and dinner on a local menu, `--clear` takes them down).
  The hero shows no meals.
  Then **the menu's bar**: the header's own signboard (`.signboard`), every control in it from the
  design system. On a phone it lies on the table's edge under the hero, then stays at the top while
  reading: it takes the header's place (the header stays tucked away until you are back at the
  table, `html[data-header-hold]`, so it never drops in over the bar when you scroll up). It is two
  tiers high and **always the same height**, stuck or not, so nothing under it ever moves. Above:
  the search as a round ghost key, the meals' navy track (café, breakfast, dinner with their hours;
  «الان» a red dot) and the moods' key (a round ghost key, the number of moods on in a red count).
  The search key opens the field (`.input--slot`) in the track's place and becomes its ×. The moods'
  key drops a signboard panel over the page (nothing under it moves): «چه حالی داری؟», the mood
  toggles, «دیدن ۵ مورد» (a navy `.btn`) and «پاک کردن» (a ghost `.btn`); a tap outside or Escape
  folds it. Below, under the painted dashed rule: **one rail of every meal's categories**, the
  café's, then the breakfast's, then the dinner's, each meal's name (its sign, quiet ink) before its
  own. Swiped by hand past the café's last category, the track turns to breakfast; once the page
  scrolls, the bar follows the page again. Under the thumb, between the back-to-top key and the
  mini player and on their line, sits **the dock**: a small signboard with the flavour map's key «از باریستا بپرس» (a navy speech
  bubble, two cream dots and a saffron one), the die (a white die in three-quarter view, soft at the
  corners, sky sides and a saffron pip on top; the keys stay paper, their signs carry the colour;
  its count when moods are on) and the tray (its navy key, the height of the round keys, asleep while empty; its count a cream coin
  inside the key, never red. On a desktop the same compact key floats at the bottom while the tray
  holds something, the total after a thin rule, no pill of its own).
  A search started far down the page brings its results up under the bar. On a desktop
  (from 1000px) it is a side menu on the start side (the right) that stays beside the menu while
  the page scrolls (it scrolls on its own if taller than the screen), the categories as a list
  with their counts. In it: «دلت چی می‌خواد؟» (the search, `.input--slot`; its hint is just that question, no examples) with the die beside it
  (a round ghost `.btn`, like the dock's keys), «یا بگو چه حالی داری:» and the moods (`.toggle` keys: خنک، داغ، بی‌کافئین،
  شیرین، قوی, and for the kitchen's dishes گیاهی، با گوشت (meat read from the dish's words), each with
  its little drawing, read from the menu's own data; they add up; «گیاهی» and «با گوشت» also
  find a meal's dishes out of its hours, each saying when it is served, so they are never a dead end) with the
  flavour map at the end (a dashed toggle), then the meals' track and the categories under a
  painted dashed rule (the one you are reading a navy pill). With moods on, the menu follows at once: «۵ مورد خنک و شیرین •
  پاک کردن», each category keeps its matches (their moods under the name) and folds the rest into
  one line, empty categories fade, meals out of their hours step aside; when moods cannot meet, it
  offers which to drop and how many that finds, never an empty page. Typing a mood («سرد») offers
  it. The die rolls among the whole menu that can be served now, or, with moods on, among what they
  found (their number on it); its card says which («از بین همه ۳۰ مورد منو»، «از بین ۱۵ مورد خنک»). The
  card is «تاس زیر چراغ» (`DieCard.tsx`, `dieTable.module.css`): the café's reading-corner walnut table
  under the brass lamp (`brand/dice/table.webp`). The lamp comes on as it rises; on every throw two dice
  fall into the pool of light and tumble while the pool's names flick past on the little gallery card by
  the glass, slowing as they stop; only then do the pick's drawing, category and price appear, so nothing
  gives it away. Under the table: what it was thrown among, two lines kept for a line about the pick (the
  sheet keeps one height through every throw), then «همین رو بذار روی سینی» with its price, «یه تاس دیگه»
  and «ببینمش»; the dice themselves throw again too. It is a step in the history: the phone's back, ×,
  Esc, a pull down or a tap beside it close it, and adding or opening the item leave it first. A
  desktop: the table on one side, the paper with the name large on the other. On a phone
  the bottom edge holds only the dock and the two corner keys.
  Then **«فقط این فصل»**: the homepage's seasonal card made small, on one line (`SeasonTile` in
  `SeasonFeature.tsx`: the same frame and the same decorations in the same layers, from the same
  rules, only on a lower crown and floor; in the stitched panel the name in Lalezar, the season on
  its ribbon with the red signal and its last day, the drink at the end; its own design, kept as
  it is when the cards below change),
  and **«پیشنهاد این ساعت»** (hidden while moods are on; `HourPicks`, chosen 2026-10-22): the
  banners' navy name strip (the hour's sign: a small porthole onto the sky over the sea at that hour, the light in saffron, the title in Lalezar, at its end
  until when with the phone's red dot and why), then the hour's drinks as the menu's very cards
  stood up (`ItemRow` `stand`: the same dress, well, taste, price and + key, tray and order slip; no
  «تومان», too narrow beside the key, so the bare price at full size; on the tray the + keeps its size
  and wears the count, never − count +; the same --in as every card, so the key clears the stitch), a
  shelf you swipe on a phone (it only moves sideways and rises in whole), one row once wide: as many
  as fit at a card's own width (all six on a wide screen), never squeezed, the later picks giving way
  rather than one card left alone on a second row.
  Every other head on the menu is the homepage's:
  a small `.kicker` over the title in Lalezar (`.display`), its line under it; a category's head
  is its drawing, its name and a hairline to how many (chosen 2026-10-23).
  Then the categories: every drink is a **horizontal card** (`ItemRow`, chosen 2026-10-15 over
  the grid of upright cards) on the **seasonal card's own make without its decorations** (theme
  «house», `houseCardClass`: a pale blue frame and a stitched paper panel, here 6px in all round;
  a seasonal item wears its month on the very same make and rim, `seasonRowClass`: its colours,
  ribbon and key, a sprig in each top corner and the strip along the bottom edge; no garland,
  which only crowded the words on a 6px rim). One measure sets every card (`--in`, 20px on a phone): the words,
  the well and the key keep it from the card's edge, clearing the stitch by the same 8px. **Every
  card is the same size** (2026-10-16): the words have a fixed height (`--h`, 146px on a phone,
  160px on a desktop), so every card on the page, seasonal or not, is as tall as the next and
  every drawing stands in the same place. At the start the drawing stands in its **well**
  (`--tile` wide, 108 to 132px with the phone, 160px square on a desktop; a step deeper than the
  panel, the warm light behind the drink, as tall as the words beside it, «ویژه» stamped on its
  corner): the drawing in the middle of the well and as large as it allows, with no shadow under
  it (`inkCenter.ts` with `middle` centres every drawing's ink both ways and grows it, at most a
  third, to fill its square, so every drawing reads at the same size; the same on the hour's shelf
  and the «فقط این فصل» tiles). Beside it, on fixed
  lines, the name (two lines at most), its latin name with its flag at the line's end
  («پیشنهاد باریستا»، «تازه», or the season's ribbon), one line about it (a seasonal item's last
  day first, «تا ۳۰ مهر •», in the month's ink) and its taste (hot or cold, how strong in five
  coffee beans), which give way whole, never cut, when a long name needs the room; then, under a
  fine dashed rule like a bill's, the foot: the price, the largest figure on the card, with a
  small «تومان», level with a navy + key. Once it is on the tray the key becomes **− count +** (a drink with choices keeps its +,
  which raises the slip, with the tray's red count on it). One column on a phone, two once the
  list is wide (a container query); the menu room's guest preview shows the same card. On a
  phone the open slip holds the page still (`lib/scrollLock.ts`). Focus rings are for the
  keyboard only (html[data-keys], `ui/AppFeel`): a tap never leaves a rim. A drink with choices raises the **barista's order slip** from its + (the drink
  on its plate and its name at the head, then one row per choice of even tiles, the site's
  `.toggle` keys with what each adds under its name, rows parted by fine rules, and one
  `.btn` «روی سینی» with the total). The slip is a piece of its card and wears that card's dress
  (its skin or its month, the `--st-*` colours): the same frame round the same stitched panel, the
  card's ink for its words, its tiles and key in the card's key colour (`--st-face` is a tile's face
  off); on a phone it is a sheet from the bottom with a grip over a
  dimmed page, with a mouse it stands
  over the key. + puts one on the table's **tray** (it flies there); the tray
  becomes a big card to show the barista. The **flavour map** («از نهنگ آبی بپرس») is the café's humpback whale
  dressed as Bozorgmehr, the café's owner and the face of its brand: his flat straw boater and his
  wooden-bead necklace with its pointed pendant, nothing else, behind the stone counter (drawn in the
  same navy ink and flat fills as the scene, `design/generated/v2/prompt-flavor-whale.txt`; two 3:2 poses
  with an empty countertop, `brand/flavor/whale-v1-*`, and its face on the «چی سفارش بدم؟» key). The «چی سفارش بدم؟» key
  («چی بنوشم؟» when the menu has no kitchen meals) opens
  it as a page of its own over the menu (a phone-wide panel on a desktop), a step in the history: its
  ×, Esc or the phone's back close it and the menu is where it was. He asks his questions in a
  speech bubble under him, each answered with one tap on a big key at the thumb (a dot for each step,
  «سؤال قبل»): first what you'd like, a drink or one of the kitchen's meals (breakfast, dinner, each
  with its hours and its own sign); a drink then goes hot or cold, how strong, how sweet; a meal goes
  meat or not (read from its words, an egg is not meat) and how hungry (where its price stands in that
  meal). Then he sets the three closest of that kind on his counter (a meal out of its hours: he says
  when it is served, and its rows say so, as on the menu); under his line come what you said (chips back to each
  question) and the same three as the menu's own rows, and «سه تای دیگه» (of the closest nine). A die for the undecided.
  **The menu's windows are pieces of the table** («تکه‌ای از میز», `popups.module.css`): the item,
  the die's pick and the tray share one base. On top, the hero's own gingham cloth with its lace
  edge over the paper; what the window is about stands on the cloth with a soft table shadow (the
  drink; the die's pick, which tumbles in and lands; the round enamel tray from above, with up to
  four of its drawings). Under it, the paper and one `.btn` at the thumb. On a phone it is a sheet
  from the bottom whose cloth folds, as it is read, into a thin bar with the name on a paper tag
  and the close key (`popFold.tsx`); on a desktop it is a card in the middle, and the item's whole
  card is cloth, the cup on the start side and the paper lying beside it like the hero's printed
  menu. No scrollbar shows, the card takes the focus when it opens (no ring), and the barista's
  card stays the whole screen, navy and cream.
  **The item's sheet is its «شناسنامه»** (`ItemSheet.tsx`, `itemSheet.module.css`), a plain list
  that never moves under the guest. Its colour is a rule: one ground (the paper; no white or cream
  boxes under the cloth, parts set apart by space and a hairline, what can be pressed outlined in
  ink or marked with a round ring), one ink (navy: words, the chosen option's ring, the key, the
  cup's tile, the close key), one small warmth (saffron: sweetness, the star), red only for a
  season's time. On a desktop the card is a little wider and its close key sits on the left of a paper strip that
  stays at the card's top while the words scroll under it. On a phone one close key stays in the
  top corner from the first moment; the bar's
  paper slides in behind it once the drawing has gone under it, and the name and price once the
  card's own name has, so the key never sits on the words. Reading order: the drawing alone on the
  cloth (a seasonal item hangs its garland and leaves there, clear of the close key); what it is
  (category and badge on a line, the name in Lalezar, the Latin name, the price, the barista's line
  and the words, one row of outlined word chips for its taste and tags: سرد، قدرت: متوسط، شیرینی:
  کم‌شیرین، لبنیات, then its season's own card with the days left); **«انتخاب‌هایت»**: every group
  with more than one option in full and numbered in order (the one to answer now has a saffron
  number and «قدم بعدی», answered ones a navy tick and their answer, the rest «لازم»), and each
  option an outlined 56px key with a ring (chosen: the card's key colour, a ring of its ink), its little drawing (the blend's arabica share, the milk's
  colour as a small square, the syrup's drop) and what it adds. **Nothing is picked for the guest
  and nothing moves when they pick**. The bar at the thumb is its own solid band in the card's key
  colour (a line of the key's ink above it, so nothing scrolling under can swallow the key): on one
  side the price so far and how many are left (or the picks, once whole), on the other the key, turned
  inside out, which always reads «به سینی اضافه کن» with the tray's icon. Until every group has an answer
  it is outlined and pressing it scrolls to the first missing group, lights it once and says what is
  missing. Then «در فنجان» (a roomy tile in the card's key colour with a tall glass, each layer named level with it on a dashed
  line with its share and the chosen milk named; strength and sweetness side by side with a large
  number; the ingredients under their own small heading) and the day's specials (or the season's
  other things): each a small piece of the same table, gingham with its lace at the card's scale and
  the drawing standing on it, in a row a finger swipes and a mouse drags or steps with two arrow
  keys. Opening one flies its drawing from the little card to the cloth while the sheet scrolls up
  and its words fade, then the new item's words rise in.
- **Gramophone**: pick a record from the crate, it flies onto the platter, the tonearm swings
  over and drops onto the outer grooves, and sound ripples out of the horn's mouth: arcs as
  wide as the mouth, centred on the horn's own axis, that widen and fade (they never cross into
  the words beside it). On a desktop the gramophone stands on the same line as the crate's sleeves and fills its
  whole column (no dark gap at the section's edge); the section keeps the same top and bottom
  room as every other section. Under it a
  deck: an «on air» red dot, the title, a groove for the time (playback controls always run
  left to right) and round keys on their own bases, like the hero's (previous, a cream
  play/pause, next). The crate is a row of whole sleeves (three on
  a phone, four from a tablet up; never a sleeve cut at the edge; swipe, drag with a mouse,
  arrows or arrow keys), each with its black record peeking out of the top (more on hover; the
  record on the platter leaves an empty sleeve); no shelf under them. The rest of the crate
  stands in a stack at each end of the row, with how many each holds: as the row moves, the
  sleeve on top of the coming stack rises into the row and the one leaving slides under its
  neighbour into the other stack (lower, smaller, darker; its record and title fade); a tap on a
  stack flips that way; «همه» opens the whole crate in its own night-blue panel over the page
  (centred on a phone too, with the same close key), so nothing below moves; picking a record there puts it on. The
  playing sleeve wears dancing bars. The records are a queue: when one ends the next goes
  on. On phones and tablets the gramophone stands at the reading start beside the section's words
  (as on a desktop), and the deck and the crate run the whole width under them, so the section
  stays short on every phone and the keys stay big. The crate's sleeves are drawn inside their
  own stacking context, never over the page's header. On a phone the music skips the Web Audio
  analyser (the horn's waves keep their own rhythm), and the drawing and its moving overlay sit on
  layers of their own, so the turning record never repaints the picture: the phone stays cool. The crate's row is not scrolled: every sleeve places itself in CSS from
  its index and the crate's first sleeve (--f); while a hand drags, --f follows the finger
  exactly (sleeves and the meter move with it, nothing re-renders); let go, and it settles on the
  nearest sleeve by a CSS transition (a flick goes one further). A sleeve leaving the row always
  passes under its neighbour.
- **The wall «دیوار را روشن کن»**: the portrait wall in the dark under a warm lamp that
  follows the hand (and drifts by itself when idle). With a mouse, press and hold inside the
  light and you lean in: a round glass with a cream rim opens under the lamp and shows the
  brushwork up close, following you while you hold. On a touch screen the finger only moves
  the light (no glass). The picture can't be dragged out, selected or saved
  with a long press.
- **An app, not a document** (site and staff space): a long press or a drag picks nothing up.
  No text selection, no «save image / open link» menu on a touch screen, no dragging pictures
  or links out, no grey tap flash (`global.css`, `ui/AppFeel`); a mouse's right click and
  everything inside form fields (typing, selecting, pasting) still work, and a journal article's
  words (`[data-selectable]`) can be selected and copied (its pictures can't). The raw panel
  `/admin` follows the same rule in CSS: only its fields, rich-text editor and code select. Hover lifts happen
  only where there is a real hover, so a tap never leaves a card raised.
- **Cards never cast shadows** (`.lift-card` in `global.css`): they are paper on the table,
  flat with a fine edge. Under the mouse a card rises a little on a soft spring and its edge
  takes its section's ink; pressed, it settles. Only the special cards (the seasonal ones,
  `.lift-card--shine`) also have a warm light pass over them once, like over a key; everyday
  cards you pass over all the time stay quiet. Panels (the voices box) keep a fine edge too.
  Only keys keep their solid base, which is their depth, not a shadow.
- **The menu's notes are printed slips** (`.note` in `menu.module.css`): a category's notes (the
  menu room, up to four, like «از ویترین») and the menu's own «خارج از منو» at its foot are one
  white slip on the paper, flat with a fine edge, at most a comfortable line wide; the title in
  Lalezar after a saffron dot, the words muted under it, set from the start side, never centred.
  The foot sits under a fine rule, the price unit in small print under its slip.
- **Two apps on the home screen**: the site installs as «کافه آبی» (the logo on cream) and the
  staff space as «پیشخوان» (the blue door with its brass lock, on night blue), each with its own
  name and colours. The install key sits in the site's footer (home page) and on the staff space's first
  page; offline, each shows a night-blue page in its own words with a cream «دوباره امتحان کن».
  The installed site opens on the homepage; with no browser bars, the hero keeps the browser's
  proportions instead of growing a fifth taller.
- **Back to the top**: the header's logo, on the homepage, sails back to the top. On every
  page, once you are a screen and a half down, a round navy key appears in the corner (a
  cream rim fills as you read down the page); it keeps its corner on the menu too, where the
  menu's dock sits between it and the mini player on their line. The floating keys share one set
  of tokens (`--float-edge`, `--float-key`, `--float-gap`, `--float-bottom` in `global.css`): the
  same line clear of the notch and the home bar, 52px keys (44px on 320px phones), and the dock
  holds exactly the room between the two corner keys. Its keys never shrink; when that room is
  short the tray keeps its drawing and count and drops its words, so nothing ever slides under a
  corner key, from the smallest phone to the widest, in the app or a browser.
- **Mini player**: away from the gramophone, a round key in the corner across from the
  back-to-top key and its twin (same size, same line, same navy face on its base, same cream
  rim, here filling as the record plays), so it covers nothing: a little record turns on it
  under a cream tonearm while the music plays (the arm lifts and a pause mark shows when it
  stops). It always appears folded. A tap opens a small night-blue card just above it (never
  across the page): the title (back to the gramophone) and, left to right like the deck's keys,
  previous, a cream play/pause, next. No close key: it folds back by itself after a few seconds,
  as soon as the page scrolls, with a tap on the record or elsewhere, or Escape.
- **The gramophone rests when out of sight**: scrolled away, the music plays on but the record on
  the platter, the horn's waves and the analyser stop; the time ticking on the deck never
  re-renders the crate, and swiping the crate re-renders nothing (phones stay cool).
- **Journal, the gallery wall** (`modules/content/components/Wall.tsx`): the café's own walls. Stories
  hang from a cobalt rail as framed works of different widths, each on two wires with its label under
  it; the lead (pinned at the desk, else the newest) hangs large. A story with no cover is framed
  words. The last frame is empty, dashed: «جای نوشته تو». The home page's section is the same wall.
- **A story** is a calm reading page: name, standfirst and writer beside the framed cover, «در یک نگاه»,
  its contents list (beside the text on wide pages, folded on a phone) from three headings on, three
  keys (به دلم نشست، نگه‌اش دار، دفتر یادبود) that also stand in a small bar within reach, the menu
  items it speaks of, one share box, «دفتر یادبود» and "read next" on the wall. A reading bar replaces
  the header while you read.
- **«دفتر یادبود»**: guests' notes under a story, signed with the card's name and face; the café answers
  with its seal. A new note shows to its writer alone («منتظر خواندن») until the counter has read it.
- **«جای نوشته تو»** (`/journal/write`): the empty frame as a page to write on; its dashed edge turns
  solid when there is enough to hang. Kept on the phone until sent. **«قفسه من»** (`/journal/mine`) holds
  what the guest kept, wrote and said.
- **Voices as cassettes** («کاست‌های آبی», `/voices`): a quiet player card (the blue cassette
  radio with the tape in its window, washed in the colour of the tape's feeling; title, «از …»,
  feeling, plays; previous / play / next) beside a plain list to search and narrow (all, the
  café's choices, one theme; newest or most heard; «✓ شنیده‌ای» and a red dot for what this
  device has not heard). No accounts, so nothing pretends to know a guest's taste. A guest's
  photo opens large in one fixed 4:5 print frame. Out of sight, a voice keeps playing in the
  site's corner key (the mini player) with a little cassette on it in the tape's colour. With no
  tapes yet there is no list, and on a wide screen the recorder stands alone in the middle.
- **Twelve feelings, twelve tape colours** (`MOOD_TAPE`): joy, love, grateful, hopeful, playful,
  inspired, amazed, tender, calm, thoughtful, nostalgic, sad; each tape's feeling is always named
  beside its colour.
- **Recording on the red phone** (`/voices/record`): the café's own red phone (drawn from
  design/references/14.jpg) wired to «پیغام‌گیر آبی», an answering machine of one family with the
  blue radio. Lift the handset (its coiled cord is drawn in code and follows it), the machine
  says its line, a beep, the tape turns; hang up and the tape is ejected. Then one question a
  screen: what about, which feeling (a tap each), the label (title, name, photo), a last look.
- Art in `public/brand/` is cached for a year: changed art gets a new file name.
- **Surveys are a dive** (`/surveys`, `SurveyRunner`; from scratch 2026-12-22, one camera since 2026-12-24). The
  section's layout holds one sea (`SeaScene` in `Sea.tsx`) for the list and every survey, so nothing is ever drawn
  again and no step jumps: a page only says how deep it is (`useDive`, 0 the surface, 1 the sea floor) and the
  camera goes there. The surface is the hero's own sky and Gulf at Bushehr's hour (`HarborView`, shared with
  `HarborHero`), with inked, foamy swells and the café's lenj in front; a long title pushes the horizon down, it never
  runs through the words. On the way down pass a school of sardines,
  two angelfish, a turtle, a whale shark, a jellyfish, an eagle ray and two walls of reef, far ones slower and near
  ones faster (`LIFE`: depth, pace, how far it swims); the end is the sea floor with the humpback over the thanks.
  What passes behind an answer stays behind it: answers are solid paper, and the words carry a little water of
  their own. Drawings: `public/brand/dive`, two widths each, from `design/generated/v2/prompt-dive-{a,b}.txt`;
  they are fetched after the page is quiet, more than half the way ahead. Only transforms and opacity move, what is out of
  sight rests, and under `prefers-reduced-motion` the camera cuts and everything stands still.
  - A step is one movement: the answered question goes up with the water, the next rises from below with its
    answers one after another, the marker slides along the rope. The keys never move. «قبلی» goes back the same
    way, and from the first question up to the surface.
  - The way so far is a rope at the side, a knot for each question, the guest on the lit one; every knot goes to its
    question. A circle on a line is measured, not eyed: line, knots, digits and float share one middle (Lalezar's
    digits stand high, so a digit in a circle is let down 0.085em). The keys are at the thumb: white «بعدی» or «بفرست», navy «رد شو» while an optional question is empty, and
    «قبلی» beside it. On wide screens the question stands beside its answers.
  - Each kind of question has its own instrument (`Answers.tsx`): a feeling is the line of its sea (`MoodWave`: calm
    is nearly flat, lively is steep), a rating is five bubbles that grow, a scale is the white float drawn along a
    rope with its number large above it, choices are `OptionRows` (`several` with a box each), a written answer the
    site's field, a voice the red phone's recorder. A feeling, one choice and a rating move on by
    themselves after the tap; a scale and several choices wait for the key.
  - Everything on the water is the site's own components **in their own look** (Danial, 2026-12-27: a component that is
    recoloured until it no longer looks like the site's does not count as using it). Only words are set for the water
    (`underwater`). What is pressed or read is the site's paper (`onPaper`, `water.ts`): white with an ink rim on an ink
    base, navy once chosen, with the white rim a navy key has on the water. The keys are the hero's pair: navy at the
    surface by day (cream by night), and down in the water white first, navy with a white rim second. The sea is a
    painting with its own hour, so all of these are the same in the dark theme.
  - «نظر بده» (`/surveys`) is the same surface: each open survey a paper `Card` with its navy «شروع» and its size («۷ پرسش • حدود ۱ دقیقه»,
    `askTime.ts`), the other ways under it. A closed survey says so on the same shore.
- **«بازی‌های آبی»** (`/games`): the door is a cream ticket with a stub (the code field is the
  voices search field); the guest picks a name and one of the menu's drinks as their face; the
  hall lists who is here as `lift-card`s («آزاد» / «در بازی») over a shelf of games (the ones not
  ready yet dashed, «به‌زودی»). An invite rises as a signboard at the thumb with a line that
  empties as it waits. The دوز board is the café's signboard: dashed painted lines, navy crosses
  and red rings stamped in, a saffron brush stroke through the winning three. In the counter,
  the room «بلیت بازی» is a ticket booth: a navy machine that prints one stubbed ticket per
  person, shown large for scanning, with an «اسکن شد» stamp.
- **The staff space's first page («خانه»)**: no doors or keys any more, plain sections. Quiet
  night surfaces with a hairline edge; each section is known by its mark (its glyph in its ink
  lifted for the dark, `INK_LIGHT`, on a soft tile of that ink) and its live number in Lalezar,
  and its ink glows faintly from the mark's corner. Aimed at, a card lifts and its edge takes its
  ink; a section with someone waiting is edged in red with «منتظر تو». Sections not built yet are a
  quiet dashed line, not cards. The frame lives in the layout and stays while pages change; a
  page on its way shows its outline (`loading.tsx`), and a pressed link simply takes the light.
  Getting anywhere: on phones a slim top bar (the café's «آبی» mark goes home, your photo or
  initial is «من»; it steps aside while you scroll down) and one «بخش‌ها» key at the thumb
  (phones only): a rounded night tile (`--night`, as the side panel) with a hairline rim and sky
  squares (never the site's cream `.btn`). It raises the side panel itself as a sheet: the same
  night, quiet group names and flat rows (a 30px tinted mark, the name, a red count), two rows
  abreast, the room you are in lit by the panel's sky edge, a small night tile to close. On
  laptops the side panel lists every section by group, with no scrollbar (its edges fade and small
  arrows say there is more above or below); the current section wears a thin sky light, a small window at the foot
  shows the sky over the sea at this hour, and the panel folds to a strip of marks (names float
  beside them; the hour stays under the sky window), remembered per device. Everyone may put up
  their own photo and write their own name from «من» (photos: the `staff-photos` collection, seen
  only by staff; stored as a 1080px square with a 160px face). All read one list: `modules/counter/roomList.ts`.
- **A colleague's profile and their photo, large** (`modules/counter/people/`): every face or name
  of a colleague in a room (task cards and «انجام داد», the recipients' status, the ranking's faces,
  «از …» in «برای تو» and on cards, the composer's recipient preview, the staff board's set-aside
  list, the heads of someone's «برنامه» and «کارکرد») is a `PersonButton` that opens one profile
  sheet, mounted once in the frame (`PersonHost`): a night sheet whose top is the person's tag (the
  face at 112px on a ring of their tag's colour with a cream lens on its edge, the name in
  Vazirmatn 900, the title), then «من»'s night boxes: three cells of task points in Lalezar saffron
  for whoever holds «کارها» (and for oneself), the sections they open as tinted chips with one
  night key to «کارکنان» for the key keeper. What the page knew shows at once, the rest waits in
  the skeleton. A name inside a line of words is only faintly underlined (its touch is 44px); a
  face alone gets a sky ring when aimed at. Where a whole row is a key of its own (the ranking
  filters the board), the face stands beside it as its own key, never nested. Tapping the photo
  (in the profile, on «من», on the staff board's person sheet) opens `PhotoZoom`: the whole screen
  drawn down to the deep night, the photo in a rounded square at the screen's fit, the small face
  standing in until the large one arrives; two fingers pinch around where they are, one finger
  moves it while close, a double tap or click goes to 250% at that spot and back, the wheel and
  the − / + keys step (1–500%), and the percentage between them goes back to the whole photo.
  The keys are 44px night tiles in a navy bar at the thumb; the name and × sit at the top. The ×,
  Esc or a tap on the dark around the photo puts it away. Reduced motion: zooming jumps.
- **The head of every staff page** (`RoomHead`, the staff board «کارکنان و دسترسی‌ها» too): one
  slim row in the side panel's language, a hairline under it. On phones and tablets a small
  night tile with a chevron leads home (on a laptop the side panel's «خانه» does, so it is gone);
  then the section's mark on a 40px tile of its ink, its name in Vazirmatn (about 1.2rem, 800,
  no display face) and one quiet line under it, at most two lines; the room's own keys sit at
  the end. No big titles: the room's own world starts right under it.
- **«کارها و یادداشت‌ها» and «برای تو»**: the room opens on the task board. The composer is a
  night sheet with a persistent send key and keyboard-accessible choice groups. Before sending,
  the recipient preview shows the exact people in the assignment. Shift targeting and the board
  filter read the real work segments for the selected Tehran day. Both rooms link to that day in
  the other room. The composer asks for review when the schedule changes before sending.
  Recipient progress, advanced
  filters and ranking open when needed. The board wraps long titles and keeps controls at least
  44px wide. Employees can read or select a card's text and use a separate button to respond.
  «کار داوطلبانه» uses a team icon and describes who completed the work after the server confirms
  the first completion for the group. An individual completion leaves an undo action
  and returns focus to the completion key when reopened. Optional task deadlines use the Jalali
  calendar and a Tehran clock. Both sort choices stay visible in the filter panel with a clear
  selected state. The optional description keeps its label and hint above the writing area.
  «ویرایش» reopens the same night sheet as the composer, every field filled in, its key «ذخیره
  تغییرات»; what can no longer change (mode and repeat after a completed round) stays visible but
  disabled with one quiet line saying why. «حذف کامل» is the last item of the card menu, set apart
  by a hairline in the lifted red, and asks on a night sheet with «نگه داشتن» beside the red-ringed
  «حذف برای همیشه». «جدول امتیازها» (the brass trophy key on the day row) opens a sheet with a
  two-way segment (ماه جاری / همه زمان‌ها) and the role chips of the board's filters; ranks are
  counted again inside the chosen role. «یادداشت برای همکار» (`/counter/notes`,
  `rooms/notes/NotesRoom.tsx`) is its own room in the side panel and the home's «بخش‌ها», for every
  member without «کارها» (saffron mark: a ruled sheet with a pen). Its page opens like
  «کارها و یادداشت‌ها»: the panel bar with the cream «+ یادداشت تازه» key (full width on a phone)
  that opens the same composer, note-only, and below it the notes you sent in the rows of «برای تو»
  (read count, «پس گرفتن»). Open staff tasks put
  overdue and approaching deadlines first. Red is reserved for lateness and for deleting for good.
- **«نظرسنجی‌ها»** (`rooms/surveys/SurveyDesk.tsx`): laid out like «امروز», with nothing of its own
  but the counter's: a side that stays put (the search field, four status keys with counts, the list
  as the side panel's rows with a status dot in the runner's teal, the count of answers and this
  week's) and beside it the survey in hand: its name, the one cream key «ویرایش پرسش‌ها»,
  the status as a three-way track, the QR on white with the short link and night keys (`.cBtn`),
  three quiet cells, then one card per question (bars in sky, the leading answer in saffron;
  ratings as an average and columns; written answers as night notes). On phones the list is the
  page and a survey opens over it. Writing a survey («ویرایش پرسش‌ها», «نظرسنجی تازه»,
  `surveys/Composer.tsx`) is one night room over the page, never a long form: a bar that never
  scrolls (close, the state of the changes, the one cream «ذخیره»), the survey's outline (its opening,
  every question as a side-panel row, «+ پرسش تازه», its ending and rules) beside the one part in
  hand, and beside its fields what the guest will see, a patch of the survey's sea (`Sea.tsx`, `Answers`). What is missing is marked on the outline and said under its field; closing with
  changes asks first; a removed question comes back with «برگردون». On phones the outline is the
  screen and a part opens over it.
- **«میزها و QR»** (`rooms/tables/TableRoom.tsx`): laid out like «نظرسنجی‌ها», with nothing of
  its own but the counter's: a side that stays put (a night field that makes a table, with a cream
  + key; four state keys with counts; the tables as the side panel's rows with a dot: teal while the
  QR counts, a hollow ring while it is off, a struck ring once blocked; today's scans) and beside it
  the table in hand: its name, the one cream key «چاپ کارت», the card itself on the café's paper
  as it stands on the table (its code fades while it is off) beside the menu room's lever in the
  runner's teal and the card's address, night keys (`.cBtn`), three quiet cells. Blocking for good is
  its own night box at the foot, red only in its key, and asks for the table's name typed. Cards print
  one per A6 page, portalled into `<body>`. On phones the list is the page and a table opens over it.
- **«مهر فاکتور»** (`rooms/points/PointsRoom.tsx`; the room was «امتیاز» until 2026-12-23): laid out like «امروز». The side that stays put is
  the day's receipts on a brass spike (one rod through a punched hole in every night box, its point
  on top, its foot below; an undone receipt stays, struck through). Beside it the desk: one big
  night field for the card's eight digits with a camera key; once found, the guest's face and name set large to check against the person, and the member's real card
  (`members/components/CardFront`), name, number, rank, the day's stamps as dots, the bill and its
  points live (the points are called «صدف», Danial's choice 2026-12-16), the one cream key «مهر فاکتور». The sum has the keyboard the moment a card is found, with a small field for the number printed
  on the bill beside it; a bill that already has its stamp is refused in one line. What «دفتر مهمان‌ها» left for the till (the one line, the
  labels) stands under the name, and a key opens the guest's file. A rank's gift waiting for this
  card is a cream paper tag with a saffron edge and one key «دادمش»; the rank's perks are a short list under the name. A rubber stamp
  comes down on the card, then the desk clears for the next guest. Two underlined keys under the desk, only for the «تنظیمات» key:
  «هدیه و اصلاح دستی» (`ManualSheet.tsx`), a night sheet like the manager's ledger book: find a card by its code or membership
  number, هدیه or اصلاح (اضافه کن / کم کن) as chips, the count set large, one required line for the guest, and under it the
  latest manual lines on a ruled page with a saffron margin rule, each with «برگردون»; and «قواعد کارت آبی», a night sheet that
  also holds each league's gift and up to four perks (empty shows nothing to anyone), the keep line (a percent of the entry line),
  and «مهمان این را می‌خواند»: the guest's five rule sentences, live from the numbers being typed, in a dashed box. The tiers are called
  «لیگ» everywhere a person reads them (Danial's choice 2026-12-17); their names stay موج، مد، توفان، عمق، نهنگ.
- **«دفتر مهمان‌ها»** (`rooms/guests/`, 2026-12-23): the café's book of its card holders, and the one idea in it is **the beat** («ضرب آمدن»,
  `ui/Rhythm`): a bar for each week someone came, a dot for each they did not, so a regular, a gap and a guest who went quiet are read without a
  number. On top (`PulseBoard`) four `Kpi` tiles of the last 30 days against the 30 before, and twelve weeks as bars, saffron for a first
  visit and light blue for a return, one week in hand at a time. Then the list (`GuestBook`): a search that also takes a full phone number or a card's
  code, four `Dropdown` keys, the states as chips with counts, and rows with the face, the name, the state, the league, the beat, the last visit
  and the money. On a phone each row is a card of three lines, never a table that scrolls sideways. A state is a small shape and a word
  (`marks.tsx`), never colour alone. A guest's file (`GuestFile`) holds the real card and what the café writes (the line for the till, labels) in
  the side, and beside it the numbers, 26 weeks of the beat with one sentence said from it («بیشتر پنجشنبه‌ها، حدود ساعت ۱۹ تا ۲۱ می‌آید.»), the
  league, and one history by month: bills, gifts, voices, games, surveys, table calls and notes. The phone number is masked everywhere.
- **The quick sign-in** (`members/components/SignInSheet.tsx`, 2026-12-22): the site's own window over the page the guest is on, short enough to
  share a phone's screen with the keyboard. An icon disc, a title in the words of what they pressed («برای گذاشتن صدا، وارد شو»), one line, one
  field that already has the keyboard, one key; the same head carries the code and, for a new guest, «اسمت چیه؟». No card art, no steps, no
  leagues here: those wait on «کارت من». When it goes, the thing they pressed carries on; only the microphone waits for one more tap
  («سارا، حالا گوشی را بردار»).
- **«کارت من»** (`members/components/ProfileHome.tsx`, `/me`; the plan in `docs/profiles-plan-fa.md` §۸, redesigned 2026-12-18): the site's own
  light page (`--paper`, white lists with a 1.5px `--rule`, the site's `.btn`, `.searchfield`, `.check`, `.notice`); only the card itself is dark,
  because it is an object lying on the page. **One page, no tabs**, and only what the guest needs now. On top (`Hero`): the league's card with
  the guest's face on it (`CardFront`). The five cards (since 2026-12-19, Danial's choice «تیتانیوم»; prompt
  `design/generated/v2/prompt-member-card-prem-a.txt`; since 2026-12-23 the emblem is very large and runs off the card, redrawn as clean
  vector line art by GPT Image (prompt `design/generated/v2/prompt-member-card-prem-c.txt`, art in `/brand/cards/v6/`)) are anodised brushed titanium, each league in its
  own colour with one emblem etched to the raw metal in one even fine line: موج siniz teal (a صدف shell), مد cobalt (a crescent moon), توفان
  brick (a lenj), عمق night navy (a tail), نهنگ black (a whale of stars). Three corners hold the rest: the rank's name top right in Lalezar,
  the café's mark top left (`Logo`, made silver), and the holder low on the right, their face in a thin metal ring beside their name
  (Vazirmatn 800) and number, on the right third the art leaves empty. The words are struck in the same
  bright metal (`--etch`, a band of light across each letter), with a 1px rim of light; `--plate` per `data-rank` holds the colour while the art
  loads. Never flat, poster or cartoon art here: premium and quiet. Under it the صدف of the window big in Lalezar, one muted line saying those are what the league counts, a
  strip of sea (`Waterline.tsx`: a pale sine wave, the sailed part in `--abi-600`, a lenj with a saffron sail moving from this league at the start
  to the next at the end; a progressbar for screen readers), one sentence («۱۸۰ صدف تا لیگ توفان») and one key, «نشان دادن کد به صندوق», which opens
  the menu's sheet with a large QR and the eight digits four and four (Wake Lock while it shows; a saffron pill when a gift waits). The stamp's
  moment: the page asks `/members/pulse` every few seconds; the counter's rubber stamp comes down on the card, «مهر خورد» with the points counting
  up replaces the sentence, the lenj sails on, then calm. A new league is a sheet where the old card turns into the new one, with a 9:16 story
  picture; a step down is one kind line. Under the card (`CardHome.tsx`), in this order and only when there is something: each gift waiting at
  the till as a paper note with saffron tape, the next league's missions (round ticks, one key each; no percent, no «به‌زودی», no reward the
  manager hasn't written), this league's perks (saffron dots), «آخرین مهر», then **«صدف و لیگت چطور پایین می‌آیند»** (`Down`, facts from
  `downOf` in `ranks.ts`): one white box in two parts, «صدف‌ها» (the big number is a window; the day the oldest صدف leave it) and «لیگ» (it never
  drops mid-month; the 1st checks two things, the window against the league's line and a stamp in the `absenceDays` before it, as two round ticks
  with this card's own numbers; one is enough, both failing drops one league), ending on a tinted verdict. When the 1st would drop the card the
  box moves to the top with a red rule and the verdict names the days a stamp still counts. A small «چطور کم می‌شود؟» under the big number
  scrolls to it. Last, one list of four rows: «پنج لیگ آبی» (five bars, the guest's own in saffron), «دفتر کارت», «تنظیمات کارت», and «تنظیمات سایت» (the site's look, apart from the card).
  A new card gets three plain lines on how it works instead of the last stamp. **«پنج لیگ آبی»** (`Leagues.tsx`, words from `members/club.ts`) is
  a sheet: three number tiles first (toman per صدف, the window's days, the days one stamp keeps a league), then the five leagues as rows with
  the whole card (its emblem is large enough to read this small; a league not reached keeps the full art and wears a small lock, never a fade: dark metal under a veil reads as nothing), the name in Lalezar, two small facts «ورود» and «ماندن» (label over value), «اینجایی» on a saffron pill and «… صدف مانده» on an
  outlined pill for the leagues ahead, gifts in brass and perks under a dashed rule; then «قاعده‌ها» (Lalezar title, one muted line), five short
  sentences with the manager's numbers on a pale blue panel. Its × is the menu's own close key (`CloseKey` in `menu/components/popFold.tsx`, the one on an item's sheet: a solid navy round key), never a copy; like the menu's sheets, a profile sheet focuses itself when it opens, so the × never sits in its lifted focus look before the mouse reaches it. The sign-in page opens the same sheet from a key beside the sign-in sheet (see below). **«دفتر کارت»** (`CardBook.tsx`) is a sheet:
  the stamps by Jalali month a page at a time, then voices, games and league changes; each thing once. Settings are a page of their own in
  place of the card's and hold only the card's own things. Their head is the site's outlined key «برگشت به کارت» (arrow in a
  tinted disc, pointing right), a large Lalezar title and one muted line; then three boxes, each with an icon disc, its title and one line on
  what it is for: «روی کارت», «کد کارت» (with the
  printed card and a new code) and «حساب» (the guest's own number in full, sign out, SMS news, deleting); the site's look is in «تنظیمات سایت», not here. Every action on the card's pages is a site key (`.btn`, small ghost for the quiet ones: «کد تازه بساز», «عکس را بردار», «کد نرسید؟ دوباره بفرست»; «پاک کردن حساب» the same in red ink), never underlined text; only a way to another page is a link. They save at once with
  «برگردون»: the name in place, the face from the café's twelve
  characters (`/brand/avatars/*.svg`: flat, thick-lined, dark lacquer circles, palette only; generated by
  `design/generated/v2/avatars/build.cjs`; breath and blink, a special move on the profile and the picker, nothing out of view or with reduced
  motion), or a photo through a round crop. From 1024px the card and its key stay in a held column at the start, the rest beside it. Signing
  in is one small sheet with its three steps named on a short rail (شماره، کد، اسم); beside it (under it on a phone, side by side
  from 960px) three plain lines on what a card gives on the first step, and on every step two keys styled as the card's own list: «پنج لیگ آبی»
  and «تنظیمات سایت». What does not exist yet shows no sample data.
- **«صفحه اول»** (`rooms/home/ShopWindow.tsx`, `PageMap.tsx`): laid out like «امروز», with nothing
  of its own but the counter's. The side that stays put is «نقشه صفحه»: the homepage from top to
  bottom as the side panel's navy rows (its place on a small tile, the section's name, who fills it as
  a tag: brass «دستی», sky «خودکار», a hairline for another room, a few words of what is in it,
  a saffron dot while a change waits), each row taking you to its pane and lit (the sky edge) while
  that pane is in view, two 36px night keys beside it to move it one place (the harbour is pinned on
  top; a move glides with view transitions and says where the section now is, with «برگردون»).
  Under the map, in navy, how many changes wait and the one cream «بچین» tile beside «دیدن صفحه
  اول» (⌘S keeps too; «کنار گذاشتن تغییرها» drops them, with undo). Beside it every section of the
  page in its order as «من»'s night box, edited in place with the night fields and a count per field
  (saffron near the limit): the harbour as guests meet it (the words in the sky, the café drawing,
  the chalkboard only while it has a line), the four plates and the seasonal cards in their own
  prints, the wall's drawing beside its words, three stories, the survey as pills; the sections
  filled in their own rooms are one slim box with a key to that room. Plates and stories open one
  night popup of rows with a search; a pick already elsewhere trades places. On phones the map
  folds to a strip of pills that jump (it opens with «ترتیب بخش‌ها» to move) and the keys sit in a
  navy bar at the thumb.
- **Lists under held bars**: the bars, finders, boards and side menus that stay put keep the
  navy of the side panel; the cards a room lists (categories of items, records) wear «من»'s boxes
  (`--c-item`, `--c-item-edge` in `counter.module.css`: the night with a faint light from above
  and a white hairline), so they sit beneath the bars and a list passing under one never reads as
  part of it. Every content box in every room (lists, cards, tallies, empty states) and every
  popup (the staff board's person sheet, the shop window's picker) wears that same night box;
  only navigation (the side panel, a room's own side menu, finders, filters, boards) keeps the
  navy. No drop shadows.
- **The way in and «من»**: the sign-in is one night card (the café's mark, a greeting beside a
  small sky window, two fields and the cream `.btn` at its everyday size). Fields on night cards
  are `NightField`, drawn like the site's search fields (the shelf of «صداها», the menu): a white
  pill with a 2px ink rim on a hard base, a mark at its start, small round keys inside (the eye,
  ✓/×), a sky halo when pressed. The password eye has a 44×44px target beside the input,
  with a gap between tapping and typing. A missing or wrong field is outlined red and said in one
  line under it (and focused); an answer about the whole try is a notice above the fields with a
  title and what to do next; Caps Lock gets an amber heads-up. «من» speaks the side panel's language
  and is built for use, not show (compact night boxes of flat rows: a 34px tinted mark, its words,
  one key; quiet group names): a strip with me (64px photo with its camera and ×, the photo itself opening large, name, title);
  «حساب من» (name with «ویرایش» in place, username with a quiet «فقط با مدیر کافه» tag, the
  password folded until «عوض کردن», whose rules tick as you type, and a red last row «خروج از این
  دستگاه» that first asks in a small night card: «بمون» focused, a solid red «خروج»);
  «دسترسی‌های من», every section by group with what it is for in one line, each row opening it.
  On a wide screen me and my account are a sticky start column and the access list sits beside
  it, two rows abreast. «من» uses the counter's own keys and fields, never the guests' `.btn` or
  white pill: `.cBtn` is a flat 44px night tile with a hairline rim (`data-tone="red"` tints it,
  `data-solid` fills it, brass for the final «ثبت», cream for the one key that keeps a change beside other tiles, as the «صداها» deck's «ثبت» and «ذخیره»), and its fields are dark tiles whose
  hairline lights sky when pressed.
- **«کارت خالی», the menu room's item** (`rooms/menu/BlankCard`, `ItemPanel`): an item is not a form
  about a card, it is written on the card. One paper sheet on the night wall, framed in its
  category's own skin, with the drawing's well, the name in the menu's display hand and lines to
  write on instead of boxes; the price under a dashed rule like a bill's. Everything else is quiet
  night beside it: five folds (`ui/Fold`), each saying what it holds now, so nothing that is optional
  asks to be filled in. A new item needs only its name (name, Enter, price, Enter), and what stops a
  save is said where it is, never by a dead key. Once added, its card lands on the menu as guests
  see it, with the ways on and «برگردون». An item already on the menu opens on the same card.
- **Moving between pages** (it must feel like an app: no full reloads, no loading screens):
  every public page is built ahead (static or ISR; the journal's later pages are
  `/journal/page/2`, never `?page=`) and its links are prefetched, so a press shows the next
  page at once and the old page stays until then. The only sign of travel on the site is the
  header's whale, which swims to the pressed section immediately. In «پشت پیشخوان» (rooms are
  read live) the pressed door answers instead: its key turns on its shaft until the room is in
  (`ui/Pending`, also on the side nav and the back link). No page-wide loaders, no progress
  bars. Internal links are always `next/link`, never a bare `<a>`. Dev mode (`npm run dev`)
  compiles pages on demand and is never the place to judge speed: use `npm run preview`.

### دفتر برنامه شیفت‌ها

تقویم شیفت‌ها در پوسته شب پیشخوان برنامه یک روز را نشان می‌دهد. مدیر تاریخ را با روز قبل، روز بعد، امروز یا تاریخ‌گزین عوض می‌کند. در تقویم تیم هر همکار یک ردیف افقی دارد. محور ساعت از ۰۰:۰۰ در راست تا ۲۴:۰۰ در چپ است و نام همکاران هنگام پیمایش افقی ثابت می‌ماند. دکمه‌های برنامه‌ریزی بالای جدول‌اند و «امروز» در جایی ثابت کنار تاریخ قرار دارد. فرم شیفت زمان و انتخاب همکار را جدا نشان می‌دهد. انتخاب روز آغاز یا پایان در یک تاریخ‌گزین کوچک باز می‌شود و اندازه فرم شیفت ثابت می‌ماند. همکاران در ردیف‌های هم‌اندازه با برچسب وضعیت می‌آیند. شیفت آبی و عدم حضور زعفرانی هاشورخورده است. با لمس هر نوار، کارت کوچک جزئیات در بالای همان نوار باز می‌شود. اگر بالای نوار جا نباشد کارت زیر آن قرار می‌گیرد. ساعت، همکار و کارهای در دسترس از همان کارت دیده می‌شوند. لمس فضای خالی یا کشیدن بین دو ساعت پیش‌نویس می‌سازد. جابه‌جایی شیفت هم تا تأیید در فرم پیش‌نویس است.

باز کردن کارت جزئیات از روی نوارِ قابل مشاهده، موقعیت پیمایش جدول را حفظ می‌کند. اگر نوار فعال پشت ستون نام یا بیرون بخش قابل مشاهده باشد، با Enter یا Space ابتدا همان نوار به دید می‌آید و کارت به آن متصل می‌شود. در دستگاه لمسی، اگر پیمایش قبلی ادامه داشته باشد، کارت بعد از ثابت شدن نوار در دید باز می‌شود. هنگام پیمایش، کارت به بخش قابل مشاهده نوار متصل می‌ماند و وقتی نوار کاملاً از دید خارج شود، بسته می‌شود.

وقتی محور ۲۴ ساعت در عرض جدول جا نمی‌گیرد، «رفتن به ساعت» در سرستون ثابت کنار محور زمان می‌آید. انتخاب ساعت، همان ساعت را در جدول به دید می‌آورد و پس از بسته شدن انتخابگر، تمرکز به دکمه برمی‌گردد.

نام همکار و شمار بازه‌ها در ستون ثابت، فهرست همان ردیف را باز می‌کنند. شیفت و عدم حضور، زمان و تداخل هر بازه در یک ردیف با هدف لمسی دست‌کم ۴۴ پیکسل می‌آید. بازه‌های کوتاه روی محور به اندازه مدت واقعی‌شان می‌مانند و بازه‌هایی که فقط در انتها و آغاز به هم می‌رسند جدا قابل انتخاب‌اند. فهرست روز برای شیفت شبانه فقط سهم همان روز را همراه با نشانه ادامه نشان می‌دهد. جزئیات و فرم زمان کامل شیفت را نشان می‌دهند.

روی نوار چند بازه هم‌پوشان، کارت ابتدا نوع و ساعت هر بازه را نشان می‌دهد. انتخاب هر ردیف، جزئیات و کارهای مجاز همان بازه را در همان کارت باز می‌کند. با «همه بازه‌ها»، فهرست و تمرکز صفحه‌کلید به ردیف قبلی برمی‌گردند.

در ویرایش شیفت، «همکار شیفت» بالای زمان قرار دارد. انتخاب‌گر نام و وضعیت همکارها را برای همه پاره‌های همان شیفت نشان می‌دهد. بعد از انتخاب همکار، پیش‌نویس نام همکار قبلی و تازه را کنار هم می‌آورد. هم‌پوشانی با شیفت دیگر دکمه انتقال را می‌بندد و عدم حضور به فرم تصمیم موجود وصل می‌شود. پس از انتقال، «برگردون» همان جابه‌جایی را برمی‌گرداند. اگر جابه‌جایی شیفت را از روز یا فیلتر فعلی بیرون ببرد، «دیدن شیفت منتقل‌شده» تقویم همکار تازه را نزدیک زمان شیفت باز می‌کند.

«تکرار شیفت» از فرم افزودن باز می‌شود و زمان و همکاران شیفت را نشان می‌دهد. ثبت، تکرار و لغو در نوار ثابت پایین فرم شیفت می‌مانند. الگو و تاریخ پایان پیش از نمایش روزها تنظیم می‌شوند. پیش‌نمایش تمام تاریخ‌های الگو را دارد و کنار نام هر همکار در هر تاریخ، انتخاب یا دلیل تداخل دیده می‌شود. شیفت یا عدم حضور قبلی فقط انتخاب همان همکار در همان روز را می‌بندد. شمارنده و دکمه ثبت، تعداد شیفت‌های انتخاب‌شده را نشان می‌دهند. اگر انتخابی در زمان ثبت دچار تداخل شود، پیش‌نمایش کامل به‌روز می‌شود تا مدیر تاریخ‌ها را دوباره بررسی و ثبت کند. انتخاب‌های معتبر حفظ می‌شوند و شیفت‌های تازه آزاد فقط با انتخاب مدیر وارد ثبت می‌شوند.

نوار شیفت تکرارشونده در کارت جزئیات میان «ویرایش همین شیفت» و «مدیریت تکرار» تمایز دارد. مدیریت تکرار، محدوده همکارها و تاریخ شروع تغییر را نشان می‌دهد. در پیش‌نمایش، هر نوبت با تاریخ، نام همکار، تیک انتخاب و ساعت فعلی می‌آید. برای جابه‌جایی، ساعت جدید کنار نوبت انتخاب‌شده دیده می‌شود. با تغییر انتخاب‌ها، «بررسی انتخاب‌ها» تداخل ساعت پیشنهادی را با همه شیفت‌هایی که در جای خود می‌مانند، از جمله نوبت‌های شبانه انتخاب‌نشده، دوباره بررسی می‌کند. تأیید جابه‌جایی یا لغو روی نوبت‌های انتخاب‌شده اعمال می‌شود و «برگردون» فقط تغییرات همان ثبت را برمی‌گرداند. نوبت‌های شروع‌شده و موارد جداگانه ویرایش‌شده در شمارش جداگانه دیده می‌شوند. فرم عدم حضور مستقل است و «بازه ساعتی» و «تمام روز» را با خلاصه تاریخ و دلیل نشان می‌دهد. دکمه ثبت در پایین ثابت می‌ماند.

لینک‌های قدیمی هم همان تقویم افقی روز را با تاریخ و همکار انتخاب‌شده باز می‌کنند. هنگام حرکت نوار با صفحه‌کلید، کادر بازه پیشنهادی در همان ردیف و ساعت دقیق آن بالای جدول دیده می‌شود. Enter تغییر را به فرم تأیید می‌برد و Escape جابه‌جایی پیشنهادی را کنار می‌گذارد. در نمای یک همکار، جمع ساعت‌های برنامه‌ریزی‌شده همان روز کنار نامش دیده می‌شود.

در تغییر روز، پیام بارگذاری روی جدول کم‌رنگ تاریخ مقصد را اعلام می‌کند. ردیف‌ها و کنترل‌های وابسته به تاریخ پس از نمایش برنامه آن روز دوباره در دسترس‌اند. پس از انتخاب تاریخ، تمرکز به تاریخ‌گزین برمی‌گردد و پیوند کارها تاریخ همان برنامه را دنبال می‌کند.

در «شیفت‌ها»، «تقویم شیفت‌ها» و «هفته و ماه من» زیر سربرگ مشترک‌اند. «ورود و خروج» اتاق خودش را دارد (نشان سنجاق مکان با تیک، رنگ نخل) و «ثبت ورود و خروج» و «کارکرد ماه» زیر سربرگ آن‌اند. «هفته و ماه من» چیدمان «کارکرد ماه» را دارد و جز روزها چیزی از خودش ندارد: زبانه‌های «هفته» و «ماه» بالای کارت، پیکان‌ها، «امروز» و انتخاب همکار در نوار سر کارت، عنوان «برنامه من» (یا نام همکار) و برگ جمع ساعت، شیفت، روز کاری و عدم حضور. هفته هفت ردیف به شکل ردیف‌های «کارکرد تیم» است، زیر یک خط‌کش ساعت از ۰ در راست تا ۲۴ در چپ، و هر روز ساعت‌هایش را روی نوار ۲۴ ساعته «جزر و مد» دارد؛ روز بی‌شیفت کوتاه‌تر و با لبه خط‌چین است. ماه جدول هفت‌ستونه با خانه‌های هم‌قد و تراشه ساعت شیفت‌هاست. کارت حضور نام حساب، وضعیت و یک کار اصلی دارد. با توجه به آخرین ثبت، فقط یک کلید بزرگ «ثبت ورود» یا «ثبت خروج» می‌آید؛ کدی در کار نیست و فقط مکان گوشی تعیین می‌کند. تأیید ثبت با ساعت ثبت‌شده کنار فرم می‌ماند. در رسید، ورود و خروج روبه‌روی هم‌اند. ساعت درشت و یکپارچه در سطر اول، تاریخ شمسی همان ثبت در سطر دوم و نتیجه مکان یا توضیح اصلاح مدیر زیر آن می‌آید. در نوبت شبانه، تاریخ هر ستون مستقل است. «ثبت اولیه» هم همین چیدمان را دارد و نوبت‌های باز، در انتظار، باطل و تأییدشده با متن مشخص‌اند.

بعد از ثبت ورود تازه برای خروج فراموش‌شده، پیام کنار فرم هم ساعت ورود تازه را نشان می‌دهد و هم فرستاده‌شدن نوبت قبلی برای بررسی را اعلام می‌کند. «دیدن رسید قبلی» همان رسید را در روز و ماه مربوط باز می‌کند و تمرکز به آن می‌رسد. هنگام بازگشت به صفحه، آخرین نوبت روزهای گذشته که هنوز بررسی نشده است در کارت «پیگیری نوبت قبلی» دیده می‌شود. کارت «رسیدهای امروز» فقط ورود و خروج‌های همان روز را نشان می‌دهد.

اگر تاریخ یک رسید بعداً اصلاح شود، پیوند قبلی برای صاحب رسید و مدیر همان رسید را در روز مربوط باز می‌کند. پس از ثبت تصمیم، تأیید و پیوند روز رسید در گزارش فعلی به مدیر نشان داده می‌شوند تا خودش زمان رفتن به گزارش روز جدید را انتخاب کند.

در فرم بررسی خروج جاافتاده، «همان روز» و «روز بعد» کنار ساعت خروج در دسترس‌اند. اگر ساعت خروج از ساعت ورود زودتر باشد، فرم پیش از انتخاب مستقیم روز «روز بعد» را پیشنهاد می‌دهد. پیش‌نمایش تاریخ شمسی ورود و خروج و مدت نوبت در خود فرم دیده می‌شود. رسید کنار هر زمان اصلاح‌شده برچسب «ساعت اصلاح‌شده توسط مدیر» و برای خروج جاافتاده برچسب «خروج ثبت‌شده توسط مدیر» دارد. ساعت و نتیجه بررسی مکانِ ثبت اولیه کنار هم در «ثبت اولیه» زیر «سابقه بررسی مدیر» دیده می‌شوند.

کارکرد ماه از سطوح و رنگ‌های اتاق «آمار» استفاده می‌کند. برگ اول جمع ساعت‌های تأییدشده و ساعت کاری مورد انتظار را کنار هم می‌گذارد. اگر بازه، موظفی یا رسیدهای لازم کامل نباشند، مانده ماه با تاریخ و برچسب موقت مشخص می‌شود. فهرست روزها زیر برگ کارکرد است. باز کردن هر روز ساعت شیفت، رسیدها و سابقه تصمیم را نشان می‌دهد. اختلاف امروز و روزهای متاثر از نوبت‌های کامل‌نشده یا منتظر بررسی، برچسب «اختلاف موقت» دارد. جمع اختلاف روزها در همین وضعیت یادداشت کوتاهی درباره امکان تغییر پس از پایان روز یا تکمیل نوبت‌ها دارد. جمع اضافه‌کاری، کسری و فیلترهای تأخیر و خروج زودتر کنار فهرست روزها باز می‌شوند. کارکرد تیم و نوبت‌های نیازمند بررسی از پیوندهای بالای گزارش در دسترس‌اند.

مانده ماه و جمع کسری و اضافه‌کاری فقط از روزهایی محاسبه می‌شوند که موظفی آن‌ها معلوم است. کل کار تأییدشده در جمع کارکرد دیده می‌شود. مقدار کارِ روزهایی با موظفی نامشخص در گزارش فردی و کارکرد تیم جدا مشخص است.

در جزئیات روز، اگر فقط بخشی از پاره شیفت با حضور تأییدشده پوشش داده شده باشد، مدت حضور کنار مدت کامل پاره دیده می‌شود. وقتی رسید چند شیفت جداگانه را پوشش می‌دهد و پاره مربوط به ساعت ورود یا خروج کامل پوشش داده نشده است، همان پاره پیام نیاز به تطبیق دارد. «نیازمند تطبیق ساعت شیفت» در فیلتر روزها و از بخش اختلاف ساعت‌ها در دسترس است. جمع مقایسه‌های زمانی از ساعت‌هایی به دست می‌آید که می‌توان آنها را به پاره شیفت مربوط نسبت داد.

برای پاره پایان‌یافته‌ای که حضور تأییدشده هم‌زمان ندارد، وضعیت رسید در همان ردیف دیده می‌شود. «رسید هم‌زمان پیدا نشد» نبود رسید هم‌زمان را نشان می‌دهد. رسید هم‌زمان منتظر بررسی، ورود در بازه با خروج ثبت‌نشده و رسید هم‌زمان باطل‌شده هرکدام وضعیت جدا دارند. «تطبیق با ورود قبلی لازم است» برای نوبت بازی است که پیش از پاره آغاز شده و ممکن است به آن مربوط باشد. هرجا رسید مشخصی در دسترس باشد، «دیدن رسید» همان رسید را باز می‌کند، حتی اگر بعد از نیمه‌شب ثبت شده باشد. جمع ساعت کار فقط از رسیدهای تأییدشده به دست می‌آید.

در گزارش فردی ماه، میانبر «بازه بدون رسید هم‌زمان» روزها را با فیلتر «بدون رسید هم‌زمان» نشان می‌دهد. در «کارکرد تیم»، این تعداد وقتی بیشتر از صفر است کنار نام همکار دیده می‌شود.

صف نوبت‌ها وضعیت را بالای انتخابگر محدوده نشان می‌دهد. انتخابگر در یک خط، دامنه صف یا نام همکار و بازه گزارش را مشخص می‌کند. پیوند داخل گزارش فردی صف همان بازه را باز می‌کند و گزینه بازگشت در همان ردیف بخش‌ها قرار دارد. هر کارت صف پیوند «دیدن رسید» دارد و پیوند، روز مربوط را با تمرکز روی همان نوبت باز می‌کند. بازگشت از گزارش فردی یا صف به «کارکرد تیم»، فیلتر فهرست تیم را نگه می‌دارد. پس از ثبت تصمیم در کارکرد ماه یا صف نوبت‌ها، همان صفحه و همکار فعال حفظ می‌شوند و «دیدن رسید در کارکرد روز» کنار پیام ثبت می‌آید. پیوند روز مربوط را باز می‌کند و تمرکز صفحه‌کلید را به همان رسیدِ بررسی‌شده می‌برد، حتی وقتی چند رسید در یک روز هستند. اگر بازه اصلاح‌شده با گزارش فعلی هم‌پوشانی نداشته باشد، پیوند گزارش ماهِ شروع رسید را باز می‌کند. ثبت تنظیم ساعت کاری یا محدوده کافه پیام تأیید ساده دارد. در کارکرد روز، رسید شبانه ساعت‌های کل نوبت و سهم تأییدشده آن روز را کنار هم نشان می‌دهد.

اجازه مکان کارت خودش را دارد: سنجاق مکان با نفس آرام (فقط وقتی حرکت مجاز است)، عنوان «اجازه مکان لازم است» یا «مکان گوشی برای پیشخوان بسته است» و یک کلید «اجازه دسترسی به مکان» یا «درخواست دوباره دسترسی». صفحه هیچ‌وقت خودش نمی‌پرسد؛ درخواست گوشی فقط با زدن کلید می‌آید و گوشی‌ای که قبلاً اجازه داده کارت را نمی‌بیند. اگر گوشی دوباره نپرسد، قدم‌های تنظیمات به‌صورت فهرست شماره‌دار فارسی زیر کلید باز می‌شود.

اگر نشانی صفحه امن نباشد یا مرورگر از مکان‌یابی پشتیبانی نکند، راهنمای باز کردن صفحه با HTTPS در مرورگر اصلی گوشی نمایش داده می‌شود. برنامه و رسیدها در همان صفحه در دسترس‌اند. در خطای مکان‌یابی، فرم راه رفع مشکل را زیر کلید نشان می‌دهد. رد مجوز مکان پس از درخواست، ثبت رسید را متوقف می‌کند.

دفتر درخواست‌ها از کنار تقویم باز می‌شود. وضعیت‌های «جاری و آینده»، «تداخل‌ها»، «ردشده‌ها» و «روزهای گذشته» بالای فهرست می‌آیند. مدیر محدوده «همه همکاران» یا «درخواست‌های من» را انتخاب می‌کند. «تداخل‌های این روز» بازه‌های هم‌زمان همان روز را در یک فهرست باز می‌کند. در صف تداخل فقط پاره‌های شیفتی دیده می‌شوند که هنوز با عدم حضور هم‌زمان‌اند. «دیدن در برنامه» نخستین زمانِ باقی‌مانده از هم‌پوشانی واقعی درخواست و پاره شیفت را به وقت تهران پیدا می‌کند. برای بازه شبانه، این زمان می‌تواند در روز بعد باشد. تقویم همان روز را باز می‌کند و محور ساعت راست‌به‌چپ نزدیک آن زمان قرار می‌گیرد. در نمای مدیر، فیلتر همکار روی صاحب درخواست تنظیم می‌شود. وقتی تداخلی باقی نمانده است، مقصد درخواست جاری امروز و مقصد درخواست آینده یا گذشته روز شروع آن است. فرم بررسی آخرین نسخه پاره را در همان صفحه باز می‌کند و برگشت، فهرست و انتخاب‌های تقویم را حفظ می‌کند.

«تکرار عدم حضور» بازه و دلیل فرم اصلی را همراه می‌برد. پیش‌نمایش کنار هر تاریخ تیک انتخاب، وضعیت عدم حضور قبلی و هم‌زمانی با شیفت را نشان می‌دهد. نوبت‌های قابل ثبت از ابتدا انتخاب شده‌اند و کارمند می‌تواند تیک هر تاریخ را بردارد. شمارنده ثبت و هشدار هم‌زمانی با شیفت بر اساس انتخاب‌هاست. وقتی برنامه تغییر کند، پیش‌نمایش به‌روز می‌شود و تاریخ‌های کنارگذاشته‌شده به انتخاب‌ها برنمی‌گردند. در منوی نوار، «ویرایش همین نوبت» و «مدیریت تکرار عدم حضور» دو محدوده جدا دارند. پیش‌نمایش تغییر گروهی تاریخ شروع و نوبت‌های مشمول را نشان می‌دهد. تغییرهای تکی و نتیجه بررسی مدیر در برنامه و سابقه خود می‌مانند.

فرم بررسی ابتدا بازه درخواست و زمان‌های هم‌پوشان را نشان می‌دهد. اگر بخشی از درخواست باقی بماند، «فقط زمان تداخل» انتخاب اولیه است و «کل درخواست» به‌عنوان انتخاب دیگر دیده می‌شود. اگر شیفت همه درخواست را پوشش دهد، فرم اثر رد کل درخواست را روشن می‌کند. در رسید تصمیم، بازه اصلی درخواست، بازه‌های ردشده و بازه‌های باقی‌مانده در لحظه تصمیم جدا دیده می‌شوند. تاریخ، نام تصمیم‌گیرنده و دلیل هم در همان کارت دیده می‌شوند. همکار نتیجه تصمیم را در تقویم خودش هم می‌بیند. پیام ثبت، دکمه «برگرداندن شیفت» دارد. رسید تصمیم در سابقه درخواست می‌ماند.

در پیشنهاد چیدمان، سربرگ تاریخ و وضعیت همان روز را نشان می‌دهد. پوشش به ترتیب ساعت و زیر عنوان هر نقش می‌آید. هر بازه تعداد لازم، در برنامه و پیشنهادی را کنار وضعیت باقی‌مانده نشان می‌دهد. کمبود نیرو با متن و زعفرانی مشخص می‌شود. نام همکارهای دارای عدم حضور زیر بازه مرتبط و نام همکارهای پیشنهادی در فهرست شیفت‌های پیشنهادی دیده می‌شود. در برنامه امروز، برای پیشنهادی که از ساعت محاسبه پوشش شروع می‌شود، «از زمان ثبت» کنار نام همکار و ساعت پایان می‌آید. ساعت آغاز سایر پیشنهادها در همان ردیف دیده می‌شود. در بخش «نیروی لازم»، نیازهای ثبت‌شده پیش از فرم می‌آیند و همان‌جا قابل ویرایش‌اند.

در اولین نمایش، همه پیشنهادها انتخاب شده‌اند. مدیر می‌تواند هر پیشنهاد را جداگانه انتخاب کند یا تیکش را بردارد. انتخاب همه و پاک کردن انتخاب‌ها هم در دسترس‌اند. شمارنده ثبت، تعداد پیشنهادی و کمبود باقی‌مانده هر بازه با انتخاب‌ها به‌روز می‌شوند. ثبت فقط پیشنهادهای انتخاب‌شده را به تقویم می‌برد و «برگرداندن این ثبت» آخرین گروه ثبت‌شده را برمی‌گرداند. فهرست در همان پنجره به‌روز می‌شود اگر مدیر «به‌روزرسانی پیشنهادها» را بزند، نتیجه عوض شده باشد یا زمان پیشنهادی گذشته باشد. انتخاب پیشنهادهای بدون تغییر حفظ می‌شود و پیشنهادهای تازه یا تغییرکرده بدون تیک می‌آیند تا مدیر دوباره آنها را بررسی کند.

اگر برای نقشِ دارای کمبود همکار تعریف شده باشد، «دیدن بازه در تقویم» همان تقویم روز را در ساعت دقیق بازه و با فیلتر آن نقش باز می‌کند. شیفت‌ها و عدم حضور همکاران آن نقش در تقویم دیده می‌شوند. «افزودن شیفت همین بازه» فرم معمول ثبت دستی را با ساعت آغاز و پایان بازه باز می‌کند. انتخاب همکار از ابتدا خالی است و مدیر از فهرست همکاران همان نقش انتخاب می‌کند. «بازگشت به پیشنهادها» فیلتر قبلی همکار را برمی‌گرداند و پیشنهادها را تازه می‌کند. انتخاب پیشنهادهای بدون تغییر حفظ می‌شود. اگر کسی با آن نقش تعریف نشده باشد، دلیل همان‌جا در ردیف کمبود دیده می‌شود.
