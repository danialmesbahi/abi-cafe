# Graph Report - abi-cafe  (2026-10-13)

## Corpus Check
- 433 files · ~225,485 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 69 file(s) not represented in the graph (top: .css 60, (none) 6, .example 2)

## Summary
- 2634 nodes · 7357 edges · 135 communities (110 shown, 25 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 103 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0d11983c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- keys.ts
- Gramophone.tsx
- EngineRoom.tsx
- src/constants.ts
- security.ts
- members/server.ts
- getPayloadClient
- MenuDesk.tsx
- session.ts
- seo.ts
- counter/actions.ts
- HallView.tsx
- faNum
- Hall.ts
- track
- counter/me/page.tsx
- compilerOptions
- PageLoading
- WritingDesk.tsx
- journal/[slug]/page.tsx
- logout/route.ts
- HarborHero.tsx
- ItemSheet.tsx
- preview-main.mjs
- server-only
- engine.test.ts
- SignIn.tsx
- useToast
- jsonld.tsx
- games.ts
- [locale]/page.tsx
- fonts.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- contracts/src/index.ts
- SurveyRunner.tsx
- scripts
- VoiceRecorder.tsx
- Voices.ts
- engine/server.ts
- [locale]/layout.tsx
- react
- Tapes.tsx
- home/data.ts
- Posts.ts
- payload.config.ts
- menu/queries.ts
- seed.ts
- Surveys.ts
- Booth.tsx
- games/package.json
- contracts/package.json
- compilerOptions
- next
- devDependencies
- Morning daily job (archive board, expire sold-out, roll up stats)
- persian.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- dependencies
- Hall
- (payload)/layout.tsx
- next.config.ts
- passes.ts
- Users.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- games/src/index.ts
- toFaDigits
- state.ts
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- Logbook.tsx
- main
- surveys-and-seo.test.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- TasksRoom.tsx
- route.tsx
- MyCard.tsx
- SiteFooter.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- اتاق‌ها (staff rooms, one per door)
- SailNav.tsx
- setup-password.sh
- tokens/package.json
- Crate.tsx
- demo-voices.ts
- backup.sh
- engine/sections.ts
- TodayBoard.tsx
- members/me/route.ts
- web/package.json
- cdn-mode.sh
- payload
- counter/layout.tsx
- Notebook.tsx
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- persianText.ts
- tokens/src/index.ts
- DoozTable.tsx
- avatarSrc
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- boot.ts
- @payloadcms/db-postgres
- MenuHero.tsx
- SurveyResults.tsx
- Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)
- manifest.webmanifest/route.ts
- serverErrors.ts
- SiteHeader.tsx
- engine-setup.sh
- InstallApp.tsx
- members/collections.ts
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
- `Three-stamp login sheet (phone, code, name/face)` --conceptually_related_to--> `normalizeMobile()`  [INFERRED]
  docs/profiles-plan-fa.md → packages/contracts/src/members.ts
- `Privacy and consent (masked phone, audit-log, account delete)` --conceptually_related_to--> `maskMobile()`  [INFERRED]
  docs/profiles-plan-fa.md → packages/contracts/src/members.ts
- `CLAUDE.md (project instructions for Claude)` --references--> `actor()`  [EXTRACTED]
  CLAUDE.md → apps/web/src/modules/counter/rooms/server.ts
- `Access always checked on the server, not by hiding buttons` --references--> `actor()`  [INFERRED]
  docs/phase2-design-fa.md → apps/web/src/modules/counter/rooms/server.ts
- `Adding future modules (store, artists, events, membership)` --semantically_similar_to--> `Adding a staff area: key -> door -> room -> collection access`  [INFERRED] [semantically similar]
  docs/architecture.md → CLAUDE.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Shared hot-spot files requiring coordination** — apps_web_src_payload_config, apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_proxy, apps_web_next_config, docs_architecture_packages_tokens [EXTRACTED 1.00]
