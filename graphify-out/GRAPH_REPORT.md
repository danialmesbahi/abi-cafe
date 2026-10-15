# Graph Report - Abi Cafe  (2026-10-15)

## Corpus Check
- 457 files · ~240,564 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2786 nodes · 6983 edges · 177 communities (154 shown, 23 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c8e51b32`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- TasksRoom.tsx
- Gramophone.tsx
- engine/sections.ts
- surveys/queries.ts
- [locale]/menu/page.tsx
- members/server.ts
- actor
- journal/[slug]/page.tsx
- SiteFooter.tsx
- jsonld.tsx
- dependencies
- HallView.tsx
- TicketBooth.tsx
- counter/page.tsx
- PhoneCorner.tsx
- access.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- counter/actions.ts
- [locale]/page.tsx
- menu/queries.ts
- preview-main.mjs
- games/package.json
- faNum
- toFaDigits
- payload.config.ts
- useToast
- home/data.ts
- members.ts
- security.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Voices.ts
- ItemRow.tsx
- MenuHero.tsx
- src/constants.ts
- helpers.ts
- seed.ts
- passes.ts
- trayStore.ts
- route.tsx
- season.ts
- getPayloadClient
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- globals.ts
- session.ts
- Browse.tsx
- contracts/package.json
- compilerOptions
- EngineRoom.tsx
- devDependencies
- Crate.tsx
- games.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- keys.ts
- (payload)/layout.tsx
- pwa.ts
- SailNav.tsx
- Surveys.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- reports/page.tsx
- engine/server.ts
- games/actions.ts
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- persian.ts
- update.sh
- revalidate.ts
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- matchScore
- menu/constants.ts
- qr.ts
- Posts.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- contracts/src/index.ts
- voices-unpublish.test.ts
- setup-password.sh
- tokens/package.json
- useHall.ts
- Dooz.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- gameToken.ts
- notes.ts
- web/package.json
- StaffNotes.ts
- Hall.ts
- tokens/src/index.ts
- journal/actions.ts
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
- games.spec.ts
- members/collections.ts
- [locale]/layout.tsx
- FlavorMap.tsx
- serverErrors.ts
- Shell.tsx
- [locale]/games/page.tsx
- import-music.ts
- tasks/actions.ts
- install-git-hooks.sh
- sfx.ts
- cdn-mode.sh
- engine-setup.sh
- InstallApp.tsx
- shot.mjs
- demo-meals.ts
- LiveRefresh.tsx
- Never invent café facts (prices, address, hours)
- offSections
- [...slug]/route.ts
- ModerationPanel.tsx
- engine-setup.mjs
- ShopWindow.tsx
- @abi/tokens
- AGENTS.md
- @colyseus/sdk
- off-menu-to-menu.ts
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
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md

## Import Cycles
- None detected.

## Communities (177 total, 23 thin omitted)

### Community 0 - "TasksRoom.tsx"
Cohesion: 0.11
Nodes (17): Body(), apps_web_src_modules_counter_components_foryou_module, Avatar(), apps_web_src_modules_counter_rooms_tasks_tasks_module, Kind, TasksRoom(), remove(), send() (+9 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, apps_web_src_modules_music_components_gramophone_module, PLATTER, reduced() (+41 more)

### Community 2 - "engine/sections.ts"
Cohesion: 0.19
Nodes (19): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), CounterMode, DEFAULT_MODES, GUEST_MODES (+11 more)

### Community 3 - "surveys/queries.ts"
Cohesion: 0.18
Nodes (14): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+6 more)

### Community 4 - "[locale]/menu/page.tsx"
Cohesion: 0.14
Nodes (20): apps_web_src_app_site_locale_about_about_module, generateMetadata(), revalidate, generateMetadata(), generateMetadata(), MEAL_LABEL, revalidate, metadata (+12 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (41): dynamic, POST(), DELETE(), dynamic, GET(), dynamic, MePage(), metadata (+33 more)

### Community 6 - "actor"
Cohesion: 0.20
Nodes (21): saveWindowAction(), uploadPictureAction(), adjust(), bulkPriceAction(), clean(), setPriceAction(), setShelfPricesAction(), actor() (+13 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (25): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, MenuPage(), mediaAbsoluteUrl(), ArticleBar() (+17 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.22
Nodes (14): apps_web_src_modules_site_components_footer_module, clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant() (+6 more)

### Community 9 - "jsonld.tsx"
Cohesion: 0.13
Nodes (29): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, JournalPage() (+21 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.11
Nodes (19): apps_web_src_modules_games_components_dooz_module, centre(), DoozState, DoozTable(), Player, Tag(), Naming(), GameGlyph() (+11 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.10
Nodes (18): LogoutKey(), at(), Batch, clock, dayKey, PrintStrip(), Showcase(), showCode() (+10 more)

### Community 13 - "counter/page.tsx"
Cohesion: 0.08
Nodes (32): ClosedRoom(), dynamic, metadata, dynamic, MePage(), metadata, art(), dayLine() (+24 more)

### Community 14 - "PhoneCorner.tsx"
Cohesion: 0.11
Nodes (38): formatDayMonth(), formatDuration(), apps_web_src_modules_voices_components_browse_module, RowFace(), apps_web_src_modules_voices_components_listen_module, CORD_DOWN, CORD_FROM, CORD_TO (+30 more)

### Community 15 - "access.ts"
Cohesion: 0.11
Nodes (20): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField() (+12 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (26): dynamic, JournalRoom(), metadata, Block, Desk, getWritingDesk(), idOf(), Sheet (+18 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.09
Nodes (22): apps_web_src_modules_members_components_card_module, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS (+14 more)

### Community 20 - "counter/actions.ts"
Cohesion: 0.06
Nodes (53): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+45 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.10
Nodes (23): apps_web_src_app_site_locale_home_module, generateMetadata(), HomePage(), revalidate, SeasonPick, EMBLEM_ART, apps_web_src_modules_site_components_harbor_module, Daypart (+15 more)

### Community 22 - "menu/queries.ts"
Cohesion: 0.13
Nodes (33): formatPrice(), lockScroll(), unlockScroll(), ChoiceGroupVM, ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable (+25 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.13
Nodes (30): ref_node_child_process, ref_node_fs, ref_node_os, ref_node_url, acquireLock(), alive(), die(), force (+22 more)

### Community 24 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 25 - "faNum"
Cohesion: 0.11
Nodes (20): faNum(), CategoriesSheet(), CategoryEditor(), LayerDesigner(), Slider(), Board, BoardItem, apps_web_src_modules_counter_rooms_today_today_module (+12 more)

### Community 26 - "toFaDigits"
Cohesion: 0.20
Nodes (12): toFaDigits(), apps_web_src_modules_menu_components_choicepop_module, CupDiagram(), ING, Steam(), TasteMeter(), DieCard(), TAG_LABEL (+4 more)

### Community 27 - "payload.config.ts"
Cohesion: 0.11
Nodes (19): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+11 more)

### Community 28 - "useToast"
Cohesion: 0.17
Nodes (14): ForYou(), mark(), NameEditor(), PenIcon(), useToast(), blankQ(), Builder(), dayOf() (+6 more)

### Community 29 - "home/data.ts"
Cohesion: 0.16
Nodes (20): dynamic, metadata, TodayRoom(), daysBetween(), asMedia(), MediaLike, ORIGIN, relativeUrl() (+12 more)

### Community 30 - "members.ts"
Cohesion: 0.12
Nodes (21): dynamic, MISSES, SignIn(), send(), verify(), phone(), Guests room (guests key, wooden card catalogue), members collection (phoneKey HMAC, phoneSealed AES-GCM) (+13 more)

### Community 31 - "security.ts"
Cohesion: 0.11
Nodes (42): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+34 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.13
Nodes (27): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Menu (+19 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (18): CLAUDE.md (project instructions for Claude), Secrets and per-developer local data rules, docker-compose.yml (local infra), SeaweedFS S3 gateway service (:8333), S3-compatible object storage for images/audio (access-checked voice file route), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist) (+10 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "Voices.ts"
Cohesion: 0.21
Nodes (11): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, MOOD_LABELS, PUBLIC_STATUSES (+3 more)

### Community 36 - "ItemRow.tsx"
Cohesion: 0.16
Nodes (18): beans(), apps_web_src_modules_menu_components_itemrow_module, apps_web_src_modules_menu_components_season_module, Card(), houseCardClass, seasonCardClass, SeasonDress(), SeasonFeature() (+10 more)

### Community 37 - "MenuHero.tsx"
Cohesion: 0.25
Nodes (7): Daypart, LAYERS, MenuHero(), apps_web_src_modules_menu_components_menuhero_module, TABLE_CUP, ChalkNote(), apps_web_src_modules_site_components_chalknote_module

### Community 38 - "src/constants.ts"
Cohesion: 0.07
Nodes (46): metadata, flush(), getSource(), optedOut(), queue, sessionId(), track(), ErrorWatch() (+38 more)

### Community 39 - "helpers.ts"
Cohesion: 0.20
Nodes (4): pages, adminApi(), isOn(), setSeason()

### Community 40 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 41 - "passes.ts"
Cohesion: 0.16
Nodes (19): dynamic, POST(), dynamic, GET(), cleanFa(), SECURE_COOKIES, Claim, claimPass() (+11 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.25
Nodes (16): Tray(), addToTray(), clearTray(), empty, lines, listeners, load(), save() (+8 more)

### Community 43 - "route.tsx"
Cohesion: 0.19
Nodes (15): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+7 more)

### Community 44 - "season.ts"
Cohesion: 0.10
Nodes (42): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+34 more)

### Community 45 - "getPayloadClient"
Cohesion: 0.17
Nodes (23): getPayloadClient, CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction(), first(), ItemDraft (+15 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.08
Nodes (33): faMoney(), Desk, DeskCategory, DeskItem, DeskShelf, apps_web_src_modules_counter_rooms_menu_ledger_module, blank(), ING (+25 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.09
Nodes (30): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), day, Detail(), EraseButton() (+22 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.16
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+4 more)

### Community 49 - "globals.ts"
Cohesion: 0.33
Nodes (6): group, HomePage, SiteSettings, HOME_SECTION_LABELS, HOME_SECTIONS, homeOrder()

### Community 50 - "session.ts"
Cohesion: 0.07
Nodes (42): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, KeysPage() (+34 more)

### Community 51 - "Browse.tsx"
Cohesion: 0.21
Nodes (15): Browse(), Finding, START, anyHeard(), CALM, inSection(), matches(), Section (+7 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+9 more)

### Community 54 - "EngineRoom.tsx"
Cohesion: 0.12
Nodes (22): lockAction(), setModeAction(), SwitchResult, unlockAction(), apps_web_src_modules_engine_components_engine_module, EngineDoor(), clock, COUNTER_HINT (+14 more)

### Community 55 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 56 - "Crate.tsx"
Cohesion: 0.18
Nodes (16): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+8 more)

### Community 57 - "games.ts"
Cohesion: 0.16
Nodes (15): GamePasses, apps_web_src_modules_games_components_games_module, claim(), Door(), go(), ERRORS, GuestPass, AVATARS (+7 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys) (+9 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "keys.ts"
Cohesion: 0.12
Nodes (22): offKeys(), audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL (+14 more)

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.15
Nodes (6): apps_web_src_app_payload_admin_importmap, apps_web_src_app_payload_admin_importmap_importmap, Args, Args, apps_web_src_app_payload_custom, Args

### Community 62 - "pwa.ts"
Cohesion: 0.22
Nodes (12): CounterLayout(), dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage() (+4 more)

### Community 63 - "SailNav.tsx"
Cohesion: 0.18
Nodes (10): apps_web_src_modules_site_components_chrome_module, HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader() (+2 more)

### Community 64 - "Surveys.ts"
Cohesion: 0.07
Nodes (37): apps_web_src_modules_content_components_article_module, Embed(), parseEmbed(), Provider, BlockNode, FigureFields, GalleryFields, QAFields (+29 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (16): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod) (+8 more)

### Community 67 - "reports/page.tsx"
Cohesion: 0.15
Nodes (17): dynamic, metadata, ReportsRoom(), Drizzle, getLogbook(), Logbook, Row, dayLabel() (+9 more)

### Community 68 - "engine/server.ts"
Cohesion: 0.18
Nodes (18): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+10 more)

### Community 69 - "games/actions.ts"
Cohesion: 0.24
Nodes (14): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+6 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (25): metadata, apps_web_src_app_site_locale_voices_record_record_module, Cassette(), apps_web_src_modules_voices_components_cassette_module, apps_web_src_modules_voices_components_desk_module, coil(), CORD_IN, DeskState (+17 more)

### Community 71 - "Architecture doc"
Cohesion: 0.18
Nodes (13): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+5 more)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.32
Nodes (11): saveSignboardAction(), Signboard, apps_web_src_modules_counter_rooms_settings_signboard_module, fa(), SignboardRoom(), save(), weekLines(), Day (+3 more)

### Community 74 - "persian.ts"
Cohesion: 0.21
Nodes (9): formatSlug(), slugField(), ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, weekday (+1 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "revalidate.ts"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.18
Nodes (6): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), Haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 81 - "menu/constants.ts"
Cohesion: 0.43
Nodes (5): MenuCategories, EMBLEMS, HOUR_RE, INKS, MEALS

### Community 82 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 83 - "Posts.ts"
Cohesion: 0.20
Nodes (10): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+2 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.13
Nodes (16): analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, packages_contracts_src_index_isallowedaudiomime, memberCodeSchema, MemberProfileInput, packages_contracts_src_index_questionshape (+8 more)

### Community 86 - "voices-unpublish.test.ts"
Cohesion: 0.67
Nodes (3): fakeReq(), revalidateSite, runAfterChange()

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "useHall.ts"
Cohesion: 0.20
Nodes (12): Invite, Closed, Invite, Line, Outgoing, Table, toList(), useHall() (+4 more)

### Community 91 - "Dooz.ts"
Cohesion: 0.15
Nodes (12): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+4 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.14
Nodes (4): apps_web_src_modules_engine_components_repair_module, SectionGate(), SECTION_BY_ID, guestMode()

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "gameToken.ts"
Cohesion: 0.18
Nodes (11): port, server, token(), until(), wait(), gamesSecret(), sign(), signGuestToken() (+3 more)

### Community 96 - "notes.ts"
Cohesion: 0.26
Nodes (12): dynamic, metadata, TasksPage(), tehranDate(), dayFor(), getTasksBoard(), idOf(), namesOf() (+4 more)

### Community 97 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 98 - "StaffNotes.ts"
Cohesion: 0.19
Nodes (10): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes (+2 more)

### Community 99 - "Hall.ts"
Cohesion: 0.17
Nodes (8): clear(), Guest, GuestT, Hall, HallState, GAMES, isReadyGame(), GuestClaims

### Community 100 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 101 - "journal/actions.ts"
Cohesion: 0.15
Nodes (22): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, blockNode(), el(), FigureImage (+14 more)

### Community 102 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.25
Nodes (8): Blue Card guest profile (کارت آبی), Path B: invite only where it pays off, /me «کارت من» page, member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.18
Nodes (14): dynamic, EnginePage(), metadata, apps_web_src_modules_engine_components_watch_module, fa(), Grade, WatchDeck(), when (+6 more)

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
Cohesion: 0.10
Nodes (34): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing() (+26 more)

### Community 108 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 109 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 110 - "proxy.ts"
Cohesion: 0.24
Nodes (11): sectionOfPath(), Snapshot, config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL (+3 more)

### Community 112 - "site.ts"
Cohesion: 0.11
Nodes (25): GET(), revalidate, GET(), revalidate, robots(), AboutPage(), everything(), globalChange() (+17 more)

### Community 113 - "next.config.ts"
Cohesion: 0.25
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 114 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.15
Nodes (13): Adding a staff area: key -> door -> room -> collection access, Adding future modules (store, artists, events, membership), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger) (+5 more)

### Community 117 - "games.spec.ts"
Cohesion: 0.18
Nodes (5): codes, tag, BASE, KEEPER, ROOMS

### Community 119 - "members/collections.ts"
Cohesion: 0.18
Nodes (9): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, VoicePhotos (+1 more)

### Community 122 - "[locale]/layout.tsx"
Cohesion: 0.11
Nodes (19): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin, generateMetadata(), SiteLayout() (+11 more)

### Community 123 - "FlavorMap.tsx"
Cohesion: 0.47
Nodes (5): clamp(), Filter, FlavorMap(), toPos(), FlavorMap

### Community 126 - "Shell.tsx"
Cohesion: 0.14
Nodes (23): metadata, viewport, dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext (+15 more)

### Community 127 - "[locale]/games/page.tsx"
Cohesion: 0.27
Nodes (8): JoinPage(), metadata, dynamic, GamesPage(), metadata, gamesUrl(), twinAddress(), GamesApp()

### Community 128 - "import-music.ts"
Cohesion: 0.39
Nodes (6): ctx(), dirname, run(), sleeveImage(), MUSIC, ref_fs

### Community 130 - "tasks/actions.ts"
Cohesion: 0.39
Nodes (7): createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput, seenNotesAction(), setNoteActiveAction()

### Community 132 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 137 - "InstallApp.tsx"
Cohesion: 0.29
Nodes (6): InstallApp(), InstallPrompt, LABEL, busy(), apps_web_src_ui_serviceworker_module, ServiceWorker()

### Community 140 - "LiveRefresh.tsx"
Cohesion: 0.50
Nodes (4): firstAnswer, heard(), LIVE_EVENT, LiveRefresh()

### Community 142 - "Never invent café facts (prices, address, hours)"
Cohesion: 0.50
Nodes (4): Never invent café facts (prices, address, hours), SiteSettings hoursExceptions (closures, special hours), Nothing fabricated is published, سر در (café settings room: hours on brass plate, address, map)

### Community 143 - "offSections"
Cohesion: 0.38
Nodes (6): manifest(), ensureEngine(), loadEngine(), offSections(), readStoredModes(), writeMode()

### Community 144 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 147 - "engine-setup.mjs"
Cohesion: 0.50
Nodes (3): ref_node_module, bytes, require

### Community 149 - "ShopWindow.tsx"
Cohesion: 0.16
Nodes (15): Pick, Shelf, Window, apps_web_src_modules_counter_rooms_home_order_module, glide(), HOLDS, label(), SectionOrder() (+7 more)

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
- **Why does `getPayloadClient` connect `getPayloadClient` to `tasks/actions.ts`, `surveys/queries.ts`, `[locale]/menu/page.tsx`, `members/server.ts`, `actor`, `journal/[slug]/page.tsx`, `jsonld.tsx`, `counter/page.tsx`, `PhoneCorner.tsx`, `offSections`, `WritingDesk.tsx`, `counter/actions.ts`, `[locale]/page.tsx`, `menu/queries.ts`, `home/data.ts`, `security.ts`, `passes.ts`, `session.ts`, `Crate.tsx`, `Surveys.ts`, `reports/page.tsx`, `engine/server.ts`, `games/actions.ts`, `SignboardRoom.tsx`, `notes.ts`, `journal/actions.ts`, `engine/page.tsx`, `PricesRoom.tsx`, `site.ts`, `Shell.tsx`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `Gramophone.tsx`, `surveys/queries.ts`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `jsonld.tsx`, `TicketBooth.tsx`, `counter/page.tsx`, `PhoneCorner.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `menu/queries.ts`, `home/data.ts`, `members.ts`, `MenuExperience.tsx`, `ItemRow.tsx`, `src/constants.ts`, `trayStore.ts`, `route.tsx`, `season.ts`, `Browse.tsx`, `EngineRoom.tsx`, `games.ts`, `RecordFlow.tsx`, `persian.ts`, `FlavorMap.tsx`, `Shell.tsx`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Why does `Shared hot-spot files (coordinate before editing)` connect `کار تیمی (Team workflow guide)` to `CLAUDE.md (project instructions for Claude)`, `counter/page.tsx`, `proxy.ts`, `next.config.ts`, `payload.config.ts`, `keys.ts`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _673 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `TasksRoom.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11255411255411256 - nodes in this community are weakly interconnected._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07532467532467532 - nodes in this community are weakly interconnected._