# Components: one of everything

The project rule (Danial, 2026-12-20): **the whole site is component-based.** Every element is
built once, in its own place in `apps/web/src/ui/`, and used everywhere. Nobody builds a second
button, close key, field, sheet or icon. Before you build something, look here; if the component
is almost right, extend it (a variant, a prop) instead of copying it.

`tests/unit/components.test.ts` guards the rule. It fails on:

- an icon pasted as an `<svg viewBox="0 0 24 24">` outside `ui/Icon`;
- a `<dialog>` opened with `showModal()` outside `ui/Sheet`, or any bare `<dialog>` outside `ui/`
  (a popup is `Sheet`, or `Dialog` when it draws its own frame);
- a card face drawn by hand in a module sheet: the night card (`background: var(--c-item)` with
  the `--c-item-edge` line) or the paper card (`--bg-raised` with the `1.5px` rule); use `Card`;
- a one-of-several choice built from native radio inputs (`type="radio"`);
- a hand-written `btn`, `pill`, `field`, `input`, `searchfield`, `check`, `chip`, `notice`,
  `empty`, `toggle`, `kicker` or `staff-…` class in a `className` (only the components write them);
- a raw `<input>`, `<textarea>` or `<select>` outside `ui/Field`;
- a raw `<button>` outside `ui/` (a key is `Button`, a choice is its component, anything else you
  press is `Press`);
- a hand-drawn `role="switch"` (use `Toggle`) or `role="radio"`, `"radiogroup"`, `"tab"`,
  `"tablist"`, `"toolbar"` (use `Segmented`, `ChipRow`, `Swatches`, `ChoiceCards`, `OptionRows`
  or `Toolbar`);
- a Persian digit table written by hand outside `lib/` (use `toLatinDigits`, `toFaDigits`);
- a component's classes defined in a global stylesheet outside its component;
- a local component named like a shared one (`function Field`, `const Button`, `useToast`…);
- a CSS module class that a file reads but nobody defines, or one that nobody reads any more;
- the old counter key class `.cBtn` anywhere;
- a stylesheet with `@layer ui {` that does not start with `@layer reset, ui;`.

Its exception lists are empty since December 2026 and stay that way.

## Layout

```
apps/web/src/ui/<Component>/
  <Component>.tsx        the component (client or server, as it needs)
  <component>.module.css its styles, when they are its own
  <component>.css        global class families (.btn, .field…) the component writes; imported once
                         at the top of styles/global.css so a room can restyle them in context
  index.ts               the public names; import from '@/ui/<Component>'
```

**Cascade layers.** `styles/global.css` starts with `@layer reset, ui;`: the element base (the
reset of `button`, `input`, `p`…) is in `reset`, the shared components' own CSS is in `ui`, and a
room's or page's module CSS is unlayered, so it always wins when it places or recolours a
component. Every sheet that writes `@layer ui { … }` starts with the same `@layer reset, ui;`
line (a sheet that loads before `global.css` would otherwise flip the order). The global class
families (`.btn`, `.pill`, `.field`…) are unlayered; a room that must beat one uses a selector
like `.mine:global(.pill--tile)`. A component recolours through custom properties
(`--btn-bg`, `--pill-ink`, `--kicker-ink`, `--swatch-ring`, `--choice`…), never by copying it.

Shared helpers that are not UI live in `lib/` (`lib/persian.ts`: `toFaDigits`, `toLatinDigits`,
`faNum`, `faMoney`; `lib/clock.ts`: `parseClock`).
A domain's own drawing or part stays in its module (`modules/menu/components/CupArt.tsx`); it
becomes a `ui/` component the moment a second place needs it.

## The catalog

### Keys

