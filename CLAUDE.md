# Cafe Abi (کافه آبی): instructions for Claude

The digital platform of Cafe Abi, an art café in Bushehr, Iran. It covers:

- **The public site**: homepage «بندر آبی», QR menu with tray and flavour map, journal, surveys, guest voice messages, gramophone.
- **The staff space «پشت پیشخوان»** (`/counter`): one designed room per job, opened by per-person access keys.
- **The games «بازی‌های آبی»** (`/games`): guests with a ticket from the counter play together in real time, on a separate game server (`apps/games`).

Persian-first and RTL. Two developers work on it in parallel, each with Claude, both on the `dev` branch (see "Team workflow").

## Start here (cheap context first)

1. **The knowledge graph** (`graphify-out/`, see the graphify section below):
   - For "where/how/what calls" questions, run `graphify query "…"`, `graphify explain "X"` or `graphify path "A" "B"` before grepping or opening files.
   - `graphify-out/GRAPH_REPORT.md` is the map of communities and hub nodes.
2. **Docs**, only when the task needs them:
   - `docs/architecture.md`: module boundaries, data and media, security, deploy.
   - `docs/design-language.md`: the «آبی» visual rules. **Read it before any UI work.**
   - `docs/components.md`: the component library in `src/ui/`, one of everything. **Read it before building any element.**
   - `docs/phase2-design-fa.md`: the approved plan for the staff space, keys and future areas.
   - `docs/staff-guide-fa.md`: what each staff room does, from the user's side.
   - `docs/team-workflow-fa.md`: branches, areas, migrations, setup on a new machine (Persian, for the humans).
   - `docs/demo-server-fa.md`: the rented server that runs the `demo` branch online (`infra/server/`, auto-update every 2 min, indexed by Google).
3. **Skills in the repo** (`.claude/skills/`, third-party copies, so cloud sessions have them too):
   - `awesome-design` (brand design references) and `web-design-guidelines` (UI review checklist). Our own `docs/design-language.md` wins over both.
   - `playwright-cli` (real-browser checks). If the `playwright-cli` command is missing, run `npm install -g @playwright/cli@latest`; the repo's own Playwright is too old for `npx playwright cli`.
   - The taste skill is not here (about 120 MB): each machine installs it from its source.

## Stack and layout

- Monorepo with npm workspaces.
- `apps/web`: Next.js 16 (App Router, `src/proxy.ts`, not middleware) and Payload 3.90 in one process.
- `apps/games`: the game server (Colyseus 0.18, WebSocket on :2567; Redis when `REDIS_URL` is set). It trusts only tickets the site signed; see `docs/architecture.md` → Games.
- Postgres via the Drizzle adapter. S3-compatible storage (SeaweedFS locally).

```
apps/web/src/
  app/(site)/[locale]/…     public pages (fa is default; no /fa prefix, proxy rewrites)
  app/(counter)/counter/…   staff rooms: one page.tsx per room, guarded by requireStaff(key)
  app/(payload)/…           generated Payload admin + REST (do not hand-edit importMap.js)
  app/api/public/…          the ONLY public write endpoints (validated, rate limited)
  modules/<domain>/         collections + queries (view models) + components, per domain:
    identity  menu  content  surveys  voices  music  analytics  media  site  counter  games
    engine (switchboard)  members (guest card)  tables (QR, table calls)
    shifts (shifts, absences, coverage, attendance)  team (task board, staff notes)
  modules/counter/rooms/<room>/   data.ts (server reads) · actions.ts ('use server') ·
                                  <Room>.tsx (client) · <room>.module.css
  lib/        persian text, security, tehran date, SEO/JSON-LD, revalidate, payload client
  ui/         the one component library: ui/<Component>/ (Button, CloseKey, Field, Icon, Sheet,
              Toast, Notice, Skeleton, brand marks…). Catalog: docs/components.md
  migrations/ versioned Payload migrations (prod applies them on boot)
packages/contracts   zod schemas shared by browser/server/tests (+ zod-free constants)
packages/tokens      colour/type/space/motion tokens
design/              references, generation prompts, patterns (not shipped)
```

## Commands (from the repo root)

