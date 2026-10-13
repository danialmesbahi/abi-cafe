# Graph Report - Abi Cafe  (2026-10-13)

## Corpus Check
- 397 files · ~210,832 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2460 nodes · 6056 edges · 162 communities (141 shown, 21 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `630bf7c9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ShopWindow.tsx
- Gramophone.tsx
- requireStaff
- Notebook.tsx
- security.ts
- VoiceRecorder.tsx
- getPayloadClient
- MyCard.tsx
- counter/page.tsx
- toFaDigits
- dependencies
- Browse.tsx
- TicketBooth.tsx
- counter/layout.tsx
- useToast
- counter/actions.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- Posts.ts
- menu/actions.ts
- HarborHero.tsx
- RecordFlow.tsx
- preview-main.mjs
- passes.ts
- qr.ts
- payload.config.ts
- faNum
- members/server.ts
- surveys/queries.ts
- llms.ts
- Tapes.tsx
- MenuExperience.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- [locale]/menu/page.tsx
- Shell.tsx
- PasswordForm.tsx
- holds
- members.ts
- ItemCard.tsx
- Crate.tsx
- menu/queries.ts
- trayStore.ts
- home/data.ts
- journal/[slug]/page.tsx
- journal/data.ts
- route.tsx
- seed.ts
- contracts/src/index.ts
- games/actions.ts
- persian.ts
- contracts/package.json
- compilerOptions
- Booth.tsx
- devDependencies
- today/data.ts
- globals.ts
- CLAUDE.md (project instructions for Claude)
- scripts
- Architecture doc
- relativeUrl
- keys.ts
- کار تیمی (Team workflow guide)
- reports/page.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- اتاق‌ها (staff rooms, one per door)
- Hall.ts
- MenuDesk.tsx
- RichText.tsx
- src/constants.ts
- revalidate.ts
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- games/package.json
- main
- migrations/index.ts
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- Surveys.ts
- SeasonFeature.tsx
- card/shape.ts
- games.ts
- soundsLike.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- Users.ts
- jsonld.tsx
- menu/data.ts
- setup-password.sh
- tokens/package.json
- next.config.ts
- demo-voices.ts
- login/page.tsx
- (payload)/layout.tsx
- [locale]/page.tsx
- Staff
- Voices.ts
- web/package.json
- MenuHero.tsx
- MenuItems.ts
- session.ts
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
- Morning daily job (archive board, expire sold-out, roll up stats)
- ModerationPanel.tsx
- shot.mjs
- Shelves.tsx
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
- ref_path
- record/page.tsx
- payload

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 147 edges
2. `toFaDigits()` - 77 edges
3. `actor()` - 56 edges
4. `say()` - 52 edges
5. `holds()` - 39 edges
6. `faNum()` - 38 edges
7. `logRoom()` - 36 edges
8. `useToast()` - 31 edges
9. `requireStaff()` - 31 edges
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
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Nothing fabricated is published`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Shared hot-spot files requiring coordination** — apps_web_src_payload_config, apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_proxy, apps_web_next_config, docs_architecture_packages_tokens [EXTRACTED 1.00]
- **Blue Card login flow** — docs_profiles_plan_fa_three_stamp_login, docs_profiles_plan_fa_public_member_routes, docs_profiles_plan_fa_otp_requests, docs_profiles_plan_fa_member_sessions, docs_profiles_plan_fa_sms_otp_service [EXTRACTED 1.00]
- **Adding a staff area: key, door, room, actor guard** — apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_modules_counter_rooms_server_actor, claude_adding_area_procedure, docs_architecture_adding_future_modules, docs_phase2_design_fa_access_keys [INFERRED 0.85]
- **Today-only state that expires by Tehran date** — docs_phase2_design_fa_today_expiry_principle, docs_phase2_design_fa_menuitems_soldout, docs_phase2_design_fa_todayboard, docs_staff_guide_fa_chalkboard_room, apps_web_src_lib_tehran [INFERRED 0.85]

## Communities (162 total, 21 thin omitted)

### Community 0 - "ShopWindow.tsx"
Cohesion: 0.24
Nodes (10): Window, apps_web_src_modules_counter_rooms_home_order_module, glide(), HOLDS, label(), SectionOrder(), apps_web_src_modules_counter_rooms_home_window_module, HomeFlow() (+2 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.05
Nodes (63): useSitePath(), AnalyticsTracker(), setSource(), ARM, breathes(), Crate, Gramophone(), HORN (+55 more)

### Community 2 - "requireStaff"
Cohesion: 0.12
Nodes (23): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, metadata (+15 more)

### Community 3 - "Notebook.tsx"
Cohesion: 0.08
Nodes (36): dynamic, metadata, SITE, SurveysRoom(), DraftQuestion, getNotebook(), NoteSurvey, QType (+28 more)

### Community 4 - "security.ts"
Cohesion: 0.10
Nodes (42): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+34 more)

### Community 5 - "VoiceRecorder.tsx"
Cohesion: 0.19
Nodes (20): formatDuration(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress() (+12 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.14
Nodes (44): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, getStoryBody() (+36 more)

### Community 7 - "MyCard.tsx"
Cohesion: 0.09
Nodes (25): Tag(), PickGame(), avatarOf(), apps_web_src_modules_members_components_card_module, announceCard(), CARD_EVENT, CardHint, readCardHint() (+17 more)

### Community 8 - "counter/page.tsx"
Cohesion: 0.13
Nodes (18): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+10 more)

### Community 9 - "toFaDigits"
Cohesion: 0.15
Nodes (28): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+20 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "Browse.tsx"
Cohesion: 0.17
Nodes (20): Browse(), Finding, apps_web_src_modules_voices_components_browse_module, START, playCounts(), PublicVoice, anyHeard(), CALM (+12 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.09
Nodes (20): LogoutKey(), Ticket, at(), Batch, clock, dayKey, PrintStrip(), Showcase() (+12 more)

### Community 13 - "counter/layout.tsx"
Cohesion: 0.11
Nodes (20): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+12 more)

### Community 14 - "useToast"
Cohesion: 0.10
Nodes (33): ShopWindow(), faMoney(), useToast(), blank(), MenuDesk(), moveCat(), moveItem(), MoneyInput() (+25 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.15
Nodes (28): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+20 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (27): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+19 more)

### Community 19 - "Posts.ts"
Cohesion: 0.20
Nodes (10): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+2 more)

### Community 20 - "menu/actions.ts"
Cohesion: 0.12
Nodes (21): CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction(), first(), ItemDraft, ItemDraftInput (+13 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.19
Nodes (12): apps_web_src_modules_site_components_harbor_module, Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key() (+4 more)

### Community 22 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (27): Cassette(), apps_web_src_modules_voices_components_cassette_module, apps_web_src_modules_voices_components_desk_module, coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+19 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.09
Nodes (40): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+32 more)

### Community 24 - "passes.ts"
Cohesion: 0.15
Nodes (20): dynamic, POST(), dynamic, GET(), dynamic, GamesPage(), metadata, cleanFa() (+12 more)

### Community 25 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 26 - "payload.config.ts"
Cohesion: 0.11
Nodes (18): Item, MEALS, AnalyticsEvents, Authors, group, JournalCategories, Tags, nobody() (+10 more)

### Community 27 - "faNum"
Cohesion: 0.16
Nodes (14): faNum(), apps_web_src_modules_counter_rooms_today_today_module, AnnounceSheet(), Entry, Group, IDEAS, NoteSheet(), Out (+6 more)

### Community 28 - "members/server.ts"
Cohesion: 0.09
Nodes (41): DELETE(), dynamic, GET(), POST(), dynamic, MePage(), metadata, sniffImage() (+33 more)

### Community 29 - "surveys/queries.ts"
Cohesion: 0.18
Nodes (14): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+6 more)

