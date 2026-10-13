# Graph Report - abi-cafe  (2026-10-13)

## Corpus Check
- 433 files · ~225,325 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 69 file(s) not represented in the graph (top: .css 60, (none) 6, .example 2)

## Summary
- 2633 nodes · 7355 edges · 128 communities (105 shown, 23 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 103 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `df4e4b3c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- keys.ts
- Gramophone.tsx
- EngineRoom.tsx
- surveys/data.ts
- passes.ts
- members/server.ts
- getPayloadClient
- MenuDesk.tsx
- next
- jsonld.tsx
- counter/actions.ts
- games.ts
- TicketBooth.tsx
- Hall.ts
- track
- counter/me/page.tsx
- compilerOptions
- PageLoading
- WritingDesk.tsx
- journal/[slug]/page.tsx
- security.ts
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- Browse.tsx
- qr.ts
- PasswordForm.tsx
- react
- [locale]/menu/page.tsx
- GamesApp.tsx
- site.ts
- counter/layout.tsx
- MenuExperience.tsx
- Design language v2 doc
- scripts
- contracts/src/index.ts
- src/constants.ts
- scripts
- VoiceRecorder.tsx
- Voices.ts
- engine/server.ts
- [locale]/layout.tsx
- trayStore.ts
- Tapes.tsx
- toFaDigits
- Posts.ts
- payload.config.ts
- menu/queries.ts
- seed.ts
- Surveys.ts
- Booth.tsx
- games/package.json
- contracts/package.json
- compilerOptions
- counter/page.tsx
- devDependencies
- Morning daily job (archive board, expire sold-out, roll up stats)
- persian.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- dependencies
- Hall
- (payload)/layout.tsx
- next.config.ts
- scripts
- holds
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- CLAUDE.md (project instructions for Claude)
- gameToken.ts
- proxy.ts
- engine/sections.ts
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- Logbook.tsx
- main
- dotenv
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- notes.ts
- route.tsx
- MyCard.tsx
- SiteFooter.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- اتاق‌ها (staff rooms, one per door)
- Dooz
- setup-password.sh
- tokens/package.json
- Crate.tsx
- demo-voices.ts
- backup.sh
- SectionGate
- faNum
- ItemSheet.tsx
- web/package.json
- cdn-mode.sh
- access.ts
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- persianText.ts
- tokens/src/index.ts
- dependencies
- devDependencies
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- @payloadcms/db-postgres
- MenuHero.tsx
- shot.mjs
- manifest.webmanifest/route.ts
- engine-setup.sh
- payload
- install-git-hooks.sh
- migrations/index.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده
- @playwright/test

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
- `Access always checked on the server, not by hiding buttons` --references--> `actor()`  [INFERRED]
  docs/phase2-design-fa.md → apps/web/src/modules/counter/rooms/server.ts
- `Three-stamp login sheet (phone, code, name/face)` --conceptually_related_to--> `normalizeMobile()`  [INFERRED]
  docs/profiles-plan-fa.md → packages/contracts/src/members.ts
- `Privacy and consent (masked phone, audit-log, account delete)` --conceptually_related_to--> `maskMobile()`  [INFERRED]
  docs/profiles-plan-fa.md → packages/contracts/src/members.ts
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Nothing fabricated is published`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/phase2-design-fa.md
- `CLAUDE.md (project instructions for Claude)` --references--> `actor()`  [EXTRACTED]
  CLAUDE.md → apps/web/src/modules/counter/rooms/server.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Shared hot-spot files requiring coordination** — apps_web_src_payload_config, apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_proxy, apps_web_next_config, docs_architecture_packages_tokens [EXTRACTED 1.00]
- **Blue Card login flow** — docs_profiles_plan_fa_three_stamp_login, docs_profiles_plan_fa_public_member_routes, docs_profiles_plan_fa_otp_requests, docs_profiles_plan_fa_member_sessions, docs_profiles_plan_fa_sms_otp_service [EXTRACTED 1.00]
- **Adding a staff area: key, door, room, actor guard** — apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_modules_counter_rooms_server_actor, claude_adding_area_procedure, docs_architecture_adding_future_modules, docs_phase2_design_fa_access_keys [INFERRED 0.85]
- **Today-only state that expires by Tehran date** — docs_phase2_design_fa_today_expiry_principle, docs_phase2_design_fa_menuitems_soldout, docs_phase2_design_fa_todayboard, docs_staff_guide_fa_chalkboard_room, apps_web_src_lib_tehran [INFERRED 0.85]

## Communities (128 total, 23 thin omitted)

### Community 0 - "keys.ts"
Cohesion: 0.12
Nodes (23): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, PersonVM, Door (+15 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.06
Nodes (59): useSitePath(), AnalyticsTracker(), setSource(), ARM, breathes(), Crate, Gramophone(), HORN (+51 more)

### Community 2 - "EngineRoom.tsx"
Cohesion: 0.13
Nodes (22): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+14 more)

### Community 3 - "surveys/data.ts"
Cohesion: 0.07
Nodes (39): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), DraftQuestion (+31 more)

