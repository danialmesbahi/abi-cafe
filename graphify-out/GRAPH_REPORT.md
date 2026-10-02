# Graph Report - Abi Cafe  (2026-10-03)

## Corpus Check
- 227 files · ~107,009 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1296 nodes · 3105 edges · 92 communities (85 shown, 7 thin omitted)
- Extraction: 97% EXTRACTED · 3% INFERRED · 0% AMBIGUOUS · INFERRED: 81 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `57e1505c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- getPayloadClient
- MenuDesk.tsx
- WritingDesk.tsx
- requireStaff
- dependencies
- scripts
- compilerOptions
- security.ts
- keys.ts
- player.ts
- absolute
- [locale]/page.tsx
- VoiceLine.tsx
- PricesRoom.tsx
- scripts
- اتاق‌ها (staff rooms, one per door)
- journal/[slug]/page.tsx
- track
- src/constants.ts
- CLAUDE.md (project instructions for Claude)
- کار تیمی (Team workflow guide)
- qr.ts
- contracts/src/index.ts
- VoiceRecorder.tsx
- migrations/index.ts
- faNum
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- doors.ts
- SurveyRunner.tsx
- SailNav.tsx
- Notebook.tsx
- contracts/package.json
- seed.ts
- [locale]/journal/page.tsx
- Surveys.ts
- Booth.tsx
- Users.ts
- saveItemAction
- revalidate.ts
- access.ts
- payload.config.ts
- relativeUrl
- counter.spec.ts
- Shell.tsx
- proxy.ts
- RichText.tsx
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
- session.ts
- menu/data.ts
- SurveyResults.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- Morning daily job (archive board, expire sold-out, roll up stats)
- [[...segments]]/page.tsx
- (payload)/layout.tsx
- ModerationPanel.tsx
- Postmark.tsx
- [locale]/voices/page.tsx
- tokens/src/index.ts
- privacy/page.tsx
- a11y.spec.ts
- trayStore.ts
- globals.ts
- FlavorMap.tsx
- MenuDesk
- home/data.ts
- toFaDigits
- reports/page.tsx
- Picture.tsx

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 108 edges
2. `actor()` - 43 edges
3. `say()` - 38 edges
4. `toFaDigits()` - 33 edges
5. `holds()` - 32 edges
6. `requireStaff()` - 29 edges
7. `faNum()` - 27 edges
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
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Nothing fabricated is published`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/phase2-design-fa.md
- `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)` --semantically_similar_to--> `Never invent café facts (prices, address, hours)`  [INFERRED] [semantically similar]
  docs/team-workflow-fa.md → CLAUDE.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Shared hot-spot files requiring coordination** — apps_web_src_payload_config, apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_proxy, apps_web_next_config, docs_architecture_packages_tokens [EXTRACTED 1.00]
- **Adding a staff area: key, door, room, actor guard** — apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_modules_counter_rooms_server_actor, claude_adding_area_procedure, docs_architecture_adding_future_modules, docs_phase2_design_fa_access_keys [INFERRED 0.85]
- **Today-only state that expires by Tehran date** — docs_phase2_design_fa_today_expiry_principle, docs_phase2_design_fa_menuitems_soldout, docs_phase2_design_fa_todayboard, docs_staff_guide_fa_chalkboard_room, apps_web_src_lib_tehran [INFERRED 0.85]

## Communities (92 total, 7 thin omitted)

### Community 0 - "getPayloadClient"
Cohesion: 0.17
Nodes (32): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, getStoryBody() (+24 more)

### Community 1 - "MenuDesk.tsx"
Cohesion: 0.13
Nodes (21): ING, INK_HEX, STATUS, Tab, TABS, CupDiagram(), ING, Steam() (+13 more)

### Community 2 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (27): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+19 more)

### Community 3 - "requireStaff"
Cohesion: 0.14
Nodes (17): MePage(), dynamic, MenuRoom(), metadata, dynamic, metadata, dynamic, metadata (+9 more)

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

