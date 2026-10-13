# Graph Report - Abi Cafe  (2026-10-13)

## Corpus Check
- 433 files · ~224,719 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2643 nodes · 6600 edges · 161 communities (139 shown, 22 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f2f314e6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- keys.ts
- Gramophone.tsx
- EngineRoom.tsx
- Notebook.tsx
- security.ts
- members/server.ts
- getPayloadClient
- MenuDesk.tsx
- session.ts
- jsonld.tsx
- dependencies
- games.ts
- TicketBooth.tsx
- counter/page.tsx
- track
- counter/actions.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- menu/queries.ts
- [locale]/menu/page.tsx
- HarborHero.tsx
- ItemCard.tsx
- preview-main.mjs
- [locale]/page.tsx
- qr.ts
- PasswordForm.tsx
- useToast
- SurveyRunner.tsx
- passes.ts
- site.ts
- Tapes.tsx
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- contracts/src/index.ts
- [locale]/voices/page.tsx
- src/constants.ts
- engine.spec.ts
- engine/server.ts
- [locale]/layout.tsx
- HomePicks.tsx
- Browse.tsx
- toFaDigits
- Posts.ts
- payload.config.ts
- menu/constants.ts
- seed.ts
- Voices.ts
- Booth.tsx
- games/package.json
- contracts/package.json
- compilerOptions
- Shell.tsx
- devDependencies
- Crate.tsx
- persian.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- Hall
- (payload)/layout.tsx
- next.config.ts
- StaffNotes.ts
- Users.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- ref_vitest
- proxy.ts
- engine/sections.ts
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- reports/page.tsx
- main
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- members/collections.ts
- route.tsx
- MyCard.tsx
- SiteFooter.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- اتاق‌ها (staff rooms, one per door)
- Dooz.ts
- setup-password.sh
- tokens/package.json
- loadEngine
- demo-voices.ts
- backup.sh
- SectionGate.tsx
- soundsLike.ts
- verify/route.ts
- ItemSheet.tsx
- web/package.json
- import-music.ts
- access.ts
- faNum
- [...slug]/route.ts
- Blue Card guest profile (کارت آبی)
- engine/page.tsx
- persianText.ts
- tokens/src/index.ts
- pre-commit
- off-menu-to-menu.ts
- Dooz
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- migrations/index.ts
- MenuHero.tsx
- globals.ts
- shot.mjs
- manifest.webmanifest/route.ts
- voices/constants.ts
- engine.test.ts
- راهنمای کارکنان (Staff guide)
- Hall.ts
- serverErrors.ts
- LogoutKey.tsx
- logout/route.ts
- notes.ts
- install-git-hooks.sh
- موتورخانه: پنل خصوصی توسعه‌دهنده
- ModerationPanel.tsx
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
- helpers.ts

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 155 edges
2. `toFaDigits()` - 83 edges
3. `actor()` - 57 edges
4. `say()` - 52 edges
5. `faNum()` - 40 edges
6. `holds()` - 39 edges
7. `logRoom()` - 36 edges
8. `requireStaff()` - 36 edges
9. `useToast()` - 33 edges
10. `track()` - 30 edges

## Surprising Connections (you probably didn't know these)
- `Privacy and consent (masked phone, audit-log, account delete)` --conceptually_related_to--> `maskMobile()`  [INFERRED]
  docs/profiles-plan-fa.md → packages/contracts/src/members.ts
- `Access always checked on the server, not by hiding buttons` --references--> `actor()`  [INFERRED]
  docs/phase2-design-fa.md → apps/web/src/modules/counter/rooms/server.ts
- `Three-stamp login sheet (phone, code, name/face)` --conceptually_related_to--> `normalizeMobile()`  [INFERRED]
  docs/profiles-plan-fa.md → packages/contracts/src/members.ts
- `CLAUDE.md (project instructions for Claude)` --references--> `actor()`  [EXTRACTED]
  CLAUDE.md → apps/web/src/modules/counter/rooms/server.ts
- `Room actions re-check keys server-side and write via Local API with overrideAccess:false` --references--> `actor()`  [EXTRACTED]
  docs/architecture.md → apps/web/src/modules/counter/rooms/server.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Shared hot-spot files requiring coordination** — apps_web_src_payload_config, apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_proxy, apps_web_next_config, docs_architecture_packages_tokens [EXTRACTED 1.00]
- **Blue Card login flow** — docs_profiles_plan_fa_three_stamp_login, docs_profiles_plan_fa_public_member_routes, docs_profiles_plan_fa_otp_requests, docs_profiles_plan_fa_member_sessions, docs_profiles_plan_fa_sms_otp_service [EXTRACTED 1.00]
- **Adding a staff area: key, door, room, actor guard** — apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_modules_counter_rooms_server_actor, claude_adding_area_procedure, docs_architecture_adding_future_modules, docs_phase2_design_fa_access_keys [INFERRED 0.85]
- **Today-only state that expires by Tehran date** — docs_phase2_design_fa_today_expiry_principle, docs_phase2_design_fa_menuitems_soldout, docs_phase2_design_fa_todayboard, docs_staff_guide_fa_chalkboard_room, apps_web_src_lib_tehran [INFERRED 0.85]

## Communities (161 total, 22 thin omitted)

### Community 0 - "keys.ts"
Cohesion: 0.09
Nodes (34): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, KeyBoard(), label() (+26 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (50): ARM, breathes(), Crate, Gramophone(), HORN, apps_web_src_modules_music_components_gramophone_module, PLATTER, reduced() (+42 more)

### Community 2 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (19): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+11 more)

### Community 3 - "Notebook.tsx"
Cohesion: 0.09
Nodes (32): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), blankQ(), Builder(), dayOf() (+24 more)

### Community 4 - "security.ts"
Cohesion: 0.11
Nodes (37): deviceOf(), dynamic, POST(), dynamic, POST(), POST(), dynamic, POST() (+29 more)

### Community 5 - "members/server.ts"
Cohesion: 0.07
Nodes (47): DELETE(), dynamic, GET(), dynamic, MePage(), metadata, codeHashOf(), CodeResult (+39 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.12
Nodes (52): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, getStoryBody() (+44 more)

### Community 7 - "MenuDesk.tsx"
Cohesion: 0.08
Nodes (37): CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction(), first(), ItemDraft, ItemDraftInput (+29 more)

### Community 8 - "session.ts"
Cohesion: 0.06
Nodes (54): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+46 more)

### Community 9 - "jsonld.tsx"
Cohesion: 0.15
Nodes (26): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+18 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "games.ts"
Cohesion: 0.06
Nodes (44): Invite, metadata, apps_web_src_modules_games_components_dooz_module, centre(), DoozState, DoozTable(), Player, Tag() (+36 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.10
Nodes (27): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+19 more)

### Community 13 - "counter/page.tsx"
Cohesion: 0.13
Nodes (21): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata (+13 more)

### Community 14 - "track"
Cohesion: 0.11
Nodes (21): metadata, useSitePath(), AnalyticsTracker(), flush(), optedOut(), queue, sessionId(), setSource() (+13 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.15
Nodes (29): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+21 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (28): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+20 more)

### Community 19 - "menu/queries.ts"
Cohesion: 0.08
Nodes (41): ArticlePage(), authorLd(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN (+33 more)

### Community 20 - "[locale]/menu/page.tsx"
Cohesion: 0.12
Nodes (21): generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL, revalidate, metadata, clip() (+13 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.19
Nodes (12): apps_web_src_modules_site_components_harbor_module, Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key() (+4 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.17
Nodes (23): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+15 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.09
Nodes (39): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+31 more)

### Community 24 - "[locale]/page.tsx"
Cohesion: 0.16
Nodes (15): apps_web_src_app_site_locale_about_about_module, AboutPage(), revalidate, apps_web_src_app_site_locale_home_module, generateMetadata(), HomePage(), revalidate, DAY_FA (+7 more)

### Community 25 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 26 - "PasswordForm.tsx"
Cohesion: 0.14
Nodes (15): LoginResult, PasswordResult, apps_web_src_modules_counter_components_counter_module, Eye(), JsFlag(), PenIcon(), LockIcon(), NewLockIcon() (+7 more)

### Community 27 - "useToast"
Cohesion: 0.08
Nodes (42): Window, apps_web_src_modules_counter_rooms_home_order_module, glide(), HOLDS, label(), SectionOrder(), ShopWindow(), apps_web_src_modules_counter_rooms_home_window_module (+34 more)

### Community 28 - "SurveyRunner.tsx"
Cohesion: 0.13
Nodes (20): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSource() (+12 more)

### Community 29 - "passes.ts"
Cohesion: 0.11
Nodes (30): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), POST() (+22 more)

### Community 30 - "site.ts"
Cohesion: 0.14
Nodes (21): GET(), revalidate, GET(), revalidate, robots(), MenuPage(), everything(), globalChange() (+13 more)

### Community 31 - "Tapes.tsx"
Cohesion: 0.17
Nodes (23): formatDayMonth(), formatDuration(), RowFace(), apps_web_src_modules_voices_components_listen_module, apps_web_src_modules_voices_components_photo_module, PhotoView(), seekVoice, setVoiceSteps() (+15 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.14
Nodes (25): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Ink (+17 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.22
Nodes (14): CLAUDE.md (project instructions for Claude), Never invent café facts (prices, address, hours), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+6 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "contracts/src/index.ts"
Cohesion: 0.15
Nodes (14): analyticsEventSchema, answerValueSchema, GuestNameInput, packages_contracts_src_index_isallowedaudiomime, memberCodeSchema, MemberProfileInput, packages_contracts_src_index_questionshape, spamGuard (+6 more)

### Community 36 - "[locale]/voices/page.tsx"
Cohesion: 0.40
Nodes (5): metadata, revalidate, VoicesPage(), apps_web_src_app_site_locale_voices_voices_module, getPublicVoices()

### Community 38 - "src/constants.ts"
Cohesion: 0.13
Nodes (26): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), apps_web_src_modules_voices_components_recorder_module (+18 more)

### Community 39 - "engine.spec.ts"
Cohesion: 0.13
Nodes (7): OWNED, codes, phone(), tag, BASE, KEEPER, ROOMS

### Community 40 - "engine/server.ts"
Cohesion: 0.28
Nodes (15): EnginePage(), device(), engineConfigured(), engineLog(), engineOwner(), engineSession(), lockEngine(), log() (+7 more)

### Community 41 - "[locale]/layout.tsx"
Cohesion: 0.10
Nodes (20): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin, generateMetadata(), SiteLayout() (+12 more)

### Community 42 - "HomePicks.tsx"
Cohesion: 0.16
Nodes (19): DieCard(), HomePicks(), apps_web_src_modules_menu_components_picks_module, closeIcon, useFold(), apps_web_src_modules_menu_components_popups_module, Tray(), addToTray() (+11 more)

### Community 43 - "Browse.tsx"
Cohesion: 0.16
Nodes (21): Browse(), Finding, apps_web_src_modules_voices_components_browse_module, START, photoOf(), playCounts(), PublicVoice, anyHeard() (+13 more)

### Community 44 - "toFaDigits"
Cohesion: 0.06
Nodes (70): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+62 more)

### Community 45 - "Posts.ts"
Cohesion: 0.14
Nodes (17): formatSlug(), slugField(), normalizeFa(), readingMinutes(), toLatinDigits(), slugify(), articleBlocks, EmbedBlock (+9 more)

### Community 46 - "payload.config.ts"
Cohesion: 0.14
Nodes (13): Item, MEALS, Authors, group, JournalCategories, Tags, GamePasses, notifyVoiceTask (+5 more)

### Community 47 - "menu/constants.ts"
Cohesion: 0.16
Nodes (14): ChoiceGroupVM, MenuCategories, DietTag, Emblem, EMBLEM_ART, EMBLEMS, HOUR_RE, Ingredient (+6 more)

### Community 48 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 49 - "Voices.ts"
Cohesion: 0.10
Nodes (19): href(), JOURNAL_LISTS, revalidateSite(), SLEEVE_TONES, Tracks, common, options, questionBlocks (+11 more)

### Community 50 - "Booth.tsx"
Cohesion: 0.14
Nodes (16): Booth(), decide(), dropPhoto(), saveWords(), EraseButton(), apps_web_src_modules_counter_rooms_voices_booth_module, MOOD_HEX, Pile (+8 more)

### Community 51 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+9 more)

### Community 54 - "Shell.tsx"
Cohesion: 0.09
Nodes (33): CounterLayout(), metadata, viewport, dynamic, LoginPage(), metadata, safeNext(), dynamic (+25 more)

### Community 55 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 56 - "Crate.tsx"
Cohesion: 0.18
Nodes (12): AddSheet(), Crate(), move(), apps_web_src_modules_counter_rooms_music_crate_module, toneOf(), TONES, Turntable(), useDeck() (+4 more)

### Community 57 - "persian.ts"
Cohesion: 0.16
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, clamp(), Filter, FlavorMap() (+2 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.15
Nodes (20): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), DailyStats (nightly rollup of raw events) (+12 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "Hall"
Cohesion: 0.25
Nodes (3): clear(), Hall, GuestClaims

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.15
Nodes (6): apps_web_src_app_payload_admin_importmap, apps_web_src_app_payload_admin_importmap_importmap, Args, Args, apps_web_src_app_payload_custom, Args

### Community 62 - "next.config.ts"
Cohesion: 0.14
Nodes (10): csp, dirname, httpsSite, nextConfig, securityHeaders, created, photoFile, Next.js and Payload gotchas (use client split, zod-free client, push vs migrations) (+2 more)

### Community 63 - "StaffNotes.ts"
Cohesion: 0.24
Nodes (7): isStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes

### Community 64 - "Users.ts"
Cohesion: 0.18
Nodes (12): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+4 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "کار تیمی (Team workflow guide)"
Cohesion: 0.17
Nodes (15): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod) (+7 more)

### Community 67 - "ref_vitest"
Cohesion: 0.18
Nodes (12): port, server, token(), until(), wait(), gamesSecret(), sign(), signGuestToken() (+4 more)

### Community 68 - "proxy.ts"
Cohesion: 0.23
Nodes (11): defaultLocale, Locale, localeMeta, locales, sectionOfPath(), guestModeNow(), config, isEngineOwner() (+3 more)

### Community 69 - "engine/sections.ts"
Cohesion: 0.17
Nodes (17): manifest(), closed, EngineLog, EngineRoom, CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode (+9 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (32): metadata, apps_web_src_app_site_locale_voices_record_record_module, Cassette(), apps_web_src_modules_voices_components_cassette_module, apps_web_src_modules_voices_components_desk_module, coil(), CORD_IN, DeskState (+24 more)

### Community 71 - "Architecture doc"
Cohesion: 0.16
Nodes (14): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), SeaweedFS S3 gateway service (:8333), Architecture doc, Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants) (+6 more)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.25
Nodes (7): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, نکته‌ها, پشتیبان

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.32
Nodes (11): saveSignboardAction(), Signboard, apps_web_src_modules_counter_rooms_settings_signboard_module, fa(), SignboardRoom(), save(), weekLines(), Day (+3 more)

### Community 74 - "reports/page.tsx"
Cohesion: 0.15
Nodes (17): dynamic, metadata, ReportsRoom(), Drizzle, getLogbook(), Logbook, Row, dayLabel() (+9 more)

### Community 75 - "main"
Cohesion: 0.38
Nodes (4): main(), setup.sh script, main(), update.sh script

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.18
Nodes (6): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "members/collections.ts"
Cohesion: 0.18
Nodes (9): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, VoicePhotos (+1 more)

### Community 81 - "route.tsx"
Cohesion: 0.19
Nodes (15): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+7 more)

