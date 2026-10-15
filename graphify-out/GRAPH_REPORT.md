# Graph Report - Abi Cafe  (2026-10-15)

## Corpus Check
- 454 files · ~237,667 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2759 nodes · 6897 edges · 170 communities (147 shown, 23 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `02ac1c96`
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
- journal/[slug]/page.tsx
- SiteFooter.tsx
- [locale]/menu/page.tsx
- dependencies
- HallView.tsx
- TicketBooth.tsx
- counter/page.tsx
- keys.ts
- access.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- menu/data.ts
- counter/actions.ts
- HarborHero.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- faNum
- holds
- sameOrigin
- [locale]/games/page.tsx
- proxy.ts
- ShopWindow.tsx
- StaffNotes.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- footerPages.ts
- tasks/actions.ts
- Hall.ts
- VoiceRecorder.tsx
- games.spec.ts
- Crate.tsx
- llms.ts
- trayStore.ts
- getMenu
- home/data.ts
- PasswordForm.tsx
- useToast
- Booth.tsx
- seed.ts
- payload.config.ts
- requireStaff
- contracts/src/index.ts
- contracts/package.json
- compilerOptions
- route.tsx
- devDependencies
- surveys/queries.ts
- track
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- src/constants.ts
- (payload)/layout.tsx
- toFaDigits
- passes.ts
- Voices.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- README.md
- Logbook.tsx
- engine/server.ts
- menu/queries.ts
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- payload.ts
- engine/sections.ts
- update.sh
- revalidate.ts
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- helpers.ts
- session.ts
- MyCard.tsx
- [locale]/layout.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- next.config.ts
- Surveys.ts
- setup-password.sh
- tokens/package.json
- Notebook.tsx
- persian.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- Posts.ts
- MenuDesk.tsx
- web/package.json
- qr.ts
- Dooz.ts
- PricesRoom.tsx
- [locale]/page.tsx
- Blue Card guest profile (کارت آبی)
- engine/page.tsx
- persianText.ts
- اتاق‌ها (staff rooms, one per door)
- pre-commit
- ref_vitest
- boot.ts
- members/me/route.ts
- ModerationPanel.tsx
- migrations/index.ts
- sfx.ts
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
- Morning daily job (archive board, expire sold-out, roll up stats)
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
- Never invent café facts (prices, address, hours)
- engine-setup.mjs
- games.ts
- useHall.ts
- voices-unpublish.test.ts
- privacy/page.tsx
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
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md

## Import Cycles
- None detected.

## Communities (170 total, 23 thin omitted)

### Community 0 - "notes.ts"
Cohesion: 0.14
Nodes (19): dynamic, metadata, TasksPage(), Avatar(), apps_web_src_modules_counter_rooms_tasks_tasks_module, Kind, photoOf(), ForMeItem (+11 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (50): ARM, breathes(), Crate, Gramophone(), HORN, apps_web_src_modules_music_components_gramophone_module, PLATTER, reduced() (+42 more)

### Community 2 - "EngineRoom.tsx"
Cohesion: 0.18
Nodes (14): lockAction(), setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf() (+6 more)

### Community 3 - "Tapes.tsx"
Cohesion: 0.10
Nodes (42): formatDayMonth(), formatDuration(), Browse(), Finding, apps_web_src_modules_voices_components_browse_module, RowFace(), START, apps_web_src_modules_voices_components_listen_module (+34 more)

### Community 4 - "security.ts"
Cohesion: 0.13
Nodes (21): dynamic, GET(), PURPOSES, downsample(), dynamic, maxDuration, AudioContainer, b64() (+13 more)

### Community 5 - "members/server.ts"
Cohesion: 0.11
Nodes (27): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+19 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.14
Nodes (45): getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+37 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (35): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+27 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.09
Nodes (27): defaultLocale, useSitePath(), AnalyticsTracker(), setSource(), apps_web_src_modules_site_components_chrome_module, apps_web_src_modules_site_components_footer_module, clockFa(), DAY_FA (+19 more)

### Community 9 - "[locale]/menu/page.tsx"
Cohesion: 0.11
Nodes (41): apps_web_src_app_site_locale_about_about_module, AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN() (+33 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.11
Nodes (20): apps_web_src_modules_games_components_dooz_module, centre(), DoozState, DoozTable(), Player, Tag(), Naming(), GameGlyph() (+12 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.10
Nodes (28): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, at() (+20 more)

### Community 13 - "counter/page.tsx"
Cohesion: 0.09
Nodes (24): dynamic, metadata, art(), dayLine(), dynamic, HELLO, hourNow(), LINE (+16 more)

### Community 14 - "keys.ts"
Cohesion: 0.11
Nodes (29): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), dynamic, KeysPage(), metadata, MePage(), PersonVM, Door, doorsFor() (+21 more)

### Community 15 - "access.ts"
Cohesion: 0.12
Nodes (19): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField() (+11 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (38): dynamic, JournalRoom(), metadata, LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block (+30 more)

### Community 19 - "menu/data.ts"
Cohesion: 0.18
Nodes (14): Sheet, Desk, DeskCategory, DeskImage, DeskItem, DeskShelf, toDeskImage(), CrateRecord (+6 more)

### Community 20 - "counter/actions.ts"
Cohesion: 0.12
Nodes (30): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+22 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.19
Nodes (12): apps_web_src_modules_site_components_harbor_module, Daypart, daypartNow(), DAYPARTS, HarborHero(), HERO_ART, cx(), Key() (+4 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.16
Nodes (27): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+19 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.08
Nodes (41): CounterLayout(), dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage() (+33 more)

### Community 24 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 25 - "faNum"
Cohesion: 0.10
Nodes (22): faNum(), CategoriesSheet(), LayerDesigner(), Slider(), Board, BoardCategory, BoardItem, BoardShelf (+14 more)

### Community 26 - "holds"
Cohesion: 0.09
Nodes (24): GamePasses, ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+16 more)

### Community 27 - "sameOrigin"
Cohesion: 0.23
Nodes (18): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+10 more)

### Community 28 - "[locale]/games/page.tsx"
Cohesion: 0.26
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 29 - "proxy.ts"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 30 - "ShopWindow.tsx"
Cohesion: 0.11
Nodes (21): Pick, Shelf, Window, apps_web_src_modules_counter_rooms_home_order_module, glide(), HOLDS, label(), SectionOrder() (+13 more)

### Community 31 - "StaffNotes.ts"
Cohesion: 0.29
Nodes (8): isStaff(), publishedOrStaff(), ownMarks(), readMine(), StaffNoteMarks, StaffNotes, NOTE_DETAIL_MAX, NOTE_TEXT_MAX

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.10
Nodes (31): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Daypart (+23 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.18
Nodes (18): CLAUDE.md (project instructions for Claude), graphify usage rules (query first, update after code changes), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+10 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "footerPages.ts"
Cohesion: 0.53
Nodes (4): FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized()

### Community 36 - "tasks/actions.ts"
Cohesion: 0.16
Nodes (16): Body(), ForYou(), mark(), apps_web_src_modules_counter_components_foryou_module, mark(), markNoteAction(), NoteInput, seenNotesAction() (+8 more)

### Community 37 - "Hall.ts"
Cohesion: 0.16
Nodes (9): clear(), Guest, GuestT, Hall, HallState, Invite, GAMES, isReadyGame() (+1 more)

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.17
Nodes (21): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), apps_web_src_modules_voices_components_recorder_module (+13 more)

### Community 39 - "games.spec.ts"
Cohesion: 0.18
Nodes (5): codes, tag, BASE, KEEPER, ROOMS

### Community 40 - "Crate.tsx"
Cohesion: 0.18
Nodes (16): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+8 more)

### Community 41 - "llms.ts"
Cohesion: 0.24
Nodes (9): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+1 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (20): DieCard(), closeIcon, useFold(), apps_web_src_modules_menu_components_popups_module, Tray(), addToTray(), clearTray(), empty (+12 more)

### Community 43 - "getMenu"
Cohesion: 0.14
Nodes (20): MenuListPage(), metadata, revalidate, MenuPage(), everything(), globalChange(), lastChange(), newest() (+12 more)

### Community 44 - "home/data.ts"
Cohesion: 0.11
Nodes (45): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+37 more)

### Community 45 - "PasswordForm.tsx"
Cohesion: 0.19
Nodes (14): LoginResult, PasswordResult, apps_web_src_modules_counter_components_counter_module, Eye(), JsFlag(), PenIcon(), LockIcon(), NewLockIcon() (+6 more)

### Community 46 - "useToast"
Cohesion: 0.12
Nodes (21): photoIdOf(), removePhotoAction(), setPhotoAction(), LogoutKey(), PhotoPicker(), square(), faMoney(), Sheet() (+13 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.08
Nodes (33): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), day, Detail(), EraseButton() (+25 more)

### Community 48 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 49 - "payload.config.ts"
Cohesion: 0.11
Nodes (18): Item, MEALS, AnalyticsEvents, Authors, group, JournalCategories, Tags, closed (+10 more)

### Community 50 - "requireStaff"
Cohesion: 0.06
Nodes (50): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+42 more)

