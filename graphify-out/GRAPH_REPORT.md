# Graph Report - abi-task-deadline-review.gnw9t3i8  (2026-12-08)

## Corpus Check
- 644 files · ~390,647 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 97 file(s) not represented in the graph (top: .css 85, (none) 8, .example 2)

## Summary
- 4218 nodes · 12706 edges · 193 communities (146 shown, 47 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 177 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- jalali.ts
- ShiftRoom.tsx
- @payloadcms/db-postgres
- attendanceActions.ts
- faNum
- requireStaff
- payload.config.ts
- security.ts
- src/constants.ts
- toFaDigits
- actor
- SignboardRoom.tsx
- MenuDesk.tsx
- MenuExperience.tsx
- PhoneCorner.tsx
- Gramophone.tsx
- journal/[slug]/page.tsx
- next
- games.ts
- counter/me/page.tsx
- MyCard.tsx
- react
- MusicRoom.tsx
- ItemSheet.tsx
- site.ts
- TableRoom.tsx
- PageLoading
- PricesRoom.tsx
- [locale]/page.tsx
- dependencies
- TicketBooth.tsx
- menu/actions.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- WritingDesk.tsx
- ItemRow.tsx
- @playwright/test
- CLAUDE.md (project instructions for Claude)
- games/package.json
- Hall.ts
- keys.ts
- menu/queries.ts
- apps_web_src_payload_types
- web/package.json
- trayStore.ts
- TasksRoom.tsx
- passes.ts
- getPayloadClient
- preview-main.mjs
- instagramFeed.ts
- ForYou.tsx
- Composer.tsx
- members/server.ts
- revalidate.ts
- tehranDate
- RecordFlow.tsx
- [locale]/menu/page.tsx
- counter/actions.ts
- Stats.tsx
- ShopWindow.tsx
- Users.ts
- realMenu.ts
- [locale]/layout.tsx
- views.tsx
- payload
- shifts/access.ts
- WaysTable.tsx
- Design language v2 doc
- برنامه شیفت‌ها
- route.tsx
- boot.ts
- [...slug]/route.ts
- engine/server.ts
- TodayBoard.tsx
- engine/sections.ts
- compilerOptions
- scripts
- Dooz.ts
- contracts/src/index.ts
- engine/page.tsx
- menu/[slug]/page.tsx
- track
- Posts.ts
- instagram.ts
- SectionGate
- tags.ts
- contracts/package.json
- اعلام عدم حضور و حل تعارض
- راهنمای کارکنان (Staff guide)
- import-music.ts
- FlavorMap.tsx
- config.ts
- Blue Card guest profile (کارت آبی)
- proxy.ts
- SiteFooter.tsx
- surveys/queries.ts
- player.ts
- SurveyDesk.tsx
- Voices.ts
- SailNav.tsx
- ref_vitest
- qr.ts
- seed.ts
- useToast
- scripts
- deadline.ts
- compilerOptions
- pwa.ts
- migrations/index.ts
- StaffNotes.ts
- browser.sh
- read.mjs
- update.sh
- shifts/page.tsx
- DieCard.tsx
- SeasonFeature.tsx
- inkCenter.ts
- کارکرد از نوبت‌های بسته و تأییدشده
- next.config.ts
- tasks/actions.ts
- games.spec.ts
- سرور آنلاین سایت (در حال ساخت)
- Insights.tsx
- InstagramShelf.tsx
- ipad.cjs
- devDependencies
- Shelves.tsx
- room.spec.ts
- tasks/run.sh
- طرح پروفایل مهمان‌ها («کارت آبی»)
- پنل پیشنهاد چیدمان
- راهنمای کارها و یادداشت‌ها
- members/collections.ts
- shifts/run.sh
- mobile.spec.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده
- tokens/package.json
- phone.cjs
- tokens/src/index.ts
- app-icon.cjs
- SheetSwipe.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- mentions.ts
- persianText.ts
- 20261031_015100_v26_cup_layers.ts
- demo-voices.ts
- shifts/browser-seed.ts
- ping/route.ts
- serverErrors.ts
- اتاق‌ها (staff rooms, one per door)
- Three-stamp login sheet (phone, code, name/face)
- demo-meals.ts
- shot.mjs
- offSections
- cdn-mode.sh
- backup.sh
- install.sh
- engine-setup.sh
- setup-password.sh
- install-git-hooks.sh
- آزمون محلی دفتر شیفت و حضور
- مقایسه حضور تأییدشده با بازه‌های شیفت

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 184 edges
2. `toFaDigits()` - 172 edges
3. `next` - 146 edges
4. `react` - 132 edges
5. `actor()` - 99 edges
6. `faNum()` - 84 edges
7. `say()` - 75 edges
8. `tehranDate()` - 64 edges
9. `payload` - 61 edges
10. `@payloadcms/db-postgres` - 60 edges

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

## Communities (193 total, 47 thin omitted)

### Community 0 - "jalali.ts"
Cohesion: 0.09
Nodes (49): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+41 more)

