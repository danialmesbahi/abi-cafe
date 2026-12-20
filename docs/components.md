# Components: one of everything

The project rule (Danial, 2026-12-20): **the whole site is component-based.** Every element is
built once, in its own place in `apps/web/src/ui/`, and used everywhere. Nobody builds a second
button, close key, field, sheet or icon. Before you build something, look here; if the component
is almost right, extend it (a variant, a prop) instead of copying it.

`tests/unit/components.test.ts` guards the rule. It fails on:

- an icon pasted as an `<svg viewBox="0 0 24 24">` outside `ui/Icon`;
- a `<dialog>` opened with `showModal()` outside `ui/Sheet`;
- a hand-written `btn`, `pill`, `field`, `input`, `searchfield`, `check`, `notice` or `staff-…`
  class in a `className` (only the components write them);
- `.btn`, `.pill` or a field class defined in a global stylesheet outside its component;
- a local component named like a shared one (`function Field`, `const Button`, `useToast`…).

Its known exceptions are listed in the test, each with its reason. The lists only shrink.

## Layout

```
apps/web/src/ui/<Component>/
  <Component>.tsx        the component (client or server, as it needs)
  <component>.module.css its styles, when they are its own
  <component>.css        global class families (.btn, .field…) the component writes; imported once
                         at the top of styles/global.css so a room can restyle them in context
  index.ts               the public names; import from '@/ui/<Component>'
```

Shared helpers that are not UI live in `lib/` (`lib/persian.ts`: `toFaDigits`, `faNum`, `faMoney`).
A domain's own drawing or part stays in its module (`modules/menu/components/CupArt.tsx`); it
becomes a `ui/` component the moment a second place needs it.

## The catalog

### Controls

