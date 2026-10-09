# Graph Report - Abi Cafe  (2026-10-10)

## Corpus Check
- 378 files · ~201,309 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2257 nodes · 5596 edges · 154 communities (132 shown, 22 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 98 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `98587987`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- getPayloadClient
- journal/[slug]/page.tsx
- relativeUrl
- Dooz.ts
- dependencies
- devDependencies
- compilerOptions
- security.ts
- Shell.tsx
- pwa.ts
- [slug]/route.ts
- player.ts
- PageLoading.tsx
- Tapes.tsx
- scripts
- reports/page.tsx
- session.ts
- faNum
- HallView.tsx
- contracts/src/index.ts
- کار تیمی (Team workflow guide)
- qr.ts
- scripts
- members/server.ts
- seed.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- preview-main.mjs
- keys.ts
- src/constants.ts
- SiteFooter.tsx
- contracts/package.json
- surveys/[slug]/page.tsx
- ItemSheet.tsx
- Hall.ts
- persianText.ts
- MenuDesk.tsx
- jsonld.tsx
- CLAUDE.md (project instructions for Claude)
- Crate.tsx
- payload.config.ts
- next.config.ts
- Notebook.tsx
- counter/me/page.tsx
- Surveys.ts
- counter/actions.ts
- og
- [locale]/menu/page.tsx
- Booth.tsx
- trayStore.ts
- manifest.webmanifest/route.ts
- Insights.tsx
- [locale]/layout.tsx
- Architecture doc
- tokens/package.json
- import-music.ts
- helpers.ts
- voices/queries.ts
- access.ts
- web/package.json
- RecordFlow.tsx
- Morning daily job (archive board, expire sold-out, roll up stats)
- games/package.json
- ModerationPanel.tsx
- MyCard.tsx
- MenuExperience.tsx
- tokens/src/index.ts
- SeasonFeature.tsx
- [locale]/not-found.tsx
- a11y.spec.ts
- home/data.ts
- sfx.ts
- proxy.ts
- SignboardRoom.tsx
- llms.ts
- TicketBooth.tsx
- shot.mjs
- avatarSrc
- Gramophone.tsx
- passes.ts
- games.ts
- [...slug]/route.ts
- compilerOptions
- payload
- @payloadcms/db-postgres
- اتاق‌ها (staff rooms, one per door)
- WritingDesk.tsx
- Browse.tsx
- @payloadcms/ui
- gameToken.ts
- zod
- persian.ts
- Posts.ts
- route.tsx
- Voices.ts
- payload.ts
- SailNav.tsx
- [locale]/page.tsx
- menu/queries.ts
- demo-voices.ts
- Users.ts
- globals.ts
- collections.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- members/me/route.ts
- MiniPlayer.tsx
- README.md
- یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶)
- toFaDigits
- migrations/index.ts
- [[...segments]]/not-found.tsx
- demo-meals.ts
- MenuItems.ts
- Never invent café facts (prices, address, hours)
- (payload)/layout.tsx
- AGENTS.md
- @colyseus/sdk
- cross-env
- @payloadcms/richtext-lexical
- @payloadcms/storage-s3
- react
- pre-commit
- @abi/tokens
- install-git-hooks.sh

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 139 edges
2. `toFaDigits()` - 77 edges
3. `actor()` - 52 edges
4. `say()` - 47 edges
5. `faNum()` - 36 edges
6. `holds()` - 36 edges
7. `logRoom()` - 33 edges
8. `useToast()` - 31 edges
9. `requireStaff()` - 31 edges
10. `relativeUrl()` - 27 edges

## Surprising Connections (you probably didn't know these)
- `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)` --semantically_similar_to--> `Never invent café facts (prices, address, hours)`  [INFERRED] [semantically similar]
  docs/team-workflow-fa.md → CLAUDE.md
- `CLAUDE.md (project instructions for Claude)` --references--> `actor()`  [EXTRACTED]
  CLAUDE.md → apps/web/src/modules/counter/rooms/server.ts
