# Graph Report - Abi Cafe  (2026-10-14)

## Corpus Check
- 436 files · ~229,807 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2676 nodes · 6663 edges · 159 communities (136 shown, 23 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a11fd3bf`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ShopWindow.tsx
- Gramophone.tsx
- EngineRoom.tsx
- Tapes.tsx
- security.ts
- members/server.ts
- getPayloadClient
- menu/queries.ts
- session.ts
- og
- dependencies
- games.ts
- TicketBooth.tsx
- counter/page.tsx
- keys.ts
- next.config.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- journal/[slug]/page.tsx
- site.ts
- HarborHero.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- qr.ts
- PasswordForm.tsx
- [locale]/menu/page.tsx
- Surveys.ts
- passes.ts
- llms.ts
- jalali.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- contracts/src/index.ts
- proxy.ts
- Hall.ts
- VoiceRecorder.tsx
- games.spec.ts
- engine/server.ts
- [locale]/page.tsx
- trayStore.ts
- jsonld.tsx
- home/data.ts
- counter/actions.ts
- holds
- MenuDesk.tsx
- seed.ts
- src/constants.ts
- Booth.tsx
- menu/constants.ts
- contracts/package.json
- compilerOptions
- toFaDigits
- devDependencies
- season.spec.ts
- soundsLike.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- CardStamp.tsx
- (payload)/layout.tsx
- import-music.ts
- Users.ts
- revalidate.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- Posts.ts
- SeasonLayer.tsx
- engine/sections.ts
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- Logbook.tsx
- update.sh
- sfx.ts
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- docker-compose.yml (local infra)
- payload.config.ts
- MyCard.tsx
- counter/layout.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- Never invent café facts (prices, address, hours)
- demo-meals.ts
- setup-password.sh
- tokens/package.json
- اتاق‌ها (staff rooms, one per door)
- track
- backup.sh
- SectionGate.tsx
- helpers.ts
- card/shape.ts
- persian.ts
- web/package.json
- MenuItems.ts
- PricesRoom.tsx
- apps_web_src_modules_counter_rooms_prices_prices_module
- Blue Card guest profile (کارت آبی)
- engine/page.tsx
- persianText.ts
- pre-commit
- off-menu-to-menu.ts
- README.md
- migrations/index.ts
- Shell.tsx
- demo-voices.ts
- [...slug]/route.ts
- Notebook.tsx
- ModerationPanel.tsx
- MenuHero.tsx
- shot.mjs
- serverErrors.ts
- notes.ts
- install-git-hooks.sh
- today/data.ts
- cdn-mode.sh
- engine-setup.sh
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
- engine.spec.ts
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

## Communities (159 total, 23 thin omitted)

### Community 0 - "ShopWindow.tsx"
Cohesion: 0.15
Nodes (16): Pick, Shelf, Window, apps_web_src_modules_counter_rooms_home_order_module, glide(), HOLDS, label(), SectionOrder() (+8 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (50): ARM, breathes(), Crate, Gramophone(), HORN, apps_web_src_modules_music_components_gramophone_module, PLATTER, reduced() (+42 more)

### Community 2 - "EngineRoom.tsx"
Cohesion: 0.20
Nodes (13): setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf(), modeOf() (+5 more)

### Community 3 - "Tapes.tsx"
Cohesion: 0.10
Nodes (42): formatDayMonth(), Browse(), Finding, apps_web_src_modules_voices_components_browse_module, RowFace(), START, apps_web_src_modules_voices_components_listen_module, apps_web_src_modules_voices_components_photo_module (+34 more)

### Community 4 - "security.ts"
Cohesion: 0.11
Nodes (36): deviceOf(), dynamic, POST(), dynamic, POST(), POST(), dynamic, POST() (+28 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (34): dynamic, POST(), DELETE(), dynamic, codeHashOf(), CodeResult, CONSENT_VERSION, currentMember() (+26 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (58): getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story (+50 more)

### Community 7 - "menu/queries.ts"
Cohesion: 0.17
Nodes (15): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), FlavorMap, DietTag, Ingredient (+7 more)

### Community 8 - "session.ts"
Cohesion: 0.07
Nodes (42): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+34 more)

### Community 9 - "og"
Cohesion: 0.14
Nodes (28): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+20 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "games.ts"
Cohesion: 0.06
Nodes (46): Invite, metadata, apps_web_src_modules_games_components_dooz_module, centre(), DoozState, DoozTable(), Player, Tag() (+38 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (26): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, at() (+18 more)

### Community 13 - "counter/page.tsx"
Cohesion: 0.13
Nodes (17): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+9 more)

### Community 14 - "keys.ts"
Cohesion: 0.10
Nodes (30): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, guardFields(), KeyBoard() (+22 more)

### Community 15 - "next.config.ts"
Cohesion: 0.14
Nodes (12): csp, dirname, httpsSite, nextConfig, securityHeaders, call(), created, photoFile (+4 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.07
Nodes (45): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+37 more)

### Community 19 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (36): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+28 more)

### Community 20 - "site.ts"
Cohesion: 0.15
Nodes (17): robots(), metadata, revalidate, VoicesPage(), apps_web_src_app_site_locale_voices_voices_module, everything(), globalChange(), lastChange() (+9 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.19
Nodes (12): apps_web_src_modules_site_components_harbor_module, Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key() (+4 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.15
Nodes (26): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+18 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.09
Nodes (40): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+32 more)

### Community 24 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 25 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 26 - "PasswordForm.tsx"
Cohesion: 0.16
Nodes (14): LoginResult, PasswordResult, apps_web_src_modules_counter_components_counter_module, Eye(), JsFlag(), LockIcon(), NewLockIcon(), NightField() (+6 more)

### Community 27 - "[locale]/menu/page.tsx"
Cohesion: 0.24
Nodes (15): asset(), Card, cardFor(), drawable(), GET(), generateMetadata(), MEAL_LABEL, MenuPage() (+7 more)

### Community 28 - "Surveys.ts"
Cohesion: 0.21
Nodes (10): formatSlug(), slugField(), normalizeFa(), toLatinDigits(), slugify(), common, options, questionBlocks (+2 more)

### Community 29 - "passes.ts"
Cohesion: 0.12
Nodes (29): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), GET() (+21 more)

### Community 30 - "llms.ts"
Cohesion: 0.20
Nodes (11): GET(), revalidate, GET(), revalidate, lexicalToPlainText(), LexNode, hoursLine(), llmsText() (+3 more)

### Community 31 - "jalali.ts"
Cohesion: 0.35
Nodes (13): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+5 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.15
Nodes (24): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Ink (+16 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (16): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), Illustration, not photography (one house style) (+8 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "contracts/src/index.ts"
Cohesion: 0.13
Nodes (16): QuestionShape, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, packages_contracts_src_index_isallowedaudiomime, memberCodeSchema, MemberProfileInput (+8 more)

### Community 36 - "proxy.ts"
Cohesion: 0.21
Nodes (12): defaultLocale, Locale, localeMeta, locales, sectionOfPath(), guestModeNow(), config, isEngineOwner() (+4 more)

### Community 37 - "Hall.ts"
Cohesion: 0.06
Nodes (32): port, server, Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay() (+24 more)

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.18
Nodes (20): formatDuration(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress() (+12 more)

### Community 39 - "games.spec.ts"
Cohesion: 0.16
Nodes (6): codes, phone(), tag, BASE, KEEPER, ROOMS

### Community 40 - "engine/server.ts"
Cohesion: 0.20
Nodes (21): lockAction(), SwitchResult, bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), Modes (+13 more)

### Community 41 - "[locale]/page.tsx"
Cohesion: 0.11
Nodes (23): apps_web_src_app_site_locale_about_about_module, AboutPage(), generateMetadata(), revalidate, apps_web_src_app_site_locale_home_module, generateMetadata(), SiteLayout(), viewport (+15 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.19
Nodes (17): DieCard(), closeIcon, useFold(), apps_web_src_modules_menu_components_popups_module, Tray(), addToTray(), clearTray(), empty (+9 more)

### Community 43 - "jsonld.tsx"
Cohesion: 0.14
Nodes (14): cafeJsonLd(), DAY_MAP, SITE_ID, Embed(), parseEmbed(), Provider, itemsInText(), mentions() (+6 more)

### Community 44 - "home/data.ts"
Cohesion: 0.19
Nodes (23): daysBetween(), JALALI_MONTHS, jalaliDayMonth(), toJalali(), getShelf(), idOf(), SeasonSheet, Row() (+15 more)

### Community 45 - "counter/actions.ts"
Cohesion: 0.15
Nodes (28): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+20 more)

### Community 46 - "holds"
Cohesion: 0.11
Nodes (25): pausedKeys(), allow(), allowField(), holdsWorking(), isStaff(), MEDIA_KEYS, publishedOrStaff(), staffField() (+17 more)

### Community 47 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (59): LogoutKey(), Showcase(), faMoney(), faNum(), Sheet(), Toast, useDialog(), deleteCategoryAction() (+51 more)

### Community 48 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 49 - "src/constants.ts"
Cohesion: 0.08
Nodes (29): getSource(), apps_web_src_modules_surveys_components_survey_module, Answers, Question(), Stage, SurveyRunner(), PublicSurvey, audit (+21 more)

### Community 50 - "Booth.tsx"
Cohesion: 0.14
Nodes (16): Booth(), decide(), dropPhoto(), saveWords(), EraseButton(), apps_web_src_modules_counter_rooms_voices_booth_module, Pile, pileOf() (+8 more)

### Community 51 - "menu/constants.ts"
Cohesion: 0.22
Nodes (10): MenuCategories, Emblem, EMBLEM_ART, EMBLEMS, HOUR_RE, INKS, MEALS, artStamps (+2 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+9 more)

### Community 54 - "toFaDigits"
Cohesion: 0.32
Nodes (12): toFaDigits(), apps_web_src_modules_menu_components_season_module, Card(), SeasonFeature(), SeasonLeft(), SeasonPick, SeasonTile(), two() (+4 more)

### Community 55 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 56 - "season.spec.ts"
Cohesion: 0.36
Nodes (7): addMonths(), monthsRange(), lastYear, MORE, now, OFF, thisMonth

### Community 57 - "soundsLike.ts"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), Haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+9 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "CardStamp.tsx"
Cohesion: 0.39
Nodes (6): apps_web_src_modules_members_components_card_module, CARD_EVENT, CardHint, readCardHint(), CardStamp(), MEMBER_HINT_COOKIE

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.15
Nodes (6): apps_web_src_app_payload_admin_importmap, apps_web_src_app_payload_admin_importmap_importmap, Args, Args, apps_web_src_app_payload_custom, Args

### Community 62 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 63 - "Users.ts"
Cohesion: 0.19
Nodes (11): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+3 more)

### Community 64 - "revalidate.ts"
Cohesion: 0.16
Nodes (11): href(), JOURNAL_LISTS, revalidateSite(), MenuChoices, SLEEVE_TONES, Tracks, group, HomePage (+3 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "کار تیمی (Team workflow guide)"
Cohesion: 0.25
Nodes (11): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), کار تیمی (Team workflow guide), Branch workflow (feat/fix/docs <area>-<topic>, PR to main, merge main daily), Regenerate, never hand-merge generated files (payload-types.ts, importMap.js, graph.json) (+3 more)

### Community 67 - "Posts.ts"
Cohesion: 0.20
Nodes (10): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+2 more)

### Community 68 - "SeasonLayer.tsx"
Cohesion: 0.29
Nodes (5): apps_web_src_modules_menu_components_seasonlayer_module, SeasonLayer(), SeasonMini(), SeasonPiece, SEASON_LAYERS

### Community 69 - "engine/sections.ts"
Cohesion: 0.16
Nodes (15): manifest(), COUNTER_MODES, CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode, MODE_LABEL, SECTION_BY_ID (+7 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (25): metadata, apps_web_src_app_site_locale_voices_record_record_module, Cassette(), apps_web_src_modules_voices_components_cassette_module, apps_web_src_modules_voices_components_desk_module, coil(), CORD_IN, DeskState (+17 more)

### Community 71 - "Architecture doc"
Cohesion: 0.19
Nodes (13): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants) (+5 more)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.20
Nodes (9): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+1 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.32
Nodes (11): saveSignboardAction(), Signboard, apps_web_src_modules_counter_rooms_settings_signboard_module, fa(), SignboardRoom(), save(), weekLines(), Day (+3 more)

### Community 74 - "Logbook.tsx"
Cohesion: 0.24
Nodes (11): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), apps_web_src_modules_counter_rooms_reports_logbook_module, smooth() (+3 more)

### Community 75 - "update.sh"
Cohesion: 0.33
Nodes (7): main(), setup.sh script, deploy(), main(), retry(), update.sh script, warm()

### Community 76 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.18
Nodes (6): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "docker-compose.yml (local infra)"
Cohesion: 0.33
Nodes (6): Secrets and per-developer local data rules, docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), S3-compatible object storage for images/audio (access-checked voice file route), Local setup on a new machine (npm install, docker compose, .env, seed, dev)

### Community 81 - "payload.config.ts"
Cohesion: 0.09
Nodes (23): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+15 more)

### Community 82 - "MyCard.tsx"
Cohesion: 0.06
Nodes (40): dynamic, MISSES, POST(), dynamic, MePage(), metadata, announceCard(), CardFace() (+32 more)

### Community 83 - "counter/layout.tsx"
Cohesion: 0.06
Nodes (38): CounterLayout(), metadata, viewport, dynamic, displayFa, displayLatin, fontVariables, serifFa (+30 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "Never invent café facts (prices, address, hours)"
Cohesion: 0.50
Nodes (4): Never invent café facts (prices, address, hours), SiteSettings hoursExceptions (closures, special hours), Nothing fabricated is published, سر در (café settings room: hours on brass plate, address, map)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.21
Nodes (13): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement) (+5 more)

### Community 91 - "track"
Cohesion: 0.11
Nodes (21): metadata, useSitePath(), AnalyticsTracker(), flush(), optedOut(), queue, sessionId(), setSource() (+13 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.15
Nodes (3): apps_web_src_modules_engine_components_repair_module, SectionGate(), guestMode()

### Community 94 - "helpers.ts"
Cohesion: 0.21
Nodes (4): pages, adminApi(), isOn(), setSeason()

### Community 95 - "card/shape.ts"
Cohesion: 0.29
Nodes (9): Words(), dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin() (+1 more)

### Community 96 - "persian.ts"
Cohesion: 0.14
Nodes (11): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, CupDiagram(), ING, Steam() (+3 more)

### Community 97 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 99 - "MenuItems.ts"
Cohesion: 0.20
Nodes (8): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), DIET_TAGS, INGREDIENTS, ITEM_STATUS

### Community 100 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (34): getPriceBook(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing() (+26 more)

### Community 102 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.18
Nodes (11): Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), Path B: invite only where it pays off, /me «کارت من» page, member-sessions (abi_member cookie, 180 days), members collection (phoneKey HMAC, phoneSealed AES-GCM), otp-requests (2 min expiry, 5 tries, rate limits), Privacy and consent (masked phone, audit-log, account delete) (+3 more)

### Community 103 - "engine/page.tsx"
Cohesion: 0.11
Nodes (26): dynamic, EnginePage(), metadata, unlockAction(), apps_web_src_modules_engine_components_engine_module, EngineDoor(), apps_web_src_modules_engine_components_watch_module, fa() (+18 more)

### Community 104 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 106 - "pre-commit"
Cohesion: 0.50
Nodes (3): pre-commit script, GRAPHIFY_MAX_WORKERS, PYTHONHASHSEED

### Community 108 - "off-menu-to-menu.ts"
Cohesion: 0.60
Nodes (3): OFF_MENU, ctx(), main()

### Community 110 - "README.md"
Cohesion: 0.22
Nodes (8): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), QrCodes collection (table/poster codes for analytics), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), دفتر نظرها (surveys room: results, QR, Excel export), QR card generator (npm run qr), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 112 - "Shell.tsx"
Cohesion: 0.09
Nodes (38): dynamic, LoginPage(), metadata, safeNext(), dynamic, MePage(), metadata, badgesAction() (+30 more)

### Community 114 - "demo-voices.ts"
Cohesion: 0.32
Nodes (7): Demo, DEMOS, dirname, hum(), ref(), run(), ref_fs

### Community 115 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 117 - "Notebook.tsx"
Cohesion: 0.06
Nodes (46): dynamic, metadata, SITE, SurveysRoom(), metadata, revalidate, SurveysPage(), generateMetadata() (+38 more)

### Community 122 - "MenuHero.tsx"
Cohesion: 0.25
Nodes (7): Daypart, LAYERS, MenuHero(), apps_web_src_modules_menu_components_menuhero_module, TABLE_CUP, ChalkNote(), apps_web_src_modules_site_components_chalknote_module

### Community 130 - "notes.ts"
Cohesion: 0.09
Nodes (33): tehranDate(), Body(), apps_web_src_modules_counter_components_foryou_module, Avatar(), createNoteAction(), fresh(), mark(), markNoteAction() (+25 more)

### Community 132 - "today/data.ts"
Cohesion: 0.21
Nodes (10): dynamic, metadata, TodayRoom(), tehranDayLine(), Board, BoardCategory, BoardItem, BoardShelf (+2 more)

### Community 162 - "engine.spec.ts"
Cohesion: 0.18
Nodes (8): base32(), totpAt(), RFC-6238, OWNED, ref_node_crypto, ref_node_module, bytes, require

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **643 isolated node(s):** `name`, `version`, `private`, `type`, `description` (+638 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `notes.ts`, `Tapes.tsx`, `security.ts`, `today/data.ts`, `members/server.ts`, `menu/queries.ts`, `session.ts`, `og`, `TicketBooth.tsx`, `keys.ts`, `WritingDesk.tsx`, `journal/[slug]/page.tsx`, `site.ts`, `[locale]/menu/page.tsx`, `passes.ts`, `llms.ts`, `engine/server.ts`, `[locale]/page.tsx`, `jsonld.tsx`, `home/data.ts`, `counter/actions.ts`, `MenuDesk.tsx`, `Booth.tsx`, `SignboardRoom.tsx`, `PricesRoom.tsx`, `engine/page.tsx`, `Shell.tsx`, `Notebook.tsx`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `Gramophone.tsx`, `Tapes.tsx`, `menu/queries.ts`, `og`, `games.ts`, `TicketBooth.tsx`, `journal/[slug]/page.tsx`, `ItemCard.tsx`, `[locale]/menu/page.tsx`, `Surveys.ts`, `MenuExperience.tsx`, `VoiceRecorder.tsx`, `[locale]/page.tsx`, `trayStore.ts`, `home/data.ts`, `src/constants.ts`, `RecordFlow.tsx`, `MyCard.tsx`, `counter/layout.tsx`, `persian.ts`, `engine/page.tsx`, `Shell.tsx`, `Notebook.tsx`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Why does `Blue Card guest profile (کارت آبی)` connect `Blue Card guest profile (کارت آبی)` to `20261007_004153_v14_menu_choices.ts`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _643 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07644110275689223 - nodes in this community are weakly interconnected._
- **Should `Tapes.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1027450980392157 - nodes in this community are weakly interconnected._