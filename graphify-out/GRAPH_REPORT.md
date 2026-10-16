# Graph Report - Abi Cafe  (2026-10-17)

## Corpus Check
- 473 files · ~260,886 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 79 file(s) not represented in the graph (top: .css 67, (none) 7, .example 2)

## Summary
- 2915 nodes · 8163 edges · 147 communities (119 shown, 28 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 103 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4430d961`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- passes.ts
- Gramophone.tsx
- PhoneCorner.tsx
- ShopWindow.tsx
- persian.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SailNav.tsx
- surveys/queries.ts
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
- access.ts
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- PricesRoom.tsx
- Shell.tsx
- Tapes.tsx
- ItemSheet.tsx
- faNum
- PasswordForm.tsx
- ref_vitest
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- اتاق‌ها (staff rooms, one per door)
- keys.ts
- track
- src/constants.ts
- SailNav.tsx
- seed.ts
- fonts.ts
- trayStore.ts
- jsonld.tsx
- toFaDigits
- Voices.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- views.tsx
- requireStaff
- KeyBoard.tsx
- contracts/package.json
- compilerOptions
- menu/queries.ts
- security.ts
- src/constants.ts
- HomeAsk.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- [locale]/layout.tsx
- web/package.json
- Dooz.ts
- revalidate.ts
- payload
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- reports/page.tsx
- [locale]/games/page.tsx
- pwa.ts
- RecordFlow.tsx
- کار تیمی (Team workflow guide)
- SeasonFeature.tsx
- SignboardRoom.tsx
- Crate.tsx
- update.sh
- EngineRoom.tsx
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- [locale]/menu/page.tsx
- next.config.ts
- jalali.ts
- holds
- WaysTable.tsx
- contracts/src/index.ts
- (payload)/layout.tsx
- setup-password.sh
- tokens/package.json
- session.ts
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- dotenv
- engine/sections.ts
- TasksRoom.tsx
- instagram.ts
- members/collections.ts
- route.tsx
- devDependencies
- engine/page.tsx
- shot.mjs
- qr.ts
- payload.ts
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- proxy.ts
- migrations/index.ts
- @payloadcms/db-postgres
- boot.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- install.sh
- @playwright/test
- InstallApp.tsx
- config.ts
- Notebook.tsx
- tokens/src/index.ts
- dependencies
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- install-git-hooks.sh
- AGENTS.md
- cdn-mode.sh
- engine-setup.sh
- SurveyResults.tsx
- SurveyRunner.tsx
- Never invent café facts (prices, address, hours)
- serverErrors.ts
- Dooz
- devDependencies
- scripts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 160 edges
2. `next` - 126 edges
3. `toFaDigits()` - 101 edges
4. `react` - 96 edges
5. `actor()` - 60 edges
6. `say()` - 55 edges
7. `faNum()` - 50 edges
8. `payload` - 44 edges
9. `MenuDesk()` - 41 edges
10. `holds()` - 38 edges

## Surprising Connections (you probably didn't know these)
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Room actions re-check keys server-side and write via Local API with overrideAccess:false`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → docs/architecture.md

## Import Cycles
- None detected.

## Communities (147 total, 28 thin omitted)

### Community 0 - "passes.ts"
Cohesion: 0.14
Nodes (21): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+13 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 3 - "ShopWindow.tsx"
Cohesion: 0.12
Nodes (16): Pick, Shelf, Window, glide(), HOLDS, label(), SectionOrder(), Picker() (+8 more)

### Community 4 - "persian.ts"
Cohesion: 0.12
Nodes (21): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), toLatinDigits(), weekday (+13 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (40): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+32 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.11
Nodes (55): getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+47 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (30): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), MediaLike, formatDate() (+22 more)

### Community 8 - "SailNav.tsx"
Cohesion: 0.24
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 9 - "surveys/queries.ts"
Cohesion: 0.24
Nodes (10): SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys(), getSurveyBySlug(), isSurveyOpen() (+2 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "games.ts"
Cohesion: 0.09
Nodes (37): centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door(), go() (+29 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (33): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+25 more)

### Community 13 - "toFaDigits"
Cohesion: 0.14
Nodes (24): robots(), AboutPage(), CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+16 more)

