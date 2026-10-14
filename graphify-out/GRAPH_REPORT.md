# Graph Report - abi-cafe  (2026-10-14)

## Corpus Check
- 452 files · ~237,872 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 71 file(s) not represented in the graph (top: .css 61, (none) 7, .example 2)

## Summary
- 2751 nodes · 7663 edges · 136 communities (110 shown, 26 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 103 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `324409ac`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- payload
- Gramophone.tsx
- EngineRoom.tsx
- Tapes.tsx
- security.ts
- members/server.ts
- getPayloadClient
- menu/queries.ts
- Logbook.tsx
- seo.ts
- dependencies
- HallView.tsx
- TicketBooth.tsx
- Shell.tsx
- Users.ts
- jsonld.tsx
- compilerOptions
- PageLoading
- WritingDesk.tsx
- payload.ts
- counter/actions.ts
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- site/doors.ts
- faNum
- persian.ts
- Hall.ts
- keys.ts
- find.ts
- pwa.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- proxy.ts
- engine/sections.ts
- Hall
- VoiceRecorder.tsx
- @playwright/test
- passes.ts
- site.ts
- trayStore.ts
- journal/[slug]/page.tsx
- toFaDigits
- react
- notes.ts
- Booth.tsx
- seed.ts
- StaffNotes.ts
- next
- contracts/src/index.ts
- contracts/package.json
- compilerOptions
- DoozTable.tsx
- devDependencies
- Crate.tsx
- track
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- src/constants.ts
- (payload)/layout.tsx
- MenuItems.ts
- games.ts
- Notebook.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- README.md
- Posts.ts
- engine/server.ts
- MenuHero.tsx
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- loadEngine
- update.sh
- revalidate.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- Dooz.ts
- payload.config.ts
- MyCard.tsx
- [locale]/layout.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- next.config.ts
- Surveys.ts
- setup-password.sh
- tokens/package.json
- matchScore
- SiteFooter.tsx
- backup.sh
- SectionGate
- ping/route.ts
- login/page.tsx
- MenuDesk.tsx
- web/package.json
- qr.ts
- access.ts
- PricesRoom.tsx
- menu/constants.ts
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- persianText.ts
- اتاق‌ها (staff rooms, one per door)
- dependencies
- devDependencies
- @payloadcms/db-postgres
- counter/layout.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- install.sh script
- surveys/queries.ts
- serverErrors.ts
- migrations/index.ts
- dotenv
- install-git-hooks.sh
- cdn-mode.sh
- engine-setup.sh
- Never invent café facts (prices, address, hours)
- shot.mjs
- demo-voices.ts
- route.tsx
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 155 edges
2. `next` - 121 edges
3. `react` - 89 edges
4. `toFaDigits()` - 83 edges
5. `actor()` - 57 edges
6. `say()` - 52 edges
7. `payload` - 44 edges
8. `faNum()` - 42 edges
9. `holds()` - 38 edges
10. `logRoom()` - 36 edges

## Surprising Connections (you probably didn't know these)
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Communities (136 total, 26 thin omitted)

### Community 0 - "payload"
Cohesion: 0.17
Nodes (9): Item, MEALS, guardFields(), PRESETS, MenuChoices, group, HomePage, SiteSettings (+1 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.06
Nodes (60): defaultLocale, useSitePath(), AnalyticsTracker(), setSource(), ARM, breathes(), Crate, Gramophone() (+52 more)

### Community 2 - "EngineRoom.tsx"
Cohesion: 0.15
Nodes (21): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+13 more)

### Community 3 - "Tapes.tsx"
Cohesion: 0.10
Nodes (41): formatDayMonth(), formatDuration(), Browse(), Finding, RowFace(), START, Cassette(), PhotoView() (+33 more)

### Community 4 - "security.ts"
Cohesion: 0.10
Nodes (48): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), dynamic (+40 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (40): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+32 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.11
Nodes (52): generateStaticParams(), getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+44 more)

### Community 7 - "menu/queries.ts"
Cohesion: 0.16
Nodes (13): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), FlavorMap, SeasonPick, DietTag (+5 more)

