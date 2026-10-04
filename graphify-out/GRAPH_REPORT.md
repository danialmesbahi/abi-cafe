# Graph Report - Abi Cafe  (2026-10-04)

## Corpus Check
- 258 files · ~126,883 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 1458 nodes · 3567 edges · 86 communities (78 shown, 8 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 83 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a42f8ca3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- getPayloadClient
- keys.ts
- WritingDesk.tsx
- HarborHero.tsx
- dependencies
- scripts
- compilerOptions
- security.ts
- counter/actions.ts
- pwa.ts
- Surveys.ts
- Gramophone.tsx
- relativeUrl
- SectionOrder.tsx
- scripts
- seed.ts
- Shell.tsx
- PricesRoom.tsx
- [locale]/layout.tsx
- کار تیمی (Team workflow guide)
- README.md
- qr.ts
- session.ts
- holds
- migrations/index.ts
- [locale]/page.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- trayStore.ts
- CLAUDE.md (project instructions for Claude)
- journal/blocks.ts
- prices/data.ts
- contracts/package.json
- normalizeFa
- requireStaff
- RichText.tsx
- toFaDigits
- reports/data.ts
- MenuItems.ts
- Design language v2 doc
- access.ts
- payload.config.ts
- VoiceRecorder.tsx
- home/data.ts
- ShopWindow.tsx
- اتاق‌ها (staff rooms, one per door)
- menu/queries.ts
- Posts.ts
- MenuExperience.tsx
- Crate.tsx
- MenuDesk.tsx
- manifest.webmanifest/route.ts
- Insights.tsx
- next.config.ts
- faNum
- tokens/package.json
- import-music.ts
- counter/page.tsx
- today/page.tsx
- Morning daily job (archive board, expire sold-out, roll up stats)
- counter/voices/page.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- [[...segments]]/not-found.tsx
- ModerationPanel.tsx
- Postmark.tsx
- menu/data.ts
- tokens/src/index.ts
- privacy/page.tsx
- a11y.spec.ts
- persian.ts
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

## Communities (86 total, 8 thin omitted)

### Community 0 - "getPayloadClient"
Cohesion: 0.06
Nodes (82): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, blank() (+74 more)

### Community 1 - "keys.ts"
Cohesion: 0.11
Nodes (29): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), dynamic, KeysPage(), metadata, KeyBoard(), label(), NewPersonSheet(), ordered() (+21 more)

### Community 2 - "WritingDesk.tsx"
Cohesion: 0.16
Nodes (13): Desk, BlockView(), dayOf(), domToRuns(), esc(), INSERTS, LAYOUTS, runsToHtml() (+5 more)

### Community 3 - "HarborHero.tsx"
Cohesion: 0.23
Nodes (10): Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key(), MenuKey() (+2 more)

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
Cohesion: 0.05
Nodes (71): deviceOf(), dynamic, POST(), dynamic, POST(), dynamic, GET(), PURPOSES (+63 more)

### Community 8 - "counter/actions.ts"
Cohesion: 0.17
Nodes (19): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+11 more)

### Community 9 - "pwa.ts"
Cohesion: 0.32
Nodes (9): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+1 more)

### Community 10 - "Surveys.ts"
Cohesion: 0.18
Nodes (11): href(), formatSlug(), slugField(), JOURNAL_LISTS, revalidateSite(), MenuCategories, common, options (+3 more)

### Community 11 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (43): ARM, Crate(), Gramophone(), HORN, PLATTER, reduced(), TONE, toPlayable() (+35 more)

### Community 12 - "relativeUrl"
Cohesion: 0.24
Nodes (14): asMedia(), MediaLike, ORIGIN, relativeUrl(), thumb(), toDeskImage(), getCrate(), getLogbook() (+6 more)

### Community 13 - "SectionOrder.tsx"
Cohesion: 0.21
Nodes (11): Window, glide(), HOLDS, label(), SectionOrder(), HomeFlow(), Slotted, HOME_SECTION_LABELS (+3 more)

### Community 14 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 15 - "seed.ts"
Cohesion: 0.14
Nodes (19): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+11 more)

### Community 16 - "Shell.tsx"
Cohesion: 0.23
Nodes (9): dynamic, MePage(), metadata, GLYPH, INK_HEX, KeyArt(), ICON, KEY_BY_NAME (+1 more)

