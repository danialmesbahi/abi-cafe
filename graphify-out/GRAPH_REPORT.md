# Graph Report - Abi Cafe  (2026-10-04)

## Corpus Check
- 243 files · ~116,093 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1391 nodes · 3417 edges · 88 communities (79 shown, 9 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 80 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6c304c4a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- getPayloadClient
- session.ts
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
- [locale]/layout.tsx
- PricesRoom.tsx
- scripts
- proxy.ts
- menu/queries.ts
- SurveyRunner.tsx
- Crate.tsx
- CLAUDE.md (project instructions for Claude)
- کار تیمی (Team workflow guide)
- qr.ts
- src/constants.ts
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
- [slug]/page/[n]/page.tsx
- Surveys.ts
- surveys/queries.ts
- fonts.ts
- persian.ts
- counter/page.tsx
- access.ts
- payload.config.ts
- MenuItems.ts
- jalali.ts
- revalidate.ts
- اتاق‌ها (staff rooms, one per door)
- VoiceLine.tsx
- Posts.ts
- surveys-and-seo.test.ts
- [locale]/page.tsx
- SeasonFeature.tsx
- reports/page.tsx
- Insights.tsx
- doors.ts
- Notebook.tsx
- tokens/package.json
- import-music.ts
- [...slug]/route.ts
- Booth.tsx
- MenuDesk.tsx
- home/data.ts
- next.config.ts
- Users.ts
- SignboardRoom.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- (payload)/layout.tsx
- ModerationPanel.tsx
- Postmark.tsx
- tokens/src/index.ts
- privacy/page.tsx
- a11y.spec.ts
- [[...segments]]/not-found.tsx
- [[...segments]]/page.tsx
- SectionOrder.tsx
- globals.ts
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

## Communities (88 total, 9 thin omitted)

### Community 0 - "getPayloadClient"
Cohesion: 0.16
Nodes (35): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, CategoryDraft (+27 more)

### Community 1 - "session.ts"
Cohesion: 0.20
Nodes (15): dynamic, JournalRoom(), metadata, getStoryBody(), getWritingDesk(), idOf(), Sheet, DeskImage (+7 more)

### Community 2 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (27): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+19 more)

### Community 3 - "holds"
Cohesion: 0.09
Nodes (35): dynamic, MePage(), metadata, dynamic, MenuRoom(), metadata, dynamic, metadata (+27 more)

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

### Community 8 - "keys.ts"
Cohesion: 0.07
Nodes (48): dynamic, KeysPage(), metadata, dynamic, LoginPage(), metadata, safeNext(), forgetRate() (+40 more)

### Community 9 - "player.ts"
Cohesion: 0.12
Nodes (22): ARM, CrateRail(), Gramophone(), PLATTER, TONE, MiniPlayer(), RecordVM, AudioKind (+14 more)

### Community 10 - "absolute"
Cohesion: 0.14
Nodes (19): GET(), revalidate, robots(), JournalPage(), metadata, revalidate, generateMetadata(), MenuPage() (+11 more)

### Community 11 - "HarborHero.tsx"
Cohesion: 0.23
Nodes (10): Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key(), MenuKey() (+2 more)

### Community 12 - "[locale]/layout.tsx"
Cohesion: 0.23
Nodes (11): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), DAY_MAP, JsonLd(), SITE_ID (+3 more)

### Community 13 - "PricesRoom.tsx"
Cohesion: 0.16
Nodes (20): toLatinDigits(), adjust(), bulkPriceAction(), clean(), setPriceAction(), PriceBook, PriceLine, PriceLog (+12 more)

### Community 14 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 15 - "proxy.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, config, holdsKeeperKey(), proxy(), tokenClaims(), withSessionHeaders() (+4 more)

### Community 16 - "menu/queries.ts"
Cohesion: 0.29
Nodes (12): asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN, relativeUrl(), getPriceBook(), PriceSection, PriceVariant (+4 more)

### Community 17 - "SurveyRunner.tsx"
Cohesion: 0.15
Nodes (18): useSitePath(), AnalyticsTracker(), flush(), getSource(), optedOut(), queue, sessionId(), setSource() (+10 more)

### Community 18 - "Crate.tsx"
Cohesion: 0.20
Nodes (14): addRecordAction(), clean(), removeRecordAction(), saveRecordAction(), TONES, Words, AddSheet(), Crate() (+6 more)