### Community 1 - "ShiftRoom.tsx"
Cohesion: 0.06
Nodes (76): CalendarBarActions(), action(), dismiss(), outside(), Icon(), icons, Props, calendarDay() (+68 more)

### Community 2 - "@payloadcms/db-postgres"
Cohesion: 0.08
Nodes (73): down(), up(), acceptCoverageAction(), change(), coverageNeedAction(), createTeamShiftsAction(), deleteAbsenceAction(), deleteShiftAction() (+65 more)

### Community 3 - "attendanceActions.ts"
Cohesion: 0.08
Nodes (52): down(), up(), AttendanceDesk(), Params, MonthSection, cashierCode(), verifyCashierCode(), AttendanceResult (+44 more)

### Community 4 - "faNum"
Cohesion: 0.06
Nodes (63): formatDuration(), faNum(), Toast, useDialog(), sendButtonLabel(), decideVoiceAction(), eraseVoiceAction(), STATUSES (+55 more)

### Community 5 - "requireStaff"
Cohesion: 0.08
Nodes (40): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, JournalRoom() (+32 more)

### Community 6 - "payload.config.ts"
Cohesion: 0.09
Nodes (23): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+15 more)

### Community 7 - "security.ts"
Cohesion: 0.09
Nodes (56): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), dynamic (+48 more)

### Community 8 - "src/constants.ts"
Cohesion: 0.10
Nodes (37): FirstAsk(), Answers, Stage, ASKABLE, handOffFirstAnswer(), SavedSurvey, surveyDoneKey(), surveyStoreKey() (+29 more)

### Community 9 - "toFaDigits"
Cohesion: 0.10
Nodes (45): toFaDigits(), Dropdown(), HOURS, Option, QUARTERS, usePhone(), readClockAction(), stampAttendanceAction() (+37 more)

### Community 10 - "actor"
Cohesion: 0.11
Nodes (42): deleteStoryAction(), openStoryAction(), deleteCategoryAction(), first(), saveCategoryAction(), saveItemAction(), saveMenuSignAction(), saveShelfAction() (+34 more)

### Community 11 - "SignboardRoom.tsx"
Cohesion: 0.09
Nodes (42): dynamic, metadata, SettingsRoom(), saveSignboardAction(), getSignboard(), Signboard, faShort(), openState (+34 more)

### Community 12 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (53): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), deleteItemAction(), reorderCategoriesAction(), reorderItemsAction(), setCategoryVisibleAction() (+45 more)

### Community 13 - "MenuExperience.tsx"
Cohesion: 0.09
Nodes (34): HourGlyph(), HourPicks(), MealGlyph(), DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART (+26 more)

### Community 14 - "PhoneCorner.tsx"
Cohesion: 0.07
Nodes (60): formatDayMonth(), Browse(), Finding, RowFace(), START, BODY, cord(), CORD_DOWN (+52 more)

### Community 15 - "Gramophone.tsx"
Cohesion: 0.12
Nodes (30): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+22 more)

### Community 16 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (30): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), MediaLike, formatDate() (+22 more)

### Community 17 - "next"
Cohesion: 0.09
Nodes (35): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+27 more)

### Community 18 - "games.ts"
Cohesion: 0.09
Nodes (37): centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door(), go() (+29 more)

### Community 19 - "counter/me/page.tsx"
Cohesion: 0.11
Nodes (26): dynamic, LoginPage(), metadata, safeNext(), dynamic, MePage(), metadata, Eye() (+18 more)