### Community 51 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (22): dynamic, POST(), toQuestionShapes(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, guestNameSchema (+14 more)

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

### Community 56 - "surveys/queries.ts"
Cohesion: 0.22
Nodes (12): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+4 more)

### Community 57 - "track"
Cohesion: 0.10
Nodes (23): metadata, flush(), getSource(), optedOut(), queue, sessionId(), track(), ErrorWatch() (+15 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.18
Nodes (19): Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys) (+11 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "src/constants.ts"
Cohesion: 0.12
Nodes (22): Bar(), fa(), MOOD_FA, SurveyResults(), PublicQuestion, aggregateSurvey(), answersOf(), csvCell() (+14 more)

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.15
Nodes (6): apps_web_src_app_payload_admin_importmap, apps_web_src_app_payload_admin_importmap_importmap, Args, Args, apps_web_src_app_payload_custom, Args

### Community 62 - "toFaDigits"
Cohesion: 0.14
Nodes (20): toFaDigits(), apps_web_src_modules_menu_components_choicepop_module, CupDiagram(), ING, Steam(), TasteMeter(), TAG_LABEL, apps_web_src_modules_menu_components_menu_module (+12 more)

### Community 63 - "passes.ts"
Cohesion: 0.14
Nodes (23): dynamic, POST(), dynamic, GET(), dynamic, POST(), cleanFa(), json() (+15 more)

### Community 64 - "Voices.ts"
Cohesion: 0.15
Nodes (12): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), syncPhoto(), Voices, PUBLIC_STATUSES (+4 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "README.md"
Cohesion: 0.18
Nodes (12): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+4 more)

