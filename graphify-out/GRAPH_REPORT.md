# Graph Report - Abi Cafe  (2026-10-13)

## Corpus Check
- 387 files · ~205,597 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2399 nodes · 5896 edges · 142 communities (121 shown, 21 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 102 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b6965ea6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- home/data.ts
- Gramophone.tsx
- session.ts
- src/constants.ts
- security.ts
- toFaDigits
- getPayloadClient
- MyCard.tsx
- media.ts
- og
- dependencies
- Browse.tsx
- TicketBooth.tsx
- [locale]/layout.tsx
- PricesRoom.tsx
- counter/actions.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- content/blocks.ts
- menu/actions.ts
- HarborHero.tsx
- RecordFlow.tsx
- preview-main.mjs
- passes.ts
- qr.ts
- Morning daily job (archive board, expire sold-out, roll up stats)
- faNum
- members/server.ts
- surveys/queries.ts
- [locale]/page.tsx
- Tapes.tsx
- MenuExperience.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- RichText.tsx
- Shell.tsx
- SiteFooter.tsx
- payload.config.ts
- verify/route.ts
- choices.ts
- Crate.tsx
- menu/queries.ts
- trayStore.ts
- helpers.ts
- journal/[slug]/page.tsx
- relativeUrl
- journal/blocks.ts
- seed.ts
- contracts/src/index.ts
- MenuHero.tsx
- persian.ts
- contracts/package.json
- compilerOptions
- Booth.tsx
- devDependencies
- today/data.ts
- Picture.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Architecture doc
- keys.ts
- کار تیمی (Team workflow guide)
- Logbook.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- اتاق‌ها (staff rooms, one per door)
- Hall.ts
- MenuDesk.tsx
- FlavorMap.tsx
- config.ts
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- games/package.json
- main
- migrations/index.ts
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- ItemCard.tsx
- route.tsx
- games.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- [locale]/menu/page.tsx
- setup-password.sh
- tokens/package.json
- next.config.ts
- demo-voices.ts
- (payload)/layout.tsx
- menu/constants.ts
- web/package.json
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
2. `toFaDigits()` - 77 edges
3. `actor()` - 52 edges
4. `say()` - 47 edges
5. `faNum()` - 36 edges
6. `holds()` - 36 edges
7. `logRoom()` - 33 edges
8. `requireStaff()` - 31 edges
9. `useToast()` - 29 edges
10. `relativeUrl()` - 27 edges

## Surprising Connections (you probably didn't know these)
- `Access always checked on the server, not by hiding buttons` --references--> `actor()`  [INFERRED]
  docs/phase2-design-fa.md → apps/web/src/modules/counter/rooms/server.ts
- `Three-stamp login sheet (phone, code, name/face)` --conceptually_related_to--> `normalizeMobile()`  [INFERRED]
  docs/profiles-plan-fa.md → packages/contracts/src/members.ts
- `Privacy and consent (masked phone, audit-log, account delete)` --conceptually_related_to--> `maskMobile()`  [INFERRED]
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

## Communities (142 total, 21 thin omitted)

### Community 0 - "home/data.ts"
Cohesion: 0.06
Nodes (67): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+59 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.05
Nodes (63): useSitePath(), AnalyticsTracker(), setSource(), ARM, breathes(), Crate, Gramophone(), HORN (+55 more)

### Community 2 - "session.ts"
Cohesion: 0.07
Nodes (39): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+31 more)

### Community 3 - "src/constants.ts"
Cohesion: 0.12
Nodes (26): getNotebook(), NoteSurvey, toDraft(), Bar(), fa(), MOOD_FA, SurveyResults(), PublicQuestion (+18 more)

### Community 4 - "security.ts"
Cohesion: 0.09
Nodes (48): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+40 more)