### Community 19 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (17): CLAUDE.md (project instructions for Claude), Never invent café facts (prices, address, hours), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+9 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (17): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+9 more)

### Community 21 - "qr.ts"
Cohesion: 0.15
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 22 - "src/constants.ts"
Cohesion: 0.17
Nodes (17): audit, privateField(), Voices, VoiceRoom(), MOOD_LABELS, PUBLIC_STATUSES, THEME_LABELS, VOICE_STATUS (+9 more)

### Community 23 - "VoiceRecorder.tsx"
Cohesion: 0.21
Nodes (13): metadata, formatDuration(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport (+5 more)

### Community 25 - "faNum"
Cohesion: 0.12
Nodes (26): normalizeFa(), Pick, Shelf, Picker(), ShopWindow(), faMoney(), faNum(), Sheet() (+18 more)

### Community 26 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.16
Nodes (23): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys) (+15 more)

### Community 27 - "contracts/src/index.ts"
Cohesion: 0.22
Nodes (11): QuestionShape, ratingBounds(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema, spamGuard, SurveyResponseInput, validateAnswers() (+3 more)

### Community 28 - "Architecture doc"
Cohesion: 0.16
Nodes (14): Adding a staff area: key -> door -> room -> collection access, Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, Adding future modules (store, artists, events, membership), Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables (+6 more)

### Community 29 - "SailNav.tsx"
Cohesion: 0.21
Nodes (8): HeaderShell(), NAV, NavKey, SailNav(), SiteFooter(), SiteHeader(), Lenj(), Logo()

### Community 30 - "journal/[slug]/page.tsx"
Cohesion: 0.20
Nodes (13): ArticlePage(), generateMetadata(), generateStaticParams(), revalidate, ArticleBar(), BackToJournal(), ReadSentinel(), ShareBar() (+5 more)

### Community 31 - "contracts/package.json"
Cohesion: 0.12
Nodes (15): dependencies, zod, description, devDependencies, vitest, exports, ./constants, vitest (+7 more)

### Community 32 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+5 more)

### Community 33 - "[slug]/page/[n]/page.tsx"
Cohesion: 0.26
Nodes (11): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+3 more)

### Community 34 - "Surveys.ts"
Cohesion: 0.13
Nodes (21): getNotebook(), NoteSurvey, toDraft(), Bar(), fa(), MOOD_FA, SurveyResults(), common (+13 more)

### Community 35 - "surveys/queries.ts"
Cohesion: 0.21
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 36 - "fonts.ts"
Cohesion: 0.20
Nodes (8): metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 37 - "persian.ts"
Cohesion: 0.17
Nodes (13): generateMetadata(), JournalPageN(), pageOf(), revalidate, ARABIC_TO_PERSIAN, formatDate(), jalaliLong, jalaliShort (+5 more)

### Community 38 - "counter/page.tsx"
Cohesion: 0.23
Nodes (11): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+3 more)

### Community 39 - "access.ts"
Cohesion: 0.21
Nodes (11): AnalyticsEvents, allow(), isStaff(), MEDIA_KEYS, nobody(), publishedOrStaff(), staffField(), userOf() (+3 more)

### Community 40 - "payload.config.ts"
Cohesion: 0.24
Nodes (9): Authors, group, JournalCategories, Tags, notifyVoiceTask, purgeAnalyticsTask, dirname, useS3 (+1 more)

### Community 41 - "MenuItems.ts"
Cohesion: 0.25
Nodes (6): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), ITEM_STATUS

### Community 42 - "jalali.ts"
Cohesion: 0.10
Nodes (38): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+30 more)

### Community 43 - "revalidate.ts"
Cohesion: 0.19
Nodes (10): href(), locales, JOURNAL_LISTS, revalidateSite(), MenuCategories, EMBLEMS, INKS, SLEEVE_TONES (+2 more)

### Community 44 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.13
Nodes (15): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), DailyStats (nightly rollup of raw events), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export) (+7 more)

### Community 45 - "VoiceLine.tsx"
Cohesion: 0.29
Nodes (5): formatDayMonth(), seekVoice, toggleVoice(), VoiceLine(), Waveform()