### Community 4 - "passes.ts"
Cohesion: 0.11
Nodes (47): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+39 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (36): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar (+28 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.12
Nodes (48): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, saveStoryAction(), Story, CategoryDraft, CategoryDraftInput (+40 more)

### Community 7 - "MenuDesk.tsx"
Cohesion: 0.14
Nodes (21): reorderCategoriesAction(), reorderItemsAction(), blank(), CategoryEditor(), ING, INK_HEX, ItemEditor(), remove() (+13 more)

### Community 8 - "next"
Cohesion: 0.09
Nodes (44): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+36 more)

### Community 9 - "jsonld.tsx"
Cohesion: 0.14
Nodes (25): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, JournalPage() (+17 more)

### Community 10 - "counter/actions.ts"
Cohesion: 0.11
Nodes (38): forgetRate(), ActionResult, createPersonAction(), keeper(), LoginResult, logoutAction(), normUsername(), PasswordResult (+30 more)

### Community 11 - "games.ts"
Cohesion: 0.09
Nodes (36): Invite, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+28 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (33): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+25 more)

### Community 13 - "Hall.ts"
Cohesion: 0.18
Nodes (13): DoozState, PlayerT, Seat, canPlay(), LINES, Mark, winningLine(), GuestT (+5 more)

### Community 14 - "track"
Cohesion: 0.23
Nodes (11): metadata, NotFound(), flush(), getSource(), optedOut(), queue, sessionId(), track() (+3 more)

### Community 15 - "counter/me/page.tsx"
Cohesion: 0.26
Nodes (11): dynamic, MePage(), metadata, ExitIcon(), Leave(), LogoutKey(), RING_ORDER, roomsOf() (+3 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.07
Nodes (47): openStoryAction(), Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText() (+39 more)

### Community 19 - "journal/[slug]/page.tsx"
Cohesion: 0.07
Nodes (48): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+40 more)

### Community 20 - "security.ts"
Cohesion: 0.12
Nodes (19): dynamic, dynamic, GET(), PURPOSES, downsample(), dynamic, maxDuration, AudioContainer (+11 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (19): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, Daypart, daypartNow(), GREETING, HarborHero() (+11 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.15
Nodes (22): lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks(), needsChoice() (+14 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.09
Nodes (35): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+27 more)

### Community 24 - "Browse.tsx"
Cohesion: 0.21
Nodes (15): Browse(), Finding, START, anyHeard(), CALM, inSection(), matches(), Section (+7 more)

### Community 25 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 26 - "PasswordForm.tsx"
Cohesion: 0.15
Nodes (19): audit(), changePasswordAction(), loginAction(), setNameAction(), Eye(), JsFlag(), NameEditor(), PenIcon() (+11 more)

### Community 27 - "react"
Cohesion: 0.08
Nodes (43): faMoney(), Sheet(), Toast, useToast(), fresh(), newOption(), Shelves(), remove() (+35 more)

### Community 28 - "[locale]/menu/page.tsx"
Cohesion: 0.18
Nodes (14): generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL, revalidate, metadata, metadata (+6 more)

### Community 29 - "GamesApp.tsx"
Cohesion: 0.15
Nodes (15): JoinPage(), metadata, dynamic, GamesPage(), metadata, claim(), Door(), go() (+7 more)

### Community 30 - "site.ts"
Cohesion: 0.14
Nodes (21): GET(), revalidate, GET(), revalidate, robots(), MenuPage(), everything(), globalChange() (+13 more)

### Community 31 - "counter/layout.tsx"
Cohesion: 0.16
Nodes (16): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+8 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.15
Nodes (26): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+18 more)

### Community 33 - "Design language v2 doc"
Cohesion: 0.20
Nodes (9): packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+1 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (20): token(), until(), wait(), ANALYTICS_EVENTS, signGuestToken(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema (+12 more)

### Community 36 - "src/constants.ts"
Cohesion: 0.17
Nodes (13): ALL_SPARKS, THEME_WORDS, ThemeWords, PublicVoice, TapeLike, AnalyticsEventInput, AnalyticsEventName, baseMime() (+5 more)

### Community 37 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.13
Nodes (25): Answers, Final(), Question(), Stage, SurveyRunner(), analyse(), fetchToken(), peaksFromLevels() (+17 more)

### Community 39 - "Voices.ts"
Cohesion: 0.15
Nodes (12): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+4 more)

### Community 40 - "engine/server.ts"
Cohesion: 0.16
Nodes (23): currentSessionId(), storedModes(), cleanModes(), device(), engineConfigured(), ensureEngine(), guestMode(), loadEngine() (+15 more)

### Community 41 - "[locale]/layout.tsx"
Cohesion: 0.12
Nodes (19): AboutPage(), revalidate, generateMetadata(), SiteLayout(), viewport, isLocale(), websiteJsonLd(), OG_IMAGE (+11 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.19
Nodes (16): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+8 more)

### Community 43 - "Tapes.tsx"
Cohesion: 0.13
Nodes (24): formatDayMonth(), RowFace(), PhotoView(), seekVoice, setVoiceSteps(), Stage(), DECK_LIGHT, DECK_WINDOW (+16 more)

### Community 44 - "toFaDigits"
Cohesion: 0.05
Nodes (77): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+69 more)

