# Graph Report - Abi Cafe  (2026-10-13)

## Corpus Check
- 389 files · ~206,195 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2411 nodes · 5924 edges · 153 communities (131 shown, 22 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 102 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3b2e0325`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- home/data.ts
- Gramophone.tsx
- session.ts
- surveys/data.ts
- security.ts
- toFaDigits
- getPayloadClient
- MyCard.tsx
- payload.ts
- og
- dependencies
- tapes.ts
- faNum
- counter/layout.tsx
- prices/data.ts
- counter/actions.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- Posts.ts
- [locale]/menu/page.tsx
- HarborHero.tsx
- RecordFlow.tsx
- preview-main.mjs
- passes.ts
- qr.ts
- payload.config.ts
- TodayBoard.tsx
- members/server.ts
- Voices.ts
- llms.ts
- Tapes.tsx
- MenuExperience.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- Hall
- Shell.tsx
- counter/page.tsx
- access.ts
- Users.ts
- formatPrice
- Crate.tsx
- [locale]/page.tsx
- trayStore.ts
- helpers.ts
- journal/[slug]/page.tsx
- PasswordForm.tsx
- SailNav.tsx
- seed.ts
- contracts/src/index.ts
- MenuHero.tsx
- persian.ts
- contracts/package.json
- compilerOptions
- Booth.tsx
- devDependencies
- Dooz.ts
- Notebook.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Architecture doc
- src/constants.ts
- keys.ts
- کار تیمی (Team workflow guide)
- Logbook.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- اتاق‌ها (staff rooms, one per door)
- Hall.ts
- MenuDesk.tsx
- games/actions.ts
- Lab.tsx
- config.ts
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- games/package.json
- main
- migrations/index.ts
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- menu/queries.ts
- ItemCard.tsx
- route.tsx
- HallView.tsx
- pwa.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- [locale]/layout.tsx
- jsonld.tsx
- setup-password.sh
- tokens/package.json
- next.config.ts
- demo-voices.ts
- PricesRoom.tsx
- (payload)/layout.tsx
- revalidate.ts
- Surveys.ts
- MenuItems.ts
- web/package.json
- persianText.ts
- apps_web_src_modules_counter_rooms_rooms_module
- kit.tsx
- sfx.ts
- Blue Card guest profile (کارت آبی)
- import-music.ts
- [...slug]/route.ts
- tokens/src/index.ts
- pre-commit
- off-menu-to-menu.ts
- manifest.webmanifest/route.ts
- [locale]/not-found.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- demo-meals.ts
- ModerationPanel.tsx
- shot.mjs
- @abi/tokens
- AGENTS.md
- @colyseus/sdk
- cross-env
- payload
- install-git-hooks.sh
- @payloadcms/db-postgres
- @payloadcms/richtext-lexical
- @payloadcms/storage-s3
- @payloadcms/ui
- react
- zod
- a11y.spec.ts

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 139 edges
2. `toFaDigits()` - 79 edges
3. `actor()` - 52 edges
4. `say()` - 47 edges
5. `faNum()` - 36 edges
6. `holds()` - 36 edges
7. `logRoom()` - 33 edges
8. `requireStaff()` - 31 edges
9. `useToast()` - 29 edges
10. `relativeUrl()` - 27 edges

## Surprising Connections (you probably didn't know these)
- `Three-stamp login sheet (phone, code, name/face)` --conceptually_related_to--> `normalizeMobile()`  [INFERRED]
  docs/profiles-plan-fa.md → packages/contracts/src/members.ts
- `Privacy and consent (masked phone, audit-log, account delete)` --conceptually_related_to--> `maskMobile()`  [INFERRED]
  docs/profiles-plan-fa.md → packages/contracts/src/members.ts
- `CLAUDE.md (project instructions for Claude)` --references--> `actor()`  [EXTRACTED]
  CLAUDE.md → apps/web/src/modules/counter/rooms/server.ts
- `Access always checked on the server, not by hiding buttons` --references--> `actor()`  [INFERRED]
  docs/phase2-design-fa.md → apps/web/src/modules/counter/rooms/server.ts
- `Adding future modules (store, artists, events, membership)` --semantically_similar_to--> `Adding a staff area: key -> door -> room -> collection access`  [INFERRED] [semantically similar]
  docs/architecture.md → CLAUDE.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Shared hot-spot files requiring coordination** — apps_web_src_payload_config, apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_proxy, apps_web_next_config, docs_architecture_packages_tokens [EXTRACTED 1.00]
- **Blue Card login flow** — docs_profiles_plan_fa_three_stamp_login, docs_profiles_plan_fa_public_member_routes, docs_profiles_plan_fa_otp_requests, docs_profiles_plan_fa_member_sessions, docs_profiles_plan_fa_sms_otp_service [EXTRACTED 1.00]
- **Adding a staff area: key, door, room, actor guard** — apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_modules_counter_rooms_server_actor, claude_adding_area_procedure, docs_architecture_adding_future_modules, docs_phase2_design_fa_access_keys [INFERRED 0.85]
- **Today-only state that expires by Tehran date** — docs_phase2_design_fa_today_expiry_principle, docs_phase2_design_fa_menuitems_soldout, docs_phase2_design_fa_todayboard, docs_staff_guide_fa_chalkboard_room, apps_web_src_lib_tehran [INFERRED 0.85]

## Communities (153 total, 22 thin omitted)

### Community 0 - "home/data.ts"
Cohesion: 0.06
Nodes (72): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+64 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (50): ARM, breathes(), Crate, Gramophone(), HORN, apps_web_src_modules_music_components_gramophone_module, PLATTER, reduced() (+42 more)

### Community 2 - "session.ts"
Cohesion: 0.07
Nodes (45): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+37 more)

### Community 3 - "surveys/data.ts"
Cohesion: 0.08
Nodes (38): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), Embed() (+30 more)

### Community 4 - "security.ts"
Cohesion: 0.10
Nodes (44): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+36 more)

### Community 5 - "toFaDigits"
Cohesion: 0.21
Nodes (20): formatDuration(), toFaDigits(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport (+12 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.11
Nodes (55): getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+47 more)

### Community 7 - "MyCard.tsx"
Cohesion: 0.06
Nodes (41): apps_web_src_modules_members_components_card_module, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS (+33 more)

### Community 8 - "payload.ts"
Cohesion: 0.16
Nodes (21): asMedia(), MediaLike, ORIGIN, relativeUrl(), waitingVoices(), thumb(), DeskImage, getDesk() (+13 more)

### Community 9 - "og"
Cohesion: 0.14
Nodes (27): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+19 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "tapes.ts"
Cohesion: 0.21
Nodes (12): Browse(), anyHeard(), CALM, inSection(), matches(), SECTION_NAMES, sectionsOf(), SORT_NAMES (+4 more)

### Community 12 - "faNum"
Cohesion: 0.13
Nodes (17): at(), Batch, clock, dayKey, PrintStrip(), Showcase(), showCode(), TicketBooth() (+9 more)

### Community 13 - "counter/layout.tsx"
Cohesion: 0.13
Nodes (16): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+8 more)

### Community 14 - "prices/data.ts"
Cohesion: 0.17
Nodes (13): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, apps_web_src_modules_counter_rooms_prices_prices_module, Extras (+5 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.17
Nodes (26): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+18 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (36): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+28 more)

### Community 19 - "Posts.ts"
Cohesion: 0.17
Nodes (12): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+4 more)

### Community 20 - "[locale]/menu/page.tsx"
Cohesion: 0.19
Nodes (13): generateMetadata(), MEAL_LABEL, MenuPage(), revalidate, clip(), itemsInText(), mentions(), Named (+5 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.19
Nodes (12): apps_web_src_modules_site_components_harbor_module, Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key() (+4 more)

### Community 22 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (25): metadata, apps_web_src_app_site_locale_voices_record_record_module, Cassette(), apps_web_src_modules_voices_components_cassette_module, apps_web_src_modules_voices_components_desk_module, coil(), CORD_IN, DeskState (+17 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (29): ref_node_child_process, ref_node_os, ref_node_url, acquireLock(), alive(), die(), force, gamesLog (+21 more)

### Community 24 - "passes.ts"
Cohesion: 0.07
Nodes (37): dynamic, POST(), dynamic, GET(), metadata, dynamic, GamesPage(), metadata (+29 more)

### Community 25 - "qr.ts"
Cohesion: 0.15
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 26 - "payload.config.ts"
Cohesion: 0.11
Nodes (20): Authors, group, JournalCategories, Tags, GamePasses, notifyVoiceTask, purgeAnalyticsTask, group (+12 more)

### Community 27 - "TodayBoard.tsx"
Cohesion: 0.13
Nodes (16): normalizeFa(), searchKey(), toLatinDigits(), Board, BoardItem, apps_web_src_modules_counter_rooms_today_today_module, Entry, Group (+8 more)

### Community 28 - "members/server.ts"
Cohesion: 0.09
Nodes (39): DELETE(), dynamic, GET(), POST(), dynamic, MePage(), metadata, sniffImage() (+31 more)

### Community 29 - "Voices.ts"
Cohesion: 0.15
Nodes (15): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, MOOD_LABELS, MOOD_ORDER (+7 more)

### Community 30 - "llms.ts"
Cohesion: 0.24
Nodes (9): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+1 more)

### Community 31 - "Tapes.tsx"
Cohesion: 0.14
Nodes (29): formatDayMonth(), Finding, apps_web_src_modules_voices_components_browse_module, RowFace(), START, apps_web_src_modules_voices_components_listen_module, apps_web_src_modules_voices_components_photo_module, PhotoView() (+21 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.15
Nodes (24): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Ink (+16 more)

### Community 33 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys) (+9 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 36 - "Shell.tsx"
Cohesion: 0.11
Nodes (25): dynamic, MePage(), metadata, badgesAction(), BadgeContext, Badges, FrameGate(), useBadges() (+17 more)

### Community 37 - "counter/page.tsx"
Cohesion: 0.15
Nodes (15): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+7 more)

### Community 38 - "access.ts"
Cohesion: 0.14
Nodes (15): guardFields(), AnalyticsEvents, allow(), allowField(), isStaff(), MEDIA_KEYS, nobody(), publishedOrStaff() (+7 more)

### Community 39 - "Users.ts"
Cohesion: 0.16
Nodes (13): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+5 more)

### Community 40 - "formatPrice"
Cohesion: 0.24
Nodes (17): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+9 more)

### Community 41 - "Crate.tsx"
Cohesion: 0.17
Nodes (13): AddSheet(), Crate(), move(), apps_web_src_modules_counter_rooms_music_crate_module, toneOf(), TONES, Turntable(), useDeck() (+5 more)

### Community 42 - "[locale]/page.tsx"
Cohesion: 0.17
Nodes (14): apps_web_src_app_site_locale_home_module, generateMetadata(), HomePage(), revalidate, globalChange(), lastChange(), newest(), Payload (+6 more)

### Community 43 - "trayStore.ts"
Cohesion: 0.19
Nodes (17): DieCard(), closeIcon, useFold(), apps_web_src_modules_menu_components_popups_module, Tray(), addToTray(), clearTray(), empty (+9 more)

### Community 44 - "helpers.ts"
Cohesion: 0.17
Nodes (7): codes, tag, adminApi(), BASE, KEEPER, ROOMS, setSeason()

### Community 45 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (28): ArticlePage(), authorLd(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), apps_web_src_modules_content_components_article_module, ArticleBar() (+20 more)

### Community 46 - "PasswordForm.tsx"
Cohesion: 0.12
Nodes (19): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, apps_web_src_modules_counter_components_counter_module, Eye() (+11 more)

### Community 47 - "SailNav.tsx"
Cohesion: 0.17
Nodes (12): apps_web_src_modules_site_components_chrome_module, HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteFooter() (+4 more)

### Community 48 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 49 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (21): ANALYTICS_EVENTS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, guestNameSchema, packages_contracts_src_index_isallowedaudiomime, memberCodeSchema (+13 more)

### Community 50 - "MenuHero.tsx"
Cohesion: 0.25
Nodes (7): Daypart, LAYERS, MenuHero(), apps_web_src_modules_menu_components_menuhero_module, TABLE_CUP, ChalkNote(), apps_web_src_modules_site_components_chalknote_module

### Community 51 - "persian.ts"
Cohesion: 0.16
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, clamp(), Filter, FlavorMap() (+2 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+9 more)

### Community 54 - "Booth.tsx"
Cohesion: 0.13
Nodes (22): decideVoiceAction(), dropVoicePhotoAction(), eraseVoiceAction(), STATUSES, voiceWordsAction(), Booth(), decide(), dropPhoto() (+14 more)

### Community 55 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 56 - "Dooz.ts"
Cohesion: 0.16
Nodes (11): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+3 more)

### Community 57 - "Notebook.tsx"
Cohesion: 0.19
Nodes (12): DraftQuestion, QType, blankQ(), Builder(), dayOf(), apps_web_src_modules_counter_rooms_surveys_notebook_module, MOOD_HEX, Notebook() (+4 more)

### Community 58 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.18
Nodes (16): CLAUDE.md (project instructions for Claude), Never invent café facts (prices, address, hours), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+8 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "Architecture doc"
Cohesion: 0.20
Nodes (12): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks) (+4 more)

### Community 61 - "src/constants.ts"
Cohesion: 0.11
Nodes (24): useSitePath(), AnalyticsTracker(), flush(), getSource(), optedOut(), queue, sessionId(), setSource() (+16 more)

### Community 62 - "keys.ts"
Cohesion: 0.09
Nodes (37): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), dynamic, KeysPage(), metadata, KeyBoard(), label(), NewPersonSheet(), ordered() (+29 more)

### Community 63 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (18): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod) (+10 more)

### Community 64 - "Logbook.tsx"
Cohesion: 0.24
Nodes (11): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), apps_web_src_modules_counter_rooms_reports_logbook_module, smooth() (+3 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.12
Nodes (20): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), DailyStats (nightly rollup of raw events), SiteSettings hoursExceptions (closures, special hours), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats) (+12 more)

### Community 67 - "Hall.ts"
Cohesion: 0.12
Nodes (17): port, server, Guest, GuestT, HallNotice, HallState, token(), until() (+9 more)

### Community 68 - "MenuDesk.tsx"
Cohesion: 0.08
Nodes (29): Desk, DeskCategory, DeskItem, blank(), ING, INK_HEX, LayerDesigner(), MoneyInput() (+21 more)

### Community 69 - "games/actions.ts"
Cohesion: 0.27
Nodes (13): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, joinBase() (+5 more)

### Community 70 - "Lab.tsx"
Cohesion: 0.19
Nodes (10): Card(), flagOf(), Key(), Lab(), LabItem, noteOf(), dynamic, MenuLab() (+2 more)

### Community 71 - "config.ts"
Cohesion: 0.23
Nodes (9): defaultLocale, Locale, localeMeta, locales, config, proxy(), withSessionHeaders(), i18n / RTL (Persian default locale, clean URLs, logical properties) (+1 more)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.29
Nodes (6): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, نکته‌ها

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.32
Nodes (11): saveSignboardAction(), Signboard, apps_web_src_modules_counter_rooms_settings_signboard_module, fa(), SignboardRoom(), save(), weekLines(), Day (+3 more)

### Community 74 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 75 - "main"
Cohesion: 0.38
Nodes (4): main(), setup.sh script, main(), update.sh script

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.18
Nodes (6): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "menu/queries.ts"
Cohesion: 0.20
Nodes (13): ChoiceGroupVM, apps_web_src_modules_menu_components_picks_module, DietTag, Emblem, Ingredient, isSoldOut(), MenuItemVM, MenuSettingsVM (+5 more)

### Community 80 - "ItemCard.tsx"
Cohesion: 0.20
Nodes (16): beans(), apps_web_src_modules_menu_components_season_module, Card(), houseCardClass, seasonCardClass, SeasonDress(), SeasonFeature(), SeasonLeft() (+8 more)

### Community 81 - "route.tsx"
Cohesion: 0.19
Nodes (15): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+7 more)

### Community 82 - "HallView.tsx"
Cohesion: 0.09
Nodes (30): Invite, apps_web_src_modules_games_components_dooz_module, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph() (+22 more)

### Community 83 - "pwa.ts"
Cohesion: 0.25
Nodes (11): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+3 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "[locale]/layout.tsx"
Cohesion: 0.26
Nodes (10): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), getPriceRange, getSiteSettings (+2 more)

### Community 86 - "jsonld.tsx"
Cohesion: 0.15
Nodes (16): robots(), apps_web_src_app_site_locale_about_about_module, AboutPage(), revalidate, metadata, revalidate, VoicesPage(), apps_web_src_app_site_locale_voices_voices_module (+8 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "next.config.ts"
Cohesion: 0.15
Nodes (9): csp, dirname, httpsSite, nextConfig, securityHeaders, created, photoFile, ref_path (+1 more)

### Community 91 - "demo-voices.ts"
Cohesion: 0.32
Nodes (7): Demo, DEMOS, dirname, hum(), ref(), run(), ref_fs

### Community 92 - "PricesRoom.tsx"
Cohesion: 0.26
Nodes (13): faMoney(), BulkSheet(), dayOf(), LogSheet(), money(), Prices, pricesOf(), PricesRoom() (+5 more)

### Community 93 - "(payload)/layout.tsx"
Cohesion: 0.15
Nodes (6): apps_web_src_app_payload_admin_importmap, apps_web_src_app_payload_admin_importmap_importmap, Args, Args, apps_web_src_app_payload_custom, Args

### Community 94 - "revalidate.ts"
Cohesion: 0.19
Nodes (10): href(), JOURNAL_LISTS, revalidateSite(), SLEEVE_TONES, Tracks, group, HomePage, SiteSettings (+2 more)

### Community 95 - "Surveys.ts"
Cohesion: 0.23
Nodes (8): formatSlug(), slugField(), slugify(), common, options, questionBlocks, surveyResultsAccess, Surveys

### Community 96 - "MenuItems.ts"
Cohesion: 0.22
Nodes (7): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), DIET_TAGS, ITEM_STATUS

### Community 97 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 98 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 99 - "apps_web_src_modules_counter_rooms_rooms_module"
Cohesion: 0.31
Nodes (8): DeskShelf, apps_web_src_modules_counter_rooms_menu_menudesk_module, fresh(), newOption(), Shelves(), remove(), save(), apps_web_src_modules_counter_rooms_rooms_module

### Community 100 - "kit.tsx"
Cohesion: 0.36
Nodes (4): LogoutKey(), Sheet(), Toast, useDialog()

### Community 101 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 102 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.25
Nodes (8): Blue Card guest profile (کارت آبی), Path B: invite only where it pays off, /me «کارت من» page, member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 104 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 105 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 106 - "pre-commit"
Cohesion: 0.50
Nodes (3): pre-commit script, GRAPHIFY_MAX_WORKERS, PYTHONHASHSEED

### Community 107 - "off-menu-to-menu.ts"
Cohesion: 0.60
Nodes (3): OFF_MENU, ctx(), main()

### Community 110 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **590 isolated node(s):** `name`, `version`, `private`, `type`, `description` (+585 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `home/data.ts`, `session.ts`, `surveys/data.ts`, `security.ts`, `payload.ts`, `og`, `counter/layout.tsx`, `prices/data.ts`, `counter/actions.ts`, `WritingDesk.tsx`, `[locale]/menu/page.tsx`, `passes.ts`, `members/server.ts`, `llms.ts`, `Tapes.tsx`, `Shell.tsx`, `Crate.tsx`, `[locale]/page.tsx`, `journal/[slug]/page.tsx`, `Booth.tsx`, `keys.ts`, `games/actions.ts`, `SignboardRoom.tsx`, `menu/queries.ts`, `route.tsx`, `[locale]/layout.tsx`, `jsonld.tsx`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `home/data.ts`, `Gramophone.tsx`, `surveys/data.ts`, `MyCard.tsx`, `og`, `tapes.ts`, `faNum`, `RecordFlow.tsx`, `passes.ts`, `TodayBoard.tsx`, `Tapes.tsx`, `MenuExperience.tsx`, `Shell.tsx`, `formatPrice`, `trayStore.ts`, `journal/[slug]/page.tsx`, `persian.ts`, `src/constants.ts`, `keys.ts`, `MenuDesk.tsx`, `Lab.tsx`, `ItemCard.tsx`, `route.tsx`, `jsonld.tsx`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `home/data.ts`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `kit.tsx`, `getPayloadClient`, `config.ts`, `Architecture doc`, `keys.ts`, `کار تیمی (Team workflow guide)`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _590 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `home/data.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.056179775280898875 - nodes in this community are weakly interconnected._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07644110275689223 - nodes in this community are weakly interconnected._