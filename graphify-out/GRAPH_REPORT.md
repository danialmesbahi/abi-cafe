# Graph Report - Abi Cafe  (2026-10-16)

## Corpus Check
- 464 files · ~247,521 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 77 file(s) not represented in the graph (top: .css 65, (none) 7, .example 2)

## Summary
- 2804 nodes · 7867 edges · 141 communities (111 shown, 30 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f2c9874f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- notes.ts
- Gramophone.tsx
- boot.ts
- security.ts
- payload.config.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SailNav.tsx
- apps_web_src_payload_types
- dependencies
- passes.ts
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
- react
- members.ts
- SeasonFeature.tsx
- footerPages.ts
- MenuDesk.tsx
- PasswordForm.tsx
- counter/actions.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Voices.ts
- TasksRoom.tsx
- Crate.tsx
- VoiceRecorder.tsx
- Posts.ts
- seed.ts
- jalali.ts
- trayStore.ts
- route.tsx
- home/data.ts
- passes.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- SurveyRunner.tsx
- next
- Browse.tsx
- contracts/package.json
- compilerOptions
- EngineRoom.tsx
- devDependencies
- GamesApp.tsx
- engine/server.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- keys.ts
- web/package.json
- Hall.ts
- keys.ts
- Notebook.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- reports/page.tsx
- Hall.ts
- ref_vitest
- RecordFlow.tsx
- کار تیمی (Team workflow guide)
- pwa.ts
- SignboardRoom.tsx
- ref_vitest
- update.sh
- server-only
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- route.tsx
- next.config.ts
- engine.test.ts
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
- MenuDesk
- site.ts
- Dooz
- season.spec.ts
- voice.spec.ts
- counter/page.tsx
- SeasonLayer.tsx
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- cleanFa
- qr.ts
- PricesRoom.tsx
- proxy.ts
- @payloadcms/db-postgres
- migrations/index.ts
- Rail.tsx
- counter/layout.tsx
- install.sh
- @playwright/test
- سرور آنلاین سایت (در حال ساخت)
- dependencies
- devDependencies
- scripts
- menu/queries.ts
- serverErrors.ts
- install-git-hooks.sh
- AGENTS.md
- cdn-mode.sh
- engine-setup.sh
- shot.mjs
- engine/sections.ts
- flow.test.ts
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
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md

## Import Cycles
- None detected.

## Communities (141 total, 30 thin omitted)

### Community 0 - "notes.ts"
Cohesion: 0.12
Nodes (22): tehranDate(), getWritingDesk(), idOf(), Sheet, DeskImage, toDeskImage(), CrateRecord, Board (+14 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "boot.ts"
Cohesion: 0.32
Nodes (11): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), ensureEngine(), loadEngine(), readStoredModes() (+3 more)

### Community 3 - "security.ts"
Cohesion: 0.09
Nodes (49): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), POST() (+41 more)

### Community 4 - "payload.config.ts"
Cohesion: 0.10
Nodes (26): guardFields(), GamePasses, allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+18 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (34): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+26 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.13
Nodes (40): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, getStoryBody() (+32 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.12
Nodes (25): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), ArticleBar(), BackIcon() (+17 more)

### Community 8 - "SailNav.tsx"
Cohesion: 0.09
Nodes (27): useSitePath(), AnalyticsTracker(), setSource(), clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours (+19 more)

### Community 9 - "apps_web_src_payload_types"
Cohesion: 0.12
Nodes (29): robots(), AboutPage(), CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+21 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "passes.ts"
Cohesion: 0.10
Nodes (33): Invite, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+25 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.12
Nodes (31): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+23 more)

### Community 13 - "src/constants.ts"
Cohesion: 0.12
Nodes (24): getNotebook(), NoteSurvey, toDraft(), Bar(), fa(), MOOD_FA, SurveyResults(), aggregateSurvey() (+16 more)

