# Graph Report - Abi Cafe  (2026-10-13)

## Corpus Check
- 427 files · ~222,398 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2620 nodes · 6559 edges · 154 communities (132 shown, 22 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dea8a4ab`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- keys.ts
- Gramophone.tsx
- EngineRoom.tsx
- surveys/data.ts
- security.ts
- members/server.ts
- getPayloadClient
- MenuDesk.tsx
- session.ts
- apps_web_src_payload_types
- dependencies
- HallView.tsx
- TicketBooth.tsx
- holds
- track
- counter/actions.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- journal/[slug]/page.tsx
- og
- HarborHero.tsx
- formatPrice
- preview-main.mjs
- [locale]/page.tsx
- qr.ts
- toFaDigits
- PricesRoom.tsx
- src/constants.ts
- passes.ts
- [locale]/menu/page.tsx
- Tapes.tsx
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- contracts/src/index.ts
- relativeUrl
- VoiceRecorder.tsx
- engine.spec.ts
- engine/server.ts
- counter/layout.tsx
- trayStore.ts
- Browse.tsx
- home/data.ts
- Surveys.ts
- payload.config.ts
- [locale]/layout.tsx
- seed.ts
- Voices.ts
- Booth.tsx
- games/package.json
- contracts/package.json
- compilerOptions
- Rail.tsx
- devDependencies
- Crate.tsx
- menu/queries.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- llms.ts
- (payload)/layout.tsx
- next.config.ts
- StaffNotes.ts
- Users.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- README.md
- Hall.ts
- proxy.ts
- state.ts
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- Logbook.tsx
- main
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- members/collections.ts
- route.tsx
- MyCard.tsx
- SiteFooter.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- اتاق‌ها (staff rooms, one per door)
- seo-round2.test.ts
- setup-password.sh
- tokens/package.json
- boot.ts
- demo-voices.ts
- backup.sh
- engine/sections.ts
- persian.ts
- normalizeMobile
- Morning daily job (archive board, expire sold-out, roll up stats)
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
- [locale]/not-found.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- migrations/index.ts
- demo-meals.ts
- Never invent café facts (prices, address, hours)
- shot.mjs
- manifest.webmanifest/route.ts
- engine-setup.mjs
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
1. `getPayloadClient` - 153 edges
2. `toFaDigits()` - 83 edges
3. `actor()` - 57 edges
4. `say()` - 52 edges
5. `faNum()` - 40 edges
6. `holds()` - 39 edges
7. `logRoom()` - 36 edges
8. `requireStaff()` - 36 edges
9. `useToast()` - 33 edges
10. `relativeUrl()` - 27 edges

## Surprising Connections (you probably didn't know these)
- `Privacy and consent (masked phone, audit-log, account delete)` --conceptually_related_to--> `maskMobile()`  [INFERRED]
  docs/profiles-plan-fa.md → packages/contracts/src/members.ts
- `Access always checked on the server, not by hiding buttons` --references--> `actor()`  [INFERRED]
  docs/phase2-design-fa.md → apps/web/src/modules/counter/rooms/server.ts
- `Three-stamp login sheet (phone, code, name/face)` --conceptually_related_to--> `normalizeMobile()`  [INFERRED]
  docs/profiles-plan-fa.md → packages/contracts/src/members.ts
- `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)` --semantically_similar_to--> `Never invent café facts (prices, address, hours)`  [INFERRED] [semantically similar]
  docs/team-workflow-fa.md → CLAUDE.md
- `CLAUDE.md (project instructions for Claude)` --references--> `actor()`  [EXTRACTED]
  CLAUDE.md → apps/web/src/modules/counter/rooms/server.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Shared hot-spot files requiring coordination** — apps_web_src_payload_config, apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_proxy, apps_web_next_config, docs_architecture_packages_tokens [EXTRACTED 1.00]
- **Blue Card login flow** — docs_profiles_plan_fa_three_stamp_login, docs_profiles_plan_fa_public_member_routes, docs_profiles_plan_fa_otp_requests, docs_profiles_plan_fa_member_sessions, docs_profiles_plan_fa_sms_otp_service [EXTRACTED 1.00]
- **Adding a staff area: key, door, room, actor guard** — apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_modules_counter_rooms_server_actor, claude_adding_area_procedure, docs_architecture_adding_future_modules, docs_phase2_design_fa_access_keys [INFERRED 0.85]
- **Today-only state that expires by Tehran date** — docs_phase2_design_fa_today_expiry_principle, docs_phase2_design_fa_menuitems_soldout, docs_phase2_design_fa_todayboard, docs_staff_guide_fa_chalkboard_room, apps_web_src_lib_tehran [INFERRED 0.85]

## Communities (154 total, 22 thin omitted)

### Community 0 - "keys.ts"
Cohesion: 0.08
Nodes (39): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), dynamic, KeysPage(), metadata, setActiveAction(), setKeysAction(), updateTagAction(), KeyBoard() (+31 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (50): ARM, breathes(), Crate, Gramophone(), HORN, apps_web_src_modules_music_components_gramophone_module, PLATTER, reduced() (+42 more)

### Community 2 - "EngineRoom.tsx"
Cohesion: 0.13
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

### Community 3 - "surveys/data.ts"
Cohesion: 0.16
Nodes (20): getNotebook(), NoteSurvey, toDraft(), Bar(), fa(), MOOD_FA, SurveyResults(), aggregateSurvey() (+12 more)

### Community 4 - "security.ts"
Cohesion: 0.10
Nodes (53): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), dynamic (+45 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (40): dynamic, MePage(), metadata, codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf() (+32 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (59): getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), LAYOUTS, Story, CategoryDraft, CategoryDraftInput (+51 more)

### Community 7 - "MenuDesk.tsx"
Cohesion: 0.08
Nodes (32): Desk, DeskCategory, DeskItem, ING, INK_HEX, ItemEditor(), remove(), save() (+24 more)

### Community 8 - "session.ts"
Cohesion: 0.06
Nodes (59): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+51 more)

### Community 9 - "apps_web_src_payload_types"
Cohesion: 0.14
Nodes (24): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, metadata (+16 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.09
Nodes (29): Invite, apps_web_src_modules_games_components_dooz_module, centre(), DoozState, DoozTable(), Player, Tag(), apps_web_src_modules_games_components_games_module (+21 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.09
Nodes (30): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, at() (+22 more)

### Community 13 - "holds"
Cohesion: 0.12
Nodes (26): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+18 more)

### Community 14 - "track"
Cohesion: 0.13
Nodes (20): useSitePath(), AnalyticsTracker(), flush(), getSource(), optedOut(), queue, sessionId(), setSource() (+12 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.08
Nodes (41): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+33 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (31): openStoryAction(), saveStoryAction(), Block, blockNode(), el(), FigureImage, imageOf(), Lex (+23 more)

### Community 19 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (22): ArticlePage(), authorLd(), generateStaticParams(), revalidate, apps_web_src_modules_content_components_article_module, ArticleBar(), BackToJournal(), ReadSentinel() (+14 more)

### Community 20 - "og"
Cohesion: 0.13
Nodes (21): apps_web_src_app_site_locale_about_about_module, generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), metadata, generateMetadata() (+13 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.19
Nodes (12): apps_web_src_modules_site_components_harbor_module, Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key() (+4 more)

### Community 22 - "formatPrice"
Cohesion: 0.18
Nodes (21): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+13 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.09
Nodes (40): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+32 more)

### Community 24 - "[locale]/page.tsx"
Cohesion: 0.11
Nodes (20): apps_web_src_app_site_locale_home_module, generateMetadata(), HomePage(), revalidate, metadata, revalidate, SurveysPage(), EMBLEM_ART (+12 more)

### Community 25 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 26 - "toFaDigits"
Cohesion: 0.14
Nodes (21): toFaDigits(), beans(), apps_web_src_modules_menu_components_season_module, Card(), houseCardClass, seasonCardClass, SeasonDress(), SeasonFeature() (+13 more)

### Community 27 - "PricesRoom.tsx"
Cohesion: 0.08
Nodes (39): LogoutKey(), faMoney(), Sheet(), Toast, useDialog(), DeskShelf, apps_web_src_modules_counter_rooms_menu_menudesk_module, MoneyInput() (+31 more)

### Community 28 - "src/constants.ts"
Cohesion: 0.10
Nodes (22): apps_web_src_modules_surveys_components_survey_module, Answers, Question(), Stage, PublicQuestion, PublicSurvey, MOOD_INK, MOOD_LABELS (+14 more)

### Community 29 - "passes.ts"
Cohesion: 0.13
Nodes (20): dynamic, GET(), dynamic, GamesPage(), metadata, SECURE_COOKIES, SITE_URL, Claim (+12 more)

### Community 30 - "[locale]/menu/page.tsx"
Cohesion: 0.16
Nodes (20): manifest(), robots(), AboutPage(), JournalPage(), MEAL_LABEL, MenuPage(), revalidate, VoicesPage() (+12 more)

### Community 31 - "Tapes.tsx"
Cohesion: 0.16
Nodes (24): formatDayMonth(), formatDuration(), apps_web_src_modules_voices_components_browse_module, RowFace(), START, apps_web_src_modules_voices_components_listen_module, apps_web_src_modules_voices_components_photo_module, PhotoView() (+16 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.10
Nodes (31): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Daypart (+23 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (19): CLAUDE.md (project instructions for Claude), graphify usage rules (query first, update after code changes), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+11 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (19): deviceOf(), dynamic, POST(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, packages_contracts_src_index_isallowedaudiomime (+11 more)

### Community 36 - "relativeUrl"
Cohesion: 0.19
Nodes (17): asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN, relativeUrl(), thumb(), getPriceBook(), Drizzle (+9 more)

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.19
Nodes (18): analyse(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), apps_web_src_modules_voices_components_recorder_module, RotaryDial() (+10 more)

### Community 39 - "engine.spec.ts"
Cohesion: 0.14
Nodes (6): OWNED, codes, tag, BASE, KEEPER, ROOMS

### Community 40 - "engine/server.ts"
Cohesion: 0.21
Nodes (19): EnginePage(), device(), engineConfigured(), engineLog(), engineOwner(), engineSession(), lockEngine(), log() (+11 more)

### Community 41 - "counter/layout.tsx"
Cohesion: 0.11
Nodes (19): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+11 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.19
Nodes (17): DieCard(), closeIcon, useFold(), apps_web_src_modules_menu_components_popups_module, Tray(), addToTray(), clearTray(), empty (+9 more)

### Community 43 - "Browse.tsx"
Cohesion: 0.20
Nodes (17): Browse(), Finding, PublicVoice, anyHeard(), CALM, inSection(), matches(), Section (+9 more)

### Community 44 - "home/data.ts"
Cohesion: 0.10
Nodes (47): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+39 more)

### Community 45 - "Surveys.ts"
Cohesion: 0.12
Nodes (15): formatSlug(), slugField(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock (+7 more)

### Community 46 - "payload.config.ts"
Cohesion: 0.14
Nodes (16): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+8 more)

### Community 47 - "[locale]/layout.tsx"
Cohesion: 0.19
Nodes (14): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), DAY_MAP, JsonLd(), SITE_ID (+6 more)

### Community 48 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 49 - "Voices.ts"
Cohesion: 0.14
Nodes (15): href(), JOURNAL_LISTS, revalidateSite(), SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf() (+7 more)

### Community 50 - "Booth.tsx"
Cohesion: 0.13
Nodes (17): Booth(), decide(), dropPhoto(), saveWords(), EraseButton(), apps_web_src_modules_counter_rooms_voices_booth_module, MOOD_HEX, Pile (+9 more)

### Community 51 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+9 more)

### Community 54 - "Rail.tsx"
Cohesion: 0.19
Nodes (14): dynamic, LoginPage(), metadata, safeNext(), useBadges(), Now, nowInTehran(), onHover (+6 more)

### Community 55 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 56 - "Crate.tsx"
Cohesion: 0.16
Nodes (15): addRecordAction(), clean(), AddSheet(), Crate(), move(), apps_web_src_modules_counter_rooms_music_crate_module, toneOf(), TONES (+7 more)

### Community 57 - "menu/queries.ts"
Cohesion: 0.16
Nodes (16): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), FlavorMap, SeasonPick, DietTag (+8 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (18): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys) (+10 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "llms.ts"
Cohesion: 0.18
Nodes (12): GET(), revalidate, GET(), revalidate, computeReadingTime(), lexicalToPlainText(), LexNode, hoursLine() (+4 more)

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.15
Nodes (6): apps_web_src_app_payload_admin_importmap, apps_web_src_app_payload_admin_importmap_importmap, Args, Args, apps_web_src_app_payload_custom, Args

### Community 62 - "next.config.ts"
Cohesion: 0.15
Nodes (9): csp, dirname, httpsSite, nextConfig, securityHeaders, created, photoFile, ref_path (+1 more)

### Community 63 - "StaffNotes.ts"
Cohesion: 0.19
Nodes (10): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes (+2 more)

### Community 64 - "Users.ts"
Cohesion: 0.18
Nodes (12): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+4 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "README.md"
Cohesion: 0.18
Nodes (12): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+4 more)

### Community 67 - "Hall.ts"
Cohesion: 0.06
Nodes (31): port, server, Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay() (+23 more)

### Community 68 - "proxy.ts"
Cohesion: 0.23
Nodes (11): defaultLocale, Locale, localeMeta, locales, sectionOfPath(), guestModeNow(), config, isEngineOwner() (+3 more)

### Community 69 - "state.ts"
Cohesion: 0.21
Nodes (11): CounterMode, DEFAULT_MODES, GuestMode, Modes, SECTIONS, counterModeNow(), G, keysIn() (+3 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (32): metadata, apps_web_src_app_site_locale_voices_record_record_module, fetchToken(), Cassette(), apps_web_src_modules_voices_components_cassette_module, apps_web_src_modules_voices_components_desk_module, coil(), CORD_IN (+24 more)

### Community 71 - "Architecture doc"
Cohesion: 0.18
Nodes (13): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+5 more)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.25
Nodes (7): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, نکته‌ها, پشتیبان

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.34
Nodes (10): Signboard, apps_web_src_modules_counter_rooms_settings_signboard_module, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "Logbook.tsx"
Cohesion: 0.24
Nodes (11): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), apps_web_src_modules_counter_rooms_reports_logbook_module, smooth() (+3 more)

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
Cohesion: 0.18
Nodes (16): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+8 more)

### Community 82 - "MyCard.tsx"
Cohesion: 0.06
Nodes (37): metadata, GamePasses, claim(), Door(), go(), ERRORS, GamesApp(), Naming() (+29 more)

### Community 83 - "SiteFooter.tsx"
Cohesion: 0.14
Nodes (18): apps_web_src_modules_site_components_footer_module, clockFa(), hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+10 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+3 more)

### Community 86 - "seo-round2.test.ts"
Cohesion: 0.29
Nodes (6): itemsInText(), mentions(), Named, storiesForItems(), StoryLink, StoryText

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "boot.ts"
Cohesion: 0.40
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 91 - "demo-voices.ts"
Cohesion: 0.32
Nodes (7): Demo, DEMOS, dirname, hum(), ref(), run(), ref_fs

### Community 93 - "engine/sections.ts"
Cohesion: 0.12
Nodes (6): SectionGate(), GUEST_MODES, SECTION_BY_ID, SectionId, ensureEngine(), guestMode()

### Community 94 - "persian.ts"
Cohesion: 0.09
Nodes (28): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), searchKey(), toLatinDigits() (+20 more)

### Community 95 - "normalizeMobile"
Cohesion: 0.31
Nodes (9): SignIn(), send(), verify(), phone(), memberProfileSchema, latinDigits(), maskMobile(), normalizeMobile() (+1 more)

### Community 96 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 97 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 98 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 99 - "access.ts"
Cohesion: 0.13
Nodes (18): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField() (+10 more)

### Community 100 - "faNum"
Cohesion: 0.06
Nodes (46): Pick, Shelf, Window, apps_web_src_modules_counter_rooms_home_order_module, glide(), HOLDS, label(), SectionOrder() (+38 more)

### Community 101 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 102 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.18
Nodes (11): Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), Path B: invite only where it pays off, /me «کارت من» page, member-sessions (abi_member cookie, 180 days), members collection (phoneKey HMAC, phoneSealed AES-GCM), otp-requests (2 min expiry, 5 tries, rate limits), Privacy and consent (masked phone, audit-log, account delete) (+3 more)

### Community 103 - "engine/page.tsx"
Cohesion: 0.47
Nodes (4): dynamic, metadata, unlockAction(), EngineDoor()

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

### Community 113 - "Never invent café facts (prices, address, hours)"
Cohesion: 0.50
Nodes (4): Never invent café facts (prices, address, hours), SiteSettings hoursExceptions (closures, special hours), Nothing fabricated is published, سر در (café settings room: hours on brass plate, address, map)

### Community 130 - "notes.ts"
Cohesion: 0.10
Nodes (27): Body(), ForYou(), mark(), apps_web_src_modules_counter_components_foryou_module, Avatar(), mark(), markNoteAction(), NoteInput (+19 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.33
Nodes (5): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

### Community 827 - "helpers.ts"
Cohesion: 0.21
Nodes (4): pages, adminApi(), isOn(), setSeason()

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **633 isolated node(s):** `name`, `version`, `private`, `type`, `description` (+628 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `keys.ts`, `notes.ts`, `surveys/data.ts`, `security.ts`, `members/server.ts`, `session.ts`, `apps_web_src_payload_types`, `TicketBooth.tsx`, `holds`, `counter/actions.ts`, `WritingDesk.tsx`, `journal/[slug]/page.tsx`, `og`, `[locale]/page.tsx`, `PricesRoom.tsx`, `passes.ts`, `[locale]/menu/page.tsx`, `contracts/src/index.ts`, `relativeUrl`, `engine/server.ts`, `counter/layout.tsx`, `home/data.ts`, `[locale]/layout.tsx`, `Crate.tsx`, `menu/queries.ts`, `llms.ts`, `SignboardRoom.tsx`, `route.tsx`, `seo-round2.test.ts`, `boot.ts`?**
  _High betweenness centrality (0.133) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `Gramophone.tsx`, `MenuDesk.tsx`, `apps_web_src_payload_types`, `TicketBooth.tsx`, `holds`, `track`, `journal/[slug]/page.tsx`, `formatPrice`, `[locale]/page.tsx`, `src/constants.ts`, `Tapes.tsx`, `MenuExperience.tsx`, `VoiceRecorder.tsx`, `trayStore.ts`, `Browse.tsx`, `home/data.ts`, `Rail.tsx`, `menu/queries.ts`, `RecordFlow.tsx`, `route.tsx`, `MyCard.tsx`, `SiteFooter.tsx`, `persian.ts`, `normalizeMobile`, `engine/page.tsx`?**
  _High betweenness centrality (0.040) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `keys.ts`, `README.md`, `proxy.ts`, `getPayloadClient`, `Architecture doc`, `home/data.ts`, `Never invent café facts (prices, address, hours)`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `PricesRoom.tsx`?**
  _High betweenness centrality (0.026) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _633 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `keys.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08325624421831637 - nodes in this community are weakly interconnected._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07644110275689223 - nodes in this community are weakly interconnected._