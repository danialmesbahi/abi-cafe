# Graph Report - Abi Cafe  (2026-10-03)

## Corpus Check
- 227 files · ~107,239 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1297 nodes · 3105 edges · 79 communities (71 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 81 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3ec99674`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- getPayloadClient
- MenuDesk.tsx
- WritingDesk.tsx
- requireStaff
- dependencies
- scripts
- compilerOptions
- security.ts
- counter/actions.ts
- player.ts
- absolute
- [locale]/page.tsx
- keys.ts
- PricesRoom.tsx
- scripts
- doors.ts
- journal/[slug]/page.tsx
- SurveyRunner.tsx
- src/constants.ts
- CLAUDE.md (project instructions for Claude)
- کار تیمی (Team workflow guide)
- qr.ts
- today/data.ts
- VoiceRecorder.tsx
- migrations/index.ts
- faNum
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- counter/page.tsx
- next.config.ts
- SailNav.tsx
- [[...segments]]/not-found.tsx
- contracts/package.json
- seed.ts
- [locale]/journal/page.tsx
- Notebook.tsx
- Booth.tsx
- holds
- Never invent café facts (prices, address, hours)
- Surveys.ts
- access.ts
- payload.config.ts
- relativeUrl
- counter.spec.ts
- proxy.ts
- Posts.ts
- fonts.ts
- persian.ts
- Insights.tsx
- [locale]/layout.tsx
- tokens/package.json
- import-music.ts
- [...slug]/route.ts
- MenuExperience.tsx
- session.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- Architecture doc
- [[...segments]]/page.tsx
- (payload)/layout.tsx
- ModerationPanel.tsx
- Postmark.tsx
- tokens/src/index.ts
- privacy/page.tsx
- a11y.spec.ts
- trayStore.ts
- home/data.ts
- reports/page.tsx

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
- `Access always checked on the server, not by hiding buttons` --references--> `actor()`  [INFERRED]
  docs/phase2-design-fa.md → apps/web/src/modules/counter/rooms/server.ts
- `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)` --semantically_similar_to--> `Never invent café facts (prices, address, hours)`  [INFERRED] [semantically similar]
  docs/team-workflow-fa.md → CLAUDE.md
- `CLAUDE.md (project instructions for Claude)` --references--> `actor()`  [EXTRACTED]
  CLAUDE.md → apps/web/src/modules/counter/rooms/server.ts
- `Room actions re-check keys server-side and write via Local API with overrideAccess:false` --references--> `actor()`  [EXTRACTED]
  docs/architecture.md → apps/web/src/modules/counter/rooms/server.ts
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Nothing fabricated is published`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Shared hot-spot files requiring coordination** — apps_web_src_payload_config, apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_proxy, apps_web_next_config, docs_architecture_packages_tokens [EXTRACTED 1.00]
- **Adding a staff area: key, door, room, actor guard** — apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_modules_counter_rooms_server_actor, claude_adding_area_procedure, docs_architecture_adding_future_modules, docs_phase2_design_fa_access_keys [INFERRED 0.85]
- **Today-only state that expires by Tehran date** — docs_phase2_design_fa_today_expiry_principle, docs_phase2_design_fa_menuitems_soldout, docs_phase2_design_fa_todayboard, docs_staff_guide_fa_chalkboard_room, apps_web_src_lib_tehran [INFERRED 0.85]

## Communities (79 total, 8 thin omitted)

