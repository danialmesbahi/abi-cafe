# Graph Report - Abi Cafe  (2026-10-17)

## Corpus Check
- 476 files · ~263,485 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 79 file(s) not represented in the graph (top: .css 67, (none) 7, .example 2)

## Summary
- 2950 nodes · 8247 edges · 151 communities (121 shown, 30 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `71a6fedf`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- games.ts
- Gramophone.tsx
- PhoneCorner.tsx
- WaysTable.tsx
- VoiceRecorder.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SailNav.tsx
- keys.ts
- dependencies
- useHall.ts
- TicketBooth.tsx
- toFaDigits
- track
- engine.test.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- session.ts
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- PricesRoom.tsx
- counter/page.tsx
- Browse.tsx
- ItemSheet.tsx
- faNum
- PasswordForm.tsx
- surveys/queries.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- اتاق‌ها (staff rooms, one per door)
- Tapes.tsx
- react
- SurveyResults.tsx
- SailNav.tsx
- seed.ts
- Morning daily job (archive board, expire sold-out, roll up stats)
- trayStore.ts
- jsonld.tsx
- toFaDigits
- Voices.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- security.ts
- requireStaff
- KeyBoard.tsx
- contracts/package.json
- compilerOptions
- passes.ts
- [slug]/route.ts
- src/constants.ts
- gameToken.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- counter/layout.tsx
- web/package.json
- members/me/route.ts
- revalidate.ts
- keys.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- reports/page.tsx
- persian.ts
- pwa.ts
- RecordFlow.tsx
- کار تیمی (Team workflow guide)
- toFaDigits
- SignboardRoom.tsx
- Crate.tsx
- update.sh
- EngineRoom.tsx
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- site.ts
- next.config.ts
- demo-meals.ts
- route.tsx
- seo.ts
- contracts/src/index.ts
- (payload)/layout.tsx
- setup-password.sh
- tokens/package.json
- matchScore
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- dotenv
- TapeDeck.tsx
- TasksRoom.tsx
- ref_vitest
- ForYou.tsx
- formatPrice
- devDependencies
- engine/page.tsx
- shot.mjs
- qr.ts
- DoozTable.tsx
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- sitemap.ts
- migrations/index.ts
- @payloadcms/db-postgres
- MenuHero.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- install.sh
- @playwright/test
- engine/server.ts
- config.ts
- menu/constants.ts
- import-music.ts
- tokens/src/index.ts
- [...slug]/route.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- payload.config.ts
- install-git-hooks.sh
- AGENTS.md
- games.spec.ts
- cdn-mode.sh
- engine-setup.sh
- ModerationPanel.tsx
- SurveyRunner.tsx
- Never invent café facts (prices, address, hours)
- serverErrors.ts
- Dooz
- scripts
- Three-stamp login sheet (phone, code, name/face)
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
9. `MenuDesk()` - 40 edges
10. `holds()` - 38 edges

## Surprising Connections (you probably didn't know these)
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Communities (151 total, 30 thin omitted)

### Community 0 - "games.ts"
Cohesion: 0.12
Nodes (25): dynamic, GamesPage(), metadata, claim(), Door(), go(), ERRORS, GamesApp() (+17 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 3 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), InstaGlyph(), MapBand(), PEAKS, Phone() (+11 more)

### Community 4 - "VoiceRecorder.tsx"
Cohesion: 0.20
Nodes (17): analyse(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial(), MAX_MS (+9 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (35): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar (+27 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.12
Nodes (45): generateStaticParams(), getPayloadClient, saveWindowAction(), deleteStoryAction(), deleteCategoryAction(), saveCategoryAction(), saveItemAction(), addRecordAction() (+37 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.08
Nodes (36): ArticlePage(), authorLd(), generateMetadata(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, formatDate() (+28 more)

### Community 8 - "SailNav.tsx"
Cohesion: 0.17
Nodes (16): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+8 more)

### Community 9 - "keys.ts"
Cohesion: 0.10
Nodes (30): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), dynamic, KeysPage(), metadata, badgesAction(), BadgeContext, Badges, FrameGate() (+22 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "useHall.ts"
Cohesion: 0.24
Nodes (9): Closed, Invite, Line, Outgoing, Table, toList(), useHall(), connect() (+1 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (33): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+25 more)

### Community 13 - "toFaDigits"
Cohesion: 0.18
Nodes (21): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+13 more)

### Community 14 - "track"
Cohesion: 0.26
Nodes (10): flush(), flushTrack(), getSource(), optedOut(), queue, sessionId(), track(), KEPT (+2 more)

### Community 15 - "engine.test.ts"
Cohesion: 0.13
Nodes (11): closed, EngineLog, EngineRoom, DEFAULT_MODES, base32(), totpAt(), RFC-6238, RFC-6238 (+3 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (34): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+26 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.12
Nodes (23): announceCard(), CardFace(), ERRORS, MyCard(), Profile(), pick(), SignIn(), send() (+15 more)

### Community 20 - "session.ts"
Cohesion: 0.11
Nodes (26): dynamic, metadata, PricesPage(), ORIGIN, relativeUrl(), Sheet, DeskImage, toDeskImage() (+18 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.16
Nodes (15): HomePage(), revalidate, HarborHero(), HERO_ART, SpotlightWall(), Daypart, daypartNow(), DAYPARTS (+7 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.17
Nodes (25): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+17 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.05
Nodes (63): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), cleanHandle() (+55 more)

### Community 24 - "games/package.json"
Cohesion: 0.07
Nodes (28): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+20 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.12
Nodes (30): PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices, roundTo() (+22 more)

### Community 26 - "counter/page.tsx"
Cohesion: 0.10
Nodes (36): dynamic, metadata, art(), dayLine(), dynamic, HELLO, hourNow(), LINE (+28 more)

### Community 27 - "Browse.tsx"
Cohesion: 0.18
Nodes (18): Browse(), Finding, START, PublicVoice, anyHeard(), CALM, inSection(), matches() (+10 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.10
Nodes (32): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), Dots(), DownIcon(), flagOf() (+24 more)

### Community 29 - "faNum"
Cohesion: 0.08
Nodes (37): ExitIcon(), Leave(), LogoutKey(), faNum(), Sheet(), Toast, useDialog(), CategoryEditor() (+29 more)

### Community 30 - "PasswordForm.tsx"
Cohesion: 0.12
Nodes (22): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, setNameAction(), Eye() (+14 more)

### Community 31 - "surveys/queries.ts"
Cohesion: 0.20
Nodes (12): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+4 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.13
Nodes (29): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+21 more)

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
Cohesion: 0.18
Nodes (19): formatDuration(), RowFace(), PhotoView(), seekVoice, setVoiceSteps(), toggleVoice(), usePlayer(), Stage() (+11 more)

### Community 37 - "react"
Cohesion: 0.15
Nodes (8): metadata, NotFound(), TrackNotFound(), firstAnswer, heard(), LIVE_EVENT, LiveRefresh(), react

### Community 38 - "SurveyResults.tsx"
Cohesion: 0.70
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 39 - "SailNav.tsx"
Cohesion: 0.15
Nodes (13): CARD_EVENT, CardHint, readCardHint(), CardStamp(), HeaderShell(), NAV, NavKey, Move (+5 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (19): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+11 more)

### Community 43 - "jsonld.tsx"
Cohesion: 0.18
Nodes (11): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+3 more)

### Community 44 - "toFaDigits"
Cohesion: 0.06
Nodes (64): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+56 more)

### Community 45 - "Voices.ts"
Cohesion: 0.14
Nodes (12): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit, dropPhoto() (+4 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.04
Nodes (80): faMoney(), CategoryDraft, CategoryDraftInput, deleteItemAction(), deleteShelfAction(), first(), Flags, ItemDraft (+72 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.08
Nodes (37): ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay() (+29 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.17
Nodes (10): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+2 more)

### Community 49 - "security.ts"
Cohesion: 0.13
Nodes (16): dynamic, GET(), PURPOSES, downsample(), dynamic, maxDuration, AudioContainer, b64() (+8 more)

### Community 50 - "requireStaff"
Cohesion: 0.08
Nodes (41): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+33 more)

### Community 51 - "KeyBoard.tsx"
Cohesion: 0.12
Nodes (39): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+31 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "passes.ts"
Cohesion: 0.15
Nodes (16): dynamic, GET(), avatarOf(), Claim, claimPass(), currentPass(), GuestPass, guestTicket() (+8 more)

### Community 55 - "[slug]/route.ts"
Cohesion: 0.16
Nodes (30): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+22 more)

### Community 56 - "src/constants.ts"
Cohesion: 0.13
Nodes (23): getNotebook(), NoteSurvey, toDraft(), PublicQuestion, aggregateSurvey(), answersOf(), csvCell(), QuestionResult (+15 more)

### Community 57 - "gameToken.ts"
Cohesion: 0.23
Nodes (8): token(), until(), wait(), gamesSecret(), GuestClaims, sign(), signGuestToken(), verifyGuestToken()

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (16): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "counter/layout.tsx"
Cohesion: 0.11
Nodes (26): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+18 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "members/me/route.ts"
Cohesion: 0.16
Nodes (16): DELETE(), dynamic, GET(), dynamic, MePage(), metadata, sniffImage(), currentMember() (+8 more)

### Community 63 - "revalidate.ts"
Cohesion: 0.15
Nodes (18): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+10 more)

### Community 64 - "keys.ts"
Cohesion: 0.09
Nodes (26): SECURE_COOKIES, isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+18 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "reports/page.tsx"
Cohesion: 0.16
Nodes (16): dynamic, metadata, ReportsRoom(), Drizzle, getLogbook(), Logbook, Row, dayLabel() (+8 more)

### Community 68 - "persian.ts"
Cohesion: 0.21
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), toLatinDigits(), weekday (+2 more)

### Community 69 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.11
Nodes (20): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+12 more)

