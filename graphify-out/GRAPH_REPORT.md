# Graph Report - Abi Cafe  (2026-10-03)

## Corpus Check
- 227 files · ~107,246 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1297 nodes · 3103 edges · 76 communities (68 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 81 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d5f5cfbe`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- getPayloadClient
- MenuDesk.tsx
- WritingDesk.tsx
- session.ts
- dependencies
- scripts
- compilerOptions
- security.ts
- counter/actions.ts
- player.ts
- absolute
- [locale]/page.tsx
- menu/actions.ts
- PricesRoom.tsx
- scripts
- اتاق‌ها (staff rooms, one per door)
- journal/[slug]/page.tsx
- src/constants.ts
- VoiceLine.tsx
- CLAUDE.md (project instructions for Claude)
- کار تیمی (Team workflow guide)
- qr.ts
- Crate.tsx
- VoiceRecorder.tsx
- migrations/index.ts
- Booth.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- contracts/src/index.ts
- Architecture doc
- SailNav.tsx
- [[...segments]]/not-found.tsx
- contracts/package.json
- seed.ts
- category/[slug]/page.tsx
- surveys/data.ts
- surveys/queries.ts
- keys.ts
- Surveys.ts
- Voices.ts
- access.ts
- payload.config.ts
- toFaDigits
- counter.spec.ts
- MenuItems.ts
- proxy.ts
- SurveyResults.tsx
- content/blocks.ts
- fonts.ts
- Insights.tsx
- [locale]/layout.tsx
- tokens/package.json
- import-music.ts
- [...slug]/route.ts
- menu/data.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- Morning daily job (archive board, expire sold-out, roll up stats)
- [[...segments]]/page.tsx
- (payload)/layout.tsx
- ModerationPanel.tsx
- Postmark.tsx
- tokens/src/index.ts
- privacy/page.tsx
- a11y.spec.ts

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 108 edges
2. `actor()` - 43 edges
3. `say()` - 38 edges
4. `toFaDigits()` - 34 edges
5. `holds()` - 32 edges
6. `requireStaff()` - 29 edges
7. `faNum()` - 27 edges
8. `logRoom()` - 27 edges
9. `relativeUrl()` - 26 edges
10. `CLAUDE.md (project instructions for Claude)` - 24 edges

## Surprising Connections (you probably didn't know these)
- `CLAUDE.md (project instructions for Claude)` --references--> `actor()`  [EXTRACTED]
  CLAUDE.md → apps/web/src/modules/counter/rooms/server.ts
- `Access always checked on the server, not by hiding buttons` --references--> `actor()`  [INFERRED]
  docs/phase2-design-fa.md → apps/web/src/modules/counter/rooms/server.ts
- `Adding future modules (store, artists, events, membership)` --semantically_similar_to--> `Adding a staff area: key -> door -> room -> collection access`  [INFERRED] [semantically similar]
  docs/architecture.md → CLAUDE.md
- `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)` --semantically_similar_to--> `Never invent café facts (prices, address, hours)`  [INFERRED] [semantically similar]
  docs/team-workflow-fa.md → CLAUDE.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Nothing fabricated is published`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Shared hot-spot files requiring coordination** — apps_web_src_payload_config, apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_proxy, apps_web_next_config, docs_architecture_packages_tokens [EXTRACTED 1.00]
- **Adding a staff area: key, door, room, actor guard** — apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_modules_counter_rooms_server_actor, claude_adding_area_procedure, docs_architecture_adding_future_modules, docs_phase2_design_fa_access_keys [INFERRED 0.85]
- **Today-only state that expires by Tehran date** — docs_phase2_design_fa_today_expiry_principle, docs_phase2_design_fa_menuitems_soldout, docs_phase2_design_fa_todayboard, docs_staff_guide_fa_chalkboard_room, apps_web_src_lib_tehran [INFERRED 0.85]

## Communities (76 total, 8 thin omitted)

### Community 0 - "getPayloadClient"
Cohesion: 0.21
Nodes (27): getPayloadClient, saveWindowAction(), adjust(), bulkPriceAction(), clean(), setPriceAction(), actor(), Done (+19 more)

### Community 1 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (64): ARABIC_TO_PERSIAN, formatPrice(), jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), toLatinDigits() (+56 more)

### Community 2 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (35): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+27 more)

### Community 3 - "session.ts"
Cohesion: 0.06
Nodes (59): dynamic, HomeRoom(), metadata, dynamic, JournalRoom(), metadata, dynamic, KeysPage() (+51 more)

