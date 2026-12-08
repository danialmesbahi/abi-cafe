# Graph Report - abi-task-board-review.skfe6w4j  (2026-12-08)

## Corpus Check
- 638 files · ~383,783 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 97 file(s) not represented in the graph (top: .css 85, (none) 8, .example 2)

## Summary
- 4157 nodes · 12483 edges · 159 communities (143 shown, 16 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 175 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- engine/server.ts
- store.ts
- ShiftRoom.tsx
- payload.config.ts
- say
- Gramophone.tsx
- src/constants.ts
- instagramFeed.ts
- security.ts
- SurveyRunner.tsx
- counter/actions.ts
- menu/queries.ts
- getPayloadClient
- instagramFeed.ts
- apps_web_src_payload_types
- Tapes.tsx
- @playwright/test
- requireStaff
- journal/[slug]/page.tsx
- getPayloadClient
- ItemSheet.tsx
- MenuExperience.tsx
- PasswordForm.tsx
- DayBook.tsx
- members/server.ts
- relativeUrl
- keys.ts
- tehranDate
- journal/[slug]/page.tsx
- MyCard.tsx
- TasksRoom.tsx
- PricesRoom.tsx
- PageLoading
- games.ts
- shifts/access.ts
- Hall.ts
- getStaff
- CLAUDE.md (project instructions for Claude)
- ItemRow.tsx
- MusicRoom.tsx
- FlavorMap.tsx
- ipad.cjs
- payload
- season.ts
- SiteFooter.tsx
- session.ts
- EngineRoom.tsx
- route.tsx
- find.ts
- Stats.tsx
- state.ts
- realMenu.ts
- jalali.ts
- ref_path
- taskBoardLogic.ts
- Posts.ts
- views.tsx
- dependencies
- src/constants.ts
- site.ts
- (payload)/layout.tsx
- instagram.ts
- SurveyDesk.tsx
- Hall.ts
- persian.ts
- next
- tags.ts
- Shell.tsx
- site.ts
- scripts
- [...slug]/route.ts
- addMonths
- [locale]/games/page.tsx
- SectionGate
- InstagramShelf.tsx
- timelineLogic.ts
- WritingDesk.tsx
- actor
- راهنمای کارکنان (Staff guide)
- games/package.json
- qr.ts
- tasks/browser-seed.ts
- proxy.ts
- Blue Card guest profile (کارت آبی)
- اعلام عدم حضور و حل تعارض
- contracts/package.json
- app-icon.cjs
- menu/[slug]/page.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- Design language v2 doc
- home/data.ts
- scripts
- today/page.tsx
- @payloadcms/db-postgres
- say
- PhoneDesk.tsx
- ref_vitest
- demo-voices.ts
- [locale]/menu/page.tsx
- phone.cjs
- 20260929_223055_initial.ts
- browser.sh
- برنامه شیفت‌ها
- shot.mjs
- counter/page.tsx
- @playwright/test
- تکرار شیفت
- next.config.ts
- voices/constants.ts
- سرور آنلاین سایت (در حال ساخت)
- devDependencies
- Insights.tsx
- Shelves.tsx
- SurveyResults.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- import-music.ts
- members/collections.ts
- room.spec.ts
- music-tags.test.ts
- attendance/contract.ts
- tokens/package.json
- persian.ts
- tokens/src/index.ts
- counter/surveys/page.tsx
- [locale]/menu/page.tsx
- SheetSwipe.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- shifts/browser-seed.ts
- TodayBoard.tsx
- SeasonLayer.tsx
- pre-commit
- 20260930_015645_v2_music.ts
- @payloadcms/db-postgres
- demo-voices.ts
- 20261002_131854_v4_counter_rooms.ts
- migrations/index.ts
- tasks/actions.ts
- 20261006_065057_v11_web_vitals.ts
- Users.ts
- 20261007_015741_v15_members.ts
- 20261013_041521_v16_staff_notes.ts
- engine.spec.ts
- 20261013_055625_v19_watch_events.ts
- 20261016_150125_v20_voice_listens.ts
- TaskComposer
- SeasonFeature.tsx
- 20261017_221037_v22_instagram_abicafebar.ts
- [locale]/layout.tsx
- 20261028_010023_v24_voice_photo_shown.ts
- read.mjs
- serverErrors.ts
- qrcode
- 20261003_212156_v6_home_sections.ts
- 20261013_053221_v18_engine_room.ts
- 20261110_105248_v38_tax_percent.ts
- 20261202_123000_v39_competitive_tasks.ts

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 184 edges
2. `toFaDigits()` - 170 edges
3. `next` - 145 edges
4. `react` - 132 edges
5. `actor()` - 99 edges
6. `faNum()` - 84 edges
7. `say()` - 75 edges
8. `payload` - 61 edges
9. `@payloadcms/db-postgres` - 58 edges
10. `ShiftRoom()` - 58 edges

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

## Communities (159 total, 16 thin omitted)

### Community 0 - "engine/server.ts"
Cohesion: 0.17
Nodes (22): currentSessionId(), storedModes(), cleanModes(), device(), engineConfigured(), ensureEngine(), loadEngine(), log() (+14 more)

### Community 1 - "store.ts"
Cohesion: 0.07
Nodes (80): down(), up(), actor(), mode(), acceptCoverageAction(), change(), coverageNeedAction(), deleteAbsenceAction() (+72 more)

### Community 2 - "ShiftRoom.tsx"
Cohesion: 0.10
Nodes (42): toLatinDigits(), AbsenceEditor(), Props, ClockField(), parseClock(), CoverageDesk(), change(), load() (+34 more)

### Community 3 - "payload.config.ts"
Cohesion: 0.06
Nodes (30): Item, MEALS, AnalyticsEvents, Authors, group, JournalCategories, Tags, closed (+22 more)

### Community 4 - "say"
Cohesion: 0.08
Nodes (40): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+32 more)

