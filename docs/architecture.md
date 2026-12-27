# Architecture

## Shape: a modular monolith

One deployable (Next.js 16 + Payload 3 in the same process), with **domain boundaries in
code**, not in network hops. Separate by domain before separating by server.

```
apps/web/src/
  modules/
    identity/   users, per-person access keys («تابلوی کلیدها»), access rules, audit log
    counter/    «پشت پیشخوان» (/counter): staff session, the doors, and one room per area
                (rooms/<room>/: data.ts reads, actions.ts server actions, the room's UI)
    media/      image uploads (sharp sizes, blur placeholders)
    menu/       categories, items, queries → view models, menu UI
    content/    journal posts, sections, tags, authors, rich-text blocks, article UI, the guestbook
                (`journal-notes`), likes and kept stories (`journal-marks`), guests' own stories
    surveys/    surveys (block-built questions), responses, aggregation, runner UI, admin results
    voices/     voice uploads + moderation, player, recorder, listening room, admin panel
    music/      the gramophone: tracks, sleeves, the player that keeps spinning across pages
    analytics/  first-party events, insights queries, dashboard, tracker
    games/      «بازی‌های آبی»: game passes (the counter's tickets), the guest page, hall and tables UI
    site/       globals (café facts, homepage content and section order: `sections.ts`), chrome (header/nav/dock/footer)
    engine/     «موتورخانه»: section switches (on, read-only, under repair, off), the gates, the owner's locked panel
    members/    «کارت آبی», the guest card: members, ranks, points ledger, sign-in by SMS code (`sms.ts`);
                the café's side of it: `crm.ts` (states, search, pure), `book.ts` (reads for «دفتر مهمان‌ها»), `csv.ts`, `member-notes`
    tables/     café tables and their QR codes, sittings, guest calls and the staff bell
    shifts/     shift planner, recurring series, absences, coverage, attendance (`attendance/`)
    team/       the task board (deadlines, marks and points) and staff notes
    jobs.ts     background tasks
  app/
    (site)/[locale]/…   public pages (Persian default, no URL prefix)
    (counter)/counter/… staff rooms, each guarded by requireStaff(<key>)
    (payload)/…         admin + REST API (generated boilerplate)
    api/public/…        the only public write endpoints (validated, rate limited)
  lib/          cross-cutting: persian text, security, SEO/JSON-LD, media, revalidation
  ui/           the component library, one folder per component (docs/components.md)
packages/contracts  schemas shared by browser, server and tests
packages/tokens     colour/type/space/motion tokens
apps/games          the game server (Colyseus): the hall and the tables, real time over WebSocket
```

Rules the code follows:

- A module owns its collections, queries and components. Other modules consume its
  **queries/view models**, never its tables.
- Public writes never go through Payload's generic REST API (`create: () => false` on voices,
  responses and events). They go through `app/api/public/*`, which validate with the shared
  contracts, check origin, verify a signed time-stamped form token, rate-limit, and only then
  call Payload's Local API.
- **Reading is open, acting asks for the card** (Danial, 2026-12-22). A voice, a survey, a table
  call, a game ticket (and later comments, likes, writing) belong to a signed-in guest:
  - the browser asks with `await needGuest('voice')` (`modules/members/gate.ts`) before the action:
    true at once for a guest with a card, otherwise the one sign-in sheet (`SignInSheet.tsx`,
    mounted by `SignInGate` in the site layout) opens over the page and the action carries on after it;
  - the route decides with `requireGuest()` (`modules/members/guard.ts`): `{ id, name }`, or a 401
    `signed_out`, after which the page calls `needGuest(…, { again: true })` once and sends again;
  - the row keeps the card in `member` (hidden from the panel, read by its own key or «همکاران»);
    `deleteMember` empties it. A new kind of action does all three and adds its reason to `WHY`;
  - an urgent table call never asks. While cards are off (`MEMBERS_ENABLED`, or «کارت آبی» not fully
    on in «موتورخانه») nobody can sign in, so nobody is asked and `id` is null.
