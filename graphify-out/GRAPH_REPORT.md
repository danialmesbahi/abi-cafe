# Graph Report - Abi Cafe  (2026-10-16)

## Corpus Check
- 464 files · ~247,904 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 77 file(s) not represented in the graph (top: .css 65, (none) 7, .example 2)

## Summary
- 2804 nodes · 7866 edges · 149 communities (120 shown, 29 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a7ce37cf`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- session.ts
- Gramophone.tsx
- Browse.tsx
- security.ts
- payload
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SiteFooter.tsx
- [locale]/menu/page.tsx
- dependencies
- games.ts
- TicketBooth.tsx
- src/constants.ts
- PhoneCorner.tsx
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
- track
- SeasonFeature.tsx
- ItemSheet.tsx
- faNum
- PasswordForm.tsx
- counter/page.tsx
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- TapeDeck.tsx
- TasksRoom.tsx
- Crate.tsx
- VoiceRecorder.tsx
- Users.ts
- seed.ts
- members/me/route.ts
- trayStore.ts
- jsonld.tsx
- home/data.ts
- passes.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- SurveyRunner.tsx
- next
- keys.ts
- contracts/package.json
- compilerOptions
- engine/sections.ts
- FeedbackBox.tsx
- [locale]/games/page.tsx
- engine/server.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- Surveys.ts
- web/package.json
- Hall.ts
- keys.ts
- SailNav.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- reports/page.tsx
- surveys/queries.ts
- matchScore
- RecordFlow.tsx
- README.md
- pwa.ts
- SignboardRoom.tsx
- ref_vitest
- update.sh
- EngineRoom.tsx
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- StaffNotes.ts
- next.config.ts
- Users.ts
- Morning daily job (archive board, expire sold-out, roll up stats)
- طرح پروفایل مهمان‌ها («کارت آبی»)
- contracts/src/index.ts
- (payload)/layout.tsx
- setup-password.sh
- tokens/package.json
- اتاق‌ها (staff rooms, one per door)
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- devDependencies
- menu/queries.ts
- Dooz
- SurveyResults.tsx
- voice.spec.ts
- engine.spec.ts
- shot.mjs
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- cleanFa
- qr.ts
- PricesRoom
- tokens/src/index.ts
- games.spec.ts
- proxy.ts
- @payloadcms/db-postgres
- migrations/index.ts
- Shell.tsx
- counter/layout.tsx
- install.sh
- @playwright/test
- سرور آنلاین سایت (در حال ساخت)
- qrcode
- Never invent café facts (prices, address, hours)
- ref_vitest
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- menu/queries.ts
- serverErrors.ts
- install-git-hooks.sh
- AGENTS.md
- ledger.ts
- cdn-mode.sh
- engine-setup.sh
- dependencies
- devDependencies
- scripts
- flow.test.ts
- persian.test.ts
- engine/sections.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 156 edges
2. `next` - 125 edges
3. `react` - 94 edges
4. `toFaDigits()` - 91 edges
5. `actor()` - 57 edges
6. `say()` - 52 edges
7. `payload` - 44 edges
8. `faNum()` - 43 edges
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
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md

## Import Cycles
- None detected.

## Communities (149 total, 29 thin omitted)

### Community 0 - "session.ts"
Cohesion: 0.12
Nodes (33): asMedia(), ORIGIN, relativeUrl(), tehranDate(), doorsFor(), fa(), thumb(), Window (+25 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "Browse.tsx"
Cohesion: 0.20
Nodes (15): Browse(), Finding, RowFace(), START, anyHeard(), CALM, inSection(), matches() (+7 more)

### Community 3 - "security.ts"
Cohesion: 0.10
Nodes (43): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+35 more)

### Community 4 - "payload"
Cohesion: 0.12
Nodes (23): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+15 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (35): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+27 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.15
Nodes (40): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, Story, deleteCategoryAction(), saveItemAction(), adjust() (+32 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.08
Nodes (37): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), MediaLike, formatDate() (+29 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.19
Nodes (17): metadata, revalidate, SurveysPage(), toFaDigits(), clockFa(), DAY_FA, hoursRows(), FooterRoom() (+9 more)

### Community 9 - "[locale]/menu/page.tsx"
Cohesion: 0.10
Nodes (38): AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+30 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (42): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+34 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (33): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+25 more)

### Community 13 - "src/constants.ts"
Cohesion: 0.15
Nodes (16): aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow, responsesToCsv(), ANALYTICS_EVENTS, AnalyticsEventInput (+8 more)

### Community 14 - "PhoneCorner.tsx"
Cohesion: 0.13
Nodes (25): CORD_DOWN, CORD_FROM, CORD_TO, CORD_UP, HANDSET, HANDSET_MID, HandsetIcon(), LIFT (+17 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.09
Nodes (21): AnalyticsEvents, closed, EngineLog, EngineRoom, GamePasses, MEDIA_KEYS, notifyVoiceTask, purgeAnalyticsTask (+13 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (33): openStoryAction(), saveStoryAction(), Block, blockNode(), el(), FigureImage, imageOf(), Lex (+25 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.09
Nodes (24): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, Profile() (+16 more)

### Community 20 - "persian.ts"
Cohesion: 0.16
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, clamp(), Filter, FlavorMap() (+2 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (19): generateMetadata(), HomePage(), revalidate, SeasonPick, HarborHero(), HERO_ART, HomeFlow(), Slotted (+11 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.17
Nodes (23): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+15 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.14
Nodes (13): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+5 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.16
Nodes (14): PriceBook, PriceLine, PriceLog, PriceShelf, Bulk, dayOf(), Extras, Filter (+6 more)

### Community 26 - "track"
Cohesion: 0.19
Nodes (14): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), getSource(), optedOut(), queue (+6 more)

### Community 27 - "SeasonFeature.tsx"
Cohesion: 0.26
Nodes (12): Card(), houseCardClass, seasonCardClass, SeasonFeature(), SeasonLeft(), seasonRowClass, SeasonTile(), two() (+4 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.32
Nodes (9): Bean(), Cube(), CupDiagram(), ING, Steam(), TasteMeter(), ItemSheet(), TAG_LABEL (+1 more)

### Community 29 - "faNum"
Cohesion: 0.09
Nodes (33): faNum(), Sheet(), CategoriesSheet(), DraftQuestion, NoteSurvey, QType, blankQ(), Builder() (+25 more)

### Community 30 - "PasswordForm.tsx"
Cohesion: 0.10
Nodes (24): MePage(), LoginResult, PasswordResult, Eye(), JsFlag(), ExitIcon(), Leave(), LogoutKey() (+16 more)

### Community 31 - "counter/page.tsx"
Cohesion: 0.12
Nodes (19): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+11 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.10
Nodes (34): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+26 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.25
Nodes (9): CLAUDE.md (project instructions for Claude), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+1 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "TapeDeck.tsx"
Cohesion: 0.16
Nodes (15): formatDayMonth(), DECK_LIGHT, DECK_WINDOW, Shared, MOOD_ORDER, MOOD_TAPE, THEME_LABELS, VoiceStatus (+7 more)

### Community 36 - "TasksRoom.tsx"
Cohesion: 0.10
Nodes (29): dynamic, metadata, TasksPage(), Body(), ForYou(), mark(), markNoteAction(), Kind (+21 more)

### Community 37 - "Crate.tsx"
Cohesion: 0.22
Nodes (16): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+8 more)

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.20
Nodes (17): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+9 more)

### Community 39 - "Users.ts"
Cohesion: 0.09
Nodes (23): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+15 more)

### Community 40 - "seed.ts"
Cohesion: 0.13
Nodes (21): OFF_MENU, ctx(), main(), brand(), ctx(), dirname, Doc, ensureBucket() (+13 more)

### Community 41 - "members/me/route.ts"
Cohesion: 0.22
Nodes (15): DELETE(), dynamic, GET(), POST(), dynamic, MePage(), metadata, sniffImage() (+7 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (19): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+11 more)

### Community 43 - "jsonld.tsx"
Cohesion: 0.15
Nodes (13): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+5 more)

### Community 44 - "home/data.ts"
Cohesion: 0.07
Nodes (56): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+48 more)

### Community 45 - "passes.ts"
Cohesion: 0.15
Nodes (20): token(), dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim (+12 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (51): faMoney(), CategoryDraft, CategoryDraftInput, deleteItemAction(), deleteShelfAction(), first(), ItemDraft, ItemDraftInput (+43 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.11
Nodes (28): formatDuration(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay(), day (+20 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.11
Nodes (15): Item, MEALS, Demo, DEMOS, dirname, hum(), ref(), run() (+7 more)

### Community 49 - "SurveyRunner.tsx"
Cohesion: 0.22
Nodes (13): FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer() (+5 more)

### Community 50 - "next"
Cohesion: 0.08
Nodes (47): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+39 more)

### Community 51 - "keys.ts"
Cohesion: 0.15
Nodes (19): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, PersonVM, onThisSite() (+11 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "engine/sections.ts"
Cohesion: 0.14
Nodes (20): manifest(), lockAction(), SwitchResult, COUNTER_MODES, CounterMode, GUEST_MODES, GuestMode, MODE_LABEL (+12 more)

### Community 55 - "FeedbackBox.tsx"
Cohesion: 0.25
Nodes (11): FeedbackBox(), Panel(), TAB, Way, HomeAsk(), isAskable(), instagramDm(), MAP_HOSTS (+3 more)

### Community 56 - "[locale]/games/page.tsx"
Cohesion: 0.27
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 57 - "engine/server.ts"
Cohesion: 0.23
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "Surveys.ts"
Cohesion: 0.16
Nodes (11): formatSlug(), slugField(), Authors, group, JournalCategories, Tags, common, options (+3 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "Hall.ts"
Cohesion: 0.17
Nodes (15): port, server, DoozState, PlayerT, Seat, GuestT, HALL_CHANNEL, HallNotice (+7 more)

### Community 63 - "keys.ts"
Cohesion: 0.13
Nodes (36): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+28 more)

### Community 64 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.20
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "reports/page.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 68 - "surveys/queries.ts"
Cohesion: 0.23
Nodes (11): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys(), getSurveyBySlug(), isSurveyOpen(), PublicQuestion (+3 more)

### Community 69 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (27): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+19 more)

### Community 71 - "README.md"
Cohesion: 0.14
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+7 more)

### Community 72 - "pwa.ts"
Cohesion: 0.25
Nodes (9): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+1 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "ref_vitest"
Cohesion: 0.12
Nodes (25): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+17 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "EngineRoom.tsx"
Cohesion: 0.21
Nodes (14): setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf(), Lever() (+6 more)

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "StaffNotes.ts"
Cohesion: 0.19
Nodes (10): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes (+2 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "Users.ts"
Cohesion: 0.18
Nodes (12): SECURE_COOKIES, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL (+4 more)

### Community 83 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (17): QuestionShape, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, guestNameSchema, memberCodeSchema, MemberProfileInput (+9 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 91 - "Hall"
Cohesion: 0.24
Nodes (4): clear(), Guest, Hall, isReadyGame()

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 96 - "menu/queries.ts"
Cohesion: 0.10
Nodes (32): asset(), Card, cardFor(), drawable(), GET(), Words(), GET(), revalidate (+24 more)

### Community 97 - "Dooz"
Cohesion: 0.19
Nodes (7): Dooz, DoozPlayer, canPlay(), isFull(), LINES, Mark, winningLine()

### Community 98 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 99 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 100 - "engine.spec.ts"
Cohesion: 0.20
Nodes (4): OWNED, BASE, KEEPER, ROOMS

### Community 102 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 104 - "cleanFa"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 107 - "PricesRoom"
Cohesion: 0.24
Nodes (12): showThousands(), Field(), money(), move(), Preview(), pricesOf(), PricesRoom(), applyBulk() (+4 more)

### Community 108 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 109 - "games.spec.ts"
Cohesion: 0.20
Nodes (6): send(), pages, codes, phone(), tag, @axe-core/playwright

### Community 110 - "proxy.ts"
Cohesion: 0.24
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 113 - "Shell.tsx"
Cohesion: 0.11
Nodes (32): dynamic, LoginPage(), metadata, safeNext(), dynamic, metadata, badgesAction(), BadgeContext (+24 more)

### Community 114 - "counter/layout.tsx"
Cohesion: 0.07
Nodes (38): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+30 more)

### Community 117 - "@playwright/test"
Cohesion: 0.24
Nodes (3): adminApi(), isOn(), @playwright/test

### Community 119 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 122 - "qrcode"
Cohesion: 0.40
Nodes (3): qrcode, bytes, require

### Community 123 - "Never invent café facts (prices, address, hours)"
Cohesion: 0.29
Nodes (3): packages/tokens (colour/type/space/motion tokens), SiteSettings hoursExceptions (closures, special hours), سر در (café settings room: hours on brass plate, address, map)

### Community 124 - "ref_vitest"
Cohesion: 0.29
Nodes (4): getMenu, fakeReq(), revalidateSite, runAfterChange()

### Community 125 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 126 - "menu/queries.ts"
Cohesion: 0.13
Nodes (17): ChoiceGroupVM, DietTag, Emblem, EMBLEM_ART, HOUR_RE, Ingredient, INGREDIENTS, Ink (+9 more)

### Community 133 - "ledger.ts"
Cohesion: 0.48
Nodes (5): toLatinDigits(), isMissing(), parseThousands(), Prices, roundTo()

### Community 137 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 138 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 139 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 143 - "engine/sections.ts"
Cohesion: 0.26
Nodes (13): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, ensureEngine(), loadEngine() (+5 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 888 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **29 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `serverErrors.ts`, `Gramophone.tsx`, `security.ts`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `[locale]/menu/page.tsx`, `TicketBooth.tsx`, `PhoneCorner.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `track`, `SeasonFeature.tsx`, `ItemSheet.tsx`, `faNum`, `PasswordForm.tsx`, `counter/page.tsx`, `MenuExperience.tsx`, `TasksRoom.tsx`, `Crate.tsx`, `VoiceRecorder.tsx`, `members/me/route.ts`, `trayStore.ts`, `home/data.ts`, `passes.ts`, `MenuDesk.tsx`, `SurveyRunner.tsx`, `keys.ts`, `engine/sections.ts`, `FeedbackBox.tsx`, `[locale]/games/page.tsx`, `engine/server.ts`, `web/package.json`, `keys.ts`, `SailNav.tsx`, `reports/page.tsx`, `surveys/queries.ts`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `ref_vitest`, `EngineRoom.tsx`, `next.config.ts`, `(payload)/layout.tsx`, `SectionGate.tsx`, `menu/queries.ts`, `engine/page.tsx`, `proxy.ts`, `Shell.tsx`, `counter/layout.tsx`?**
  _High betweenness centrality (0.237) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `session.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12025901942645699 - nodes in this community are weakly interconnected._
- **Why does `react` connect `PasswordForm.tsx` to `session.ts`, `Gramophone.tsx`, `Browse.tsx`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `games.ts`, `TicketBooth.tsx`, `PhoneCorner.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `persian.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `track`, `SeasonFeature.tsx`, `ItemSheet.tsx`, `faNum`, `counter/page.tsx`, `MenuExperience.tsx`, `TapeDeck.tsx`, `TasksRoom.tsx`, `Crate.tsx`, `VoiceRecorder.tsx`, `trayStore.ts`, `home/data.ts`, `MenuDesk.tsx`, `Booth.tsx`, `SurveyRunner.tsx`, `next`, `FeedbackBox.tsx`, `web/package.json`, `keys.ts`, `SailNav.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `EngineRoom.tsx`, `Insights.tsx`, `(payload)/layout.tsx`, `menu/queries.ts`, `SurveyResults.tsx`, `engine/page.tsx`, `Shell.tsx`, `counter/layout.tsx`?**
  _High betweenness centrality (0.162) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08583959899749373 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `session.ts`, `security.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `[locale]/menu/page.tsx`, `TicketBooth.tsx`, `engine/sections.ts`, `WritingDesk.tsx`, `[locale]/page.tsx`, `faNum`, `TapeDeck.tsx`, `TasksRoom.tsx`, `Crate.tsx`, `members/me/route.ts`, `home/data.ts`, `passes.ts`, `MenuDesk.tsx`, `next`, `keys.ts`, `engine/server.ts`, `keys.ts`, `surveys/queries.ts`, `SignboardRoom.tsx`, `menu/queries.ts`, `engine/page.tsx`, `Shell.tsx`, `menu/queries.ts`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._