- **Blue Card login flow** — docs_profiles_plan_fa_three_stamp_login, docs_profiles_plan_fa_public_member_routes, docs_profiles_plan_fa_otp_requests, docs_profiles_plan_fa_member_sessions, docs_profiles_plan_fa_sms_otp_service [EXTRACTED 1.00]
- **Adding a staff area: key, door, room, actor guard** — apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_modules_counter_rooms_server_actor, claude_adding_area_procedure, docs_architecture_adding_future_modules, docs_phase2_design_fa_access_keys [INFERRED 0.85]
- **Today-only state that expires by Tehran date** — docs_phase2_design_fa_today_expiry_principle, docs_phase2_design_fa_menuitems_soldout, docs_phase2_design_fa_todayboard, docs_staff_guide_fa_chalkboard_room, apps_web_src_lib_tehran [INFERRED 0.85]

## Communities (135 total, 25 thin omitted)

### Community 0 - "keys.ts"
Cohesion: 0.10
Nodes (28): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, tehranDate(), PersonVM (+20 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "EngineRoom.tsx"
Cohesion: 0.15
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

### Community 3 - "src/constants.ts"
Cohesion: 0.12
Nodes (24): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+16 more)

### Community 4 - "security.ts"
Cohesion: 0.13
Nodes (36): POST(), dynamic, MISSES, POST(), dynamic, POST(), POST(), dynamic (+28 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (34): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+26 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.11
Nodes (49): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, getStoryBody() (+41 more)

### Community 7 - "MenuDesk.tsx"
Cohesion: 0.10
Nodes (29): Desk, DeskCategory, DeskItem, ING, INK_HEX, ItemEditor(), remove(), save() (+21 more)

### Community 8 - "session.ts"
Cohesion: 0.08
Nodes (44): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+36 more)

### Community 9 - "seo.ts"
Cohesion: 0.15
Nodes (27): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+19 more)

### Community 10 - "counter/actions.ts"
Cohesion: 0.11
Nodes (42): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+34 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.13
Nodes (21): Invite, GuestPass, GameGlyph(), clock, CLOSED, Countdown(), dayKey, HallView() (+13 more)

### Community 12 - "faNum"
Cohesion: 0.11
Nodes (33): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+25 more)

### Community 13 - "Hall.ts"
Cohesion: 0.12
Nodes (17): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+9 more)

### Community 14 - "track"
Cohesion: 0.20
Nodes (12): metadata, NotFound(), flush(), optedOut(), queue, sessionId(), track(), TrackNotFound() (+4 more)

### Community 15 - "counter/me/page.tsx"
Cohesion: 0.14
Nodes (18): dynamic, MePage(), metadata, GLYPH, INK_HEX, INK_LIGHT, ExitIcon(), Leave() (+10 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (29): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+21 more)

### Community 19 - "journal/[slug]/page.tsx"
Cohesion: 0.16
Nodes (17): ArticlePage(), authorLd(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), MediaLike, formatDate(), ArticleBar() (+9 more)

### Community 20 - "logout/route.ts"
Cohesion: 0.20
Nodes (9): dynamic, POST(), dynamic, GET(), PURPOSES, b64(), issueFormToken(), sign() (+1 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.23
Nodes (10): Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key(), MenuKey() (+2 more)

### Community 22 - "ItemSheet.tsx"
Cohesion: 0.17
Nodes (22): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+14 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.09
Nodes (35): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+27 more)

### Community 24 - "server-only"
Cohesion: 0.14
Nodes (26): dynamic, metadata, TodayRoom(), asMedia(), ORIGIN, relativeUrl(), tehranDayLine(), Sheet (+18 more)

### Community 25 - "engine.test.ts"
Cohesion: 0.18
Nodes (8): DEFAULT_MODES, base32(), totpAt(), RFC-6238, RFC-6238, qrcode, bytes, require

### Community 26 - "SignIn.tsx"
Cohesion: 0.18
Nodes (12): LoginResult, Eye(), JsFlag(), LockIcon(), NewLockIcon(), NightField(), PasswordInput(), PersonIcon() (+4 more)

