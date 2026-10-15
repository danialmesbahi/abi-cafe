# Graph Report - Abi Cafe  (2026-10-15)

## Corpus Check
- 458 files · ~240,572 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2790 nodes · 6998 edges · 173 communities (151 shown, 22 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bcffeca9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- notes.ts
- Gramophone.tsx
- engine/sections.ts
- [locale]/page.tsx
- player.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- toFaDigits
- og
- dependencies
- games.ts
- TicketBooth.tsx
- counter/page.tsx
- PhoneCorner.tsx
- access.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- counter/actions.ts
- HarborHero.tsx
- ItemSheet.tsx
- preview-main.mjs
- games/package.json
- TodayBoard.tsx
- menu/queries.ts
- payload.config.ts
- kit.tsx
- session.ts
- games.spec.ts
- security.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Voices.ts
- ItemCard.tsx
- MenuHero.tsx
- VoiceRecorder.tsx
- helpers.ts
- seed.ts
- passes.ts
- trayStore.ts
- [locale]/menu/page.tsx
- season.ts
- PasswordForm.tsx
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- revalidate.ts
- requireStaff
- Browse.tsx
- contracts/package.json
- compilerOptions
- route.tsx
- devDependencies
- Crate.tsx
- src/constants.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- jalali.ts
- (payload)/layout.tsx
- pwa.ts
- SailNav.tsx
- Notebook.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- reports/page.tsx
- engine/server.ts
- RichText.tsx
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- boot.ts
- update.sh
- tehranDate
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- fonts.ts
- menu/constants.ts
- qr.ts
- Surveys.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- contracts/src/index.ts
- engine.test.ts
- setup-password.sh
- tokens/package.json
- SeasonLayer.tsx
- Dooz.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- counter/layout.tsx
- keys.ts
- web/package.json
- holds
- Hall.ts
- tokens/src/index.ts
- prices/data.ts
- Blue Card guest profile (کارت آبی)
- engine/page.tsx
- persianText.ts
- config.ts
- pre-commit
- PricesRoom.tsx
- Morning daily job (archive board, expire sold-out, roll up stats)
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- proxy.ts
- migrations/index.ts
- site.ts
- next.config.ts
- اتاق‌ها (staff rooms, one per door)
- install.sh
- llms.ts
- members/collections.ts
- [locale]/layout.tsx
- tasks/actions.ts
- serverErrors.ts
- Shell.tsx
- MenuItems.ts
- season.spec.ts
- import-music.ts
- install-git-hooks.sh
- tehran.ts
- cdn-mode.sh
- engine-setup.sh
- [...slug]/route.ts
- shot.mjs
- ModerationPanel.tsx
- LiveRefresh.tsx
- voices-unpublish.test.ts
- home/data.ts
- @abi/tokens
- AGENTS.md
- @colyseus/sdk
- cross-env
- payload
- @payloadcms/db-postgres
- @payloadcms/richtext-lexical
- off-menu-to-menu.ts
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
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `Adding a staff area: key -> door -> room -> collection access` --semantically_similar_to--> `Adding future modules (store, artists, events, membership)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/architecture.md

## Import Cycles
- None detected.

## Communities (173 total, 22 thin omitted)

### Community 0 - "notes.ts"
Cohesion: 0.12
Nodes (22): dynamic, metadata, TasksPage(), Avatar(), apps_web_src_modules_counter_rooms_tasks_tasks_module, Kind, TasksRoom(), remove() (+14 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.11
Nodes (27): ARM, breathes(), Crate, Gramophone(), HORN, apps_web_src_modules_music_components_gramophone_module, PLATTER, reduced() (+19 more)

### Community 2 - "engine/sections.ts"
Cohesion: 0.10
Nodes (33): manifest(), lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT (+25 more)

### Community 3 - "[locale]/page.tsx"
Cohesion: 0.18
Nodes (12): apps_web_src_app_site_locale_home_module, HomePage(), revalidate, metadata, revalidate, SurveysPage(), SeasonFeature(), apps_web_src_modules_site_components_spotlight_module (+4 more)

### Community 4 - "player.ts"
Cohesion: 0.16
Nodes (22): apps_web_src_modules_music_components_mini_module, MiniPlayer(), AudioKind, el(), getAnalyser(), idle(), initial, listeners (+14 more)

### Community 5 - "members/server.ts"
Cohesion: 0.07
Nodes (44): dynamic, MePage(), metadata, codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf() (+36 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.14
Nodes (44): generateStaticParams(), getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story (+36 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.19
Nodes (14): ArticlePage(), authorLd(), generateMetadata(), revalidate, mediaAbsoluteUrl(), ArticleBar(), BackToJournal(), ReadSentinel() (+6 more)

### Community 8 - "toFaDigits"
Cohesion: 0.10
Nodes (30): ARABIC_TO_PERSIAN, formatDate(), jalaliLong, jalaliShort, numberFmt, toFaDigits(), weekday, apps_web_src_modules_content_components_journal_module (+22 more)

### Community 9 - "og"
Cohesion: 0.13
Nodes (24): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+16 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "games.ts"
Cohesion: 0.07
Nodes (42): apps_web_src_modules_games_components_dooz_module, centre(), DoozState, DoozTable(), Player, Tag(), apps_web_src_modules_games_components_games_module, claim() (+34 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.09
Nodes (33): dynamic, GamesRoom(), metadata, SECURE_COOKIES, issuePassesAction(), replacePassAction(), revokePassAction(), getTickets() (+25 more)

### Community 13 - "counter/page.tsx"
Cohesion: 0.09
Nodes (25): dynamic, metadata, art(), dayLine(), dynamic, HELLO, hourNow(), LINE (+17 more)

### Community 14 - "PhoneCorner.tsx"
Cohesion: 0.11
Nodes (34): formatDayMonth(), formatDuration(), apps_web_src_modules_voices_components_browse_module, RowFace(), apps_web_src_modules_voices_components_listen_module, CORD_DOWN, CORD_FROM, CORD_TO (+26 more)

### Community 15 - "access.ts"
Cohesion: 0.21
Nodes (12): AnalyticsEvents, pausedKeys(), allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField() (+4 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (28): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+20 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.08
Nodes (27): apps_web_src_modules_members_components_card_module, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS (+19 more)

### Community 20 - "counter/actions.ts"
Cohesion: 0.15
Nodes (28): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+20 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.19
Nodes (12): apps_web_src_modules_site_components_harbor_module, Daypart, daypartNow(), DAYPARTS, HarborHero(), HERO_ART, cx(), Key() (+4 more)

### Community 22 - "ItemSheet.tsx"
Cohesion: 0.21
Nodes (20): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+12 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (29): ref_node_child_process, ref_node_os, ref_node_url, acquireLock(), alive(), die(), force, gamesLog (+21 more)

### Community 24 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 25 - "TodayBoard.tsx"
Cohesion: 0.09
Nodes (27): searchKey(), FA, faWord(), Haystack, latinWord(), matchScore(), skeletons(), Board (+19 more)

### Community 26 - "menu/queries.ts"
Cohesion: 0.17
Nodes (14): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), apps_web_src_modules_menu_components_menu_module, FlavorMap, SeasonPick (+6 more)

### Community 27 - "payload.config.ts"
Cohesion: 0.13
Nodes (15): Item, MEALS, Authors, group, JournalCategories, Tags, closed, EngineLog (+7 more)

### Community 28 - "kit.tsx"
Cohesion: 0.17
Nodes (10): Body(), apps_web_src_modules_counter_components_foryou_module, LogoutKey(), Sheet(), Toast, useDialog(), clock, date (+2 more)

### Community 29 - "session.ts"
Cohesion: 0.23
Nodes (15): asMedia(), MediaLike, ORIGIN, relativeUrl(), thumb(), Sheet, DeskImage, toDeskImage() (+7 more)

### Community 30 - "games.spec.ts"
Cohesion: 0.15
Nodes (7): send(), codes, phone(), tag, BASE, KEEPER, ROOMS

### Community 31 - "security.ts"
Cohesion: 0.09
Nodes (55): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), dynamic (+47 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.13
Nodes (27): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Menu (+19 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.14
Nodes (20): CLAUDE.md (project instructions for Claude), Never invent café facts (prices, address, hours), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+12 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "Voices.ts"
Cohesion: 0.16
Nodes (12): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), syncPhoto(), Voices (+4 more)

### Community 36 - "ItemCard.tsx"
Cohesion: 0.14
Nodes (21): beans(), beans(), ItemRow(), apps_web_src_modules_menu_components_itemrow_module, apps_web_src_modules_menu_components_season_module, Card(), houseCardClass, seasonCardClass (+13 more)

### Community 37 - "MenuHero.tsx"
Cohesion: 0.25
Nodes (7): Daypart, LAYERS, MenuHero(), apps_web_src_modules_menu_components_menuhero_module, TABLE_CUP, ChalkNote(), apps_web_src_modules_site_components_chalknote_module

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.19
Nodes (18): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), apps_web_src_modules_voices_components_recorder_module (+10 more)

### Community 39 - "helpers.ts"
Cohesion: 0.20
Nodes (4): pages, adminApi(), isOn(), setSeason()

### Community 40 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 41 - "passes.ts"
Cohesion: 0.11
Nodes (21): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+13 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (20): DieCard(), closeIcon, useFold(), apps_web_src_modules_menu_components_popups_module, Tray(), addToTray(), clearTray(), empty (+12 more)

### Community 43 - "[locale]/menu/page.tsx"
Cohesion: 0.12
Nodes (24): MenuListPage(), metadata, revalidate, generateMetadata(), MEAL_LABEL, MenuPage(), revalidate, everything() (+16 more)

### Community 44 - "season.ts"
Cohesion: 0.16
Nodes (25): JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), toJalali(), Row(), fa(), LENGTHS, SeasonDraft (+17 more)

### Community 45 - "PasswordForm.tsx"
Cohesion: 0.16
Nodes (14): LoginResult, PasswordResult, apps_web_src_modules_counter_components_counter_module, Eye(), JsFlag(), LockIcon(), NewLockIcon(), NightField() (+6 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (51): faMoney(), faNum(), CategoryDraft, CategoryDraftInput, deleteItemAction(), deleteShelfAction(), first(), ItemDraft (+43 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.08
Nodes (35): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), day, Detail(), EraseButton() (+27 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.16
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+4 more)

### Community 49 - "revalidate.ts"
Cohesion: 0.15
Nodes (14): href(), guardFields(), markChanged(), JOURNAL_LISTS, revalidateSite(), warmPage(), MenuChoices, SLEEVE_TONES (+6 more)

### Community 50 - "requireStaff"
Cohesion: 0.09
Nodes (28): ClosedRoom(), dynamic, metadata, dynamic, JournalRoom(), metadata, dynamic, MenuRoom() (+20 more)

### Community 51 - "Browse.tsx"
Cohesion: 0.18
Nodes (19): Browse(), Finding, START, playCounts(), PublicVoice, anyHeard(), CALM, inSection() (+11 more)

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

### Community 56 - "Crate.tsx"
Cohesion: 0.16
Nodes (15): AddSheet(), Crate(), move(), apps_web_src_modules_counter_rooms_music_crate_module, RecordSheet(), toneOf(), TONES, Turntable() (+7 more)

### Community 57 - "src/constants.ts"
Cohesion: 0.09
Nodes (25): metadata, flush(), getSource(), optedOut(), queue, sessionId(), track(), ErrorWatch() (+17 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+9 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "jalali.ts"
Cohesion: 0.38
Nodes (12): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+4 more)

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.15
Nodes (6): apps_web_src_app_payload_admin_importmap, apps_web_src_app_payload_admin_importmap_importmap, Args, Args, apps_web_src_app_payload_custom, Args

### Community 62 - "pwa.ts"
Cohesion: 0.21
Nodes (13): CounterLayout(), dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage() (+5 more)

### Community 63 - "SailNav.tsx"
Cohesion: 0.18
Nodes (10): apps_web_src_modules_site_components_chrome_module, HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader() (+2 more)

### Community 64 - "Notebook.tsx"
Cohesion: 0.06
Nodes (45): dynamic, metadata, SITE, SurveysRoom(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage() (+37 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "کار تیمی (Team workflow guide)"
Cohesion: 0.15
Nodes (19): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333) (+11 more)

### Community 67 - "reports/page.tsx"
Cohesion: 0.15
Nodes (17): dynamic, metadata, ReportsRoom(), Drizzle, getLogbook(), Logbook, Row, dayLabel() (+9 more)

### Community 68 - "engine/server.ts"
Cohesion: 0.23
Nodes (19): logoutAction(), cookieName(), currentSessionId(), getStaff, device(), engineConfigured(), engineOwner(), engineSession() (+11 more)

### Community 69 - "RichText.tsx"
Cohesion: 0.19
Nodes (10): apps_web_src_modules_content_components_article_module, Embed(), parseEmbed(), Provider, BlockNode, FigureFields, GalleryFields, QAFields (+2 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (32): metadata, apps_web_src_app_site_locale_voices_record_record_module, Cassette(), apps_web_src_modules_voices_components_cassette_module, apps_web_src_modules_voices_components_desk_module, coil(), CORD_IN, DeskState (+24 more)

### Community 71 - "Architecture doc"
Cohesion: 0.22
Nodes (11): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+3 more)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.32
Nodes (11): saveSignboardAction(), Signboard, apps_web_src_modules_counter_rooms_settings_signboard_module, fa(), SignboardRoom(), save(), weekLines(), Day (+3 more)

### Community 74 - "boot.ts"
Cohesion: 0.40
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "tehranDate"
Cohesion: 0.15
Nodes (19): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+11 more)

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.18
Nodes (6): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 81 - "menu/constants.ts"
Cohesion: 0.17
Nodes (11): MenuCategories, CupDiagram(), ING, Steam(), TasteMeter(), EMBLEM_ART, EMBLEMS, HOUR_RE (+3 more)

### Community 82 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 83 - "Surveys.ts"
Cohesion: 0.11
Nodes (20): formatSlug(), slugField(), normalizeFa(), readingMinutes(), toLatinDigits(), slugify(), articleBlocks, EmbedBlock (+12 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (21): deviceOf(), dynamic, POST(), QuestionShape, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput (+13 more)

### Community 86 - "engine.test.ts"
Cohesion: 0.15
Nodes (11): DEFAULT_MODES, Snapshot, base32(), totpAt(), RFC-6238, OWNED, RFC-6238, ref_node_crypto (+3 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SeasonLayer.tsx"
Cohesion: 0.29
Nodes (5): apps_web_src_modules_menu_components_seasonlayer_module, SeasonLayer(), SeasonMini(), SeasonPiece, SEASON_LAYERS

### Community 91 - "Dooz.ts"
Cohesion: 0.15
Nodes (12): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+4 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.15
Nodes (3): apps_web_src_modules_engine_components_repair_module, SectionGate(), SECTION_BY_ID

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "counter/layout.tsx"
Cohesion: 0.24
Nodes (8): metadata, viewport, apps_web_src_styles_global, AppFeel(), isWords(), KeyMagnet(), busy(), ServiceWorker()

### Community 96 - "keys.ts"
Cohesion: 0.10
Nodes (29): dynamic, KeysPage(), metadata, KeyBoard(), label(), NewPersonSheet(), ordered(), PersonSheet() (+21 more)

### Community 97 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 98 - "holds"
Cohesion: 0.13
Nodes (20): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+12 more)

### Community 99 - "Hall.ts"
Cohesion: 0.09
Nodes (20): port, server, clear(), Guest, GuestT, Hall, HallState, Invite (+12 more)

### Community 100 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 101 - "prices/data.ts"
Cohesion: 0.18
Nodes (11): PricesPage(), getPriceBook(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant (+3 more)

### Community 102 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.25
Nodes (8): Blue Card guest profile (کارت آبی), Path B: invite only where it pays off, /me «کارت من» page, member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.14
Nodes (17): dynamic, EnginePage(), metadata, unlockAction(), apps_web_src_modules_engine_components_engine_module, EngineDoor(), apps_web_src_modules_engine_components_watch_module, fa() (+9 more)

### Community 104 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 106 - "pre-commit"
Cohesion: 0.50
Nodes (3): pre-commit script, GRAPHIFY_MAX_WORKERS, PYTHONHASHSEED

### Community 107 - "PricesRoom.tsx"
Cohesion: 0.13
Nodes (27): isMissing(), apps_web_src_modules_counter_rooms_prices_ledger_module, parseThousands(), Prices, roundTo(), showThousands(), Bulk, dayOf() (+19 more)

### Community 108 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 109 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 110 - "proxy.ts"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 112 - "site.ts"
Cohesion: 0.18
Nodes (18): robots(), apps_web_src_app_site_locale_about_about_module, AboutPage(), revalidate, JournalPage(), metadata, revalidate, metadata (+10 more)

### Community 113 - "next.config.ts"
Cohesion: 0.25
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 114 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (12): Adding a staff area: key -> door -> room -> collection access, Adding future modules (store, artists, events, membership), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room) (+4 more)

### Community 117 - "llms.ts"
Cohesion: 0.24
Nodes (9): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+1 more)

### Community 119 - "members/collections.ts"
Cohesion: 0.18
Nodes (9): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+1 more)

### Community 122 - "[locale]/layout.tsx"
Cohesion: 0.25
Nodes (11): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), swUrl(), getPriceRange (+3 more)

### Community 123 - "tasks/actions.ts"
Cohesion: 0.29
Nodes (10): ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput, seenNotesAction() (+2 more)

### Community 126 - "Shell.tsx"
Cohesion: 0.12
Nodes (26): dynamic, LoginPage(), metadata, safeNext(), MePage(), badgesAction(), BadgeContext, Badges (+18 more)

### Community 127 - "MenuItems.ts"
Cohesion: 0.20
Nodes (8): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), DIET_TAGS, INGREDIENTS, ITEM_STATUS

### Community 128 - "season.spec.ts"
Cohesion: 0.31
Nodes (8): addMonths(), monthsRange(), MONTH_THEMES, lastYear, MORE, now, OFF, thisMonth

### Community 130 - "import-music.ts"
Cohesion: 0.39
Nodes (6): ctx(), dirname, run(), sleeveImage(), MUSIC, ref_fs

### Community 132 - "tehran.ts"
Cohesion: 0.38
Nodes (4): dynamic, metadata, TodayRoom(), tehranDayLine()

### Community 137 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 140 - "LiveRefresh.tsx"
Cohesion: 0.50
Nodes (4): firstAnswer, heard(), LIVE_EVENT, LiveRefresh()

### Community 142 - "voices-unpublish.test.ts"
Cohesion: 0.67
Nodes (3): fakeReq(), revalidateSite, runAfterChange()

### Community 149 - "home/data.ts"
Cohesion: 0.12
Nodes (23): dynamic, HomeRoom(), metadata, daysBetween(), getShelf(), idOf(), Pick, SeasonSheet (+15 more)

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
- **675 isolated node(s):** `name`, `version`, `private`, `type`, `description` (+670 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `notes.ts`, `[locale]/page.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `og`, `TicketBooth.tsx`, `counter/actions.ts`, `home/data.ts`, `menu/queries.ts`, `session.ts`, `security.ts`, `passes.ts`, `[locale]/menu/page.tsx`, `season.ts`, `MenuDesk.tsx`, `Booth.tsx`, `requireStaff`, `Browse.tsx`, `route.tsx`, `Crate.tsx`, `Notebook.tsx`, `reports/page.tsx`, `engine/server.ts`, `SignboardRoom.tsx`, `boot.ts`, `contracts/src/index.ts`, `keys.ts`, `prices/data.ts`, `engine/page.tsx`, `llms.ts`, `[locale]/layout.tsx`, `tasks/actions.ts`, `Shell.tsx`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `Gramophone.tsx`, `[locale]/page.tsx`, `journal/[slug]/page.tsx`, `og`, `games.ts`, `TicketBooth.tsx`, `counter/page.tsx`, `PhoneCorner.tsx`, `MyCard.tsx`, `home/data.ts`, `ItemSheet.tsx`, `menu/queries.ts`, `games.spec.ts`, `MenuExperience.tsx`, `ItemCard.tsx`, `VoiceRecorder.tsx`, `trayStore.ts`, `season.ts`, `Browse.tsx`, `route.tsx`, `src/constants.ts`, `RecordFlow.tsx`, `menu/constants.ts`, `Surveys.ts`, `engine/page.tsx`, `Shell.tsx`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `کار تیمی (Team workflow guide)`, `tehran.ts`, `getPayloadClient`, `Architecture doc`, `proxy.ts`, `اتاق‌ها (staff rooms, one per door)`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `kit.tsx`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _675 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `notes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11965811965811966 - nodes in this community are weakly interconnected._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10804597701149425 - nodes in this community are weakly interconnected._