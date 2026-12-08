# Graph Report - abi-task-style-review.xnzd5iad  (2026-12-08)

## Corpus Check
- 648 files · ~396,372 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 98 file(s) not represented in the graph (top: .css 86, (none) 8, .example 2)

## Summary
- 4296 nodes · 12960 edges · 185 communities (139 shown, 46 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 182 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- ShiftRoom.tsx
- shifts/actions.ts
- toFaDigits
- MenuDesk.tsx
- attendanceActions.ts
- next
- TasksRoom.tsx
- payload.config.ts
- getPayloadClient
- security.ts
- TicketBooth.tsx
- MenuExperience.tsx
- instagramFeed.ts
- Booth.tsx
- apps_web_src_payload_types
- Gramophone.tsx
- PageLoading
- src/constants.ts
- counter/page.tsx
- persian.ts
- Tapes.tsx
- counter/layout.tsx
- counter/actions.ts
- games.ts
- PricesRoom.tsx
- MusicRoom.tsx
- SignboardRoom.tsx
- journal/[slug]/page.tsx
- MyCard.tsx
- WritingDesk.tsx
- revalidate.ts
- [locale]/menu/page.tsx
- ref_path
- ForYou.tsx
- members/server.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- react
- [locale]/page.tsx
- games/package.json
- ItemRow.tsx
- Hall.ts
- menu/[slug]/page.tsx
- shifts/access.ts
- CLAUDE.md (project instructions for Claude)
- ItemSheet.tsx
- preview-main.mjs
- track
- tasks/actions.ts
- TableRoom.tsx
- Voices.ts
- tags.ts
- PhoneCorner.tsx
- web/package.json
- Composer.tsx
- Design language v2 doc
- menu/queries.ts
- Stats.tsx
- WaysTable.tsx
- jalali.ts
- seed.ts
- برنامه شیفت‌ها
- dependencies
- ShopWindow.tsx
- [locale]/layout.tsx
- Dooz.ts
- (payload)/layout.tsx
- engine/server.ts
- trayStore.ts
- compilerOptions
- scripts
- find.ts
- @playwright/test
- codes.ts
- engine/page.tsx
- state.ts
- SiteFooter.tsx
- راهنمای کارکنان (Staff guide)
- contracts/src/index.ts
- SectionGate
- shifts/contract.ts
- SurveyRunner.tsx
- instagram.ts
- contracts/package.json
- site.ts
- Posts.ts
- TasksRoom
- proxy.ts
- اعلام عدم حضور و حل تعارض
- Blue Card guest profile (کارت آبی)
- TodayBoard.tsx
- EngineRoom.tsx
- deadline.ts
- scripts
- faNum
- SeasonFeature.tsx
- کارکرد از نوبت‌های بسته و تأییدشده
- route.tsx
- payload.ts
- InstagramShelf.tsx
- PricesRoom
- engine.spec.ts
- compilerOptions
- qr.ts
- pwa.ts
- passes.ts
- migrations/index.ts
- KeyBoard.tsx
- room.spec.ts
- browser.sh
- read.mjs
- update.sh
- next.config.ts
- tasks/browser-seed.ts
- inkCenter.ts
- tasks/environment.ts
- Task board and employee task interactions
- سرور آنلاین سایت (در حال ساخت)
- devDependencies
- Insights.tsx
- CashierDisplay.tsx
- holds
- tasks/run.sh
- راهنمای کارها و یادداشت‌ها
- منوی کوچک نوار شیفت و ساعت دقیق
- طرح پروفایل مهمان‌ها («کارت آبی»)
- tehranDate
- boot.ts
- mobile.spec.ts
- پنل پیشنهاد چیدمان
- shot.mjs
- PhoneDesk.tsx
- shifts/run.sh
- موتورخانه: پنل خصوصی توسعه‌دهنده
- tokens/package.json
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- keys.ts
- persianText.ts
- 20261031_015100_v26_cup_layers.ts
- engine.test.ts
- voice.spec.ts
- ping/route.ts
- serverErrors.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- کارت جزئیات کنار نوار شیفت
- Three-stamp login sheet (phone, code, name/face)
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
2. `toFaDigits()` - 176 edges
3. `next` - 146 edges
4. `react` - 134 edges
5. `actor()` - 103 edges
6. `faNum()` - 84 edges
7. `say()` - 78 edges
8. `ShiftRoom()` - 66 edges
9. `tehranDate()` - 64 edges
10. `@payloadcms/db-postgres` - 61 edges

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

## Communities (185 total, 46 thin omitted)

### Community 0 - "ShiftRoom.tsx"
Cohesion: 0.06
Nodes (82): readAbsenceRequestsAction(), undoSeriesChangeAction(), undoTeamShiftsAction(), CalendarBarActions(), action(), dismiss(), outside(), Icon() (+74 more)

### Community 1 - "shifts/actions.ts"
Cohesion: 0.07
Nodes (81): down(), up(), down(), up(), acceptCoverageAction(), change(), coverageNeedAction(), createTeamShiftsAction() (+73 more)

### Community 2 - "toFaDigits"
Cohesion: 0.09
Nodes (53): toFaDigits(), readClockAction(), respond(), reviewAttendanceAction(), saveAttendanceFenceAction(), saveDutyPlanAction(), stampAttendanceAction(), AttendanceClock() (+45 more)

### Community 3 - "MenuDesk.tsx"
Cohesion: 0.04
Nodes (71): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), Desk, DeskCategory, DeskItem, DeskShelf (+63 more)

