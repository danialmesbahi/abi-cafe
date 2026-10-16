# Graph Report - Abi Cafe  (2026-10-16)

## Corpus Check
- 462 files · ~244,743 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2807 nodes · 7044 edges · 159 communities (137 shown, 22 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 106 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b630d349`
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
- jsonld.tsx
- dependencies
- HallView.tsx
- TicketBooth.tsx
- keys.ts
- PhoneCorner.tsx
- payload.config.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- ItemSheet.tsx
- [locale]/page.tsx
- formatPrice
- preview-main.mjs
- games/package.json
- faNum
- menu/queries.ts
- ItemRow.tsx
- track
- MenuDesk.tsx
- games.ts
- counter/actions.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- src/constants.ts
- persian.ts
- Crate.tsx
- toFaDigits
- useHall.ts
- seed.ts
- passes.ts
- trayStore.ts
- route.tsx
- home/data.ts
- Hall.ts
- site.ts
- Booth.tsx
- demo-voices.ts
- SurveyRunner.tsx
- requireStaff
- Browse.tsx
- contracts/package.json
- compilerOptions
- EngineRoom.tsx
- devDependencies
- [locale]/games/page.tsx
- engine.test.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- ref_vitest
- (payload)/layout.tsx
- Dooz.ts
- logout/route.ts
- Notebook.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- reports/page.tsx
- engine/server.ts
- MenuHero.tsx
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- payload.ts
- import-music.ts
- update.sh
- revalidate.ts
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- matchScore
- next.config.ts
- qr.ts
- tokens/src/index.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- contracts/src/index.ts
- [...slug]/route.ts
- setup-password.sh
- tokens/package.json
- Morning daily job (archive board, expire sold-out, roll up stats)
- helpers.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- members/me/route.ts
- llms.ts
- web/package.json
- voices-unpublish.test.ts
- Shell.tsx
- shot.mjs
- Blue Card guest profile (کارت آبی)
- engine/page.tsx
- cleanFa
- pre-commit
- PricesRoom.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- proxy.ts
- migrations/index.ts
- ModerationPanel.tsx
- اتاق‌ها (staff rooms, one per door)
- install.sh
- engine.spec.ts
- LiveRefresh.tsx
- session.ts
- serverErrors.ts
- [locale]/layout.tsx
- @abi/tokens
- install-git-hooks.sh
- AGENTS.md
- cdn-mode.sh
- engine-setup.sh
- @colyseus/sdk
- cross-env
- payload
- @payloadcms/db-postgres
- @payloadcms/richtext-lexical
- @payloadcms/storage-s3
- @payloadcms/ui
- react
- zod
- off-menu-to-menu.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 155 edges
2. `toFaDigits()` - 89 edges
3. `actor()` - 57 edges
4. `say()` - 52 edges
5. `faNum()` - 43 edges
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
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Nothing fabricated is published`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Communities (159 total, 22 thin omitted)

### Community 0 - "notes.ts"
Cohesion: 0.09
Nodes (36): Body(), ForYou(), mark(), apps_web_src_modules_counter_components_foryou_module, Avatar(), createNoteAction(), fresh(), mark() (+28 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, apps_web_src_modules_music_components_gramophone_module, PLATTER, reduced() (+41 more)

### Community 2 - "engine/sections.ts"
Cohesion: 0.18
Nodes (19): manifest(), bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), CounterMode, DEFAULT_MODES (+11 more)

### Community 3 - "security.ts"
Cohesion: 0.14
Nodes (38): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), GET() (+30 more)

### Community 4 - "[locale]/menu/page.tsx"
Cohesion: 0.13
Nodes (19): apps_web_src_app_site_locale_about_about_module, generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL (+11 more)

