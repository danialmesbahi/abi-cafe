# Graph Report - abi-cafe  (2026-10-15)

## Corpus Check
- 456 files · ~240,797 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 73 file(s) not represented in the graph (top: .css 63, (none) 7, .example 2)

## Summary
- 2765 nodes · 7737 edges · 143 communities (119 shown, 24 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `68a3f562`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- notes.ts
- Gramophone.tsx
- engine/sections.ts
- members/me/route.ts
- [locale]/menu/page.tsx
- members/server.ts
- getPayloadClient
- next
- SiteFooter.tsx
- seo.ts
- dependencies
- HallView.tsx
- faNum
- keys.ts
- PhoneCorner.tsx
- payload.config.ts
- compilerOptions
- PageLoading
- WritingDesk.tsx
- MyCard.tsx
- react
- HarborHero.tsx
- ItemRow.tsx
- preview-main.mjs
- games/package.json
- TodayBoard.tsx
- menu/queries.ts
- persian.ts
- track
- tehran.ts
- access.ts
- security.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- src/constants.ts
- toFaDigits
- Crate.tsx
- useTake.ts
- player.ts
- seed.ts
- passes.ts
- trayStore.ts
- route.tsx
- home/data.ts
- Hall.ts
- MenuDesk.tsx
- Booth.tsx
- next.config.ts
- SurveyRunner.tsx
- requireStaff
- Browse.tsx
- contracts/package.json
- compilerOptions
- EngineRoom.tsx
- devDependencies
- راهنمای کارکنان (Staff guide)
- demo-voices.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- ref_vitest
- (payload)/layout.tsx
- pwa.ts
- SailNav.tsx
- surveys/data.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- README.md
- reports/page.tsx
- engine/server.ts
- fonts.ts
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- Surveys.ts
- update.sh
- revalidate.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- matchScore
- find.ts
- qr.ts
- Posts.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- contracts/src/index.ts
- [locale]/games/page.tsx
- setup-password.sh
- tokens/package.json
- games.ts
- Dooz.ts
- backup.sh
- SectionGate
- ping/route.ts
- Users.ts
- llms.ts
- web/package.json
- Notebook.tsx
- DoozTable.tsx
- counter/page.tsx
- footerPages.ts
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- persianText.ts
- config.ts
- PricesRoom.tsx
- devDependencies
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- proxy.ts
- migrations/index.ts
- sitemap.ts
- SurveyResults.tsx
- اتاق‌ها (staff rooms, one per door)
- install.sh
- @playwright/test
- [locale]/layout.tsx
- session.ts
- @payloadcms/db-postgres
- serverErrors.ts
- Shell.tsx
- import-music.ts
- install-git-hooks.sh
- sfx.ts
- cdn-mode.sh
- engine-setup.sh
- payload
- Never invent café facts (prices, address, hours)
- globals.ts
- dotenv
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 155 edges
2. `next` - 122 edges
3. `react` - 91 edges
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
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md

## Import Cycles
- None detected.

## Communities (143 total, 24 thin omitted)

### Community 0 - "notes.ts"
Cohesion: 0.10
Nodes (35): tehranDate(), Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction() (+27 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.12
Nodes (29): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+21 more)

### Community 2 - "engine/sections.ts"
Cohesion: 0.19
Nodes (19): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), CounterMode, DEFAULT_MODES, GUEST_MODES (+11 more)

### Community 3 - "members/me/route.ts"
Cohesion: 0.16
Nodes (29): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+21 more)