### Community 0 - "getPayloadClient"
Cohesion: 0.07
Nodes (77): getPayloadClient, saveWindowAction(), ShopWindow(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story (+69 more)

### Community 1 - "MenuDesk.tsx"
Cohesion: 0.10
Nodes (30): blank(), ING, INK_HEX, MenuDesk(), moveCat(), moveItem(), MoneyInput(), STATUS (+22 more)

### Community 2 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (27): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+19 more)

### Community 3 - "requireStaff"
Cohesion: 0.09
Nodes (32): dynamic, MePage(), metadata, dynamic, MenuRoom(), metadata, dynamic, metadata (+24 more)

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
Cohesion: 0.10
Nodes (39): deviceOf(), dynamic, POST(), dynamic, POST(), dynamic, GET(), PURPOSES (+31 more)

### Community 8 - "counter/actions.ts"
Cohesion: 0.09
Nodes (35): [path = '/', name = 'page'], dynamic, LoginPage(), metadata, safeNext(), forgetRate(), ActionResult, audit() (+27 more)

### Community 9 - "player.ts"
Cohesion: 0.11
Nodes (23): ARM, CrateRail(), Gramophone(), PLATTER, TONE, MiniPlayer(), RecordVM, AudioKind (+15 more)

### Community 10 - "absolute"
Cohesion: 0.14
Nodes (19): GET(), revalidate, robots(), generateMetadata(), MenuPage(), revalidate, metadata, revalidate (+11 more)

### Community 11 - "[locale]/page.tsx"
Cohesion: 0.20
Nodes (10): HomePage(), revalidate, EMBLEM_ART, Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART (+2 more)

### Community 12 - "keys.ts"
Cohesion: 0.16
Nodes (17): dynamic, KeysPage(), metadata, PersonVM, TAG_HEX, Toast, KEY_NAMES, KeyHolder (+9 more)

### Community 13 - "PricesRoom.tsx"
Cohesion: 0.17
Nodes (18): faMoney(), PriceBook, PriceLine, PriceLog, PriceSection, PriceVariant, BulkSheet(), dayOf() (+10 more)

### Community 14 - "scripts"
Cohesion: 0.10
Nodes (20): description, engines, node, name, private, scripts, build, dev (+12 more)

### Community 15 - "doors.ts"
Cohesion: 0.14
Nodes (16): Door, doorsFor(), fa(), Adding a staff area: key -> door -> room -> collection access, Adding future modules (store, artists, events, membership), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics) (+8 more)

### Community 16 - "journal/[slug]/page.tsx"
Cohesion: 0.14
Nodes (20): ArticlePage(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), toFaDigits(), ArticleBar() (+12 more)

### Community 17 - "SurveyRunner.tsx"
Cohesion: 0.21
Nodes (12): flush(), getSource(), optedOut(), queue, sessionId(), track(), Answers, Stage (+4 more)

### Community 18 - "src/constants.ts"
Cohesion: 0.21
Nodes (13): formatDayMonth(), seekVoice, VoiceLine(), MOOD_INK, MOOD_LABELS, THEME_LABELS, VoiceStatus, PublicVoice (+5 more)

### Community 19 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.13
Nodes (21): CLAUDE.md (project instructions for Claude), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Secrets and per-developer local data rules, docker-compose.yml (local infra), SeaweedFS S3 gateway service (:8333), S3-compatible object storage for images/audio (access-checked voice file route), packages/contracts (zod schemas + zod-free constants), packages/tokens (colour/type/space/motion tokens) (+13 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (16): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod) (+8 more)

### Community 21 - "qr.ts"
Cohesion: 0.15
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 22 - "today/data.ts"
Cohesion: 0.31
Nodes (7): dynamic, metadata, TodayRoom(), tehranDate(), tehranDayLine(), BoardCategory, getBoard()

### Community 23 - "VoiceRecorder.tsx"
Cohesion: 0.19
Nodes (14): metadata, analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress() (+6 more)

### Community 25 - "faNum"
Cohesion: 0.15
Nodes (17): faNum(), Sheet(), Toast, useDialog(), LayerDesigner(), Slider(), Board, BoardItem (+9 more)

### Community 26 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys) (+9 more)

### Community 27 - "counter/page.tsx"
Cohesion: 0.25
Nodes (10): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+2 more)

### Community 28 - "next.config.ts"
Cohesion: 0.33
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 29 - "SailNav.tsx"
Cohesion: 0.21
Nodes (8): HeaderShell(), NAV, NavKey, SailNav(), SiteFooter(), SiteHeader(), Lenj(), Logo()

### Community 31 - "contracts/package.json"
Cohesion: 0.12
Nodes (15): dependencies, zod, description, devDependencies, vitest, exports, ./constants, vitest (+7 more)

### Community 32 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+5 more)

### Community 33 - "[locale]/journal/page.tsx"
Cohesion: 0.24
Nodes (13): CategoryPage(), generateMetadata(), generateStaticParams(), revalidate, JournalPage(), metadata, revalidate, breadcrumbJsonLd() (+5 more)

### Community 34 - "Notebook.tsx"
Cohesion: 0.05
Nodes (52): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), Embed() (+44 more)

### Community 35 - "Booth.tsx"
Cohesion: 0.15
Nodes (16): formatDuration(), Booth(), decide(), saveWords(), EraseButton(), MOOD_HEX, Pile, pileOf() (+8 more)

### Community 36 - "holds"
Cohesion: 0.14
Nodes (17): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+9 more)

### Community 37 - "Never invent café facts (prices, address, hours)"
Cohesion: 0.50
Nodes (4): Never invent café facts (prices, address, hours), SiteSettings hoursExceptions (closures, special hours), Nothing fabricated is published, سر در (café settings room: hours on brass plate, address, map)

