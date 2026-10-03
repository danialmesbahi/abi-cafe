# Graph Report - Abi Cafe  (2026-10-04)

## Corpus Check
- 231 files · ~109,493 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1321 nodes · 3173 edges · 88 communities (80 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 81 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8b2b526d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- getPayloadClient
- menu/data.ts
- WritingDesk.tsx
- holds
- dependencies
- scripts
- compilerOptions
- security.ts
- KeyBoard.tsx
- player.ts
- absolute
- HarborHero.tsx
- session.ts
- PricesRoom.tsx
- scripts
- اتاق‌ها (staff rooms, one per door)
- relativeUrl
- SurveyRunner.tsx
- Crate.tsx
- CLAUDE.md (project instructions for Claude)
- README.md
- qr.ts
- src/constants.ts
- VoiceRecorder.tsx
- migrations/index.ts
- faNum
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- [slug]/route.ts
- Architecture doc
- SailNav.tsx
- journal/[slug]/page.tsx
- contracts/package.json
- seed.ts
- toFaDigits
- surveys/data.ts
- surveys/queries.ts
- keys.ts
- persian.ts
- counter/page.tsx
- access.ts
- payload.config.ts
- next.config.ts
- counter.spec.ts
- MenuItems.ts
- proxy.ts
- SurveyResults.tsx
- Posts.ts
- Embed.tsx
- [locale]/page.tsx
- fonts.ts
- reports/page.tsx
- Insights.tsx
- today/data.ts
- Notebook.tsx
- tokens/package.json
- import-music.ts
- [...slug]/route.ts
- Booth.tsx
- MenuDesk.tsx
- [locale]/layout.tsx
- Surveys.ts
- Users.ts
- SignboardRoom.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- (payload)/layout.tsx
- ModerationPanel.tsx
- Postmark.tsx
- menu/actions.ts
- tokens/src/index.ts
- privacy/page.tsx
- a11y.spec.ts
- [[...segments]]/not-found.tsx
- [[...segments]]/page.tsx
- home/data.ts
- Voices.ts

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 108 edges
2. `actor()` - 43 edges
3. `toFaDigits()` - 38 edges
4. `say()` - 38 edges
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

## Communities (88 total, 8 thin omitted)

### Community 0 - "getPayloadClient"
Cohesion: 0.18
Nodes (33): getPayloadClient, saveWindowAction(), deleteStoryAction(), deleteCategoryAction(), deleteItemAction(), reorderCategoriesAction(), reorderItemsAction(), saveCategoryAction() (+25 more)

### Community 1 - "menu/data.ts"
Cohesion: 0.15
Nodes (17): dynamic, JournalRoom(), metadata, Desk, getWritingDesk(), idOf(), Sheet, Desk (+9 more)

### Community 2 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (31): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+23 more)

### Community 3 - "holds"
Cohesion: 0.11
Nodes (28): dynamic, MePage(), metadata, dynamic, MenuRoom(), metadata, dynamic, metadata (+20 more)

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
Cohesion: 0.16
Nodes (25): deviceOf(), dynamic, POST(), POST(), dynamic, GET(), PURPOSES, downsample() (+17 more)

### Community 8 - "KeyBoard.tsx"
Cohesion: 0.18
Nodes (18): [path = '/', name = 'page'], createPersonAction(), keeper(), resetPasswordAction(), say(), setActiveAction(), setKeysAction(), tempPassword() (+10 more)

### Community 9 - "player.ts"
Cohesion: 0.12
Nodes (22): ARM, CrateRail(), Gramophone(), PLATTER, TONE, MiniPlayer(), RecordVM, AudioKind (+14 more)

### Community 10 - "absolute"
Cohesion: 0.21
Nodes (13): GET(), revalidate, robots(), JournalPage(), generateMetadata(), MenuPage(), revalidate, VoicesPage() (+5 more)

### Community 11 - "HarborHero.tsx"
Cohesion: 0.23
Nodes (10): Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key(), MenuKey() (+2 more)

### Community 12 - "session.ts"
Cohesion: 0.15
Nodes (19): dynamic, LoginPage(), metadata, safeNext(), forgetRate(), ActionResult, audit(), changePasswordAction() (+11 more)

### Community 13 - "PricesRoom.tsx"
Cohesion: 0.13
Nodes (23): dynamic, metadata, PricesPage(), toLatinDigits(), getPriceBook(), PriceBook, PriceLine, PriceLog (+15 more)

### Community 14 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 15 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.15
Nodes (17): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), DailyStats (nightly rollup of raw events), SiteSettings hoursExceptions (closures, special hours), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron) (+9 more)