### Community 8 - "keys.ts"
Cohesion: 0.07
Nodes (49): [path = '/', name = 'page'], dynamic, KeysPage(), metadata, dynamic, LoginPage(), metadata, safeNext() (+41 more)

### Community 9 - "player.ts"
Cohesion: 0.11
Nodes (23): useSitePath(), formatDuration(), ARM, Gramophone(), PLATTER, TONE, MiniPlayer(), RecordVM (+15 more)

### Community 10 - "absolute"
Cohesion: 0.25
Nodes (10): GET(), revalidate, robots(), generateMetadata(), MenuPage(), revalidate, revalidate, sitemap() (+2 more)

### Community 11 - "[locale]/page.tsx"
Cohesion: 0.20
Nodes (10): HomePage(), revalidate, EMBLEM_ART, Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART (+2 more)

### Community 12 - "VoiceLine.tsx"
Cohesion: 0.25
Nodes (6): formatDayMonth(), seekVoice, toggleVoice(), VoiceLine(), MOOD_INK, Waveform()

### Community 13 - "PricesRoom.tsx"
Cohesion: 0.16
Nodes (19): faMoney(), MoneyInput(), PriceBook, PriceLine, PriceLog, PriceSection, PriceVariant, BulkSheet() (+11 more)

### Community 14 - "scripts"
Cohesion: 0.10
Nodes (20): description, engines, node, name, private, scripts, build, dev (+12 more)

### Community 15 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 16 - "journal/[slug]/page.tsx"
Cohesion: 0.20
Nodes (14): ArticlePage(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), ArticleBar(), BackToJournal(), ReadSentinel() (+6 more)

### Community 17 - "track"
Cohesion: 0.35
Nodes (9): AnalyticsTracker(), flush(), getSource(), optedOut(), queue, sessionId(), setSource(), track() (+1 more)

### Community 18 - "src/constants.ts"
Cohesion: 0.17
Nodes (18): audit, privateField(), MOOD_LABELS, PUBLIC_STATUSES, THEME_LABELS, VOICE_STATUS, VoiceStatus, PublicVoice (+10 more)

### Community 19 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (18): CLAUDE.md (project instructions for Claude), Never invent café facts (prices, address, hours), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+10 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (18): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), csp, dirname, httpsSite, nextConfig (+10 more)

### Community 21 - "qr.ts"
Cohesion: 0.15
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 22 - "contracts/src/index.ts"
Cohesion: 0.17
Nodes (13): dynamic, LIMIT_SCALE, ratingBounds(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema, spamGuard, SurveyResponseInput (+5 more)

### Community 23 - "VoiceRecorder.tsx"
Cohesion: 0.22
Nodes (12): metadata, analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress() (+4 more)

### Community 25 - "faNum"
Cohesion: 0.09
Nodes (34): ShopWindow(), faNum(), Sheet(), Toast, useDialog(), useToast(), LayerDesigner(), Slider() (+26 more)

### Community 26 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+9 more)

### Community 27 - "doors.ts"
Cohesion: 0.20
Nodes (11): dynamic, metadata, TodayRoom(), tehranDate(), tehranDayLine(), Door, doorsFor(), fa() (+3 more)

### Community 28 - "SurveyRunner.tsx"
Cohesion: 0.14
Nodes (17): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), Answers (+9 more)

### Community 29 - "SailNav.tsx"
Cohesion: 0.21
Nodes (8): HeaderShell(), NAV, NavKey, SailNav(), SiteFooter(), SiteHeader(), Lenj(), Logo()

### Community 30 - "Notebook.tsx"
Cohesion: 0.17
Nodes (17): deleteSurveyAction(), saveSurveyAction(), setSurveyStatusAction(), SurveyWords, toBlocks(), TYPES, DraftQuestion, QType (+9 more)