### Community 5 - "Gramophone.tsx"
Cohesion: 0.07
Nodes (64): dynamic, metadata, ShiftPage(), down(), up(), readAttendanceMonthAction(), readAttendanceQueueAction(), readCashierCodeAction() (+56 more)

### Community 6 - "src/constants.ts"
Cohesion: 0.10
Nodes (49): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+41 more)

### Community 7 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 8 - "security.ts"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 9 - "SurveyRunner.tsx"
Cohesion: 0.14
Nodes (23): flush(), flushTrack(), getSource(), optedOut(), queue, sessionId(), track(), Answers (+15 more)

### Community 10 - "counter/actions.ts"
Cohesion: 0.10
Nodes (42): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, createPersonAction(), keeper(), LoginResult (+34 more)

### Community 11 - "menu/queries.ts"
Cohesion: 0.04
Nodes (82): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+74 more)

### Community 12 - "getPayloadClient"
Cohesion: 0.10
Nodes (38): saveSignboardAction(), getSignboard(), Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock() (+30 more)

### Community 13 - "instagramFeed.ts"
Cohesion: 0.10
Nodes (43): toFaDigits(), Dropdown(), HOURS, Option, QUARTERS, usePhone(), readClockAction(), reviewAttendanceAction() (+35 more)

### Community 14 - "apps_web_src_payload_types"
Cohesion: 0.10
Nodes (38): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+30 more)

### Community 15 - "Tapes.tsx"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 16 - "@playwright/test"
Cohesion: 0.07
Nodes (49): ClosedRoom(), dynamic, metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+41 more)

### Community 17 - "requireStaff"
Cohesion: 0.07
Nodes (56): Toast, useDialog(), decideVoiceAction(), eraseVoiceAction(), STATUSES, voiceDetailsAction(), voicePhotoShownAction(), voiceWordsAction() (+48 more)

### Community 18 - "journal/[slug]/page.tsx"
Cohesion: 0.18
Nodes (17): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), ArticleBar(), BackIcon() (+9 more)

### Community 19 - "getPayloadClient"
Cohesion: 0.16
Nodes (24): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getPayloadClient, logoutAction(), LAYOUTS, Story (+16 more)

### Community 20 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (40): adjust(), bulkPriceAction(), clean(), setPriceAction(), PriceBook, PriceLine, PriceLog, PriceSection (+32 more)

### Community 21 - "MenuExperience.tsx"
Cohesion: 0.08
Nodes (43): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), Drizzle, getTables() (+35 more)

### Community 22 - "PasswordForm.tsx"
Cohesion: 0.05
Nodes (69): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+61 more)

### Community 23 - "DayBook.tsx"
Cohesion: 0.12
Nodes (20): CalendarBarActions(), action(), dismiss(), outside(), Icon(), icons, Props, calendarDay() (+12 more)