### Community 27 - "useToast"
Cohesion: 0.08
Nodes (42): PasswordResult, NameEditor(), PenIcon(), Field, faMoney(), Sheet(), Toast, useToast() (+34 more)

### Community 28 - "jsonld.tsx"
Cohesion: 0.10
Nodes (23): robots(), AboutPage(), revalidate, metadata, revalidate, VoicesPage(), everything(), globalChange() (+15 more)

### Community 29 - "games.ts"
Cohesion: 0.12
Nodes (20): JoinPage(), metadata, dynamic, GamesPage(), metadata, claim(), Door(), go() (+12 more)

### Community 30 - "[locale]/page.tsx"
Cohesion: 0.10
Nodes (24): GET(), revalidate, GET(), revalidate, MenuPage(), generateMetadata(), HomePage(), revalidate (+16 more)

### Community 31 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.16
Nodes (25): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+17 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.29
Nodes (8): CLAUDE.md (project instructions for Claude), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns, Instant receipt with «برگردون» (undo) after every room action

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (18): deviceOf(), dynamic, VOICE_LIMITS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, guestNameSchema (+10 more)

### Community 36 - "SurveyRunner.tsx"
Cohesion: 0.13
Nodes (20): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSource() (+12 more)

### Community 37 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.21
Nodes (16): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+8 more)

### Community 39 - "Voices.ts"
Cohesion: 0.13
Nodes (16): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, MOOD_INK, MOOD_ORDER (+8 more)

### Community 40 - "engine/server.ts"
Cohesion: 0.33
Nodes (13): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+5 more)

### Community 41 - "[locale]/layout.tsx"
Cohesion: 0.18
Nodes (12): generateMetadata(), SiteLayout(), viewport, defaultLocale, isLocale(), Locale, localeMeta, locales (+4 more)

### Community 42 - "react"
Cohesion: 0.14
Nodes (17): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+9 more)

### Community 43 - "Tapes.tsx"
Cohesion: 0.10
Nodes (40): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+32 more)

### Community 44 - "home/data.ts"
Cohesion: 0.06
Nodes (62): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+54 more)

### Community 45 - "Posts.ts"
Cohesion: 0.18
Nodes (11): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+3 more)

### Community 46 - "payload.config.ts"
Cohesion: 0.09
Nodes (22): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+14 more)

### Community 47 - "menu/queries.ts"
Cohesion: 0.14
Nodes (13): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), FlavorMap, SeasonPick, DietTag (+5 more)

### Community 48 - "seed.ts"
Cohesion: 0.13
Nodes (21): OFF_MENU, ctx(), main(), brand(), ctx(), dirname, Doc, ensureBucket() (+13 more)

### Community 49 - "Surveys.ts"
Cohesion: 0.14
Nodes (14): href(), formatSlug(), slugField(), JOURNAL_LISTS, revalidateSite(), MenuCategories, HOUR_RE, SLEEVE_TONES (+6 more)

### Community 50 - "Booth.tsx"
Cohesion: 0.16
Nodes (18): decideVoiceAction(), dropVoicePhotoAction(), voiceWordsAction(), Booth(), decide(), dropPhoto(), saveWords(), EraseButton() (+10 more)

### Community 51 - "games/package.json"
Cohesion: 0.07
Nodes (27): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+19 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "next"
Cohesion: 0.10
Nodes (37): dynamic, LoginPage(), metadata, safeNext(), art(), dayLine(), dynamic, HELLO (+29 more)

### Community 55 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 56 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 57 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, toLatinDigits(), weekday, slugify()

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 60 - "Hall"
Cohesion: 0.22
Nodes (4): clear(), Guest, Hall, isReadyGame()

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 62 - "next.config.ts"
Cohesion: 0.29
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 63 - "passes.ts"
Cohesion: 0.18
Nodes (17): dynamic, POST(), dynamic, GET(), cleanFa(), Claim, claimPass(), currentPass() (+9 more)