### Community 20 - "MyCard.tsx"
Cohesion: 0.09
Nodes (29): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, MyCard() (+21 more)

### Community 21 - "react"
Cohesion: 0.07
Nodes (44): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, toLatinDigits(), weekday, AbsenceEditor(), changeStartDay() (+36 more)

### Community 22 - "MusicRoom.tsx"
Cohesion: 0.09
Nodes (36): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+28 more)

### Community 23 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (28): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+20 more)

### Community 24 - "site.ts"
Cohesion: 0.13
Nodes (20): GET(), revalidate, GET(), revalidate, robots(), pending, pingIndexNow(), send() (+12 more)

### Community 25 - "TableRoom.tsx"
Cohesion: 0.08
Nodes (42): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), Drizzle, getTables() (+34 more)

### Community 26 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 27 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (34): PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices, roundTo() (+26 more)

### Community 28 - "[locale]/page.tsx"
Cohesion: 0.11
Nodes (22): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, HarborHero(), HERO_ART, HomeFlow(), Slotted (+14 more)

### Community 29 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 30 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 31 - "menu/actions.ts"
Cohesion: 0.11
Nodes (22): CategoryDraft, CategoryDraftInput, Flags, ItemDraft, ItemDraftInput, money, ShelfDraft, ShelfDraftInput (+14 more)

### Community 32 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.12
Nodes (22): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), DailyStats (nightly rollup of raw events), در آبی (blue door login), امروز (staff home: greeting + doors for held keys) (+14 more)

### Community 33 - "WritingDesk.tsx"
Cohesion: 0.12
Nodes (29): saveStoryAction(), blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+21 more)

### Community 34 - "ItemRow.tsx"
Cohesion: 0.19
Nodes (25): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+17 more)

### Community 35 - "@playwright/test"
Cohesion: 0.10
Nodes (10): pages, stamp, adminApi(), BASE, isOn(), KEEPER, settled(), ROOMS (+2 more)

### Community 36 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.09
Nodes (23): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), CLAUDE.md (project instructions for Claude), Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra), Postgres 17 service (:5433) (+15 more)

### Community 37 - "games/package.json"
Cohesion: 0.06
Nodes (34): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+26 more)

### Community 38 - "Hall.ts"
Cohesion: 0.10
Nodes (17): clear(), Guest, GuestT, Hall, HallState, Invite, token(), until() (+9 more)

### Community 39 - "keys.ts"
Cohesion: 0.08
Nodes (48): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), dynamic, KeysPage(), metadata, Face(), KeyBoard(), label(), NewPersonSheet() (+40 more)

### Community 40 - "menu/queries.ts"
Cohesion: 0.08
Nodes (31): NEW, ChoiceGroupVM, Bean(), Cube(), CupDiagram(), ING, TasteMeter(), Menu (+23 more)

### Community 41 - "apps_web_src_payload_types"
Cohesion: 0.19
Nodes (20): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, JournalPage() (+12 more)

### Community 42 - "web/package.json"
Cohesion: 0.06
Nodes (25): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+17 more)

### Community 43 - "trayStore.ts"
Cohesion: 0.19
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 44 - "TasksRoom.tsx"
Cohesion: 0.06
Nodes (70): Avatar(), ChevronIcon(), MonthlyRanking(), TrophyIcon(), ALL_SHIFTS, AudienceSelection, BoardFilters, BoardSort (+62 more)

### Community 45 - "passes.ts"
Cohesion: 0.09
Nodes (27): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+19 more)

### Community 46 - "getPayloadClient"
Cohesion: 0.15
Nodes (32): asMedia(), ORIGIN, relativeUrl(), getPayloadClient, LAYOUTS, Story, Block, getStoryBody() (+24 more)

### Community 47 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 48 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 49 - "ForYou.tsx"
Cohesion: 0.14
Nodes (30): FocusRequest, ForYou(), change(), Mark(), TaskGroup(), TaskRow(), useDeadlineClock(), ConfirmedMark (+22 more)

### Community 50 - "Composer.tsx"
Cohesion: 0.10
Nodes (30): deleteSurveyAction(), saveSurveyAction(), SurveyWords, toBlocks(), TYPES, Arrow(), blankQ(), Card() (+22 more)

### Community 51 - "members/server.ts"
Cohesion: 0.08
Nodes (35): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+27 more)

