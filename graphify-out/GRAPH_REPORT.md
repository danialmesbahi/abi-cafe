# Graph Report - Abi Cafe  (2026-10-16)

## Corpus Check
- 461 files · ~243,220 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2805 nodes · 7036 edges · 178 communities (155 shown, 23 thin omitted)
- Extraction: 98% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `285c1fa1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- tasks/actions.ts
- Gramophone.tsx
- absolute
- security.ts
- [locale]/menu/page.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SiteFooter.tsx
- apps_web_src_payload_types
- dependencies
- HallView.tsx
- TicketBooth.tsx
- home/data.ts
- PhoneCorner.tsx
- payload.config.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- useToast
- [locale]/page.tsx
- ItemRow.tsx
- preview-main.mjs
- games/package.json
- faNum
- menu/queries.ts
- Notebook.tsx
- track
- MenuDesk.tsx
- StaffNotes.ts
- counter/actions.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Voices.ts
- toFaDigits
- Crate.tsx
- VoiceRecorder.tsx
- notes.ts
- seed.ts
- passes.ts
- trayStore.ts
- card/shape.ts
- jalali.ts
- Hall.ts
- surveys/queries.ts
- Booth.tsx
- demo-voices.ts
- SurveyRunner.tsx
- requireStaff
- Browse.tsx
- contracts/package.json
- compilerOptions
- EngineRoom.tsx
- devDependencies
- player.ts
- engine/sections.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- keys.ts
- (payload)/layout.tsx
- season.ts
- Hall
- src/constants.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- reports/page.tsx
- engine/server.ts
- flow.test.ts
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
- members/collections.ts
- setup-password.sh
- tokens/package.json
- members/me/route.ts
- persian.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- KeyBoard.tsx
- llms.ts
- web/package.json
- Dooz
- counter/page.tsx
- Shell.tsx
- shot.mjs
- Blue Card guest profile (کارت آبی)
- engine/page.tsx
- persianText.ts
- pre-commit
- PricesRoom.tsx
- games.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- proxy.ts
- migrations/index.ts
- [...slug]/route.ts
- games/actions.ts
- اتاق‌ها (staff rooms, one per door)
- install.sh
- engine.spec.ts
- helpers.ts
- TapeDeck.tsx
- holds
- prices/data.ts
- serverErrors.ts
- [locale]/layout.tsx
- tehranDate
- [locale]/games/page.tsx
- footerPages.ts
- install-git-hooks.sh
- sfx.ts
- cdn-mode.sh
- engine-setup.sh
- engine.test.ts
- boot.ts
- access.ts
- Never invent café facts (prices, address, hours)
- Users.ts
- MenuHero.tsx
- import-music.ts
- SeasonLayer.tsx
- AGENTS.md
- Morning daily job (archive board, expire sold-out, roll up stats)
- FlavorMap.tsx
- off-menu-to-menu.ts
- ModerationPanel.tsx
- @abi/tokens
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

## Communities (178 total, 23 thin omitted)

### Community 0 - "tasks/actions.ts"
Cohesion: 0.29
Nodes (10): ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput, seenNotesAction() (+2 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.10
Nodes (29): ARM, breathes(), Crate, Gramophone(), HORN, apps_web_src_modules_music_components_gramophone_module, PLATTER, reduced() (+21 more)

### Community 2 - "absolute"
Cohesion: 0.29
Nodes (9): robots(), everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap() (+1 more)

### Community 3 - "security.ts"
Cohesion: 0.11
Nodes (41): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+33 more)

### Community 4 - "[locale]/menu/page.tsx"
Cohesion: 0.09
Nodes (36): asset(), Card, cardFor(), drawable(), GET(), apps_web_src_app_site_locale_about_about_module, AboutPage(), generateMetadata() (+28 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (34): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+26 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.12
Nodes (48): generateStaticParams(), getPayloadClient, saveWindowAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+40 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (32): ArticlePage(), authorLd(), revalidate, metadata, revalidate, VoicesPage(), apps_web_src_app_site_locale_voices_voices_module, ORG_ID (+24 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.08
Nodes (31): defaultLocale, useSitePath(), AnalyticsTracker(), setSource(), apps_web_src_modules_site_components_chrome_module, apps_web_src_modules_site_components_footer_module, clockFa(), DAY_FA (+23 more)

### Community 9 - "apps_web_src_payload_types"
Cohesion: 0.17
Nodes (25): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+17 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.09
Nodes (30): Invite, apps_web_src_modules_games_components_dooz_module, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph() (+22 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.12
Nodes (16): Ticket, at(), Batch, clock, dayKey, PrintStrip(), Showcase(), showCode() (+8 more)

### Community 13 - "home/data.ts"
Cohesion: 0.12
Nodes (24): dynamic, HomeRoom(), metadata, getShelf(), idOf(), Pick, SeasonSheet, Shelf (+16 more)

### Community 14 - "PhoneCorner.tsx"
Cohesion: 0.14
Nodes (21): CORD_DOWN, CORD_FROM, CORD_TO, CORD_UP, HANDSET, HANDSET_MID, LIFT, apps_web_src_modules_voices_components_phonecorner_module (+13 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.09
Nodes (21): Item, MEALS, closed, EngineLog, EngineRoom, GamePasses, AuditLog, notifyVoiceTask (+13 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (36): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+28 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.07
Nodes (32): apps_web_src_modules_members_components_card_module, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS (+24 more)

### Community 20 - "useToast"
Cohesion: 0.10
Nodes (29): dynamic, metadata, LoginResult, PasswordResult, photoIdOf(), removePhotoAction(), setNameAction(), setPhotoAction() (+21 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (18): apps_web_src_app_site_locale_home_module, generateMetadata(), revalidate, apps_web_src_modules_site_components_harbor_module, HarborHero(), HERO_ART, apps_web_src_modules_site_components_spotlight_module, SpotlightWall() (+10 more)

### Community 22 - "ItemRow.tsx"
Cohesion: 0.15
Nodes (29): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+21 more)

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
Cohesion: 0.11
Nodes (25): ChoiceGroupVM, SeasonPick, Menu, DIET_TAGS, DietTag, Emblem, EMBLEM_ART, Ingredient (+17 more)

### Community 27 - "Notebook.tsx"
Cohesion: 0.14
Nodes (20): dynamic, metadata, SITE, SurveysRoom(), DraftQuestion, getNotebook(), NoteSurvey, QType (+12 more)

### Community 28 - "track"
Cohesion: 0.20
Nodes (12): metadata, flush(), getSource(), optedOut(), queue, sessionId(), track(), ErrorWatch() (+4 more)

### Community 29 - "MenuDesk.tsx"
Cohesion: 0.08
Nodes (31): faMoney(), Desk, DeskCategory, DeskItem, DeskShelf, apps_web_src_modules_counter_rooms_menu_ledger_module, blank(), ING (+23 more)

### Community 30 - "StaffNotes.ts"
Cohesion: 0.21
Nodes (9): isStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes, NOTE_DETAIL_MAX (+1 more)

### Community 31 - "counter/actions.ts"
Cohesion: 0.14
Nodes (20): dynamic, LoginPage(), metadata, safeNext(), forgetRate(), ActionResult, audit(), changePasswordAction() (+12 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.16
Nodes (21): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), useFreshMenu() (+13 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.15
Nodes (19): CLAUDE.md (project instructions for Claude), Secrets and per-developer local data rules, docker-compose.yml (local infra), SeaweedFS S3 gateway service (:8333), S3-compatible object storage for images/audio (access-checked voice file route), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist) (+11 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "Voices.ts"
Cohesion: 0.11
Nodes (19): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, MOOD_INK, MOOD_LABELS (+11 more)

### Community 36 - "toFaDigits"
Cohesion: 0.35
Nodes (11): toFaDigits(), apps_web_src_modules_menu_components_season_module, Card(), SeasonFeature(), SeasonLeft(), SeasonTile(), two(), useDepth() (+3 more)

### Community 37 - "Crate.tsx"
Cohesion: 0.20
Nodes (13): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), AddSheet(), Crate(), move(), apps_web_src_modules_counter_rooms_music_crate_module (+5 more)

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.21
Nodes (19): formatDuration(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress() (+11 more)

### Community 39 - "notes.ts"
Cohesion: 0.09
Nodes (28): dynamic, metadata, TasksPage(), Body(), apps_web_src_modules_counter_components_foryou_module, Avatar(), apps_web_src_modules_counter_rooms_tasks_tasks_module, Kind (+20 more)

### Community 40 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 41 - "passes.ts"
Cohesion: 0.16
Nodes (19): dynamic, POST(), dynamic, GET(), cleanFa(), Claim, claimPass(), currentPass() (+11 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.25
Nodes (16): Tray(), addToTray(), clearTray(), empty, lines, listeners, load(), save() (+8 more)

### Community 43 - "card/shape.ts"
Cohesion: 0.29
Nodes (9): Words(), dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin() (+1 more)

### Community 44 - "jalali.ts"
Cohesion: 0.19
Nodes (21): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+13 more)

### Community 45 - "Hall.ts"
Cohesion: 0.12
Nodes (20): port, server, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull() (+12 more)

### Community 46 - "surveys/queries.ts"
Cohesion: 0.19
Nodes (14): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+6 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.09
Nodes (29): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), day, Detail(), EraseButton() (+21 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.16
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+4 more)

### Community 49 - "SurveyRunner.tsx"
Cohesion: 0.19
Nodes (14): FirstAsk(), HomeAsk(), apps_web_src_modules_surveys_components_survey_module, Answers, Question(), Stage, ASKABLE, handOffFirstAnswer() (+6 more)

### Community 50 - "requireStaff"
Cohesion: 0.11
Nodes (25): dynamic, GamesRoom(), metadata, dynamic, JournalRoom(), metadata, dynamic, MenuRoom() (+17 more)

### Community 51 - "Browse.tsx"
Cohesion: 0.18
Nodes (19): Browse(), Finding, apps_web_src_modules_voices_components_browse_module, START, PublicVoice, anyHeard(), CALM, inSection() (+11 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+9 more)

### Community 54 - "EngineRoom.tsx"
Cohesion: 0.20
Nodes (13): setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf(), modeOf() (+5 more)

### Community 55 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 56 - "player.ts"
Cohesion: 0.17
Nodes (20): MiniPlayer(), AudioKind, el(), getAnalyser(), idle(), initial, listeners, nextTrack() (+12 more)

### Community 57 - "engine/sections.ts"
Cohesion: 0.18
Nodes (15): manifest(), COUNTER_MODES, CounterMode, GUEST_MODES, GuestMode, MODE_LABEL, Section, SECTION_BY_ID (+7 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+9 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "keys.ts"
Cohesion: 0.12
Nodes (23): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, PersonVM, rank() (+15 more)

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.15
Nodes (6): apps_web_src_app_payload_admin_importmap, apps_web_src_app_payload_admin_importmap_importmap, Args, Args, apps_web_src_app_payload_custom, Args

### Community 62 - "season.ts"
Cohesion: 0.23
Nodes (19): daysBetween(), JALALI_MONTHS, jalaliDayMonth(), toJalali(), Row(), fa(), LENGTHS, SeasonDraft (+11 more)

### Community 63 - "Hall"
Cohesion: 0.27
Nodes (3): clear(), Hall, isReadyGame()

### Community 64 - "src/constants.ts"
Cohesion: 0.12
Nodes (21): AnalyticsEvents, Bar(), fa(), MOOD_FA, SurveyResults(), aggregateSurvey(), answersOf(), csvCell() (+13 more)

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
Cohesion: 0.21
Nodes (19): lockAction(), SwitchResult, Modes, SECTIONS, device(), ENGINE_PATH, engineConfigured(), engineOwner() (+11 more)

### Community 69 - "flow.test.ts"
Cohesion: 0.38
Nodes (4): token(), until(), wait(), signGuestToken()

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (22): metadata, apps_web_src_app_site_locale_voices_record_record_module, Cassette(), apps_web_src_modules_voices_components_cassette_module, apps_web_src_modules_voices_components_desk_module, coil(), CORD_IN, DeskState (+14 more)

### Community 71 - "Architecture doc"
Cohesion: 0.20
Nodes (12): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+4 more)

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
Cohesion: 0.13
Nodes (25): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+17 more)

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
Cohesion: 0.16
Nodes (12): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+4 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (24): dynamic, MISSES, getMenu, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, guestNameSchema (+16 more)

### Community 86 - "members/collections.ts"
Cohesion: 0.17
Nodes (10): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, VoicePhotos (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "members/me/route.ts"
Cohesion: 0.23
Nodes (14): DELETE(), dynamic, GET(), POST(), dynamic, MePage(), metadata, sniffImage() (+6 more)

### Community 91 - "persian.ts"
Cohesion: 0.12
Nodes (16): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, apps_web_src_modules_menu_components_choicepop_module, CupDiagram(), ING (+8 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.15
Nodes (3): apps_web_src_modules_engine_components_repair_module, SectionGate(), guestMode()

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "KeyBoard.tsx"
Cohesion: 0.18
Nodes (18): createPersonAction(), keeper(), resetPasswordAction(), say(), setActiveAction(), setKeysAction(), tempPassword(), updateTagAction() (+10 more)

### Community 96 - "llms.ts"
Cohesion: 0.09
Nodes (23): GET(), revalidate, GET(), revalidate, apps_web_src_modules_content_components_article_module, Embed(), parseEmbed(), Provider (+15 more)

### Community 97 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 99 - "counter/page.tsx"
Cohesion: 0.09
Nodes (21): dynamic, art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata (+13 more)

### Community 100 - "Shell.tsx"
Cohesion: 0.15
Nodes (22): MePage(), badgesAction(), BadgeContext, Badges, FrameGate(), useBadges(), Now, nowInTehran() (+14 more)

### Community 102 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.25
Nodes (8): Blue Card guest profile (کارت آبی), Path B: invite only where it pays off, /me «کارت من» page, member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.14
Nodes (17): dynamic, EnginePage(), metadata, unlockAction(), apps_web_src_modules_engine_components_engine_module, EngineDoor(), apps_web_src_modules_engine_components_watch_module, fa() (+9 more)

### Community 104 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 106 - "pre-commit"
Cohesion: 0.50
Nodes (3): pre-commit script, GRAPHIFY_MAX_WORKERS, PYTHONHASHSEED

### Community 107 - "PricesRoom.tsx"
Cohesion: 0.13
Nodes (27): isMissing(), apps_web_src_modules_counter_rooms_prices_ledger_module, parseThousands(), Prices, roundTo(), showThousands(), Bulk, dayOf() (+19 more)

### Community 108 - "games.ts"
Cohesion: 0.16
Nodes (14): apps_web_src_modules_games_components_games_module, claim(), Door(), go(), ERRORS, GuestPass, Naming(), AVATARS (+6 more)

### Community 109 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 110 - "proxy.ts"
Cohesion: 0.22
Nodes (12): sectionOfPath(), Snapshot, config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL (+4 more)

### Community 112 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 113 - "games/actions.ts"
Cohesion: 0.26
Nodes (13): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, ticketOf(), TicketState, joinBase() (+5 more)

### Community 114 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (12): Adding a staff area: key -> door -> room -> collection access, Adding future modules (store, artists, events, membership), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room) (+4 more)

### Community 117 - "engine.spec.ts"
Cohesion: 0.14
Nodes (6): OWNED, codes, tag, BASE, KEEPER, ROOMS

### Community 119 - "helpers.ts"
Cohesion: 0.20
Nodes (4): pages, adminApi(), isOn(), setSeason()

### Community 122 - "TapeDeck.tsx"
Cohesion: 0.23
Nodes (13): formatDayMonth(), RowFace(), apps_web_src_modules_voices_components_listen_module, playable(), apps_web_src_modules_voices_components_photo_module, PhotoView(), DECK_LIGHT, DECK_WINDOW (+5 more)

### Community 123 - "holds"
Cohesion: 0.19
Nodes (15): Sheet, DeskImage, getDesk(), toDeskImage(), CrateRecord, getCrate(), apps_web_src_modules_counter_rooms_picture_module, PicturePicker() (+7 more)

### Community 124 - "prices/data.ts"
Cohesion: 0.19
Nodes (11): dynamic, metadata, PricesPage(), getPriceBook(), PriceBook, PriceLine, PriceLog, PriceSection (+3 more)

### Community 126 - "[locale]/layout.tsx"
Cohesion: 0.07
Nodes (39): CounterLayout(), metadata, viewport, dynamic, GET(), displayFa, displayLatin, fontVariables (+31 more)

### Community 127 - "tehranDate"
Cohesion: 0.26
Nodes (9): dynamic, metadata, TodayRoom(), tehranDate(), tehranDayLine(), BoardCategory, BoardShelf, getBoard() (+1 more)

### Community 128 - "[locale]/games/page.tsx"
Cohesion: 0.23
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 130 - "footerPages.ts"
Cohesion: 0.53
Nodes (4): FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized()

### Community 132 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 137 - "engine.test.ts"
Cohesion: 0.20
Nodes (9): DEFAULT_MODES, base32(), totpAt(), RFC-6238, RFC-6238, ref_node_crypto, ref_node_module, bytes (+1 more)

### Community 138 - "boot.ts"
Cohesion: 0.40
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 139 - "access.ts"
Cohesion: 0.12
Nodes (19): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField() (+11 more)

### Community 140 - "Never invent café facts (prices, address, hours)"
Cohesion: 0.50
Nodes (4): Never invent café facts (prices, address, hours), SiteSettings hoursExceptions (closures, special hours), Nothing fabricated is published, سر در (café settings room: hours on brass plate, address, map)

### Community 143 - "Users.ts"
Cohesion: 0.22
Nodes (10): SECURE_COOKIES, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL (+2 more)

### Community 144 - "MenuHero.tsx"
Cohesion: 0.25
Nodes (7): Daypart, LAYERS, MenuHero(), apps_web_src_modules_menu_components_menuhero_module, TABLE_CUP, ChalkNote(), apps_web_src_modules_site_components_chalknote_module

### Community 145 - "import-music.ts"
Cohesion: 0.39
Nodes (6): ctx(), dirname, run(), sleeveImage(), MUSIC, ref_fs

### Community 146 - "SeasonLayer.tsx"
Cohesion: 0.29
Nodes (5): apps_web_src_modules_menu_components_seasonlayer_module, SeasonLayer(), SeasonMini(), SeasonPiece, SEASON_LAYERS

### Community 148 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 149 - "FlavorMap.tsx"
Cohesion: 0.47
Nodes (5): clamp(), Filter, FlavorMap(), toPos(), FlavorMap

### Community 150 - "off-menu-to-menu.ts"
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
- **Why does `getPayloadClient` connect `getPayloadClient` to `tasks/actions.ts`, `absolute`, `security.ts`, `[locale]/menu/page.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `apps_web_src_payload_types`, `boot.ts`, `home/data.ts`, `WritingDesk.tsx`, `useToast`, `[locale]/page.tsx`, `menu/queries.ts`, `Notebook.tsx`, `counter/actions.ts`, `Crate.tsx`, `notes.ts`, `passes.ts`, `surveys/queries.ts`, `requireStaff`, `keys.ts`, `reports/page.tsx`, `engine/server.ts`, `SignboardRoom.tsx`, `members/me/route.ts`, `KeyBoard.tsx`, `llms.ts`, `Shell.tsx`, `engine/page.tsx`, `games/actions.ts`, `holds`, `prices/data.ts`, `tehranDate`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `Gramophone.tsx`, `[locale]/menu/page.tsx`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `apps_web_src_payload_types`, `TicketBooth.tsx`, `home/data.ts`, `MyCard.tsx`, `useToast`, `FlavorMap.tsx`, `ItemRow.tsx`, `track`, `MenuExperience.tsx`, `VoiceRecorder.tsx`, `trayStore.ts`, `surveys/queries.ts`, `SurveyRunner.tsx`, `Browse.tsx`, `season.ts`, `RecordFlow.tsx`, `Surveys.ts`, `persian.ts`, `Shell.tsx`, `engine/page.tsx`, `games.ts`, `TapeDeck.tsx`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `کار تیمی (Team workflow guide)`, `getPayloadClient`, `Architecture doc`, `Never invent café facts (prices, address, hours)`, `proxy.ts`, `اتاق‌ها (staff rooms, one per door)`, `useToast`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `tehranDate`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _673 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10227272727272728 - nodes in this community are weakly interconnected._
- **Should `security.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10938775510204081 - nodes in this community are weakly interconnected._