### Community 64 - "Users.ts"
Cohesion: 0.24
Nodes (9): audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL, Users (+1 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+7 more)

### Community 67 - "games/src/index.ts"
Cohesion: 0.17
Nodes (12): port, server, token(), until(), wait(), gamesSecret(), sign(), signGuestToken() (+4 more)

### Community 68 - "toFaDigits"
Cohesion: 0.25
Nodes (16): toFaDigits(), beans(), ItemCard(), Card(), houseCardClass, seasonCardClass, SeasonDress(), SeasonFeature() (+8 more)

### Community 69 - "state.ts"
Cohesion: 0.18
Nodes (16): CounterMode, GuestMode, Modes, Section, sectionOfPath(), ensureEngine(), guestMode(), counterModeNow() (+8 more)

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
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "Logbook.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 75 - "main"
Cohesion: 0.33
Nodes (6): main(), setup.sh script, main(), retry(), update.sh script, warm()

### Community 76 - "surveys-and-seo.test.ts"
Cohesion: 0.15
Nodes (12): cafeJsonLd(), Embed(), parseEmbed(), Provider, BlockNode, converters(), FigureFields, GalleryFields (+4 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.15
Nodes (8): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "TasksRoom.tsx"
Cohesion: 0.11
Nodes (28): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+20 more)

### Community 81 - "route.tsx"
Cohesion: 0.11
Nodes (28): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+20 more)

### Community 82 - "MyCard.tsx"
Cohesion: 0.09
Nodes (24): CardFace(), ERRORS, Profile(), pick(), SignIn(), send(), verify(), since() (+16 more)

### Community 83 - "SiteFooter.tsx"
Cohesion: 0.23
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 86 - "SailNav.tsx"
Cohesion: 0.21
Nodes (10): useSitePath(), AnalyticsTracker(), setSource(), NAV, NavKey, Move, MOVES, SailNav() (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "Crate.tsx"
Cohesion: 0.21
Nodes (14): reorderRecordsAction(), AddSheet(), Crate(), move(), RecordSheet(), toneOf(), TONES, Turntable() (+6 more)

### Community 91 - "demo-voices.ts"
Cohesion: 0.12
Nodes (14): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+6 more)

### Community 93 - "engine/sections.ts"
Cohesion: 0.14
Nodes (14): manifest(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout() (+6 more)

### Community 94 - "TodayBoard.tsx"
Cohesion: 0.10
Nodes (31): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), setAnnouncementAction() (+23 more)

### Community 95 - "members/me/route.ts"
Cohesion: 0.26
Nodes (11): DELETE(), dynamic, GET(), dynamic, MePage(), metadata, MyCard(), currentMember() (+3 more)

### Community 97 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 99 - "payload"
Cohesion: 0.12
Nodes (23): guardFields(), allow(), allowField(), holdsWorking(), isStaff(), nobody(), publishedOrStaff(), staffField() (+15 more)

### Community 100 - "counter/layout.tsx"
Cohesion: 0.26
Nodes (8): CounterLayout(), metadata, viewport, AppFeel(), isWords(), KeyMagnet(), busy(), ServiceWorker()

### Community 101 - "Notebook.tsx"
Cohesion: 0.25
Nodes (9): blankQ(), Builder(), dayOf(), MOOD_HEX, Notebook(), setStatus(), pct(), STATUS (+1 more)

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

### Community 107 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 108 - "avatarSrc"
Cohesion: 0.27
Nodes (8): avatarOf(), announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), avatarSrc(), MEMBER_HINT_COOKIE

### Community 109 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 110 - "boot.ts"
Cohesion: 0.40
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 112 - "MenuHero.tsx"
Cohesion: 0.28
Nodes (5): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote()

### Community 113 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 114 - "Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)"
Cohesion: 0.29
Nodes (3): packages/tokens (colour/type/space/motion tokens), SiteSettings hoursExceptions (closures, special hours), سر در (café settings room: hours on brass plate, address, map)