### Community 24 - "members/server.ts"
Cohesion: 0.05
Nodes (62): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, Answer (+54 more)

### Community 25 - "relativeUrl"
Cohesion: 0.11
Nodes (22): asMedia(), MediaLike, ORIGIN, relativeUrl(), formatDate(), Embed(), parseEmbed(), Provider (+14 more)

### Community 26 - "keys.ts"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 27 - "tehranDate"
Cohesion: 0.11
Nodes (20): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+12 more)

### Community 28 - "journal/[slug]/page.tsx"
Cohesion: 0.08
Nodes (34): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter) (+26 more)

### Community 29 - "MyCard.tsx"
Cohesion: 0.10
Nodes (35): dynamic, GamesRoom(), metadata, issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc (+27 more)

### Community 30 - "TasksRoom.tsx"
Cohesion: 0.07
Nodes (62): Avatar(), setNoteActiveAction(), ChevronIcon(), MonthlyRanking(), TrophyIcon(), ALL_SHIFTS, AudienceSelection, BoardFilters (+54 more)

### Community 31 - "PricesRoom.tsx"
Cohesion: 0.20
Nodes (20): JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), toJalali(), fa(), LENGTHS, SeasonDraft, SeasonPicker() (+12 more)

### Community 32 - "PageLoading"
Cohesion: 0.10
Nodes (32): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+24 more)

### Community 33 - "games.ts"
Cohesion: 0.10
Nodes (24): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), CLAUDE.md (project instructions for Claude), Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra) (+16 more)

### Community 34 - "shifts/access.ts"
Cohesion: 0.06
Nodes (34): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+26 more)

### Community 35 - "Hall.ts"
Cohesion: 0.08
Nodes (21): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+13 more)

### Community 36 - "getStaff"
Cohesion: 0.36
Nodes (7): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), nowInTehran(), getStaff

### Community 37 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.07
Nodes (38): NEW, SkinPicker(), ChoiceGroupVM, Menu, DietTag, EMBLEMS, HOUR_RE, Ingredient (+30 more)

### Community 38 - "ItemRow.tsx"
Cohesion: 0.08
Nodes (46): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction(), TONES (+38 more)

### Community 39 - "MusicRoom.tsx"
Cohesion: 0.16
Nodes (27): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+19 more)

### Community 40 - "FlavorMap.tsx"
Cohesion: 0.12
Nodes (20): generateMetadata(), HomePage(), revalidate, SeasonPick, EMBLEM_ART, HarborHero(), HERO_ART, HomeFlow() (+12 more)

### Community 41 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 42 - "payload"
Cohesion: 0.16
Nodes (17): guardFields(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf(), DAILY (+9 more)

### Community 43 - "season.ts"
Cohesion: 0.11
Nodes (42): pick(), createTeamShiftsAction(), newPart(), shiftConflicts(), ShiftRoom(), apply(), create(), drop() (+34 more)

### Community 44 - "SiteFooter.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 45 - "session.ts"
Cohesion: 0.10
Nodes (18): formatSlug(), slugField(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock (+10 more)

### Community 46 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (22): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+14 more)

### Community 47 - "route.tsx"
Cohesion: 0.15
Nodes (22): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+14 more)

### Community 48 - "find.ts"
Cohesion: 0.14
Nodes (31): FocusRequest, ForYou(), change(), Mark(), TaskGroup(), TaskRow(), ConfirmedMark, isActionableForMe() (+23 more)

### Community 49 - "Stats.tsx"
Cohesion: 0.07
Nodes (46): faNum(), deleteSurveyAction(), saveSurveyAction(), setSurveyStatusAction(), SurveyWords, toBlocks(), TYPES, Arrow() (+38 more)

### Community 50 - "state.ts"
Cohesion: 0.17
Nodes (18): manifest(), bootEngine(), forcedOff(), withCeiling(), COUNTER_MODES, CounterMode, DEFAULT_MODES, GUEST_MODES (+10 more)

### Community 51 - "realMenu.ts"
Cohesion: 0.17
Nodes (7): main(), up(), DRAWN, SYRUP, importRealMenu(), Row, ShelfDoc

### Community 52 - "jalali.ts"
Cohesion: 0.06
Nodes (25): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+17 more)

