# Graph Report - Abi Cafe  (2026-10-04)

## Corpus Check
- 258 files · ~126,249 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1457 nodes · 3566 edges · 87 communities (78 shown, 9 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 83 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dd8643e5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- getPayloadClient
- [slug]/page/[n]/page.tsx
- WritingDesk.tsx
- journal/[slug]/page.tsx
- dependencies
- scripts
- compilerOptions
- security.ts
- keys.ts
- pwa.ts
- Surveys.ts
- HarborHero.tsx
- Logbook.tsx
- ShopWindow.tsx
- scripts
- seed.ts
- jsonld.tsx
- PricesRoom.tsx
- toFaDigits
- CLAUDE.md (project instructions for Claude)
- کار تیمی (Team workflow guide)
- qr.ts
- DoorLogin.tsx
- Users.ts
- migrations/index.ts
- [slug]/route.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- faNum
- Architecture doc
- Voices.ts
- SignboardRoom.tsx
- contracts/package.json
- persian.ts
- session.ts
- results.ts
- surveys/queries.ts
- Gramophone.tsx
- Notebook.tsx
- MenuItems.ts
- access.ts
- payload.config.ts
- VoiceRecorder.tsx
- menu/queries.ts
- [...slug]/route.ts
- اتاق‌ها (staff rooms, one per door)
- [locale]/page.tsx
- Posts.ts
- MenuDesk
- Tracks.ts
- MenuDesk.tsx
- manifest.webmanifest/route.ts
- Insights.tsx
- next.config.ts
- Crate.tsx
- tokens/package.json
- import-music.ts
- counter/page.tsx
- (payload)/layout.tsx
- surveys-and-seo.test.ts
- ModerationPanel.tsx
- Postmark.tsx
- menu/data.ts
- tokens/src/index.ts
- privacy/page.tsx
- a11y.spec.ts
- [[...segments]]/page.tsx
- proxy.ts
- [locale]/layout.tsx
- normalizeFa
- shot.mjs
- persianText.ts

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 108 edges
2. `toFaDigits()` - 50 edges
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

## Communities (87 total, 9 thin omitted)

### Community 0 - "getPayloadClient"
Cohesion: 0.12
Nodes (50): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, CategoryDraft (+42 more)

### Community 1 - "[slug]/page/[n]/page.tsx"
Cohesion: 0.17
Nodes (16): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+8 more)

### Community 2 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (29): blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey(), Run (+21 more)

### Community 3 - "journal/[slug]/page.tsx"
Cohesion: 0.21
Nodes (12): ArticlePage(), generateMetadata(), generateStaticParams(), revalidate, ArticleBar(), BackToJournal(), ReadSentinel(), ShareBar() (+4 more)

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
Nodes (26): deviceOf(), dynamic, POST(), POST(), dynamic, GET(), PURPOSES, downsample() (+18 more)

### Community 8 - "keys.ts"
Cohesion: 0.12
Nodes (33): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+25 more)

### Community 9 - "pwa.ts"
Cohesion: 0.32
Nodes (9): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+1 more)

### Community 10 - "Surveys.ts"
Cohesion: 0.14
Nodes (15): href(), locales, formatSlug(), slugField(), JOURNAL_LISTS, revalidateSite(), Authors, group (+7 more)

### Community 11 - "HarborHero.tsx"
Cohesion: 0.23
Nodes (10): Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key(), MenuKey() (+2 more)

### Community 12 - "Logbook.tsx"
Cohesion: 0.36
Nodes (8): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), weekday()

### Community 13 - "ShopWindow.tsx"
Cohesion: 0.18
Nodes (14): Pick, Shelf, Window, glide(), HOLDS, label(), SectionOrder(), Picker() (+6 more)

### Community 14 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 15 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+5 more)

### Community 16 - "jsonld.tsx"
Cohesion: 0.17
Nodes (19): robots(), JournalPage(), metadata, revalidate, MenuPage(), revalidate, metadata, revalidate (+11 more)

### Community 17 - "PricesRoom.tsx"
Cohesion: 0.15
Nodes (19): dynamic, metadata, PricesPage(), faMoney(), PriceBook, PriceLine, PriceLog, BulkSheet() (+11 more)