### Community 125 - "members/collections.ts"
Cohesion: 0.18
Nodes (9): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+1 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

### Community 827 - "@playwright/test"
Cohesion: 0.06
Nodes (24): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+16 more)

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 831 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **25 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `keys.ts`, `Gramophone.tsx`, `EngineRoom.tsx`, `security.ts`, `members/server.ts`, `getPayloadClient`, `MenuDesk.tsx`, `session.ts`, `seo.ts`, `counter/actions.ts`, `faNum`, `track`, `counter/me/page.tsx`, `WritingDesk.tsx`, `journal/[slug]/page.tsx`, `HarborHero.tsx`, `ItemSheet.tsx`, `server-only`, `useToast`, `jsonld.tsx`, `games.ts`, `[locale]/page.tsx`, `fonts.ts`, `MenuExperience.tsx`, `SurveyRunner.tsx`, `VoiceRecorder.tsx`, `engine/server.ts`, `[locale]/layout.tsx`, `react`, `Tapes.tsx`, `home/data.ts`, `menu/queries.ts`, `Surveys.ts`, `(payload)/layout.tsx`, `next.config.ts`, `passes.ts`, `toFaDigits`, `state.ts`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Logbook.tsx`, `TasksRoom.tsx`, `route.tsx`, `MyCard.tsx`, `SiteFooter.tsx`, `SailNav.tsx`, `Crate.tsx`, `engine/sections.ts`, `members/me/route.ts`, `web/package.json`, `counter/layout.tsx`, `Notebook.tsx`, `engine/page.tsx`, `avatarSrc`, `MenuHero.tsx`, `serverErrors.ts`?**
  _High betweenness centrality (0.231) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `keys.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09957325746799431 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Gramophone.tsx`, `EngineRoom.tsx`, `getPayloadClient`, `MenuDesk.tsx`, `session.ts`, `counter/actions.ts`, `HallView.tsx`, `faNum`, `track`, `counter/me/page.tsx`, `WritingDesk.tsx`, `journal/[slug]/page.tsx`, `HarborHero.tsx`, `ItemSheet.tsx`, `SignIn.tsx`, `useToast`, `games.ts`, `[locale]/page.tsx`, `MenuExperience.tsx`, `SurveyRunner.tsx`, `VoiceRecorder.tsx`, `[locale]/layout.tsx`, `Tapes.tsx`, `home/data.ts`, `menu/queries.ts`, `Booth.tsx`, `next`, `(payload)/layout.tsx`, `toFaDigits`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `surveys-and-seo.test.ts`, `Insights.tsx`, `TasksRoom.tsx`, `route.tsx`, `MyCard.tsx`, `SiteFooter.tsx`, `SailNav.tsx`, `Crate.tsx`, `TodayBoard.tsx`, `web/package.json`, `counter/layout.tsx`, `Notebook.tsx`, `engine/page.tsx`, `DoozTable.tsx`, `avatarSrc`, `MenuHero.tsx`, `SurveyResults.tsx`, `SiteHeader.tsx`, `InstallApp.tsx`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08583959899749373 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `keys.ts`, `src/constants.ts`, `security.ts`, `members/server.ts`, `session.ts`, `seo.ts`, `counter/actions.ts`, `faNum`, `counter/me/page.tsx`, `journal/[slug]/page.tsx`, `logout/route.ts`, `server-only`, `useToast`, `jsonld.tsx`, `[locale]/page.tsx`, `contracts/src/index.ts`, `SurveyRunner.tsx`, `engine/server.ts`, `Tapes.tsx`, `home/data.ts`, `menu/queries.ts`, `Booth.tsx`, `next`, `passes.ts`, `SignboardRoom.tsx`, `TasksRoom.tsx`, `route.tsx`, `Crate.tsx`, `TodayBoard.tsx`, `members/me/route.ts`, `engine/page.tsx`, `boot.ts`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._