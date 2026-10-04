# Graph Report - Abi Cafe  (2026-10-04)

## Corpus Check
- 249 files · ~122,422 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1427 nodes · 3516 edges · 87 communities (78 shown, 9 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 83 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `82b78de8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- getPayloadClient
- globals.ts
- WritingDesk.tsx
- holds
- dependencies
- scripts
- compilerOptions
- security.ts
- keys.ts
- Gramophone.tsx
- Surveys.ts
- HarborHero.tsx
- reports/page.tsx
- ShopWindow.tsx
- scripts
- seed.ts
- journal/[slug]/page.tsx
- PricesRoom.tsx
- toFaDigits
- Design language v2 doc
- کار تیمی (Team workflow guide)
- qr.ts
- VoiceRecorder.tsx
- relativeUrl
- migrations/index.ts
- faNum
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- MenuDesk.tsx
- CLAUDE.md (project instructions for Claude)
- [locale]/layout.tsx
- [locale]/page.tsx
- contracts/package.json
- persian.ts
- contracts/src/index.ts
- surveys/data.ts
- surveys/queries.ts
- Crate.tsx
- SurveyResults.tsx
- MenuItems.ts
- access.ts
- payload.config.ts
- Voices.ts
- home/data.ts
- [...slug]/route.ts
- اتاق‌ها (staff rooms, one per door)
- trayStore.ts
- Posts.ts
- ItemSheet.tsx
- [[...segments]]/not-found.tsx
- menu/queries.ts
- MenuExperience.tsx
- Insights.tsx
- next.config.ts
- Notebook.tsx
- tokens/package.json
- import-music.ts
- Shell.tsx
- doors.ts
- (payload)/layout.tsx
- Morning daily job (archive board, expire sold-out, roll up stats)
- json
- Users.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- ModerationPanel.tsx
- Postmark.tsx
- session.ts
- tokens/src/index.ts
- privacy/page.tsx
- a11y.spec.ts
- music/page.tsx
- [[...segments]]/page.tsx
- shot.mjs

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
- `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)` --semantically_similar_to--> `Never invent café facts (prices, address, hours)`  [INFERRED] [semantically similar]
  docs/team-workflow-fa.md → CLAUDE.md
- `CLAUDE.md (project instructions for Claude)` --references--> `actor()`  [EXTRACTED]
  CLAUDE.md → apps/web/src/modules/counter/rooms/server.ts
- `Access always checked on the server, not by hiding buttons` --references--> `actor()`  [INFERRED]
  docs/phase2-design-fa.md → apps/web/src/modules/counter/rooms/server.ts
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Nothing fabricated is published`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/phase2-design-fa.md
- `Adding future modules (store, artists, events, membership)` --semantically_similar_to--> `Adding a staff area: key -> door -> room -> collection access`  [INFERRED] [semantically similar]
  docs/architecture.md → CLAUDE.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Shared hot-spot files requiring coordination** — apps_web_src_payload_config, apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_proxy, apps_web_next_config, docs_architecture_packages_tokens [EXTRACTED 1.00]
- **Adding a staff area: key, door, room, actor guard** — apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_modules_counter_rooms_server_actor, claude_adding_area_procedure, docs_architecture_adding_future_modules, docs_phase2_design_fa_access_keys [INFERRED 0.85]
- **Today-only state that expires by Tehran date** — docs_phase2_design_fa_today_expiry_principle, docs_phase2_design_fa_menuitems_soldout, docs_phase2_design_fa_todayboard, docs_staff_guide_fa_chalkboard_room, apps_web_src_lib_tehran [INFERRED 0.85]

## Communities (87 total, 9 thin omitted)

### Community 0 - "getPayloadClient"
Cohesion: 0.08
Nodes (66): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, getStoryBody() (+58 more)

### Community 1 - "globals.ts"
Cohesion: 0.38
Nodes (5): guardFields(), allowField(), group, HomePage, SiteSettings

### Community 2 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (27): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+19 more)

### Community 3 - "holds"
Cohesion: 0.14
Nodes (19): dynamic, HomeRoom(), metadata, dynamic, MePage(), metadata, dynamic, metadata (+11 more)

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
Cohesion: 0.19
Nodes (21): deviceOf(), dynamic, POST(), dynamic, POST(), downsample(), dynamic, maxDuration (+13 more)

### Community 8 - "keys.ts"
Cohesion: 0.07
Nodes (49): dynamic, KeysPage(), metadata, dynamic, LoginPage(), metadata, safeNext(), forgetRate() (+41 more)

### Community 9 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (43): ARM, Crate(), Gramophone(), HORN, PLATTER, reduced(), TONE, toPlayable() (+35 more)