### Community 4 - "attendanceActions.ts"
Cohesion: 0.08
Nodes (53): down(), up(), readAttendanceMonthAction(), readAttendanceQueueAction(), readDutyPlansAction(), cashierCode(), verifyCashierCode(), AttendanceResult (+45 more)

### Community 5 - "next"
Cohesion: 0.07
Nodes (56): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+48 more)

### Community 6 - "TasksRoom.tsx"
Cohesion: 0.06
Nodes (68): Avatar(), Sheet(), ChevronIcon(), MonthlyRanking(), TrophyIcon(), ALL_SHIFTS, AudienceSelection, BoardFilters (+60 more)

### Community 7 - "payload.config.ts"
Cohesion: 0.06
Nodes (51): guardFields(), AnalyticsEvents, Authors, group, JournalCategories, Tags, GamePasses, allow() (+43 more)

### Community 8 - "getPayloadClient"
Cohesion: 0.10
Nodes (57): getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+49 more)

### Community 9 - "security.ts"
Cohesion: 0.09
Nodes (57): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), dynamic (+49 more)

### Community 10 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 11 - "MenuExperience.tsx"
Cohesion: 0.05
Nodes (62): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, Answer (+54 more)

### Community 12 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 13 - "Booth.tsx"
Cohesion: 0.08
Nodes (45): formatDuration(), len(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details (+37 more)

### Community 14 - "apps_web_src_payload_types"
Cohesion: 0.11
Nodes (35): AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+27 more)

### Community 15 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (50): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+42 more)

### Community 16 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 17 - "src/constants.ts"
Cohesion: 0.08
Nodes (39): metadata, RecordPage(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport (+31 more)

### Community 18 - "counter/page.tsx"
Cohesion: 0.11
Nodes (29): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+21 more)

### Community 19 - "persian.ts"
Cohesion: 0.07
Nodes (47): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, toLatinDigits(), weekday, Dropdown(), HOURS (+39 more)

### Community 20 - "Tapes.tsx"
Cohesion: 0.09
Nodes (41): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+33 more)

### Community 21 - "counter/layout.tsx"
Cohesion: 0.07
Nodes (36): CounterLayout(), metadata, viewport, dynamic, LoginPage(), metadata, safeNext(), dynamic (+28 more)

### Community 22 - "counter/actions.ts"
Cohesion: 0.16
Nodes (28): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+20 more)

### Community 23 - "games.ts"
Cohesion: 0.08
Nodes (39): centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door(), go() (+31 more)

### Community 24 - "PricesRoom.tsx"
Cohesion: 0.12
Nodes (25): PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices, roundTo() (+17 more)

### Community 25 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (45): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction(), TONES (+37 more)

### Community 26 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+29 more)

### Community 27 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (26): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar() (+18 more)

### Community 28 - "MyCard.tsx"
Cohesion: 0.09
Nodes (27): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, MyCard() (+19 more)

### Community 29 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (33): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+25 more)

### Community 30 - "revalidate.ts"
Cohesion: 0.11
Nodes (25): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+17 more)

