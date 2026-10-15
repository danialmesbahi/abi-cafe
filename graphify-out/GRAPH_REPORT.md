# Graph Report - Abi Cafe  (2026-10-15)

## Corpus Check
- 454 files · ~237,651 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2760 nodes · 6902 edges · 163 communities (141 shown, 22 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bd53e311`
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
- menu/queries.ts
- SiteFooter.tsx
- og
- dependencies
- HallView.tsx
- TicketBooth.tsx
- counter/page.tsx
- keys.ts
- access.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- player.ts
- counter/actions.ts
- HarborHero.tsx
- formatPrice
- preview-main.mjs
- games/package.json
- faNum
- ItemSheet.tsx
- SailNav.tsx
- GamesApp.tsx
- proxy.ts
- matchScore
- find.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- config.ts
- useToast
- MenuHero.tsx
- VoiceRecorder.tsx
- games.spec.ts
- Crate.tsx
- llms.ts
- trayStore.ts
- [locale]/menu/page.tsx
- home/data.ts
- PasswordForm.tsx
- MenuDesk.tsx
- Booth.tsx
- seed.ts
- payload.config.ts
- requireStaff
- contracts/src/index.ts
- contracts/package.json
- compilerOptions
- card/shape.ts
- devDependencies
- SurveyRunner.tsx
- track
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- src/constants.ts
- (payload)/layout.tsx
- ItemCard.tsx
- passes.ts
- Voices.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- README.md
- Logbook.tsx
- engine/server.ts
- FlavorMap.tsx
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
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
- راهنمای کارکنان (Staff guide)
- menu/constants.ts
- setup-password.sh
- tokens/package.json
- demo-voices.ts
- persian.test.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- Posts.ts
- sitemap.ts
- web/package.json
- qr.ts
- Hall.ts
- PricesRoom.tsx
- toFaDigits
- Blue Card guest profile (کارت آبی)
- engine/page.tsx
- persianText.ts
- اتاق‌ها (staff rooms, one per door)
- pre-commit
- prices/data.ts
- ModerationPanel.tsx
- migrations/index.ts
- sfx.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- install.sh
- import-music.ts
- counter/layout.tsx
- serverErrors.ts
- Rail.tsx
- off-menu-to-menu.ts
- install-git-hooks.sh
- [...slug]/route.ts
- cdn-mode.sh
- engine-setup.sh
- shot.mjs
- next.config.ts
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
- engine.test.ts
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
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Communities (163 total, 22 thin omitted)

### Community 0 - "notes.ts"
Cohesion: 0.15
Nodes (17): dynamic, metadata, TasksPage(), apps_web_src_modules_counter_rooms_tasks_tasks_module, Kind, ForMeItem, getTasksBoard(), idOf() (+9 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.11
Nodes (27): ARM, breathes(), Crate, Gramophone(), HORN, apps_web_src_modules_music_components_gramophone_module, PLATTER, reduced() (+19 more)

### Community 2 - "EngineRoom.tsx"
Cohesion: 0.12
Nodes (22): lockAction(), setModeAction(), SwitchResult, unlockAction(), apps_web_src_modules_engine_components_engine_module, EngineDoor(), clock, COUNTER_HINT (+14 more)

### Community 3 - "Tapes.tsx"
Cohesion: 0.10
Nodes (43): formatDayMonth(), Browse(), Finding, apps_web_src_modules_voices_components_browse_module, RowFace(), START, apps_web_src_modules_voices_components_listen_module, apps_web_src_modules_voices_components_photo_module (+35 more)

### Community 4 - "security.ts"
Cohesion: 0.09
Nodes (54): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+46 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (40): dynamic, MePage(), metadata, codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf() (+32 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (60): generateStaticParams(), getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction() (+52 more)

### Community 7 - "menu/queries.ts"
Cohesion: 0.09
Nodes (34): ArticlePage(), authorLd(), generateMetadata(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN (+26 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.22
Nodes (14): apps_web_src_modules_site_components_footer_module, clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant() (+6 more)

### Community 9 - "og"
Cohesion: 0.14
Nodes (29): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+21 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.09
Nodes (28): Invite, apps_web_src_modules_games_components_dooz_module, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph() (+20 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.08
Nodes (33): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, at() (+25 more)

### Community 13 - "counter/page.tsx"
Cohesion: 0.10
Nodes (21): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+13 more)

### Community 14 - "keys.ts"
Cohesion: 0.10
Nodes (29): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), doorsFor(), fa(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers() (+21 more)

### Community 15 - "access.ts"
Cohesion: 0.11
Nodes (22): guardFields(), AnalyticsEvents, pausedKeys(), allow(), allowField(), holdsWorking(), isStaff(), MEDIA_KEYS (+14 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (34): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+26 more)

### Community 19 - "player.ts"
Cohesion: 0.15
Nodes (23): MiniPlayer(), AudioKind, el(), getAnalyser(), idle(), initial, listeners, nextTrack() (+15 more)

### Community 20 - "counter/actions.ts"
Cohesion: 0.09
Nodes (42): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+34 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.19
Nodes (12): apps_web_src_modules_site_components_harbor_module, Daypart, daypartNow(), DAYPARTS, HarborHero(), HERO_ART, cx(), Key() (+4 more)

### Community 22 - "formatPrice"
Cohesion: 0.17
Nodes (24): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+16 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.13
Nodes (30): ref_node_child_process, ref_node_fs, ref_node_os, ref_node_url, acquireLock(), alive(), die(), force (+22 more)

### Community 24 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 25 - "faNum"
Cohesion: 0.08
Nodes (31): faNum(), CategoriesSheet(), LayerDesigner(), Slider(), AddSheet(), DraftQuestion, QType, blankQ() (+23 more)

### Community 26 - "ItemSheet.tsx"
Cohesion: 0.16
Nodes (14): ChoiceGroupVM, CupDiagram(), ING, Steam(), TasteMeter(), DieCard(), TAG_LABEL, apps_web_src_modules_menu_components_menu_module (+6 more)

### Community 27 - "SailNav.tsx"
Cohesion: 0.18
Nodes (10): apps_web_src_modules_site_components_chrome_module, HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader() (+2 more)

### Community 28 - "GamesApp.tsx"
Cohesion: 0.12
Nodes (19): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+11 more)

### Community 29 - "proxy.ts"
Cohesion: 0.18
Nodes (15): sectionOfPath(), counterModeNow(), guestModeNow(), keysIn(), modesNow(), Snapshot, config, EDGE_HEADERS (+7 more)

### Community 30 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), Haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 31 - "find.ts"
Cohesion: 0.22
Nodes (10): BoothVoice, Findable, findVoices(), hayOf(), hays, onShelf(), Shelf, shelfCounts() (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.13
Nodes (26): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Emblem (+18 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.20
Nodes (17): CLAUDE.md (project instructions for Claude), graphify usage rules (query first, update after code changes), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+9 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 36 - "useToast"
Cohesion: 0.13
Nodes (19): Body(), ForYou(), mark(), apps_web_src_modules_counter_components_foryou_module, NameEditor(), PenIcon(), useToast(), mark() (+11 more)

### Community 37 - "MenuHero.tsx"
Cohesion: 0.25
Nodes (7): Daypart, LAYERS, MenuHero(), apps_web_src_modules_menu_components_menuhero_module, TABLE_CUP, ChalkNote(), apps_web_src_modules_site_components_chalknote_module

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.21
Nodes (19): formatDuration(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress() (+11 more)

### Community 39 - "games.spec.ts"
Cohesion: 0.16
Nodes (6): codes, phone(), tag, BASE, KEEPER, ROOMS

### Community 40 - "Crate.tsx"
Cohesion: 0.15
Nodes (16): Sheet, DeskImage, reorderRecordsAction(), Crate(), move(), apps_web_src_modules_counter_rooms_music_crate_module, toneOf(), TONES (+8 more)

### Community 41 - "llms.ts"
Cohesion: 0.24
Nodes (9): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+1 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.25
Nodes (16): Tray(), addToTray(), clearTray(), empty, lines, listeners, load(), save() (+8 more)

### Community 43 - "[locale]/menu/page.tsx"
Cohesion: 0.14
Nodes (23): asset(), Card, cardFor(), drawable(), GET(), MenuListPage(), metadata, revalidate (+15 more)

### Community 44 - "home/data.ts"
Cohesion: 0.06
Nodes (72): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+64 more)

### Community 45 - "PasswordForm.tsx"
Cohesion: 0.12
Nodes (18): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, apps_web_src_modules_counter_components_counter_module, Eye() (+10 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (36): LogoutKey(), faMoney(), Sheet(), Toast, useDialog(), deleteItemAction(), Desk, DeskCategory (+28 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.13
Nodes (18): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), day, Detail(), EraseButton() (+10 more)

### Community 48 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 49 - "payload.config.ts"
Cohesion: 0.08
Nodes (26): Item, MEALS, Authors, group, JournalCategories, Tags, closed, EngineLog (+18 more)

### Community 50 - "requireStaff"
Cohesion: 0.07
Nodes (48): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+40 more)

### Community 51 - "contracts/src/index.ts"
Cohesion: 0.07
Nodes (31): token(), until(), wait(), fakeReq(), revalidateSite, runAfterChange(), ANALYTICS_EVENTS, GuestClaims (+23 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+9 more)

### Community 54 - "card/shape.ts"
Cohesion: 0.29
Nodes (9): Words(), dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin() (+1 more)

### Community 55 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 56 - "SurveyRunner.tsx"
Cohesion: 0.15
Nodes (15): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), apps_web_src_modules_surveys_components_survey_module, Answers, Question(), Stage (+7 more)

### Community 57 - "track"
Cohesion: 0.12
Nodes (19): metadata, flush(), getSource(), optedOut(), queue, sessionId(), track(), ErrorWatch() (+11 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.16
Nodes (19): First-party analytics (no cookies, GPC/DNT respected, retention purge), «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), DailyStats (nightly rollup of raw events), Events collection (music nights, workshops) (+11 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "src/constants.ts"
Cohesion: 0.13
Nodes (25): getNotebook(), NoteSurvey, toDraft(), Bar(), fa(), MOOD_FA, SurveyResults(), aggregateSurvey() (+17 more)

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.15
Nodes (6): apps_web_src_app_payload_admin_importmap, apps_web_src_app_payload_admin_importmap_importmap, Args, Args, apps_web_src_app_payload_custom, Args

### Community 62 - "ItemCard.tsx"
Cohesion: 0.16
Nodes (16): apps_web_src_modules_menu_components_season_module, Card(), houseCardClass, seasonCardClass, SeasonDress(), SeasonLeft(), SeasonPick, SeasonRibbon() (+8 more)

### Community 63 - "passes.ts"
Cohesion: 0.20
Nodes (16): dynamic, POST(), dynamic, GET(), cleanFa(), Claim, claimPass(), currentPass() (+8 more)

### Community 64 - "Voices.ts"
Cohesion: 0.16
Nodes (14): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, MOOD_LABELS, PUBLIC_STATUSES (+6 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "README.md"
Cohesion: 0.22
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod), Branch workflow (feat/fix/docs <area>-<topic>, PR to main, merge main daily) (+2 more)

### Community 67 - "Logbook.tsx"
Cohesion: 0.19
Nodes (13): Drizzle, Logbook, Row, dayLabel(), DEVICE, fa(), faD(), Logbook() (+5 more)

### Community 68 - "engine/server.ts"
Cohesion: 0.23
Nodes (19): getStaff, device(), engineConfigured(), engineOwner(), engineSession(), ensureEngine(), guestMode(), loadEngine() (+11 more)

### Community 69 - "FlavorMap.tsx"
Cohesion: 0.47
Nodes (5): clamp(), Filter, FlavorMap(), toPos(), FlavorMap

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (26): metadata, apps_web_src_app_site_locale_voices_record_record_module, Cassette(), apps_web_src_modules_voices_components_cassette_module, apps_web_src_modules_voices_components_desk_module, coil(), CORD_IN, DeskState (+18 more)

### Community 71 - "Architecture doc"
Cohesion: 0.18
Nodes (13): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks) (+5 more)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.34
Nodes (10): Signboard, apps_web_src_modules_counter_rooms_settings_signboard_module, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "engine/sections.ts"
Cohesion: 0.20
Nodes (17): manifest(), bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), CounterMode, DEFAULT_MODES (+9 more)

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

### Community 81 - "session.ts"
Cohesion: 0.14
Nodes (20): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, dynamic, MePage() (+12 more)

### Community 82 - "MyCard.tsx"
Cohesion: 0.08
Nodes (30): avatarOf(), apps_web_src_modules_members_components_card_module, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace() (+22 more)

### Community 83 - "[locale]/layout.tsx"
Cohesion: 0.09
Nodes (30): robots(), apps_web_src_app_site_locale_about_about_module, AboutPage(), generateMetadata(), revalidate, generateMetadata(), SiteLayout(), viewport (+22 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "راهنمای کارکنان (Staff guide)"
Cohesion: 0.33
Nodes (9): Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), تابلوی کلیدها (key board: per-person access keys), Staff safety rules (at least one active staff-key holder, no self-removal, one-time password), راهنمای کارکنان (Staff guide), One-time password onboarding (first login sets own password) (+1 more)

### Community 86 - "menu/constants.ts"
Cohesion: 0.12
Nodes (17): formatSlug(), slugField(), MenuCategories, DAILY, MenuItems, DIET_TAGS, EMBLEM_ART, EMBLEMS (+9 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "demo-voices.ts"
Cohesion: 0.32
Nodes (7): Demo, DEMOS, dirname, hum(), ref(), run(), ref_fs

### Community 91 - "persian.test.ts"
Cohesion: 0.80
Nodes (3): normalizeFa(), toLatinDigits(), slugify()

### Community 93 - "SectionGate.tsx"
Cohesion: 0.15
Nodes (3): apps_web_src_modules_engine_components_repair_module, SectionGate(), SECTION_BY_ID

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "Posts.ts"
Cohesion: 0.15
Nodes (13): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+5 more)

### Community 96 - "sitemap.ts"
Cohesion: 0.39
Nodes (7): everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap()

### Community 97 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 98 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 99 - "Hall.ts"
Cohesion: 0.08
Nodes (22): port, server, Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay() (+14 more)

### Community 100 - "PricesRoom.tsx"
Cohesion: 0.13
Nodes (27): isMissing(), apps_web_src_modules_counter_rooms_prices_ledger_module, parseThousands(), Prices, roundTo(), showThousands(), Bulk, dayOf() (+19 more)

### Community 101 - "toFaDigits"
Cohesion: 0.10
Nodes (22): apps_web_src_app_site_locale_home_module, generateMetadata(), HomePage(), revalidate, metadata, revalidate, SurveysPage(), ARABIC_TO_PERSIAN (+14 more)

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
Cohesion: 0.18
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+3 more)

### Community 106 - "pre-commit"
Cohesion: 0.50
Nodes (3): pre-commit script, GRAPHIFY_MAX_WORKERS, PYTHONHASHSEED

### Community 107 - "prices/data.ts"
Cohesion: 0.29
Nodes (6): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant

### Community 112 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 113 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 119 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 122 - "counter/layout.tsx"
Cohesion: 0.08
Nodes (30): CounterLayout(), metadata, viewport, dynamic, dynamic, GET(), displayFa, displayLatin (+22 more)

### Community 126 - "Rail.tsx"
Cohesion: 0.13
Nodes (18): badgesAction(), BadgeContext, Badges, FrameGate(), useBadges(), Now, nowInTehran(), Avatar() (+10 more)

### Community 130 - "off-menu-to-menu.ts"
Cohesion: 0.60
Nodes (3): OFF_MENU, ctx(), main()

### Community 132 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 139 - "next.config.ts"
Cohesion: 0.13
Nodes (11): csp, dirname, httpsSite, nextConfig, securityHeaders, call(), created, photoFile (+3 more)

### Community 163 - "Never invent café facts (prices, address, hours)"
Cohesion: 0.50
Nodes (4): Never invent café facts (prices, address, hours), SiteSettings hoursExceptions (closures, special hours), Nothing fabricated is published, سر در (café settings room: hours on brass plate, address, map)

### Community 164 - "engine.test.ts"
Cohesion: 0.17
Nodes (9): base32(), totpAt(), RFC-6238, OWNED, RFC-6238, ref_node_crypto, ref_node_module, bytes (+1 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **661 isolated node(s):** `name`, `version`, `private`, `type`, `description` (+656 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `notes.ts`, `Tapes.tsx`, `security.ts`, `members/server.ts`, `menu/queries.ts`, `og`, `TicketBooth.tsx`, `keys.ts`, `WritingDesk.tsx`, `counter/actions.ts`, `useToast`, `Crate.tsx`, `llms.ts`, `[locale]/menu/page.tsx`, `home/data.ts`, `MenuDesk.tsx`, `requireStaff`, `SurveyRunner.tsx`, `src/constants.ts`, `passes.ts`, `Logbook.tsx`, `engine/server.ts`, `SignboardRoom.tsx`, `session.ts`, `[locale]/layout.tsx`, `sitemap.ts`, `toFaDigits`, `engine/page.tsx`, `prices/data.ts`, `Rail.tsx`?**
  _High betweenness centrality (0.121) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `Gramophone.tsx`, `EngineRoom.tsx`, `Tapes.tsx`, `menu/queries.ts`, `SiteFooter.tsx`, `og`, `TicketBooth.tsx`, `keys.ts`, `formatPrice`, `ItemSheet.tsx`, `GamesApp.tsx`, `MenuExperience.tsx`, `VoiceRecorder.tsx`, `trayStore.ts`, `[locale]/menu/page.tsx`, `home/data.ts`, `SurveyRunner.tsx`, `track`, `ItemCard.tsx`, `FlavorMap.tsx`, `RecordFlow.tsx`, `session.ts`, `MyCard.tsx`, `[locale]/layout.tsx`, `persian.test.ts`, `Rail.tsx`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `README.md`, `Never invent café facts (prices, address, hours)`, `getPayloadClient`, `Architecture doc`, `home/data.ts`, `MenuDesk.tsx`, `keys.ts`, `راهنمای کارکنان (Staff guide)`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `proxy.ts`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _661 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10967741935483871 - nodes in this community are weakly interconnected._
- **Should `EngineRoom.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12 - nodes in this community are weakly interconnected._