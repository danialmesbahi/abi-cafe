# Graph Report - abi-cafe  (2026-10-13)

## Corpus Check
- 433 files · ~225,748 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 69 file(s) not represented in the graph (top: .css 60, (none) 6, .example 2)

## Summary
- 2636 nodes · 7362 edges · 136 communities (111 shown, 25 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 103 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `35059a4f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- keys.ts
- player.ts
- EngineRoom.tsx
- menu/actions.ts
- security.ts
- members/server.ts
- getPayloadClient
- MenuDesk.tsx
- Shell.tsx
- next
- dependencies
- HallView.tsx
- TicketBooth.tsx
- counter/page.tsx
- SailNav.tsx
- counter/actions.ts
- compilerOptions
- PageLoading
- WritingDesk.tsx
- journal/[slug]/page.tsx
- seo-round2.test.ts
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- Tapes.tsx
- qr.ts
- react
- PricesRoom.tsx
- surveys/queries.ts
- passes.ts
- route.tsx
- Browse.tsx
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- contracts/src/index.ts
- [locale]/menu/page.tsx
- Gramophone.tsx
- VoiceRecorder.tsx
- @playwright/test
- engine/server.ts
- [locale]/layout.tsx
- ItemSheet.tsx
- members/me/route.ts
- home/data.ts
- KeyBoard.tsx
- members/collections.ts
- SeasonFeature.tsx
- seed.ts
- Voices.ts
- Booth.tsx
- games/package.json
- contracts/package.json
- compilerOptions
- counter/layout.tsx
- devDependencies
- session.ts
- persian.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- Hall
- (payload)/layout.tsx
- demo-voices.ts
- Posts.ts
- payload
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- flow.test.ts
- sitemap.ts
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
- toFaDigits
- payload.config.ts
- MyCard.tsx
- SiteFooter.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- اتاق‌ها (staff rooms, one per door)
- Dooz
- setup-password.sh
- tokens/package.json
- Morning daily job (archive board, expire sold-out, roll up stats)
- CardStamp.tsx
- backup.sh
- SectionGate
- next.config.ts
- fonts.ts
- menu/queries.ts
- web/package.json
- dependencies
- access.ts
- faNum
- devDependencies
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- persianText.ts
- tokens/src/index.ts
- demo-meals.ts
- dotenv
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- @payloadcms/db-postgres
- counter/me/page.tsx
- games.ts
- shot.mjs
- manifest.webmanifest/route.ts
- Notebook.tsx
- serverErrors.ts
- notes.ts
- install-git-hooks.sh
- DoozTable.tsx
- FlavorMap.tsx
- cdn-mode.sh
- engine-setup.sh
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
- `Adding a staff area: key -> door -> room -> collection access` --semantically_similar_to--> `Adding future modules (store, artists, events, membership)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/architecture.md

## Import Cycles
- None detected.

## Communities (136 total, 25 thin omitted)

### Community 0 - "keys.ts"
Cohesion: 0.12
Nodes (22): isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+14 more)

### Community 1 - "player.ts"
Cohesion: 0.13
Nodes (27): NextIcon(), PauseIcon(), PlayIcon(), PrevIcon(), MiniPlayer(), AudioKind, el(), getAnalyser() (+19 more)

### Community 2 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (21): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+13 more)

### Community 3 - "menu/actions.ts"
Cohesion: 0.13
Nodes (22): CategoryDraft, CategoryDraftInput, deleteShelfAction(), first(), ItemDraft, ItemDraftInput, money, reorderCategoriesAction() (+14 more)