### Community 8 - "Logbook.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 9 - "seo.ts"
Cohesion: 0.16
Nodes (25): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+17 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.14
Nodes (22): Invite, GameGlyph(), clock, CLOSED, Countdown(), dayKey, HallView(), LineDot() (+14 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.15
Nodes (24): issuePassesAction(), replacePassAction(), revokePassAction(), Ticket, at(), Batch, clock, dayKey (+16 more)

### Community 13 - "Shell.tsx"
Cohesion: 0.12
Nodes (29): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+21 more)

### Community 14 - "Users.ts"
Cohesion: 0.15
Nodes (14): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+6 more)

### Community 15 - "jsonld.tsx"
Cohesion: 0.13
Nodes (14): AboutPage(), generateMetadata(), revalidate, metadata, revalidate, VoicesPage(), DAY_MAP, ORG_ID (+6 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.08
Nodes (47): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+39 more)

### Community 19 - "payload.ts"
Cohesion: 0.11
Nodes (31): asMedia(), MediaLike, ORIGIN, relativeUrl(), getTickets(), PassDoc, ticketOf(), TicketState (+23 more)

### Community 20 - "counter/actions.ts"
Cohesion: 0.12
Nodes (39): forgetRate(), ActionResult, audit(), createPersonAction(), keeper(), loginAction(), LoginResult, logoutAction() (+31 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.15
Nodes (15): generateMetadata(), HomePage(), revalidate, Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART (+7 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.16
Nodes (24): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+16 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.11
Nodes (18): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+10 more)

### Community 25 - "site/doors.ts"
Cohesion: 0.14
Nodes (25): dynamic, GET(), dynamic, POST(), Carried, carriedCookies(), CARRY, cookieOptions() (+17 more)

### Community 26 - "faNum"
Cohesion: 0.17
Nodes (19): revoke(), faNum(), Sheet(), CategoriesSheet(), CategoryEditor(), AnnounceSheet(), Entry, Group (+11 more)

### Community 27 - "persian.ts"
Cohesion: 0.17
Nodes (9): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, DieCard(), TAG_LABEL, closeIcon (+1 more)

### Community 28 - "Hall.ts"
Cohesion: 0.14
Nodes (15): port, server, Guest, GuestT, HallState, token(), until(), wait() (+7 more)

### Community 29 - "keys.ts"
Cohesion: 0.13
Nodes (22): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, PersonVM, Door, doorsFor(), fa() (+14 more)

### Community 30 - "find.ts"
Cohesion: 0.18
Nodes (13): pickShelf(), BoothVoice, VoiceStatus, Findable, findVoices(), hayOf(), hays, onShelf() (+5 more)

### Community 31 - "pwa.ts"
Cohesion: 0.23
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.15
Nodes (26): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+18 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.20
Nodes (10): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns, کار تیمی (Team workflow guide) (+2 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "proxy.ts"
Cohesion: 0.29
Nodes (10): sectionOfPath(), ensureEngine(), guestMode(), guestModeNow(), snapshot, config, isEngineOwner(), PAGE_HEADERS (+2 more)

### Community 36 - "engine/sections.ts"
Cohesion: 0.24
Nodes (13): manifest(), CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode, Modes, Section, SectionId (+5 more)

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.14
Nodes (24): Answers, Final(), Question(), Stage, SurveyRunner(), analyse(), fetchToken(), peaksFromLevels() (+16 more)

### Community 39 - "@playwright/test"
Cohesion: 0.10
Nodes (12): pages, OWNED, codes, tag, adminApi(), BASE, isOn(), KEEPER (+4 more)

### Community 40 - "passes.ts"
Cohesion: 0.20
Nodes (14): dynamic, GET(), Claim, claimPass(), currentPass(), GuestPass, guestTicket(), nameGuest() (+6 more)

### Community 41 - "site.ts"
Cohesion: 0.14
Nodes (21): GET(), revalidate, GET(), revalidate, robots(), MenuPage(), everything(), globalChange() (+13 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.25
Nodes (16): Tray(), addToTray(), clearTray(), empty, lines, listeners, load(), save() (+8 more)

### Community 43 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (30): ArticlePage(), authorLd(), generateMetadata(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar(), BackIcon() (+22 more)

### Community 44 - "toFaDigits"
Cohesion: 0.06
Nodes (72): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+64 more)

### Community 45 - "react"
Cohesion: 0.10
Nodes (27): dynamic, MePage(), metadata, changePasswordAction(), Eye(), JsFlag(), ExitIcon(), Leave() (+19 more)

### Community 46 - "notes.ts"
Cohesion: 0.10
Nodes (29): dynamic, metadata, TasksPage(), Body(), ForYou(), mark(), markNoteAction(), Kind (+21 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.18
Nodes (15): Booth(), decide(), dropPhoto(), saveWords(), day, Detail(), EraseButton(), inkOf() (+7 more)

### Community 48 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 49 - "StaffNotes.ts"
Cohesion: 0.21
Nodes (9): isStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes, NOTE_DETAIL_MAX (+1 more)

### Community 50 - "next"
Cohesion: 0.08
Nodes (47): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+39 more)

### Community 51 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (22): deviceOf(), dynamic, POST(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema, DOOR_LIMITS, DoorSpare (+14 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 55 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 56 - "Crate.tsx"
Cohesion: 0.22
Nodes (16): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+8 more)

### Community 57 - "track"
Cohesion: 0.18
Nodes (14): metadata, NotFound(), flush(), getSource(), optedOut(), queue, sessionId(), track() (+6 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.13
Nodes (24): First-party analytics (no cookies, GPC/DNT respected, retention purge), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), DailyStats (nightly rollup of raw events) (+16 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "src/constants.ts"
Cohesion: 0.11
Nodes (26): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), Bar(), fa(), MOOD_FA (+18 more)

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 62 - "MenuItems.ts"
Cohesion: 0.22
Nodes (7): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), DIET_TAGS, ITEM_STATUS