### Community 82 - "MyCard.tsx"
Cohesion: 0.09
Nodes (21): apps_web_src_modules_members_components_card_module, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS (+13 more)

### Community 83 - "SiteFooter.tsx"
Cohesion: 0.12
Nodes (21): apps_web_src_modules_site_components_footer_module, clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant() (+13 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.15
Nodes (13): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+5 more)

### Community 86 - "Dooz.ts"
Cohesion: 0.25
Nodes (9): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+1 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "loadEngine"
Cohesion: 0.33
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 91 - "demo-voices.ts"
Cohesion: 0.32
Nodes (7): Demo, DEMOS, dirname, hum(), ref(), run(), ref_fs

### Community 93 - "SectionGate.tsx"
Cohesion: 0.14
Nodes (4): SectionGate(), SECTION_BY_ID, ensureEngine(), guestMode()

### Community 94 - "soundsLike.ts"
Cohesion: 0.20
Nodes (14): searchKey(), FA, faWord(), Haystack, latinWord(), matchScore(), skeletons(), PinSheet() (+6 more)

### Community 95 - "verify/route.ts"
Cohesion: 0.29
Nodes (9): dynamic, MISSES, SignIn(), send(), verify(), memberVerifySchema, latinDigits(), normalizeMobile() (+1 more)

