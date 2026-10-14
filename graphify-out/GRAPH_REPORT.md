# Graph Report - abi-voices-wt  (2026-10-14)

## Corpus Check
- 437 files · ~230,965 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2693 nodes · 6704 edges · 164 communities (143 shown, 21 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5ecf09a7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- games.ts
- Gramophone.tsx
- engine/sections.ts
- Tapes.tsx
- voices/route.ts
- members/server.ts
- getPayloadClient
- menu/queries.ts
- Logbook.tsx
- toFaDigits
- dependencies
- HallView.tsx
- TicketBooth.tsx
- counter/page.tsx
- session.ts
- import-music.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- payload.ts
- menu/constants.ts
- HarborHero.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- qr.ts
- useToast
- SiteFooter.tsx
- Surveys.ts
- passes.ts
- llms.ts
- security.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- ShopWindow.tsx
- state.ts
- Hall.ts
- VoiceRecorder.tsx
- engine.spec.ts
- boot.ts
- [locale]/layout.tsx
- trayStore.ts
- journal/[slug]/page.tsx
- home/data.ts
- counter/actions.ts
- tasks/actions.ts
- Booth.tsx
- seed.ts
- Dooz
- requireStaff
- contracts/src/index.ts
- contracts/package.json
- compilerOptions
- SeasonFeature.tsx
- devDependencies
- Crate.tsx
- surveys/queries.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- ItemSheet.tsx
- (payload)/layout.tsx
- games/actions.ts
- holds
- Voices.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- Posts.ts
- engine/server.ts
- useHall.ts
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- persian.ts
- update.sh
- MenuItems.ts
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- Hall
- payload.config.ts
- MyCard.tsx
- counter/layout.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- jalali.ts
- Notebook.tsx
- setup-password.sh
- tokens/package.json
- SeasonLayer.tsx
- track
- backup.sh
- SectionGate.tsx
- helpers.ts
- route.tsx
- MenuDesk.tsx
- web/package.json
- sfx.ts
- access.ts
- PricesRoom.tsx
- apps_web_src_modules_counter_rooms_prices_prices_module
- Blue Card guest profile (کارت آبی)
- engine/page.tsx
- persianText.ts
- اتاق‌ها (staff rooms, one per door)
- pre-commit
- Morning daily job (archive board, expire sold-out, roll up stats)
- off-menu-to-menu.ts
- flow.test.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- migrations/index.ts
- Shell.tsx
- members collection (phoneKey HMAC, phoneSealed AES-GCM)
- demo-voices.ts
- [...slug]/route.ts
- src/constants.ts
- ModerationPanel.tsx
- MenuHero.tsx
- shot.mjs
- serverErrors.ts
- notes.ts
- install-git-hooks.sh
- TodayBoard.tsx
- cdn-mode.sh
- engine-setup.sh
- @abi/tokens
- next.config.ts
- @abi/contracts
- @colyseus/sdk
- cross-env
- @payloadcms/db-postgres
- @payloadcms/richtext-lexical
- @payloadcms/storage-s3
- @payloadcms/ui
- react
- zod
- engine.test.ts
- [locale]/menu/page.tsx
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
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md

## Import Cycles
- None detected.

## Communities (164 total, 21 thin omitted)

### Community 0 - "games.ts"
Cohesion: 0.12
Nodes (17): metadata, apps_web_src_modules_games_components_games_module, claim(), Door(), go(), ERRORS, GamesApp(), GuestPass (+9 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.05
Nodes (62): useSitePath(), AnalyticsTracker(), setSource(), ARM, breathes(), Crate, Gramophone(), HORN (+54 more)

### Community 2 - "engine/sections.ts"
Cohesion: 0.12
Nodes (24): manifest(), lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT (+16 more)

### Community 3 - "Tapes.tsx"
Cohesion: 0.10
Nodes (45): formatDayMonth(), formatDuration(), Browse(), Finding, apps_web_src_modules_voices_components_browse_module, RowFace(), START, apps_web_src_modules_voices_components_listen_module (+37 more)

### Community 4 - "voices/route.ts"
Cohesion: 0.14
Nodes (37): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), DELETE() (+29 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (41): dynamic, MePage(), metadata, codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf() (+33 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (58): generateStaticParams(), getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction() (+50 more)

### Community 7 - "menu/queries.ts"
Cohesion: 0.16
Nodes (16): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), FlavorMap, DietTag, Ingredient (+8 more)

### Community 8 - "Logbook.tsx"
Cohesion: 0.27
Nodes (10): dayLabel(), DEVICE, fa(), faD(), Logbook(), apps_web_src_modules_counter_rooms_reports_logbook_module, smooth(), VERDICT (+2 more)

### Community 9 - "toFaDigits"
Cohesion: 0.14
Nodes (26): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+18 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, @aws-sdk/client-s3, dotenv, graphql, next, payload, @payloadcms/next, @payloadcms/plugin-seo (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.13
Nodes (18): apps_web_src_modules_games_components_dooz_module, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+10 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (16): LogoutKey(), at(), Batch, clock, dayKey, PrintStrip(), Showcase(), showCode() (+8 more)

### Community 13 - "counter/page.tsx"
Cohesion: 0.13
Nodes (18): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+10 more)

### Community 14 - "session.ts"
Cohesion: 0.13
Nodes (24): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, guardFields(), PersonVM (+16 more)

### Community 15 - "import-music.ts"
Cohesion: 0.19
Nodes (11): ctx(), dirname, run(), sleeveImage(), MUSIC, call(), created, photoFile (+3 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (32): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+24 more)

### Community 19 - "payload.ts"
Cohesion: 0.13
Nodes (23): asMedia(), MediaLike, ORIGIN, relativeUrl(), getStoryBody(), getWritingDesk(), idOf(), Sheet (+15 more)

### Community 20 - "menu/constants.ts"
Cohesion: 0.22
Nodes (10): MenuCategories, Emblem, EMBLEM_ART, EMBLEMS, HOUR_RE, INKS, MEALS, artStamps (+2 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.19
Nodes (12): apps_web_src_modules_site_components_harbor_module, Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key() (+4 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.20
Nodes (21): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+13 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.09
Nodes (40): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+32 more)

### Community 24 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 25 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 26 - "useToast"
Cohesion: 0.15
Nodes (18): LoginResult, PasswordResult, setNameAction(), apps_web_src_modules_counter_components_counter_module, Eye(), JsFlag(), NameEditor(), PenIcon() (+10 more)

### Community 27 - "SiteFooter.tsx"
Cohesion: 0.15
Nodes (18): apps_web_src_modules_site_components_footer_module, clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant() (+10 more)

### Community 28 - "Surveys.ts"
Cohesion: 0.21
Nodes (10): formatSlug(), slugField(), normalizeFa(), toLatinDigits(), slugify(), common, options, questionBlocks (+2 more)

### Community 29 - "passes.ts"
Cohesion: 0.14
Nodes (19): dynamic, GET(), dynamic, GamesPage(), metadata, SECURE_COOKIES, Claim, claimPass() (+11 more)

### Community 30 - "llms.ts"
Cohesion: 0.15
Nodes (19): GET(), revalidate, GET(), revalidate, MenuPage(), everything(), globalChange(), lastChange() (+11 more)

### Community 31 - "security.ts"
Cohesion: 0.13
Nodes (17): dynamic, POST(), dynamic, dynamic, GET(), PURPOSES, AudioContainer, b64() (+9 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.15
Nodes (24): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Ink (+16 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.15
Nodes (19): CLAUDE.md (project instructions for Claude), Secrets and per-developer local data rules, docker-compose.yml (local infra), SeaweedFS S3 gateway service (:8333), S3-compatible object storage for images/audio (access-checked voice file route), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist) (+11 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "ShopWindow.tsx"
Cohesion: 0.15
Nodes (16): Pick, Shelf, Window, apps_web_src_modules_counter_rooms_home_order_module, glide(), HOLDS, label(), SectionOrder() (+8 more)

### Community 36 - "state.ts"
Cohesion: 0.15
Nodes (18): defaultLocale, Locale, localeMeta, locales, CounterMode, sectionOfPath(), counterModeNow(), G (+10 more)

### Community 37 - "Hall.ts"
Cohesion: 0.16
Nodes (15): port, server, DoozPlayer, DoozState, PlayerT, Seat, Guest, GuestT (+7 more)

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.21
Nodes (18): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), apps_web_src_modules_voices_components_recorder_module (+10 more)

### Community 39 - "engine.spec.ts"
Cohesion: 0.14
Nodes (6): OWNED, codes, tag, BASE, KEEPER, ROOMS

### Community 40 - "boot.ts"
Cohesion: 0.30
Nodes (11): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), Modes, SECTIONS, loadEngine() (+3 more)

### Community 41 - "[locale]/layout.tsx"
Cohesion: 0.09
Nodes (25): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin, generateMetadata(), SiteLayout() (+17 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.19
Nodes (17): DieCard(), closeIcon, useFold(), apps_web_src_modules_menu_components_popups_module, Tray(), addToTray(), clearTray(), empty (+9 more)

### Community 43 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (31): ArticlePage(), authorLd(), generateMetadata(), revalidate, mediaAbsoluteUrl(), formatDate(), apps_web_src_modules_content_components_article_module, Embed() (+23 more)

### Community 44 - "home/data.ts"
Cohesion: 0.12
Nodes (36): addMonths(), daysBetween(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), monthsRange(), toJalali(), tehranDate() (+28 more)

### Community 45 - "counter/actions.ts"
Cohesion: 0.11
Nodes (37): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+29 more)

### Community 46 - "tasks/actions.ts"
Cohesion: 0.16
Nodes (16): Body(), ForYou(), mark(), apps_web_src_modules_counter_components_foryou_module, mark(), markNoteAction(), NoteInput, seenNotesAction() (+8 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.08
Nodes (29): Booth(), decide(), dropPhoto(), saveWords(), EraseButton(), apps_web_src_modules_counter_rooms_voices_booth_module, Pile, pileOf() (+21 more)

### Community 48 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 49 - "Dooz"
Cohesion: 0.21
Nodes (6): Dooz, canPlay(), isFull(), LINES, Mark, winningLine()

### Community 50 - "requireStaff"
Cohesion: 0.06
Nodes (45): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+37 more)

### Community 51 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (24): deviceOf(), dynamic, POST(), ANALYTICS_EVENTS, VOICE_MOODS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema (+16 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+9 more)

### Community 54 - "SeasonFeature.tsx"
Cohesion: 0.20
Nodes (13): apps_web_src_modules_menu_components_season_module, Card(), houseCardClass, seasonCardClass, SeasonDress(), SeasonLeft(), SeasonPick, SeasonRibbon() (+5 more)

### Community 55 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 56 - "Crate.tsx"
Cohesion: 0.17
Nodes (13): AddSheet(), Crate(), move(), apps_web_src_modules_counter_rooms_music_crate_module, toneOf(), TONES, Turntable(), useDeck() (+5 more)

### Community 57 - "surveys/queries.ts"
Cohesion: 0.20
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+9 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "ItemSheet.tsx"
Cohesion: 0.25
Nodes (7): apps_web_src_modules_menu_components_choicepop_module, CupDiagram(), ING, Steam(), TasteMeter(), TAG_LABEL, apps_web_src_modules_menu_components_menu_module

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.15
Nodes (6): apps_web_src_app_payload_admin_importmap, apps_web_src_app_payload_admin_importmap_importmap, Args, Args, apps_web_src_app_payload_custom, Args

### Community 62 - "games/actions.ts"
Cohesion: 0.27
Nodes (13): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, joinBase() (+5 more)

### Community 63 - "holds"
Cohesion: 0.12
Nodes (21): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+13 more)

### Community 64 - "Voices.ts"
Cohesion: 0.13
Nodes (15): href(), JOURNAL_LISTS, revalidateSite(), MenuChoices, SLEEVE_TONES, Tracks, audit, dropPhoto() (+7 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (16): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod) (+8 more)

### Community 67 - "Posts.ts"
Cohesion: 0.15
Nodes (13): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+5 more)

### Community 68 - "engine/server.ts"
Cohesion: 0.33
Nodes (13): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+5 more)