### Community 5 - "toFaDigits"
Cohesion: 0.10
Nodes (38): formatDuration(), toFaDigits(), flush(), getSource(), optedOut(), queue, sessionId(), track() (+30 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.16
Nodes (38): generateStaticParams(), getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story (+30 more)

### Community 7 - "MyCard.tsx"
Cohesion: 0.09
Nodes (21): apps_web_src_modules_members_components_card_module, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS (+13 more)

### Community 8 - "media.ts"
Cohesion: 0.22
Nodes (10): asMedia(), MediaLike, ORIGIN, getPriceBook(), Drizzle, getLogbook(), Logbook, Row (+2 more)

### Community 9 - "og"
Cohesion: 0.12
Nodes (30): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+22 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "Browse.tsx"
Cohesion: 0.19
Nodes (17): Browse(), Finding, START, anyHeard(), CALM, inSection(), matches(), Section (+9 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.10
Nodes (28): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+20 more)

### Community 13 - "[locale]/layout.tsx"
Cohesion: 0.09
Nodes (27): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+19 more)

### Community 14 - "PricesRoom.tsx"
Cohesion: 0.08
Nodes (39): LogoutKey(), faMoney(), Sheet(), Toast, useDialog(), DeskShelf, apps_web_src_modules_counter_rooms_menu_menudesk_module, MoneyInput() (+31 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.07
Nodes (49): dynamic, LoginPage(), metadata, safeNext(), forgetRate(), ActionResult, audit(), changePasswordAction() (+41 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.16
Nodes (17): newKey(), Desk, apps_web_src_modules_counter_rooms_journal_desk_module, blank(), BlockView(), dayOf(), domToRuns(), Editor() (+9 more)

### Community 19 - "content/blocks.ts"
Cohesion: 0.29
Nodes (6): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock

### Community 20 - "menu/actions.ts"
Cohesion: 0.15
Nodes (18): CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), first(), ItemDraft, ItemDraftInput, money (+10 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.19
Nodes (12): apps_web_src_modules_site_components_harbor_module, Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key() (+4 more)

### Community 22 - "RecordFlow.tsx"
Cohesion: 0.07
Nodes (33): metadata, apps_web_src_app_site_locale_voices_record_record_module, Cassette(), apps_web_src_modules_voices_components_cassette_module, apps_web_src_modules_voices_components_desk_module, coil(), CORD_IN, DeskState (+25 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.09
Nodes (40): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+32 more)

### Community 24 - "passes.ts"
Cohesion: 0.11
Nodes (27): dynamic, POST(), dynamic, GET(), dynamic, GamesPage(), metadata, cleanFa() (+19 more)

### Community 25 - "qr.ts"
Cohesion: 0.15
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 26 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.21
Nodes (11): notifyVoiceTask, purgeAnalyticsTask, First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron) (+3 more)

### Community 27 - "faNum"
Cohesion: 0.08
Nodes (29): faNum(), LayerDesigner(), DraftQuestion, QType, blankQ(), Builder(), dayOf(), apps_web_src_modules_counter_rooms_surveys_notebook_module (+21 more)

### Community 28 - "members/server.ts"
Cohesion: 0.07
Nodes (49): DELETE(), dynamic, GET(), dynamic, MePage(), metadata, codeHashOf(), CodeResult (+41 more)

### Community 29 - "surveys/queries.ts"
Cohesion: 0.20
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 30 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (20): GET(), revalidate, GET(), revalidate, generateMetadata(), apps_web_src_app_site_locale_home_module, generateMetadata(), HomePage() (+12 more)

### Community 31 - "Tapes.tsx"
Cohesion: 0.15
Nodes (25): formatDayMonth(), apps_web_src_modules_voices_components_browse_module, RowFace(), apps_web_src_modules_voices_components_listen_module, apps_web_src_modules_voices_components_photo_module, PhotoView(), seekVoice, setVoiceSteps() (+17 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.13
Nodes (26): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Emblem (+18 more)

### Community 33 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+9 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "RichText.tsx"
Cohesion: 0.19
Nodes (10): apps_web_src_modules_content_components_article_module, Embed(), parseEmbed(), Provider, BlockNode, FigureFields, GalleryFields, QAFields (+2 more)

### Community 36 - "Shell.tsx"
Cohesion: 0.08
Nodes (39): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+31 more)

### Community 37 - "SiteFooter.tsx"
Cohesion: 0.24
Nodes (8): DAY_FA, OpeningHours(), SiteFooter(), apps_web_src_payload_types_sitesetting, InstallApp(), InstallPrompt, LABEL, apps_web_src_ui_serviceworker_module

### Community 38 - "payload.config.ts"
Cohesion: 0.05
Nodes (70): href(), JOURNAL_LISTS, revalidateSite(), AnalyticsEvents, audit, Posts, Authors, group (+62 more)

### Community 39 - "verify/route.ts"
Cohesion: 0.26
Nodes (11): dynamic, MISSES, POST(), SignIn(), send(), verify(), phone(), memberVerifySchema (+3 more)

### Community 40 - "choices.ts"
Cohesion: 0.18
Nodes (20): lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks(), needsChoice() (+12 more)

### Community 41 - "Crate.tsx"
Cohesion: 0.18
Nodes (15): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet(), Crate() (+7 more)

### Community 42 - "menu/queries.ts"
Cohesion: 0.21
Nodes (13): globalChange(), lastChange(), newest(), Payload, revalidate, sitemap(), getMenu(), isSoldOut() (+5 more)

### Community 43 - "trayStore.ts"
Cohesion: 0.19
Nodes (17): DieCard(), closeIcon, useFold(), apps_web_src_modules_menu_components_popups_module, Tray(), addToTray(), clearTray(), empty (+9 more)

### Community 44 - "helpers.ts"
Cohesion: 0.17
Nodes (7): codes, tag, adminApi(), BASE, KEEPER, ROOMS, setSeason()

### Community 45 - "journal/[slug]/page.tsx"
Cohesion: 0.12
Nodes (22): ArticlePage(), authorLd(), generateMetadata(), revalidate, mediaAbsoluteUrl(), ArticleBar(), BackToJournal(), ReadSentinel() (+14 more)

### Community 46 - "relativeUrl"
Cohesion: 0.39
Nodes (9): relativeUrl(), getStoryBody(), getWritingDesk(), idOf(), Sheet, DeskImage, toDeskImage(), CrateRecord (+1 more)

### Community 47 - "journal/blocks.ts"
Cohesion: 0.24
Nodes (11): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), Run (+3 more)

