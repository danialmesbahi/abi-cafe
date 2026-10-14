# Graph Report - Abi Cafe  (2026-10-14)

## Corpus Check
- 443 files · ~233,248 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2719 nodes · 6776 edges · 151 communities (129 shown, 22 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ebb35fdd`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- PricesRoom
- Gramophone.tsx
- EngineRoom.tsx
- Tapes.tsx
- members/me/route.ts
- members/server.ts
- getPayloadClient
- menu/queries.ts
- Logbook.tsx
- og
- dependencies
- passes.ts
- TicketBooth.tsx
- counter/page.tsx
- session.ts
- demo-voices.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- relativeUrl
- ItemSheet.tsx
- HarborHero.tsx
- formatPrice
- preview-main.mjs
- games/package.json
- qr.ts
- [locale]/menu/page.tsx
- toFaDigits
- find.ts
- members/collections.ts
- [locale]/page.tsx
- security.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Never invent café facts (prices, address, hours)
- proxy.ts
- Hall.ts
- VoiceRecorder.tsx
- engine.spec.ts
- engine/sections.ts
- [locale]/layout.tsx
- trayStore.ts
- journal/[slug]/page.tsx
- home/data.ts
- counter/actions.ts
- TasksRoom.tsx
- Booth.tsx
- seed.ts
- requireStaff
- contracts/src/index.ts
- contracts/package.json
- compilerOptions
- ItemCard.tsx
- devDependencies
- faNum
- SurveyRunner.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- AGENTS.md
- (payload)/layout.tsx
- payload
- keys.ts
- Voices.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- docker-compose.yml (local infra)
- Surveys.ts
- engine/server.ts
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- update.sh
- revalidate.ts
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- payload.config.ts
- MyCard.tsx
- counter/layout.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- setup-password.sh
- tokens/package.json
- track
- backup.sh
- SectionGate.tsx
- helpers.ts
- route.tsx
- MenuDesk.tsx
- web/package.json
- holds
- PricesRoom.tsx
- apps_web_src_modules_counter_rooms_prices_prices_module
- Blue Card guest profile (کارت آبی)
- engine/page.tsx
- persianText.ts
- اتاق‌ها (staff rooms, one per door)
- pre-commit
- off-menu-to-menu.ts
- migrations/index.ts
- Shell.tsx
- import-music.ts
- [...slug]/route.ts
- src/constants.ts
- ModerationPanel.tsx
- shot.mjs
- serverErrors.ts
- notes.ts
- install-git-hooks.sh
- matchScore
- cdn-mode.sh
- engine-setup.sh
- @abi/tokens
- next.config.ts
- @colyseus/sdk
- cross-env
- @payloadcms/db-postgres
- @payloadcms/richtext-lexical
- @payloadcms/storage-s3
- @payloadcms/ui
- react
- zod
- ref_node_crypto
- jsonld.tsx
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 155 edges
2. `toFaDigits()` - 83 edges
3. `actor()` - 57 edges
4. `say()` - 52 edges
5. `faNum()` - 42 edges
6. `holds()` - 38 edges
7. `logRoom()` - 36 edges
8. `requireStaff()` - 36 edges
9. `useToast()` - 31 edges
10. `track()` - 30 edges

## Surprising Connections (you probably didn't know these)
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Communities (151 total, 22 thin omitted)

### Community 0 - "PricesRoom"
Cohesion: 0.18
Nodes (15): isMissing(), parseThousands(), Prices, roundTo(), showThousands(), Field(), money(), move() (+7 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, apps_web_src_modules_music_components_gramophone_module, PLATTER, reduced() (+41 more)

### Community 2 - "EngineRoom.tsx"
Cohesion: 0.12
Nodes (23): lockAction(), setModeAction(), SwitchResult, unlockAction(), apps_web_src_modules_engine_components_engine_module, EngineDoor(), clock, COUNTER_HINT (+15 more)

### Community 3 - "Tapes.tsx"
Cohesion: 0.10
Nodes (45): formatDayMonth(), formatDuration(), Browse(), Finding, apps_web_src_modules_voices_components_browse_module, RowFace(), START, apps_web_src_modules_voices_components_listen_module (+37 more)

### Community 4 - "members/me/route.ts"
Cohesion: 0.13
Nodes (39): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), dynamic (+31 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (38): dynamic, MePage(), metadata, codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf() (+30 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (57): generateStaticParams(), getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story (+49 more)

### Community 7 - "menu/queries.ts"
Cohesion: 0.16
Nodes (16): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), FlavorMap, DietTag, Ingredient (+8 more)

### Community 8 - "Logbook.tsx"
Cohesion: 0.19
Nodes (13): Drizzle, Logbook, Row, dayLabel(), DEVICE, fa(), faD(), Logbook() (+5 more)

### Community 9 - "og"
Cohesion: 0.12
Nodes (32): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+24 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "passes.ts"
Cohesion: 0.05
Nodes (54): metadata, dynamic, GamesPage(), metadata, apps_web_src_modules_games_components_dooz_module, centre(), DoozState, DoozTable() (+46 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.10
Nodes (30): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+22 more)

### Community 13 - "counter/page.tsx"
Cohesion: 0.11
Nodes (20): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+12 more)

### Community 14 - "session.ts"
Cohesion: 0.21
Nodes (11): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, onThisSite(), offKeys() (+3 more)

### Community 15 - "demo-voices.ts"
Cohesion: 0.16
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+4 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (28): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+20 more)

### Community 19 - "relativeUrl"
Cohesion: 0.17
Nodes (20): dynamic, metadata, VoicesRoom(), asMedia(), MediaLike, ORIGIN, relativeUrl(), getStoryBody() (+12 more)

### Community 20 - "ItemSheet.tsx"
Cohesion: 0.12
Nodes (19): CupDiagram(), ING, Steam(), TasteMeter(), TAG_LABEL, apps_web_src_modules_menu_components_menu_module, DIET_TAGS, Emblem (+11 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.19
Nodes (12): apps_web_src_modules_site_components_harbor_module, Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key() (+4 more)

### Community 22 - "formatPrice"
Cohesion: 0.17
Nodes (22): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+14 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.09
Nodes (40): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+32 more)

### Community 24 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 25 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 26 - "[locale]/menu/page.tsx"
Cohesion: 0.19
Nodes (11): MEAL_LABEL, revalidate, itemsInText(), mentions(), Named, storiesForItems(), StoryLink, StoryText (+3 more)

### Community 27 - "toFaDigits"
Cohesion: 0.11
Nodes (23): metadata, revalidate, SurveysPage(), ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, toFaDigits() (+15 more)

### Community 28 - "find.ts"
Cohesion: 0.29
Nodes (8): VoiceStatus, Findable, findVoices(), hayOf(), hays, onShelf(), shelfCounts(), voices

### Community 29 - "members/collections.ts"
Cohesion: 0.18
Nodes (9): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, VoicePhotos (+1 more)

### Community 30 - "[locale]/page.tsx"
Cohesion: 0.16
Nodes (17): apps_web_src_app_site_locale_home_module, generateMetadata(), HomePage(), revalidate, everything(), globalChange(), lastChange(), newest() (+9 more)

### Community 31 - "security.ts"
Cohesion: 0.11
Nodes (24): dynamic, dynamic, GET(), PURPOSES, downsample(), dynamic, maxDuration, AudioContainer (+16 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.11
Nodes (29): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Daypart (+21 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.20
Nodes (17): CLAUDE.md (project instructions for Claude), graphify usage rules (query first, update after code changes), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+9 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "Never invent café facts (prices, address, hours)"
Cohesion: 0.50
Nodes (4): Never invent café facts (prices, address, hours), SiteSettings hoursExceptions (closures, special hours), Nothing fabricated is published, سر در (café settings room: hours on brass plate, address, map)

### Community 36 - "proxy.ts"
Cohesion: 0.21
Nodes (12): defaultLocale, Locale, localeMeta, locales, sectionOfPath(), guestModeNow(), Snapshot, config (+4 more)

### Community 37 - "Hall.ts"
Cohesion: 0.06
Nodes (30): port, server, Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay() (+22 more)

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.14
Nodes (23): analyse(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, apps_web_src_modules_voices_components_recorder_module, RotaryDial(), Take (+15 more)

### Community 39 - "engine.spec.ts"
Cohesion: 0.13
Nodes (7): OWNED, codes, phone(), tag, BASE, KEEPER, ROOMS

### Community 40 - "engine/sections.ts"
Cohesion: 0.17
Nodes (20): manifest(), bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), CounterMode, DEFAULT_MODES (+12 more)

### Community 41 - "[locale]/layout.tsx"
Cohesion: 0.10
Nodes (23): GET(), revalidate, GET(), revalidate, generateMetadata(), SiteLayout(), viewport, isLocale() (+15 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (20): DieCard(), closeIcon, useFold(), apps_web_src_modules_menu_components_popups_module, Tray(), addToTray(), clearTray(), empty (+12 more)

### Community 43 - "journal/[slug]/page.tsx"
Cohesion: 0.13
Nodes (19): ArticlePage(), authorLd(), revalidate, mediaAbsoluteUrl(), formatDate(), apps_web_src_modules_content_components_article_module, Embed(), parseEmbed() (+11 more)

### Community 44 - "home/data.ts"
Cohesion: 0.06
Nodes (71): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+63 more)

### Community 45 - "counter/actions.ts"
Cohesion: 0.06
Nodes (54): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+46 more)

### Community 46 - "TasksRoom.tsx"
Cohesion: 0.10
Nodes (26): Body(), ForYou(), mark(), apps_web_src_modules_counter_components_foryou_module, Avatar(), createNoteAction(), fresh(), mark() (+18 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.11
Nodes (21): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), day, Detail(), EraseButton() (+13 more)

### Community 48 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 50 - "requireStaff"
Cohesion: 0.08
Nodes (37): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+29 more)

### Community 51 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (22): deviceOf(), dynamic, POST(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, guestNameSchema (+14 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+9 more)

### Community 54 - "ItemCard.tsx"
Cohesion: 0.21
Nodes (15): apps_web_src_modules_menu_components_season_module, Card(), houseCardClass, seasonCardClass, SeasonDress(), SeasonFeature(), SeasonLeft(), SeasonPick (+7 more)

### Community 55 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 56 - "faNum"
Cohesion: 0.06
Nodes (46): LogoutKey(), NameEditor(), PenIcon(), faNum(), Sheet(), Toast, useDialog(), useToast() (+38 more)

### Community 57 - "SurveyRunner.tsx"
Cohesion: 0.15
Nodes (18): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSource(), apps_web_src_modules_surveys_components_survey_module, Answers, Question() (+10 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.14
Nodes (26): «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), DailyStats (nightly rollup of raw events) (+18 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.15
Nodes (6): apps_web_src_app_payload_admin_importmap, apps_web_src_app_payload_admin_importmap_importmap, Args, Args, apps_web_src_app_payload_custom, Args

### Community 63 - "keys.ts"
Cohesion: 0.10
Nodes (22): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), SECURE_COOKIES, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper() (+14 more)

### Community 64 - "Voices.ts"
Cohesion: 0.16
Nodes (12): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+4 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "docker-compose.yml (local infra)"
Cohesion: 0.29
Nodes (7): CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), S3-compatible object storage for images/audio (access-checked voice file route), Branch workflow (feat/fix/docs <area>-<topic>, PR to main, merge main daily)

### Community 67 - "Surveys.ts"
Cohesion: 0.11
Nodes (18): formatSlug(), slugField(), readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock (+10 more)

### Community 68 - "engine/server.ts"
Cohesion: 0.19
Nodes (18): currentSessionId(), device(), engineConfigured(), loadEngine(), log(), OWNER(), readStoredModes(), same() (+10 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.07
Nodes (34): metadata, apps_web_src_app_site_locale_voices_record_record_module, uploadWithProgress(), Cassette(), apps_web_src_modules_voices_components_cassette_module, apps_web_src_modules_voices_components_desk_module, coil(), CORD_IN (+26 more)

### Community 71 - "Architecture doc"
Cohesion: 0.18
Nodes (14): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants) (+6 more)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.32
Nodes (11): saveSignboardAction(), Signboard, apps_web_src_modules_counter_rooms_settings_signboard_module, fa(), SignboardRoom(), save(), weekLines(), Day (+3 more)

### Community 75 - "update.sh"
Cohesion: 0.33
Nodes (7): main(), setup.sh script, deploy(), main(), retry(), update.sh script, warm()

### Community 76 - "revalidate.ts"
Cohesion: 0.15
Nodes (16): dynamic, GET(), href(), guardFields(), bumpLive(), g, KEY, LiveState (+8 more)

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.18
Nodes (6): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 81 - "payload.config.ts"
Cohesion: 0.08
Nodes (24): Item, MEALS, AnalyticsEvents, Authors, group, JournalCategories, Tags, closed (+16 more)

### Community 82 - "MyCard.tsx"
Cohesion: 0.08
Nodes (29): apps_web_src_modules_members_components_card_module, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS (+21 more)

### Community 83 - "counter/layout.tsx"
Cohesion: 0.08
Nodes (25): CounterLayout(), metadata, viewport, dynamic, LoginPage(), metadata, safeNext(), dynamic (+17 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 91 - "track"
Cohesion: 0.07
Nodes (30): metadata, useSitePath(), AnalyticsTracker(), flush(), optedOut(), queue, sessionId(), setSource() (+22 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.14
Nodes (4): apps_web_src_modules_engine_components_repair_module, SectionGate(), SECTION_BY_ID, guestMode()

### Community 94 - "helpers.ts"
Cohesion: 0.21
Nodes (4): pages, adminApi(), isOn(), setSeason()

### Community 95 - "route.tsx"
Cohesion: 0.19
Nodes (15): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+7 more)

### Community 96 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (37): faMoney(), deleteCategoryAction(), deleteItemAction(), deleteShelfAction(), Desk, DeskCategory, DeskItem, DeskShelf (+29 more)

### Community 97 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 99 - "holds"
Cohesion: 0.15
Nodes (18): allow(), allowField(), holdsWorking(), isStaff(), MEDIA_KEYS, nobody(), publishedOrStaff(), staffField() (+10 more)

### Community 100 - "PricesRoom.tsx"
Cohesion: 0.15
Nodes (18): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, apps_web_src_modules_counter_rooms_prices_ledger_module, Bulk (+10 more)

### Community 102 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.18
Nodes (11): Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), Path B: invite only where it pays off, /me «کارت من» page, member-sessions (abi_member cookie, 180 days), members collection (phoneKey HMAC, phoneSealed AES-GCM), otp-requests (2 min expiry, 5 tries, rate limits), Privacy and consent (masked phone, audit-log, account delete) (+3 more)

### Community 103 - "engine/page.tsx"
Cohesion: 0.17
Nodes (16): dynamic, EnginePage(), metadata, apps_web_src_modules_engine_components_watch_module, fa(), Grade, WatchDeck(), when (+8 more)

### Community 104 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.15
Nodes (13): First-party analytics (no cookies, GPC/DNT respected, retention purge), Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), میز کار منو (menu workbench: category stamps, item cards, guest preview), جعبه‌ی صفحه‌ها (gramophone record crate room) (+5 more)

### Community 106 - "pre-commit"
Cohesion: 0.50
Nodes (3): pre-commit script, GRAPHIFY_MAX_WORKERS, PYTHONHASHSEED

### Community 108 - "off-menu-to-menu.ts"
Cohesion: 0.60
Nodes (3): OFF_MENU, ctx(), main()

### Community 112 - "Shell.tsx"
Cohesion: 0.12
Nodes (30): dynamic, MePage(), metadata, badgesAction(), BadgeContext, Badges, FrameGate(), useBadges() (+22 more)

### Community 114 - "import-music.ts"
Cohesion: 0.39
Nodes (6): ctx(), dirname, run(), sleeveImage(), MUSIC, ref_fs

### Community 115 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 117 - "src/constants.ts"
Cohesion: 0.12
Nodes (26): getNotebook(), NoteSurvey, toDraft(), Bar(), fa(), MOOD_FA, SurveyResults(), aggregateSurvey() (+18 more)

### Community 130 - "notes.ts"
Cohesion: 0.12
Nodes (23): dynamic, metadata, TasksPage(), dynamic, metadata, TodayRoom(), tehranDate(), tehranDayLine() (+15 more)

### Community 132 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), Haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 139 - "next.config.ts"
Cohesion: 0.13
Nodes (12): PR template (pull_request_template.md), csp, dirname, httpsSite, nextConfig, securityHeaders, Phones first (44px controls, Safari/WebKit in tests), QrCodes collection (table/poster codes for analytics) (+4 more)

### Community 162 - "ref_node_crypto"
Cohesion: 0.40
Nodes (4): ref_node_crypto, ref_node_module, bytes, require

### Community 164 - "jsonld.tsx"
Cohesion: 0.16
Nodes (18): robots(), apps_web_src_app_site_locale_about_about_module, AboutPage(), revalidate, JournalPage(), MenuPage(), metadata, revalidate (+10 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **652 isolated node(s):** `name`, `version`, `private`, `type`, `description` (+647 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `notes.ts`, `Tapes.tsx`, `members/me/route.ts`, `members/server.ts`, `menu/queries.ts`, `Logbook.tsx`, `og`, `passes.ts`, `TicketBooth.tsx`, `session.ts`, `relativeUrl`, `[locale]/menu/page.tsx`, `[locale]/page.tsx`, `security.ts`, `[locale]/layout.tsx`, `journal/[slug]/page.tsx`, `home/data.ts`, `counter/actions.ts`, `TasksRoom.tsx`, `requireStaff`, `contracts/src/index.ts`, `SurveyRunner.tsx`, `engine/server.ts`, `SignboardRoom.tsx`, `counter/layout.tsx`, `route.tsx`, `MenuDesk.tsx`, `PricesRoom.tsx`, `engine/page.tsx`, `Shell.tsx`, `src/constants.ts`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `Gramophone.tsx`, `EngineRoom.tsx`, `Tapes.tsx`, `menu/queries.ts`, `og`, `passes.ts`, `TicketBooth.tsx`, `ItemSheet.tsx`, `formatPrice`, `MenuExperience.tsx`, `jsonld.tsx`, `VoiceRecorder.tsx`, `trayStore.ts`, `journal/[slug]/page.tsx`, `home/data.ts`, `ItemCard.tsx`, `SurveyRunner.tsx`, `RecordFlow.tsx`, `MyCard.tsx`, `route.tsx`, `Shell.tsx`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `notes.ts`, `Never invent café facts (prices, address, hours)`, `proxy.ts`, `docker-compose.yml (local infra)`, `getPayloadClient`, `Architecture doc`, `next.config.ts`, `faNum`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `keys.ts`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _652 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07857142857142857 - nodes in this community are weakly interconnected._
- **Should `EngineRoom.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1168091168091168 - nodes in this community are weakly interconnected._