### Community 4 - "[locale]/menu/page.tsx"
Cohesion: 0.16
Nodes (20): robots(), AboutPage(), revalidate, JournalPage(), metadata, revalidate, MEAL_LABEL, MenuPage() (+12 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (35): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+27 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.16
Nodes (35): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, getStoryBody() (+27 more)

### Community 7 - "next"
Cohesion: 0.10
Nodes (25): ArticlePage(), authorLd(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), MediaLike, formatDate(), ArticleBar() (+17 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.17
Nodes (16): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+8 more)

### Community 9 - "seo.ts"
Cohesion: 0.14
Nodes (25): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+17 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.13
Nodes (23): Invite, GameGlyph(), clock, CLOSED, Countdown(), dayKey, HallView(), LineDot() (+15 more)

### Community 12 - "faNum"
Cohesion: 0.12
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 13 - "keys.ts"
Cohesion: 0.12
Nodes (25): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, PersonVM (+17 more)

### Community 14 - "PhoneCorner.tsx"
Cohesion: 0.11
Nodes (31): CORD_DOWN, CORD_FROM, CORD_TO, CORD_UP, HANDSET, HANDSET_MID, HandsetIcon(), LIFT (+23 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.09
Nodes (23): Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom, GamePasses (+15 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (29): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+21 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.09
Nodes (30): dynamic, MePage(), metadata, announceCard(), CardFace(), ERRORS, MyCard(), Profile() (+22 more)

### Community 20 - "react"
Cohesion: 0.05
Nodes (72): dynamic, LoginPage(), metadata, safeNext(), dynamic, MePage(), metadata, forgetRate() (+64 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.23
Nodes (10): Daypart, daypartNow(), DAYPARTS, HarborHero(), HERO_ART, cx(), Key(), MenuKey() (+2 more)

### Community 22 - "ItemRow.tsx"
Cohesion: 0.14
Nodes (28): lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks(), needsChoice() (+20 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.07
Nodes (28): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, @colyseus/sdk (+20 more)

### Community 25 - "TodayBoard.tsx"
Cohesion: 0.16
Nodes (16): Board, BoardItem, AnnounceSheet(), Entry, Group, IDEAS, Mark(), NoteSheet() (+8 more)

### Community 26 - "menu/queries.ts"
Cohesion: 0.11
Nodes (23): ChoiceGroupVM, MenuCategories, Bean(), Cube(), ING, TasteMeter(), Menu, DietTag (+15 more)

### Community 27 - "persian.ts"
Cohesion: 0.09
Nodes (24): HomePage(), revalidate, metadata, revalidate, SurveysPage(), ARABIC_TO_PERSIAN, formatDayMonth(), formatPrice() (+16 more)

### Community 28 - "track"
Cohesion: 0.19
Nodes (13): metadata, NotFound(), flush(), getSource(), optedOut(), queue, sessionId(), track() (+5 more)

### Community 29 - "tehran.ts"
Cohesion: 0.38
Nodes (4): dynamic, metadata, TodayRoom(), tehranDayLine()

### Community 30 - "access.ts"
Cohesion: 0.12
Nodes (20): AnalyticsEvents, pausedKeys(), allow(), allowField(), holdsWorking(), isStaff(), MEDIA_KEYS, nobody() (+12 more)

### Community 31 - "security.ts"
Cohesion: 0.12
Nodes (20): dynamic, GET(), PURPOSES, downsample(), dynamic, maxDuration, POST(), AudioContainer (+12 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.10
Nodes (32): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+24 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.20
Nodes (10): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns, کار تیمی (Team workflow guide) (+2 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "src/constants.ts"
Cohesion: 0.12
Nodes (22): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, RotaryDial(), Phase (+14 more)

### Community 36 - "toFaDigits"
Cohesion: 0.22
Nodes (16): toFaDigits(), clamp(), Filter, FlavorMap(), toPos(), Card(), SeasonFeature(), SeasonLeft() (+8 more)

### Community 37 - "Crate.tsx"
Cohesion: 0.16
Nodes (19): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+11 more)

### Community 38 - "useTake.ts"
Cohesion: 0.30
Nodes (12): analyse(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), Take, TakePhase (+4 more)

### Community 39 - "player.ts"
Cohesion: 0.17
Nodes (20): AudioKind, el(), getAnalyser(), idle(), initial, listeners, nextTrack(), prevTrack() (+12 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "passes.ts"
Cohesion: 0.16
Nodes (19): dynamic, POST(), dynamic, GET(), cleanFa(), Claim, claimPass(), currentPass() (+11 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (19): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+11 more)

### Community 43 - "route.tsx"
Cohesion: 0.12
Nodes (23): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+15 more)

### Community 44 - "home/data.ts"
Cohesion: 0.07
Nodes (58): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+50 more)

### Community 45 - "Hall.ts"
Cohesion: 0.17
Nodes (8): clear(), Guest, GuestT, Hall, HallState, GAMES, isReadyGame(), GuestClaims

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (50): faMoney(), CategoryDraft, CategoryDraftInput, deleteItemAction(), deleteShelfAction(), first(), ItemDraft, ItemDraftInput (+42 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.16
Nodes (16): Booth(), decide(), dropPhoto(), saveWords(), day, Detail(), EraseButton(), inkOf() (+8 more)

### Community 48 - "next.config.ts"
Cohesion: 0.12
Nodes (10): csp, dirname, httpsSite, nextConfig, securityHeaders, call(), created, photoFile (+2 more)

### Community 49 - "SurveyRunner.tsx"
Cohesion: 0.17
Nodes (15): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), Answers, Final(), Question(), Stage (+7 more)

### Community 50 - "requireStaff"
Cohesion: 0.08
Nodes (40): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+32 more)

### Community 51 - "Browse.tsx"
Cohesion: 0.18
Nodes (17): formatDuration(), Browse(), Finding, RowFace(), START, anyHeard(), CALM, inSection() (+9 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "EngineRoom.tsx"
Cohesion: 0.18
Nodes (14): clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf(), Lever(), modeOf() (+6 more)

### Community 55 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 56 - "راهنمای کارکنان (Staff guide)"
Cohesion: 0.33
Nodes (8): Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), تابلوی کلیدها (key board: per-person access keys), راهنمای کارکنان (Staff guide), One-time password onboarding (first login sets own password), Instant receipt with «برگردون» (undo) after every room action

### Community 57 - "demo-voices.ts"
Cohesion: 0.32
Nodes (6): Demo, DEMOS, dirname, hum(), ref(), run()

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.16
Nodes (17): First-party analytics (no cookies, GPC/DNT respected, retention purge), «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, DailyStats (nightly rollup of raw events), Events collection (music nights, workshops), MenuItems visibility + soldOutOn (Tehran date) (+9 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "ref_vitest"
Cohesion: 0.20
Nodes (9): token(), until(), wait(), fakeReq(), revalidateSite, runAfterChange(), sign(), signGuestToken() (+1 more)

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 62 - "pwa.ts"
Cohesion: 0.21
Nodes (11): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+3 more)

### Community 63 - "SailNav.tsx"
Cohesion: 0.15
Nodes (13): CARD_EVENT, CardHint, readCardHint(), CardStamp(), HeaderShell(), NAV, NavKey, Move (+5 more)

### Community 64 - "surveys/data.ts"
Cohesion: 0.16
Nodes (19): parseEmbed(), Provider, getNotebook(), NoteSurvey, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+11 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "README.md"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 67 - "reports/page.tsx"
Cohesion: 0.18
Nodes (13): dynamic, metadata, ReportsRoom(), Logbook, dayLabel(), DEVICE, fa(), faD() (+5 more)

### Community 68 - "engine/server.ts"
Cohesion: 0.15
Nodes (27): logoutAction(), cookieName(), currentSessionId(), getStaff, lockAction(), setModeAction(), SwitchResult, guestModesFor() (+19 more)

### Community 69 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (22): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+14 more)

### Community 71 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "Surveys.ts"
Cohesion: 0.22
Nodes (9): formatSlug(), slugField(), normalizeFa(), slugify(), common, options, questionBlocks, surveyResultsAccess (+1 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "revalidate.ts"
Cohesion: 0.11
Nodes (25): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+17 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 81 - "find.ts"
Cohesion: 0.19
Nodes (12): pickShelf(), BoothVoice, VoiceStatus, Findable, findVoices(), hayOf(), hays, onShelf() (+4 more)

### Community 82 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 83 - "Posts.ts"
Cohesion: 0.16
Nodes (13): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+5 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (18): dynamic, SECURE_COOKIES, isSurveyOpen(), QuestionShape, analyticsEventSchema, answerValueSchema, GuestNameInput, memberCodeSchema (+10 more)

### Community 86 - "[locale]/games/page.tsx"
Cohesion: 0.22
Nodes (10): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "games.ts"
Cohesion: 0.19
Nodes (12): claim(), Door(), go(), ERRORS, GuestPass, AVATARS, AvatarSlug, normalizePassCode() (+4 more)

### Community 91 - "Dooz.ts"
Cohesion: 0.14
Nodes (13): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+5 more)

### Community 93 - "SectionGate"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "Users.ts"
Cohesion: 0.16
Nodes (13): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+5 more)

### Community 96 - "llms.ts"
Cohesion: 0.24
Nodes (9): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+1 more)

### Community 97 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 98 - "Notebook.tsx"
Cohesion: 0.23
Nodes (10): DraftQuestion, QType, blankQ(), Builder(), dayOf(), Notebook(), setStatus(), pct() (+2 more)

### Community 99 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 100 - "counter/page.tsx"
Cohesion: 0.11
Nodes (29): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+21 more)

### Community 101 - "footerPages.ts"
Cohesion: 0.43
Nodes (5): locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized()

### Community 102 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.14
Nodes (17): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+9 more)