- Private fields (IP hashes, moderator notes, moderation trail) have field-level `read`
  access, so they never appear in public API output even when the document is public.
- Staff work happens in the rooms of `/counter`, never in the raw Payload panel. Every room
  action re-checks the person's keys on the server (`actor(...)`) and then writes through
  the Local API as that person (`overrideAccess: false`), so collection and field rules have
  the last word. The raw panel `/admin` is closed to everyone, the keeper included (proxy
  redirect to `/counter` + `access.admin: () => false`); the REST API under `/api` stays.

### Why no NestJS (yet)

Payload already provides an authenticated, access-controlled API, an admin, migrations and
a job queue on the same Postgres. A second service would add deployment, auth propagation
and network failure modes without a Phase 1 use-case. `packages/contracts` and the module
query layer are the seams: when a module needs its own service (e.g. store checkout), it
can be extracted behind the same contracts.

## Data & media

- **Postgres** (Payload's Drizzle adapter). Dev pushes schema; production applies
  versioned migrations from `src/migrations` on boot (`prodMigrations`).
- **Object storage** (S3-compatible) for images and audio; nothing binary in Postgres.
  Voice files are served through Payload's access-checked file route (HTTP Range supported
  for seeking), so pending/rejected audio returns 403 even with its URL.
- **Jobs**: Payload's DB-backed queue: `notifyVoice` (tell moderators) and
  `purgeAnalytics` (daily retention). No Redis needed at this scale.

## Rendering & performance

- Menu, homepage, articles, voices: **static HTML with on-demand revalidation**. CMS hooks call
  `revalidatePath` on change; a QR scan is served from cache (~5 ms TTFB locally).
- Pages already open follow the counter live: after a change rebuilds its pages, `lib/live.ts`
  moves an in-memory version number; `ui/LiveRefresh` (site layout) asks
  `/api/public/live` every 10 s while the page is in front (and on focus, online, back/forward)
  and calls `router.refresh()` when it moved, which also clears the router's 5-minute copies of
  other pages. The first ask of a Tehran day rebuilds home and menu, so "today only" states
  expire by date without a cron. The menu's tray (local only, never an order) re-checks its
  lines against the refreshed menu: sold-out lines are struck and left out of the total and the
  barista card, and plain or size prices follow the new price.
- QR short links (`/m/<code>`, `/s/<survey>/<code>`) are **rewrites, not redirects**: no
  extra round trip on café wifi. The client records the scan and replaces the URL.
- Table cards (`cafe-tables`, room «میزها و QR», key `tables`): each table's code is drawn once
  and never changes. A paused or blocked table still opens the menu, but `/api/public/e` strips
  its code from the event (`modules/tables/codes.ts` → `attribute`, states cached a minute and
  dropped on change), so the scan is a plain QR visit. Blocked rows are never deleted, so a code
  is never drawn twice.
- Fonts are self-hosted subsets (no Google Fonts: blocked or slow in Iran). Arabic-script
  and Latin are separate families so pages only download what they use.
- Zod never reaches the browser (`@abi/contracts/constants` is zod-free).
- Third-party media (YouTube/Aparat/Vimeo/Instagram) are click-to-load facades.
- **Every public page is static or ISR**, the journal's lists included (later pages are
  `/journal/page/N`, never `?page=`, which would make the page dynamic). Links are prefetched,
  so moving between pages takes a few tens of ms with no reload and no loading screen.
- **Staff rooms** are rendered per request (live data, per-person keys): on the production
  build a room arrives in ~70 ms and a save round-trips in ~50 ms; the pressed door shows it
  is working (`ui/Pending`). Sign-in opens the staff space in-app, without a page reload.
- **One download per picture**: the hero's palm layer reuses the same `<picture>` sources
  as the drawing (identical `srcset`/`sizes`, so the browser fetches one file); no React
  `preload()` hints in pages, since they ride along every prefetch of that page; decorative
  art in rooms goes through `next/image` at its displayed size.
