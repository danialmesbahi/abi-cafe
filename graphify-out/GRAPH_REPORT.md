# Graph Report - Abi Cafe  (2026-10-04)

## Corpus Check
- 245 files · ~118,872 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1412 nodes · 3481 edges · 80 communities (71 shown, 9 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 81 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5bfe29d1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- getPayloadClient
- SignboardRoom.tsx
- WritingDesk.tsx
- session.ts
- dependencies
- scripts
- compilerOptions
- security.ts
- keys.ts
- Gramophone.tsx
- jsonld.tsx
- HarborHero.tsx
- relativeUrl
- home/data.ts
- scripts
- seed.ts
- journal/[slug]/page.tsx
- PricesRoom.tsx
- persian.ts
- CLAUDE.md (project instructions for Claude)
- کار تیمی (Team workflow guide)
- qr.ts
- VoiceRecorder.tsx
- Logbook.tsx
- migrations/index.ts
- faNum
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- contracts/src/index.ts
- Architecture doc
- [locale]/layout.tsx
- prices/data.ts
- contracts/package.json
- normalizeFa
- breadcrumbJsonLd
- results.ts
- surveys/queries.ts
- Crate.tsx
- SurveyResults.tsx
- globals.ts
- access.ts
- payload.config.ts
- MenuItems.ts
- jalali.ts
- Voices.ts
- اتاق‌ها (staff rooms, one per door)
- next.config.ts
- Posts.ts
- SectionOrder.tsx
- [[...segments]]/not-found.tsx
- Insights.tsx
- Notebook.tsx
- tokens/package.json
- import-music.ts
- [...slug]/route.ts
- MenuDesk.tsx
- Users.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- (payload)/layout.tsx
- ModerationPanel.tsx
- Postmark.tsx
- payload.ts
- tokens/src/index.ts
- privacy/page.tsx
- a11y.spec.ts
- [[...segments]]/page.tsx
- Surveys.ts
- shot.mjs

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 108 edges
2. `toFaDigits()` - 49 edges
3. `actor()` - 43 edges
4. `say()` - 38 edges
5. `holds()` - 32 edges
6. `faNum()` - 29 edges
7. `requireStaff()` - 29 edges
8. `logRoom()` - 27 edges
9. `relativeUrl()` - 26 edges
10. `CLAUDE.md (project instructions for Claude)` - 24 edges

## Surprising Connections (you probably didn't know these)
- `Access always checked on the server, not by hiding buttons` --references--> `actor()`  [INFERRED]
  docs/phase2-design-fa.md → apps/web/src/modules/counter/rooms/server.ts
- `CLAUDE.md (project instructions for Claude)` --references--> `actor()`  [EXTRACTED]
  CLAUDE.md → apps/web/src/modules/counter/rooms/server.ts
- `Room actions re-check keys server-side and write via Local API with overrideAccess:false` --references--> `actor()`  [EXTRACTED]
  docs/architecture.md → apps/web/src/modules/counter/rooms/server.ts
- `Adding future modules (store, artists, events, membership)` --semantically_similar_to--> `Adding a staff area: key -> door -> room -> collection access`  [INFERRED] [semantically similar]
  docs/architecture.md → CLAUDE.md
- `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)` --semantically_similar_to--> `Never invent café facts (prices, address, hours)`  [INFERRED] [semantically similar]
  docs/team-workflow-fa.md → CLAUDE.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Shared hot-spot files requiring coordination** — apps_web_src_payload_config, apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_proxy, apps_web_next_config, docs_architecture_packages_tokens [EXTRACTED 1.00]
- **Adding a staff area: key, door, room, actor guard** — apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_modules_counter_rooms_server_actor, claude_adding_area_procedure, docs_architecture_adding_future_modules, docs_phase2_design_fa_access_keys [INFERRED 0.85]
- **Today-only state that expires by Tehran date** — docs_phase2_design_fa_today_expiry_principle, docs_phase2_design_fa_menuitems_soldout, docs_phase2_design_fa_todayboard, docs_staff_guide_fa_chalkboard_room, apps_web_src_lib_tehran [INFERRED 0.85]

## Communities (80 total, 9 thin omitted)

### Community 0 - "getPayloadClient"
Cohesion: 0.11
Nodes (53): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, CategoryDraft (+45 more)

### Community 1 - "SignboardRoom.tsx"
Cohesion: 0.24
Nodes (14): dynamic, metadata, SettingsRoom(), saveSignboardAction(), getSignboard(), Signboard, fa(), SignboardRoom() (+6 more)

### Community 2 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (26): blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey(), Run (+18 more)

### Community 3 - "session.ts"
Cohesion: 0.11
Nodes (32): dynamic, KeysPage(), metadata, dynamic, MenuRoom(), metadata, dynamic, metadata (+24 more)

### Community 4 - "dependencies"
Cohesion: 0.05
Nodes (43): @abi/contracts, @abi/tokens, dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, cross-env, dotenv (+35 more)

### Community 5 - "scripts"
Cohesion: 0.05
Nodes (42): description, devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react (+34 more)

### Community 6 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 7 - "security.ts"
Cohesion: 0.15
Nodes (27): deviceOf(), dynamic, POST(), dynamic, POST(), dynamic, GET(), PURPOSES (+19 more)

### Community 8 - "keys.ts"
Cohesion: 0.05
Nodes (63): dynamic, LoginPage(), metadata, safeNext(), dynamic, MePage(), metadata, art() (+55 more)

### Community 9 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (43): ARM, Crate(), Gramophone(), HORN, PLATTER, reduced(), TONE, toPlayable() (+35 more)

### Community 10 - "jsonld.tsx"
Cohesion: 0.13
Nodes (21): GET(), revalidate, robots(), metadata, revalidate, generateMetadata(), MenuPage(), revalidate (+13 more)

### Community 11 - "HarborHero.tsx"
Cohesion: 0.23
Nodes (10): Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key(), MenuKey() (+2 more)

### Community 12 - "relativeUrl"
Cohesion: 0.22
Nodes (13): dynamic, metadata, ReportsRoom(), asMedia(), mediaAbsoluteUrl(), ORIGIN, relativeUrl(), thumb() (+5 more)

### Community 13 - "home/data.ts"
Cohesion: 0.17
Nodes (15): dynamic, HomeRoom(), metadata, HomePage(), getShelf(), idOf(), Pick, SeasonSheet (+7 more)

### Community 14 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 15 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+5 more)

### Community 16 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (23): ArticlePage(), generateMetadata(), generateStaticParams(), revalidate, MediaLike, formatDate(), ArticleBar(), BackToJournal() (+15 more)

### Community 17 - "PricesRoom.tsx"
Cohesion: 0.24
Nodes (14): faMoney(), MoneyInput(), BulkSheet(), dayOf(), LogSheet(), money(), Prices, pricesOf() (+6 more)

### Community 18 - "persian.ts"
Cohesion: 0.13
Nodes (19): revalidate, ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, toFaDigits(), weekday, Card() (+11 more)

### Community 19 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (18): CLAUDE.md (project instructions for Claude), Never invent café facts (prices, address, hours), Secrets and per-developer local data rules, docker-compose.yml (local infra), SeaweedFS S3 gateway service (:8333), S3-compatible object storage for images/audio (access-checked voice file route), packages/tokens (colour/type/space/motion tokens), Design language v2 doc (+10 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (16): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod) (+8 more)

### Community 21 - "qr.ts"
Cohesion: 0.15
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 22 - "VoiceRecorder.tsx"
Cohesion: 0.06
Nodes (58): metadata, formatDayMonth(), formatDuration(), flush(), getSource(), optedOut(), queue, sessionId() (+50 more)

### Community 23 - "Logbook.tsx"
Cohesion: 0.36
Nodes (8): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), weekday()

