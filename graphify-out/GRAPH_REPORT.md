# Graph Report - Abi Cafe  (2026-10-17)

## Corpus Check
- 476 files · ~265,948 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 79 file(s) not represented in the graph (top: .css 67, (none) 7, .example 2)

## Summary
- 2953 nodes · 8262 edges · 156 communities (129 shown, 27 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2ba24968`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- passes.ts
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
- track
- Rail.tsx
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- payload.ts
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
- [locale]/voices/page.tsx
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
- LiveRefresh.tsx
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
- ShopWindow.tsx
- contracts/src/index.ts
- (payload)/layout.tsx
- setup-password.sh
- tokens/package.json
- SectionOrder.tsx
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- dotenv
- shot.mjs
- notes.ts
- ref_vitest
- dependencies
- site.ts
- devDependencies
- engine/page.tsx
- menu/queries.ts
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
- KeyBoard.tsx
- engine.test.ts
- tokens/src/index.ts
- views.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- payload.config.ts
- install-git-hooks.sh
- AGENTS.md
- mentions.ts
- cdn-mode.sh
- engine-setup.sh
- about/page.tsx
- ForYou.tsx
- boot.ts
- serverErrors.ts
- Dooz
- members/collections.ts
- CardStamp.tsx
- ref_vitest
- [locale]/surveys/page.tsx
- kit.tsx
- games.spec.ts
- ref_node_crypto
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
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md

## Import Cycles
- None detected.

## Communities (156 total, 27 thin omitted)

### Community 0 - "passes.ts"
Cohesion: 0.10
Nodes (25): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+17 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 3 - "WaysTable.tsx"
Cohesion: 0.14
Nodes (21): HomeAsk(), instaWay(), art(), Facts(), InstaGlyph(), MapBand(), MiniTape(), PEAKS (+13 more)

### Community 4 - "VoiceRecorder.tsx"
Cohesion: 0.20
Nodes (19): formatDuration(), toFaDigits(), Question(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES (+11 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (38): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+30 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (57): getPayloadClient, saveWindowAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction(), first() (+49 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (28): ArticlePage(), authorLd(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN (+20 more)

### Community 8 - "SailNav.tsx"
Cohesion: 0.18
Nodes (16): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+8 more)

### Community 9 - "payload"
Cohesion: 0.20
Nodes (13): guardFields(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf(), DAILY (+5 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (42): Invite, GamePasses, centre(), DoozState, DoozTable(), Player, Tag(), claim() (+34 more)

### Community 12 - "Crate.tsx"
Cohesion: 0.16
Nodes (19): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet(), Crate() (+11 more)

### Community 13 - "toFaDigits"
Cohesion: 0.14
Nodes (25): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+17 more)

### Community 14 - "track"
Cohesion: 0.24
Nodes (11): flush(), flushTrack(), getSource(), optedOut(), queue, sessionId(), track(), KEPT (+3 more)

### Community 15 - "Rail.tsx"
Cohesion: 0.16
Nodes (19): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+11 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (34): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+26 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.10
Nodes (26): dynamic, MePage(), metadata, announceCard(), CardFace(), ERRORS, MyCard(), Profile() (+18 more)

### Community 20 - "payload.ts"
Cohesion: 0.14
Nodes (25): relativeUrl(), waitingVoices(), getStoryBody(), getWritingDesk(), idOf(), Sheet, DeskImage, getDesk() (+17 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.15
Nodes (16): generateMetadata(), HomePage(), revalidate, HarborHero(), HERO_ART, SpotlightWall(), Daypart, daypartNow() (+8 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.15
Nodes (24): lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks(), needsChoice() (+16 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.05
Nodes (63): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), cleanHandle() (+55 more)

### Community 24 - "games/package.json"
Cohesion: 0.13
Nodes (16): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+8 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.11
Nodes (33): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing() (+25 more)

### Community 26 - "counter/page.tsx"
Cohesion: 0.12
Nodes (21): dynamic, metadata, art(), dayLine(), dynamic, HELLO, hourNow(), LINE (+13 more)

### Community 27 - "useToast"
Cohesion: 0.15
Nodes (18): LoginResult, PasswordResult, setNameAction(), Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon() (+10 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.10
Nodes (31): formatPrice(), signedPrice(), Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon() (+23 more)

### Community 29 - "faNum"
Cohesion: 0.13
Nodes (23): faNum(), Sheet(), CategoryEditor(), Board, BoardCategory, BoardItem, BoardShelf, AnnounceSheet() (+15 more)

### Community 30 - "StaffNotes.ts"
Cohesion: 0.29
Nodes (8): isStaff(), publishedOrStaff(), ownMarks(), readMine(), StaffNoteMarks, StaffNotes, NOTE_DETAIL_MAX, NOTE_TEXT_MAX

### Community 31 - "Hall.ts"
Cohesion: 0.15
Nodes (15): DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark, Guest (+7 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.09
Nodes (37): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+29 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off) (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.14
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 36 - "Tapes.tsx"
Cohesion: 0.09
Nodes (41): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+33 more)

### Community 37 - "react"
Cohesion: 0.16
Nodes (8): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui, react

### Community 38 - "Users.ts"
Cohesion: 0.16
Nodes (13): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+5 more)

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
Cohesion: 0.18
Nodes (19): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+11 more)

### Community 43 - "[locale]/voices/page.tsx"
Cohesion: 0.25
Nodes (7): metadata, revalidate, VoicesPage(), ORG_ID, getPublicVoices(), photoOf(), playCounts()

### Community 44 - "home/data.ts"
Cohesion: 0.15
Nodes (26): daysBetween(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), toJalali(), getShelf(), idOf(), SeasonSheet (+18 more)

### Community 45 - "Voices.ts"
Cohesion: 0.15
Nodes (12): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+4 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (49): faMoney(), Desk, DeskCategory, DeskItem, DeskShelf, blank(), Filters, GAPS (+41 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.08
Nodes (37): ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay() (+29 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.11
Nodes (16): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+8 more)

### Community 49 - "counter/actions.ts"
Cohesion: 0.20
Nodes (22): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+14 more)

### Community 50 - "requireStaff"
Cohesion: 0.07
Nodes (56): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+48 more)

### Community 51 - "persian.ts"
Cohesion: 0.25
Nodes (5): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Posts.ts"
Cohesion: 0.11
Nodes (17): formatSlug(), slugField(), readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock (+9 more)

### Community 55 - "security.ts"
Cohesion: 0.09
Nodes (52): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+44 more)

### Community 56 - "src/constants.ts"
Cohesion: 0.08
Nodes (39): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), FirstAsk(), Answers, Final(), Stage (+31 more)

### Community 57 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "counter/layout.tsx"
Cohesion: 0.10
Nodes (28): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+20 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "LiveRefresh.tsx"
Cohesion: 0.50
Nodes (4): firstAnswer, heard(), LIVE_EVENT, LiveRefresh()

### Community 63 - "menu/route.ts"
Cohesion: 0.12
Nodes (25): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+17 more)

### Community 64 - "session.ts"
Cohesion: 0.11
Nodes (23): ClosedRoom(), dynamic, metadata, PersonVM, Door, doorsFor(), fa(), rank() (+15 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.18
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "reports/page.tsx"
Cohesion: 0.27
Nodes (9): dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT, VITAL (+1 more)

### Community 68 - "menu/constants.ts"
Cohesion: 0.16
Nodes (14): MenuCategories, Bean(), Cube(), CupDiagram(), ING, TasteMeter(), DIET_TAGS, EMBLEM_ART (+6 more)

### Community 69 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (21): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+13 more)

### Community 71 - "کار تیمی (Team workflow guide)"
Cohesion: 0.15
Nodes (14): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+6 more)

### Community 72 - "toFaDigits"
Cohesion: 0.24
Nodes (12): Card(), houseCardClass, seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, two() (+4 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "faNum"
Cohesion: 0.11
Nodes (33): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+25 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "EngineRoom.tsx"
Cohesion: 0.12
Nodes (27): manifest(), lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT (+19 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "Notebook.tsx"
Cohesion: 0.18
Nodes (14): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), blankQ(), Builder(), dayOf() (+6 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "jalali.ts"
Cohesion: 0.18
Nodes (21): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+13 more)

### Community 83 - "route.tsx"
Cohesion: 0.11
Nodes (24): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+16 more)

### Community 84 - "ShopWindow.tsx"
Cohesion: 0.15
Nodes (11): normalizeFa(), slugify(), Pick, Shelf, Window, Picker(), ShopWindow(), SeasonMini() (+3 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.12
Nodes (15): ANALYTICS_EVENTS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, memberCodeSchema, MemberProfileInput, memberVerifySchema (+7 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SectionOrder.tsx"
Cohesion: 0.20
Nodes (11): glide(), HOLDS, label(), SectionOrder(), Slotted, group, HomePage, SiteSettings (+3 more)

### Community 91 - "Hall"
Cohesion: 0.25
Nodes (3): clear(), Hall, GuestClaims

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
Cohesion: 0.13
Nodes (19): tehranDate(), Kind, NoteIcon(), TaskIcon(), TasksRoom(), remove(), send(), dayFor() (+11 more)

### Community 98 - "ref_vitest"
Cohesion: 0.17
Nodes (18): GuestMode, sectionOfPath(), counterModeNow(), G, guestModeNow(), keysIn(), modesNow(), offKeys() (+10 more)

### Community 99 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 100 - "site.ts"
Cohesion: 0.14
Nodes (21): GET(), revalidate, GET(), revalidate, robots(), MenuPage(), everything(), globalChange() (+13 more)

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 103 - "engine/page.tsx"
Cohesion: 0.16
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 104 - "menu/queries.ts"
Cohesion: 0.19
Nodes (11): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), DietTag, Ingredient, isSoldOut() (+3 more)

### Community 105 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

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
Cohesion: 0.22
Nodes (9): token(), until(), wait(), gamesSecret(), sign(), signGuestToken(), verifyGuestToken(), guestNameSchema (+1 more)

### Community 114 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 117 - "@playwright/test"
Cohesion: 0.12
Nodes (10): pages, OWNED, adminApi(), BASE, isOn(), KEEPER, settled(), ROOMS (+2 more)

### Community 119 - "engine/server.ts"
Cohesion: 0.31
Nodes (14): currentSessionId(), device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER() (+6 more)

### Community 123 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 124 - "KeyBoard.tsx"
Cohesion: 0.31
Nodes (13): Face(), KeyBoard(), label(), NewPersonSheet(), ordered(), PersonSheet(), roleOf(), Swatches() (+5 more)

### Community 125 - "engine.test.ts"
Cohesion: 0.22
Nodes (8): closed, EngineLog, EngineRoom, DEFAULT_MODES, base32(), totpAt(), RFC-6238, RFC-6238

### Community 126 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 127 - "views.tsx"
Cohesion: 0.26
Nodes (13): BadgesView(), clamp(), FlavorView(), at(), Hours(), ink(), INK_HEX, MEALS_COLS (+5 more)

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "payload.config.ts"
Cohesion: 0.10
Nodes (16): Item, MEALS, AnalyticsEvents, MEDIA_KEYS, ownerOrKeeper(), StaffPhotos, notifyVoiceTask, purgeAnalyticsTask (+8 more)

### Community 133 - "mentions.ts"
Cohesion: 0.23
Nodes (10): generateMetadata(), lexicalToPlainText(), LexNode, itemsInText(), mentions(), Named, storiesForItems(), StoryLink (+2 more)

### Community 137 - "about/page.tsx"
Cohesion: 0.29
Nodes (7): AboutPage(), generateMetadata(), revalidate, DAY_FA, OpeningHours(), getPriceRange, getSiteSettings

### Community 138 - "ForYou.tsx"
Cohesion: 0.27
Nodes (8): Body(), ForYou(), mark(), markNoteAction(), clock, date, dayKey, whenFa()

### Community 139 - "boot.ts"
Cohesion: 0.40
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 143 - "Dooz"
Cohesion: 0.29
Nodes (3): Dooz, DoozPlayer, winningLine()

### Community 144 - "members/collections.ts"
Cohesion: 0.22
Nodes (8): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, PHOTO_MIME_TYPES

### Community 145 - "CardStamp.tsx"
Cohesion: 0.39
Nodes (5): CARD_EVENT, CardHint, readCardHint(), CardStamp(), MEMBER_HINT_COOKIE

### Community 146 - "ref_vitest"
Cohesion: 0.29
Nodes (4): getMenu, fakeReq(), revalidateSite, runAfterChange()

### Community 147 - "[locale]/surveys/page.tsx"
Cohesion: 0.38
Nodes (6): metadata, revalidate, SurveysPage(), getOpenSurveys(), isSurveyOpen(), toPublicSurvey()

### Community 148 - "kit.tsx"
Cohesion: 0.52
Nodes (5): ExitIcon(), Leave(), LogoutKey(), Toast, useDialog()

### Community 149 - "games.spec.ts"
Cohesion: 0.33
Nodes (3): codes, phone(), tag

### Community 151 - "ref_node_crypto"
Cohesion: 0.33
Nodes (3): qrcode, bytes, require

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

- **Why does `next` connect `requireStaff` to `passes.ts`, `Gramophone.tsx`, `PhoneCorner.tsx`, `WaysTable.tsx`, `VoiceRecorder.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `about/page.tsx`, `serverErrors.ts`, `toFaDigits`, `track`, `Rail.tsx`, `Crate.tsx`, `CardStamp.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/surveys/page.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `counter/page.tsx`, `useToast`, `ItemSheet.tsx`, `MenuExperience.tsx`, `Tapes.tsx`, `react`, `SailNav.tsx`, `trayStore.ts`, `[locale]/voices/page.tsx`, `MenuDesk.tsx`, `counter/actions.ts`, `security.ts`, `src/constants.ts`, `counter/layout.tsx`, `web/package.json`, `LiveRefresh.tsx`, `menu/route.ts`, `session.ts`, `reports/page.tsx`, `RecordFlow.tsx`, `toFaDigits`, `SignboardRoom.tsx`, `faNum`, `EngineRoom.tsx`, `Notebook.tsx`, `next.config.ts`, `route.tsx`, `ShopWindow.tsx`, `(payload)/layout.tsx`, `SectionGate.tsx`, `ref_vitest`, `site.ts`, `engine/page.tsx`, `engine/server.ts`, `config.ts`, `KeyBoard.tsx`, `views.tsx`?**
  _High betweenness centrality (0.274) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `passes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10080645161290322 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Gramophone.tsx`, `PhoneCorner.tsx`, `WaysTable.tsx`, `VoiceRecorder.tsx`, `mentions.ts`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `about/page.tsx`, `ForYou.tsx`, `games.ts`, `Crate.tsx`, `Rail.tsx`, `CardStamp.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `payload.ts`, `kit.tsx`, `ItemCard.tsx`, `[locale]/page.tsx`, `PricesRoom.tsx`, `useToast`, `ItemSheet.tsx`, `faNum`, `MenuExperience.tsx`, `Tapes.tsx`, `SailNav.tsx`, `trayStore.ts`, `MenuDesk.tsx`, `Booth.tsx`, `counter/actions.ts`, `requireStaff`, `src/constants.ts`, `counter/layout.tsx`, `web/package.json`, `LiveRefresh.tsx`, `RecordFlow.tsx`, `toFaDigits`, `SignboardRoom.tsx`, `faNum`, `EngineRoom.tsx`, `Insights.tsx`, `Notebook.tsx`, `ShopWindow.tsx`, `(payload)/layout.tsx`, `SectionOrder.tsx`, `notes.ts`, `engine/page.tsx`, `menu/queries.ts`, `config.ts`, `KeyBoard.tsx`, `views.tsx`?**
  _High betweenness centrality (0.139) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08636363636363636 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `passes.ts`, `mentions.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `about/page.tsx`, `boot.ts`, `Crate.tsx`, `toFaDigits`, `WritingDesk.tsx`, `[locale]/surveys/page.tsx`, `payload.ts`, `[locale]/page.tsx`, `PricesRoom.tsx`, `useToast`, `faNum`, `Tapes.tsx`, `[locale]/voices/page.tsx`, `home/data.ts`, `counter/actions.ts`, `requireStaff`, `security.ts`, `src/constants.ts`, `session.ts`, `SignboardRoom.tsx`, `faNum`, `Notebook.tsx`, `route.tsx`, `notes.ts`, `site.ts`, `engine/page.tsx`, `menu/queries.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._