| Component | Import | What it is | Use it for |
|---|---|---|---|
| `Button` | `@/ui/Button` | the one key of the site. `surface="site"` (default): `variant` navy, blue, clay, cream, ghost, ghostLight, text (a link in words, still 44px); `size` small, big; `round`. `surface="staff"`: the counter's pill (navy, cream, ghost, danger, red, brass, text, textDanger) or, with `tile`, the night wall's 12px tile (plain, quiet, dashed, danger, red, brass, cream; `size="small"` 40px, `round` a square icon tile). A painting keeps its own hour in both themes, so it may hold its keys as drawn: `--key-face`/`--key-ink`/`--key-base` (navy), `--ghost-ink`/`--ghost-face`, `--glass`/`--glass-base` (ghostLight on something that moves). `href` makes it a link (Next `Link`, or `<a>` with `external`, `tel:`, `mailto:`; `onNavigate`), `as="span"`/`"label"` for a file picker. Default `type="button"`. | every button and button-shaped link |
| `buttonClass(look, className)` | `@/ui/Button` | the same classes as a string | an element that must carry a key's face itself |
| `CloseKey` | `@/ui/CloseKey` | the one ×. `variant`: `key` (default: the menu sheet's solid round key), `tile` (the counter's night tile), `soft` (pale disc), `bare` (no face: a toast, a row). `small`, `label` (default «بستن»). | closing or removing anything |
| `MoveKeys` | `@/ui/MoveKeys` | the pair that moves a thing in its list (up/down tiles, shut at the ends); `name` for the spoken names, `words` for words instead of arrows, `small`; children ride in the same row (a ×, a trash key) | every list that reorders |
| `Stepper` | `@/ui/Stepper` | the one − / + pair around what it changes (`less`/`more`: label, disabled; `onStep(±1)`; `small`, `invalid`) | points, scales, cup layers, the price dial, a photo's zoom |
| `ThumbKey` | `@/ui/ThumbKey` | a room's one «add» held at the thumb on a phone (gone on a wide screen) | the menu desk's «آیتم», the crate's «افزودن آهنگ» |
| `Press` | `@/ui/Press` | the bare press target under every object you press that is not a key: a real `<button>` (`type="button"` unless said) with the one reset (no frame, the words' font and colour, a hand, no grey flash). The object draws itself with its own class | a menu card, a list row, a record sleeve, a cassette, a calendar day, a tool |
| `Toolbar`, `ToolKey`, `ToolGap` | `@/ui/Toolbar` | a labelled strip of tools that act on the work in hand (arrows walk it); `keepFocus` keeps the caret in the text; `ToolKey on` for a tool that stays down; `ToolGap` between sets. Colours `--tool-ink`, `--tool-paper` | the journal's formatting strip, the menu's thumb dock |

### Choices

| Component | Import | What it is | Use it for |
|---|---|---|---|
| `Chip`, `ChipRow`, `ChipLink` | `@/ui/Chip` | the small key that stays down. `on` (leave out for a chip that only acts), `kind` press, radio, check; `surface="staff"` for the counter (on a paper card, set `--chip-ink`, `--chip-edge`, `--chip-on`, `--chip-on-ink` on the card). `ChipRow` labels a group: one scrolling line, `wrap`, or `grid` (its context sets the columns); `radio` makes it a radio group (arrows move and choose; `moves` when an answer moves the page on: arrows only move). `ChipLink` is a chip that is a link (`on` = the open page, drawn pressed). Colours `--chip-ink`, `--chip-face`, `--chip-rim`, `--chip-base`, `--chip-on-ink`, `--chip-on-rim`. | filters, tags, a survey's answers, a few words to pick from |
| `Segmented`, `Segment`, `SegmentLink` | `@/ui/Segmented` | two or more keys in a well, one chosen (`nav`: links to the views of a page, each a `SegmentLink`, the open one current, as the numbers' range). `look` well or track (a list's rail with `count`, `alert`), `note` (a key's small second line, as a meal's hours), `inline`; `tabs` (a tab list) or `radio` (one answer of a form), both with arrows; `surface="site"` for the guests' pages (the default is the counter's) | views, a sheet's tabs, a two- or three-way choice |
| `Swatches`, `Swatch` | `@/ui/Swatches` | a radio group chosen by sight: a colour dot (`color`, `size`), a picture in a tile (children), or `bare` (the picture is its own face); `named` shows the name under it. Ring colour `--swatch-ring`, gap `--swatch-gap`, tile `--swatch-tile`. `moves` for arrows that only move. | inks, emblems, a card's dress, a name tag's colour |
| `ColorDot` | `@/ui/Swatches` | a small dot of a colour beside words (decoration) | a chip's colour (a label's tone, a cup's ingredient) |
| `ChoiceCards`, `ChoiceCard` | `@/ui/ChoiceCards` | a few big choices side by side, each an icon, a word and a line (`tone` colours the chosen one) | a task or a note; done by each or by the first |
| `OptionRows`, `OptionRow` | `@/ui/OptionRows` | one answer of a group as a column of rows, each with its ring, a drawing (`art`), a name and a `note` (a price); `moves` for arrows that only move; `several` with a `box` on each row when more than one may be chosen. Colours `--option-ink`, `--option-face`, `--option-rule`, `--option-base`, `--option-on`, `--option-on-rule`… | the item sheet's options (milk, size, shots), a survey's choices |
| `Toggle` | `@/ui/Toggle` | the one on/off switch that acts at once (`tone` night or paper, `bare` for the lever alone, `hint`, `art`) | anything switched on the spot (no «ذخیره») |
| `MonthCalendar`, `openDatePicker` | `@/ui/MonthCalendar` | the staff's month calendar for a sheet's body (Jalali month, Tehran days, `earliest`/`latest`, a key back to today); `openDatePicker(open)` wraps the key that opens it (Safari focus) | picking a day |
| `roam(event, choose?)` | `@/ui/Segmented` | the one keyboard walk (arrows, Home, End) of every radio group and tab list | a new group component, never a room |