### Community 14 - "Tapes.tsx"
Cohesion: 0.13
Nodes (22): Finding, START, MOOD_ORDER, MOOD_TAPE, VoiceStatus, playCounts(), PublicVoice, anyHeard() (+14 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.09
Nodes (19): Item, MEALS, Posts, Authors, JournalCategories, Tags, closed, EngineLog (+11 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (35): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+27 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.08
Nodes (33): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+25 more)

### Community 20 - "access.ts"
Cohesion: 0.14
Nodes (18): guardFields(), AnalyticsEvents, pausedKeys(), allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody() (+10 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (19): generateMetadata(), HomePage(), revalidate, HarborHero(), HERO_ART, HomeFlow(), Slotted, SpotlightWall() (+11 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.17
Nodes (24): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+16 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.12
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.13
Nodes (16): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+8 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.11
Nodes (32): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+24 more)

### Community 26 - "Shell.tsx"
Cohesion: 0.11
Nodes (32): CounterLayout(), metadata, viewport, art(), dayLine(), dynamic, HELLO, hourNow() (+24 more)

### Community 27 - "Tapes.tsx"
Cohesion: 0.15
Nodes (24): formatDayMonth(), Browse(), RowFace(), PhotoView(), seekVoice, setVoiceSteps(), toggleVoice(), usePlayer() (+16 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (30): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), Dots(), DownIcon(), flagOf() (+22 more)

### Community 29 - "faNum"
Cohesion: 0.14
Nodes (22): faNum(), Sheet(), CategoryEditor(), Board, BoardItem, AnnounceSheet(), Entry, Group (+14 more)

### Community 30 - "PasswordForm.tsx"
Cohesion: 0.11
Nodes (27): dynamic, MePage(), metadata, LoginResult, PasswordResult, setNameAction(), Eye(), JsFlag() (+19 more)

### Community 31 - "ref_vitest"
Cohesion: 0.14
Nodes (12): token(), until(), wait(), getMenu, fakeReq(), revalidateSite, runAfterChange(), gamesSecret() (+4 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.10
Nodes (36): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+28 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.21
Nodes (11): CLAUDE.md (project instructions for Claude), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Gramophone (record crate, persistent mini player), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off) (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.15
Nodes (16): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), QrCodes collection (table/poster codes for analytics), TodayBoard global (specials, cake of the day, announcement) (+8 more)

### Community 36 - "keys.ts"
Cohesion: 0.09
Nodes (29): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, GLYPH, INK_HEX (+21 more)

### Community 37 - "track"
Cohesion: 0.24
Nodes (10): metadata, NotFound(), flush(), flushTrack(), optedOut(), queue, sessionId(), track() (+2 more)

### Community 38 - "src/constants.ts"
Cohesion: 0.13
Nodes (24): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+16 more)

### Community 39 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 42 - "trayStore.ts"
Cohesion: 0.14
Nodes (20): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+12 more)

### Community 43 - "jsonld.tsx"
Cohesion: 0.14
Nodes (16): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+8 more)

### Community 44 - "toFaDigits"
Cohesion: 0.14
Nodes (33): addMonths(), daysBetween(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), monthsRange(), toJalali(), toFaDigits() (+25 more)

### Community 45 - "Voices.ts"
Cohesion: 0.15
Nodes (13): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+5 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (51): faMoney(), DeskShelf, blank(), Filters, GAPS, Has(), HasIcon, hourFa() (+43 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.08
Nodes (39): formatDuration(), ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords() (+31 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.11
Nodes (16): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+8 more)

### Community 49 - "views.tsx"
Cohesion: 0.18
Nodes (16): Desk, DeskCategory, DeskItem, BadgesView(), clamp(), FlavorView(), at(), Hours() (+8 more)

### Community 50 - "requireStaff"
Cohesion: 0.08
Nodes (43): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+35 more)

### Community 51 - "KeyBoard.tsx"
Cohesion: 0.17
Nodes (26): createPersonAction(), keeper(), photoIdOf(), removePhotoAction(), resetPasswordAction(), say(), setActiveAction(), setKeysAction() (+18 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "menu/queries.ts"
Cohesion: 0.13
Nodes (16): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), DietTag, Emblem, EMBLEM_ART (+8 more)

### Community 55 - "security.ts"
Cohesion: 0.09
Nodes (49): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+41 more)

### Community 56 - "src/constants.ts"
Cohesion: 0.18
Nodes (17): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+9 more)