- **Resized pictures end in `.webp`**: `images.path` in `next.config.ts` points `next/image`
  at `/_next/image.webp?url=…` instead of `/_next/image?url=…` (Next's optimiser answers any
  path that starts with `/_next/image`; a custom `loader` would switch the optimiser off). ArvanCloud's
  plan caches only addresses with a file extension, so the old path crossed to the server on
  every view (4–13 s on the menu and the Bozorgmehr scene); the new one is kept at the edge.
  Hand-written image URLs (e.g. `ChoicePop`) use the same `.webp` path.
- Judge speed only on the production build (`npm run preview`); dev mode compiles on demand.
- Measured on the production build with slow 4G + 4× CPU: menu LCP ≈ 1.2 s, homepage ≈ 2.5 s,
  CLS 0. Lighthouse (mobile): accessibility 99, best practices 100, SEO 100.

## Search and answer engines (SEO / GEO)

- Every public page sets `alternates.canonical` and `openGraph: og(path)` (`lib/seo.ts`). A page's
  own `openGraph` replaces the layout's as a whole in Next.js, so `og()` carries the share card,
  site name and locale, and adds the page's `og:url`.
- JSON-LD (`lib/jsonld.tsx`) only states facts entered in the CMS: the café (address, hours,
  geo, map link), the menu (sections with meal hours, items with picture, vegan tag, prices and
  variants), articles and breadcrumbs. `/llms.txt` is the same facts as plain text for AI engines.
- `sitemap.xml` gives real `lastmod` dates (newest change of the menu, journal, voices, globals).
- **The journal for search and answer engines** (`modules/content/ld.ts`): each story is a `BlogPosting`
  with its writer (`Person` with page, bio and links; a guest by name), dates, section, tags, sources
  (`citation`), counts and the guestbook's notes as `Comment`s; lists are `Blog` / `CollectionPage` with
  an `ItemList`. The visible page says the same things: byline, «به‌روز شد», «در یک نگاه» (short full
  sentences to quote), headings with their own addresses, sources. Writers and tags have pages; a tag
  with fewer than `TAG_WORTH` stories, the search, and «قفسه من» are `noindex`. `/journal/feed.xml` is the
  RSS feed; `/llms-full.txt` gives each story with writer, dates, key points and sources. The desk's
  checklist (`checkup.ts`, unit-tested) tells the writer what is still missing.
- **Guests in the journal** (`app/api/public/journal/*`: `me`, `mark`, `note`, `story`, `shelf`): reading is
  open and static; everything else needs the guest card (`journalGuest`, `needGuest` on the page). Notes
  and stories wait for the journal room; nothing is public before a person approved it. The page never
  carries a guest's data: who liked or wrote what is asked for after it opens. `/journal/mine` is
  personal, so `src/proxy.ts` keeps it out of the CDN. Deleting the card removes likes, kept stories and
  what was never published, and unsigns the rest (`forget.ts`).
- Every menu item has its own page, `/menu/<slug>` (`app/(site)/[locale]/menu/[slug]`, `ItemPage.tsx`,
  `modules/menu/itemPage.ts`): its title, price, what is in it, when and where it is served, and its
  shelf-mates, with its own `MenuItem` JSON-LD. The sitemap, the menu's JSON-LD and `/llms-full.txt` point
  at these pages; `/menu?item=<slug>` still opens the item's sheet on the menu (choices, tray), and the page
  hands over to it. They are rebuilt with the menu (`revalidateSite` → `/[locale]/menu/[slug]`).
- An unrelated «کافه آبی» exists in Shiraz: the café's JSON-LD and `/llms.txt` carry the city in
  its names («کافه آبی بوشهر») and a `disambiguatingDescription` (`NOT_TO_CONFUSE` in `lib/jsonld.tsx`).