### Community 5 - "members/server.ts"
Cohesion: 0.07
Nodes (43): dynamic, MePage(), metadata, codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf() (+35 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (56): generateStaticParams(), getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+48 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (28): ArticlePage(), authorLd(), revalidate, mediaAbsoluteUrl(), formatDate(), apps_web_src_modules_content_components_article_module, ArticleBar(), BackToJournal() (+20 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.15
Nodes (18): apps_web_src_modules_site_components_footer_module, clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant() (+10 more)

### Community 9 - "jsonld.tsx"
Cohesion: 0.16
Nodes (24): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, JournalPage() (+16 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.13
Nodes (18): apps_web_src_modules_games_components_dooz_module, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+10 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.10
Nodes (30): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+22 more)

### Community 13 - "keys.ts"
Cohesion: 0.10
Nodes (31): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, guardFields(), Door (+23 more)

### Community 14 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (32): RowFace(), apps_web_src_modules_voices_components_listen_module, CORD_DOWN, CORD_FROM, CORD_TO, CORD_UP, HANDSET, HANDSET_MID (+24 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.04
Nodes (71): Item, MEALS, SECURE_COOKIES, AnalyticsEvents, Authors, group, JournalCategories, Tags (+63 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (33): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+25 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.08
Nodes (28): apps_web_src_modules_members_components_card_module, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS (+20 more)

### Community 20 - "ItemSheet.tsx"
Cohesion: 0.16
Nodes (13): MenuCategories, apps_web_src_modules_menu_components_choicepop_module, CupDiagram(), ING, Steam(), TasteMeter(), TAG_LABEL, apps_web_src_modules_menu_components_menu_module (+5 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.14
Nodes (19): apps_web_src_app_site_locale_home_module, generateMetadata(), HomePage(), revalidate, apps_web_src_modules_site_components_harbor_module, HarborHero(), HERO_ART, apps_web_src_modules_site_components_spotlight_module (+11 more)

### Community 22 - "formatPrice"
Cohesion: 0.23
Nodes (18): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+10 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (29): ref_node_child_process, ref_node_os, ref_node_url, acquireLock(), alive(), die(), force, gamesLog (+21 more)

### Community 24 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 25 - "faNum"
Cohesion: 0.12
Nodes (20): faNum(), CategoriesSheet(), LayerDesigner(), Slider(), Board, BoardItem, apps_web_src_modules_counter_rooms_today_today_module, AnnounceSheet() (+12 more)

### Community 26 - "menu/queries.ts"
Cohesion: 0.17
Nodes (16): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), FlavorMap, DietTag, Ingredient (+8 more)

### Community 27 - "ItemRow.tsx"
Cohesion: 0.13
Nodes (25): beans(), beans(), ItemRow(), apps_web_src_modules_menu_components_itemrow_module, apps_web_src_modules_menu_components_season_module, Card(), houseCardClass, seasonCardClass (+17 more)

### Community 28 - "track"
Cohesion: 0.19
Nodes (12): metadata, flush(), getSource(), optedOut(), queue, sessionId(), track(), ErrorWatch() (+4 more)

### Community 29 - "MenuDesk.tsx"
Cohesion: 0.08
Nodes (32): faMoney(), Desk, DeskCategory, DeskItem, DeskShelf, apps_web_src_modules_counter_rooms_menu_ledger_module, blank(), GAPS (+24 more)

### Community 30 - "games.ts"
Cohesion: 0.16
Nodes (14): apps_web_src_modules_games_components_games_module, claim(), Door(), go(), ERRORS, GuestPass, Naming(), AVATARS (+6 more)

### Community 31 - "counter/actions.ts"
Cohesion: 0.05
Nodes (65): dynamic, LoginPage(), metadata, safeNext(), forgetRate(), ActionResult, audit(), badgesAction() (+57 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.13
Nodes (27): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Menu (+19 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (17): CLAUDE.md (project instructions for Claude), Never invent café facts (prices, address, hours), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Illustration, not photography (one house style) (+9 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "src/constants.ts"
Cohesion: 0.11
Nodes (20): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, MOOD_INK, MOOD_ORDER (+12 more)

### Community 36 - "persian.ts"
Cohesion: 0.22
Nodes (6): ARABIC_TO_PERSIAN, formatDayMonth(), jalaliLong, jalaliShort, numberFmt, weekday

### Community 37 - "Crate.tsx"
Cohesion: 0.17
Nodes (13): AddSheet(), Crate(), move(), apps_web_src_modules_counter_rooms_music_crate_module, toneOf(), TONES, Turntable(), useDeck() (+5 more)

### Community 38 - "toFaDigits"
Cohesion: 0.19
Nodes (21): formatDuration(), toFaDigits(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport (+13 more)

### Community 39 - "useHall.ts"
Cohesion: 0.20
Nodes (12): Invite, Closed, Invite, Line, Outgoing, Table, toList(), useHall() (+4 more)

### Community 40 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 41 - "passes.ts"
Cohesion: 0.20
Nodes (14): dynamic, GET(), Claim, claimPass(), currentPass(), GuestPass, guestTicket(), nameGuest() (+6 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (20): DieCard(), closeIcon, useFold(), apps_web_src_modules_menu_components_popups_module, Tray(), addToTray(), clearTray(), empty (+12 more)

### Community 43 - "route.tsx"
Cohesion: 0.16
Nodes (17): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+9 more)

### Community 44 - "home/data.ts"
Cohesion: 0.06
Nodes (71): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+63 more)

### Community 45 - "Hall.ts"
Cohesion: 0.17
Nodes (8): clear(), Guest, GuestT, Hall, HallState, GAMES, isReadyGame(), GuestClaims

### Community 46 - "site.ts"
Cohesion: 0.22
Nodes (10): robots(), AboutPage(), metadata, revalidate, VoicesPage(), apps_web_src_app_site_locale_voices_voices_module, absolute(), DOORS (+2 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.11
Nodes (27): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), day, Detail(), EraseButton() (+19 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.16
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+4 more)

### Community 49 - "SurveyRunner.tsx"
Cohesion: 0.10
Nodes (31): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), FirstAsk() (+23 more)

### Community 50 - "requireStaff"
Cohesion: 0.08
Nodes (37): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+29 more)

### Community 51 - "Browse.tsx"
Cohesion: 0.15
Nodes (22): Browse(), Finding, apps_web_src_modules_voices_components_browse_module, START, photoOf(), playCounts(), PublicVoice, anyHeard() (+14 more)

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

### Community 56 - "[locale]/games/page.tsx"
Cohesion: 0.26
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 57 - "engine.test.ts"
Cohesion: 0.20
Nodes (9): Snapshot, base32(), totpAt(), RFC-6238, RFC-6238, ref_node_crypto, ref_node_module, bytes (+1 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys) (+9 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "ref_vitest"
Cohesion: 0.16
Nodes (12): port, server, token(), until(), wait(), gamesSecret(), sign(), signGuestToken() (+4 more)

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.15
Nodes (6): apps_web_src_app_payload_admin_importmap, apps_web_src_app_payload_admin_importmap_importmap, Args, Args, apps_web_src_app_payload_custom, Args

### Community 62 - "Dooz.ts"
Cohesion: 0.15
Nodes (12): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+4 more)

### Community 63 - "logout/route.ts"
Cohesion: 0.20
Nodes (9): dynamic, POST(), dynamic, GET(), PURPOSES, b64(), issueFormToken(), sign() (+1 more)

### Community 64 - "Notebook.tsx"
Cohesion: 0.06
Nodes (47): formatSlug(), slugField(), normalizeFa(), readingMinutes(), toLatinDigits(), slugify(), articleBlocks, EmbedBlock (+39 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (21): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), Secrets and per-developer local data rules, docker-compose.yml (local infra), Postgres 17 service (:5433) (+13 more)

### Community 67 - "reports/page.tsx"
Cohesion: 0.15
Nodes (17): dynamic, metadata, ReportsRoom(), Drizzle, getLogbook(), Logbook, Row, dayLabel() (+9 more)

### Community 68 - "engine/server.ts"
Cohesion: 0.31
Nodes (14): currentSessionId(), device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER() (+6 more)

### Community 69 - "MenuHero.tsx"
Cohesion: 0.25
Nodes (7): Daypart, LAYERS, MenuHero(), apps_web_src_modules_menu_components_menuhero_module, TABLE_CUP, ChalkNote(), apps_web_src_modules_site_components_chalknote_module

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (29): Cassette(), apps_web_src_modules_voices_components_cassette_module, apps_web_src_modules_voices_components_desk_module, coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+21 more)

### Community 71 - "Architecture doc"
Cohesion: 0.22
Nodes (11): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+3 more)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 73 - "payload.ts"
Cohesion: 0.31
Nodes (10): Signboard, apps_web_src_modules_counter_rooms_settings_signboard_module, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "import-music.ts"
Cohesion: 0.39
Nodes (6): ctx(), dirname, run(), sleeveImage(), MUSIC, ref_fs

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "revalidate.ts"
Cohesion: 0.06
Nodes (44): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+36 more)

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

### Community 83 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (21): deviceOf(), dynamic, POST(), dynamic, MISSES, analyticsBatchSchema, analyticsEventSchema, answerValueSchema (+13 more)

### Community 86 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 91 - "helpers.ts"
Cohesion: 0.20
Nodes (4): pages, adminApi(), isOn(), setSeason()

### Community 93 - "SectionGate.tsx"
Cohesion: 0.13
Nodes (5): apps_web_src_modules_engine_components_repair_module, SectionGate(), SECTION_BY_ID, ensureEngine(), guestMode()

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "members/me/route.ts"
Cohesion: 0.40
Nodes (5): DELETE(), dynamic, deleteMember(), ProfileChange, memberProfileSchema

### Community 96 - "llms.ts"
Cohesion: 0.09
Nodes (28): GET(), revalidate, GET(), revalidate, MenuPage(), everything(), globalChange(), lastChange() (+20 more)

### Community 97 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 98 - "voices-unpublish.test.ts"
Cohesion: 0.67
Nodes (3): fakeReq(), revalidateSite, runAfterChange()

### Community 100 - "Shell.tsx"
Cohesion: 0.08
Nodes (36): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+28 more)