### Community 31 - "[locale]/menu/page.tsx"
Cohesion: 0.11
Nodes (26): GET(), revalidate, GET(), revalidate, generateMetadata(), MEAL_LABEL, MenuPage(), revalidate (+18 more)

### Community 32 - "ref_path"
Cohesion: 0.05
Nodes (34): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+26 more)

### Community 33 - "ForYou.tsx"
Cohesion: 0.14
Nodes (31): FocusRequest, ForYou(), change(), Mark(), TaskGroup(), TaskRow(), useDeadlineClock(), ConfirmedMark (+23 more)

### Community 34 - "members/server.ts"
Cohesion: 0.08
Nodes (37): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+29 more)

### Community 35 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.08
Nodes (34): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter) (+26 more)

### Community 36 - "react"
Cohesion: 0.10
Nodes (27): dynamic, MePage(), metadata, Eye(), JsFlag(), ExitIcon(), Leave(), LogoutKey() (+19 more)

### Community 37 - "[locale]/page.tsx"
Cohesion: 0.14
Nodes (18): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, HarborHero(), HERO_ART, HomeFlow(), SpotlightWall() (+10 more)

### Community 38 - "games/package.json"
Cohesion: 0.06
Nodes (35): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+27 more)

### Community 39 - "ItemRow.tsx"
Cohesion: 0.16
Nodes (27): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+19 more)

### Community 40 - "Hall.ts"
Cohesion: 0.14
Nodes (11): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, Invite (+3 more)

### Community 41 - "menu/[slug]/page.tsx"
Cohesion: 0.18
Nodes (19): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, everything(), globalChange(), lastChange(), newest() (+11 more)

### Community 42 - "shifts/access.ts"
Cohesion: 0.16
Nodes (17): canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule(), scheduleRead(), scheduleRequest(), shiftContext, updateAbsence() (+9 more)

### Community 43 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.11
Nodes (22): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), CLAUDE.md (project instructions for Claude), Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra) (+14 more)

### Community 44 - "ItemSheet.tsx"
Cohesion: 0.08
Nodes (36): Bean(), Cube(), CupDiagram(), ING, Steam(), TasteMeter(), useDragRail(), ArrowIcon() (+28 more)

### Community 45 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 46 - "track"
Cohesion: 0.09
Nodes (27): metadata, NotFound(), defaultLocale, Locale, localeMeta, useSitePath(), AnalyticsTracker(), flush() (+19 more)

### Community 47 - "tasks/actions.ts"
Cohesion: 0.22
Nodes (15): down(), up(), down(), up(), createNoteAction(), editNoteTextAction(), fresh(), markNoteAction() (+7 more)

### Community 48 - "TableRoom.tsx"
Cohesion: 0.10
Nodes (34): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), Drizzle, getTables() (+26 more)

### Community 49 - "Voices.ts"
Cohesion: 0.13
Nodes (15): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+7 more)

### Community 50 - "tags.ts"
Cohesion: 0.12
Nodes (27): submit(), empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4() (+19 more)

### Community 51 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 52 - "web/package.json"
Cohesion: 0.07
Nodes (25): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+17 more)

### Community 53 - "Composer.tsx"
Cohesion: 0.15
Nodes (21): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), save(), dayOf() (+13 more)

### Community 54 - "Design language v2 doc"
Cohesion: 0.13
Nodes (18): packages/tokens (colour/type/space/motion tokens), Design language v2 doc, نمایش نتیجه رد عدم حضور در تقویم شخصی, رسید با نمایش ساعت ورود و خروج کنار هم, کارت حضور با یک اقدام متناسب با آخرین ثبت, نمایشگر صندوق با کد و زمان باقی‌مانده, زمان باقی‌مانده کد صندوق بر اساس ساعت سرور, پیام صبر برای کد بعدی نزدیک پایان اعتبار (+10 more)

### Community 55 - "menu/queries.ts"
Cohesion: 0.08
Nodes (35): NEW, SkinPicker(), ChoiceGroupVM, Menu, DietTag, EMBLEMS, HOUR_RE, Ingredient (+27 more)

### Community 56 - "Stats.tsx"
Cohesion: 0.05
Nodes (70): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+62 more)

### Community 57 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 58 - "jalali.ts"
Cohesion: 0.08
Nodes (53): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+45 more)