### Community 52 - "revalidate.ts"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 53 - "tehranDate"
Cohesion: 0.13
Nodes (23): dynamic, metadata, TasksPage(), tehranDate(), awardDate, faInt(), formatCurrentMonthLabel(), safeInt() (+15 more)

### Community 54 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (29): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+21 more)

### Community 55 - "[locale]/menu/page.tsx"
Cohesion: 0.14
Nodes (18): AboutPage(), generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL, revalidate (+10 more)

### Community 56 - "counter/actions.ts"
Cohesion: 0.16
Nodes (28): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+20 more)

### Community 57 - "Stats.tsx"
Cohesion: 0.05
Nodes (71): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+63 more)

### Community 58 - "ShopWindow.tsx"
Cohesion: 0.14
Nodes (26): dynamic, HomeRoom(), metadata, saveWindowAction(), getShelf(), idOf(), Pick, Shelf (+18 more)

### Community 59 - "Users.ts"
Cohesion: 0.18
Nodes (12): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+4 more)

### Community 60 - "realMenu.ts"
Cohesion: 0.17
Nodes (7): main(), up(), DRAWN, SYRUP, importRealMenu(), Row, ShelfDoc

### Community 61 - "[locale]/layout.tsx"
Cohesion: 0.10
Nodes (29): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+21 more)

### Community 62 - "views.tsx"
Cohesion: 0.18
Nodes (16): Desk, DeskCategory, BadgesView(), clamp(), Drag, FlavorView(), at(), Hours() (+8 more)

### Community 63 - "payload"
Cohesion: 0.15
Nodes (16): guardFields(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf(), ownerOrKeeper() (+8 more)

### Community 64 - "shifts/access.ts"
Cohesion: 0.16
Nodes (17): canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule(), scheduleRead(), scheduleRequest(), shiftContext, updateAbsence() (+9 more)

### Community 65 - "WaysTable.tsx"
Cohesion: 0.15
Nodes (20): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+12 more)

### Community 66 - "Design language v2 doc"
Cohesion: 0.12
Nodes (21): Task board and employee task interactions, Design language v2 doc, نمایش نتیجه رد عدم حضور در تقویم شخصی, کارت جزئیات کنار نوار شیفت, رسید با نمایش ساعت ورود و خروج کنار هم, کارت حضور با یک اقدام متناسب با آخرین ثبت, نمایشگر صندوق با کد و زمان باقی‌مانده, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand) (+13 more)

### Community 67 - "برنامه شیفت‌ها"
Cohesion: 0.09
Nodes (24): تکرار روزهای انتخابی در هفته‌های یکی‌درمیان, ثبت گروهی تاریخ‌های تیک‌خورده پس از بررسی دوباره هم‌زمانی, ویرایش هر نوبت تکراری مانند شیفت عادی, برگرداندن کل ثبت گروهی شیفت‌های تکراری, پیش‌نمایش روزهای قابل ثبت و دارای تداخل, الگوی روزانه یا هفتگی، روزهای هفته و تاریخ پایان تکرار, تکرار شیفت, برنامه شیفت به وقت تهران (+16 more)

### Community 68 - "route.tsx"
Cohesion: 0.13
Nodes (20): GET(), revalidate, asset(), Card, cardFor(), drawable(), GET(), Words() (+12 more)

### Community 69 - "boot.ts"
Cohesion: 0.31
Nodes (10): bootEngine(), forcedOff(), storedModes(), withCeiling(), SECTIONS, ensureEngine(), loadEngine(), readStoredModes() (+2 more)

### Community 70 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 71 - "engine/server.ts"
Cohesion: 0.19
Nodes (17): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+9 more)

### Community 72 - "TodayBoard.tsx"
Cohesion: 0.09
Nodes (31): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Board (+23 more)

### Community 73 - "engine/sections.ts"
Cohesion: 0.12
Nodes (28): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+20 more)

### Community 74 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 75 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 76 - "Dooz.ts"
Cohesion: 0.14
Nodes (13): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+5 more)

### Community 77 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (19): deviceOf(), dynamic, POST(), attribute(), QuestionShape, analyticsBatchSchema, analyticsEventSchema, answerValueSchema (+11 more)

