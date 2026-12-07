# Graph Report - Abi Cafe - Shifts  (2026-12-07)

## Corpus Check
- 610 files · ~361,651 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 95 file(s) not represented in the graph (top: .css 82, (none) 9, .example 2)

## Summary
- 3906 nodes · 11529 edges · 182 communities (141 shown, 41 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 139 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a34918a4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Stats.tsx
- Gramophone.tsx
- menu/actions.ts
- preview-main.mjs
- MusicRoom.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- attendanceActions.ts
- instagramFeed.ts
- dependencies
- games.ts
- games/actions.ts
- menu/constants.ts
- TableRoom.tsx
- counter/page.tsx
- compilerOptions
- PageLoading
- WritingDesk.tsx
- route.tsx
- TodayBoard.tsx
- [locale]/page.tsx
- WaysTable.tsx
- shifts/actions.ts
- games/package.json
- PricesRoom.tsx
- TodayBoard.tsx
- toFaDigits
- ItemSheet.tsx
- MenuExperience.tsx
- ItemRow.tsx
- Dooz.ts
- apps_web_src_modules_counter_components_counter_module
- CLAUDE.md (project instructions for Claude)
- menu/queries.ts
- surveys/queries.ts
- Rail.tsx
- MenuDesk.tsx
- counter/layout.tsx
- ShopWindow.tsx
- engine/server.ts
- globals.ts
- trayStore.ts
- tokens/src/index.ts
- VoiceRecorder.tsx
- [locale]/layout.tsx
- MenuDesk.tsx
- Surveys.ts
- Shelves.tsx
- tags.ts
- next
- PhoneCorner.tsx
- views.tsx
- compilerOptions
- ShiftRoom.tsx
- menu/queries.ts
- Tapes.tsx
- session.ts
- PhoneCorner.tsx
- player.ts
- views.tsx
- web/package.json
- payload.config.ts
- menu/route.ts
- server-only
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- browser.sh
- helpers.ts
- faNum
- RecordFlow.tsx
- members/collections.ts
- config.ts
- footerPages.ts
- کار تیمی (Team workflow guide)
- qr.ts
- update.sh
- Composer.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- games/package.json
- Dooz
- [locale]/menu/page.tsx
- find.ts
- Browse.tsx
- state.ts
- demo-voices.ts
- [locale]/page.tsx
- run.sh
- setup-password.sh
- migrations/index.ts
- toFaDigits
- serverErrors.ts
- Hall.ts
- menu/[slug]/page.tsx
- ping/route.ts
- environment.ts
- track
- instagram.ts
- passes.ts
- read.mjs
- EngineRoom.tsx
- engine/server.ts
- MyCard.tsx
- SurveyDesk.tsx
- instagram.ts
- Posts.ts
- relativeUrl
- [locale]/layout.tsx
- سرور آنلاین سایت (در حال ساخت)
- surveys/data.ts
- useInstall.ts
- dependencies
- اتاق‌ها (staff rooms, one per door)
- SignboardRoom.tsx
- ref_path
- [locale]/menu/page.tsx
- seo-round2.test.ts
- TicketBooth.tsx
- SurveyResults.tsx
- Architecture doc
- devDependencies
- read.mjs
- persian.ts
- SurveyDesk.tsx
- دفتر شیفت و حضور کافه
- qrcode
- @payloadcms/db-postgres
- voices/actions.ts
- ipad.cjs
- react
- HourPicks.tsx
- music-tags.test.ts
- offSections
- tokens/src/index.ts
- keep-demo.ps1
- Picture.tsx
- ref_node_fs
- HeldPage.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- keys.ts
- devDependencies
- shortCaption
- browser-seed.ts
- ModerationPanel.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- Three-stamp login sheet (phone, code, name/face)
- 20261029_115200_v25a_menu_emblems_tags.ts
- 20261101_002200_v27_cafe_tables.ts
- 20261101_002201_v27a_tables_key.ts
- 20261102_233138_v28a_drink_ingredients.ts
- 20261110_105248_v38_tax_percent.ts
- 20261205_000000_v41_staff_attendance.ts

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 179 edges
2. `toFaDigits()` - 155 edges
3. `next` - 142 edges
4. `react` - 123 edges
5. `actor()` - 93 edges
6. `faNum()` - 74 edges
7. `say()` - 71 edges
8. `payload` - 57 edges
9. `@payloadcms/db-postgres` - 53 edges
10. `ShiftRoom()` - 53 edges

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

## Communities (182 total, 41 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.07
Nodes (62): ShiftPage(), tehranDate(), down(), up(), readAttendanceMonthAction(), readAttendanceQueueAction(), readCashierCodeAction(), readDutyPlansAction() (+54 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.05
Nodes (86): toLatinDigits(), Toast, readAbsenceRequestsAction(), calendarDay(), add(), CalendarEntry, calendarGroups(), CalendarRow() (+78 more)

### Community 2 - "menu/actions.ts"
Cohesion: 0.07
Nodes (37): CategoryDraft, CategoryDraftInput, deleteShelfAction(), first(), Flags, ItemDraft, ItemDraftInput, money (+29 more)

### Community 3 - "preview-main.mjs"
Cohesion: 0.07
Nodes (53): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, MenuRoom() (+45 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.10
Nodes (46): Dropdown(), HOURS, Option, QUARTERS, usePhone(), readClockAction(), respond(), reviewAttendanceAction() (+38 more)

### Community 5 - "members/server.ts"
Cohesion: 0.13
Nodes (44): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, getStoryBody() (+36 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.09
Nodes (40): formatDayMonth(), formatDuration(), len(), Browse(), Finding, RowFace(), START, PhotoView() (+32 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.08
Nodes (46): decideVoiceAction(), voiceDetailsAction(), voicePhotoShownAction(), voiceWordsAction(), RATES, useAudio(), VoiceAudio, Back() (+38 more)

### Community 8 - "attendanceActions.ts"
Cohesion: 0.09
Nodes (63): down(), up(), acceptCoverageAction(), change(), coverageNeedAction(), createTeamShiftsAction(), deleteAbsenceAction(), deleteShiftAction() (+55 more)

### Community 9 - "instagramFeed.ts"
Cohesion: 0.18
Nodes (18): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramPostKind, isPostId() (+10 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (54): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), dynamic (+46 more)

### Community 11 - "games.ts"
Cohesion: 0.06
Nodes (57): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+49 more)

### Community 12 - "games/actions.ts"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 13 - "menu/constants.ts"
Cohesion: 0.08
Nodes (41): centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door(), go() (+33 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.13
Nodes (31): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+23 more)

### Community 15 - "counter/page.tsx"
Cohesion: 0.10
Nodes (28): ArticlePage(), authorLd(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN (+20 more)

### Community 16 - "compilerOptions"
Cohesion: 0.08
Nodes (42): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+34 more)

### Community 17 - "PageLoading"
Cohesion: 0.09
Nodes (12): pages, OWNED, codes, tag, adminApi(), BASE, isOn(), KEEPER (+4 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.07
Nodes (52): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+44 more)

### Community 19 - "route.tsx"
Cohesion: 0.19
Nodes (16): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+8 more)

### Community 20 - "TodayBoard.tsx"
Cohesion: 0.08
Nodes (45): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, PersonVM (+37 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.09
Nodes (25): dynamic, metadata, announceCard(), CardFace(), ERRORS, MyCard(), Profile(), pick() (+17 more)

### Community 22 - "WaysTable.tsx"
Cohesion: 0.11
Nodes (29): Cover(), Deck(), Dots(), Incoming, inView(), measure(), moveTo(), MusicRoom() (+21 more)

### Community 23 - "shifts/actions.ts"
Cohesion: 0.14
Nodes (24): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+16 more)

### Community 24 - "games/package.json"
Cohesion: 0.09
Nodes (36): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+28 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.08
Nodes (41): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), Drizzle, getTables() (+33 more)

### Community 26 - "TodayBoard.tsx"
Cohesion: 0.14
Nodes (19): Sheet(), Board, BoardItem, AnnounceSheet(), Entry, Group, IDEAS, initial() (+11 more)

### Community 27 - "toFaDigits"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.19
Nodes (20): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, JournalPage() (+12 more)

### Community 29 - "MenuExperience.tsx"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 30 - "ItemRow.tsx"
Cohesion: 0.07
Nodes (40): CARD_EVENT, CardHint, codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar (+32 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.11
Nodes (19): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+11 more)

### Community 32 - "apps_web_src_modules_counter_components_counter_module"
Cohesion: 0.10
Nodes (22): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), CLAUDE.md (project instructions for Claude), Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra), Postgres 17 service (:5433) (+14 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.11
Nodes (23): GET(), revalidate, GET(), revalidate, robots(), INDEXNOW_KEY, pending, pingIndexNow() (+15 more)

### Community 34 - "menu/queries.ts"
Cohesion: 0.07
Nodes (33): NEW, SkinPicker(), ChoiceGroupVM, MenuCategories, DIET_TAGS, EMBLEMS, HOUR_RE, Ingredient (+25 more)

### Community 35 - "surveys/queries.ts"
Cohesion: 0.18
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 36 - "Rail.tsx"
Cohesion: 0.15
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

### Community 37 - "MenuDesk.tsx"
Cohesion: 0.08
Nodes (32): faMoney(), DeskShelf, Filters, GAPS, Has(), HasIcon, ING, INK_HEX (+24 more)

### Community 38 - "counter/layout.tsx"
Cohesion: 0.10
Nodes (34): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+26 more)