### Community 59 - "seed.ts"
Cohesion: 0.15
Nodes (18): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+10 more)

### Community 60 - "برنامه شیفت‌ها"
Cohesion: 0.10
Nodes (25): تکرار روزهای انتخابی در هفته‌های یکی‌درمیان, ثبت گروهی تاریخ‌های تیک‌خورده پس از بررسی دوباره هم‌زمانی, ویرایش هر نوبت تکراری مانند شیفت عادی, برگرداندن کل ثبت گروهی شیفت‌های تکراری, پیش‌نمایش روزهای قابل ثبت و دارای تداخل, الگوی روزانه یا هفتگی، روزهای هفته و تاریخ پایان تکرار, محدوده نوبت‌های آینده از روز نوار برای همین همکار یا همه همکارهای برنامه, حفظ نوبت‌های شروع‌شده و جداگانه ویرایش‌شده در مدیریت تکرار (+17 more)

### Community 61 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 62 - "ShopWindow.tsx"
Cohesion: 0.18
Nodes (17): Window, glide(), PageMap(), Part, sectionLabel(), Status, FIELDS, Picker() (+9 more)

### Community 63 - "[locale]/layout.tsx"
Cohesion: 0.13
Nodes (20): generateMetadata(), SiteLayout(), viewport, isLocale(), locales, websiteJsonLd(), swUrl(), OG_IMAGE (+12 more)

### Community 64 - "Dooz.ts"
Cohesion: 0.17
Nodes (10): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+2 more)

### Community 65 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 66 - "engine/server.ts"
Cohesion: 0.21
Nodes (19): lockAction(), SwitchResult, Modes, SECTIONS, device(), ENGINE_PATH, engineConfigured(), engineOwner() (+11 more)

### Community 67 - "trayStore.ts"
Cohesion: 0.19
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 68 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 69 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 70 - "find.ts"
Cohesion: 0.12
Nodes (23): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Findable (+15 more)

### Community 71 - "@playwright/test"
Cohesion: 0.12
Nodes (6): pages, stamp, adminApi(), isOn(), settled(), @playwright/test

### Community 72 - "codes.ts"
Cohesion: 0.24
Nodes (9): deviceOf(), dynamic, POST(), cachedStates(), keepStates(), attribute(), tableStates(), states (+1 more)

### Community 73 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 74 - "state.ts"
Cohesion: 0.14
Nodes (18): manifest(), closed, EngineLog, EngineRoom, COUNTER_MODES, CounterMode, DEFAULT_MODES, GUEST_MODES (+10 more)

### Community 75 - "SiteFooter.tsx"
Cohesion: 0.10
Nodes (26): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+18 more)

### Community 76 - "راهنمای کارکنان (Staff guide)"
Cohesion: 0.14
Nodes (22): ثبت‌های اخیر امتیاز کارهای همکار, Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), راهنمای کارکنان (Staff guide), نیازمند بررسی پس از گذشت ۱۶ ساعت یا ثبت ورود تازه پس از خروج فراموش‌شده, بازه گزارش و تنظیمات حضور, تأخیر، اضافه‌کاری و اختلاف ساعت‌ها, گرفتن کد تازه وقتی اعتبار کد صندوق رو به پایان است, ورود و خروج (+14 more)

### Community 77 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (22): token(), until(), wait(), ANALYTICS_EVENTS, QuestionShape, sign(), signGuestToken(), verifyGuestToken() (+14 more)

### Community 78 - "SectionGate"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 79 - "shifts/contract.ts"
Cohesion: 0.12
Nodes (22): applySeriesChangeAction(), previewSeriesChangeAction(), intervals(), issues, Props, SeriesDesk(), submit(), AbsenceInput (+14 more)

### Community 80 - "SurveyRunner.tsx"
Cohesion: 0.11
Nodes (27): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), FirstAsk() (+19 more)

### Community 81 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 82 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 83 - "site.ts"
Cohesion: 0.13
Nodes (16): robots(), INDEXNOW_KEY, pending, pingIndexNow(), send(), cafeJsonLd(), CITY_NAMES, DAY_MAP (+8 more)

### Community 84 - "Posts.ts"
Cohesion: 0.11
Nodes (20): formatSlug(), slugField(), normalizeFa(), readingMinutes(), slugify(), articleBlocks, EmbedBlock, FigureBlock (+12 more)