### Community 4 - "dependencies"
Cohesion: 0.05
Nodes (43): @abi/contracts, @abi/tokens, dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, cross-env, dotenv (+35 more)

### Community 5 - "scripts"
Cohesion: 0.05
Nodes (41): description, devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react (+33 more)

### Community 6 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 7 - "security.ts"
Cohesion: 0.16
Nodes (25): deviceOf(), dynamic, POST(), POST(), dynamic, GET(), PURPOSES, downsample() (+17 more)

### Community 8 - "counter/actions.ts"
Cohesion: 0.08
Nodes (40): [path = '/', name = 'page'], dynamic, LoginPage(), metadata, safeNext(), forgetRate(), ActionResult, audit() (+32 more)

### Community 9 - "player.ts"
Cohesion: 0.12
Nodes (22): ARM, CrateRail(), Gramophone(), PLATTER, TONE, MiniPlayer(), RecordVM, AudioKind (+14 more)

### Community 10 - "absolute"
Cohesion: 0.17
Nodes (15): GET(), revalidate, robots(), generateMetadata(), MenuPage(), revalidate, metadata, revalidate (+7 more)

### Community 11 - "[locale]/page.tsx"
Cohesion: 0.16
Nodes (12): HomePage(), revalidate, EMBLEM_ART, Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART (+4 more)

### Community 12 - "menu/actions.ts"
Cohesion: 0.15
Nodes (17): CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), first(), ItemDraft, ItemDraftInput, money (+9 more)

### Community 13 - "PricesRoom.tsx"
Cohesion: 0.06
Nodes (50): asMedia(), MediaLike, ORIGIN, relativeUrl(), tehranDate(), Embed(), parseEmbed(), Provider (+42 more)

### Community 14 - "scripts"
Cohesion: 0.10
Nodes (20): description, engines, node, name, private, scripts, build, dev (+12 more)

### Community 15 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 16 - "journal/[slug]/page.tsx"
Cohesion: 0.18
Nodes (15): ArticlePage(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), ArticleBar(), BackToJournal(), ReadSentinel() (+7 more)

### Community 17 - "src/constants.ts"
Cohesion: 0.16
Nodes (17): flush(), getSource(), optedOut(), queue, sessionId(), track(), Answers, Stage (+9 more)

### Community 18 - "VoiceLine.tsx"
Cohesion: 0.23
Nodes (12): formatDayMonth(), formatDuration(), seekVoice, toggleVoice(), VoiceLine(), MOOD_INK, MOOD_LABELS, THEME_LABELS (+4 more)

### Community 19 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (18): CLAUDE.md (project instructions for Claude), Never invent café facts (prices, address, hours), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+10 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (18): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), csp, dirname, httpsSite, nextConfig (+10 more)

### Community 21 - "qr.ts"
Cohesion: 0.15
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 22 - "Crate.tsx"
Cohesion: 0.20
Nodes (15): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+7 more)

### Community 23 - "VoiceRecorder.tsx"
Cohesion: 0.19
Nodes (13): metadata, analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress() (+5 more)

### Community 25 - "Booth.tsx"
Cohesion: 0.05
Nodes (59): getShelf(), idOf(), Pick, Shelf, thumb(), Window, ShopWindow(), faNum() (+51 more)

### Community 26 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+9 more)

### Community 27 - "contracts/src/index.ts"
Cohesion: 0.16
Nodes (14): dynamic, LIMIT_SCALE, ANALYTICS_EVENTS, ratingBounds(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema, spamGuard (+6 more)

### Community 28 - "Architecture doc"
Cohesion: 0.16
Nodes (16): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Modular monolith (Next.js 16 + Payload 3 in one process) (+8 more)

### Community 29 - "SailNav.tsx"
Cohesion: 0.17
Nodes (11): useSitePath(), AnalyticsTracker(), setSource(), HeaderShell(), NAV, NavKey, SailNav(), SiteFooter() (+3 more)

### Community 31 - "contracts/package.json"
Cohesion: 0.12
Nodes (15): dependencies, zod, description, devDependencies, vitest, exports, ./constants, vitest (+7 more)

### Community 32 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+5 more)

### Community 33 - "category/[slug]/page.tsx"
Cohesion: 0.42
Nodes (8): CategoryPage(), generateMetadata(), generateStaticParams(), revalidate, JournalPage(), breadcrumbJsonLd(), getJournalCategories(), getPosts()

### Community 34 - "surveys/data.ts"
Cohesion: 0.19
Nodes (17): getNotebook(), NoteSurvey, toDraft(), PublicQuestion, aggregateSurvey(), answersOf(), csvCell(), QuestionResult (+9 more)

### Community 35 - "surveys/queries.ts"
Cohesion: 0.22
Nodes (12): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+4 more)