### Community 39 - "ShopWindow.tsx"
Cohesion: 0.08
Nodes (43): dynamic, LoginPage(), metadata, safeNext(), art(), dayLine(), dynamic, HELLO (+35 more)

### Community 40 - "engine/server.ts"
Cohesion: 0.23
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 41 - "globals.ts"
Cohesion: 0.33
Nodes (6): group, HomePage, SiteSettings, HOME_SECTION_LABELS, HOME_SECTIONS, homeOrder()

### Community 42 - "trayStore.ts"
Cohesion: 0.11
Nodes (29): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+21 more)

### Community 43 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 44 - "VoiceRecorder.tsx"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 45 - "[locale]/layout.tsx"
Cohesion: 0.11
Nodes (41): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+33 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.20
Nodes (19): empty(), fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile(), readTags() (+11 more)

### Community 47 - "Surveys.ts"
Cohesion: 0.16
Nodes (11): formatSlug(), slugField(), Authors, group, JournalCategories, Tags, common, options (+3 more)

### Community 48 - "Shelves.tsx"
Cohesion: 0.25
Nodes (3): fresh(), newOption(), pick()

### Community 49 - "tags.ts"
Cohesion: 0.13
Nodes (17): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+9 more)

### Community 50 - "next"
Cohesion: 0.23
Nodes (10): HarborHero(), HERO_ART, Daypart, daypartNow(), DAYPARTS, cx(), Key(), MenuKey() (+2 more)