### Community 30 - "llms.ts"
Cohesion: 0.24
Nodes (9): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+1 more)

### Community 31 - "Tapes.tsx"
Cohesion: 0.18
Nodes (22): formatDayMonth(), RowFace(), apps_web_src_modules_voices_components_listen_module, apps_web_src_modules_voices_components_photo_module, PhotoView(), seekVoice, setVoiceSteps(), toggleVoice() (+14 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.17
Nodes (20): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), fits() (+12 more)

### Community 33 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys) (+9 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "[locale]/menu/page.tsx"
Cohesion: 0.20
Nodes (14): apps_web_src_app_site_locale_about_about_module, generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL, revalidate (+6 more)

### Community 36 - "Shell.tsx"
Cohesion: 0.15
Nodes (21): dynamic, MePage(), metadata, useBadges(), GLYPH, INK_HEX, KeyChip(), Now (+13 more)

### Community 37 - "PasswordForm.tsx"
Cohesion: 0.19
Nodes (14): LoginResult, PasswordResult, apps_web_src_modules_counter_components_counter_module, Eye(), JsFlag(), PenIcon(), LockIcon(), NewLockIcon() (+6 more)

### Community 38 - "holds"
Cohesion: 0.12
Nodes (23): GamePasses, allow(), allowField(), isStaff(), MEDIA_KEYS, publishedOrStaff(), staffField(), userOf() (+15 more)