### Community 16 - "relativeUrl"
Cohesion: 0.19
Nodes (13): asMedia(), MediaLike, ORIGIN, relativeUrl(), BlockNode, FigureFields, GalleryFields, QAFields (+5 more)

### Community 17 - "SurveyRunner.tsx"
Cohesion: 0.18
Nodes (15): useSitePath(), AnalyticsTracker(), flush(), getSource(), optedOut(), queue, sessionId(), setSource() (+7 more)

### Community 18 - "Crate.tsx"
Cohesion: 0.20
Nodes (15): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+7 more)

### Community 19 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.13
Nodes (27): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CLAUDE.md (project instructions for Claude), graphify usage rules (query first, update after code changes), Never invent café facts (prices, address, hours), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc (+19 more)

### Community 20 - "README.md"
Cohesion: 0.16
Nodes (13): CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route), Postgres via Payload Drizzle adapter (push in dev, migrations in prod) (+5 more)

### Community 21 - "qr.ts"
Cohesion: 0.15
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 22 - "src/constants.ts"
Cohesion: 0.19
Nodes (16): metadata, revalidate, VoiceRoom(), MOOD_INK, MOOD_LABELS, VoiceStatus, getPublicVoices(), PublicVoice (+8 more)

### Community 23 - "VoiceRecorder.tsx"
Cohesion: 0.22
Nodes (12): metadata, analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress() (+4 more)

### Community 25 - "faNum"
Cohesion: 0.19
Nodes (16): normalizeFa(), ShopWindow(), faNum(), Sheet(), Toast, useDialog(), useToast(), AnnounceSheet() (+8 more)

### Community 26 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+9 more)

### Community 27 - "[slug]/route.ts"
Cohesion: 0.17
Nodes (14): dynamic, ANALYTICS_EVENTS, QuestionShape, ratingBounds(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema, spamGuard (+6 more)

### Community 28 - "Architecture doc"
Cohesion: 0.22
Nodes (11): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+3 more)

### Community 29 - "SailNav.tsx"
Cohesion: 0.21
Nodes (8): HeaderShell(), NAV, NavKey, SailNav(), SiteFooter(), SiteHeader(), Lenj(), Logo()

### Community 30 - "journal/[slug]/page.tsx"
Cohesion: 0.18
Nodes (15): ArticlePage(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar(), BackToJournal() (+7 more)

### Community 31 - "contracts/package.json"
Cohesion: 0.12
Nodes (15): dependencies, zod, description, devDependencies, vitest, exports, ./constants, vitest (+7 more)

### Community 32 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+5 more)

### Community 33 - "toFaDigits"
Cohesion: 0.19
Nodes (17): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+9 more)

### Community 34 - "surveys/data.ts"
Cohesion: 0.16
Nodes (19): dynamic, metadata, SITE, SurveysRoom(), getNotebook(), NoteSurvey, toDraft(), aggregateSurvey() (+11 more)

### Community 35 - "surveys/queries.ts"
Cohesion: 0.20
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 36 - "keys.ts"
Cohesion: 0.14
Nodes (19): dynamic, KeysPage(), metadata, guardFields(), PersonVM, Door, doorsFor(), fa() (+11 more)

### Community 37 - "persian.ts"
Cohesion: 0.25
Nodes (5): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday

### Community 38 - "counter/page.tsx"
Cohesion: 0.17
Nodes (14): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+6 more)

### Community 39 - "access.ts"
Cohesion: 0.23
Nodes (10): allow(), isStaff(), MEDIA_KEYS, nobody(), publishedOrStaff(), staffField(), userOf(), PriceChanges (+2 more)

### Community 40 - "payload.config.ts"
Cohesion: 0.15
Nodes (15): AnalyticsEvents, Authors, group, JournalCategories, Tags, notifyVoiceTask, purgeAnalyticsTask, Media (+7 more)

### Community 41 - "next.config.ts"
Cohesion: 0.33
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 42 - "counter.spec.ts"
Cohesion: 0.24
Nodes (5): adminApi(), BASE, KEEPER, ROOMS, created

### Community 43 - "MenuItems.ts"
Cohesion: 0.18
Nodes (10): href(), JOURNAL_LISTS, revalidateSite(), DAILY, MenuItems, DIET_TAGS, ITEM_STATUS, SLEEVE_TONES (+2 more)

### Community 44 - "proxy.ts"
Cohesion: 0.23
Nodes (10): defaultLocale, Locale, localeMeta, locales, config, holdsKeeperKey(), proxy(), tokenClaims() (+2 more)

