# Graph Report - Abi Cafe  (2026-10-07)

## Corpus Check
- 318 files · ~169,765 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1802 nodes · 4506 edges · 120 communities (100 shown, 20 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 94 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1ce384ff`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- getPayloadClient
- ShopWindow.tsx
- WritingDesk.tsx
- HarborHero.tsx
- dependencies
- devDependencies
- compilerOptions
- security.ts
- Shell.tsx
- pwa.ts
- PasswordForm.tsx
- Gramophone.tsx
- PageLoading.tsx
- Tapes.tsx
- scripts
- Logbook.tsx
- requireStaff
- PricesRoom.tsx
- persian.ts
- surveys/data.ts
- کار تیمی (Team workflow guide)
- qr.ts
- scripts
- journal/[slug]/page.tsx
- migrations/index.ts
- seed.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- preview-main.mjs
- Architecture doc
- RecordFlow.tsx
- src/constants.ts
- contracts/package.json
- [slug]/route.ts
- Surveys.ts
- keys.ts
- access.ts
- Browse.tsx
- [locale]/menu/page.tsx
- CLAUDE.md (project instructions for Claude)
- useToast
- payload.config.ts
- faNum
- menu/queries.ts
- counter/page.tsx
- jsonld.tsx
- counter/actions.ts
- [locale]/page.tsx
- contracts/src/index.ts
- Booth.tsx
- formatPrice
- manifest.webmanifest/route.ts
- Insights.tsx
- [locale]/layout.tsx
- session.ts
- tokens/package.json
- import-music.ts
- og
- Notebook.tsx
- Users.ts
- web/package.json
- toFaDigits
- اتاق‌ها (staff rooms, one per door)
- route.tsx
- ModerationPanel.tsx
- Postmark.tsx
- MenuExperience.tsx
- tokens/src/index.ts
- menu/actions.ts
- [locale]/not-found.tsx
- a11y.spec.ts
- allow
- helpers.ts
- (payload)/layout.tsx
- SignboardRoom.tsx
- llms.ts
- payload.ts
- shot.mjs
- proxy.ts
- MenuDesk.tsx
- @abi/tokens
- RichText.tsx
- [...slug]/route.ts
- @aws-sdk/client-s3
- payload
- @payloadcms/db-postgres
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- @payloadcms/next
- @payloadcms/translations
- @payloadcms/ui
- qrcode
- zod
- MenuItems.ts
- Posts.ts
- card/shape.ts
- Voices.ts
- ItemCard.tsx
- persianText.ts
- Morning daily job (archive board, expire sold-out, roll up stats)
- [[...segments]]/page.tsx
- sfx.ts
- demo-voices.ts
- MenuHero.tsx
- FlavorMap.tsx
- SurveyResults.tsx
- [[...segments]]/not-found.tsx

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 118 edges
2. `toFaDigits()` - 66 edges
3. `actor()` - 44 edges
4. `say()` - 39 edges
5. `holds()` - 34 edges
6. `faNum()` - 29 edges
7. `requireStaff()` - 29 edges
8. `relativeUrl()` - 27 edges
9. `track()` - 27 edges
10. `logRoom()` - 27 edges

## Surprising Connections (you probably didn't know these)
- `CLAUDE.md (project instructions for Claude)` --references--> `actor()`  [EXTRACTED]
  CLAUDE.md → apps/web/src/modules/counter/rooms/server.ts
- `Access always checked on the server, not by hiding buttons` --references--> `actor()`  [INFERRED]
  docs/phase2-design-fa.md → apps/web/src/modules/counter/rooms/server.ts
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Nothing fabricated is published`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/phase2-design-fa.md
- `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)` --semantically_similar_to--> `Never invent café facts (prices, address, hours)`  [INFERRED] [semantically similar]
  docs/team-workflow-fa.md → CLAUDE.md
- `Adding future modules (store, artists, events, membership)` --semantically_similar_to--> `Adding a staff area: key -> door -> room -> collection access`  [INFERRED] [semantically similar]
  docs/architecture.md → CLAUDE.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Shared hot-spot files requiring coordination** — apps_web_src_payload_config, apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_proxy, apps_web_next_config, docs_architecture_packages_tokens [EXTRACTED 1.00]
- **Adding a staff area: key, door, room, actor guard** — apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_modules_counter_rooms_server_actor, claude_adding_area_procedure, docs_architecture_adding_future_modules, docs_phase2_design_fa_access_keys [INFERRED 0.85]
- **Today-only state that expires by Tehran date** — docs_phase2_design_fa_today_expiry_principle, docs_phase2_design_fa_menuitems_soldout, docs_phase2_design_fa_todayboard, docs_staff_guide_fa_chalkboard_room, apps_web_src_lib_tehran [INFERRED 0.85]

## Communities (120 total, 20 thin omitted)

### Community 0 - "getPayloadClient"
Cohesion: 0.19
Nodes (31): getPayloadClient, saveWindowAction(), deleteStoryAction(), deleteCategoryAction(), reorderCategoriesAction(), reorderItemsAction(), saveCategoryAction(), CategoryEditor() (+23 more)

### Community 1 - "ShopWindow.tsx"
Cohesion: 0.18
Nodes (14): Pick, Shelf, Window, glide(), HOLDS, label(), SectionOrder(), Picker() (+6 more)

### Community 2 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (36): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+28 more)

### Community 3 - "HarborHero.tsx"
Cohesion: 0.23
Nodes (10): Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key(), MenuKey() (+2 more)

### Community 4 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, cross-env, dotenv, graphql, next, @payloadcms/plugin-seo (+17 more)

### Community 5 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 6 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 7 - "security.ts"
Cohesion: 0.14
Nodes (28): deviceOf(), dynamic, POST(), POST(), dynamic, GET(), PURPOSES, downsample() (+20 more)

### Community 8 - "Shell.tsx"
Cohesion: 0.10
Nodes (33): dynamic, LoginPage(), metadata, safeNext(), dynamic, MePage(), metadata, badgesAction() (+25 more)

### Community 9 - "pwa.ts"
Cohesion: 0.32
Nodes (9): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+1 more)