### Community 78 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 79 - "menu/[slug]/page.tsx"
Cohesion: 0.18
Nodes (20): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, everything(), globalChange(), lastChange(), newest() (+12 more)

### Community 80 - "track"
Cohesion: 0.15
Nodes (17): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), getSource(), optedOut() (+9 more)

### Community 81 - "Posts.ts"
Cohesion: 0.09
Nodes (22): formatSlug(), slugField(), normalizeFa(), readingMinutes(), slugify(), articleBlocks, EmbedBlock, FigureBlock (+14 more)

### Community 82 - "instagram.ts"
Cohesion: 0.23
Nodes (13): Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count(), counts(), decode() (+5 more)

### Community 83 - "SectionGate"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 84 - "tags.ts"
Cohesion: 0.14
Nodes (27): empty(), fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile(), readTags() (+19 more)

### Community 85 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 86 - "اعلام عدم حضور و حل تعارض"
Cohesion: 0.12
Nodes (18): فیلتر تداخل‌ها و باز کردن مستقیم شیفت هم‌زمان, اعلام عدم حضور برای یک یا چند روز کامل با تاریخ پایان فراگیر, اعلام عدم حضور برای بازه ساعتی, فقط درخواست‌های من برای مدیر, ویرایش یا حذف عدم حضور آینده خود, اعلام عدم حضور و حل تعارض, خلاصه تاریخ و دلیل و دکمه ثابت ثبت عدم حضور, فرم مستقل عدم حضور با حالت ساعتی و تمام‌روز (+10 more)

### Community 87 - "راهنمای کارکنان (Staff guide)"
Cohesion: 0.16
Nodes (20): ثبت‌های اخیر امتیاز کارهای همکار, Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), راهنمای کارکنان (Staff guide), نیازمند بررسی پس از گذشت ۱۶ ساعت یا ثبت ورود تازه پس از خروج فراموش‌شده, بازه گزارش و تنظیمات حضور, تأخیر، اضافه‌کاری و اختلاف ساعت‌ها, ورود و خروج, فعالیت امروز برای برگرداندن انجام فردی یا خواندن یادداشت (+12 more)

### Community 88 - "import-music.ts"
Cohesion: 0.33
Nodes (6): ctx(), dirname, run(), sleeveImage(), MUSIC, dotenv

### Community 89 - "FlavorMap.tsx"
Cohesion: 0.10
Nodes (20): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+12 more)

### Community 90 - "config.ts"
Cohesion: 0.22
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 91 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 92 - "proxy.ts"
Cohesion: 0.23
Nodes (12): sectionOfPath(), guestModeNow(), modesNow(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders() (+4 more)

### Community 93 - "SiteFooter.tsx"
Cohesion: 0.10
Nodes (26): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+18 more)

### Community 94 - "surveys/queries.ts"
Cohesion: 0.19
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), Final() (+5 more)

### Community 95 - "player.ts"
Cohesion: 0.19
Nodes (18): AudioKind, el(), idle(), initial, listeners, nextTrack(), Playable, prevTrack() (+10 more)

### Community 96 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (14): setSurveyStatusAction(), TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass() (+6 more)

### Community 97 - "Voices.ts"
Cohesion: 0.14
Nodes (13): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+5 more)

### Community 98 - "SailNav.tsx"
Cohesion: 0.28
Nodes (7): HeaderShell(), Move, MOVES, SailNav(), SiteHeader(), Logo(), Whale()

### Community 99 - "ref_vitest"
Cohesion: 0.14
Nodes (7): requireTestCluster(), port, states, fakeReq(), revalidateSite, runAfterChange(), vite-tsconfig-paths

### Community 100 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 101 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), run() (+5 more)

### Community 102 - "useToast"
Cohesion: 0.25
Nodes (14): formatStaffShiftsSummary(), normalizeStaffShifts(), PersonFace(), ShiftGlyph(), STAFF_SHIFT_LABELS, StaffPersonShiftsField(), StaffShiftPerson, StaffTaskShifts() (+6 more)

### Community 103 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 104 - "deadline.ts"
Cohesion: 0.26
Nodes (14): deadlineDay, DeadlineValidation, Occurrence, oneOffCutoff(), optionalField(), parseTaskDeadline(), Repeat, taskDeadlineCutoff() (+6 more)