### Community 63 - "games.ts"
Cohesion: 0.08
Nodes (30): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+22 more)

### Community 64 - "Notebook.tsx"
Cohesion: 0.09
Nodes (26): blankQ(), Builder(), dayOf(), Notebook(), setStatus(), pct(), STATUS, TYPES (+18 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "README.md"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 67 - "Posts.ts"
Cohesion: 0.18
Nodes (11): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+3 more)

### Community 68 - "engine/server.ts"
Cohesion: 0.18
Nodes (17): currentSessionId(), device(), engineConfigured(), log(), LogLine, OWNER(), same(), SESSION_MINUTES (+9 more)

### Community 69 - "MenuHero.tsx"
Cohesion: 0.28
Nodes (5): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote()

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (28): metadata, RecordPage(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+20 more)

### Community 71 - "Architecture doc"
Cohesion: 0.20
Nodes (8): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, i18n / RTL (Persian default locale, clean URLs, logical properties), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "loadEngine"
Cohesion: 0.38
Nodes (7): bootEngine(), forcedOff(), storedModes(), withCeiling(), loadEngine(), readStoredModes(), setSnapshot()

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): main(), setup.sh script, setvar(), two-doors.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "revalidate.ts"
Cohesion: 0.14
Nodes (19): dynamic, GET(), href(), Locale, localeMeta, locales, bumpLive(), g (+11 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.15
Nodes (8): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "Dooz.ts"
Cohesion: 0.14
Nodes (13): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+5 more)

### Community 81 - "payload.config.ts"
Cohesion: 0.15
Nodes (14): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+6 more)

### Community 82 - "MyCard.tsx"
Cohesion: 0.08
Nodes (33): dynamic, MePage(), metadata, avatarOf(), announceCard(), CARD_EVENT, CardHint, readCardHint() (+25 more)

### Community 83 - "[locale]/layout.tsx"
Cohesion: 0.15
Nodes (17): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), OG_IMAGE, getPriceRange (+9 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "next.config.ts"
Cohesion: 0.25
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 86 - "Surveys.ts"
Cohesion: 0.21
Nodes (10): formatSlug(), slugField(), normalizeFa(), toLatinDigits(), slugify(), common, options, questionBlocks (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 91 - "SiteFooter.tsx"
Cohesion: 0.15
Nodes (18): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+10 more)

### Community 93 - "SectionGate"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "login/page.tsx"
Cohesion: 0.50
Nodes (4): dynamic, LoginPage(), metadata, safeNext()

### Community 96 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (39): faMoney(), Desk, DeskCategory, DeskItem, DeskShelf, blank(), ING, INK_HEX (+31 more)

### Community 97 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 98 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 99 - "access.ts"
Cohesion: 0.20
Nodes (12): pausedKeys(), allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField(), userOf() (+4 more)

### Community 100 - "PricesRoom.tsx"
Cohesion: 0.12
Nodes (30): PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices, roundTo() (+22 more)

### Community 101 - "menu/constants.ts"
Cohesion: 0.22
Nodes (10): MenuCategories, Emblem, EMBLEM_ART, EMBLEMS, HOUR_RE, INKS, MEALS, artStamps (+2 more)

### Community 102 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.15
Nodes (17): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+9 more)