### Community 45 - "Posts.ts"
Cohesion: 0.14
Nodes (14): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+6 more)

### Community 46 - "payload.config.ts"
Cohesion: 0.12
Nodes (15): AnalyticsEvents, closed, EngineLog, EngineRoom, MEDIA_KEYS, notifyVoiceTask, purgeAnalyticsTask, Media (+7 more)

### Community 47 - "menu/queries.ts"
Cohesion: 0.20
Nodes (9): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), FlavorMap, DietTag, MenuItemVM (+1 more)

### Community 48 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 49 - "Surveys.ts"
Cohesion: 0.14
Nodes (15): href(), formatSlug(), slugField(), JOURNAL_LISTS, revalidateSite(), Authors, group, JournalCategories (+7 more)

### Community 50 - "Booth.tsx"
Cohesion: 0.14
Nodes (17): Booth(), decide(), dropPhoto(), saveWords(), EraseButton(), MOOD_HEX, Pile, pileOf() (+9 more)

### Community 51 - "games/package.json"
Cohesion: 0.13
Nodes (15): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+7 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "counter/page.tsx"
Cohesion: 0.09
Nodes (34): dynamic, LoginPage(), metadata, safeNext(), art(), dayLine(), dynamic, HELLO (+26 more)

### Community 55 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 56 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 57 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, toLatinDigits(), weekday, slugify()

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 60 - "Hall"
Cohesion: 0.27
Nodes (3): clear(), Guest, Hall

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 62 - "next.config.ts"
Cohesion: 0.22
Nodes (7): csp, dirname, httpsSite, nextConfig, securityHeaders, Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), allowedDevOrigins for phone testing on LAN

### Community 63 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 64 - "holds"
Cohesion: 0.14
Nodes (18): SECURE_COOKIES, isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+10 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (13): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), CLAUDE.md (project instructions for Claude), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+5 more)

### Community 67 - "gameToken.ts"
Cohesion: 0.47
Nodes (4): gamesSecret(), GuestClaims, sign(), verifyGuestToken()

### Community 68 - "proxy.ts"
Cohesion: 0.21
Nodes (11): defaultLocale, Locale, localeMeta, locales, sectionOfPath(), guestModeNow(), config, isEngineOwner() (+3 more)

### Community 69 - "engine/sections.ts"
Cohesion: 0.19
Nodes (16): manifest(), bootEngine(), forcedOff(), withCeiling(), CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode (+8 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (25): metadata, RecordPage(), formatDuration(), Cassette(), coil(), CORD_IN, DeskState, LIGHT (+17 more)

### Community 71 - "Architecture doc"
Cohesion: 0.18
Nodes (8): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), SeaweedFS S3 gateway service (:8333), Architecture doc, S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.20
Nodes (9): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+1 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (9): Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA, Shift (+1 more)

### Community 74 - "Logbook.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 75 - "main"
Cohesion: 0.36
Nodes (5): main(), setup.sh script, main(), retry(), update.sh script

### Community 76 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.15
Nodes (8): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "notes.ts"
Cohesion: 0.10
Nodes (33): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+25 more)

### Community 81 - "route.tsx"
Cohesion: 0.15
Nodes (17): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+9 more)

### Community 82 - "MyCard.tsx"
Cohesion: 0.07
Nodes (37): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+29 more)

