# Graph Report - Abi Cafe  (2026-10-13)

## Corpus Check
- 401 files · ~212,776 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2482 nodes · 6126 edges · 163 communities (142 shown, 21 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `297bcd38`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- useToast
- Gramophone.tsx
- requireStaff
- surveys/data.ts
- security.ts
- RecordFlow.tsx
- getPayloadClient
- MyCard.tsx
- counter/page.tsx
- toFaDigits
- dependencies
- Browse.tsx
- TicketBooth.tsx
- [locale]/layout.tsx
- PricesRoom.tsx
- counter/actions.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- Posts.ts
- MenuDesk.tsx
- HarborHero.tsx
- PhoneDesk.tsx
- preview-main.mjs
- passes.ts
- qr.ts
- payload.config.ts
- TodayBoard.tsx
- members/server.ts
- SurveyRunner.tsx
- llms.ts
- TapeDeck.tsx
- MenuExperience.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- seo.ts
- Shell.tsx
- PasswordForm.tsx
- holds
- helpers.ts
- formatPrice
- Crate.tsx
- menu/queries.ts
- trayStore.ts
- season.ts
- journal/[slug]/page.tsx
- session.ts
- player.ts
- seed.ts
- contracts/src/index.ts
- Hall.ts
- games.ts
- contracts/package.json
- compilerOptions
- Booth.tsx
- devDependencies
- SailNav.tsx
- keys.ts
- CLAUDE.md (project instructions for Claude)
- scripts
- Architecture doc
- home/data.ts
- counter/me/page.tsx
- README.md
- reports/page.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- اتاق‌ها (staff rooms, one per door)
- Dooz.ts
- ItemSheet.tsx
- RichText.tsx
- track
- revalidate.ts
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- games/package.json
- main
- migrations/index.ts
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- Surveys.ts
- ItemCard.tsx
- [locale]/menu/page.tsx
- HallView.tsx
- SiteFooter.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- ref_vitest
- jsonld.tsx
- members/me/route.ts
- setup-password.sh
- tokens/package.json
- next.config.ts
- demo-voices.ts
- jalali.ts
- (payload)/layout.tsx
- persian.ts
- Tapes.tsx
- src/constants.ts
- web/package.json
- MenuHero.tsx
- MenuItems.ts
- Notebook.tsx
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
- collections.ts
- ModerationPanel.tsx
- shot.mjs
- useHall.ts
- @abi/tokens
- AGENTS.md
- @colyseus/sdk
- cross-env
- notes.ts
- install-git-hooks.sh
- @payloadcms/db-postgres
- @payloadcms/richtext-lexical
- @payloadcms/storage-s3
- @payloadcms/ui
- react
- zod
- a11y.spec.ts
- persianText.ts
- season.spec.ts
- proxy.ts
- SeasonLayer.tsx
- games/src/index.ts
- payload

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 147 edges
2. `toFaDigits()` - 81 edges
3. `actor()` - 56 edges
4. `say()` - 52 edges
5. `faNum()` - 40 edges
6. `holds()` - 39 edges
7. `logRoom()` - 36 edges
8. `useToast()` - 33 edges
9. `requireStaff()` - 33 edges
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

## Communities (163 total, 21 thin omitted)

### Community 0 - "useToast"
Cohesion: 0.09
Nodes (27): Body(), ForYou(), mark(), Window, apps_web_src_modules_counter_rooms_home_order_module, glide(), HOLDS, label() (+19 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.10
Nodes (28): ARM, breathes(), Crate, Gramophone(), HORN, apps_web_src_modules_music_components_gramophone_module, PLATTER, reduced() (+20 more)

### Community 2 - "requireStaff"
Cohesion: 0.07
Nodes (40): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+32 more)

### Community 3 - "surveys/data.ts"
Cohesion: 0.13
Nodes (24): getNotebook(), NoteSurvey, toDraft(), Bar(), fa(), MOOD_FA, SurveyResults(), PublicQuestion (+16 more)

### Community 4 - "security.ts"
Cohesion: 0.10
Nodes (46): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+38 more)

