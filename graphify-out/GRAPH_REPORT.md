# Graph Report - Abi Cafe  (2026-10-15)

## Corpus Check
- 453 files · ~237,313 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2755 nodes · 6878 edges · 164 communities (142 shown, 22 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a1a95a1a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- notes.ts
- Gramophone.tsx
- EngineRoom.tsx
- Tapes.tsx
- security.ts
- members/server.ts
- getPayloadClient
- [locale]/page.tsx
- Logbook.tsx
- apps_web_src_payload_types
- dependencies
- HallView.tsx
- TicketBooth.tsx
- counter/page.tsx
- keys.ts
- access.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- og
- counter/actions.ts
- HarborHero.tsx
- formatPrice
- preview-main.mjs
- games/package.json
- SailNav.tsx
- faNum
- ref_vitest
- [locale]/games/page.tsx
- payload.ts
- home/data.ts
- holds
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- proxy.ts
- members.ts
- Hall.ts
- src/constants.ts
- engine.spec.ts
- Crate.tsx
- llms.ts
- trayStore.ts
- journal/[slug]/page.tsx
- season.ts
- useToast
- tasks/actions.ts
- Booth.tsx
- seed.ts
- payload.config.ts
- session.ts
- contracts/src/index.ts
- contracts/package.json
- compilerOptions
- route.tsx
- devDependencies
- games.ts
- track
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- surveys/data.ts
- (payload)/layout.tsx
- ItemCard.tsx
- passes.ts
- Voices.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- voices-unpublish.test.ts
- engine/server.ts
- ItemSheet.tsx
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- state.ts
- update.sh
- revalidate.ts
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- helpers.ts
- jalali.ts
- MyCard.tsx
- [locale]/layout.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- next.config.ts
- Surveys.ts
- setup-password.sh
- tokens/package.json
- matchScore
- toFaDigits
- backup.sh
- engine/sections.ts
- ping/route.ts
- Posts.ts
- MenuDesk.tsx
- web/package.json
- qr.ts
- Dooz.ts
- PricesRoom.tsx
- Notebook.tsx
- Blue Card guest profile (کارت آبی)
- engine/page.tsx
- cleanFa
- اتاق‌ها (staff rooms, one per door)
- pre-commit
- useHall.ts
- login/page.tsx
- MenuHero.tsx
- ModerationPanel.tsx
- migrations/index.ts
- SeasonLayer.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- install.sh
- import-music.ts
- counter/layout.tsx
- serverErrors.ts
- Shell.tsx
- off-menu-to-menu.ts
- install-git-hooks.sh
- [...slug]/route.ts
- cdn-mode.sh
- engine-setup.sh
- engine-setup.mjs
- shot.mjs
- demo-voices.ts
- @abi/tokens
- AGENTS.md
- @colyseus/sdk
- cross-env
- payload
- @payloadcms/db-postgres
- @payloadcms/richtext-lexical
- @payloadcms/storage-s3
- @payloadcms/ui
- react
- zod
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 155 edges
2. `toFaDigits()` - 85 edges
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

## Communities (164 total, 22 thin omitted)

### Community 0 - "notes.ts"
Cohesion: 0.09
Nodes (30): dynamic, metadata, TasksPage(), dynamic, metadata, TodayRoom(), tehranDate(), tehranDayLine() (+22 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (50): ARM, breathes(), Crate, Gramophone(), HORN, apps_web_src_modules_music_components_gramophone_module, PLATTER, reduced() (+42 more)

### Community 2 - "EngineRoom.tsx"
Cohesion: 0.13
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

### Community 3 - "Tapes.tsx"
Cohesion: 0.10
Nodes (43): formatDayMonth(), formatDuration(), Browse(), Finding, apps_web_src_modules_voices_components_browse_module, RowFace(), START, apps_web_src_modules_voices_components_listen_module (+35 more)

### Community 4 - "security.ts"
Cohesion: 0.12
Nodes (34): deviceOf(), dynamic, POST(), POST(), POST(), POST(), dynamic, POST() (+26 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (40): dynamic, POST(), DELETE(), dynamic, dynamic, MePage(), metadata, codeHashOf() (+32 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.12
Nodes (48): generateStaticParams(), getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction() (+40 more)

### Community 7 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (23): apps_web_src_app_site_locale_home_module, MEAL_LABEL, revalidate, generateMetadata(), revalidate, ChoiceGroupVM, SeasonPick, DietTag (+15 more)

### Community 8 - "Logbook.tsx"
Cohesion: 0.19
Nodes (13): Drizzle, Logbook, Row, dayLabel(), DEVICE, fa(), faD(), Logbook() (+5 more)

### Community 9 - "apps_web_src_payload_types"
Cohesion: 0.18
Nodes (22): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, JournalPage() (+14 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.11
Nodes (21): apps_web_src_modules_games_components_dooz_module, centre(), DoozState, DoozTable(), Player, Tag(), apps_web_src_modules_games_components_games_module, GuestPass (+13 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.10
Nodes (28): SECURE_COOKIES, issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+20 more)

### Community 13 - "counter/page.tsx"
Cohesion: 0.08
Nodes (25): dynamic, art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata (+17 more)

### Community 14 - "keys.ts"
Cohesion: 0.12
Nodes (26): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, PersonVM, Door (+18 more)

### Community 15 - "access.ts"
Cohesion: 0.11
Nodes (21): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField() (+13 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (32): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+24 more)

### Community 19 - "og"
Cohesion: 0.13
Nodes (18): apps_web_src_app_site_locale_about_about_module, generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), metadata, metadata (+10 more)

### Community 20 - "counter/actions.ts"
Cohesion: 0.11
Nodes (35): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+27 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.19
Nodes (12): apps_web_src_modules_site_components_harbor_module, Daypart, daypartNow(), DAYPARTS, HarborHero(), HERO_ART, cx(), Key() (+4 more)

### Community 22 - "formatPrice"
Cohesion: 0.21
Nodes (20): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+12 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.08
Nodes (42): CounterLayout(), dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage() (+34 more)

### Community 24 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 25 - "SailNav.tsx"
Cohesion: 0.18
Nodes (10): apps_web_src_modules_site_components_chrome_module, HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader() (+2 more)

### Community 26 - "faNum"
Cohesion: 0.12
Nodes (19): Showcase(), ShopWindow(), faNum(), CategoriesSheet(), LayerDesigner(), Slider(), apps_web_src_modules_counter_rooms_today_today_module, AnnounceSheet() (+11 more)

### Community 27 - "ref_vitest"
Cohesion: 0.16
Nodes (12): port, server, token(), until(), wait(), gamesSecret(), sign(), signGuestToken() (+4 more)

### Community 28 - "[locale]/games/page.tsx"
Cohesion: 0.26
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 29 - "payload.ts"
Cohesion: 0.15
Nodes (17): Desk, Sheet, Desk, DeskCategory, DeskImage, DeskItem, DeskShelf, toDeskImage() (+9 more)

### Community 30 - "home/data.ts"
Cohesion: 0.15
Nodes (19): daysBetween(), getShelf(), idOf(), Pick, SeasonSheet, Shelf, Window, apps_web_src_modules_counter_rooms_home_order_module (+11 more)

### Community 31 - "holds"
Cohesion: 0.13
Nodes (19): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+11 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.14
Nodes (25): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Emblem (+17 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.20
Nodes (15): CLAUDE.md (project instructions for Claude), Never invent café facts (prices, address, hours), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+7 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "proxy.ts"
Cohesion: 0.12
Nodes (20): defaultLocale, Locale, localeMeta, locales, sectionOfPath(), guestModeNow(), FooterGate(), FOOTER_PAGES (+12 more)

### Community 36 - "members.ts"
Cohesion: 0.15
Nodes (17): dynamic, MISSES, SignIn(), send(), verify(), memberProfileSchema, memberVerifySchema, latinDigits() (+9 more)

### Community 37 - "Hall.ts"
Cohesion: 0.16
Nodes (9): clear(), Guest, GuestT, Hall, HallState, Invite, GAMES, isReadyGame() (+1 more)

### Community 38 - "src/constants.ts"
Cohesion: 0.11
Nodes (30): apps_web_src_modules_surveys_components_survey_module, Answers, Question(), Stage, analyse(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES (+22 more)

### Community 39 - "engine.spec.ts"
Cohesion: 0.13
Nodes (7): OWNED, codes, phone(), tag, BASE, KEEPER, ROOMS

### Community 40 - "Crate.tsx"
Cohesion: 0.19
Nodes (13): addRecordAction(), clean(), reorderRecordsAction(), TONES, Words, AddSheet(), Crate(), move() (+5 more)

### Community 41 - "llms.ts"
Cohesion: 0.13
Nodes (22): GET(), revalidate, GET(), revalidate, robots(), AboutPage(), MenuPage(), everything() (+14 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.23
Nodes (16): Tray(), addToTray(), clearTray(), empty, lines, listeners, load(), save() (+8 more)

### Community 43 - "journal/[slug]/page.tsx"
Cohesion: 0.08
Nodes (38): ArticlePage(), authorLd(), generateMetadata(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN (+30 more)

### Community 44 - "season.ts"
Cohesion: 0.17
Nodes (26): addMonths(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), monthsRange(), toJalali(), fa(), LENGTHS (+18 more)

### Community 45 - "useToast"
Cohesion: 0.11
Nodes (21): dynamic, metadata, LoginResult, PasswordResult, apps_web_src_modules_counter_components_counter_module, Eye(), JsFlag(), LogoutKey() (+13 more)

### Community 46 - "tasks/actions.ts"
Cohesion: 0.15
Nodes (18): Body(), ForYou(), mark(), apps_web_src_modules_counter_components_foryou_module, createNoteAction(), fresh(), mark(), markNoteAction() (+10 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.08
Nodes (34): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), day, Detail(), EraseButton() (+26 more)

### Community 48 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 49 - "payload.config.ts"
Cohesion: 0.07
Nodes (29): Item, MEALS, AnalyticsEvents, Authors, group, JournalCategories, Tags, closed (+21 more)

### Community 50 - "session.ts"
Cohesion: 0.06
Nodes (49): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+41 more)

### Community 51 - "contracts/src/index.ts"
Cohesion: 0.14
Nodes (15): dynamic, analyticsEventSchema, answerValueSchema, GuestNameInput, packages_contracts_src_index_isallowedaudiomime, memberCodeSchema, MemberProfileInput, packages_contracts_src_index_questionshape (+7 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+9 more)

### Community 54 - "route.tsx"
Cohesion: 0.19
Nodes (15): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+7 more)

### Community 55 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 56 - "games.ts"
Cohesion: 0.21
Nodes (11): claim(), Door(), go(), ERRORS, Naming(), AVATARS, AvatarSlug, normalizePassCode() (+3 more)

### Community 57 - "track"
Cohesion: 0.12
Nodes (20): metadata, useSitePath(), AnalyticsTracker(), flush(), getSource(), optedOut(), queue, sessionId() (+12 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.12
Nodes (28): First-party analytics (no cookies, GPC/DNT respected, retention purge), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter) (+20 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "surveys/data.ts"
Cohesion: 0.10
Nodes (31): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getNotebook(), NoteSurvey, toDraft(), Bar() (+23 more)

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.15
Nodes (6): apps_web_src_app_payload_admin_importmap, apps_web_src_app_payload_admin_importmap_importmap, Args, Args, apps_web_src_app_payload_custom, Args

### Community 62 - "ItemCard.tsx"
Cohesion: 0.17
Nodes (18): beans(), ItemCard(), apps_web_src_modules_menu_components_menu_module, apps_web_src_modules_menu_components_picks_module, apps_web_src_modules_menu_components_season_module, Card(), houseCardClass, seasonCardClass (+10 more)

### Community 63 - "passes.ts"
Cohesion: 0.12
Nodes (27): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), GET() (+19 more)

### Community 64 - "Voices.ts"
Cohesion: 0.18
Nodes (11): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+3 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (17): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+9 more)

### Community 67 - "voices-unpublish.test.ts"
Cohesion: 0.67
Nodes (3): fakeReq(), revalidateSite, runAfterChange()

### Community 68 - "engine/server.ts"
Cohesion: 0.18
Nodes (22): logoutAction(), cookieName(), currentSessionId(), getStaff, device(), engineConfigured(), engineOwner(), engineSession() (+14 more)

### Community 69 - "ItemSheet.tsx"
Cohesion: 0.25
Nodes (9): apps_web_src_modules_menu_components_choicepop_module, DieCard(), TAG_LABEL, closeIcon, useFold(), apps_web_src_modules_menu_components_popups_module, artStamps, Emblem() (+1 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.07
Nodes (34): metadata, apps_web_src_app_site_locale_voices_record_record_module, fetchToken(), Cassette(), apps_web_src_modules_voices_components_cassette_module, apps_web_src_modules_voices_components_desk_module, coil(), CORD_IN (+26 more)

### Community 71 - "Architecture doc"
Cohesion: 0.16
Nodes (14): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), SeaweedFS S3 gateway service (:8333), Architecture doc, Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants) (+6 more)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.32
Nodes (11): saveSignboardAction(), Signboard, apps_web_src_modules_counter_rooms_settings_signboard_module, fa(), SignboardRoom(), save(), weekLines(), Day (+3 more)

### Community 74 - "state.ts"
Cohesion: 0.16
Nodes (20): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), CounterMode, DEFAULT_MODES, GuestMode (+12 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "revalidate.ts"
Cohesion: 0.18
Nodes (18): dynamic, GET(), href(), bumpLive(), g, KEY, lastChange(), LiveState (+10 more)

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.18
Nodes (6): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "helpers.ts"
Cohesion: 0.20
Nodes (4): pages, adminApi(), isOn(), setSeason()

### Community 81 - "jalali.ts"
Cohesion: 0.38
Nodes (12): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+4 more)

### Community 82 - "MyCard.tsx"
Cohesion: 0.09
Nodes (22): apps_web_src_modules_members_components_card_module, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS (+14 more)

### Community 83 - "[locale]/layout.tsx"
Cohesion: 0.14
Nodes (19): generateMetadata(), SiteLayout(), viewport, HomePage(), isLocale(), cafeJsonLd(), DAY_MAP, SITE_ID (+11 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "next.config.ts"
Cohesion: 0.22
Nodes (6): csp, dirname, httpsSite, nextConfig, securityHeaders, Next.js and Payload gotchas (use client split, zod-free client, push vs migrations)

### Community 86 - "Surveys.ts"
Cohesion: 0.14
Nodes (15): formatSlug(), slugField(), normalizeFa(), toLatinDigits(), slugify(), Picker(), MenuCategories, EMBLEMS (+7 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), Haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 91 - "toFaDigits"
Cohesion: 0.09
Nodes (30): metadata, revalidate, SurveysPage(), ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, toFaDigits() (+22 more)

### Community 93 - "engine/sections.ts"
Cohesion: 0.12
Nodes (7): manifest(), apps_web_src_modules_engine_components_repair_module, SectionGate(), GUEST_MODES, SECTION_BY_ID, SectionId, guestMode()

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "Posts.ts"
Cohesion: 0.20
Nodes (10): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+2 more)

### Community 96 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (36): faMoney(), Sheet(), Toast, useDialog(), apps_web_src_modules_counter_rooms_menu_ledger_module, blank(), ING, INK_HEX (+28 more)

### Community 97 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 98 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 99 - "Dooz.ts"
Cohesion: 0.15
Nodes (12): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+4 more)

### Community 100 - "PricesRoom.tsx"
Cohesion: 0.13
Nodes (27): isMissing(), apps_web_src_modules_counter_rooms_prices_ledger_module, parseThousands(), Prices, roundTo(), showThousands(), Bulk, dayOf() (+19 more)

### Community 101 - "Notebook.tsx"
Cohesion: 0.21
Nodes (11): DraftQuestion, QType, blankQ(), Builder(), dayOf(), apps_web_src_modules_counter_rooms_surveys_notebook_module, Notebook(), setStatus() (+3 more)

### Community 102 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.18
Nodes (11): Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), Path B: invite only where it pays off, /me «کارت من» page, member-sessions (abi_member cookie, 180 days), members collection (phoneKey HMAC, phoneSealed AES-GCM), otp-requests (2 min expiry, 5 tries, rate limits), Privacy and consent (masked phone, audit-log, account delete) (+3 more)

### Community 103 - "engine/page.tsx"
Cohesion: 0.14
Nodes (17): dynamic, EnginePage(), metadata, unlockAction(), apps_web_src_modules_engine_components_engine_module, EngineDoor(), apps_web_src_modules_engine_components_watch_module, fa() (+9 more)

### Community 104 - "cleanFa"
Cohesion: 0.52
Nodes (6): cleanFa(), clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 106 - "pre-commit"
Cohesion: 0.50
Nodes (3): pre-commit script, GRAPHIFY_MAX_WORKERS, PYTHONHASHSEED

### Community 107 - "useHall.ts"
Cohesion: 0.24
Nodes (10): Closed, Invite, Line, Outgoing, Table, toList(), useHall(), connect() (+2 more)

### Community 108 - "login/page.tsx"
Cohesion: 0.25
Nodes (5): dynamic, LoginPage(), metadata, safeNext(), SignIn()

### Community 109 - "MenuHero.tsx"
Cohesion: 0.25
Nodes (7): Daypart, LAYERS, MenuHero(), apps_web_src_modules_menu_components_menuhero_module, TABLE_CUP, ChalkNote(), apps_web_src_modules_site_components_chalknote_module

### Community 112 - "SeasonLayer.tsx"
Cohesion: 0.29
Nodes (5): apps_web_src_modules_menu_components_seasonlayer_module, SeasonLayer(), SeasonMini(), SeasonPiece, SEASON_LAYERS

### Community 113 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 119 - "import-music.ts"
Cohesion: 0.39
Nodes (6): ctx(), dirname, run(), sleeveImage(), MUSIC, ref_fs

### Community 122 - "counter/layout.tsx"
Cohesion: 0.15
Nodes (13): metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin (+5 more)

### Community 126 - "Shell.tsx"
Cohesion: 0.14
Nodes (22): MePage(), badgesAction(), BadgeContext, Badges, FrameGate(), useBadges(), KeyChip(), Now (+14 more)

### Community 130 - "off-menu-to-menu.ts"
Cohesion: 0.60
Nodes (3): OFF_MENU, ctx(), main()

### Community 132 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 137 - "engine-setup.mjs"
Cohesion: 0.50
Nodes (3): ref_node_module, bytes, require

### Community 139 - "demo-voices.ts"
Cohesion: 0.16
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+4 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **659 isolated node(s):** `name`, `version`, `private`, `type`, `description` (+654 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `notes.ts`, `Tapes.tsx`, `security.ts`, `members/server.ts`, `[locale]/page.tsx`, `Logbook.tsx`, `apps_web_src_payload_types`, `TicketBooth.tsx`, `counter/page.tsx`, `keys.ts`, `WritingDesk.tsx`, `og`, `counter/actions.ts`, `payload.ts`, `home/data.ts`, `Crate.tsx`, `llms.ts`, `journal/[slug]/page.tsx`, `tasks/actions.ts`, `Booth.tsx`, `session.ts`, `route.tsx`, `surveys/data.ts`, `passes.ts`, `engine/server.ts`, `SignboardRoom.tsx`, `state.ts`, `[locale]/layout.tsx`, `engine/page.tsx`, `Shell.tsx`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `Gramophone.tsx`, `Tapes.tsx`, `apps_web_src_payload_types`, `TicketBooth.tsx`, `counter/page.tsx`, `keys.ts`, `og`, `formatPrice`, `home/data.ts`, `MenuExperience.tsx`, `members.ts`, `src/constants.ts`, `trayStore.ts`, `journal/[slug]/page.tsx`, `season.ts`, `useToast`, `route.tsx`, `games.ts`, `track`, `ItemCard.tsx`, `ItemSheet.tsx`, `RecordFlow.tsx`, `MyCard.tsx`, `Surveys.ts`, `MenuDesk.tsx`, `engine/page.tsx`, `Shell.tsx`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `notes.ts`, `MenuDesk.tsx`, `کار تیمی (Team workflow guide)`, `proxy.ts`, `getPayloadClient`, `Architecture doc`, `keys.ts`, `next.config.ts`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `payload.ts`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _659 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `notes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08636977058029689 - nodes in this community are weakly interconnected._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07644110275689223 - nodes in this community are weakly interconnected._