### Community 25 - "faNum"
Cohesion: 0.14
Nodes (19): ShopWindow(), faNum(), Sheet(), Toast, useDialog(), useToast(), LayerDesigner(), Slider() (+11 more)

### Community 26 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.14
Nodes (26): «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), DailyStats (nightly rollup of raw events) (+18 more)

### Community 27 - "contracts/src/index.ts"
Cohesion: 0.21
Nodes (10): VOICE_LIMITS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, spamGuard, SurveyResponseInput, validateAnswers(), VoiceSubmission (+2 more)

### Community 28 - "Architecture doc"
Cohesion: 0.16
Nodes (14): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, i18n / RTL (Persian default locale, clean URLs, logical properties), Payload DB-backed job queue (notifyVoice, purgeAnalytics), Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks) (+6 more)

### Community 29 - "[locale]/layout.tsx"
Cohesion: 0.07
Nodes (36): metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin (+28 more)

### Community 30 - "prices/data.ts"
Cohesion: 0.21
Nodes (10): dynamic, metadata, PricesPage(), getPriceBook(), PriceBook, PriceLine, PriceLog, PriceSection (+2 more)

### Community 31 - "contracts/package.json"
Cohesion: 0.12
Nodes (15): dependencies, zod, description, devDependencies, vitest, exports, ./constants, vitest (+7 more)

### Community 32 - "normalizeFa"
Cohesion: 0.38
Nodes (7): formatSlug(), slugField(), normalizeFa(), searchKey(), toLatinDigits(), slugify(), Picker()