### Community 14 - "PhoneCorner.tsx"
Cohesion: 0.11
Nodes (34): formatDayMonth(), formatDuration(), toFaDigits(), RowFace(), Cassette(), CORD_DOWN, CORD_FROM, CORD_TO (+26 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.11
Nodes (17): AnalyticsEvents, Authors, group, JournalCategories, Tags, MEDIA_KEYS, notifyVoiceTask, purgeAnalyticsTask (+9 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (29): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+21 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.09
Nodes (26): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+18 more)

### Community 20 - "persian.ts"
Cohesion: 0.16
Nodes (9): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, clamp(), Filter, FlavorMap() (+1 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (17): generateMetadata(), revalidate, EMBLEM_ART, HarborHero(), HERO_ART, HomeFlow(), Slotted, SpotlightWall() (+9 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.19
Nodes (24): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+16 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.13
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.13
Nodes (16): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+8 more)

### Community 25 - "react"
Cohesion: 0.14
Nodes (12): Bean(), Cube(), CupDiagram(), ING, Steam(), TasteMeter(), DieCard(), TAG_LABEL (+4 more)

### Community 26 - "members.ts"
Cohesion: 0.21
Nodes (14): dynamic, dynamic, MISSES, POST(), overLimit(), SignIn(), send(), verify() (+6 more)

### Community 27 - "SeasonFeature.tsx"
Cohesion: 0.21
Nodes (14): Card(), houseCardClass, seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile() (+6 more)

### Community 28 - "footerPages.ts"
Cohesion: 0.53
Nodes (4): FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized()

### Community 29 - "MenuDesk.tsx"
Cohesion: 0.09
Nodes (43): Window, glide(), HOLDS, label(), SectionOrder(), Picker(), ShopWindow(), faMoney() (+35 more)

### Community 30 - "PasswordForm.tsx"
Cohesion: 0.13
Nodes (23): dynamic, MePage(), metadata, setNameAction(), Eye(), JsFlag(), ExitIcon(), Leave() (+15 more)

### Community 31 - "counter/actions.ts"
Cohesion: 0.12
Nodes (40): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+32 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.11
Nodes (30): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+22 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (13): CLAUDE.md (project instructions for Claude), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), packages/contracts (zod schemas + zod-free constants), packages/tokens (colour/type/space/motion tokens), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+5 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "Voices.ts"
Cohesion: 0.16
Nodes (12): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+4 more)

### Community 36 - "TasksRoom.tsx"
Cohesion: 0.12
Nodes (25): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+17 more)

### Community 37 - "Crate.tsx"
Cohesion: 0.21
Nodes (14): reorderRecordsAction(), AddSheet(), Crate(), move(), RecordSheet(), toneOf(), TONES, Turntable() (+6 more)

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.11
Nodes (32): metadata, NotFound(), flush(), getSource(), optedOut(), queue, sessionId(), track() (+24 more)

### Community 39 - "Posts.ts"
Cohesion: 0.10
Nodes (22): formatSlug(), slugField(), normalizeFa(), readingMinutes(), toLatinDigits(), slugify(), articleBlocks, EmbedBlock (+14 more)

### Community 40 - "seed.ts"
Cohesion: 0.13
Nodes (21): OFF_MENU, ctx(), main(), brand(), ctx(), dirname, Doc, ensureBucket() (+13 more)

### Community 41 - "jalali.ts"
Cohesion: 0.38
Nodes (12): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+4 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.25
Nodes (16): Tray(), addToTray(), clearTray(), empty, lines, listeners, load(), save() (+8 more)

### Community 43 - "route.tsx"
Cohesion: 0.15
Nodes (16): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+8 more)

### Community 44 - "home/data.ts"
Cohesion: 0.15
Nodes (30): addMonths(), daysBetween(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), monthsRange(), toJalali(), getShelf() (+22 more)

