# Graph Report - abi-cafe  (2026-10-14)

## Corpus Check
- 435 files · ~230,228 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 71 file(s) not represented in the graph (top: .css 61, (none) 7, .example 2)

## Summary
- 2660 nodes · 7412 edges · 128 communities (104 shown, 24 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 103 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4dfe29ac`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- holds
- Gramophone.tsx
- EngineRoom.tsx
- Tapes.tsx
- security.ts
- members/server.ts
- getPayloadClient
- menu/queries.ts
- next
- jsonld.tsx
- dependencies
- games.ts
- TicketBooth.tsx
- engine/sections.ts
- keys.ts
- contracts/src/index.ts
- compilerOptions
- PageLoading
- WritingDesk.tsx
- journal/[slug]/page.tsx
- site.ts
- [locale]/page.tsx
- formatPrice
- preview-main.mjs
- games/package.json
- pwa.ts
- useToast
- SailNav.tsx
- Logbook.tsx
- passes.ts
- route.tsx
- RecordFlow.tsx
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- GamesApp.tsx
- proxy.ts
- Dooz.ts
- VoiceRecorder.tsx
- tokens/src/index.ts
- boot.ts
- [locale]/layout.tsx
- react
- seo.ts
- home/data.ts
- counter/actions.ts
- dependencies
- faNum
- seed.ts
- Voices.ts
- Booth.tsx
- Hall.ts
- contracts/package.json
- compilerOptions
- toFaDigits
- devDependencies
- SurveyRunner.tsx
- persian.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- Hall
- (payload)/layout.tsx
- devDependencies
- Users.ts
- Surveys.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- Posts.ts
- engine/server.ts
- scripts
- RecordFlow
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- FlavorMap.tsx
- update.sh
- sfx.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- payload.config.ts
- MyCard.tsx
- counter/layout.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- setup-password.sh
- tokens/package.json
- Morning daily job (archive board, expire sold-out, roll up stats)
- track
- backup.sh
- SectionGate
- @playwright/test
- seo-round2.test.ts
- MenuDesk.tsx
- web/package.json
- payload
- PricesRoom.tsx
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- persianText.ts
- اتاق‌ها (staff rooms, one per door)
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- @payloadcms/db-postgres
- counter/page.tsx
- Dooz
- demo-voices.ts
- Notebook.tsx
- serverErrors.ts
- migrations/index.ts
- notes.ts
- install-git-hooks.sh
- cdn-mode.sh
- engine-setup.sh
- next.config.ts
- engine-setup.mjs
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 155 edges
2. `next` - 117 edges
3. `react` - 87 edges
4. `toFaDigits()` - 83 edges
5. `actor()` - 57 edges
6. `say()` - 52 edges
7. `payload` - 44 edges
8. `faNum()` - 42 edges
9. `holds()` - 38 edges
10. `logRoom()` - 36 edges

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

## Communities (128 total, 24 thin omitted)

### Community 0 - "holds"
Cohesion: 0.27
Nodes (11): doorsFor(), fa(), waitingVoices(), roomsOf(), DeskImage, getDesk(), toDeskImage(), CrateRecord (+3 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (50): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+42 more)

### Community 2 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (21): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+13 more)

### Community 3 - "Tapes.tsx"
Cohesion: 0.11
Nodes (37): formatDayMonth(), formatDuration(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice (+29 more)

### Community 4 - "security.ts"
Cohesion: 0.09
Nodes (50): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), dynamic (+42 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (33): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac() (+25 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.12
Nodes (50): getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), first() (+42 more)

### Community 7 - "menu/queries.ts"
Cohesion: 0.25
Nodes (10): ChoiceGroupVM, DietTag, Emblem, Ingredient, Ink, Meal, MealNow, MenuCategoryVM (+2 more)

### Community 8 - "next"
Cohesion: 0.10
Nodes (41): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, MePage(), dynamic (+33 more)

### Community 9 - "jsonld.tsx"
Cohesion: 0.18
Nodes (21): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, JournalPage() (+13 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "games.ts"
Cohesion: 0.10
Nodes (33): Invite, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+25 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.10
Nodes (35): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+27 more)

### Community 13 - "engine/sections.ts"
Cohesion: 0.20
Nodes (14): manifest(), CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode, Section, SectionId, SECTIONS (+6 more)

### Community 14 - "keys.ts"
Cohesion: 0.10
Nodes (36): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, Face(), KeyBoard() (+28 more)

### Community 15 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (22): deviceOf(), dynamic, POST(), fakeReq(), revalidateSite, runAfterChange(), ANALYTICS_EVENTS, analyticsBatchSchema (+14 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (40): dynamic, JournalRoom(), metadata, LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block (+32 more)

### Community 19 - "journal/[slug]/page.tsx"
Cohesion: 0.08
Nodes (41): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+33 more)

### Community 20 - "site.ts"
Cohesion: 0.22
Nodes (9): robots(), metadata, revalidate, VoicesPage(), ORG_ID, absolute(), SITE_URL, getPublicVoices() (+1 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (18): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, Daypart, daypartNow(), GREETING, HarborHero() (+10 more)

### Community 22 - "formatPrice"
Cohesion: 0.19
Nodes (18): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+10 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.13
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.13
Nodes (16): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+8 more)

### Community 25 - "pwa.ts"
Cohesion: 0.32
Nodes (9): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+1 more)

### Community 26 - "useToast"
Cohesion: 0.13
Nodes (23): dynamic, metadata, setNameAction(), Eye(), JsFlag(), ExitIcon(), Leave(), LogoutKey() (+15 more)

### Community 27 - "SailNav.tsx"
Cohesion: 0.08
Nodes (30): CARD_EVENT, CardHint, readCardHint(), CardStamp(), clockFa(), DAY_FA, hoursRows(), FooterRoom() (+22 more)

### Community 28 - "Logbook.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 29 - "passes.ts"
Cohesion: 0.13
Nodes (15): token(), until(), wait(), avatarOf(), Claim, claimPass(), GuestPass, hashCode() (+7 more)

### Community 30 - "route.tsx"
Cohesion: 0.15
Nodes (22): asset(), Card, cardFor(), drawable(), GET(), Words(), MEAL_LABEL, MenuPage() (+14 more)

### Community 31 - "RecordFlow.tsx"
Cohesion: 0.13
Nodes (20): LABEL_STEPS, Photo, STEPS, THEME_ORDER, MAX_MS, MOOD_INK, MOOD_LABELS, MOOD_ORDER (+12 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.11
Nodes (28): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+20 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "GamesApp.tsx"
Cohesion: 0.15
Nodes (15): JoinPage(), metadata, dynamic, GamesPage(), metadata, claim(), Door(), go() (+7 more)

### Community 36 - "proxy.ts"
Cohesion: 0.21
Nodes (12): defaultLocale, Locale, localeMeta, locales, ensureEngine(), guestMode(), guestModeNow(), snapshot (+4 more)

### Community 37 - "Dooz.ts"
Cohesion: 0.25
Nodes (9): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+1 more)

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.20
Nodes (17): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+9 more)

### Community 39 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 40 - "boot.ts"
Cohesion: 0.40
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 41 - "[locale]/layout.tsx"
Cohesion: 0.11
Nodes (22): GET(), revalidate, GET(), revalidate, generateMetadata(), SiteLayout(), viewport, isLocale() (+14 more)

### Community 42 - "react"
Cohesion: 0.12
Nodes (19): DieCard(), TAG_LABEL, closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty (+11 more)

### Community 43 - "seo.ts"
Cohesion: 0.17
Nodes (13): AboutPage(), generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), metadata, clip() (+5 more)

### Community 44 - "home/data.ts"
Cohesion: 0.06
Nodes (69): dynamic, metadata, TodayRoom(), addMonths(), BREAKS, d2g(), d2j(), daysBetween() (+61 more)

### Community 45 - "counter/actions.ts"
Cohesion: 0.16
Nodes (27): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+19 more)

### Community 46 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 47 - "faNum"
Cohesion: 0.08
Nodes (38): faNum(), Sheet(), deleteShelfAction(), DeskShelf, fresh(), newOption(), Shelves(), remove() (+30 more)

### Community 48 - "seed.ts"
Cohesion: 0.13
Nodes (21): OFF_MENU, ctx(), main(), brand(), ctx(), dirname, Doc, ensureBucket() (+13 more)

### Community 49 - "Voices.ts"
Cohesion: 0.14
Nodes (13): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+5 more)

### Community 50 - "Booth.tsx"
Cohesion: 0.17
Nodes (14): Booth(), decide(), dropPhoto(), saveWords(), EraseButton(), Pile, pileOf(), Slip() (+6 more)

### Community 51 - "Hall.ts"
Cohesion: 0.23
Nodes (9): GuestT, HALL_CHANNEL, HallNotice, HallState, gamesSecret(), GuestClaims, sign(), verifyGuestToken() (+1 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "toFaDigits"
Cohesion: 0.16
Nodes (22): toFaDigits(), beans(), ItemCard(), Card(), houseCardClass, seasonCardClass, SeasonDress(), SeasonFeature() (+14 more)

### Community 55 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 56 - "SurveyRunner.tsx"
Cohesion: 0.13
Nodes (20): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSource() (+12 more)

### Community 57 - "persian.ts"
Cohesion: 0.12
Nodes (20): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), weekday, slugify() (+12 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "Hall"
Cohesion: 0.24
Nodes (4): clear(), Guest, Hall, isReadyGame()

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 62 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 63 - "Users.ts"
Cohesion: 0.22
Nodes (10): SECURE_COOKIES, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL (+2 more)

### Community 64 - "Surveys.ts"
Cohesion: 0.11
Nodes (19): href(), formatSlug(), slugField(), JOURNAL_LISTS, revalidateSite(), Authors, group, JournalCategories (+11 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+7 more)

### Community 67 - "Posts.ts"
Cohesion: 0.18
Nodes (11): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+3 more)

### Community 68 - "engine/server.ts"
Cohesion: 0.23
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 69 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 70 - "RecordFlow"
Cohesion: 0.14
Nodes (12): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+4 more)

### Community 71 - "Architecture doc"
Cohesion: 0.16
Nodes (8): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, i18n / RTL (Persian default locale, clean URLs, logical properties), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "FlavorMap.tsx"
Cohesion: 0.47
Nodes (4): clamp(), Filter, FlavorMap(), toPos()

### Community 75 - "update.sh"
Cohesion: 0.33
Nodes (7): main(), setup.sh script, deploy(), main(), retry(), update.sh script, warm()

### Community 76 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.15
Nodes (8): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 81 - "payload.config.ts"
Cohesion: 0.08
Nodes (26): AnalyticsEvents, closed, EngineLog, EngineRoom, GamePasses, MEDIA_KEYS, AuditLog, notifyVoiceTask (+18 more)

### Community 82 - "MyCard.tsx"
Cohesion: 0.06
Nodes (40): dynamic, MISSES, dynamic, MePage(), metadata, announceCard(), CardFace(), ERRORS (+32 more)

### Community 83 - "counter/layout.tsx"
Cohesion: 0.10
Nodes (23): CounterLayout(), metadata, viewport, dynamic, LoginPage(), metadata, safeNext(), displayFa (+15 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 91 - "track"
Cohesion: 0.21
Nodes (13): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), optedOut(), queue, sessionId() (+5 more)

### Community 93 - "SectionGate"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "@playwright/test"
Cohesion: 0.05
Nodes (29): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+21 more)

### Community 95 - "seo-round2.test.ts"
Cohesion: 0.16
Nodes (14): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+6 more)

### Community 96 - "MenuDesk.tsx"
Cohesion: 0.08
Nodes (37): faMoney(), Desk, DeskCategory, DeskItem, blank(), CategoriesSheet(), CategoryEditor(), ING (+29 more)

### Community 97 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 99 - "payload"
Cohesion: 0.12
Nodes (24): guardFields(), allow(), allowField(), holdsWorking(), isStaff(), nobody(), publishedOrStaff(), staffField() (+16 more)

### Community 100 - "PricesRoom.tsx"
Cohesion: 0.11
Nodes (33): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing() (+25 more)

### Community 102 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.16
Nodes (13): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+5 more)

### Community 104 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.15
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 110 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 112 - "counter/page.tsx"
Cohesion: 0.10
Nodes (32): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+24 more)

### Community 114 - "demo-voices.ts"
Cohesion: 0.18
Nodes (11): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+3 more)

### Community 117 - "Notebook.tsx"
Cohesion: 0.08
Nodes (34): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), blankQ(), Builder(), dayOf() (+26 more)

### Community 130 - "notes.ts"
Cohesion: 0.10
Nodes (34): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+26 more)

### Community 139 - "next.config.ts"
Cohesion: 0.29
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 838 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Gramophone.tsx`, `notes.ts`, `EngineRoom.tsx`, `security.ts`, `members/server.ts`, `getPayloadClient`, `Tapes.tsx`, `jsonld.tsx`, `next.config.ts`, `TicketBooth.tsx`, `engine/sections.ts`, `keys.ts`, `WritingDesk.tsx`, `journal/[slug]/page.tsx`, `site.ts`, `[locale]/page.tsx`, `formatPrice`, `useToast`, `SailNav.tsx`, `Logbook.tsx`, `passes.ts`, `route.tsx`, `RecordFlow.tsx`, `MenuExperience.tsx`, `GamesApp.tsx`, `proxy.ts`, `VoiceRecorder.tsx`, `[locale]/layout.tsx`, `react`, `seo.ts`, `home/data.ts`, `counter/actions.ts`, `faNum`, `toFaDigits`, `SurveyRunner.tsx`, `(payload)/layout.tsx`, `Surveys.ts`, `engine/server.ts`, `RecordFlow`, `SignboardRoom.tsx`, `MyCard.tsx`, `counter/layout.tsx`, `track`, `SectionGate`, `MenuDesk.tsx`, `web/package.json`, `engine/page.tsx`, `counter/page.tsx`, `Notebook.tsx`, `serverErrors.ts`?**
  _High betweenness centrality (0.231) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08408953418027829 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Gramophone.tsx`, `notes.ts`, `EngineRoom.tsx`, `Tapes.tsx`, `getPayloadClient`, `next`, `games.ts`, `TicketBooth.tsx`, `keys.ts`, `WritingDesk.tsx`, `journal/[slug]/page.tsx`, `[locale]/page.tsx`, `formatPrice`, `useToast`, `SailNav.tsx`, `RecordFlow.tsx`, `MenuExperience.tsx`, `GamesApp.tsx`, `VoiceRecorder.tsx`, `[locale]/layout.tsx`, `home/data.ts`, `counter/actions.ts`, `faNum`, `Booth.tsx`, `toFaDigits`, `SurveyRunner.tsx`, `(payload)/layout.tsx`, `RecordFlow`, `SignboardRoom.tsx`, `FlavorMap.tsx`, `Insights.tsx`, `MyCard.tsx`, `counter/layout.tsx`, `track`, `seo-round2.test.ts`, `MenuDesk.tsx`, `web/package.json`, `PricesRoom.tsx`, `engine/page.tsx`, `counter/page.tsx`, `Notebook.tsx`?**
  _High betweenness centrality (0.126) - this node is a cross-community bridge._
- **Should `EngineRoom.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1383399209486166 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `holds`, `notes.ts`, `Tapes.tsx`, `security.ts`, `members/server.ts`, `menu/queries.ts`, `next`, `jsonld.tsx`, `TicketBooth.tsx`, `keys.ts`, `contracts/src/index.ts`, `WritingDesk.tsx`, `journal/[slug]/page.tsx`, `site.ts`, `[locale]/page.tsx`, `useToast`, `passes.ts`, `route.tsx`, `boot.ts`, `[locale]/layout.tsx`, `home/data.ts`, `counter/actions.ts`, `faNum`, `Booth.tsx`, `SurveyRunner.tsx`, `engine/server.ts`, `SignboardRoom.tsx`, `counter/layout.tsx`, `seo-round2.test.ts`, `PricesRoom.tsx`, `engine/page.tsx`, `Notebook.tsx`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._