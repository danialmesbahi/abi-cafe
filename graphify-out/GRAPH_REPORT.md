# Graph Report - Abi Cafe  (2026-10-03)

## Corpus Check
- 235 files · ~111,536 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1352 nodes · 3237 edges · 92 communities (84 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 95 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c44658f6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- getPayloadClient
- menu/queries.ts
- WritingDesk.tsx
- keys.ts
- dependencies
- scripts
- compilerOptions
- security.ts
- counter/actions.ts
- player.ts
- absolute
- [locale]/page.tsx
- DesignLab.tsx
- PricesRoom.tsx
- scripts
- اتاق‌ها (staff rooms, one per door)
- journal/[slug]/page.tsx
- src/constants.ts
- Voices.ts
- CLAUDE.md (project instructions for Claude)
- کار تیمی (Team workflow guide)
- qr.ts
- contracts/src/index.ts
- VoiceRecorder.tsx
- migrations/index.ts
- faNum
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- today/data.ts
- surveys/queries.ts
- SiteHeader.tsx
- Notebook.tsx
- contracts/package.json
- seed.ts
- [locale]/journal/page.tsx
- results.ts
- Booth.tsx
- Users.ts
- MenuDesk.tsx
- revalidate.ts
- access.ts
- payload.config.ts
- asMedia
- counter.spec.ts
- doors.ts
- proxy.ts
- Surveys.ts
- Posts.ts
- SignboardRoom.tsx
- Architecture doc
- fonts.ts
- persian.ts
- Insights.tsx
- [locale]/layout.tsx
- MenuItems.ts
- tokens/package.json
- import-music.ts
- [...slug]/route.ts
- MenuExperience.tsx
- next.config.ts
- payload.ts
- SurveyResults.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- [[...segments]]/not-found.tsx
- [[...segments]]/page.tsx
- (payload)/layout.tsx
- ModerationPanel.tsx
- Postmark.tsx
- Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)
- tokens/src/index.ts
- privacy/page.tsx
- a11y.spec.ts
- trayStore.ts
- Crate.tsx
- journal/blocks.ts
- ItemSheet.tsx
- home/data.ts
- toFaDigits
- Logbook.tsx
- Crate

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 108 edges
2. `actor()` - 43 edges
3. `say()` - 38 edges
4. `toFaDigits()` - 37 edges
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

## Communities (92 total, 8 thin omitted)

### Community 0 - "getPayloadClient"
Cohesion: 0.14
Nodes (43): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, CategoryDraft (+35 more)

### Community 1 - "menu/queries.ts"
Cohesion: 0.19
Nodes (15): MenuCategories, DietTag, Emblem, EMBLEM_ART, EMBLEMS, Ingredient, Ink, INKS (+7 more)

### Community 2 - "WritingDesk.tsx"
Cohesion: 0.17
Nodes (16): newKey(), Desk, blank(), BlockView(), dayOf(), domToRuns(), Editor(), insertAfter() (+8 more)

### Community 3 - "keys.ts"
Cohesion: 0.08
Nodes (43): dynamic, metadata, dynamic, JournalRoom(), metadata, dynamic, KeysPage(), metadata (+35 more)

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
Cohesion: 0.07
Nodes (42): [path = '/', name = 'page'], dynamic, LoginPage(), metadata, safeNext(), forgetRate(), ActionResult, audit() (+34 more)

### Community 9 - "player.ts"
Cohesion: 0.12
Nodes (19): ARM, Gramophone(), PLATTER, TONE, RecordVM, AudioKind, el(), getAnalyser() (+11 more)

### Community 10 - "absolute"
Cohesion: 0.16
Nodes (16): robots(), generateMetadata(), MenuPage(), revalidate, metadata, revalidate, VoicesPage(), revalidate (+8 more)

### Community 11 - "[locale]/page.tsx"
Cohesion: 0.26
Nodes (7): revalidate, Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, SpotlightWall()

### Community 12 - "DesignLab.tsx"
Cohesion: 0.08
Nodes (41): metadata, AwningButton(), BrassButton(), cx(), DialButton(), Props, r2(), SailButton() (+33 more)

### Community 13 - "PricesRoom.tsx"
Cohesion: 0.18
Nodes (17): faMoney(), MoneyInput(), PriceBook, PriceLine, PriceLog, BulkSheet(), dayOf(), LogSheet() (+9 more)

### Community 14 - "scripts"
Cohesion: 0.10
Nodes (20): description, engines, node, name, private, scripts, build, dev (+12 more)

### Community 15 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.16
Nodes (16): First-party analytics (no cookies, GPC/DNT respected, retention purge), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), QrCodes collection (table/poster codes for analytics), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement) (+8 more)

### Community 16 - "journal/[slug]/page.tsx"
Cohesion: 0.20
Nodes (14): ArticlePage(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), ArticleBar(), BackToJournal(), ReadSentinel() (+6 more)

