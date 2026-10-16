# Graph Report - Abi Cafe  (2026-10-16)

## Corpus Check
- 461 files · ~244,143 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2804 nodes · 7038 edges · 171 communities (148 shown, 23 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 106 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8ea81762`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- notes.ts
- Gramophone.tsx
- engine/sections.ts
- security.ts
- [locale]/menu/page.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SiteFooter.tsx
- og
- dependencies
- HallView.tsx
- TicketBooth.tsx
- player.ts
- PhoneCorner.tsx
- payload.config.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- PasswordForm.tsx
- [locale]/page.tsx
- ItemSheet.tsx
- preview-main.mjs
- games/package.json
- faNum
- menu/queries.ts
- ItemRow.tsx
- track
- MenuDesk.tsx
- Users.ts
- counter/actions.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- src/constants.ts
- persian.ts
- Crate.tsx
- VoiceRecorder.tsx
- holds
- seed.ts
- passes.ts
- trayStore.ts
- route.tsx
- toFaDigits
- Hall.ts
- SurveyRunner.tsx
- Booth.tsx
- demo-voices.ts
- surveys/queries.ts
- session.ts
- Browse.tsx
- contracts/package.json
- compilerOptions
- EngineRoom.tsx
- devDependencies
- tasks/actions.ts
- ItemCard.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- gameToken.ts
- (payload)/layout.tsx
- Dooz.ts
- games.ts
- surveys/data.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- Logbook.tsx
- engine/server.ts
- pwa.ts
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- Surveys.ts
- update.sh
- revalidate.ts
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- matchScore
- next.config.ts
- qr.ts
- Posts.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- contracts/src/index.ts
- surveys-and-seo.test.ts
- setup-password.sh
- tokens/package.json
- Morning daily job (archive board, expire sold-out, roll up stats)
- helpers.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- keys.ts
- llms.ts
- web/package.json
- Tapes.tsx
- Notebook.tsx
- counter/page.tsx
- shot.mjs
- Blue Card guest profile (کارت آبی)
- engine/page.tsx
- persianText.ts
- pre-commit
- PricesRoom.tsx
- [locale]/games/page.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- proxy.ts
- migrations/index.ts
- DoozTable.tsx
- ModerationPanel.tsx
- اتاق‌ها (staff rooms, one per door)
- install.sh
- engine.spec.ts
- [locale]/layout.tsx
- site.ts
- serverErrors.ts
- counter/layout.tsx
- MenuItems.ts
- MenuHero.tsx
- import-music.ts
- install-git-hooks.sh
- ref_vitest
- tokens/src/index.ts
- cdn-mode.sh
- engine-setup.sh
- [...slug]/route.ts
- token/route.ts
- access.ts
- footerPages.ts
- demo-meals.ts
- @abi/tokens
- AGENTS.md
- @colyseus/sdk
- cross-env
- payload
- @payloadcms/db-postgres
- @payloadcms/richtext-lexical
- @payloadcms/storage-s3
- @payloadcms/ui
- off-menu-to-menu.ts
- react
- zod
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 155 edges
2. `toFaDigits()` - 89 edges
3. `actor()` - 57 edges
4. `say()` - 52 edges
5. `faNum()` - 42 edges
6. `holds()` - 38 edges
7. `logRoom()` - 36 edges
8. `requireStaff()` - 36 edges
9. `useToast()` - 31 edges
10. `track()` - 30 edges

## Surprising Connections (you probably didn't know these)
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Room actions re-check keys server-side and write via Local API with overrideAccess:false`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → docs/architecture.md

## Import Cycles
- None detected.

## Communities (171 total, 23 thin omitted)

### Community 0 - "notes.ts"
Cohesion: 0.14
Nodes (18): dynamic, metadata, TasksPage(), Avatar(), apps_web_src_modules_counter_rooms_tasks_tasks_module, Kind, ForMeItem, getTasksBoard() (+10 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.11
Nodes (28): ARM, breathes(), Crate, Gramophone(), HORN, apps_web_src_modules_music_components_gramophone_module, PLATTER, reduced() (+20 more)

### Community 2 - "engine/sections.ts"
Cohesion: 0.14
Nodes (20): manifest(), lockAction(), SwitchResult, COUNTER_MODES, CounterMode, GUEST_MODES, GuestMode, Modes (+12 more)

### Community 3 - "security.ts"
Cohesion: 0.13
Nodes (39): dynamic, MISSES, POST(), dynamic, POST(), DELETE(), dynamic, GET() (+31 more)

### Community 4 - "[locale]/menu/page.tsx"
Cohesion: 0.14
Nodes (17): generateMetadata(), generateMetadata(), MEAL_LABEL, MenuPage(), revalidate, metadata, clip(), OpenGraph (+9 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (34): dynamic, POST(), dynamic, MePage(), metadata, codeHashOf(), CodeResult, CONSENT_VERSION (+26 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.13
Nodes (46): getPayloadClient, saveWindowAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction(), first() (+38 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (36): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+28 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.08
Nodes (31): defaultLocale, useSitePath(), AnalyticsTracker(), setSource(), apps_web_src_modules_site_components_chrome_module, apps_web_src_modules_site_components_footer_module, clockFa(), DAY_FA (+23 more)

### Community 9 - "og"
Cohesion: 0.17
Nodes (25): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+17 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.12
Nodes (21): Invite, apps_web_src_modules_games_components_games_module, GuestPass, clock, CLOSED, dayKey, HallView(), PickGame() (+13 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.10
Nodes (29): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+21 more)

### Community 13 - "player.ts"
Cohesion: 0.16
Nodes (21): MiniPlayer(), AudioKind, el(), getAnalyser(), idle(), initial, listeners, nextTrack() (+13 more)

### Community 14 - "PhoneCorner.tsx"
Cohesion: 0.10
Nodes (25): formatDayMonth(), formatDuration(), RowFace(), Cassette(), apps_web_src_modules_voices_components_cassette_module, apps_web_src_modules_voices_components_listen_module, CORD_DOWN, CORD_FROM (+17 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.07
Nodes (29): closed, EngineLog, EngineRoom, GamePasses, notifyVoiceTask, purgeAnalyticsTask, group, hidden() (+21 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (34): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+26 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.06
Nodes (38): apps_web_src_modules_members_components_card_module, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS (+30 more)

### Community 20 - "PasswordForm.tsx"
Cohesion: 0.12
Nodes (19): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, apps_web_src_modules_counter_components_counter_module, Eye() (+11 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.14
Nodes (19): apps_web_src_app_site_locale_home_module, generateMetadata(), HomePage(), revalidate, apps_web_src_modules_site_components_harbor_module, HarborHero(), HERO_ART, apps_web_src_modules_site_components_spotlight_module (+11 more)

### Community 22 - "ItemSheet.tsx"
Cohesion: 0.18
Nodes (10): apps_web_src_modules_menu_components_choicepop_module, CupDiagram(), ING, Steam(), TasteMeter(), TAG_LABEL, apps_web_src_modules_menu_components_menu_module, artStamps (+2 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (29): ref_node_child_process, ref_node_os, ref_node_url, acquireLock(), alive(), die(), force, gamesLog (+21 more)

### Community 24 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 25 - "faNum"
Cohesion: 0.12
Nodes (19): faNum(), CategoriesSheet(), LayerDesigner(), Slider(), Board, BoardItem, apps_web_src_modules_counter_rooms_today_today_module, AnnounceSheet() (+11 more)

### Community 26 - "menu/queries.ts"
Cohesion: 0.15
Nodes (20): ChoiceGroupVM, apps_web_src_modules_menu_components_picks_module, Menu, DietTag, Emblem, EMBLEM_ART, Ingredient, Ink (+12 more)

### Community 27 - "ItemRow.tsx"
Cohesion: 0.20
Nodes (21): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+13 more)

### Community 28 - "track"
Cohesion: 0.22
Nodes (10): metadata, flush(), optedOut(), queue, sessionId(), track(), ErrorWatch(), TrackNotFound() (+2 more)

### Community 29 - "MenuDesk.tsx"
Cohesion: 0.08
Nodes (32): faMoney(), Desk, DeskCategory, DeskItem, DeskShelf, apps_web_src_modules_counter_rooms_menu_ledger_module, blank(), ING (+24 more)

### Community 30 - "Users.ts"
Cohesion: 0.24
Nodes (9): audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL, Users (+1 more)

### Community 31 - "counter/actions.ts"
Cohesion: 0.12
Nodes (30): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+22 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.16
Nodes (21): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), useFreshMenu() (+13 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (17): CLAUDE.md (project instructions for Claude), Never invent café facts (prices, address, hours), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+9 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "src/constants.ts"
Cohesion: 0.10
Nodes (21): AnalyticsEvents, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, MOOD_INK (+13 more)

### Community 36 - "persian.ts"
Cohesion: 0.16
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, clamp(), Filter, FlavorMap() (+2 more)

### Community 37 - "Crate.tsx"
Cohesion: 0.13
Nodes (20): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), AddSheet(), Crate(), move() (+12 more)

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.23
Nodes (16): analyse(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), apps_web_src_modules_voices_components_recorder_module, RotaryDial() (+8 more)

### Community 39 - "holds"
Cohesion: 0.12
Nodes (29): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), MePage(), badgesAction(), BadgeContext, Badges, FrameGate(), useBadges(), Now (+21 more)

### Community 40 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 41 - "passes.ts"
Cohesion: 0.17
Nodes (18): dynamic, POST(), dynamic, GET(), cleanFa(), Claim, claimPass(), currentPass() (+10 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (20): DieCard(), closeIcon, useFold(), apps_web_src_modules_menu_components_popups_module, Tray(), addToTray(), clearTray(), empty (+12 more)

### Community 43 - "route.tsx"
Cohesion: 0.13
Nodes (23): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+15 more)

### Community 44 - "toFaDigits"
Cohesion: 0.06
Nodes (70): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+62 more)

### Community 45 - "Hall.ts"
Cohesion: 0.17
Nodes (8): clear(), Guest, GuestT, Hall, HallState, GAMES, isReadyGame(), GuestClaims

### Community 46 - "SurveyRunner.tsx"
Cohesion: 0.18
Nodes (16): getSource(), FirstAsk(), HomeAsk(), apps_web_src_modules_surveys_components_survey_module, Answers, Question(), Stage, SurveyRunner() (+8 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.10
Nodes (29): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), day, Detail(), EraseButton() (+21 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.16
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+4 more)

### Community 49 - "surveys/queries.ts"
Cohesion: 0.18
Nodes (14): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+6 more)

### Community 50 - "session.ts"
Cohesion: 0.06
Nodes (55): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+47 more)

### Community 51 - "Browse.tsx"
Cohesion: 0.17
Nodes (20): Browse(), Finding, apps_web_src_modules_voices_components_browse_module, START, playCounts(), PublicVoice, anyHeard(), CALM (+12 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+9 more)

### Community 54 - "EngineRoom.tsx"
Cohesion: 0.18
Nodes (14): setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf(), modeOf() (+6 more)

### Community 55 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 56 - "tasks/actions.ts"
Cohesion: 0.15
Nodes (19): Body(), ForYou(), mark(), apps_web_src_modules_counter_components_foryou_module, createNoteAction(), fresh(), mark(), markNoteAction() (+11 more)

### Community 57 - "ItemCard.tsx"
Cohesion: 0.17
Nodes (18): beans(), apps_web_src_modules_menu_components_season_module, Card(), houseCardClass, seasonCardClass, SeasonDress(), SeasonFeature(), SeasonLeft() (+10 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+9 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "gameToken.ts"
Cohesion: 0.18
Nodes (11): port, server, token(), until(), wait(), gamesSecret(), sign(), signGuestToken() (+3 more)

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.15
Nodes (6): apps_web_src_app_payload_admin_importmap, apps_web_src_app_payload_admin_importmap_importmap, Args, Args, apps_web_src_app_payload_custom, Args

### Community 62 - "Dooz.ts"
Cohesion: 0.15
Nodes (12): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+4 more)

### Community 63 - "games.ts"
Cohesion: 0.18
Nodes (14): claim(), Door(), go(), ERRORS, Naming(), avatarOf(), AVATARS, AvatarSlug (+6 more)

### Community 64 - "surveys/data.ts"
Cohesion: 0.15
Nodes (19): getNotebook(), NoteSurvey, toDraft(), Bar(), fa(), MOOD_FA, SurveyResults(), aggregateSurvey() (+11 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "کار تیمی (Team workflow guide)"
Cohesion: 0.17
Nodes (15): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod) (+7 more)

### Community 67 - "Logbook.tsx"
Cohesion: 0.24
Nodes (11): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), apps_web_src_modules_counter_rooms_reports_logbook_module, smooth() (+3 more)

### Community 68 - "engine/server.ts"
Cohesion: 0.12
Nodes (30): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, device(), engineConfigured() (+22 more)

### Community 69 - "pwa.ts"
Cohesion: 0.21
Nodes (12): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+4 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (28): metadata, apps_web_src_app_site_locale_voices_record_record_module, apps_web_src_modules_voices_components_desk_module, coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+20 more)

### Community 71 - "Architecture doc"
Cohesion: 0.14
Nodes (16): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, i18n / RTL (Persian default locale, clean URLs, logical properties), Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, S3-compatible object storage for images/audio (access-checked voice file route) (+8 more)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.32
Nodes (11): saveSignboardAction(), Signboard, apps_web_src_modules_counter_rooms_settings_signboard_module, fa(), SignboardRoom(), save(), weekLines(), Day (+3 more)

### Community 74 - "Surveys.ts"
Cohesion: 0.11
Nodes (18): formatSlug(), slugField(), normalizeFa(), toLatinDigits(), slugify(), Authors, group, JournalCategories (+10 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "revalidate.ts"
Cohesion: 0.14
Nodes (24): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+16 more)

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.18
Nodes (6): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), Haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 83 - "Posts.ts"
Cohesion: 0.15
Nodes (13): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+5 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (23): deviceOf(), dynamic, POST(), dynamic, LIMIT_SCALE, SECURE_COOKIES, QuestionShape, analyticsBatchSchema (+15 more)

