# Graph Report - Abi Cafe  (2026-10-03)

## Corpus Check
- 232 files · ~108,976 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1315 nodes · 3132 edges · 89 communities (81 shown, 8 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 81 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c36e86f4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- getPayloadClient
- trayStore.ts
- WritingDesk.tsx
- holds
- dependencies
- scripts
- compilerOptions
- security.ts
- keys.ts
- player.ts
- absolute
- HarborHero.tsx
- session.ts
- PricesRoom.tsx
- scripts
- اتاق‌ها (staff rooms, one per door)
- menu/queries.ts
- track
- VoiceLine.tsx
- CLAUDE.md (project instructions for Claude)
- کار تیمی (Team workflow guide)
- qr.ts
- SurveyRunner.tsx
- VoiceRecorder.tsx
- migrations/index.ts
- faNum
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- contracts/src/index.ts
- Architecture doc
- SailNav.tsx
- journal/[slug]/page.tsx
- contracts/package.json
- seed.ts
- [locale]/journal/page.tsx
- Surveys.ts
- surveys/queries.ts
- Users.ts
- persian.ts
- doors.ts
- access.ts
- payload.config.ts
- toFaDigits
- counter.spec.ts
- menu/constants.ts
- proxy.ts
- SurveyResults.tsx
- Posts.ts
- RichText.tsx
- src/constants.ts
- fonts.ts
- Logbook.tsx
- Insights.tsx
- today/data.ts
- Notebook.tsx
- tokens/package.json
- import-music.ts
- [...slug]/route.ts
- Booth.tsx
- MenuDesk.tsx
- [locale]/layout.tsx
- Crate.tsx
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
- [locale]/page.tsx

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

## Communities (89 total, 8 thin omitted)

### Community 0 - "getPayloadClient"
Cohesion: 0.09
Nodes (65): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, getStoryBody() (+57 more)

### Community 1 - "trayStore.ts"
Cohesion: 0.26
Nodes (13): Tray(), addToTray(), clearTray(), empty, lines, listeners, load(), save() (+5 more)

### Community 2 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (30): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+22 more)

### Community 3 - "holds"
Cohesion: 0.10
Nodes (33): dynamic, MePage(), metadata, dynamic, MenuRoom(), metadata, dynamic, metadata (+25 more)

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

### Community 8 - "keys.ts"
Cohesion: 0.07
Nodes (51): [path = '/', name = 'page'], dynamic, KeysPage(), metadata, dynamic, LoginPage(), metadata, safeNext() (+43 more)

### Community 9 - "player.ts"
Cohesion: 0.12
Nodes (22): ARM, CrateRail(), Gramophone(), PLATTER, TONE, MiniPlayer(), RecordVM, AudioKind (+14 more)

### Community 10 - "absolute"
Cohesion: 0.19
Nodes (16): robots(), MenuPage(), revalidate, metadata, revalidate, VoicesPage(), revalidate, sitemap() (+8 more)

### Community 11 - "HarborHero.tsx"
Cohesion: 0.23
Nodes (10): Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key(), MenuKey() (+2 more)

### Community 12 - "session.ts"
Cohesion: 0.21
Nodes (14): dynamic, JournalRoom(), metadata, dynamic, metadata, MusicRoom(), getWritingDesk(), idOf() (+6 more)

### Community 13 - "PricesRoom.tsx"
Cohesion: 0.20
Nodes (16): faMoney(), PriceBook, PriceLine, PriceLog, BulkSheet(), dayOf(), LogSheet(), money() (+8 more)

### Community 14 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 15 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.13
Nodes (15): Adding a staff area: key -> door -> room -> collection access, Adding future modules (store, artists, events, membership), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export) (+7 more)

### Community 16 - "menu/queries.ts"
Cohesion: 0.21
Nodes (16): asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN, relativeUrl(), thumb(), getPriceBook(), PriceSection (+8 more)

### Community 17 - "track"
Cohesion: 0.32
Nodes (10): useSitePath(), AnalyticsTracker(), flush(), getSource(), optedOut(), queue, sessionId(), setSource() (+2 more)

### Community 18 - "VoiceLine.tsx"
Cohesion: 0.27
Nodes (6): formatDayMonth(), formatDuration(), seekVoice, toggleVoice(), VoiceLine(), Waveform()

