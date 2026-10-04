# Graph Report - Abi Cafe  (2026-10-04)

## Corpus Check
- 251 files · ~123,054 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1433 nodes · 3527 edges · 97 communities (88 shown, 9 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 83 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3ab1dab6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- getPayloadClient
- keys.ts
- WritingDesk.tsx
- holds
- dependencies
- scripts
- compilerOptions
- security.ts
- counter/actions.ts
- player.ts
- Surveys.ts
- HarborHero.tsx
- Logbook.tsx
- SectionOrder.tsx
- scripts
- seed.ts
- journal/[slug]/page.tsx
- PricesRoom.tsx
- toFaDigits
- Design language v2 doc
- README.md
- qr.ts
- VoiceRecorder.tsx
- menu/queries.ts
- migrations/index.ts
- faNum
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- MenuDesk.tsx
- CLAUDE.md (project instructions for Claude)
- [locale]/layout.tsx
- [locale]/page.tsx
- contracts/package.json
- persian.ts
- requireStaff
- src/constants.ts
- surveys/queries.ts
- Gramophone.tsx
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
- SurveyRunner.tsx
- [[...segments]]/not-found.tsx
- menu/constants.ts
- MenuExperience.tsx
- Insights.tsx
- next.config.ts
- kit.tsx
- tokens/package.json
- import-music.ts
- Shell.tsx
- today/data.ts
- (payload)/layout.tsx
- Morning daily job (archive board, expire sold-out, roll up stats)
- Booth.tsx
- Users.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- surveys-and-seo.test.ts
- ModerationPanel.tsx
- Postmark.tsx
- session.ts
- tokens/src/index.ts
- privacy/page.tsx
- a11y.spec.ts
- fonts.ts
- [[...segments]]/page.tsx
- proxy.ts
- SailNav.tsx
- normalizeFa
- VoiceLine.tsx
- shot.mjs
- ShopWindow.tsx
- کار تیمی (Team workflow guide)
- persianText.ts
- counter/menu/page.tsx
- Never invent café facts (prices, address, hours)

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
10. `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)` - 24 edges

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

## Communities (97 total, 9 thin omitted)

### Community 0 - "getPayloadClient"
Cohesion: 0.06
Nodes (90): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, getStoryBody() (+82 more)

### Community 1 - "keys.ts"
Cohesion: 0.18
Nodes (16): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), dynamic, KeysPage(), metadata, guardFields(), PersonVM, Door, allowField() (+8 more)

### Community 2 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (27): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+19 more)

### Community 3 - "holds"
Cohesion: 0.26
Nodes (9): dynamic, MePage(), metadata, dynamic, metadata, VoicesRoom(), Shell(), getBooth() (+1 more)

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
Nodes (38): deviceOf(), dynamic, POST(), dynamic, POST(), dynamic, GET(), PURPOSES (+30 more)

### Community 8 - "counter/actions.ts"
Cohesion: 0.09
Nodes (40): dynamic, LoginPage(), metadata, safeNext(), forgetRate(), ActionResult, audit(), changePasswordAction() (+32 more)

### Community 9 - "player.ts"
Cohesion: 0.13
Nodes (24): Gramophone(), toPlayable(), wait(), AudioKind, el(), elapsed(), getAnalyser(), initial (+16 more)

### Community 10 - "Surveys.ts"
Cohesion: 0.16
Nodes (11): href(), JOURNAL_LISTS, revalidateSite(), group, HomePage, SiteSettings, common, options (+3 more)

### Community 11 - "HarborHero.tsx"
Cohesion: 0.23
Nodes (10): Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key(), MenuKey() (+2 more)

### Community 12 - "Logbook.tsx"
Cohesion: 0.43
Nodes (7): dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), weekday()

### Community 13 - "SectionOrder.tsx"
Cohesion: 0.33
Nodes (7): glide(), HOLDS, label(), SectionOrder(), HOME_SECTION_LABELS, HOME_SECTIONS, homeOrder()

### Community 14 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 15 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+5 more)

### Community 16 - "journal/[slug]/page.tsx"
Cohesion: 0.07
Nodes (52): GET(), revalidate, robots(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+44 more)

### Community 17 - "PricesRoom.tsx"
Cohesion: 0.18
Nodes (17): faMoney(), MoneyInput(), PriceBook, PriceLine, PriceLog, BulkSheet(), dayOf(), LogSheet() (+9 more)

### Community 18 - "toFaDigits"
Cohesion: 0.44
Nodes (9): toFaDigits(), Card(), SeasonFeature(), SeasonLeft(), SeasonPick, two(), useNow(), SeasonVM (+1 more)

### Community 19 - "Design language v2 doc"
Cohesion: 0.28
Nodes (9): Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Illustration, not photography (one house style), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns, Persian typography (Lalezar display, Vazirmatn UI, no letter-spacing, Persian digits, «،»/«•» separators) (+1 more)