### Community 45 - "passes.ts"
Cohesion: 0.15
Nodes (14): token(), avatarOf(), Claim, claimPass(), GuestPass, hashCode(), PASS_COOKIE, PASS_MS (+6 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.09
Nodes (23): Desk, DeskCategory, DeskItem, GAPS, ING, INK_HEX, ItemPanel(), remove() (+15 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.11
Nodes (29): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay(), day, Detail() (+21 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.11
Nodes (15): Item, MEALS, Demo, DEMOS, dirname, hum(), ref(), run() (+7 more)

### Community 49 - "SurveyRunner.tsx"
Cohesion: 0.08
Nodes (39): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), FeedbackBox() (+31 more)

### Community 50 - "next"
Cohesion: 0.09
Nodes (46): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+38 more)

### Community 51 - "Browse.tsx"
Cohesion: 0.16
Nodes (18): Browse(), Finding, START, PublicVoice, anyHeard(), CALM, inSection(), matches() (+10 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "EngineRoom.tsx"
Cohesion: 0.21
Nodes (14): setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf(), Lever() (+6 more)

### Community 55 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 56 - "GamesApp.tsx"
Cohesion: 0.14
Nodes (18): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+10 more)

### Community 57 - "engine/server.ts"
Cohesion: 0.23
Nodes (18): lockAction(), SwitchResult, Section, device(), ENGINE_PATH, engineConfigured(), engineOwner(), engineSession() (+10 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "keys.ts"
Cohesion: 0.13
Nodes (19): SECURE_COOKIES, isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+11 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "Hall.ts"
Cohesion: 0.25
Nodes (9): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+1 more)

### Community 63 - "keys.ts"
Cohesion: 0.10
Nodes (28): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, PersonVM, Door (+20 more)

### Community 64 - "Notebook.tsx"
Cohesion: 0.18
Nodes (16): deleteSurveyAction(), saveSurveyAction(), setSurveyStatusAction(), SurveyWords, toBlocks(), TYPES, DraftQuestion, QType (+8 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.14
Nodes (13): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks) (+5 more)

### Community 67 - "reports/page.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 68 - "Hall.ts"
Cohesion: 0.21
Nodes (10): Guest, GuestT, HALL_CHANNEL, HallNotice, HallState, gamesSecret(), GuestClaims, sign() (+2 more)

### Community 69 - "ref_vitest"
Cohesion: 0.19
Nodes (7): HOME_SECTION_LABELS, HOME_SECTIONS, homeOrder(), getMenu, fakeReq(), revalidateSite, runAfterChange()

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (30): metadata, RecordPage(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+22 more)

### Community 71 - "کار تیمی (Team workflow guide)"
Cohesion: 0.24
Nodes (7): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), کار تیمی (Team workflow guide), graphify setup (uv tool install graphifyy, graphify hook install merge driver), Shared hot-spot files (coordinate before editing)

### Community 72 - "pwa.ts"
Cohesion: 0.21
Nodes (11): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+3 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "ref_vitest"
Cohesion: 0.13
Nodes (24): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+16 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "server-only"
Cohesion: 0.16
Nodes (17): asMedia(), MediaLike, ORIGIN, relativeUrl(), thumb(), getPriceBook(), Drizzle, getLogbook() (+9 more)

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "route.tsx"
Cohesion: 0.14
Nodes (17): generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL, revalidate, metadata (+9 more)

### Community 81 - "next.config.ts"
Cohesion: 0.18
Nodes (9): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms (+1 more)

### Community 82 - "engine.test.ts"
Cohesion: 0.20
Nodes (7): base32(), totpAt(), RFC-6238, RFC-6238, qrcode, bytes, require

### Community 83 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (20): deviceOf(), dynamic, POST(), ANALYTICS_EVENTS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput (+12 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.13
Nodes (13): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room) (+5 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.18
Nodes (11): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+3 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "MenuDesk"
Cohesion: 0.24
Nodes (11): reorderCategoriesAction(), reorderItemsAction(), blank(), onScroll(), MenuDesk(), jump(), moveCat(), moveItem() (+3 more)

### Community 96 - "site.ts"
Cohesion: 0.10
Nodes (30): asset(), Card, cardFor(), drawable(), GET(), Words(), GET(), revalidate (+22 more)

### Community 98 - "season.spec.ts"
Cohesion: 0.29
Nodes (6): MONTH_THEMES, MORE, now, OFF, setSeason(), thisMonth

### Community 99 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 100 - "counter/page.tsx"
Cohesion: 0.15
Nodes (17): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+9 more)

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
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 107 - "PricesRoom.tsx"
Cohesion: 0.08
Nodes (45): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), PriceBook (+37 more)