### Community 51 - "PhoneCorner.tsx"
Cohesion: 0.14
Nodes (16): guardFields(), allow(), allowField(), holdsWorking(), MEDIA_KEYS, staffField(), userOf(), Media (+8 more)

### Community 52 - "views.tsx"
Cohesion: 0.05
Nodes (83): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+75 more)

### Community 53 - "compilerOptions"
Cohesion: 0.08
Nodes (47): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+39 more)

### Community 54 - "ShiftRoom.tsx"
Cohesion: 0.10
Nodes (35): toFaDigits(), Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf() (+27 more)

### Community 55 - "menu/queries.ts"
Cohesion: 0.15
Nodes (20): First-party analytics (no cookies, GPC/DNT respected, retention purge), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), DailyStats (nightly rollup of raw events), در آبی (blue door login), امروز (staff home: greeting + doors for held keys) (+12 more)

### Community 56 - "Tapes.tsx"
Cohesion: 0.10
Nodes (25): کارکرد از نوبت‌های بسته و تأییدشده, کد شش‌رقمی حضور صندوق, ورود و خروج با کد صندوق و مکان معتبر, ساعت موظفی روزانه, ثبت ورود تازه بعد از خروج فراموش‌شده, گزارش کارکرد ماه شمسی, آزمون محلی دفتر شیفت و حضور, تنظیم محدوده کافه (+17 more)