### Community 86 - "surveys-and-seo.test.ts"
Cohesion: 0.16
Nodes (12): apps_web_src_modules_content_components_article_module, Embed(), parseEmbed(), Provider, BlockNode, FigureFields, GalleryFields, QAFields (+4 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (9): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement) (+1 more)

### Community 91 - "helpers.ts"
Cohesion: 0.20
Nodes (4): pages, adminApi(), isOn(), setSeason()

### Community 93 - "SectionGate.tsx"
Cohesion: 0.15
Nodes (3): apps_web_src_modules_engine_components_repair_module, SectionGate(), guestMode()

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "keys.ts"
Cohesion: 0.09
Nodes (33): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, KeyBoard(), label() (+25 more)

### Community 96 - "llms.ts"
Cohesion: 0.24
Nodes (9): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+1 more)

### Community 97 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 98 - "Tapes.tsx"
Cohesion: 0.29
Nodes (13): PhoneCorner(), seekVoice, setVoiceSteps(), toggleVoice(), usePlayer(), apps_web_src_modules_voices_components_stage_module, Stage(), copyText() (+5 more)

### Community 99 - "Notebook.tsx"
Cohesion: 0.19
Nodes (12): DraftQuestion, QType, blankQ(), Builder(), dayOf(), apps_web_src_modules_counter_rooms_surveys_notebook_module, Notebook(), setStatus() (+4 more)