### Community 104 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 108 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 109 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 112 - "counter/layout.tsx"
Cohesion: 0.10
Nodes (20): CounterLayout(), metadata, viewport, dynamic, displayFa, displayLatin, fontVariables, serifFa (+12 more)

### Community 113 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 117 - "surveys/queries.ts"
Cohesion: 0.20
Nodes (12): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+4 more)

### Community 130 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 139 - "demo-voices.ts"
Cohesion: 0.11
Nodes (16): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+8 more)

### Community 164 - "route.tsx"
Cohesion: 0.11
Nodes (25): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+17 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 866 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **26 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Gramophone.tsx`, `EngineRoom.tsx`, `Tapes.tsx`, `security.ts`, `members/server.ts`, `getPayloadClient`, `Logbook.tsx`, `seo.ts`, `TicketBooth.tsx`, `Shell.tsx`, `jsonld.tsx`, `WritingDesk.tsx`, `payload.ts`, `counter/actions.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `site/doors.ts`, `persian.ts`, `keys.ts`, `MenuExperience.tsx`, `proxy.ts`, `route.tsx`, `engine/sections.ts`, `VoiceRecorder.tsx`, `passes.ts`, `site.ts`, `journal/[slug]/page.tsx`, `toFaDigits`, `react`, `notes.ts`, `Crate.tsx`, `track`, `(payload)/layout.tsx`, `games.ts`, `Notebook.tsx`, `engine/server.ts`, `MenuHero.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `revalidate.ts`, `MyCard.tsx`, `[locale]/layout.tsx`, `next.config.ts`, `SiteFooter.tsx`, `SectionGate`, `login/page.tsx`, `MenuDesk.tsx`, `web/package.json`, `engine/page.tsx`, `counter/layout.tsx`, `surveys/queries.ts`, `serverErrors.ts`?**
  _High betweenness centrality (0.212) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06070175438596491 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Gramophone.tsx`, `EngineRoom.tsx`, `Tapes.tsx`, `menu/queries.ts`, `HallView.tsx`, `TicketBooth.tsx`, `Shell.tsx`, `WritingDesk.tsx`, `payload.ts`, `counter/actions.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `faNum`, `persian.ts`, `MenuExperience.tsx`, `route.tsx`, `VoiceRecorder.tsx`, `trayStore.ts`, `journal/[slug]/page.tsx`, `toFaDigits`, `notes.ts`, `Booth.tsx`, `next`, `DoozTable.tsx`, `Crate.tsx`, `track`, `src/constants.ts`, `(payload)/layout.tsx`, `games.ts`, `Notebook.tsx`, `MenuHero.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Insights.tsx`, `MyCard.tsx`, `[locale]/layout.tsx`, `SiteFooter.tsx`, `MenuDesk.tsx`, `web/package.json`, `PricesRoom.tsx`, `engine/page.tsx`, `counter/layout.tsx`?**
  _High betweenness centrality (0.158) - this node is a cross-community bridge._
- **Should `EngineRoom.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14624505928853754 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `EngineRoom.tsx`, `Tapes.tsx`, `security.ts`, `members/server.ts`, `menu/queries.ts`, `seo.ts`, `TicketBooth.tsx`, `jsonld.tsx`, `WritingDesk.tsx`, `payload.ts`, `counter/actions.ts`, `[locale]/page.tsx`, `keys.ts`, `route.tsx`, `passes.ts`, `site.ts`, `journal/[slug]/page.tsx`, `toFaDigits`, `react`, `notes.ts`, `next`, `contracts/src/index.ts`, `Crate.tsx`, `src/constants.ts`, `engine/server.ts`, `SignboardRoom.tsx`, `loadEngine`, `[locale]/layout.tsx`, `engine/page.tsx`, `counter/layout.tsx`, `surveys/queries.ts`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._