### Community 10 - "Surveys.ts"
Cohesion: 0.23
Nodes (8): formatSlug(), slugField(), slugify(), common, options, questionBlocks, surveyResultsAccess, Surveys

### Community 11 - "HarborHero.tsx"
Cohesion: 0.23
Nodes (10): Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key(), MenuKey() (+2 more)

### Community 12 - "reports/page.tsx"
Cohesion: 0.19
Nodes (14): dynamic, metadata, ReportsRoom(), Drizzle, getLogbook(), Logbook, Row, dayLabel() (+6 more)

### Community 13 - "ShopWindow.tsx"
Cohesion: 0.19
Nodes (13): Window, glide(), HOLDS, label(), SectionOrder(), Picker(), ShopWindow(), HomeFlow() (+5 more)

### Community 14 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 15 - "seed.ts"
Cohesion: 0.27
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+5 more)

### Community 16 - "journal/[slug]/page.tsx"
Cohesion: 0.05
Nodes (60): GET(), revalidate, robots(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+52 more)

### Community 17 - "PricesRoom.tsx"
Cohesion: 0.24
Nodes (15): normalizeFa(), toLatinDigits(), faMoney(), BulkSheet(), dayOf(), LogSheet(), money(), Prices (+7 more)

### Community 18 - "toFaDigits"
Cohesion: 0.35
Nodes (10): formatDate(), toFaDigits(), JournalIndex(), PostCard(), Card(), SeasonFeature(), SeasonLeft(), two() (+2 more)

### Community 19 - "Design language v2 doc"
Cohesion: 0.24
Nodes (11): packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Illustration, not photography (one house style), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off) (+3 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (21): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), Secrets and per-developer local data rules, docker-compose.yml (local infra), Postgres 17 service (:5433) (+13 more)

### Community 21 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 22 - "VoiceRecorder.tsx"
Cohesion: 0.06
Nodes (58): metadata, formatDayMonth(), flush(), getSource(), optedOut(), queue, sessionId(), track() (+50 more)

### Community 23 - "relativeUrl"
Cohesion: 0.17
Nodes (18): dynamic, metadata, PricesPage(), asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN, relativeUrl() (+10 more)

### Community 25 - "faNum"
Cohesion: 0.25
Nodes (10): faNum(), AnnounceSheet(), IDEAS, Live, NoteSheet(), PinSheet(), TodayBoard(), announce() (+2 more)

### Community 26 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys) (+9 more)

### Community 27 - "MenuDesk.tsx"
Cohesion: 0.13
Nodes (13): blank(), CategoryEditor(), ING, INK_HEX, LayerDesigner(), MenuDesk(), moveCat(), moveItem() (+5 more)

### Community 28 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.24
Nodes (12): CLAUDE.md (project instructions for Claude), Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants) (+4 more)

### Community 29 - "[locale]/layout.tsx"
Cohesion: 0.06
Nodes (39): metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin (+31 more)

### Community 30 - "[locale]/page.tsx"
Cohesion: 0.19
Nodes (10): HomePage(), revalidate, formatPrice(), HomePicks(), SeasonPick, EMBLEM_ART, DAY_FA, OpeningHours() (+2 more)

### Community 31 - "contracts/package.json"
Cohesion: 0.12
Nodes (15): dependencies, zod, description, devDependencies, vitest, exports, ./constants, vitest (+7 more)

### Community 32 - "persian.ts"
Cohesion: 0.17
Nodes (13): ARABIC_TO_PERSIAN, cleanFa(), formatDuration(), jalaliLong, jalaliShort, numberFmt, readingMinutes(), weekday (+5 more)

### Community 33 - "contracts/src/index.ts"
Cohesion: 0.20
Nodes (12): QuestionShape, ratingBounds(), VOICE_LIMITS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, spamGuard, SurveyResponseInput (+4 more)

### Community 34 - "surveys/data.ts"
Cohesion: 0.18
Nodes (16): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+8 more)

### Community 35 - "surveys/queries.ts"
Cohesion: 0.17
Nodes (15): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+7 more)

### Community 36 - "Crate.tsx"
Cohesion: 0.22
Nodes (10): AddSheet(), Crate(), move(), toneOf(), TONES, Turntable(), useDeck(), PicturePicker() (+2 more)

### Community 37 - "SurveyResults.tsx"
Cohesion: 0.60
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 38 - "MenuItems.ts"
Cohesion: 0.22
Nodes (7): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), DIET_TAGS, ITEM_STATUS