### Community 10 - "PasswordForm.tsx"
Cohesion: 0.18
Nodes (11): Eye(), JsFlag(), LockIcon(), NewLockIcon(), NightField(), PasswordInput(), PersonIcon(), Field (+3 more)

### Community 11 - "Gramophone.tsx"
Cohesion: 0.05
Nodes (64): useSitePath(), AnalyticsTracker(), setSource(), ARM, breathes(), Crate, Gramophone(), HORN (+56 more)

### Community 13 - "Tapes.tsx"
Cohesion: 0.15
Nodes (24): formatDayMonth(), RowFace(), START, Cassette(), PhotoView(), seekVoice, setVoiceSteps(), toggleVoice() (+16 more)

### Community 14 - "scripts"
Cohesion: 0.09
Nodes (22): description, engines, node, name, private, scripts, build, dev (+14 more)

### Community 15 - "Logbook.tsx"
Cohesion: 0.27
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 16 - "requireStaff"
Cohesion: 0.09
Nodes (30): dynamic, HomeRoom(), metadata, dynamic, metadata, dynamic, MenuRoom(), metadata (+22 more)

### Community 17 - "PricesRoom.tsx"
Cohesion: 0.18
Nodes (17): faMoney(), MoneyInput(), PriceBook, PriceLine, PriceLog, BulkSheet(), dayOf(), LogSheet() (+9 more)

### Community 18 - "persian.ts"
Cohesion: 0.18
Nodes (13): formatSlug(), slugField(), ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes() (+5 more)

### Community 19 - "surveys/data.ts"
Cohesion: 0.21
Nodes (14): getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell(), QuestionResult (+6 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (18): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), csp, dirname, httpsSite, nextConfig (+10 more)

### Community 21 - "qr.ts"
Cohesion: 0.15
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 22 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 23 - "journal/[slug]/page.tsx"
Cohesion: 0.17
Nodes (18): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar() (+10 more)

### Community 25 - "seed.ts"
Cohesion: 0.20
Nodes (15): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+7 more)

### Community 26 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+9 more)

### Community 27 - "preview-main.mjs"
Cohesion: 0.17
Nodes (23): acquireLock(), alive(), die(), force, git(), lanUrls(), listeners(), lockDir (+15 more)

### Community 28 - "Architecture doc"
Cohesion: 0.16
Nodes (16): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Modular monolith (Next.js 16 + Payload 3 in one process) (+8 more)

### Community 29 - "RecordFlow.tsx"
Cohesion: 0.11
Nodes (18): metadata, coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW, LABEL_STEPS (+10 more)

### Community 30 - "src/constants.ts"
Cohesion: 0.09
Nodes (30): flush(), getSource(), optedOut(), queue, sessionId(), track(), KEPT, WebVitals() (+22 more)

### Community 31 - "contracts/package.json"
Cohesion: 0.12
Nodes (15): dependencies, zod, description, devDependencies, vitest, exports, ./constants, vitest (+7 more)

### Community 32 - "[slug]/route.ts"
Cohesion: 0.16
Nodes (16): dynamic, metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage() (+8 more)

### Community 33 - "Surveys.ts"
Cohesion: 0.16
Nodes (11): href(), JOURNAL_LISTS, revalidateSite(), SLEEVE_TONES, Tracks, common, options, questionBlocks (+3 more)