### Community 67 - "Logbook.tsx"
Cohesion: 0.19
Nodes (13): Drizzle, Logbook, Row, dayLabel(), DEVICE, fa(), faD(), Logbook() (+5 more)

### Community 68 - "engine/server.ts"
Cohesion: 0.18
Nodes (18): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+10 more)

### Community 69 - "menu/queries.ts"
Cohesion: 0.15
Nodes (18): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), FlavorMap, SeasonPick, DietTag (+10 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (23): metadata, apps_web_src_app_site_locale_voices_record_record_module, Cassette(), apps_web_src_modules_voices_components_cassette_module, apps_web_src_modules_voices_components_desk_module, coil(), CORD_IN, DeskState (+15 more)

### Community 71 - "Architecture doc"
Cohesion: 0.16
Nodes (14): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, i18n / RTL (Persian default locale, clean URLs, logical properties), Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants) (+6 more)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 73 - "payload.ts"
Cohesion: 0.31
Nodes (10): Signboard, apps_web_src_modules_counter_rooms_settings_signboard_module, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "engine/sections.ts"
Cohesion: 0.14
Nodes (20): manifest(), SwitchResult, COUNTER_MODES, CounterMode, GUEST_MODES, GuestMode, MODE_LABEL, Modes (+12 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "revalidate.ts"
Cohesion: 0.19
Nodes (18): dynamic, GET(), href(), Locale, localeMeta, locales, bumpLive(), g (+10 more)

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.18
Nodes (6): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "helpers.ts"
Cohesion: 0.20
Nodes (4): pages, adminApi(), isOn(), setSeason()

### Community 81 - "session.ts"
Cohesion: 0.18
Nodes (11): dynamic, LoginPage(), metadata, safeNext(), logoutAction(), SignIn(), cookieName(), currentSessionId() (+3 more)

### Community 82 - "MyCard.tsx"
Cohesion: 0.06
Nodes (36): apps_web_src_modules_members_components_card_module, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS (+28 more)

### Community 83 - "[locale]/layout.tsx"
Cohesion: 0.14
Nodes (17): robots(), generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), DAY_MAP, SITE_ID (+9 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "next.config.ts"
Cohesion: 0.25
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 86 - "Surveys.ts"
Cohesion: 0.19
Nodes (9): formatSlug(), slugField(), MenuCategories, HOUR_RE, common, options, questionBlocks, surveyResultsAccess (+1 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "Notebook.tsx"
Cohesion: 0.15
Nodes (19): deleteSurveyAction(), saveSurveyAction(), SurveyWords, toBlocks(), TYPES, DraftQuestion, NoteSurvey, QType (+11 more)

### Community 91 - "persian.ts"
Cohesion: 0.22
Nodes (9): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, toLatinDigits(), weekday, slugify() (+1 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.15
Nodes (3): apps_web_src_modules_engine_components_repair_module, SectionGate(), guestMode()

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "Posts.ts"
Cohesion: 0.15
Nodes (13): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+5 more)

### Community 96 - "MenuDesk.tsx"
Cohesion: 0.09
Nodes (22): apps_web_src_modules_counter_rooms_menu_ledger_module, blank(), ING, INK_HEX, MenuDesk(), moveCat(), moveItem(), Need (+14 more)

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
Cohesion: 0.07
Nodes (46): searchKey(), FA, faWord(), Haystack, latinWord(), matchScore(), skeletons(), PriceBook (+38 more)

### Community 101 - "[locale]/page.tsx"
Cohesion: 0.17
Nodes (12): apps_web_src_app_site_locale_home_module, generateMetadata(), HomePage(), revalidate, DAY_FA, OpeningHours(), apps_web_src_modules_site_components_spotlight_module, SpotlightWall() (+4 more)

### Community 102 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.18
Nodes (11): Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), Path B: invite only where it pays off, /me «کارت من» page, member-sessions (abi_member cookie, 180 days), members collection (phoneKey HMAC, phoneSealed AES-GCM), otp-requests (2 min expiry, 5 tries, rate limits), Privacy and consent (masked phone, audit-log, account delete) (+3 more)

### Community 103 - "engine/page.tsx"
Cohesion: 0.14
Nodes (17): dynamic, EnginePage(), metadata, unlockAction(), apps_web_src_modules_engine_components_engine_module, EngineDoor(), apps_web_src_modules_engine_components_watch_module, fa() (+9 more)

### Community 104 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+3 more)

### Community 106 - "pre-commit"
Cohesion: 0.50
Nodes (3): pre-commit script, GRAPHIFY_MAX_WORKERS, PYTHONHASHSEED

### Community 107 - "ref_vitest"
Cohesion: 0.19
Nodes (10): port, server, token(), until(), wait(), gamesSecret(), sign(), signGuestToken() (+2 more)

### Community 108 - "boot.ts"
Cohesion: 0.26
Nodes (12): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, loadEngine(), readStoredModes() (+4 more)

### Community 109 - "members/me/route.ts"
Cohesion: 0.23
Nodes (14): DELETE(), dynamic, GET(), POST(), dynamic, MePage(), metadata, sniffImage() (+6 more)

### Community 112 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 113 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 119 - "import-music.ts"
Cohesion: 0.39
Nodes (6): ctx(), dirname, run(), sleeveImage(), MUSIC, ref_fs

### Community 122 - "counter/layout.tsx"
Cohesion: 0.10
Nodes (18): metadata, viewport, dynamic, displayFa, displayLatin, fontVariables, serifFa, textFa (+10 more)

### Community 126 - "Shell.tsx"
Cohesion: 0.20
Nodes (16): badgesAction(), BadgeContext, Badges, FrameGate(), useBadges(), Now, nowInTehran(), onHover (+8 more)

### Community 130 - "off-menu-to-menu.ts"
Cohesion: 0.60
Nodes (3): OFF_MENU, ctx(), main()

### Community 132 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 137 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 139 - "demo-voices.ts"
Cohesion: 0.16
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+4 more)

