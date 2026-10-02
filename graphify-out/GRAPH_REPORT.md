# Graph Report - Abi Cafe  (2026-10-02)

## Corpus Check
- 228 files · ~106,750 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1296 nodes · 3113 edges · 84 communities (76 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 81 edges (avg confidence: 0.85)
- Token cost: 119,102 input · 0 output

## Community Hubs (Navigation)
- Room server actions + Payload client
- Public menu experience + Persian text
- Room data loaders + media URLs
- Staff guard, Shell and room pages
- Web runtime dependencies
- Web scripts + dev dependencies
- TypeScript config
- Public write API + security
- Staff session + login
- Gramophone player
- SEO, JSON-LD + public pages
- Homepage (Harbor hero, cards)
- Key board actions (staff key)
- Prices room (register)
- Root package + workspaces
- Today-only rules + daily jobs (docs)
- Journal article page
- Analytics tracker + survey runner
- Voices constants + listening room
- Project rules + design language (docs)
- Team workflow, CI + deploy (docs)
- QR print script
- API contracts (zod)
- Voice recorder
- Database migrations
- Room kit: toast, today board, shop window
- Staff space + access keys (docs)
- Doors on today + Tehran date
- Public surveys
- Site header + navigation
- Surveys notebook room + kit sheets
- Contracts package config
- Seed script
- Journal index + categories
- Survey results + CSV
- Voices booth room
- Users, audit log + keeper guards
- Key definitions + key board page
- Voices/Tracks collections + revalidate
- Collection access helpers
- Payload config + collections registry
- Rich text + embeds
- E2E helpers + counter/rooms specs
- Counter today page
- Routing proxy + i18n
- Slugs + surveys collection
- Posts collection + blocks
- Signboard room (café settings)
- Architecture principles (docs)
- Fonts + counter layout
- Voice line + waveform
- Analytics insights
- Site layout + café JSON-LD
- Menu items + price history
- Tokens package config
- Music import script
- Payload REST route
- Globals + field-level keys
- Next config + security headers
- Voices room page
- Survey results chart
- Security + test suite (docs)
- Admin not-found
- Admin page
- Admin layout
- Voice moderation panel
- Postmark
- No invented café facts (docs)
- Design tokens
- Privacy page
- A11y spec

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 108 edges
2. `actor()` - 43 edges
3. `say()` - 38 edges
4. `toFaDigits()` - 35 edges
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
- `Adding future modules (store, artists, events, membership)` --semantically_similar_to--> `Adding a staff area: key -> door -> room -> collection access`  [INFERRED] [semantically similar]
  docs/architecture.md → CLAUDE.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Adding a staff area: key, door, room, actor guard** — apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_modules_counter_rooms_server_actor, claude_adding_area_procedure, docs_architecture_adding_future_modules, docs_phase2_design_fa_access_keys [INFERRED 0.85]
- **Today-only state that expires by Tehran date** — docs_phase2_design_fa_today_expiry_principle, docs_phase2_design_fa_menuitems_soldout, docs_phase2_design_fa_todayboard, docs_staff_guide_fa_chalkboard_room, apps_web_src_lib_tehran [INFERRED 0.85]
- **Shared hot-spot files requiring coordination** — apps_web_src_payload_config, apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_proxy, apps_web_next_config, docs_architecture_packages_tokens [EXTRACTED 1.00]

## Communities (84 total, 8 thin omitted)

### Community 0 - "Room server actions + Payload client"
Cohesion: 0.08
Nodes (67): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, getStoryBody() (+59 more)

### Community 1 - "Public menu experience + Persian text"
Cohesion: 0.05
Nodes (63): ARABIC_TO_PERSIAN, formatPrice(), jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), toLatinDigits() (+55 more)

### Community 2 - "Room data loaders + media URLs"
Cohesion: 0.05
Nodes (66): asMedia(), MediaLike, ORIGIN, relativeUrl(), getShelf(), idOf(), Pick, Shelf (+58 more)

