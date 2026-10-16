# Graph Report - Abi Cafe  (2026-10-17)

## Corpus Check
- 472 files · ~260,769 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 79 file(s) not represented in the graph (top: .css 67, (none) 7, .example 2)

## Summary
- 2913 nodes · 8161 edges · 152 communities (123 shown, 29 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 103 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bc26238a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- passes.ts
- Gramophone.tsx
- PhoneCorner.tsx
- Shell.tsx
- voices/data.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SailNav.tsx
- seo.ts
- dependencies
- games.ts
- TicketBooth.tsx
- toFaDigits
- Tapes.tsx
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
- Shell.tsx
- Tapes.tsx
- ItemSheet.tsx
- faNum
- PasswordForm.tsx
- Posts.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Morning daily job (archive board, expire sold-out, roll up stats)
- keys.ts
- track
- src/constants.ts
- SailNav.tsx
- seed.ts
- [locale]/layout.tsx
- trayStore.ts
- jsonld.tsx
- season.ts
- Voices.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- player.ts
- requireStaff
- KeyBoard.tsx
- contracts/package.json
- compilerOptions
- menu/queries.ts
- security.ts
- src/constants.ts
- HomeAsk.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- [locale]/layout.tsx
- web/package.json
- Dooz.ts
- revalidate.ts
- payload
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- reports/page.tsx
- games.ts
- pwa.ts
- RecordFlow.tsx
- کار تیمی (Team workflow guide)
- اتاق‌ها (staff rooms, one per door)
- SignboardRoom.tsx
- Crate.tsx
- update.sh
- EngineRoom.tsx
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- site.ts
- next.config.ts
- Hall.ts
- Users.ts
- games/actions.ts
- contracts/src/index.ts
- (payload)/layout.tsx
- setup-password.sh
- tokens/package.json
- counter/actions.ts
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- dotenv
- state.ts
- TasksRoom.tsx
- instagram.ts
- holds
- llms.ts
- devDependencies
- engine/page.tsx
- shot.mjs
- qr.ts
- payload.ts
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- proxy.ts
- migrations/index.ts
- @payloadcms/db-postgres
- boot.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- install.sh
- @playwright/test
- RichText.tsx
- config.ts
- engine/server.ts
- Notebook.tsx
- tokens/src/index.ts
- dependencies
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- Three-stamp login sheet (phone, code, name/face)
- install-git-hooks.sh
- AGENTS.md
- surveys/queries.ts
- cdn-mode.sh
- engine-setup.sh
- SurveyResults.tsx
- FirstAsk.tsx
- Never invent café facts (prices, address, hours)
- serverErrors.ts
- Dooz
- sitemap.ts
- devDependencies
- scripts
- qrcode
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 160 edges
2. `next` - 126 edges
3. `toFaDigits()` - 101 edges
4. `react` - 96 edges
5. `actor()` - 60 edges
6. `say()` - 55 edges
7. `faNum()` - 50 edges
8. `payload` - 44 edges
9. `MenuDesk()` - 41 edges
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

## Communities (152 total, 29 thin omitted)

### Community 0 - "passes.ts"
Cohesion: 0.16
Nodes (17): dynamic, GET(), avatarOf(), Claim, claimPass(), currentPass(), GuestPass, guestTicket() (+9 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.12
Nodes (29): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+21 more)

### Community 2 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (28): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+20 more)

### Community 3 - "Shell.tsx"
Cohesion: 0.14
Nodes (17): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+9 more)

### Community 4 - "voices/data.ts"
Cohesion: 0.11
Nodes (25): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), BoothVoice (+17 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (39): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac() (+31 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.12
Nodes (50): getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+42 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.15
Nodes (19): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar() (+11 more)

### Community 8 - "SailNav.tsx"
Cohesion: 0.19
Nodes (16): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+8 more)

### Community 9 - "seo.ts"
Cohesion: 0.20
Nodes (8): metadata, generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), OG_IMAGE, OpenGraph, getSurveyBySlug()

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "games.ts"
Cohesion: 0.10
Nodes (29): Invite, centre(), DoozState, DoozTable(), Player, Tag(), GuestPass, GameGlyph() (+21 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.16
Nodes (18): Ticket, at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip(), QrGlyph() (+10 more)

### Community 13 - "toFaDigits"
Cohesion: 0.17
Nodes (23): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+15 more)

