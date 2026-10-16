# Graph Report - Abi Cafe  (2026-10-16)

## Corpus Check
- 467 files · ~253,476 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 78 file(s) not represented in the graph (top: .css 66, (none) 7, .example 2)

## Summary
- 2852 nodes · 7982 edges · 136 communities (109 shown, 27 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `66dc8af6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- passes.ts
- Gramophone.tsx
- matchScore
- security.ts
- access.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SiteFooter.tsx
- PhoneCorner.tsx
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
- members/me/route.ts
- members.ts
- ItemSheet.tsx
- TodayBoard.tsx
- react
- session.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Morning daily job (archive board, expire sold-out, roll up stats)
- TasksRoom.tsx
- Posts.ts
- src/constants.ts
- menu/constants.ts
- seed.ts
- games/actions.ts
- trayStore.ts
- route.tsx
- home/data.ts
- Voices.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- engine.test.ts
- session.ts
- keys.ts
- contracts/package.json
- compilerOptions
- Crate.tsx
- SailNav.tsx
- HomeAsk.tsx
- engine/server.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- Notebook.tsx
- web/package.json
- Hall.ts
- ref_vitest
- devDependencies
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- reports/page.tsx
- FlavorMap.tsx
- pwa.ts
- RecordFlow.tsx
- کار تیمی (Team workflow guide)
- اتاق‌ها (staff rooms, one per door)
- SignboardRoom.tsx
- ref_vitest
- update.sh
- EngineRoom.tsx
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- formatPrice
- next.config.ts
- Users.ts
- [locale]/games/page.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- contracts/src/index.ts
- (payload)/layout.tsx
- setup-password.sh
- tokens/package.json
- dotenv
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- serverErrors.ts
- apps_web_src_payload_types
- dependencies
- shot.mjs
- StaffNotes.ts
- SeasonFeature.tsx
- useHall.ts
- engine/page.tsx
- react
- qr.ts
- persianText.ts
- proxy.ts
- @payloadcms/db-postgres
- migrations/index.ts
- src/constants.ts
- install.sh
- @playwright/test
- payload
- menu/queries.ts
- install-git-hooks.sh
- AGENTS.md
- cdn-mode.sh
- engine-setup.sh
- devDependencies
- gameToken.ts
- engine/sections.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 157 edges
2. `next` - 125 edges
3. `toFaDigits()` - 96 edges
4. `react` - 94 edges
5. `actor()` - 57 edges
6. `say()` - 52 edges
7. `faNum()` - 47 edges
8. `payload` - 44 edges
9. `holds()` - 38 edges
10. `logRoom()` - 36 edges

## Surprising Connections (you probably didn't know these)
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `پل آلمان: یک آدرس برای همه` --references--> `at()`  [INFERRED]
  docs/demo-server-fa.md → apps/web/src/modules/counter/rooms/games/TicketBooth.tsx

## Import Cycles
- None detected.

## Communities (136 total, 27 thin omitted)

### Community 0 - "passes.ts"
Cohesion: 0.15
Nodes (18): dynamic, GET(), avatarOf(), Claim, claimPass(), currentPass(), GuestPass, guestTicket() (+10 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 3 - "security.ts"
Cohesion: 0.11
Nodes (39): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), POST() (+31 more)

### Community 4 - "access.ts"
Cohesion: 0.18
Nodes (13): allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField(), userOf(), Media (+5 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (31): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar (+23 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.09
Nodes (61): getPayloadClient, logoutAction(), saveWindowAction(), deleteStoryAction(), LAYOUTS, Story, CategoryDraft, CategoryDraftInput (+53 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.12
Nodes (25): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar() (+17 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.19
Nodes (15): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+7 more)

### Community 9 - "PhoneCorner.tsx"
Cohesion: 0.10
Nodes (30): formatDuration(), TapeCard(), Cassette(), cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt() (+22 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "games.ts"
Cohesion: 0.17
Nodes (19): centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO(), MarkX() (+11 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.10
Nodes (30): issuePassesAction(), replacePassAction(), revokePassAction(), at(), Batch, clock, dayKey, PrintGlyph() (+22 more)

### Community 13 - "toFaDigits"
Cohesion: 0.09
Nodes (22): generateMetadata(), JournalPageN(), pageOf(), revalidate, metadata, revalidate, SurveysPage(), MediaLike (+14 more)

### Community 14 - "Tapes.tsx"
Cohesion: 0.09
Nodes (42): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+34 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.08
Nodes (25): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+17 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (30): openStoryAction(), saveStoryAction(), blockNode(), el(), FigureImage, imageOf(), Lex, lexText() (+22 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.10
Nodes (21): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, Profile() (+13 more)

### Community 20 - "persian.ts"
Cohesion: 0.21
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), toLatinDigits(), weekday (+2 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.14
Nodes (19): generateMetadata(), HomePage(), revalidate, formatPrice(), HarborHero(), HERO_ART, SpotlightWall(), Daypart (+11 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.16
Nodes (26): lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks(), needsChoice() (+18 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.12
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.09
Nodes (23): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+15 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.12
Nodes (30): PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices, roundTo() (+22 more)

### Community 26 - "members/me/route.ts"
Cohesion: 0.26
Nodes (11): DELETE(), dynamic, GET(), dynamic, MePage(), metadata, MyCard(), currentMember() (+3 more)

### Community 27 - "members.ts"
Cohesion: 0.12
Nodes (20): dynamic, MISSES, SignIn(), send(), verify(), phone(), Guests room (guests key, wooden card catalogue), members collection (phoneKey HMAC, phoneSealed AES-GCM) (+12 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (27): Steam(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), Gauge(), ING (+19 more)

### Community 29 - "TodayBoard.tsx"
Cohesion: 0.13
Nodes (20): Sheet(), CategoriesSheet(), Board, BoardItem, AnnounceSheet(), Entry, Group, IDEAS (+12 more)

### Community 30 - "react"
Cohesion: 0.05
Nodes (69): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+61 more)

### Community 31 - "session.ts"
Cohesion: 0.07
Nodes (49): dynamic, LoginPage(), metadata, safeNext(), dynamic, MePage(), metadata, art() (+41 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.11
Nodes (28): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+20 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (13): CLAUDE.md (project instructions for Claude), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), packages/contracts (zod schemas + zod-free constants), packages/tokens (colour/type/space/motion tokens), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+5 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 36 - "TasksRoom.tsx"
Cohesion: 0.09
Nodes (30): dynamic, metadata, TasksPage(), tehranDate(), Body(), ForYou(), mark(), markNoteAction() (+22 more)

### Community 37 - "Posts.ts"
Cohesion: 0.16
Nodes (11): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit, Posts (+3 more)

### Community 38 - "src/constants.ts"
Cohesion: 0.10
Nodes (36): getSource(), track(), KEPT, WebVitals(), FirstAsk(), Answers, Final(), Question() (+28 more)

### Community 39 - "menu/constants.ts"
Cohesion: 0.12
Nodes (18): formatSlug(), slugField(), MenuCategories, DAILY, MenuItems, DIET_TAGS, EMBLEM_ART, EMBLEMS (+10 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "games/actions.ts"
Cohesion: 0.35
Nodes (9): getTickets(), PassDoc, Ticket, ticketOf(), TicketState, joinBase(), joinUrl(), qrSvg() (+1 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.19
Nodes (16): DieCard(), closeIcon, useFold(), addToTray(), clearTray(), empty, lines, listeners (+8 more)

### Community 43 - "route.tsx"
Cohesion: 0.16
Nodes (16): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+8 more)

### Community 44 - "home/data.ts"
Cohesion: 0.06
Nodes (59): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+51 more)

### Community 45 - "Voices.ts"
Cohesion: 0.16
Nodes (11): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+3 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (39): faMoney(), Desk, DeskCategory, DeskItem, DeskShelf, blank(), GAPS, ING (+31 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.09
Nodes (34): faNum(), ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords() (+26 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.11
Nodes (16): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+8 more)

### Community 49 - "engine.test.ts"
Cohesion: 0.22
Nodes (6): base32(), totpAt(), RFC-6238, RFC-6238, bytes, require

### Community 50 - "session.ts"
Cohesion: 0.06
Nodes (68): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+60 more)

### Community 51 - "keys.ts"
Cohesion: 0.12
Nodes (24): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, PersonVM, Door (+16 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Crate.tsx"
Cohesion: 0.18
Nodes (17): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), AddSheet(), Crate(), move(), RecordSheet() (+9 more)

### Community 55 - "SailNav.tsx"
Cohesion: 0.11
Nodes (18): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+10 more)

### Community 56 - "HomeAsk.tsx"
Cohesion: 0.12
Nodes (22): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), HomeAsk(), ART, Tile(), Way (+14 more)

### Community 57 - "engine/server.ts"
Cohesion: 0.25
Nodes (18): currentSessionId(), storedModes(), cleanModes(), device(), engineConfigured(), engineOwner(), engineSession(), lockEngine() (+10 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "Notebook.tsx"
Cohesion: 0.14
Nodes (19): dynamic, metadata, SITE, SurveysRoom(), DraftQuestion, getNotebook(), NoteSurvey, QType (+11 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "Hall.ts"
Cohesion: 0.15
Nodes (12): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+4 more)

### Community 63 - "ref_vitest"
Cohesion: 0.29
Nodes (4): getMenu, fakeReq(), revalidateSite, runAfterChange()

### Community 64 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.14
Nodes (13): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks) (+5 more)

### Community 67 - "reports/page.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 68 - "FlavorMap.tsx"
Cohesion: 0.38
Nodes (5): clamp(), Filter, FlavorMap(), toPos(), FlavorMap

### Community 69 - "pwa.ts"
Cohesion: 0.20
Nodes (13): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+5 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (25): metadata, RecordPage(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+17 more)

### Community 71 - "کار تیمی (Team workflow guide)"
Cohesion: 0.24
Nodes (7): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), کار تیمی (Team workflow guide), graphify setup (uv tool install graphifyy, graphify hook install merge driver), Shared hot-spot files (coordinate before editing)

### Community 72 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.13
Nodes (13): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room) (+5 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.24
Nodes (14): dynamic, metadata, SettingsRoom(), saveSignboardAction(), getSignboard(), Signboard, fa(), SignboardRoom() (+6 more)

### Community 74 - "ref_vitest"
Cohesion: 0.16
Nodes (21): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+13 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.11
Nodes (13): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, member-sessions (abi_member cookie, 180 days) (+5 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "formatPrice"
Cohesion: 0.15
Nodes (18): GET(), revalidate, GET(), revalidate, everything(), globalChange(), lastChange(), newest() (+10 more)

### Community 81 - "next.config.ts"
Cohesion: 0.18
Nodes (9): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms (+1 more)

### Community 82 - "Users.ts"
Cohesion: 0.20
Nodes (11): SECURE_COOKIES, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL (+3 more)

### Community 83 - "[locale]/games/page.tsx"
Cohesion: 0.15
Nodes (16): JoinPage(), metadata, dynamic, GamesPage(), metadata, gamesUrl(), claim(), Door() (+8 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (16): deviceOf(), dynamic, POST(), ANALYTICS_EVENTS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput (+8 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 91 - "Hall"
Cohesion: 0.23
Nodes (4): clear(), Guest, Hall, GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 96 - "apps_web_src_payload_types"
Cohesion: 0.11
Nodes (36): robots(), AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN() (+28 more)

### Community 97 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 99 - "StaffNotes.ts"
Cohesion: 0.29
Nodes (8): isStaff(), publishedOrStaff(), ownMarks(), readMine(), StaffNoteMarks, StaffNotes, NOTE_DETAIL_MAX, NOTE_TEXT_MAX

### Community 100 - "SeasonFeature.tsx"
Cohesion: 0.23
Nodes (14): SeasonCard(), useNow(), Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass (+6 more)

### Community 101 - "useHall.ts"
Cohesion: 0.13
Nodes (18): GuestT, HallState, Invite, Closed, Invite, Line, Outgoing, Table (+10 more)

### Community 103 - "engine/page.tsx"
Cohesion: 0.16
Nodes (13): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+5 more)

### Community 104 - "react"
Cohesion: 0.08
Nodes (33): CounterLayout(), metadata, viewport, dynamic, displayFa, displayLatin, fontVariables, serifFa (+25 more)

### Community 105 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 109 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 110 - "proxy.ts"
Cohesion: 0.13
Nodes (18): sectionOfPath(), ensureEngine(), guestMode(), loadEngine(), counterModeNow(), guestModeNow(), keysIn(), modesNow() (+10 more)

### Community 114 - "src/constants.ts"
Cohesion: 0.10
Nodes (27): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), optedOut(), queue (+19 more)

### Community 117 - "@playwright/test"
Cohesion: 0.10
Nodes (11): pages, OWNED, codes, tag, adminApi(), BASE, isOn(), KEEPER (+3 more)

### Community 124 - "payload"
Cohesion: 0.19
Nodes (8): Item, MEALS, guardFields(), MenuChoices, group, HomePage, SiteSettings, payload

### Community 126 - "menu/queries.ts"
Cohesion: 0.17
Nodes (13): ChoiceGroupVM, Menu, useFreshMenu(), DietTag, Emblem, Ingredient, Meal, MealNow (+5 more)

### Community 138 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 140 - "gameToken.ts"
Cohesion: 0.24
Nodes (8): token(), until(), wait(), sign(), signGuestToken(), verifyGuestToken(), guestNameSchema, passClaimSchema

### Community 143 - "engine/sections.ts"
Cohesion: 0.23
Nodes (14): manifest(), bootEngine(), forcedOff(), withCeiling(), CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode (+6 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 900 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **27 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `session.ts` to `passes.ts`, `Gramophone.tsx`, `security.ts`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `PhoneCorner.tsx`, `TicketBooth.tsx`, `toFaDigits`, `Tapes.tsx`, `engine/sections.ts`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `members/me/route.ts`, `ItemSheet.tsx`, `react`, `MenuExperience.tsx`, `TasksRoom.tsx`, `src/constants.ts`, `games/actions.ts`, `trayStore.ts`, `route.tsx`, `home/data.ts`, `MenuDesk.tsx`, `session.ts`, `keys.ts`, `Crate.tsx`, `SailNav.tsx`, `HomeAsk.tsx`, `engine/server.ts`, `Notebook.tsx`, `web/package.json`, `reports/page.tsx`, `pwa.ts`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `ref_vitest`, `EngineRoom.tsx`, `formatPrice`, `next.config.ts`, `[locale]/games/page.tsx`, `(payload)/layout.tsx`, `SectionGate.tsx`, `serverErrors.ts`, `apps_web_src_payload_types`, `SeasonFeature.tsx`, `engine/page.tsx`, `react`, `proxy.ts`, `src/constants.ts`, `menu/queries.ts`?**
  _High betweenness centrality (0.246) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Gramophone.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `PhoneCorner.tsx`, `games.ts`, `TicketBooth.tsx`, `toFaDigits`, `Tapes.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `ItemSheet.tsx`, `TodayBoard.tsx`, `session.ts`, `MenuExperience.tsx`, `TasksRoom.tsx`, `src/constants.ts`, `trayStore.ts`, `home/data.ts`, `MenuDesk.tsx`, `Booth.tsx`, `session.ts`, `Crate.tsx`, `SailNav.tsx`, `HomeAsk.tsx`, `Notebook.tsx`, `web/package.json`, `FlavorMap.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `EngineRoom.tsx`, `Insights.tsx`, `[locale]/games/page.tsx`, `(payload)/layout.tsx`, `SeasonFeature.tsx`, `useHall.ts`, `engine/page.tsx`, `react`, `src/constants.ts`, `menu/queries.ts`?**
  _High betweenness centrality (0.147) - this node is a cross-community bridge._
- **Should `security.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11450980392156863 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `passes.ts`, `security.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `TicketBooth.tsx`, `toFaDigits`, `Tapes.tsx`, `WritingDesk.tsx`, `[locale]/page.tsx`, `members/me/route.ts`, `react`, `session.ts`, `TasksRoom.tsx`, `games/actions.ts`, `session.ts`, `keys.ts`, `Crate.tsx`, `HomeAsk.tsx`, `engine/server.ts`, `Notebook.tsx`, `SignboardRoom.tsx`, `formatPrice`, `contracts/src/index.ts`, `apps_web_src_payload_types`, `engine/page.tsx`, `menu/queries.ts`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._