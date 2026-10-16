# Graph Report - Abi Cafe  (2026-10-17)

## Corpus Check
- 475 files · ~262,257 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 79 file(s) not represented in the graph (top: .css 67, (none) 7, .example 2)

## Summary
- 2942 nodes · 8226 edges · 156 communities (127 shown, 29 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 103 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `929338e0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- passes.ts
- Gramophone.tsx
- PhoneCorner.tsx
- ShopWindow.tsx
- persian.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SailNav.tsx
- surveys/queries.ts
- dependencies
- games.ts
- games/actions.ts
- toFaDigits
- TapeDeck.tsx
- payload.config.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- access.ts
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
- route.tsx
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- اتاق‌ها (staff rooms, one per door)
- keys.ts
- track
- src/constants.ts
- SailNav.tsx
- seed.ts
- fonts.ts
- trayStore.ts
- card/shape.ts
- toFaDigits
- Voices.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- views.tsx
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
- counter/layout.tsx
- web/package.json
- Dooz.ts
- revalidate.ts
- revalidate.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- reports/page.tsx
- toFaDigits
- pwa.ts
- RecordFlow.tsx
- کار تیمی (Team workflow guide)
- SeasonFeature.tsx
- SignboardRoom.tsx
- Crate.tsx
- update.sh
- EngineRoom.tsx
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- site.ts
- next.config.ts
- jalali.ts
- holds
- WaysTable.tsx
- contracts/src/index.ts
- (payload)/layout.tsx
- setup-password.sh
- tokens/package.json
- getStaff
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- dotenv
- sitemap.ts
- TasksRoom.tsx
- instagram.ts
- members/collections.ts
- formatPrice
- devDependencies
- engine/page.tsx
- shot.mjs
- qr.ts
- session.ts
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- state.ts
- migrations/index.ts
- @payloadcms/db-postgres
- boot.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- install.sh
- @playwright/test
- engine/server.ts
- config.ts
- menu/constants.ts
- Notebook.tsx
- tokens/src/index.ts
- dependencies
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- Posts.ts
- install-git-hooks.sh
- AGENTS.md
- voices/data.ts
- cdn-mode.sh
- engine-setup.sh
- SurveyResults.tsx
- SurveyRunner.tsx
- payload
- serverErrors.ts
- Dooz
- Morning daily job (archive board, expire sold-out, roll up stats)
- devDependencies
- scripts
- Hall.ts
- FlavorMap.tsx
- SeasonLayer.tsx
- LiveRefresh.tsx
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
9. `MenuDesk()` - 41 edges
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

## Communities (156 total, 29 thin omitted)

### Community 0 - "passes.ts"
Cohesion: 0.11
Nodes (25): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+17 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "PhoneCorner.tsx"
Cohesion: 0.14
Nodes (20): formatDuration(), TapeCard(), BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt() (+12 more)

### Community 3 - "ShopWindow.tsx"
Cohesion: 0.13
Nodes (20): daysBetween(), getShelf(), idOf(), Pick, SeasonSheet, Shelf, thumb(), Window (+12 more)

### Community 4 - "persian.ts"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (38): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+30 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.12
Nodes (47): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, Story, CategoryDraft, CategoryDraftInput, deleteCategoryAction() (+39 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (29): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar() (+21 more)

### Community 8 - "SailNav.tsx"
Cohesion: 0.18
Nodes (16): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+8 more)

### Community 9 - "surveys/queries.ts"
Cohesion: 0.26
Nodes (10): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys(), getSurveyBySlug(), isSurveyOpen(), PublicQuestion (+2 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (39): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+31 more)

### Community 12 - "games/actions.ts"
Cohesion: 0.20
Nodes (16): issuePassesAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, issue(), oneMore() (+8 more)

### Community 13 - "toFaDigits"
Cohesion: 0.19
Nodes (23): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+15 more)

### Community 14 - "TapeDeck.tsx"
Cohesion: 0.18
Nodes (12): DECK_LIGHT, DECK_WINDOW, Shared, MOOD_ORDER, MOOD_TAPE, THEME_LABELS, VoiceStatus, PublicVoice (+4 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.13
Nodes (15): Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom, MEDIA_KEYS (+7 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (36): openStoryAction(), saveStoryAction(), Block, blockNode(), el(), FigureImage, imageOf(), Lex (+28 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.09
Nodes (31): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+23 more)

### Community 20 - "access.ts"
Cohesion: 0.21
Nodes (13): AnalyticsEvents, pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+5 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.15
Nodes (16): generateMetadata(), HomePage(), revalidate, HarborHero(), HERO_ART, SpotlightWall(), Daypart, daypartNow() (+8 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.15
Nodes (26): lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks(), needsChoice() (+18 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.07
Nodes (50): GET(), outboundFetch(), proxyAgent(), ApiMedia, currentToken(), feedFile(), getInstagramFeed(), httpsUrl() (+42 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.14
Nodes (26): isMissing(), parseThousands(), Prices, roundTo(), showThousands(), Bulk, dayOf(), Extras (+18 more)

### Community 26 - "Shell.tsx"
Cohesion: 0.10
Nodes (32): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+24 more)

### Community 27 - "Tapes.tsx"
Cohesion: 0.13
Nodes (32): Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps(), toggleVoice() (+24 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (29): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), Dots(), DownIcon(), flagOf() (+21 more)

### Community 29 - "faNum"
Cohesion: 0.08
Nodes (46): replacePassAction(), revokePassAction(), at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip() (+38 more)

### Community 30 - "PasswordForm.tsx"
Cohesion: 0.10
Nodes (25): dynamic, MePage(), metadata, LoginResult, PasswordResult, Eye(), JsFlag(), ExitIcon() (+17 more)

### Community 31 - "route.tsx"
Cohesion: 0.12
Nodes (23): asset(), Card, cardFor(), drawable(), GET(), Words(), generateMetadata(), MEAL_LABEL (+15 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.10
Nodes (30): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+22 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 36 - "keys.ts"
Cohesion: 0.16
Nodes (17): dynamic, metadata, Door, doorsFor(), fa(), rank(), Room, ROOMS (+9 more)

### Community 37 - "track"
Cohesion: 0.18
Nodes (14): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+6 more)

### Community 38 - "src/constants.ts"
Cohesion: 0.20
Nodes (17): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+9 more)

### Community 39 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (19): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+11 more)

### Community 43 - "card/shape.ts"
Cohesion: 0.33
Nodes (8): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord()

### Community 44 - "toFaDigits"
Cohesion: 0.14
Nodes (29): addMonths(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), monthsRange(), toJalali(), fa(), LENGTHS (+21 more)

### Community 45 - "Voices.ts"
Cohesion: 0.16
Nodes (12): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, PUBLIC_STATUSES, VOICE_STATUS (+4 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (44): DeskShelf, blank(), Filters, GAPS, Has(), HasIcon, hourFa(), ING (+36 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.10
Nodes (28): ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay() (+20 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.11
Nodes (16): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+8 more)

### Community 49 - "views.tsx"
Cohesion: 0.18
Nodes (16): Desk, DeskCategory, DeskItem, BadgesView(), clamp(), FlavorView(), at(), Hours() (+8 more)

### Community 50 - "requireStaff"
Cohesion: 0.09
Nodes (39): ClosedRoom(), dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic (+31 more)

### Community 51 - "KeyBoard.tsx"
Cohesion: 0.10
Nodes (47): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction() (+39 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "menu/queries.ts"
Cohesion: 0.20
Nodes (12): ChoiceGroupVM, SeasonPick, Menu, DietTag, Ingredient, Ink, Meal, MealNow (+4 more)

### Community 55 - "security.ts"
Cohesion: 0.09
Nodes (53): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+45 more)

### Community 56 - "src/constants.ts"
Cohesion: 0.21
Nodes (14): getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell(), QuestionResult (+6 more)

### Community 57 - "HomeAsk.tsx"
Cohesion: 0.23
Nodes (11): HomeAsk(), instaWay(), Way, isAskable(), PublicSurvey, googleMapsReview(), instagramDm(), MAP_HOSTS (+3 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "counter/layout.tsx"
Cohesion: 0.20
Nodes (15): CounterLayout(), metadata, viewport, SiteLayout(), websiteJsonLd(), swUrl(), FrameGate(), Frame() (+7 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "Dooz.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 63 - "revalidate.ts"
Cohesion: 0.16
Nodes (18): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+10 more)

### Community 64 - "revalidate.ts"
Cohesion: 0.13
Nodes (15): href(), bumpLive(), markChanged(), JOURNAL_LISTS, revalidateSite(), warmPage(), MenuChoices, SLEEVE_TONES (+7 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "reports/page.tsx"
Cohesion: 0.16
Nodes (16): dynamic, metadata, ReportsRoom(), Drizzle, getLogbook(), Logbook, Row, dayLabel() (+8 more)

### Community 68 - "toFaDigits"
Cohesion: 0.15
Nodes (15): metadata, revalidate, SurveysPage(), ARABIC_TO_PERSIAN, formatDayMonth(), jalaliLong, jalaliShort, normalizeFa() (+7 more)

### Community 69 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (28): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+20 more)

### Community 71 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+7 more)

### Community 72 - "SeasonFeature.tsx"
Cohesion: 0.29
Nodes (11): Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), seasonRowClass, SeasonTile(), two(), useDepth() (+3 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "Crate.tsx"
Cohesion: 0.22
Nodes (15): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet(), Crate() (+7 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "EngineRoom.tsx"
Cohesion: 0.13
Nodes (25): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+17 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "site.ts"
Cohesion: 0.10
Nodes (19): robots(), AboutPage(), revalidate, metadata, revalidate, VoicesPage(), cafeJsonLd(), DAY_MAP (+11 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "jalali.ts"
Cohesion: 0.38
Nodes (12): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+4 more)

### Community 83 - "holds"
Cohesion: 0.14
Nodes (18): isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+10 more)

### Community 84 - "WaysTable.tsx"
Cohesion: 0.50
Nodes (7): art(), Facts(), InstaGlyph(), MapBand(), Phone(), Tile(), WaysTable()

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (24): token(), until(), wait(), getMenu, QuestionShape, sign(), signGuestToken(), verifyGuestToken() (+16 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "getStaff"
Cohesion: 0.32
Nodes (7): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), waitingVoices(), getStaff

### Community 91 - "Hall"
Cohesion: 0.23
Nodes (4): clear(), Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.17
Nodes (12): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+4 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 96 - "sitemap.ts"
Cohesion: 0.29
Nodes (9): manifest(), everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap() (+1 more)

### Community 97 - "TasksRoom.tsx"
Cohesion: 0.10
Nodes (33): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+25 more)

### Community 98 - "instagram.ts"
Cohesion: 0.30
Nodes (9): GET(), revalidate, cleanHandle(), decode(), getInstagramAvatar(), getInstagramProfile(), InstagramProfile, meta() (+1 more)

### Community 99 - "members/collections.ts"
Cohesion: 0.14
Nodes (11): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+3 more)

### Community 100 - "formatPrice"
Cohesion: 0.20
Nodes (13): GET(), revalidate, GET(), revalidate, generateMetadata(), formatPrice(), hoursLine(), llmsText() (+5 more)

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 103 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 105 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 107 - "session.ts"
Cohesion: 0.10
Nodes (33): dynamic, JournalRoom(), metadata, dynamic, metadata, PricesPage(), asMedia(), MediaLike (+25 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 110 - "state.ts"
Cohesion: 0.14
Nodes (20): CounterMode, DEFAULT_MODES, GuestMode, sectionOfPath(), counterModeNow(), G, guestModeNow(), keysIn() (+12 more)

### Community 113 - "boot.ts"
Cohesion: 0.40
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 114 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 117 - "@playwright/test"
Cohesion: 0.10
Nodes (12): pages, OWNED, codes, phone(), tag, adminApi(), BASE, isOn() (+4 more)

### Community 119 - "engine/server.ts"
Cohesion: 0.23
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 123 - "config.ts"
Cohesion: 0.13
Nodes (15): viewport, defaultLocale, Locale, localeMeta, locales, useSitePath(), OG_IMAGE, AnalyticsTracker() (+7 more)

### Community 124 - "menu/constants.ts"
Cohesion: 0.19
Nodes (12): formatSlug(), slugField(), MenuCategories, DAILY, MenuItems, DIET_TAGS, EMBLEM_ART, EMBLEMS (+4 more)

### Community 125 - "Notebook.tsx"
Cohesion: 0.19
Nodes (15): useToast(), saveSurveyAction(), setSurveyStatusAction(), SurveyWords, toBlocks(), TYPES, DraftQuestion, blankQ() (+7 more)

### Community 126 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 127 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "Posts.ts"
Cohesion: 0.15
Nodes (12): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit, Posts (+4 more)

### Community 133 - "voices/data.ts"
Cohesion: 0.17
Nodes (10): BoothVoice, NO_STATS, tehranDay, VoiceStats, VoiceStatus, Findable, hays, Shelf (+2 more)

### Community 137 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 138 - "SurveyRunner.tsx"
Cohesion: 0.13
Nodes (22): FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer() (+14 more)

### Community 139 - "payload"
Cohesion: 0.19
Nodes (9): Item, MEALS, guardFields(), PRESETS, group, HomePage, SiteSettings, HOME_SECTION_LABELS (+1 more)

### Community 144 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 145 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 146 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 147 - "Hall.ts"
Cohesion: 0.29
Nodes (6): Guest, GuestT, HALL_CHANNEL, HallState, GAMES, @colyseus/schema

### Community 148 - "FlavorMap.tsx"
Cohesion: 0.47
Nodes (4): clamp(), Filter, FlavorMap(), toPos()

### Community 151 - "LiveRefresh.tsx"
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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 926 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **29 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Shell.tsx` to `passes.ts`, `Gramophone.tsx`, `PhoneCorner.tsx`, `ShopWindow.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `surveys/queries.ts`, `SurveyRunner.tsx`, `serverErrors.ts`, `toFaDigits`, `games/actions.ts`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `LiveRefresh.tsx`, `Tapes.tsx`, `ItemSheet.tsx`, `faNum`, `PasswordForm.tsx`, `route.tsx`, `MenuExperience.tsx`, `keys.ts`, `track`, `src/constants.ts`, `SailNav.tsx`, `fonts.ts`, `trayStore.ts`, `MenuDesk.tsx`, `views.tsx`, `requireStaff`, `KeyBoard.tsx`, `security.ts`, `counter/layout.tsx`, `web/package.json`, `revalidate.ts`, `reports/page.tsx`, `toFaDigits`, `RecordFlow.tsx`, `SeasonFeature.tsx`, `SignboardRoom.tsx`, `Crate.tsx`, `EngineRoom.tsx`, `site.ts`, `next.config.ts`, `WaysTable.tsx`, `(payload)/layout.tsx`, `getStaff`, `SectionGate.tsx`, `sitemap.ts`, `TasksRoom.tsx`, `engine/page.tsx`, `session.ts`, `state.ts`, `engine/server.ts`, `config.ts`, `Notebook.tsx`?**
  _High betweenness centrality (0.232) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `passes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1053763440860215 - nodes in this community are weakly interconnected._
- **Why does `react` connect `PasswordForm.tsx` to `Gramophone.tsx`, `PhoneCorner.tsx`, `ShopWindow.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `SurveyResults.tsx`, `SurveyRunner.tsx`, `games.ts`, `TapeDeck.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `FlavorMap.tsx`, `SeasonLayer.tsx`, `ItemCard.tsx`, `[locale]/page.tsx`, `LiveRefresh.tsx`, `PricesRoom.tsx`, `Shell.tsx`, `Tapes.tsx`, `ItemSheet.tsx`, `faNum`, `route.tsx`, `MenuExperience.tsx`, `track`, `src/constants.ts`, `SailNav.tsx`, `trayStore.ts`, `MenuDesk.tsx`, `Booth.tsx`, `views.tsx`, `KeyBoard.tsx`, `menu/queries.ts`, `counter/layout.tsx`, `web/package.json`, `RecordFlow.tsx`, `SeasonFeature.tsx`, `SignboardRoom.tsx`, `Crate.tsx`, `EngineRoom.tsx`, `Insights.tsx`, `WaysTable.tsx`, `(payload)/layout.tsx`, `TasksRoom.tsx`, `formatPrice`, `engine/page.tsx`, `session.ts`, `config.ts`, `Notebook.tsx`?**
  _High betweenness centrality (0.147) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08636363636363636 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `passes.ts`, `ShopWindow.tsx`, `voices/data.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `surveys/queries.ts`, `games/actions.ts`, `toFaDigits`, `TapeDeck.tsx`, `WritingDesk.tsx`, `[locale]/page.tsx`, `faNum`, `PasswordForm.tsx`, `route.tsx`, `keys.ts`, `requireStaff`, `KeyBoard.tsx`, `menu/queries.ts`, `security.ts`, `src/constants.ts`, `reports/page.tsx`, `SignboardRoom.tsx`, `Crate.tsx`, `site.ts`, `getStaff`, `sitemap.ts`, `TasksRoom.tsx`, `formatPrice`, `engine/page.tsx`, `session.ts`, `boot.ts`, `engine/server.ts`, `Notebook.tsx`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._