### Community 48 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 49 - "contracts/src/index.ts"
Cohesion: 0.14
Nodes (16): analyticsEventSchema, answerValueSchema, GuestNameInput, guestNameSchema, packages_contracts_src_index_isallowedaudiomime, MemberProfileInput, memberProfileSchema, passClaimSchema (+8 more)

### Community 50 - "MenuHero.tsx"
Cohesion: 0.25
Nodes (7): Daypart, LAYERS, MenuHero(), apps_web_src_modules_menu_components_menuhero_module, TABLE_CUP, ChalkNote(), apps_web_src_modules_site_components_chalknote_module

### Community 51 - "persian.ts"
Cohesion: 0.21
Nodes (11): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), searchKey(), toLatinDigits() (+3 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+9 more)

### Community 54 - "Booth.tsx"
Cohesion: 0.14
Nodes (17): eraseVoiceAction(), Booth(), decide(), dropPhoto(), saveWords(), EraseButton(), apps_web_src_modules_counter_rooms_voices_booth_module, MOOD_HEX (+9 more)

### Community 55 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 56 - "today/data.ts"
Cohesion: 0.27
Nodes (7): dynamic, metadata, TodayRoom(), tehranDayLine(), BoardCategory, BoardShelf, getBoard()

### Community 57 - "Picture.tsx"
Cohesion: 0.50
Nodes (4): apps_web_src_modules_counter_rooms_picture_module, PicturePicker(), send(), shrink()

### Community 58 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (17): CLAUDE.md (project instructions for Claude), Never invent café facts (prices, address, hours), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+9 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "Architecture doc"
Cohesion: 0.18
Nodes (13): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks) (+5 more)

### Community 62 - "keys.ts"
Cohesion: 0.08
Nodes (39): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), dynamic, KeysPage(), metadata, guardFields(), tehranDate(), KeyBoard(), label() (+31 more)

### Community 63 - "کار تیمی (Team workflow guide)"
Cohesion: 0.17
Nodes (15): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod) (+7 more)

### Community 64 - "Logbook.tsx"
Cohesion: 0.27
Nodes (10): dayLabel(), DEVICE, fa(), faD(), Logbook(), apps_web_src_modules_counter_rooms_reports_logbook_module, smooth(), VERDICT (+2 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.15
Nodes (13): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+5 more)

