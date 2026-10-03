# Graph Report - Abi Cafe  (2026-10-04)

## Corpus Check
- 238 files · ~114,185 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1373 nodes · 3370 edges · 91 communities (82 shown, 9 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 81 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `85a81fd2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- getPayloadClient
- payload.ts
- WritingDesk.tsx
- session.ts
- dependencies
- scripts
- compilerOptions
- security.ts
- counter/actions.ts
- player.ts
- jsonld.tsx
- HarborHero.tsx
- DoorLogin.tsx
- PricesRoom.tsx
- scripts
- Morning daily job (archive board, expire sold-out, roll up stats)
- menu/queries.ts
- SurveyRunner.tsx
- Crate.tsx
- CLAUDE.md (project instructions for Claude)
- README.md
- qr.ts
- VoiceLine.tsx
- VoiceRecorder.tsx
- migrations/index.ts
- faNum
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- [slug]/route.ts
- Architecture doc
- [locale]/layout.tsx
- journal/[slug]/page.tsx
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
- MenuItems.ts
- home/data.ts
- Voices.ts
- اتاق‌ها (staff rooms, one per door)
- SurveyResults.tsx
- Posts.ts
- RichText.tsx
- toFaDigits
- useToast
- reports/data.ts
- Insights.tsx
- today/data.ts
- Notebook.tsx
- tokens/package.json
- import-music.ts
- [...slug]/route.ts
- Booth.tsx
- MenuDesk.tsx
- src/constants.ts
- slug.ts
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
- kit.tsx
- globals.ts
- ArticleTools.tsx
- Never invent café facts (prices, address, hours)
- shot.mjs

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 108 edges
2. `toFaDigits()` - 49 edges
3. `actor()` - 43 edges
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

## Communities (91 total, 9 thin omitted)

### Community 0 - "getPayloadClient"
Cohesion: 0.22
Nodes (27): getPayloadClient, saveWindowAction(), deleteStoryAction(), deleteCategoryAction(), reorderCategoriesAction(), reorderItemsAction(), adjust(), bulkPriceAction() (+19 more)

### Community 1 - "payload.ts"
Cohesion: 0.26
Nodes (11): getWritingDesk(), idOf(), Sheet, DeskImage, toDeskImage(), CrateRecord, getCrate(), PicturePicker() (+3 more)

### Community 2 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (30): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+22 more)

### Community 3 - "session.ts"
Cohesion: 0.08
Nodes (40): dynamic, HomeRoom(), metadata, dynamic, JournalRoom(), metadata, dynamic, MePage() (+32 more)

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

### Community 8 - "counter/actions.ts"
Cohesion: 0.17
Nodes (26): forgetRate(), audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction(), normUsername() (+18 more)

### Community 9 - "player.ts"
Cohesion: 0.12
Nodes (22): ARM, CrateRail(), Gramophone(), PLATTER, TONE, MiniPlayer(), RecordVM, AudioKind (+14 more)

### Community 10 - "jsonld.tsx"
Cohesion: 0.14
Nodes (22): robots(), JournalPage(), metadata, revalidate, generateMetadata(), MenuPage(), revalidate, metadata (+14 more)

### Community 11 - "HarborHero.tsx"
Cohesion: 0.23
Nodes (10): Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key(), MenuKey() (+2 more)

### Community 12 - "DoorLogin.tsx"
Cohesion: 0.17
Nodes (10): dynamic, LoginPage(), metadata, safeNext(), ActionResult, DoorLogin(), Eye(), JsFlag() (+2 more)

### Community 13 - "PricesRoom.tsx"
Cohesion: 0.16
Nodes (19): faMoney(), MoneyInput(), PriceBook, PriceLine, PriceLog, PriceSection, PriceVariant, BulkSheet() (+11 more)

### Community 14 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 15 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (9): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement) (+1 more)

### Community 16 - "menu/queries.ts"
Cohesion: 0.36
Nodes (9): asMedia(), MediaLike, ORIGIN, relativeUrl(), getPriceBook(), isSoldOut(), toItemVM(), getRecords() (+1 more)

### Community 17 - "SurveyRunner.tsx"
Cohesion: 0.17
Nodes (15): useSitePath(), AnalyticsTracker(), flush(), getSource(), optedOut(), queue, sessionId(), setSource() (+7 more)

### Community 18 - "Crate.tsx"
Cohesion: 0.20
Nodes (15): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+7 more)

### Community 19 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.18
Nodes (18): CLAUDE.md (project instructions for Claude), graphify usage rules (query first, update after code changes), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+10 more)

### Community 20 - "README.md"
Cohesion: 0.11
Nodes (17): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), csp, dirname, httpsSite, nextConfig, securityHeaders (+9 more)

### Community 21 - "qr.ts"
Cohesion: 0.15
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 22 - "VoiceLine.tsx"
Cohesion: 0.20
Nodes (14): formatDayMonth(), formatDuration(), seekVoice, toggleVoice(), VoiceLine(), MOOD_INK, MOOD_LABELS, PUBLIC_STATUSES (+6 more)

### Community 23 - "VoiceRecorder.tsx"
Cohesion: 0.19
Nodes (13): metadata, analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress() (+5 more)

### Community 25 - "faNum"
Cohesion: 0.16
Nodes (16): normalizeFa(), Picker(), faNum(), LayerDesigner(), Slider(), Board, BoardItem, AnnounceSheet() (+8 more)

### Community 26 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.23
Nodes (16): Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

### Community 27 - "[slug]/route.ts"
Cohesion: 0.16
Nodes (15): dynamic, LIMIT_SCALE, ANALYTICS_EVENTS, QuestionShape, ratingBounds(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema (+7 more)

### Community 28 - "Architecture doc"
Cohesion: 0.15
Nodes (16): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), i18n / RTL (Persian default locale, clean URLs, logical properties), Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks) (+8 more)

### Community 29 - "[locale]/layout.tsx"
Cohesion: 0.07
Nodes (33): metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin (+25 more)

### Community 30 - "journal/[slug]/page.tsx"
Cohesion: 0.23
Nodes (12): ArticlePage(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), PostCard(), lexicalToPlainText() (+4 more)

### Community 31 - "contracts/package.json"
Cohesion: 0.12
Nodes (15): dependencies, zod, description, devDependencies, vitest, exports, ./constants, vitest (+7 more)

### Community 32 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+5 more)

### Community 33 - "[slug]/page/[n]/page.tsx"
Cohesion: 0.19
Nodes (14): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+6 more)

### Community 34 - "Surveys.ts"
Cohesion: 0.13
Nodes (22): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), common, options, questionBlocks (+14 more)

### Community 35 - "surveys/queries.ts"
Cohesion: 0.22
Nodes (12): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+4 more)

### Community 36 - "keys.ts"
Cohesion: 0.14
Nodes (20): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), dynamic, KeysPage(), metadata, PersonVM, Door, doorsFor(), fa() (+12 more)

### Community 37 - "persian.ts"
Cohesion: 0.17
Nodes (11): GET(), revalidate, ARABIC_TO_PERSIAN, formatPrice(), jalaliLong, jalaliShort, numberFmt, readingMinutes() (+3 more)

### Community 38 - "Shell.tsx"
Cohesion: 0.16
Nodes (16): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+8 more)

### Community 39 - "access.ts"
Cohesion: 0.23
Nodes (10): AnalyticsEvents, allow(), isStaff(), MEDIA_KEYS, nobody(), publishedOrStaff(), staffField(), userOf() (+2 more)

### Community 40 - "payload.config.ts"
Cohesion: 0.27
Nodes (8): Authors, group, JournalCategories, Tags, notifyVoiceTask, purgeAnalyticsTask, dirname, useS3

### Community 41 - "MenuItems.ts"
Cohesion: 0.20
Nodes (8): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), DIET_TAGS, INGREDIENTS, ITEM_STATUS

### Community 42 - "home/data.ts"
Cohesion: 0.09
Nodes (44): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+36 more)

### Community 43 - "Voices.ts"
Cohesion: 0.21
Nodes (9): href(), JOURNAL_LISTS, revalidateSite(), SLEEVE_TONES, Tracks, audit, privateField(), Voices (+1 more)

### Community 44 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), Every change is logged (AuditLog: who, when, what), PriceChanges (read-only price history), میز کار منو (menu workbench: category stamps, item cards, guest preview), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 45 - "SurveyResults.tsx"
Cohesion: 0.60
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 46 - "Posts.ts"
Cohesion: 0.16
Nodes (11): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit, Posts (+3 more)

### Community 47 - "RichText.tsx"
Cohesion: 0.22
Nodes (8): Embed(), parseEmbed(), Provider, BlockNode, FigureFields, GalleryFields, QAFields, RichText()

### Community 48 - "toFaDigits"
Cohesion: 0.18
Nodes (16): HomePage(), revalidate, toFaDigits(), pad(), SeasonCalendar(), SeasonLeft(), SeasonPick, Sheet() (+8 more)

### Community 49 - "useToast"
Cohesion: 0.25
Nodes (8): ShopWindow(), dayOf(), WritingDesk(), useToast(), blank(), MenuDesk(), moveCat(), moveItem()

### Community 50 - "reports/data.ts"
Cohesion: 0.26
Nodes (10): Drizzle, Logbook, Row, dayLabel(), DEVICE, fa(), faD(), Logbook() (+2 more)

### Community 51 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 52 - "today/data.ts"
Cohesion: 0.31
Nodes (6): dynamic, metadata, TodayRoom(), tehranDayLine(), BoardCategory, getBoard()

### Community 53 - "Notebook.tsx"
Cohesion: 0.27
Nodes (9): blankQ(), Builder(), dayOf(), MOOD_HEX, Notebook(), setStatus(), pct(), STATUS (+1 more)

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
Cohesion: 0.16
Nodes (14): Booth(), decide(), saveWords(), EraseButton(), MOOD_HEX, Pile, pileOf(), Slip() (+6 more)

### Community 58 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (54): searchKey(), Desk, DeskCategory, DeskItem, ING, INK_HEX, STATUS, Tab (+46 more)

### Community 59 - "src/constants.ts"
Cohesion: 0.29
Nodes (7): AnalyticsEventInput, AnalyticsEventName, baseMime(), isAllowedAudioMime(), MOODS, QUESTION_TYPES, VOICE_THEMES

### Community 60 - "slug.ts"
Cohesion: 0.70
Nodes (3): formatSlug(), slugField(), slugify()

### Community 61 - "Users.ts"
Cohesion: 0.20
Nodes (11): SECURE_COOKIES, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL (+3 more)

### Community 62 - "SignboardRoom.tsx"
Cohesion: 0.35
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 63 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 67 - "menu/actions.ts"
Cohesion: 0.18
Nodes (14): CategoryDraft, CategoryDraftInput, deleteItemAction(), first(), ItemDraft, ItemDraftInput, money, saveCategoryAction() (+6 more)

### Community 68 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 86 - "kit.tsx"
Cohesion: 0.32
Nodes (6): Pick, Shelf, Window, Sheet(), Toast, useDialog()

### Community 87 - "globals.ts"
Cohesion: 0.38
Nodes (5): guardFields(), allowField(), group, HomePage, SiteSettings

### Community 88 - "ArticleTools.tsx"
Cohesion: 0.33
Nodes (5): ArticleBar(), BackToJournal(), ReadSentinel(), ShareBar(), shareOrCopy()

### Community 89 - "Never invent café facts (prices, address, hours)"
Cohesion: 0.50
Nodes (4): Never invent café facts (prices, address, hours), SiteSettings hoursExceptions (closures, special hours), Nothing fabricated is published, سر در (café settings room: hours on brass plate, address, map)

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **360 isolated node(s):** `dirname`, `httpsSite`, `csp`, `securityHeaders`, `nextConfig` (+355 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `payload.ts`, `WritingDesk.tsx`, `session.ts`, `security.ts`, `counter/actions.ts`, `jsonld.tsx`, `DoorLogin.tsx`, `PricesRoom.tsx`, `menu/queries.ts`, `Crate.tsx`, `VoiceLine.tsx`, `[slug]/route.ts`, `[locale]/layout.tsx`, `journal/[slug]/page.tsx`, `[slug]/page/[n]/page.tsx`, `Surveys.ts`, `surveys/queries.ts`, `keys.ts`, `persian.ts`, `home/data.ts`, `toFaDigits`, `reports/data.ts`, `today/data.ts`, `SignboardRoom.tsx`, `menu/actions.ts`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `getPayloadClient`, `keys.ts`, `today/data.ts`, `README.md`, `kit.tsx`, `Never invent café facts (prices, address, hours)`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `Architecture doc`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `[slug]/page/[n]/page.tsx`, `surveys/queries.ts`, `keys.ts`, `persian.ts`, `player.ts`, `jsonld.tsx`, `home/data.ts`, `SurveyRunner.tsx`, `VoiceLine.tsx`, `VoiceRecorder.tsx`, `MenuDesk.tsx`, `journal/[slug]/page.tsx`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **What connects `dirname`, `httpsSite`, `csp` to the rest of the system?**
  _360 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `WritingDesk.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1092436974789916 - nodes in this community are weakly interconnected._
- **Should `session.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07692307692307693 - nodes in this community are weakly interconnected._