### Community 20 - "README.md"
Cohesion: 0.22
Nodes (9): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), S3-compatible object storage for images/audio (access-checked voice file route), Branch workflow (feat/fix/docs <area>-<topic>, PR to main, merge main daily) (+1 more)

### Community 21 - "qr.ts"
Cohesion: 0.15
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 22 - "VoiceRecorder.tsx"
Cohesion: 0.22
Nodes (12): metadata, analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress() (+4 more)

### Community 23 - "menu/queries.ts"
Cohesion: 0.21
Nodes (15): asMedia(), MediaLike, ORIGIN, relativeUrl(), getPriceBook(), PriceSection, PriceVariant, Drizzle (+7 more)

### Community 25 - "faNum"
Cohesion: 0.21
Nodes (12): faNum(), Board, BoardItem, AnnounceSheet(), IDEAS, Live, NoteSheet(), PinSheet() (+4 more)

### Community 26 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys) (+9 more)

### Community 27 - "MenuDesk.tsx"
Cohesion: 0.10
Nodes (18): Desk, DeskCategory, DeskItem, blank(), ING, INK_HEX, ItemEditor(), remove() (+10 more)

### Community 28 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.20
Nodes (15): CLAUDE.md (project instructions for Claude), Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), i18n / RTL (Persian default locale, clean URLs, logical properties), Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables (+7 more)

### Community 29 - "[locale]/layout.tsx"
Cohesion: 0.19
Nodes (10): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), HeaderShell(), SiteHeader() (+2 more)

### Community 30 - "[locale]/page.tsx"
Cohesion: 0.24
Nodes (8): HomePage(), revalidate, DAY_FA, OpeningHours(), SpotlightWall(), getHomePage, getSiteSettings, getPublicVoices()

### Community 31 - "contracts/package.json"
Cohesion: 0.12
Nodes (15): dependencies, zod, description, devDependencies, vitest, exports, ./constants, vitest (+7 more)

### Community 32 - "persian.ts"
Cohesion: 0.25
Nodes (5): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday

### Community 33 - "requireStaff"
Cohesion: 0.12
Nodes (19): dynamic, HomeRoom(), metadata, dynamic, metadata, PricesPage(), dynamic, metadata (+11 more)

### Community 34 - "src/constants.ts"
Cohesion: 0.18
Nodes (14): answersOf(), csvCell(), QuestionResult, ResponseRow, responsesToCsv(), AnalyticsEventInput, AnalyticsEventName, AnswerValue (+6 more)

### Community 35 - "surveys/queries.ts"
Cohesion: 0.19
Nodes (14): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+6 more)

### Community 36 - "Gramophone.tsx"
Cohesion: 0.15
Nodes (18): ARM, Crate(), HORN, PLATTER, reduced(), TONE, WAVE, Bars() (+10 more)

### Community 37 - "SurveyResults.tsx"
Cohesion: 0.60
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 38 - "MenuItems.ts"
Cohesion: 0.22
Nodes (7): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), DIET_TAGS, ITEM_STATUS

### Community 39 - "access.ts"
Cohesion: 0.18
Nodes (12): allow(), isStaff(), MEDIA_KEYS, nobody(), publishedOrStaff(), staffField(), userOf(), AuditOptions (+4 more)

### Community 40 - "payload.config.ts"
Cohesion: 0.17
Nodes (13): AnalyticsEvents, Authors, group, JournalCategories, Tags, AuditLog, notifyVoiceTask, purgeAnalyticsTask (+5 more)

### Community 41 - "Voices.ts"
Cohesion: 0.19
Nodes (14): audit, privateField(), Voices, VoiceRoom(), MOOD_INK, MOOD_LABELS, PUBLIC_STATUSES, THEME_LABELS (+6 more)

### Community 42 - "home/data.ts"
Cohesion: 0.08
Nodes (50): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+42 more)

### Community 43 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 44 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 45 - "trayStore.ts"
Cohesion: 0.26
Nodes (13): Tray(), addToTray(), clearTray(), empty, lines, listeners, load(), save() (+5 more)

### Community 46 - "Posts.ts"
Cohesion: 0.16
Nodes (13): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+5 more)

### Community 47 - "SurveyRunner.tsx"
Cohesion: 0.23
Nodes (12): AnalyticsTracker(), flush(), getSource(), optedOut(), queue, sessionId(), setSource(), track() (+4 more)

### Community 49 - "menu/constants.ts"
Cohesion: 0.13
Nodes (20): formatPrice(), CupDiagram(), ING, Steam(), TasteMeter(), HomePicks(), ItemCard(), ItemSheet() (+12 more)

### Community 50 - "MenuExperience.tsx"
Cohesion: 0.19
Nodes (13): searchKey(), clamp(), Filter, FlavorMap(), toPos(), Daypart, daypartNow(), FlavorMap (+5 more)

### Community 51 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 52 - "next.config.ts"
Cohesion: 0.33
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 53 - "kit.tsx"
Cohesion: 0.67
Nodes (3): Sheet(), Toast, useDialog()