### Fields

| Component | Import | What it is | Use it for |
|---|---|---|---|
| `Field` | `@/ui/Field` | a form field. With `label` it is complete: label, control, `hint`, `error`, `count={[used, room]}` (shows past 70%), ids and `aria-describedby` wired through a render prop `{(wire) => <Input {...wire} />}`. Without `label` it is the bare frame. `surface="staff"` for the counter. | every labelled control |
| `Input`, `Textarea`, `Select` | `@/ui/Field` | the controls, in the site's or the staff's skin, or `bare` for one its room draws itself | inside a `Field` |
| `NumberInput` | `@/ui/Field` | a whole number typed on the keypad: Persian digits shown (`money` grouped like a price), any digits read back, `max`, `digits`; `onValue(n \| null)` | prices, a tax, a repeat interval |
| `PriceInput` | `@/ui/Field` | a price typed the way the counter says it, in thousands («۸۵» is ۸۵٬۰۰۰, «۸۵٫۵» is ۸۵٬۵۰۰); `value` and `onValue` are whole tomans (`lib/thousands`). Write «هزار تومان» beside it | a new item's price and its variants' |
| `ClockInput` | `@/ui/Field` | a time typed on the keypad (۸، ۸۳۰، ۸:۳۰), written out whole on leaving; `onText(text)`, read the time with `parseClock` | shift hours, deadlines, a time range |
| `SearchField` | `@/ui/Field` | the search pill with its glass (`surface="staff"` for a room's search) and its own clear key: `onClear` while there is something to clear (`clearLabel`), else `slash` for the «/» a keyboard jumps with | search boxes |
| `Dropdown`, `TimePick` | `@/ui/Dropdown` | the counter's own pull-down: a key (`look="key"`, a filter that reads «وضعیت: پنهان») or a form slot (`look="field"`) that opens a night card under it, a sheet on a phone; arrows, Enter, Esc. `TimePick` is its hour and minute pair | every choice from a list behind the counter |
| `Check` | `@/ui/Field` | a checkbox with its words on one tappable line (`hint`, `surface="staff"`) | consent lines, a form's yes/no kept with «ذخیره» |
| `Checkbox`, `Slider` | `@/ui/Field` | the bare controls, for a room that draws the control around them (a one-of-several choice is never native radios: it is a choice component above) | a person's card, a volume |
| `FieldLabel`, `FieldHint`, `FieldCount` | `@/ui/Field` | the field's parts, for a layout `Field` does not cover | rare; prefer `Field` |
| `Icon` | `@/ui/Icon` | every icon, from one set (`ui/Icon/glyphs.tsx`, 24-unit grid, round line). `name`, `size`, `stroke`, `filled`, `label` (only when the icon alone is the content). `glyphs` for a drawing that needs the raw paths | any icon. A new icon is drawn once in `glyphs.tsx` |

### Feedback and surfaces

| Component | Import | What it is |
|---|---|---|
| `Sheet`, `SheetActions`, `sheetFrame` | `@/ui/Sheet` | the counter's sheet (paper or `tone="night"`): title row with its `CloseKey`, `lead` before the title (a person's face), a sticky `bar`, a `footer`; `SheetActions` is its row of keys |
| `Dialog` | `@/ui/Sheet` | the one native `<dialog>`, for a popup that draws its own frame (the guest's windows with `windowLook.pop`, a night sheet with its own head on `sheetFrame`, a photo held up, a ticket, the record crate). Spread `useDialog` on it. Never write a bare `<dialog>` |
| `useDialog(open, onClose, focus?)` | `@/ui/Sheet` | drives a `Dialog` from state: modal, Esc and backdrop close. Spread it on the dialog. Never call `showModal()` by hand |
| `needGuest(reason)` | `@/modules/members/gate` | not a component but the one way to ask a guest to sign in before they act: it opens the site's sign-in sheet and answers true or false. Never build a second sign-in form (`useSignIn`) or prompt |
| `SheetSwipe`, `useFold`, `pushPopupStep`, `windowLook` | `@/ui/Sheet` | pull a bottom sheet down to close it; the guest windows' folding cloth; a popup's own step in the history (Back closes it); the guest window's styles |
| `useToast()` | `@/ui/Toast` | `say(text, undo?)`, `fail(text)`, `clear()`, and `view` to render: the one toast with undo |
| `Notice` | `@/ui/Notice` | a short message in a tinted box; `tone="error"` for what went wrong |
| `Empty` | `@/ui/Empty` | the one empty state: a `line` of words, or a box with `art`, `title`, words and `actions`; `surface="staff"` |
| `Kicker` | `@/ui/Kicker` | the small bold line over a title («پیشنهاد امروز»); `as` p, span, h2, h3; `chip` for the tinted pill («به‌زودی»); ink `--kicker-ink` |
| `Skel` | `@/ui/Skeleton` | the one skeleton (`kind` pic, block, line) |
| `Pending` | `@/ui/Pending` | a link's "on its way" mark while the next page loads |
| `Tally` | `@/ui/Tally` | a scale told in marks (beans, sugar cubes, bowls): `glyph`, `n`, `of`, `label` |
| `Face` | `@/ui/Face` | a person's round face: their photo, or the first letter of their name on their colour (`ink`) while there is none or it fails; `size`; ink of the letter `--face-ink` | the staff rail, the key board, task people, the profile sheet, a journal author, a guest's photo |
| `NavList`, `NavRow` | `@/ui/NavList` | a short framed list of places to go: each row a drawing, a name, a line under it and the ‹; `onClick` opens it here, `href` goes there (another site in its own tab) | the guest card's «دفتر کارت»، «تنظیمات سایت»…, the other ways under a survey |
| `ListDesk`, `DeskPanel`, `DeskRows`, `DeskRow`, `DeskDot`, `DeskRecord`, `DeskCounts` | `@/ui/ListDesk` | a staff room as a list beside the record in hand: the list stays put on a wide screen, a record opens over it on a phone (`reading`) with its way back; rows with a state dot (`on`, `off`, `gone`), a name, a line and a number; the record's three counts | «نظرسنجی‌ها»، «میزها و QR» |
| `Finder` | `@/ui/Finder` | a room's search strip: in the top bar's glass on a phone (sticky, under the bar or in its place), heading the side on a wide screen | the menu desk, the crate, the prices, the booth, today |
| `EditColumn`, `EditPanel`, `PanelName`, `EditSection` | `@/ui/EditPanel` | a room's open record: a page that rises over the list on a phone, a panel in the next column on a wide screen; `PanelName` its large name and line of facts | the menu desk's item, the crate's record |
| `Fold` | `@/ui/Fold` | a part of a form folded until it is wanted: its name, an `icon`, a `note` saying what it holds now (`missing` marks it with a dot), its fields under it; `tone` night (a box on the counter's wall) or paper (a ruled line on a sheet). Held open with `open` and `onToggle`, or only started `open`. A real `<details>` | an item's finer parts, a story's details |
| `Card` (`cardClass`) | `@/ui/Card` | the one card face: `tone` night (the counter's listed box, `--c-item`, default) or paper (the site's raised card); `as` its element. Reshape or recolour it with `--card-r`, `--card-face`, `--card-edge`, `--card-edge-w`; `cardClass(tone, className)` for an element that must wear it (a `Press`) | every card, panel, tile and box in a room or on the guest card |
| `SideDesk`, `DeskSide` | `@/ui/SideDesk` | a counter room with a side («امروز»'s frame): on a wide screen the side is one column held in place (`--side-w`, default `minmax(300px, 360px)`) and only the work beside it scrolls; on a phone the side's parts join the page in the room's own order, or stay one block (`keep`) | today, prices, tapes, numbers, shop window, signboard, menu, crate, points |
| `Kpi`, `Delta` | `@/ui/Kpi` | one number a room is run by on a night tile: `label`, the `value` large with its `unit`, a quiet `hint`; `Delta` inside it says how it moved since the time before (`kind` count, rate, score; `better` up or down; `vs` for a screen reader) | the stats, the guest book and a guest's file |
| `Rhythm` | `@/ui/Rhythm` | «ضرب آمدن»: a bar for each week someone came and a dot for each they did not; `look` row or wide; ink `--beat`, `--beat-now`, `--beat-off` | the guest book's rows, a guest's file |
| `Pager` | `@/ui/Pager` | the foot of a long list: which rows these are, and the links before and after (`href(page)`); gone while one page holds everything | the guest book |
| `PageLinks` | `@/ui/Pager` | the same foot for guests: every page as a chip (the open one pressed) between «تازه‌تر» and «قدیمی‌تر»; `base` is page one's address | the journal's wall |
| `AddressLine` | `@/ui/AddressLine` | a web address shown to be read or printed: its small label over it, left to right, cut with «…» | a table's card, a survey's poster |
| `Glyph` | `@/ui/Glyph` | a small tinted tile holding one sign (decoration; the words say the same) | a survey question's kind |
| `Facts`, `Fact` | `@/ui/Facts` | a row of quiet pill words that only tell (nothing to press; a `Chip` is the one you press). A `Fact` may start with an icon or a muted lead word in a `<span>` | an item's facts and ingredients, on its sheet and its page |
| `Steam` | `@/ui/Steam` | steam over something hot (`look` rise or curl, `tall`); decorative |
| `DockArt` | `@/ui/DockArt` | the painted signs of the menu's thumb keys (the die, the bell, the tray) |

### Brand and site

| Component | What it is |
|---|---|
| `Logo`, `Emblem`, `Whale`, `Waveform` | the café's marks (`MediaImage` for CMS pictures with their skeleton) |
| `MenuKey`, `PhoneKey` (`ui/HeroLinks`) | the hero's two big keys, the model for every key |
| `BackToTop`, `InstallApp` (+ `useInstall`), `ThemeMode` | site-wide controls. `BackToTop` steps aside while a block marked `data-clear-corner` (one with its own things to press in that corner, e.g. the surveys' sea) is under it |
| `AppFeel`, `KeyMagnet`, `SiteMotion`, `LiveRefresh`, `ServiceWorker` | behaviours mounted once in a root layout |

## How to add or change a component

1. Search first: `graphify query "<what you need>"`, then this catalog.
2. If something close exists, extend it: a new variant, a prop, a glyph. Keep the old callers
   working.
3. If nothing exists and two places need it, make `ui/<Name>/` with an `index.ts`, add it here,
   and move every copy onto it in the same change.
4. Design it in the «آبی» language (`docs/design-language.md`): logical properties, tokens,
   44px targets, `prefers-reduced-motion`, dark mode.

## What stays in its module

Since December 2026 nothing you press, choose or type is drawn outside `ui/`, and since the zero-to-a-hundred audit (2026-12-22) neither is any card face, popup, room frame with a side, or link that looks like a key. What a module
keeps is the look of its own objects: the menu's cards and item rows, the gramophone's sleeves,
the cassette rows, the deck's swipe keys, the signboard's lines, the stats' view cards. Each of
them is pressed through `Press`, chooses through a choice component and types through `Field`;
only its drawing is its own. The day a second place needs that drawing, it moves into `ui/`.

What the audit left in its module on purpose, and why:

- **A scene's title.** Each guest page and hero sets its title in Lalezar at its own size in its
  own scene (the menu's hero, the red phone, the hall of games); the shared parts are the type
  scale and the font token. A counter room's title is `RoomHead` (`back` gives a page inside a room its way out).
- **Small layout lines** (a list without bullets, a flex row with a gap, a grid of two): CSS, not
  elements. A component for `display: flex; gap: 8px` would hide the room's layout, not share it.
- **Objects drawn once for their metaphor**: the menu's category rail with its painted discs, the
  side panel's rows, the day's ran-out tokens, a calendar cell's shift label, the rows of a
  schedule that are links. Each stands on `Press`, `Card` or a link, and is drawn only there.