### Community 53 - "ref_path"
Cohesion: 0.15
Nodes (15): GET(), revalidate, GET(), revalidate, GET(), revalidate, NOT_TO_CONFUSE, TYPED_NAMES (+7 more)

### Community 54 - "taskBoardLogic.ts"
Cohesion: 0.13
Nodes (21): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Findable, findVoices() (+13 more)

### Community 55 - "Posts.ts"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 56 - "views.tsx"
Cohesion: 0.12
Nodes (22): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+14 more)

### Community 57 - "dependencies"
Cohesion: 0.14
Nodes (20): audit(), changePasswordAction(), loginAction(), setNameAction(), Eye(), JsFlag(), NameEditor(), PenIcon() (+12 more)

### Community 58 - "src/constants.ts"
Cohesion: 0.09
Nodes (39): metadata, RecordPage(), formatDuration(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES (+31 more)

### Community 59 - "site.ts"
Cohesion: 0.14
Nodes (21): metadata, revalidate, SurveysPage(), getNotebook(), NoteSurvey, toDraft(), getOpenSurveys(), isSurveyOpen() (+13 more)

### Community 60 - "(payload)/layout.tsx"
Cohesion: 0.08
Nodes (47): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+39 more)

### Community 61 - "instagram.ts"
Cohesion: 0.23
Nodes (13): Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count(), counts(), decode() (+5 more)

### Community 62 - "SurveyDesk.tsx"
Cohesion: 0.14
Nodes (21): FirstAsk(), HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS (+13 more)

### Community 63 - "Hall.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), run() (+5 more)

### Community 64 - "persian.ts"
Cohesion: 0.21
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), searchKey(), weekday (+2 more)

### Community 65 - "next"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 66 - "tags.ts"
Cohesion: 0.13
Nodes (21): tehranDate(), tehranDayLine(), awardDate, faInt(), formatCurrentMonthLabel(), safeInt(), StaffTaskScoreData, TaskDatePicker() (+13 more)

### Community 67 - "Shell.tsx"
Cohesion: 0.07
Nodes (53): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+45 more)

### Community 68 - "site.ts"
Cohesion: 0.14
Nodes (21): robots(), AboutPage(), revalidate, JournalPage(), metadata, revalidate, metadata, revalidate (+13 more)

### Community 69 - "scripts"
Cohesion: 0.19
Nodes (18): saveWindowAction(), Window, glide(), PageMap(), Part, sectionLabel(), Status, FIELDS (+10 more)

### Community 70 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 71 - "addMonths"
Cohesion: 0.19
Nodes (12): addMonths(), monthsRange(), href(), move(), navigate(), MONTH_THEMES, lastYear, MORE (+4 more)

### Community 72 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 73 - "SectionGate"
Cohesion: 0.13
Nodes (26): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), single() (+18 more)

### Community 74 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 75 - "timelineLogic.ts"
Cohesion: 0.19
Nodes (15): ownerOrKeeper(), StaffPhotos, holds(), canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule(), scheduleRead() (+7 more)

### Community 76 - "WritingDesk.tsx"
Cohesion: 0.07
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 77 - "actor"
Cohesion: 0.20
Nodes (19): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+11 more)

### Community 78 - "راهنمای کارکنان (Staff guide)"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 79 - "games/package.json"
Cohesion: 0.12
Nodes (21): کارکرد از نوبت‌های بسته و تأییدشده, کد شش‌رقمی حضور صندوق, ورود و خروج با کد صندوق و مکان معتبر, ساعت موظفی روزانه, ثبت ورود تازه بعد از خروج فراموش‌شده, گزارش کارکرد ماه شمسی, آزمون محلی دفتر شیفت و حضور, تنظیم محدوده کافه (+13 more)

### Community 80 - "qr.ts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 82 - "proxy.ts"
Cohesion: 0.11
Nodes (31): deleteStoryAction(), openStoryAction(), saveStoryAction(), blockNode(), el(), FigureImage, imageOf(), Lex (+23 more)

### Community 83 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.20
Nodes (11): clock(), HomeInstall(), INSIDE, InstallApp(), LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 84 - "اعلام عدم حضور و حل تعارض"
Cohesion: 0.17
Nodes (17): Desk, DeskCategory, TimePick(), BadgesView(), clamp(), Drag, FlavorView(), at() (+9 more)

