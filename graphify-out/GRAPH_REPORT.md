# Graph Report - Abi Cafe  (2026-10-17)

## Corpus Check
- 476 files · ~266,069 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 79 file(s) not represented in the graph (top: .css 67, (none) 7, .example 2)

## Summary
- 2952 nodes · 8260 edges · 155 communities (128 shown, 27 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e5639551`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [locale]/games/page.tsx
- Gramophone.tsx
- PhoneCorner.tsx
- WaysTable.tsx
- VoiceRecorder.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SailNav.tsx
- payload
- dependencies
- games.ts
- Crate.tsx
- toFaDigits
- src/constants.ts
- FrameGate.tsx
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- menu/queries.ts
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- PricesRoom.tsx
- counter/page.tsx
- useToast
- ItemSheet.tsx
- faNum
- StaffNotes.ts
- Hall.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- اتاق‌ها (staff rooms, one per door)
- Tapes.tsx
- react
- Users.ts
- SailNav.tsx
- seed.ts
- Morning daily job (archive board, expire sold-out, roll up stats)
- trayStore.ts
- react
- home/data.ts
- Voices.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- counter/actions.ts
- requireStaff
- persian.ts
- contracts/package.json
- compilerOptions
- Posts.ts
- security.ts
- src/constants.ts
- scripts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- counter/layout.tsx
- web/package.json
- [locale]/layout.tsx
- menu/route.ts
- session.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- reports/page.tsx
- menu/constants.ts
- pwa.ts
- RecordFlow.tsx
- کار تیمی (Team workflow guide)
- toFaDigits
- SignboardRoom.tsx
- faNum
- update.sh
- EngineRoom.tsx
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- Notebook.tsx
- next.config.ts
- jalali.ts
- route.tsx
- home/data.ts
- contracts/src/index.ts
- (payload)/layout.tsx
- setup-password.sh
- tokens/package.json
- revalidate.ts
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- dotenv
- shot.mjs
- notes.ts
- ref_vitest
- dependencies
- llms.ts
- devDependencies
- engine/page.tsx
- toFaDigits
- qr.ts
- devDependencies
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- matchScore
- migrations/index.ts
- @payloadcms/db-postgres
- gameToken.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- install.sh
- @playwright/test
- engine/server.ts
- config.ts
- sitemap.ts
- MenuHero.tsx
- tokens/src/index.ts
- views.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- payload.config.ts
- install-git-hooks.sh
- AGENTS.md
- mentions.ts
- cdn-mode.sh
- engine-setup.sh
- site.ts
- holds
- boot.ts
- serverErrors.ts
- Dooz
- members/collections.ts
- CardStamp.tsx
- Surveys.ts
- persian.test.ts
- kit.tsx
- TasksRoom
- Three-stamp login sheet (phone, code, name/face)
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 161 edges
2. `next` - 126 edges
3. `toFaDigits()` - 101 edges
4. `react` - 96 edges
5. `actor()` - 61 edges
6. `say()` - 56 edges
7. `faNum()` - 52 edges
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
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md

## Import Cycles
- None detected.

## Communities (155 total, 27 thin omitted)

### Community 0 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (28): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+20 more)

### Community 3 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 4 - "VoiceRecorder.tsx"
Cohesion: 0.13
Nodes (26): flush(), flushTrack(), getSource(), optedOut(), queue, sessionId(), track(), analyse() (+18 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (39): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac() (+31 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.11
Nodes (52): getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+44 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (29): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar() (+21 more)

### Community 8 - "SailNav.tsx"
Cohesion: 0.24
Nodes (13): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+5 more)

### Community 9 - "payload"
Cohesion: 0.16
Nodes (15): guardFields(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf(), ownerOrKeeper() (+7 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.06
Nodes (53): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+45 more)

### Community 12 - "Crate.tsx"
Cohesion: 0.22
Nodes (16): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+8 more)

### Community 13 - "toFaDigits"
Cohesion: 0.12
Nodes (31): AboutPage(), generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf() (+23 more)

### Community 14 - "src/constants.ts"
Cohesion: 0.15
Nodes (18): aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow, responsesToCsv(), StoredQuestion, rows (+10 more)

### Community 15 - "FrameGate.tsx"
Cohesion: 0.50
Nodes (4): badgesAction(), BadgeContext, Badges, FrameGate()

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.08
Nodes (47): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+39 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.09
Nodes (28): dynamic, MePage(), metadata, announceCard(), CardFace(), ERRORS, MyCard(), Profile() (+20 more)

### Community 20 - "menu/queries.ts"
Cohesion: 0.13
Nodes (23): asMedia(), MediaLike, ORIGIN, relativeUrl(), getPriceBook(), PriceSection, PriceVariant, Drizzle (+15 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.14
Nodes (18): generateMetadata(), HomePage(), revalidate, HarborHero(), HERO_ART, HomeFlow(), Slotted, SpotlightWall() (+10 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.17
Nodes (22): formatPrice(), lockScroll(), unlockScroll(), ChoiceGroupVM, ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable (+14 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.05
Nodes (61): GET(), Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count(), counts() (+53 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (16): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+8 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.12
Nodes (30): PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices, roundTo() (+22 more)

### Community 26 - "counter/page.tsx"
Cohesion: 0.10
Nodes (33): dynamic, metadata, art(), dayLine(), dynamic, HELLO, hourNow(), LINE (+25 more)

### Community 27 - "useToast"
Cohesion: 0.14
Nodes (19): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, Eye(), JsFlag() (+11 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (29): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+21 more)

### Community 29 - "faNum"
Cohesion: 0.14
Nodes (22): faNum(), Sheet(), CategoryEditor(), Board, BoardItem, AnnounceSheet(), Entry, Group (+14 more)

### Community 30 - "StaffNotes.ts"
Cohesion: 0.29
Nodes (8): isStaff(), publishedOrStaff(), ownMarks(), readMine(), StaffNoteMarks, StaffNotes, NOTE_DETAIL_MAX, NOTE_TEXT_MAX

### Community 31 - "Hall.ts"
Cohesion: 0.18
Nodes (13): DoozState, PlayerT, Seat, canPlay(), LINES, Mark, winningLine(), GuestT (+5 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.12
Nodes (33): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+25 more)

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
Cohesion: 0.10
Nodes (37): formatDayMonth(), formatDuration(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice (+29 more)

### Community 37 - "react"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 38 - "Users.ts"
Cohesion: 0.18
Nodes (12): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+4 more)

### Community 39 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 42 - "trayStore.ts"
Cohesion: 0.17
Nodes (19): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+11 more)

### Community 43 - "react"
Cohesion: 0.18
Nodes (5): InstallPrompt, LABEL, busy(), ServiceWorker(), react

### Community 44 - "home/data.ts"
Cohesion: 0.11
Nodes (31): addMonths(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), monthsRange(), toJalali(), toVM(), fa() (+23 more)

### Community 45 - "Voices.ts"
Cohesion: 0.12
Nodes (18): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, MOOD_ORDER, MOOD_TAPE (+10 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (45): faMoney(), DeskItem, DeskShelf, blank(), Filters, GAPS, Has(), HasIcon (+37 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.08
Nodes (36): ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay() (+28 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.11
Nodes (16): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+8 more)

### Community 49 - "counter/actions.ts"
Cohesion: 0.16
Nodes (29): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+21 more)

### Community 50 - "requireStaff"
Cohesion: 0.09
Nodes (45): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+37 more)

### Community 51 - "persian.ts"
Cohesion: 0.16
Nodes (9): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, clamp(), Filter, FlavorMap() (+1 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Posts.ts"
Cohesion: 0.20
Nodes (10): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+2 more)

### Community 55 - "security.ts"
Cohesion: 0.09
Nodes (52): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), dynamic (+44 more)

### Community 56 - "src/constants.ts"
Cohesion: 0.11
Nodes (26): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), FirstAsk() (+18 more)

### Community 57 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "counter/layout.tsx"
Cohesion: 0.14
Nodes (15): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+7 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "[locale]/layout.tsx"
Cohesion: 0.14
Nodes (16): generateMetadata(), SiteLayout(), viewport, metadata, NotFound(), isLocale(), cafeJsonLd(), websiteJsonLd() (+8 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.15
Nodes (18): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+10 more)

### Community 64 - "session.ts"
Cohesion: 0.08
Nodes (42): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, Face(), KeyBoard() (+34 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "reports/page.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 68 - "menu/constants.ts"
Cohesion: 0.17
Nodes (14): formatSlug(), slugField(), MenuCategories, DAILY, MenuItems, DIET_TAGS, DietTag, EMBLEM_ART (+6 more)

### Community 69 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.11
Nodes (20): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+12 more)

### Community 71 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+7 more)

### Community 72 - "toFaDigits"
Cohesion: 0.15
Nodes (18): beans(), ItemRow(), Card(), houseCardClass, SeasonDress(), SeasonFeature(), SeasonLeft(), SeasonPick (+10 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "faNum"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "EngineRoom.tsx"
Cohesion: 0.13
Nodes (26): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+18 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "Notebook.tsx"
Cohesion: 0.14
Nodes (21): saveSurveyAction(), setSurveyStatusAction(), SurveyWords, toBlocks(), TYPES, DraftQuestion, getNotebook(), NoteSurvey (+13 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "jalali.ts"
Cohesion: 0.38
Nodes (12): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+4 more)

### Community 83 - "route.tsx"
Cohesion: 0.17
Nodes (15): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+7 more)

### Community 84 - "home/data.ts"
Cohesion: 0.17
Nodes (14): daysBetween(), getShelf(), idOf(), Pick, SeasonSheet, Shelf, thumb(), Window (+6 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (18): deviceOf(), dynamic, POST(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, guestNameSchema (+10 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "revalidate.ts"
Cohesion: 0.12
Nodes (17): href(), JOURNAL_LISTS, revalidateSite(), warmPage(), Authors, group, JournalCategories, Tags (+9 more)

### Community 91 - "Hall"
Cohesion: 0.24
Nodes (4): clear(), Guest, Hall, isReadyGame()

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
Cohesion: 0.11
Nodes (23): tehranDate(), Body(), ForYou(), mark(), markNoteAction(), Kind, photoOf(), dayFor() (+15 more)

### Community 98 - "ref_vitest"
Cohesion: 0.16
Nodes (17): CounterMode, GuestMode, sectionOfPath(), counterModeNow(), G, guestModeNow(), keysIn(), modesNow() (+9 more)

### Community 99 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 100 - "llms.ts"
Cohesion: 0.18
Nodes (13): GET(), revalidate, GET(), revalidate, GET(), revalidate, hoursLine(), llmsText() (+5 more)

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 103 - "engine/page.tsx"
Cohesion: 0.16
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 104 - "toFaDigits"
Cohesion: 0.39
Nodes (7): toFaDigits(), Bean(), Cube(), CupDiagram(), ING, TasteMeter(), Ingredient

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

### Community 110 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 113 - "gameToken.ts"
Cohesion: 0.26
Nodes (7): token(), until(), wait(), GuestClaims, sign(), signGuestToken(), verifyGuestToken()

### Community 114 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 117 - "@playwright/test"
Cohesion: 0.10
Nodes (13): pages, OWNED, codes, phone(), tag, adminApi(), BASE, isOn() (+5 more)

### Community 119 - "engine/server.ts"
Cohesion: 0.23
Nodes (17): currentSessionId(), device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER() (+9 more)

### Community 123 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 124 - "sitemap.ts"
Cohesion: 0.26
Nodes (10): manifest(), everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap() (+2 more)

### Community 125 - "MenuHero.tsx"
Cohesion: 0.25
Nodes (5): Daypart, LAYERS, TABLE_CUP, ChalkNote(), react-dom

### Community 126 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 127 - "views.tsx"
Cohesion: 0.22
Nodes (15): Desk, DeskCategory, BadgesView(), clamp(), FlavorView(), at(), Hours(), ink() (+7 more)

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "payload.config.ts"
Cohesion: 0.10
Nodes (17): Item, MEALS, AnalyticsEvents, closed, EngineLog, EngineRoom, GamePasses, MEDIA_KEYS (+9 more)

### Community 133 - "mentions.ts"
Cohesion: 0.26
Nodes (10): MEAL_LABEL, MenuPage(), revalidate, itemsInText(), mentions(), Named, storiesForItems(), StoryLink (+2 more)

### Community 137 - "site.ts"
Cohesion: 0.17
Nodes (11): robots(), revalidate, metadata, revalidate, DAY_MAP, ORG_ID, SITE_ID, absolute() (+3 more)

### Community 138 - "holds"
Cohesion: 0.29
Nodes (7): waitingVoices(), getBooth(), NO_STATS, tehranDay, VoiceStats, VoiceStatus, holds()

### Community 139 - "boot.ts"
Cohesion: 0.27
Nodes (11): bootEngine(), forcedOff(), storedModes(), withCeiling(), DEFAULT_MODES, ensureEngine(), loadEngine(), readStoredModes() (+3 more)

### Community 143 - "Dooz"
Cohesion: 0.29
Nodes (3): Dooz, DoozPlayer, isFull()

### Community 144 - "members/collections.ts"
Cohesion: 0.25
Nodes (7): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions

### Community 145 - "CardStamp.tsx"
Cohesion: 0.39
Nodes (5): CARD_EVENT, CardHint, readCardHint(), CardStamp(), MEMBER_HINT_COOKIE

### Community 146 - "Surveys.ts"
Cohesion: 0.29
Nodes (5): common, options, questionBlocks, surveyResultsAccess, Surveys

### Community 147 - "persian.test.ts"
Cohesion: 0.60
Nodes (4): normalizeFa(), toLatinDigits(), slugify(), Picker()

### Community 148 - "kit.tsx"
Cohesion: 0.43
Nodes (6): MePage(), ExitIcon(), Leave(), LogoutKey(), Toast, useDialog()

### Community 149 - "TasksRoom"
Cohesion: 0.40
Nodes (5): NoteIcon(), TaskIcon(), TasksRoom(), remove(), send()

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 930 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **27 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `requireStaff` to `[locale]/games/page.tsx`, `Gramophone.tsx`, `PhoneCorner.tsx`, `WaysTable.tsx`, `VoiceRecorder.tsx`, `mentions.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `members/server.ts`, `site.ts`, `SailNav.tsx`, `games.ts`, `serverErrors.ts`, `toFaDigits`, `Crate.tsx`, `FrameGate.tsx`, `CardStamp.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `menu/queries.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `counter/page.tsx`, `useToast`, `ItemSheet.tsx`, `MenuExperience.tsx`, `Tapes.tsx`, `SailNav.tsx`, `trayStore.ts`, `react`, `MenuDesk.tsx`, `counter/actions.ts`, `security.ts`, `src/constants.ts`, `counter/layout.tsx`, `web/package.json`, `[locale]/layout.tsx`, `session.ts`, `reports/page.tsx`, `RecordFlow.tsx`, `toFaDigits`, `SignboardRoom.tsx`, `faNum`, `EngineRoom.tsx`, `Notebook.tsx`, `next.config.ts`, `route.tsx`, `home/data.ts`, `(payload)/layout.tsx`, `revalidate.ts`, `SectionGate.tsx`, `ref_vitest`, `engine/page.tsx`, `engine/server.ts`, `config.ts`, `sitemap.ts`, `MenuHero.tsx`, `views.tsx`?**
  _High betweenness centrality (0.272) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Gramophone.tsx`, `PhoneCorner.tsx`, `WaysTable.tsx`, `VoiceRecorder.tsx`, `mentions.ts`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `games.ts`, `Crate.tsx`, `FrameGate.tsx`, `CardStamp.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `kit.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `counter/page.tsx`, `useToast`, `ItemSheet.tsx`, `faNum`, `MenuExperience.tsx`, `Tapes.tsx`, `react`, `SailNav.tsx`, `trayStore.ts`, `home/data.ts`, `MenuDesk.tsx`, `Booth.tsx`, `counter/actions.ts`, `requireStaff`, `persian.ts`, `src/constants.ts`, `counter/layout.tsx`, `web/package.json`, `[locale]/layout.tsx`, `session.ts`, `RecordFlow.tsx`, `toFaDigits`, `SignboardRoom.tsx`, `faNum`, `EngineRoom.tsx`, `Insights.tsx`, `Notebook.tsx`, `home/data.ts`, `(payload)/layout.tsx`, `notes.ts`, `llms.ts`, `engine/page.tsx`, `config.ts`, `MenuHero.tsx`, `views.tsx`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **Should `PhoneCorner.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11827956989247312 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `mentions.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `holds`, `boot.ts`, `Crate.tsx`, `toFaDigits`, `games.ts`, `WritingDesk.tsx`, `menu/queries.ts`, `[locale]/page.tsx`, `Tapes.tsx`, `counter/actions.ts`, `requireStaff`, `security.ts`, `src/constants.ts`, `session.ts`, `SignboardRoom.tsx`, `faNum`, `EngineRoom.tsx`, `Notebook.tsx`, `home/data.ts`, `contracts/src/index.ts`, `notes.ts`, `llms.ts`, `engine/page.tsx`, `engine/server.ts`, `sitemap.ts`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._