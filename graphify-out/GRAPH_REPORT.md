# Graph Report - Abi Cafe  (2026-10-16)

## Corpus Check
- 468 files · ~251,332 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 78 file(s) not represented in the graph (top: .css 66, (none) 7, .example 2)

## Summary
- 2839 nodes · 7946 edges · 138 communities (114 shown, 24 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d4e29c45`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- pwa.ts
- Gramophone.tsx
- Browse.tsx
- security.ts
- access.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SiteFooter.tsx
- matchScore
- dependencies
- games.ts
- TicketBooth.tsx
- src/constants.ts
- PhoneCorner.tsx
- payload.config.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- persian.ts
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- PricesRoom.tsx
- prices/data.ts
- SeasonFeature.tsx
- ItemSheet.tsx
- faNum
- PasswordForm.tsx
- counter/page.tsx
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Morning daily job (archive board, expire sold-out, roll up stats)
- TasksRoom.tsx
- session.ts
- VoiceRecorder.tsx
- Posts.ts
- seed.ts
- tokens/src/index.ts
- trayStore.ts
- route.tsx
- home/data.ts
- passes.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- surveys/queries.ts
- next
- keys.ts
- contracts/package.json
- compilerOptions
- sitemap.ts
- FeedbackBox.tsx
- ErrorWatch.tsx
- engine/server.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- Notebook.tsx
- web/package.json
- Hall.ts
- keys.ts
- SailNav.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- reports/page.tsx
- [locale]/games/page.tsx
- logout/route.ts
- RecordFlow.tsx
- کار تیمی (Team workflow guide)
- اتاق‌ها (staff rooms, one per door)
- SignboardRoom.tsx
- ref_vitest
- update.sh
- EngineRoom.tsx
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- formatPrice
- next.config.ts
- Users.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- contracts/src/index.ts
- (payload)/layout.tsx
- setup-password.sh
- tokens/package.json
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- next
- Dooz
- SurveyResults.tsx
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- counter/layout.tsx
- qrcode
- config.ts
- InstallApp.tsx
- persianText.ts
- proxy.ts
- @payloadcms/db-postgres
- migrations/index.ts
- Shell.tsx
- [locale]/layout.tsx
- install.sh
- @playwright/test
- سرور آنلاین سایت (در حال ساخت)
- ref_vitest
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- menu/queries.ts
- install-git-hooks.sh
- AGENTS.md
- cdn-mode.sh
- engine-setup.sh
- dependencies
- devDependencies
- scripts
- gameToken.ts
- engine/sections.ts
- CupArt.tsx
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 156 edges
2. `next` - 125 edges
3. `toFaDigits()` - 96 edges
4. `react` - 94 edges
5. `actor()` - 57 edges
6. `say()` - 52 edges
7. `payload` - 44 edges
8. `faNum()` - 43 edges
9. `holds()` - 38 edges
10. `logRoom()` - 36 edges

## Surprising Connections (you probably didn't know these)
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `پل آلمان: یک آدرس برای همه` --references--> `at()`  [INFERRED]
  docs/demo-server-fa.md → apps/web/src/modules/counter/rooms/games/TicketBooth.tsx
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md

## Import Cycles
- None detected.

## Communities (138 total, 24 thin omitted)

### Community 0 - "pwa.ts"
Cohesion: 0.23
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "Browse.tsx"
Cohesion: 0.18
Nodes (18): Browse(), Finding, playCounts(), PublicVoice, anyHeard(), CALM, inSection(), matches() (+10 more)

### Community 3 - "security.ts"
Cohesion: 0.10
Nodes (46): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), DELETE() (+38 more)

### Community 4 - "access.ts"
Cohesion: 0.09
Nodes (27): AnalyticsEvents, allow(), allowField(), holdsWorking(), isStaff(), MEDIA_KEYS, nobody(), publishedOrStaff() (+19 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (36): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+28 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (56): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, getStoryBody() (+48 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (36): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+28 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.24
Nodes (13): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+5 more)

### Community 9 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "games.ts"
Cohesion: 0.07
Nodes (43): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+35 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.12
Nodes (29): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+21 more)

### Community 13 - "src/constants.ts"
Cohesion: 0.10
Nodes (26): aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow, responsesToCsv(), audit, dropPhoto() (+18 more)

### Community 14 - "PhoneCorner.tsx"
Cohesion: 0.09
Nodes (40): formatDayMonth(), formatDuration(), RowFace(), START, Cassette(), cord(), CORD_DOWN, CORD_FROM (+32 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.07
Nodes (30): VISIT_FACTS, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+22 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (39): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+31 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.08
Nodes (34): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+26 more)

### Community 20 - "persian.ts"
Cohesion: 0.14
Nodes (7): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, DAY_FA, OpeningHours()

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.14
Nodes (17): generateMetadata(), HomePage(), revalidate, getRecords(), HarborHero(), HERO_ART, SpotlightWall(), Daypart (+9 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.18
Nodes (24): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+16 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (16): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+8 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.14
Nodes (26): isMissing(), parseThousands(), Prices, roundTo(), showThousands(), Bulk, dayOf(), Extras (+18 more)

### Community 26 - "prices/data.ts"
Cohesion: 0.19
Nodes (11): dynamic, metadata, PricesPage(), getPriceBook(), PriceBook, PriceLine, PriceLog, PriceSection (+3 more)

### Community 27 - "SeasonFeature.tsx"
Cohesion: 0.23
Nodes (16): toFaDigits(), SeasonCard(), useNow(), Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick (+8 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.13
Nodes (25): Steam(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), Gauge(), ING (+17 more)

### Community 29 - "faNum"
Cohesion: 0.12
Nodes (19): Board, BoardCategory, BoardItem, BoardShelf, getBoard(), Entry, Group, IDEAS (+11 more)

### Community 30 - "PasswordForm.tsx"
Cohesion: 0.13
Nodes (22): dynamic, MePage(), metadata, Eye(), JsFlag(), ExitIcon(), Leave(), LogoutKey() (+14 more)

### Community 31 - "counter/page.tsx"
Cohesion: 0.15
Nodes (17): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+9 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.10
Nodes (30): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+22 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off) (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 36 - "TasksRoom.tsx"
Cohesion: 0.10
Nodes (32): tehranDate(), Body(), ForYou(), mark(), mark(), markNoteAction(), NoteInput, seenNotesAction() (+24 more)

### Community 37 - "session.ts"
Cohesion: 0.18
Nodes (18): getWritingDesk(), idOf(), Sheet, DeskImage, getDesk(), toDeskImage(), CrateRecord, getCrate() (+10 more)

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.09
Nodes (41): flush(), getSource(), optedOut(), queue, sessionId(), track(), KEPT, WebVitals() (+33 more)

### Community 39 - "Posts.ts"
Cohesion: 0.11
Nodes (20): formatSlug(), slugField(), normalizeFa(), readingMinutes(), toLatinDigits(), slugify(), articleBlocks, EmbedBlock (+12 more)

### Community 40 - "seed.ts"
Cohesion: 0.14
Nodes (20): OFF_MENU, ctx(), main(), brand(), ctx(), dirname, Doc, ensureBucket() (+12 more)

### Community 41 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (19): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+11 more)

### Community 43 - "route.tsx"
Cohesion: 0.11
Nodes (23): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+15 more)

### Community 44 - "home/data.ts"
Cohesion: 0.06
Nodes (61): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+53 more)

### Community 45 - "passes.ts"
Cohesion: 0.16
Nodes (17): dynamic, GET(), avatarOf(), Claim, claimPass(), currentPass(), GuestPass, guestTicket() (+9 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.08
Nodes (46): faMoney(), faNum(), Sheet(), Toast, deleteShelfAction(), reorderCategoriesAction(), reorderItemsAction(), Desk (+38 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.12
Nodes (26): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay(), day, Detail() (+18 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.11
Nodes (15): Item, MEALS, Demo, DEMOS, dirname, hum(), ref(), run() (+7 more)

### Community 49 - "surveys/queries.ts"
Cohesion: 0.18
Nodes (14): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+6 more)

### Community 50 - "next"
Cohesion: 0.10
Nodes (37): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+29 more)

### Community 51 - "keys.ts"
Cohesion: 0.08
Nodes (43): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, guardFields(), Face() (+35 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "sitemap.ts"
Cohesion: 0.29
Nodes (9): manifest(), everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap() (+1 more)

### Community 55 - "FeedbackBox.tsx"
Cohesion: 0.24
Nodes (12): FirstAsk(), HomeAsk(), ART, Tile(), Way, WaysTable(), isAskable(), instagramDm() (+4 more)

### Community 56 - "ErrorWatch.tsx"
Cohesion: 0.47
Nodes (4): metadata, NotFound(), ErrorWatch(), TrackNotFound()

### Community 57 - "engine/server.ts"
Cohesion: 0.18
Nodes (17): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+9 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "Notebook.tsx"
Cohesion: 0.15
Nodes (19): dynamic, metadata, SITE, SurveysRoom(), DraftQuestion, getNotebook(), NoteSurvey, QType (+11 more)

### Community 61 - "web/package.json"
Cohesion: 0.06
Nodes (32): description, devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react (+24 more)

### Community 62 - "Hall.ts"
Cohesion: 0.18
Nodes (13): DoozState, PlayerT, Seat, canPlay(), LINES, Mark, winningLine(), GuestT (+5 more)

### Community 63 - "keys.ts"
Cohesion: 0.16
Nodes (28): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+20 more)

### Community 64 - "SailNav.tsx"
Cohesion: 0.17
Nodes (12): useSitePath(), AnalyticsTracker(), setSource(), HeaderShell(), NAV, NavKey, Move, MOVES (+4 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.18
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "reports/page.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 68 - "[locale]/games/page.tsx"
Cohesion: 0.27
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 69 - "logout/route.ts"
Cohesion: 0.67
Nodes (3): dynamic, POST(), signOut()

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (28): metadata, RecordPage(), uploadWithProgress(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+20 more)

### Community 71 - "کار تیمی (Team workflow guide)"
Cohesion: 0.15
Nodes (14): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+6 more)

### Community 72 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.14
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.34
Nodes (9): Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA, Shift (+1 more)

### Community 74 - "ref_vitest"
Cohesion: 0.13
Nodes (24): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+16 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "EngineRoom.tsx"
Cohesion: 0.12
Nodes (23): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+15 more)

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "formatPrice"
Cohesion: 0.20
Nodes (11): GET(), revalidate, GET(), revalidate, lexicalToPlainText(), LexNode, hoursLine(), llmsText() (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "Users.ts"
Cohesion: 0.16
Nodes (13): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+5 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (19): deviceOf(), dynamic, POST(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, guestNameSchema (+11 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 91 - "Hall"
Cohesion: 0.24
Nodes (4): clear(), Guest, Hall, isReadyGame()

### Community 93 - "SectionGate.tsx"
Cohesion: 0.15
Nodes (14): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+6 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 96 - "next"
Cohesion: 0.10
Nodes (43): robots(), AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN() (+35 more)

### Community 97 - "Dooz"
Cohesion: 0.29
Nodes (3): Dooz, DoozPlayer, isFull()

### Community 98 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 102 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 104 - "counter/layout.tsx"
Cohesion: 0.14
Nodes (15): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+7 more)

### Community 105 - "qrcode"
Cohesion: 0.40
Nodes (3): qrcode, bytes, require

### Community 107 - "config.ts"
Cohesion: 0.23
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 108 - "InstallApp.tsx"
Cohesion: 0.18
Nodes (5): InstallPrompt, LABEL, busy(), ServiceWorker(), react

### Community 109 - "persianText.ts"
Cohesion: 0.25
Nodes (7): onRequestError(), clean(), KEEP, onCollection(), onGlobal(), persianText(), G

### Community 110 - "proxy.ts"
Cohesion: 0.15
Nodes (19): CounterMode, DEFAULT_MODES, sectionOfPath(), counterModeNow(), G, guestModeNow(), keysIn(), modesNow() (+11 more)

### Community 113 - "Shell.tsx"
Cohesion: 0.14
Nodes (23): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+15 more)

### Community 114 - "[locale]/layout.tsx"
Cohesion: 0.18
Nodes (14): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), OG_IMAGE, getPriceRange (+6 more)

### Community 117 - "@playwright/test"
Cohesion: 0.05
Nodes (29): clip, sc, args, bareSvg(), codes, dirname, font(), logoInk (+21 more)

### Community 119 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 124 - "ref_vitest"
Cohesion: 0.29
Nodes (4): getMenu, fakeReq(), revalidateSite, runAfterChange()

### Community 125 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 126 - "menu/queries.ts"
Cohesion: 0.12
Nodes (20): ChoiceGroupVM, MenuCategories, Menu, DietTag, Emblem, EMBLEM_ART, EMBLEMS, HOUR_RE (+12 more)

### Community 137 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 138 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 139 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 140 - "gameToken.ts"
Cohesion: 0.26
Nodes (7): token(), until(), wait(), GuestClaims, sign(), signGuestToken(), verifyGuestToken()

### Community 143 - "engine/sections.ts"
Cohesion: 0.31
Nodes (10): bootEngine(), forcedOff(), storedModes(), withCeiling(), Modes, SECTIONS, loadEngine(), readStoredModes() (+2 more)

### Community 147 - "CupArt.tsx"
Cohesion: 0.19
Nodes (11): Bean(), Cube(), CupDiagram(), ING, TasteMeter(), clamp(), Filter, FlavorMap() (+3 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 895 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Gramophone.tsx`, `security.ts`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `TicketBooth.tsx`, `PhoneCorner.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `persian.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `prices/data.ts`, `SeasonFeature.tsx`, `ItemSheet.tsx`, `PasswordForm.tsx`, `counter/page.tsx`, `MenuExperience.tsx`, `TasksRoom.tsx`, `session.ts`, `VoiceRecorder.tsx`, `trayStore.ts`, `route.tsx`, `home/data.ts`, `passes.ts`, `MenuDesk.tsx`, `surveys/queries.ts`, `next`, `keys.ts`, `sitemap.ts`, `FeedbackBox.tsx`, `ErrorWatch.tsx`, `engine/server.ts`, `Notebook.tsx`, `web/package.json`, `keys.ts`, `SailNav.tsx`, `reports/page.tsx`, `[locale]/games/page.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `ref_vitest`, `EngineRoom.tsx`, `next.config.ts`, `(payload)/layout.tsx`, `SectionGate.tsx`, `engine/page.tsx`, `counter/layout.tsx`, `config.ts`, `InstallApp.tsx`, `persianText.ts`, `proxy.ts`, `Shell.tsx`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.238) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08583959899749373 - nodes in this community are weakly interconnected._
- **Why does `react` connect `InstallApp.tsx` to `Gramophone.tsx`, `Browse.tsx`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `games.ts`, `TicketBooth.tsx`, `PhoneCorner.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `CupArt.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `SeasonFeature.tsx`, `ItemSheet.tsx`, `faNum`, `PasswordForm.tsx`, `MenuExperience.tsx`, `TasksRoom.tsx`, `session.ts`, `VoiceRecorder.tsx`, `trayStore.ts`, `route.tsx`, `home/data.ts`, `MenuDesk.tsx`, `Booth.tsx`, `keys.ts`, `FeedbackBox.tsx`, `ErrorWatch.tsx`, `Notebook.tsx`, `web/package.json`, `keys.ts`, `SailNav.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `EngineRoom.tsx`, `Insights.tsx`, `(payload)/layout.tsx`, `SurveyResults.tsx`, `engine/page.tsx`, `counter/layout.tsx`, `Shell.tsx`, `[locale]/layout.tsx`, `menu/queries.ts`?**
  _High betweenness centrality (0.151) - this node is a cross-community bridge._
- **Should `security.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.103954802259887 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `Browse.tsx`, `security.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `TicketBooth.tsx`, `engine/sections.ts`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `prices/data.ts`, `faNum`, `PasswordForm.tsx`, `TasksRoom.tsx`, `session.ts`, `route.tsx`, `home/data.ts`, `passes.ts`, `MenuDesk.tsx`, `surveys/queries.ts`, `next`, `keys.ts`, `sitemap.ts`, `engine/server.ts`, `Notebook.tsx`, `keys.ts`, `logout/route.ts`, `SignboardRoom.tsx`, `formatPrice`, `contracts/src/index.ts`, `next`, `engine/page.tsx`, `Shell.tsx`, `[locale]/layout.tsx`, `menu/queries.ts`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._