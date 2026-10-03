# Graph Report - Abi Cafe  (2026-10-04)

## Corpus Check
- 244 files · ~117,048 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1409 nodes · 3440 edges · 96 communities (86 shown, 10 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 80 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c38627ef`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- getPayloadClient
- relativeUrl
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
- [locale]/layout.tsx
- PricesRoom.tsx
- scripts
- proxy.ts
- asMedia
- track
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- README.md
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
- breadcrumbJsonLd
- surveys/data.ts
- surveys/queries.ts
- fonts.ts
- persian.ts
- holds
- access.ts
- payload.config.ts
- MenuItems.ts
- home/data.ts
- Surveys.ts
- اتاق‌ها (staff rooms, one per door)
- VoiceLine.tsx
- Posts.ts
- RichText.tsx
- DoorLogin.tsx
- toFaDigits
- Logbook.tsx
- Insights.tsx
- helpers.ts
- Notebook.tsx
- tokens/package.json
- import-music.ts
- [...slug]/route.ts
- Booth.tsx
- MenuDesk.tsx
- jalali.ts
- next.config.ts
- Users.ts
- icons.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- (payload)/layout.tsx
- ModerationPanel.tsx
- Postmark.tsx
- journal/blocks.ts
- tokens/src/index.ts
- privacy/page.tsx
- a11y.spec.ts
- [[...segments]]/not-found.tsx
- [[...segments]]/page.tsx
- ShopWindow.tsx
- keys.ts
- Voices.ts
- MenuCategories.ts
- shot.mjs
- normalizeFa
- Morning daily job (archive board, expire sold-out, roll up stats)
- SurveyResults.tsx
- Embed.tsx
- kit.tsx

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

## Communities (96 total, 10 thin omitted)

### Community 0 - "getPayloadClient"
Cohesion: 0.07
Nodes (76): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, CategoryDraft (+68 more)

### Community 1 - "relativeUrl"
Cohesion: 0.35
Nodes (10): relativeUrl(), Desk, getStoryBody(), getWritingDesk(), idOf(), Sheet, DeskImage, toDeskImage() (+2 more)

### Community 2 - "WritingDesk.tsx"
Cohesion: 0.17
Nodes (16): Block, newKey(), blank(), BlockView(), dayOf(), domToRuns(), Editor(), insertAfter() (+8 more)

### Community 3 - "session.ts"
Cohesion: 0.08
Nodes (41): dynamic, HomeRoom(), metadata, dynamic, JournalRoom(), metadata, dynamic, MenuRoom() (+33 more)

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
Cohesion: 0.16
Nodes (27): forgetRate(), audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction(), normUsername() (+19 more)

### Community 9 - "player.ts"
Cohesion: 0.10
Nodes (26): ARM, CrateRail(), Gramophone(), PLATTER, TONE, MiniPlayer(), RecordVM, AudioKind (+18 more)

### Community 10 - "absolute"
Cohesion: 0.16
Nodes (16): GET(), revalidate, robots(), generateMetadata(), MenuPage(), revalidate, metadata, revalidate (+8 more)

### Community 11 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (17): HomePage(), revalidate, EMBLEM_ART, Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART (+9 more)

### Community 12 - "[locale]/layout.tsx"
Cohesion: 0.24
Nodes (11): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), DAY_MAP, JsonLd(), SITE_ID (+3 more)

### Community 13 - "PricesRoom.tsx"
Cohesion: 0.24
Nodes (14): faMoney(), MoneyInput(), BulkSheet(), dayOf(), LogSheet(), money(), Prices, pricesOf() (+6 more)

### Community 14 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 15 - "proxy.ts"
Cohesion: 0.21
Nodes (11): defaultLocale, Locale, localeMeta, locales, config, holdsKeeperKey(), proxy(), tokenClaims() (+3 more)

### Community 16 - "asMedia"
Cohesion: 0.13
Nodes (17): asMedia(), MediaLike, ORIGIN, thumb(), getPriceBook(), PriceBook, PriceLine, PriceLog (+9 more)

### Community 17 - "track"
Cohesion: 0.25
Nodes (12): useSitePath(), AnalyticsTracker(), flush(), getSource(), optedOut(), queue, sessionId(), setSource() (+4 more)

### Community 18 - "MenuExperience.tsx"
Cohesion: 0.14
Nodes (23): formatPrice(), ItemCard(), ItemSheet(), Daypart, daypartNow(), MenuExperience(), reduced(), suggest() (+15 more)

### Community 19 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.18
Nodes (18): CLAUDE.md (project instructions for Claude), graphify usage rules (query first, update after code changes), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+10 more)

### Community 20 - "README.md"
Cohesion: 0.18
Nodes (12): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+4 more)

### Community 21 - "qr.ts"
Cohesion: 0.15
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 22 - "src/constants.ts"
Cohesion: 0.20
Nodes (15): Answers, Question(), Stage, MOOD_INK, MOOD_LABELS, THEME_LABELS, VoiceStatus, PublicVoice (+7 more)

### Community 23 - "VoiceRecorder.tsx"
Cohesion: 0.22
Nodes (12): metadata, analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress() (+4 more)

### Community 25 - "faNum"
Cohesion: 0.17
Nodes (15): ShopWindow(), faNum(), useToast(), LayerDesigner(), Slider(), Board, BoardItem, AnnounceSheet() (+7 more)

### Community 26 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.18
Nodes (19): Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys) (+11 more)

### Community 27 - "contracts/src/index.ts"
Cohesion: 0.19
Nodes (11): ANALYTICS_EVENTS, AnswerValue, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, spamGuard, SurveyResponseInput, validateAnswers() (+3 more)

### Community 28 - "Architecture doc"
Cohesion: 0.24
Nodes (10): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+2 more)

### Community 29 - "SailNav.tsx"
Cohesion: 0.21
Nodes (8): HeaderShell(), NAV, NavKey, SailNav(), SiteFooter(), SiteHeader(), Lenj(), Logo()

### Community 30 - "journal/[slug]/page.tsx"
Cohesion: 0.17
Nodes (17): ArticlePage(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar(), BackToJournal() (+9 more)

### Community 31 - "contracts/package.json"
Cohesion: 0.12
Nodes (15): dependencies, zod, description, devDependencies, vitest, exports, ./constants, vitest (+7 more)

### Community 32 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+5 more)

### Community 33 - "breadcrumbJsonLd"
Cohesion: 0.17
Nodes (20): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+12 more)

### Community 34 - "surveys/data.ts"
Cohesion: 0.19
Nodes (17): getNotebook(), NoteSurvey, toDraft(), aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow (+9 more)

### Community 35 - "surveys/queries.ts"
Cohesion: 0.20
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 36 - "fonts.ts"
Cohesion: 0.20
Nodes (8): metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 37 - "persian.ts"
Cohesion: 0.16
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, clamp(), Filter, FlavorMap() (+2 more)

### Community 38 - "holds"
Cohesion: 0.13
Nodes (20): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+12 more)

### Community 39 - "access.ts"
Cohesion: 0.28
Nodes (8): allow(), isStaff(), MEDIA_KEYS, nobody(), publishedOrStaff(), staffField(), userOf(), Media

### Community 40 - "payload.config.ts"
Cohesion: 0.15
Nodes (15): AnalyticsEvents, Authors, group, JournalCategories, Tags, notifyVoiceTask, purgeAnalyticsTask, group (+7 more)

### Community 41 - "MenuItems.ts"
Cohesion: 0.22
Nodes (7): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), INGREDIENTS, ITEM_STATUS

### Community 42 - "home/data.ts"
Cohesion: 0.15
Nodes (27): addMonths(), daysBetween(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), monthsRange(), toJalali(), tehranDate() (+19 more)

### Community 43 - "Surveys.ts"
Cohesion: 0.16
Nodes (11): href(), JOURNAL_LISTS, revalidateSite(), SLEEVE_TONES, Tracks, common, options, questionBlocks (+3 more)

### Community 44 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.13
Nodes (15): Never invent café facts (prices, address, hours), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), Nothing fabricated is published, QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export) (+7 more)

### Community 45 - "VoiceLine.tsx"
Cohesion: 0.27
Nodes (6): formatDayMonth(), formatDuration(), seekVoice, toggleVoice(), VoiceLine(), Waveform()

### Community 46 - "Posts.ts"
Cohesion: 0.20
Nodes (10): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+2 more)

### Community 47 - "RichText.tsx"
Cohesion: 0.29
Nodes (5): BlockNode, FigureFields, GalleryFields, QAFields, RichText()

### Community 48 - "DoorLogin.tsx"
Cohesion: 0.17
Nodes (10): dynamic, LoginPage(), metadata, safeNext(), ActionResult, DoorLogin(), Eye(), JsFlag() (+2 more)

### Community 49 - "toFaDigits"
Cohesion: 0.36
Nodes (10): toFaDigits(), Exhibit(), GROUNDS, SeasonFeature(), SeasonLeft(), SeasonPick, two(), useNow() (+2 more)

### Community 50 - "Logbook.tsx"
Cohesion: 0.43
Nodes (7): dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), weekday()

### Community 51 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 52 - "helpers.ts"
Cohesion: 0.22
Nodes (6): adminApi(), BASE, KEEPER, ROOMS, setSeason(), created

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
Cohesion: 0.12
Nodes (23): Desk, DeskCategory, DeskItem, ING, INK_HEX, STATUS, Tab, TABS (+15 more)

### Community 59 - "jalali.ts"
Cohesion: 0.38
Nodes (12): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+4 more)

### Community 60 - "next.config.ts"
Cohesion: 0.33
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 61 - "Users.ts"
Cohesion: 0.22
Nodes (10): SECURE_COOKIES, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL (+2 more)

### Community 63 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 67 - "journal/blocks.ts"
Cohesion: 0.27
Nodes (10): blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), Run, runsOf() (+2 more)

### Community 68 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 86 - "ShopWindow.tsx"
Cohesion: 0.18
Nodes (13): Pick, Shelf, Window, glide(), HOLDS, label(), SectionOrder(), Picker() (+5 more)

### Community 87 - "keys.ts"
Cohesion: 0.14
Nodes (20): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), dynamic, KeysPage(), metadata, guardFields(), PersonVM, Door, allowField() (+12 more)

### Community 88 - "Voices.ts"
Cohesion: 0.20
Nodes (8): auditHooks(), AuditLog, AuditOptions, audit, privateField(), Voices, PUBLIC_STATUSES, VOICE_STATUS

### Community 89 - "MenuCategories.ts"
Cohesion: 0.33
Nodes (6): formatSlug(), slugField(), slugify(), MenuCategories, EMBLEMS, INKS

### Community 91 - "normalizeFa"
Cohesion: 0.28
Nodes (8): normalizeFa(), searchKey(), toLatinDigits(), blank(), MenuDesk(), moveCat(), moveItem(), PinSheet()

### Community 92 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 93 - "SurveyResults.tsx"
Cohesion: 0.60
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 94 - "Embed.tsx"
Cohesion: 0.67
Nodes (3): Embed(), parseEmbed(), Provider

### Community 95 - "kit.tsx"
Cohesion: 0.67
Nodes (3): Sheet(), Toast, useDialog()

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **365 isolated node(s):** `dirname`, `httpsSite`, `csp`, `securityHeaders`, `nextConfig` (+360 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **10 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `breadcrumbJsonLd`, `relativeUrl`, `surveys/queries.ts`, `session.ts`, `surveys/data.ts`, `holds`, `security.ts`, `counter/actions.ts`, `absolute`, `home/data.ts`, `[locale]/layout.tsx`, `[locale]/page.tsx`, `asMedia`, `DoorLogin.tsx`, `src/constants.ts`, `keys.ts`, `MenuDesk.tsx`, `journal/[slug]/page.tsx`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `getPayloadClient`, `home/data.ts`, `اتاق‌ها (staff rooms, one per door)`, `proxy.ts`, `README.md`, `keys.ts`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `Architecture doc`, `kit.tsx`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `breadcrumbJsonLd`, `surveys/queries.ts`, `persian.ts`, `holds`, `player.ts`, `home/data.ts`, `[locale]/page.tsx`, `absolute`, `VoiceLine.tsx`, `track`, `MenuExperience.tsx`, `VoiceRecorder.tsx`, `src/constants.ts`, `keys.ts`, `MenuDesk.tsx`, `normalizeFa`, `journal/[slug]/page.tsx`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **What connects `dirname`, `httpsSite`, `csp` to the rest of the system?**
  _365 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `getPayloadClient` be split into smaller, more focused modules?**
  _Cohesion score 0.06863417982155114 - nodes in this community are weakly interconnected._
- **Should `session.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08116883116883117 - nodes in this community are weakly interconnected._