# Graph Report - Abi Cafe - Shifts  (2026-12-07)

## Corpus Check
- 608 files · ~359,699 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 94 file(s) not represented in the graph (top: .css 81, (none) 9, .example 2)

## Summary
- 3874 nodes · 11418 edges · 184 communities (146 shown, 38 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 137 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `327fbd9e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Stats.tsx
- Gramophone.tsx
- Booth.tsx
- preview-main.mjs
- MusicRoom.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- attendanceActions.ts
- security.ts
- dependencies
- games.ts
- games/actions.ts
- menu/constants.ts
- TableRoom.tsx
- counter/page.tsx
- compilerOptions
- PageLoading
- WritingDesk.tsx
- DieCard.tsx
- TodayBoard.tsx
- [locale]/page.tsx
- WaysTable.tsx
- shifts/actions.ts
- games/package.json
- PricesRoom.tsx
- apps_web_src_payload_types
- toFaDigits
- ItemSheet.tsx
- MenuExperience.tsx
- ItemRow.tsx
- Dooz.ts
- apps_web_src_modules_counter_components_counter_module
- CLAUDE.md (project instructions for Claude)
- scripts
- persian.test.ts
- Rail.tsx
- instagramFeed.ts
- counter/layout.tsx
- ShopWindow.tsx
- payload.config.ts
- Hall
- trayStore.ts
- holds
- VoiceRecorder.tsx
- [locale]/layout.tsx
- MenuDesk.tsx
- time.ts
- proxy.ts
- tags.ts
- next
- PhoneCorner.tsx
- contracts/package.json
- compilerOptions
- ShiftRoom.tsx
- menu/queries.ts
- Tapes.tsx
- session.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- player.ts
- views.tsx
- web/package.json
- @playwright/test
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
- Insights.tsx
- Dooz
- [locale]/menu/page.tsx
- next.config.ts
- Browse.tsx
- contracts/src/index.ts
- seo-round2.test.ts
- SailNav.tsx
- (payload)/layout.tsx
- run.sh
- setup-password.sh
- tokens/package.json
- toFaDigits
- serverErrors.ts
- backup.sh
- SectionGate
- ping/route.ts
- environment.ts
- track
- inkCenter.ts
- passes.ts
- read.mjs
- EngineRoom.tsx
- engine/server.ts
- MyCard.tsx
- pwa.ts
- instagram.ts
- Posts.ts
- pre-commit
- devDependencies
- سرور آنلاین سایت (در حال ساخت)
- surveys/data.ts
- useInstall.ts
- dependencies
- اتاق‌ها (staff rooms, one per door)
- SignboardRoom.tsx
- ref_path
- install.sh
- state.ts
- TicketBooth.tsx
- engine/page.tsx
- Architecture doc
- devDependencies
- loadEngine
- StaffNotes.ts
- SurveyDesk.tsx
- دفتر شیفت و حضور کافه
- qrcode
- @payloadcms/db-postgres
- seed.ts
- ipad.cjs
- react
- HourPicks.tsx
- install-git-hooks.sh
- SurveyRunner.tsx
- tokens/src/index.ts
- keep-demo.ps1
- cdn-mode.sh
- engine-setup.sh
- engine.spec.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- keys.ts
- devDependencies
- empty.ts
- 20261031_015100_v26_cup_layers.ts
- browser-seed.ts
- scripts
- ping/route.ts
- closed/page.tsx
- SurveyResults.tsx
- scripts
- SheetSwipe.tsx
- 20261205_000000_v41_staff_attendance.ts
- cdn-mode.sh
- backup.sh
- install.sh
- engine-setup.sh
- setup-password.sh
- install-git-hooks.sh

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 179 edges
2. `toFaDigits()` - 154 edges
3. `next` - 142 edges
4. `react` - 122 edges
5. `actor()` - 91 edges
6. `faNum()` - 74 edges
7. `say()` - 69 edges
8. `payload` - 56 edges
9. `@payloadcms/db-postgres` - 52 edges
10. `ShiftRoom()` - 49 edges

## Surprising Connections (you probably didn't know these)
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Communities (184 total, 38 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.07
Nodes (76): addMonths(), acceptCoverageAction(), coverageNeedAction(), createTeamShiftsAction(), href(), calendarDay(), add(), CalendarEntry (+68 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.07
Nodes (74): dynamic, metadata, ShiftPage(), tehranDate(), KeyGlyph(), readAttendanceMonthAction(), readAttendanceQueueAction(), readCashierCodeAction() (+66 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.05
Nodes (67): dynamic, MePage(), metadata, announceCard(), CardFace(), ERRORS, MyCard(), Profile() (+59 more)

### Community 3 - "preview-main.mjs"
Cohesion: 0.06
Nodes (58): formatDuration(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton() (+50 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.07
Nodes (64): BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d(), isLeapJalali() (+56 more)

### Community 5 - "members/server.ts"
Cohesion: 0.10
Nodes (57): getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+49 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.07
Nodes (54): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+46 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (52): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+44 more)

### Community 8 - "attendanceActions.ts"
Cohesion: 0.08
Nodes (42): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+34 more)

### Community 9 - "security.ts"
Cohesion: 0.06
Nodes (51): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), DeskItem, DeskShelf, blank(), Filters (+43 more)

### Community 10 - "dependencies"
Cohesion: 0.07
Nodes (52): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+44 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (41): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, KeysPage() (+33 more)

### Community 12 - "games/actions.ts"
Cohesion: 0.12
Nodes (37): toFaDigits(), Dropdown(), readClockAction(), stampAttendanceAction(), AttendanceClock(), submit(), AttendanceDays(), Day (+29 more)

### Community 13 - "menu/constants.ts"
Cohesion: 0.08
Nodes (41): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+33 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.07
Nodes (34): NEW, SkinPicker(), ChoiceGroupVM, DietTag, Emblem, HOUR_RE, Ingredient, Ink (+26 more)

### Community 15 - "counter/page.tsx"
Cohesion: 0.08
Nodes (44): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction(), TONES (+36 more)

### Community 16 - "compilerOptions"
Cohesion: 0.08
Nodes (47): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+39 more)

### Community 17 - "PageLoading"
Cohesion: 0.07
Nodes (13): pages, stamp, OWNED, codes, tag, adminApi(), BASE, isOn() (+5 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (38): change(), deleteAbsenceAction(), deleteShiftAction(), saveAbsenceAction(), saveShiftAction(), undoTeamShiftsAction(), Absence, AbsenceInput (+30 more)

### Community 19 - "DieCard.tsx"
Cohesion: 0.09
Nodes (32): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+24 more)

### Community 20 - "TodayBoard.tsx"
Cohesion: 0.07
Nodes (35): GET(), revalidate, GET(), revalidate, robots(), metadata, revalidate, VoicesPage() (+27 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.09
Nodes (36): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+28 more)

### Community 22 - "WaysTable.tsx"
Cohesion: 0.08
Nodes (34): Bean(), Cube(), CupDiagram(), ING, Steam(), TasteMeter(), useDragRail(), ArrowIcon() (+26 more)

### Community 23 - "shifts/actions.ts"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 24 - "games/package.json"
Cohesion: 0.10
Nodes (24): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, ON_GRAMOPHONE, getRecords(), RecordVM, HarborHero() (+16 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.16
Nodes (25): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+17 more)

### Community 26 - "apps_web_src_payload_types"
Cohesion: 0.11
Nodes (33): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+25 more)

### Community 27 - "toFaDigits"
Cohesion: 0.10
Nodes (34): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+26 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (29): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+21 more)

### Community 29 - "MenuExperience.tsx"
Cohesion: 0.12
Nodes (26): dynamic, LoginPage(), metadata, safeNext(), dynamic, MePage(), metadata, useBadges() (+18 more)

### Community 30 - "ItemRow.tsx"
Cohesion: 0.10
Nodes (24): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), CLAUDE.md (project instructions for Claude), Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra) (+16 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.09
Nodes (27): guardFields(), SECURE_COOKIES, rank(), RING_ORDER, ROOMS, keysIn(), offKeys(), audit (+19 more)

### Community 32 - "apps_web_src_modules_counter_components_counter_module"
Cohesion: 0.17
Nodes (26): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+18 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.12
Nodes (30): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+22 more)

### Community 34 - "scripts"
Cohesion: 0.10
Nodes (24): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), searchKey(), toLatinDigits() (+16 more)

### Community 35 - "persian.test.ts"
Cohesion: 0.13
Nodes (23): pausedKeys(), allow(), allowField(), holdsWorking(), isStaff(), nobody(), publishedOrStaff(), staffField() (+15 more)

### Community 36 - "Rail.tsx"
Cohesion: 0.11
Nodes (25): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+17 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.09
Nodes (23): formatSlug(), slugField(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock (+15 more)

### Community 38 - "counter/layout.tsx"
Cohesion: 0.08
Nodes (24): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+16 more)

### Community 39 - "ShopWindow.tsx"
Cohesion: 0.09
Nodes (23): token(), until(), wait(), ANALYTICS_EVENTS, sign(), signGuestToken(), verifyGuestToken(), analyticsBatchSchema (+15 more)

### Community 40 - "payload.config.ts"
Cohesion: 0.11
Nodes (25): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+17 more)

### Community 41 - "Hall"
Cohesion: 0.14
Nodes (22): formatDayMonth(), START, PhotoView(), seekVoice, setVoiceSteps(), toggleVoice(), Stage(), DECK_LIGHT (+14 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.14
Nodes (26): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), CopyGlyph(), dayOf() (+18 more)

### Community 43 - "holds"
Cohesion: 0.12
Nodes (28): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+20 more)

### Community 44 - "VoiceRecorder.tsx"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 45 - "[locale]/layout.tsx"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.14
Nodes (27): empty(), fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile(), readTags() (+19 more)

### Community 47 - "time.ts"
Cohesion: 0.07
Nodes (25): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+17 more)

### Community 48 - "proxy.ts"
Cohesion: 0.10
Nodes (21): metadata, RecordPage(), uploadWithProgress(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+13 more)

### Community 49 - "tags.ts"
Cohesion: 0.08
Nodes (16): DRAWN, SYRUP, Row, ShelfDoc, brand, fs, out, path (+8 more)

### Community 50 - "next"
Cohesion: 0.14
Nodes (23): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove(), save() (+15 more)

### Community 51 - "PhoneCorner.tsx"
Cohesion: 0.14
Nodes (21): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+13 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.14
Nodes (18): CounterLayout(), metadata, viewport, swUrl(), badgesAction(), BadgeContext, Badges, FrameGate() (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.15
Nodes (21): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+13 more)

### Community 54 - "ShiftRoom.tsx"
Cohesion: 0.13
Nodes (20): TasksPage(), Kind, NoteIcon(), TaskIcon(), TasksRoom(), remove(), send(), NOTE_DETAIL_MAX (+12 more)

### Community 55 - "menu/queries.ts"
Cohesion: 0.14
Nodes (22): faNum(), Sheet(), CategoryEditor(), Board, BoardItem, AnnounceSheet(), Entry, Group (+14 more)

### Community 56 - "Tapes.tsx"
Cohesion: 0.14
Nodes (23): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+15 more)

### Community 57 - "session.ts"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.16
Nodes (17): Window, glide(), PageMap(), Part, sectionLabel(), Status, FIELDS, Picker() (+9 more)

### Community 59 - "player.ts"
Cohesion: 0.16
Nodes (18): canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule(), scheduleRead(), scheduleRequest(), shiftContext, updateAbsence() (+10 more)

### Community 60 - "views.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 61 - "web/package.json"
Cohesion: 0.19
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 62 - "@playwright/test"
Cohesion: 0.15
Nodes (20): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), DailyStats (nightly rollup of raw events), در آبی (blue door login), امروز (staff home: greeting + doors for held keys) (+12 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.16
Nodes (16): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+8 more)

### Community 64 - "server-only"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 66 - "browser.sh"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 67 - "helpers.ts"
Cohesion: 0.22
Nodes (15): dynamic, JournalRoom(), metadata, relativeUrl(), getWritingDesk(), idOf(), Sheet, DeskImage (+7 more)

### Community 68 - "faNum"
Cohesion: 0.15
Nodes (18): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+10 more)

### Community 69 - "RecordFlow.tsx"
Cohesion: 0.20
Nodes (16): Browse(), Finding, RowFace(), nameOf(), anyHeard(), CALM, inSection(), lineUp() (+8 more)

### Community 70 - "members/collections.ts"
Cohesion: 0.18
Nodes (18): AudioKind, el(), idle(), initial, listeners, Playable, prevTrack(), queue (+10 more)

### Community 71 - "config.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 72 - "footerPages.ts"
Cohesion: 0.15
Nodes (14): dynamic, metadata, TodayRoom(), tehranDayLine(), getBoard(), clock(), HomeInstall(), INSIDE (+6 more)

### Community 73 - "کار تیمی (Team workflow guide)"
Cohesion: 0.17
Nodes (16): NameEditor(), PenIcon(), useToast(), TYPE, avgOf(), dayOf(), Dossier(), Filter (+8 more)

### Community 74 - "qr.ts"
Cohesion: 0.20
Nodes (15): FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer() (+7 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (15): analyse(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, RotaryDial(), Take, TakePhase (+7 more)

### Community 76 - "Composer.tsx"
Cohesion: 0.13
Nodes (19): کارکرد از نوبت‌های بسته و تأییدشده, کد شش‌رقمی حضور صندوق, ورود و خروج با کد صندوق و مکان معتبر, ساعت موظفی روزانه, ثبت ورود تازه بعد از خروج فراموش‌شده, گزارش کارکرد ماه شمسی, آزمون محلی دفتر شیفت و حضور, تنظیم محدوده کافه (+11 more)

### Community 77 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.18
Nodes (15): manifest(), COUNTER_MODES, CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode, Section, SECTION_BY_ID (+7 more)

### Community 79 - "Dooz"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 80 - "[locale]/menu/page.tsx"
Cohesion: 0.11
Nodes (13): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, member-sessions (abi_member cookie, 180 days) (+5 more)

### Community 81 - "next.config.ts"
Cohesion: 0.23
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 82 - "Browse.tsx"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 83 - "contracts/src/index.ts"
Cohesion: 0.18
Nodes (13): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), OG_IMAGE, ErrorWatch() (+5 more)

### Community 84 - "seo-round2.test.ts"
Cohesion: 0.26
Nodes (14): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, ItemPage(), TAG_LABEL, DIET_TAGS, findItem() (+6 more)

### Community 85 - "SailNav.tsx"
Cohesion: 0.18
Nodes (14): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+6 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.24
Nodes (13): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+5 more)

### Community 87 - "run.sh"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 88 - "setup-password.sh"
Cohesion: 0.12
Nodes (3): down(), up(), migrations

### Community 89 - "tokens/package.json"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 90 - "toFaDigits"
Cohesion: 0.23
Nodes (13): Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count(), counts(), decode() (+5 more)

### Community 92 - "backup.sh"
Cohesion: 0.22
Nodes (12): Body(), ForYou(), mark(), mark(), markNoteAction(), NoteInput, seenNotesAction(), dayFor() (+4 more)

### Community 93 - "SectionGate"
Cohesion: 0.15
Nodes (13): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+5 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 95 - "environment.ts"
Cohesion: 0.12
Nodes (14): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room) (+6 more)

### Community 96 - "track"
Cohesion: 0.23
Nodes (4): clear(), Hall, isReadyGame(), GuestClaims

### Community 97 - "inkCenter.ts"
Cohesion: 0.22
Nodes (11): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+3 more)

### Community 98 - "passes.ts"
Cohesion: 0.21
Nodes (15): Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), راهنمای کارکنان (Staff guide), بازه گزارش و تنظیمات حضور, تأخیر، اضافه‌کاری و اختلاف ساعت‌ها, ورود و خروج, خروج قبلی را فراموش کردی؟, گزارش فردی کارکرد ماه, بررسی نوبت‌های حضور (+7 more)

### Community 99 - "read.mjs"
Cohesion: 0.19
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 100 - "EngineRoom.tsx"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 101 - "engine/server.ts"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 102 - "MyCard.tsx"
Cohesion: 0.18
Nodes (10): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+2 more)

### Community 103 - "pwa.ts"
Cohesion: 0.23
Nodes (9): GET(), revalidate, AboutPage(), generateMetadata(), revalidate, DAY_FA, OpeningHours(), getPriceRange (+1 more)

### Community 104 - "instagram.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 105 - "Posts.ts"
Cohesion: 0.24
Nodes (11): Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, two(), useDepth() (+3 more)

### Community 106 - "pre-commit"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 107 - "devDependencies"
Cohesion: 0.23
Nodes (11): packages/tokens (colour/type/space/motion tokens), Design language v2 doc, رسید با نمایش ساعت ورود و خروج کنار هم, کارت حضور با یک اقدام متناسب با آخرین ثبت, نمایشگر صندوق با کد و زمان باقی‌مانده, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), کارکرد روزها با رسید و سابقه بررسی, Floating navy header capsule (single nav, no bottom bar) (+3 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 109 - "surveys/data.ts"
Cohesion: 0.23
Nodes (10): ExitIcon(), Leave(), LogoutKey(), Toast, useDialog(), HOURS, Option, QUARTERS (+2 more)

### Community 110 - "useInstall.ts"
Cohesion: 0.21
Nodes (7): HourGlyph(), HourPicks(), Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote()

### Community 111 - "dependencies"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 112 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.23
Nodes (10): dynamic, metadata, TablesRoom(), Drizzle, getTables(), qrSvg(), Row, Table (+2 more)

### Community 114 - "ref_path"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 115 - "install.sh"
Cohesion: 0.33
Nodes (9): compareShifts(), checkedSpan(), instant(), minutesIn(), shiftSegments(), tehranMinute(), validMinute(), wallClock (+1 more)

### Community 116 - "state.ts"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 117 - "TicketBooth.tsx"
Cohesion: 0.27
Nodes (9): cachedStates(), forgetTableCodes(), keepStates(), tableStates(), CODE_RE, STATE_LABEL, TABLE_NAME_MAX, TABLE_STATES (+1 more)

### Community 118 - "engine/page.tsx"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 119 - "Architecture doc"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 120 - "devDependencies"
Cohesion: 0.25
Nodes (9): dynamic, MenuRoom(), metadata, dynamic, metadata, PricesPage(), HeldPage(), getDesk() (+1 more)

### Community 121 - "loadEngine"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 122 - "StaffNotes.ts"
Cohesion: 0.33
Nodes (10): bootEngine(), forcedOff(), storedModes(), withCeiling(), ensureEngine(), loadEngine(), readStoredModes(), writeMode() (+2 more)

### Community 123 - "SurveyDesk.tsx"
Cohesion: 0.29
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 124 - "دفتر شیفت و حضور کافه"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 125 - "qrcode"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 126 - "@payloadcms/db-postgres"
Cohesion: 0.22
Nodes (4): Item, MEALS, onRequestError(), G

### Community 127 - "seed.ts"
Cohesion: 0.28
Nodes (4): assign(), copy(), moreTools(), setTime()

### Community 129 - "react"
Cohesion: 0.39
Nodes (5): CARD_EVENT, CardHint, readCardHint(), CardStamp(), MEMBER_HINT_COOKIE

### Community 130 - "HourPicks.tsx"
Cohesion: 0.25
Nodes (7): ABI_SHIFT_TEST_CONTAINER, DATABASE_URL, PAYLOAD_SECRET, POSTGRES_PASSWORD, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 131 - "install-git-hooks.sh"
Cohesion: 0.25
Nodes (7): امنیت، به زبان ساده, برنامه شیفت‌ها, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

### Community 132 - "SurveyRunner.tsx"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 133 - "tokens/src/index.ts"
Cohesion: 0.29
Nodes (6): Guest, GuestT, HALL_CHANNEL, HallState, GAMES, @colyseus/schema

### Community 134 - "keep-demo.ps1"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 135 - "cdn-mode.sh"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 136 - "engine-setup.sh"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 137 - "engine.spec.ts"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 138 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 139 - "keys.ts"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 140 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 141 - "empty.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 142 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 144 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 145 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 146 - "closed/page.tsx"
Cohesion: 0.40
Nodes (4): ClosedRoom(), dynamic, metadata, KEY_BY_NAME

### Community 147 - "SurveyResults.tsx"
Cohesion: 0.70
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 148 - "scripts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **59 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+54 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1173 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **38 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `games.ts` to `Stats.tsx`, `Gramophone.tsx`, `Booth.tsx`, `react`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `engine-setup.sh`, `security.ts`, `dependencies`, `games/actions.ts`, `counter/page.tsx`, `compilerOptions`, `closed/page.tsx`, `DieCard.tsx`, `TodayBoard.tsx`, `WritingDesk.tsx`, `WaysTable.tsx`, `games/package.json`, `PricesRoom.tsx`, `apps_web_src_payload_types`, `toFaDigits`, `ItemSheet.tsx`, `MenuExperience.tsx`, `apps_web_src_modules_counter_components_counter_module`, `CLAUDE.md (project instructions for Claude)`, `Rail.tsx`, `payload.config.ts`, `Hall`, `trayStore.ts`, `holds`, `time.ts`, `proxy.ts`, `PhoneCorner.tsx`, `contracts/package.json`, `Tapes.tsx`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `views.tsx`, `browser.sh`, `helpers.ts`, `faNum`, `footerPages.ts`, `کار تیمی (Team workflow guide)`, `qr.ts`, `update.sh`, `Insights.tsx`, `Dooz`, `next.config.ts`, `contracts/src/index.ts`, `seo-round2.test.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `run.sh`, `backup.sh`, `ping/route.ts`, `inkCenter.ts`, `pwa.ts`, `Posts.ts`, `useInstall.ts`, `اتاق‌ها (staff rooms, one per door)`, `SignboardRoom.tsx`, `ref_path`, `state.ts`, `devDependencies`, `SurveyDesk.tsx`, `@payloadcms/db-postgres`?**
  _High betweenness centrality (0.222) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _59 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Stats.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06578947368421052 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Stats.tsx` to `Gramophone.tsx`, `react`, `preview-main.mjs`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `Booth.tsx`, `attendanceActions.ts`, `security.ts`, `dependencies`, `games.ts`, `games/actions.ts`, `menu/constants.ts`, `engine.spec.ts`, `counter/page.tsx`, `compilerOptions`, `DieCard.tsx`, `SurveyResults.tsx`, `[locale]/page.tsx`, `WaysTable.tsx`, `shifts/actions.ts`, `games/package.json`, `apps_web_src_payload_types`, `toFaDigits`, `ItemSheet.tsx`, `MenuExperience.tsx`, `apps_web_src_modules_counter_components_counter_module`, `CLAUDE.md (project instructions for Claude)`, `Hall`, `trayStore.ts`, `holds`, `time.ts`, `Brand.tsx`, `proxy.ts`, `next`, `PhoneCorner.tsx`, `contracts/package.json`, `ShiftRoom.tsx`, `menu/queries.ts`, `Tapes.tsx`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `views.tsx`, `web/package.json`, `browser.sh`, `helpers.ts`, `RecordFlow.tsx`, `members/collections.ts`, `footerPages.ts`, `کار تیمی (Team workflow guide)`, `qr.ts`, `update.sh`, `contracts/src/index.ts`, `seo-round2.test.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `run.sh`, `backup.sh`, `ping/route.ts`, `pwa.ts`, `Posts.ts`, `surveys/data.ts`, `useInstall.ts`, `loadEngine`, `SurveyDesk.tsx`?**
  _High betweenness centrality (0.135) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06517357222844344 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._