### Community 105 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 106 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 108 - "StaffNotes.ts"
Cohesion: 0.27
Nodes (9): isStaff(), publishedOrStaff(), ownMarks(), readMine(), StaffNoteMarks, StaffNotes, isMarkWrite(), markContext (+1 more)

### Community 109 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 110 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 111 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 112 - "shifts/page.tsx"
Cohesion: 0.24
Nodes (12): CashierPage(), dynamic, dynamic, metadata, ShiftPage(), KeyGlyph(), readCashierCodeAction(), CashierDisplay() (+4 more)

### Community 113 - "DieCard.tsx"
Cohesion: 0.26
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 114 - "SeasonFeature.tsx"
Cohesion: 0.23
Nodes (13): Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two() (+5 more)

### Community 115 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 116 - "کارکرد از نوبت‌های بسته و تأییدشده"
Cohesion: 0.15
Nodes (13): کارکرد از نوبت‌های بسته و تأییدشده, نیازمند بررسی برای نوبت منتظر تأیید یا خروج فراموش‌شده, کد شش‌رقمی حضور صندوق, ورود و خروج با کد صندوق و مکان معتبر, ساعت موظفی روزانه, ثبت ورود تازه بعد از خروج فراموش‌شده, در حال کار برای ورودهای جاری, برچسب در حال کار در گزارش روز و احتساب ساعت بعد از خروج و تأیید (+5 more)

### Community 117 - "next.config.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 118 - "tasks/actions.ts"
Cohesion: 0.13
Nodes (24): down(), up(), down(), up(), createNoteAction(), editNoteTextAction(), fresh(), markNoteAction() (+16 more)

### Community 120 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 121 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 122 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 123 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 124 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 125 - "Shelves.tsx"
Cohesion: 0.27
Nodes (9): deleteShelfAction(), DeskItem, DeskShelf, fresh(), newOption(), ShelvesView(), pick(), remove() (+1 more)

### Community 126 - "room.spec.ts"
Cohesion: 0.24
Nodes (5): assign(), caseDay(), copy(), moreTools(), setTime()

### Community 127 - "tasks/run.sh"
Cohesion: 0.20
Nodes (8): ABI_TASK_QA_CONTAINER, ABI_TASK_QA_DIR, ABI_TASK_QA_PASSWORD, NEXT_TELEMETRY_DISABLED, PAYLOAD_SECRET, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 128 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 129 - "پنل پیشنهاد چیدمان"
Cohesion: 0.22
Nodes (9): پیشنهاد و کمبود نیروی روز باز, پیشنهاد چیدمان, پنل پیشنهاد چیدمان, فهرست شیفت‌های پیشنهادی, تاریخ روز باز در پیشنهاد چیدمان, فهرست بازه‌های کمبود نیرو, چیدمان و کمبودهای روز انتخاب‌شده, انتخاب عنوان کاری پوشش نیرو از فهرست کارکنان (+1 more)

### Community 130 - "راهنمای کارها و یادداشت‌ها"
Cohesion: 0.29
Nodes (7): مهلت یک‌باره یا روزانه، نزدیک‌ترین مهلت و دیرکرد, پیگیری کارها، وضعیت گیرندگان و گزارش روز, کار فردی، رقابتی و یادداشت, گیرندگان ثابت بر اساس فرد، نقش و برچسب شیفت, اصلاح متن و بازیابی کار بایگانی‌شده, راهنمای کارها و یادداشت‌ها, نوبت روزانه تهران و امتیاز کار

### Community 131 - "members/collections.ts"
Cohesion: 0.22
Nodes (8): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, PHOTO_MIME_TYPES

### Community 132 - "shifts/run.sh"
Cohesion: 0.25
Nodes (7): ABI_SHIFT_TEST_CONTAINER, DATABASE_URL, PAYLOAD_SECRET, POSTGRES_PASSWORD, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 134 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.25
Nodes (7): امنیت، به زبان ساده, برنامه شیفت‌ها, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

### Community 135 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 136 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 137 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 138 - "app-icon.cjs"
Cohesion: 0.22
Nodes (6): brand, fs, out, path, sharp, waves

### Community 139 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 140 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 141 - "mentions.ts"
Cohesion: 0.32
Nodes (7): MenuPage(), mentions(), Named, storiesForItems(), StoryLink, StoryText, storyTexts