### Community 69 - "useHall.ts"
Cohesion: 0.20
Nodes (12): Invite, Closed, Invite, Line, Outgoing, Table, toList(), useHall() (+4 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (24): metadata, apps_web_src_app_site_locale_voices_record_record_module, Cassette(), apps_web_src_modules_voices_components_cassette_module, apps_web_src_modules_voices_components_desk_module, coil(), CORD_IN, DeskState (+16 more)

### Community 71 - "Architecture doc"
Cohesion: 0.20
Nodes (12): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+4 more)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.32
Nodes (11): saveSignboardAction(), Signboard, apps_web_src_modules_counter_rooms_settings_signboard_module, fa(), SignboardRoom(), save(), weekLines(), Day (+3 more)

### Community 74 - "persian.ts"
Cohesion: 0.12
Nodes (13): apps_web_src_app_site_locale_home_module, generateMetadata(), revalidate, ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday (+5 more)

### Community 75 - "update.sh"
Cohesion: 0.33
Nodes (7): main(), setup.sh script, deploy(), main(), retry(), update.sh script, warm()

### Community 76 - "MenuItems.ts"
Cohesion: 0.20
Nodes (8): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), DIET_TAGS, INGREDIENTS, ITEM_STATUS

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.18
Nodes (6): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "Hall"
Cohesion: 0.27
Nodes (3): clear(), Hall, isReadyGame()

