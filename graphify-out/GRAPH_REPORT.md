# Graph Report - Abi Cafe  (2026-10-15)

## Corpus Check
- 458 files · ~240,194 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2788 nodes · 6995 edges · 166 communities (142 shown, 24 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7f2188e2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- notes.ts
- Gramophone.tsx
- EngineRoom.tsx
- Browse.tsx
- keys.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SiteFooter.tsx
- apps_web_src_payload_types
- dependencies
- HallView.tsx
- TicketBooth.tsx
- counter/page.tsx
- PhoneCorner.tsx
- payload.config.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- counter/actions.ts
- HarborHero.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- faNum
- menu/queries.ts
- [locale]/menu/page.tsx
- games/actions.ts
- state.ts
- verify/route.ts
- security.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Voices.ts
- games.ts
- MenuHero.tsx
- RecordFlow.tsx
- helpers.ts
- seed.ts
- passes.ts
- trayStore.ts
- route.tsx
- toFaDigits
- PasswordForm.tsx
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- matchScore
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
- members/me/route.ts
- (payload)/layout.tsx
- pwa.ts
- RichText.tsx
- Notebook.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- README.md
- Logbook.tsx
- unlockEngine
- engine/actions.ts
- PhoneDesk.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- engine/server.ts
- update.sh
- proxy.ts
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- fonts.ts
- menu/constants.ts
- qr.ts
- [locale]/layout.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- contracts/src/index.ts
- ref_node_crypto
- setup-password.sh
- tokens/package.json
- Dooz.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- persian.ts
- games.spec.ts
- web/package.json
- Hall.ts
- tokens/src/index.ts
- ItemSheet.tsx
- Blue Card guest profile (کارت آبی)
- engine/page.tsx
- cleanFa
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
- counter/layout.tsx
- serverErrors.ts
- Rail.tsx
- demo-meals.ts
- sfx.ts
- install-git-hooks.sh
- cdn-mode.sh
- engine-setup.sh
- [...slug]/route.ts
- shot.mjs
- record/page.tsx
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

## Communities (166 total, 24 thin omitted)

### Community 0 - "notes.ts"
Cohesion: 0.09
Nodes (36): Body(), ForYou(), mark(), apps_web_src_modules_counter_components_foryou_module, Avatar(), createNoteAction(), fresh(), mark() (+28 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (50): ARM, breathes(), Crate, Gramophone(), HORN, apps_web_src_modules_music_components_gramophone_module, PLATTER, reduced() (+42 more)

### Community 2 - "EngineRoom.tsx"
Cohesion: 0.16
Nodes (16): setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf(), modeOf() (+8 more)

### Community 3 - "Browse.tsx"
Cohesion: 0.18
Nodes (19): Browse(), Finding, START, playCounts(), PublicVoice, anyHeard(), CALM, inSection() (+11 more)

### Community 4 - "keys.ts"
Cohesion: 0.14
Nodes (21): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, Door, rank(), RING_ORDER, Room (+13 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (34): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+26 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.12
Nodes (51): generateStaticParams(), getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+43 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (32): ArticlePage(), authorLd(), generateMetadata(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN (+24 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.09
Nodes (28): apps_web_src_modules_site_components_chrome_module, apps_web_src_modules_site_components_footer_module, clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow() (+20 more)

### Community 9 - "apps_web_src_payload_types"
Cohesion: 0.18
Nodes (22): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, JournalPage() (+14 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.09
Nodes (26): apps_web_src_modules_games_components_dooz_module, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+18 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.09
Nodes (22): LogoutKey(), PasswordForm(), square(), Ticket, at(), Batch, clock, dayKey (+14 more)

### Community 13 - "counter/page.tsx"
Cohesion: 0.13
Nodes (17): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+9 more)

### Community 14 - "PhoneCorner.tsx"
Cohesion: 0.10
Nodes (35): formatDayMonth(), formatDuration(), apps_web_src_modules_voices_components_browse_module, RowFace(), apps_web_src_modules_voices_components_listen_module, CORD_DOWN, CORD_FROM, CORD_TO (+27 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.04
Nodes (74): guardFields(), readingMinutes(), SECURE_COOKIES, AnalyticsEvents, articleBlocks, EmbedBlock, FigureBlock, GalleryBlock (+66 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (34): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+26 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.09
Nodes (23): avatarOf(), apps_web_src_modules_members_components_card_module, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace() (+15 more)

### Community 20 - "counter/actions.ts"
Cohesion: 0.10
Nodes (39): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+31 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.19
Nodes (12): apps_web_src_modules_site_components_harbor_module, Daypart, daypartNow(), DAYPARTS, HarborHero(), HERO_ART, cx(), Key() (+4 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.13
Nodes (32): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+24 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.12
Nodes (31): ref_node_child_process, ref_node_fs, ref_node_os, ref_node_path, ref_node_url, acquireLock(), alive(), die() (+23 more)

### Community 24 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 25 - "faNum"
Cohesion: 0.12
Nodes (18): faNum(), LayerDesigner(), Slider(), Board, BoardItem, apps_web_src_modules_counter_rooms_today_today_module, AnnounceSheet(), Entry (+10 more)

### Community 26 - "menu/queries.ts"
Cohesion: 0.19
Nodes (13): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), FlavorMap, DietTag, Ingredient (+5 more)

### Community 27 - "[locale]/menu/page.tsx"
Cohesion: 0.17
Nodes (17): apps_web_src_app_site_locale_about_about_module, generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL, revalidate (+9 more)

### Community 28 - "games/actions.ts"
Cohesion: 0.24
Nodes (14): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, ticketOf(), TicketState, joinBase() (+6 more)

### Community 29 - "state.ts"
Cohesion: 0.20
Nodes (14): dynamic, KeysPage(), metadata, PersonVM, onThisSite(), counterModeNow(), G, keysIn() (+6 more)

### Community 30 - "verify/route.ts"
Cohesion: 0.18
Nodes (15): dynamic, MISSES, POST(), SignIn(), send(), verify(), phone(), Guests room (guests key, wooden card catalogue) (+7 more)

### Community 31 - "security.ts"
Cohesion: 0.10
Nodes (42): deviceOf(), dynamic, POST(), dynamic, POST(), dynamic, POST(), POST() (+34 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.12
Nodes (29): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Menu (+21 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.12
Nodes (25): CLAUDE.md (project instructions for Claude), graphify usage rules (query first, update after code changes), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+17 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "Voices.ts"
Cohesion: 0.20
Nodes (10): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, PUBLIC_STATUSES, VOICE_STATUS (+2 more)

### Community 36 - "games.ts"
Cohesion: 0.17
Nodes (13): apps_web_src_modules_games_components_games_module, claim(), Door(), go(), ERRORS, GuestPass, Naming(), AVATARS (+5 more)

### Community 37 - "MenuHero.tsx"
Cohesion: 0.25
Nodes (7): Daypart, LAYERS, MenuHero(), apps_web_src_modules_menu_components_menuhero_module, TABLE_CUP, ChalkNote(), apps_web_src_modules_site_components_chalknote_module

### Community 38 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (47): apps_web_src_modules_surveys_components_survey_module, Answers, Question(), Stage, analyse(), fetchToken(), peaksFromLevels(), pickRecorderType() (+39 more)

### Community 39 - "helpers.ts"
Cohesion: 0.20
Nodes (4): pages, adminApi(), isOn(), setSeason()

### Community 40 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 41 - "passes.ts"
Cohesion: 0.14
Nodes (23): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), overLimit() (+15 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (20): DieCard(), closeIcon, useFold(), apps_web_src_modules_menu_components_popups_module, Tray(), addToTray(), clearTray(), empty (+12 more)

### Community 43 - "route.tsx"
Cohesion: 0.11
Nodes (25): asset(), Card, cardFor(), drawable(), GET(), MenuListPage(), metadata, revalidate (+17 more)

### Community 44 - "toFaDigits"
Cohesion: 0.05
Nodes (83): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+75 more)

### Community 45 - "PasswordForm.tsx"
Cohesion: 0.14
Nodes (15): LoginResult, PasswordResult, apps_web_src_modules_counter_components_counter_module, Eye(), JsFlag(), PenIcon(), LockIcon(), NewLockIcon() (+7 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.08
Nodes (31): faMoney(), Desk, DeskCategory, DeskItem, DeskShelf, apps_web_src_modules_counter_rooms_menu_ledger_module, blank(), CategoriesSheet() (+23 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.10
Nodes (29): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), day, Detail(), EraseButton() (+21 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.16
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+4 more)

### Community 49 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), Haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 50 - "session.ts"
Cohesion: 0.06
Nodes (59): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+51 more)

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
Cohesion: 0.12
Nodes (22): Sheet, DeskImage, addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), AddSheet(), Crate() (+14 more)

### Community 57 - "track"
Cohesion: 0.15
Nodes (17): metadata, useSitePath(), AnalyticsTracker(), flush(), getSource(), optedOut(), queue, sessionId() (+9 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.14
Nodes (24): Never invent café facts (prices, address, hours), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys) (+16 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "members/me/route.ts"
Cohesion: 0.25
Nodes (11): DELETE(), dynamic, GET(), dynamic, MePage(), metadata, currentMember(), deleteMember() (+3 more)

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.15
Nodes (6): apps_web_src_app_payload_admin_importmap, apps_web_src_app_payload_admin_importmap_importmap, Args, Args, apps_web_src_app_payload_custom, Args

### Community 62 - "pwa.ts"
Cohesion: 0.25
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 63 - "RichText.tsx"
Cohesion: 0.21
Nodes (9): apps_web_src_modules_content_components_article_module, Embed(), parseEmbed(), Provider, BlockNode, FigureFields, GalleryFields, QAFields (+1 more)

### Community 64 - "Notebook.tsx"
Cohesion: 0.06
Nodes (50): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), DraftQuestion (+42 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "README.md"
Cohesion: 0.17
Nodes (12): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), S3-compatible object storage for images/audio (access-checked voice file route), QrCodes collection (table/poster codes for analytics) (+4 more)

### Community 67 - "Logbook.tsx"
Cohesion: 0.24
Nodes (11): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), apps_web_src_modules_counter_rooms_reports_logbook_module, smooth() (+3 more)

### Community 68 - "unlockEngine"
Cohesion: 0.17
Nodes (12): engineConfigured(), engineOwner(), OWNER(), same(), sessionKey(), sign(), TOTP_SECRET(), unlockEngine() (+4 more)

### Community 69 - "engine/actions.ts"
Cohesion: 0.24
Nodes (9): lockAction(), SwitchResult, unlockAction(), apps_web_src_modules_engine_components_engine_module, EngineDoor(), COUNTER_MODES, ENGINE_PATH, lockEngine() (+1 more)

### Community 70 - "PhoneDesk.tsx"
Cohesion: 0.22
Nodes (9): Cassette(), apps_web_src_modules_voices_components_cassette_module, apps_web_src_modules_voices_components_desk_module, coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+1 more)

### Community 71 - "Architecture doc"
Cohesion: 0.18
Nodes (14): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants) (+6 more)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.32
Nodes (11): saveSignboardAction(), Signboard, apps_web_src_modules_counter_rooms_settings_signboard_module, fa(), SignboardRoom(), save(), weekLines(), Day (+3 more)

### Community 74 - "engine/server.ts"
Cohesion: 0.21
Nodes (19): manifest(), bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, GUEST_MODES (+11 more)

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

### Community 80 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 81 - "menu/constants.ts"
Cohesion: 0.18
Nodes (13): formatSlug(), slugField(), MenuCategories, DAILY, MenuItems, DIET_TAGS, EMBLEM_ART, EMBLEMS (+5 more)

### Community 82 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 83 - "[locale]/layout.tsx"
Cohesion: 0.16
Nodes (16): robots(), AboutPage(), generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), DAY_MAP (+8 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.14
Nodes (14): analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, packages_contracts_src_index_isallowedaudiomime, MemberProfileInput, memberProfileSchema, packages_contracts_src_index_questionshape (+6 more)

### Community 86 - "ref_node_crypto"
Cohesion: 0.40
Nodes (4): ref_node_crypto, ref_node_module, bytes, require

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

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
Cohesion: 0.24
Nodes (7): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, weekday, slugify()

### Community 96 - "games.spec.ts"
Cohesion: 0.18
Nodes (5): codes, tag, BASE, KEEPER, ROOMS

### Community 97 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 99 - "Hall.ts"
Cohesion: 0.16
Nodes (9): clear(), Guest, GuestT, Hall, HallState, Invite, GAMES, isReadyGame() (+1 more)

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
Cohesion: 0.17
Nodes (15): dynamic, EnginePage(), metadata, apps_web_src_modules_engine_components_watch_module, fa(), Grade, WatchDeck(), when (+7 more)

### Community 104 - "cleanFa"
Cohesion: 0.52
Nodes (6): cleanFa(), clean(), KEEP, onCollection(), onGlobal(), persianText()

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
Cohesion: 0.18
Nodes (12): GET(), revalidate, GET(), revalidate, lexicalToPlainText(), LexNode, hoursLine(), llmsText() (+4 more)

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

### Community 122 - "counter/layout.tsx"
Cohesion: 0.21
Nodes (10): CounterLayout(), metadata, viewport, swUrl(), apps_web_src_styles_global, AppFeel(), isWords(), KeyMagnet() (+2 more)

### Community 126 - "Rail.tsx"
Cohesion: 0.14
Nodes (19): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+11 more)

### Community 130 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 137 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 143 - "voices-unpublish.test.ts"
Cohesion: 0.67
Nodes (3): fakeReq(), revalidateSite, runAfterChange()

### Community 159 - "off-menu-to-menu.ts"
Cohesion: 0.60
Nodes (3): OFF_MENU, ctx(), main()

### Community 164 - "[locale]/page.tsx"
Cohesion: 0.17
Nodes (12): apps_web_src_app_site_locale_home_module, generateMetadata(), HomePage(), revalidate, VoicesPage(), DAY_FA, OpeningHours(), apps_web_src_modules_site_components_spotlight_module (+4 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **674 isolated node(s):** `name`, `version`, `private`, `type`, `description` (+669 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `notes.ts`, `Browse.tsx`, `keys.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `apps_web_src_payload_types`, `counter/page.tsx`, `WritingDesk.tsx`, `counter/actions.ts`, `menu/queries.ts`, `games/actions.ts`, `state.ts`, `security.ts`, `[locale]/page.tsx`, `passes.ts`, `route.tsx`, `toFaDigits`, `session.ts`, `Crate.tsx`, `members/me/route.ts`, `Notebook.tsx`, `unlockEngine`, `SignboardRoom.tsx`, `engine/server.ts`, `[locale]/layout.tsx`, `engine/page.tsx`, `PricesRoom.tsx`, `llms.ts`, `Rail.tsx`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `Gramophone.tsx`, `Browse.tsx`, `keys.ts`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `apps_web_src_payload_types`, `TicketBooth.tsx`, `counter/page.tsx`, `PhoneCorner.tsx`, `MyCard.tsx`, `ItemCard.tsx`, `menu/queries.ts`, `[locale]/menu/page.tsx`, `verify/route.ts`, `MenuExperience.tsx`, `games.ts`, `[locale]/page.tsx`, `RecordFlow.tsx`, `trayStore.ts`, `route.tsx`, `session.ts`, `track`, `Notebook.tsx`, `engine/actions.ts`, `persian.ts`, `ItemSheet.tsx`, `Rail.tsx`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._
- **Why does `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)` connect `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)` to `CLAUDE.md (project instructions for Claude)`, `README.md`, `Morning daily job (archive board, expire sold-out, roll up stats)`, `getPayloadClient`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _674 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `notes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08562367864693446 - nodes in this community are weakly interconnected._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07644110275689223 - nodes in this community are weakly interconnected._