### Community 31 - "contracts/package.json"
Cohesion: 0.12
Nodes (15): dependencies, zod, description, devDependencies, vitest, exports, ./constants, vitest (+7 more)

### Community 32 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+5 more)

### Community 33 - "[locale]/journal/page.tsx"
Cohesion: 0.29
Nodes (11): CategoryPage(), generateMetadata(), generateStaticParams(), revalidate, JournalPage(), metadata, revalidate, breadcrumbJsonLd() (+3 more)

### Community 34 - "Surveys.ts"
Cohesion: 0.14
Nodes (21): getNotebook(), NoteSurvey, toDraft(), common, options, questionBlocks, surveyResultsAccess, Surveys (+13 more)

### Community 35 - "Booth.tsx"
Cohesion: 0.15
Nodes (18): decideVoiceAction(), eraseVoiceAction(), STATUSES, voiceWordsAction(), Booth(), decide(), saveWords(), EraseButton() (+10 more)

### Community 36 - "Users.ts"
Cohesion: 0.16
Nodes (13): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+5 more)

### Community 37 - "saveItemAction"
Cohesion: 0.38
Nodes (7): deleteItemAction(), first(), saveItemAction(), ItemEditor(), remove(), save(), toVM()

### Community 38 - "revalidate.ts"
Cohesion: 0.47
Nodes (4): href(), revalidateSite(), SLEEVE_TONES, Tracks

### Community 39 - "access.ts"
Cohesion: 0.21
Nodes (11): AnalyticsEvents, allow(), isStaff(), MEDIA_KEYS, nobody(), publishedOrStaff(), staffField(), userOf() (+3 more)

### Community 40 - "payload.config.ts"
Cohesion: 0.15
Nodes (11): Args, Authors, group, JournalCategories, Tags, notifyVoiceTask, purgeAnalyticsTask, MenuCategories (+3 more)

### Community 41 - "relativeUrl"
Cohesion: 0.24
Nodes (13): PricesPage(), asMedia(), MediaLike, ORIGIN, relativeUrl(), thumb(), getPriceBook(), BoardCategory (+5 more)

### Community 42 - "counter.spec.ts"
Cohesion: 0.24
Nodes (5): adminApi(), BASE, KEEPER, ROOMS, created

### Community 43 - "Shell.tsx"
Cohesion: 0.15
Nodes (18): dynamic, metadata, art(), dayLine(), dynamic, HELLO, hourNow(), LINE (+10 more)

### Community 44 - "proxy.ts"
Cohesion: 0.22
Nodes (11): defaultLocale, Locale, localeMeta, locales, config, holdsKeeperKey(), proxy(), tokenClaims() (+3 more)

### Community 45 - "RichText.tsx"
Cohesion: 0.22
Nodes (8): Embed(), parseEmbed(), Provider, BlockNode, FigureFields, GalleryFields, QAFields, RichText()

### Community 46 - "Posts.ts"
Cohesion: 0.20
Nodes (10): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+2 more)

### Community 47 - "SignboardRoom.tsx"
Cohesion: 0.35
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 48 - "Architecture doc"
Cohesion: 0.16
Nodes (16): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Modular monolith (Next.js 16 + Payload 3 in one process) (+8 more)

### Community 49 - "fonts.ts"
Cohesion: 0.20
Nodes (8): metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 50 - "persian.ts"
Cohesion: 0.19
Nodes (12): formatSlug(), slugField(), ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey() (+4 more)

### Community 51 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 52 - "[locale]/layout.tsx"
Cohesion: 0.24
Nodes (11): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), DAY_MAP, JsonLd(), SITE_ID (+3 more)

### Community 53 - "MenuItems.ts"
Cohesion: 0.25
Nodes (6): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), ITEM_STATUS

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
Cohesion: 0.21
Nodes (12): formatPrice(), ItemCard(), ItemSheet(), Daypart, daypartNow(), MenuExperience(), reduced(), suggest() (+4 more)