### Community 14 - "Tapes.tsx"
Cohesion: 0.17
Nodes (18): formatDuration(), Browse(), Finding, RowFace(), START, anyHeard(), CALM, inSection() (+10 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.09
Nodes (23): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), AnalyticsEvents, Authors, group, JournalCategories, Tags, GamePasses, MEDIA_KEYS (+15 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (38): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+30 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.08
Nodes (35): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+27 more)

### Community 20 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, toLatinDigits(), weekday, slugify()

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.15
Nodes (17): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, HarborHero(), HERO_ART, SpotlightWall(), Daypart (+9 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.14
Nodes (28): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+20 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.11
Nodes (32): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+24 more)

### Community 26 - "Shell.tsx"
Cohesion: 0.15
Nodes (24): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+16 more)

### Community 27 - "Tapes.tsx"
Cohesion: 0.19
Nodes (17): formatDayMonth(), PhotoView(), seekVoice, setVoiceSteps(), toggleVoice(), Stage(), DECK_LIGHT, DECK_WINDOW (+9 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.08
Nodes (43): toFaDigits(), Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), Dots(), DownIcon() (+35 more)

### Community 29 - "faNum"
Cohesion: 0.11
Nodes (28): faMoney(), faNum(), Sheet(), DeskShelf, CategoryEditor(), fresh(), newOption(), Shelves() (+20 more)

### Community 30 - "PasswordForm.tsx"
Cohesion: 0.12
Nodes (25): dynamic, MePage(), metadata, Eye(), JsFlag(), ExitIcon(), Leave(), LogoutKey() (+17 more)

### Community 31 - "Posts.ts"
Cohesion: 0.14
Nodes (14): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+6 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.10
Nodes (36): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+28 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (12): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+4 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 36 - "keys.ts"
Cohesion: 0.14
Nodes (19): guardFields(), Door, doorsFor(), fa(), rank(), Room, ROOMS, roomsOf() (+11 more)

### Community 37 - "track"
Cohesion: 0.18
Nodes (14): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+6 more)

### Community 38 - "src/constants.ts"
Cohesion: 0.14
Nodes (23): Answers, Final(), Question(), Stage, SurveyRunner(), analyse(), fetchToken(), peaksFromLevels() (+15 more)

### Community 39 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "[locale]/layout.tsx"
Cohesion: 0.13
Nodes (16): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+8 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.15
Nodes (20): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+12 more)

### Community 43 - "jsonld.tsx"
Cohesion: 0.11
Nodes (29): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+21 more)

### Community 44 - "season.ts"
Cohesion: 0.06
Nodes (63): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+55 more)

### Community 45 - "Voices.ts"
Cohesion: 0.13
Nodes (16): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, MOOD_ORDER, PUBLIC_STATUSES (+8 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (64): Desk, DeskCategory, DeskItem, blank(), Filters, GAPS, Has(), HasIcon (+56 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.09
Nodes (29): ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay() (+21 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.11
Nodes (16): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+8 more)

### Community 49 - "player.ts"
Cohesion: 0.17
Nodes (20): AudioKind, el(), getAnalyser(), idle(), initial, listeners, nextTrack(), prevTrack() (+12 more)

### Community 50 - "requireStaff"
Cohesion: 0.07
Nodes (50): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+42 more)

### Community 51 - "KeyBoard.tsx"
Cohesion: 0.20
Nodes (18): dynamic, KeysPage(), metadata, Face(), KeyBoard(), label(), NewPersonSheet(), ordered() (+10 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "menu/queries.ts"
Cohesion: 0.19
Nodes (11): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), DietTag, Ingredient, isSoldOut() (+3 more)

### Community 55 - "security.ts"
Cohesion: 0.10
Nodes (48): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+40 more)

### Community 56 - "src/constants.ts"
Cohesion: 0.15
Nodes (20): getNotebook(), NoteSurvey, toDraft(), aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow (+12 more)