### Community 5 - "RecordFlow.tsx"
Cohesion: 0.11
Nodes (27): metadata, apps_web_src_app_site_locale_voices_record_record_module, analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport (+19 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.14
Nodes (44): getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story (+36 more)

### Community 7 - "MyCard.tsx"
Cohesion: 0.07
Nodes (34): apps_web_src_modules_members_components_card_module, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS (+26 more)

### Community 8 - "counter/page.tsx"
Cohesion: 0.11
Nodes (20): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+12 more)

### Community 9 - "toFaDigits"
Cohesion: 0.15
Nodes (31): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+23 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "Browse.tsx"
Cohesion: 0.17
Nodes (20): Browse(), Finding, apps_web_src_modules_voices_components_browse_module, START, playCounts(), PublicVoice, anyHeard(), CALM (+12 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.10
Nodes (28): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, at() (+20 more)

### Community 13 - "[locale]/layout.tsx"
Cohesion: 0.10
Nodes (25): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+17 more)

### Community 14 - "PricesRoom.tsx"
Cohesion: 0.11
Nodes (31): faMoney(), Sheet(), Toast, useDialog(), MoneyInput(), PriceBook, PriceLine, PriceLog (+23 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.10
Nodes (38): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+30 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (27): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+19 more)

### Community 19 - "Posts.ts"
Cohesion: 0.15
Nodes (13): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+5 more)

### Community 20 - "MenuDesk.tsx"
Cohesion: 0.09
Nodes (34): faNum(), CategoryDraft, CategoryDraftInput, deleteItemAction(), first(), ItemDraft, ItemDraftInput, money (+26 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.19
Nodes (12): apps_web_src_modules_site_components_harbor_module, Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key() (+4 more)

### Community 22 - "PhoneDesk.tsx"
Cohesion: 0.22
Nodes (9): Cassette(), apps_web_src_modules_voices_components_cassette_module, apps_web_src_modules_voices_components_desk_module, coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+1 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.09
Nodes (40): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+32 more)

### Community 24 - "passes.ts"
Cohesion: 0.16
Nodes (17): dynamic, GET(), dynamic, GamesPage(), metadata, Claim, claimPass(), currentPass() (+9 more)

### Community 25 - "qr.ts"
Cohesion: 0.15
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 26 - "payload.config.ts"
Cohesion: 0.11
Nodes (18): Item, MEALS, AnalyticsEvents, Authors, group, JournalCategories, Tags, nobody() (+10 more)

### Community 27 - "TodayBoard.tsx"
Cohesion: 0.10
Nodes (26): searchKey(), FA, faWord(), Haystack, latinWord(), matchScore(), skeletons(), apps_web_src_modules_counter_rooms_today_today_module (+18 more)

### Community 28 - "members/server.ts"
Cohesion: 0.09
Nodes (32): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar (+24 more)

### Community 29 - "SurveyRunner.tsx"
Cohesion: 0.17
Nodes (14): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), apps_web_src_modules_surveys_components_survey_module, Answers, Question(), Stage (+6 more)

### Community 30 - "llms.ts"
Cohesion: 0.24
Nodes (9): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+1 more)

### Community 31 - "TapeDeck.tsx"
Cohesion: 0.22
Nodes (15): formatDayMonth(), formatDuration(), RowFace(), apps_web_src_modules_voices_components_listen_module, apps_web_src_modules_voices_components_photo_module, PhotoView(), DECK_LIGHT, DECK_WINDOW (+7 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.16
Nodes (23): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Meal (+15 more)

### Community 33 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.19
Nodes (21): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), DailyStats (nightly rollup of raw events), در آبی (blue door login), امروز (staff home: greeting + doors for held keys) (+13 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "seo.ts"
Cohesion: 0.20
Nodes (6): metadata, metadata, revalidate, SurveysPage(), OG_IMAGE, OpenGraph

### Community 36 - "Shell.tsx"
Cohesion: 0.12
Nodes (21): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+13 more)

### Community 37 - "PasswordForm.tsx"
Cohesion: 0.17
Nodes (16): LoginResult, PasswordResult, setNameAction(), apps_web_src_modules_counter_components_counter_module, Eye(), JsFlag(), NameEditor(), PenIcon() (+8 more)

### Community 38 - "holds"
Cohesion: 0.12
Nodes (25): allow(), allowField(), isStaff(), MEDIA_KEYS, publishedOrStaff(), staffField(), userOf(), ownerOrKeeper() (+17 more)