### Community 81 - "payload.config.ts"
Cohesion: 0.09
Nodes (22): Item, MEALS, AnalyticsEvents, Authors, group, JournalCategories, Tags, closed (+14 more)

### Community 82 - "MyCard.tsx"
Cohesion: 0.08
Nodes (28): apps_web_src_modules_members_components_card_module, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS (+20 more)

### Community 83 - "counter/layout.tsx"
Cohesion: 0.12
Nodes (13): CounterLayout(), metadata, viewport, dynamic, LoginPage(), metadata, safeNext(), dynamic (+5 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "jalali.ts"
Cohesion: 0.38
Nodes (12): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+4 more)

### Community 86 - "Notebook.tsx"
Cohesion: 0.27
Nodes (9): blankQ(), Builder(), dayOf(), apps_web_src_modules_counter_rooms_surveys_notebook_module, Notebook(), setStatus(), pct(), STATUS (+1 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SeasonLayer.tsx"
Cohesion: 0.29
Nodes (5): apps_web_src_modules_menu_components_seasonlayer_module, SeasonLayer(), SeasonMini(), SeasonPiece, SEASON_LAYERS

### Community 91 - "track"
Cohesion: 0.10
Nodes (22): metadata, flush(), getSource(), optedOut(), queue, sessionId(), track(), ErrorWatch() (+14 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.13
Nodes (5): apps_web_src_modules_engine_components_repair_module, SectionGate(), SECTION_BY_ID, ensureEngine(), guestMode()

### Community 94 - "helpers.ts"
Cohesion: 0.23
Nodes (4): pages, adminApi(), isOn(), setSeason()

### Community 95 - "route.tsx"
Cohesion: 0.16
Nodes (15): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+7 more)

### Community 96 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (39): faMoney(), faNum(), Sheet(), Toast, Desk, DeskCategory, DeskItem, DeskShelf (+31 more)

### Community 97 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 98 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 99 - "access.ts"
Cohesion: 0.12
Nodes (20): pausedKeys(), GamePasses, allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField() (+12 more)

### Community 100 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (33): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), apps_web_src_modules_counter_rooms_prices_ledger_module (+25 more)

### Community 102 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.25
Nodes (8): Blue Card guest profile (کارت آبی), Path B: invite only where it pays off, /me «کارت من» page, member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.14
Nodes (17): dynamic, EnginePage(), metadata, unlockAction(), apps_web_src_modules_engine_components_engine_module, EngineDoor(), apps_web_src_modules_engine_components_watch_module, fa() (+9 more)

### Community 104 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.14
Nodes (14): Never invent café facts (prices, address, hours), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), Nothing fabricated is published, QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export) (+6 more)