### Community 104 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "config.ts"
Cohesion: 0.29
Nodes (7): defaultLocale, Locale, localeMeta, useSitePath(), AnalyticsTracker(), setSource(), i18n / RTL (Persian default locale, clean URLs, logical properties)

### Community 107 - "PricesRoom.tsx"
Cohesion: 0.11
Nodes (31): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices (+23 more)

### Community 108 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 109 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 110 - "proxy.ts"
Cohesion: 0.21
Nodes (14): sectionOfPath(), ensureEngine(), guestMode(), guestModeNow(), snapshot, config, EDGE_HEADERS, isEngineOwner() (+6 more)

### Community 112 - "sitemap.ts"
Cohesion: 0.29
Nodes (9): manifest(), everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap() (+1 more)

### Community 113 - "SurveyResults.tsx"
Cohesion: 0.70
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 114 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 117 - "@playwright/test"
Cohesion: 0.08
Nodes (12): [path = '/', name = 'page'], pages, OWNED, codes, tag, adminApi(), BASE, isOn() (+4 more)

### Community 122 - "[locale]/layout.tsx"
Cohesion: 0.13
Nodes (18): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), OG_IMAGE, ErrorWatch() (+10 more)

### Community 123 - "session.ts"
Cohesion: 0.17
Nodes (22): asMedia(), ORIGIN, relativeUrl(), Sheet, DeskImage, toDeskImage(), CrateRecord, getPriceBook() (+14 more)