### Community 39 - "access.ts"
Cohesion: 0.25
Nodes (9): allow(), isStaff(), MEDIA_KEYS, nobody(), publishedOrStaff(), staffField(), userOf(), Media (+1 more)

### Community 40 - "payload.config.ts"
Cohesion: 0.20
Nodes (11): AnalyticsEvents, Authors, group, JournalCategories, Tags, notifyVoiceTask, purgeAnalyticsTask, SurveyResponses (+3 more)

### Community 41 - "Voices.ts"
Cohesion: 0.21
Nodes (9): href(), JOURNAL_LISTS, revalidateSite(), SLEEVE_TONES, Tracks, audit, privateField(), Voices (+1 more)

### Community 42 - "home/data.ts"
Cohesion: 0.08
Nodes (51): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+43 more)

### Community 43 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 44 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.13
Nodes (15): Never invent café facts (prices, address, hours), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), Nothing fabricated is published, QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export) (+7 more)

### Community 45 - "trayStore.ts"
Cohesion: 0.26
Nodes (13): Tray(), addToTray(), clearTray(), empty, lines, listeners, load(), save() (+5 more)

### Community 46 - "Posts.ts"
Cohesion: 0.16
Nodes (11): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit, Posts (+3 more)

### Community 47 - "ItemSheet.tsx"
Cohesion: 0.24
Nodes (7): CupDiagram(), ING, Steam(), TasteMeter(), ItemSheet(), TAG_LABEL, INGREDIENTS

### Community 49 - "menu/queries.ts"
Cohesion: 0.22
Nodes (14): MenuCategories, ItemCard(), DietTag, Emblem, EMBLEMS, Ingredient, Ink, INKS (+6 more)

### Community 50 - "MenuExperience.tsx"
Cohesion: 0.19
Nodes (13): searchKey(), clamp(), Filter, FlavorMap(), toPos(), Daypart, daypartNow(), FlavorMap (+5 more)

### Community 51 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 52 - "next.config.ts"
Cohesion: 0.33
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 53 - "Notebook.tsx"
Cohesion: 0.20
Nodes (13): Sheet(), Toast, useDialog(), useToast(), blankQ(), Builder(), dayOf(), MOOD_HEX (+5 more)

### Community 54 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 55 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 56 - "Shell.tsx"
Cohesion: 0.12
Nodes (20): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+12 more)

### Community 57 - "doors.ts"
Cohesion: 0.18
Nodes (13): dynamic, metadata, TodayRoom(), tehranDate(), tehranDayLine(), doorsFor(), fa(), Board (+5 more)

### Community 59 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 60 - "json"
Cohesion: 0.38
Nodes (6): dynamic, GET(), PURPOSES, b64(), issueFormToken(), json()

### Community 61 - "Users.ts"
Cohesion: 0.20
Nodes (11): SECURE_COOKIES, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL (+3 more)

### Community 63 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 67 - "session.ts"
Cohesion: 0.17
Nodes (17): dynamic, JournalRoom(), metadata, dynamic, MenuRoom(), metadata, getWritingDesk(), idOf() (+9 more)

### Community 68 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 84 - "music/page.tsx"
Cohesion: 0.50
Nodes (4): dynamic, metadata, MusicRoom(), getCrate()

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **367 isolated node(s):** `now`, `thisMonth`, `OFF`, `Story`, `CategoryDraftInput` (+362 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `surveys/data.ts`, `surveys/queries.ts`, `session.ts`, `holds`, `security.ts`, `keys.ts`, `home/data.ts`, `reports/page.tsx`, `journal/[slug]/page.tsx`, `menu/queries.ts`, `music/page.tsx`, `VoiceRecorder.tsx`, `relativeUrl`, `doors.ts`, `[locale]/layout.tsx`, `[locale]/page.tsx`?**
  _High betweenness centrality (0.133) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `getPayloadClient`, `اتاق‌ها (staff rooms, one per door)`, `Design language v2 doc`, `کار تیمی (Team workflow guide)`, `Notebook.tsx`, `doors.ts`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `persian.ts`, `surveys/queries.ts`, `Gramophone.tsx`, `home/data.ts`, `trayStore.ts`, `ItemSheet.tsx`, `journal/[slug]/page.tsx`, `MenuExperience.tsx`, `VoiceRecorder.tsx`, `doors.ts`, `[locale]/page.tsx`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **What connects `now`, `thisMonth`, `OFF` to the rest of the system?**
  _367 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `getPayloadClient` be split into smaller, more focused modules?**
  _Cohesion score 0.08425925925925926 - nodes in this community are weakly interconnected._
- **Should `WritingDesk.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10967741935483871 - nodes in this community are weakly interconnected._