### Community 4 - "security.ts"
Cohesion: 0.11
Nodes (19): dynamic, dynamic, GET(), PURPOSES, downsample(), dynamic, maxDuration, AudioContainer (+11 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (34): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac() (+26 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.11
Nodes (49): getPayloadClient, saveWindowAction(), deleteStoryAction(), deleteCategoryAction(), deleteItemAction(), saveCategoryAction(), saveItemAction(), addRecordAction() (+41 more)

### Community 7 - "MenuDesk.tsx"
Cohesion: 0.12
Nodes (24): Desk, DeskCategory, DeskItem, ING, INK_HEX, ItemEditor(), remove(), save() (+16 more)

### Community 8 - "Shell.tsx"
Cohesion: 0.10
Nodes (38): dynamic, GamesRoom(), metadata, dynamic, JournalRoom(), metadata, dynamic, KeysPage() (+30 more)

### Community 9 - "next"
Cohesion: 0.13
Nodes (25): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+17 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.13
Nodes (23): Invite, GameGlyph(), clock, CLOSED, Countdown(), dayKey, HallView(), LineDot() (+15 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 13 - "counter/page.tsx"
Cohesion: 0.13
Nodes (25): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+17 more)

### Community 14 - "SailNav.tsx"
Cohesion: 0.16
Nodes (13): defaultLocale, useSitePath(), AnalyticsTracker(), setSource(), HeaderShell(), NAV, NavKey, Move (+5 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.12
Nodes (34): forgetRate(), ActionResult, audit(), createPersonAction(), keeper(), loginAction(), LoginResult, logoutAction() (+26 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (33): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+25 more)

### Community 19 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (30): ArticlePage(), authorLd(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN (+22 more)

### Community 20 - "seo-round2.test.ts"
Cohesion: 0.16
Nodes (14): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+6 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.11
Nodes (20): generateMetadata(), HomePage(), revalidate, Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART (+12 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.17
Nodes (23): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+15 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.09
Nodes (35): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+27 more)

### Community 24 - "Tapes.tsx"
Cohesion: 0.17
Nodes (18): formatDayMonth(), formatDuration(), PhotoView(), seekVoice, setVoiceSteps(), toggleVoice(), Stage(), DECK_LIGHT (+10 more)

### Community 25 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 26 - "react"
Cohesion: 0.14
Nodes (15): changePasswordAction(), PasswordResult, Eye(), JsFlag(), LockIcon(), NewLockIcon(), NightField(), PasswordInput() (+7 more)

### Community 27 - "PricesRoom.tsx"
Cohesion: 0.13
Nodes (26): faMoney(), Toast, PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant (+18 more)

### Community 28 - "surveys/queries.ts"
Cohesion: 0.18
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 29 - "passes.ts"
Cohesion: 0.16
Nodes (19): dynamic, POST(), dynamic, GET(), cleanFa(), SECURE_COOKIES, Claim, claimPass() (+11 more)

### Community 30 - "route.tsx"
Cohesion: 0.13
Nodes (22): asset(), Card, cardFor(), drawable(), GET(), Words(), GET(), revalidate (+14 more)

### Community 31 - "Browse.tsx"
Cohesion: 0.16
Nodes (22): Browse(), Finding, RowFace(), START, nameOf(), VoicePeek(), PublicVoice, anyHeard() (+14 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.11
Nodes (28): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+20 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off) (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (21): deviceOf(), dynamic, POST(), ANALYTICS_EVENTS, AnswerValue, VOICE_MOODS, analyticsBatchSchema, analyticsEventSchema (+13 more)

### Community 36 - "[locale]/menu/page.tsx"
Cohesion: 0.16
Nodes (20): robots(), AboutPage(), revalidate, JournalPage(), metadata, revalidate, MEAL_LABEL, MenuPage() (+12 more)

### Community 37 - "Gramophone.tsx"
Cohesion: 0.15
Nodes (22): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+14 more)

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.20
Nodes (17): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+9 more)

### Community 39 - "@playwright/test"
Cohesion: 0.10
Nodes (11): pages, OWNED, codes, tag, adminApi(), BASE, isOn(), KEEPER (+3 more)

### Community 40 - "engine/server.ts"
Cohesion: 0.19
Nodes (18): bootEngine(), storedModes(), withCeiling(), cleanModes(), device(), ensureEngine(), guestMode(), loadEngine() (+10 more)

### Community 41 - "[locale]/layout.tsx"
Cohesion: 0.13
Nodes (18): generateMetadata(), SiteLayout(), viewport, isLocale(), Locale, localeMeta, locales, cafeJsonLd() (+10 more)

### Community 42 - "ItemSheet.tsx"
Cohesion: 0.15
Nodes (18): DieCard(), HomePicks(), TAG_LABEL, closeIcon, useFold(), Tray(), addToTray(), clearTray() (+10 more)

### Community 43 - "members/me/route.ts"
Cohesion: 0.16
Nodes (30): dynamic, MISSES, POST(), dynamic, POST(), DELETE(), dynamic, GET() (+22 more)

### Community 44 - "home/data.ts"
Cohesion: 0.06
Nodes (66): dynamic, HomeRoom(), metadata, addMonths(), BREAKS, d2g(), d2j(), daysBetween() (+58 more)

### Community 45 - "KeyBoard.tsx"
Cohesion: 0.17
Nodes (19): ClosedRoom(), dynamic, metadata, Face(), KeyBoard(), label(), NewPersonSheet(), ordered() (+11 more)

### Community 46 - "members/collections.ts"
Cohesion: 0.14
Nodes (11): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+3 more)

### Community 47 - "SeasonFeature.tsx"
Cohesion: 0.27
Nodes (11): Card(), SeasonFeature(), SeasonLeft(), SeasonPick, SeasonTile(), two(), useDepth(), useNow() (+3 more)

### Community 48 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 49 - "Voices.ts"
Cohesion: 0.21
Nodes (9): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+1 more)