### Community 71 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 72 - "toFaDigits"
Cohesion: 0.25
Nodes (13): Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two() (+5 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "Crate.tsx"
Cohesion: 0.20
Nodes (14): reorderRecordsAction(), AddSheet(), Crate(), move(), RecordSheet(), toneOf(), TONES, Turntable() (+6 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (26): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+18 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "site.ts"
Cohesion: 0.15
Nodes (14): robots(), JoinPage(), metadata, metadata, revalidate, VoicesPage(), absolute(), ALT_URLS (+6 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 83 - "route.tsx"
Cohesion: 0.21
Nodes (14): asset(), Card, cardFor(), drawable(), GET(), Words(), generateMetadata(), MEAL_LABEL (+6 more)

### Community 84 - "seo.ts"
Cohesion: 0.15
Nodes (11): AboutPage(), generateMetadata(), revalidate, generateMetadata(), metadata, ORG_ID, og(), OG_IMAGE (+3 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (22): fakeReq(), revalidateSite, runAfterChange(), ANALYTICS_EVENTS, VOICE_MOODS, VOICE_THEMES, AVATARS, AvatarSlug (+14 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.16
Nodes (4): Args, Args, Args, @payloadcms/next

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 91 - "Hall"
Cohesion: 0.15
Nodes (10): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, Invite (+2 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 96 - "TapeDeck.tsx"
Cohesion: 0.19
Nodes (10): formatDayMonth(), DECK_LIGHT, DECK_WINDOW, Shared, MOOD_LABELS, MOOD_TAPE, PUBLIC_STATUSES, THEME_LABELS (+2 more)

### Community 97 - "TasksRoom.tsx"
Cohesion: 0.12
Nodes (23): dynamic, metadata, TasksPage(), tehranDate(), Kind, NoteIcon(), TaskIcon(), TasksRoom() (+15 more)

### Community 98 - "ref_vitest"
Cohesion: 0.17
Nodes (17): CounterMode, sectionOfPath(), counterModeNow(), G, guestModeNow(), keysIn(), modesNow(), pausedKeys() (+9 more)

### Community 99 - "ForYou.tsx"
Cohesion: 0.24
Nodes (10): Body(), ForYou(), mark(), mark(), markNoteAction(), seenNotesAction(), clock, date (+2 more)

### Community 100 - "formatPrice"
Cohesion: 0.24
Nodes (9): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+1 more)

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 103 - "engine/page.tsx"
Cohesion: 0.16
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 105 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 107 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 110 - "sitemap.ts"
Cohesion: 0.29
Nodes (9): manifest(), everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap() (+1 more)

### Community 113 - "MenuHero.tsx"
Cohesion: 0.24
Nodes (6): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote(), react-dom

### Community 114 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 117 - "@playwright/test"
Cohesion: 0.13
Nodes (9): pages, OWNED, adminApi(), BASE, isOn(), KEEPER, ROOMS, @axe-core/playwright (+1 more)

### Community 119 - "engine/server.ts"
Cohesion: 0.17
Nodes (25): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), device(), ENGINE_PATH, engineConfigured() (+17 more)

### Community 123 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 124 - "menu/constants.ts"
Cohesion: 0.11
Nodes (21): ChoiceGroupVM, Bean(), Cube(), CupDiagram(), ING, TasteMeter(), clamp(), Filter (+13 more)

### Community 125 - "import-music.ts"
Cohesion: 0.39
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 126 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 127 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "payload.config.ts"
Cohesion: 0.06
Nodes (56): href(), guardFields(), formatSlug(), slugField(), JOURNAL_LISTS, revalidateSite(), warmPage(), AnalyticsEvents (+48 more)

### Community 133 - "games.spec.ts"
Cohesion: 0.33
Nodes (3): codes, phone(), tag

### Community 137 - "ModerationPanel.tsx"
Cohesion: 0.40
Nodes (3): ACTIONS, VoiceDoc, @payloadcms/ui

### Community 138 - "SurveyRunner.tsx"
Cohesion: 0.20
Nodes (15): FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer() (+7 more)

### Community 143 - "Dooz"
Cohesion: 0.17
Nodes (10): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+2 more)

### Community 146 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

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
- **30 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `counter/page.tsx` to `games.ts`, `Gramophone.tsx`, `payload.config.ts`, `WaysTable.tsx`, `PhoneCorner.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `keys.ts`, `SurveyRunner.tsx`, `VoiceRecorder.tsx`, `serverErrors.ts`, `toFaDigits`, `track`, `TicketBooth.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `session.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `ItemSheet.tsx`, `faNum`, `PasswordForm.tsx`, `surveys/queries.ts`, `MenuExperience.tsx`, `Tapes.tsx`, `react`, `SailNav.tsx`, `trayStore.ts`, `toFaDigits`, `MenuDesk.tsx`, `requireStaff`, `KeyBoard.tsx`, `passes.ts`, `[slug]/route.ts`, `counter/layout.tsx`, `web/package.json`, `members/me/route.ts`, `reports/page.tsx`, `RecordFlow.tsx`, `toFaDigits`, `SignboardRoom.tsx`, `Crate.tsx`, `EngineRoom.tsx`, `site.ts`, `next.config.ts`, `route.tsx`, `seo.ts`, `(payload)/layout.tsx`, `SectionGate.tsx`, `TasksRoom.tsx`, `ref_vitest`, `engine/page.tsx`, `sitemap.ts`, `MenuHero.tsx`, `engine/server.ts`, `config.ts`?**
  _High betweenness centrality (0.254) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `games.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12473118279569892 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `games.ts`, `Gramophone.tsx`, `PhoneCorner.tsx`, `WaysTable.tsx`, `VoiceRecorder.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `keys.ts`, `SurveyRunner.tsx`, `useHall.ts`, `TicketBooth.tsx`, `ModerationPanel.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `session.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `counter/page.tsx`, `Browse.tsx`, `ItemSheet.tsx`, `faNum`, `PasswordForm.tsx`, `MenuExperience.tsx`, `Tapes.tsx`, `SurveyResults.tsx`, `SailNav.tsx`, `trayStore.ts`, `toFaDigits`, `MenuDesk.tsx`, `Booth.tsx`, `KeyBoard.tsx`, `counter/layout.tsx`, `web/package.json`, `RecordFlow.tsx`, `toFaDigits`, `SignboardRoom.tsx`, `Crate.tsx`, `EngineRoom.tsx`, `Insights.tsx`, `(payload)/layout.tsx`, `TapeDeck.tsx`, `TasksRoom.tsx`, `ForYou.tsx`, `engine/page.tsx`, `DoozTable.tsx`, `MenuHero.tsx`, `config.ts`, `menu/constants.ts`?**
  _High betweenness centrality (0.148) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08636363636363636 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `members/server.ts`, `journal/[slug]/page.tsx`, `keys.ts`, `TicketBooth.tsx`, `toFaDigits`, `WritingDesk.tsx`, `session.ts`, `[locale]/page.tsx`, `counter/page.tsx`, `Browse.tsx`, `PasswordForm.tsx`, `surveys/queries.ts`, `toFaDigits`, `MenuDesk.tsx`, `security.ts`, `requireStaff`, `KeyBoard.tsx`, `passes.ts`, `[slug]/route.ts`, `src/constants.ts`, `counter/layout.tsx`, `members/me/route.ts`, `reports/page.tsx`, `SignboardRoom.tsx`, `Crate.tsx`, `site.ts`, `TasksRoom.tsx`, `ForYou.tsx`, `formatPrice`, `engine/page.tsx`, `sitemap.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._