### Community 33 - "breadcrumbJsonLd"
Cohesion: 0.19
Nodes (18): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+10 more)

### Community 34 - "results.ts"
Cohesion: 0.16
Nodes (16): Embed(), parseEmbed(), Provider, PublicQuestion, aggregateSurvey(), answersOf(), csvCell(), QuestionResult (+8 more)

### Community 35 - "surveys/queries.ts"
Cohesion: 0.22
Nodes (12): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+4 more)

### Community 36 - "Crate.tsx"
Cohesion: 0.31
Nodes (7): AddSheet(), Crate(), move(), toneOf(), TONES, Turntable(), useDeck()

### Community 37 - "SurveyResults.tsx"
Cohesion: 0.60
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 38 - "globals.ts"
Cohesion: 0.32
Nodes (6): guardFields(), allowField(), group, HomePage, SiteSettings, HOME_SECTION_LABELS

### Community 39 - "access.ts"
Cohesion: 0.21
Nodes (11): AnalyticsEvents, allow(), isStaff(), MEDIA_KEYS, nobody(), publishedOrStaff(), staffField(), userOf() (+3 more)

### Community 40 - "payload.config.ts"
Cohesion: 0.24
Nodes (9): Authors, group, JournalCategories, Tags, notifyVoiceTask, purgeAnalyticsTask, MenuCategories, dirname (+1 more)

### Community 41 - "MenuItems.ts"
Cohesion: 0.25
Nodes (6): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), ITEM_STATUS

### Community 42 - "jalali.ts"
Cohesion: 0.10
Nodes (39): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+31 more)

### Community 43 - "Voices.ts"
Cohesion: 0.19
Nodes (10): href(), JOURNAL_LISTS, revalidateSite(), SLEEVE_TONES, Tracks, audit, privateField(), Voices (+2 more)

### Community 44 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.12
Nodes (16): Adding a staff area: key -> door -> room -> collection access, Adding future modules (store, artists, events, membership), First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview) (+8 more)

### Community 45 - "next.config.ts"
Cohesion: 0.33
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 46 - "Posts.ts"
Cohesion: 0.15
Nodes (13): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+5 more)

### Community 47 - "SectionOrder.tsx"
Cohesion: 0.60
Nodes (4): glide(), HOLDS, label(), SectionOrder()

### Community 51 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 53 - "Notebook.tsx"
Cohesion: 0.14
Nodes (20): dynamic, metadata, SITE, SurveysRoom(), DraftQuestion, getNotebook(), NoteSurvey, QType (+12 more)

### Community 54 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 55 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 56 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 58 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (58): formatPrice(), Desk, DeskCategory, DeskItem, blank(), ING, INK_HEX, MenuDesk() (+50 more)

### Community 61 - "Users.ts"
Cohesion: 0.18
Nodes (12): SECURE_COOKIES, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL (+4 more)

### Community 63 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 67 - "payload.ts"
Cohesion: 0.16
Nodes (16): dynamic, JournalRoom(), metadata, Block, getStoryBody(), getWritingDesk(), idOf(), Sheet (+8 more)

### Community 68 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 89 - "Surveys.ts"
Cohesion: 0.29
Nodes (5): common, options, questionBlocks, surveyResultsAccess, Surveys

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **364 isolated node(s):** `dirname`, `httpsSite`, `csp`, `securityHeaders`, `nextConfig` (+359 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `breadcrumbJsonLd`, `SignboardRoom.tsx`, `surveys/queries.ts`, `session.ts`, `payload.ts`, `security.ts`, `keys.ts`, `jsonld.tsx`, `relativeUrl`, `home/data.ts`, `journal/[slug]/page.tsx`, `Notebook.tsx`, `VoiceRecorder.tsx`, `MenuDesk.tsx`, `[locale]/layout.tsx`, `prices/data.ts`?**
  _High betweenness centrality (0.123) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `getPayloadClient`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `اتاق‌ها (staff rooms, one per door)`, `کار تیمی (Team workflow guide)`, `faNum`, `MenuDesk.tsx`, `Architecture doc`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `persian.ts` to `normalizeFa`, `breadcrumbJsonLd`, `surveys/queries.ts`, `session.ts`, `Gramophone.tsx`, `jalali.ts`, `jsonld.tsx`, `home/data.ts`, `journal/[slug]/page.tsx`, `VoiceRecorder.tsx`, `MenuDesk.tsx`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **What connects `dirname`, `httpsSite`, `csp` to the rest of the system?**
  _364 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `getPayloadClient` be split into smaller, more focused modules?**
  _Cohesion score 0.10787942887361185 - nodes in this community are weakly interconnected._
- **Should `WritingDesk.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11264367816091954 - nodes in this community are weakly interconnected._