### Community 17 - "PricesRoom.tsx"
Cohesion: 0.24
Nodes (14): faMoney(), MoneyInput(), BulkSheet(), dayOf(), LogSheet(), money(), Prices, pricesOf() (+6 more)

### Community 18 - "[locale]/layout.tsx"
Cohesion: 0.05
Nodes (43): metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin (+35 more)

### Community 19 - "کار تیمی (Team workflow guide)"
Cohesion: 0.24
Nodes (10): graphify usage rules (query first, update after code changes), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), «آبی» design language (blue protagonist), کار تیمی (Team workflow guide), Regenerate, never hand-merge generated files (payload-types.ts, importMap.js, graph.json), graphify setup (uv tool install graphifyy, graphify hook install merge driver), Local setup on a new machine (npm install, docker compose, .env, seed, dev) (+2 more)

### Community 20 - "README.md"
Cohesion: 0.22
Nodes (9): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), S3-compatible object storage for images/audio (access-checked voice file route), Branch workflow (feat/fix/docs <area>-<topic>, PR to main, merge main daily) (+1 more)

### Community 21 - "qr.ts"
Cohesion: 0.15
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 22 - "session.ts"
Cohesion: 0.31
Nodes (9): dynamic, LoginPage(), metadata, safeNext(), logoutAction(), cookieName(), currentSessionId(), getStaff (+1 more)

### Community 23 - "holds"
Cohesion: 0.13
Nodes (18): SECURE_COOKIES, allow(), audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper() (+10 more)

### Community 25 - "[locale]/page.tsx"
Cohesion: 0.23
Nodes (9): HomePage(), revalidate, HomePicks(), SeasonPick, EMBLEM_ART, SpotlightWall(), getHomePage, getSiteSettings (+1 more)

### Community 26 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys) (+9 more)

### Community 27 - "trayStore.ts"
Cohesion: 0.22
Nodes (15): formatPrice(), ItemSheet(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+7 more)

### Community 28 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.20
Nodes (15): CLAUDE.md (project instructions for Claude), Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), i18n / RTL (Persian default locale, clean URLs, logical properties), Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables (+7 more)

### Community 29 - "journal/blocks.ts"
Cohesion: 0.24
Nodes (12): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+4 more)

### Community 30 - "prices/data.ts"
Cohesion: 0.21
Nodes (10): dynamic, metadata, PricesPage(), getPriceBook(), PriceBook, PriceLine, PriceLog, PriceSection (+2 more)

### Community 31 - "contracts/package.json"
Cohesion: 0.12
Nodes (15): dependencies, zod, description, devDependencies, vitest, exports, ./constants, vitest (+7 more)

### Community 32 - "normalizeFa"
Cohesion: 0.33
Nodes (7): normalizeFa(), toLatinDigits(), slugify(), Picker(), MenuDesk(), moveCat(), moveItem()

### Community 33 - "requireStaff"
Cohesion: 0.10
Nodes (27): dynamic, HomeRoom(), metadata, dynamic, JournalRoom(), metadata, dynamic, MenuRoom() (+19 more)

### Community 34 - "RichText.tsx"
Cohesion: 0.22
Nodes (8): Embed(), parseEmbed(), Provider, BlockNode, FigureFields, GalleryFields, QAFields, RichText()

### Community 35 - "toFaDigits"
Cohesion: 0.33
Nodes (10): toFaDigits(), Card(), SeasonFeature(), SeasonLeft(), two(), useNow(), timeLeft(), DAY_FA (+2 more)

### Community 36 - "reports/data.ts"
Cohesion: 0.26
Nodes (10): Drizzle, Logbook, Row, dayLabel(), DEVICE, fa(), faD(), Logbook() (+2 more)

### Community 37 - "MenuItems.ts"
Cohesion: 0.20
Nodes (8): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), DIET_TAGS, INGREDIENTS, ITEM_STATUS

### Community 38 - "Design language v2 doc"
Cohesion: 0.24
Nodes (10): Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Gramophone (record crate, persistent mini player), Illustration, not photography (one house style), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+2 more)

### Community 39 - "access.ts"
Cohesion: 0.19
Nodes (12): guardFields(), AnalyticsEvents, allowField(), isStaff(), nobody(), publishedOrStaff(), staffField(), userOf() (+4 more)

