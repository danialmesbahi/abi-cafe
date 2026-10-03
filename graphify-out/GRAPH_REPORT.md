# Graph Report - Abi Cafe  (2026-10-04)

## Corpus Check
- 248 files · ~121,387 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1428 nodes · 3520 edges · 86 communities (79 shown, 7 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 83 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d8a802f2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- getPayloadClient
- SignboardRoom.tsx
- WritingDesk.tsx
- requireStaff
- dependencies
- scripts
- compilerOptions
- security.ts
- counter/actions.ts
- Gramophone.tsx
- MenuDesk.tsx
- [locale]/page.tsx
- player.ts
- SectionOrder.tsx
- scripts
- seed.ts
- toFaDigits
- PricesRoom.tsx
- SeasonFeature.tsx
- CLAUDE.md (project instructions for Claude)
- README.md
- qr.ts
- VoiceLine.tsx
- reports/page.tsx
- migrations/index.ts
- faNum
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- src/constants.ts
- Architecture doc
- [locale]/layout.tsx
- prices/page.tsx
- contracts/package.json
- persian.ts
- VoiceRecorder.tsx
- surveys/data.ts
- surveys/queries.ts
- Crate.tsx
- SurveyResults.tsx
- keys.ts
- access.ts
- payload.config.ts
- Booth.tsx
- home/data.ts
- Voices.ts
- اتاق‌ها (staff rooms, one per door)
- next.config.ts
- Posts.ts
- SurveyRunner.tsx
- [[...segments]]/not-found.tsx
- menu/queries.ts
- trayStore.ts
- Insights.tsx
- Shell.tsx
- Notebook.tsx
- tokens/package.json
- import-music.ts
- counter/page.tsx
- ItemSheet.tsx
- MenuExperience.tsx
- Morning daily job (archive board, expire sold-out, roll up stats)
- persianText.ts
- holds
- Never invent café facts (prices, address, hours)
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- ModerationPanel.tsx
- Postmark.tsx
- relativeUrl
- tokens/src/index.ts
- privacy/page.tsx
- a11y.spec.ts
- [[...segments]]/page.tsx
- Surveys.ts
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

## Communities (86 total, 7 thin omitted)

### Community 0 - "getPayloadClient"
Cohesion: 0.22
Nodes (25): getPayloadClient, saveWindowAction(), adjust(), bulkPriceAction(), clean(), setPriceAction(), actor(), Done (+17 more)

### Community 1 - "SignboardRoom.tsx"
Cohesion: 0.24
Nodes (13): dynamic, metadata, SettingsRoom(), getSignboard(), Signboard, fa(), SignboardRoom(), save() (+5 more)

### Community 2 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (33): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+25 more)

### Community 3 - "requireStaff"
Cohesion: 0.12
Nodes (23): dynamic, HomeRoom(), metadata, dynamic, JournalRoom(), metadata, dynamic, MenuRoom() (+15 more)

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
Nodes (27): deviceOf(), dynamic, POST(), dynamic, POST(), dynamic, GET(), PURPOSES (+19 more)

### Community 8 - "counter/actions.ts"
Cohesion: 0.09
Nodes (40): dynamic, LoginPage(), metadata, safeNext(), forgetRate(), ActionResult, audit(), changePasswordAction() (+32 more)

### Community 9 - "Gramophone.tsx"
Cohesion: 0.11
Nodes (27): ARM, Crate(), Gramophone(), HORN, PLATTER, reduced(), TONE, toPlayable() (+19 more)

### Community 10 - "MenuDesk.tsx"
Cohesion: 0.11
Nodes (25): CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), first(), ItemDraft, ItemDraftInput, money (+17 more)

### Community 11 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (17): HomePage(), revalidate, HomePicks(), EMBLEM_ART, Daypart, daypartNow(), GREETING, HarborHero() (+9 more)

### Community 12 - "player.ts"
Cohesion: 0.17
Nodes (17): AudioKind, el(), getAnalyser(), initial, listeners, nextTrack(), Playable, prevTrack() (+9 more)

### Community 13 - "SectionOrder.tsx"
Cohesion: 0.23
Nodes (10): Window, glide(), HOLDS, label(), SectionOrder(), Slotted, HOME_SECTION_LABELS, HOME_SECTIONS (+2 more)

### Community 14 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 15 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+5 more)

### Community 16 - "toFaDigits"
Cohesion: 0.05
Nodes (68): GET(), revalidate, robots(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+60 more)

