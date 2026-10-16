# Graph Report - Abi Cafe  (2026-10-17)

## Corpus Check
- 468 files · ~258,758 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 79 file(s) not represented in the graph (top: .css 67, (none) 7, .example 2)

## Summary
- 2891 nodes · 8114 edges · 152 communities (121 shown, 31 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 103 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5006422e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- passes.ts
- Gramophone.tsx
- PhoneCorner.tsx
- Shell.tsx
- payload
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SailNav.tsx
- route.tsx
- dependencies
- games.ts
- TicketBooth.tsx
- toFaDigits
- Tapes.tsx
- payload.config.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- persian.ts
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- PricesRoom.tsx
- Shell.tsx
- useToast
- ItemSheet.tsx
- faNum
- PasswordForm.tsx
- Posts.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Morning daily job (archive board, expire sold-out, roll up stats)
- doors.ts
- track
- src/constants.ts
- SailNav.tsx
- seed.ts
- [locale]/layout.tsx
- trayStore.ts
- jsonld.tsx
- season.ts
- Voices.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- player.ts
- requireStaff
- session.ts
- contracts/package.json
- compilerOptions
- menu/queries.ts
- security.ts
- access.ts
- WaysTable.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- Hall.ts
- web/package.json
- Hall.ts
- revalidate.ts
- SurveyRunner.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- reports/page.tsx
- next
- pwa.ts
- RecordFlow.tsx
- کار تیمی (Team workflow guide)
- اتاق‌ها (staff rooms, one per door)
- SignboardRoom.tsx
- Crate.tsx
- update.sh
- EngineRoom.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- Insights.tsx
- llms.ts
- next.config.ts
- games/actions.ts
- views.tsx
- Tapes.tsx
- contracts/src/index.ts
- (payload)/layout.tsx
- setup-password.sh
- tokens/package.json
- KeyBoard.tsx
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- dotenv
- llms.ts
- TasksRoom.tsx
- relativeUrl
- keys.ts
- SurveyResults.tsx
- devDependencies
- engine/page.tsx
- shot.mjs
- qr.ts
- payload.ts
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- proxy.ts
- @payloadcms/db-postgres
- engine/sections.ts
- src/constants.ts
- install.sh
- @playwright/test
- matchScore
- migrations/index.ts
- config.ts
- boot.ts
- Notebook.tsx
- voices/constants.ts
- dependencies
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- voice.spec.ts
- install-git-hooks.sh
- AGENTS.md
- fonts.ts
- cdn-mode.sh
- engine-setup.sh
- scripts
- devDependencies
- flow.test.ts
- serverErrors.ts
- LiveRefresh.tsx
- AnalyticsTracker.tsx
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 160 edges
2. `next` - 126 edges
3. `toFaDigits()` - 100 edges
4. `react` - 95 edges
5. `actor()` - 60 edges
6. `say()` - 55 edges
7. `faNum()` - 51 edges
8. `payload` - 44 edges
9. `MenuDesk()` - 41 edges
10. `holds()` - 38 edges

## Surprising Connections (you probably didn't know these)
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md

## Import Cycles
- None detected.

## Communities (152 total, 31 thin omitted)

### Community 0 - "passes.ts"
Cohesion: 0.09
Nodes (31): JoinPage(), metadata, dynamic, GamesPage(), metadata, gamesUrl(), claim(), Door() (+23 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.12
Nodes (31): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+23 more)

### Community 2 - "PhoneCorner.tsx"
Cohesion: 0.13
Nodes (26): cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut(), easeOut() (+18 more)

### Community 3 - "Shell.tsx"
Cohesion: 0.11
Nodes (28): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+20 more)

