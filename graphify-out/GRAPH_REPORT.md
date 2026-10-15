# Graph Report - Abi Cafe  (2026-10-15)

## Corpus Check
- 456 files · ~238,376 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2779 nodes · 6922 edges · 168 communities (146 shown, 22 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8f598f47`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- StaffNotes.ts
- Gramophone.tsx
- EngineRoom.tsx
- Tapes.tsx
- security.ts
- members/server.ts
- getPayloadClient
- menu/queries.ts
- Logbook.tsx
- og
- dependencies
- games.ts
- TicketBooth.tsx
- counter/page.tsx
- keys.ts
- [locale]/menu/page.tsx
- compilerOptions
- PageLoading.tsx
- payload.ts
- tehranDate
- counter/actions.ts
- HarborHero.tsx
- formatPrice
- preview-main.mjs
- games/package.json
- site/doors.ts
- faNum
- ItemSheet.tsx
- home/data.ts
- Shell.tsx
- relativeUrl
- pwa.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- proxy.ts
- engine/sections.ts
- Hall.ts
- VoiceRecorder.tsx
- engine.spec.ts
- Crate.tsx
- [locale]/page.tsx
- trayStore.ts
- journal/[slug]/page.tsx
- season.ts
- useToast
- notes.ts
- Booth.tsx
- seed.ts
- access.ts
- requireStaff
- contracts/src/index.ts
- contracts/package.json
- compilerOptions
- route.tsx
- devDependencies
- games/actions.ts
- track
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- surveys/data.ts
- (payload)/layout.tsx
- ItemCard.tsx
- passes.ts
- src/constants.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- Posts.ts
- engine/server.ts
- persian.ts
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- loadEngine
- update.sh
- revalidate.ts
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- helpers.ts
- payload.config.ts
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
- SectionGate.tsx
- ping/route.ts
- session.ts
- MenuDesk.tsx
- web/package.json
- qr.ts
- Dooz.ts
- PricesRoom.tsx
- Notebook.tsx
- Blue Card guest profile (کارت آبی)
- engine/page.tsx
- persianText.ts
- اتاق‌ها (staff rooms, one per door)
- pre-commit
- jalali.ts
- Users.ts
- MenuItems.ts
- ModerationPanel.tsx
- migrations/index.ts
- counter/layout.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- login/page.tsx
- install.sh script
- surveys/queries.ts
- import-music.ts
- fonts.ts
- SeasonLayer.tsx
- serverErrors.ts
- tokens/src/index.ts
- off-menu-to-menu.ts
- install-git-hooks.sh
- [...slug]/route.ts
- FlavorMap.tsx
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
2. `toFaDigits()` - 83 edges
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

## Communities (168 total, 22 thin omitted)

### Community 0 - "StaffNotes.ts"
Cohesion: 0.19
Nodes (10): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes (+2 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.05
Nodes (64): defaultLocale, useSitePath(), AnalyticsTracker(), setSource(), ARM, breathes(), Crate, Gramophone() (+56 more)

### Community 2 - "EngineRoom.tsx"
Cohesion: 0.12
Nodes (22): lockAction(), setModeAction(), SwitchResult, unlockAction(), apps_web_src_modules_engine_components_engine_module, EngineDoor(), clock, COUNTER_HINT (+14 more)

### Community 3 - "Tapes.tsx"
Cohesion: 0.10
Nodes (43): formatDayMonth(), formatDuration(), Browse(), Finding, apps_web_src_modules_voices_components_browse_module, RowFace(), START, apps_web_src_modules_voices_components_listen_module (+35 more)

### Community 4 - "security.ts"
Cohesion: 0.08
Nodes (59): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+51 more)

### Community 5 - "members/server.ts"
Cohesion: 0.07
Nodes (47): dynamic, MePage(), metadata, SignIn(), send(), verify(), codeHashOf(), CodeResult (+39 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.12
Nodes (51): getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+43 more)

### Community 7 - "menu/queries.ts"
Cohesion: 0.18
Nodes (17): ChoiceGroupVM, DietTag, Emblem, EMBLEM_ART, Ingredient, INGREDIENTS, Ink, Meal (+9 more)

### Community 8 - "Logbook.tsx"
Cohesion: 0.19
Nodes (13): Drizzle, Logbook, Row, dayLabel(), DEVICE, fa(), faD(), Logbook() (+5 more)

### Community 9 - "og"
Cohesion: 0.15
Nodes (23): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+15 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "games.ts"
Cohesion: 0.07
Nodes (39): apps_web_src_modules_games_components_dooz_module, centre(), DoozState, DoozTable(), Player, Tag(), apps_web_src_modules_games_components_games_module, claim() (+31 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.10
Nodes (19): LogoutKey(), Ticket, at(), Batch, clock, dayKey, PrintStrip(), Showcase() (+11 more)

### Community 13 - "counter/page.tsx"
Cohesion: 0.09
Nodes (27): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+19 more)

### Community 14 - "keys.ts"
Cohesion: 0.08
Nodes (37): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, guardFields(), KeyBoard() (+29 more)

### Community 15 - "[locale]/menu/page.tsx"
Cohesion: 0.15
Nodes (22): robots(), apps_web_src_app_site_locale_about_about_module, AboutPage(), revalidate, JournalPage(), metadata, revalidate, MEAL_LABEL (+14 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "payload.ts"
Cohesion: 0.08
Nodes (47): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+39 more)

### Community 19 - "tehranDate"
Cohesion: 0.22
Nodes (10): dynamic, metadata, TodayRoom(), tehranDate(), tehranDayLine(), Board, BoardCategory, BoardItem (+2 more)

### Community 20 - "counter/actions.ts"
Cohesion: 0.18
Nodes (25): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+17 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.19
Nodes (12): apps_web_src_modules_site_components_harbor_module, Daypart, daypartNow(), DAYPARTS, HarborHero(), HERO_ART, cx(), Key() (+4 more)

### Community 22 - "formatPrice"
Cohesion: 0.17
Nodes (22): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+14 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.12
Nodes (31): ref_node_child_process, ref_node_fs, ref_node_os, ref_node_path, ref_node_url, acquireLock(), alive(), die() (+23 more)

### Community 24 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 25 - "site/doors.ts"
Cohesion: 0.15
Nodes (24): dynamic, GET(), dynamic, POST(), Carried, carriedCookies(), CARRY, cookieOptions() (+16 more)

### Community 26 - "faNum"
Cohesion: 0.13
Nodes (17): faNum(), CategoriesSheet(), LayerDesigner(), Slider(), apps_web_src_modules_counter_rooms_today_today_module, AnnounceSheet(), Entry, Group (+9 more)

### Community 27 - "ItemSheet.tsx"
Cohesion: 0.21
Nodes (10): CupDiagram(), ING, Steam(), TasteMeter(), DieCard(), TAG_LABEL, apps_web_src_modules_menu_components_menu_module, closeIcon (+2 more)

### Community 28 - "home/data.ts"
Cohesion: 0.14
Nodes (21): daysBetween(), getShelf(), idOf(), Pick, SeasonSheet, Shelf, thumb(), Window (+13 more)

### Community 29 - "Shell.tsx"
Cohesion: 0.15
Nodes (23): dynamic, MePage(), metadata, badgesAction(), BadgeContext, Badges, FrameGate(), useBadges() (+15 more)

### Community 30 - "relativeUrl"
Cohesion: 0.17
Nodes (15): asMedia(), MediaLike, ORIGIN, relativeUrl(), BlockNode, FigureFields, GalleryFields, QAFields (+7 more)

### Community 31 - "pwa.ts"
Cohesion: 0.26
Nodes (11): CounterLayout(), dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage() (+3 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.11
Nodes (27): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Daypart (+19 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (18): CLAUDE.md (project instructions for Claude), Never invent café facts (prices, address, hours), Secrets and per-developer local data rules, docker-compose.yml (local infra), SeaweedFS S3 gateway service (:8333), S3-compatible object storage for images/audio (access-checked voice file route), packages/tokens (colour/type/space/motion tokens), Design language v2 doc (+10 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "proxy.ts"
Cohesion: 0.36
Nodes (7): guestModeNow(), Snapshot, config, isEngineOwner(), PAGE_HEADERS, proxy(), withSessionHeaders()

### Community 36 - "engine/sections.ts"
Cohesion: 0.15
Nodes (21): manifest(), bootEngine(), forcedOff(), withCeiling(), closed, EngineLog, EngineRoom, CounterMode (+13 more)

### Community 37 - "Hall.ts"
Cohesion: 0.09
Nodes (20): port, server, clear(), Guest, GuestT, Hall, HallState, Invite (+12 more)

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.10
Nodes (31): apps_web_src_modules_surveys_components_survey_module, Answers, Question(), Stage, SurveyRunner(), PublicQuestion, PublicSurvey, analyse() (+23 more)

### Community 39 - "engine.spec.ts"
Cohesion: 0.13
Nodes (7): OWNED, codes, phone(), tag, BASE, KEEPER, ROOMS

### Community 40 - "Crate.tsx"
Cohesion: 0.18
Nodes (16): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+8 more)

### Community 41 - "[locale]/page.tsx"
Cohesion: 0.10
Nodes (26): GET(), revalidate, GET(), revalidate, apps_web_src_app_site_locale_home_module, generateMetadata(), HomePage(), revalidate (+18 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.25
Nodes (16): Tray(), addToTray(), clearTray(), empty, lines, listeners, load(), save() (+8 more)

### Community 43 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (24): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), apps_web_src_modules_content_components_article_module, ArticleBar() (+16 more)

### Community 44 - "season.ts"
Cohesion: 0.15
Nodes (28): addMonths(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), monthsRange(), toJalali(), fa(), LENGTHS (+20 more)

### Community 45 - "useToast"
Cohesion: 0.16
Nodes (17): LoginResult, PasswordResult, apps_web_src_modules_counter_components_counter_module, Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon() (+9 more)

### Community 46 - "notes.ts"
Cohesion: 0.10
Nodes (27): dynamic, metadata, TasksPage(), Body(), apps_web_src_modules_counter_components_foryou_module, Avatar(), apps_web_src_modules_counter_rooms_tasks_tasks_module, Kind (+19 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.08
Nodes (33): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), day, Detail(), EraseButton() (+25 more)

### Community 48 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 49 - "access.ts"
Cohesion: 0.10
Nodes (22): AnalyticsEvents, GamePasses, allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField() (+14 more)

### Community 50 - "requireStaff"
Cohesion: 0.07
Nodes (34): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+26 more)

### Community 51 - "contracts/src/index.ts"
Cohesion: 0.12
Nodes (18): analyticsEventSchema, answerValueSchema, DOOR_LIMITS, DoorSpare, doorSpareSchema, GuestNameInput, packages_contracts_src_index_isallowedaudiomime, memberCodeSchema (+10 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+9 more)

### Community 54 - "route.tsx"
Cohesion: 0.18
Nodes (16): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+8 more)

### Community 55 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 56 - "games/actions.ts"
Cohesion: 0.27
Nodes (13): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, ticketOf(), TicketState, joinBase(), joinUrl() (+5 more)

### Community 57 - "track"
Cohesion: 0.18
Nodes (13): metadata, flush(), getSource(), optedOut(), queue, sessionId(), track(), ErrorWatch() (+5 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.14
Nodes (26): «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), DailyStats (nightly rollup of raw events) (+18 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "surveys/data.ts"
Cohesion: 0.12
Nodes (24): Embed(), parseEmbed(), Provider, getNotebook(), NoteSurvey, toDraft(), Bar(), fa() (+16 more)

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.15
Nodes (6): apps_web_src_app_payload_admin_importmap, apps_web_src_app_payload_admin_importmap_importmap, Args, Args, apps_web_src_app_payload_custom, Args

### Community 62 - "ItemCard.tsx"
Cohesion: 0.20
Nodes (14): apps_web_src_modules_menu_components_season_module, Card(), houseCardClass, seasonCardClass, SeasonDress(), SeasonLeft(), SeasonPick, SeasonRibbon() (+6 more)

### Community 63 - "passes.ts"
Cohesion: 0.11
Nodes (23): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+15 more)

### Community 64 - "src/constants.ts"
Cohesion: 0.15
Nodes (14): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), fakeReq(), revalidateSite, runAfterChange() (+6 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (16): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod) (+8 more)

### Community 67 - "Posts.ts"
Cohesion: 0.20
Nodes (10): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+2 more)

### Community 68 - "engine/server.ts"
Cohesion: 0.23
Nodes (18): currentSessionId(), device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER() (+10 more)

### Community 69 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, toLatinDigits(), weekday, slugify()

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.07
Nodes (33): metadata, apps_web_src_app_site_locale_voices_record_record_module, Cassette(), apps_web_src_modules_voices_components_cassette_module, apps_web_src_modules_voices_components_desk_module, coil(), CORD_IN, DeskState (+25 more)

### Community 71 - "Architecture doc"
Cohesion: 0.18
Nodes (13): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Architecture doc, i18n / RTL (Persian default locale, clean URLs, logical properties), Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+5 more)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.34
Nodes (10): Signboard, apps_web_src_modules_counter_rooms_settings_signboard_module, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "loadEngine"
Cohesion: 0.60
Nodes (5): storedModes(), cleanModes(), loadEngine(), readStoredModes(), writeMode()

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): main(), setup.sh script, setvar(), two-doors.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "revalidate.ts"
Cohesion: 0.16
Nodes (16): dynamic, GET(), href(), bumpLive(), g, KEY, LiveState, liveVersion() (+8 more)

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.18
Nodes (6): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "helpers.ts"
Cohesion: 0.20
Nodes (4): pages, adminApi(), isOn(), setSeason()

### Community 81 - "payload.config.ts"
Cohesion: 0.11
Nodes (17): Item, MEALS, Authors, group, JournalCategories, Tags, notifyVoiceTask, purgeAnalyticsTask (+9 more)

### Community 82 - "MyCard.tsx"
Cohesion: 0.09
Nodes (25): PickGame(), avatarOf(), apps_web_src_modules_members_components_card_module, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+17 more)

### Community 83 - "[locale]/layout.tsx"
Cohesion: 0.13
Nodes (18): generateMetadata(), SiteLayout(), viewport, isLocale(), Locale, localeMeta, locales, cafeJsonLd() (+10 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "next.config.ts"
Cohesion: 0.22
Nodes (6): csp, dirname, httpsSite, nextConfig, securityHeaders, Next.js and Payload gotchas (use client split, zod-free client, push vs migrations)

### Community 86 - "Surveys.ts"
Cohesion: 0.16
Nodes (11): formatSlug(), slugField(), MenuCategories, EMBLEMS, HOUR_RE, INKS, common, options (+3 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), Haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 91 - "toFaDigits"
Cohesion: 0.13
Nodes (24): formatDate(), toFaDigits(), apps_web_src_modules_content_components_journal_module, JournalIndex(), apps_web_src_modules_content_components_postcard_module, PostCard(), apps_web_src_modules_site_components_footer_module, clockFa() (+16 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.14
Nodes (4): apps_web_src_modules_engine_components_repair_module, SectionGate(), SECTION_BY_ID, guestMode()

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "session.ts"
Cohesion: 0.33
Nodes (8): getBooth(), VoiceStatus, getStaff, Staff, ensureEngine(), pausedKeys(), holds(), apps_web_src_payload_types_user

### Community 96 - "MenuDesk.tsx"
Cohesion: 0.08
Nodes (31): faMoney(), Desk, DeskCategory, DeskItem, DeskShelf, apps_web_src_modules_counter_rooms_menu_ledger_module, blank(), ING (+23 more)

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
Cohesion: 0.09
Nodes (38): dynamic, metadata, PricesPage(), getPriceBook(), PriceBook, PriceLine, PriceLog, PriceSection (+30 more)

### Community 101 - "Notebook.tsx"
Cohesion: 0.17
Nodes (15): saveSurveyAction(), SurveyWords, toBlocks(), TYPES, DraftQuestion, QType, blankQ(), Builder() (+7 more)

### Community 102 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.18
Nodes (11): Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), Path B: invite only where it pays off, /me «کارت من» page, member-sessions (abi_member cookie, 180 days), members collection (phoneKey HMAC, phoneSealed AES-GCM), otp-requests (2 min expiry, 5 tries, rate limits), Privacy and consent (masked phone, audit-log, account delete) (+3 more)

### Community 103 - "engine/page.tsx"
Cohesion: 0.18
Nodes (14): dynamic, EnginePage(), metadata, apps_web_src_modules_engine_components_watch_module, fa(), Grade, WatchDeck(), when (+6 more)

### Community 104 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.14
Nodes (14): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room) (+6 more)

### Community 106 - "pre-commit"
Cohesion: 0.50
Nodes (3): pre-commit script, GRAPHIFY_MAX_WORKERS, PYTHONHASHSEED

### Community 107 - "jalali.ts"
Cohesion: 0.38
Nodes (12): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+4 more)

### Community 108 - "Users.ts"
Cohesion: 0.19
Nodes (11): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+3 more)

### Community 109 - "MenuItems.ts"
Cohesion: 0.22
Nodes (7): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), DIET_TAGS, ITEM_STATUS

### Community 112 - "counter/layout.tsx"
Cohesion: 0.18
Nodes (11): metadata, viewport, DOORS, apps_web_src_styles_global, AppFeel(), isWords(), DoorKey(), kept() (+3 more)

### Community 113 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 114 - "login/page.tsx"
Cohesion: 0.25
Nodes (5): dynamic, LoginPage(), metadata, safeNext(), SignIn()

### Community 117 - "surveys/queries.ts"
Cohesion: 0.22
Nodes (12): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+4 more)

### Community 119 - "import-music.ts"
Cohesion: 0.39
Nodes (6): ctx(), dirname, run(), sleeveImage(), MUSIC, ref_fs

### Community 122 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 124 - "SeasonLayer.tsx"
Cohesion: 0.29
Nodes (5): apps_web_src_modules_menu_components_seasonlayer_module, SeasonLayer(), SeasonMini(), SeasonPiece, SEASON_LAYERS

### Community 126 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 130 - "off-menu-to-menu.ts"
Cohesion: 0.60
Nodes (3): OFF_MENU, ctx(), main()

### Community 132 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 133 - "FlavorMap.tsx"
Cohesion: 0.47
Nodes (5): clamp(), Filter, FlavorMap(), toPos(), FlavorMap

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
- **664 isolated node(s):** `name`, `version`, `private`, `type`, `description` (+659 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `Tapes.tsx`, `security.ts`, `members/server.ts`, `menu/queries.ts`, `Logbook.tsx`, `og`, `counter/page.tsx`, `keys.ts`, `[locale]/menu/page.tsx`, `payload.ts`, `tehranDate`, `counter/actions.ts`, `home/data.ts`, `Shell.tsx`, `relativeUrl`, `Crate.tsx`, `[locale]/page.tsx`, `journal/[slug]/page.tsx`, `notes.ts`, `requireStaff`, `games/actions.ts`, `surveys/data.ts`, `passes.ts`, `engine/server.ts`, `SignboardRoom.tsx`, `loadEngine`, `[locale]/layout.tsx`, `session.ts`, `PricesRoom.tsx`, `Notebook.tsx`, `engine/page.tsx`, `surveys/queries.ts`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `Gramophone.tsx`, `EngineRoom.tsx`, `Tapes.tsx`, `members/server.ts`, `FlavorMap.tsx`, `og`, `games.ts`, `TicketBooth.tsx`, `counter/page.tsx`, `formatPrice`, `ItemSheet.tsx`, `home/data.ts`, `Shell.tsx`, `MenuExperience.tsx`, `VoiceRecorder.tsx`, `[locale]/page.tsx`, `trayStore.ts`, `journal/[slug]/page.tsx`, `season.ts`, `route.tsx`, `ItemCard.tsx`, `persian.ts`, `RecordFlow.tsx`, `MyCard.tsx`, `surveys/queries.ts`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `کار تیمی (Team workflow guide)`, `proxy.ts`, `getPayloadClient`, `Architecture doc`, `TicketBooth.tsx`, `counter/page.tsx`, `tehranDate`, `next.config.ts`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `session.ts`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _664 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05128205128205128 - nodes in this community are weakly interconnected._
- **Should `EngineRoom.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12 - nodes in this community are weakly interconnected._