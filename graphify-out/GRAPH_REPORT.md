# Graph Report - abi-cafe  (2026-10-14)

## Corpus Check
- 447 files · ~235,247 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 71 file(s) not represented in the graph (top: .css 61, (none) 7, .example 2)

## Summary
- 2711 nodes · 7557 edges · 141 communities (116 shown, 25 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 103 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2756a156`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- revalidate.ts
- Gramophone.tsx
- EngineRoom.tsx
- Tapes.tsx
- security.ts
- members/server.ts
- getPayloadClient
- CupArt.tsx
- reports/page.tsx
- jsonld.tsx
- dependencies
- games.ts
- faNum
- counter/page.tsx
- keys.ts
- site.ts
- compilerOptions
- PageLoading
- WritingDesk.tsx
- session.ts
- notes.ts
- [locale]/page.tsx
- ItemSheet.tsx
- preview-main.mjs
- games/package.json
- KeyArt.tsx
- TodayBoard.tsx
- persian.ts
- Hall.ts
- doors.ts
- Shelves.tsx
- proxy.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- loadEngine
- engine/sections.ts
- Hall
- VoiceRecorder.tsx
- @playwright/test
- passes.ts
- llms.ts
- trayStore.ts
- journal/[slug]/page.tsx
- toFaDigits
- react
- TasksRoom.tsx
- Booth.tsx
- seed.ts
- SailNav.tsx
- next
- contracts/src/index.ts
- contracts/package.json
- compilerOptions
- RichText.tsx
- devDependencies
- Crate.tsx
- track
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- src/constants.ts
- (payload)/layout.tsx
- Notebook.tsx
- members/collections.ts
- Voices.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- Posts.ts
- engine/server.ts
- Dooz
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- Morning daily job (archive board, expire sold-out, roll up stats)
- update.sh
- live.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- Dooz.ts
- payload.config.ts
- MyCard.tsx
- [locale]/layout.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- next.config.ts
- payload
- setup-password.sh
- tokens/package.json
- matchScore
- SiteFooter.tsx
- backup.sh
- SectionGate
- fonts.ts
- CardStamp.tsx
- MenuDesk.tsx
- web/package.json
- qr.ts
- access.ts
- PricesRoom.tsx
- menu/queries.ts
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- persianText.ts
- اتاق‌ها (staff rooms, one per door)
- InstallApp.tsx
- dependencies
- devDependencies
- scripts
- migrations/index.ts
- Shell.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- install.sh script
- SurveyRunner.tsx
- SurveyResults.tsx
- sfx.ts
- serverErrors.ts
- PricesRoom
- @payloadcms/db-postgres
- dotenv
- install-git-hooks.sh
- cdn-mode.sh
- engine-setup.sh
- Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)
- shot.mjs
- demo-voices.ts
- route.tsx
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 155 edges
2. `next` - 119 edges
3. `react` - 88 edges
4. `toFaDigits()` - 83 edges
5. `actor()` - 57 edges
6. `say()` - 52 edges
7. `payload` - 44 edges
8. `faNum()` - 42 edges
9. `holds()` - 38 edges
10. `logRoom()` - 36 edges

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

## Communities (141 total, 25 thin omitted)

### Community 0 - "revalidate.ts"
Cohesion: 0.17
Nodes (11): href(), JOURNAL_LISTS, revalidateSite(), warmPage(), MenuChoices, SLEEVE_TONES, Tracks, group (+3 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

### Community 3 - "Tapes.tsx"
Cohesion: 0.11
Nodes (35): formatDuration(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+27 more)

### Community 4 - "security.ts"
Cohesion: 0.09
Nodes (50): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+42 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (40): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac() (+32 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.14
Nodes (39): getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), first() (+31 more)

### Community 7 - "CupArt.tsx"
Cohesion: 0.21
Nodes (10): Bean(), Cube(), ING, TasteMeter(), clamp(), Filter, FlavorMap(), toPos() (+2 more)

### Community 8 - "reports/page.tsx"
Cohesion: 0.18
Nodes (13): dynamic, metadata, ReportsRoom(), Logbook, dayLabel(), DEVICE, fa(), faD() (+5 more)

### Community 9 - "jsonld.tsx"
Cohesion: 0.14
Nodes (27): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+19 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "games.ts"
Cohesion: 0.07
Nodes (44): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+36 more)

### Community 12 - "faNum"
Cohesion: 0.11
Nodes (35): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+27 more)

### Community 13 - "counter/page.tsx"
Cohesion: 0.14
Nodes (25): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+17 more)

### Community 14 - "keys.ts"
Cohesion: 0.10
Nodes (27): guardFields(), SECURE_COOKIES, isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers() (+19 more)

### Community 15 - "site.ts"
Cohesion: 0.11
Nodes (22): robots(), AboutPage(), generateMetadata(), revalidate, metadata, revalidate, VoicesPage(), everything() (+14 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (35): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+27 more)

### Community 19 - "session.ts"
Cohesion: 0.19
Nodes (15): dynamic, JournalRoom(), metadata, dynamic, metadata, MusicRoom(), getWritingDesk(), idOf() (+7 more)

### Community 20 - "notes.ts"
Cohesion: 0.33
Nodes (9): photoOf(), ForMeItem, getTasksBoard(), idOf(), namesOf(), NoteKind, notesForMe(), NoteVM (+1 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.14
Nodes (16): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, Daypart, daypartNow(), GREETING, HarborHero() (+8 more)

### Community 22 - "ItemSheet.tsx"
Cohesion: 0.16
Nodes (25): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+17 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.07
Nodes (44): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, dynamic (+36 more)

### Community 24 - "games/package.json"
Cohesion: 0.13
Nodes (16): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+8 more)

### Community 25 - "KeyArt.tsx"
Cohesion: 0.15
Nodes (9): dynamic, GLYPH, INK_HEX, INK_LIGHT, TAG_FACE, KEY_BY_NAME, color, ColorToken (+1 more)

### Community 26 - "TodayBoard.tsx"
Cohesion: 0.15
Nodes (22): Sheet(), setAnnouncementAction(), setOptionOutAction(), setOutAction(), setSpecialAction(), Board, BoardItem, AnnounceSheet() (+14 more)

### Community 27 - "persian.ts"
Cohesion: 0.23
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), searchKey(), toLatinDigits() (+2 more)

### Community 28 - "Hall.ts"
Cohesion: 0.23
Nodes (9): GuestT, HALL_CHANNEL, HallNotice, HallState, gamesSecret(), GuestClaims, sign(), verifyGuestToken() (+1 more)

### Community 29 - "doors.ts"
Cohesion: 0.17
Nodes (18): dynamic, KeysPage(), metadata, tehranDate(), PersonVM, Door, doorsFor(), fa() (+10 more)

### Community 30 - "Shelves.tsx"
Cohesion: 0.19
Nodes (10): deleteShelfAction(), DeskShelf, fresh(), newOption(), Shelves(), remove(), save(), send() (+2 more)

### Community 31 - "proxy.ts"
Cohesion: 0.23
Nodes (9): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), config (+1 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.11
Nodes (28): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+20 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.29
Nodes (8): CLAUDE.md (project instructions for Claude), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns, Instant receipt with «برگردون» (undo) after every room action

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "loadEngine"
Cohesion: 0.23
Nodes (12): storedModes(), cleanModes(), ensureEngine(), guestMode(), loadEngine(), readStoredModes(), writeMode(), guestModeNow() (+4 more)

### Community 36 - "engine/sections.ts"
Cohesion: 0.22
Nodes (16): bootEngine(), forcedOff(), withCeiling(), CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode, Modes (+8 more)

### Community 37 - "Hall"
Cohesion: 0.24
Nodes (4): clear(), Guest, Hall, isReadyGame()

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.21
Nodes (16): analyse(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial(), Take (+8 more)

### Community 39 - "@playwright/test"
Cohesion: 0.10
Nodes (11): pages, OWNED, codes, tag, adminApi(), BASE, isOn(), KEEPER (+3 more)

### Community 40 - "passes.ts"
Cohesion: 0.19
Nodes (14): dynamic, GET(), avatarOf(), Claim, claimPass(), currentPass(), GuestPass, guestTicket() (+6 more)

### Community 41 - "llms.ts"
Cohesion: 0.24
Nodes (9): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+1 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (19): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+11 more)

### Community 43 - "journal/[slug]/page.tsx"
Cohesion: 0.08
Nodes (37): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+29 more)

### Community 44 - "toFaDigits"
Cohesion: 0.05
Nodes (78): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+70 more)

### Community 45 - "react"
Cohesion: 0.06
Nodes (63): dynamic, MePage(), metadata, forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction() (+55 more)

### Community 46 - "TasksRoom.tsx"
Cohesion: 0.12
Nodes (25): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+17 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.11
Nodes (27): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), day, Detail(), EraseButton() (+19 more)

### Community 48 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 49 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 50 - "next"
Cohesion: 0.08
Nodes (39): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+31 more)

### Community 51 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (19): token(), until(), wait(), signGuestToken(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput (+11 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "RichText.tsx"
Cohesion: 0.24
Nodes (9): Embed(), parseEmbed(), Provider, BlockNode, converters(), FigureFields, GalleryFields, QAFields (+1 more)

### Community 55 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 56 - "Crate.tsx"
Cohesion: 0.32
Nodes (10): reorderRecordsAction(), AddSheet(), Crate(), move(), RecordSheet(), toneOf(), TONES, Turntable() (+2 more)

### Community 57 - "track"
Cohesion: 0.20
Nodes (12): metadata, NotFound(), flush(), optedOut(), queue, sessionId(), track(), TrackNotFound() (+4 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "src/constants.ts"
Cohesion: 0.12
Nodes (26): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), PublicQuestion, aggregateSurvey(), answersOf() (+18 more)

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 62 - "Notebook.tsx"
Cohesion: 0.19
Nodes (15): deleteSurveyAction(), saveSurveyAction(), setSurveyStatusAction(), SurveyWords, toBlocks(), TYPES, blankQ(), Builder() (+7 more)

### Community 63 - "members/collections.ts"
Cohesion: 0.18
Nodes (9): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, VoicePhotos (+1 more)

### Community 64 - "Voices.ts"
Cohesion: 0.15
Nodes (13): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, PUBLIC_STATUSES, VOICE_STATUS (+5 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+7 more)

### Community 67 - "Posts.ts"
Cohesion: 0.15
Nodes (12): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit, Posts (+4 more)

### Community 68 - "engine/server.ts"
Cohesion: 0.18
Nodes (20): logoutAction(), cookieName(), currentSessionId(), device(), engineConfigured(), engineOwner(), engineSession(), lockEngine() (+12 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (30): metadata, RecordPage(), formatDayMonth(), Cassette(), coil(), CORD_IN, DeskState, LIGHT (+22 more)

### Community 71 - "Architecture doc"
Cohesion: 0.20
Nodes (8): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, i18n / RTL (Persian default locale, clean URLs, logical properties), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): main(), setup.sh script, setvar(), two-doors.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "live.ts"
Cohesion: 0.31
Nodes (9): dynamic, GET(), bumpLive(), g, KEY, LiveState, liveVersion(), newTehranDay() (+1 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "Dooz.ts"
Cohesion: 0.25
Nodes (9): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+1 more)

### Community 81 - "payload.config.ts"
Cohesion: 0.11
Nodes (18): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+10 more)

### Community 82 - "MyCard.tsx"
Cohesion: 0.09
Nodes (29): dynamic, MePage(), metadata, announceCard(), CardFace(), ERRORS, MyCard(), Profile() (+21 more)

### Community 83 - "[locale]/layout.tsx"
Cohesion: 0.16
Nodes (15): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), OG_IMAGE, ErrorWatch() (+7 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "next.config.ts"
Cohesion: 0.29
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 86 - "payload"
Cohesion: 0.15
Nodes (11): Item, MEALS, formatSlug(), slugField(), MenuCategories, common, options, questionBlocks (+3 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "matchScore"
Cohesion: 0.22
Nodes (12): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond, capp (+4 more)

### Community 91 - "SiteFooter.tsx"
Cohesion: 0.23
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 93 - "SectionGate"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 95 - "CardStamp.tsx"
Cohesion: 0.48
Nodes (4): CARD_EVENT, CardHint, readCardHint(), CardStamp()

### Community 96 - "MenuDesk.tsx"
Cohesion: 0.10
Nodes (27): faMoney(), Desk, DeskCategory, DeskItem, blank(), ING, INK_HEX, ItemPanel() (+19 more)

### Community 97 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 98 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 99 - "access.ts"
Cohesion: 0.21
Nodes (12): pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf(), DAILY (+4 more)

### Community 100 - "PricesRoom.tsx"
Cohesion: 0.13
Nodes (18): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, Bulk, dayOf() (+10 more)

### Community 101 - "menu/queries.ts"
Cohesion: 0.13
Nodes (17): ChoiceGroupVM, DIET_TAGS, DietTag, Emblem, EMBLEMS, HOUR_RE, Ink, INKS (+9 more)

### Community 102 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 104 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 107 - "InstallApp.tsx"
Cohesion: 0.33
Nodes (4): InstallPrompt, LABEL, busy(), ServiceWorker()

### Community 108 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 109 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 110 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 112 - "Shell.tsx"
Cohesion: 0.20
Nodes (14): CounterLayout(), metadata, viewport, dynamic, LoginPage(), metadata, safeNext(), badgesAction() (+6 more)

### Community 113 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 117 - "SurveyRunner.tsx"
Cohesion: 0.14
Nodes (19): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSource() (+11 more)

### Community 119 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 122 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 126 - "PricesRoom"
Cohesion: 0.23
Nodes (14): isMissing(), parseThousands(), Prices, roundTo(), showThousands(), Field(), money(), Preview() (+6 more)

### Community 130 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 137 - "Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)"
Cohesion: 0.29
Nodes (3): packages/tokens (colour/type/space/motion tokens), SiteSettings hoursExceptions (closures, special hours), سر در (café settings room: hours on brass plate, address, map)

### Community 139 - "demo-voices.ts"
Cohesion: 0.11
Nodes (16): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+8 more)

### Community 164 - "route.tsx"
Cohesion: 0.10
Nodes (30): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+22 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 853 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **25 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `revalidate.ts`, `Gramophone.tsx`, `EngineRoom.tsx`, `Tapes.tsx`, `security.ts`, `members/server.ts`, `getPayloadClient`, `reports/page.tsx`, `jsonld.tsx`, `faNum`, `counter/page.tsx`, `site.ts`, `WritingDesk.tsx`, `session.ts`, `[locale]/page.tsx`, `ItemSheet.tsx`, `preview-main.mjs`, `TodayBoard.tsx`, `doors.ts`, `proxy.ts`, `MenuExperience.tsx`, `route.tsx`, `VoiceRecorder.tsx`, `passes.ts`, `trayStore.ts`, `journal/[slug]/page.tsx`, `toFaDigits`, `react`, `TasksRoom.tsx`, `SailNav.tsx`, `Crate.tsx`, `track`, `(payload)/layout.tsx`, `Notebook.tsx`, `engine/server.ts`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `MyCard.tsx`, `[locale]/layout.tsx`, `next.config.ts`, `SiteFooter.tsx`, `SectionGate`, `fonts.ts`, `CardStamp.tsx`, `MenuDesk.tsx`, `web/package.json`, `engine/page.tsx`, `Shell.tsx`, `SurveyRunner.tsx`, `serverErrors.ts`?**
  _High betweenness centrality (0.229) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08583959899749373 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Gramophone.tsx`, `EngineRoom.tsx`, `Tapes.tsx`, `getPayloadClient`, `CupArt.tsx`, `games.ts`, `faNum`, `counter/page.tsx`, `WritingDesk.tsx`, `session.ts`, `[locale]/page.tsx`, `ItemSheet.tsx`, `TodayBoard.tsx`, `Shelves.tsx`, `proxy.ts`, `MenuExperience.tsx`, `route.tsx`, `VoiceRecorder.tsx`, `trayStore.ts`, `journal/[slug]/page.tsx`, `toFaDigits`, `TasksRoom.tsx`, `Booth.tsx`, `SailNav.tsx`, `RichText.tsx`, `Crate.tsx`, `track`, `(payload)/layout.tsx`, `Notebook.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Insights.tsx`, `MyCard.tsx`, `[locale]/layout.tsx`, `SiteFooter.tsx`, `CardStamp.tsx`, `MenuDesk.tsx`, `web/package.json`, `PricesRoom.tsx`, `engine/page.tsx`, `InstallApp.tsx`, `Shell.tsx`, `SurveyRunner.tsx`, `SurveyResults.tsx`?**
  _High betweenness centrality (0.147) - this node is a cross-community bridge._
- **Should `EngineRoom.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `Tapes.tsx`, `security.ts`, `members/server.ts`, `jsonld.tsx`, `faNum`, `site.ts`, `WritingDesk.tsx`, `session.ts`, `notes.ts`, `[locale]/page.tsx`, `TodayBoard.tsx`, `doors.ts`, `Shelves.tsx`, `loadEngine`, `route.tsx`, `passes.ts`, `llms.ts`, `journal/[slug]/page.tsx`, `toFaDigits`, `react`, `TasksRoom.tsx`, `next`, `Crate.tsx`, `src/constants.ts`, `Notebook.tsx`, `engine/server.ts`, `SignboardRoom.tsx`, `[locale]/layout.tsx`, `PricesRoom.tsx`, `menu/queries.ts`, `engine/page.tsx`, `Shell.tsx`, `SurveyRunner.tsx`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._