### Community 58 - "session.ts"
Cohesion: 0.39
Nodes (6): dynamic, metadata, VoicesRoom(), getBooth(), Staff, holds()

### Community 59 - "menu/data.ts"
Cohesion: 0.16
Nodes (16): dynamic, JournalRoom(), metadata, dynamic, metadata, MusicRoom(), getWritingDesk(), idOf() (+8 more)

### Community 60 - "SurveyResults.tsx"
Cohesion: 0.60
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 61 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 62 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (9): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement) (+1 more)

### Community 67 - "[locale]/voices/page.tsx"
Cohesion: 0.33
Nodes (6): metadata, revalidate, VoicesPage(), ORG_ID, VoiceRoom(), getPublicVoices()

### Community 68 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 84 - "trayStore.ts"
Cohesion: 0.26
Nodes (13): Tray(), addToTray(), clearTray(), empty, lines, listeners, load(), save() (+5 more)

### Community 85 - "globals.ts"
Cohesion: 0.38
Nodes (5): guardFields(), allowField(), group, HomePage, SiteSettings

### Community 86 - "FlavorMap.tsx"
Cohesion: 0.47
Nodes (5): clamp(), Filter, FlavorMap(), toPos(), FlavorMap

### Community 87 - "MenuDesk"
Cohesion: 0.50
Nodes (4): blank(), MenuDesk(), moveCat(), moveItem()

### Community 88 - "home/data.ts"
Cohesion: 0.31
Nodes (8): dynamic, HomeRoom(), metadata, getShelf(), idOf(), Pick, Shelf, Window

### Community 89 - "toFaDigits"
Cohesion: 0.39
Nodes (6): formatDate(), toFaDigits(), JournalIndex(), PostCard(), DAY_FA, OpeningHours()

### Community 90 - "reports/page.tsx"
Cohesion: 0.19
Nodes (14): dynamic, metadata, ReportsRoom(), Drizzle, getLogbook(), Logbook, Row, dayLabel() (+6 more)

### Community 91 - "Picture.tsx"
Cohesion: 0.67
Nodes (3): PicturePicker(), send(), shrink()

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **346 isolated node(s):** `dirname`, `httpsSite`, `csp`, `securityHeaders`, `nextConfig` (+341 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `MenuDesk.tsx`, `requireStaff`, `security.ts`, `keys.ts`, `absolute`, `[locale]/page.tsx`, `PricesRoom.tsx`, `journal/[slug]/page.tsx`, `src/constants.ts`, `contracts/src/index.ts`, `faNum`, `doors.ts`, `SurveyRunner.tsx`, `Notebook.tsx`, `[locale]/journal/page.tsx`, `Surveys.ts`, `Booth.tsx`, `saveItemAction`, `relativeUrl`, `SignboardRoom.tsx`, `[locale]/layout.tsx`, `session.ts`, `menu/data.ts`, `[locale]/voices/page.tsx`, `home/data.ts`, `reports/page.tsx`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `getPayloadClient`, `proxy.ts`, `Architecture doc`, `کار تیمی (Team workflow guide)`, `faNum`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `doors.ts`?**
  _High betweenness centrality (0.049) - this node is a cross-community bridge._
- **Why does `holds()` connect `session.ts` to `getPayloadClient`, `Surveys.ts`, `requireStaff`, `Users.ts`, `saveItemAction`, `revalidate.ts`, `access.ts`, `keys.ts`, `menu/data.ts`, `relativeUrl`, `Shell.tsx`, `src/constants.ts`, `globals.ts`, `doors.ts`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **What connects `dirname`, `httpsSite`, `csp` to the rest of the system?**
  _346 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `MenuDesk.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13333333333333333 - nodes in this community are weakly interconnected._
- **Should `WritingDesk.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10967741935483871 - nodes in this community are weakly interconnected._