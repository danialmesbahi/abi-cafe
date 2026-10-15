# Graph Report - abi-cafe  (2026-10-15)

## Corpus Check
- 452 files · ~237,591 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 72 file(s) not represented in the graph (top: .css 62, (none) 7, .example 2)

## Summary
- 2738 nodes · 7657 edges · 136 communities (110 shown, 26 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `13e3d96e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- counter/page.tsx
- Gramophone.tsx
- EngineRoom.tsx
- Tapes.tsx
- security.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SailNav.tsx
- seo.ts
- dependencies
- HallView.tsx
- TicketBooth.tsx
- kit.tsx
- keys.ts
- access.ts
- compilerOptions
- PageLoading
- WritingDesk.tsx
- ref_vitest
- react
- [locale]/page.tsx
- ItemSheet.tsx
- preview-main.mjs
- games/package.json
- faNum
- Hall.ts
- payload
- [locale]/games/page.tsx
- proxy.ts
- matchScore
- games.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- [locale]/layout.tsx
- members/me/route.ts
- games/actions.ts
- VoiceRecorder.tsx
- @playwright/test
- Crate.tsx
- llms.ts
- trayStore.ts
- route.tsx
- season.ts
- members/collections.ts
- MenuDesk.tsx
- Booth.tsx
- seed.ts
- payload.config.ts
- next
- contracts/src/index.ts
- contracts/package.json
- compilerOptions
- Users.ts
- devDependencies
- SurveyRunner.tsx
- track
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- src/constants.ts
- (payload)/layout.tsx
- toFaDigits
- passes.ts
- Voices.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- README.md
- Logbook.tsx
- engine/server.ts
- SectionOrder.tsx
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- engine/sections.ts
- update.sh
- revalidate.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- DoozTable.tsx
- Morning daily job (archive board, expire sold-out, roll up stats)
- MyCard.tsx
- [locale]/menu/page.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- loadEngine
- menu/queries.ts
- setup-password.sh
- tokens/package.json
- demo-voices.ts
- dependencies
- backup.sh
- SectionGate
- ping/route.ts
- Posts.ts
- watch.ts
- web/package.json
- qr.ts
- Dooz.ts
- PricesRoom.tsx
- persian.ts
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- persianText.ts
- اتاق‌ها (staff rooms, one per door)
- payload.ts
- demo-meals.ts
- logout/route.ts
- migrations/index.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- install.sh
- counter/layout.tsx
- @payloadcms/db-postgres
- serverErrors.ts
- Shell.tsx
- dotenv
- install-git-hooks.sh
- cdn-mode.sh
- engine-setup.sh
- shot.mjs
- next.config.ts
- Never invent café facts (prices, address, hours)
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 155 edges
2. `next` - 123 edges
3. `react` - 89 edges
4. `toFaDigits()` - 85 edges
5. `actor()` - 57 edges
6. `say()` - 52 edges
7. `payload` - 44 edges
8. `faNum()` - 42 edges
9. `holds()` - 38 edges
10. `logRoom()` - 36 edges

## Surprising Connections (you probably didn't know these)
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `پل آلمان: یک آدرس برای همه` --references--> `at()`  [INFERRED]
  docs/demo-server-fa.md → apps/web/src/modules/counter/rooms/games/TicketBooth.tsx
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md

## Import Cycles
- None detected.

## Communities (136 total, 26 thin omitted)

### Community 0 - "counter/page.tsx"
Cohesion: 0.07
Nodes (41): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+33 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (21): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+13 more)

### Community 3 - "Tapes.tsx"
Cohesion: 0.10
Nodes (40): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+32 more)

### Community 4 - "security.ts"
Cohesion: 0.13
Nodes (34): dynamic, MISSES, POST(), dynamic, POST(), dynamic, MISSES, POST() (+26 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (36): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+28 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (56): getPayloadClient, tehranDate(), doorsFor(), revokePassAction(), saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput (+48 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (30): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), MediaLike, formatDate() (+22 more)

### Community 8 - "SailNav.tsx"
Cohesion: 0.07
Nodes (32): useSitePath(), AnalyticsTracker(), setSource(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), clockFa() (+24 more)

### Community 9 - "seo.ts"
Cohesion: 0.15
Nodes (25): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+17 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.14
Nodes (22): Invite, GameGlyph(), clock, CLOSED, Countdown(), dayKey, HallView(), LineDot() (+14 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.17
Nodes (17): Ticket, at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip(), QrGlyph() (+9 more)

### Community 13 - "kit.tsx"
Cohesion: 0.10
Nodes (23): dynamic, metadata, SITE, SurveysRoom(), ExitIcon(), Leave(), LogoutKey(), Pick (+15 more)

### Community 14 - "keys.ts"
Cohesion: 0.09
Nodes (41): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), dynamic, KeysPage(), metadata, setActiveAction(), setKeysAction(), updateTagAction(), Face() (+33 more)

### Community 15 - "access.ts"
Cohesion: 0.15
Nodes (17): AnalyticsEvents, pausedKeys(), allow(), allowField(), holdsWorking(), isStaff(), nobody(), staffField() (+9 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.08
Nodes (44): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+36 more)

### Community 19 - "ref_vitest"
Cohesion: 0.15
Nodes (12): token(), until(), wait(), fakeReq(), revalidateSite, runAfterChange(), sign(), signGuestToken() (+4 more)

### Community 20 - "react"
Cohesion: 0.08
Nodes (42): MePage(), forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction() (+34 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (18): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, Daypart, daypartNow(), DAYPARTS, HarborHero() (+10 more)

### Community 22 - "ItemSheet.tsx"
Cohesion: 0.18
Nodes (25): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+17 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.09
Nodes (36): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+28 more)

### Community 24 - "games/package.json"
Cohesion: 0.07
Nodes (28): description, devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest, @colyseus/sdk (+20 more)

### Community 25 - "faNum"
Cohesion: 0.16
Nodes (18): revoke(), faNum(), Board, BoardItem, AnnounceSheet(), Entry, Group, IDEAS (+10 more)

### Community 26 - "Hall.ts"
Cohesion: 0.18
Nodes (7): clear(), Guest, GuestT, Hall, HallState, GAMES, GuestClaims

### Community 27 - "payload"
Cohesion: 0.18
Nodes (10): guardFields(), DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), ITEM_STATUS, group (+2 more)

### Community 28 - "[locale]/games/page.tsx"
Cohesion: 0.22
Nodes (10): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+2 more)

### Community 29 - "proxy.ts"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 30 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 31 - "games.ts"
Cohesion: 0.17
Nodes (13): claim(), Door(), go(), ERRORS, GuestPass, AVATARS, AvatarSlug, isReadyGame() (+5 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.11
Nodes (28): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+20 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.19
Nodes (10): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns, کار تیمی (Team workflow guide) (+2 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "[locale]/layout.tsx"
Cohesion: 0.10
Nodes (25): generateMetadata(), SiteLayout(), viewport, defaultLocale, isLocale(), Locale, localeMeta, locales (+17 more)

### Community 36 - "members/me/route.ts"
Cohesion: 0.26
Nodes (13): DELETE(), dynamic, GET(), POST(), dynamic, MePage(), metadata, sniffImage() (+5 more)

### Community 37 - "games/actions.ts"
Cohesion: 0.29
Nodes (12): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, ticketOf(), TicketState, joinBase(), joinUrl() (+4 more)

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.20
Nodes (17): analyse(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial(), Take (+9 more)

### Community 39 - "@playwright/test"
Cohesion: 0.10
Nodes (12): pages, OWNED, codes, phone(), tag, adminApi(), BASE, isOn() (+4 more)

### Community 40 - "Crate.tsx"
Cohesion: 0.22
Nodes (16): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+8 more)

### Community 41 - "llms.ts"
Cohesion: 0.12
Nodes (24): GET(), revalidate, GET(), revalidate, MenuListPage(), metadata, revalidate, MenuPage() (+16 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.15
Nodes (20): DieCard(), HomePicks(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty (+12 more)

### Community 43 - "route.tsx"
Cohesion: 0.12
Nodes (22): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+14 more)

### Community 44 - "season.ts"
Cohesion: 0.09
Nodes (46): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+38 more)

### Community 45 - "members/collections.ts"
Cohesion: 0.14
Nodes (11): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+3 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (39): faMoney(), Desk, DeskCategory, DeskItem, DeskShelf, blank(), CategoriesSheet(), ING (+31 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.09
Nodes (32): formatDuration(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), day, Detail() (+24 more)

### Community 48 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 49 - "payload.config.ts"
Cohesion: 0.11
Nodes (18): Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom, MEDIA_KEYS (+10 more)

### Community 50 - "next"
Cohesion: 0.07
Nodes (47): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+39 more)

### Community 51 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (18): deviceOf(), dynamic, POST(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, memberCodeSchema (+10 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Users.ts"
Cohesion: 0.22
Nodes (10): SECURE_COOKIES, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL (+2 more)

### Community 55 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 56 - "SurveyRunner.tsx"
Cohesion: 0.14
Nodes (18): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), Answers (+10 more)

### Community 57 - "track"
Cohesion: 0.21
Nodes (12): metadata, NotFound(), flush(), getSource(), optedOut(), queue, sessionId(), track() (+4 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.18
Nodes (17): «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys) (+9 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "src/constants.ts"
Cohesion: 0.11
Nodes (28): getNotebook(), NoteSurvey, toDraft(), Bar(), fa(), MOOD_FA, SurveyResults(), PublicQuestion (+20 more)

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 62 - "toFaDigits"
Cohesion: 0.22
Nodes (15): toFaDigits(), Card(), houseCardClass, seasonCardClass, SeasonDress(), SeasonFeature(), SeasonLeft(), SeasonPick (+7 more)

### Community 63 - "passes.ts"
Cohesion: 0.15
Nodes (19): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+11 more)

### Community 64 - "Voices.ts"
Cohesion: 0.18
Nodes (11): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+3 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "README.md"
Cohesion: 0.20
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 67 - "Logbook.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 68 - "engine/server.ts"
Cohesion: 0.23
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 69 - "SectionOrder.tsx"
Cohesion: 0.27
Nodes (7): glide(), HOLDS, label(), SectionOrder(), HOME_SECTION_LABELS, HOME_SECTIONS, react-dom

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (28): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+20 more)

### Community 71 - "Architecture doc"
Cohesion: 0.18
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "engine/sections.ts"
Cohesion: 0.16
Nodes (19): manifest(), bootEngine(), forcedOff(), withCeiling(), CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode (+11 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "revalidate.ts"
Cohesion: 0.18
Nodes (18): dynamic, GET(), href(), bumpLive(), g, KEY, lastChange(), LiveState (+10 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 81 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 82 - "MyCard.tsx"
Cohesion: 0.12
Nodes (23): announceCard(), CardFace(), ERRORS, MyCard(), Profile(), pick(), SignIn(), send() (+15 more)

### Community 83 - "[locale]/menu/page.tsx"
Cohesion: 0.16
Nodes (16): robots(), AboutPage(), revalidate, MEAL_LABEL, revalidate, metadata, revalidate, VoicesPage() (+8 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "loadEngine"
Cohesion: 0.43
Nodes (7): storedModes(), cleanModes(), ensureEngine(), loadEngine(), readStoredModes(), writeMode(), snapshot

### Community 86 - "menu/queries.ts"
Cohesion: 0.14
Nodes (18): ChoiceGroupVM, DIET_TAGS, DietTag, Emblem, EMBLEMS, HOUR_RE, Ingredient, Ink (+10 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "demo-voices.ts"
Cohesion: 0.13
Nodes (15): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+7 more)

### Community 91 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 93 - "SectionGate"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "Posts.ts"
Cohesion: 0.11
Nodes (20): formatSlug(), slugField(), normalizeFa(), readingMinutes(), slugify(), articleBlocks, EmbedBlock, FigureBlock (+12 more)

### Community 96 - "watch.ts"
Cohesion: 0.50
Nodes (4): Drizzle, getWatch(), num(), Row

### Community 97 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 98 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 99 - "Dooz.ts"
Cohesion: 0.14
Nodes (13): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+5 more)

### Community 100 - "PricesRoom.tsx"
Cohesion: 0.11
Nodes (31): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices (+23 more)

### Community 101 - "persian.ts"
Cohesion: 0.16
Nodes (9): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, clamp(), Filter, FlavorMap() (+1 more)

### Community 102 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.18
Nodes (11): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+3 more)

### Community 104 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 107 - "payload.ts"
Cohesion: 0.13
Nodes (29): asMedia(), ORIGIN, relativeUrl(), getShelf(), idOf(), thumb(), Window, getPriceBook() (+21 more)

### Community 109 - "logout/route.ts"
Cohesion: 0.67
Nodes (3): dynamic, POST(), signOut()

### Community 113 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 122 - "counter/layout.tsx"
Cohesion: 0.10
Nodes (19): CounterLayout(), metadata, viewport, dynamic, displayFa, displayLatin, fontVariables, serifFa (+11 more)

### Community 126 - "Shell.tsx"
Cohesion: 0.14
Nodes (24): dynamic, metadata, useBadges(), GLYPH, INK_HEX, INK_LIGHT, KeyChip(), TAG_FACE (+16 more)

### Community 130 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 139 - "next.config.ts"
Cohesion: 0.25
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 862 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **26 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `counter/page.tsx`, `Gramophone.tsx`, `EngineRoom.tsx`, `Tapes.tsx`, `security.ts`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `seo.ts`, `next.config.ts`, `TicketBooth.tsx`, `kit.tsx`, `keys.ts`, `WritingDesk.tsx`, `react`, `[locale]/page.tsx`, `ItemSheet.tsx`, `[locale]/games/page.tsx`, `proxy.ts`, `MenuExperience.tsx`, `[locale]/layout.tsx`, `members/me/route.ts`, `games/actions.ts`, `VoiceRecorder.tsx`, `Crate.tsx`, `llms.ts`, `trayStore.ts`, `route.tsx`, `MenuDesk.tsx`, `SurveyRunner.tsx`, `track`, `(payload)/layout.tsx`, `toFaDigits`, `passes.ts`, `Logbook.tsx`, `engine/server.ts`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `engine/sections.ts`, `revalidate.ts`, `MyCard.tsx`, `[locale]/menu/page.tsx`, `SectionGate`, `web/package.json`, `engine/page.tsx`, `counter/layout.tsx`, `serverErrors.ts`, `Shell.tsx`?**
  _High betweenness centrality (0.229) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `counter/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06901960784313725 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `counter/page.tsx`, `Gramophone.tsx`, `EngineRoom.tsx`, `Tapes.tsx`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `HallView.tsx`, `TicketBooth.tsx`, `kit.tsx`, `keys.ts`, `WritingDesk.tsx`, `[locale]/page.tsx`, `ItemSheet.tsx`, `faNum`, `games.ts`, `MenuExperience.tsx`, `[locale]/layout.tsx`, `VoiceRecorder.tsx`, `Crate.tsx`, `trayStore.ts`, `route.tsx`, `season.ts`, `MenuDesk.tsx`, `Booth.tsx`, `next`, `SurveyRunner.tsx`, `track`, `src/constants.ts`, `(payload)/layout.tsx`, `toFaDigits`, `SectionOrder.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Insights.tsx`, `DoozTable.tsx`, `MyCard.tsx`, `web/package.json`, `PricesRoom.tsx`, `persian.ts`, `engine/page.tsx`, `payload.ts`, `counter/layout.tsx`, `Shell.tsx`?**
  _High betweenness centrality (0.147) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08583959899749373 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `counter/page.tsx`, `security.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `seo.ts`, `keys.ts`, `WritingDesk.tsx`, `react`, `[locale]/page.tsx`, `[locale]/layout.tsx`, `members/me/route.ts`, `games/actions.ts`, `Crate.tsx`, `llms.ts`, `route.tsx`, `next`, `contracts/src/index.ts`, `SurveyRunner.tsx`, `src/constants.ts`, `passes.ts`, `engine/server.ts`, `SignboardRoom.tsx`, `loadEngine`, `menu/queries.ts`, `watch.ts`, `engine/page.tsx`, `payload.ts`, `logout/route.ts`, `Shell.tsx`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._