### Community 100 - "counter/page.tsx"
Cohesion: 0.12
Nodes (19): dynamic, metadata, art(), dayLine(), dynamic, HELLO, hourNow(), LINE (+11 more)

### Community 102 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.18
Nodes (11): Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), Path B: invite only where it pays off, /me «کارت من» page, member-sessions (abi_member cookie, 180 days), members collection (phoneKey HMAC, phoneSealed AES-GCM), otp-requests (2 min expiry, 5 tries, rate limits), Privacy and consent (masked phone, audit-log, account delete) (+3 more)

### Community 103 - "engine/page.tsx"
Cohesion: 0.14
Nodes (19): dynamic, EnginePage(), metadata, unlockAction(), apps_web_src_modules_engine_components_engine_module, EngineDoor(), apps_web_src_modules_engine_components_watch_module, fa() (+11 more)

### Community 104 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 106 - "pre-commit"
Cohesion: 0.50
Nodes (3): pre-commit script, GRAPHIFY_MAX_WORKERS, PYTHONHASHSEED

### Community 107 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (33): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), apps_web_src_modules_counter_rooms_prices_ledger_module (+25 more)

### Community 108 - "[locale]/games/page.tsx"
Cohesion: 0.26
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 109 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 110 - "proxy.ts"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 112 - "DoozTable.tsx"
Cohesion: 0.21
Nodes (9): apps_web_src_modules_games_components_dooz_module, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+1 more)