### Community 85 - "TasksRoom"
Cohesion: 0.16
Nodes (14): noteKindLabel(), closeMenu(), SearchIcon(), ShiftIcon(), TasksRoom(), changeActive(), clearBoardFilters(), duplicate() (+6 more)

### Community 86 - "proxy.ts"
Cohesion: 0.23
Nodes (11): sectionOfPath(), guestModeNow(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL (+3 more)

### Community 87 - "اعلام عدم حضور و حل تعارض"
Cohesion: 0.12
Nodes (18): فیلتر تداخل‌ها و باز کردن مستقیم شیفت هم‌زمان, اعلام عدم حضور برای یک یا چند روز کامل با تاریخ پایان فراگیر, اعلام عدم حضور برای بازه ساعتی, فقط درخواست‌های من برای مدیر, ویرایش یا حذف عدم حضور آینده خود, اعلام عدم حضور و حل تعارض, خلاصه تاریخ و دلیل و دکمه ثابت ثبت عدم حضور, فرم مستقل عدم حضور با حالت ساعتی و تمام‌روز (+10 more)

### Community 88 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 89 - "TodayBoard.tsx"
Cohesion: 0.15
Nodes (16): AnnounceSheet(), Entry, Group, IDEAS, initial(), Mark(), NoteSheet(), Out (+8 more)

### Community 90 - "EngineRoom.tsx"
Cohesion: 0.18
Nodes (17): setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf(), Lever() (+9 more)

### Community 91 - "deadline.ts"
Cohesion: 0.26
Nodes (14): deadlineDay, DeadlineValidation, Occurrence, oneOffCutoff(), optionalField(), parseTaskDeadline(), Repeat, taskDeadlineCutoff() (+6 more)

### Community 92 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 93 - "faNum"
Cohesion: 0.16
Nodes (18): faNum(), remove(), Field(), Options(), TYPE, avgOf(), dayOf(), Dossier() (+10 more)

### Community 94 - "SeasonFeature.tsx"
Cohesion: 0.24
Nodes (12): Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two() (+4 more)

### Community 95 - "کارکرد از نوبت‌های بسته و تأییدشده"
Cohesion: 0.12
Nodes (16): کارکرد از نوبت‌های بسته و تأییدشده, نیازمند بررسی برای نوبت منتظر تأیید یا خروج فراموش‌شده, کد شش‌رقمی حضور صندوق, چرخش یک‌دقیقه‌ای کد شش‌رقمی صندوق, شمارش اعتبار باقی‌مانده کد صندوق بر اساس زمان سرور, انتظار چندثانیه‌ای برای کد تازه نزدیک پایان اعتبار, ورود و خروج با کد صندوق و مکان معتبر, ساعت موظفی روزانه (+8 more)

### Community 96 - "route.tsx"
Cohesion: 0.20
Nodes (15): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+7 more)

### Community 97 - "payload.ts"
Cohesion: 0.13
Nodes (29): asMedia(), MediaLike, ORIGIN, relativeUrl(), thumb(), getStoryBody(), getWritingDesk(), idOf() (+21 more)

### Community 98 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 99 - "PricesRoom"
Cohesion: 0.24
Nodes (9): money(), pricesOf(), PricesRoom(), applyBulk(), closeBulk(), entriesFor(), saveLine(), signed() (+1 more)

### Community 100 - "engine.spec.ts"
Cohesion: 0.13
Nodes (7): OWNED, codes, tag, BASE, KEEPER, ROOMS, @axe-core/playwright

### Community 101 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 102 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 103 - "pwa.ts"
Cohesion: 0.31
Nodes (9): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+1 more)

### Community 104 - "passes.ts"
Cohesion: 0.11
Nodes (25): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+17 more)

### Community 106 - "KeyBoard.tsx"
Cohesion: 0.15
Nodes (29): dynamic, KeysPage(), metadata, Face(), KeyBoard(), label(), NewPersonSheet(), ordered() (+21 more)

### Community 107 - "room.spec.ts"
Cohesion: 0.24
Nodes (5): assign(), caseDay(), copy(), moreTools(), setTime()

### Community 108 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 109 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 110 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 111 - "next.config.ts"
Cohesion: 0.17
Nodes (9): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms (+1 more)