### Community 39 - "members.ts"
Cohesion: 0.11
Nodes (22): dynamic, MISSES, SignIn(), send(), verify(), phone(), Guests room (guests key, wooden card catalogue), members collection (phoneKey HMAC, phoneSealed AES-GCM) (+14 more)

### Community 40 - "ItemCard.tsx"
Cohesion: 0.19
Nodes (22): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+14 more)

### Community 41 - "Crate.tsx"
Cohesion: 0.17
Nodes (13): AddSheet(), Crate(), move(), apps_web_src_modules_counter_rooms_music_crate_module, toneOf(), TONES, Turntable(), useDeck() (+5 more)

### Community 42 - "menu/queries.ts"
Cohesion: 0.18
Nodes (15): ChoiceGroupVM, DietTag, Emblem, EMBLEM_ART, Ingredient, Ink, Meal, MEALS (+7 more)

### Community 43 - "trayStore.ts"
Cohesion: 0.19
Nodes (17): DieCard(), closeIcon, useFold(), apps_web_src_modules_menu_components_popups_module, Tray(), addToTray(), clearTray(), empty (+9 more)

### Community 44 - "home/data.ts"
Cohesion: 0.06
Nodes (59): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+51 more)

### Community 45 - "journal/[slug]/page.tsx"
Cohesion: 0.12
Nodes (24): ArticlePage(), authorLd(), generateStaticParams(), revalidate, MenuPage(), mediaAbsoluteUrl(), apps_web_src_modules_content_components_article_module, ArticleBar() (+16 more)

### Community 46 - "journal/data.ts"
Cohesion: 0.24
Nodes (9): dynamic, JournalRoom(), metadata, Desk, getWritingDesk(), idOf(), Sheet, DeskImage (+1 more)

### Community 47 - "route.tsx"
Cohesion: 0.21
Nodes (14): asset(), Card, cardFor(), drawable(), GET(), globalChange(), lastChange(), newest() (+6 more)

### Community 48 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 49 - "contracts/src/index.ts"
Cohesion: 0.12
Nodes (17): analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, guestNameSchema, memberCodeSchema, MemberProfileInput, passClaimSchema (+9 more)

### Community 50 - "games/actions.ts"
Cohesion: 0.24
Nodes (14): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, ticketOf(), TicketState, joinBase() (+6 more)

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
Cohesion: 0.15
Nodes (15): Booth(), decide(), dropPhoto(), saveWords(), EraseButton(), apps_web_src_modules_counter_rooms_voices_booth_module, MOOD_HEX, Pile (+7 more)

### Community 55 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 56 - "today/data.ts"
Cohesion: 0.22
Nodes (9): dynamic, metadata, TodayRoom(), tehranDayLine(), Board, BoardCategory, BoardItem, BoardShelf (+1 more)

### Community 57 - "globals.ts"
Cohesion: 0.21
Nodes (8): guardFields(), MenuChoices, group, HomePage, SiteSettings, HOME_SECTION_LABELS, HOME_SECTIONS, homeOrder()