### Community 34 - "keys.ts"
Cohesion: 0.15
Nodes (17): dynamic, KeysPage(), metadata, rank(), RING_ORDER, ROOMS, onThisSite(), KEY_NAMES (+9 more)

### Community 35 - "access.ts"
Cohesion: 0.21
Nodes (11): guardFields(), allowField(), isStaff(), publishedOrStaff(), staffField(), userOf(), ownerOrKeeper(), StaffPhotos (+3 more)

### Community 36 - "Browse.tsx"
Cohesion: 0.21
Nodes (16): Browse(), Finding, anyHeard(), CALM, inSection(), matches(), Section, SECTION_NAMES (+8 more)

### Community 37 - "[locale]/menu/page.tsx"
Cohesion: 0.19
Nodes (11): generateMetadata(), MEAL_LABEL, MenuPage(), revalidate, mentions(), Named, storiesForItems(), StoryLink (+3 more)

### Community 38 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (18): CLAUDE.md (project instructions for Claude), Never invent café facts (prices, address, hours), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+10 more)

### Community 39 - "useToast"
Cohesion: 0.18
Nodes (13): NameEditor(), ShopWindow(), Sheet(), Toast, useDialog(), useToast(), AddSheet(), Crate() (+5 more)

### Community 40 - "payload.config.ts"
Cohesion: 0.13
Nodes (14): Item, MEALS, AnalyticsEvents, Authors, group, JournalCategories, Tags, nobody() (+6 more)

### Community 41 - "faNum"
Cohesion: 0.17
Nodes (14): faNum(), LayerDesigner(), Slider(), Board, BoardItem, AnnounceSheet(), IDEAS, Live (+6 more)

### Community 42 - "menu/queries.ts"
Cohesion: 0.06
Nodes (77): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+69 more)

### Community 43 - "counter/page.tsx"
Cohesion: 0.15
Nodes (15): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+7 more)

### Community 44 - "jsonld.tsx"
Cohesion: 0.24
Nodes (10): robots(), metadata, revalidate, VoicesPage(), DAY_MAP, ORG_ID, SITE_ID, absolute() (+2 more)

### Community 45 - "counter/actions.ts"
Cohesion: 0.09
Nodes (41): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+33 more)

### Community 46 - "[locale]/page.tsx"
Cohesion: 0.16
Nodes (14): generateMetadata(), HomePage(), revalidate, globalChange(), lastChange(), newest(), Payload, revalidate (+6 more)

### Community 47 - "contracts/src/index.ts"
Cohesion: 0.18
Nodes (13): QuestionShape, ratingBounds(), VOICE_MOODS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, spamGuard, SurveyResponseInput (+5 more)

### Community 48 - "Booth.tsx"
Cohesion: 0.15
Nodes (16): eraseVoiceAction(), Booth(), decide(), dropPhoto(), saveWords(), EraseButton(), MOOD_HEX, Pile (+8 more)

### Community 49 - "formatPrice"
Cohesion: 0.20
Nodes (16): formatPrice(), HomePicks(), ItemSheet(), Tray(), addToTray(), clearTray(), empty, lines (+8 more)

### Community 51 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 52 - "[locale]/layout.tsx"
Cohesion: 0.11
Nodes (21): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+13 more)

### Community 53 - "session.ts"
Cohesion: 0.17
Nodes (18): JournalRoom(), dynamic, metadata, MusicRoom(), dynamic, metadata, VoicesRoom(), getWritingDesk() (+10 more)

### Community 54 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 55 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 56 - "og"
Cohesion: 0.14
Nodes (26): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+18 more)

### Community 58 - "Notebook.tsx"
Cohesion: 0.18
Nodes (14): saveSurveyAction(), SurveyWords, toBlocks(), TYPES, DraftQuestion, blankQ(), Builder(), dayOf() (+6 more)

### Community 59 - "Users.ts"
Cohesion: 0.22
Nodes (10): SECURE_COOKIES, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL (+2 more)