### Community 113 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 115 - "Task board and employee task interactions"
Cohesion: 0.33
Nodes (6): Task board and employee task interactions, Selectable task text and separate response control, Task board disclosures for recipient progress, advanced filters and ranking, Individual completion undo with focus returned to the completion key, Night composer sheet with persistent send key, keyboard choice groups, and exact recipient preview, Jalali deadlines, Tehran clock, deadline sorting and late text

### Community 116 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 117 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 118 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 119 - "CashierDisplay.tsx"
Cohesion: 0.35
Nodes (9): readCashierCodeAction(), CashierDisplay(), resetAfterHiding(), restoreFromCache(), show(), tick(), Display, CASHIER_ROLLOVER_WARNING_SECONDS (+1 more)

### Community 120 - "holds"
Cohesion: 0.13
Nodes (20): isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+12 more)

### Community 124 - "tasks/run.sh"
Cohesion: 0.20
Nodes (8): ABI_TASK_QA_CONTAINER, ABI_TASK_QA_DIR, ABI_TASK_QA_PASSWORD, NEXT_TELEMETRY_DISABLED, PAYLOAD_SECRET, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 125 - "راهنمای کارها و یادداشت‌ها"
Cohesion: 0.25
Nodes (8): مهلت یک‌باره یا روزانه، نزدیک‌ترین مهلت و دیرکرد, پیگیری کارها، وضعیت گیرندگان و گزارش روز, کار فردی، رقابتی و یادداشت, گیرندگان ثابت بر اساس فرد، نقش و برچسب شیفت, اصلاح متن و بازیابی کار بایگانی‌شده, راهنمای کارها و یادداشت‌ها, نوبت روزانه تهران و امتیاز کار, ثبت کار و گرفتن امتیاز بعد از مهلت، همراه برچسب با تأخیر

### Community 126 - "منوی کوچک نوار شیفت و ساعت دقیق"
Cohesion: 0.20
Nodes (10): تاریخ‌گزین کوچک روز آغاز و پایان, کپی شیفت به روز دیگر همراه پاره‌ها و فاصله‌ها, ویرایش شیفت از منوی نوار و ورود دقیقه با صفحه‌کلید, ویرایش جداگانه شیفت‌های ثبت‌شده پیش از مدیریت تکرار, حفظ نوبت‌های شروع‌شده یا جداگانه ویرایش‌شده, مدیریت تکرار برای جابه‌جایی یا لغو نوبت‌های آینده, همین شیفت برای همکار دیگر, همکار فعلی به عنوان محدوده پیش‌فرض و پیش‌نمایش نوبت‌ها پیش از تأیید (+2 more)

### Community 127 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 128 - "tehranDate"
Cohesion: 0.18
Nodes (15): JALALI_MONTHS, tehranDate(), awardDate, faInt(), formatCurrentMonthLabel(), safeInt(), StaffTaskScoreData, completedThisMonth() (+7 more)

### Community 129 - "boot.ts"
Cohesion: 0.33
Nodes (10): bootEngine(), forcedOff(), storedModes(), withCeiling(), ensureEngine(), loadEngine(), readStoredModes(), writeMode() (+2 more)

### Community 131 - "پنل پیشنهاد چیدمان"
Cohesion: 0.22
Nodes (9): پیشنهاد و کمبود نیروی روز باز, پیشنهاد چیدمان, پنل پیشنهاد چیدمان, فهرست شیفت‌های پیشنهادی, تاریخ روز باز در پیشنهاد چیدمان, فهرست بازه‌های کمبود نیرو, چیدمان و کمبودهای روز انتخاب‌شده, انتخاب عنوان کاری پوشش نیرو از فهرست کارکنان (+1 more)

### Community 133 - "PhoneDesk.tsx"
Cohesion: 0.29
Nodes (6): coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW

### Community 134 - "shifts/run.sh"
Cohesion: 0.25
Nodes (7): ABI_SHIFT_TEST_CONTAINER, DATABASE_URL, PAYLOAD_SECRET, POSTGRES_PASSWORD, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 135 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.25
Nodes (7): امنیت، به زبان ساده, برنامه شیفت‌ها, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

### Community 136 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 140 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 141 - "keys.ts"
Cohesion: 0.11
Nodes (25): ClosedRoom(), dynamic, metadata, PersonVM, Door, doorsFor(), fa(), tableScansSince() (+17 more)

