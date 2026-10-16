# Graph Report - Abi Cafe  (2026-10-16)

## Corpus Check
- 460 files · ~242,663 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2802 nodes · 7024 edges · 169 communities (147 shown, 22 thin omitted)
- Extraction: 98% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e5d29e5a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- notes.ts
- Gramophone.tsx
- sitemap.ts
- security.ts
- [locale]/menu/page.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SiteFooter.tsx
- toFaDigits
- dependencies
- HallView.tsx
- TicketBooth.tsx
- json
- PhoneCorner.tsx
- payload.config.ts
- compilerOptions
- PageLoading.tsx
- journal/actions.ts
- MyCard.tsx
- PasswordForm.tsx
- [locale]/page.tsx
- ItemCard.tsx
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
- src/constants.ts
- ItemRow.tsx
- WritingDesk.tsx
- VoiceRecorder.tsx
- ItemSheet.tsx
- seed.ts
- passes.ts
- trayStore.ts
- card/shape.ts
- home/data.ts
- ref_vitest
- members/me/route.ts
- Booth.tsx
- demo-voices.ts
- SurveyRunner.tsx
- session.ts
- Browse.tsx
- contracts/package.json
- compilerOptions
- engine/sections.ts
- devDependencies
- pwa.ts
- boot.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- helpers.ts
- (payload)/layout.tsx
- Users.ts
- verify/route.ts
- Surveys.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- Logbook.tsx
- engine/server.ts
- currentPass
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- menu/constants.ts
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
- Morning daily job (archive board, expire sold-out, roll up stats)
- ledger.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- keys.ts
- persian.ts
- web/package.json
- engine.test.ts
- DoozTable.tsx
- Shell.tsx
- shot.mjs
- Blue Card guest profile (کارت آبی)
- engine/page.tsx
- persianText.ts
- pre-commit
- PricesRoom.tsx
- games.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- state.ts
- migrations/index.ts
- MenuHero.tsx
- ModerationPanel.tsx
- اتاق‌ها (staff rooms, one per door)
- install.sh
- engine.spec.ts
- import-music.ts
- [locale]/layout.tsx
- relativeUrl
- serverErrors.ts
- counter/layout.tsx
- tokens/src/index.ts
- PricesRoom
- footerPages.ts
- install-git-hooks.sh
- sfx.ts
- cdn-mode.sh
- engine-setup.sh
- LiveRefresh.tsx
- access.ts
- @abi/tokens
- AGENTS.md
- @colyseus/sdk
- payload.ts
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
2. `toFaDigits()` - 87 edges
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
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Nothing fabricated is published`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Communities (169 total, 22 thin omitted)

### Community 0 - "notes.ts"
Cohesion: 0.09
Nodes (34): Body(), ForYou(), mark(), apps_web_src_modules_counter_components_foryou_module, Avatar(), createNoteAction(), fresh(), mark() (+26 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.05
Nodes (60): useSitePath(), ARM, breathes(), Crate, Gramophone(), HORN, apps_web_src_modules_music_components_gramophone_module, PLATTER (+52 more)

### Community 2 - "sitemap.ts"
Cohesion: 0.29
Nodes (9): manifest(), everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap() (+1 more)

### Community 3 - "security.ts"
Cohesion: 0.11
Nodes (22): dynamic, dynamic, GET(), PURPOSES, downsample(), dynamic, maxDuration, AudioContainer (+14 more)

### Community 4 - "[locale]/menu/page.tsx"
Cohesion: 0.13
Nodes (21): asset(), Card, cardFor(), drawable(), GET(), apps_web_src_app_site_locale_about_about_module, AboutPage(), generateMetadata() (+13 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (39): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+31 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.12
Nodes (46): generateStaticParams(), getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction() (+38 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (30): ArticlePage(), authorLd(), generateMetadata(), revalidate, mediaAbsoluteUrl(), formatDate(), apps_web_src_modules_content_components_article_module, Embed() (+22 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.15
Nodes (18): apps_web_src_modules_site_components_footer_module, clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant() (+10 more)

### Community 9 - "toFaDigits"
Cohesion: 0.15
Nodes (22): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+14 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.12
Nodes (20): Invite, apps_web_src_modules_games_components_games_module, GuestPass, clock, CLOSED, dayKey, HallView(), until() (+12 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.12
Nodes (16): Ticket, at(), Batch, clock, dayKey, PrintStrip(), Showcase(), showCode() (+8 more)

### Community 13 - "json"
Cohesion: 0.20
Nodes (23): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), dynamic (+15 more)

### Community 14 - "PhoneCorner.tsx"
Cohesion: 0.11
Nodes (34): formatDayMonth(), formatDuration(), RowFace(), apps_web_src_modules_voices_components_listen_module, CORD_DOWN, CORD_FROM, CORD_TO, CORD_UP (+26 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.08
Nodes (23): Item, MEALS, DELETE, GET, OPTIONS, PATCH, POST, PUT (+15 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "journal/actions.ts"
Cohesion: 0.15
Nodes (21): LAYOUTS, openStoryAction(), saveStoryAction(), Story, blockNode(), el(), FigureImage, imageOf() (+13 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.08
Nodes (25): Naming(), PickGame(), avatarOf(), apps_web_src_modules_members_components_card_module, announceCard(), CARD_EVENT, CardHint, readCardHint() (+17 more)

### Community 20 - "PasswordForm.tsx"
Cohesion: 0.12
Nodes (18): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, apps_web_src_modules_counter_components_counter_module, Eye() (+10 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.10
Nodes (27): apps_web_src_app_site_locale_home_module, HomePage(), revalidate, apps_web_src_modules_content_components_journal_module, apps_web_src_modules_content_components_postcard_module, PostCard(), EMBLEM_ART, apps_web_src_modules_site_components_harbor_module (+19 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.20
Nodes (20): lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks(), needsChoice() (+12 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (29): ref_node_child_process, ref_node_os, ref_node_url, acquireLock(), alive(), die(), force, gamesLog (+21 more)

### Community 24 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 25 - "faNum"
Cohesion: 0.11
Nodes (20): faNum(), CategoriesSheet(), LayerDesigner(), Slider(), AddSheet(), Board, BoardItem, apps_web_src_modules_counter_rooms_today_today_module (+12 more)

### Community 26 - "menu/queries.ts"
Cohesion: 0.16
Nodes (17): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), FlavorMap, SeasonPick, DietTag (+9 more)

### Community 27 - "Notebook.tsx"
Cohesion: 0.17
Nodes (17): deleteSurveyAction(), saveSurveyAction(), setSurveyStatusAction(), SurveyWords, toBlocks(), TYPES, DraftQuestion, QType (+9 more)

### Community 28 - "track"
Cohesion: 0.13
Nodes (18): metadata, AnalyticsTracker(), flush(), getSource(), optedOut(), queue, sessionId(), setSource() (+10 more)

### Community 29 - "MenuDesk.tsx"
Cohesion: 0.08
Nodes (31): faMoney(), Desk, DeskCategory, DeskItem, DeskShelf, apps_web_src_modules_counter_rooms_menu_ledger_module, blank(), ING (+23 more)

### Community 30 - "StaffNotes.ts"
Cohesion: 0.19
Nodes (10): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes (+2 more)

### Community 31 - "counter/actions.ts"
Cohesion: 0.14
Nodes (30): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+22 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.13
Nodes (27): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Menu (+19 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (17): CLAUDE.md (project instructions for Claude), Never invent café facts (prices, address, hours), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+9 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "src/constants.ts"
Cohesion: 0.11
Nodes (19): SLEEVE_TONES, Tracks, VoicePhotos, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+11 more)

### Community 36 - "ItemRow.tsx"
Cohesion: 0.15
Nodes (20): beans(), ItemRow(), apps_web_src_modules_menu_components_season_module, Card(), houseCardClass, seasonCardClass, SeasonDress(), SeasonFeature() (+12 more)

### Community 37 - "WritingDesk.tsx"
Cohesion: 0.08
Nodes (27): LogoutKey(), apps_web_src_modules_counter_rooms_journal_desk_module, BlockView(), dayOf(), domToRuns(), esc(), INSERTS, LAYOUTS (+19 more)

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.20
Nodes (19): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), apps_web_src_modules_voices_components_recorder_module (+11 more)

### Community 39 - "ItemSheet.tsx"
Cohesion: 0.19
Nodes (11): apps_web_src_modules_menu_components_choicepop_module, CupDiagram(), ING, Steam(), TasteMeter(), DieCard(), TAG_LABEL, apps_web_src_modules_menu_components_menu_module (+3 more)

### Community 40 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 41 - "passes.ts"
Cohesion: 0.13
Nodes (26): SECURE_COOKIES, issuePassesAction(), replacePassAction(), getTickets(), PassDoc, ticketOf(), TicketState, joinBase() (+18 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.25
Nodes (16): Tray(), addToTray(), clearTray(), empty, lines, listeners, load(), save() (+8 more)

### Community 43 - "card/shape.ts"
Cohesion: 0.29
Nodes (9): Words(), dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin() (+1 more)

### Community 44 - "home/data.ts"
Cohesion: 0.06
Nodes (68): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+60 more)

### Community 45 - "ref_vitest"
Cohesion: 0.05
Nodes (36): port, server, Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay() (+28 more)

### Community 46 - "members/me/route.ts"
Cohesion: 0.24
Nodes (14): DELETE(), dynamic, GET(), POST(), dynamic, MePage(), metadata, cleanFa() (+6 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.08
Nodes (35): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), day, Detail(), EraseButton() (+27 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.16
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+4 more)

### Community 49 - "SurveyRunner.tsx"
Cohesion: 0.12
Nodes (24): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), FirstAsk(), apps_web_src_modules_surveys_components_survey_module, Answers, Question() (+16 more)

### Community 50 - "session.ts"
Cohesion: 0.07
Nodes (48): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, metadata (+40 more)

### Community 51 - "Browse.tsx"
Cohesion: 0.15
Nodes (22): Browse(), Finding, apps_web_src_modules_voices_components_browse_module, START, getPublicVoices(), photoOf(), playCounts(), PublicVoice (+14 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+9 more)

### Community 54 - "engine/sections.ts"
Cohesion: 0.12
Nodes (26): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+18 more)

### Community 55 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 56 - "pwa.ts"
Cohesion: 0.21
Nodes (12): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+4 more)

### Community 57 - "boot.ts"
Cohesion: 0.40
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+9 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "helpers.ts"
Cohesion: 0.20
Nodes (4): pages, adminApi(), isOn(), setSeason()

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.15
Nodes (6): apps_web_src_app_payload_admin_importmap, apps_web_src_app_payload_admin_importmap_importmap, Args, Args, apps_web_src_app_payload_custom, Args

### Community 62 - "Users.ts"
Cohesion: 0.18
Nodes (12): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+4 more)

### Community 63 - "verify/route.ts"
Cohesion: 0.22
Nodes (11): dynamic, MISSES, SignIn(), send(), verify(), phone(), memberProfileSchema, memberVerifySchema (+3 more)

### Community 64 - "Surveys.ts"
Cohesion: 0.12
Nodes (23): getNotebook(), NoteSurvey, toDraft(), Bar(), fa(), MOOD_FA, SurveyResults(), common (+15 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "کار تیمی (Team workflow guide)"
Cohesion: 0.15
Nodes (20): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333) (+12 more)

### Community 67 - "Logbook.tsx"
Cohesion: 0.24
Nodes (11): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), apps_web_src_modules_counter_rooms_reports_logbook_module, smooth() (+3 more)

### Community 68 - "engine/server.ts"
Cohesion: 0.31
Nodes (14): currentSessionId(), device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER() (+6 more)

### Community 69 - "currentPass"
Cohesion: 0.24
Nodes (10): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+2 more)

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
Cohesion: 0.32
Nodes (11): saveSignboardAction(), Signboard, apps_web_src_modules_counter_rooms_settings_signboard_module, fa(), SignboardRoom(), save(), weekLines(), Day (+3 more)

### Community 74 - "menu/constants.ts"
Cohesion: 0.26
Nodes (8): DAILY, DIET_TAGS, EMBLEMS, HOUR_RE, INGREDIENTS, INKS, ITEM_STATUS, MEALS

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
Nodes (14): formatSlug(), slugField(), normalizeFa(), readingMinutes(), slugify(), articleBlocks, EmbedBlock, FigureBlock (+6 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.12
Nodes (19): deviceOf(), dynamic, POST(), QuestionShape, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput (+11 more)

### Community 86 - "members/collections.ts"
Cohesion: 0.18
Nodes (9): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+1 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 91 - "ledger.ts"
Cohesion: 0.26
Nodes (10): toLatinDigits(), isMissing(), parseThousands(), Prices, roundTo(), showThousands(), Field(), move() (+2 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.13
Nodes (6): apps_web_src_modules_engine_components_repair_module, SectionGate(), SECTION_BY_ID, SectionId, ensureEngine(), guestMode()

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "keys.ts"
Cohesion: 0.10
Nodes (29): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, KeyBoard(), label() (+21 more)

### Community 96 - "persian.ts"
Cohesion: 0.13
Nodes (16): GET(), revalidate, GET(), revalidate, ARABIC_TO_PERSIAN, formatPrice(), jalaliLong, jalaliShort (+8 more)

### Community 97 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 98 - "engine.test.ts"
Cohesion: 0.20
Nodes (9): DEFAULT_MODES, base32(), totpAt(), RFC-6238, RFC-6238, ref_node_crypto, ref_node_module, bytes (+1 more)

### Community 99 - "DoozTable.tsx"
Cohesion: 0.21
Nodes (9): apps_web_src_modules_games_components_dooz_module, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+1 more)

### Community 100 - "Shell.tsx"
Cohesion: 0.07
Nodes (47): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+39 more)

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
Cohesion: 0.15
Nodes (18): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, apps_web_src_modules_counter_rooms_prices_ledger_module, Bulk (+10 more)

### Community 108 - "games.ts"
Cohesion: 0.33
Nodes (8): claim(), Door(), go(), ERRORS, AVATARS, AvatarSlug, normalizePassCode(), READY_GAMES

### Community 109 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 110 - "state.ts"
Cohesion: 0.18
Nodes (16): sectionOfPath(), counterModeNow(), G, guestModeNow(), keysIn(), modesNow(), Snapshot, config (+8 more)

### Community 112 - "MenuHero.tsx"
Cohesion: 0.25
Nodes (7): Daypart, LAYERS, MenuHero(), apps_web_src_modules_menu_components_menuhero_module, TABLE_CUP, ChalkNote(), apps_web_src_modules_site_components_chalknote_module

### Community 114 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 117 - "engine.spec.ts"
Cohesion: 0.14
Nodes (6): OWNED, codes, tag, BASE, KEEPER, ROOMS

### Community 119 - "import-music.ts"
Cohesion: 0.39
Nodes (6): ctx(), dirname, run(), sleeveImage(), MUSIC, ref_fs

### Community 122 - "[locale]/layout.tsx"
Cohesion: 0.11
Nodes (26): robots(), JournalPage(), metadata, revalidate, generateMetadata(), SiteLayout(), viewport, metadata (+18 more)

### Community 123 - "relativeUrl"
Cohesion: 0.15
Nodes (22): JournalRoom(), asMedia(), MediaLike, ORIGIN, relativeUrl(), Block, Desk, getWritingDesk() (+14 more)

### Community 126 - "counter/layout.tsx"
Cohesion: 0.13
Nodes (16): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+8 more)

### Community 127 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 128 - "PricesRoom"
Cohesion: 0.38
Nodes (6): money(), pricesOf(), PricesRoom(), applyBulk(), entriesFor(), saveLine()

### Community 130 - "footerPages.ts"
Cohesion: 0.53
Nodes (4): FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized()

### Community 132 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 137 - "LiveRefresh.tsx"
Cohesion: 0.50
Nodes (4): firstAnswer, heard(), LIVE_EVENT, LiveRefresh()

### Community 139 - "access.ts"
Cohesion: 0.11
Nodes (21): guardFields(), AnalyticsEvents, pausedKeys(), allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody() (+13 more)

### Community 149 - "payload.ts"
Cohesion: 0.35
Nodes (6): uploadPictureAction(), adjust(), bulkPriceAction(), clean(), setPriceAction(), Done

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
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `notes.ts`, `sitemap.ts`, `security.ts`, `[locale]/menu/page.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `toFaDigits`, `json`, `journal/actions.ts`, `payload.ts`, `[locale]/page.tsx`, `menu/queries.ts`, `Notebook.tsx`, `counter/actions.ts`, `passes.ts`, `home/data.ts`, `members/me/route.ts`, `SurveyRunner.tsx`, `session.ts`, `Browse.tsx`, `boot.ts`, `Surveys.ts`, `engine/server.ts`, `currentPass`, `SignboardRoom.tsx`, `contracts/src/index.ts`, `keys.ts`, `persian.ts`, `Shell.tsx`, `engine/page.tsx`, `PricesRoom.tsx`, `relativeUrl`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `Gramophone.tsx`, `[locale]/menu/page.tsx`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `TicketBooth.tsx`, `PhoneCorner.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `menu/queries.ts`, `MenuExperience.tsx`, `ItemRow.tsx`, `VoiceRecorder.tsx`, `ItemSheet.tsx`, `trayStore.ts`, `home/data.ts`, `SurveyRunner.tsx`, `Browse.tsx`, `verify/route.ts`, `RecordFlow.tsx`, `Posts.ts`, `persian.ts`, `Shell.tsx`, `engine/page.tsx`, `games.ts`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `کار تیمی (Team workflow guide)`, `WritingDesk.tsx`, `getPayloadClient`, `Architecture doc`, `home/data.ts`, `state.ts`, `payload.ts`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `keys.ts`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _673 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `notes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08902439024390243 - nodes in this community are weakly interconnected._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05368382080710848 - nodes in this community are weakly interconnected._