### Community 19 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.18
Nodes (16): CLAUDE.md (project instructions for Claude), Never invent café facts (prices, address, hours), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+8 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.16
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), csp, dirname, httpsSite, nextConfig, securityHeaders, graphify usage rules (query first, update after code changes) (+7 more)

### Community 21 - "qr.ts"
Cohesion: 0.15
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 22 - "SurveyRunner.tsx"
Cohesion: 0.16
Nodes (13): Answers, Question(), Stage, audit, privateField(), Voices, MOOD_INK, MOOD_LABELS (+5 more)

### Community 23 - "VoiceRecorder.tsx"
Cohesion: 0.22
Nodes (12): metadata, analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress() (+4 more)

### Community 25 - "faNum"
Cohesion: 0.21
Nodes (12): faNum(), LayerDesigner(), Slider(), AnnounceSheet(), IDEAS, Live, NoteSheet(), PinSheet() (+4 more)

### Community 26 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys) (+9 more)

### Community 27 - "contracts/src/index.ts"
Cohesion: 0.20
Nodes (12): QuestionShape, ratingBounds(), VOICE_LIMITS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, spamGuard, SurveyResponseInput (+4 more)

### Community 28 - "Architecture doc"
Cohesion: 0.13
Nodes (20): CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Architecture doc (+12 more)

### Community 29 - "SailNav.tsx"
Cohesion: 0.15
Nodes (9): HeaderShell(), NAV, NavKey, SailNav(), SiteFooter(), SiteHeader(), HarborWait(), Lenj() (+1 more)

### Community 30 - "journal/[slug]/page.tsx"
Cohesion: 0.23
Nodes (11): ArticlePage(), generateMetadata(), generateStaticParams(), revalidate, ArticleBar(), BackToJournal(), ReadSentinel(), ShareBar() (+3 more)

### Community 31 - "contracts/package.json"
Cohesion: 0.12
Nodes (15): dependencies, zod, description, devDependencies, vitest, exports, ./constants, vitest (+7 more)

### Community 32 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+5 more)

### Community 33 - "[locale]/journal/page.tsx"
Cohesion: 0.28
Nodes (10): CategoryPage(), generateMetadata(), generateStaticParams(), revalidate, JournalPage(), metadata, revalidate, getJournalCategories() (+2 more)

### Community 34 - "Surveys.ts"
Cohesion: 0.14
Nodes (20): getNotebook(), NoteSurvey, toDraft(), common, options, questionBlocks, surveyResultsAccess, Surveys (+12 more)

### Community 35 - "surveys/queries.ts"
Cohesion: 0.20
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 36 - "Users.ts"
Cohesion: 0.16
Nodes (13): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+5 more)

### Community 37 - "persian.ts"
Cohesion: 0.24
Nodes (9): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), toLatinDigits(), weekday (+1 more)

### Community 38 - "doors.ts"
Cohesion: 0.18
Nodes (14): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+6 more)

### Community 39 - "access.ts"
Cohesion: 0.16
Nodes (15): AnalyticsEvents, allow(), allowField(), isStaff(), MEDIA_KEYS, nobody(), publishedOrStaff(), staffField() (+7 more)

### Community 40 - "payload.config.ts"
Cohesion: 0.14
Nodes (17): href(), revalidateSite(), Authors, group, JournalCategories, Tags, notifyVoiceTask, purgeAnalyticsTask (+9 more)

### Community 41 - "toFaDigits"
Cohesion: 0.22
Nodes (11): formatDate(), toFaDigits(), JournalIndex(), PostCard(), clamp(), Filter, FlavorMap(), toPos() (+3 more)

### Community 42 - "counter.spec.ts"
Cohesion: 0.24
Nodes (5): adminApi(), BASE, KEEPER, ROOMS, created

### Community 43 - "menu/constants.ts"
Cohesion: 0.22
Nodes (10): formatSlug(), slugField(), MenuCategories, DAILY, MenuItems, DIET_TAGS, EMBLEMS, INGREDIENTS (+2 more)

### Community 44 - "proxy.ts"
Cohesion: 0.17
Nodes (13): defaultLocale, Locale, localeMeta, locales, config, holdsKeeperKey(), proxy(), tokenClaims() (+5 more)

