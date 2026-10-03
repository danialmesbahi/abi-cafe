# Graph Report - Abi Cafe  (2026-10-03)

## Corpus Check
- 231 files · ~109,073 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1320 nodes · 3166 edges · 87 communities (78 shown, 9 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 81 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `06b08e88`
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
- counter/actions.ts
- player.ts
- absolute
- [locale]/page.tsx
- DoorLogin.tsx
- PricesRoom.tsx
- scripts
- doors.ts
- menu/queries.ts
- SurveyRunner.tsx
- getStaff
- CLAUDE.md (project instructions for Claude)
- کار تیمی (Team workflow guide)
- qr.ts
- Voices.ts
- VoiceRecorder.tsx
- migrations/index.ts
- faNum
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- src/constants.ts
- Architecture doc
- SailNav.tsx
- toFaDigits
- contracts/package.json
- seed.ts
- [slug]/page/[n]/page.tsx
- Surveys.ts
- surveys/queries.ts
- keys.ts
- persian.ts
- Shell.tsx
- access.ts
- payload.config.ts
- next.config.ts
- counter.spec.ts
- menu/constants.ts
- proxy.ts
- SurveyResults.tsx
- shot.mjs
- RichText.tsx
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
- useToast
- Morning daily job (archive board, expire sold-out, roll up stats)
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- (payload)/layout.tsx
- ModerationPanel.tsx
- Postmark.tsx
- MenuExperience.tsx
- tokens/src/index.ts
- privacy/page.tsx
- a11y.spec.ts
- [[...segments]]/not-found.tsx
- [[...segments]]/page.tsx
- home/data.ts
- kit.tsx
- formatPrice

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

## Communities (87 total, 9 thin omitted)

### Community 0 - "getPayloadClient"
Cohesion: 0.07
Nodes (74): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, CategoryDraft (+66 more)

### Community 1 - "trayStore.ts"
Cohesion: 0.26
Nodes (13): Tray(), addToTray(), clearTray(), empty, lines, listeners, load(), save() (+5 more)

### Community 2 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (27): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+19 more)

### Community 3 - "session.ts"
Cohesion: 0.10
Nodes (27): dynamic, JournalRoom(), metadata, dynamic, MenuRoom(), metadata, dynamic, metadata (+19 more)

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
Cohesion: 0.14
Nodes (28): deviceOf(), dynamic, POST(), dynamic, POST(), dynamic, GET(), PURPOSES (+20 more)

### Community 8 - "counter/actions.ts"
Cohesion: 0.20
Nodes (21): audit(), createPersonAction(), keeper(), normUsername(), resetPasswordAction(), say(), setActiveAction(), setKeysAction() (+13 more)

### Community 9 - "player.ts"
Cohesion: 0.10
Nodes (27): formatDayMonth(), formatDuration(), ARM, CrateRail(), Gramophone(), PLATTER, TONE, MiniPlayer() (+19 more)

### Community 10 - "absolute"
Cohesion: 0.19
Nodes (14): GET(), revalidate, robots(), metadata, revalidate, generateMetadata(), MenuPage(), revalidate (+6 more)

### Community 11 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (18): HomePage(), revalidate, EMBLEM_ART, Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART (+10 more)

### Community 12 - "DoorLogin.tsx"
Cohesion: 0.20
Nodes (9): forgetRate(), ActionResult, changePasswordAction(), loginAction(), DoorLogin(), Eye(), JsFlag(), PasswordForm() (+1 more)

### Community 13 - "PricesRoom.tsx"
Cohesion: 0.18
Nodes (17): faMoney(), MoneyInput(), PriceBook, PriceLine, PriceLog, BulkSheet(), dayOf(), LogSheet() (+9 more)

### Community 14 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 15 - "doors.ts"
Cohesion: 0.13
Nodes (17): Door, doorsFor(), fa(), Adding a staff area: key -> door -> room -> collection access, Adding future modules (store, artists, events, membership), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours) (+9 more)

### Community 16 - "menu/queries.ts"
Cohesion: 0.17
Nodes (22): PricesPage(), asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN, relativeUrl(), getStoryBody(), getWritingDesk() (+14 more)

