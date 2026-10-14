# Graph Report - abi-cafe  (2026-10-14)

## Corpus Check
- 433 files · ~225,868 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 69 file(s) not represented in the graph (top: .css 60, (none) 6, .example 2)

## Summary
- 2637 nodes · 7363 edges · 129 communities (105 shown, 24 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 103 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6b00a794`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- keys.ts
- Gramophone.tsx
- EngineRoom.tsx
- Browse.tsx
- security.ts
- members/server.ts
- getPayloadClient
- ItemSheet.tsx
- requireStaff
- next
- dependencies
- games.ts
- games/actions.ts
- Shell.tsx
- closed/page.tsx
- next.config.ts
- compilerOptions
- PageLoading
- WritingDesk.tsx
- journal/[slug]/page.tsx
- route.tsx
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- dependencies
- qr.ts
- useToast
- MenuDesk.tsx
- devDependencies
- passes.ts
- site.ts
- Tapes.tsx
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- contracts/src/index.ts
- [locale]/layout.tsx
- gameToken.ts
- VoiceRecorder.tsx
- games.spec.ts
- engine/server.ts
- counter/layout.tsx
- react
- scripts
- toFaDigits
- counter/actions.ts
- members/collections.ts
- seed.ts
- Voices.ts
- Booth.tsx
- games/package.json
- contracts/package.json
- compilerOptions
- devDependencies
- persian.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- Hall
- (payload)/layout.tsx
- demo-voices.ts
- payload
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- boot.ts
- engine/sections.ts
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- Logbook.tsx
- update.sh
- Hall.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- src/constants.ts
- payload.config.ts
- MyCard.tsx
- SailNav.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- اتاق‌ها (staff rooms, one per door)
- Dooz
- setup-password.sh
- tokens/package.json
- Morning daily job (archive board, expire sold-out, roll up stats)
- track
- backup.sh
- SectionGate
- @playwright/test
- menu/queries.ts
- web/package.json
- access.ts
- faNum
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- persianText.ts
- tokens/src/index.ts
- demo-meals.ts
- dotenv
- Crate.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- @payloadcms/db-postgres
- counter/me/page.tsx
- GamesApp.tsx
- manifest.webmanifest/route.ts
- Notebook.tsx
- MenuHero.tsx
- serverErrors.ts
- notes.ts
- install-git-hooks.sh
- session.ts
- cdn-mode.sh
- engine-setup.sh
- Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)
- migrations/index.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 155 edges
2. `next` - 118 edges
3. `react` - 88 edges
4. `toFaDigits()` - 83 edges
5. `actor()` - 57 edges
6. `say()` - 52 edges
7. `payload` - 44 edges
8. `faNum()` - 40 edges
9. `holds()` - 39 edges
10. `logRoom()` - 36 edges

## Surprising Connections (you probably didn't know these)
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Nothing fabricated is published`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Communities (129 total, 24 thin omitted)

### Community 0 - "keys.ts"
Cohesion: 0.10
Nodes (25): isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+17 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (21): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+13 more)

### Community 3 - "Browse.tsx"
Cohesion: 0.18
Nodes (19): Browse(), Finding, START, PublicVoice, anyHeard(), CALM, inSection(), matches() (+11 more)

### Community 4 - "security.ts"
Cohesion: 0.10
Nodes (43): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+35 more)

### Community 5 - "members/server.ts"
Cohesion: 0.07
Nodes (48): DELETE(), dynamic, GET(), POST(), dynamic, MePage(), metadata, sniffImage() (+40 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.11
Nodes (50): getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+42 more)

### Community 7 - "ItemSheet.tsx"
Cohesion: 0.14
Nodes (19): Bean(), Cube(), CupDiagram(), ING, Steam(), TasteMeter(), ItemSheet(), TAG_LABEL (+11 more)

### Community 8 - "requireStaff"
Cohesion: 0.11
Nodes (29): dynamic, GamesRoom(), metadata, dynamic, JournalRoom(), metadata, dynamic, MenuRoom() (+21 more)

### Community 9 - "next"
Cohesion: 0.11
Nodes (34): AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+26 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "games.ts"
Cohesion: 0.09
Nodes (35): Invite, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+27 more)

