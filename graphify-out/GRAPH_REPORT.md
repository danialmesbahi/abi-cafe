# Graph Report - Abi Cafe  (2026-10-04)

## Corpus Check
- 249 files · ~121,742 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1426 nodes · 3515 edges · 86 communities (77 shown, 9 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 83 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `5f77d98f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- getPayloadClient
- keys.ts
- WritingDesk.tsx
- session.ts
- dependencies
- scripts
- compilerOptions
- security.ts
- counter/actions.ts
- Gramophone.tsx
- MenuCategories.ts
- HarborHero.tsx
- [slug]/page/[n]/page.tsx
- ShopWindow.tsx
- scripts
- seed.ts
- jsonld.tsx
- PricesRoom.tsx
- toFaDigits
- CLAUDE.md (project instructions for Claude)
- کار تیمی (Team workflow guide)
- qr.ts
- Voices.ts
- journal/[slug]/page.tsx
- migrations/index.ts
- faNum
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- SailNav.tsx
- Architecture doc
- [locale]/layout.tsx
- [locale]/page.tsx
- contracts/package.json
- persian.ts
- VoiceRecorder.tsx
- src/constants.ts
- surveys/queries.ts
- Crate.tsx
- SurveyResults.tsx
- MenuItems.ts
- access.ts
- payload.config.ts
- Booth.tsx
- home/data.ts
- [...slug]/route.ts
- اتاق‌ها (staff rooms, one per door)
- trayStore.ts
- Posts.ts
- SurveyRunner.tsx
- [[...segments]]/not-found.tsx
- MenuDesk.tsx
- MenuExperience.tsx
- Insights.tsx
- next.config.ts
- Notebook.tsx
- tokens/package.json
- import-music.ts
- counter/page.tsx
- doors.ts
- (payload)/layout.tsx
- kit.tsx
- persianText.ts
- Users.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- ModerationPanel.tsx
- Postmark.tsx
- journal/data.ts
- tokens/src/index.ts
- privacy/page.tsx
- a11y.spec.ts
- [[...segments]]/page.tsx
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

## Communities (86 total, 9 thin omitted)

### Community 0 - "getPayloadClient"
Cohesion: 0.08
Nodes (67): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, getStoryBody() (+59 more)

### Community 1 - "keys.ts"
Cohesion: 0.14
Nodes (22): guardFields(), KeyBoard(), label(), NewPersonSheet(), ordered(), PersonVM, RingSheet(), TAG_HEX (+14 more)

### Community 2 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (29): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+21 more)

### Community 3 - "session.ts"
Cohesion: 0.10
Nodes (33): dynamic, KeysPage(), metadata, dynamic, MenuRoom(), metadata, dynamic, metadata (+25 more)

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
Cohesion: 0.10
Nodes (37): deviceOf(), dynamic, POST(), dynamic, POST(), dynamic, GET(), PURPOSES (+29 more)

### Community 8 - "counter/actions.ts"
Cohesion: 0.13
Nodes (26): dynamic, LoginPage(), metadata, safeNext(), forgetRate(), ActionResult, audit(), changePasswordAction() (+18 more)

### Community 9 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (43): ARM, Crate(), Gramophone(), HORN, PLATTER, reduced(), TONE, toPlayable() (+35 more)

### Community 10 - "MenuCategories.ts"
Cohesion: 0.38
Nodes (5): formatSlug(), slugField(), MenuCategories, EMBLEMS, INKS

### Community 11 - "HarborHero.tsx"
Cohesion: 0.23
Nodes (10): Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key(), MenuKey() (+2 more)

### Community 12 - "[slug]/page/[n]/page.tsx"
Cohesion: 0.19
Nodes (15): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+7 more)

### Community 13 - "ShopWindow.tsx"
Cohesion: 0.21
Nodes (12): Window, glide(), HOLDS, label(), SectionOrder(), ShopWindow(), useToast(), HomeFlow() (+4 more)

### Community 14 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 15 - "seed.ts"
Cohesion: 0.27
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+5 more)

### Community 16 - "jsonld.tsx"
Cohesion: 0.14
Nodes (23): GET(), revalidate, robots(), JournalPage(), metadata, revalidate, generateMetadata(), MenuPage() (+15 more)

### Community 17 - "PricesRoom.tsx"
Cohesion: 0.18
Nodes (17): faMoney(), MoneyInput(), PriceBook, PriceLine, PriceLog, BulkSheet(), dayOf(), LogSheet() (+9 more)

### Community 18 - "toFaDigits"
Cohesion: 0.33
Nodes (10): formatDate(), toFaDigits(), JournalIndex(), PostCard(), Card(), SeasonFeature(), SeasonLeft(), two() (+2 more)

### Community 19 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.20
Nodes (15): CLAUDE.md (project instructions for Claude), Never invent café facts (prices, address, hours), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+7 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (17): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+9 more)

### Community 21 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 22 - "Voices.ts"
Cohesion: 0.16
Nodes (16): formatDayMonth(), audit, privateField(), Voices, seekVoice, toggleVoice(), VoiceLine(), MOOD_INK (+8 more)

### Community 23 - "journal/[slug]/page.tsx"
Cohesion: 0.07
Nodes (47): dynamic, metadata, TodayRoom(), ArticlePage(), generateMetadata(), generateStaticParams(), revalidate, asMedia() (+39 more)

### Community 25 - "faNum"
Cohesion: 0.21
Nodes (12): faNum(), Board, BoardItem, AnnounceSheet(), IDEAS, Live, NoteSheet(), PinSheet() (+4 more)

### Community 26 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.14
Nodes (26): «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), DailyStats (nightly rollup of raw events) (+18 more)

### Community 27 - "SailNav.tsx"
Cohesion: 0.21
Nodes (8): HeaderShell(), NAV, NavKey, SailNav(), SiteFooter(), SiteHeader(), Lenj(), Logo()

### Community 28 - "Architecture doc"
Cohesion: 0.18
Nodes (13): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, i18n / RTL (Persian default locale, clean URLs, logical properties), Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, S3-compatible object storage for images/audio (access-checked voice file route) (+5 more)

### Community 29 - "[locale]/layout.tsx"
Cohesion: 0.08
Nodes (29): metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin (+21 more)

### Community 30 - "[locale]/page.tsx"
Cohesion: 0.24
Nodes (8): HomePage(), revalidate, DAY_FA, OpeningHours(), SpotlightWall(), getHomePage, getSiteSettings, getPublicVoices()

### Community 31 - "contracts/package.json"
Cohesion: 0.12
Nodes (15): dependencies, zod, description, devDependencies, vitest, exports, ./constants, vitest (+7 more)

### Community 32 - "persian.ts"
Cohesion: 0.22
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), toLatinDigits(), weekday (+2 more)

### Community 33 - "VoiceRecorder.tsx"
Cohesion: 0.18
Nodes (14): metadata, formatDuration(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport (+6 more)

### Community 34 - "src/constants.ts"
Cohesion: 0.09
Nodes (32): Embed(), parseEmbed(), Provider, DraftQuestion, getNotebook(), NoteSurvey, toDraft(), common (+24 more)

### Community 35 - "surveys/queries.ts"
Cohesion: 0.24
Nodes (11): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+3 more)

### Community 36 - "Crate.tsx"
Cohesion: 0.31
Nodes (7): AddSheet(), Crate(), move(), toneOf(), TONES, Turntable(), useDeck()

### Community 37 - "SurveyResults.tsx"
Cohesion: 0.60
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 38 - "MenuItems.ts"
Cohesion: 0.29
Nodes (5): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges()

### Community 39 - "access.ts"
Cohesion: 0.18
Nodes (12): allow(), isStaff(), MEDIA_KEYS, nobody(), publishedOrStaff(), staffField(), userOf(), Media (+4 more)

### Community 40 - "payload.config.ts"
Cohesion: 0.14
Nodes (15): AnalyticsEvents, Authors, group, JournalCategories, Tags, notifyVoiceTask, purgeAnalyticsTask, group (+7 more)

### Community 41 - "Booth.tsx"
Cohesion: 0.16
Nodes (14): Booth(), decide(), saveWords(), EraseButton(), MOOD_HEX, Pile, pileOf(), Slip() (+6 more)

### Community 42 - "home/data.ts"
Cohesion: 0.07
Nodes (55): dynamic, HomeRoom(), metadata, addMonths(), BREAKS, d2g(), d2j(), daysBetween() (+47 more)

### Community 43 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 44 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.14
Nodes (14): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room) (+6 more)

### Community 45 - "trayStore.ts"
Cohesion: 0.19
Nodes (17): formatPrice(), HomePicks(), ItemCard(), ItemSheet(), Tray(), addToTray(), clearTray(), empty (+9 more)

### Community 46 - "Posts.ts"
Cohesion: 0.17
Nodes (12): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+4 more)

### Community 47 - "SurveyRunner.tsx"
Cohesion: 0.15
Nodes (17): useSitePath(), AnalyticsTracker(), flush(), getSource(), optedOut(), queue, sessionId(), setSource() (+9 more)

### Community 49 - "MenuDesk.tsx"
Cohesion: 0.09
Nodes (31): Desk, DeskCategory, DeskItem, blank(), ING, INK_HEX, LayerDesigner(), Slider() (+23 more)

### Community 50 - "MenuExperience.tsx"
Cohesion: 0.20
Nodes (12): clamp(), Filter, FlavorMap(), toPos(), Daypart, daypartNow(), FlavorMap, MenuExperience() (+4 more)

### Community 51 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 52 - "next.config.ts"
Cohesion: 0.33
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 53 - "Notebook.tsx"
Cohesion: 0.24
Nodes (10): QType, blankQ(), Builder(), dayOf(), MOOD_HEX, Notebook(), setStatus(), pct() (+2 more)

### Community 54 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 55 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 56 - "counter/page.tsx"
Cohesion: 0.14
Nodes (17): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+9 more)

### Community 57 - "doors.ts"
Cohesion: 0.47
Nodes (5): doorsFor(), fa(), Staff, Adding a staff area: key -> door -> room -> collection access, Adding future modules (store, artists, events, membership)

### Community 59 - "kit.tsx"
Cohesion: 0.67
Nodes (3): Sheet(), Toast, useDialog()

### Community 60 - "persianText.ts"
Cohesion: 0.52
Nodes (6): cleanFa(), clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 61 - "Users.ts"
Cohesion: 0.16
Nodes (13): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+5 more)

### Community 63 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 67 - "journal/data.ts"
Cohesion: 0.18
Nodes (14): dynamic, JournalRoom(), metadata, dynamic, metadata, MusicRoom(), Desk, getWritingDesk() (+6 more)

### Community 68 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **366 isolated node(s):** `PLATTER`, `ARM`, `HORN`, `WAVE`, `TONE` (+361 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `src/constants.ts`, `surveys/queries.ts`, `session.ts`, `journal/data.ts`, `security.ts`, `counter/actions.ts`, `home/data.ts`, `[slug]/page/[n]/page.tsx`, `jsonld.tsx`, `Voices.ts`, `journal/[slug]/page.tsx`, `doors.ts`, `[locale]/page.tsx`?**
  _High betweenness centrality (0.127) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `getPayloadClient`, `کار تیمی (Team workflow guide)`, `journal/[slug]/page.tsx`, `doors.ts`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `kit.tsx`, `Architecture doc`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `persian.ts`, `VoiceRecorder.tsx`, `surveys/queries.ts`, `Gramophone.tsx`, `home/data.ts`, `[slug]/page/[n]/page.tsx`, `trayStore.ts`, `SurveyRunner.tsx`, `jsonld.tsx`, `MenuDesk.tsx`, `MenuExperience.tsx`, `Voices.ts`, `journal/[slug]/page.tsx`, `doors.ts`, `[locale]/page.tsx`?**
  _High betweenness centrality (0.032) - this node is a cross-community bridge._
- **What connects `PLATTER`, `ARM`, `HORN` to the rest of the system?**
  _366 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `getPayloadClient` be split into smaller, more focused modules?**
  _Cohesion score 0.08280638361939174 - nodes in this community are weakly interconnected._
- **Should `keys.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13675213675213677 - nodes in this community are weakly interconnected._