### Community 3 - "Staff guard, Shell and room pages"
Cohesion: 0.08
Nodes (37): dynamic, HomeRoom(), metadata, dynamic, JournalRoom(), metadata, dynamic, MePage() (+29 more)

### Community 4 - "Web runtime dependencies"
Cohesion: 0.05
Nodes (43): @abi/contracts, @abi/tokens, dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, cross-env, dotenv (+35 more)

### Community 5 - "Web scripts + dev dependencies"
Cohesion: 0.05
Nodes (41): description, devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react (+33 more)

### Community 6 - "TypeScript config"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 7 - "Public write API + security"
Cohesion: 0.16
Nodes (25): deviceOf(), dynamic, POST(), POST(), dynamic, GET(), PURPOSES, downsample() (+17 more)

### Community 8 - "Staff session + login"
Cohesion: 0.15
Nodes (19): dynamic, LoginPage(), metadata, safeNext(), forgetRate(), ActionResult, audit(), changePasswordAction() (+11 more)

### Community 9 - "Gramophone player"
Cohesion: 0.12
Nodes (21): ARM, Gramophone(), PLATTER, TONE, MiniPlayer(), RecordVM, AudioKind, el() (+13 more)

### Community 10 - "SEO, JSON-LD + public pages"
Cohesion: 0.14
Nodes (20): GET(), revalidate, robots(), generateMetadata(), MenuPage(), revalidate, HomePage(), metadata (+12 more)

### Community 11 - "Homepage (Harbor hero, cards)"
Cohesion: 0.14
Nodes (15): revalidate, formatDate(), toFaDigits(), JournalIndex(), PostCard(), EMBLEM_ART, ChalkNote(), Daypart (+7 more)

### Community 12 - "Key board actions (staff key)"
Cohesion: 0.18
Nodes (18): [path = '/', name = 'page'], createPersonAction(), keeper(), resetPasswordAction(), say(), setActiveAction(), setKeysAction(), tempPassword() (+10 more)

### Community 13 - "Prices room (register)"
Cohesion: 0.16
Nodes (19): faMoney(), MoneyInput(), PriceBook, PriceLine, PriceLog, PriceSection, PriceVariant, BulkSheet() (+11 more)

### Community 14 - "Root package + workspaces"
Cohesion: 0.10
Nodes (20): description, engines, node, name, private, scripts, build, dev (+12 more)

### Community 15 - "Today-only rules + daily jobs (docs)"
Cohesion: 0.12
Nodes (20): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), QrCodes collection (table/poster codes for analytics) (+12 more)

### Community 16 - "Journal article page"
Cohesion: 0.20
Nodes (14): ArticlePage(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), ArticleBar(), BackToJournal(), ReadSentinel() (+6 more)

### Community 17 - "Analytics tracker + survey runner"
Cohesion: 0.19
Nodes (14): AnalyticsTracker(), flush(), getSource(), optedOut(), queue, sessionId(), setSource(), track() (+6 more)

### Community 18 - "Voices constants + listening room"
Cohesion: 0.22
Nodes (14): MOOD_INK, MOOD_LABELS, THEME_LABELS, VoiceStatus, PublicVoice, AnalyticsEventInput, AnalyticsEventName, baseMime() (+6 more)

### Community 19 - "Project rules + design language (docs)"
Cohesion: 0.16
Nodes (18): CLAUDE.md (project instructions for Claude), Secrets and per-developer local data rules, docker-compose.yml (local infra), SeaweedFS S3 gateway service (:8333), S3-compatible object storage for images/audio (access-checked voice file route), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist) (+10 more)

### Community 20 - "Team workflow, CI + deploy (docs)"
Cohesion: 0.18
Nodes (16): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod) (+8 more)

### Community 21 - "QR print script"
Cohesion: 0.15
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 22 - "API contracts (zod)"
Cohesion: 0.16
Nodes (14): dynamic, LIMIT_SCALE, AnswerValue, QuestionShape, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, spamGuard (+6 more)

### Community 23 - "Voice recorder"
Cohesion: 0.22
Nodes (12): metadata, analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress() (+4 more)