### Community 40 - "payload.config.ts"
Cohesion: 0.11
Nodes (13): Args, Args, Authors, group, JournalCategories, Tags, MEDIA_KEYS, notifyVoiceTask (+5 more)

### Community 41 - "VoiceRecorder.tsx"
Cohesion: 0.05
Nodes (60): metadata, formatDayMonth(), formatDuration(), flush(), getSource(), optedOut(), queue, sessionId() (+52 more)

### Community 42 - "home/data.ts"
Cohesion: 0.08
Nodes (49): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+41 more)

### Community 43 - "ShopWindow.tsx"
Cohesion: 0.33
Nodes (7): Pick, Shelf, ShopWindow(), Sheet(), Toast, useDialog(), useToast()

### Community 44 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.14
Nodes (14): Never invent café facts (prices, address, hours), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), Nothing fabricated is published, QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger) (+6 more)

### Community 45 - "menu/queries.ts"
Cohesion: 0.42
Nodes (8): ItemCard(), DietTag, Emblem, Ingredient, Ink, MenuCategoryVM, MenuItemVM, SeasonVM

### Community 46 - "Posts.ts"
Cohesion: 0.16
Nodes (11): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit, Posts (+3 more)

### Community 47 - "MenuExperience.tsx"
Cohesion: 0.19
Nodes (13): searchKey(), clamp(), Filter, FlavorMap(), toPos(), Daypart, daypartNow(), FlavorMap (+5 more)

### Community 48 - "Crate.tsx"
Cohesion: 0.31
Nodes (7): AddSheet(), Crate(), move(), toneOf(), TONES, Turntable(), useDeck()

### Community 49 - "MenuDesk.tsx"
Cohesion: 0.09
Nodes (21): Desk, DeskCategory, DeskItem, blank(), ING, INK_HEX, LayerDesigner(), Slider() (+13 more)

### Community 51 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 52 - "next.config.ts"
Cohesion: 0.33
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 53 - "faNum"
Cohesion: 0.21
Nodes (12): faNum(), Board, BoardItem, AnnounceSheet(), IDEAS, Live, NoteSheet(), PinSheet() (+4 more)

### Community 54 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 55 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 56 - "counter/page.tsx"
Cohesion: 0.25
Nodes (10): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+2 more)

### Community 58 - "today/page.tsx"
Cohesion: 0.50
Nodes (4): dynamic, metadata, TodayRoom(), tehranDayLine()

### Community 59 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 60 - "counter/voices/page.tsx"
Cohesion: 0.50
Nodes (4): dynamic, metadata, VoicesRoom(), getBooth()

### Community 63 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 67 - "menu/data.ts"
Cohesion: 0.38
Nodes (7): getStoryBody(), getWritingDesk(), idOf(), Sheet, DeskImage, CrateRecord, Staff

### Community 68 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 87 - "persian.ts"
Cohesion: 0.05
Nodes (68): GET(), revalidate, robots(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+60 more)

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **373 isolated node(s):** `dirname`, `httpsSite`, `csp`, `securityHeaders`, `nextConfig` (+368 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **8 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `keys.ts`, `requireStaff`, `menu/data.ts`, `reports/data.ts`, `security.ts`, `counter/actions.ts`, `VoiceRecorder.tsx`, `home/data.ts`, `relativeUrl`, `menu/queries.ts`, `session.ts`, `persian.ts`, `[locale]/page.tsx`, `counter/voices/page.tsx`, `prices/data.ts`?**
  _High betweenness centrality (0.100) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `getPayloadClient`, `keys.ts`, `Design language v2 doc`, `home/data.ts`, `ShopWindow.tsx`, `اتاق‌ها (staff rooms, one per door)`, `[locale]/layout.tsx`, `کار تیمی (Team workflow guide)`, `README.md`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `normalizeFa`, `keys.ts`, `security.ts`, `VoiceRecorder.tsx`, `home/data.ts`, `Gramophone.tsx`, `MenuExperience.tsx`, `MenuDesk.tsx`, `persian.ts`, `trayStore.ts`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **What connects `dirname`, `httpsSite`, `csp` to the rest of the system?**
  _373 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `getPayloadClient` be split into smaller, more focused modules?**
  _Cohesion score 0.06395960446034084 - nodes in this community are weakly interconnected._
- **Should `keys.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11260504201680673 - nodes in this community are weakly interconnected._