### Community 57 - "session.ts"
Cohesion: 0.12
Nodes (19): Item, MEALS, main(), brand(), ctx(), dirname, Doc, ensureBucket() (+11 more)

### Community 58 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 59 - "player.ts"
Cohesion: 0.14
Nodes (17): canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule(), scheduleRead(), scheduleRequest(), updateAbsence(), AttendanceEntries (+9 more)

### Community 60 - "views.tsx"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "payload.config.ts"
Cohesion: 0.09
Nodes (24): AnalyticsEvents, closed, EngineLog, EngineRoom, isStaff(), nobody(), ownerOrKeeper(), StaffPhotos (+16 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.11
Nodes (21): deviceOf(), dynamic, POST(), attribute(), QuestionShape, ratingBounds(), analyticsBatchSchema, analyticsEventSchema (+13 more)

### Community 64 - "server-only"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 66 - "browser.sh"
Cohesion: 0.13
Nodes (24): dynamic, MePage(), metadata, setNameAction(), Eye(), JsFlag(), ExitIcon(), Leave() (+16 more)

### Community 67 - "helpers.ts"
Cohesion: 0.15
Nodes (20): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+12 more)

### Community 68 - "faNum"
Cohesion: 0.12
Nodes (23): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+15 more)

### Community 69 - "RecordFlow.tsx"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 70 - "members/collections.ts"
Cohesion: 0.18
Nodes (14): ItemPage(), TAG_LABEL, DietTag, MEAL_LABEL, priceLine(), servedLine(), latin(), MILK (+6 more)

### Community 71 - "config.ts"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 72 - "footerPages.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 73 - "کار تیمی (Team workflow guide)"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 74 - "qr.ts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 75 - "update.sh"
Cohesion: 0.19
Nodes (16): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+8 more)

### Community 76 - "Composer.tsx"
Cohesion: 0.19
Nodes (16): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+8 more)

### Community 77 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 78 - "games/package.json"
Cohesion: 0.05
Nodes (40): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+32 more)

### Community 79 - "Dooz"
Cohesion: 0.18
Nodes (11): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+3 more)

### Community 80 - "[locale]/menu/page.tsx"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 81 - "find.ts"
Cohesion: 0.12
Nodes (22): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), VoiceStatus, Findable (+14 more)

### Community 82 - "Browse.tsx"
Cohesion: 0.17
Nodes (13): defaultLocale, useSitePath(), AnalyticsTracker(), setSource(), readCardHint(), CardStamp(), HeaderShell(), Move (+5 more)

### Community 83 - "state.ts"
Cohesion: 0.21
Nodes (17): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), COUNTER_MODES, CounterMode, DEFAULT_MODES (+9 more)

### Community 84 - "demo-voices.ts"
Cohesion: 0.18
Nodes (10): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+2 more)

### Community 85 - "[locale]/page.tsx"
Cohesion: 0.16
Nodes (12): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, ON_GRAMOPHONE, getRecords(), RecordVM, HomeFlow() (+4 more)

### Community 87 - "run.sh"
Cohesion: 0.13
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 88 - "setup-password.sh"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 90 - "toFaDigits"
Cohesion: 0.16
Nodes (11): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+3 more)

### Community 91 - "serverErrors.ts"
Cohesion: 0.18
Nodes (14): packages/tokens (colour/type/space/motion tokens), Design language v2 doc, رسید با نمایش ساعت ورود و خروج کنار هم, کارت حضور با یک اقدام متناسب با آخرین ثبت, نمایشگر صندوق با کد و زمان باقی‌مانده, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), تاریخ‌گزین کوچک روز آغاز و پایان, کارکرد روزها با رسید و سابقه بررسی (+6 more)

### Community 92 - "Hall.ts"
Cohesion: 0.08
Nodes (22): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+14 more)