### Community 54 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 55 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 56 - "Shell.tsx"
Cohesion: 0.15
Nodes (18): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+10 more)

### Community 57 - "today/data.ts"
Cohesion: 0.36
Nodes (6): dynamic, metadata, TodayRoom(), tehranDayLine(), BoardCategory, getBoard()

### Community 59 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 60 - "Booth.tsx"
Cohesion: 0.16
Nodes (14): Booth(), decide(), saveWords(), EraseButton(), MOOD_HEX, Pile, pileOf(), Slip() (+6 more)

### Community 61 - "Users.ts"
Cohesion: 0.20
Nodes (11): SECURE_COOKIES, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL (+3 more)

### Community 63 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 64 - "surveys-and-seo.test.ts"
Cohesion: 0.18
Nodes (10): Embed(), parseEmbed(), Provider, BlockNode, FigureFields, GalleryFields, QAFields, RichText() (+2 more)

### Community 67 - "session.ts"
Cohesion: 0.21
Nodes (14): dynamic, JournalRoom(), metadata, dynamic, metadata, MusicRoom(), getWritingDesk(), idOf() (+6 more)

### Community 68 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 84 - "fonts.ts"
Cohesion: 0.18
Nodes (9): metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin (+1 more)

### Community 86 - "proxy.ts"
Cohesion: 0.23
Nodes (10): defaultLocale, Locale, localeMeta, locales, config, holdsKeeperKey(), proxy(), tokenClaims() (+2 more)

### Community 87 - "SailNav.tsx"
Cohesion: 0.24
Nodes (8): useSitePath(), MiniPlayer(), NAV, NavKey, SailNav(), SiteFooter(), Lenj(), Logo()

### Community 88 - "normalizeFa"
Cohesion: 0.29
Nodes (8): formatSlug(), slugField(), normalizeFa(), toLatinDigits(), slugify(), MenuCategories, EMBLEMS, INKS

### Community 89 - "VoiceLine.tsx"
Cohesion: 0.27
Nodes (6): formatDayMonth(), formatDuration(), seekVoice, toggleVoice(), VoiceLine(), Waveform()

### Community 91 - "ShopWindow.tsx"
Cohesion: 0.24
Nodes (9): Pick, Shelf, Window, Picker(), ShopWindow(), useToast(), HomeFlow(), Slotted (+1 more)

### Community 92 - "کار تیمی (Team workflow guide)"
Cohesion: 0.28
Nodes (9): graphify usage rules (query first, update after code changes), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), «آبی» design language (blue protagonist), کار تیمی (Team workflow guide), Regenerate, never hand-merge generated files (payload-types.ts, importMap.js, graph.json), graphify setup (uv tool install graphifyy, graphify hook install merge driver), Local setup on a new machine (npm install, docker compose, .env, seed, dev) (+1 more)

### Community 93 - "persianText.ts"
Cohesion: 0.52
Nodes (6): cleanFa(), clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 94 - "counter/menu/page.tsx"
Cohesion: 0.50
Nodes (4): dynamic, MenuRoom(), metadata, getDesk()

### Community 95 - "Never invent café facts (prices, address, hours)"
Cohesion: 0.50
Nodes (4): Never invent café facts (prices, address, hours), SiteSettings hoursExceptions (closures, special hours), Nothing fabricated is published, سر در (café settings room: hours on brass plate, address, map)

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **367 isolated node(s):** `dirname`, `httpsSite`, `csp`, `securityHeaders`, `nextConfig` (+362 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **9 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `keys.ts`, `requireStaff`, `surveys/queries.ts`, `session.ts`, `holds`, `security.ts`, `counter/actions.ts`, `Voices.ts`, `home/data.ts`, `journal/[slug]/page.tsx`, `[locale]/page.tsx`, `menu/queries.ts`, `Shell.tsx`, `today/data.ts`, `counter/menu/page.tsx`?**
  _High betweenness centrality (0.132) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `persian.ts`, `keys.ts`, `surveys/queries.ts`, `Gramophone.tsx`, `player.ts`, `home/data.ts`, `Voices.ts`, `trayStore.ts`, `SurveyRunner.tsx`, `journal/[slug]/page.tsx`, `menu/constants.ts`, `MenuExperience.tsx`, `VoiceRecorder.tsx`, `Shell.tsx`, `VoiceLine.tsx`, `normalizeFa`, `[locale]/page.tsx`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `getPayloadClient`, `keys.ts`, `home/data.ts`, `Design language v2 doc`, `README.md`, `kit.tsx`, `proxy.ts`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `کار تیمی (Team workflow guide)`, `Never invent café facts (prices, address, hours)`?**
  _High betweenness centrality (0.034) - this node is a cross-community bridge._
- **What connects `dirname`, `httpsSite`, `csp` to the rest of the system?**
  _367 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `getPayloadClient` be split into smaller, more focused modules?**
  _Cohesion score 0.05604670558798999 - nodes in this community are weakly interconnected._
- **Should `WritingDesk.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10967741935483871 - nodes in this community are weakly interconnected._