### Community 50 - "Booth.tsx"
Cohesion: 0.12
Nodes (16): MOOD_HEX, Pile, Slip(), STAMPS, STATUS_WORD, when(), BoothVoice, MOOD_INK (+8 more)

### Community 51 - "games/package.json"
Cohesion: 0.09
Nodes (22): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+14 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "counter/layout.tsx"
Cohesion: 0.17
Nodes (16): CounterLayout(), metadata, viewport, dynamic, LoginPage(), metadata, safeNext(), badgesAction() (+8 more)

### Community 55 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 56 - "session.ts"
Cohesion: 0.17
Nodes (17): doorsFor(), fa(), getStoryBody(), getWritingDesk(), idOf(), Sheet, DeskImage, getDesk() (+9 more)

### Community 57 - "persian.ts"
Cohesion: 0.12
Nodes (21): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), toLatinDigits(), weekday (+13 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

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

### Community 63 - "Posts.ts"
Cohesion: 0.16
Nodes (12): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+4 more)

### Community 64 - "payload"
Cohesion: 0.13
Nodes (19): href(), formatSlug(), slugField(), JOURNAL_LISTS, revalidateSite(), Authors, group, JournalCategories (+11 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "کار تیمی (Team workflow guide)"
Cohesion: 0.15
Nodes (14): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+6 more)

### Community 67 - "flow.test.ts"
Cohesion: 0.38
Nodes (4): token(), until(), wait(), signGuestToken()

### Community 68 - "sitemap.ts"
Cohesion: 0.19
Nodes (15): manifest(), everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap() (+7 more)

### Community 69 - "engine/sections.ts"
Cohesion: 0.24
Nodes (14): forcedOff(), CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode, Modes, Section, SectionId (+6 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (27): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+19 more)

### Community 71 - "Architecture doc"
Cohesion: 0.20
Nodes (8): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, i18n / RTL (Persian default locale, clean URLs, logical properties), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.20
Nodes (9): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+1 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "Logbook.tsx"
Cohesion: 0.19
Nodes (12): Drizzle, Logbook, Row, dayLabel(), DEVICE, fa(), faD(), Logbook() (+4 more)

### Community 75 - "update.sh"
Cohesion: 0.33
Nodes (7): main(), setup.sh script, deploy(), main(), retry(), update.sh script, warm()