### Community 45 - "SurveyResults.tsx"
Cohesion: 0.60
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 46 - "Posts.ts"
Cohesion: 0.17
Nodes (12): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+4 more)

### Community 47 - "Embed.tsx"
Cohesion: 0.67
Nodes (3): Embed(), parseEmbed(), Provider

### Community 48 - "[locale]/page.tsx"
Cohesion: 0.23
Nodes (8): HomePage(), revalidate, EMBLEM_ART, DAY_FA, OpeningHours(), SpotlightWall(), getHomePage, getSiteSettings

### Community 49 - "fonts.ts"
Cohesion: 0.20
Nodes (8): metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 50 - "reports/page.tsx"
Cohesion: 0.19
Nodes (14): dynamic, metadata, ReportsRoom(), Drizzle, getLogbook(), Logbook, Row, dayLabel() (+6 more)

### Community 51 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 52 - "today/data.ts"
Cohesion: 0.24
Nodes (9): dynamic, metadata, TodayRoom(), tehranDate(), tehranDayLine(), Board, BoardCategory, BoardItem (+1 more)

### Community 53 - "Notebook.tsx"
Cohesion: 0.21
Nodes (11): DraftQuestion, QType, blankQ(), Builder(), dayOf(), MOOD_HEX, Notebook(), setStatus() (+3 more)

### Community 54 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 55 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 56 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 57 - "Booth.tsx"
Cohesion: 0.12
Nodes (19): formatDayMonth(), formatDuration(), Booth(), decide(), saveWords(), EraseButton(), MOOD_HEX, Pile (+11 more)

### Community 58 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (60): formatPrice(), searchKey(), faMoney(), blank(), ING, INK_HEX, LayerDesigner(), MenuDesk() (+52 more)

### Community 59 - "[locale]/layout.tsx"
Cohesion: 0.20
Nodes (13): metadata, revalidate, generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), DAY_MAP (+5 more)

### Community 60 - "Surveys.ts"
Cohesion: 0.22
Nodes (8): formatSlug(), slugField(), slugify(), common, options, questionBlocks, surveyResultsAccess, Surveys

### Community 61 - "Users.ts"
Cohesion: 0.18
Nodes (12): SECURE_COOKIES, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL (+4 more)

### Community 62 - "SignboardRoom.tsx"
Cohesion: 0.37
Nodes (9): Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA, Shift (+1 more)

### Community 63 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 67 - "menu/actions.ts"
Cohesion: 0.20
Nodes (11): CategoryDraft, CategoryDraftInput, first(), ItemDraft, ItemDraftInput, money, saveItemAction(), ItemEditor() (+3 more)

### Community 68 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 86 - "home/data.ts"
Cohesion: 0.27
Nodes (9): dynamic, HomeRoom(), metadata, getShelf(), idOf(), Pick, Shelf, Window (+1 more)

### Community 87 - "Voices.ts"
Cohesion: 0.20
Nodes (8): auditHooks(), AuditLog, AuditOptions, audit, privateField(), Voices, PUBLIC_STATUSES, VOICE_STATUS

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **351 isolated node(s):** `dirname`, `httpsSite`, `csp`, `securityHeaders`, `nextConfig` (+346 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `menu/data.ts`, `WritingDesk.tsx`, `holds`, `security.ts`, `KeyBoard.tsx`, `absolute`, `session.ts`, `PricesRoom.tsx`, `relativeUrl`, `Crate.tsx`, `src/constants.ts`, `[slug]/route.ts`, `journal/[slug]/page.tsx`, `toFaDigits`, `surveys/data.ts`, `surveys/queries.ts`, `keys.ts`, `[locale]/page.tsx`, `reports/page.tsx`, `today/data.ts`, `MenuDesk.tsx`, `SignboardRoom.tsx`, `menu/actions.ts`, `home/data.ts`?**
  _High betweenness centrality (0.139) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `getPayloadClient`, `keys.ts`, `proxy.ts`, `today/data.ts`, `README.md`, `faNum`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `Architecture doc`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Why does `Architecture doc` connect `Architecture doc` to `getPayloadClient`, `keys.ts`, `payload.config.ts`, `proxy.ts`, `اتاق‌ها (staff rooms, one per door)`, `CLAUDE.md (project instructions for Claude)`, `README.md`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **What connects `dirname`, `httpsSite`, `csp` to the rest of the system?**
  _351 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `WritingDesk.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10634920634920635 - nodes in this community are weakly interconnected._
- **Should `holds` be split into smaller, more focused modules?**
  _Cohesion score 0.10960960960960961 - nodes in this community are weakly interconnected._