### Community 57 - "HomeAsk.tsx"
Cohesion: 0.25
Nodes (10): HomeAsk(), instaWay(), Way, isAskable(), googleMapsReview(), instagramDm(), MAP_HOSTS, MapPlace (+2 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "[locale]/layout.tsx"
Cohesion: 0.11
Nodes (20): generateMetadata(), SiteLayout(), viewport, isLocale(), websiteJsonLd(), swUrl(), OG_IMAGE, ErrorWatch() (+12 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (22): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+14 more)

### Community 62 - "Dooz.ts"
Cohesion: 0.18
Nodes (12): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+4 more)

### Community 63 - "revalidate.ts"
Cohesion: 0.18
Nodes (17): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+9 more)

### Community 64 - "payload"
Cohesion: 0.08
Nodes (29): href(), formatSlug(), slugField(), readingMinutes(), JOURNAL_LISTS, revalidateSite(), warmPage(), articleBlocks (+21 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.18
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "reports/page.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 68 - "[locale]/games/page.tsx"
Cohesion: 0.23
Nodes (10): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+2 more)

### Community 69 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.11
Nodes (20): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+12 more)

### Community 71 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+7 more)

### Community 72 - "SeasonFeature.tsx"
Cohesion: 0.24
Nodes (12): Card(), houseCardClass, seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, two() (+4 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "Crate.tsx"
Cohesion: 0.32
Nodes (10): reorderRecordsAction(), AddSheet(), Crate(), move(), RecordSheet(), toneOf(), TONES, Turntable() (+2 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "EngineRoom.tsx"
Cohesion: 0.21
Nodes (14): setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf(), Lever() (+6 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.11
Nodes (13): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, member-sessions (abi_member cookie, 180 days) (+5 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "[locale]/menu/page.tsx"
Cohesion: 0.11
Nodes (22): generateMetadata(), revalidate, generateMetadata(), revalidate, generateMetadata(), MEAL_LABEL, revalidate, metadata (+14 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "jalali.ts"
Cohesion: 0.38
Nodes (12): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+4 more)

### Community 83 - "holds"
Cohesion: 0.11
Nodes (23): SECURE_COOKIES, isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers() (+15 more)

### Community 84 - "WaysTable.tsx"
Cohesion: 0.50
Nodes (7): art(), Facts(), InstaGlyph(), MapBand(), Phone(), Tile(), WaysTable()

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.12
Nodes (14): ANALYTICS_EVENTS, analyticsEventSchema, answerValueSchema, GuestNameInput, memberCodeSchema, MemberProfileInput, memberVerifySchema, spamGuard (+6 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "session.ts"
Cohesion: 0.15
Nodes (21): dynamic, LoginPage(), metadata, safeNext(), forgetRate(), ActionResult, audit(), badgesAction() (+13 more)

### Community 91 - "Hall"
Cohesion: 0.16
Nodes (9): clear(), Guest, GuestT, Hall, HallState, Invite, GAMES, isReadyGame() (+1 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 96 - "engine/sections.ts"
Cohesion: 0.13
Nodes (21): manifest(), lockAction(), SwitchResult, COUNTER_MODES, CounterMode, GUEST_MODES, GuestMode, MODE_LABEL (+13 more)

### Community 97 - "TasksRoom.tsx"
Cohesion: 0.10
Nodes (32): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+24 more)

### Community 98 - "instagram.ts"
Cohesion: 0.30
Nodes (9): GET(), revalidate, cleanHandle(), decode(), getInstagramAvatar(), getInstagramProfile(), InstagramProfile, meta() (+1 more)

### Community 99 - "members/collections.ts"
Cohesion: 0.18
Nodes (9): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, VoicePhotos (+1 more)

### Community 100 - "route.tsx"
Cohesion: 0.11
Nodes (28): asset(), Card, cardFor(), drawable(), GET(), Words(), GET(), revalidate (+20 more)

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
Cohesion: 0.11
Nodes (31): asMedia(), ORIGIN, relativeUrl(), thumb(), getWritingDesk(), idOf(), Sheet, DeskImage (+23 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 110 - "proxy.ts"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 113 - "boot.ts"
Cohesion: 0.20
Nodes (18): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, device(), ensureEngine() (+10 more)

### Community 114 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 117 - "@playwright/test"
Cohesion: 0.09
Nodes (13): [base, out], pages, OWNED, codes, tag, adminApi(), BASE, isOn() (+5 more)

### Community 119 - "InstallApp.tsx"
Cohesion: 0.33
Nodes (4): InstallPrompt, LABEL, busy(), ServiceWorker()

### Community 123 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 125 - "Notebook.tsx"
Cohesion: 0.25
Nodes (9): blankQ(), Builder(), dayOf(), Notebook(), setStatus(), pct(), STATUS, TYPES (+1 more)

### Community 126 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 127 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 137 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 138 - "SurveyRunner.tsx"
Cohesion: 0.20
Nodes (15): getSource(), FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE (+7 more)

### Community 139 - "Never invent café facts (prices, address, hours)"
Cohesion: 0.29
Nodes (3): packages/tokens (colour/type/space/motion tokens), SiteSettings hoursExceptions (closures, special hours), سر در (café settings room: hours on brass plate, address, map)

### Community 145 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 146 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 919 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **28 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `requireStaff` to `passes.ts`, `Gramophone.tsx`, `PhoneCorner.tsx`, `ShopWindow.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `surveys/queries.ts`, `SurveyRunner.tsx`, `serverErrors.ts`, `toFaDigits`, `TicketBooth.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `Shell.tsx`, `Tapes.tsx`, `ItemSheet.tsx`, `PasswordForm.tsx`, `MenuExperience.tsx`, `keys.ts`, `track`, `src/constants.ts`, `SailNav.tsx`, `fonts.ts`, `trayStore.ts`, `MenuDesk.tsx`, `views.tsx`, `KeyBoard.tsx`, `security.ts`, `[locale]/layout.tsx`, `web/package.json`, `payload`, `reports/page.tsx`, `[locale]/games/page.tsx`, `RecordFlow.tsx`, `SeasonFeature.tsx`, `SignboardRoom.tsx`, `Crate.tsx`, `EngineRoom.tsx`, `[locale]/menu/page.tsx`, `next.config.ts`, `WaysTable.tsx`, `(payload)/layout.tsx`, `session.ts`, `SectionGate.tsx`, `engine/sections.ts`, `TasksRoom.tsx`, `route.tsx`, `engine/page.tsx`, `proxy.ts`, `boot.ts`, `config.ts`, `Notebook.tsx`?**
  _High betweenness centrality (0.249) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `passes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14130434782608695 - nodes in this community are weakly interconnected._
- **Why does `react` connect `trayStore.ts` to `Gramophone.tsx`, `PhoneCorner.tsx`, `ShopWindow.tsx`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `SurveyResults.tsx`, `SurveyRunner.tsx`, `games.ts`, `TicketBooth.tsx`, `Tapes.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `Shell.tsx`, `Tapes.tsx`, `ItemSheet.tsx`, `faNum`, `PasswordForm.tsx`, `MenuExperience.tsx`, `track`, `src/constants.ts`, `SailNav.tsx`, `jsonld.tsx`, `MenuDesk.tsx`, `Booth.tsx`, `views.tsx`, `KeyBoard.tsx`, `menu/queries.ts`, `[locale]/layout.tsx`, `web/package.json`, `RecordFlow.tsx`, `SeasonFeature.tsx`, `SignboardRoom.tsx`, `Crate.tsx`, `EngineRoom.tsx`, `Insights.tsx`, `WaysTable.tsx`, `(payload)/layout.tsx`, `session.ts`, `TasksRoom.tsx`, `route.tsx`, `engine/page.tsx`, `payload.ts`, `InstallApp.tsx`, `config.ts`, `Notebook.tsx`?**
  _High betweenness centrality (0.151) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08636363636363636 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `passes.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `surveys/queries.ts`, `TicketBooth.tsx`, `toFaDigits`, `Tapes.tsx`, `WritingDesk.tsx`, `[locale]/page.tsx`, `PricesRoom.tsx`, `PasswordForm.tsx`, `keys.ts`, `jsonld.tsx`, `toFaDigits`, `requireStaff`, `KeyBoard.tsx`, `menu/queries.ts`, `security.ts`, `src/constants.ts`, `SignboardRoom.tsx`, `Crate.tsx`, `session.ts`, `TasksRoom.tsx`, `route.tsx`, `engine/page.tsx`, `payload.ts`, `boot.ts`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._