### Community 106 - "pre-commit"
Cohesion: 0.50
Nodes (3): pre-commit script, GRAPHIFY_MAX_WORKERS, PYTHONHASHSEED

### Community 107 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 108 - "off-menu-to-menu.ts"
Cohesion: 0.60
Nodes (3): OFF_MENU, ctx(), main()

### Community 109 - "flow.test.ts"
Cohesion: 0.38
Nodes (4): token(), until(), wait(), signGuestToken()

### Community 110 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 112 - "Shell.tsx"
Cohesion: 0.13
Nodes (25): dynamic, MePage(), metadata, badgesAction(), BadgeContext, Badges, FrameGate(), useBadges() (+17 more)

### Community 113 - "members collection (phoneKey HMAC, phoneSealed AES-GCM)"
Cohesion: 0.67
Nodes (3): Guests room (guests key, wooden card catalogue), members collection (phoneKey HMAC, phoneSealed AES-GCM), Privacy and consent (masked phone, audit-log, account delete)

### Community 114 - "demo-voices.ts"
Cohesion: 0.32
Nodes (7): Demo, DEMOS, dirname, hum(), ref(), run(), ref_fs

### Community 115 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 117 - "src/constants.ts"
Cohesion: 0.10
Nodes (29): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), Bar(), fa(), MOOD_FA (+21 more)