### Community 110 - "proxy.ts"
Cohesion: 0.14
Nodes (17): defaultLocale, Locale, localeMeta, locales, sectionOfPath(), guestMode(), guestModeNow(), config (+9 more)

### Community 113 - "Rail.tsx"
Cohesion: 0.13
Nodes (24): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+16 more)

### Community 114 - "counter/layout.tsx"
Cohesion: 0.08
Nodes (31): CounterLayout(), metadata, viewport, dynamic, displayFa, displayLatin, fontVariables, serifFa (+23 more)

### Community 117 - "@playwright/test"
Cohesion: 0.09
Nodes (12): pages, OWNED, codes, phone(), tag, adminApi(), BASE, isOn() (+4 more)

### Community 119 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 122 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 123 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 124 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 126 - "menu/queries.ts"
Cohesion: 0.13
Nodes (19): ChoiceGroupVM, Menu, DIET_TAGS, DietTag, EMBLEMS, HOUR_RE, Ingredient, Ink (+11 more)

### Community 143 - "engine/sections.ts"
Cohesion: 0.16
Nodes (16): closed, EngineLog, EngineRoom, COUNTER_MODES, CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode (+8 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 886 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **30 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `serverErrors.ts`, `Gramophone.tsx`, `security.ts`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `apps_web_src_payload_types`, `TicketBooth.tsx`, `PhoneCorner.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `react`, `SeasonFeature.tsx`, `footerPages.ts`, `MenuDesk.tsx`, `PasswordForm.tsx`, `counter/actions.ts`, `MenuExperience.tsx`, `TasksRoom.tsx`, `Crate.tsx`, `VoiceRecorder.tsx`, `passes.ts`, `MenuDesk.tsx`, `SurveyRunner.tsx`, `EngineRoom.tsx`, `GamesApp.tsx`, `engine/server.ts`, `web/package.json`, `keys.ts`, `Notebook.tsx`, `reports/page.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `ref_vitest`, `server-only`, `route.tsx`, `next.config.ts`, `(payload)/layout.tsx`, `SectionGate.tsx`, `site.ts`, `counter/page.tsx`, `engine/page.tsx`, `proxy.ts`, `Rail.tsx`, `counter/layout.tsx`, `menu/queries.ts`?**
  _High betweenness centrality (0.269) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `notes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12473118279569892 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Gramophone.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `passes.ts`, `TicketBooth.tsx`, `src/constants.ts`, `PhoneCorner.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `persian.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `SeasonFeature.tsx`, `MenuDesk.tsx`, `PasswordForm.tsx`, `counter/actions.ts`, `MenuExperience.tsx`, `TasksRoom.tsx`, `Crate.tsx`, `VoiceRecorder.tsx`, `trayStore.ts`, `route.tsx`, `MenuDesk.tsx`, `Booth.tsx`, `SurveyRunner.tsx`, `next`, `Browse.tsx`, `EngineRoom.tsx`, `GamesApp.tsx`, `web/package.json`, `Notebook.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Insights.tsx`, `(payload)/layout.tsx`, `site.ts`, `SeasonLayer.tsx`, `engine/page.tsx`, `PricesRoom.tsx`, `Rail.tsx`, `counter/layout.tsx`, `menu/queries.ts`?**
  _High betweenness centrality (0.141) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08506493506493507 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `notes.ts`, `boot.ts`, `security.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `apps_web_src_payload_types`, `TicketBooth.tsx`, `src/constants.ts`, `[locale]/page.tsx`, `MenuDesk.tsx`, `PasswordForm.tsx`, `counter/actions.ts`, `TasksRoom.tsx`, `Crate.tsx`, `route.tsx`, `home/data.ts`, `passes.ts`, `SurveyRunner.tsx`, `next`, `Browse.tsx`, `engine/server.ts`, `keys.ts`, `Notebook.tsx`, `SignboardRoom.tsx`, `server-only`, `contracts/src/index.ts`, `MenuDesk`, `site.ts`, `engine/page.tsx`, `PricesRoom.tsx`, `Rail.tsx`, `menu/queries.ts`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._