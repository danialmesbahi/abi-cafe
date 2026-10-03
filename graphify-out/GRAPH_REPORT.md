# Graph Report - Abi Cafe  (2026-10-03)

## Corpus Check
- 228 files · ~107,993 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1303 nodes · 3113 edges · 82 communities (76 shown, 6 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 81 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b76218d5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- getPayloadClient
- trayStore.ts
- WritingDesk.tsx
- session.ts
- dependencies
- scripts
- compilerOptions
- security.ts
- keys.ts
- player.ts
- [locale]/layout.tsx
- [locale]/page.tsx
- deleteItemAction
- PricesRoom.tsx
- scripts
- اتاق‌ها (staff rooms, one per door)
- journal/[slug]/page.tsx
- src/constants.ts
- VoiceLine.tsx
- CLAUDE.md (project instructions for Claude)
- کار تیمی (Team workflow guide)
- qr.ts
- access.ts
- VoiceRecorder.tsx
- migrations/index.ts
- faNum
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- contracts/src/index.ts
- Architecture doc
- SailNav.tsx
- ArticleTools.tsx
- contracts/package.json
- seed.ts
- [locale]/journal/page.tsx
- Surveys.ts
- surveys/queries.ts
- Users.ts
- persian.ts
- revalidate.ts
- Voices.ts
- payload.config.ts
- toFaDigits
- counter.spec.ts
- menu/constants.ts
- proxy.ts
- SurveyResults.tsx
- Posts.ts
- RichText.tsx
- fonts.ts
- Logbook.tsx
- Insights.tsx
- surveys/actions.ts
- tokens/package.json
- import-music.ts
- [...slug]/route.ts
- Booth.tsx
- MenuDesk.tsx
- Morning daily job (archive board, expire sold-out, roll up stats)
- (payload)/layout.tsx
- ModerationPanel.tsx
- Postmark.tsx
- MenuExperience.tsx
- tokens/src/index.ts
- privacy/page.tsx
- a11y.spec.ts
- SignboardRoom.tsx
- home/data.ts
- next.config.ts
- menu/queries.ts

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
- `CLAUDE.md (project instructions for Claude)` --references--> `actor()`  [EXTRACTED]
  CLAUDE.md → apps/web/src/modules/counter/rooms/server.ts
- `Room actions re-check keys server-side and write via Local API with overrideAccess:false` --references--> `actor()`  [EXTRACTED]
  docs/architecture.md → apps/web/src/modules/counter/rooms/server.ts
- `Adding future modules (store, artists, events, membership)` --semantically_similar_to--> `Adding a staff area: key -> door -> room -> collection access`  [INFERRED] [semantically similar]
  docs/architecture.md → CLAUDE.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Nothing fabricated is published`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Shared hot-spot files requiring coordination** — apps_web_src_payload_config, apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_proxy, apps_web_next_config, docs_architecture_packages_tokens [EXTRACTED 1.00]
- **Adding a staff area: key, door, room, actor guard** — apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_modules_counter_rooms_server_actor, claude_adding_area_procedure, docs_architecture_adding_future_modules, docs_phase2_design_fa_access_keys [INFERRED 0.85]
- **Today-only state that expires by Tehran date** — docs_phase2_design_fa_today_expiry_principle, docs_phase2_design_fa_menuitems_soldout, docs_phase2_design_fa_todayboard, docs_staff_guide_fa_chalkboard_room, apps_web_src_lib_tehran [INFERRED 0.85]

## Communities (82 total, 6 thin omitted)

### Community 0 - "getPayloadClient"
Cohesion: 0.14
Nodes (41): getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), first(), ItemDraft (+33 more)

### Community 1 - "trayStore.ts"
Cohesion: 0.26
Nodes (13): Tray(), addToTray(), clearTray(), empty, lines, listeners, load(), save() (+5 more)

### Community 2 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (36): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+28 more)

### Community 3 - "session.ts"
Cohesion: 0.05
Nodes (70): dynamic, HomeRoom(), metadata, dynamic, JournalRoom(), metadata, dynamic, MePage() (+62 more)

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
Cohesion: 0.17
Nodes (24): deviceOf(), dynamic, POST(), POST(), dynamic, GET(), PURPOSES, downsample() (+16 more)

### Community 8 - "keys.ts"
Cohesion: 0.06
Nodes (52): [path = '/', name = 'page'], dynamic, KeysPage(), metadata, dynamic, LoginPage(), metadata, safeNext() (+44 more)

### Community 9 - "player.ts"
Cohesion: 0.12
Nodes (22): ARM, CrateRail(), Gramophone(), PLATTER, TONE, MiniPlayer(), RecordVM, AudioKind (+14 more)

### Community 10 - "[locale]/layout.tsx"
Cohesion: 0.14
Nodes (20): robots(), generateMetadata(), SiteLayout(), viewport, metadata, revalidate, VoicesPage(), revalidate (+12 more)

### Community 11 - "[locale]/page.tsx"
Cohesion: 0.18
Nodes (12): revalidate, Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, SpotlightWall(), cx() (+4 more)

### Community 12 - "deleteItemAction"
Cohesion: 0.50
Nodes (5): deleteItemAction(), ItemEditor(), remove(), save(), toVM()

### Community 13 - "PricesRoom.tsx"
Cohesion: 0.16
Nodes (19): faMoney(), MoneyInput(), PriceBook, PriceLine, PriceLog, PriceSection, PriceVariant, BulkSheet() (+11 more)

### Community 14 - "scripts"
Cohesion: 0.10
Nodes (20): description, engines, node, name, private, scripts, build, dev (+12 more)

### Community 15 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.13
Nodes (15): Adding a staff area: key -> door -> room -> collection access, Adding future modules (store, artists, events, membership), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export) (+7 more)

### Community 16 - "journal/[slug]/page.tsx"
Cohesion: 0.16
Nodes (21): ArticlePage(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN (+13 more)

### Community 17 - "src/constants.ts"
Cohesion: 0.13
Nodes (22): useSitePath(), AnalyticsTracker(), flush(), getSource(), optedOut(), queue, sessionId(), setSource() (+14 more)

### Community 18 - "VoiceLine.tsx"
Cohesion: 0.19
Nodes (14): formatDayMonth(), seekVoice, toggleVoice(), VoiceLine(), VoiceRoom(), MOOD_INK, MOOD_LABELS, PUBLIC_STATUSES (+6 more)

### Community 19 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.18
Nodes (16): CLAUDE.md (project instructions for Claude), Never invent café facts (prices, address, hours), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+8 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.19
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), docker-compose.yml (local infra), Postgres 17 service (:5433), کار تیمی (Team workflow guide) (+7 more)

### Community 21 - "qr.ts"
Cohesion: 0.15
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 22 - "access.ts"
Cohesion: 0.31
Nodes (7): allowField(), isStaff(), MEDIA_KEYS, publishedOrStaff(), staffField(), userOf(), Media

### Community 23 - "VoiceRecorder.tsx"
Cohesion: 0.22
Nodes (12): metadata, analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress() (+4 more)

### Community 25 - "faNum"
Cohesion: 0.08
Nodes (37): Picker(), ShopWindow(), faNum(), Sheet(), Toast, useDialog(), useToast(), LayerDesigner() (+29 more)

### Community 26 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys) (+9 more)

### Community 27 - "contracts/src/index.ts"
Cohesion: 0.17
Nodes (13): dynamic, LIMIT_SCALE, ratingBounds(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema, spamGuard, SurveyResponseInput (+5 more)

### Community 28 - "Architecture doc"
Cohesion: 0.13
Nodes (19): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, S3-compatible object storage for images/audio (access-checked voice file route) (+11 more)

### Community 29 - "SailNav.tsx"
Cohesion: 0.17
Nodes (10): HeaderShell(), NAV, NavKey, DAY_FA, OpeningHours(), SailNav(), SiteFooter(), SiteHeader() (+2 more)

### Community 30 - "ArticleTools.tsx"
Cohesion: 0.33
Nodes (5): ArticleBar(), BackToJournal(), ReadSentinel(), ShareBar(), shareOrCopy()

### Community 31 - "contracts/package.json"
Cohesion: 0.12
Nodes (15): dependencies, zod, description, devDependencies, vitest, exports, ./constants, vitest (+7 more)

### Community 32 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+5 more)

### Community 33 - "[locale]/journal/page.tsx"
Cohesion: 0.26
Nodes (12): CategoryPage(), generateMetadata(), generateStaticParams(), revalidate, JournalPage(), metadata, revalidate, breadcrumbJsonLd() (+4 more)

### Community 34 - "Surveys.ts"
Cohesion: 0.11
Nodes (25): Embed(), parseEmbed(), Provider, getNotebook(), NoteSurvey, toDraft(), common, options (+17 more)

### Community 35 - "surveys/queries.ts"
Cohesion: 0.24
Nodes (11): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+3 more)

### Community 36 - "Users.ts"
Cohesion: 0.24
Nodes (9): audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL, Users (+1 more)

### Community 37 - "persian.ts"
Cohesion: 0.24
Nodes (9): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), toLatinDigits(), weekday (+1 more)

### Community 38 - "revalidate.ts"
Cohesion: 0.24
Nodes (8): href(), revalidateSite(), SLEEVE_TONES, Tracks, group, HomePage, SiteSettings, AUDIO_MIME_TYPES

### Community 39 - "Voices.ts"
Cohesion: 0.13
Nodes (13): AnalyticsEvents, allow(), nobody(), auditHooks(), AuditOptions, PriceChanges, Priced, recordPriceChanges() (+5 more)

### Community 40 - "payload.config.ts"
Cohesion: 0.11
Nodes (13): Args, Args, Authors, group, JournalCategories, Tags, AuditLog, notifyVoiceTask (+5 more)

### Community 41 - "toFaDigits"
Cohesion: 0.22
Nodes (9): toFaDigits(), CupDiagram(), ING, Steam(), TasteMeter(), ItemSheet(), TAG_LABEL, Ink (+1 more)

### Community 42 - "counter.spec.ts"
Cohesion: 0.24
Nodes (5): adminApi(), BASE, KEEPER, ROOMS, created

### Community 43 - "menu/constants.ts"
Cohesion: 0.20
Nodes (11): formatSlug(), slugField(), MenuCategories, DAILY, MenuItems, DIET_TAGS, EMBLEM_ART, EMBLEMS (+3 more)

### Community 44 - "proxy.ts"
Cohesion: 0.17
Nodes (13): defaultLocale, Locale, localeMeta, locales, config, holdsKeeperKey(), proxy(), tokenClaims() (+5 more)

### Community 45 - "SurveyResults.tsx"
Cohesion: 0.60
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 46 - "Posts.ts"
Cohesion: 0.20
Nodes (10): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+2 more)

### Community 47 - "RichText.tsx"
Cohesion: 0.29
Nodes (5): BlockNode, FigureFields, GalleryFields, QAFields, RichText()

### Community 49 - "fonts.ts"
Cohesion: 0.20
Nodes (8): metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 50 - "Logbook.tsx"
Cohesion: 0.36
Nodes (8): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), weekday()

### Community 51 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 53 - "surveys/actions.ts"
Cohesion: 0.40
Nodes (5): saveSurveyAction(), SurveyWords, toBlocks(), TYPES, DraftQuestion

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
Cohesion: 0.14
Nodes (16): formatDuration(), Booth(), decide(), saveWords(), EraseButton(), MOOD_HEX, Pile, pileOf() (+8 more)

### Community 58 - "MenuDesk.tsx"
Cohesion: 0.11
Nodes (20): Desk, DeskCategory, DeskItem, blank(), ING, INK_HEX, MenuDesk(), moveCat() (+12 more)

### Community 62 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 67 - "MenuExperience.tsx"
Cohesion: 0.20
Nodes (12): clamp(), Filter, FlavorMap(), toPos(), Daypart, daypartNow(), FlavorMap, MenuExperience() (+4 more)

### Community 68 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 84 - "SignboardRoom.tsx"
Cohesion: 0.35
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 86 - "home/data.ts"
Cohesion: 0.38
Nodes (6): getShelf(), idOf(), Pick, Shelf, thumb(), Window

### Community 87 - "next.config.ts"
Cohesion: 0.29
Nodes (6): csp, dirname, httpsSite, nextConfig, securityHeaders, allowedDevOrigins for phone testing on LAN

### Community 89 - "menu/queries.ts"
Cohesion: 0.24
Nodes (11): GET(), revalidate, generateMetadata(), MenuPage(), revalidate, HomePage(), formatPrice(), getMenu() (+3 more)

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **346 isolated node(s):** `dirname`, `httpsSite`, `csp`, `securityHeaders`, `nextConfig` (+341 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **6 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `[locale]/journal/page.tsx`, `WritingDesk.tsx`, `surveys/queries.ts`, `session.ts`, `Surveys.ts`, `security.ts`, `keys.ts`, `[locale]/layout.tsx`, `deleteItemAction`, `PricesRoom.tsx`, `journal/[slug]/page.tsx`, `VoiceLine.tsx`, `SignboardRoom.tsx`, `surveys/actions.ts`, `home/data.ts`, `menu/queries.ts`, `contracts/src/index.ts`, `faNum`?**
  _High betweenness centrality (0.123) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `getPayloadClient`, `session.ts`, `proxy.ts`, `اتاق‌ها (staff rooms, one per door)`, `کار تیمی (Team workflow guide)`, `faNum`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `Architecture doc`?**
  _High betweenness centrality (0.056) - this node is a cross-community bridge._
- **Why does `holds()` connect `session.ts` to `getPayloadClient`, `Surveys.ts`, `Users.ts`, `revalidate.ts`, `Voices.ts`, `keys.ts`, `access.ts`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **What connects `dirname`, `httpsSite`, `csp` to the rest of the system?**
  _346 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `getPayloadClient` be split into smaller, more focused modules?**
  _Cohesion score 0.1404081632653061 - nodes in this community are weakly interconnected._
- **Should `WritingDesk.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08826945412311266 - nodes in this community are weakly interconnected._