### Community 122 - "MenuHero.tsx"
Cohesion: 0.25
Nodes (7): Daypart, LAYERS, MenuHero(), apps_web_src_modules_menu_components_menuhero_module, TABLE_CUP, ChalkNote(), apps_web_src_modules_site_components_chalknote_module

### Community 130 - "notes.ts"
Cohesion: 0.14
Nodes (18): dynamic, metadata, TasksPage(), Avatar(), apps_web_src_modules_counter_rooms_tasks_tasks_module, Kind, ForMeItem, getTasksBoard() (+10 more)

### Community 132 - "TodayBoard.tsx"
Cohesion: 0.09
Nodes (28): searchKey(), FA, faWord(), Haystack, latinWord(), matchScore(), skeletons(), Board (+20 more)

### Community 139 - "next.config.ts"
Cohesion: 0.29
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 162 - "engine.test.ts"
Cohesion: 0.20
Nodes (9): DEFAULT_MODES, base32(), totpAt(), RFC-6238, RFC-6238, ref_node_crypto, ref_node_module, bytes (+1 more)

### Community 164 - "[locale]/menu/page.tsx"
Cohesion: 0.13
Nodes (25): robots(), apps_web_src_app_site_locale_about_about_module, AboutPage(), generateMetadata(), revalidate, generateMetadata(), MEAL_LABEL, revalidate (+17 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **648 isolated node(s):** `name`, `version`, `private`, `type`, `description` (+643 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `notes.ts`, `Tapes.tsx`, `voices/route.ts`, `TodayBoard.tsx`, `members/server.ts`, `menu/queries.ts`, `toFaDigits`, `counter/page.tsx`, `session.ts`, `WritingDesk.tsx`, `payload.ts`, `useToast`, `passes.ts`, `llms.ts`, `security.ts`, `[locale]/menu/page.tsx`, `boot.ts`, `[locale]/layout.tsx`, `journal/[slug]/page.tsx`, `home/data.ts`, `counter/actions.ts`, `tasks/actions.ts`, `requireStaff`, `contracts/src/index.ts`, `Crate.tsx`, `surveys/queries.ts`, `games/actions.ts`, `engine/server.ts`, `SignboardRoom.tsx`, `counter/layout.tsx`, `PricesRoom.tsx`, `engine/page.tsx`, `Shell.tsx`, `src/constants.ts`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `games.ts`, `Gramophone.tsx`, `Tapes.tsx`, `menu/queries.ts`, `TicketBooth.tsx`, `counter/page.tsx`, `session.ts`, `ItemCard.tsx`, `SiteFooter.tsx`, `Surveys.ts`, `MenuExperience.tsx`, `VoiceRecorder.tsx`, `trayStore.ts`, `journal/[slug]/page.tsx`, `home/data.ts`, `SeasonFeature.tsx`, `surveys/queries.ts`, `ItemSheet.tsx`, `RecordFlow.tsx`, `persian.ts`, `MyCard.tsx`, `track`, `route.tsx`, `engine/page.tsx`, `Shell.tsx`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Why does `SignIn()` connect `counter/layout.tsx` to `useToast`, `counter/actions.ts`?**
  _High betweenness centrality (0.019) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _648 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `games.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12121212121212122 - nodes in this community are weakly interconnected._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05331510594668489 - nodes in this community are weakly interconnected._