### Community 126 - "Shell.tsx"
Cohesion: 0.18
Nodes (13): CounterLayout(), metadata, viewport, dynamic, badgesAction(), BadgeContext, Badges, FrameGate() (+5 more)

### Community 128 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 132 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 139 - "payload"
Cohesion: 0.13
Nodes (13): Item, MEALS, guardFields(), PRESETS, MenuChoices, DAILY, MenuItems, PriceChanges (+5 more)

### Community 149 - "globals.ts"
Cohesion: 0.33
Nodes (6): group, HomePage, SiteSettings, HOME_SECTION_LABELS, HOME_SECTIONS, homeOrder()

### Community 159 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 881 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `notes.ts`, `Gramophone.tsx`, `[locale]/menu/page.tsx`, `members/server.ts`, `getPayloadClient`, `SiteFooter.tsx`, `seo.ts`, `faNum`, `keys.ts`, `PhoneCorner.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `react`, `HarborHero.tsx`, `ItemRow.tsx`, `persian.ts`, `track`, `tehran.ts`, `MenuExperience.tsx`, `src/constants.ts`, `toFaDigits`, `Crate.tsx`, `passes.ts`, `trayStore.ts`, `route.tsx`, `home/data.ts`, `MenuDesk.tsx`, `next.config.ts`, `SurveyRunner.tsx`, `requireStaff`, `EngineRoom.tsx`, `(payload)/layout.tsx`, `SailNav.tsx`, `reports/page.tsx`, `engine/server.ts`, `fonts.ts`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `revalidate.ts`, `contracts/src/index.ts`, `[locale]/games/page.tsx`, `SectionGate`, `web/package.json`, `Notebook.tsx`, `counter/page.tsx`, `footerPages.ts`, `engine/page.tsx`, `config.ts`, `proxy.ts`, `sitemap.ts`, `[locale]/layout.tsx`, `session.ts`, `serverErrors.ts`, `Shell.tsx`?**
  _High betweenness centrality (0.270) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `notes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09513742071881606 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `notes.ts`, `Gramophone.tsx`, `getPayloadClient`, `next`, `SiteFooter.tsx`, `HallView.tsx`, `faNum`, `PhoneCorner.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `HarborHero.tsx`, `ItemRow.tsx`, `TodayBoard.tsx`, `menu/queries.ts`, `persian.ts`, `track`, `MenuExperience.tsx`, `src/constants.ts`, `toFaDigits`, `Crate.tsx`, `useTake.ts`, `player.ts`, `trayStore.ts`, `route.tsx`, `home/data.ts`, `MenuDesk.tsx`, `Booth.tsx`, `SurveyRunner.tsx`, `Browse.tsx`, `EngineRoom.tsx`, `(payload)/layout.tsx`, `SailNav.tsx`, `surveys/data.ts`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Insights.tsx`, `games.ts`, `web/package.json`, `Notebook.tsx`, `DoozTable.tsx`, `counter/page.tsx`, `engine/page.tsx`, `config.ts`, `PricesRoom.tsx`, `SurveyResults.tsx`, `[locale]/layout.tsx`, `session.ts`, `Shell.tsx`?**
  _High betweenness centrality (0.132) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12477718360071301 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `notes.ts`, `members/me/route.ts`, `[locale]/menu/page.tsx`, `members/server.ts`, `next`, `seo.ts`, `faNum`, `keys.ts`, `PhoneCorner.tsx`, `react`, `menu/queries.ts`, `persian.ts`, `security.ts`, `Crate.tsx`, `passes.ts`, `route.tsx`, `home/data.ts`, `MenuDesk.tsx`, `SurveyRunner.tsx`, `requireStaff`, `surveys/data.ts`, `engine/server.ts`, `SignboardRoom.tsx`, `contracts/src/index.ts`, `llms.ts`, `engine/page.tsx`, `sitemap.ts`, `session.ts`, `Shell.tsx`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._