### Community 85 - "contracts/package.json"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 86 - "app-icon.cjs"
Cohesion: 0.22
Nodes (6): brand, fs, out, path, sharp, waves

### Community 87 - "menu/[slug]/page.tsx"
Cohesion: 0.15
Nodes (16): packages/tokens (colour/type/space/motion tokens), Task board and employee task interactions, Design language v2 doc, نشان متنی تداخل با شیفت, کارت جزئیات کنار نوار شیفت, رسید با نمایش ساعت ورود و خروج کنار هم, کارت حضور با یک اقدام متناسب با آخرین ثبت, نمایشگر صندوق با کد و زمان باقی‌مانده (+8 more)

### Community 88 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 89 - "Design language v2 doc"
Cohesion: 0.14
Nodes (21): dynamic, POST(), dynamic, GET(), cleanFa(), SECURE_COOKIES, avatarOf(), Claim (+13 more)

### Community 90 - "home/data.ts"
Cohesion: 0.36
Nodes (7): daysBetween(), getShelf(), idOf(), Pick, SeasonSheet, Shelf, thumb()

### Community 91 - "scripts"
Cohesion: 0.19
Nodes (15): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+7 more)

### Community 92 - "today/page.tsx"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 93 - "@payloadcms/db-postgres"
Cohesion: 0.02
Nodes (8): down(), up(), migrations, NoteInput, markStaffNote(), create(), staff(), @payloadcms/db-postgres

### Community 94 - "say"
Cohesion: 0.11
Nodes (31): saveMenuSignAction(), SignView(), removeRecordAction(), setShelfPricesAction(), logRoom(), say(), setAnnouncementAction(), setOptionOutAction() (+23 more)

### Community 95 - "PhoneDesk.tsx"
Cohesion: 0.29
Nodes (6): coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW

### Community 96 - "ref_vitest"
Cohesion: 0.07
Nodes (29): token(), until(), wait(), fakeReq(), revalidateSite, runAfterChange(), ANALYTICS_EVENTS, QuestionShape (+21 more)

### Community 97 - "demo-voices.ts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 98 - "[locale]/menu/page.tsx"
Cohesion: 0.12
Nodes (27): MEAL_LABEL, MenuPage(), revalidate, generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, storiesForItems() (+19 more)

### Community 99 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 100 - "20260929_223055_initial.ts"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 101 - "browser.sh"
Cohesion: 0.19
Nodes (16): ثبت‌های اخیر امتیاز کارهای همکار, Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), راهنمای کارکنان (Staff guide), بازه گزارش و تنظیمات حضور, تأخیر، اضافه‌کاری و اختلاف ساعت‌ها, ورود و خروج, خروج قبلی را فراموش کردی؟, گزارش فردی کارکرد ماه (+8 more)

### Community 102 - "برنامه شیفت‌ها"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 104 - "counter/page.tsx"
Cohesion: 0.15
Nodes (14): audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL, Users (+6 more)

### Community 105 - "@playwright/test"
Cohesion: 0.10
Nodes (10): pages, OWNED, adminApi(), BASE, isOn(), KEEPER, settled(), ROOMS (+2 more)

### Community 106 - "تکرار شیفت"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 107 - "next.config.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 110 - "voices/constants.ts"
Cohesion: 0.20
Nodes (9): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+1 more)

### Community 111 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 112 - "devDependencies"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 113 - "Insights.tsx"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 115 - "Shelves.tsx"
Cohesion: 0.38
Nodes (12): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+4 more)

### Community 116 - "SurveyResults.tsx"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 117 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.15
Nodes (13): اعلام عدم حضور برای یک یا چند روز کامل با تاریخ پایان فراگیر, خلاصه تاریخ و دلیل و دکمه ثابت ثبت عدم حضور, تاریخ‌گزین کوچک روز آغاز و پایان, فرم مستقل عدم حضور با حالت ساعتی و تمام‌روز, کپی شیفت به روز دیگر همراه پاره‌ها و فاصله‌ها, اصلاح یا حذف بازه آینده پیش از رد شدن, ویرایش شیفت از منوی نوار و ورود دقیقه با صفحه‌کلید, اعلام عدم حضور ساعتی یا تمام روز با احتساب تاریخ پایان (+5 more)