### Community 96 - "ItemSheet.tsx"
Cohesion: 0.25
Nodes (7): apps_web_src_modules_menu_components_choicepop_module, CupDiagram(), ING, Steam(), TasteMeter(), TAG_LABEL, apps_web_src_modules_menu_components_menu_module

### Community 97 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 98 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 99 - "access.ts"
Cohesion: 0.11
Nodes (20): guardFields(), AnalyticsEvents, allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField() (+12 more)

### Community 100 - "faNum"
Cohesion: 0.12
Nodes (18): PrintStrip(), Showcase(), showCode(), faNum(), LayerDesigner(), Slider(), apps_web_src_modules_counter_rooms_today_today_module, AnnounceSheet() (+10 more)

### Community 101 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 102 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.18
Nodes (11): Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), Path B: invite only where it pays off, /me «کارت من» page, member-sessions (abi_member cookie, 180 days), members collection (phoneKey HMAC, phoneSealed AES-GCM), otp-requests (2 min expiry, 5 tries, rate limits), Privacy and consent (masked phone, audit-log, account delete) (+3 more)

### Community 103 - "engine/page.tsx"
Cohesion: 0.18
Nodes (13): dynamic, metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck(), when (+5 more)

### Community 104 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 106 - "pre-commit"
Cohesion: 0.50
Nodes (3): pre-commit script, GRAPHIFY_MAX_WORKERS, PYTHONHASHSEED

