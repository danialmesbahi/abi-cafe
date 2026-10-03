# Graph Report - Abi Cafe  (2026-10-04)

## Corpus Check
- 248 files · ~121,387 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1427 nodes · 3514 edges · 89 communities (80 shown, 9 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 83 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `12b47ca4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- getPayloadClient
- journal/[slug]/page.tsx
- WritingDesk.tsx
- session.ts
- dependencies
- scripts
- compilerOptions
- security.ts
- keys.ts
- Gramophone.tsx
- MenuDesk.tsx
- [locale]/page.tsx
- toFaDigits
- SectionOrder.tsx
- scripts
- seed.ts
- jsonld.tsx
- PricesRoom.tsx
- SeasonFeature.tsx
- CLAUDE.md (project instructions for Claude)
- کار تیمی (Team workflow guide)
- qr.ts
- VoiceLine.tsx
- reports/page.tsx
- migrations/index.ts
- faNum
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- contracts/src/index.ts
- Architecture doc
- SailNav.tsx
- prices/page.tsx
- contracts/package.json
- persian.ts
- VoiceRecorder.tsx
- surveys/data.ts
- surveys/queries.ts
- SurveyRunner.tsx
- SurveyResults.tsx
- [locale]/layout.tsx
- access.ts
- payload.config.ts
- Booth.tsx
- home/data.ts
- Surveys.ts
- اتاق‌ها (staff rooms, one per door)
- next.config.ts
- Posts.ts
- track
- [[...segments]]/not-found.tsx
- menu/queries.ts
- MenuExperience.tsx
- Insights.tsx
- proxy.ts
- Notebook.tsx
- tokens/package.json
- import-music.ts
- counter/page.tsx
- menu/constants.ts
- src/constants.ts
- fonts.ts
- persianText.ts
- Users.ts
- RichText.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- [...slug]/route.ts
- ModerationPanel.tsx
- Postmark.tsx
- relativeUrl
- tokens/src/index.ts
- privacy/page.tsx
- a11y.spec.ts
- counter/journal/page.tsx
- [[...segments]]/page.tsx
- (payload)/layout.tsx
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
- `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)` --semantically_similar_to--> `Never invent café facts (prices, address, hours)`  [INFERRED] [semantically similar]
  docs/team-workflow-fa.md → CLAUDE.md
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

## Communities (89 total, 9 thin omitted)

### Community 0 - "getPayloadClient"
Cohesion: 0.07
Nodes (72): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, getStoryBody() (+64 more)

### Community 1 - "journal/[slug]/page.tsx"
Cohesion: 0.15
Nodes (17): ArticlePage(), generateMetadata(), generateStaticParams(), revalidate, formatDate(), computeReadingTime(), ArticleBar(), BackToJournal() (+9 more)

### Community 2 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (27): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+19 more)

### Community 3 - "session.ts"
Cohesion: 0.09
Nodes (35): dynamic, HomeRoom(), metadata, dynamic, MePage(), metadata, dynamic, MenuRoom() (+27 more)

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
Nodes (50): dynamic, KeysPage(), metadata, dynamic, LoginPage(), metadata, safeNext(), forgetRate() (+42 more)

### Community 9 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (43): ARM, Crate(), Gramophone(), HORN, PLATTER, reduced(), TONE, toPlayable() (+35 more)

### Community 10 - "MenuDesk.tsx"
Cohesion: 0.12
Nodes (16): Desk, DeskCategory, DeskItem, blank(), ING, INK_HEX, ItemEditor(), remove() (+8 more)

### Community 11 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (16): HomePage(), revalidate, Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, DAY_FA (+8 more)

### Community 12 - "toFaDigits"
Cohesion: 0.20
Nodes (16): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+8 more)

### Community 13 - "SectionOrder.tsx"
Cohesion: 0.21
Nodes (11): Window, glide(), HOLDS, label(), SectionOrder(), HomeFlow(), Slotted, HOME_SECTION_LABELS (+3 more)

### Community 14 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 15 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+5 more)

### Community 16 - "jsonld.tsx"
Cohesion: 0.13
Nodes (23): GET(), revalidate, robots(), JournalPage(), metadata, revalidate, generateMetadata(), MenuPage() (+15 more)

### Community 17 - "PricesRoom.tsx"
Cohesion: 0.18
Nodes (17): faMoney(), MoneyInput(), PriceBook, PriceLine, PriceLog, BulkSheet(), dayOf(), LogSheet() (+9 more)

### Community 18 - "SeasonFeature.tsx"
Cohesion: 0.42
Nodes (8): Card(), SeasonFeature(), SeasonLeft(), SeasonPick, two(), useNow(), SeasonVM, timeLeft()

### Community 19 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.20
Nodes (15): CLAUDE.md (project instructions for Claude), Never invent café facts (prices, address, hours), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+7 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.15
Nodes (19): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333) (+11 more)

### Community 21 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 22 - "VoiceLine.tsx"
Cohesion: 0.27
Nodes (6): formatDayMonth(), formatDuration(), seekVoice, toggleVoice(), VoiceLine(), Waveform()

### Community 23 - "reports/page.tsx"
Cohesion: 0.19
Nodes (14): dynamic, metadata, ReportsRoom(), Drizzle, getLogbook(), Logbook, Row, dayLabel() (+6 more)

### Community 25 - "faNum"
Cohesion: 0.16
Nodes (15): faNum(), CategoryEditor(), LayerDesigner(), Slider(), Board, BoardItem, AnnounceSheet(), IDEAS (+7 more)

### Community 26 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.14
Nodes (26): «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), DailyStats (nightly rollup of raw events) (+18 more)

### Community 27 - "contracts/src/index.ts"
Cohesion: 0.20
Nodes (12): QuestionShape, ratingBounds(), VOICE_LIMITS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, spamGuard, SurveyResponseInput (+4 more)

### Community 28 - "Architecture doc"
Cohesion: 0.22
Nodes (11): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+3 more)

### Community 29 - "SailNav.tsx"
Cohesion: 0.21
Nodes (8): HeaderShell(), NAV, NavKey, SailNav(), SiteFooter(), SiteHeader(), Lenj(), Logo()

### Community 30 - "prices/page.tsx"
Cohesion: 0.50
Nodes (4): dynamic, metadata, PricesPage(), getPriceBook()

### Community 31 - "contracts/package.json"
Cohesion: 0.12
Nodes (15): dependencies, zod, description, devDependencies, vitest, exports, ./constants, vitest (+7 more)

### Community 32 - "persian.ts"
Cohesion: 0.23
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), searchKey(), toLatinDigits() (+2 more)

### Community 33 - "VoiceRecorder.tsx"
Cohesion: 0.22
Nodes (12): metadata, analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress() (+4 more)

### Community 34 - "surveys/data.ts"
Cohesion: 0.17
Nodes (18): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+10 more)

### Community 35 - "surveys/queries.ts"
Cohesion: 0.20
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 36 - "SurveyRunner.tsx"
Cohesion: 0.16
Nodes (13): Answers, Question(), Stage, audit, privateField(), Voices, MOOD_INK, MOOD_LABELS (+5 more)

### Community 37 - "SurveyResults.tsx"
Cohesion: 0.60
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 38 - "[locale]/layout.tsx"
Cohesion: 0.24
Nodes (9): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), getSiteSettings, BackToTop() (+1 more)

### Community 39 - "access.ts"
Cohesion: 0.21
Nodes (12): guardFields(), allow(), allowField(), isStaff(), MEDIA_KEYS, publishedOrStaff(), staffField(), userOf() (+4 more)

### Community 40 - "payload.config.ts"
Cohesion: 0.13
Nodes (16): AnalyticsEvents, Authors, group, JournalCategories, Tags, nobody(), notifyVoiceTask, purgeAnalyticsTask (+8 more)

### Community 41 - "Booth.tsx"
Cohesion: 0.16
Nodes (14): Booth(), decide(), saveWords(), EraseButton(), MOOD_HEX, Pile, pileOf(), Slip() (+6 more)

### Community 42 - "home/data.ts"
Cohesion: 0.08
Nodes (49): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+41 more)

### Community 43 - "Surveys.ts"
Cohesion: 0.16
Nodes (11): href(), JOURNAL_LISTS, revalidateSite(), SLEEVE_TONES, Tracks, common, options, questionBlocks (+3 more)

### Community 44 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.14
Nodes (14): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room) (+6 more)

### Community 45 - "next.config.ts"
Cohesion: 0.33
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 46 - "Posts.ts"
Cohesion: 0.16
Nodes (11): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit, Posts (+3 more)

### Community 47 - "track"
Cohesion: 0.29
Nodes (10): useSitePath(), AnalyticsTracker(), flush(), getSource(), optedOut(), queue, sessionId(), setSource() (+2 more)

### Community 49 - "menu/queries.ts"
Cohesion: 0.24
Nodes (11): dynamic, metadata, TodayRoom(), tehranDate(), tehranDayLine(), BoardCategory, getBoard(), getMenu() (+3 more)

### Community 50 - "MenuExperience.tsx"
Cohesion: 0.07
Nodes (43): formatPrice(), CupDiagram(), ING, Steam(), TasteMeter(), clamp(), Filter, FlavorMap() (+35 more)

### Community 51 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 52 - "proxy.ts"
Cohesion: 0.24
Nodes (10): defaultLocale, Locale, localeMeta, locales, config, holdsKeeperKey(), proxy(), tokenClaims() (+2 more)

### Community 53 - "Notebook.tsx"
Cohesion: 0.18
Nodes (15): Picker(), ShopWindow(), Sheet(), Toast, useDialog(), useToast(), blankQ(), Builder() (+7 more)

### Community 54 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 55 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 56 - "counter/page.tsx"
Cohesion: 0.18
Nodes (14): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+6 more)

### Community 57 - "menu/constants.ts"
Cohesion: 0.20
Nodes (11): formatSlug(), slugField(), MenuCategories, DAILY, MenuItems, DIET_TAGS, EMBLEM_ART, EMBLEMS (+3 more)

### Community 58 - "src/constants.ts"
Cohesion: 0.32
Nodes (9): PublicVoice, AnalyticsEventInput, AnalyticsEventName, baseMime(), isAllowedAudioMime(), Mood, QUESTION_TYPES, VOICE_THEMES (+1 more)

### Community 59 - "fonts.ts"
Cohesion: 0.20
Nodes (8): metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 60 - "persianText.ts"
Cohesion: 0.52
Nodes (6): cleanFa(), clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 61 - "Users.ts"
Cohesion: 0.20
Nodes (11): SECURE_COOKIES, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL (+3 more)

### Community 62 - "RichText.tsx"
Cohesion: 0.22
Nodes (8): Embed(), parseEmbed(), Provider, BlockNode, FigureFields, GalleryFields, QAFields, RichText()

### Community 63 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 64 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 67 - "relativeUrl"
Cohesion: 0.23
Nodes (15): asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN, relativeUrl(), Sheet, DeskImage, toDeskImage() (+7 more)

### Community 68 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 84 - "counter/journal/page.tsx"
Cohesion: 0.40
Nodes (5): dynamic, JournalRoom(), metadata, getWritingDesk(), idOf()

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **367 isolated node(s):** `dirname`, `dirname`, `Doc`, `MENU`, `TASTE` (+362 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `journal/[slug]/page.tsx`, `surveys/data.ts`, `surveys/queries.ts`, `relativeUrl`, `session.ts`, `[locale]/layout.tsx`, `security.ts`, `keys.ts`, `home/data.ts`, `[locale]/page.tsx`, `toFaDigits`, `jsonld.tsx`, `menu/queries.ts`, `counter/journal/page.tsx`, `reports/page.tsx`, `counter/page.tsx`, `src/constants.ts`, `prices/page.tsx`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `persian.ts`, `journal/[slug]/page.tsx`, `VoiceRecorder.tsx`, `surveys/queries.ts`, `SurveyRunner.tsx`, `Gramophone.tsx`, `home/data.ts`, `[locale]/page.tsx`, `track`, `jsonld.tsx`, `MenuExperience.tsx`, `SeasonFeature.tsx`, `VoiceLine.tsx`, `counter/page.tsx`, `src/constants.ts`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `getPayloadClient`, `keys.ts`, `menu/queries.ts`, `proxy.ts`, `Notebook.tsx`, `کار تیمی (Team workflow guide)`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `Architecture doc`?**
  _High betweenness centrality (0.043) - this node is a cross-community bridge._
- **What connects `dirname`, `dirname`, `Doc` to the rest of the system?**
  _367 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `getPayloadClient` be split into smaller, more focused modules?**
  _Cohesion score 0.07340823970037454 - nodes in this community are weakly interconnected._
- **Should `WritingDesk.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10967741935483871 - nodes in this community are weakly interconnected._