### Community 39 - "helpers.ts"
Cohesion: 0.15
Nodes (9): send(), codes, phone(), tag, adminApi(), BASE, KEEPER, ROOMS (+1 more)

### Community 40 - "formatPrice"
Cohesion: 0.19
Nodes (20): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+12 more)

### Community 41 - "Crate.tsx"
Cohesion: 0.18
Nodes (15): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet(), Crate() (+7 more)

### Community 42 - "menu/queries.ts"
Cohesion: 0.15
Nodes (18): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), FlavorMap, SeasonPick, DietTag (+10 more)

### Community 43 - "trayStore.ts"
Cohesion: 0.19
Nodes (17): DieCard(), closeIcon, useFold(), apps_web_src_modules_menu_components_popups_module, Tray(), addToTray(), clearTray(), empty (+9 more)

### Community 44 - "season.ts"
Cohesion: 0.21
Nodes (18): JALALI_MONTHS, jalaliDayMonth(), toJalali(), apps_web_src_modules_counter_rooms_menu_menudesk_module, fa(), LENGTHS, SeasonDraft, SeasonPicker() (+10 more)

### Community 45 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (24): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar() (+16 more)

### Community 46 - "session.ts"
Cohesion: 0.13
Nodes (22): Desk, getStoryBody(), getWritingDesk(), idOf(), Sheet, Desk, DeskCategory, DeskImage (+14 more)

### Community 47 - "player.ts"
Cohesion: 0.17
Nodes (20): MiniPlayer(), AudioKind, el(), getAnalyser(), idle(), initial, listeners, nextTrack() (+12 more)

### Community 48 - "seed.ts"
Cohesion: 0.16
Nodes (18): OFF_MENU, brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+10 more)

### Community 49 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (18): dynamic, MISSES, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, packages_contracts_src_index_isallowedaudiomime, memberCodeSchema (+10 more)

### Community 50 - "Hall.ts"
Cohesion: 0.16
Nodes (9): clear(), Guest, GuestT, Hall, HallState, Invite, GAMES, isReadyGame() (+1 more)

### Community 51 - "games.ts"
Cohesion: 0.14
Nodes (16): metadata, apps_web_src_modules_games_components_games_module, claim(), Door(), go(), ERRORS, GamesApp(), GuestPass (+8 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+9 more)

### Community 54 - "Booth.tsx"
Cohesion: 0.15
Nodes (15): Booth(), decide(), dropPhoto(), saveWords(), EraseButton(), apps_web_src_modules_counter_rooms_voices_booth_module, MOOD_HEX, Pile (+7 more)

### Community 55 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 56 - "SailNav.tsx"
Cohesion: 0.17
Nodes (11): useSitePath(), apps_web_src_modules_site_components_chrome_module, HeaderShell(), NAV, NavKey, Move, MOVES, SailNav() (+3 more)

### Community 57 - "keys.ts"
Cohesion: 0.17
Nodes (13): guardFields(), KEY_NAMES, LEGACY_ROLE_KEYS, PresetName, PRESETS, RINGS, TagInk, group (+5 more)

### Community 58 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.13
Nodes (26): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CLAUDE.md (project instructions for Claude), graphify usage rules (query first, update after code changes), Never invent café facts (prices, address, hours), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc (+18 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "Architecture doc"
Cohesion: 0.20
Nodes (12): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, i18n / RTL (Persian default locale, clean URLs, logical properties), Payload DB-backed job queue (notifyVoice, purgeAnalytics), Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks) (+4 more)

### Community 61 - "home/data.ts"
Cohesion: 0.15
Nodes (21): daysBetween(), asMedia(), MediaLike, ORIGIN, relativeUrl(), getShelf(), idOf(), Pick (+13 more)

### Community 62 - "counter/me/page.tsx"
Cohesion: 0.12
Nodes (21): dynamic, KeysPage(), metadata, dynamic, MePage(), metadata, PersonVM, LogoutKey() (+13 more)

### Community 63 - "README.md"
Cohesion: 0.16
Nodes (13): CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route), Postgres via Payload Drizzle adapter (push in dev, migrations in prod) (+5 more)

### Community 64 - "reports/page.tsx"
Cohesion: 0.15
Nodes (17): dynamic, metadata, ReportsRoom(), Drizzle, getLogbook(), Logbook, Row, dayLabel() (+9 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.14
Nodes (14): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), Every change is logged (AuditLog: who, when, what), SiteSettings hoursExceptions (closures, special hours), PriceChanges (read-only price history), میز کار منو (menu workbench: category stamps, item cards, guest preview), منوی چاپی (prices room: brass keypad, bulk change, price ledger) (+6 more)