### Community 108 - "off-menu-to-menu.ts"
Cohesion: 0.60
Nodes (3): OFF_MENU, ctx(), main()

### Community 110 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 112 - "MenuHero.tsx"
Cohesion: 0.25
Nodes (7): Daypart, LAYERS, MenuHero(), apps_web_src_modules_menu_components_menuhero_module, TABLE_CUP, ChalkNote(), apps_web_src_modules_site_components_chalknote_module

### Community 113 - "globals.ts"
Cohesion: 0.33
Nodes (6): group, HomePage, SiteSettings, HOME_SECTION_LABELS, HOME_SECTIONS, homeOrder()

### Community 117 - "voices/constants.ts"
Cohesion: 0.22
Nodes (8): MOOD_INK, MOOD_ORDER, MOOD_TAPE, PUBLIC_STATUSES, THEME_LABELS, VOICE_STATUS, VoiceStatus, Mood

### Community 119 - "engine.test.ts"
Cohesion: 0.22
Nodes (8): Snapshot, base32(), totpAt(), RFC-6238, RFC-6238, ref_node_crypto, bytes, require

### Community 123 - "راهنمای کارکنان (Staff guide)"
Cohesion: 0.33
Nodes (9): Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), تابلوی کلیدها (key board: per-person access keys), Staff safety rules (at least one active staff-key holder, no self-removal, one-time password), راهنمای کارکنان (Staff guide), One-time password onboarding (first login sets own password) (+1 more)