### Community 17 - "SurveyRunner.tsx"
Cohesion: 0.21
Nodes (12): flush(), getSource(), optedOut(), queue, sessionId(), track(), Answers, Question() (+4 more)

### Community 18 - "getStaff"
Cohesion: 0.31
Nodes (8): dynamic, LoginPage(), metadata, safeNext(), logoutAction(), cookieName(), currentSessionId(), getStaff

### Community 19 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (18): CLAUDE.md (project instructions for Claude), Never invent café facts (prices, address, hours), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+10 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (17): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+9 more)

### Community 21 - "qr.ts"
Cohesion: 0.15
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 22 - "Voices.ts"
Cohesion: 0.15
Nodes (18): metadata, revalidate, VoicesPage(), audit, privateField(), Voices, VoiceRoom(), MOOD_INK (+10 more)

### Community 23 - "VoiceRecorder.tsx"
Cohesion: 0.19
Nodes (14): metadata, analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress() (+6 more)

### Community 25 - "faNum"
Cohesion: 0.17
Nodes (14): faNum(), LayerDesigner(), Slider(), Board, BoardItem, AnnounceSheet(), IDEAS, Live (+6 more)

### Community 26 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+9 more)

### Community 27 - "src/constants.ts"
Cohesion: 0.16
Nodes (17): AnalyticsEvents, ANALYTICS_EVENTS, AnswerValue, MOODS, QUESTION_TYPES, QuestionShape, ratingBounds(), VOICE_LIMITS (+9 more)

### Community 28 - "Architecture doc"
Cohesion: 0.20
Nodes (12): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks) (+4 more)

### Community 29 - "SailNav.tsx"
Cohesion: 0.18
Nodes (10): useSitePath(), AnalyticsTracker(), setSource(), HeaderShell(), NAV, NavKey, SailNav(), SiteHeader() (+2 more)

### Community 30 - "toFaDigits"
Cohesion: 0.16
Nodes (18): ArticlePage(), generateMetadata(), generateStaticParams(), revalidate, formatDate(), toFaDigits(), computeReadingTime(), ArticleBar() (+10 more)

### Community 31 - "contracts/package.json"
Cohesion: 0.12
Nodes (15): dependencies, zod, description, devDependencies, vitest, exports, ./constants, vitest (+7 more)

### Community 32 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+5 more)

### Community 33 - "[slug]/page/[n]/page.tsx"
Cohesion: 0.18
Nodes (16): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+8 more)

### Community 34 - "Surveys.ts"
Cohesion: 0.14
Nodes (21): DraftQuestion, getNotebook(), NoteSurvey, toDraft(), common, options, questionBlocks, surveyResultsAccess (+13 more)

### Community 35 - "surveys/queries.ts"
Cohesion: 0.20
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 36 - "keys.ts"
Cohesion: 0.13
Nodes (23): dynamic, KeysPage(), metadata, guardFields(), PersonVM, allowField(), audit, guardDelete() (+15 more)

### Community 37 - "persian.ts"
Cohesion: 0.23
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), searchKey(), toLatinDigits() (+2 more)

### Community 38 - "Shell.tsx"
Cohesion: 0.14
Nodes (19): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+11 more)