### Community 67 - "Dooz.ts"
Cohesion: 0.15
Nodes (12): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+4 more)

### Community 68 - "ItemSheet.tsx"
Cohesion: 0.15
Nodes (14): apps_web_src_modules_menu_components_choicepop_module, CupDiagram(), ING, Steam(), TasteMeter(), TAG_LABEL, apps_web_src_modules_menu_components_menu_module, DIET_TAGS (+6 more)

### Community 69 - "RichText.tsx"
Cohesion: 0.19
Nodes (10): apps_web_src_modules_content_components_article_module, Embed(), parseEmbed(), Provider, BlockNode, FigureFields, GalleryFields, QAFields (+2 more)

### Community 70 - "track"
Cohesion: 0.26
Nodes (11): AnalyticsTracker(), flush(), getSource(), optedOut(), queue, sessionId(), setSource(), track() (+3 more)

### Community 71 - "revalidate.ts"
Cohesion: 0.13
Nodes (14): href(), Locale, localeMeta, locales, JOURNAL_LISTS, revalidateSite(), MenuCategories, MenuChoices (+6 more)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.29
Nodes (6): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, نکته‌ها

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.34
Nodes (10): Signboard, apps_web_src_modules_counter_rooms_settings_signboard_module, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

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

### Community 79 - "Surveys.ts"
Cohesion: 0.19
Nodes (11): formatSlug(), slugField(), normalizeFa(), toLatinDigits(), slugify(), Picker(), common, options (+3 more)

### Community 80 - "ItemCard.tsx"
Cohesion: 0.23
Nodes (14): beans(), apps_web_src_modules_menu_components_season_module, Card(), houseCardClass, seasonCardClass, SeasonDress(), SeasonFeature(), SeasonLeft() (+6 more)

### Community 81 - "[locale]/menu/page.tsx"
Cohesion: 0.14
Nodes (23): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+15 more)

### Community 82 - "HallView.tsx"
Cohesion: 0.11
Nodes (20): apps_web_src_modules_games_components_dooz_module, centre(), DoozState, DoozTable(), Player, Tag(), Naming(), GameGlyph() (+12 more)

### Community 83 - "SiteFooter.tsx"
Cohesion: 0.23
Nodes (13): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+5 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "ref_vitest"
Cohesion: 0.21
Nodes (10): token(), until(), wait(), sign(), signGuestToken(), verifyGuestToken(), guestNameSchema, passClaimSchema (+2 more)

### Community 86 - "jsonld.tsx"
Cohesion: 0.13
Nodes (20): robots(), apps_web_src_app_site_locale_about_about_module, AboutPage(), revalidate, metadata, revalidate, VoicesPage(), apps_web_src_app_site_locale_voices_voices_module (+12 more)

### Community 87 - "members/me/route.ts"
Cohesion: 0.21
Nodes (13): DELETE(), dynamic, GET(), dynamic, MePage(), metadata, currentMember(), deleteMember() (+5 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "next.config.ts"
Cohesion: 0.29
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 91 - "demo-voices.ts"
Cohesion: 0.16
Nodes (11): Demo, DEMOS, dirname, hum(), ref(), run(), created, photoFile (+3 more)

### Community 92 - "jalali.ts"
Cohesion: 0.35
Nodes (13): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+5 more)

### Community 93 - "(payload)/layout.tsx"
Cohesion: 0.15
Nodes (6): apps_web_src_app_payload_admin_importmap, apps_web_src_app_payload_admin_importmap_importmap, Args, Args, apps_web_src_app_payload_custom, Args

### Community 94 - "persian.ts"
Cohesion: 0.12
Nodes (14): apps_web_src_app_site_locale_home_module, generateMetadata(), HomePage(), revalidate, ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt (+6 more)

### Community 95 - "Tapes.tsx"
Cohesion: 0.24
Nodes (12): seekVoice, setVoiceSteps(), subscribe(), toggleVoice(), usePlayer(), apps_web_src_modules_voices_components_stage_module, Stage(), copyText() (+4 more)