### Community 25 - "Room kit: toast, today board, shop window"
Cohesion: 0.16
Nodes (16): ShopWindow(), faNum(), useToast(), LayerDesigner(), Slider(), Board, BoardItem, AnnounceSheet() (+8 more)

### Community 26 - "Staff space + access keys (docs)"
Cohesion: 0.21
Nodes (17): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys) (+9 more)

### Community 27 - "Doors on today + Tehran date"
Cohesion: 0.18
Nodes (12): dynamic, metadata, TodayRoom(), tehranDate(), tehranDayLine(), PersonVM, Door, doorsFor() (+4 more)

### Community 28 - "Public surveys"
Cohesion: 0.21
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 29 - "Site header + navigation"
Cohesion: 0.25
Nodes (8): useSitePath(), HeaderShell(), MenuCta(), NAV, NavKey, NavDialog(), SiteFooter(), Logo()

### Community 30 - "Surveys notebook room + kit sheets"
Cohesion: 0.17
Nodes (14): Sheet(), Toast, useDialog(), DraftQuestion, QType, blankQ(), Builder(), dayOf() (+6 more)

### Community 31 - "Contracts package config"
Cohesion: 0.12
Nodes (15): dependencies, zod, description, devDependencies, vitest, exports, ./constants, vitest (+7 more)

### Community 32 - "Seed script"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+5 more)

### Community 33 - "Journal index + categories"
Cohesion: 0.27
Nodes (12): CategoryPage(), generateMetadata(), generateStaticParams(), revalidate, JournalPage(), metadata, revalidate, breadcrumbJsonLd() (+4 more)

### Community 34 - "Survey results + CSV"
Cohesion: 0.25
Nodes (12): getNotebook(), NoteSurvey, toDraft(), aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow (+4 more)

### Community 35 - "Voices booth room"
Cohesion: 0.16
Nodes (14): Booth(), decide(), saveWords(), EraseButton(), MOOD_HEX, Pile, pileOf(), Slip() (+6 more)

### Community 36 - "Users, audit log + keeper guards"
Cohesion: 0.16
Nodes (13): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+5 more)

### Community 37 - "Key definitions + key board page"
Cohesion: 0.21
Nodes (11): dynamic, KeysPage(), metadata, KEY_NAMES, keysOf(), LEGACY_ROLE_KEYS, PresetName, PRESETS (+3 more)

### Community 38 - "Voices/Tracks collections + revalidate"
Cohesion: 0.19
Nodes (10): href(), revalidateSite(), SLEEVE_TONES, Tracks, audit, privateField(), Voices, PUBLIC_STATUSES (+2 more)

### Community 39 - "Collection access helpers"
Cohesion: 0.25
Nodes (9): allow(), isStaff(), MEDIA_KEYS, nobody(), publishedOrStaff(), staffField(), userOf(), Media (+1 more)

### Community 40 - "Payload config + collections registry"
Cohesion: 0.20
Nodes (11): AnalyticsEvents, Authors, group, JournalCategories, Tags, notifyVoiceTask, purgeAnalyticsTask, MenuCategories (+3 more)

### Community 41 - "Rich text + embeds"
Cohesion: 0.18
Nodes (10): Embed(), parseEmbed(), Provider, BlockNode, FigureFields, GalleryFields, QAFields, RichText() (+2 more)

### Community 42 - "E2E helpers + counter/rooms specs"
Cohesion: 0.24
Nodes (5): adminApi(), BASE, KEEPER, ROOMS, created

### Community 43 - "Counter today page"
Cohesion: 0.21
Nodes (12): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+4 more)

### Community 44 - "Routing proxy + i18n"
Cohesion: 0.22
Nodes (11): defaultLocale, Locale, localeMeta, locales, config, holdsKeeperKey(), proxy(), tokenClaims() (+3 more)

### Community 45 - "Slugs + surveys collection"
Cohesion: 0.23
Nodes (8): formatSlug(), slugField(), slugify(), common, options, questionBlocks, surveyResultsAccess, Surveys

### Community 46 - "Posts collection + blocks"
Cohesion: 0.20
Nodes (10): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+2 more)

