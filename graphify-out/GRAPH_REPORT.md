# Graph Report - Abi Cafe  (2026-10-15)

## Corpus Check
- 456 files · ~240,605 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2784 nodes · 6972 edges · 161 communities (138 shown, 23 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `61090ff1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- notes.ts
- Gramophone.tsx
- engine/sections.ts
- PasswordForm.tsx
- [locale]/menu/page.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SiteFooter.tsx
- apps_web_src_payload_types
- dependencies
- games.ts
- TicketBooth.tsx
- keys.ts
- PhoneCorner.tsx
- payload.config.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- counter/actions.ts
- HarborHero.tsx
- ItemRow.tsx
- preview-main.mjs
- games/package.json
- faNum
- ItemSheet.tsx
- [locale]/page.tsx
- track
- today/data.ts
- jalali.ts
- security.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- src/constants.ts
- toFaDigits
- MenuHero.tsx
- VoiceRecorder.tsx
- helpers.ts
- seed.ts
- passes.ts
- trayStore.ts
- route.tsx
- season.ts
- seo-round2.test.ts
- MenuDesk.tsx
- Booth.tsx
- next.config.ts
- season.spec.ts
- session.ts
- Browse.tsx
- contracts/package.json
- compilerOptions
- EngineRoom.tsx
- devDependencies
- راهنمای کارکنان (Staff guide)
- demo-voices.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- SeasonLayer.tsx
- (payload)/layout.tsx
- pwa.ts
- SailNav.tsx
- Surveys.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- README.md
- Logbook.tsx
- engine/server.ts
- fonts.ts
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
- qr.ts
- llms.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- contracts/src/index.ts
- setup-password.sh
- tokens/package.json
- Hall.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- web/package.json
- counter/page.tsx
- Blue Card guest profile (کارت آبی)
- watch.ts
- persianText.ts
- config.ts
- pre-commit
- PricesRoom.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- proxy.ts
- migrations/index.ts
- site.ts
- اتاق‌ها (staff rooms, one per door)
- install.sh
- engine.spec.ts
- [locale]/layout.tsx
- menu/queries.ts
- serverErrors.ts
- Shell.tsx
- import-music.ts
- install-git-hooks.sh
- sfx.ts
- cdn-mode.sh
- engine-setup.sh
- shot.mjs
- demo-meals.ts
- Never invent café facts (prices, address, hours)
- [...slug]/route.ts
- ModerationPanel.tsx
- engine.test.ts
- home/data.ts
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

## Communities (161 total, 23 thin omitted)

### Community 0 - "notes.ts"
Cohesion: 0.09
Nodes (34): tehranDate(), Body(), ForYou(), mark(), apps_web_src_modules_counter_components_foryou_module, Avatar(), mark(), markNoteAction() (+26 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.07
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, apps_web_src_modules_music_components_gramophone_module, PLATTER, reduced() (+41 more)

### Community 2 - "engine/sections.ts"
Cohesion: 0.16
Nodes (20): bootEngine(), forcedOff(), storedModes(), withCeiling(), closed, EngineLog, EngineRoom, cleanModes() (+12 more)

### Community 3 - "PasswordForm.tsx"
Cohesion: 0.16
Nodes (14): LoginResult, PasswordResult, apps_web_src_modules_counter_components_counter_module, Eye(), JsFlag(), LockIcon(), NewLockIcon(), NightField() (+6 more)

### Community 4 - "[locale]/menu/page.tsx"
Cohesion: 0.11
Nodes (23): apps_web_src_app_site_locale_about_about_module, generateMetadata(), revalidate, generateMetadata(), pageOf(), revalidate, generateMetadata(), MEAL_LABEL (+15 more)

### Community 5 - "members/server.ts"
Cohesion: 0.07
Nodes (48): DELETE(), dynamic, dynamic, MePage(), metadata, codeHashOf(), CodeResult, CONSENT_VERSION (+40 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.11
Nodes (53): getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story (+45 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (30): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+22 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.15
Nodes (18): apps_web_src_modules_site_components_footer_module, clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant() (+10 more)

### Community 9 - "apps_web_src_payload_types"
Cohesion: 0.19
Nodes (20): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+12 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "games.ts"
Cohesion: 0.05
Nodes (52): Invite, JoinPage(), metadata, dynamic, GamesPage(), metadata, gamesUrl(), twinAddress() (+44 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.10
Nodes (28): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, at() (+20 more)

### Community 13 - "keys.ts"
Cohesion: 0.08
Nodes (39): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, dynamic (+31 more)

### Community 14 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (32): formatDayMonth(), formatDuration(), RowFace(), apps_web_src_modules_voices_components_listen_module, CORD_DOWN, CORD_FROM, CORD_TO, CORD_UP (+24 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.05
Nodes (60): AnalyticsEvents, Authors, group, JournalCategories, Tags, pausedKeys(), GamePasses, allow() (+52 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.07
Nodes (47): relativeUrl(), Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText() (+39 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.08
Nodes (25): apps_web_src_modules_members_components_card_module, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS (+17 more)

### Community 20 - "counter/actions.ts"
Cohesion: 0.12
Nodes (33): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+25 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.19
Nodes (12): apps_web_src_modules_site_components_harbor_module, Daypart, daypartNow(), DAYPARTS, HarborHero(), HERO_ART, cx(), Key() (+4 more)

### Community 22 - "ItemRow.tsx"
Cohesion: 0.15
Nodes (29): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+21 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.13
Nodes (30): ref_node_child_process, ref_node_os, ref_node_path, ref_node_url, acquireLock(), alive(), die(), force (+22 more)

### Community 24 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 25 - "faNum"
Cohesion: 0.06
Nodes (42): setNameAction(), LogoutKey(), NameEditor(), PenIcon(), faNum(), Sheet(), Toast, useDialog() (+34 more)

### Community 26 - "ItemSheet.tsx"
Cohesion: 0.10
Nodes (22): MenuCategories, DAILY, MenuItems, apps_web_src_modules_menu_components_choicepop_module, CupDiagram(), ING, Steam(), TasteMeter() (+14 more)

### Community 27 - "[locale]/page.tsx"
Cohesion: 0.14
Nodes (17): AboutPage(), apps_web_src_app_site_locale_home_module, generateMetadata(), HomePage(), revalidate, VoicesPage(), getRecords(), DAY_FA (+9 more)

### Community 28 - "track"
Cohesion: 0.17
Nodes (14): metadata, flush(), getSource(), optedOut(), queue, sessionId(), track(), ErrorWatch() (+6 more)

### Community 29 - "today/data.ts"
Cohesion: 0.21
Nodes (10): dynamic, metadata, TodayRoom(), tehranDayLine(), Board, BoardCategory, BoardItem, BoardShelf (+2 more)

### Community 30 - "jalali.ts"
Cohesion: 0.38
Nodes (12): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+4 more)

### Community 31 - "security.ts"
Cohesion: 0.09
Nodes (56): deviceOf(), dynamic, POST(), POST(), dynamic, POST(), dynamic, GET() (+48 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.14
Nodes (26): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Menu (+18 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.20
Nodes (17): CLAUDE.md (project instructions for Claude), graphify usage rules (query first, update after code changes), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+9 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "src/constants.ts"
Cohesion: 0.14
Nodes (17): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, MOOD_ORDER, PUBLIC_STATUSES (+9 more)

### Community 36 - "toFaDigits"
Cohesion: 0.32
Nodes (12): toFaDigits(), apps_web_src_modules_menu_components_season_module, Card(), SeasonFeature(), SeasonLeft(), SeasonPick, SeasonTile(), two() (+4 more)

### Community 37 - "MenuHero.tsx"
Cohesion: 0.25
Nodes (7): Daypart, LAYERS, MenuHero(), apps_web_src_modules_menu_components_menuhero_module, TABLE_CUP, ChalkNote(), apps_web_src_modules_site_components_chalknote_module

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.14
Nodes (25): apps_web_src_modules_surveys_components_survey_module, Answers, Question(), Stage, PublicSurvey, analyse(), fetchToken(), peaksFromLevels() (+17 more)

### Community 39 - "helpers.ts"
Cohesion: 0.20
Nodes (4): pages, adminApi(), isOn(), setSeason()

### Community 40 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 41 - "passes.ts"
Cohesion: 0.18
Nodes (13): dynamic, MISSES, Claim, claimPass(), GuestPass, hashCode(), nameGuest(), PASS_COOKIE (+5 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (19): DieCard(), closeIcon, useFold(), apps_web_src_modules_menu_components_popups_module, Tray(), addToTray(), clearTray(), empty (+11 more)

### Community 43 - "route.tsx"
Cohesion: 0.18
Nodes (15): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+7 more)

### Community 44 - "season.ts"
Cohesion: 0.24
Nodes (18): JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), toJalali(), fa(), LENGTHS, SeasonDraft, SeasonPicker() (+10 more)

### Community 45 - "seo-round2.test.ts"
Cohesion: 0.29
Nodes (6): itemsInText(), mentions(), Named, storiesForItems(), StoryLink, StoryText

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (40): faMoney(), CategoryDraft, CategoryDraftInput, deleteItemAction(), first(), ItemDraft, ItemDraftInput, money (+32 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.09
Nodes (31): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), day, Detail(), EraseButton() (+23 more)

### Community 48 - "next.config.ts"
Cohesion: 0.13
Nodes (11): csp, dirname, httpsSite, nextConfig, securityHeaders, call(), created, photoFile (+3 more)

### Community 49 - "season.spec.ts"
Cohesion: 0.31
Nodes (8): addMonths(), monthsRange(), MONTH_THEMES, lastYear, MORE, now, OFF, thisMonth

### Community 50 - "session.ts"
Cohesion: 0.06
Nodes (46): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+38 more)

### Community 51 - "Browse.tsx"
Cohesion: 0.17
Nodes (20): Browse(), Finding, apps_web_src_modules_voices_components_browse_module, START, MOOD_TAPE, PublicVoice, anyHeard(), CALM (+12 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+9 more)

### Community 54 - "EngineRoom.tsx"
Cohesion: 0.12
Nodes (23): lockAction(), setModeAction(), SwitchResult, unlockAction(), apps_web_src_modules_engine_components_engine_module, EngineDoor(), clock, COUNTER_HINT (+15 more)

### Community 55 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 56 - "راهنمای کارکنان (Staff guide)"
Cohesion: 0.33
Nodes (9): Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), تابلوی کلیدها (key board: per-person access keys), Staff safety rules (at least one active staff-key holder, no self-removal, one-time password), راهنمای کارکنان (Staff guide), One-time password onboarding (first login sets own password) (+1 more)

### Community 57 - "demo-voices.ts"
Cohesion: 0.32
Nodes (7): Demo, DEMOS, dirname, hum(), ref(), run(), ref_fs

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.16
Nodes (19): First-party analytics (no cookies, GPC/DNT respected, retention purge), «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), DailyStats (nightly rollup of raw events), Events collection (music nights, workshops) (+11 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "SeasonLayer.tsx"
Cohesion: 0.29
Nodes (5): apps_web_src_modules_menu_components_seasonlayer_module, SeasonLayer(), SeasonMini(), SeasonPiece, SEASON_LAYERS

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.15
Nodes (6): apps_web_src_app_payload_admin_importmap, apps_web_src_app_payload_admin_importmap_importmap, Args, Args, apps_web_src_app_payload_custom, Args

### Community 62 - "pwa.ts"
Cohesion: 0.32
Nodes (9): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+1 more)

### Community 63 - "SailNav.tsx"
Cohesion: 0.18
Nodes (10): apps_web_src_modules_site_components_chrome_module, HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader() (+2 more)

### Community 64 - "Surveys.ts"
Cohesion: 0.06
Nodes (43): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), Embed() (+35 more)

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
Cohesion: 0.21
Nodes (20): dynamic, EnginePage(), metadata, device(), engineConfigured(), engineLog(), engineOwner(), engineSession() (+12 more)

### Community 69 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (22): Cassette(), apps_web_src_modules_voices_components_cassette_module, apps_web_src_modules_voices_components_desk_module, coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+14 more)

### Community 71 - "Architecture doc"
Cohesion: 0.18
Nodes (13): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks) (+5 more)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.34
Nodes (10): Signboard, apps_web_src_modules_counter_rooms_settings_signboard_module, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "persian.ts"
Cohesion: 0.21
Nodes (9): formatSlug(), slugField(), ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, weekday (+1 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "revalidate.ts"
Cohesion: 0.13
Nodes (24): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+16 more)

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.18
Nodes (6): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), Haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 82 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 83 - "llms.ts"
Cohesion: 0.11
Nodes (21): GET(), revalidate, GET(), revalidate, readingMinutes(), articleBlocks, EmbedBlock, FigureBlock (+13 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.06
Nodes (34): port, server, token(), until(), wait(), getMenu, fakeReq(), revalidateSite (+26 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 91 - "Hall.ts"
Cohesion: 0.08
Nodes (19): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+11 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.14
Nodes (4): apps_web_src_modules_engine_components_repair_module, SectionGate(), SECTION_BY_ID, guestMode()

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 97 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 100 - "counter/page.tsx"
Cohesion: 0.09
Nodes (23): dynamic, art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata (+15 more)

### Community 102 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.25
Nodes (8): Blue Card guest profile (کارت آبی), Path B: invite only where it pays off, /me «کارت من» page, member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "watch.ts"
Cohesion: 0.21
Nodes (10): apps_web_src_modules_engine_components_watch_module, fa(), Grade, WatchDeck(), when, Drizzle, getWatch(), num() (+2 more)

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

### Community 109 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 110 - "proxy.ts"
Cohesion: 0.20
Nodes (13): manifest(), sectionOfPath(), offSections(), guestModeNow(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS (+5 more)

### Community 112 - "site.ts"
Cohesion: 0.18
Nodes (15): robots(), MenuPage(), everything(), globalChange(), lastChange(), newest(), Payload, revalidate (+7 more)

### Community 114 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+3 more)

### Community 117 - "engine.spec.ts"
Cohesion: 0.12
Nodes (8): send(), OWNED, codes, phone(), tag, BASE, KEEPER, ROOMS

### Community 122 - "[locale]/layout.tsx"
Cohesion: 0.11
Nodes (20): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), swUrl(), OG_IMAGE (+12 more)

### Community 123 - "menu/queries.ts"
Cohesion: 0.16
Nodes (16): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), FlavorMap, DietTag, Ingredient (+8 more)

### Community 126 - "Shell.tsx"
Cohesion: 0.13
Nodes (24): CounterLayout(), metadata, viewport, dynamic, LoginPage(), metadata, safeNext(), badgesAction() (+16 more)

### Community 128 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 132 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 142 - "Never invent café facts (prices, address, hours)"
Cohesion: 0.50
Nodes (4): Never invent café facts (prices, address, hours), SiteSettings hoursExceptions (closures, special hours), Nothing fabricated is published, سر در (café settings room: hours on brass plate, address, map)

### Community 144 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 147 - "engine.test.ts"
Cohesion: 0.20
Nodes (9): Snapshot, base32(), totpAt(), RFC-6238, RFC-6238, ref_node_crypto, ref_node_module, bytes (+1 more)

### Community 149 - "home/data.ts"
Cohesion: 0.13
Nodes (23): daysBetween(), getShelf(), idOf(), Pick, SeasonSheet, Shelf, thumb(), Window (+15 more)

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
- **Why does `getPayloadClient` connect `getPayloadClient` to `notes.ts`, `Gramophone.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `apps_web_src_payload_types`, `TicketBooth.tsx`, `keys.ts`, `WritingDesk.tsx`, `counter/actions.ts`, `home/data.ts`, `faNum`, `[locale]/page.tsx`, `today/data.ts`, `security.ts`, `passes.ts`, `seo-round2.test.ts`, `MenuDesk.tsx`, `Booth.tsx`, `session.ts`, `Browse.tsx`, `Surveys.ts`, `Logbook.tsx`, `engine/server.ts`, `SignboardRoom.tsx`, `llms.ts`, `watch.ts`, `PricesRoom.tsx`, `site.ts`, `menu/queries.ts`, `Shell.tsx`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `Gramophone.tsx`, `[locale]/menu/page.tsx`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `apps_web_src_payload_types`, `games.ts`, `TicketBooth.tsx`, `keys.ts`, `PhoneCorner.tsx`, `MyCard.tsx`, `home/data.ts`, `ItemRow.tsx`, `ItemSheet.tsx`, `[locale]/page.tsx`, `track`, `MenuExperience.tsx`, `VoiceRecorder.tsx`, `trayStore.ts`, `route.tsx`, `season.ts`, `Browse.tsx`, `EngineRoom.tsx`, `Surveys.ts`, `RecordFlow.tsx`, `persian.ts`, `engine.spec.ts`, `menu/queries.ts`, `Shell.tsx`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `README.md`, `getPayloadClient`, `Architecture doc`, `keys.ts`, `proxy.ts`, `Never invent café facts (prices, address, hours)`, `راهنمای کارکنان (Staff guide)`, `faNum`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `today/data.ts`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _673 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `notes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08826945412311266 - nodes in this community are weakly interconnected._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07393483709273183 - nodes in this community are weakly interconnected._