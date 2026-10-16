# Graph Report - Abi Cafe  (2026-10-17)

## Corpus Check
- 476 files · ~263,503 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 79 file(s) not represented in the graph (top: .css 67, (none) 7, .example 2)

## Summary
- 2947 nodes · 8244 edges · 141 communities (113 shown, 28 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a99b4da3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- passes.ts
- Gramophone.tsx
- PhoneCorner.tsx
- WaysTable.tsx
- VoiceRecorder.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SailNav.tsx
- doors.ts
- dependencies
- games.ts
- TicketBooth.tsx
- toFaDigits
- track
- payload.config.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- payload
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- PricesRoom.tsx
- counter/page.tsx
- Tapes.tsx
- ItemSheet.tsx
- faNum
- PasswordForm.tsx
- surveys/queries.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- اتاق‌ها (staff rooms, one per door)
- closed/page.tsx
- [locale]/layout.tsx
- SurveyResults.tsx
- SailNav.tsx
- seed.ts
- Morning daily job (archive board, expire sold-out, roll up stats)
- trayStore.ts
- seo-round2.test.ts
- toFaDigits
- Voices.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- FlavorMap.tsx
- requireStaff
- KeyBoard.tsx
- contracts/package.json
- compilerOptions
- surveys/data.ts
- security.ts
- src/constants.ts
- gameToken.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- counter/layout.tsx
- web/package.json
- Dooz.ts
- revalidate.ts
- keys.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- reports/page.tsx
- persian.ts
- pwa.ts
- RecordFlow.tsx
- کار تیمی (Team workflow guide)
- toFaDigits
- SignboardRoom.tsx
- Crate.tsx
- update.sh
- EngineRoom.tsx
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- site.ts
- next.config.ts
- demo-meals.ts
- contracts/src/index.ts
- (payload)/layout.tsx
- setup-password.sh
- tokens/package.json
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- dotenv
- TasksRoom.tsx
- ref_vitest
- members/collections.ts
- formatPrice
- devDependencies
- engine/page.tsx
- shot.mjs
- qr.ts
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- engine/sections.ts
- migrations/index.ts
- @payloadcms/db-postgres
- طرح پروفایل مهمان‌ها («کارت آبی»)
- install.sh
- @playwright/test
- engine/server.ts
- config.ts
- menu/queries.ts
- tokens/src/index.ts
- dependencies
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- Posts.ts
- install-git-hooks.sh
- AGENTS.md
- cdn-mode.sh
- engine-setup.sh
- SurveyRunner.tsx
- serverErrors.ts
- Dooz
- devDependencies
- scripts
- Three-stamp login sheet (phone, code, name/face)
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
9. `MenuDesk()` - 40 edges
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
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Nothing fabricated is published`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Communities (141 total, 28 thin omitted)

### Community 0 - "passes.ts"
Cohesion: 0.09
Nodes (28): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+20 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "PhoneCorner.tsx"
Cohesion: 0.11
Nodes (25): formatDuration(), TapeCard(), Cassette(), BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO (+17 more)

### Community 3 - "WaysTable.tsx"
Cohesion: 0.15
Nodes (20): FirstAsk(), HomeAsk(), instaWay(), art(), Facts(), InstaGlyph(), MapBand(), PEAKS (+12 more)

### Community 4 - "VoiceRecorder.tsx"
Cohesion: 0.22
Nodes (16): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+8 more)

### Community 5 - "members/server.ts"
Cohesion: 0.07
Nodes (44): dynamic, POST(), dynamic, MePage(), metadata, MyCard(), codeHashOf(), CodeResult (+36 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.11
Nodes (50): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, Story, deleteCategoryAction(), deleteItemAction(), first() (+42 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (30): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), MediaLike, formatDate() (+22 more)

### Community 8 - "SailNav.tsx"
Cohesion: 0.17
Nodes (16): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+8 more)

### Community 9 - "doors.ts"
Cohesion: 0.19
Nodes (15): badgesAction(), BadgeContext, Badges, FrameGate(), PersonVM, Frame(), Door, doorsFor() (+7 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.11
Nodes (29): Invite, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+21 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (34): SECURE_COOKIES, issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf() (+26 more)

### Community 13 - "toFaDigits"
Cohesion: 0.14
Nodes (29): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+21 more)

### Community 14 - "track"
Cohesion: 0.19
Nodes (13): metadata, NotFound(), flush(), flushTrack(), optedOut(), queue, sessionId(), track() (+5 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.10
Nodes (19): Posts, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+11 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (42): openStoryAction(), saveStoryAction(), Block, blockNode(), el(), FigureImage, imageOf(), Lex (+34 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.08
Nodes (28): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, Profile() (+20 more)

### Community 20 - "payload"
Cohesion: 0.16
Nodes (16): guardFields(), AnalyticsEvents, pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField() (+8 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.08
Nodes (34): generateMetadata(), HomePage(), revalidate, asMedia(), ORIGIN, relativeUrl(), getPriceBook(), Drizzle (+26 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.15
Nodes (26): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+18 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.05
Nodes (63): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), cleanHandle() (+55 more)

### Community 24 - "games/package.json"
Cohesion: 0.13
Nodes (16): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+8 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.11
Nodes (32): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+24 more)

### Community 26 - "counter/page.tsx"
Cohesion: 0.09
Nodes (36): dynamic, LoginPage(), metadata, safeNext(), dynamic, metadata, art(), dayLine() (+28 more)

### Community 27 - "Tapes.tsx"
Cohesion: 0.10
Nodes (38): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, toggleVoice() (+30 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (28): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), Dots(), DownIcon(), flagOf() (+20 more)

### Community 29 - "faNum"
Cohesion: 0.07
Nodes (43): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), faNum() (+35 more)

### Community 30 - "PasswordForm.tsx"
Cohesion: 0.11
Nodes (26): MePage(), LoginResult, PasswordResult, Eye(), JsFlag(), ExitIcon(), Leave(), LogoutKey() (+18 more)

### Community 31 - "surveys/queries.ts"
Cohesion: 0.20
Nodes (12): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+4 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.10
Nodes (35): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+27 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 36 - "closed/page.tsx"
Cohesion: 0.40
Nodes (4): ClosedRoom(), dynamic, metadata, KEY_BY_NAME

### Community 37 - "[locale]/layout.tsx"
Cohesion: 0.16
Nodes (16): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), swUrl(), ErrorWatch() (+8 more)

### Community 38 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 39 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 42 - "trayStore.ts"
Cohesion: 0.14
Nodes (19): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+11 more)

### Community 43 - "seo-round2.test.ts"
Cohesion: 0.13
Nodes (21): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+13 more)

### Community 44 - "toFaDigits"
Cohesion: 0.06
Nodes (64): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+56 more)

### Community 45 - "Voices.ts"
Cohesion: 0.15
Nodes (12): auditHooks(), AuditLog, AuditOptions, SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf() (+4 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.04
Nodes (79): faMoney(), CategoryDraft, CategoryDraftInput, deleteShelfAction(), Flags, ItemDraft, ItemDraftInput, money (+71 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.08
Nodes (39): ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay() (+31 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.11
Nodes (16): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+8 more)

### Community 49 - "FlavorMap.tsx"
Cohesion: 0.47
Nodes (5): clamp(), Filter, FlavorMap(), toPos(), FlavorMap

### Community 50 - "requireStaff"
Cohesion: 0.08
Nodes (48): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+40 more)

### Community 51 - "KeyBoard.tsx"
Cohesion: 0.11
Nodes (44): KeysPage(), forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction() (+36 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "surveys/data.ts"
Cohesion: 0.60
Nodes (4): getNotebook(), NoteSurvey, toDraft(), SurveyResults

### Community 55 - "security.ts"
Cohesion: 0.09
Nodes (54): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), dynamic (+46 more)

### Community 56 - "src/constants.ts"
Cohesion: 0.19
Nodes (15): aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow, responsesToCsv(), StoredQuestion, rows (+7 more)

### Community 57 - "gameToken.ts"
Cohesion: 0.23
Nodes (8): token(), until(), wait(), gamesSecret(), GuestClaims, sign(), signGuestToken(), verifyGuestToken()

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "counter/layout.tsx"
Cohesion: 0.14
Nodes (15): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+7 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "Dooz.ts"
Cohesion: 0.17
Nodes (13): DoozState, PlayerT, Seat, canPlay(), LINES, Mark, winningLine(), GuestT (+5 more)

### Community 63 - "revalidate.ts"
Cohesion: 0.15
Nodes (18): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+10 more)

### Community 64 - "keys.ts"
Cohesion: 0.11
Nodes (25): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+17 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "reports/page.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 68 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, toLatinDigits(), weekday, slugify()

### Community 69 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (27): metadata, RecordPage(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+19 more)

### Community 71 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+7 more)

### Community 72 - "toFaDigits"
Cohesion: 0.19
Nodes (15): toFaDigits(), SeasonCard(), useNow(), Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonTile() (+7 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.34
Nodes (9): Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA, Shift (+1 more)

### Community 74 - "Crate.tsx"
Cohesion: 0.32
Nodes (10): reorderRecordsAction(), AddSheet(), Crate(), move(), RecordSheet(), toneOf(), TONES, Turntable() (+2 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (21): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+13 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "site.ts"
Cohesion: 0.10
Nodes (26): robots(), AboutPage(), revalidate, MEAL_LABEL, MenuPage(), revalidate, metadata, revalidate (+18 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (22): deviceOf(), dynamic, POST(), ANALYTICS_EVENTS, VOICE_MOODS, VOICE_THEMES, analyticsBatchSchema, analyticsEventSchema (+14 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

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
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 97 - "TasksRoom.tsx"
Cohesion: 0.09
Nodes (31): tehranDate(), Body(), ForYou(), mark(), mark(), markNoteAction(), seenNotesAction(), Kind (+23 more)

### Community 98 - "ref_vitest"
Cohesion: 0.18
Nodes (13): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+5 more)

### Community 99 - "members/collections.ts"
Cohesion: 0.14
Nodes (11): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+3 more)

### Community 100 - "formatPrice"
Cohesion: 0.24
Nodes (9): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+1 more)

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 103 - "engine/page.tsx"
Cohesion: 0.16
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 105 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 110 - "engine/sections.ts"
Cohesion: 0.17
Nodes (15): manifest(), COUNTER_MODES, CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode, MODE_LABEL, Modes (+7 more)

### Community 114 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 117 - "@playwright/test"
Cohesion: 0.10
Nodes (12): pages, OWNED, codes, phone(), tag, adminApi(), BASE, isOn() (+4 more)

### Community 119 - "engine/server.ts"
Cohesion: 0.16
Nodes (25): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), device(), engineConfigured(), ensureEngine() (+17 more)

### Community 123 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 124 - "menu/queries.ts"
Cohesion: 0.13
Nodes (16): ChoiceGroupVM, Bean(), Cube(), ING, TasteMeter(), SeasonPick, DIET_TAGS, DietTag (+8 more)

### Community 126 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 127 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "Posts.ts"
Cohesion: 0.10
Nodes (24): href(), formatSlug(), slugField(), readingMinutes(), JOURNAL_LISTS, revalidateSite(), warmPage(), articleBlocks (+16 more)

### Community 138 - "SurveyRunner.tsx"
Cohesion: 0.13
Nodes (21): getSource(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer() (+13 more)

### Community 143 - "Dooz"
Cohesion: 0.29
Nodes (3): Dooz, DoozPlayer, isFull()

### Community 145 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 146 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 152 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 929 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **28 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `requireStaff` to `passes.ts`, `Gramophone.tsx`, `Posts.ts`, `WaysTable.tsx`, `PhoneCorner.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `doors.ts`, `SurveyRunner.tsx`, `VoiceRecorder.tsx`, `serverErrors.ts`, `toFaDigits`, `track`, `TicketBooth.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `counter/page.tsx`, `Tapes.tsx`, `ItemSheet.tsx`, `faNum`, `PasswordForm.tsx`, `surveys/queries.ts`, `MenuExperience.tsx`, `closed/page.tsx`, `[locale]/layout.tsx`, `SailNav.tsx`, `trayStore.ts`, `seo-round2.test.ts`, `toFaDigits`, `MenuDesk.tsx`, `KeyBoard.tsx`, `security.ts`, `counter/layout.tsx`, `web/package.json`, `reports/page.tsx`, `RecordFlow.tsx`, `toFaDigits`, `SignboardRoom.tsx`, `Crate.tsx`, `EngineRoom.tsx`, `site.ts`, `next.config.ts`, `(payload)/layout.tsx`, `SectionGate.tsx`, `ref_vitest`, `engine/page.tsx`, `engine/sections.ts`, `engine/server.ts`, `config.ts`?**
  _High betweenness centrality (0.243) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `passes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08888888888888889 - nodes in this community are weakly interconnected._
- **Why does `react` connect `trayStore.ts` to `passes.ts`, `Gramophone.tsx`, `PhoneCorner.tsx`, `WaysTable.tsx`, `VoiceRecorder.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `doors.ts`, `SurveyRunner.tsx`, `games.ts`, `TicketBooth.tsx`, `track`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `counter/page.tsx`, `Tapes.tsx`, `ItemSheet.tsx`, `faNum`, `PasswordForm.tsx`, `MenuExperience.tsx`, `[locale]/layout.tsx`, `SurveyResults.tsx`, `SailNav.tsx`, `seo-round2.test.ts`, `toFaDigits`, `MenuDesk.tsx`, `Booth.tsx`, `FlavorMap.tsx`, `requireStaff`, `KeyBoard.tsx`, `counter/layout.tsx`, `web/package.json`, `RecordFlow.tsx`, `toFaDigits`, `SignboardRoom.tsx`, `Crate.tsx`, `EngineRoom.tsx`, `Insights.tsx`, `(payload)/layout.tsx`, `TasksRoom.tsx`, `engine/page.tsx`, `config.ts`?**
  _High betweenness centrality (0.141) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `passes.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `doors.ts`, `TicketBooth.tsx`, `toFaDigits`, `WritingDesk.tsx`, `[locale]/page.tsx`, `PricesRoom.tsx`, `faNum`, `PasswordForm.tsx`, `surveys/queries.ts`, `[locale]/layout.tsx`, `seo-round2.test.ts`, `toFaDigits`, `MenuDesk.tsx`, `Booth.tsx`, `requireStaff`, `KeyBoard.tsx`, `surveys/data.ts`, `security.ts`, `SignboardRoom.tsx`, `Crate.tsx`, `site.ts`, `contracts/src/index.ts`, `TasksRoom.tsx`, `formatPrice`, `engine/page.tsx`, `engine/server.ts`, `menu/queries.ts`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._