### Community 83 - "SiteFooter.tsx"
Cohesion: 0.15
Nodes (18): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+10 more)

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

### Community 90 - "Crate.tsx"
Cohesion: 0.22
Nodes (16): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+8 more)

### Community 91 - "demo-voices.ts"
Cohesion: 0.14
Nodes (13): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+5 more)

### Community 93 - "SectionGate"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "faNum"
Cohesion: 0.10
Nodes (30): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), faNum() (+22 more)

### Community 95 - "ItemSheet.tsx"
Cohesion: 0.18
Nodes (17): formatPrice(), signedPrice(), Bean(), Cube(), CupDiagram(), ING, Steam(), TasteMeter() (+9 more)

### Community 97 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 99 - "access.ts"
Cohesion: 0.16
Nodes (15): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+7 more)

### Community 102 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.15
Nodes (17): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+9 more)

### Community 104 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 107 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 108 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 109 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 112 - "MenuHero.tsx"
Cohesion: 0.28
Nodes (5): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote()

### Community 125 - "payload"
Cohesion: 0.09
Nodes (16): Item, MEALS, onRequestError(), G, GamePasses, group, hidden(), MemberCodes (+8 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

### Community 827 - "@playwright/test"
Cohesion: 0.10
Nodes (12): pages, OWNED, codes, tag, adminApi(), BASE, isOn(), KEEPER (+4 more)

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 831 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `keys.ts`, `Gramophone.tsx`, `EngineRoom.tsx`, `surveys/data.ts`, `passes.ts`, `members/server.ts`, `getPayloadClient`, `MenuDesk.tsx`, `jsonld.tsx`, `counter/actions.ts`, `TicketBooth.tsx`, `track`, `counter/me/page.tsx`, `WritingDesk.tsx`, `journal/[slug]/page.tsx`, `security.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `PasswordForm.tsx`, `react`, `[locale]/menu/page.tsx`, `GamesApp.tsx`, `site.ts`, `counter/layout.tsx`, `MenuExperience.tsx`, `VoiceRecorder.tsx`, `engine/server.ts`, `[locale]/layout.tsx`, `trayStore.ts`, `Tapes.tsx`, `toFaDigits`, `Surveys.ts`, `counter/page.tsx`, `(payload)/layout.tsx`, `next.config.ts`, `proxy.ts`, `engine/sections.ts`, `RecordFlow.tsx`, `Logbook.tsx`, `notes.ts`, `route.tsx`, `MyCard.tsx`, `SiteFooter.tsx`, `Crate.tsx`, `SectionGate`, `ItemSheet.tsx`, `web/package.json`, `engine/page.tsx`, `MenuHero.tsx`, `payload`?**
  _High betweenness centrality (0.232) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `keys.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12473118279569892 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Gramophone.tsx`, `EngineRoom.tsx`, `surveys/data.ts`, `getPayloadClient`, `MenuDesk.tsx`, `next`, `counter/actions.ts`, `games.ts`, `TicketBooth.tsx`, `track`, `counter/me/page.tsx`, `WritingDesk.tsx`, `journal/[slug]/page.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `Browse.tsx`, `PasswordForm.tsx`, `GamesApp.tsx`, `counter/layout.tsx`, `MenuExperience.tsx`, `VoiceRecorder.tsx`, `[locale]/layout.tsx`, `trayStore.ts`, `Tapes.tsx`, `toFaDigits`, `menu/queries.ts`, `Booth.tsx`, `counter/page.tsx`, `(payload)/layout.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Insights.tsx`, `notes.ts`, `MyCard.tsx`, `SiteFooter.tsx`, `Crate.tsx`, `faNum`, `ItemSheet.tsx`, `web/package.json`, `engine/page.tsx`, `MenuHero.tsx`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.062342342342342344 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `keys.ts`, `surveys/data.ts`, `passes.ts`, `members/server.ts`, `MenuDesk.tsx`, `next`, `jsonld.tsx`, `counter/actions.ts`, `TicketBooth.tsx`, `counter/me/page.tsx`, `WritingDesk.tsx`, `journal/[slug]/page.tsx`, `security.ts`, `[locale]/page.tsx`, `PasswordForm.tsx`, `react`, `site.ts`, `counter/layout.tsx`, `src/constants.ts`, `engine/server.ts`, `[locale]/layout.tsx`, `toFaDigits`, `menu/queries.ts`, `Booth.tsx`, `counter/page.tsx`, `SignboardRoom.tsx`, `notes.ts`, `Crate.tsx`, `engine/page.tsx`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._