### Community 46 - "Posts.ts"
Cohesion: 0.16
Nodes (13): formatSlug(), slugField(), readingMinutes(), slugify(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock (+5 more)

### Community 47 - "surveys-and-seo.test.ts"
Cohesion: 0.18
Nodes (10): Embed(), parseEmbed(), Provider, BlockNode, FigureFields, GalleryFields, QAFields, RichText() (+2 more)

### Community 48 - "[locale]/page.tsx"
Cohesion: 0.27
Nodes (6): HomePage(), revalidate, DAY_FA, OpeningHours(), SpotlightWall(), getHomePage

### Community 49 - "SeasonFeature.tsx"
Cohesion: 0.36
Nodes (9): Exhibit(), GROUNDS, SeasonFeature(), SeasonLeft(), SeasonPick, two(), useNow(), SeasonVM (+1 more)

### Community 50 - "reports/page.tsx"
Cohesion: 0.19
Nodes (14): dynamic, metadata, ReportsRoom(), Drizzle, getLogbook(), Logbook, Row, dayLabel() (+6 more)

### Community 51 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 52 - "doors.ts"
Cohesion: 0.24
Nodes (10): dynamic, metadata, TodayRoom(), tehranDate(), tehranDayLine(), doorsFor(), fa(), BoardCategory (+2 more)

### Community 53 - "Notebook.tsx"
Cohesion: 0.17
Nodes (16): deleteSurveyAction(), saveSurveyAction(), SurveyWords, toBlocks(), TYPES, DraftQuestion, QType, blankQ() (+8 more)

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
Nodes (18): decideVoiceAction(), eraseVoiceAction(), STATUSES, voiceWordsAction(), Booth(), decide(), saveWords(), EraseButton() (+10 more)

### Community 58 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (57): formatPrice(), searchKey(), Desk, DeskCategory, DeskItem, blank(), ING, INK_HEX (+49 more)

### Community 59 - "home/data.ts"
Cohesion: 0.33
Nodes (7): dynamic, HomeRoom(), metadata, getShelf(), idOf(), SeasonSheet, thumb()

### Community 60 - "next.config.ts"
Cohesion: 0.33
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 61 - "Users.ts"
Cohesion: 0.14
Nodes (15): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+7 more)

### Community 62 - "SignboardRoom.tsx"
Cohesion: 0.37
Nodes (9): Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA, Shift (+1 more)

### Community 63 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 68 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 86 - "SectionOrder.tsx"
Cohesion: 0.21
Nodes (11): Window, glide(), HOLDS, label(), SectionOrder(), HomeFlow(), Slotted, HOME_SECTION_LABELS (+3 more)

### Community 87 - "globals.ts"
Cohesion: 0.38
Nodes (5): guardFields(), allowField(), group, HomePage, SiteSettings

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **363 isolated node(s):** `dirname`, `httpsSite`, `csp`, `securityHeaders`, `nextConfig` (+358 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `session.ts`, `holds`, `security.ts`, `keys.ts`, `absolute`, `[locale]/layout.tsx`, `PricesRoom.tsx`, `menu/queries.ts`, `Crate.tsx`, `src/constants.ts`, `journal/[slug]/page.tsx`, `[slug]/page/[n]/page.tsx`, `Surveys.ts`, `surveys/queries.ts`, `[locale]/page.tsx`, `reports/page.tsx`, `doors.ts`, `Notebook.tsx`, `Booth.tsx`, `home/data.ts`, `SignboardRoom.tsx`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `getPayloadClient`, `proxy.ts`, `doors.ts`, `کار تیمی (Team workflow guide)`, `faNum`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `Architecture doc`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `persian.ts` to `[slug]/page/[n]/page.tsx`, `surveys/queries.ts`, `player.ts`, `jalali.ts`, `Posts.ts`, `[locale]/page.tsx`, `SeasonFeature.tsx`, `SurveyRunner.tsx`, `doors.ts`, `src/constants.ts`, `VoiceRecorder.tsx`, `MenuDesk.tsx`, `home/data.ts`, `journal/[slug]/page.tsx`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **What connects `dirname`, `httpsSite`, `csp` to the rest of the system?**
  _363 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `WritingDesk.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10967741935483871 - nodes in this community are weakly interconnected._
- **Should `holds` be split into smaller, more focused modules?**
  _Cohesion score 0.09082125603864734 - nodes in this community are weakly interconnected._