### Community 18 - "toFaDigits"
Cohesion: 0.27
Nodes (12): toFaDigits(), Card(), SeasonFeature(), SeasonLeft(), SeasonPick, two(), useNow(), SeasonVM (+4 more)

### Community 19 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.13
Nodes (20): CLAUDE.md (project instructions for Claude), Never invent café facts (prices, address, hours), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Hero «بندر آبی» (Bushehr seafront, sky follows the hour) (+12 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.15
Nodes (18): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), Secrets and per-developer local data rules, docker-compose.yml (local infra), Postgres 17 service (:5433) (+10 more)

### Community 21 - "qr.ts"
Cohesion: 0.15
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 22 - "DoorLogin.tsx"
Cohesion: 0.21
Nodes (7): dynamic, LoginPage(), metadata, safeNext(), DoorLogin(), Eye(), JsFlag()

### Community 23 - "Users.ts"
Cohesion: 0.22
Nodes (10): SECURE_COOKIES, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL (+2 more)

### Community 25 - "[slug]/route.ts"
Cohesion: 0.18
Nodes (13): dynamic, QuestionShape, ratingBounds(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema, spamGuard, SurveyResponseInput (+5 more)

### Community 26 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+9 more)

### Community 27 - "faNum"
Cohesion: 0.19
Nodes (13): faNum(), Slider(), Board, BoardItem, AnnounceSheet(), IDEAS, Live, NoteSheet() (+5 more)

### Community 28 - "Architecture doc"
Cohesion: 0.14
Nodes (17): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants) (+9 more)

### Community 29 - "Voices.ts"
Cohesion: 0.20
Nodes (8): auditHooks(), AuditLog, AuditOptions, audit, privateField(), Voices, PUBLIC_STATUSES, VOICE_STATUS

### Community 30 - "SignboardRoom.tsx"
Cohesion: 0.24
Nodes (14): dynamic, metadata, SettingsRoom(), saveSignboardAction(), getSignboard(), Signboard, fa(), SignboardRoom() (+6 more)

### Community 31 - "contracts/package.json"
Cohesion: 0.12
Nodes (15): dependencies, zod, description, devDependencies, vitest, exports, ./constants, vitest (+7 more)

### Community 32 - "persian.ts"
Cohesion: 0.21
Nodes (8): ARABIC_TO_PERSIAN, formatDate(), jalaliLong, jalaliShort, numberFmt, weekday, JournalIndex(), PostCard()

### Community 33 - "session.ts"
Cohesion: 0.09
Nodes (37): dynamic, HomeRoom(), metadata, dynamic, KeysPage(), metadata, dynamic, MePage() (+29 more)

### Community 34 - "results.ts"
Cohesion: 0.20
Nodes (12): NoteSurvey, Bar(), fa(), MOOD_FA, SurveyResults(), answersOf(), csvCell(), QuestionResult (+4 more)

### Community 35 - "surveys/queries.ts"
Cohesion: 0.21
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 36 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (43): ARM, Crate(), Gramophone(), HORN, PLATTER, reduced(), TONE, toPlayable() (+35 more)

### Community 37 - "Notebook.tsx"
Cohesion: 0.13
Nodes (20): dynamic, metadata, SITE, SurveysRoom(), DraftQuestion, getNotebook(), QType, toDraft() (+12 more)

### Community 38 - "MenuItems.ts"
Cohesion: 0.18
Nodes (10): guardFields(), allowField(), DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), DIET_TAGS (+2 more)

### Community 39 - "access.ts"
Cohesion: 0.21
Nodes (11): AnalyticsEvents, allow(), isStaff(), MEDIA_KEYS, nobody(), publishedOrStaff(), staffField(), userOf() (+3 more)

### Community 40 - "payload.config.ts"
Cohesion: 0.17
Nodes (9): Args, notifyVoiceTask, purgeAnalyticsTask, group, HomePage, SiteSettings, dirname, useS3 (+1 more)

### Community 41 - "VoiceRecorder.tsx"
Cohesion: 0.06
Nodes (56): metadata, formatDayMonth(), formatDuration(), flush(), getSource(), optedOut(), queue, sessionId() (+48 more)

### Community 42 - "menu/queries.ts"
Cohesion: 0.06
Nodes (71): dynamic, metadata, TodayRoom(), addMonths(), BREAKS, d2g(), d2j(), daysBetween() (+63 more)