### Community 124 - "Hall.ts"
Cohesion: 0.29
Nodes (6): Guest, GuestT, HALL_CHANNEL, HallNotice, HallState, isReadyGame()

### Community 127 - "logout/route.ts"
Cohesion: 0.67
Nodes (3): dynamic, POST(), signOut()

### Community 130 - "notes.ts"
Cohesion: 0.09
Nodes (27): Body(), ForYou(), mark(), apps_web_src_modules_counter_components_foryou_module, Avatar(), apps_web_src_modules_counter_rooms_tasks_tasks_module, Kind, TasksRoom() (+19 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

### Community 827 - "helpers.ts"
Cohesion: 0.21
Nodes (4): pages, adminApi(), isOn(), setSeason()

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **639 isolated node(s):** `name`, `version`, `private`, `type`, `description` (+634 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `keys.ts`, `notes.ts`, `Notebook.tsx`, `security.ts`, `members/server.ts`, `MenuDesk.tsx`, `session.ts`, `jsonld.tsx`, `TicketBooth.tsx`, `counter/page.tsx`, `counter/actions.ts`, `menu/queries.ts`, `[locale]/menu/page.tsx`, `[locale]/page.tsx`, `useToast`, `SurveyRunner.tsx`, `passes.ts`, `site.ts`, `[locale]/voices/page.tsx`, `engine/server.ts`, `Browse.tsx`, `toFaDigits`, `Shell.tsx`, `SignboardRoom.tsx`, `reports/page.tsx`, `route.tsx`, `loadEngine`, `engine/page.tsx`, `logout/route.ts`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `Gramophone.tsx`, `jsonld.tsx`, `games.ts`, `TicketBooth.tsx`, `counter/page.tsx`, `menu/queries.ts`, `[locale]/menu/page.tsx`, `ItemCard.tsx`, `[locale]/page.tsx`, `SurveyRunner.tsx`, `Tapes.tsx`, `MenuExperience.tsx`, `src/constants.ts`, `HomePicks.tsx`, `Browse.tsx`, `Posts.ts`, `Shell.tsx`, `persian.ts`, `RecordFlow.tsx`, `route.tsx`, `MyCard.tsx`, `SiteFooter.tsx`, `verify/route.ts`, `ItemSheet.tsx`, `faNum`, `engine/page.tsx`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `کار تیمی (Team workflow guide)`, `proxy.ts`, `getPayloadClient`, `Architecture doc`, `راهنمای کارکنان (Staff guide)`, `toFaDigits`, `counter/page.tsx`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `useToast`, `next.config.ts`?**
  _High betweenness centrality (0.027) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _639 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `keys.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08748615725359911 - nodes in this community are weakly interconnected._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07644110275689223 - nodes in this community are weakly interconnected._