### Community 57 - "HomeAsk.tsx"
Cohesion: 0.17
Nodes (18): HomeAsk(), instaWay(), art(), Facts(), InstaGlyph(), MapBand(), Phone(), Tile() (+10 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "[locale]/layout.tsx"
Cohesion: 0.18
Nodes (14): generateMetadata(), SiteLayout(), viewport, isLocale(), websiteJsonLd(), swUrl(), ErrorWatch(), getPriceRange (+6 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "Dooz.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 63 - "revalidate.ts"
Cohesion: 0.12
Nodes (24): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+16 more)

### Community 64 - "payload"
Cohesion: 0.10
Nodes (18): Item, MEALS, formatSlug(), slugField(), MenuCategories, DAILY, MenuItems, PriceChanges (+10 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.18
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "reports/page.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 68 - "games.ts"
Cohesion: 0.15
Nodes (18): JoinPage(), metadata, dynamic, GamesPage(), metadata, gamesUrl(), claim(), Door() (+10 more)

### Community 69 - "pwa.ts"
Cohesion: 0.21
Nodes (11): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+3 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (23): metadata, RecordPage(), uploadWithProgress(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+15 more)

### Community 71 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 72 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.30
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "Crate.tsx"
Cohesion: 0.22
Nodes (16): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+8 more)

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

### Community 80 - "site.ts"
Cohesion: 0.12
Nodes (18): robots(), AboutPage(), revalidate, metadata, revalidate, VoicesPage(), breadcrumbJsonLd(), cafeJsonLd() (+10 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "Hall.ts"
Cohesion: 0.29
Nodes (6): Guest, GuestT, HALL_CHANNEL, HallState, GAMES, @colyseus/schema

### Community 83 - "Users.ts"
Cohesion: 0.22
Nodes (10): SECURE_COOKIES, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL (+2 more)

### Community 84 - "games/actions.ts"
Cohesion: 0.27
Nodes (13): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, ticketOf(), TicketState, joinBase(), joinUrl() (+5 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (24): token(), until(), wait(), QuestionShape, VOICE_MOODS, sign(), signGuestToken(), verifyGuestToken() (+16 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "counter/actions.ts"
Cohesion: 0.16
Nodes (26): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+18 more)

### Community 91 - "Hall"
Cohesion: 0.23
Nodes (4): clear(), Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 96 - "state.ts"
Cohesion: 0.21
Nodes (13): manifest(), GuestMode, ensureEngine(), guestMode(), offSections(), counterModeNow(), G, guestModeNow() (+5 more)

### Community 97 - "TasksRoom.tsx"
Cohesion: 0.09
Nodes (35): tehranDate(), Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction() (+27 more)

### Community 98 - "instagram.ts"
Cohesion: 0.30
Nodes (9): GET(), revalidate, cleanHandle(), decode(), getInstagramAvatar(), getInstagramProfile(), InstagramProfile, meta() (+1 more)

### Community 99 - "holds"
Cohesion: 0.14
Nodes (21): allow(), allowField(), holdsWorking(), isStaff(), nobody(), publishedOrStaff(), staffField(), userOf() (+13 more)

### Community 100 - "llms.ts"
Cohesion: 0.24
Nodes (9): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+1 more)

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 103 - "engine/page.tsx"
Cohesion: 0.16
Nodes (13): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+5 more)

### Community 105 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 107 - "payload.ts"
Cohesion: 0.11
Nodes (29): asMedia(), MediaLike, ORIGIN, relativeUrl(), thumb(), DeskImage, getDesk(), toDeskImage() (+21 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 110 - "proxy.ts"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 113 - "boot.ts"
Cohesion: 0.20
Nodes (14): bootEngine(), forcedOff(), storedModes(), withCeiling(), closed, EngineLog, EngineRoom, cleanModes() (+6 more)

### Community 114 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 117 - "@playwright/test"
Cohesion: 0.11
Nodes (10): pages, codes, tag, adminApi(), BASE, isOn(), KEEPER, ROOMS (+2 more)

### Community 119 - "RichText.tsx"
Cohesion: 0.24
Nodes (8): Embed(), parseEmbed(), Provider, BlockNode, converters(), FigureFields, GalleryFields, QAFields

### Community 123 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 124 - "engine/server.ts"
Cohesion: 0.18
Nodes (17): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+9 more)

### Community 125 - "Notebook.tsx"
Cohesion: 0.19
Nodes (12): DraftQuestion, QType, blankQ(), Builder(), dayOf(), Notebook(), setStatus(), pct() (+4 more)

### Community 126 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 127 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 133 - "surveys/queries.ts"
Cohesion: 0.31
Nodes (7): metadata, revalidate, SurveysPage(), getOpenSurveys(), isSurveyOpen(), PublicQuestion, toPublicSurvey()

### Community 137 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 138 - "FirstAsk.tsx"
Cohesion: 0.38
Nodes (7): FirstAsk(), ASKABLE, handOffFirstAnswer(), SavedSurvey, surveyDoneKey(), surveyStoreKey(), AnswerValue

### Community 144 - "sitemap.ts"
Cohesion: 0.39
Nodes (7): everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap()

### Community 145 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 146 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 147 - "qrcode"
Cohesion: 0.40
Nodes (3): qrcode, bytes, require

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 918 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **29 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `requireStaff` to `passes.ts`, `Gramophone.tsx`, `PhoneCorner.tsx`, `Shell.tsx`, `surveys/queries.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `members/server.ts`, `seo.ts`, `SailNav.tsx`, `FirstAsk.tsx`, `serverErrors.ts`, `toFaDigits`, `TicketBooth.tsx`, `sitemap.ts`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `Shell.tsx`, `Tapes.tsx`, `ItemSheet.tsx`, `PasswordForm.tsx`, `MenuExperience.tsx`, `track`, `src/constants.ts`, `SailNav.tsx`, `[locale]/layout.tsx`, `trayStore.ts`, `jsonld.tsx`, `season.ts`, `MenuDesk.tsx`, `KeyBoard.tsx`, `security.ts`, `HomeAsk.tsx`, `[locale]/layout.tsx`, `web/package.json`, `revalidate.ts`, `reports/page.tsx`, `games.ts`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Crate.tsx`, `EngineRoom.tsx`, `site.ts`, `next.config.ts`, `games/actions.ts`, `(payload)/layout.tsx`, `counter/actions.ts`, `SectionGate.tsx`, `state.ts`, `TasksRoom.tsx`, `engine/page.tsx`, `payload.ts`, `proxy.ts`, `config.ts`, `engine/server.ts`, `Notebook.tsx`?**
  _High betweenness centrality (0.243) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12477718360071301 - nodes in this community are weakly interconnected._
- **Why does `react` connect `trayStore.ts` to `Gramophone.tsx`, `PhoneCorner.tsx`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `SurveyResults.tsx`, `FirstAsk.tsx`, `games.ts`, `TicketBooth.tsx`, `Tapes.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `Shell.tsx`, `Tapes.tsx`, `ItemSheet.tsx`, `faNum`, `PasswordForm.tsx`, `MenuExperience.tsx`, `track`, `src/constants.ts`, `SailNav.tsx`, `[locale]/layout.tsx`, `jsonld.tsx`, `season.ts`, `MenuDesk.tsx`, `Booth.tsx`, `player.ts`, `requireStaff`, `KeyBoard.tsx`, `menu/queries.ts`, `HomeAsk.tsx`, `[locale]/layout.tsx`, `web/package.json`, `games.ts`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Crate.tsx`, `EngineRoom.tsx`, `Insights.tsx`, `(payload)/layout.tsx`, `counter/actions.ts`, `TasksRoom.tsx`, `engine/page.tsx`, `payload.ts`, `RichText.tsx`, `config.ts`, `Notebook.tsx`?**
  _High betweenness centrality (0.153) - this node is a cross-community bridge._
- **Should `PhoneCorner.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11827956989247312 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `passes.ts`, `voices/data.ts`, `members/server.ts`, `surveys/queries.ts`, `journal/[slug]/page.tsx`, `seo.ts`, `toFaDigits`, `sitemap.ts`, `WritingDesk.tsx`, `[locale]/page.tsx`, `PricesRoom.tsx`, `Shell.tsx`, `PasswordForm.tsx`, `keys.ts`, `jsonld.tsx`, `season.ts`, `requireStaff`, `KeyBoard.tsx`, `menu/queries.ts`, `security.ts`, `src/constants.ts`, `[locale]/layout.tsx`, `SignboardRoom.tsx`, `Crate.tsx`, `games/actions.ts`, `counter/actions.ts`, `TasksRoom.tsx`, `llms.ts`, `engine/page.tsx`, `payload.ts`, `boot.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._