# Graph Report - Abi Cafe  (2026-10-15)

## Corpus Check
- 455 files · ~238,571 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2765 nodes · 6936 edges · 163 communities (141 shown, 22 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `875c69c3`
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
- toFaDigits
- jsonld.tsx
- dependencies
- HallView.tsx
- TicketBooth.tsx
- counter/page.tsx
- StaffNotes.ts
- access.ts
- compilerOptions
- PageLoading.tsx
- journal/actions.ts
- home/data.ts
- counter/actions.ts
- HarborHero.tsx
- formatPrice
- preview-main.mjs
- games/package.json
- faNum
- menu/queries.ts
- payload.ts
- [locale]/games/page.tsx
- proxy.ts
- persian.ts
- json
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Voices.ts
- games.ts
- MenuHero.tsx
- src/constants.ts
- helpers.ts
- WritingDesk.tsx
- llms.ts
- trayStore.ts
- [locale]/menu/page.tsx
- season.ts
- PasswordForm.tsx
- MenuDesk.tsx
- Booth.tsx
- seed.ts
- payload.config.ts
- session.ts
- ref_vitest
- contracts/package.json
- compilerOptions
- card/shape.ts
- devDependencies
- Crate.tsx
- track
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- Notebook.tsx
- (payload)/layout.tsx
- ItemCard.tsx
- passes.ts
- jalali.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- Logbook.tsx
- engine/server.ts
- SailNav.tsx
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- engine/sections.ts
- update.sh
- live.ts
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- games/actions.ts
- keys.ts
- MyCard.tsx
- site.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- contracts/src/index.ts
- Surveys.ts
- setup-password.sh
- tokens/package.json
- Users.ts
- members/me/route.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- Posts.ts
- members/collections.ts
- web/package.json
- useHall.ts
- Hall.ts
- [locale]/page.tsx
- MenuItems.ts
- Blue Card guest profile (کارت آبی)
- engine/page.tsx
- persianText.ts
- اتاق‌ها (staff rooms, one per door)
- pre-commit
- PricesRoom.tsx
- Morning daily job (archive board, expire sold-out, roll up stats)
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- ModerationPanel.tsx
- migrations/index.ts
- sfx.ts
- next.config.ts
- install.sh
- engine-setup.mjs
- [locale]/layout.tsx
- SeasonLayer.tsx
- serverErrors.ts
- Shell.tsx
- install-git-hooks.sh
- [...slug]/route.ts
- cdn-mode.sh
- engine-setup.sh
- shot.mjs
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
- seo.ts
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
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `Adding a staff area: key -> door -> room -> collection access` --semantically_similar_to--> `Adding future modules (store, artists, events, membership)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/architecture.md

## Import Cycles
- None detected.

## Communities (163 total, 22 thin omitted)

### Community 0 - "notes.ts"
Cohesion: 0.08
Nodes (33): dynamic, metadata, TasksPage(), tehranDate(), Body(), ForYou(), mark(), apps_web_src_modules_counter_components_foryou_module (+25 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, apps_web_src_modules_music_components_gramophone_module, PLATTER, reduced() (+41 more)

### Community 2 - "EngineRoom.tsx"
Cohesion: 0.13
Nodes (21): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+13 more)

### Community 3 - "Tapes.tsx"
Cohesion: 0.10
Nodes (45): formatDayMonth(), formatDuration(), Browse(), Finding, apps_web_src_modules_voices_components_browse_module, RowFace(), START, apps_web_src_modules_voices_components_listen_module (+37 more)

### Community 4 - "security.ts"
Cohesion: 0.10
Nodes (36): deviceOf(), dynamic, POST(), dynamic, POST(), POST(), dynamic, POST() (+28 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (37): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+29 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.11
Nodes (56): getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+48 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (26): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), MediaLike, formatDate() (+18 more)

### Community 8 - "toFaDigits"
Cohesion: 0.13
Nodes (23): toFaDigits(), SignIn(), send(), verify(), Stamps(), apps_web_src_modules_site_components_footer_module, clockFa(), DAY_FA (+15 more)

### Community 9 - "jsonld.tsx"
Cohesion: 0.16
Nodes (28): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+20 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.12
Nodes (19): apps_web_src_modules_games_components_dooz_module, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+11 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.10
Nodes (18): LogoutKey(), Ticket, at(), Batch, clock, dayKey, PrintStrip(), Showcase() (+10 more)

### Community 13 - "counter/page.tsx"
Cohesion: 0.10
Nodes (20): dynamic, art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata (+12 more)

### Community 14 - "StaffNotes.ts"
Cohesion: 0.24
Nodes (7): isStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes

### Community 15 - "access.ts"
Cohesion: 0.18
Nodes (13): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField() (+5 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "journal/actions.ts"
Cohesion: 0.15
Nodes (21): LAYOUTS, openStoryAction(), saveStoryAction(), Story, blockNode(), el(), FigureImage, imageOf() (+13 more)

### Community 19 - "home/data.ts"
Cohesion: 0.12
Nodes (24): daysBetween(), getShelf(), idOf(), Pick, SeasonSheet, Shelf, thumb(), Window (+16 more)

### Community 20 - "counter/actions.ts"
Cohesion: 0.11
Nodes (36): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+28 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.19
Nodes (12): apps_web_src_modules_site_components_harbor_module, Daypart, daypartNow(), DAYPARTS, HarborHero(), HERO_ART, cx(), Key() (+4 more)

### Community 22 - "formatPrice"
Cohesion: 0.15
Nodes (27): formatPrice(), lockScroll(), unlockScroll(), ChoiceGroupVM, ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable (+19 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (29): ref_node_child_process, ref_node_os, ref_node_url, acquireLock(), alive(), die(), force, gamesLog (+21 more)

### Community 24 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 25 - "faNum"
Cohesion: 0.08
Nodes (31): FA, faWord(), Haystack, latinWord(), matchScore(), skeletons(), faNum(), CategoriesSheet() (+23 more)

### Community 26 - "menu/queries.ts"
Cohesion: 0.10
Nodes (27): CupDiagram(), ING, Steam(), TasteMeter(), clamp(), Filter, FlavorMap(), toPos() (+19 more)

### Community 27 - "payload.ts"
Cohesion: 0.21
Nodes (14): asMedia(), ORIGIN, relativeUrl(), getPriceBook(), Drizzle, getLogbook(), Row, BoardCategory (+6 more)

### Community 28 - "[locale]/games/page.tsx"
Cohesion: 0.23
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 29 - "proxy.ts"
Cohesion: 0.21
Nodes (13): sectionOfPath(), ensureEngine(), guestMode(), guestModeNow(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS (+5 more)

### Community 30 - "persian.ts"
Cohesion: 0.23
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), searchKey(), toLatinDigits() (+2 more)

### Community 31 - "json"
Cohesion: 0.14
Nodes (20): dynamic, MISSES, POST(), dynamic, POST(), dynamic, MISSES, POST() (+12 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.15
Nodes (24): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Ink (+16 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (18): CLAUDE.md (project instructions for Claude), Never invent café facts (prices, address, hours), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+10 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "Voices.ts"
Cohesion: 0.13
Nodes (18): href(), markChanged(), JOURNAL_LISTS, revalidateSite(), warmPage(), SLEEVE_TONES, Tracks, audit (+10 more)

### Community 36 - "games.ts"
Cohesion: 0.14
Nodes (16): GamePasses, apps_web_src_modules_games_components_games_module, claim(), Door(), go(), ERRORS, GuestPass, Naming() (+8 more)

### Community 37 - "MenuHero.tsx"
Cohesion: 0.25
Nodes (7): Daypart, LAYERS, MenuHero(), apps_web_src_modules_menu_components_menuhero_module, TABLE_CUP, ChalkNote(), apps_web_src_modules_site_components_chalknote_module

### Community 38 - "src/constants.ts"
Cohesion: 0.10
Nodes (35): getSource(), apps_web_src_modules_surveys_components_survey_module, Answers, Question(), Stage, SurveyRunner(), analyse(), fetchToken() (+27 more)

### Community 39 - "helpers.ts"
Cohesion: 0.09
Nodes (11): pages, OWNED, codes, phone(), tag, adminApi(), BASE, isOn() (+3 more)

### Community 40 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (26): Block, Desk, getWritingDesk(), idOf(), Sheet, apps_web_src_modules_counter_rooms_journal_desk_module, BlockView(), dayOf() (+18 more)

### Community 41 - "llms.ts"
Cohesion: 0.18
Nodes (12): GET(), revalidate, GET(), revalidate, computeReadingTime(), lexicalToPlainText(), LexNode, hoursLine() (+4 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.19
Nodes (19): DieCard(), closeIcon, useFold(), apps_web_src_modules_menu_components_popups_module, Tray(), addToTray(), clearTray(), empty (+11 more)

### Community 43 - "[locale]/menu/page.tsx"
Cohesion: 0.11
Nodes (31): asset(), Card, cardFor(), drawable(), GET(), MenuListPage(), metadata, revalidate (+23 more)

### Community 44 - "season.ts"
Cohesion: 0.16
Nodes (27): addMonths(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), monthsRange(), toJalali(), fa(), LENGTHS (+19 more)

### Community 45 - "PasswordForm.tsx"
Cohesion: 0.14
Nodes (15): LoginResult, PasswordResult, apps_web_src_modules_counter_components_counter_module, Eye(), JsFlag(), PenIcon(), LockIcon(), NewLockIcon() (+7 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.08
Nodes (31): faMoney(), Desk, DeskCategory, DeskItem, DeskShelf, apps_web_src_modules_counter_rooms_menu_ledger_module, blank(), ING (+23 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.10
Nodes (28): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), day, Detail(), EraseButton() (+20 more)

### Community 48 - "seed.ts"
Cohesion: 0.05
Nodes (50): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+42 more)

### Community 49 - "payload.config.ts"
Cohesion: 0.11
Nodes (17): Item, MEALS, AnalyticsEvents, Authors, group, JournalCategories, Tags, closed (+9 more)

### Community 50 - "session.ts"
Cohesion: 0.07
Nodes (42): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+34 more)

### Community 51 - "ref_vitest"
Cohesion: 0.15
Nodes (14): port, server, token(), until(), wait(), fakeReq(), revalidateSite, runAfterChange() (+6 more)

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

### Community 56 - "Crate.tsx"
Cohesion: 0.18
Nodes (15): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet(), Crate() (+7 more)

### Community 57 - "track"
Cohesion: 0.12
Nodes (19): metadata, defaultLocale, useSitePath(), AnalyticsTracker(), flush(), optedOut(), queue, sessionId() (+11 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+9 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "Notebook.tsx"
Cohesion: 0.06
Nodes (50): dynamic, metadata, SITE, SurveysRoom(), metadata, revalidate, SurveysPage(), generateMetadata() (+42 more)

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.15
Nodes (6): apps_web_src_app_payload_admin_importmap, apps_web_src_app_payload_admin_importmap_importmap, Args, Args, apps_web_src_app_payload_custom, Args

### Community 62 - "ItemCard.tsx"
Cohesion: 0.21
Nodes (15): apps_web_src_modules_menu_components_season_module, Card(), houseCardClass, seasonCardClass, SeasonDress(), SeasonFeature(), SeasonLeft(), SeasonPick (+7 more)

### Community 63 - "passes.ts"
Cohesion: 0.18
Nodes (19): dynamic, POST(), dynamic, GET(), cleanFa(), apiGate(), Claim, claimPass() (+11 more)

### Community 64 - "jalali.ts"
Cohesion: 0.38
Nodes (12): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+4 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "کار تیمی (Team workflow guide)"
Cohesion: 0.15
Nodes (19): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333) (+11 more)

### Community 67 - "Logbook.tsx"
Cohesion: 0.24
Nodes (11): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), apps_web_src_modules_counter_rooms_reports_logbook_module, smooth() (+3 more)

### Community 68 - "engine/server.ts"
Cohesion: 0.24
Nodes (15): device(), engineConfigured(), engineOwner(), log(), OWNER(), same(), SESSION_MINUTES, sessionKey() (+7 more)

### Community 69 - "SailNav.tsx"
Cohesion: 0.18
Nodes (10): apps_web_src_modules_site_components_chrome_module, HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader() (+2 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (28): Cassette(), apps_web_src_modules_voices_components_cassette_module, apps_web_src_modules_voices_components_desk_module, coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+20 more)

### Community 71 - "Architecture doc"
Cohesion: 0.20
Nodes (12): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, i18n / RTL (Persian default locale, clean URLs, logical properties), Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants) (+4 more)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.32
Nodes (11): saveSignboardAction(), Signboard, apps_web_src_modules_counter_rooms_settings_signboard_module, fa(), SignboardRoom(), save(), weekLines(), Day (+3 more)

### Community 74 - "engine/sections.ts"
Cohesion: 0.14
Nodes (25): manifest(), bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), CounterMode, DEFAULT_MODES (+17 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "live.ts"
Cohesion: 0.29
Nodes (11): dynamic, GET(), bumpLive(), g, KEY, lastChange(), LiveState, liveVersion() (+3 more)

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.18
Nodes (6): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "games/actions.ts"
Cohesion: 0.29
Nodes (12): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, ticketOf(), TicketState, joinBase(), joinUrl() (+4 more)

### Community 81 - "keys.ts"
Cohesion: 0.15
Nodes (18): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, PersonVM, onThisSite() (+10 more)

### Community 82 - "MyCard.tsx"
Cohesion: 0.10
Nodes (19): apps_web_src_modules_members_components_card_module, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS (+11 more)

### Community 83 - "site.ts"
Cohesion: 0.16
Nodes (14): robots(), apps_web_src_app_site_locale_about_about_module, AboutPage(), generateMetadata(), revalidate, metadata, revalidate, VoicesPage() (+6 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.16
Nodes (12): analyticsEventSchema, answerValueSchema, GuestNameInput, packages_contracts_src_index_isallowedaudiomime, MemberProfileInput, packages_contracts_src_index_questionshape, spamGuard, SurveyResponseInput (+4 more)

### Community 86 - "Surveys.ts"
Cohesion: 0.16
Nodes (11): formatSlug(), slugField(), MenuCategories, EMBLEMS, HOUR_RE, INKS, common, options (+3 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "Users.ts"
Cohesion: 0.18
Nodes (12): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+4 more)

### Community 91 - "members/me/route.ts"
Cohesion: 0.25
Nodes (11): DELETE(), dynamic, GET(), dynamic, MePage(), metadata, currentMember(), deleteMember() (+3 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.15
Nodes (3): apps_web_src_modules_engine_components_repair_module, SectionGate(), SECTION_BY_ID

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "Posts.ts"
Cohesion: 0.20
Nodes (9): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit, Posts (+1 more)

### Community 96 - "members/collections.ts"
Cohesion: 0.18
Nodes (9): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, VoicePhotos (+1 more)

### Community 97 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 98 - "useHall.ts"
Cohesion: 0.24
Nodes (10): Invite, Invite, Line, Outgoing, Table, toList(), useHall(), connect() (+2 more)

### Community 99 - "Hall.ts"
Cohesion: 0.08
Nodes (20): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+12 more)

### Community 100 - "[locale]/page.tsx"
Cohesion: 0.21
Nodes (9): apps_web_src_app_site_locale_home_module, generateMetadata(), HomePage(), revalidate, DAY_FA, OpeningHours(), apps_web_src_modules_site_components_spotlight_module, SpotlightWall() (+1 more)

### Community 101 - "MenuItems.ts"
Cohesion: 0.22
Nodes (7): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), INGREDIENTS, ITEM_STATUS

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
Cohesion: 0.14
Nodes (14): Adding a staff area: key -> door -> room -> collection access, Adding future modules (store, artists, events, membership), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export) (+6 more)

### Community 106 - "pre-commit"
Cohesion: 0.50
Nodes (3): pre-commit script, GRAPHIFY_MAX_WORKERS, PYTHONHASHSEED

### Community 107 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (33): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), apps_web_src_modules_counter_rooms_prices_ledger_module (+25 more)

### Community 108 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (9): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement) (+1 more)

### Community 109 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 112 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 113 - "next.config.ts"
Cohesion: 0.25
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 119 - "engine-setup.mjs"
Cohesion: 0.50
Nodes (3): ref_node_module, bytes, require

### Community 122 - "[locale]/layout.tsx"
Cohesion: 0.06
Nodes (44): CounterLayout(), metadata, viewport, dynamic, GET(), displayFa, displayLatin, fontVariables (+36 more)

### Community 123 - "SeasonLayer.tsx"
Cohesion: 0.29
Nodes (5): apps_web_src_modules_menu_components_seasonlayer_module, SeasonLayer(), SeasonMini(), SeasonPiece, SEASON_LAYERS

### Community 126 - "Shell.tsx"
Cohesion: 0.09
Nodes (36): dynamic, LoginPage(), metadata, safeNext(), dynamic, MePage(), metadata, badgesAction() (+28 more)

### Community 132 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 164 - "seo.ts"
Cohesion: 0.20
Nodes (5): metadata, metadata, apps_web_src_app_site_locale_voices_record_record_module, OG_IMAGE, OpenGraph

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
- **Why does `getPayloadClient` connect `getPayloadClient` to `notes.ts`, `Tapes.tsx`, `security.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `jsonld.tsx`, `journal/actions.ts`, `home/data.ts`, `counter/actions.ts`, `menu/queries.ts`, `payload.ts`, `json`, `WritingDesk.tsx`, `llms.ts`, `[locale]/menu/page.tsx`, `session.ts`, `Crate.tsx`, `Notebook.tsx`, `passes.ts`, `engine/server.ts`, `SignboardRoom.tsx`, `engine/sections.ts`, `games/actions.ts`, `keys.ts`, `site.ts`, `members/me/route.ts`, `[locale]/page.tsx`, `engine/page.tsx`, `PricesRoom.tsx`, `[locale]/layout.tsx`, `Shell.tsx`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `Gramophone.tsx`, `Tapes.tsx`, `journal/[slug]/page.tsx`, `jsonld.tsx`, `TicketBooth.tsx`, `home/data.ts`, `formatPrice`, `menu/queries.ts`, `persian.ts`, `MenuExperience.tsx`, `games.ts`, `src/constants.ts`, `trayStore.ts`, `[locale]/menu/page.tsx`, `season.ts`, `Notebook.tsx`, `ItemCard.tsx`, `RecordFlow.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `engine/page.tsx`, `Shell.tsx`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Why does `Shared hot-spot files (coordinate before editing)` connect `کار تیمی (Team workflow guide)` to `CLAUDE.md (project instructions for Claude)`, `keys.ts`, `next.config.ts`, `payload.config.ts`, `proxy.ts`, `Shell.tsx`?**
  _High betweenness centrality (0.037) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _661 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `notes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07641196013289037 - nodes in this community are weakly interconnected._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07532467532467532 - nodes in this community are weakly interconnected._