| Component | Import | What it is | Use it for |
|---|---|---|---|
| `Button` | `@/ui/Button` | the one key of the site. `surface="site"` (default): `variant` navy, blue, clay, cream, ghost, ghostLight; `size` small, big; `round`. `surface="staff"`: navy, cream, ghost, danger (the counter's paper keys). `href` makes it a link (Next `Link`, or `<a>` for external, `tel:`, `mailto:`), `as="span"`/`"label"` for a file picker. Default `type="button"`. | every button and button-shaped link |
| `buttonClass(look, className)` | `@/ui/Button` | the same classes as a string | a component that must render its own element (a `Link` with refs, a third-party trigger) |
| `CloseKey` | `@/ui/CloseKey` | the one ×. `variant`: `key` (default: the menu sheet's solid round key, every guest sheet), `tile` (the counter's night tile), `soft` (pale disc, paper sheets), `bare` (no face: a toast, a hint). `small`, `label` (default «بستن»). Its CSS is in `@layer ui`, so a caller's class can place it. | closing anything |
| `Field` | `@/ui/Field` | a form field. With `label` it is complete: label, control, `hint`, `error`, `count={[used, room]}` (shows past 70%), ids and `aria-describedby` wired through a render prop `{(wire) => <Input {...wire} />}`. Without `label` it is the bare frame. `surface="staff"` for the counter. | every labelled control |
| `Input`, `Textarea`, `Select` | `@/ui/Field` | the controls themselves, in the site's or the staff's skin | inside a `Field` |
| `SearchField` | `@/ui/Field` | the white search pill with its glass | search boxes on the site |
| `Check` | `@/ui/Field` | a checkbox with its words (`<Check checked onChange>words</Check>`) | consent lines, toggles that are checkboxes |
| `FieldLabel`, `FieldHint`, `FieldCount` | `@/ui/Field` | the field's parts, for a layout `Field` does not cover | rare; prefer `Field` |
| `Icon` | `@/ui/Icon` | every icon of the site, from one set (`ui/Icon/glyphs.tsx`, 24-unit grid, round line). `name`, `size`, `stroke` (default 2), `filled`, `label` (only when the icon alone is the content). | any icon. A new icon is drawn once in `glyphs.tsx` |

### Feedback and surfaces

| Component | Import | What it is |
|---|---|---|
| `Sheet`, `SheetActions`, `sheetFrame` | `@/ui/Sheet` | the counter's sheet (paper or `tone="night"`): title row with its `CloseKey`, a sticky `bar`, a `footer`; `SheetActions` is its row of keys |
| `useDialog(open, onClose, focus?)` | `@/ui/Sheet` | drives any native `<dialog>` from state: modal, Esc and backdrop close. Spread it on the dialog. Never call `showModal()` by hand |
| `SheetSwipe` | `@/ui/Sheet` | pull a bottom sheet down to close it (mounted once per root layout) |
| `useToast()` | `@/ui/Toast` | `say(text, undo?)`, `fail(text)`, `clear()`, and `view` to render: the one toast with undo |
| `Notice` | `@/ui/Notice` | a short message in a tinted box; `tone="error"` for what went wrong |
| `Skel` | `@/ui/Skeleton` | the one skeleton (`kind` pic, block, line) |
| `Pending` | `@/ui/Pending` | a link's "on its way" mark while the next page loads |

### Brand and site

| Component | What it is |
|---|---|
| `Logo`, `Emblem`, `Whale`, `Waveform` | the café's marks (`MediaImage` for CMS pictures with their skeleton) |
| `MenuKey`, `PhoneKey` (`ui/HeroLinks`) | the hero's two big keys, the model for every key |
| `BackToTop`, `InstallApp` (+ `useInstall`), `ThemeMode` | site-wide controls |
| `AppFeel`, `KeyMagnet`, `SiteMotion`, `LiveRefresh`, `ServiceWorker` | behaviours mounted once in a root layout |

## How to add or change a component

1. Search first: `graphify query "<what you need>"`, then this catalog.
2. If something close exists, extend it: a new variant, a prop, a glyph. Keep the old callers
   working.
3. If nothing exists and two places need it, make `ui/<Name>/` with an `index.ts`, add it here,
   and move every copy onto it in the same change.
4. Design it in the «آبی» language (`docs/design-language.md`): logical properties, tokens,
   44px targets, `prefers-reduced-motion`, dark mode.

## Still to move (phase 2)

These are known second copies, left for their own change because each has a bespoke design or
motion, or sits in an area being redesigned:

- **Dialogs with their own motion** (TableBell, PhotoView, DieCard, ItemSheet, Tray, Gramophone,
  the counter's Rail): move onto `useDialog` while keeping their lift and drop.
- **Per-room fields**: SignboardRoom's `Field` (lights its line on the preview), `NightField`,
  `ClockField`, `MoneyInput`, `TaskDescriptionField`, the search boxes of MenuDesk, PricesRoom,
  TodayBoard, Booth and SurveyDesk: make them skins or variants of `Field`/`SearchField`.
- **Text "remove" keys** (× typed as a letter in WritingDesk, TasksRoom, MenuDesk, SurveyDesk,
  Composer, TicketBooth, ShopWindow): use `CloseKey variant="bare" small` or an `Icon`.
- **Cards, chips and empty states**: `.empty` (site and rooms), `.toggle`, the counter's
  `.switch`, chips like ShopWindow's survey picker, and the section kicker/heading pair become
  `Empty`, `Toggle`, `Chip`, `Heading`.
- **Guest card and `/counter/me`** (being redesigned on their own branch): move onto `Button`,
  `Field`, `Notice` and `Icon` when that work lands; the test lists them as a redesign area.
- **Dark mode** of `.input`, `.searchfield`, `.check` and `.notice` still lives in `global.css`'s
  dark section; it moves into `field.css` and `notice.css` with the dark-theme work.
- The three painted dock keys (the menu's die, the tray, the waiter's bell) share one style but
  are three drawings; keep them together if a fourth arrives.
