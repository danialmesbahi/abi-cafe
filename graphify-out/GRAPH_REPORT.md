# Graph Report - Abi Cafe  (2026-10-13)

## Corpus Check
- 435 files · ~225,930 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2658 nodes · 6621 edges · 169 communities (146 shown, 23 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `85ffe61c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- access.ts
- Gramophone.tsx
- EngineRoom.tsx
- holds
- security.ts
- members/server.ts
- getPayloadClient
- ItemSheet.tsx
- requireStaff
- og
- dependencies
- HallView.tsx
- TicketBooth.tsx
- counter/page.tsx
- keys.ts
- counter/actions.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- journal/[slug]/page.tsx
- [locale]/menu/page.tsx
- HarborHero.tsx
- ItemCard.tsx
- preview-main.mjs
- relativeUrl
- qr.ts
- PasswordForm.tsx
- MenuDesk.tsx
- [locale]/page.tsx
- passes.ts
- llms.ts
- Tapes.tsx
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- contracts/src/index.ts
- [locale]/layout.tsx
- useToast
- VoiceRecorder.tsx
- engine.spec.ts
- engine/server.ts
- counter/layout.tsx
- trayStore.ts
- members/me/route.ts
- home/data.ts
- KeyBoard.tsx
- members/collections.ts
- SeasonFeature.tsx
- seed.ts
- Voices.ts
- Booth.tsx
- games/package.json
- contracts/package.json
- compilerOptions
- route.tsx
- devDependencies
- Staff
- persian.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- Hall
- (payload)/layout.tsx
- next.config.ts
- Posts.ts
- Surveys.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- README.md
- flow.test.ts
- proxy.ts
- engine/sections.ts
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- reports/page.tsx
- update.sh
- Hall.ts
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- src/constants.ts
- payload.config.ts
- MyCard.tsx
- toFaDigits
- طرح پروفایل مهمان‌ها («کارت آبی»)
- اتاق‌ها (staff rooms, one per door)
- Dooz
- setup-password.sh
- tokens/package.json
- Morning daily job (archive board, expire sold-out, roll up stats)
- track
- backup.sh
- SectionGate.tsx
- helpers.ts
- useHall.ts
- menu/queries.ts
- web/package.json
- Users.ts
- MenuItems.ts
- TodayBoard.tsx
- jalali.ts
- Blue Card guest profile (کارت آبی)
- engine/page.tsx
- persianText.ts
- tokens/src/index.ts
- pre-commit
- demo-meals.ts
- off-menu-to-menu.ts
- Crate.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- migrations/index.ts
- Shell.tsx
- games.ts
- shot.mjs
- manifest.webmanifest/route.ts
- Notebook.tsx
- season.spec.ts
- MenuHero.tsx
- demo-voices.ts
- SeasonLayer.tsx
- serverErrors.ts
- sfx.ts
- import-music.ts
- [...slug]/route.ts
- TasksRoom.tsx
- install-git-hooks.sh
- today/data.ts
- ModerationPanel.tsx
- cdn-mode.sh
- engine-setup.sh
- Never invent café facts (prices, address, hours)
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
- موتورخانه: پنل خصوصی توسعه‌دهنده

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
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md

## Import Cycles
- None detected.

## Communities (169 total, 23 thin omitted)

### Community 0 - "access.ts"
Cohesion: 0.15
Nodes (17): pausedKeys(), allow(), allowField(), holdsWorking(), isStaff(), MEDIA_KEYS, publishedOrStaff(), staffField() (+9 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.05
Nodes (63): useSitePath(), AnalyticsTracker(), setSource(), ARM, breathes(), Crate, Gramophone(), HORN (+55 more)

### Community 2 - "EngineRoom.tsx"
Cohesion: 0.12
Nodes (23): lockAction(), setModeAction(), SwitchResult, unlockAction(), apps_web_src_modules_engine_components_engine_module, EngineDoor(), clock, COUNTER_HINT (+15 more)

### Community 3 - "holds"
Cohesion: 0.13
Nodes (21): tehranDate(), doorsFor(), fa(), CategoryDraft, CategoryDraftInput, deleteItemAction(), first(), ItemDraft (+13 more)

### Community 4 - "security.ts"
Cohesion: 0.10
Nodes (43): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+35 more)

### Community 5 - "members/server.ts"
Cohesion: 0.10
Nodes (30): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+22 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.13
Nodes (47): generateStaticParams(), getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), deleteCategoryAction(), deleteShelfAction(), saveCategoryAction() (+39 more)

### Community 7 - "ItemSheet.tsx"
Cohesion: 0.15
Nodes (15): apps_web_src_modules_menu_components_choicepop_module, CupDiagram(), ING, Steam(), TasteMeter(), TAG_LABEL, apps_web_src_modules_menu_components_menu_module, DIET_TAGS (+7 more)

### Community 8 - "requireStaff"
Cohesion: 0.08
Nodes (30): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+22 more)

### Community 9 - "og"
Cohesion: 0.17
Nodes (26): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+18 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.13
Nodes (18): apps_web_src_modules_games_components_dooz_module, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+10 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.10
Nodes (29): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, at() (+21 more)

### Community 13 - "counter/page.tsx"
Cohesion: 0.10
Nodes (25): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+17 more)

### Community 14 - "keys.ts"
Cohesion: 0.12
Nodes (26): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, PersonVM (+18 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.11
Nodes (21): dynamic, LoginPage(), metadata, safeNext(), forgetRate(), ActionResult, audit(), changePasswordAction() (+13 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.08
Nodes (44): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+36 more)

### Community 19 - "journal/[slug]/page.tsx"
Cohesion: 0.08
Nodes (32): ArticlePage(), authorLd(), generateMetadata(), revalidate, mediaAbsoluteUrl(), formatDate(), apps_web_src_modules_content_components_article_module, ArticleBar() (+24 more)

### Community 20 - "[locale]/menu/page.tsx"
Cohesion: 0.13
Nodes (15): generateMetadata(), MEAL_LABEL, revalidate, metadata, clip(), OG_IMAGE, OpenGraph, itemsInText() (+7 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.19
Nodes (12): apps_web_src_modules_site_components_harbor_module, Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key() (+4 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.20
Nodes (21): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+13 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.09
Nodes (39): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+31 more)

### Community 24 - "relativeUrl"
Cohesion: 0.17
Nodes (17): asMedia(), MediaLike, ORIGIN, relativeUrl(), getPriceBook(), PriceBook, PriceLine, PriceLog (+9 more)

### Community 25 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 26 - "PasswordForm.tsx"
Cohesion: 0.15
Nodes (17): LoginResult, PasswordResult, setNameAction(), apps_web_src_modules_counter_components_counter_module, Eye(), JsFlag(), NameEditor(), PenIcon() (+9 more)

### Community 27 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (49): faMoney(), faNum(), Sheet(), Toast, reorderCategoriesAction(), reorderItemsAction(), Desk, DeskCategory (+41 more)

### Community 28 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (19): apps_web_src_app_site_locale_home_module, generateMetadata(), HomePage(), revalidate, metadata, revalidate, SurveysPage(), generateMetadata() (+11 more)

### Community 29 - "passes.ts"
Cohesion: 0.13
Nodes (23): dynamic, POST(), dynamic, GET(), dynamic, GamesPage(), metadata, cleanFa() (+15 more)

### Community 30 - "llms.ts"
Cohesion: 0.15
Nodes (19): GET(), revalidate, GET(), revalidate, MenuPage(), everything(), globalChange(), lastChange() (+11 more)

### Community 31 - "Tapes.tsx"
Cohesion: 0.10
Nodes (42): formatDayMonth(), Browse(), Finding, apps_web_src_modules_voices_components_browse_module, RowFace(), START, apps_web_src_modules_voices_components_listen_module, apps_web_src_modules_voices_components_photo_module (+34 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.15
Nodes (24): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Ink (+16 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (19): CLAUDE.md (project instructions for Claude), graphify usage rules (query first, update after code changes), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+11 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (30): dynamic, MISSES, SignIn(), send(), verify(), phone(), Guests room (guests key, wooden card catalogue), members collection (phoneKey HMAC, phoneSealed AES-GCM) (+22 more)

### Community 36 - "[locale]/layout.tsx"
Cohesion: 0.12
Nodes (25): robots(), apps_web_src_app_site_locale_about_about_module, AboutPage(), generateMetadata(), revalidate, generateMetadata(), SiteLayout(), viewport (+17 more)

### Community 37 - "useToast"
Cohesion: 0.17
Nodes (15): Window, apps_web_src_modules_counter_rooms_home_order_module, glide(), HOLDS, label(), SectionOrder(), ShopWindow(), apps_web_src_modules_counter_rooms_home_window_module (+7 more)

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.18
Nodes (20): formatDuration(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress() (+12 more)

### Community 39 - "engine.spec.ts"
Cohesion: 0.14
Nodes (6): OWNED, codes, tag, BASE, KEEPER, ROOMS

### Community 40 - "engine/server.ts"
Cohesion: 0.15
Nodes (21): device(), engineConfigured(), loadEngine(), log(), OWNER(), readStoredModes(), same(), SESSION_MINUTES (+13 more)

### Community 41 - "counter/layout.tsx"
Cohesion: 0.13
Nodes (15): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+7 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.19
Nodes (17): DieCard(), closeIcon, useFold(), apps_web_src_modules_menu_components_popups_module, Tray(), addToTray(), clearTray(), empty (+9 more)

### Community 43 - "members/me/route.ts"
Cohesion: 0.16
Nodes (18): dynamic, POST(), DELETE(), dynamic, GET(), POST(), dynamic, MePage() (+10 more)

### Community 44 - "home/data.ts"
Cohesion: 0.18
Nodes (25): daysBetween(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), toJalali(), getShelf(), idOf(), Pick (+17 more)

### Community 45 - "KeyBoard.tsx"
Cohesion: 0.14
Nodes (24): createPersonAction(), keeper(), photoIdOf(), removePhotoAction(), resetPasswordAction(), say(), setActiveAction(), setKeysAction() (+16 more)

### Community 46 - "members/collections.ts"
Cohesion: 0.18
Nodes (9): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, VoicePhotos (+1 more)

### Community 47 - "SeasonFeature.tsx"
Cohesion: 0.18
Nodes (16): apps_web_src_modules_menu_components_season_module, Card(), houseCardClass, seasonCardClass, SeasonDress(), SeasonFeature(), SeasonLeft(), SeasonPick (+8 more)

### Community 48 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 49 - "Voices.ts"
Cohesion: 0.14
Nodes (15): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, MOOD_ORDER, MOOD_TAPE (+7 more)

### Community 50 - "Booth.tsx"
Cohesion: 0.15
Nodes (15): Booth(), decide(), dropPhoto(), saveWords(), EraseButton(), apps_web_src_modules_counter_rooms_voices_booth_module, MOOD_HEX, Pile (+7 more)

### Community 51 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+9 more)

### Community 54 - "route.tsx"
Cohesion: 0.19
Nodes (15): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+7 more)

### Community 55 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 56 - "Staff"
Cohesion: 0.38
Nodes (5): dynamic, metadata, MusicRoom(), getCrate(), Staff

### Community 57 - "persian.ts"
Cohesion: 0.13
Nodes (18): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, searchKey(), weekday, FA, faWord() (+10 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (18): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys) (+10 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "Hall"
Cohesion: 0.27
Nodes (3): clear(), Hall, isReadyGame()

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.15
Nodes (6): apps_web_src_app_payload_admin_importmap, apps_web_src_app_payload_admin_importmap_importmap, Args, Args, apps_web_src_app_payload_custom, Args

### Community 62 - "next.config.ts"
Cohesion: 0.15
Nodes (11): csp, dirname, httpsSite, nextConfig, securityHeaders, call(), created, photoFile (+3 more)

### Community 63 - "Posts.ts"
Cohesion: 0.20
Nodes (10): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+2 more)

### Community 64 - "Surveys.ts"
Cohesion: 0.14
Nodes (15): formatSlug(), slugField(), normalizeFa(), toLatinDigits(), slugify(), Picker(), MenuCategories, EMBLEMS (+7 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "README.md"
Cohesion: 0.18
Nodes (12): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+4 more)

### Community 67 - "flow.test.ts"
Cohesion: 0.24
Nodes (6): token(), until(), wait(), signGuestToken(), guestNameSchema, passClaimSchema

### Community 68 - "proxy.ts"
Cohesion: 0.21
Nodes (12): defaultLocale, Locale, localeMeta, locales, sectionOfPath(), guestModeNow(), Snapshot, config (+4 more)

### Community 69 - "engine/sections.ts"
Cohesion: 0.18
Nodes (19): manifest(), bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), CounterMode, DEFAULT_MODES (+11 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (24): metadata, apps_web_src_app_site_locale_voices_record_record_module, Cassette(), apps_web_src_modules_voices_components_cassette_module, apps_web_src_modules_voices_components_desk_module, coil(), CORD_IN, DeskState (+16 more)

### Community 71 - "Architecture doc"
Cohesion: 0.18
Nodes (13): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+5 more)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.20
Nodes (9): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+1 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.34
Nodes (10): Signboard, apps_web_src_modules_counter_rooms_settings_signboard_module, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "reports/page.tsx"
Cohesion: 0.15
Nodes (17): dynamic, metadata, ReportsRoom(), Drizzle, getLogbook(), Logbook, Row, dayLabel() (+9 more)

### Community 75 - "update.sh"
Cohesion: 0.33
Nodes (7): main(), setup.sh script, deploy(), main(), retry(), update.sh script, warm()

### Community 76 - "Hall.ts"
Cohesion: 0.16
Nodes (15): port, server, DoozPlayer, DoozState, PlayerT, Seat, Guest, GuestT (+7 more)

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.18
Nodes (6): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "src/constants.ts"
Cohesion: 0.11
Nodes (24): apps_web_src_modules_surveys_components_survey_module, Answers, Question(), Stage, PublicQuestion, PublicSurvey, aggregateSurvey(), answersOf() (+16 more)

### Community 81 - "payload.config.ts"
Cohesion: 0.11
Nodes (19): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+11 more)

### Community 82 - "MyCard.tsx"
Cohesion: 0.09
Nodes (22): apps_web_src_modules_members_components_card_module, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS (+14 more)

### Community 83 - "toFaDigits"
Cohesion: 0.14
Nodes (21): toFaDigits(), apps_web_src_modules_site_components_footer_module, clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow() (+13 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+3 more)

### Community 86 - "Dooz"
Cohesion: 0.21
Nodes (6): Dooz, canPlay(), isFull(), LINES, Mark, winningLine()

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (9): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement) (+1 more)

### Community 91 - "track"
Cohesion: 0.20
Nodes (12): metadata, flush(), getSource(), optedOut(), queue, sessionId(), track(), ErrorWatch() (+4 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.13
Nodes (5): apps_web_src_modules_engine_components_repair_module, SectionGate(), SECTION_BY_ID, ensureEngine(), guestMode()

### Community 94 - "helpers.ts"
Cohesion: 0.21
Nodes (4): pages, adminApi(), isOn(), setSeason()

### Community 95 - "useHall.ts"
Cohesion: 0.20
Nodes (12): Invite, Closed, Invite, Line, Outgoing, Table, toList(), useHall() (+4 more)

### Community 96 - "menu/queries.ts"
Cohesion: 0.20
Nodes (12): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), FlavorMap, DietTag, MenuItemVM (+4 more)

### Community 97 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 98 - "Users.ts"
Cohesion: 0.18
Nodes (12): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+4 more)

### Community 99 - "MenuItems.ts"
Cohesion: 0.14
Nodes (13): href(), guardFields(), JOURNAL_LISTS, revalidateSite(), MenuChoices, DAILY, MenuItems, ITEM_STATUS (+5 more)

### Community 100 - "TodayBoard.tsx"
Cohesion: 0.14
Nodes (13): apps_web_src_modules_counter_rooms_today_today_module, AnnounceSheet(), Entry, Group, IDEAS, NoteSheet(), Out, PinSheet() (+5 more)

### Community 101 - "jalali.ts"
Cohesion: 0.38
Nodes (12): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+4 more)

### Community 102 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.25
Nodes (8): Blue Card guest profile (کارت آبی), Path B: invite only where it pays off, /me «کارت من» page, member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.17
Nodes (16): dynamic, EnginePage(), metadata, apps_web_src_modules_engine_components_watch_module, fa(), Grade, WatchDeck(), when (+8 more)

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

### Community 109 - "Crate.tsx"
Cohesion: 0.27
Nodes (8): AddSheet(), Crate(), move(), apps_web_src_modules_counter_rooms_music_crate_module, toneOf(), TONES, Turntable(), useDeck()

### Community 110 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 112 - "Shell.tsx"
Cohesion: 0.12
Nodes (28): dynamic, MePage(), metadata, badgesAction(), BadgeContext, Badges, FrameGate(), useBadges() (+20 more)

### Community 113 - "games.ts"
Cohesion: 0.13
Nodes (16): metadata, GamePasses, apps_web_src_modules_games_components_games_module, claim(), Door(), go(), ERRORS, GamesApp() (+8 more)

### Community 117 - "Notebook.tsx"
Cohesion: 0.10
Nodes (26): dynamic, metadata, SITE, SurveysRoom(), DraftQuestion, getNotebook(), NoteSurvey, QType (+18 more)

### Community 119 - "season.spec.ts"
Cohesion: 0.31
Nodes (8): addMonths(), monthsRange(), MONTH_THEMES, lastYear, MORE, now, OFF, thisMonth

### Community 122 - "MenuHero.tsx"
Cohesion: 0.25
Nodes (7): Daypart, LAYERS, MenuHero(), apps_web_src_modules_menu_components_menuhero_module, TABLE_CUP, ChalkNote(), apps_web_src_modules_site_components_chalknote_module

### Community 123 - "demo-voices.ts"
Cohesion: 0.32
Nodes (7): Demo, DEMOS, dirname, hum(), ref(), run(), ref_fs

### Community 124 - "SeasonLayer.tsx"
Cohesion: 0.29
Nodes (5): apps_web_src_modules_menu_components_seasonlayer_module, SeasonLayer(), SeasonMini(), SeasonPiece, SEASON_LAYERS

### Community 126 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 127 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 128 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 130 - "TasksRoom.tsx"
Cohesion: 0.10
Nodes (24): Body(), ForYou(), mark(), apps_web_src_modules_counter_components_foryou_module, Avatar(), mark(), markNoteAction(), NoteInput (+16 more)

### Community 132 - "today/data.ts"
Cohesion: 0.33
Nodes (5): Board, BoardCategory, BoardItem, BoardShelf, offSeason()

### Community 137 - "Never invent café facts (prices, address, hours)"
Cohesion: 0.50
Nodes (4): Never invent café facts (prices, address, hours), SiteSettings hoursExceptions (closures, special hours), Nothing fabricated is published, سر در (café settings room: hours on brass plate, address, map)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **642 isolated node(s):** `name`, `version`, `private`, `type`, `description` (+637 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `TasksRoom.tsx`, `holds`, `security.ts`, `today/data.ts`, `members/server.ts`, `requireStaff`, `og`, `TicketBooth.tsx`, `counter/page.tsx`, `keys.ts`, `counter/actions.ts`, `WritingDesk.tsx`, `journal/[slug]/page.tsx`, `[locale]/menu/page.tsx`, `relativeUrl`, `PasswordForm.tsx`, `MenuDesk.tsx`, `[locale]/page.tsx`, `passes.ts`, `llms.ts`, `Tapes.tsx`, `[locale]/layout.tsx`, `engine/server.ts`, `members/me/route.ts`, `home/data.ts`, `KeyBoard.tsx`, `route.tsx`, `Staff`, `SignboardRoom.tsx`, `reports/page.tsx`, `menu/queries.ts`, `engine/page.tsx`, `Shell.tsx`, `Notebook.tsx`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `Gramophone.tsx`, `EngineRoom.tsx`, `holds`, `ItemSheet.tsx`, `og`, `TicketBooth.tsx`, `keys.ts`, `journal/[slug]/page.tsx`, `ItemCard.tsx`, `[locale]/page.tsx`, `Tapes.tsx`, `MenuExperience.tsx`, `contracts/src/index.ts`, `VoiceRecorder.tsx`, `trayStore.ts`, `home/data.ts`, `SeasonFeature.tsx`, `route.tsx`, `persian.ts`, `Surveys.ts`, `RecordFlow.tsx`, `src/constants.ts`, `MyCard.tsx`, `track`, `menu/queries.ts`, `Shell.tsx`, `games.ts`?**
  _High betweenness centrality (0.050) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `README.md`, `proxy.ts`, `getPayloadClient`, `Architecture doc`, `requireStaff`, `Never invent café facts (prices, address, hours)`, `keys.ts`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `MenuDesk.tsx`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _642 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `access.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14855072463768115 - nodes in this community are weakly interconnected._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05228105228105228 - nodes in this community are weakly interconnected._