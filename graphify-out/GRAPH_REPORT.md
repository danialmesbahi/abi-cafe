# Graph Report - Abi Cafe  (2026-10-10)

## Corpus Check
- 376 files · ~200,954 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2251 nodes · 5592 edges · 151 communities (131 shown, 20 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 98 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8d6fe968`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- getPayloadClient
- journal/[slug]/page.tsx
- payload.ts
- Hall.ts
- dependencies
- devDependencies
- compilerOptions
- security.ts
- Shell.tsx
- pwa.ts
- PasswordForm.tsx
- Gramophone.tsx
- PageLoading.tsx
- Tapes.tsx
- scripts
- Logbook.tsx
- session.ts
- PricesRoom.tsx
- games.ts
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
- SailNav.tsx
- contracts/package.json
- og
- ItemCard.tsx
- [locale]/layout.tsx
- persianText.ts
- MenuDesk.tsx
- jsonld.tsx
- CLAUDE.md (project instructions for Claude)
- Crate.tsx
- payload.config.ts
- next.config.ts
- Notebook.tsx
- counter/page.tsx
- Surveys.ts
- counter/actions.ts
- toFaDigits
- [locale]/menu/page.tsx
- holds
- trayStore.ts
- manifest.webmanifest/route.ts
- Insights.tsx
- counter/layout.tsx
- Architecture doc
- tokens/package.json
- import-music.ts
- helpers.ts
- relativeUrl
- access.ts
- web/package.json
- RecordFlow.tsx
- اتاق‌ها (staff rooms, one per door)
- games/package.json
- ModerationPanel.tsx
- MyCard.tsx
- MenuExperience.tsx
- tokens/src/index.ts
- SeasonFeature.tsx
- [locale]/not-found.tsx
- a11y.spec.ts
- home/data.ts
- RecordFlow
- proxy.ts
- SignboardRoom.tsx
- llms.ts
- TicketBooth.tsx
- shot.mjs
- globals.ts
- faNum
- passes.ts
- members.ts
- [...slug]/route.ts
- compilerOptions
- payload
- @payloadcms/db-postgres
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- journal/blocks.ts
- menu/actions.ts
- @payloadcms/ui
- ShopWindow.tsx
- zod
- persian.ts
- content/blocks.ts
- route.tsx
- Voices.ts
- games/actions.ts
- MenuHero.tsx
- [locale]/page.tsx
- menu/queries.ts
- demo-voices.ts
- jalali.ts
- SectionOrder.tsx
- collections.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- season.spec.ts
- useToast
- login/page.tsx
- یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶)
- [[...segments]]/page.tsx
- migrations/index.ts
- [[...segments]]/not-found.tsx
- MenuDesk
- MenuItems.ts
- Never invent café facts (prices, address, hours)
- @abi/contracts
- AGENTS.md
- @colyseus/sdk
- cross-env
- @payloadcms/richtext-lexical
- @payloadcms/storage-s3
- react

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
- `Access always checked on the server, not by hiding buttons` --references--> `actor()`  [INFERRED]
  docs/phase2-design-fa.md → apps/web/src/modules/counter/rooms/server.ts
- `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)` --semantically_similar_to--> `Never invent café facts (prices, address, hours)`  [INFERRED] [semantically similar]
  docs/team-workflow-fa.md → CLAUDE.md
- `CLAUDE.md (project instructions for Claude)` --references--> `actor()`  [EXTRACTED]
  CLAUDE.md → apps/web/src/modules/counter/rooms/server.ts
- `Room actions re-check keys server-side and write via Local API with overrideAccess:false` --references--> `actor()`  [EXTRACTED]
  docs/architecture.md → apps/web/src/modules/counter/rooms/server.ts
- `Adding future modules (store, artists, events, membership)` --semantically_similar_to--> `Adding a staff area: key -> door -> room -> collection access`  [INFERRED] [semantically similar]
  docs/architecture.md → CLAUDE.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Shared hot-spot files requiring coordination** — apps_web_src_payload_config, apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_proxy, apps_web_next_config, docs_architecture_packages_tokens [EXTRACTED 1.00]
- **Adding a staff area: key, door, room, actor guard** — apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_modules_counter_rooms_server_actor, claude_adding_area_procedure, docs_architecture_adding_future_modules, docs_phase2_design_fa_access_keys [INFERRED 0.85]
- **Today-only state that expires by Tehran date** — docs_phase2_design_fa_today_expiry_principle, docs_phase2_design_fa_menuitems_soldout, docs_phase2_design_fa_todayboard, docs_staff_guide_fa_chalkboard_room, apps_web_src_lib_tehran [INFERRED 0.85]

## Communities (151 total, 20 thin omitted)

### Community 0 - "getPayloadClient"
Cohesion: 0.17
Nodes (36): getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), deleteCategoryAction(), deleteItemAction(), deleteShelfAction(), reorderCategoriesAction() (+28 more)

### Community 1 - "journal/[slug]/page.tsx"
Cohesion: 0.18
Nodes (16): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar() (+8 more)

### Community 2 - "payload.ts"
Cohesion: 0.11
Nodes (28): LAYOUTS, openStoryAction(), Story, Block, Desk, getStoryBody(), getWritingDesk(), idOf() (+20 more)

### Community 3 - "Hall.ts"
Cohesion: 0.06
Nodes (32): port, server, Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay() (+24 more)

### Community 4 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/tokens, dependencies, @abi/tokens, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 5 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 6 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 7 - "security.ts"
Cohesion: 0.10
Nodes (44): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+36 more)

### Community 8 - "Shell.tsx"
Cohesion: 0.14
Nodes (22): dynamic, MePage(), metadata, badgesAction(), BadgeContext, Badges, FrameGate(), useBadges() (+14 more)

### Community 9 - "pwa.ts"
Cohesion: 0.32
Nodes (9): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+1 more)

### Community 10 - "PasswordForm.tsx"
Cohesion: 0.14
Nodes (14): LoginResult, PasswordResult, Eye(), JsFlag(), PenIcon(), LockIcon(), NewLockIcon(), NightField() (+6 more)

### Community 11 - "Gramophone.tsx"
Cohesion: 0.07
Nodes (51): useSitePath(), AnalyticsTracker(), setSource(), ARM, breathes(), Crate, Gramophone(), HORN (+43 more)

### Community 13 - "Tapes.tsx"
Cohesion: 0.12
Nodes (36): formatDayMonth(), formatDuration(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice (+28 more)

### Community 14 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 15 - "Logbook.tsx"
Cohesion: 0.27
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 16 - "session.ts"
Cohesion: 0.07
Nodes (41): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+33 more)

### Community 17 - "PricesRoom.tsx"
Cohesion: 0.12
Nodes (26): faMoney(), MoneyInput(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant (+18 more)

### Community 18 - "games.ts"
Cohesion: 0.07
Nodes (37): metadata, GamePasses, centre(), DoozState, DoozTable(), Player, Tag(), claim() (+29 more)

### Community 19 - "contracts/src/index.ts"
Cohesion: 0.15
Nodes (13): ANALYTICS_EVENTS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, memberCodeSchema, MemberProfileInput, spamGuard (+5 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (16): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod) (+8 more)

### Community 21 - "qr.ts"
Cohesion: 0.15
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 22 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 23 - "members/server.ts"
Cohesion: 0.09
Nodes (39): DELETE(), dynamic, GET(), dynamic, MePage(), metadata, codeHashOf(), CodeResult (+31 more)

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
Cohesion: 0.11
Nodes (25): KeyBoard(), label(), NewPersonSheet(), ordered(), PersonSheet(), PersonVM, roleOf(), TAG_HEX (+17 more)

### Community 29 - "src/constants.ts"
Cohesion: 0.09
Nodes (40): flush(), getSource(), optedOut(), queue, sessionId(), track(), KEPT, WebVitals() (+32 more)

### Community 30 - "SailNav.tsx"
Cohesion: 0.14
Nodes (13): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteFooter(), SiteHeader() (+5 more)

### Community 31 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 32 - "og"
Cohesion: 0.15
Nodes (16): metadata, metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage() (+8 more)

### Community 33 - "ItemCard.tsx"
Cohesion: 0.28
Nodes (16): formatPrice(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks(), needsChoice(), Pick (+8 more)

### Community 34 - "[locale]/layout.tsx"
Cohesion: 0.29
Nodes (9): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), getPriceRange, getSiteSettings (+1 more)

### Community 35 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 36 - "MenuDesk.tsx"
Cohesion: 0.11
Nodes (19): Desk, DeskCategory, DeskItem, ING, INK_HEX, STATUS, Tab, TABS (+11 more)

### Community 37 - "jsonld.tsx"
Cohesion: 0.14
Nodes (19): robots(), AboutPage(), generateMetadata(), revalidate, metadata, revalidate, VoicesPage(), globalChange() (+11 more)

### Community 38 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.13
Nodes (21): CLAUDE.md (project instructions for Claude), Secrets and per-developer local data rules, docker-compose.yml (local infra), SeaweedFS S3 gateway service (:8333), S3-compatible object storage for images/audio (access-checked voice file route), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist) (+13 more)

### Community 39 - "Crate.tsx"
Cohesion: 0.20
Nodes (15): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+7 more)

### Community 40 - "payload.config.ts"
Cohesion: 0.09
Nodes (18): Item, MEALS, Args, SECURE_COOKIES, AnalyticsEvents, Posts, Authors, group (+10 more)

### Community 41 - "next.config.ts"
Cohesion: 0.29
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 42 - "Notebook.tsx"
Cohesion: 0.07
Nodes (41): Embed(), parseEmbed(), Provider, BlockNode, FigureFields, GalleryFields, QAFields, RichText() (+33 more)

### Community 43 - "counter/page.tsx"
Cohesion: 0.12
Nodes (19): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+11 more)

### Community 44 - "Surveys.ts"
Cohesion: 0.15
Nodes (12): formatSlug(), slugField(), slugify(), MenuCategories, EMBLEMS, HOUR_RE, INKS, common (+4 more)

### Community 45 - "counter/actions.ts"
Cohesion: 0.18
Nodes (25): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+17 more)

### Community 46 - "toFaDigits"
Cohesion: 0.18
Nodes (23): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+15 more)

### Community 47 - "[locale]/menu/page.tsx"
Cohesion: 0.19
Nodes (12): generateMetadata(), MEAL_LABEL, MenuPage(), revalidate, itemsInText(), mentions(), Named, storiesForItems() (+4 more)

### Community 48 - "holds"
Cohesion: 0.12
Nodes (19): getDesk(), Booth(), decide(), dropPhoto(), saveWords(), EraseButton(), MOOD_HEX, Pile (+11 more)

### Community 49 - "trayStore.ts"
Cohesion: 0.20
Nodes (16): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+8 more)

### Community 51 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 52 - "counter/layout.tsx"
Cohesion: 0.14
Nodes (14): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+6 more)

### Community 53 - "Architecture doc"
Cohesion: 0.22
Nodes (11): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, i18n / RTL (Persian default locale, clean URLs, logical properties), Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants) (+3 more)

### Community 54 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 55 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 56 - "helpers.ts"
Cohesion: 0.13
Nodes (10): codes, phone(), tag, adminApi(), BASE, KEEPER, ROOMS, setSeason() (+2 more)

### Community 58 - "relativeUrl"
Cohesion: 0.24
Nodes (13): asMedia(), MediaLike, ORIGIN, relativeUrl(), getPriceBook(), Drizzle, getLogbook(), Row (+5 more)

### Community 59 - "access.ts"
Cohesion: 0.12
Nodes (23): readingMinutes(), audit, computeReadingTime(), allow(), isStaff(), MEDIA_KEYS, nobody(), publishedOrStaff() (+15 more)

### Community 60 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 61 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (27): Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW, LABEL_STEPS (+19 more)

### Community 63 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.16
Nodes (16): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), QrCodes collection (table/poster codes for analytics), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement) (+8 more)

### Community 64 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 66 - "MyCard.tsx"
Cohesion: 0.09
Nodes (24): Naming(), PickGame(), avatarOf(), announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+16 more)

### Community 67 - "MenuExperience.tsx"
Cohesion: 0.15
Nodes (24): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Ink (+16 more)

### Community 68 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 69 - "SeasonFeature.tsx"
Cohesion: 0.24
Nodes (13): Card(), seasonCardClass, SeasonDress(), SeasonFeature(), SeasonLeft(), SeasonPick, SeasonRibbon(), SeasonTile() (+5 more)

### Community 84 - "home/data.ts"
Cohesion: 0.19
Nodes (25): daysBetween(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), toJalali(), tehranDate(), getShelf(), idOf() (+17 more)

### Community 85 - "RecordFlow"
Cohesion: 0.24
Nodes (10): metadata, RecordFlow(), shrinkPhoto(), audio(), beep(), clack(), click(), dialPulses() (+2 more)

### Community 86 - "proxy.ts"
Cohesion: 0.29
Nodes (7): defaultLocale, config, proxy(), withSessionHeaders(), QR short links as rewrites, not redirects (/m/<code>, /s/<survey>/<code>), Room actions re-check keys server-side and write via Local API with overrideAccess:false, Access always checked on the server, not by hiding buttons

### Community 87 - "SignboardRoom.tsx"
Cohesion: 0.38
Nodes (9): Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA, Shift (+1 more)

### Community 88 - "llms.ts"
Cohesion: 0.24
Nodes (9): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+1 more)

### Community 89 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (18): Ticket, at(), Batch, clock, dayKey, PrintStrip(), Showcase(), showCode() (+10 more)

### Community 91 - "globals.ts"
Cohesion: 0.18
Nodes (8): guardFields(), allowField(), ownerOrKeeper(), StaffPhotos, MenuChoices, group, HomePage, SiteSettings

### Community 92 - "faNum"
Cohesion: 0.09
Nodes (27): dynamic, metadata, TodayRoom(), tehranDayLine(), faNum(), ItemEditor(), remove(), save() (+19 more)

### Community 93 - "passes.ts"
Cohesion: 0.14
Nodes (19): dynamic, GET(), dynamic, GamesPage(), metadata, Claim, claimPass(), currentPass() (+11 more)

### Community 94 - "members.ts"
Cohesion: 0.15
Nodes (17): dynamic, MISSES, SignIn(), send(), verify(), memberProfileSchema, memberVerifySchema, latinDigits() (+9 more)

### Community 95 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 97 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+9 more)

### Community 100 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 101 - "journal/blocks.ts"
Cohesion: 0.19
Nodes (17): saveStoryAction(), blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+9 more)

### Community 102 - "menu/actions.ts"
Cohesion: 0.16
Nodes (15): CategoryDraft, CategoryDraftInput, first(), ItemDraft, ItemDraftInput, money, saveShelfAction(), ShelfDraft (+7 more)

### Community 104 - "ShopWindow.tsx"
Cohesion: 0.15
Nodes (11): Pick, Shelf, Window, Picker(), ShopWindow(), SeasonLayer(), SeasonMini(), SeasonPiece (+3 more)

### Community 106 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), toLatinDigits(), weekday

### Community 107 - "content/blocks.ts"
Cohesion: 0.29
Nodes (6): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock

### Community 108 - "route.tsx"
Cohesion: 0.18
Nodes (16): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+8 more)

### Community 109 - "Voices.ts"
Cohesion: 0.15
Nodes (14): href(), Locale, localeMeta, locales, JOURNAL_LISTS, revalidateSite(), SLEEVE_TONES, Tracks (+6 more)

### Community 110 - "games/actions.ts"
Cohesion: 0.29
Nodes (12): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, ticketOf(), TicketState, joinBase(), joinUrl() (+4 more)

### Community 111 - "MenuHero.tsx"
Cohesion: 0.33
Nodes (5): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote()

### Community 112 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (18): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, Daypart, daypartNow(), GREETING, HarborHero() (+10 more)

### Community 113 - "menu/queries.ts"
Cohesion: 0.21
Nodes (13): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), FlavorMap, DietTag, Ingredient (+5 more)

### Community 115 - "demo-voices.ts"
Cohesion: 0.38
Nodes (6): Demo, DEMOS, dirname, hum(), ref(), run()

### Community 116 - "jalali.ts"
Cohesion: 0.38
Nodes (12): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+4 more)

### Community 117 - "SectionOrder.tsx"
Cohesion: 0.31
Nodes (8): glide(), HOLDS, label(), SectionOrder(), HOME_SECTION_LABELS, HOME_SECTIONS, homeOrder(), HomeSection

### Community 118 - "collections.ts"
Cohesion: 0.18
Nodes (9): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, VoicePhotos (+1 more)

### Community 119 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.18
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 120 - "season.spec.ts"
Cohesion: 0.31
Nodes (8): addMonths(), monthsRange(), MONTH_THEMES, lastYear, MORE, now, OFF, thisMonth

### Community 121 - "useToast"
Cohesion: 0.47
Nodes (4): setNameAction(), NameEditor(), PasswordForm(), useToast()

### Community 122 - "login/page.tsx"
Cohesion: 0.50
Nodes (4): dynamic, LoginPage(), metadata, safeNext()

### Community 123 - "یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶)"
Cohesion: 0.40
Nodes (4): سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶)

### Community 127 - "MenuDesk"
Cohesion: 0.50
Nodes (4): blank(), MenuDesk(), moveCat(), moveItem()

### Community 128 - "MenuItems.ts"
Cohesion: 0.22
Nodes (7): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), INGREDIENTS, ITEM_STATUS

### Community 129 - "Never invent café facts (prices, address, hours)"
Cohesion: 0.50
Nodes (4): Never invent café facts (prices, address, hours), SiteSettings hoursExceptions (closures, special hours), Nothing fabricated is published, سر در (café settings room: hours on brass plate, address, map)

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **568 isolated node(s):** `name`, `version`, `private`, `type`, `description` (+563 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `journal/[slug]/page.tsx`, `payload.ts`, `security.ts`, `Shell.tsx`, `session.ts`, `PricesRoom.tsx`, `members/server.ts`, `keys.ts`, `og`, `[locale]/layout.tsx`, `jsonld.tsx`, `Crate.tsx`, `Notebook.tsx`, `counter/page.tsx`, `counter/actions.ts`, `toFaDigits`, `[locale]/menu/page.tsx`, `holds`, `relativeUrl`, `home/data.ts`, `SignboardRoom.tsx`, `llms.ts`, `faNum`, `passes.ts`, `journal/blocks.ts`, `menu/actions.ts`, `route.tsx`, `games/actions.ts`, `[locale]/page.tsx`, `menu/queries.ts`, `useToast`?**
  _High betweenness centrality (0.131) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `journal/[slug]/page.tsx`, `Shell.tsx`, `Gramophone.tsx`, `Tapes.tsx`, `games.ts`, `keys.ts`, `src/constants.ts`, `og`, `ItemCard.tsx`, `MenuDesk.tsx`, `counter/page.tsx`, `trayStore.ts`, `RecordFlow.tsx`, `MyCard.tsx`, `MenuExperience.tsx`, `SeasonFeature.tsx`, `home/data.ts`, `RecordFlow`, `TicketBooth.tsx`, `members.ts`, `persian.ts`, `route.tsx`, `[locale]/page.tsx`, `menu/queries.ts`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `getPayloadClient`, `Never invent café facts (prices, address, hours)`, `payload.ts`, `keys.ts`, `کار تیمی (Team workflow guide)`, `Architecture doc`, `proxy.ts`, `TicketBooth.tsx`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `faNum`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _568 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `payload.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11201079622132254 - nodes in this community are weakly interconnected._
- **Should `Hall.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05901639344262295 - nodes in this community are weakly interconnected._