### Community 118 - "import-music.ts"
Cohesion: 0.18
Nodes (13): تکرار روزهای انتخابی در هفته‌های یکی‌درمیان, ثبت گروهی تاریخ‌های تیک‌خورده پس از بررسی دوباره هم‌زمانی, ویرایش هر نوبت تکراری مانند شیفت عادی, برگرداندن کل ثبت گروهی شیفت‌های تکراری, پیش‌نمایش روزهای قابل ثبت و دارای تداخل, الگوی روزانه یا هفتگی، روزهای هفته و تاریخ پایان تکرار, تکرار شیفت, برنامه شیفت به وقت تهران (+5 more)

### Community 119 - "members/collections.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 120 - "room.spec.ts"
Cohesion: 0.27
Nodes (13): formatStaffShiftsSummary(), normalizeStaffShifts(), PersonFace(), ShiftGlyph(), STAFF_SHIFT_LABELS, StaffPersonShiftsField(), StaffShiftPerson, StaffTaskShifts() (+5 more)

### Community 121 - "music-tags.test.ts"
Cohesion: 0.15
Nodes (17): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+9 more)

### Community 122 - "attendance/contract.ts"
Cohesion: 0.16
Nodes (17): everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap(), sectionOfPath() (+9 more)

### Community 125 - "tokens/package.json"
Cohesion: 0.18
Nodes (12): فیلتر تداخل‌ها و باز کردن مستقیم شیفت هم‌زمان, اعلام عدم حضور برای بازه ساعتی, فقط درخواست‌های من برای مدیر, ویرایش یا حذف عدم حضور آینده خود, اعلام عدم حضور و حل تعارض, نمای تداخل‌های درخواست‌های عدم حضور, درخواست‌های جاری و آینده, نمای درخواست‌های خود مدیر (+4 more)

### Community 126 - "persian.ts"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 127 - "tokens/src/index.ts"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 128 - "counter/surveys/page.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 131 - "[locale]/menu/page.tsx"
Cohesion: 0.27
Nodes (9): isStaff(), publishedOrStaff(), ownMarks(), readMine(), StaffNoteMarks, StaffNotes, isMarkWrite(), markContext (+1 more)

### Community 133 - "SheetSwipe.tsx"
Cohesion: 0.18
Nodes (9): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+1 more)

### Community 134 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.16
Nodes (8): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui, react

### Community 136 - "TodayBoard.tsx"
Cohesion: 0.20
Nodes (8): ABI_TASK_QA_CONTAINER, ABI_TASK_QA_DIR, ABI_TASK_QA_PASSWORD, NEXT_TELEMETRY_DISABLED, PAYLOAD_SECRET, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 139 - "SeasonLayer.tsx"
Cohesion: 0.28
Nodes (4): assign(), copy(), moreTools(), setTime()

### Community 143 - "pre-commit"
Cohesion: 0.25
Nodes (7): ABI_SHIFT_TEST_CONTAINER, DATABASE_URL, PAYLOAD_SECRET, POSTGRES_PASSWORD, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 144 - "20260930_015645_v2_music.ts"
Cohesion: 0.25
Nodes (7): امنیت، به زبان ساده, برنامه شیفت‌ها, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

### Community 145 - "@payloadcms/db-postgres"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 146 - "demo-voices.ts"
Cohesion: 0.18
Nodes (10): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+2 more)

### Community 147 - "20261002_131854_v4_counter_rooms.ts"
Cohesion: 0.33
Nodes (6): ctx(), dirname, run(), sleeveImage(), MUSIC, dotenv

### Community 148 - "migrations/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 151 - "tasks/actions.ts"
Cohesion: 0.20
Nodes (16): createNoteAction(), editNoteTextAction(), fresh(), noteText(), clearAudience(), reset(), send(), EditorProps (+8 more)

### Community 153 - "20261006_065057_v11_web_vitals.ts"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 156 - "20261007_015741_v15_members.ts"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 157 - "20261013_041521_v16_staff_notes.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 158 - "engine.spec.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 161 - "TaskComposer"
Cohesion: 0.33
Nodes (3): codes, phone(), tag

### Community 162 - "SeasonFeature.tsx"
Cohesion: 0.33
Nodes (6): پیگیری کارها، وضعیت گیرندگان و گزارش روز, کار فردی، رقابتی و یادداشت, گیرندگان ثابت بر اساس فرد، نقش و برچسب شیفت, اصلاح متن و بازیابی کار بایگانی‌شده, راهنمای کارها و یادداشت‌ها, نوبت روزانه تهران و امتیاز کار