### Community 60 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 61 - "toFaDigits"
Cohesion: 0.24
Nodes (17): formatDuration(), toFaDigits(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport (+9 more)

### Community 63 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 64 - "route.tsx"
Cohesion: 0.27
Nodes (11): asset(), Card, cardFor(), drawable(), GET(), AboutPage(), generateMetadata(), revalidate (+3 more)

### Community 67 - "MenuExperience.tsx"
Cohesion: 0.15
Nodes (24): DAYPART, daypartNow(), Group, MenuExperience(), reduced(), suggest(), Ink, Meal (+16 more)

### Community 68 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 69 - "menu/actions.ts"
Cohesion: 0.21
Nodes (12): CategoryDraft, CategoryDraftInput, deleteItemAction(), first(), ItemDraft, ItemDraftInput, money, saveItemAction() (+4 more)

### Community 84 - "allow"
Cohesion: 0.25
Nodes (5): allow(), MEDIA_KEYS, Media, VoicePhotos, PHOTO_MIME_TYPES

### Community 85 - "helpers.ts"
Cohesion: 0.18
Nodes (7): adminApi(), BASE, KEEPER, ROOMS, setSeason(), created, photoFile

### Community 87 - "SignboardRoom.tsx"
Cohesion: 0.38
Nodes (9): Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA, Shift (+1 more)

### Community 88 - "llms.ts"
Cohesion: 0.24
Nodes (9): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+1 more)

### Community 89 - "payload.ts"
Cohesion: 0.36
Nodes (5): adjust(), clean(), setPriceAction(), Done, STATUSES

### Community 91 - "proxy.ts"
Cohesion: 0.22
Nodes (11): defaultLocale, Locale, localeMeta, locales, config, holdsKeeperKey(), proxy(), tokenClaims() (+3 more)

### Community 92 - "MenuDesk.tsx"
Cohesion: 0.10
Nodes (23): Desk, DeskCategory, DeskItem, blank(), ING, INK_HEX, STATUS, Tab (+15 more)

### Community 94 - "RichText.tsx"
Cohesion: 0.22
Nodes (8): Embed(), parseEmbed(), Provider, BlockNode, FigureFields, GalleryFields, QAFields, RichText()

### Community 95 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 100 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 106 - "MenuItems.ts"
Cohesion: 0.20
Nodes (8): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), DIET_TAGS, INGREDIENTS, ITEM_STATUS

### Community 107 - "Posts.ts"
Cohesion: 0.16
Nodes (11): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit, Posts (+3 more)

### Community 108 - "card/shape.ts"
Cohesion: 0.29
Nodes (9): Words(), dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin() (+1 more)

### Community 109 - "Voices.ts"
Cohesion: 0.24
Nodes (8): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, PUBLIC_STATUSES, VOICE_STATUS

### Community 110 - "ItemCard.tsx"
Cohesion: 0.36
Nodes (6): beans(), ItemCard(), Emblem, artStamps, Emblem(), paths

### Community 111 - "persianText.ts"
Cohesion: 0.52
Nodes (6): cleanFa(), clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 112 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (9): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement) (+1 more)

### Community 114 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 115 - "demo-voices.ts"
Cohesion: 0.38
Nodes (6): Demo, DEMOS, dirname, hum(), ref(), run()

### Community 116 - "MenuHero.tsx"
Cohesion: 0.33
Nodes (5): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote()

### Community 117 - "FlavorMap.tsx"
Cohesion: 0.47
Nodes (5): clamp(), Filter, FlavorMap(), toPos(), FlavorMap

### Community 118 - "SurveyResults.tsx"
Cohesion: 0.60
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **442 isolated node(s):** `dirname`, `httpsSite`, `csp`, `securityHeaders`, `nextConfig` (+437 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `WritingDesk.tsx`, `security.ts`, `Shell.tsx`, `Tapes.tsx`, `requireStaff`, `surveys/data.ts`, `journal/[slug]/page.tsx`, `[slug]/route.ts`, `keys.ts`, `[locale]/menu/page.tsx`, `menu/queries.ts`, `jsonld.tsx`, `counter/actions.ts`, `[locale]/page.tsx`, `Booth.tsx`, `session.ts`, `og`, `Notebook.tsx`, `route.tsx`, `menu/actions.ts`, `SignboardRoom.tsx`, `llms.ts`, `payload.ts`?**
  _High betweenness centrality (0.092) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `route.tsx`, `[slug]/route.ts`, `MenuExperience.tsx`, `Browse.tsx`, `Shell.tsx`, `menu/queries.ts`, `Gramophone.tsx`, `Tapes.tsx`, `ItemCard.tsx`, `[locale]/page.tsx`, `formatPrice`, `persian.ts`, `FlavorMap.tsx`, `journal/[slug]/page.tsx`, `og`, `MenuDesk.tsx`, `RecordFlow.tsx`, `src/constants.ts`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `getPayloadClient`, `keys.ts`, `useToast`, `menu/queries.ts`, `کار تیمی (Team workflow guide)`, `payload.ts`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `proxy.ts`, `Architecture doc`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **What connects `dirname`, `httpsSite`, `csp` to the rest of the system?**
  _442 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `WritingDesk.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08826945412311266 - nodes in this community are weakly interconnected._
- **Should `dependencies` be split into smaller, more focused modules?**
  _Cohesion score 0.08 - nodes in this community are weakly interconnected._