### Community 17 - "PricesRoom.tsx"
Cohesion: 0.15
Nodes (21): toLatinDigits(), faMoney(), MoneyInput(), PriceBook, PriceLine, PriceLog, PriceSection, PriceVariant (+13 more)

### Community 18 - "SeasonFeature.tsx"
Cohesion: 0.42
Nodes (8): Card(), SeasonFeature(), SeasonLeft(), SeasonPick, two(), useNow(), SeasonVM, timeLeft()

### Community 19 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (19): CLAUDE.md (project instructions for Claude), graphify usage rules (query first, update after code changes), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+11 more)

### Community 20 - "README.md"
Cohesion: 0.18
Nodes (12): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+4 more)

### Community 21 - "qr.ts"
Cohesion: 0.15
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 22 - "VoiceLine.tsx"
Cohesion: 0.19
Nodes (12): formatDayMonth(), seekVoice, VoiceLine(), MOOD_INK, MOOD_LABELS, PUBLIC_STATUSES, VOICE_STATUS, VoiceStatus (+4 more)

### Community 23 - "reports/page.tsx"
Cohesion: 0.19
Nodes (14): dynamic, metadata, ReportsRoom(), Drizzle, getLogbook(), Logbook, Row, dayLabel() (+6 more)

### Community 24 - "migrations/index.ts"
Cohesion: 0.06
Nodes (7): DELETE, GET, OPTIONS, PATCH, POST, PUT, migrations

### Community 25 - "faNum"
Cohesion: 0.13
Nodes (22): Pick, Shelf, ShopWindow(), dayOf(), WritingDesk(), faNum(), Sheet(), Toast (+14 more)

### Community 26 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys) (+9 more)

### Community 27 - "src/constants.ts"
Cohesion: 0.15
Nodes (17): AnswerValue, baseMime(), isAllowedAudioMime(), MOODS, QUESTION_TYPES, QuestionType, VOICE_LIMITS, VOICE_THEMES (+9 more)

### Community 28 - "Architecture doc"
Cohesion: 0.20
Nodes (12): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+4 more)

### Community 29 - "[locale]/layout.tsx"
Cohesion: 0.05
Nodes (41): metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin (+33 more)

### Community 30 - "prices/page.tsx"
Cohesion: 0.50
Nodes (4): dynamic, metadata, PricesPage(), getPriceBook()

### Community 31 - "contracts/package.json"
Cohesion: 0.12
Nodes (15): dependencies, zod, description, devDependencies, vitest, exports, ./constants, vitest (+7 more)

### Community 32 - "persian.ts"
Cohesion: 0.16
Nodes (14): formatSlug(), slugField(), ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes() (+6 more)

### Community 33 - "VoiceRecorder.tsx"
Cohesion: 0.22
Nodes (12): metadata, analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress() (+4 more)

### Community 34 - "surveys/data.ts"
Cohesion: 0.21
Nodes (16): getNotebook(), NoteSurvey, toDraft(), aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow (+8 more)

### Community 35 - "surveys/queries.ts"
Cohesion: 0.20
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 36 - "Crate.tsx"
Cohesion: 0.20
Nodes (15): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+7 more)

### Community 37 - "SurveyResults.tsx"
Cohesion: 0.60
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 38 - "keys.ts"
Cohesion: 0.16
Nodes (18): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), dynamic, KeysPage(), metadata, guardFields(), SECURE_COOKIES, PersonVM, Door (+10 more)

### Community 39 - "access.ts"
Cohesion: 0.15
Nodes (15): allow(), isStaff(), MEDIA_KEYS, nobody(), publishedOrStaff(), staffField(), userOf(), Media (+7 more)

### Community 40 - "payload.config.ts"
Cohesion: 0.12
Nodes (15): Args, AnalyticsEvents, Authors, group, JournalCategories, Tags, notifyVoiceTask, purgeAnalyticsTask (+7 more)

### Community 41 - "Booth.tsx"
Cohesion: 0.17
Nodes (14): formatDuration(), Booth(), decide(), saveWords(), EraseButton(), MOOD_HEX, Pile, pileOf() (+6 more)

### Community 42 - "home/data.ts"
Cohesion: 0.07
Nodes (61): dynamic, metadata, TodayRoom(), addMonths(), BREAKS, d2g(), d2j(), daysBetween() (+53 more)

### Community 43 - "Voices.ts"
Cohesion: 0.17
Nodes (11): href(), JOURNAL_LISTS, revalidateSite(), MenuCategories, SLEEVE_TONES, Tracks, audit, privateField() (+3 more)