### Community 58 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.15
Nodes (19): CLAUDE.md (project instructions for Claude), Never invent café facts (prices, address, hours), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+11 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "Architecture doc"
Cohesion: 0.20
Nodes (12): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, i18n / RTL (Persian default locale, clean URLs, logical properties), Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants) (+4 more)

### Community 61 - "relativeUrl"
Cohesion: 0.26
Nodes (11): asMedia(), MediaLike, ORIGIN, relativeUrl(), toDeskImage(), isSoldOut(), toChoicesVM(), toItemVM() (+3 more)

### Community 62 - "keys.ts"
Cohesion: 0.10
Nodes (28): KeyBoard(), label(), NewPersonSheet(), ordered(), PersonSheet(), PersonVM, roleOf(), TAG_HEX (+20 more)

### Community 63 - "کار تیمی (Team workflow guide)"
Cohesion: 0.15
Nodes (19): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333) (+11 more)

### Community 64 - "reports/page.tsx"
Cohesion: 0.15
Nodes (17): dynamic, metadata, ReportsRoom(), Drizzle, getLogbook(), Logbook, Row, dayLabel() (+9 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 67 - "Hall.ts"
Cohesion: 0.06
Nodes (32): port, server, Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay() (+24 more)

### Community 68 - "MenuDesk.tsx"
Cohesion: 0.12
Nodes (17): ING, INK_HEX, LayerDesigner(), Slider(), STATUS, Tab, TABS, CupDiagram() (+9 more)

### Community 69 - "RichText.tsx"
Cohesion: 0.20
Nodes (9): Embed(), parseEmbed(), Provider, BlockNode, FigureFields, GalleryFields, QAFields, RichText() (+1 more)

### Community 70 - "src/constants.ts"
Cohesion: 0.11
Nodes (23): flush(), getSource(), optedOut(), queue, sessionId(), track(), KEPT, WebVitals() (+15 more)

### Community 71 - "revalidate.ts"
Cohesion: 0.17
Nodes (13): defaultLocale, href(), Locale, localeMeta, locales, JOURNAL_LISTS, revalidateSite(), SLEEVE_TONES (+5 more)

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

### Community 79 - "Surveys.ts"
Cohesion: 0.14
Nodes (15): formatSlug(), slugField(), normalizeFa(), toLatinDigits(), slugify(), Picker(), MenuCategories, EMBLEMS (+7 more)

### Community 80 - "SeasonFeature.tsx"
Cohesion: 0.18
Nodes (14): apps_web_src_modules_menu_components_season_module, Card(), houseCardClass, seasonCardClass, SeasonDress(), SeasonLeft(), SeasonPick, SeasonRibbon() (+6 more)

### Community 81 - "card/shape.ts"
Cohesion: 0.29
Nodes (9): Words(), dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin() (+1 more)

### Community 82 - "games.ts"
Cohesion: 0.06
Nodes (41): metadata, apps_web_src_modules_games_components_dooz_module, centre(), DoozState, DoozTable(), Player, apps_web_src_modules_games_components_games_module, claim() (+33 more)

### Community 83 - "soundsLike.ts"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), Haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "Users.ts"
Cohesion: 0.22
Nodes (10): SECURE_COOKIES, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL (+2 more)

### Community 86 - "jsonld.tsx"
Cohesion: 0.21
Nodes (11): robots(), AboutPage(), metadata, revalidate, VoicesPage(), apps_web_src_app_site_locale_voices_voices_module, DAY_MAP, SITE_ID (+3 more)

### Community 87 - "menu/data.ts"
Cohesion: 0.24
Nodes (8): dynamic, MenuRoom(), metadata, Desk, DeskCategory, DeskItem, DeskShelf, getDesk()

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "next.config.ts"
Cohesion: 0.29
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 91 - "demo-voices.ts"
Cohesion: 0.32
Nodes (7): Demo, DEMOS, dirname, hum(), ref(), run(), ref_fs

### Community 92 - "login/page.tsx"
Cohesion: 0.25
Nodes (5): dynamic, LoginPage(), metadata, safeNext(), SignIn()

### Community 93 - "(payload)/layout.tsx"
Cohesion: 0.15
Nodes (6): apps_web_src_app_payload_admin_importmap, apps_web_src_app_payload_admin_importmap_importmap, Args, Args, apps_web_src_app_payload_custom, Args

### Community 94 - "[locale]/page.tsx"
Cohesion: 0.11
Nodes (23): apps_web_src_app_site_locale_home_module, generateMetadata(), SiteLayout(), viewport, generateMetadata(), HomePage(), revalidate, isLocale() (+15 more)

### Community 95 - "Staff"
Cohesion: 0.28
Nodes (7): dynamic, metadata, VoicesRoom(), BoothVoice, getBooth(), VoiceStatus, Staff

### Community 96 - "Voices.ts"
Cohesion: 0.18
Nodes (11): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+3 more)