### Community 142 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 143 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 144 - "engine.test.ts"
Cohesion: 0.38
Nodes (5): base32(), totpAt(), RFC-6238, manager(), RFC-6238

### Community 147 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 148 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 153 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 154 - "کارت جزئیات کنار نوار شیفت"
Cohesion: 0.40
Nodes (5): کارت جزئیات کنار نوار شیفت, ویرایش همین شیفت در کارت جزئیات نوار شیفت, مدیریت تکرار در کارت جزئیات نوار شیفت, پیش‌نمایش نوبت‌ها، محدوده همکارها و تاریخ آغاز تغییر تکرار, قرارگیری کارت بالای نوار و در صورت کمبود جا زیر آن

### Community 155 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **115 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+110 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1290 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **46 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `ShiftRoom.tsx`, `shifts/actions.ts`, `toFaDigits`, `MenuDesk.tsx`, `attendanceActions.ts`, `TasksRoom.tsx`, `getPayloadClient`, `security.ts`, `TicketBooth.tsx`, `MenuExperience.tsx`, `keys.ts`, `apps_web_src_payload_types`, `Gramophone.tsx`, `src/constants.ts`, `counter/page.tsx`, `persian.ts`, `Tapes.tsx`, `counter/layout.tsx`, `serverErrors.ts`, `counter/actions.ts`, `MusicRoom.tsx`, `journal/[slug]/page.tsx`, `MyCard.tsx`, `WritingDesk.tsx`, `revalidate.ts`, `[locale]/menu/page.tsx`, `ForYou.tsx`, `members/server.ts`, `react`, `[locale]/page.tsx`, `ItemRow.tsx`, `menu/[slug]/page.tsx`, `ItemSheet.tsx`, `track`, `tasks/actions.ts`, `TableRoom.tsx`, `PhoneCorner.tsx`, `web/package.json`, `Stats.tsx`, `WaysTable.tsx`, `ShopWindow.tsx`, `[locale]/layout.tsx`, `(payload)/layout.tsx`, `engine/server.ts`, `engine/page.tsx`, `state.ts`, `SiteFooter.tsx`, `SectionGate`, `SurveyRunner.tsx`, `site.ts`, `proxy.ts`, `EngineRoom.tsx`, `faNum`, `SeasonFeature.tsx`, `route.tsx`, `payload.ts`, `InstagramShelf.tsx`, `passes.ts`, `KeyBoard.tsx`, `next.config.ts`?**
  _High betweenness centrality (0.145) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _115 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ShiftRoom.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05861386138613861 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `ShiftRoom.tsx`, `toFaDigits`, `MenuDesk.tsx`, `next`, `TasksRoom.tsx`, `PhoneDesk.tsx`, `TicketBooth.tsx`, `MenuExperience.tsx`, `Booth.tsx`, `Gramophone.tsx`, `PageLoading`, `src/constants.ts`, `counter/page.tsx`, `persian.ts`, `Tapes.tsx`, `counter/layout.tsx`, `counter/actions.ts`, `games.ts`, `PricesRoom.tsx`, `MusicRoom.tsx`, `SignboardRoom.tsx`, `journal/[slug]/page.tsx`, `MyCard.tsx`, `WritingDesk.tsx`, `[locale]/menu/page.tsx`, `ForYou.tsx`, `[locale]/page.tsx`, `ItemRow.tsx`, `menu/[slug]/page.tsx`, `ItemSheet.tsx`, `track`, `TableRoom.tsx`, `PhoneCorner.tsx`, `web/package.json`, `Composer.tsx`, `menu/queries.ts`, `Stats.tsx`, `WaysTable.tsx`, `jalali.ts`, `ShopWindow.tsx`, `[locale]/layout.tsx`, `(payload)/layout.tsx`, `trayStore.ts`, `engine/page.tsx`, `SiteFooter.tsx`, `shifts/contract.ts`, `SurveyRunner.tsx`, `TodayBoard.tsx`, `EngineRoom.tsx`, `faNum`, `SeasonFeature.tsx`, `payload.ts`, `KeyBoard.tsx`, `Insights.tsx`, `CashierDisplay.tsx`?**
  _High betweenness centrality (0.136) - this node is a cross-community bridge._
- **Should `shifts/actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07302631578947369 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._