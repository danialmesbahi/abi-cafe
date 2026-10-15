# Graph Report - Abi Cafe  (2026-10-15)

## Corpus Check
- 458 files · ~240,132 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2788 nodes · 6991 edges · 173 communities (148 shown, 25 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e856c8bf`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- notes.ts
- Gramophone.tsx
- EngineRoom.tsx
- Browse.tsx
- token/route.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SiteFooter.tsx
- og
- dependencies
- HallView.tsx
- TicketBooth.tsx
- counter/page.tsx
- PhoneCorner.tsx
- keys.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- counter/actions.ts
- HarborHero.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- TodayBoard.tsx
- menu/queries.ts
- home/data.ts
- ShopWindow.tsx
- state.ts
- members.ts
- security.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Voices.ts
- games.ts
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
- SurveyRunner.tsx
- (payload)/layout.tsx
- toFaDigits
- Notebook.tsx
- src/constants.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- README.md
- Logbook.tsx
- engine/server.ts
- SailNav.tsx
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- engine/sections.ts
- update.sh
- proxy.ts
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- ForYou.tsx
- menu/constants.ts
- qr.ts
- site.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- contracts/src/index.ts
- useHall.ts
- setup-password.sh
- tokens/package.json
- AuditLog.ts
- Dooz.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- persian.ts
- games.spec.ts
- web/package.json
- jalali.ts
- Hall.ts
- tokens/src/index.ts
- ItemSheet.tsx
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
- llms.ts
- next.config.ts
- [locale]/games/page.tsx
- install.sh
- import-music.ts
- engine/collections.ts
- [locale]/layout.tsx
- SeasonLayer.tsx
- serverErrors.ts
- Shell.tsx
- demo-meals.ts
- sfx.ts
- install-git-hooks.sh
- Never invent café facts (prices, address, hours)
- cdn-mode.sh
- engine-setup.sh
- [...slug]/route.ts
- shot.mjs
- record/page.tsx
- Media.ts
- PriceChanges.ts
- voices-unpublish.test.ts
- @abi/tokens
- AGENTS.md
- @colyseus/sdk
- cross-env
- payload
- @payloadcms/db-postgres
- @payloadcms/richtext-lexical
- @payloadcms/storage-s3
- off-menu-to-menu.ts
- @payloadcms/ui
- react
- zod
- [locale]/page.tsx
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

## Communities (173 total, 25 thin omitted)

### Community 0 - "notes.ts"
Cohesion: 0.14
Nodes (18): dynamic, metadata, TasksPage(), Avatar(), apps_web_src_modules_counter_rooms_tasks_tasks_module, Kind, ForMeItem, getTasksBoard() (+10 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, apps_web_src_modules_music_components_gramophone_module, PLATTER, reduced() (+40 more)

### Community 2 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

### Community 3 - "Browse.tsx"
Cohesion: 0.15
Nodes (23): Browse(), Finding, apps_web_src_modules_voices_components_browse_module, RowFace(), START, apps_web_src_modules_voices_components_photo_module, nameOf(), VoicePeek() (+15 more)

### Community 4 - "token/route.ts"
Cohesion: 0.33
Nodes (6): dynamic, GET(), PURPOSES, b64(), issueFormToken(), sign()

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (32): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar (+24 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.12
Nodes (49): getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), first() (+41 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.08
Nodes (35): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+27 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.15
Nodes (18): apps_web_src_modules_site_components_footer_module, clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant() (+10 more)

### Community 9 - "og"
Cohesion: 0.12
Nodes (33): apps_web_src_app_site_locale_about_about_module, generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+25 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.13
Nodes (18): apps_web_src_modules_games_components_dooz_module, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+10 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.10
Nodes (29): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, at() (+21 more)

### Community 13 - "counter/page.tsx"
Cohesion: 0.11
Nodes (18): ClosedRoom(), dynamic, metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+10 more)

### Community 14 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (29): formatDayMonth(), formatDuration(), apps_web_src_modules_voices_components_listen_module, CORD_DOWN, CORD_FROM, CORD_TO, CORD_UP, HANDSET (+21 more)

### Community 15 - "keys.ts"
Cohesion: 0.10
Nodes (33): guardFields(), allow(), allowField(), holdsWorking(), isStaff(), publishedOrStaff(), staffField(), userOf() (+25 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (37): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+29 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.08
Nodes (24): dynamic, metadata, apps_web_src_modules_members_components_card_module, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+16 more)

### Community 20 - "counter/actions.ts"
Cohesion: 0.10
Nodes (40): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+32 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.19
Nodes (12): apps_web_src_modules_site_components_harbor_module, Daypart, daypartNow(), DAYPARTS, HarborHero(), HERO_ART, cx(), Key() (+4 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.15
Nodes (28): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+20 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.07
Nodes (45): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+37 more)

### Community 24 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 25 - "TodayBoard.tsx"
Cohesion: 0.09
Nodes (27): searchKey(), FA, faWord(), Haystack, latinWord(), matchScore(), skeletons(), Board (+19 more)

### Community 26 - "menu/queries.ts"
Cohesion: 0.18
Nodes (15): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), FlavorMap, DietTag, Ingredient (+7 more)

### Community 27 - "home/data.ts"
Cohesion: 0.26
Nodes (11): daysBetween(), jalaliDayMonth(), tehranDate(), getShelf(), idOf(), thumb(), BoardCategory, BoardShelf (+3 more)

### Community 28 - "ShopWindow.tsx"
Cohesion: 0.12
Nodes (21): Pick, Shelf, Window, apps_web_src_modules_counter_rooms_home_order_module, glide(), HOLDS, label(), SectionOrder() (+13 more)

### Community 29 - "state.ts"
Cohesion: 0.19
Nodes (13): dynamic, KeysPage(), metadata, PersonVM, onThisSite(), counterModeNow(), G, keysIn() (+5 more)

### Community 30 - "members.ts"
Cohesion: 0.12
Nodes (20): dynamic, MISSES, SignIn(), send(), verify(), phone(), Guests room (guests key, wooden card catalogue), members collection (phoneKey HMAC, phoneSealed AES-GCM) (+12 more)

### Community 31 - "security.ts"
Cohesion: 0.12
Nodes (42): dynamic, MISSES, POST(), dynamic, POST(), DELETE(), dynamic, GET() (+34 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.12
Nodes (29): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Menu (+21 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.19
Nodes (18): CLAUDE.md (project instructions for Claude), graphify usage rules (query first, update after code changes), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+10 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "Voices.ts"
Cohesion: 0.15
Nodes (14): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, MOOD_LABELS, MOOD_TAPE (+6 more)

### Community 36 - "games.ts"
Cohesion: 0.10
Nodes (22): apps_web_src_modules_games_components_games_module, claim(), Door(), go(), ERRORS, GuestPass, Naming(), group (+14 more)

### Community 37 - "MenuHero.tsx"
Cohesion: 0.25
Nodes (7): Daypart, LAYERS, MenuHero(), apps_web_src_modules_menu_components_menuhero_module, TABLE_CUP, ChalkNote(), apps_web_src_modules_site_components_chalknote_module

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.21
Nodes (18): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), apps_web_src_modules_voices_components_recorder_module (+10 more)

### Community 39 - "helpers.ts"
Cohesion: 0.20
Nodes (4): pages, adminApi(), isOn(), setSeason()

### Community 40 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 41 - "passes.ts"
Cohesion: 0.18
Nodes (17): dynamic, POST(), dynamic, GET(), cleanFa(), Claim, claimPass(), currentPass() (+9 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (20): DieCard(), closeIcon, useFold(), apps_web_src_modules_menu_components_popups_module, Tray(), addToTray(), clearTray(), empty (+12 more)

### Community 43 - "[locale]/menu/page.tsx"
Cohesion: 0.14
Nodes (24): asset(), Card, cardFor(), drawable(), GET(), MenuListPage(), metadata, revalidate (+16 more)

### Community 44 - "season.ts"
Cohesion: 0.16
Nodes (25): addMonths(), JALALI_MONTHS, jalaliMonthLength(), monthsRange(), toJalali(), SeasonSheet, Row(), LENGTHS (+17 more)

### Community 45 - "PasswordForm.tsx"
Cohesion: 0.12
Nodes (19): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, apps_web_src_modules_counter_components_counter_module, Eye() (+11 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (42): LogoutKey(), faMoney(), faNum(), Sheet(), Toast, useDialog(), deleteItemAction(), deleteShelfAction() (+34 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.09
Nodes (30): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), day, Detail(), EraseButton() (+22 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.16
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+4 more)

### Community 49 - "payload.config.ts"
Cohesion: 0.12
Nodes (18): Authors, group, JournalCategories, Tags, GamePasses, StaffPhotos, Users, notifyVoiceTask (+10 more)

### Community 50 - "session.ts"
Cohesion: 0.07
Nodes (51): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+43 more)

### Community 51 - "ref_vitest"
Cohesion: 0.14
Nodes (13): port, server, token(), until(), wait(), getMenu, gamesSecret(), sign() (+5 more)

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
Cohesion: 0.13
Nodes (20): addRecordAction(), clean(), removeRecordAction(), saveRecordAction(), TONES, Words, AddSheet(), Crate() (+12 more)

### Community 57 - "track"
Cohesion: 0.17
Nodes (15): metadata, useSitePath(), AnalyticsTracker(), flush(), getSource(), optedOut(), queue, sessionId() (+7 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.18
Nodes (19): «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login) (+11 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "SurveyRunner.tsx"
Cohesion: 0.13
Nodes (18): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), apps_web_src_modules_surveys_components_survey_module (+10 more)

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.15
Nodes (6): apps_web_src_app_payload_admin_importmap, apps_web_src_app_payload_admin_importmap_importmap, Args, Args, apps_web_src_app_payload_custom, Args

### Community 62 - "toFaDigits"
Cohesion: 0.20
Nodes (17): toFaDigits(), fa(), apps_web_src_modules_menu_components_season_module, Card(), houseCardClass, seasonCardClass, SeasonDress(), SeasonFeature() (+9 more)

### Community 63 - "Notebook.tsx"
Cohesion: 0.13
Nodes (18): DraftQuestion, NoteSurvey, QType, blankQ(), Builder(), dayOf(), apps_web_src_modules_counter_rooms_surveys_notebook_module, Notebook() (+10 more)

### Community 64 - "src/constants.ts"
Cohesion: 0.10
Nodes (28): getNotebook(), toDraft(), common, options, questionBlocks, surveyResultsAccess, Surveys, PublicQuestion (+20 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "README.md"
Cohesion: 0.20
Nodes (11): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+3 more)

### Community 67 - "Logbook.tsx"
Cohesion: 0.19
Nodes (13): Drizzle, Logbook, Row, dayLabel(), DEVICE, fa(), faD(), Logbook() (+5 more)

### Community 68 - "engine/server.ts"
Cohesion: 0.19
Nodes (17): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+9 more)

### Community 69 - "SailNav.tsx"
Cohesion: 0.18
Nodes (10): apps_web_src_modules_site_components_chrome_module, HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader() (+2 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (23): Cassette(), apps_web_src_modules_voices_components_cassette_module, apps_web_src_modules_voices_components_desk_module, coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+15 more)

### Community 71 - "Architecture doc"
Cohesion: 0.18
Nodes (13): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+5 more)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.32
Nodes (11): saveSignboardAction(), Signboard, apps_web_src_modules_counter_rooms_settings_signboard_module, fa(), SignboardRoom(), save(), weekLines(), Day (+3 more)

### Community 74 - "engine/sections.ts"
Cohesion: 0.16
Nodes (16): manifest(), bootEngine(), forcedOff(), storedModes(), withCeiling(), CounterMode, DEFAULT_MODES, GUEST_MODES (+8 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "proxy.ts"
Cohesion: 0.07
Nodes (41): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+33 more)

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.18
Nodes (6): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "ForYou.tsx"
Cohesion: 0.15
Nodes (15): Body(), ForYou(), mark(), apps_web_src_modules_counter_components_foryou_module, mark(), markNoteAction(), seenNotesAction(), TasksRoom() (+7 more)

### Community 81 - "menu/constants.ts"
Cohesion: 0.21
Nodes (11): formatSlug(), slugField(), MenuCategories, DAILY, MenuItems, DIET_TAGS, EMBLEMS, HOUR_RE (+3 more)

### Community 82 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 83 - "site.ts"
Cohesion: 0.13
Nodes (20): robots(), metadata, revalidate, VoicesPage(), apps_web_src_app_site_locale_voices_voices_module, everything(), globalChange(), lastChange() (+12 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (19): deviceOf(), dynamic, POST(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, packages_contracts_src_index_isallowedaudiomime (+11 more)

### Community 86 - "useHall.ts"
Cohesion: 0.20
Nodes (12): Invite, Closed, Invite, Line, Outgoing, Table, toList(), useHall() (+4 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "AuditLog.ts"
Cohesion: 0.20
Nodes (7): AnalyticsEvents, nobody(), auditHooks(), AuditLog, AuditOptions, SurveyResponses, ANALYTICS_EVENTS

### Community 91 - "Dooz.ts"
Cohesion: 0.15
Nodes (12): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+4 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.13
Nodes (5): apps_web_src_modules_engine_components_repair_module, SectionGate(), SECTION_BY_ID, ensureEngine(), guestMode()

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "persian.ts"
Cohesion: 0.12
Nodes (17): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), weekday, slugify() (+9 more)

### Community 96 - "games.spec.ts"
Cohesion: 0.18
Nodes (5): codes, tag, BASE, KEEPER, ROOMS

### Community 97 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 98 - "jalali.ts"
Cohesion: 0.38
Nodes (12): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+4 more)

### Community 99 - "Hall.ts"
Cohesion: 0.17
Nodes (8): clear(), Guest, GuestT, Hall, HallState, GAMES, isReadyGame(), GuestClaims

### Community 100 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 101 - "ItemSheet.tsx"
Cohesion: 0.25
Nodes (7): apps_web_src_modules_menu_components_choicepop_module, CupDiagram(), ING, Steam(), TasteMeter(), TAG_LABEL, apps_web_src_modules_menu_components_menu_module

### Community 102 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.25
Nodes (8): Blue Card guest profile (کارت آبی), Path B: invite only where it pays off, /me «کارت من» page, member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.14
Nodes (18): dynamic, EnginePage(), metadata, unlockAction(), apps_web_src_modules_engine_components_engine_module, EngineDoor(), apps_web_src_modules_engine_components_watch_module, fa() (+10 more)

### Community 104 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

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

### Community 112 - "llms.ts"
Cohesion: 0.24
Nodes (9): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+1 more)

### Community 113 - "next.config.ts"
Cohesion: 0.25
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 114 - "[locale]/games/page.tsx"
Cohesion: 0.26
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 117 - "import-music.ts"
Cohesion: 0.39
Nodes (6): ctx(), dirname, run(), sleeveImage(), MUSIC, ref_fs

### Community 119 - "engine/collections.ts"
Cohesion: 0.50
Nodes (3): closed, EngineLog, EngineRoom

### Community 122 - "[locale]/layout.tsx"
Cohesion: 0.10
Nodes (27): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+19 more)

### Community 123 - "SeasonLayer.tsx"
Cohesion: 0.29
Nodes (5): apps_web_src_modules_menu_components_seasonlayer_module, SeasonLayer(), SeasonMini(), SeasonPiece, SEASON_LAYERS

### Community 126 - "Shell.tsx"
Cohesion: 0.10
Nodes (35): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), dynamic, MePage(), metadata, badgesAction(), BadgeContext, Badges, FrameGate() (+27 more)

### Community 130 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 132 - "Never invent café facts (prices, address, hours)"
Cohesion: 0.50
Nodes (4): Never invent café facts (prices, address, hours), SiteSettings hoursExceptions (closures, special hours), Nothing fabricated is published, سر در (café settings room: hours on brass plate, address, map)

### Community 137 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 142 - "PriceChanges.ts"
Cohesion: 0.50
Nodes (3): PriceChanges, Priced, recordPriceChanges()

### Community 143 - "voices-unpublish.test.ts"
Cohesion: 0.67
Nodes (3): fakeReq(), revalidateSite, runAfterChange()

### Community 159 - "off-menu-to-menu.ts"
Cohesion: 0.60
Nodes (3): OFF_MENU, ctx(), main()

### Community 164 - "[locale]/page.tsx"
Cohesion: 0.18
Nodes (11): apps_web_src_app_site_locale_home_module, HomePage(), revalidate, EMBLEM_ART, getRecords(), RecordVM, DAY_FA, OpeningHours() (+3 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **674 isolated node(s):** `name`, `version`, `private`, `type`, `description` (+669 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **25 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `notes.ts`, `EngineRoom.tsx`, `Browse.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `og`, `TicketBooth.tsx`, `WritingDesk.tsx`, `counter/actions.ts`, `menu/queries.ts`, `home/data.ts`, `state.ts`, `security.ts`, `[locale]/page.tsx`, `passes.ts`, `[locale]/menu/page.tsx`, `PasswordForm.tsx`, `MenuDesk.tsx`, `session.ts`, `Crate.tsx`, `SurveyRunner.tsx`, `src/constants.ts`, `Logbook.tsx`, `engine/server.ts`, `SignboardRoom.tsx`, `engine/sections.ts`, `ForYou.tsx`, `site.ts`, `contracts/src/index.ts`, `engine/page.tsx`, `PricesRoom.tsx`, `llms.ts`, `[locale]/layout.tsx`, `Shell.tsx`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `Gramophone.tsx`, `Browse.tsx`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `og`, `TicketBooth.tsx`, `PhoneCorner.tsx`, `MyCard.tsx`, `ItemCard.tsx`, `menu/queries.ts`, `home/data.ts`, `members.ts`, `MenuExperience.tsx`, `games.ts`, `[locale]/page.tsx`, `VoiceRecorder.tsx`, `trayStore.ts`, `[locale]/menu/page.tsx`, `season.ts`, `track`, `SurveyRunner.tsx`, `RecordFlow.tsx`, `persian.ts`, `ItemSheet.tsx`, `engine/page.tsx`, `Shell.tsx`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `README.md`, `Never invent café facts (prices, address, hours)`, `getPayloadClient`, `Architecture doc`, `proxy.ts`, `MenuDesk.tsx`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `home/data.ts`, `Shell.tsx`?**
  _High betweenness centrality (0.041) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _674 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `notes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1422924901185771 - nodes in this community are weakly interconnected._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07744107744107744 - nodes in this community are weakly interconnected._