| What | Command |
|---|---|
| Install | `npm install` |
| Infra (Postgres :5433, S3 :8333, Redis :6379) | `docker compose up -d` |
| Seed (first admin, menu, art; `SEED_DEMO=true` adds demo content) | `npm run seed` |
| Dev server (http://localhost:3000) | `npm run dev` |
| Game server (ws://localhost:2567, for `/games`) | `npm run games` |
| The main site on :3000: production build of the latest pushed `dev` (see "The main site on :3000") | `npm run preview:main` |
| Phone / iPad simulator windows (every start of day; `--test` for a headless check) | `node scripts/sim/phone.cjs <url>`, `node scripts/sim/ipad.cjs <url>` |
| Typecheck | `npm run typecheck` |
| Unit tests (vitest) | `npm test` |
| E2E (Playwright; starts dev if none is running) | `npm run test:e2e`, add `-- --project=desktop` etc. |
| New migration after a schema change | `npm run migrate:create -w @abi/web -- <name>` |
| Payload types after a schema change | `npm run generate:types -w @abi/web` |

Before you say a task is done, run `npm run typecheck` and `npm test`. Also run the e2e specs for the area you touched (`tests/e2e/<area>.spec.ts`).

## Rules that are not obvious from the code

**Security**
- Access lives on the server. Every room action starts with `actor(...keys)` from `modules/counter/rooms/server.ts`. It then writes through Payload's Local API with `user` and `overrideAccess: false`, so collection and field rules decide. Hiding a button is never the guard.
- Keys are listed in `modules/identity/keys.ts`. Adding an area means:
  1. add a key there;
  2. add a door in `modules/counter/doors.ts`;
  3. add a room under `modules/counter/rooms/` and `app/(counter)/counter/`;
  4. add collection access via `allow(...)`/`guardFields`.
- `/admin` (raw Payload) is closed to everyone, the keeper included (proxy redirect + `access.admin: () => false`). Never link to it; anything staff need gets a room.
- «موتورخانه» (`/counter/engine`, `modules/engine`, `docs/engine-room-fa.md`) is the developer's private switchboard: each section (`engine/sections.ts`) is on, read-only, under repair or off, for guests and for the counter separately. A new guest section or room gets an entry there, a `SectionGate` layout and `apiGate` in its public routes. Every section starts on; what the owner saved in the panel wins. Only `ENGINE_OWNER` with a TOTP code (`ENGINE_TOTP_SECRET`) gets in; never add it to the keys.
- Public writes never use Payload's REST. They go through `app/api/public/*`: contract validation, origin check, signed form token, rate limit.

**Components: one of everything** (the user's rule since 2026-12-20; `docs/components.md`)
- The whole site is component-based. Every element is built once in `src/ui/<Component>/` and used everywhere:
  - keys: `Button` (site keys; staff pills and `tile`s), `CloseKey`, `MoveKeys`, `Stepper`, `ThumbKey`; `Press` under every other thing you press (a card, a row, a sleeve); `Toolbar`;
  - choices: `Chip`/`ChipRow`, `Segmented`, `Swatches`, `ChoiceCards`, `OptionRows`, `Toggle`, `MonthCalendar`, `Dropdown`;
  - fields: `Field`/`Input`/`Check`, `NumberInput`, `PriceInput` (typed in thousands), `ClockInput`, `SearchField` (its own clear key);
  - surfaces: `Card` (every card face, night or paper), `Sheet`/`Dialog`/`useDialog`, `useToast`, `Notice`, `Empty`, `Kicker`, `Skel`, `Icon`, `Face`, `NavList`, `Facts`, `Glyph`, `AddressLine`;
  - room layouts: `SideDesk` (a room with a held side column), `ListDesk` (a list beside the record in hand), `EditPanel`/`EditSection` (the open record and its parts), `Fold` (a part folded until it is wanted), `Finder` (the search strip);
  - links that look like keys: `Button href`, `ChipLink`, `SegmentLink`.
- Before building anything, find the existing component and use or extend it (a variant, a prop, a glyph in `ui/Icon/glyphs.tsx`). Never make a second version. A part that a second place needs moves into `ui/`.
- Never write a raw `<button>` or `<dialog>` outside `ui/`, draw a card face by hand, build a choice from native radios, paste an `<svg>` icon, call `showModal()`, write the `btn`/`pill`/`field`/`chip`/`kicker`/`staff-…` classes by hand, draw a `role="radio"`/`"tab"`/`"switch"`/`"toolbar"` yourself, or map Persian digits inline (`lib/persian`). `tests/unit/components.test.ts` fails on these; its exception lists are empty and stay empty.
- CSS layers: `global.css` starts with `@layer reset, ui;`. The element reset is in `reset`, the components' CSS in `ui`, a room's module CSS is unlayered and wins. A sheet that writes `@layer ui {` starts with that same line. Recolour a component through its custom properties (`--pill-ink`, `--kicker-ink`, `--swatch-ring`…), never by copying it.

**Design** (the user's bar is very high; see `docs/design-language.md`)
- Every surface, staff rooms included, gets its own metaphor-driven design in the «آبی» language. Examples: chalkboard, brass register, rubber stamps, record crate. Never a plain default admin screen.
- Mobile-first: one-handed use, controls of at least 44px, instant feedback with undo (`useToast` from `@/ui/Toast`), `prefers-reduced-motion` respected, axe-clean (rooms have an a11y e2e).
- **Persian typography:**
  - Lalezar for display, Vazirmatn for UI.
  - Never letter-space Persian.
  - Persian digits in UI (`toFaDigits`, `faNum`/`faMoney`).
  - Separators are «،» or «•», never «·» (it reads as the Persian zero).
  - No hamza on ه: «همه منو», «صفحه اول», never «همهٔ» or «همۀ». Persian ی/ک, never Arabic ي/ك.
    Stored text is cleaned on every save (`lib/persianText.ts`, `cleanFa`).
- **Layout:** logical CSS properties only (`inline-start`, not `left`), CSS modules, tokens from `@abi/tokens`.
- **Images:**
  - No photographs on the public site. Every illustration is generated with Codex CLI in the house style; prompts are in `design/generated/v2/prompt-*.txt`.
  - Ask the user before generating new art.
- Background patterns come from `design/patterns/` (sea, dhow, cafe notebook). They stay faint and never compete with content.
- **Loading:** the first screen is instant. Only the hero loads eagerly; every other picture is lazy, sized (CLS 0) and waits in the one neutral skeleton (frame marked `data-tide-on`, `"ink"` for a transparent menu drawing, which waits as the café's whale in a neutral shade, with no box; `ui/Skeleton`), never an empty box, a coloured patch or a one-off loader. Live-read rooms get a `loading.tsx`. Rules in `docs/design-language.md` → «Loading».

**Keep the whole project in sync** (the user's standing rule)
- Every change to something guests see also updates every place that shows, edits or describes it:
  - the staff rooms of `/counter` (their previews, hints, limits and wording),
  - the Payload schema and the raw panel (`globals.ts`, collections: labels, `maxLength`),
  - the server actions (validation, trimming),
  - the e2e tests and the docs (`staff-guide-fa.md`, `design-language.md`).
- Example: the day's announcement is one 70-character line. It lives on the hero's sidewalk chalkboard and the menu, in two rooms (the chalkboard «امروز» and the shop window «صفحه اول»), and in the `home-page` global. All of these agree.
- Before saying a change is done, search the repo for the other places it touches.

**Content and facts**
- Never invent facts about the café: prices, address, hours, phone, names, history.
  - Demo prices exist only with `SEED_DEMO=true`.
  - The real values are entered by the manager in the rooms.
- Dates are Tehran dates (`lib/tehran.ts`). "Today only" things expire by date, never by a cron.
  Seasonal items («فقط تیرماه») likewise: stored as Gregorian Tehran days, shown in Jalali (`lib/jalali.ts`, rules in `modules/menu/season.ts`).

**Next.js and Payload gotchas**
- Server components can't import values from `'use client'` files. Split shared constants into a plain module (e.g. `rooms/settings/week.ts`).
- Zod must never reach the browser. Use `@abi/contracts/constants` on the client.
- `revalidatePath` is stale-while-revalidate. CMS hooks call it on change.
- Dev uses schema **push**; production uses **migrations**. Any collection or field change needs a migration in the same commit.
- Phones on the LAN (`http://<pc-ip>:3000`) work only because of `allowedDevOrigins` in `next.config.ts`.
- `apps/web/next-env.d.ts` is generated and git-ignored; `npm run typecheck` regenerates it.

## The main site on :3000 (what the user and their phone open)

- `http://localhost:3000` is always a **production build of the latest pushed `origin/dev`**. Never run `npm run dev`, `npm run start` or `npm run preview` on 3000.
- **After every push to `dev`, run `npm run preview:main`.** It:
  - fetches `origin/dev` and does nothing if :3000 already serves that commit (`-- --force` rebuilds anyway);
  - builds in its own git worktree outside the repo (`%LOCALAPPDATA%\abi-cafe-preview\site`), so other sessions' uncommitted work in this folder is never touched or shipped;
  - builds into the slot that is not live (`.next-a`/`.next-b`), then swaps the server, so :3000 stays up during the build;
  - waits if another session is already refreshing, then prints the URLs for this PC and the phone.
- The phone URL is `http://<this PC's IPv4>:3000`. The IP changes with the network (cable vs Wi-Fi), so read it from the script's output, not from memory. Phone and PC must be on the same network (or both on Tailscale).
- If another project owns 3000 on a machine, `ABI_MAIN_PORT` in that machine's `apps/web/.env` moves it (Dani's Mac: 3200, since 2026-10-29). The script never stops a server it did not start.
- The server log is `%LOCALAPPDATA%\abi-cafe-preview\server.log`.
- Your own work in progress is previewed on a dev server on another port (e.g. 3300, `.claude/launch.json`), never on 3000.

## Secrets and local data

- `apps/web/.env` is never committed. Copy it from `.env.example` and set your own secrets.
- Never print, log or paste credential values: no passwords, no `PAYLOAD_SECRET`.
- Each developer has their **own** local database and media. Share data changes as seed or migration code, not as dumps.
- E2E tests sign in as `COUNTER_TEST_USER`/`COUNTER_TEST_PASSWORD` if set, else as `SEED_ADMIN_EMAIL`/`SEED_ADMIN_PASSWORD`.
- Login lockout: 5 wrong passwords lock an account for 15 minutes. Don't brute-retry logins.

## Team workflow (short version; details in `docs/team-workflow-fa.md`)

**Branches: `main`, `dev` and `demo`** (the user's rule since 2026-10-04; `demo` added 2026-10-13)
- `main` is the approved, working site. Nobody works on it or pushes to it directly.
- `dev` is where the site is built, by everyone, until it is finished. Pull before you start (`git pull --rebase`), commit small, push often, never force-push, never delete `dev`.
- `demo` is what the online server (abicafe.com) runs. Nobody commits to it; when the user asks, merge `dev` into it (fast-forward) and the server deploys itself within minutes (`docs/demo-server-fa.md`). At launch the server follows `main` instead.
- No other branches. When the user approves a stage, open a PR `dev` → `main`, let CI pass, merge it with a merge commit, and keep `dev`.
- Claude sessions follow the same rule: commit and push to `dev`, even when the session was handed another branch name (e.g. `claude/…`). Don't open a PR to `main` unless the user asks for that stage to go out.

**One area per person at a time** (e.g. the public menu vs a staff room), so you rarely touch the same files.

**Shared hot spots** (coordinate before editing; keep these changes small):
- `payload.config.ts`, `modules/identity/keys.ts`, `modules/counter/doors.ts`
- `styles/global.css`, `packages/tokens`
- `next.config.ts`, `src/proxy.ts`, `package.json` / lockfile

**Migrations**
- Create one only after pulling the latest `dev`.
- If two people add one at the same time, the second to push deletes theirs, pulls, and runs `migrate:create` again on top.
- Never edit a migration that is already pushed.

**Generated files**
- `payload-types.ts` and `admin/importMap.js`: regenerate them (`generate:types`, `generate:importmap`), don't hand-merge.
- `graphify-out/graph.json` merges itself through graphify's driver.

**Commits** are small, with an English imperative subject. Update the docs that your change makes untrue.

## graphify

This project has a graphify knowledge graph in `graphify-out/` (committed: `graph.json` and `GRAPH_REPORT.md`).

**Rules**
- For codebase or architecture questions, first run `graphify query "<question>"`, or `graphify path "<A>" "<B>"` / `graphify explain "<concept>"`. These return a scoped subgraph, usually much smaller than `GRAPH_REPORT.md` or raw grep output.
- Read `graphify-out/GRAPH_REPORT.md` only for a broad architecture review, or when query/path/explain don't surface enough.
- The graph must always match `dev` (the user's standing rule). The pre-commit hook runs `graphify update .` (AST-only, no LLM cost) and stages `graph.json` and `GRAPH_REPORT.md` into every commit that touches code or docs. If it prints `[graph] ... WITHOUT a graph update`, run `graphify update .` yourself and commit the graph files before you push.
- After changing docs (`*.md`), run `/graphify . --update` in Claude to re-extract them.
- Merge commits skip the pre-commit hook. After a merge into `dev` (e.g. `demo` or a release branch merged back), run `graphify update .` and commit the graph files.

**Once per clone:** run `sh scripts/install-git-hooks.sh`. It registers the graph.json merge driver and the post-checkout rebuild, and installs the pre-commit hook above (replacing graphify's post-commit rebuild, which left the graph uncommitted).

**Shared hooks:** `.claude/settings.json` holds graphify's PreToolUse hooks (`graphify hook-guard`), which nudge searches and reads toward the graph.
- They call `graphify` from PATH.
- Don't run `graphify claude install` here: it would write a machine-specific path into the shared settings and overwrite this section.

**What the graph covers:** what `.graphifyignore` leaves out stays out of the graph. That is generated art, images, fonts and build output; code and docs are in.