### Community 36 - "keys.ts"
Cohesion: 0.15
Nodes (23): guardFields(), Door, doorsFor(), fa(), allowField(), audit, guardDelete(), guardKeepers() (+15 more)

### Community 37 - "Surveys.ts"
Cohesion: 0.23
Nodes (8): formatSlug(), slugField(), slugify(), common, options, questionBlocks, surveyResultsAccess, Surveys

### Community 38 - "Voices.ts"
Cohesion: 0.19
Nodes (10): href(), revalidateSite(), SLEEVE_TONES, Tracks, audit, privateField(), Voices, PUBLIC_STATUSES (+2 more)

### Community 39 - "access.ts"
Cohesion: 0.16
Nodes (15): readingMinutes(), AnalyticsEvents, audit, computeReadingTime(), allow(), isStaff(), MEDIA_KEYS, nobody() (+7 more)

### Community 40 - "payload.config.ts"
Cohesion: 0.16
Nodes (14): Posts, Authors, group, JournalCategories, Tags, AuditLog, notifyVoiceTask, purgeAnalyticsTask (+6 more)

### Community 41 - "toFaDigits"
Cohesion: 0.29
Nodes (8): metadata, revalidate, formatDate(), toFaDigits(), JournalIndex(), PostCard(), Question(), VoiceRoom()

### Community 42 - "counter.spec.ts"
Cohesion: 0.24
Nodes (5): adminApi(), BASE, KEEPER, ROOMS, created

### Community 43 - "MenuItems.ts"
Cohesion: 0.25
Nodes (6): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), ITEM_STATUS

### Community 44 - "proxy.ts"
Cohesion: 0.22
Nodes (11): defaultLocale, Locale, localeMeta, locales, config, holdsKeeperKey(), proxy(), tokenClaims() (+3 more)

### Community 45 - "SurveyResults.tsx"
Cohesion: 0.60
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 46 - "content/blocks.ts"
Cohesion: 0.29
Nodes (6): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock

### Community 49 - "fonts.ts"
Cohesion: 0.20
Nodes (8): metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 51 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 52 - "[locale]/layout.tsx"
Cohesion: 0.24
Nodes (11): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), DAY_MAP, JsonLd(), SITE_ID (+3 more)

### Community 54 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 55 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 56 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 59 - "menu/data.ts"
Cohesion: 0.19
Nodes (14): Sheet, Desk, DeskCategory, DeskImage, DeskItem, getDesk(), toDeskImage(), CrateRecord (+6 more)

### Community 61 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 62 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (9): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement) (+1 more)

### Community 68 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **346 isolated node(s):** `dirname`, `httpsSite`, `csp`, `securityHeaders`, `nextConfig` (+341 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `MenuDesk.tsx`, `WritingDesk.tsx`, `session.ts`, `security.ts`, `counter/actions.ts`, `absolute`, `[locale]/page.tsx`, `menu/actions.ts`, `PricesRoom.tsx`, `journal/[slug]/page.tsx`, `VoiceLine.tsx`, `Crate.tsx`, `Booth.tsx`, `contracts/src/index.ts`, `category/[slug]/page.tsx`, `surveys/data.ts`, `surveys/queries.ts`, `keys.ts`, `[locale]/layout.tsx`, `menu/data.ts`?**
  _High betweenness centrality (0.125) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `getPayloadClient`, `keys.ts`, `proxy.ts`, `PricesRoom.tsx`, `کار تیمی (Team workflow guide)`, `Booth.tsx`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `Architecture doc`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Why does `holds()` connect `keys.ts` to `getPayloadClient`, `session.ts`, `Surveys.ts`, `Voices.ts`, `access.ts`, `menu/actions.ts`, `PricesRoom.tsx`, `Booth.tsx`, `menu/data.ts`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **What connects `dirname`, `httpsSite`, `csp` to the rest of the system?**
  _346 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `MenuDesk.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.052100840336134456 - nodes in this community are weakly interconnected._
- **Should `WritingDesk.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._