### Community 17 - "src/constants.ts"
Cohesion: 0.13
Nodes (21): AnalyticsTracker(), flush(), getSource(), optedOut(), queue, sessionId(), setSource(), track() (+13 more)

### Community 18 - "Voices.ts"
Cohesion: 0.15
Nodes (18): formatDayMonth(), audit, privateField(), Voices, seekVoice, toggleVoice(), VoiceLine(), VoiceRoom() (+10 more)

### Community 19 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.21
Nodes (13): CLAUDE.md (project instructions for Claude), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Gramophone (record crate, persistent mini player), Illustration, not photography (one house style), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die) (+5 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (21): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), Secrets and per-developer local data rules, docker-compose.yml (local infra), Postgres 17 service (:5433) (+13 more)

### Community 21 - "qr.ts"
Cohesion: 0.15
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 22 - "contracts/src/index.ts"
Cohesion: 0.19
Nodes (12): dynamic, ratingBounds(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema, spamGuard, SurveyResponseInput, surveyResponseSchema (+4 more)

### Community 23 - "VoiceRecorder.tsx"
Cohesion: 0.18
Nodes (14): metadata, formatDuration(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport (+6 more)

### Community 25 - "faNum"
Cohesion: 0.16
Nodes (17): ShopWindow(), faNum(), Sheet(), Toast, useDialog(), useToast(), Board, BoardItem (+9 more)

### Community 26 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+9 more)

### Community 27 - "today/data.ts"
Cohesion: 0.31
Nodes (7): dynamic, metadata, TodayRoom(), tehranDate(), tehranDayLine(), BoardCategory, getBoard()

### Community 28 - "surveys/queries.ts"
Cohesion: 0.22
Nodes (12): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+4 more)

### Community 29 - "SiteHeader.tsx"
Cohesion: 0.19
Nodes (11): useSitePath(), MiniPlayer(), HeaderShell(), MenuCta(), NAV, NavKey, NavDialog(), SiteFooter() (+3 more)

### Community 30 - "Notebook.tsx"
Cohesion: 0.14
Nodes (20): dynamic, metadata, SITE, SurveysRoom(), DraftQuestion, getNotebook(), NoteSurvey, QType (+12 more)

### Community 31 - "contracts/package.json"
Cohesion: 0.12
Nodes (15): dependencies, zod, description, devDependencies, vitest, exports, ./constants, vitest (+7 more)

### Community 32 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+5 more)

### Community 33 - "[locale]/journal/page.tsx"
Cohesion: 0.27
Nodes (12): CategoryPage(), generateMetadata(), generateStaticParams(), revalidate, JournalPage(), metadata, revalidate, breadcrumbJsonLd() (+4 more)

### Community 34 - "results.ts"
Cohesion: 0.18
Nodes (14): Embed(), parseEmbed(), Provider, aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow (+6 more)

### Community 35 - "Booth.tsx"
Cohesion: 0.18
Nodes (13): Booth(), decide(), saveWords(), EraseButton(), MOOD_HEX, Pile, pileOf(), Slip() (+5 more)

### Community 36 - "Users.ts"
Cohesion: 0.16
Nodes (13): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+5 more)

### Community 37 - "MenuDesk.tsx"
Cohesion: 0.10
Nodes (18): Desk, DeskCategory, DeskItem, blank(), ING, INK_HEX, ItemEditor(), remove() (+10 more)

### Community 38 - "revalidate.ts"
Cohesion: 0.38
Nodes (5): href(), revalidateSite(), SLEEVE_TONES, Tracks, AUDIO_MIME_TYPES

### Community 39 - "access.ts"
Cohesion: 0.21
Nodes (12): guardFields(), allow(), allowField(), isStaff(), MEDIA_KEYS, publishedOrStaff(), staffField(), userOf() (+4 more)

### Community 40 - "payload.config.ts"
Cohesion: 0.16
Nodes (13): AnalyticsEvents, Authors, group, JournalCategories, Tags, nobody(), notifyVoiceTask, purgeAnalyticsTask (+5 more)

### Community 41 - "asMedia"
Cohesion: 0.16
Nodes (12): asMedia(), MediaLike, ORIGIN, BlockNode, FigureFields, GalleryFields, QAFields, RichText() (+4 more)

### Community 42 - "counter.spec.ts"
Cohesion: 0.24
Nodes (5): adminApi(), BASE, KEEPER, ROOMS, created

### Community 43 - "doors.ts"
Cohesion: 0.18
Nodes (15): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+7 more)

### Community 44 - "proxy.ts"
Cohesion: 0.20
Nodes (12): defaultLocale, Locale, localeMeta, locales, config, holdsKeeperKey(), proxy(), tokenClaims() (+4 more)

### Community 45 - "Surveys.ts"
Cohesion: 0.24
Nodes (7): formatSlug(), slugField(), common, options, questionBlocks, surveyResultsAccess, Surveys

