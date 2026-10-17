# Graph Report - Abi Cafe  (2026-10-17)

## Corpus Check
- 486 files · ~281,999 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 80 file(s) not represented in the graph (top: .css 68, (none) 7, .example 2)

## Summary
- 3098 nodes · 8653 edges · 149 communities (119 shown, 30 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `89d28798`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- passes.ts
- Gramophone.tsx
- instagramFeed.ts
- WaysTable.tsx
- home/data.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SailNav.tsx
- Stats.tsx
- dependencies
- HallView.tsx
- MusicRoom.tsx
- toFaDigits
- SurveyResults.tsx
- llms.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- کار تیمی (Team workflow guide)
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- PricesRoom.tsx
- Shell.tsx
- useToast
- ItemSheet.tsx
- TodayBoard.tsx
- engine/page.tsx
- Dooz.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- اتاق‌ها (staff rooms, one per door)
- Tapes.tsx
- Notebook.tsx
- keys.ts
- reports/data.ts
- seed.ts
- payload.ts
- trayStore.ts
- [locale]/layout.tsx
- season.ts
- session.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- InstagramShelf.tsx
- requireStaff
- persian.ts
- contracts/package.json
- compilerOptions
- payload
- security.ts
- track
- surveys/data.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- engine/server.ts
- web/package.json
- surveys/queries.ts
- menu/route.ts
- counter/actions.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- reports/page.tsx
- MenuItems.ts
- RecordFlow
- views.tsx
- Voices.ts
- menu/queries.ts
- SignboardRoom.tsx
- faNum
- update.sh
- PhoneCorner.tsx
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- jalali.ts
- next.config.ts
- tags.ts
- Shelves.tsx
- SeasonFeature.tsx
- contracts/src/index.ts
- (payload)/layout.tsx
- setup-password.sh
- tokens/package.json
- payload.config.ts
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- dotenv
- shot.mjs
- notes.ts
- ref_vitest
- MenuHero.tsx
- [locale]/menu/page.tsx
- devDependencies
- EngineRoom.tsx
- Dooz
- qr.ts
- devDependencies
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- Morning daily job (archive board, expire sold-out, roll up stats)
- migrations/index.ts
- migrations/index.ts
- Hall.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- install.sh
- dependencies
- @playwright/test
- RecordFlow.tsx
- ranges.ts
- config.ts
- route.tsx
- SeasonLayer.tsx
- counter/page.tsx
- scripts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- serverErrors.ts
- holds
- install-git-hooks.sh
- AGENTS.md
- loadEngine
- cdn-mode.sh
- engine-setup.sh
- engine/sections.ts
- Three-stamp login sheet (phone, code, name/face)
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 163 edges
2. `next` - 129 edges
3. `toFaDigits()` - 107 edges
4. `react` - 99 edges
5. `actor()` - 63 edges
6. `faNum()` - 59 edges
7. `say()` - 58 edges
8. `payload` - 44 edges
9. `MenuDesk()` - 40 edges
10. `holds()` - 38 edges

## Surprising Connections (you probably didn't know these)
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Nothing fabricated is published`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Communities (149 total, 30 thin omitted)

### Community 0 - "passes.ts"
Cohesion: 0.08
Nodes (33): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+25 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "instagramFeed.ts"
Cohesion: 0.09
Nodes (37): GET(), Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count(), counts() (+29 more)

### Community 3 - "WaysTable.tsx"
Cohesion: 0.15
Nodes (20): FirstAsk(), HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS (+12 more)

### Community 4 - "home/data.ts"
Cohesion: 0.12
Nodes (22): HomeRoom(), daysBetween(), getShelf(), idOf(), Pick, SeasonSheet, Shelf, thumb() (+14 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (36): dynamic, POST(), dynamic, MePage(), metadata, codeHashOf(), CodeResult, CONSENT_VERSION (+28 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (58): getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+50 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (27): ArticlePage(), authorLd(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), MediaLike, formatDate(), ArticleBar() (+19 more)

### Community 8 - "SailNav.tsx"
Cohesion: 0.10
Nodes (25): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+17 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.10
Nodes (32): Invite, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+24 more)

### Community 12 - "MusicRoom.tsx"
Cohesion: 0.07
Nodes (53): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction() (+45 more)

### Community 13 - "toFaDigits"
Cohesion: 0.19
Nodes (20): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, JournalPage() (+12 more)

### Community 14 - "SurveyResults.tsx"
Cohesion: 0.70
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 15 - "llms.ts"
Cohesion: 0.09
Nodes (33): GET(), revalidate, GET(), revalidate, robots(), MenuPage(), everything(), globalChange() (+25 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (32): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+24 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.07
Nodes (36): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, MyCard() (+28 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+7 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (18): GET(), revalidate, generateMetadata(), HomePage(), revalidate, HarborHero(), HERO_ART, SpotlightWall() (+10 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.15
Nodes (26): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+18 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.06
Nodes (51): normalizeFa(), searchKey(), toLatinDigits(), slugify(), FA, faWord(), haystack, latinWord() (+43 more)

### Community 26 - "Shell.tsx"
Cohesion: 0.14
Nodes (28): badgesAction(), BadgeContext, Badges, FrameGate(), useBadges(), KeyChip(), Now, nowInTehran() (+20 more)

### Community 27 - "useToast"
Cohesion: 0.11
Nodes (27): dynamic, MePage(), metadata, LoginResult, PasswordResult, Eye(), JsFlag(), ExitIcon() (+19 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (26): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+18 more)

### Community 29 - "TodayBoard.tsx"
Cohesion: 0.11
Nodes (23): faMoney(), Sheet(), Toast, MoneyInput(), Board, BoardItem, AnnounceSheet(), Entry (+15 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.16
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.14
Nodes (29): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+21 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 36 - "Tapes.tsx"
Cohesion: 0.09
Nodes (41): formatDayMonth(), formatDuration(), len(), Browse(), Finding, RowFace(), START, PhotoView() (+33 more)

### Community 37 - "Notebook.tsx"
Cohesion: 0.20
Nodes (11): dynamic, metadata, SITE, blankQ(), Builder(), dayOf(), Notebook(), setStatus() (+3 more)

### Community 38 - "keys.ts"
Cohesion: 0.13
Nodes (17): SECURE_COOKIES, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL (+9 more)

### Community 39 - "reports/data.ts"
Cohesion: 0.14
Nodes (19): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+11 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "payload.ts"
Cohesion: 0.13
Nodes (30): asMedia(), ORIGIN, relativeUrl(), getStoryBody(), getWritingDesk(), idOf(), Sheet, DeskImage (+22 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.14
Nodes (20): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+12 more)

### Community 43 - "[locale]/layout.tsx"
Cohesion: 0.08
Nodes (38): CounterLayout(), metadata, viewport, dynamic, GET(), displayFa, displayLatin, fontVariables (+30 more)

### Community 44 - "season.ts"
Cohesion: 0.13
Nodes (31): addMonths(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), monthsRange(), toJalali(), fa(), LENGTHS (+23 more)

### Community 45 - "session.ts"
Cohesion: 0.14
Nodes (14): ClosedRoom(), dynamic, metadata, dynamic, LoginPage(), metadata, safeNext(), logoutAction() (+6 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (47): faNum(), Dropdown(), HOURS, Option, QUARTERS, TimePick(), usePhone(), blank() (+39 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.08
Nodes (36): ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay() (+28 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.13
Nodes (15): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+7 more)

### Community 49 - "InstagramShelf.tsx"
Cohesion: 0.22
Nodes (11): tehranDate(), Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play() (+3 more)

### Community 50 - "requireStaff"
Cohesion: 0.09
Nodes (36): dynamic, GamesRoom(), metadata, dynamic, metadata, dynamic, JournalRoom(), metadata (+28 more)

### Community 51 - "persian.ts"
Cohesion: 0.25
Nodes (5): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "payload"
Cohesion: 0.09
Nodes (26): href(), formatSlug(), slugField(), readingMinutes(), JOURNAL_LISTS, revalidateSite(), warmPage(), articleBlocks (+18 more)

### Community 55 - "security.ts"
Cohesion: 0.10
Nodes (48): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+40 more)

### Community 56 - "track"
Cohesion: 0.10
Nodes (29): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), getSource(), optedOut() (+21 more)

### Community 57 - "surveys/data.ts"
Cohesion: 0.18
Nodes (16): SurveysRoom(), DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf() (+8 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "engine/server.ts"
Cohesion: 0.23
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 62 - "surveys/queries.ts"
Cohesion: 0.18
Nodes (14): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+6 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.15
Nodes (18): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+10 more)

### Community 64 - "counter/actions.ts"
Cohesion: 0.11
Nodes (43): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction() (+35 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "reports/page.tsx"
Cohesion: 0.24
Nodes (9): dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT, VITAL (+1 more)

### Community 68 - "MenuItems.ts"
Cohesion: 0.16
Nodes (10): guardFields(), DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), ITEM_STATUS, group (+2 more)

### Community 69 - "RecordFlow"
Cohesion: 0.14
Nodes (12): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+4 more)

### Community 70 - "views.tsx"
Cohesion: 0.19
Nodes (14): Desk, DeskCategory, BadgesView(), clamp(), Drag, FlavorView(), at(), ink() (+6 more)

### Community 71 - "Voices.ts"
Cohesion: 0.15
Nodes (13): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+5 more)

### Community 72 - "menu/queries.ts"
Cohesion: 0.10
Nodes (22): ChoiceGroupVM, Bean(), Cube(), CupDiagram(), ING, TasteMeter(), clamp(), Filter (+14 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "faNum"
Cohesion: 0.11
Nodes (33): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+25 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "jalali.ts"
Cohesion: 0.38
Nodes (12): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+4 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "tags.ts"
Cohesion: 0.13
Nodes (26): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), single() (+18 more)

### Community 83 - "Shelves.tsx"
Cohesion: 0.27
Nodes (8): DeskItem, DeskShelf, fresh(), newOption(), ShelvesView(), pick(), remove(), save()

### Community 84 - "SeasonFeature.tsx"
Cohesion: 0.33
Nodes (12): toFaDigits(), SeasonCard(), useNow(), Card(), SeasonFeature(), SeasonLeft(), SeasonTile(), two() (+4 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (24): token(), until(), wait(), ANALYTICS_EVENTS, QuestionShape, sign(), signGuestToken(), verifyGuestToken() (+16 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "payload.config.ts"
Cohesion: 0.07
Nodes (24): Item, MEALS, AnalyticsEvents, Posts, Authors, JournalCategories, Tags, closed (+16 more)

### Community 91 - "Hall"
Cohesion: 0.23
Nodes (4): clear(), Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.18
Nodes (11): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+3 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 97 - "notes.ts"
Cohesion: 0.09
Nodes (31): dynamic, metadata, TasksPage(), Body(), ForYou(), mark(), markNoteAction(), Kind (+23 more)

### Community 98 - "ref_vitest"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 99 - "MenuHero.tsx"
Cohesion: 0.24
Nodes (6): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote(), react-dom

### Community 100 - "[locale]/menu/page.tsx"
Cohesion: 0.09
Nodes (26): AboutPage(), generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL (+18 more)

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 103 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (21): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+13 more)

### Community 105 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 107 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 110 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 113 - "Hall.ts"
Cohesion: 0.29
Nodes (6): Guest, GuestT, HALL_CHANNEL, HallState, GAMES, @colyseus/schema

### Community 114 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 116 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 117 - "@playwright/test"
Cohesion: 0.09
Nodes (14): pages, OWNED, codes, phone(), tag, adminApi(), BASE, isOn() (+6 more)

### Community 119 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (36): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), LABEL_STEPS (+28 more)

### Community 120 - "ranges.ts"
Cohesion: 0.33
Nodes (3): RANGES, ViewKey, VIEWS

### Community 123 - "config.ts"
Cohesion: 0.22
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 124 - "route.tsx"
Cohesion: 0.20
Nodes (15): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+7 more)

### Community 126 - "counter/page.tsx"
Cohesion: 0.10
Nodes (19): dynamic, art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata (+11 more)

### Community 127 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "holds"
Cohesion: 0.12
Nodes (24): GamePasses, allow(), allowField(), holdsWorking(), isStaff(), nobody(), publishedOrStaff(), staffField() (+16 more)

### Community 133 - "loadEngine"
Cohesion: 0.60
Nodes (5): ensureEngine(), loadEngine(), readStoredModes(), writeMode(), snapshot

### Community 139 - "engine/sections.ts"
Cohesion: 0.17
Nodes (19): manifest(), bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), CounterMode, DEFAULT_MODES (+11 more)

### Community 152 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 964 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **30 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `journal/[slug]/page.tsx` to `passes.ts`, `serverErrors.ts`, `Gramophone.tsx`, `WaysTable.tsx`, `home/data.ts`, `members/server.ts`, `getPayloadClient`, `SailNav.tsx`, `Stats.tsx`, `engine/sections.ts`, `MusicRoom.tsx`, `toFaDigits`, `llms.ts`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `Shell.tsx`, `useToast`, `ItemSheet.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `Tapes.tsx`, `Notebook.tsx`, `trayStore.ts`, `[locale]/layout.tsx`, `session.ts`, `MenuDesk.tsx`, `InstagramShelf.tsx`, `requireStaff`, `payload`, `security.ts`, `track`, `engine/server.ts`, `web/package.json`, `surveys/queries.ts`, `counter/actions.ts`, `reports/page.tsx`, `RecordFlow`, `views.tsx`, `SignboardRoom.tsx`, `faNum`, `PhoneCorner.tsx`, `next.config.ts`, `SeasonFeature.tsx`, `(payload)/layout.tsx`, `SectionGate.tsx`, `notes.ts`, `ref_vitest`, `MenuHero.tsx`, `[locale]/menu/page.tsx`, `EngineRoom.tsx`, `RecordFlow.tsx`, `config.ts`, `route.tsx`, `counter/page.tsx`?**
  _High betweenness centrality (0.240) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `passes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08048780487804878 - nodes in this community are weakly interconnected._
- **Why does `react` connect `trayStore.ts` to `passes.ts`, `Gramophone.tsx`, `WaysTable.tsx`, `home/data.ts`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `Stats.tsx`, `HallView.tsx`, `MusicRoom.tsx`, `SurveyResults.tsx`, `llms.ts`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `Shell.tsx`, `useToast`, `ItemSheet.tsx`, `TodayBoard.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `Tapes.tsx`, `Notebook.tsx`, `payload.ts`, `[locale]/layout.tsx`, `session.ts`, `MenuDesk.tsx`, `Booth.tsx`, `track`, `web/package.json`, `counter/actions.ts`, `RecordFlow`, `views.tsx`, `menu/queries.ts`, `SignboardRoom.tsx`, `faNum`, `PhoneCorner.tsx`, `Insights.tsx`, `Shelves.tsx`, `SeasonFeature.tsx`, `(payload)/layout.tsx`, `notes.ts`, `MenuHero.tsx`, `EngineRoom.tsx`, `RecordFlow.tsx`, `SeasonLayer.tsx`?**
  _High betweenness centrality (0.131) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `passes.ts`, `home/data.ts`, `loadEngine`, `members/server.ts`, `journal/[slug]/page.tsx`, `MusicRoom.tsx`, `toFaDigits`, `llms.ts`, `WritingDesk.tsx`, `[locale]/page.tsx`, `Shell.tsx`, `engine/page.tsx`, `reports/data.ts`, `payload.ts`, `season.ts`, `session.ts`, `requireStaff`, `security.ts`, `surveys/data.ts`, `engine/server.ts`, `surveys/queries.ts`, `counter/actions.ts`, `menu/queries.ts`, `SignboardRoom.tsx`, `faNum`, `notes.ts`, `route.tsx`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._