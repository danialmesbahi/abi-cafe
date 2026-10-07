# Graph Report - Abi Cafe  (2026-10-07)

## Corpus Check
- 373 files · ~199,195 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1854 nodes · 4676 edges · 119 communities (98 shown, 21 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 96 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `07fb0cfb`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- getPayloadClient
- counter/layout.tsx
- WritingDesk.tsx
- src/constants.ts
- dependencies
- devDependencies
- compilerOptions
- security.ts
- Shell.tsx
- pwa.ts
- menu/actions.ts
- Gramophone.tsx
- PageLoading.tsx
- Tapes.tsx
- scripts
- Logbook.tsx
- requireStaff
- PricesRoom.tsx
- normalizeFa
- Surveys.ts
- کار تیمی (Team workflow guide)
- qr.ts
- scripts
- SailNav.tsx
- migrations/index.ts
- seed.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- preview-main.mjs
- relativeUrl
- RecordFlow.tsx
- persian.ts
- contracts/package.json
- surveys/queries.ts
- formatPrice
- keys.ts
- access.ts
- Browse.tsx
- seo-round2.test.ts
- CLAUDE.md (project instructions for Claude)
- faNum
- payload.config.ts
- next.config.ts
- Notebook.tsx
- counter/page.tsx
- demo-meals.ts
- counter/actions.ts
- [locale]/menu/page.tsx
- contracts/src/index.ts
- Booth.tsx
- trayStore.ts
- manifest.webmanifest/route.ts
- Insights.tsx
- [locale]/layout.tsx
- Architecture doc
- tokens/package.json
- import-music.ts
- og
- RichText.tsx
- Users.ts
- web/package.json
- toFaDigits
- اتاق‌ها (staff rooms, one per door)
- journal/blocks.ts
- ModerationPanel.tsx
- Postmark.tsx
- MenuExperience.tsx
- tokens/src/index.ts
- journal/data.ts
- [locale]/not-found.tsx
- a11y.spec.ts
- [locale]/page.tsx
- sfx.ts
- [[...segments]]/not-found.tsx
- SignboardRoom.tsx
- llms.ts
- shot.mjs
- revalidate.ts
- MenuDesk.tsx
- @abi/tokens
- (payload)/layout.tsx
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
- Picture.tsx
- Posts.ts
- route.tsx
- Voices.ts
- home/data.ts
- [[...segments]]/page.tsx
- demo-voices.ts
- MenuHero.tsx
- ItemCard.tsx
- SurveyResults.tsx
- session.ts
- menu/queries.ts

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 122 edges
2. `toFaDigits()` - 66 edges
3. `actor()` - 48 edges
4. `say()` - 43 edges
5. `holds()` - 35 edges
6. `logRoom()` - 31 edges
7. `faNum()` - 31 edges
8. `requireStaff()` - 29 edges
9. `useToast()` - 29 edges
10. `track()` - 27 edges

## Surprising Connections (you probably didn't know these)
- `CLAUDE.md (project instructions for Claude)` --references--> `actor()`  [EXTRACTED]
  CLAUDE.md → apps/web/src/modules/counter/rooms/server.ts
- `Access always checked on the server, not by hiding buttons` --references--> `actor()`  [INFERRED]
  docs/phase2-design-fa.md → apps/web/src/modules/counter/rooms/server.ts
- `Adding future modules (store, artists, events, membership)` --semantically_similar_to--> `Adding a staff area: key -> door -> room -> collection access`  [INFERRED] [semantically similar]
  docs/architecture.md → CLAUDE.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Nothing fabricated is published`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/phase2-design-fa.md
- `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)` --semantically_similar_to--> `Never invent café facts (prices, address, hours)`  [INFERRED] [semantically similar]
  docs/team-workflow-fa.md → CLAUDE.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Shared hot-spot files requiring coordination** — apps_web_src_payload_config, apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_proxy, apps_web_next_config, docs_architecture_packages_tokens [EXTRACTED 1.00]
- **Adding a staff area: key, door, room, actor guard** — apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_modules_counter_rooms_server_actor, claude_adding_area_procedure, docs_architecture_adding_future_modules, docs_phase2_design_fa_access_keys [INFERRED 0.85]
- **Today-only state that expires by Tehran date** — docs_phase2_design_fa_today_expiry_principle, docs_phase2_design_fa_menuitems_soldout, docs_phase2_design_fa_todayboard, docs_staff_guide_fa_chalkboard_room, apps_web_src_lib_tehran [INFERRED 0.85]

## Communities (119 total, 21 thin omitted)

### Community 0 - "getPayloadClient"
Cohesion: 0.18
Nodes (33): getPayloadClient, saveWindowAction(), deleteStoryAction(), deleteCategoryAction(), reorderCategoriesAction(), reorderItemsAction(), saveCategoryAction(), CategoryEditor() (+25 more)

### Community 1 - "counter/layout.tsx"
Cohesion: 0.19
Nodes (12): CounterLayout(), metadata, viewport, dynamic, LoginPage(), metadata, safeNext(), badgesAction() (+4 more)

### Community 2 - "WritingDesk.tsx"
Cohesion: 0.14
Nodes (19): saveStoryAction(), Run, Sheet, blank(), BlockView(), dayOf(), domToRuns(), Editor() (+11 more)

### Community 3 - "src/constants.ts"
Cohesion: 0.13
Nodes (20): flush(), getSource(), optedOut(), queue, sessionId(), track(), KEPT, WebVitals() (+12 more)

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
Cohesion: 0.15
Nodes (27): deviceOf(), dynamic, POST(), POST(), dynamic, GET(), PURPOSES, downsample() (+19 more)

### Community 8 - "Shell.tsx"
Cohesion: 0.17
Nodes (17): dynamic, MePage(), metadata, useBadges(), INK_HEX, Now, nowInTehran(), onHover (+9 more)

### Community 9 - "pwa.ts"
Cohesion: 0.32
Nodes (9): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+1 more)

### Community 10 - "menu/actions.ts"
Cohesion: 0.13
Nodes (22): CategoryDraft, CategoryDraftInput, deleteItemAction(), deleteShelfAction(), first(), ItemDraft, ItemDraftInput, money (+14 more)

### Community 11 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, PLATTER, reduced(), TONE (+40 more)

### Community 13 - "Tapes.tsx"
Cohesion: 0.19
Nodes (20): formatDayMonth(), RowFace(), START, PhotoView(), seekVoice, setVoiceSteps(), toggleVoice(), DECK_LIGHT (+12 more)

### Community 14 - "scripts"
Cohesion: 0.09
Nodes (22): description, engines, node, name, private, scripts, build, dev (+14 more)

### Community 15 - "Logbook.tsx"
Cohesion: 0.31
Nodes (9): dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT, VITAL (+1 more)

### Community 16 - "requireStaff"
Cohesion: 0.09
Nodes (31): dynamic, HomeRoom(), metadata, dynamic, JournalRoom(), metadata, dynamic, MenuRoom() (+23 more)

### Community 17 - "PricesRoom.tsx"
Cohesion: 0.11
Nodes (31): faMoney(), MoneyInput(), adjust(), bulkPriceAction(), clean(), setPriceAction(), setShelfPricesAction(), PriceBook (+23 more)

### Community 18 - "normalizeFa"
Cohesion: 0.26
Nodes (10): formatSlug(), slugField(), normalizeFa(), searchKey(), toLatinDigits(), slugify(), blank(), MenuDesk() (+2 more)

### Community 19 - "Surveys.ts"
Cohesion: 0.15
Nodes (18): getNotebook(), NoteSurvey, toDraft(), common, options, questionBlocks, surveyResultsAccess, Surveys (+10 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (17): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+9 more)

### Community 21 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 22 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 23 - "SailNav.tsx"
Cohesion: 0.11
Nodes (18): useSitePath(), AnalyticsTracker(), setSource(), HeaderShell(), NAV, NavKey, DAY_FA, OpeningHours() (+10 more)

### Community 25 - "seed.ts"
Cohesion: 0.19
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 26 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.14
Nodes (26): «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), DailyStats (nightly rollup of raw events) (+18 more)

### Community 27 - "preview-main.mjs"
Cohesion: 0.17
Nodes (23): acquireLock(), alive(), die(), force, git(), lanUrls(), listeners(), lockDir (+15 more)

### Community 28 - "relativeUrl"
Cohesion: 0.23
Nodes (14): asMedia(), MediaLike, ORIGIN, relativeUrl(), thumb(), toDeskImage(), getCrate(), getPriceBook() (+6 more)

### Community 29 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (19): metadata, Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+11 more)

### Community 30 - "persian.ts"
Cohesion: 0.12
Nodes (19): ArticlePage(), authorLd(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), ARABIC_TO_PERSIAN, formatDate(), jalaliLong (+11 more)

### Community 31 - "contracts/package.json"
Cohesion: 0.12
Nodes (15): dependencies, zod, description, devDependencies, vitest, exports, ./constants, vitest (+7 more)

### Community 32 - "surveys/queries.ts"
Cohesion: 0.17
Nodes (15): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+7 more)

### Community 33 - "formatPrice"
Cohesion: 0.23
Nodes (18): formatPrice(), ChoiceGroupVM, ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks(), needsChoice() (+10 more)

### Community 34 - "keys.ts"
Cohesion: 0.09
Nodes (34): dynamic, KeysPage(), metadata, guardFields(), KeyBoard(), label(), NewPersonSheet(), ordered() (+26 more)

### Community 35 - "access.ts"
Cohesion: 0.16
Nodes (14): AnalyticsEvents, allow(), isStaff(), MEDIA_KEYS, nobody(), publishedOrStaff(), staffField(), userOf() (+6 more)

### Community 36 - "Browse.tsx"
Cohesion: 0.20
Nodes (17): Browse(), Finding, PublicVoice, anyHeard(), CALM, inSection(), matches(), Section (+9 more)

### Community 37 - "seo-round2.test.ts"
Cohesion: 0.31
Nodes (5): itemsInText(), mentions(), Named, StoryLink, StoryText

### Community 38 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.20
Nodes (15): CLAUDE.md (project instructions for Claude), Never invent café facts (prices, address, hours), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+7 more)

### Community 39 - "faNum"
Cohesion: 0.10
Nodes (30): NameEditor(), ShopWindow(), faNum(), Sheet(), Toast, useDialog(), useToast(), LayerDesigner() (+22 more)

### Community 40 - "payload.config.ts"
Cohesion: 0.15
Nodes (13): Authors, group, JournalCategories, Tags, ownerOrKeeper(), StaffPhotos, notifyVoiceTask, purgeAnalyticsTask (+5 more)

### Community 41 - "next.config.ts"
Cohesion: 0.33
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 42 - "Notebook.tsx"
Cohesion: 0.17
Nodes (17): deleteSurveyAction(), saveSurveyAction(), setSurveyStatusAction(), SurveyWords, toBlocks(), TYPES, DraftQuestion, QType (+9 more)

### Community 43 - "counter/page.tsx"
Cohesion: 0.15
Nodes (15): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+7 more)

### Community 45 - "counter/actions.ts"
Cohesion: 0.07
Nodes (47): cleanFa(), clean(), KEEP, onCollection(), onGlobal(), persianText(), forgetRate(), ActionResult (+39 more)

### Community 46 - "[locale]/menu/page.tsx"
Cohesion: 0.19
Nodes (17): robots(), AboutPage(), MEAL_LABEL, MenuPage(), revalidate, metadata, revalidate, VoicesPage() (+9 more)

### Community 47 - "contracts/src/index.ts"
Cohesion: 0.16
Nodes (15): dynamic, LIMIT_SCALE, QuestionShape, ratingBounds(), VOICE_MOODS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema (+7 more)

### Community 48 - "Booth.tsx"
Cohesion: 0.14
Nodes (16): Booth(), decide(), dropPhoto(), saveWords(), EraseButton(), MOOD_HEX, Pile, pileOf() (+8 more)

### Community 49 - "trayStore.ts"
Cohesion: 0.26
Nodes (13): Tray(), addToTray(), clearTray(), empty, lines, listeners, load(), save() (+5 more)

### Community 51 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 52 - "[locale]/layout.tsx"
Cohesion: 0.11
Nodes (21): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin, generateMetadata(), SiteLayout() (+13 more)

### Community 53 - "Architecture doc"
Cohesion: 0.18
Nodes (13): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, i18n / RTL (Persian default locale, clean URLs, logical properties), Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, S3-compatible object storage for images/audio (access-checked voice file route) (+5 more)

### Community 54 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 55 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 56 - "og"
Cohesion: 0.13
Nodes (27): generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf() (+19 more)

### Community 58 - "RichText.tsx"
Cohesion: 0.22
Nodes (8): Embed(), parseEmbed(), Provider, BlockNode, FigureFields, GalleryFields, QAFields, RichText()

### Community 59 - "Users.ts"
Cohesion: 0.16
Nodes (13): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+5 more)

### Community 60 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 61 - "toFaDigits"
Cohesion: 0.22
Nodes (19): formatDuration(), toFaDigits(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport (+11 more)

### Community 63 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.14
Nodes (14): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room) (+6 more)

### Community 64 - "journal/blocks.ts"
Cohesion: 0.31
Nodes (10): blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey(), runsOf() (+2 more)

### Community 67 - "MenuExperience.tsx"
Cohesion: 0.15
Nodes (23): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Meal (+15 more)

### Community 68 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 69 - "journal/data.ts"
Cohesion: 0.31
Nodes (8): LAYOUTS, openStoryAction(), Story, Block, Desk, getStoryBody(), getWritingDesk(), idOf()

### Community 84 - "[locale]/page.tsx"
Cohesion: 0.07
Nodes (36): generateMetadata(), HomePage(), revalidate, Pick, Shelf, Window, glide(), HOLDS (+28 more)

### Community 85 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 87 - "SignboardRoom.tsx"
Cohesion: 0.38
Nodes (9): Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA, Shift (+1 more)

### Community 88 - "llms.ts"
Cohesion: 0.15
Nodes (16): GET(), revalidate, GET(), revalidate, globalChange(), lastChange(), newest(), Payload (+8 more)

### Community 91 - "revalidate.ts"
Cohesion: 0.13
Nodes (17): defaultLocale, href(), Locale, localeMeta, locales, JOURNAL_LISTS, revalidateSite(), MenuChoices (+9 more)

### Community 92 - "MenuDesk.tsx"
Cohesion: 0.09
Nodes (28): Desk, DeskCategory, DeskItem, ING, INK_HEX, STATUS, Tab, TABS (+20 more)

### Community 95 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 100 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 106 - "Picture.tsx"
Cohesion: 0.67
Nodes (3): PicturePicker(), send(), shrink()

### Community 107 - "Posts.ts"
Cohesion: 0.17
Nodes (12): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+4 more)

### Community 108 - "route.tsx"
Cohesion: 0.18
Nodes (16): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+8 more)

### Community 109 - "Voices.ts"
Cohesion: 0.15
Nodes (15): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, MOOD_LABELS, MOOD_ORDER (+7 more)

### Community 110 - "home/data.ts"
Cohesion: 0.07
Nodes (55): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+47 more)

### Community 115 - "demo-voices.ts"
Cohesion: 0.38
Nodes (6): Demo, DEMOS, dirname, hum(), ref(), run()

### Community 116 - "MenuHero.tsx"
Cohesion: 0.33
Nodes (5): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote()

### Community 117 - "ItemCard.tsx"
Cohesion: 0.26
Nodes (12): Card(), seasonCardClass, SeasonDress(), SeasonFeature(), SeasonLeft(), SeasonPick, SeasonRibbon(), SeasonTile() (+4 more)

### Community 118 - "SurveyResults.tsx"
Cohesion: 0.60
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 121 - "session.ts"
Cohesion: 0.18
Nodes (15): dynamic, metadata, TodayRoom(), dynamic, metadata, VoicesRoom(), tehranDayLine(), doorsFor() (+7 more)

### Community 122 - "menu/queries.ts"
Cohesion: 0.18
Nodes (13): clamp(), Filter, FlavorMap(), toPos(), FlavorMap, DietTag, Ink, isSoldOut() (+5 more)

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **453 isolated node(s):** `TAG_LABEL`, `MEAL_ART`, `DAYPART`, `Group`, `TABLE_CUP` (+448 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `counter/layout.tsx`, `WritingDesk.tsx`, `security.ts`, `Shell.tsx`, `menu/actions.ts`, `requireStaff`, `PricesRoom.tsx`, `Surveys.ts`, `relativeUrl`, `persian.ts`, `surveys/queries.ts`, `keys.ts`, `Browse.tsx`, `seo-round2.test.ts`, `Notebook.tsx`, `counter/actions.ts`, `[locale]/menu/page.tsx`, `contracts/src/index.ts`, `[locale]/layout.tsx`, `og`, `journal/data.ts`, `[locale]/page.tsx`, `SignboardRoom.tsx`, `llms.ts`, `route.tsx`, `home/data.ts`, `session.ts`, `menu/queries.ts`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `src/constants.ts`, `Shell.tsx`, `Gramophone.tsx`, `Tapes.tsx`, `normalizeFa`, `SailNav.tsx`, `RecordFlow.tsx`, `persian.ts`, `surveys/queries.ts`, `formatPrice`, `Browse.tsx`, `trayStore.ts`, `og`, `MenuExperience.tsx`, `MenuDesk.tsx`, `route.tsx`, `home/data.ts`, `ItemCard.tsx`, `session.ts`, `menu/queries.ts`?**
  _High betweenness centrality (0.051) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `getPayloadClient`, `keys.ts`, `faNum`, `home/data.ts`, `کار تیمی (Team workflow guide)`, `Architecture doc`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `revalidate.ts`?**
  _High betweenness centrality (0.042) - this node is a cross-community bridge._
- **What connects `TAG_LABEL`, `MEAL_ART`, `DAYPART` to the rest of the system?**
  _453 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `WritingDesk.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Should `src/constants.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13 - nodes in this community are weakly interconnected._