### Community 93 - "menu/[slug]/page.tsx"
Cohesion: 0.21
Nodes (15): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, everything(), globalChange(), lastChange(), newest() (+7 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.18
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 95 - "environment.ts"
Cohesion: 0.10
Nodes (15): ctx(), dirname, run(), sleeveImage(), MUSIC, DRAWN, SYRUP, Row (+7 more)

### Community 96 - "track"
Cohesion: 0.19
Nodes (16): Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), راهنمای کارکنان (Staff guide), بازه گزارش و تنظیمات حضور, تأخیر، اضافه‌کاری و اختلاف ساعت‌ها, ورود و خروج, خروج قبلی را فراموش کردی؟, گزارش فردی کارکرد ماه, بررسی نوبت‌های حضور (+8 more)

### Community 97 - "instagram.ts"
Cohesion: 0.23
Nodes (13): Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count(), counts(), decode() (+5 more)

### Community 98 - "passes.ts"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 99 - "read.mjs"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 100 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 101 - "engine/server.ts"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 102 - "MyCard.tsx"
Cohesion: 0.14
Nodes (14): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+6 more)

### Community 103 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (13): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+5 more)

### Community 104 - "instagram.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 105 - "Posts.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 106 - "relativeUrl"
Cohesion: 0.28
Nodes (11): dynamic, JournalRoom(), metadata, relativeUrl(), getWritingDesk(), idOf(), Sheet, DeskImage (+3 more)

### Community 107 - "[locale]/layout.tsx"
Cohesion: 0.12
Nodes (20): GET(), revalidate, generateMetadata(), SiteLayout(), viewport, isLocale(), Locale, localeMeta (+12 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.23
Nodes (12): sectionOfPath(), guestModeNow(), modesNow(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders() (+4 more)

### Community 109 - "surveys/data.ts"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 110 - "useInstall.ts"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 111 - "dependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 112 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.14
Nodes (11): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+3 more)

### Community 114 - "ref_path"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 115 - "[locale]/menu/page.tsx"
Cohesion: 0.13
Nodes (19): AboutPage(), generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL (+11 more)

### Community 116 - "seo-round2.test.ts"
Cohesion: 0.20
Nodes (10): MenuPage(), lexicalToPlainText(), LexNode, itemsInText(), mentions(), Named, storiesForItems(), StoryLink (+2 more)

### Community 117 - "TicketBooth.tsx"
Cohesion: 0.26
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 118 - "SurveyResults.tsx"
Cohesion: 0.70
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 119 - "Architecture doc"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 120 - "devDependencies"
Cohesion: 0.28
Nodes (4): assign(), copy(), moreTools(), setTime()

### Community 121 - "read.mjs"
Cohesion: 0.19
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 122 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), weekday, slugify()

### Community 123 - "SurveyDesk.tsx"
Cohesion: 0.25
Nodes (7): ABI_SHIFT_TEST_CONTAINER, DATABASE_URL, PAYLOAD_SECRET, POSTGRES_PASSWORD, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 124 - "دفتر شیفت و حضور کافه"
Cohesion: 0.25
Nodes (7): امنیت، به زبان ساده, برنامه شیفت‌ها, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

### Community 125 - "qrcode"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 126 - "@payloadcms/db-postgres"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 127 - "voices/actions.ts"
Cohesion: 0.33
Nodes (8): STATUSES, getPublicVoices(), photoOf(), playCounts(), PublicVoice, TapeLike, VoiceMood, VoiceTheme

### Community 128 - "ipad.cjs"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 129 - "react"
Cohesion: 0.29
Nodes (7): نشان متنی تداخل با شیفت, درخواست‌های جاری، آینده و گذشته تیم, درخواست‌های جاری و آینده, روزهای گذشته درخواست‌ها, باز کردن شیفت با «بررسی شیفت», درخواست‌های تیم, دیدن در برنامه

### Community 130 - "HourPicks.tsx"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 131 - "music-tags.test.ts"
Cohesion: 0.42
Nodes (8): ascii(), be32(), cat(), enc, frame(), id3(), jpeg, safe()

### Community 132 - "offSections"
Cohesion: 0.36
Nodes (7): manifest(), ensureEngine(), loadEngine(), offSections(), readStoredModes(), writeMode(), snapshot

### Community 133 - "tokens/src/index.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 134 - "keep-demo.ps1"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 135 - "Picture.tsx"
Cohesion: 0.48
Nodes (5): sendCover(), PicturePicker(), send(), shrink(), uploadPictureAction()