### Community 38 - "Surveys.ts"
Cohesion: 0.18
Nodes (10): href(), revalidateSite(), SLEEVE_TONES, Tracks, common, options, questionBlocks, surveyResultsAccess (+2 more)

### Community 39 - "access.ts"
Cohesion: 0.16
Nodes (15): guardFields(), allow(), allowField(), isStaff(), MEDIA_KEYS, nobody(), publishedOrStaff(), staffField() (+7 more)

### Community 40 - "payload.config.ts"
Cohesion: 0.15
Nodes (15): AnalyticsEvents, Authors, group, JournalCategories, Tags, notifyVoiceTask, purgeAnalyticsTask, Media (+7 more)

### Community 41 - "relativeUrl"
Cohesion: 0.28
Nodes (11): asMedia(), MediaLike, ORIGIN, relativeUrl(), thumb(), Drizzle, getLogbook(), Row (+3 more)

### Community 42 - "counter.spec.ts"
Cohesion: 0.24
Nodes (5): adminApi(), BASE, KEEPER, ROOMS, created

### Community 44 - "proxy.ts"
Cohesion: 0.31
Nodes (8): config, holdsKeeperKey(), proxy(), tokenClaims(), withSessionHeaders(), QR short links as rewrites, not redirects (/m/<code>, /s/<survey>/<code>), Room actions re-check keys server-side and write via Local API with overrideAccess:false, Access always checked on the server, not by hiding buttons

### Community 46 - "Posts.ts"
Cohesion: 0.16
Nodes (13): formatSlug(), slugField(), readingMinutes(), slugify(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock (+5 more)

### Community 49 - "fonts.ts"
Cohesion: 0.20
Nodes (8): metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 50 - "persian.ts"
Cohesion: 0.22
Nodes (9): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), toLatinDigits(), weekday (+1 more)

### Community 51 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 52 - "[locale]/layout.tsx"
Cohesion: 0.17
Nodes (15): generateMetadata(), SiteLayout(), viewport, defaultLocale, isLocale(), Locale, localeMeta, locales (+7 more)

### Community 54 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 55 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 56 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 57 - "MenuExperience.tsx"
Cohesion: 0.22
Nodes (11): clamp(), Filter, FlavorMap(), toPos(), Daypart, daypartNow(), FlavorMap, MenuExperience() (+3 more)

### Community 59 - "session.ts"
Cohesion: 0.17
Nodes (17): dynamic, JournalRoom(), metadata, dynamic, metadata, MusicRoom(), getWritingDesk(), idOf() (+9 more)

### Community 61 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 62 - "Architecture doc"
Cohesion: 0.17
Nodes (16): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Architecture doc, First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), Field-level read access for private fields (IP hashes, moderator notes) (+8 more)

### Community 68 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 84 - "trayStore.ts"
Cohesion: 0.22
Nodes (15): formatPrice(), ItemCard(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+7 more)

### Community 88 - "home/data.ts"
Cohesion: 0.31
Nodes (8): dynamic, HomeRoom(), metadata, getShelf(), idOf(), Pick, Shelf, Window

### Community 90 - "reports/page.tsx"
Cohesion: 0.23
Nodes (11): dynamic, metadata, ReportsRoom(), Logbook, dayLabel(), DEVICE, fa(), faD() (+3 more)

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
- **Why does `getPayloadClient` connect `getPayloadClient` to `MenuDesk.tsx`, `requireStaff`, `security.ts`, `counter/actions.ts`, `absolute`, `[locale]/page.tsx`, `keys.ts`, `PricesRoom.tsx`, `doors.ts`, `journal/[slug]/page.tsx`, `src/constants.ts`, `today/data.ts`, `[locale]/journal/page.tsx`, `Notebook.tsx`, `Booth.tsx`, `relativeUrl`, `[locale]/layout.tsx`, `session.ts`, `home/data.ts`?**
  _High betweenness centrality (0.125) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `getPayloadClient`, `Never invent café facts (prices, address, hours)`, `proxy.ts`, `doors.ts`, `کار تیمی (Team workflow guide)`, `today/data.ts`, `faNum`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `Architecture doc`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **Why does `holds()` connect `holds` to `getPayloadClient`, `requireStaff`, `Booth.tsx`, `Surveys.ts`, `access.ts`, `keys.ts`, `doors.ts`, `today/data.ts`, `session.ts`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **What connects `dirname`, `httpsSite`, `csp` to the rest of the system?**
  _346 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `getPayloadClient` be split into smaller, more focused modules?**
  _Cohesion score 0.06853303471444569 - nodes in this community are weakly interconnected._
- **Should `MenuDesk.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09872241579558652 - nodes in this community are weakly interconnected._