### Community 97 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 98 - "MenuHero.tsx"
Cohesion: 0.25
Nodes (7): Daypart, LAYERS, MenuHero(), apps_web_src_modules_menu_components_menuhero_module, TABLE_CUP, ChalkNote(), apps_web_src_modules_site_components_chalknote_module

### Community 99 - "MenuItems.ts"
Cohesion: 0.22
Nodes (7): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), DIET_TAGS, ITEM_STATUS

### Community 100 - "session.ts"
Cohesion: 0.39
Nodes (6): dynamic, KeysPage(), metadata, onThisSite(), keysOf(), apps_web_src_payload_types_user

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

### Community 112 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 125 - "Shelves.tsx"
Cohesion: 0.43
Nodes (6): apps_web_src_modules_counter_rooms_menu_menudesk_module, fresh(), newOption(), Shelves(), remove(), save()

### Community 130 - "notes.ts"
Cohesion: 0.10
Nodes (31): tehranDate(), Avatar(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput, seenNotesAction() (+23 more)

### Community 153 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 154 - "ref_path"
Cohesion: 0.29
Nodes (4): created, photoFile, ref_path, ref_url

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **602 isolated node(s):** `name`, `version`, `private`, `type`, `description` (+597 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `requireStaff`, `Notebook.tsx`, `security.ts`, `notes.ts`, `counter/page.tsx`, `toFaDigits`, `Browse.tsx`, `counter/layout.tsx`, `useToast`, `counter/actions.ts`, `menu/actions.ts`, `passes.ts`, `members/server.ts`, `surveys/queries.ts`, `llms.ts`, `Shell.tsx`, `menu/queries.ts`, `home/data.ts`, `journal/[slug]/page.tsx`, `journal/data.ts`, `route.tsx`, `games/actions.ts`, `today/data.ts`, `relativeUrl`, `keys.ts`, `reports/page.tsx`, `SignboardRoom.tsx`, `jsonld.tsx`, `menu/data.ts`, `[locale]/page.tsx`, `Staff`, `session.ts`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `Gramophone.tsx`, `VoiceRecorder.tsx`, `MyCard.tsx`, `counter/page.tsx`, `Browse.tsx`, `TicketBooth.tsx`, `RecordFlow.tsx`, `surveys/queries.ts`, `Tapes.tsx`, `MenuExperience.tsx`, `[locale]/menu/page.tsx`, `Shell.tsx`, `members.ts`, `ItemCard.tsx`, `trayStore.ts`, `home/data.ts`, `journal/[slug]/page.tsx`, `route.tsx`, `persian.ts`, `keys.ts`, `MenuDesk.tsx`, `src/constants.ts`, `Surveys.ts`, `SeasonFeature.tsx`, `games.ts`, `[locale]/page.tsx`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._
- **Why does `اتاق‌ها (staff rooms, one per door)` connect `اتاق‌ها (staff rooms, one per door)` to `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)`, `Morning daily job (archive board, expire sold-out, roll up stats)`, `CLAUDE.md (project instructions for Claude)`, `keys.ts`, `کار تیمی (Team workflow guide)`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _602 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05228105228105228 - nodes in this community are weakly interconnected._
- **Should `requireStaff` be split into smaller, more focused modules?**
  _Cohesion score 0.11724137931034483 - nodes in this community are weakly interconnected._