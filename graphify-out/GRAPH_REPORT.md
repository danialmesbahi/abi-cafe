# Graph Report - Abi Cafe  (2026-10-14)

## Corpus Check
- 447 files · ~234,761 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2727 nodes · 6801 edges · 169 communities (146 shown, 23 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fb155b69`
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
- ItemSheet.tsx
- Logbook.tsx
- og
- dependencies
- HallView.tsx
- TicketBooth.tsx
- counter/page.tsx
- keys.ts
- demo-voices.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- session.ts
- notes.ts
- HarborHero.tsx
- formatPrice
- preview-main.mjs
- games/package.json
- counter/layout.tsx
- members/me/route.ts
- persian.ts
- gameToken.ts
- Shell.tsx
- PasswordForm.tsx
- games.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- proxy.ts
- engine/sections.ts
- Hall.ts
- VoiceRecorder.tsx
- engine.spec.ts
- passes.ts
- llms.ts
- trayStore.ts
- journal/[slug]/page.tsx
- home/data.ts
- counter/actions.ts
- faNum
- Booth.tsx
- seed.ts
- SailNav.tsx
- requireStaff
- contracts/src/index.ts
- contracts/package.json
- compilerOptions
- ItemCard.tsx
- devDependencies
- Crate.tsx
- track
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- src/constants.ts
- (payload)/layout.tsx
- Notebook.tsx
- Users.ts
- Voices.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- README.md
- Posts.ts
- engine/server.ts
- avatarSrc
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- Morning daily job (archive board, expire sold-out, roll up stats)
- update.sh
- live.ts
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- Dooz.ts
- payload.config.ts
- MyCard.tsx
- [locale]/layout.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- helpers.ts
- Surveys.ts
- setup-password.sh
- tokens/package.json
- matchScore
- toFaDigits
- backup.sh
- SectionGate.tsx
- find.ts
- card/shape.ts
- MenuDesk.tsx
- web/package.json
- qr.ts
- access.ts
- PricesRoom.tsx
- menu/constants.ts
- Blue Card guest profile (کارت آبی)
- engine/page.tsx
- persianText.ts
- اتاق‌ها (staff rooms, one per door)
- pre-commit
- [locale]/games/page.tsx
- MenuItems.ts
- ref_node_crypto
- MenuHero.tsx
- migrations/index.ts
- Rail.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- ir-ranges.sh
- [locale]/page.tsx
- ModerationPanel.tsx
- sfx.ts
- import-music.ts
- [...slug]/route.ts
- serverErrors.ts
- PricesRoom
- off-menu-to-menu.ts
- install-git-hooks.sh
- ref_vitest
- demo-meals.ts
- cdn-mode.sh
- engine-setup.sh
- Never invent café facts (prices, address, hours)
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
- menu/queries.ts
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

## Communities (169 total, 23 thin omitted)

### Community 0 - "revalidate.ts"
Cohesion: 0.13
Nodes (16): href(), Locale, localeMeta, locales, guardFields(), JOURNAL_LISTS, revalidateSite(), warmPage() (+8 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (51): ARM, breathes(), Crate, Gramophone(), HORN, apps_web_src_modules_music_components_gramophone_module, PLATTER, reduced() (+43 more)

### Community 2 - "EngineRoom.tsx"
Cohesion: 0.12
Nodes (22): lockAction(), setModeAction(), SwitchResult, unlockAction(), apps_web_src_modules_engine_components_engine_module, EngineDoor(), clock, COUNTER_HINT (+14 more)

### Community 3 - "Tapes.tsx"
Cohesion: 0.10
Nodes (43): formatDayMonth(), Browse(), Finding, apps_web_src_modules_voices_components_browse_module, RowFace(), START, apps_web_src_modules_voices_components_listen_module, apps_web_src_modules_voices_components_photo_module (+35 more)

### Community 4 - "security.ts"
Cohesion: 0.10
Nodes (28): dynamic, dynamic, GET(), PURPOSES, downsample(), dynamic, maxDuration, POST() (+20 more)

### Community 5 - "members/server.ts"
Cohesion: 0.10
Nodes (31): dynamic, POST(), dynamic, MePage(), metadata, codeHashOf(), CodeResult, CONSENT_VERSION (+23 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.12
Nodes (52): generateStaticParams(), getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction() (+44 more)

### Community 7 - "ItemSheet.tsx"
Cohesion: 0.13
Nodes (17): ChoiceGroupVM, apps_web_src_modules_menu_components_choicepop_module, CupDiagram(), ING, Steam(), TasteMeter(), DieCard(), TAG_LABEL (+9 more)

### Community 8 - "Logbook.tsx"
Cohesion: 0.19
Nodes (13): Drizzle, Logbook, Row, dayLabel(), DEVICE, fa(), faD(), Logbook() (+5 more)

### Community 9 - "og"
Cohesion: 0.14
Nodes (28): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+20 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.14
Nodes (18): Invite, clock, CLOSED, dayKey, HallView(), until(), Closed, gamesUrl() (+10 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.10
Nodes (28): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, at() (+20 more)

### Community 13 - "counter/page.tsx"
Cohesion: 0.15
Nodes (15): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+7 more)

### Community 14 - "keys.ts"
Cohesion: 0.13
Nodes (21): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, PersonVM (+13 more)

### Community 15 - "demo-voices.ts"
Cohesion: 0.32
Nodes (7): Demo, DEMOS, dirname, hum(), ref(), run(), ref_fs

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (36): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+28 more)

### Community 19 - "session.ts"
Cohesion: 0.18
Nodes (19): relativeUrl(), DeskImage, getDesk(), toDeskImage(), CrateRecord, getCrate(), apps_web_src_modules_counter_rooms_picture_module, PicturePicker() (+11 more)

### Community 20 - "notes.ts"
Cohesion: 0.23
Nodes (12): dynamic, metadata, TasksPage(), tehranDate(), dayFor(), getTasksBoard(), idOf(), namesOf() (+4 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.19
Nodes (12): apps_web_src_modules_site_components_harbor_module, Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key() (+4 more)

### Community 22 - "formatPrice"
Cohesion: 0.20
Nodes (19): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+11 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.08
Nodes (41): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+33 more)

### Community 24 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 25 - "counter/layout.tsx"
Cohesion: 0.10
Nodes (19): CounterLayout(), metadata, viewport, dynamic, displayFa, displayLatin, fontVariables, serifFa (+11 more)

### Community 26 - "members/me/route.ts"
Cohesion: 0.17
Nodes (27): dynamic, MISSES, POST(), dynamic, POST(), DELETE(), dynamic, GET() (+19 more)

### Community 27 - "persian.ts"
Cohesion: 0.15
Nodes (11): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, clamp(), Filter, FlavorMap() (+3 more)

### Community 28 - "gameToken.ts"
Cohesion: 0.18
Nodes (11): port, server, token(), until(), wait(), gamesSecret(), sign(), signGuestToken() (+3 more)

### Community 29 - "Shell.tsx"
Cohesion: 0.19
Nodes (17): dynamic, MePage(), metadata, TAG_FACE, Frame(), Door, doorsFor(), fa() (+9 more)

### Community 30 - "PasswordForm.tsx"
Cohesion: 0.19
Nodes (14): setNameAction(), apps_web_src_modules_counter_components_counter_module, Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon(), NewLockIcon() (+6 more)

### Community 31 - "games.ts"
Cohesion: 0.19
Nodes (13): apps_web_src_modules_games_components_games_module, claim(), Door(), go(), ERRORS, GuestPass, AVATARS, AvatarSlug (+5 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.16
Nodes (21): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), fits() (+13 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (20): CLAUDE.md (project instructions for Claude), graphify usage rules (query first, update after code changes), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+12 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "proxy.ts"
Cohesion: 0.39
Nodes (7): sectionOfPath(), guestModeNow(), config, isEngineOwner(), PAGE_HEADERS, proxy(), withSessionHeaders()

### Community 36 - "engine/sections.ts"
Cohesion: 0.14
Nodes (24): manifest(), bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), COUNTER_MODES, CounterMode (+16 more)

### Community 37 - "Hall.ts"
Cohesion: 0.17
Nodes (8): clear(), Guest, GuestT, Hall, HallState, GAMES, isReadyGame(), GuestClaims

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.21
Nodes (19): formatDuration(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress() (+11 more)

### Community 39 - "engine.spec.ts"
Cohesion: 0.12
Nodes (8): send(), OWNED, codes, phone(), tag, BASE, KEEPER, ROOMS

### Community 40 - "passes.ts"
Cohesion: 0.18
Nodes (17): dynamic, POST(), dynamic, GET(), cleanFa(), Claim, claimPass(), currentPass() (+9 more)

### Community 41 - "llms.ts"
Cohesion: 0.24
Nodes (9): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+1 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.25
Nodes (16): Tray(), addToTray(), clearTray(), empty, lines, listeners, load(), save() (+8 more)

### Community 43 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (31): ArticlePage(), authorLd(), generateMetadata(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN (+23 more)

### Community 44 - "home/data.ts"
Cohesion: 0.07
Nodes (59): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+51 more)

### Community 45 - "counter/actions.ts"
Cohesion: 0.10
Nodes (39): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+31 more)

### Community 46 - "faNum"
Cohesion: 0.05
Nodes (52): Body(), ForYou(), mark(), apps_web_src_modules_counter_components_foryou_module, LogoutKey(), Avatar(), apps_web_src_modules_counter_rooms_home_order_module, glide() (+44 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.14
Nodes (17): Booth(), decide(), dropPhoto(), saveWords(), day, Detail(), EraseButton(), inkOf() (+9 more)

### Community 48 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 49 - "SailNav.tsx"
Cohesion: 0.16
Nodes (12): defaultLocale, useSitePath(), apps_web_src_modules_site_components_chrome_module, HeaderShell(), NAV, NavKey, Move, MOVES (+4 more)

### Community 50 - "requireStaff"
Cohesion: 0.06
Nodes (45): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+37 more)

### Community 51 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (19): deviceOf(), dynamic, POST(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, packages_contracts_src_index_isallowedaudiomime (+11 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+9 more)

### Community 54 - "ItemCard.tsx"
Cohesion: 0.17
Nodes (16): Pick, beans(), apps_web_src_modules_menu_components_season_module, Card(), houseCardClass, seasonCardClass, SeasonDress(), SeasonLeft() (+8 more)

### Community 55 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 56 - "Crate.tsx"
Cohesion: 0.18
Nodes (16): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+8 more)

### Community 57 - "track"
Cohesion: 0.13
Nodes (19): metadata, AnalyticsTracker(), flush(), getSource(), optedOut(), queue, sessionId(), setSource() (+11 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+9 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "src/constants.ts"
Cohesion: 0.11
Nodes (24): apps_web_src_modules_surveys_components_survey_module, Answers, Question(), Stage, PublicQuestion, PublicSurvey, aggregateSurvey(), answersOf() (+16 more)

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.15
Nodes (6): apps_web_src_app_payload_admin_importmap, apps_web_src_app_payload_admin_importmap_importmap, Args, Args, apps_web_src_app_payload_custom, Args

### Community 62 - "Notebook.tsx"
Cohesion: 0.13
Nodes (22): deleteSurveyAction(), saveSurveyAction(), SurveyWords, toBlocks(), TYPES, DraftQuestion, NoteSurvey, QType (+14 more)

### Community 63 - "Users.ts"
Cohesion: 0.18
Nodes (12): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+4 more)

### Community 64 - "Voices.ts"
Cohesion: 0.16
Nodes (14): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, MOOD_LABELS, MOOD_ORDER (+6 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "README.md"
Cohesion: 0.18
Nodes (12): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+4 more)

### Community 67 - "Posts.ts"
Cohesion: 0.20
Nodes (10): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+2 more)

### Community 68 - "engine/server.ts"
Cohesion: 0.21
Nodes (17): device(), engineConfigured(), ensureEngine(), loadEngine(), log(), OWNER(), readStoredModes(), same() (+9 more)

### Community 69 - "avatarSrc"
Cohesion: 0.15
Nodes (13): apps_web_src_modules_games_components_dooz_module, centre(), DoozState, DoozTable(), Player, Tag(), Naming(), GameGlyph() (+5 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (24): metadata, apps_web_src_app_site_locale_voices_record_record_module, Cassette(), apps_web_src_modules_voices_components_cassette_module, apps_web_src_modules_voices_components_desk_module, coil(), CORD_IN, DeskState (+16 more)

### Community 71 - "Architecture doc"
Cohesion: 0.20
Nodes (12): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, i18n / RTL (Persian default locale, clean URLs, logical properties), Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants) (+4 more)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.34
Nodes (10): Signboard, apps_web_src_modules_counter_rooms_settings_signboard_module, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 75 - "update.sh"
Cohesion: 0.33
Nodes (7): main(), setup.sh script, deploy(), main(), retry(), update.sh script, warm()

### Community 76 - "live.ts"
Cohesion: 0.31
Nodes (9): dynamic, GET(), bumpLive(), g, KEY, LiveState, liveVersion(), newTehranDay() (+1 more)

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.18
Nodes (6): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "Dooz.ts"
Cohesion: 0.15
Nodes (12): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+4 more)

### Community 81 - "payload.config.ts"
Cohesion: 0.09
Nodes (24): Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom, GamePasses (+16 more)

### Community 82 - "MyCard.tsx"
Cohesion: 0.06
Nodes (37): apps_web_src_modules_members_components_card_module, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS (+29 more)

### Community 83 - "[locale]/layout.tsx"
Cohesion: 0.11
Nodes (26): robots(), apps_web_src_app_site_locale_about_about_module, AboutPage(), generateMetadata(), revalidate, generateMetadata(), SiteLayout(), viewport (+18 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "helpers.ts"
Cohesion: 0.20
Nodes (4): pages, adminApi(), isOn(), setSeason()

### Community 86 - "Surveys.ts"
Cohesion: 0.19
Nodes (11): formatSlug(), slugField(), normalizeFa(), toLatinDigits(), slugify(), Picker(), common, options (+3 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), Haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 91 - "toFaDigits"
Cohesion: 0.14
Nodes (22): toFaDigits(), apps_web_src_modules_site_components_footer_module, clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow() (+14 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.15
Nodes (3): apps_web_src_modules_engine_components_repair_module, SectionGate(), guestMode()

### Community 94 - "find.ts"
Cohesion: 0.20
Nodes (11): pickShelf(), BoothVoice, Findable, findVoices(), hayOf(), hays, onShelf(), Shelf (+3 more)

### Community 95 - "card/shape.ts"
Cohesion: 0.29
Nodes (9): Words(), dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin() (+1 more)

### Community 96 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (34): faMoney(), Desk, DeskCategory, DeskItem, DeskShelf, apps_web_src_modules_counter_rooms_menu_ledger_module, blank(), CategoriesSheet() (+26 more)

### Community 97 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 98 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 99 - "access.ts"
Cohesion: 0.14
Nodes (17): AnalyticsEvents, allow(), allowField(), holdsWorking(), isStaff(), MEDIA_KEYS, nobody(), publishedOrStaff() (+9 more)

### Community 100 - "PricesRoom.tsx"
Cohesion: 0.12
Nodes (27): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), apps_web_src_modules_counter_rooms_prices_ledger_module (+19 more)

### Community 101 - "menu/constants.ts"
Cohesion: 0.24
Nodes (11): MenuCategories, Emblem, EMBLEM_ART, EMBLEMS, HOUR_RE, Ink, INKS, Meal (+3 more)

### Community 102 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.25
Nodes (8): Blue Card guest profile (کارت آبی), Path B: invite only where it pays off, /me «کارت من» page, member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.17
Nodes (16): dynamic, EnginePage(), metadata, apps_web_src_modules_engine_components_watch_module, fa(), Grade, WatchDeck(), when (+8 more)

### Community 104 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+3 more)

### Community 106 - "pre-commit"
Cohesion: 0.50
Nodes (3): pre-commit script, GRAPHIFY_MAX_WORKERS, PYTHONHASHSEED

### Community 107 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (8): JoinPage(), metadata, dynamic, GamesPage(), metadata, gamesUrl(), twinAddress(), GamesApp()

### Community 108 - "MenuItems.ts"
Cohesion: 0.20
Nodes (8): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), DIET_TAGS, INGREDIENTS, ITEM_STATUS

### Community 109 - "ref_node_crypto"
Cohesion: 0.40
Nodes (4): ref_node_crypto, ref_node_module, bytes, require

### Community 110 - "MenuHero.tsx"
Cohesion: 0.25
Nodes (7): Daypart, LAYERS, MenuHero(), apps_web_src_modules_menu_components_menuhero_module, TABLE_CUP, ChalkNote(), apps_web_src_modules_site_components_chalknote_module

### Community 112 - "Rail.tsx"
Cohesion: 0.11
Nodes (20): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+12 more)

### Community 113 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 117 - "[locale]/page.tsx"
Cohesion: 0.11
Nodes (22): apps_web_src_app_site_locale_home_module, generateMetadata(), HomePage(), revalidate, metadata, revalidate, SurveysPage(), generateMetadata() (+14 more)

### Community 122 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 123 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 124 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 126 - "PricesRoom"
Cohesion: 0.38
Nodes (6): money(), pricesOf(), PricesRoom(), applyBulk(), entriesFor(), saveLine()

### Community 130 - "off-menu-to-menu.ts"
Cohesion: 0.60
Nodes (3): OFF_MENU, ctx(), main()

### Community 132 - "ref_vitest"
Cohesion: 0.50
Nodes (4): fakeReq(), revalidateSite, runAfterChange(), ref_vitest

### Community 137 - "Never invent café facts (prices, address, hours)"
Cohesion: 0.50
Nodes (4): Never invent café facts (prices, address, hours), SiteSettings hoursExceptions (closures, special hours), Nothing fabricated is published, سر در (café settings room: hours on brass plate, address, map)

### Community 139 - "next.config.ts"
Cohesion: 0.14
Nodes (11): csp, dirname, httpsSite, nextConfig, securityHeaders, call(), created, photoFile (+3 more)

### Community 164 - "menu/queries.ts"
Cohesion: 0.10
Nodes (32): asset(), Card, cardFor(), drawable(), GET(), generateMetadata(), MEAL_LABEL, MenuPage() (+24 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **653 isolated node(s):** `name`, `version`, `private`, `type`, `description` (+648 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `Tapes.tsx`, `security.ts`, `members/server.ts`, `Logbook.tsx`, `og`, `TicketBooth.tsx`, `keys.ts`, `WritingDesk.tsx`, `session.ts`, `notes.ts`, `members/me/route.ts`, `Shell.tsx`, `PasswordForm.tsx`, `menu/queries.ts`, `passes.ts`, `llms.ts`, `journal/[slug]/page.tsx`, `home/data.ts`, `counter/actions.ts`, `requireStaff`, `contracts/src/index.ts`, `Crate.tsx`, `Notebook.tsx`, `engine/server.ts`, `SignboardRoom.tsx`, `[locale]/layout.tsx`, `PricesRoom.tsx`, `engine/page.tsx`, `Rail.tsx`, `[locale]/page.tsx`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `Gramophone.tsx`, `EngineRoom.tsx`, `Tapes.tsx`, `ItemSheet.tsx`, `og`, `TicketBooth.tsx`, `formatPrice`, `persian.ts`, `Shell.tsx`, `games.ts`, `MenuExperience.tsx`, `menu/queries.ts`, `VoiceRecorder.tsx`, `engine.spec.ts`, `trayStore.ts`, `journal/[slug]/page.tsx`, `home/data.ts`, `ItemCard.tsx`, `track`, `src/constants.ts`, `RecordFlow.tsx`, `MyCard.tsx`, `Surveys.ts`, `Rail.tsx`, `[locale]/page.tsx`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `README.md`, `proxy.ts`, `getPayloadClient`, `Architecture doc`, `Never invent café facts (prices, address, hours)`, `faNum`, `keys.ts`, `notes.ts`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _653 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `revalidate.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12648221343873517 - nodes in this community are weakly interconnected._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0750151240169389 - nodes in this community are weakly interconnected._