### Community 67 - "Hall.ts"
Cohesion: 0.06
Nodes (30): port, server, Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay() (+22 more)

### Community 68 - "MenuDesk.tsx"
Cohesion: 0.09
Nodes (26): Desk, DeskCategory, DeskItem, blank(), ING, INK_HEX, MenuDesk(), moveCat() (+18 more)

### Community 70 - "FlavorMap.tsx"
Cohesion: 0.47
Nodes (5): clamp(), Filter, FlavorMap(), toPos(), FlavorMap

### Community 71 - "config.ts"
Cohesion: 0.21
Nodes (10): defaultLocale, Locale, localeMeta, locales, config, proxy(), withSessionHeaders(), i18n / RTL (Persian default locale, clean URLs, logical properties) (+2 more)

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

### Community 80 - "ItemCard.tsx"
Cohesion: 0.20
Nodes (16): beans(), apps_web_src_modules_menu_components_season_module, Card(), houseCardClass, seasonCardClass, SeasonDress(), SeasonFeature(), SeasonLeft() (+8 more)

### Community 81 - "route.tsx"
Cohesion: 0.16
Nodes (18): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+10 more)

### Community 82 - "games.ts"
Cohesion: 0.06
Nodes (46): Invite, metadata, apps_web_src_modules_games_components_dooz_module, centre(), DoozState, DoozTable(), Player, Tag() (+38 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 86 - "[locale]/menu/page.tsx"
Cohesion: 0.17
Nodes (16): robots(), apps_web_src_app_site_locale_about_about_module, AboutPage(), revalidate, JournalPage(), MEAL_LABEL, MenuPage(), revalidate (+8 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "next.config.ts"
Cohesion: 0.15
Nodes (9): csp, dirname, httpsSite, nextConfig, securityHeaders, created, photoFile, ref_path (+1 more)

### Community 91 - "demo-voices.ts"
Cohesion: 0.32
Nodes (7): Demo, DEMOS, dirname, hum(), ref(), run(), ref_fs

### Community 93 - "(payload)/layout.tsx"
Cohesion: 0.15
Nodes (6): apps_web_src_app_payload_admin_importmap, apps_web_src_app_payload_admin_importmap_importmap, Args, Args, apps_web_src_app_payload_custom, Args

### Community 96 - "menu/constants.ts"
Cohesion: 0.18
Nodes (13): formatSlug(), slugField(), MenuCategories, DAILY, MenuItems, DIET_TAGS, EMBLEM_ART, EMBLEMS (+5 more)

### Community 97 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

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
- **589 isolated node(s):** `name`, `version`, `private`, `type`, `description` (+584 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `home/data.ts`, `session.ts`, `src/constants.ts`, `security.ts`, `media.ts`, `og`, `TicketBooth.tsx`, `PricesRoom.tsx`, `counter/actions.ts`, `menu/actions.ts`, `passes.ts`, `members/server.ts`, `surveys/queries.ts`, `[locale]/page.tsx`, `Tapes.tsx`, `Shell.tsx`, `Crate.tsx`, `menu/queries.ts`, `journal/[slug]/page.tsx`, `relativeUrl`, `Booth.tsx`, `today/data.ts`, `keys.ts`, `SignboardRoom.tsx`, `route.tsx`, `[locale]/menu/page.tsx`?**
  _High betweenness centrality (0.114) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `home/data.ts`, `Gramophone.tsx`, `MyCard.tsx`, `og`, `Browse.tsx`, `TicketBooth.tsx`, `RecordFlow.tsx`, `surveys/queries.ts`, `Tapes.tsx`, `MenuExperience.tsx`, `Shell.tsx`, `SiteFooter.tsx`, `verify/route.ts`, `choices.ts`, `trayStore.ts`, `journal/[slug]/page.tsx`, `persian.ts`, `keys.ts`, `MenuDesk.tsx`, `FlavorMap.tsx`, `ItemCard.tsx`, `route.tsx`, `games.ts`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `getPayloadClient`, `config.ts`, `PricesRoom.tsx`, `today/data.ts`, `Architecture doc`, `keys.ts`, `کار تیمی (Team workflow guide)`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _589 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `home/data.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06111111111111111 - nodes in this community are weakly interconnected._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05228105228105228 - nodes in this community are weakly interconnected._