### Community 142 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 143 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 144 - "demo-voices.ts"
Cohesion: 0.18
Nodes (10): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+2 more)

### Community 146 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 148 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.11
Nodes (15): First-party analytics (no cookies, GPC/DNT respected, retention purge), Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), اتاقک شنیدن (listening booth: voice moderation stamps), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export) (+7 more)

### Community 149 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 181 - "offSections"
Cohesion: 0.67
Nodes (3): manifest(), SectionId, offSections()

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **105 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+100 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1273 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **47 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `ShiftRoom.tsx`, `@payloadcms/db-postgres`, `attendanceActions.ts`, `faNum`, `requireStaff`, `security.ts`, `src/constants.ts`, `toFaDigits`, `actor`, `SignboardRoom.tsx`, `MenuDesk.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `Gramophone.tsx`, `journal/[slug]/page.tsx`, `counter/me/page.tsx`, `serverErrors.ts`, `react`, `MusicRoom.tsx`, `MyCard.tsx`, `site.ts`, `TableRoom.tsx`, `ItemSheet.tsx`, `[locale]/page.tsx`, `TicketBooth.tsx`, `menu/actions.ts`, `WritingDesk.tsx`, `ItemRow.tsx`, `keys.ts`, `apps_web_src_payload_types`, `web/package.json`, `TasksRoom.tsx`, `passes.ts`, `getPayloadClient`, `ForYou.tsx`, `Composer.tsx`, `members/server.ts`, `revalidate.ts`, `tehranDate`, `offSections`, `[locale]/menu/page.tsx`, `RecordFlow.tsx`, `counter/actions.ts`, `ShopWindow.tsx`, `Stats.tsx`, `[locale]/layout.tsx`, `views.tsx`, `WaysTable.tsx`, `route.tsx`, `engine/server.ts`, `engine/sections.ts`, `engine/page.tsx`, `menu/[slug]/page.tsx`, `track`, `SectionGate`, `FlavorMap.tsx`, `config.ts`, `proxy.ts`, `SiteFooter.tsx`, `surveys/queries.ts`, `SurveyDesk.tsx`, `SailNav.tsx`, `useToast`, `shifts/page.tsx`, `DieCard.tsx`, `SeasonFeature.tsx`, `next.config.ts`, `tasks/actions.ts`, `InstagramShelf.tsx`?**
  _High betweenness centrality (0.133) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _105 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `jalali.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08942139099941554 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `jalali.ts`, `ShiftRoom.tsx`, `faNum`, `src/constants.ts`, `toFaDigits`, `SignboardRoom.tsx`, `MenuDesk.tsx`, `mentions.ts`, `MenuExperience.tsx`, `Gramophone.tsx`, `journal/[slug]/page.tsx`, `next`, `games.ts`, `counter/me/page.tsx`, `MyCard.tsx`, `PhoneCorner.tsx`, `MusicRoom.tsx`, `ItemSheet.tsx`, `TableRoom.tsx`, `PageLoading`, `PricesRoom.tsx`, `[locale]/page.tsx`, `TicketBooth.tsx`, `WritingDesk.tsx`, `ItemRow.tsx`, `keys.ts`, `menu/queries.ts`, `web/package.json`, `trayStore.ts`, `TasksRoom.tsx`, `getPayloadClient`, `ForYou.tsx`, `Composer.tsx`, `RecordFlow.tsx`, `counter/actions.ts`, `Stats.tsx`, `ShopWindow.tsx`, `SheetSwipe.tsx`, `[locale]/layout.tsx`, `views.tsx`, `WaysTable.tsx`, `route.tsx`, `TodayBoard.tsx`, `engine/sections.ts`, `engine/page.tsx`, `menu/[slug]/page.tsx`, `track`, `FlavorMap.tsx`, `SiteFooter.tsx`, `player.ts`, `SurveyDesk.tsx`, `SailNav.tsx`, `useToast`, `shifts/page.tsx`, `DieCard.tsx`, `SeasonFeature.tsx`, `tasks/actions.ts`, `Insights.tsx`, `Shelves.tsx`?**
  _High betweenness centrality (0.120) - this node is a cross-community bridge._
- **Should `ShiftRoom.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06222832303820636 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._