### Community 163 - "Never invent café facts (prices, address, hours)"
Cohesion: 0.50
Nodes (4): Never invent café facts (prices, address, hours), SiteSettings hoursExceptions (closures, special hours), Nothing fabricated is published, سر در (café settings room: hours on brass plate, address, map)

### Community 164 - "engine-setup.mjs"
Cohesion: 0.50
Nodes (3): ref_node_module, bytes, require

### Community 165 - "games.ts"
Cohesion: 0.19
Nodes (13): apps_web_src_modules_games_components_games_module, claim(), Door(), go(), ERRORS, GuestPass, AVATARS, AvatarSlug (+5 more)

### Community 166 - "useHall.ts"
Cohesion: 0.27
Nodes (9): Invite, Line, Outgoing, Table, toList(), useHall(), connect(), GameName (+1 more)

### Community 167 - "voices-unpublish.test.ts"
Cohesion: 0.67
Nodes (3): fakeReq(), revalidateSite, runAfterChange()

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **661 isolated node(s):** `name`, `version`, `private`, `type`, `description` (+656 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `notes.ts`, `Tapes.tsx`, `security.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `[locale]/menu/page.tsx`, `TicketBooth.tsx`, `keys.ts`, `WritingDesk.tsx`, `menu/data.ts`, `counter/actions.ts`, `faNum`, `sameOrigin`, `tasks/actions.ts`, `Crate.tsx`, `llms.ts`, `getMenu`, `home/data.ts`, `useToast`, `Booth.tsx`, `requireStaff`, `contracts/src/index.ts`, `surveys/queries.ts`, `passes.ts`, `Logbook.tsx`, `engine/server.ts`, `menu/queries.ts`, `payload.ts`, `session.ts`, `[locale]/layout.tsx`, `Notebook.tsx`, `PricesRoom.tsx`, `[locale]/page.tsx`, `engine/page.tsx`, `boot.ts`, `members/me/route.ts`, `Shell.tsx`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `Gramophone.tsx`, `Tapes.tsx`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `[locale]/menu/page.tsx`, `TicketBooth.tsx`, `counter/page.tsx`, `keys.ts`, `ItemCard.tsx`, `MenuExperience.tsx`, `games.ts`, `VoiceRecorder.tsx`, `trayStore.ts`, `home/data.ts`, `route.tsx`, `surveys/queries.ts`, `track`, `menu/queries.ts`, `RecordFlow.tsx`, `MyCard.tsx`, `persian.ts`, `[locale]/page.tsx`, `engine/page.tsx`, `Shell.tsx`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `README.md`, `Never invent café facts (prices, address, hours)`, `getPayloadClient`, `Architecture doc`, `home/data.ts`, `useToast`, `keys.ts`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `proxy.ts`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _661 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `notes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13768115942028986 - nodes in this community are weakly interconnected._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07644110275689223 - nodes in this community are weakly interconnected._