### Community 45 - "SurveyResults.tsx"
Cohesion: 0.60
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 46 - "Posts.ts"
Cohesion: 0.17
Nodes (12): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+4 more)

### Community 47 - "RichText.tsx"
Cohesion: 0.22
Nodes (8): Embed(), parseEmbed(), Provider, BlockNode, FigureFields, GalleryFields, QAFields, RichText()

### Community 48 - "src/constants.ts"
Cohesion: 0.25
Nodes (11): VoiceRoom(), PublicVoice, AnalyticsEventInput, AnalyticsEventName, baseMime(), isAllowedAudioMime(), Mood, QUESTION_TYPES (+3 more)

### Community 49 - "fonts.ts"
Cohesion: 0.16
Nodes (11): metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin (+3 more)

### Community 50 - "Logbook.tsx"
Cohesion: 0.36
Nodes (8): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), weekday()

### Community 51 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 52 - "today/data.ts"
Cohesion: 0.24
Nodes (9): dynamic, metadata, TodayRoom(), tehranDate(), tehranDayLine(), Board, BoardCategory, BoardItem (+1 more)

### Community 53 - "Notebook.tsx"
Cohesion: 0.21
Nodes (11): DraftQuestion, QType, blankQ(), Builder(), dayOf(), MOOD_HEX, Notebook(), setStatus() (+3 more)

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
Cohesion: 0.10
Nodes (22): Desk, DeskCategory, DeskItem, ING, INK_HEX, MoneyInput(), STATUS, Tab (+14 more)

### Community 59 - "[locale]/layout.tsx"
Cohesion: 0.36
Nodes (7): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), getSiteSettings

### Community 60 - "Crate.tsx"
Cohesion: 0.31
Nodes (7): AddSheet(), Crate(), move(), toneOf(), TONES, Turntable(), useDeck()

### Community 61 - "useToast"
Cohesion: 0.40
Nodes (5): useToast(), blank(), MenuDesk(), moveCat(), moveItem()

### Community 62 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 63 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 67 - "MenuExperience.tsx"
Cohesion: 0.25
Nodes (9): Daypart, daypartNow(), MenuExperience(), reduced(), suggest(), Ink, MenuCategoryVM, MenuSettingsVM (+1 more)

### Community 68 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 86 - "home/data.ts"
Cohesion: 0.26
Nodes (10): dynamic, HomeRoom(), metadata, getShelf(), idOf(), Pick, Shelf, Window (+2 more)

### Community 87 - "kit.tsx"
Cohesion: 0.67
Nodes (3): Sheet(), Toast, useDialog()

### Community 89 - "[locale]/page.tsx"
Cohesion: 0.20
Nodes (11): GET(), revalidate, generateMetadata(), HomePage(), revalidate, formatPrice(), ItemCard(), EMBLEM_ART (+3 more)

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **348 isolated node(s):** `dirname`, `httpsSite`, `csp`, `securityHeaders`, `nextConfig` (+343 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `[locale]/journal/page.tsx`, `Surveys.ts`, `surveys/queries.ts`, `holds`, `doors.ts`, `security.ts`, `keys.ts`, `absolute`, `session.ts`, `menu/queries.ts`, `src/constants.ts`, `today/data.ts`, `home/data.ts`, `[locale]/page.tsx`, `[locale]/layout.tsx`, `journal/[slug]/page.tsx`?**
  _High betweenness centrality (0.151) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `getPayloadClient`, `proxy.ts`, `اتاق‌ها (staff rooms, one per door)`, `today/data.ts`, `کار تیمی (Team workflow guide)`, `kit.tsx`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `Architecture doc`?**
  _High betweenness centrality (0.052) - this node is a cross-community bridge._
- **Why does `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)` connect `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)` to `CLAUDE.md (project instructions for Claude)`, `proxy.ts`, `Morning daily job (archive board, expire sold-out, roll up stats)`, `اتاق‌ها (staff rooms, one per door)`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **What connects `dirname`, `httpsSite`, `csp` to the rest of the system?**
  _348 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `getPayloadClient` be split into smaller, more focused modules?**
  _Cohesion score 0.08607594936708861 - nodes in this community are weakly interconnected._
- **Should `WritingDesk.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0957983193277311 - nodes in this community are weakly interconnected._