### Community 46 - "Posts.ts"
Cohesion: 0.20
Nodes (10): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+2 more)

### Community 47 - "SignboardRoom.tsx"
Cohesion: 0.24
Nodes (13): dynamic, metadata, SettingsRoom(), getSignboard(), Signboard, fa(), SignboardRoom(), save() (+5 more)

### Community 48 - "Architecture doc"
Cohesion: 0.22
Nodes (11): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+3 more)

### Community 49 - "fonts.ts"
Cohesion: 0.20
Nodes (8): metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 50 - "persian.ts"
Cohesion: 0.16
Nodes (14): GET(), revalidate, ARABIC_TO_PERSIAN, formatPrice(), jalaliLong, jalaliShort, normalizeFa(), numberFmt (+6 more)

### Community 51 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 52 - "[locale]/layout.tsx"
Cohesion: 0.29
Nodes (9): generateMetadata(), SiteLayout(), viewport, HomePage(), isLocale(), cafeJsonLd(), websiteJsonLd(), getHomePage (+1 more)

### Community 53 - "MenuItems.ts"
Cohesion: 0.22
Nodes (7): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), DIET_TAGS, ITEM_STATUS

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
Cohesion: 0.20
Nodes (12): clamp(), Filter, FlavorMap(), toPos(), Daypart, daypartNow(), FlavorMap, MenuExperience() (+4 more)

### Community 58 - "next.config.ts"
Cohesion: 0.33
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 59 - "payload.ts"
Cohesion: 0.18
Nodes (18): relativeUrl(), Block, getStoryBody(), getWritingDesk(), idOf(), Sheet, DeskImage, toDeskImage() (+10 more)

### Community 60 - "SurveyResults.tsx"
Cohesion: 0.60
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 61 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 67 - "Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)"
Cohesion: 0.29
Nodes (7): Never invent café facts (prices, address, hours), packages/tokens (colour/type/space/motion tokens), «آبی» design language (blue protagonist), SiteSettings hoursExceptions (closures, special hours), Nothing fabricated is published, سر در (café settings room: hours on brass plate, address, map), Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)

### Community 68 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 84 - "trayStore.ts"
Cohesion: 0.26
Nodes (13): Tray(), addToTray(), clearTray(), empty, lines, listeners, load(), save() (+5 more)

### Community 85 - "Crate.tsx"
Cohesion: 0.27
Nodes (10): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+2 more)

### Community 86 - "journal/blocks.ts"
Cohesion: 0.27
Nodes (10): blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), Run, runsOf() (+2 more)

### Community 87 - "ItemSheet.tsx"
Cohesion: 0.24
Nodes (7): CupDiagram(), ING, Steam(), TasteMeter(), ItemSheet(), TAG_LABEL, INGREDIENTS

### Community 88 - "home/data.ts"
Cohesion: 0.36
Nodes (7): HomeRoom(), getShelf(), idOf(), Pick, Shelf, thumb(), Window

### Community 89 - "toFaDigits"
Cohesion: 0.39
Nodes (6): formatDate(), toFaDigits(), JournalIndex(), PostCard(), DAY_FA, OpeningHours()

### Community 90 - "Logbook.tsx"
Cohesion: 0.36
Nodes (8): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), weekday()

### Community 91 - "Crate"
Cohesion: 0.40
Nodes (5): Crate(), move(), toneOf(), Turntable(), useDeck()

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **358 isolated node(s):** `dirname`, `httpsSite`, `csp`, `securityHeaders`, `nextConfig` (+353 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `menu/queries.ts`, `keys.ts`, `security.ts`, `counter/actions.ts`, `absolute`, `journal/[slug]/page.tsx`, `Voices.ts`, `contracts/src/index.ts`, `today/data.ts`, `surveys/queries.ts`, `Notebook.tsx`, `[locale]/journal/page.tsx`, `asMedia`, `doors.ts`, `SignboardRoom.tsx`, `persian.ts`, `[locale]/layout.tsx`, `payload.ts`, `Crate.tsx`, `home/data.ts`?**
  _High betweenness centrality (0.147) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `getPayloadClient`, `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`, `doors.ts`, `proxy.ts`, `Architecture doc`, `کار تیمی (Team workflow guide)`, `faNum`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `today/data.ts`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `player.ts`, `doors.ts`, `DesignLab.tsx`, `journal/[slug]/page.tsx`, `src/constants.ts`, `persian.ts`, `Voices.ts`, `trayStore.ts`, `ItemSheet.tsx`, `VoiceRecorder.tsx`, `MenuExperience.tsx`, `surveys/queries.ts`, `SiteHeader.tsx`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **What connects `dirname`, `httpsSite`, `csp` to the rest of the system?**
  _358 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `getPayloadClient` be split into smaller, more focused modules?**
  _Cohesion score 0.13574660633484162 - nodes in this community are weakly interconnected._
- **Should `keys.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07857142857142857 - nodes in this community are weakly interconnected._