### Community 114 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.15
Nodes (13): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+5 more)

### Community 117 - "engine.spec.ts"
Cohesion: 0.13
Nodes (7): OWNED, codes, phone(), tag, BASE, KEEPER, ROOMS

### Community 122 - "[locale]/layout.tsx"
Cohesion: 0.20
Nodes (13): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), OG_IMAGE, getPriceRange (+5 more)

### Community 123 - "site.ts"
Cohesion: 0.14
Nodes (18): robots(), apps_web_src_app_site_locale_about_about_module, AboutPage(), revalidate, metadata, revalidate, VoicesPage(), apps_web_src_app_site_locale_voices_voices_module (+10 more)

### Community 126 - "counter/layout.tsx"
Cohesion: 0.13
Nodes (16): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+8 more)

### Community 127 - "MenuItems.ts"
Cohesion: 0.22
Nodes (7): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), INGREDIENTS, ITEM_STATUS

### Community 128 - "MenuHero.tsx"
Cohesion: 0.25
Nodes (7): Daypart, LAYERS, MenuHero(), apps_web_src_modules_menu_components_menuhero_module, TABLE_CUP, ChalkNote(), apps_web_src_modules_site_components_chalknote_module

### Community 130 - "import-music.ts"
Cohesion: 0.39
Nodes (6): ctx(), dirname, run(), sleeveImage(), MUSIC, ref_fs