### Community 96 - "src/constants.ts"
Cohesion: 0.10
Nodes (26): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, apps_web_src_modules_voices_components_recorder_module, RotaryDial() (+18 more)

### Community 97 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 98 - "MenuHero.tsx"
Cohesion: 0.25
Nodes (7): Daypart, LAYERS, MenuHero(), apps_web_src_modules_menu_components_menuhero_module, TABLE_CUP, ChalkNote(), apps_web_src_modules_site_components_chalknote_module

### Community 99 - "MenuItems.ts"
Cohesion: 0.22
Nodes (7): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), INGREDIENTS, ITEM_STATUS

### Community 100 - "Notebook.tsx"
Cohesion: 0.19
Nodes (12): DraftQuestion, QType, blankQ(), Builder(), dayOf(), apps_web_src_modules_counter_rooms_surveys_notebook_module, MOOD_HEX, Notebook() (+4 more)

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

### Community 110 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 112 - "collections.ts"
Cohesion: 0.18
Nodes (9): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+1 more)

### Community 125 - "useHall.ts"
Cohesion: 0.27
Nodes (9): Invite, Line, Outgoing, Table, toList(), useHall(), connect(), GameName (+1 more)

### Community 130 - "notes.ts"
Cohesion: 0.14
Nodes (18): dynamic, metadata, TasksPage(), tehranDate(), Avatar(), Kind, dayFor(), ForMeItem (+10 more)

### Community 153 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 154 - "season.spec.ts"
Cohesion: 0.31
Nodes (8): addMonths(), monthsRange(), MONTH_THEMES, lastYear, MORE, now, OFF, thisMonth

### Community 155 - "proxy.ts"
Cohesion: 0.29
Nodes (7): defaultLocale, config, proxy(), withSessionHeaders(), QR short links as rewrites, not redirects (/m/<code>, /s/<survey>/<code>), Room actions re-check keys server-side and write via Local API with overrideAccess:false, Access always checked on the server, not by hiding buttons

### Community 156 - "SeasonLayer.tsx"
Cohesion: 0.29
Nodes (5): apps_web_src_modules_menu_components_seasonlayer_module, SeasonLayer(), SeasonMini(), SeasonPiece, SEASON_LAYERS

### Community 159 - "games/src/index.ts"
Cohesion: 0.50
Nodes (3): port, server, gamesSecret()

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **607 isolated node(s):** `name`, `version`, `private`, `type`, `description` (+602 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `useToast`, `requireStaff`, `surveys/data.ts`, `security.ts`, `notes.ts`, `toFaDigits`, `Browse.tsx`, `TicketBooth.tsx`, `[locale]/layout.tsx`, `PricesRoom.tsx`, `counter/actions.ts`, `MenuDesk.tsx`, `passes.ts`, `members/server.ts`, `SurveyRunner.tsx`, `llms.ts`, `Shell.tsx`, `PasswordForm.tsx`, `Crate.tsx`, `menu/queries.ts`, `journal/[slug]/page.tsx`, `session.ts`, `home/data.ts`, `counter/me/page.tsx`, `reports/page.tsx`, `SignboardRoom.tsx`, `[locale]/menu/page.tsx`, `jsonld.tsx`, `members/me/route.ts`, `persian.ts`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `Gramophone.tsx`, `RecordFlow.tsx`, `MyCard.tsx`, `Browse.tsx`, `TicketBooth.tsx`, `SurveyRunner.tsx`, `TapeDeck.tsx`, `MenuExperience.tsx`, `seo.ts`, `Shell.tsx`, `helpers.ts`, `formatPrice`, `menu/queries.ts`, `trayStore.ts`, `season.ts`, `journal/[slug]/page.tsx`, `games.ts`, `home/data.ts`, `counter/me/page.tsx`, `ItemSheet.tsx`, `track`, `Surveys.ts`, `ItemCard.tsx`, `[locale]/menu/page.tsx`, `SiteFooter.tsx`, `persian.ts`, `src/constants.ts`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `notes.ts`, `getPayloadClient`, `PricesRoom.tsx`, `keys.ts`, `proxy.ts`, `Architecture doc`, `README.md`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _607 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `useToast` be split into smaller, more focused modules?**
  _Cohesion score 0.0944741532976827 - nodes in this community are weakly interconnected._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10483870967741936 - nodes in this community are weakly interconnected._