### Community 12 - "games/actions.ts"
Cohesion: 0.19
Nodes (17): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, issue() (+9 more)

### Community 13 - "Shell.tsx"
Cohesion: 0.11
Nodes (30): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+22 more)

### Community 14 - "closed/page.tsx"
Cohesion: 0.33
Nodes (5): ClosedRoom(), dynamic, metadata, KEY_BY_NAME, KEY_NAMES

### Community 15 - "next.config.ts"
Cohesion: 0.29
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (37): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+29 more)

### Community 19 - "journal/[slug]/page.tsx"
Cohesion: 0.08
Nodes (41): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+33 more)

### Community 20 - "route.tsx"
Cohesion: 0.09
Nodes (30): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+22 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (19): generateMetadata(), HomePage(), revalidate, Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART (+11 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.19
Nodes (20): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+12 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.09
Nodes (35): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+27 more)

### Community 24 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 25 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 26 - "useToast"
Cohesion: 0.16
Nodes (18): changePasswordAction(), LoginResult, setNameAction(), Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon() (+10 more)

### Community 27 - "MenuDesk.tsx"
Cohesion: 0.10
Nodes (23): Desk, DeskCategory, DeskItem, DeskShelf, ING, INK_HEX, ItemEditor(), remove() (+15 more)

### Community 28 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 29 - "passes.ts"
Cohesion: 0.17
Nodes (18): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+10 more)

### Community 30 - "site.ts"
Cohesion: 0.14
Nodes (21): GET(), revalidate, GET(), revalidate, robots(), MenuPage(), everything(), globalChange() (+13 more)

### Community 31 - "Tapes.tsx"
Cohesion: 0.15
Nodes (21): formatDayMonth(), RowFace(), PhotoView(), seekVoice, setVoiceSteps(), toggleVoice(), Stage(), DECK_LIGHT (+13 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.15
Nodes (26): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+18 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.29
Nodes (8): CLAUDE.md (project instructions for Claude), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns, Instant receipt with «برگردون» (undo) after every room action

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (20): token(), until(), wait(), signGuestToken(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput (+12 more)

### Community 36 - "[locale]/layout.tsx"
Cohesion: 0.18
Nodes (14): generateMetadata(), SiteLayout(), viewport, defaultLocale, isLocale(), Locale, localeMeta, locales (+6 more)

### Community 37 - "gameToken.ts"
Cohesion: 0.47
Nodes (4): gamesSecret(), GuestClaims, sign(), verifyGuestToken()

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.21
Nodes (16): analyse(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial(), Take (+8 more)

### Community 39 - "games.spec.ts"
Cohesion: 0.29
Nodes (4): send(), codes, phone(), tag

### Community 40 - "engine/server.ts"
Cohesion: 0.23
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 41 - "counter/layout.tsx"
Cohesion: 0.10
Nodes (23): CounterLayout(), metadata, viewport, dynamic, LoginPage(), metadata, safeNext(), displayFa (+15 more)

### Community 42 - "react"
Cohesion: 0.14
Nodes (17): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+9 more)

### Community 43 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 44 - "toFaDigits"
Cohesion: 0.05
Nodes (78): dynamic, HomeRoom(), metadata, addMonths(), BREAKS, d2g(), d2j(), daysBetween() (+70 more)

### Community 45 - "counter/actions.ts"
Cohesion: 0.10
Nodes (44): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), createPersonAction(), keeper() (+36 more)

### Community 46 - "members/collections.ts"
Cohesion: 0.14
Nodes (11): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+3 more)

### Community 48 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 49 - "Voices.ts"
Cohesion: 0.21
Nodes (9): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+1 more)

### Community 50 - "Booth.tsx"
Cohesion: 0.16
Nodes (20): decideVoiceAction(), dropVoicePhotoAction(), eraseVoiceAction(), STATUSES, voiceWordsAction(), Booth(), decide(), dropPhoto() (+12 more)

### Community 51 - "games/package.json"
Cohesion: 0.13
Nodes (15): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+7 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 55 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 57 - "persian.ts"
Cohesion: 0.06
Nodes (53): dynamic, metadata, PricesPage(), ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt (+45 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "Hall"
Cohesion: 0.27
Nodes (3): clear(), Guest, Hall

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 62 - "demo-voices.ts"
Cohesion: 0.12
Nodes (16): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+8 more)