### Community 132 - "ref_vitest"
Cohesion: 0.29
Nodes (5): getMenu, fakeReq(), revalidateSite, runAfterChange(), ref_vitest

### Community 133 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 137 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 138 - "token/route.ts"
Cohesion: 0.40
Nodes (5): dynamic, GET(), PURPOSES, b64(), issueFormToken()

### Community 139 - "access.ts"
Cohesion: 0.12
Nodes (19): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), isStaff(), MEDIA_KEYS, nobody() (+11 more)

### Community 140 - "footerPages.ts"
Cohesion: 0.53
Nodes (4): FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized()

### Community 159 - "off-menu-to-menu.ts"
Cohesion: 0.60
Nodes (3): OFF_MENU, ctx(), main()

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **673 isolated node(s):** `name`, `version`, `private`, `type`, `description` (+668 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `notes.ts`, `security.ts`, `[locale]/menu/page.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `og`, `TicketBooth.tsx`, `WritingDesk.tsx`, `[locale]/page.tsx`, `menu/queries.ts`, `counter/actions.ts`, `Crate.tsx`, `holds`, `passes.ts`, `route.tsx`, `toFaDigits`, `Booth.tsx`, `surveys/queries.ts`, `session.ts`, `Browse.tsx`, `tasks/actions.ts`, `surveys/data.ts`, `engine/server.ts`, `SignboardRoom.tsx`, `contracts/src/index.ts`, `keys.ts`, `llms.ts`, `engine/page.tsx`, `PricesRoom.tsx`, `[locale]/layout.tsx`, `site.ts`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `Gramophone.tsx`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `og`, `TicketBooth.tsx`, `PhoneCorner.tsx`, `MyCard.tsx`, `ItemSheet.tsx`, `ItemRow.tsx`, `MenuExperience.tsx`, `persian.ts`, `VoiceRecorder.tsx`, `holds`, `trayStore.ts`, `route.tsx`, `SurveyRunner.tsx`, `surveys/queries.ts`, `Browse.tsx`, `ItemCard.tsx`, `games.ts`, `RecordFlow.tsx`, `Surveys.ts`, `counter/page.tsx`, `engine/page.tsx`, `site.ts`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `کار تیمی (Team workflow guide)`, `getPayloadClient`, `Architecture doc`, `holds`, `toFaDigits`, `proxy.ts`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `counter/actions.ts`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _673 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `notes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1422924901185771 - nodes in this community are weakly interconnected._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10685483870967742 - nodes in this community are weakly interconnected._