### Community 47 - "Signboard room (café settings)"
Cohesion: 0.36
Nodes (9): Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA, Shift (+1 more)

### Community 48 - "Architecture principles (docs)"
Cohesion: 0.20
Nodes (12): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+4 more)

### Community 49 - "Fonts + counter layout"
Cohesion: 0.20
Nodes (8): metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 50 - "Voice line + waveform"
Cohesion: 0.27
Nodes (6): formatDayMonth(), formatDuration(), seekVoice, toggleVoice(), VoiceLine(), Waveform()

### Community 51 - "Analytics insights"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 52 - "Site layout + café JSON-LD"
Cohesion: 0.33
Nodes (8): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), SiteHeader(), getSiteSettings

### Community 53 - "Menu items + price history"
Cohesion: 0.25
Nodes (6): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), ITEM_STATUS

### Community 54 - "Tokens package config"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 55 - "Music import script"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 56 - "Payload REST route"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 57 - "Globals + field-level keys"
Cohesion: 0.38
Nodes (5): guardFields(), allowField(), group, HomePage, SiteSettings

### Community 58 - "Next config + security headers"
Cohesion: 0.33
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 59 - "Voices room page"
Cohesion: 0.47
Nodes (4): dynamic, metadata, VoicesRoom(), getBooth()

### Community 60 - "Survey results chart"
Cohesion: 0.60
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 61 - "Security + test suite (docs)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 67 - "No invented café facts (docs)"
Cohesion: 0.50
Nodes (4): Never invent café facts (prices, address, hours), SiteSettings hoursExceptions (closures, special hours), Nothing fabricated is published, سر در (café settings room: hours on brass plate, address, map)

### Community 68 - "Design tokens"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

## Ambiguous Edges - Review These
- `Today-only things expire by date (no cron)` → `Morning daily job (archive board, expire sold-out, roll up stats)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **346 isolated node(s):** `dirname`, `httpsSite`, `csp`, `securityHeaders`, `nextConfig` (+341 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Today-only things expire by date (no cron)` and `Morning daily job (archive board, expire sold-out, roll up stats)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `Room server actions + Payload client` to `Public menu experience + Persian text`, `Room data loaders + media URLs`, `Staff guard, Shell and room pages`, `Public write API + security`, `Staff session + login`, `SEO, JSON-LD + public pages`, `Key board actions (staff key)`, `Prices room (register)`, `Journal article page`, `Voices constants + listening room`, `API contracts (zod)`, `Doors on today + Tehran date`, `Public surveys`, `Journal index + categories`, `Survey results + CSV`, `Key definitions + key board page`, `Signboard room (café settings)`, `Site layout + café JSON-LD`, `Voices room page`?**
  _High betweenness centrality (0.126) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `Project rules + design language (docs)` to `Room server actions + Payload client`, `No invented café facts (docs)`, `Routing proxy + i18n`, `Architecture principles (docs)`, `Team workflow, CI + deploy (docs)`, `Staff space + access keys (docs)`, `Doors on today + Tehran date`, `Surveys notebook room + kit sheets`?**
  _High betweenness centrality (0.045) - this node is a cross-community bridge._
- **Why does `holds()` connect `Staff guard, Shell and room pages` to `Room server actions + Payload client`, `Room data loaders + media URLs`, `Users, audit log + keeper guards`, `Key definitions + key board page`, `Voices/Tracks collections + revalidate`, `Collection access helpers`, `Doors on today + Tehran date`, `Staff session + login`, `Slugs + surveys collection`, `Globals + field-level keys`, `Voices room page`?**
  _High betweenness centrality (0.023) - this node is a cross-community bridge._
- **What connects `dirname`, `httpsSite`, `csp` to the rest of the system?**
  _346 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Room server actions + Payload client` be split into smaller, more focused modules?**
  _Cohesion score 0.07963561563326477 - nodes in this community are weakly interconnected._
- **Should `Public menu experience + Persian text` be split into smaller, more focused modules?**
  _Cohesion score 0.053776079929473995 - nodes in this community are weakly interconnected._