### Community 137 - "HeldPage.tsx"
Cohesion: 0.33
Nodes (4): roomScrollBack(), roomScrollTo(), roomScrollY(), pickMeal()

### Community 138 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 140 - "devDependencies"
Cohesion: 0.50
Nodes (4): firstAnswer, heard(), LIVE_EVENT, LiveRefresh()

### Community 141 - "shortCaption"
Cohesion: 0.50
Nodes (4): InstagramFeed, shortCaption(), INSTAGRAM_SAMPLE, post()

### Community 145 - "ModerationPanel.tsx"
Cohesion: 0.40
Nodes (3): ACTIONS, VoiceDoc, @payloadcms/ui

### Community 154 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 163 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **64 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+59 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1182 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **41 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `preview-main.mjs` to `Stats.tsx`, `Gramophone.tsx`, `menu/actions.ts`, `offSections`, `members/server.ts`, `MusicRoom.tsx`, `getPayloadClient`, `attendanceActions.ts`, `dependencies`, `keys.ts`, `games.ts`, `games/actions.ts`, `TableRoom.tsx`, `counter/page.tsx`, `devDependencies`, `WritingDesk.tsx`, `route.tsx`, `TodayBoard.tsx`, `[locale]/page.tsx`, `WaysTable.tsx`, `PricesRoom.tsx`, `ItemSheet.tsx`, `MenuExperience.tsx`, `ItemRow.tsx`, `Dooz.ts`, `CLAUDE.md (project instructions for Claude)`, `surveys/queries.ts`, `Rail.tsx`, `MenuDesk.tsx`, `counter/layout.tsx`, `ShopWindow.tsx`, `engine/server.ts`, `trayStore.ts`, `[locale]/layout.tsx`, `tags.ts`, `next`, `views.tsx`, `compilerOptions`, `ShiftRoom.tsx`, `PhoneCorner.tsx`, `web/package.json`, `server-only`, `یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)`, `browser.sh`, `helpers.ts`, `faNum`, `RecordFlow.tsx`, `members/collections.ts`, `Composer.tsx`, `Dooz`, `Browse.tsx`, `[locale]/page.tsx`, `menu/[slug]/page.tsx`, `SurveyDesk.tsx`, `Posts.ts`, `relativeUrl`, `[locale]/layout.tsx`, `سرور آنلاین سایت (در حال ساخت)`, `surveys/data.ts`, `[locale]/menu/page.tsx`, `TicketBooth.tsx`, `voices/actions.ts`?**
  _High betweenness centrality (0.224) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _64 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Stats.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06827309236947791 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Gramophone.tsx` to `ipad.cjs`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `Picture.tsx`, `journal/[slug]/page.tsx`, `games.ts`, `games/actions.ts`, `menu/constants.ts`, `TableRoom.tsx`, `counter/page.tsx`, `compilerOptions`, `ModerationPanel.tsx`, `WritingDesk.tsx`, `devDependencies`, `TodayBoard.tsx`, `[locale]/page.tsx`, `WaysTable.tsx`, `shifts/actions.ts`, `games/package.json`, `PricesRoom.tsx`, `TodayBoard.tsx`, `toFaDigits`, `MenuExperience.tsx`, `Dooz.ts`, `Rail.tsx`, `MenuDesk.tsx`, `counter/layout.tsx`, `ShopWindow.tsx`, `trayStore.ts`, `[locale]/layout.tsx`, `Shelves.tsx`, `tags.ts`, `next`, `views.tsx`, `compilerOptions`, `ShiftRoom.tsx`, `PhoneCorner.tsx`, `web/package.json`, `server-only`, `یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)`, `browser.sh`, `helpers.ts`, `members/collections.ts`, `footerPages.ts`, `Composer.tsx`, `Browse.tsx`, `[locale]/page.tsx`, `ping/route.ts`, `SurveyDesk.tsx`, `[locale]/layout.tsx`, `اتاق‌ها (staff rooms, one per door)`, `seo-round2.test.ts`, `TicketBooth.tsx`, `SurveyResults.tsx`?**
  _High betweenness centrality (0.126) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05308924485125858 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._