- IndexNow (`lib/indexnow.ts`, key file `public/<key>.txt`): every CMS change that revalidates pages
  also pings Bing, Yandex and the others (one ping 3 minutes after the last save, real https site only),
  so ChatGPT search and Copilot, which read Bing, see a new price within minutes.
- Search Console / Bing ownership: `GOOGLE_SITE_VERIFICATION`, `BING_SITE_VERIFICATION` (build time).
- Audits and proposals live in the project files, `seo/audit-NN.md`.

## i18n / RTL

Persian is the default locale with clean URLs (`/menu`); `/fa/*` 308-redirects to them.
All layout uses logical properties (`inline-start`, `block-end`…), and `dir`/`lang` come
from `src/i18n/config.ts`. Payload localization is enabled with `fa`. Adding English =
add the locale to both configs + a dictionary; routes become `/en/menu`.

## Games («بازی‌های آبی»)

Guests who ordered play together in real time: دوز now; منچ, تخته‌نرد, chat and a TV page next
(plan: `/mnt/project-files/games/plan.md` in the project, not in the repo).

- **The pass.** The cashier issues one ticket per person in the room «بلیت بازی» (`games` key):
  an 8-digit code and a QR to `/games/join#<code>` (after `#`, so the code never reaches a server
  log). Only an HMAC of the code is stored (`game-passes`); the code itself is kept sealed
  (AES-GCM) until it is used, so the booth can show it again. The first phone that claims it
  (`/api/public/games/claim`) binds it to itself with an httpOnly cookie (`abi_pass`, a random
  device secret, stored hashed), and the 24 hours start then. Wrong codes count per address
  (20 per 10 minutes); right ones never do, since a whole café shares one Wi‑Fi address.
- **The ticket.** The page asks `/api/public/games/ticket` for a short-lived signed guest
  ticket (`@abi/contracts/game-token`, HMAC with `GAMES_SECRET`, or one derived from
  `PAYLOAD_SECRET`). The game server checks only that signature: it never touches the database.
- **The game server** (`apps/games`, Colyseus 0.18, port 2567): the `hall` room (who is here,
  invites, one connection per pass) and one room per table (`dooz`). The server referees every
  move; a dropped phone gets a few seconds to come back. With `REDIS_URL` set, presence and the
  room list live in Redis, so several processes can share one café behind the same address
  (scale, not speed: on one machine it is no faster). The browser reaches it at
  `GAMES_PUBLIC_URL`, or the page's own host on :2567; CSP `connect-src` allows that origin.
- Run it with `npm run games` (dev, reads `apps/web/.env`); `preview:main` and the Playwright
  config start it too; in production it is the Dockerfile's `games` target.

## Calling from a table («صدا زدن»)

Scanning a table's QR (`/m/<code>`) opens an hour's sitting: a signed cookie sent only to `/api/public/table/*`, so the pages the CDN keeps never carry it. A guest calls for one of five fixed reasons, the last of which («کار خیلی فوری») rings as a looping siren, (`modules/tables/limits.ts`); the people who answer each reason are set in «میزها و QR» (`call-duties`). The calls are rows in `table-calls`, and they end by age, never by a cron. Every reason but the urgent one asks for the guest's card, and the counter's alert shows their name.