- `Access always checked on the server, not by hiding buttons` --references--> `actor()`  [INFERRED]
  docs/phase2-design-fa.md → apps/web/src/modules/counter/rooms/server.ts
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Nothing fabricated is published`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/phase2-design-fa.md
- `Adding future modules (store, artists, events, membership)` --semantically_similar_to--> `Adding a staff area: key -> door -> room -> collection access`  [INFERRED] [semantically similar]
  docs/architecture.md → CLAUDE.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Shared hot-spot files requiring coordination** — apps_web_src_payload_config, apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_proxy, apps_web_next_config, docs_architecture_packages_tokens [EXTRACTED 1.00]
- **Adding a staff area: key, door, room, actor guard** — apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_modules_counter_rooms_server_actor, claude_adding_area_procedure, docs_architecture_adding_future_modules, docs_phase2_design_fa_access_keys [INFERRED 0.85]
- **Today-only state that expires by Tehran date** — docs_phase2_design_fa_today_expiry_principle, docs_phase2_design_fa_menuitems_soldout, docs_phase2_design_fa_todayboard, docs_staff_guide_fa_chalkboard_room, apps_web_src_lib_tehran [INFERRED 0.85]

## Communities (154 total, 22 thin omitted)

### Community 0 - "getPayloadClient"
Cohesion: 0.13
Nodes (47): getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), saveStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction() (+39 more)

### Community 1 - "journal/[slug]/page.tsx"
Cohesion: 0.12
Nodes (24): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+16 more)

### Community 2 - "relativeUrl"
Cohesion: 0.20
Nodes (15): dynamic, JournalRoom(), metadata, dynamic, metadata, MusicRoom(), relativeUrl(), getWritingDesk() (+7 more)

### Community 3 - "Dooz.ts"
Cohesion: 0.15
Nodes (12): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+4 more)

### Community 4 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 5 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 6 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 7 - "security.ts"
Cohesion: 0.12
Nodes (38): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), dynamic (+30 more)

### Community 8 - "Shell.tsx"
Cohesion: 0.12
Nodes (24): CounterLayout(), metadata, viewport, dynamic, LoginPage(), metadata, safeNext(), badgesAction() (+16 more)

### Community 9 - "pwa.ts"
Cohesion: 0.32
Nodes (9): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+1 more)

### Community 10 - "[slug]/route.ts"
Cohesion: 0.16
Nodes (16): dynamic, LIMIT_SCALE, Embed(), parseEmbed(), Provider, getOpenSurveys(), isSurveyOpen(), PublicQuestion (+8 more)

### Community 11 - "player.ts"
Cohesion: 0.16
Nodes (21): MiniPlayer(), AudioKind, el(), idle(), initial, listeners, nextTrack(), Playable (+13 more)

### Community 13 - "Tapes.tsx"
Cohesion: 0.19
Nodes (21): formatDayMonth(), formatDuration(), RowFace(), START, PhotoView(), seekVoice, setVoiceSteps(), toggleVoice() (+13 more)

### Community 14 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 15 - "reports/page.tsx"
Cohesion: 0.16
Nodes (16): dynamic, metadata, ReportsRoom(), Drizzle, getLogbook(), Logbook, Row, dayLabel() (+8 more)

### Community 16 - "session.ts"
Cohesion: 0.08
Nodes (38): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, KeysPage() (+30 more)

### Community 17 - "faNum"
Cohesion: 0.05
Nodes (62): normalizeFa(), searchKey(), toLatinDigits(), Pick, Shelf, Window, glide(), HOLDS (+54 more)

### Community 18 - "HallView.tsx"
Cohesion: 0.13
Nodes (18): Invite, GuestPass, clock, CLOSED, dayKey, HallView(), until(), Closed (+10 more)

### Community 19 - "contracts/src/index.ts"
Cohesion: 0.12
Nodes (18): deviceOf(), dynamic, POST(), dynamic, MISSES, analyticsBatchSchema, analyticsEventSchema, answerValueSchema (+10 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (14): CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), Secrets and per-developer local data rules, docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), S3-compatible object storage for images/audio (access-checked voice file route) (+6 more)

### Community 21 - "qr.ts"
Cohesion: 0.15
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 22 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 23 - "members/server.ts"
Cohesion: 0.10
Nodes (28): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar (+20 more)

### Community 25 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 26 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+9 more)

### Community 27 - "preview-main.mjs"
Cohesion: 0.16
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 28 - "keys.ts"
Cohesion: 0.18
Nodes (17): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), Door, rank(), RING_ORDER, Room, ROOMS, KEY_NAMES, KeyHolder (+9 more)

### Community 29 - "src/constants.ts"
Cohesion: 0.10
Nodes (37): flush(), getSource(), optedOut(), queue, sessionId(), track(), KEPT, WebVitals() (+29 more)

### Community 30 - "SiteFooter.tsx"
Cohesion: 0.24
Nodes (7): NAV, NavKey, SiteFooter(), InstallApp(), InstallPrompt, LABEL, Logo()

### Community 31 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 32 - "surveys/[slug]/page.tsx"
Cohesion: 0.47
Nodes (5): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSurveyBySlug()

### Community 33 - "ItemSheet.tsx"
Cohesion: 0.29
Nodes (15): formatPrice(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks(), needsChoice(), Pick (+7 more)

### Community 34 - "Hall.ts"
Cohesion: 0.17
Nodes (8): clear(), Guest, GuestT, Hall, HallState, GAMES, isReadyGame(), GuestClaims

### Community 35 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 36 - "MenuDesk.tsx"
Cohesion: 0.10
Nodes (22): Desk, DeskCategory, DeskItem, blank(), ING, INK_HEX, STATUS, Tab (+14 more)

### Community 37 - "jsonld.tsx"
Cohesion: 0.23
Nodes (10): robots(), AboutPage(), metadata, revalidate, VoicesPage(), DAY_MAP, ORG_ID, SITE_ID (+2 more)

### Community 38 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.25
Nodes (11): CLAUDE.md (project instructions for Claude), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Illustration, not photography (one house style), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off) (+3 more)

### Community 39 - "Crate.tsx"
Cohesion: 0.15
Nodes (18): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet(), Crate() (+10 more)

### Community 40 - "payload.config.ts"
Cohesion: 0.14
Nodes (12): Args, Authors, group, JournalCategories, Tags, notifyVoiceTask, purgeAnalyticsTask, SLEEVE_TONES (+4 more)

### Community 41 - "next.config.ts"
Cohesion: 0.25
Nodes (6): csp, dirname, httpsSite, nextConfig, securityHeaders, Next.js and Payload gotchas (use client split, zod-free client, push vs migrations)

### Community 42 - "Notebook.tsx"
Cohesion: 0.11
Nodes (26): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), blankQ(), Builder(), dayOf() (+18 more)

### Community 43 - "counter/me/page.tsx"
Cohesion: 0.11
Nodes (22): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+14 more)

### Community 44 - "Surveys.ts"
Cohesion: 0.12
Nodes (18): href(), Locale, localeMeta, locales, formatSlug(), slugField(), JOURNAL_LISTS, revalidateSite() (+10 more)

### Community 45 - "counter/actions.ts"
Cohesion: 0.06
Nodes (57): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+49 more)

### Community 46 - "og"
Cohesion: 0.14
Nodes (29): generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf() (+21 more)

### Community 47 - "[locale]/menu/page.tsx"
Cohesion: 0.18
Nodes (12): MEAL_LABEL, MenuPage(), revalidate, lexicalToPlainText(), LexNode, itemsInText(), mentions(), Named (+4 more)

### Community 48 - "Booth.tsx"
Cohesion: 0.13
Nodes (18): eraseVoiceAction(), voiceWordsAction(), Booth(), decide(), dropPhoto(), saveWords(), EraseButton(), MOOD_HEX (+10 more)

### Community 49 - "trayStore.ts"
Cohesion: 0.20
Nodes (16): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+8 more)

### Community 51 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 52 - "[locale]/layout.tsx"
Cohesion: 0.11
Nodes (21): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin, generateMetadata(), SiteLayout() (+13 more)

### Community 53 - "Architecture doc"
Cohesion: 0.16
Nodes (15): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), i18n / RTL (Persian default locale, clean URLs, logical properties), Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants) (+7 more)

### Community 54 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 55 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 56 - "helpers.ts"
Cohesion: 0.13
Nodes (9): codes, phone(), tag, adminApi(), BASE, KEEPER, ROOMS, created (+1 more)

### Community 58 - "voices/queries.ts"
Cohesion: 0.43
Nodes (7): getPublicVoices(), photoOf(), playCounts(), PublicVoice, TapeLike, VoiceMood, VoiceTheme

### Community 59 - "access.ts"
Cohesion: 0.13
Nodes (16): guardFields(), AnalyticsEvents, allow(), allowField(), isStaff(), MEDIA_KEYS, nobody(), publishedOrStaff() (+8 more)

### Community 60 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 61 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (26): metadata, Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+18 more)

### Community 63 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 64 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 66 - "MyCard.tsx"
Cohesion: 0.07
Nodes (33): announceCard(), CardFace(), ERRORS, MyCard(), Profile(), pick(), SignIn(), send() (+25 more)

### Community 67 - "MenuExperience.tsx"
Cohesion: 0.11
Nodes (29): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Daypart (+21 more)

### Community 68 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 69 - "SeasonFeature.tsx"
Cohesion: 0.24
Nodes (13): Card(), seasonCardClass, SeasonDress(), SeasonFeature(), SeasonLeft(), SeasonPick, SeasonRibbon(), SeasonTile() (+5 more)

### Community 84 - "home/data.ts"
Cohesion: 0.07
Nodes (62): dynamic, metadata, TodayRoom(), addMonths(), BREAKS, d2g(), d2j(), daysBetween() (+54 more)

### Community 85 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 86 - "proxy.ts"
Cohesion: 0.40
Nodes (5): defaultLocale, config, proxy(), withSessionHeaders(), QR short links as rewrites, not redirects (/m/<code>, /s/<survey>/<code>)

### Community 87 - "SignboardRoom.tsx"
Cohesion: 0.38
Nodes (9): Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA, Shift (+1 more)

### Community 88 - "llms.ts"
Cohesion: 0.15
Nodes (16): GET(), revalidate, GET(), revalidate, globalChange(), lastChange(), newest(), Payload (+8 more)

### Community 89 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (26): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, at() (+18 more)

### Community 91 - "avatarSrc"
Cohesion: 0.15
Nodes (15): centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO(), MarkX() (+7 more)

### Community 92 - "Gramophone.tsx"
Cohesion: 0.16
Nodes (17): ARM, breathes(), Crate, Gramophone(), HORN, PLATTER, reduced(), TONE (+9 more)

### Community 93 - "passes.ts"
Cohesion: 0.14
Nodes (18): dynamic, GamesPage(), metadata, Claim, claimPass(), currentPass(), GuestPass, hashCode() (+10 more)

### Community 94 - "games.ts"
Cohesion: 0.16
Nodes (13): metadata, GamePasses, claim(), Door(), go(), ERRORS, GamesApp(), Naming() (+5 more)

### Community 95 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 97 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+9 more)

### Community 100 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (11): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), میز کار منو (menu workbench: category stamps, item cards, guest preview), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 101 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (27): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+19 more)

### Community 102 - "Browse.tsx"
Cohesion: 0.23
Nodes (14): Browse(), Finding, anyHeard(), CALM, inSection(), matches(), Section, SECTION_NAMES (+6 more)

### Community 104 - "gameToken.ts"
Cohesion: 0.18
Nodes (11): port, server, token(), until(), wait(), gamesSecret(), sign(), signGuestToken() (+3 more)

### Community 106 - "persian.ts"
Cohesion: 0.25
Nodes (5): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday

### Community 107 - "Posts.ts"
Cohesion: 0.20
Nodes (10): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+2 more)

### Community 108 - "route.tsx"
Cohesion: 0.19
Nodes (15): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+7 more)

### Community 109 - "Voices.ts"
Cohesion: 0.20
Nodes (10): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, PUBLIC_STATUSES, VOICE_STATUS (+2 more)

### Community 110 - "payload.ts"
Cohesion: 0.22
Nodes (9): LAYOUTS, openStoryAction(), Story, getStoryBody(), Done, SurveyWords, toBlocks(), TYPES (+1 more)

### Community 111 - "SailNav.tsx"
Cohesion: 0.21
Nodes (9): useSitePath(), AnalyticsTracker(), setSource(), HeaderShell(), Move, MOVES, SailNav(), SiteHeader() (+1 more)

### Community 112 - "[locale]/page.tsx"
Cohesion: 0.14
Nodes (17): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, getRecords(), Daypart, daypartNow(), GREETING (+9 more)

### Community 113 - "menu/queries.ts"
Cohesion: 0.21
Nodes (13): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), FlavorMap, DietTag, Ingredient (+5 more)

### Community 115 - "demo-voices.ts"
Cohesion: 0.38
Nodes (6): Demo, DEMOS, dirname, hum(), ref(), run()

### Community 116 - "Users.ts"
Cohesion: 0.16
Nodes (13): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+5 more)

### Community 117 - "globals.ts"
Cohesion: 0.33
Nodes (6): group, HomePage, SiteSettings, HOME_SECTION_LABELS, HOME_SECTIONS, homeOrder()

### Community 118 - "collections.ts"
Cohesion: 0.18
Nodes (9): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, VoicePhotos (+1 more)

### Community 119 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.18
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 120 - "members/me/route.ts"
Cohesion: 0.25
Nodes (11): DELETE(), dynamic, GET(), dynamic, MePage(), metadata, currentMember(), deleteMember() (+3 more)

### Community 121 - "MiniPlayer.tsx"
Cohesion: 0.23
Nodes (10): Bars(), ChevronEnd(), ChevronStart(), CloseIcon(), GridIcon(), IconProps, NextIcon(), PauseIcon() (+2 more)

### Community 122 - "README.md"
Cohesion: 0.25
Nodes (7): PR template (pull_request_template.md), Phones first (44px controls, Safari/WebKit in tests), QrCodes collection (table/poster codes for analytics), دفتر نظرها (surveys room: results, QR, Excel export), allowedDevOrigins for phone testing on LAN, QR card generator (npm run qr), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 123 - "یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶)"
Cohesion: 0.40
Nodes (4): سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶)

### Community 124 - "toFaDigits"
Cohesion: 0.32
Nodes (6): metadata, revalidate, SurveysPage(), toFaDigits(), DAY_FA, OpeningHours()

### Community 128 - "MenuItems.ts"
Cohesion: 0.25
Nodes (6): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), ITEM_STATUS

### Community 129 - "Never invent café facts (prices, address, hours)"
Cohesion: 0.50
Nodes (4): Never invent café facts (prices, address, hours), SiteSettings hoursExceptions (closures, special hours), Nothing fabricated is published, سر در (café settings room: hours on brass plate, address, map)

### Community 151 - "pre-commit"
Cohesion: 0.50
Nodes (3): pre-commit script, GRAPHIFY_MAX_WORKERS, PYTHONHASHSEED

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **569 isolated node(s):** `name`, `version`, `private`, `type`, `description` (+564 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `journal/[slug]/page.tsx`, `relativeUrl`, `security.ts`, `Shell.tsx`, `[slug]/route.ts`, `reports/page.tsx`, `session.ts`, `faNum`, `contracts/src/index.ts`, `members/server.ts`, `keys.ts`, `surveys/[slug]/page.tsx`, `Crate.tsx`, `Notebook.tsx`, `counter/me/page.tsx`, `counter/actions.ts`, `og`, `[locale]/menu/page.tsx`, `Booth.tsx`, `[locale]/layout.tsx`, `voices/queries.ts`, `home/data.ts`, `SignboardRoom.tsx`, `llms.ts`, `TicketBooth.tsx`, `Gramophone.tsx`, `passes.ts`, `payload.ts`, `[locale]/page.tsx`, `menu/queries.ts`, `members/me/route.ts`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `journal/[slug]/page.tsx`, `Shell.tsx`, `Tapes.tsx`, `faNum`, `keys.ts`, `src/constants.ts`, `MenuDesk.tsx`, `counter/me/page.tsx`, `og`, `trayStore.ts`, `RecordFlow.tsx`, `MyCard.tsx`, `MenuExperience.tsx`, `SeasonFeature.tsx`, `home/data.ts`, `TicketBooth.tsx`, `Gramophone.tsx`, `games.ts`, `Browse.tsx`, `persian.ts`, `route.tsx`, `menu/queries.ts`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `getPayloadClient`, `Never invent café facts (prices, address, hours)`, `README.md`, `next.config.ts`, `payload.ts`, `faNum`, `home/data.ts`, `کار تیمی (Team workflow guide)`, `proxy.ts`, `Architecture doc`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `keys.ts`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _569 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `getPayloadClient` be split into smaller, more focused modules?**
  _Cohesion score 0.12571428571428572 - nodes in this community are weakly interconnected._
- **Should `journal/[slug]/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12298387096774194 - nodes in this community are weakly interconnected._