### Community 4 - "payload"
Cohesion: 0.15
Nodes (11): Item, MEALS, formatSlug(), slugField(), MenuCategories, common, options, questionBlocks (+3 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (41): DELETE(), dynamic, codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deleteMember(), deviceOf() (+33 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.11
Nodes (50): generateStaticParams(), getPayloadClient, revokePassAction(), saveWindowAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+42 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (30): ArticlePage(), authorLd(), generateMetadata(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN (+22 more)

### Community 8 - "SailNav.tsx"
Cohesion: 0.18
Nodes (16): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+8 more)

### Community 9 - "route.tsx"
Cohesion: 0.18
Nodes (14): asset(), Card, cardFor(), drawable(), GET(), Words(), AboutPage(), generateMetadata() (+6 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "games.ts"
Cohesion: 0.10
Nodes (30): Invite, centre(), DoozState, DoozTable(), Player, Tag(), GuestPass, GameGlyph() (+22 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.17
Nodes (17): at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip(), QrGlyph(), Showcase() (+9 more)

### Community 13 - "toFaDigits"
Cohesion: 0.18
Nodes (24): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+16 more)

### Community 14 - "Tapes.tsx"
Cohesion: 0.13
Nodes (27): formatDayMonth(), Browse(), Finding, RowFace(), PhotoView(), DECK_LIGHT, DECK_WINDOW, nameOf() (+19 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.11
Nodes (18): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+10 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (36): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+28 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.09
Nodes (31): dynamic, MISSES, dynamic, MePage(), metadata, announceCard(), CardFace(), ERRORS (+23 more)

### Community 20 - "persian.ts"
Cohesion: 0.11
Nodes (17): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, Bean(), Cube(), CupDiagram() (+9 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.14
Nodes (17): generateMetadata(), HomePage(), revalidate, getRecords(), HarborHero(), HERO_ART, SpotlightWall(), Daypart (+9 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.18
Nodes (24): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+16 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.14
Nodes (13): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+5 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (33): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+25 more)

### Community 26 - "Shell.tsx"
Cohesion: 0.12
Nodes (20): CounterLayout(), metadata, viewport, dynamic, LoginPage(), metadata, safeNext(), dynamic (+12 more)

### Community 27 - "useToast"
Cohesion: 0.12
Nodes (17): Window, glide(), HOLDS, label(), SectionOrder(), Picker(), ShopWindow(), useToast() (+9 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (39): Steam(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), Gauge(), ING (+31 more)

### Community 29 - "faNum"
Cohesion: 0.13
Nodes (22): faNum(), Board, BoardCategory, BoardItem, BoardShelf, AnnounceSheet(), Entry, Group (+14 more)

### Community 30 - "PasswordForm.tsx"
Cohesion: 0.10
Nodes (24): dynamic, MePage(), metadata, setNameAction(), Eye(), JsFlag(), TAG_FACE, ExitIcon() (+16 more)

### Community 31 - "Posts.ts"
Cohesion: 0.14
Nodes (14): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+6 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.09
Nodes (32): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+24 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 36 - "doors.ts"
Cohesion: 0.24
Nodes (9): Door, doorsFor(), fa(), rank(), RING_ORDER, Room, ROOMS, roomsOf() (+1 more)

### Community 37 - "track"
Cohesion: 0.16
Nodes (16): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+8 more)

### Community 38 - "src/constants.ts"
Cohesion: 0.19
Nodes (18): formatDuration(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress() (+10 more)

### Community 39 - "SailNav.tsx"
Cohesion: 0.15
Nodes (13): CARD_EVENT, CardHint, readCardHint(), CardStamp(), HeaderShell(), NAV, NavKey, Move (+5 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "[locale]/layout.tsx"
Cohesion: 0.15
Nodes (16): generateMetadata(), SiteLayout(), viewport, isLocale(), websiteJsonLd(), swUrl(), OG_IMAGE, ErrorWatch() (+8 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (19): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+11 more)

### Community 43 - "jsonld.tsx"
Cohesion: 0.11
Nodes (19): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+11 more)

### Community 44 - "season.ts"
Cohesion: 0.10
Nodes (50): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+42 more)

### Community 45 - "Voices.ts"
Cohesion: 0.20
Nodes (9): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+1 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (47): faMoney(), Sheet(), Toast, DeskShelf, blank(), CategoriesSheet(), CategoryEditor(), Filters (+39 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.08
Nodes (39): ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay() (+31 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.16
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+4 more)

### Community 49 - "player.ts"
Cohesion: 0.19
Nodes (18): AudioKind, el(), idle(), initial, listeners, nextTrack(), Playable, prevTrack() (+10 more)

### Community 50 - "requireStaff"
Cohesion: 0.07
Nodes (49): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+41 more)

### Community 51 - "session.ts"
Cohesion: 0.10
Nodes (33): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, forgetRate(), ActionResult (+25 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "menu/queries.ts"
Cohesion: 0.14
Nodes (17): ChoiceGroupVM, Menu, DIET_TAGS, DietTag, Emblem, EMBLEM_ART, EMBLEMS, HOUR_RE (+9 more)

### Community 55 - "security.ts"
Cohesion: 0.08
Nodes (51): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+43 more)

### Community 56 - "access.ts"
Cohesion: 0.19
Nodes (13): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+5 more)

### Community 57 - "WaysTable.tsx"
Cohesion: 0.17
Nodes (17): FirstAsk(), HomeAsk(), Facts(), InstaGlyph(), MapBand(), Phone(), Tile(), Way (+9 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "Hall.ts"
Cohesion: 0.17
Nodes (15): port, server, DoozState, PlayerT, Seat, GuestT, HALL_CHANNEL, HallNotice (+7 more)

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 62 - "Hall.ts"
Cohesion: 0.19
Nodes (7): Dooz, DoozPlayer, canPlay(), isFull(), LINES, Mark, winningLine()

### Community 63 - "revalidate.ts"
Cohesion: 0.11
Nodes (25): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+17 more)

### Community 64 - "SurveyRunner.tsx"
Cohesion: 0.18
Nodes (16): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), Answers, Final(), Question(), Stage (+8 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "reports/page.tsx"
Cohesion: 0.19
Nodes (12): Drizzle, Logbook, Row, dayLabel(), DEVICE, fa(), faD(), Logbook() (+4 more)

### Community 68 - "next"
Cohesion: 0.20
Nodes (6): metadata, metadata, revalidate, SurveysPage(), getOpenSurveys(), next

### Community 69 - "pwa.ts"
Cohesion: 0.20
Nodes (13): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+5 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (21): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+13 more)

### Community 71 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+7 more)

### Community 72 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "Crate.tsx"
Cohesion: 0.22
Nodes (16): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+8 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "EngineRoom.tsx"
Cohesion: 0.21
Nodes (14): setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf(), Lever() (+6 more)

### Community 77 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.07
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "llms.ts"
Cohesion: 0.17
Nodes (18): robots(), generateMetadata(), MEAL_LABEL, MenuPage(), revalidate, everything(), globalChange(), lastChange() (+10 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "games/actions.ts"
Cohesion: 0.25
Nodes (14): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, joinBase() (+6 more)

### Community 83 - "views.tsx"
Cohesion: 0.18
Nodes (15): Desk, DeskCategory, DeskItem, BadgesView(), clamp(), FlavorView(), at(), Hours() (+7 more)

### Community 84 - "Tapes.tsx"
Cohesion: 0.23
Nodes (11): START, seekVoice, setVoiceSteps(), toggleVoice(), Stage(), Shared, copyText(), playable() (+3 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (19): token(), ANALYTICS_EVENTS, VOICE_MOODS, VOICE_THEMES, signGuestToken(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema (+11 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "KeyBoard.tsx"
Cohesion: 0.17
Nodes (26): createPersonAction(), keeper(), photoIdOf(), removePhotoAction(), resetPasswordAction(), say(), setActiveAction(), setKeysAction() (+18 more)

### Community 91 - "Hall"
Cohesion: 0.24
Nodes (4): clear(), Guest, Hall, isReadyGame()

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "dotenv"
Cohesion: 0.60
Nodes (3): OFF_MENU, ctx(), main()

### Community 96 - "llms.ts"
Cohesion: 0.23
Nodes (10): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+2 more)

### Community 97 - "TasksRoom.tsx"
Cohesion: 0.10
Nodes (34): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+26 more)

### Community 98 - "relativeUrl"
Cohesion: 0.26
Nodes (9): metadata, revalidate, VoicesPage(), ORG_ID, relativeUrl(), toItemVM(), getPublicVoices(), photoOf() (+1 more)

### Community 99 - "keys.ts"
Cohesion: 0.08
Nodes (30): SECURE_COOKIES, GamePasses, isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete() (+22 more)

### Community 100 - "SurveyResults.tsx"
Cohesion: 0.70
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 103 - "engine/page.tsx"
Cohesion: 0.11
Nodes (25): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+17 more)

### Community 105 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 107 - "payload.ts"
Cohesion: 0.25
Nodes (11): DeskImage, getDesk(), toDeskImage(), CrateRecord, getCrate(), PicturePicker(), send(), shrink() (+3 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 110 - "proxy.ts"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 113 - "engine/sections.ts"
Cohesion: 0.13
Nodes (21): manifest(), lockAction(), SwitchResult, COUNTER_MODES, CounterMode, GUEST_MODES, GuestMode, MODE_LABEL (+13 more)

### Community 114 - "src/constants.ts"
Cohesion: 0.13
Nodes (20): DraftQuestion, NoteSurvey, QType, isSurveyOpen(), PublicQuestion, toPublicSurvey(), aggregateSurvey(), answersOf() (+12 more)

### Community 117 - "@playwright/test"
Cohesion: 0.09
Nodes (13): pages, OWNED, codes, phone(), tag, adminApi(), BASE, isOn() (+5 more)

### Community 119 - "matchScore"
Cohesion: 0.12
Nodes (20): normalizeFa(), searchKey(), toLatinDigits(), slugify(), FA, faWord(), haystack, latinWord() (+12 more)

### Community 123 - "config.ts"
Cohesion: 0.23
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 124 - "boot.ts"
Cohesion: 0.20
Nodes (18): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, device(), ensureEngine() (+10 more)

### Community 125 - "Notebook.tsx"
Cohesion: 0.29
Nodes (8): blankQ(), Builder(), dayOf(), Notebook(), setStatus(), pct(), STATUS, TYPES

### Community 126 - "voices/constants.ts"
Cohesion: 0.25
Nodes (7): MOOD_INK, MOOD_ORDER, PUBLIC_STATUSES, THEME_LABELS, VOICE_STATUS, VoiceStatus, Mood

### Community 127 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "voice.spec.ts"
Cohesion: 0.40
Nodes (4): call(), created, photoFile, speak()

### Community 133 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 137 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 138 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 142 - "LiveRefresh.tsx"
Cohesion: 0.50
Nodes (4): firstAnswer, heard(), LIVE_EVENT, LiveRefresh()

### Community 143 - "AnalyticsTracker.tsx"
Cohesion: 0.70
Nodes (3): useSitePath(), AnalyticsTracker(), setSource()

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 912 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **31 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `passes.ts`, `Gramophone.tsx`, `PhoneCorner.tsx`, `Shell.tsx`, `fonts.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `members/server.ts`, `route.tsx`, `SailNav.tsx`, `serverErrors.ts`, `toFaDigits`, `TicketBooth.tsx`, `AnalyticsTracker.tsx`, `LiveRefresh.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `Shell.tsx`, `useToast`, `ItemSheet.tsx`, `PasswordForm.tsx`, `MenuExperience.tsx`, `track`, `src/constants.ts`, `SailNav.tsx`, `[locale]/layout.tsx`, `trayStore.ts`, `MenuDesk.tsx`, `requireStaff`, `session.ts`, `security.ts`, `WaysTable.tsx`, `web/package.json`, `revalidate.ts`, `SurveyRunner.tsx`, `reports/page.tsx`, `pwa.ts`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Crate.tsx`, `EngineRoom.tsx`, `llms.ts`, `next.config.ts`, `games/actions.ts`, `views.tsx`, `Tapes.tsx`, `(payload)/layout.tsx`, `KeyBoard.tsx`, `SectionGate.tsx`, `TasksRoom.tsx`, `relativeUrl`, `engine/page.tsx`, `payload.ts`, `proxy.ts`, `engine/sections.ts`, `src/constants.ts`, `config.ts`, `boot.ts`, `Notebook.tsx`?**
  _High betweenness centrality (0.232) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `passes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0915915915915916 - nodes in this community are weakly interconnected._
- **Why does `react` connect `PasswordForm.tsx` to `passes.ts`, `Gramophone.tsx`, `PhoneCorner.tsx`, `Shell.tsx`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `route.tsx`, `games.ts`, `TicketBooth.tsx`, `Tapes.tsx`, `AnalyticsTracker.tsx`, `LiveRefresh.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `persian.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `Shell.tsx`, `useToast`, `ItemSheet.tsx`, `faNum`, `MenuExperience.tsx`, `track`, `src/constants.ts`, `SailNav.tsx`, `[locale]/layout.tsx`, `trayStore.ts`, `jsonld.tsx`, `MenuDesk.tsx`, `Booth.tsx`, `player.ts`, `session.ts`, `menu/queries.ts`, `WaysTable.tsx`, `web/package.json`, `SurveyRunner.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Crate.tsx`, `EngineRoom.tsx`, `Insights.tsx`, `views.tsx`, `Tapes.tsx`, `(payload)/layout.tsx`, `KeyBoard.tsx`, `TasksRoom.tsx`, `SurveyResults.tsx`, `engine/page.tsx`, `payload.ts`, `src/constants.ts`, `Notebook.tsx`?**
  _High betweenness centrality (0.155) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12222222222222222 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `passes.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `route.tsx`, `toFaDigits`, `WritingDesk.tsx`, `[locale]/page.tsx`, `PricesRoom.tsx`, `Shell.tsx`, `faNum`, `PasswordForm.tsx`, `doors.ts`, `jsonld.tsx`, `season.ts`, `Booth.tsx`, `requireStaff`, `session.ts`, `menu/queries.ts`, `security.ts`, `SurveyRunner.tsx`, `reports/page.tsx`, `next`, `SignboardRoom.tsx`, `Crate.tsx`, `llms.ts`, `games/actions.ts`, `KeyBoard.tsx`, `llms.ts`, `TasksRoom.tsx`, `relativeUrl`, `engine/page.tsx`, `payload.ts`, `src/constants.ts`, `boot.ts`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._