### Community 76 - "Hall.ts"
Cohesion: 0.16
Nodes (15): DoozState, PlayerT, Seat, canPlay(), LINES, Mark, winningLine(), GuestT (+7 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.15
Nodes (8): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "toFaDigits"
Cohesion: 0.13
Nodes (22): metadata, NotFound(), toFaDigits(), flush(), getSource(), optedOut(), queue, sessionId() (+14 more)

### Community 81 - "payload.config.ts"
Cohesion: 0.14
Nodes (13): AnalyticsEvents, closed, EngineLog, EngineRoom, MEDIA_KEYS, notifyVoiceTask, purgeAnalyticsTask, Media (+5 more)

### Community 82 - "MyCard.tsx"
Cohesion: 0.08
Nodes (30): dynamic, MePage(), metadata, announceCard(), CardFace(), ERRORS, MyCard(), Profile() (+22 more)

### Community 83 - "SiteFooter.tsx"
Cohesion: 0.17
Nodes (16): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+8 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 86 - "Dooz"
Cohesion: 0.29
Nodes (3): Dooz, DoozPlayer, isFull()

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 91 - "CardStamp.tsx"
Cohesion: 0.39
Nodes (5): CARD_EVENT, CardHint, readCardHint(), CardStamp(), MEMBER_HINT_COOKIE

### Community 93 - "SectionGate"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "next.config.ts"
Cohesion: 0.29
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 95 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 96 - "menu/queries.ts"
Cohesion: 0.11
Nodes (22): ChoiceGroupVM, DIET_TAGS, DietTag, Emblem, EMBLEM_ART, EMBLEMS, HOUR_RE, Ingredient (+14 more)

### Community 97 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 98 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 99 - "access.ts"
Cohesion: 0.16
Nodes (15): guardFields(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf(), DAILY (+7 more)

### Community 100 - "faNum"
Cohesion: 0.09
Nodes (37): dynamic, metadata, TodayRoom(), tehranDayLine(), faNum(), Sheet(), CategoryEditor(), reorderRecordsAction() (+29 more)

### Community 101 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 102 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.11
Nodes (24): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+16 more)

### Community 104 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 108 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 110 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 112 - "counter/me/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, MePage(), metadata, GLYPH, INK_HEX, ExitIcon(), Leave(), LogoutKey() (+7 more)

### Community 113 - "games.ts"
Cohesion: 0.11
Nodes (21): JoinPage(), metadata, dynamic, GamesPage(), metadata, claim(), Door(), go() (+13 more)

### Community 117 - "Notebook.tsx"
Cohesion: 0.08
Nodes (36): dynamic, metadata, SITE, SurveysRoom(), DraftQuestion, getNotebook(), NoteSurvey, QType (+28 more)

### Community 130 - "notes.ts"
Cohesion: 0.09
Nodes (33): tehranDate(), Body(), ForYou(), mark(), mark(), markNoteAction(), NoteInput, seenNotesAction() (+25 more)

### Community 132 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 133 - "FlavorMap.tsx"
Cohesion: 0.60
Nodes (4): clamp(), Filter, FlavorMap(), toPos()

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 830 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **25 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `player.ts`, `notes.ts`, `menu/actions.ts`, `security.ts`, `EngineRoom.tsx`, `getPayloadClient`, `MenuDesk.tsx`, `Shell.tsx`, `members/server.ts`, `TicketBooth.tsx`, `counter/page.tsx`, `SailNav.tsx`, `counter/actions.ts`, `WritingDesk.tsx`, `journal/[slug]/page.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `Tapes.tsx`, `react`, `PricesRoom.tsx`, `surveys/queries.ts`, `passes.ts`, `route.tsx`, `Browse.tsx`, `MenuExperience.tsx`, `[locale]/menu/page.tsx`, `VoiceRecorder.tsx`, `engine/server.ts`, `[locale]/layout.tsx`, `ItemSheet.tsx`, `home/data.ts`, `KeyBoard.tsx`, `SeasonFeature.tsx`, `counter/layout.tsx`, `session.ts`, `(payload)/layout.tsx`, `payload`, `sitemap.ts`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Logbook.tsx`, `toFaDigits`, `MyCard.tsx`, `SiteFooter.tsx`, `CardStamp.tsx`, `SectionGate`, `next.config.ts`, `fonts.ts`, `web/package.json`, `faNum`, `engine/page.tsx`, `counter/me/page.tsx`, `games.ts`, `Notebook.tsx`, `serverErrors.ts`?**
  _High betweenness centrality (0.235) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `keys.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11724137931034483 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `player.ts`, `notes.ts`, `menu/actions.ts`, `EngineRoom.tsx`, `DoozTable.tsx`, `FlavorMap.tsx`, `MenuDesk.tsx`, `HallView.tsx`, `TicketBooth.tsx`, `counter/page.tsx`, `SailNav.tsx`, `counter/actions.ts`, `WritingDesk.tsx`, `journal/[slug]/page.tsx`, `seo-round2.test.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `Tapes.tsx`, `PricesRoom.tsx`, `route.tsx`, `Browse.tsx`, `MenuExperience.tsx`, `Gramophone.tsx`, `VoiceRecorder.tsx`, `[locale]/layout.tsx`, `ItemSheet.tsx`, `home/data.ts`, `KeyBoard.tsx`, `SeasonFeature.tsx`, `Booth.tsx`, `counter/layout.tsx`, `session.ts`, `(payload)/layout.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Insights.tsx`, `toFaDigits`, `MyCard.tsx`, `SiteFooter.tsx`, `CardStamp.tsx`, `web/package.json`, `faNum`, `engine/page.tsx`, `counter/me/page.tsx`, `games.ts`, `Notebook.tsx`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._
- **Should `player.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1310483870967742 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `notes.ts`, `menu/actions.ts`, `security.ts`, `members/server.ts`, `Shell.tsx`, `next`, `TicketBooth.tsx`, `counter/actions.ts`, `WritingDesk.tsx`, `journal/[slug]/page.tsx`, `seo-round2.test.ts`, `[locale]/page.tsx`, `react`, `PricesRoom.tsx`, `surveys/queries.ts`, `passes.ts`, `route.tsx`, `Browse.tsx`, `contracts/src/index.ts`, `[locale]/menu/page.tsx`, `engine/server.ts`, `members/me/route.ts`, `home/data.ts`, `counter/layout.tsx`, `session.ts`, `sitemap.ts`, `SignboardRoom.tsx`, `Logbook.tsx`, `menu/queries.ts`, `faNum`, `engine/page.tsx`, `Notebook.tsx`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._