Live delivery is `modules/tables/calls.ts`: one version number and its waiters on `globalThis` (one web process, as `lib/live.ts`). Phones hold a plain long ask of at most 20 s, answered the moment anything moves, so it crosses Arvan and the proxies untouched and heals itself by asking again. Only staff on duty hold one; others look in every 20 s (a held request would keep e2e's `networkidle` waiting forever). A staff device reports the calls on its screen (`heard`), which is what tells the guest the bell really reached someone: otherwise the guest is told it did not get through after 10 s.

Sound: `CallAlerts.tsx` plays a chime and two pre-made clips (`public/brand/calls/v1`, `scripts/call-voices.mjs`, Gemini TTS, table numbers 1 to 40 and one line per reason). `/brand` is cached for a year, so changed clips need a new folder. A browser sounds only with the page open and after one touch; there is no push to a locked phone.

## Security summary

CSP, HSTS (prod), nosniff, frame-ancestors, Permissions-Policy (microphone same-origin, geolocation same-origin on counter documents only; `rooms/shifts/position.ts` is the one file that may read it, only under `/counter` and only on a press),
staff sessions with lockout (only wrong passwords count; session cookies are `Secure` exactly when the site runs on HTTPS, `SECURE_COOKIES` in `lib/site.ts`, so a local production run still lets staff phones sign in over the café Wi-Fi); per-person keys; CSRF (Payload csrf list + origin checks on public
POSTs); honeypot + signed form tokens with minimum age; in-process burst limits + durable
per-visitor caps in Postgres; audio magic-byte sniffing (MIME never trusted); random
server-side filenames; daily-rotating salted IP hashes (raw IPs never stored); CSV export
formula-injection guard; consent enforced server-side (a voice without publication
consent cannot be approved); audit log for moderation and publishing. The one exception to "no raw IPs" is the
engine room's own log below (only the owner's panel entries and wrong codes).

## «موتورخانه»: the developer's switches