### Community 64 - "payload"
Cohesion: 0.10
Nodes (25): href(), formatSlug(), slugField(), JOURNAL_LISTS, revalidateSite(), articleBlocks, EmbedBlock, FigureBlock (+17 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+7 more)

### Community 68 - "boot.ts"
Cohesion: 0.26
Nodes (13): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, ensureEngine(), loadEngine() (+5 more)

### Community 69 - "engine/sections.ts"
Cohesion: 0.16
Nodes (19): manifest(), CounterMode, GUEST_MODES, GuestMode, Modes, Section, SECTION_BY_ID, SectionId (+11 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (28): metadata, RecordPage(), formatDuration(), Cassette(), coil(), CORD_IN, DeskState, LIGHT (+20 more)

### Community 71 - "Architecture doc"
Cohesion: 0.20
Nodes (8): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, i18n / RTL (Persian default locale, clean URLs, logical properties), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.20
Nodes (9): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+1 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.34
Nodes (9): Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA, Shift (+1 more)

### Community 74 - "Logbook.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 75 - "update.sh"
Cohesion: 0.33
Nodes (7): main(), setup.sh script, deploy(), main(), retry(), update.sh script, warm()

### Community 76 - "Hall.ts"
Cohesion: 0.18
Nodes (13): DoozState, PlayerT, Seat, canPlay(), LINES, Mark, winningLine(), GuestT (+5 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.15
Nodes (8): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "src/constants.ts"
Cohesion: 0.09
Nodes (25): getSource(), Answers, Final(), Question(), Stage, SurveyRunner(), fetchToken(), MOOD_INK (+17 more)

### Community 81 - "payload.config.ts"
Cohesion: 0.12
Nodes (15): AnalyticsEvents, closed, EngineLog, EngineRoom, MEDIA_KEYS, notifyVoiceTask, purgeAnalyticsTask, Media (+7 more)

### Community 82 - "MyCard.tsx"
Cohesion: 0.11
Nodes (23): announceCard(), CardFace(), ERRORS, MyCard(), Profile(), pick(), SignIn(), verify() (+15 more)

### Community 83 - "SailNav.tsx"
Cohesion: 0.08
Nodes (30): CARD_EVENT, CardHint, readCardHint(), CardStamp(), clockFa(), DAY_FA, hoursRows(), FooterRoom() (+22 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 86 - "Dooz"
Cohesion: 0.29
Nodes (3): Dooz, DoozPlayer, isFull()

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 91 - "track"
Cohesion: 0.20
Nodes (13): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), optedOut(), queue, sessionId() (+5 more)

### Community 93 - "SectionGate"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "@playwright/test"
Cohesion: 0.11
Nodes (10): [path = '/', name = 'page'], pages, OWNED, adminApi(), BASE, isOn(), KEEPER, ROOMS (+2 more)

### Community 96 - "menu/queries.ts"
Cohesion: 0.17
Nodes (12): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), FlavorMap, DietTag, Ingredient (+4 more)

### Community 97 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 99 - "access.ts"
Cohesion: 0.16
Nodes (15): guardFields(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf(), DAILY (+7 more)

### Community 100 - "faNum"
Cohesion: 0.09
Nodes (38): ExitIcon(), Leave(), LogoutKey(), revokePassAction(), at(), Batch, clock, dayKey (+30 more)

### Community 102 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 104 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 108 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 109 - "Crate.tsx"
Cohesion: 0.23
Nodes (14): reorderRecordsAction(), AddSheet(), Crate(), move(), RecordSheet(), toneOf(), TONES, Turntable() (+6 more)

### Community 110 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 112 - "counter/me/page.tsx"
Cohesion: 0.19
Nodes (14): dynamic, MePage(), metadata, photoIdOf(), removePhotoAction(), setPhotoAction(), PhotoPicker(), square() (+6 more)

### Community 113 - "GamesApp.tsx"
Cohesion: 0.15
Nodes (15): JoinPage(), metadata, dynamic, GamesPage(), metadata, claim(), Door(), go() (+7 more)

### Community 117 - "Notebook.tsx"
Cohesion: 0.05
Nodes (51): dynamic, metadata, SITE, SurveysRoom(), metadata, revalidate, SurveysPage(), generateMetadata() (+43 more)

### Community 122 - "MenuHero.tsx"
Cohesion: 0.28
Nodes (5): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote()

### Community 130 - "notes.ts"
Cohesion: 0.09
Nodes (32): Body(), ForYou(), mark(), mark(), markNoteAction(), NoteInput, seenNotesAction(), Kind (+24 more)

### Community 132 - "session.ts"
Cohesion: 0.13
Nodes (23): dynamic, metadata, TodayRoom(), tehranDate(), tehranDayLine(), doorsFor(), fa(), DeskImage (+15 more)

### Community 137 - "Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)"
Cohesion: 0.29
Nodes (3): packages/tokens (colour/type/space/motion tokens), SiteSettings hoursExceptions (closures, special hours), سر در (café settings room: hours on brass plate, address, map)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 831 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Gramophone.tsx`, `notes.ts`, `EngineRoom.tsx`, `security.ts`, `session.ts`, `members/server.ts`, `getPayloadClient`, `requireStaff`, `ItemSheet.tsx`, `games/actions.ts`, `Shell.tsx`, `closed/page.tsx`, `next.config.ts`, `WritingDesk.tsx`, `journal/[slug]/page.tsx`, `route.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `useToast`, `MenuDesk.tsx`, `passes.ts`, `site.ts`, `Tapes.tsx`, `MenuExperience.tsx`, `[locale]/layout.tsx`, `VoiceRecorder.tsx`, `engine/server.ts`, `counter/layout.tsx`, `react`, `toFaDigits`, `counter/actions.ts`, `Booth.tsx`, `persian.ts`, `(payload)/layout.tsx`, `payload`, `engine/sections.ts`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Logbook.tsx`, `src/constants.ts`, `MyCard.tsx`, `SailNav.tsx`, `track`, `SectionGate`, `web/package.json`, `faNum`, `engine/page.tsx`, `Crate.tsx`, `counter/me/page.tsx`, `GamesApp.tsx`, `Notebook.tsx`, `MenuHero.tsx`, `serverErrors.ts`?**
  _High betweenness centrality (0.234) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `keys.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09982174688057041 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Gramophone.tsx`, `notes.ts`, `EngineRoom.tsx`, `session.ts`, `Browse.tsx`, `ItemSheet.tsx`, `games.ts`, `Shell.tsx`, `WritingDesk.tsx`, `journal/[slug]/page.tsx`, `route.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `useToast`, `MenuDesk.tsx`, `Tapes.tsx`, `MenuExperience.tsx`, `[locale]/layout.tsx`, `VoiceRecorder.tsx`, `counter/layout.tsx`, `toFaDigits`, `counter/actions.ts`, `Booth.tsx`, `persian.ts`, `(payload)/layout.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Insights.tsx`, `src/constants.ts`, `MyCard.tsx`, `SailNav.tsx`, `track`, `menu/queries.ts`, `web/package.json`, `faNum`, `engine/page.tsx`, `Crate.tsx`, `counter/me/page.tsx`, `GamesApp.tsx`, `Notebook.tsx`, `MenuHero.tsx`?**
  _High betweenness centrality (0.125) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08583959899749373 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `notes.ts`, `Browse.tsx`, `security.ts`, `session.ts`, `members/server.ts`, `requireStaff`, `next`, `games/actions.ts`, `Shell.tsx`, `WritingDesk.tsx`, `journal/[slug]/page.tsx`, `route.tsx`, `[locale]/page.tsx`, `useToast`, `passes.ts`, `site.ts`, `[locale]/layout.tsx`, `engine/server.ts`, `counter/layout.tsx`, `toFaDigits`, `counter/actions.ts`, `Booth.tsx`, `persian.ts`, `boot.ts`, `SignboardRoom.tsx`, `menu/queries.ts`, `faNum`, `engine/page.tsx`, `Crate.tsx`, `counter/me/page.tsx`, `Notebook.tsx`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._