### Community 43 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 44 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.16
Nodes (16): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), QrCodes collection (table/poster codes for analytics), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement) (+8 more)

### Community 45 - "[locale]/page.tsx"
Cohesion: 0.24
Nodes (9): GET(), revalidate, generateMetadata(), HomePage(), revalidate, formatPrice(), getMenu(), SpotlightWall() (+1 more)

### Community 46 - "Posts.ts"
Cohesion: 0.20
Nodes (10): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+2 more)

### Community 47 - "MenuDesk"
Cohesion: 0.50
Nodes (4): blank(), MenuDesk(), moveCat(), moveItem()

### Community 48 - "Tracks.ts"
Cohesion: 0.50
Nodes (3): SLEEVE_TONES, Tracks, AUDIO_MIME_TYPES

### Community 49 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (60): Desk, DeskCategory, DeskItem, ING, INK_HEX, ItemEditor(), remove(), save() (+52 more)

### Community 51 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 52 - "next.config.ts"
Cohesion: 0.29
Nodes (6): csp, dirname, httpsSite, nextConfig, securityHeaders, allowedDevOrigins for phone testing on LAN

### Community 53 - "Crate.tsx"
Cohesion: 0.22
Nodes (11): Sheet(), Toast, useDialog(), useToast(), AddSheet(), Crate(), move(), toneOf() (+3 more)

### Community 54 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 55 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 56 - "counter/page.tsx"
Cohesion: 0.13
Nodes (21): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+13 more)

### Community 64 - "surveys-and-seo.test.ts"
Cohesion: 0.18
Nodes (10): Embed(), parseEmbed(), Provider, BlockNode, FigureFields, GalleryFields, QAFields, RichText() (+2 more)

### Community 67 - "menu/data.ts"
Cohesion: 0.22
Nodes (13): dynamic, JournalRoom(), metadata, Block, getStoryBody(), getWritingDesk(), idOf(), Sheet (+5 more)

### Community 68 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 86 - "proxy.ts"
Cohesion: 0.31
Nodes (8): config, holdsKeeperKey(), proxy(), tokenClaims(), withSessionHeaders(), QR short links as rewrites, not redirects (/m/<code>, /s/<survey>/<code>), Room actions re-check keys server-side and write via Local API with overrideAccess:false, Access always checked on the server, not by hiding buttons

### Community 87 - "[locale]/layout.tsx"
Cohesion: 0.06
Nodes (38): metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin (+30 more)

### Community 88 - "normalizeFa"
Cohesion: 0.67
Nodes (4): normalizeFa(), searchKey(), toLatinDigits(), slugify()

### Community 93 - "persianText.ts"
Cohesion: 0.52
Nodes (6): cleanFa(), clean(), KEEP, onCollection(), onGlobal(), persianText()

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **372 isolated node(s):** `dirname`, `httpsSite`, `csp`, `securityHeaders`, `nextConfig` (+367 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `session.ts`, `[slug]/page/[n]/page.tsx`, `journal/[slug]/page.tsx`, `surveys/queries.ts`, `menu/data.ts`, `Notebook.tsx`, `security.ts`, `keys.ts`, `VoiceRecorder.tsx`, `menu/queries.ts`, `[locale]/page.tsx`, `jsonld.tsx`, `[locale]/layout.tsx`, `counter/page.tsx`, `[slug]/route.ts`, `SignboardRoom.tsx`?**
  _High betweenness centrality (0.099) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `persian.ts`, `[slug]/page/[n]/page.tsx`, `journal/[slug]/page.tsx`, `surveys/queries.ts`, `Gramophone.tsx`, `VoiceRecorder.tsx`, `menu/queries.ts`, `MenuDesk.tsx`, `counter/page.tsx`, `normalizeFa`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `getPayloadClient`, `menu/queries.ts`, `کار تیمی (Team workflow guide)`, `Crate.tsx`, `proxy.ts`, `counter/page.tsx`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `Architecture doc`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **What connects `dirname`, `httpsSite`, `csp` to the rest of the system?**
  _372 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `getPayloadClient` be split into smaller, more focused modules?**
  _Cohesion score 0.11530054644808743 - nodes in this community are weakly interconnected._
- **Should `WritingDesk.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09848484848484848 - nodes in this community are weakly interconnected._