### Community 39 - "access.ts"
Cohesion: 0.09
Nodes (28): href(), JOURNAL_LISTS, revalidateSite(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock (+20 more)

### Community 40 - "payload.config.ts"
Cohesion: 0.17
Nodes (13): Authors, group, JournalCategories, Tags, Users, notifyVoiceTask, purgeAnalyticsTask, Tracks (+5 more)

### Community 41 - "next.config.ts"
Cohesion: 0.33
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 42 - "counter.spec.ts"
Cohesion: 0.24
Nodes (5): adminApi(), BASE, KEEPER, ROOMS, created

### Community 43 - "menu/constants.ts"
Cohesion: 0.22
Nodes (10): formatSlug(), slugField(), MenuCategories, DAILY, MenuItems, DIET_TAGS, EMBLEMS, INGREDIENTS (+2 more)

### Community 44 - "proxy.ts"
Cohesion: 0.18
Nodes (13): defaultLocale, Locale, localeMeta, locales, config, holdsKeeperKey(), proxy(), tokenClaims() (+5 more)

### Community 45 - "SurveyResults.tsx"
Cohesion: 0.60
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 47 - "RichText.tsx"
Cohesion: 0.22
Nodes (8): Embed(), parseEmbed(), Provider, BlockNode, FigureFields, GalleryFields, QAFields, RichText()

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
Cohesion: 0.31
Nodes (7): dynamic, metadata, TodayRoom(), tehranDate(), tehranDayLine(), BoardCategory, getBoard()

### Community 53 - "Notebook.tsx"
Cohesion: 0.24
Nodes (10): QType, blankQ(), Builder(), dayOf(), MOOD_HEX, Notebook(), setStatus(), pct() (+2 more)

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
Cohesion: 0.15
Nodes (15): Booth(), decide(), saveWords(), EraseButton(), MOOD_HEX, Pile, pileOf(), Slip() (+7 more)

### Community 58 - "MenuDesk.tsx"
Cohesion: 0.12
Nodes (16): Desk, DeskCategory, DeskItem, ING, INK_HEX, STATUS, Tab, TABS (+8 more)

### Community 59 - "[locale]/layout.tsx"
Cohesion: 0.24
Nodes (11): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), DAY_MAP, JsonLd(), SITE_ID (+3 more)

### Community 61 - "useToast"
Cohesion: 0.33
Nodes (6): ShopWindow(), useToast(), blank(), MenuDesk(), moveCat(), moveItem()

### Community 62 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 63 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 67 - "MenuExperience.tsx"
Cohesion: 0.20
Nodes (12): clamp(), Filter, FlavorMap(), toPos(), Daypart, daypartNow(), FlavorMap, MenuExperience() (+4 more)

### Community 68 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 86 - "home/data.ts"
Cohesion: 0.26
Nodes (10): dynamic, HomeRoom(), metadata, getShelf(), idOf(), Pick, Shelf, thumb() (+2 more)

### Community 87 - "kit.tsx"
Cohesion: 0.67
Nodes (3): Sheet(), Toast, useDialog()

### Community 89 - "formatPrice"
Cohesion: 0.24
Nodes (9): formatPrice(), ItemCard(), ItemSheet(), Emblem, Ink, MenuCategoryVM, artStamps, Emblem() (+1 more)

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **351 isolated node(s):** `dirname`, `httpsSite`, `csp`, `securityHeaders`, `nextConfig` (+346 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `session.ts`, `security.ts`, `counter/actions.ts`, `absolute`, `[locale]/page.tsx`, `DoorLogin.tsx`, `doors.ts`, `menu/queries.ts`, `getStaff`, `Voices.ts`, `toFaDigits`, `[slug]/page/[n]/page.tsx`, `Surveys.ts`, `surveys/queries.ts`, `keys.ts`, `reports/page.tsx`, `today/data.ts`, `[locale]/layout.tsx`, `home/data.ts`?**
  _High betweenness centrality (0.140) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `getPayloadClient`, `proxy.ts`, `doors.ts`, `today/data.ts`, `کار تیمی (Team workflow guide)`, `kit.tsx`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `Architecture doc`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `[slug]/page/[n]/page.tsx`, `trayStore.ts`, `surveys/queries.ts`, `MenuExperience.tsx`, `persian.ts`, `player.ts`, `[locale]/page.tsx`, `doors.ts`, `SurveyRunner.tsx`, `Voices.ts`, `VoiceRecorder.tsx`, `MenuDesk.tsx`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._
- **What connects `dirname`, `httpsSite`, `csp` to the rest of the system?**
  _351 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `getPayloadClient` be split into smaller, more focused modules?**
  _Cohesion score 0.07095078834209269 - nodes in this community are weakly interconnected._
- **Should `WritingDesk.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10967741935483871 - nodes in this community are weakly interconnected._