### Community 163 - "20261017_221037_v22_instagram_abicafebar.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 164 - "[locale]/layout.tsx"
Cohesion: 0.12
Nodes (17): generateMetadata(), SiteLayout(), viewport, metadata, NotFound(), isLocale(), cafeJsonLd(), websiteJsonLd() (+9 more)

### Community 167 - "read.mjs"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **90 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+85 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1251 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `@playwright/test` to `engine/server.ts`, `store.ts`, `ShiftRoom.tsx`, `Gramophone.tsx`, `src/constants.ts`, `یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)`, `security.ts`, `SurveyRunner.tsx`, `counter/actions.ts`, `menu/queries.ts`, `getPayloadClient`, `instagramFeed.ts`, `apps_web_src_payload_types`, `requireStaff`, `journal/[slug]/page.tsx`, `getPayloadClient`, `ItemSheet.tsx`, `MenuExperience.tsx`, `PasswordForm.tsx`, `tasks/actions.ts`, `members/server.ts`, `relativeUrl`, `tehranDate`, `MyCard.tsx`, `TasksRoom.tsx`, `PageLoading`, `getStaff`, `[locale]/layout.tsx`, `20261028_010023_v24_voice_photo_shown.ts`, `ItemRow.tsx`, `FlavorMap.tsx`, `MusicRoom.tsx`, `SiteFooter.tsx`, `EngineRoom.tsx`, `route.tsx`, `find.ts`, `Stats.tsx`, `state.ts`, `jalali.ts`, `Posts.ts`, `views.tsx`, `dependencies`, `src/constants.ts`, `site.ts`, `(payload)/layout.tsx`, `SurveyDesk.tsx`, `Shell.tsx`, `site.ts`, `scripts`, `[locale]/games/page.tsx`, `InstagramShelf.tsx`, `proxy.ts`, `اعلام عدم حضور و حل تعارض`, `contracts/package.json`, `Design language v2 doc`, `scripts`, `today/page.tsx`, `say`, `[locale]/menu/page.tsx`, `20260929_223055_initial.ts`, `members/collections.ts`, `room.spec.ts`, `music-tags.test.ts`, `attendance/contract.ts`?**
  _High betweenness centrality (0.140) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _90 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07194392908678623 - nodes in this community are weakly interconnected._
- **Why does `react` connect `یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)` to `counter/surveys/page.tsx`, `ShiftRoom.tsx`, `say`, `security.ts`, `SurveyRunner.tsx`, `counter/actions.ts`, `menu/queries.ts`, `getPayloadClient`, `instagramFeed.ts`, `apps_web_src_payload_types`, `requireStaff`, `journal/[slug]/page.tsx`, `getPayloadClient`, `ItemSheet.tsx`, `MenuExperience.tsx`, `PasswordForm.tsx`, `DayBook.tsx`, `tasks/actions.ts`, `relativeUrl`, `members/server.ts`, `tehranDate`, `20261006_065057_v11_web_vitals.ts`, `MyCard.tsx`, `TasksRoom.tsx`, `20261013_055625_v19_watch_events.ts`, `PageLoading`, `keys.ts`, `[locale]/layout.tsx`, `CLAUDE.md (project instructions for Claude)`, `ItemRow.tsx`, `MusicRoom.tsx`, `FlavorMap.tsx`, `season.ts`, `SiteFooter.tsx`, `EngineRoom.tsx`, `find.ts`, `Stats.tsx`, `jalali.ts`, `ref_path`, `views.tsx`, `dependencies`, `src/constants.ts`, `(payload)/layout.tsx`, `SurveyDesk.tsx`, `tags.ts`, `Shell.tsx`, `scripts`, `actor`, `proxy.ts`, `Blue Card guest profile (کارت آبی)`, `اعلام عدم حضور و حل تعارض`, `scripts`, `today/page.tsx`, `say`, `PhoneDesk.tsx`, `[locale]/menu/page.tsx`, `20260929_223055_initial.ts`, `room.spec.ts`, `music-tags.test.ts`?**
  _High betweenness centrality (0.134) - this node is a cross-community bridge._
- **Should `ShiftRoom.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10056497175141244 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._