### Community 44 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 45 - "next.config.ts"
Cohesion: 0.33
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 46 - "Posts.ts"
Cohesion: 0.16
Nodes (11): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit, Posts (+3 more)

### Community 47 - "SurveyRunner.tsx"
Cohesion: 0.21
Nodes (12): flush(), getSource(), optedOut(), queue, sessionId(), track(), Answers, Question() (+4 more)

### Community 49 - "menu/queries.ts"
Cohesion: 0.31
Nodes (10): ItemCard(), DietTag, Emblem, Ingredient, Ink, MenuCategoryVM, MenuItemVM, artStamps (+2 more)

### Community 50 - "trayStore.ts"
Cohesion: 0.26
Nodes (13): Tray(), addToTray(), clearTray(), empty, lines, listeners, load(), save() (+5 more)

### Community 51 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 52 - "Shell.tsx"
Cohesion: 0.22
Nodes (9): dynamic, MePage(), metadata, GLYPH, INK_HEX, KeyArt(), ICON, KEY_BY_NAME (+1 more)

### Community 53 - "Notebook.tsx"
Cohesion: 0.21
Nodes (11): DraftQuestion, QType, blankQ(), Builder(), dayOf(), MOOD_HEX, Notebook(), setStatus() (+3 more)

### Community 54 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 55 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 56 - "counter/page.tsx"
Cohesion: 0.22
Nodes (12): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+4 more)

### Community 57 - "ItemSheet.tsx"
Cohesion: 0.23
Nodes (8): formatPrice(), CupDiagram(), ING, Steam(), TasteMeter(), ItemSheet(), TAG_LABEL, DIET_TAGS

### Community 58 - "MenuExperience.tsx"
Cohesion: 0.20
Nodes (12): clamp(), Filter, FlavorMap(), toPos(), Daypart, daypartNow(), FlavorMap, MenuExperience() (+4 more)

### Community 59 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 60 - "persianText.ts"
Cohesion: 0.52
Nodes (6): cleanFa(), clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 61 - "holds"
Cohesion: 0.27
Nodes (10): audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL, Users (+2 more)

### Community 62 - "Never invent café facts (prices, address, hours)"
Cohesion: 0.50
Nodes (4): Never invent café facts (prices, address, hours), SiteSettings hoursExceptions (closures, special hours), Nothing fabricated is published, سر در (café settings room: hours on brass plate, address, map)

### Community 63 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 67 - "relativeUrl"
Cohesion: 0.19
Nodes (16): relativeUrl(), Desk, DeskCategory, DeskImage, DeskItem, getDesk(), toDeskImage(), CrateRecord (+8 more)

### Community 68 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 89 - "Surveys.ts"
Cohesion: 0.29
Nodes (5): common, options, questionBlocks, surveyResultsAccess, Surveys

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **366 isolated node(s):** `dirname`, `httpsSite`, `csp`, `securityHeaders`, `nextConfig` (+361 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `SignboardRoom.tsx`, `WritingDesk.tsx`, `requireStaff`, `security.ts`, `counter/actions.ts`, `MenuDesk.tsx`, `[locale]/page.tsx`, `toFaDigits`, `PricesRoom.tsx`, `VoiceLine.tsx`, `reports/page.tsx`, `[locale]/layout.tsx`, `prices/page.tsx`, `surveys/data.ts`, `surveys/queries.ts`, `Crate.tsx`, `keys.ts`, `home/data.ts`, `menu/queries.ts`, `counter/page.tsx`, `relativeUrl`?**
  _High betweenness centrality (0.136) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `getPayloadClient`, `keys.ts`, `home/data.ts`, `README.md`, `faNum`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `Architecture doc`, `[locale]/layout.tsx`, `Never invent café facts (prices, address, hours)`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `persian.ts`, `VoiceRecorder.tsx`, `surveys/queries.ts`, `keys.ts`, `Booth.tsx`, `home/data.ts`, `Gramophone.tsx`, `SurveyRunner.tsx`, `SeasonFeature.tsx`, `trayStore.ts`, `VoiceLine.tsx`, `counter/page.tsx`, `ItemSheet.tsx`, `MenuExperience.tsx`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **What connects `dirname`, `httpsSite`, `csp` to the rest of the system?**
  _366 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `WritingDesk.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10661268556005399 - nodes in this community are weakly interconnected._
- **Should `requireStaff` be split into smaller, more focused modules?**
  _Cohesion score 0.11954022988505747 - nodes in this community are weakly interconnected._