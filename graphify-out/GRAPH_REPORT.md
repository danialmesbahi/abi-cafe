# Graph Report - Abi Cafe  (2026-10-17)

## Corpus Check
- 485 files · ~280,234 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 80 file(s) not represented in the graph (top: .css 68, (none) 7, .example 2)

## Summary
- 3079 nodes · 8610 edges · 155 communities (124 shown, 31 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d0cc56e7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- passes.ts
- Gramophone.tsx
- instagramFeed.ts
- WaysTable.tsx
- RecordFlow.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SailNav.tsx
- Stats.tsx
- dependencies
- HallView.tsx
- MusicRoom.tsx
- toFaDigits
- counter/me/page.tsx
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
- holds
- seed.ts
- relativeUrl
- trayStore.ts
- counter/layout.tsx
- season.ts
- closed/page.tsx
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- InstagramShelf.tsx
- requireStaff
- tehranDate
- contracts/package.json
- compilerOptions
- Posts.ts
- security.ts
- track
- SailNav.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- engine/server.ts
- web/package.json
- SurveyRunner.tsx
- menu/route.ts
- counter/actions.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- matchScore
- voices/data.ts
- RecordFlow
- views.tsx
- src/constants.ts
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
- pwa.ts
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
- VoiceRecorder.tsx
- gameToken.ts
- [locale]/layout.tsx
- route.tsx
- SeasonLayer.tsx
- instagram.ts
- scripts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- serverErrors.ts
- access.ts
- install-git-hooks.sh
- AGENTS.md
- ref_vitest
- cdn-mode.sh
- engine-setup.sh
- engine.test.ts
- season.spec.ts
- boot.ts
- prices/data.ts
- counter-music.spec.ts
- LiveRefresh.tsx
- Never invent café facts (prices, address, hours)
- Three-stamp login sheet (phone, code, name/face)
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 163 edges
2. `next` - 127 edges
3. `toFaDigits()` - 110 edges
4. `react` - 98 edges
5. `actor()` - 63 edges
6. `say()` - 58 edges
7. `faNum()` - 56 edges
8. `payload` - 44 edges
9. `MenuDesk()` - 40 edges
10. `holds()` - 38 edges

## Surprising Connections (you probably didn't know these)
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Communities (155 total, 31 thin omitted)

### Community 0 - "passes.ts"
Cohesion: 0.12
Nodes (24): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+16 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (50): formatDuration(), len(), ARM, breathes(), Crate, Gramophone(), HORN, Key() (+42 more)

### Community 2 - "instagramFeed.ts"
Cohesion: 0.12
Nodes (28): GET(), Init, kept, outboundFetch(), proxyAgent(), ApiMedia, currentToken(), feedFile() (+20 more)

### Community 3 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 4 - "RecordFlow.tsx"
Cohesion: 0.11
Nodes (24): LABEL_STEPS, Photo, STEPS, THEME_ORDER, MAX_MS, MOOD_LABELS, MOOD_ORDER, MOOD_TAPE (+16 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (34): dynamic, POST(), dynamic, MePage(), metadata, codeHashOf(), CodeResult, CONSENT_VERSION (+26 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (55): generateStaticParams(), getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+47 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.08
Nodes (39): ArticlePage(), authorLd(), generateMetadata(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN (+31 more)

### Community 8 - "SailNav.tsx"
Cohesion: 0.08
Nodes (30): AboutPage(), metadata, revalidate, SurveysPage(), ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt (+22 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.05
Nodes (70): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+62 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.07
Nodes (43): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+35 more)

### Community 12 - "MusicRoom.tsx"
Cohesion: 0.09
Nodes (38): setLiveAction(), Cover(), Deck(), Dots(), Incoming, inView(), measure(), moveTo() (+30 more)

### Community 13 - "toFaDigits"
Cohesion: 0.17
Nodes (22): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, JournalPage() (+14 more)

### Community 14 - "counter/me/page.tsx"
Cohesion: 0.17
Nodes (19): dynamic, MePage(), metadata, logoutAction(), photoIdOf(), removePhotoAction(), say(), setNameAction() (+11 more)

### Community 15 - "llms.ts"
Cohesion: 0.13
Nodes (22): GET(), revalidate, GET(), revalidate, robots(), MenuPage(), everything(), globalChange() (+14 more)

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
Cohesion: 0.06
Nodes (41): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, MyCard() (+33 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (20): generateMetadata(), HomePage(), revalidate, SeasonFeature(), getRecords(), HarborHero(), HERO_ART, HomeFlow() (+12 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.15
Nodes (27): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+19 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.14
Nodes (27): isMissing(), parseThousands(), Prices, roundTo(), showThousands(), Bulk, dayOf(), Extras (+19 more)

### Community 26 - "Shell.tsx"
Cohesion: 0.11
Nodes (31): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+23 more)

### Community 27 - "useToast"
Cohesion: 0.15
Nodes (17): dynamic, LoginPage(), metadata, safeNext(), changePasswordAction(), Eye(), JsFlag(), LockIcon() (+9 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (27): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+19 more)

### Community 29 - "TodayBoard.tsx"
Cohesion: 0.09
Nodes (36): Window, glide(), HOLDS, label(), SectionOrder(), Picker(), ShopWindow(), faMoney() (+28 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.16
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.13
Nodes (30): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+22 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (12): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+4 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 36 - "Tapes.tsx"
Cohesion: 0.11
Nodes (32): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, Stage() (+24 more)

### Community 37 - "Notebook.tsx"
Cohesion: 0.19
Nodes (15): deleteSurveyAction(), saveSurveyAction(), setSurveyStatusAction(), SurveyWords, toBlocks(), TYPES, blankQ(), Builder() (+7 more)

### Community 38 - "keys.ts"
Cohesion: 0.12
Nodes (26): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), guardFields(), Door, doorsFor(), fa(), rank(), Room, ROOMS (+18 more)

### Community 39 - "holds"
Cohesion: 0.15
Nodes (17): SECURE_COOKIES, isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+9 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "relativeUrl"
Cohesion: 0.14
Nodes (21): relativeUrl(), Desk, getStoryBody(), getWritingDesk(), idOf(), Sheet, Desk, DeskCategory (+13 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.15
Nodes (20): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+12 more)

### Community 43 - "counter/layout.tsx"
Cohesion: 0.09
Nodes (25): CounterLayout(), metadata, viewport, dynamic, displayFa, displayLatin, fontVariables, serifFa (+17 more)

### Community 44 - "season.ts"
Cohesion: 0.16
Nodes (25): daysBetween(), jalaliDayMonth(), jalaliMonthLength(), toJalali(), getShelf(), idOf(), Pick, SeasonSheet (+17 more)

### Community 45 - "closed/page.tsx"
Cohesion: 0.29
Nodes (5): ClosedRoom(), dynamic, metadata, KEY_BY_NAME, KEY_NAMES

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (39): Dropdown(), Option, usePhone(), blank(), Filters, GAPS, Has(), HasIcon (+31 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.10
Nodes (30): ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay() (+22 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.11
Nodes (16): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+8 more)

### Community 49 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 50 - "requireStaff"
Cohesion: 0.06
Nodes (54): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+46 more)

### Community 51 - "tehranDate"
Cohesion: 0.16
Nodes (16): tehranDate(), Board, BoardCategory, BoardItem, BoardShelf, getBoard(), offSeason(), dayFor() (+8 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Posts.ts"
Cohesion: 0.16
Nodes (12): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+4 more)

### Community 55 - "security.ts"
Cohesion: 0.10
Nodes (45): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), DELETE() (+37 more)

### Community 56 - "track"
Cohesion: 0.14
Nodes (18): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), getSource(), optedOut() (+10 more)

### Community 57 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (16): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "engine/server.ts"
Cohesion: 0.31
Nodes (14): currentSessionId(), device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER() (+6 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "SurveyRunner.tsx"
Cohesion: 0.13
Nodes (23): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), FirstAsk(), Answers, Final(), Question() (+15 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "counter/actions.ts"
Cohesion: 0.13
Nodes (31): forgetRate(), ActionResult, audit(), createPersonAction(), keeper(), loginAction(), LoginResult, normUsername() (+23 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 68 - "voices/data.ts"
Cohesion: 0.17
Nodes (10): BoothVoice, NO_STATS, tehranDay, VoiceStats, VoiceStatus, Findable, hays, Shelf (+2 more)

### Community 69 - "RecordFlow"
Cohesion: 0.21
Nodes (13): metadata, RecordPage(), RecordFlow(), shrinkPhoto(), Stage, audio(), beep(), clack() (+5 more)

### Community 70 - "views.tsx"
Cohesion: 0.18
Nodes (16): JALALI_MONTHS, TimePick(), BadgesView(), clamp(), Drag, FlavorView(), at(), Hours() (+8 more)

### Community 71 - "src/constants.ts"
Cohesion: 0.08
Nodes (24): auditHooks(), AuditLog, AuditOptions, group, hidden(), MemberCodes, memberCollections, MemberPhotos (+16 more)

### Community 72 - "menu/queries.ts"
Cohesion: 0.09
Nodes (24): ChoiceGroupVM, Bean(), Cube(), CupDiagram(), ING, TasteMeter(), clamp(), Filter (+16 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "faNum"
Cohesion: 0.11
Nodes (34): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+26 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "PhoneCorner.tsx"
Cohesion: 0.09
Nodes (28): Cassette(), BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE (+20 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.15
Nodes (8): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, MEMBERS_ENABLED feature flag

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

### Community 83 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 84 - "SeasonFeature.tsx"
Cohesion: 0.23
Nodes (11): Card(), seasonCardClass, SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two(), useDepth() (+3 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (18): deviceOf(), dynamic, POST(), QuestionShape, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput (+10 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "payload.config.ts"
Cohesion: 0.08
Nodes (28): Item, MEALS, formatSlug(), slugField(), Authors, group, JournalCategories, Tags (+20 more)

### Community 91 - "Hall"
Cohesion: 0.23
Nodes (4): clear(), Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 97 - "notes.ts"
Cohesion: 0.12
Nodes (25): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+17 more)

### Community 98 - "ref_vitest"
Cohesion: 0.26
Nodes (11): sectionOfPath(), guestModeNow(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL (+3 more)

### Community 99 - "MenuHero.tsx"
Cohesion: 0.28
Nodes (5): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote()

### Community 100 - "[locale]/menu/page.tsx"
Cohesion: 0.14
Nodes (17): generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL, revalidate, metadata (+9 more)

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 103 - "EngineRoom.tsx"
Cohesion: 0.11
Nodes (28): manifest(), lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT (+20 more)

### Community 105 - "qr.ts"
Cohesion: 0.12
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
Cohesion: 0.33
Nodes (5): Guest, GuestT, HALL_CHANNEL, HallState, @colyseus/schema

### Community 114 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 116 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 117 - "@playwright/test"
Cohesion: 0.10
Nodes (12): pages, OWNED, codes, tag, adminApi(), BASE, isOn(), KEEPER (+4 more)

### Community 119 - "VoiceRecorder.tsx"
Cohesion: 0.21
Nodes (17): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+9 more)

### Community 120 - "gameToken.ts"
Cohesion: 0.24
Nodes (8): token(), until(), wait(), sign(), signGuestToken(), verifyGuestToken(), guestNameSchema, passClaimSchema

### Community 123 - "[locale]/layout.tsx"
Cohesion: 0.12
Nodes (21): generateMetadata(), SiteLayout(), viewport, defaultLocale, isLocale(), Locale, localeMeta, locales (+13 more)

### Community 124 - "route.tsx"
Cohesion: 0.21
Nodes (14): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+6 more)

### Community 125 - "SeasonLayer.tsx"
Cohesion: 0.33
Nodes (3): SeasonMini(), SeasonPiece, SEASON_LAYERS

### Community 126 - "instagram.ts"
Cohesion: 0.29
Nodes (10): GET(), revalidate, cleanHandle(), count(), counts(), decode(), getInstagramAvatar(), getInstagramProfile() (+2 more)

### Community 127 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "access.ts"
Cohesion: 0.16
Nodes (14): AnalyticsEvents, GamePasses, allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField() (+6 more)

### Community 133 - "ref_vitest"
Cohesion: 0.22
Nodes (7): normalizeFa(), toLatinDigits(), slugify(), getMenu, fakeReq(), revalidateSite, runAfterChange()

### Community 137 - "engine.test.ts"
Cohesion: 0.22
Nodes (8): closed, EngineLog, EngineRoom, DEFAULT_MODES, base32(), totpAt(), RFC-6238, RFC-6238

### Community 138 - "season.spec.ts"
Cohesion: 0.27
Nodes (9): addMonths(), monthsRange(), MONTH_THEMES, lastYear, MORE, now, OFF, setSeason() (+1 more)

### Community 139 - "boot.ts"
Cohesion: 0.32
Nodes (11): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), ensureEngine(), loadEngine(), readStoredModes() (+3 more)

### Community 140 - "prices/data.ts"
Cohesion: 0.25
Nodes (8): getPriceBook(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isSoldOut()

### Community 144 - "LiveRefresh.tsx"
Cohesion: 0.50
Nodes (4): firstAnswer, heard(), LIVE_EVENT, LiveRefresh()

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 957 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **31 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `requireStaff` to `passes.ts`, `serverErrors.ts`, `Gramophone.tsx`, `WaysTable.tsx`, `RecordFlow.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `Stats.tsx`, `MusicRoom.tsx`, `toFaDigits`, `counter/me/page.tsx`, `llms.ts`, `LiveRefresh.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `Shell.tsx`, `useToast`, `ItemSheet.tsx`, `TodayBoard.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `Tapes.tsx`, `Notebook.tsx`, `trayStore.ts`, `counter/layout.tsx`, `closed/page.tsx`, `MenuDesk.tsx`, `InstagramShelf.tsx`, `security.ts`, `track`, `SailNav.tsx`, `engine/server.ts`, `web/package.json`, `SurveyRunner.tsx`, `menu/route.ts`, `counter/actions.ts`, `RecordFlow`, `views.tsx`, `SignboardRoom.tsx`, `faNum`, `PhoneCorner.tsx`, `next.config.ts`, `SeasonFeature.tsx`, `(payload)/layout.tsx`, `SectionGate.tsx`, `notes.ts`, `ref_vitest`, `MenuHero.tsx`, `[locale]/menu/page.tsx`, `EngineRoom.tsx`, `VoiceRecorder.tsx`, `[locale]/layout.tsx`, `route.tsx`?**
  _High betweenness centrality (0.244) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `passes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11576354679802955 - nodes in this community are weakly interconnected._
- **Why does `react` connect `trayStore.ts` to `Gramophone.tsx`, `WaysTable.tsx`, `RecordFlow.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `Stats.tsx`, `HallView.tsx`, `MusicRoom.tsx`, `counter/me/page.tsx`, `LiveRefresh.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `Shell.tsx`, `useToast`, `ItemSheet.tsx`, `TodayBoard.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `Tapes.tsx`, `Notebook.tsx`, `relativeUrl`, `counter/layout.tsx`, `MenuDesk.tsx`, `Booth.tsx`, `requireStaff`, `track`, `SailNav.tsx`, `web/package.json`, `SurveyRunner.tsx`, `counter/actions.ts`, `views.tsx`, `menu/queries.ts`, `SignboardRoom.tsx`, `faNum`, `PhoneCorner.tsx`, `Insights.tsx`, `SeasonFeature.tsx`, `(payload)/layout.tsx`, `notes.ts`, `MenuHero.tsx`, `EngineRoom.tsx`, `VoiceRecorder.tsx`, `[locale]/layout.tsx`, `SeasonLayer.tsx`?**
  _High betweenness centrality (0.133) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0852994555353902 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `passes.ts`, `RecordFlow.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `Stats.tsx`, `boot.ts`, `MusicRoom.tsx`, `toFaDigits`, `counter/me/page.tsx`, `llms.ts`, `prices/data.ts`, `WritingDesk.tsx`, `[locale]/page.tsx`, `Shell.tsx`, `useToast`, `engine/page.tsx`, `Notebook.tsx`, `keys.ts`, `relativeUrl`, `counter/layout.tsx`, `season.ts`, `requireStaff`, `tehranDate`, `security.ts`, `engine/server.ts`, `SurveyRunner.tsx`, `counter/actions.ts`, `voices/data.ts`, `menu/queries.ts`, `SignboardRoom.tsx`, `faNum`, `contracts/src/index.ts`, `notes.ts`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._