`modules/engine`. One list of sections (`sections.ts`), each with a guest side (page paths, its
public API) and/or a counter side (its keys). Guest modes: on, read-only (pages stay, public
writes answer 503), under repair (proxy answers 503 + Retry-After with the door sign), off
(404, and gone from header, footer, home page, sitemap, llms.txt, manifest shortcuts, share
cards, menu story links). Counter modes: on, under repair (door stays, room and its writes
closed), off (nobody holds the key: `keysOf()` drops it, so doors, rooms, actions and Payload
access all close; the key board hides it and keeps it on people's rings for later).
Every section starts on (`DEFAULT_MODES` is empty); what the owner has saved in the panel wins.

- Stored in the `engine-room` global and `engine-log` collection, both closed to every
  Payload route (`access: false`); only `engine/server.ts` and `engine/load.ts` (through
  `boot.ts`) touch them, with `overrideAccess`. `load.ts` never imports the counter session.
- In force per process in `globalThis` (`state.ts`): Payload's `onInit` loads it, every change
  reloads it, and it is re-read at most a minute old, so the proxy, access rules and pages agree.
  Each section's layout (`SectionGate`) and each public route (`apiGate`) check again.
- `ENGINE_FORCE_OFF=journal,voices` on the server forces sections off above the panel.
- The panel, `/counter/engine`, exists only for the account named in `ENGINE_OWNER` (username
  or email), never a key: the proxy asks Payload who is signed in and answers everyone else
  the same 404 as any unknown address. Entry needs a TOTP code (`ENGINE_TOTP_SECRET`, made by
  `node scripts/engine-setup.mjs`), good once, five wrong codes lock it for 15 minutes; the
  panel session is a 30-minute HMAC cookie bound to that sign-in's Payload session, path
  `/counter/engine`, SameSite strict. Every action re-checks all of it. Every entry, wrong
  code and switch is written to the log (time, IP, browser) shown in the panel.
- Without both env values the panel does not exist on that server.
- «دیدبانی», the panel's watch (`engine/watch.ts`), reads the same analytics log: visitors in the
  last 5 minutes and their pages, today's totals, the QR → menu → item → tray path (7 days),
  Web Vitals p75 per page, script errors (`client_error`, from `ErrorWatch`), server errors
  (`server_error`, written by `instrumentation.ts` `onRequestError`, never accepted from a
  browser), 404s (`not_found`), and health (database ping, game server `/health`, active
  passes, locked accounts). No IPs, no replay of guests' screens.

## Analytics

First-party events in Postgres: page views, QR opens (per table/poster code), category
views, item opens, searches (what guests looked for), survey starts/completions, voice
submissions/plays, article reads, nav clicks. No cookies, no persistent IDs, GPC/DNT
respected, retention purge. The dashboard shows them to staff.

## Adding future modules

Store, careers, artists, exhibitions, events, membership: create `modules/<name>/` with
its collections + queries + components, register collections in `payload.config.ts`, add
routes under `app/(site)/[locale]/<name>`. For staff editing, add a key
in `modules/identity/keys.ts`, a door in `modules/counter/doors.ts` and a room under
`modules/counter/rooms/`. Shared pieces already exist: media, authors (→ artists),
rich-text blocks, JSON-LD helpers, analytics events, audit log, keys.

## Two installable apps (PWA)

Abi installs as **two separate apps**, each with its own manifest, icon, service worker and scope:

| | The site «کافه آبی» | The staff space «پشت پیشخوان» |
|---|---|---|
| Manifest | `app/manifest.ts` → `/manifest.webmanifest` (opens on the homepage `/`) | `app/(counter)/counter/manifest.webmanifest/route.ts` |
| Worker | `/sw.js` (scope `/`) | `/counter/sw.js` (scope `/counter/`) |
| Pages | network first (4 s), the last copy of each page seen kept for offline; `/`, `/menu` warmed | never stored (live and private); offline page |
| Build files | `/_next/static` cache first, per build | the same |
| Pictures | `/brand`, `/_next/image` refreshed in the background (240 kept) | not stored |
| Never touched | `/api`, `/admin`, `/counter` | everything but navigations and build files |
| New release | reloads itself when nobody is typing, recording or in a dialog (or once in the background) | a strip «نسخه‌ی تازه آمد • تازه کن» (a room may hold unsaved work) |

- Both workers are built in `lib/pwa.ts` and carry the build id (`.next/BUILD_ID`), so every
  release is a new worker; they `skipWaiting` and claim their pages; `ui/ServiceWorker`
  registers them (production and secure contexts only: `localhost` or HTTPS, not a LAN IP over
  http) and checks for a release whenever the app comes back to the front.
- `ui/InstallApp` offers the browser's install sheet (Android, desktop Chrome/Edge) or the
  iPhone's «Add to Home Screen» steps: in the site's footer and on the staff space's first page.
  The homepage ends with a whole section for it, «آبی روی گوشی» (`modules/site/components/HomeInstall.tsx`,
  just above the footer and outside the order «صفحه اول» sets; the footer's key hides there). Both share
  one listener for the browser's offer (`ui/InstallApp/useInstall.ts`). The installed site app is named «آبی اسپیس کافه»
  under its icon (manifest `short_name`, `appleWebApp.title`); its icon «شب بندر» is drawn from the vector
  logo by `scripts/app-icon.cjs` into `public/brand/app/abi-*.png`.
- **The staff space on its own subdomain later** (e.g. `pishkhan.<domain>`): serve the same app
  there and send `/` to `/counter`; the manifest, worker and every link already live under
  `/counter`, so nothing else changes. Its cookies then stay on that host.

## Deployment

1. Provision Postgres 15+ and an S3-compatible bucket (private; e.g. ArvanCloud Object Storage).
2. Build: `docker build --build-arg DATABASE_URL=… --build-arg PAYLOAD_SECRET=… --build-arg NEXT_PUBLIC_SITE_URL=https://… .`
   (the build renders pages from the database).
3. Run the image with the same env vars at runtime (see `apps/web/.env.example`), behind a
   TLS reverse proxy; set `TRUSTED_PROXY_HOPS` to the number of proxies in front.
4. Create the first admin (`SEED_ADMIN_*` + `npm run seed`, or the admin's first-user screen).
5. Run the game server beside it: `docker build --target games -t abi-games .`, with
   `GAMES_SECRET` (or the same `PAYLOAD_SECRET`), optionally `REDIS_URL`, and its address for
   browsers in the site's `GAMES_PUBLIC_URL` (e.g. `wss://games.<domain>`, or a `/games-ws` path
   on the same proxy).
6. Configure an email adapter in `payload.config.ts` when SMTP is available (moderation
   notifications are logged until then).