### Community 102 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.25
Nodes (8): Blue Card guest profile (کارت آبی), Path B: invite only where it pays off, /me «کارت من» page, member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.15
Nodes (17): dynamic, EnginePage(), metadata, apps_web_src_modules_engine_components_watch_module, fa(), Grade, WatchDeck(), when (+9 more)

### Community 104 - "cleanFa"
Cohesion: 0.52
Nodes (6): cleanFa(), clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 106 - "pre-commit"
Cohesion: 0.50
Nodes (3): pre-commit script, GRAPHIFY_MAX_WORKERS, PYTHONHASHSEED

### Community 107 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (33): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), apps_web_src_modules_counter_rooms_prices_ledger_module (+25 more)

### Community 109 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 110 - "proxy.ts"
Cohesion: 0.26
Nodes (11): sectionOfPath(), guestModeNow(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL (+3 more)

### Community 114 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 117 - "engine.spec.ts"
Cohesion: 0.14
Nodes (6): OWNED, codes, tag, BASE, KEEPER, ROOMS

### Community 122 - "LiveRefresh.tsx"
Cohesion: 0.50
Nodes (4): firstAnswer, heard(), LIVE_EVENT, LiveRefresh()

### Community 123 - "session.ts"
Cohesion: 0.13
Nodes (26): dynamic, MenuRoom(), metadata, dynamic, metadata, VoicesRoom(), asMedia(), MediaLike (+18 more)

### Community 126 - "[locale]/layout.tsx"
Cohesion: 0.08
Nodes (38): CounterLayout(), metadata, viewport, dynamic, GET(), displayFa, displayLatin, fontVariables (+30 more)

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
- **674 isolated node(s):** `name`, `version`, `private`, `type`, `description` (+669 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `notes.ts`, `security.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `jsonld.tsx`, `TicketBooth.tsx`, `keys.ts`, `WritingDesk.tsx`, `[locale]/page.tsx`, `menu/queries.ts`, `counter/actions.ts`, `Crate.tsx`, `passes.ts`, `route.tsx`, `home/data.ts`, `site.ts`, `SurveyRunner.tsx`, `requireStaff`, `Browse.tsx`, `logout/route.ts`, `Notebook.tsx`, `reports/page.tsx`, `engine/server.ts`, `payload.ts`, `contracts/src/index.ts`, `members/me/route.ts`, `llms.ts`, `Shell.tsx`, `engine/page.tsx`, `PricesRoom.tsx`, `session.ts`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `Gramophone.tsx`, `[locale]/menu/page.tsx`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `jsonld.tsx`, `TicketBooth.tsx`, `keys.ts`, `PhoneCorner.tsx`, `MyCard.tsx`, `ItemSheet.tsx`, `formatPrice`, `menu/queries.ts`, `ItemRow.tsx`, `games.ts`, `MenuExperience.tsx`, `persian.ts`, `trayStore.ts`, `route.tsx`, `home/data.ts`, `SurveyRunner.tsx`, `Browse.tsx`, `EngineRoom.tsx`, `Notebook.tsx`, `RecordFlow.tsx`, `Shell.tsx`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `کار تیمی (Team workflow guide)`, `getPayloadClient`, `Architecture doc`, `home/data.ts`, `keys.ts`, `proxy.ts`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `counter/actions.ts`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _674 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `notes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08562367864693446 - nodes in this community are weakly interconnected._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07532467532467532 - nodes in this community are weakly interconnected._