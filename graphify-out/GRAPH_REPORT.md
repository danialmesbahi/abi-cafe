# Graph Report - recurrence-source.jpI7gG  (2026-12-07)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 3968 nodes · 11769 edges · 190 communities (143 shown, 47 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 156 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- store.ts
- server-only
- engine/server.ts
- next
- toFaDigits
- instagramFeed.ts
- Shell.tsx
- getPayloadClient
- AttendanceMonth.tsx
- security.ts
- jsonld.tsx
- MenuDesk.tsx
- WritingDesk.tsx
- journal/[slug]/page.tsx
- ShiftRoom
- TableRoom.tsx
- Booth.tsx
- counter/actions.ts
- MusicRoom.tsx
- Stats.tsx
- SignboardRoom.tsx
- MyCard.tsx
- PricesRoom.tsx
- members/server.ts
- passes.ts
- [locale]/menu/page.tsx
- MenuExperience.tsx
- ItemSheet.tsx
- PageLoading
- menu/queries.ts
- @playwright/test
- counter/layout.tsx
- TicketBooth.tsx
- HallView.tsx
- react
- contracts/src/index.ts
- ItemRow.tsx
- holds
- CLAUDE.md (project instructions for Claude)
- RecordFlow.tsx
- TasksRoom.tsx
- find.ts
- home/data.ts
- FlavorMap.tsx
- Gramophone.tsx
- preview-main.mjs
- [locale]/layout.tsx
- [locale]/page.tsx
- Composer.tsx
- PhoneCorner.tsx
- identity/access.ts
- tags.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- payload
- Tapes.tsx
- persian.ts
- ShopWindow.tsx
- Browse.tsx
- dependencies
- keys.ts
- src/constants.ts
- VoiceRecorder.tsx
- player.ts
- payload.config.ts
- menu/route.ts
- (payload)/layout.tsx
- trayStore.ts
- WaysTable.tsx
- web/package.json
- faNum
- compilerOptions
- scripts
- route.tsx
- MenuDesk
- surveys/data.ts
- qr.ts
- track
- games/package.json
- SectionGate
- surveys/queries.ts
- views.tsx
- contracts/package.json
- SailNav.tsx
- tehranDate
- Blue Card guest profile (کارت آبی)
- اتاق‌ها (staff rooms, one per door)
- اعلام عدم حضور و حل تعارض
- scripts
- realMenu.ts
- HomeInstall.tsx
- Voices.ts
- Design language v2 doc
- attendance-fa.md
- Hall
- seed.ts
- SurveyDesk.tsx
- SeasonFeature.tsx
- راهنمای کارکنان (Staff guide)
- Dooz.ts
- compilerOptions
- demo-voices.ts
- pwa.ts
- llms.ts
- Posts.ts
- migrations/index.ts
- members/collections.ts
- browser.sh
- update.sh
- proxy.ts
- jalali.ts
- inkCenter.ts
- تکرار شیفت
- next.config.ts
- season.spec.ts
- watch.ts
- InstagramShelf.tsx
- سرور آنلاین سایت (در حال ساخت)
- devDependencies
- Insights.tsx
- Shelves.tsx
- Booth
- ipad.cjs
- SurveyResults.tsx
- room.spec.ts
- درخواست‌های تیم
- طرح پروفایل مهمان‌ها («کارت آبی»)
- import-music.ts
- app-icon.cjs
- Dooz
- cashier/page.tsx
- run.sh
- موتورخانه: پنل خصوصی توسعه‌دهنده
- tokens/package.json
- phone.cjs
- Hall.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- dependencies
- devDependencies
- getStaff
- persianText.ts
- 20261031_015100_v26_cup_layers.ts
- SeasonLayer.tsx
- counter-music.spec.ts
- games.spec.ts
- scripts
- ping/route.ts
- serverErrors.ts
- environment.ts
- Three-stamp login sheet (phone, code, name/face)
- demo-meals.ts
- shot.mjs
- cdn-mode.sh
- AGENTS.md
- backup.sh
- install.sh
- engine-setup.sh
- setup-password.sh
- install-git-hooks.sh

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 179 edges
2. `toFaDigits()` - 159 edges
3. `next` - 142 edges
4. `react` - 125 edges
5. `actor()` - 95 edges
6. `faNum()` - 74 edges
7. `say()` - 73 edges
8. `ShiftRoom()` - 57 edges
9. `payload` - 57 edges
10. `@payloadcms/db-postgres` - 54 edges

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

## Communities (190 total, 47 thin omitted)

### Community 0 - "store.ts"
Cohesion: 0.07
Nodes (71): down(), up(), acceptCoverageAction(), change(), coverageNeedAction(), deleteAbsenceAction(), deleteShiftAction(), saveAbsenceAction() (+63 more)

### Community 1 - "server-only"
Cohesion: 0.07
Nodes (63): dynamic, metadata, ShiftPage(), down(), up(), readAttendanceMonthAction(), readAttendanceQueueAction(), readDutyPlansAction() (+55 more)

### Community 2 - "engine/server.ts"
Cohesion: 0.07
Nodes (69): dynamic, EnginePage(), metadata, manifest(), lockAction(), setModeAction(), SwitchResult, unlockAction() (+61 more)

### Community 3 - "next"
Cohesion: 0.06
Nodes (58): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+50 more)

### Community 4 - "toFaDigits"
Cohesion: 0.08
Nodes (54): toFaDigits(), toLatinDigits(), AbsenceEditor(), mode(), pick(), Props, previewSeriesAction(), readAbsenceRequestsAction() (+46 more)

### Community 5 - "instagramFeed.ts"
Cohesion: 0.06
Nodes (48): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), cleanHandle() (+40 more)

### Community 6 - "Shell.tsx"
Cohesion: 0.08
Nodes (49): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+41 more)

### Community 7 - "getPayloadClient"
Cohesion: 0.11
Nodes (50): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, Story, CategoryDraft, CategoryDraftInput, deleteCategoryAction() (+42 more)

### Community 8 - "AttendanceMonth.tsx"
Cohesion: 0.10
Nodes (46): Dropdown(), HOURS, QUARTERS, TimePick(), usePhone(), readClockAction(), respond(), reviewAttendanceAction() (+38 more)

### Community 9 - "security.ts"
Cohesion: 0.10
Nodes (46): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+38 more)

### Community 10 - "jsonld.tsx"
Cohesion: 0.10
Nodes (38): AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+30 more)

### Community 11 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (46): Option, CategoryEditor(), Filters, GAPS, Has(), HasIcon, ING, INK_HEX (+38 more)

### Community 12 - "WritingDesk.tsx"
Cohesion: 0.08
Nodes (46): relativeUrl(), openStoryAction(), saveStoryAction(), Block, blockNode(), el(), FigureImage, imageOf() (+38 more)

### Community 13 - "journal/[slug]/page.tsx"
Cohesion: 0.08
Nodes (38): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+30 more)

### Community 14 - "ShiftRoom"
Cohesion: 0.09
Nodes (49): createTeamShiftsAction(), calendarDay(), add(), calendarGroups(), DayBook(), endMove(), move(), newPart() (+41 more)

### Community 15 - "TableRoom.tsx"
Cohesion: 0.08
Nodes (43): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), Drizzle, getTables() (+35 more)

### Community 16 - "Booth.tsx"
Cohesion: 0.10
Nodes (39): formatDuration(), Toast, useDialog(), RATES, useAudio(), VoiceAudio, Back(), Bars() (+31 more)

### Community 17 - "counter/actions.ts"
Cohesion: 0.10
Nodes (47): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction() (+39 more)

### Community 18 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (44): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction() (+36 more)

### Community 19 - "Stats.tsx"
Cohesion: 0.08
Nodes (47): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+39 more)

### Community 20 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+29 more)

### Community 21 - "MyCard.tsx"
Cohesion: 0.07
Nodes (39): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, MyCard() (+31 more)

### Community 22 - "PricesRoom.tsx"
Cohesion: 0.08
Nodes (41): roomScrollTo(), faMoney(), pickMeal(), getPriceBook(), PriceBook, PriceLine, PriceLog, PriceSection (+33 more)

### Community 23 - "members/server.ts"
Cohesion: 0.09
Nodes (39): DELETE(), dynamic, GET(), POST(), dynamic, MePage(), metadata, cleanFa() (+31 more)

### Community 24 - "passes.ts"
Cohesion: 0.08
Nodes (35): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+27 more)

### Community 25 - "[locale]/menu/page.tsx"
Cohesion: 0.11
Nodes (34): robots(), generateMetadata(), MEAL_LABEL, MenuPage(), revalidate, generateMetadata(), generateStaticParams(), MenuItemPage() (+26 more)

### Community 26 - "MenuExperience.tsx"
Cohesion: 0.09
Nodes (34): HourGlyph(), HourPicks(), MealGlyph(), DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART (+26 more)

### Community 27 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (32): Steam(), useDragRail(), DISC_ART, ITEM_ART, TAG_LABEL, ArrowIcon(), CheckIcon(), CupTile() (+24 more)

### Community 28 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 29 - "menu/queries.ts"
Cohesion: 0.11
Nodes (22): NEW, ChoiceGroupVM, Menu, DietTag, Emblem, HOUR_RE, Ingredient, Ink (+14 more)

### Community 30 - "@playwright/test"
Cohesion: 0.10
Nodes (10): pages, OWNED, adminApi(), BASE, isOn(), KEEPER, settled(), ROOMS (+2 more)

### Community 31 - "counter/layout.tsx"
Cohesion: 0.09
Nodes (27): CounterLayout(), metadata, viewport, dynamic, displayFa, displayLatin, fontVariables, serifFa (+19 more)

### Community 32 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), PassDoc, Ticket, ticketOf(), TicketState, at() (+24 more)

### Community 33 - "HallView.tsx"
Cohesion: 0.10
Nodes (28): Invite, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+20 more)

### Community 34 - "react"
Cohesion: 0.11
Nodes (20): LoginResult, PasswordResult, Eye(), JsFlag(), ExitIcon(), Leave(), LogoutKey(), NameEditor() (+12 more)

### Community 35 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (25): token(), until(), wait(), ANALYTICS_EVENTS, QuestionShape, VOICE_MOODS, sign(), signGuestToken() (+17 more)

### Community 36 - "ItemRow.tsx"
Cohesion: 0.17
Nodes (26): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+18 more)

### Community 37 - "holds"
Cohesion: 0.11
Nodes (26): isStaff(), ownerOrKeeper(), StaffPhotos, holds(), canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule() (+18 more)

### Community 38 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.09
Nodes (23): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), CLAUDE.md (project instructions for Claude), Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra), Postgres 17 service (:5433) (+15 more)

### Community 39 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (26): metadata, RecordPage(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+18 more)

### Community 40 - "TasksRoom.tsx"
Cohesion: 0.11
Nodes (27): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+19 more)

### Community 41 - "find.ts"
Cohesion: 0.11
Nodes (25): normalizeFa(), searchKey(), slugify(), FA, faWord(), haystack, latinWord(), matchScore() (+17 more)

### Community 42 - "home/data.ts"
Cohesion: 0.16
Nodes (28): daysBetween(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), toJalali(), getShelf(), idOf(), Pick (+20 more)

### Community 43 - "FlavorMap.tsx"
Cohesion: 0.09
Nodes (26): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, Answer (+18 more)

### Community 44 - "Gramophone.tsx"
Cohesion: 0.14
Nodes (27): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+19 more)

### Community 45 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 46 - "[locale]/layout.tsx"
Cohesion: 0.12
Nodes (21): generateMetadata(), SiteLayout(), viewport, isLocale(), Locale, localeMeta, locales, cafeJsonLd() (+13 more)

### Community 47 - "[locale]/page.tsx"
Cohesion: 0.14
Nodes (19): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, getRecords(), HarborHero(), HERO_ART, HomeFlow() (+11 more)

### Community 48 - "Composer.tsx"
Cohesion: 0.13
Nodes (25): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove(), save() (+17 more)

### Community 49 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 50 - "identity/access.ts"
Cohesion: 0.14
Nodes (17): guardFields(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf(), MenuChoices (+9 more)

### Community 51 - "tags.ts"
Cohesion: 0.13
Nodes (26): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), single() (+18 more)

### Community 52 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.11
Nodes (23): First-party analytics (no cookies, GPC/DNT respected, retention purge), «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), DailyStats (nightly rollup of raw events), در آبی (blue door login) (+15 more)

### Community 53 - "payload"
Cohesion: 0.12
Nodes (20): href(), formatSlug(), slugField(), JOURNAL_LISTS, revalidateSite(), warmPage(), Authors, group (+12 more)

### Community 54 - "Tapes.tsx"
Cohesion: 0.17
Nodes (19): formatDayMonth(), PhotoView(), seekVoice, setVoiceSteps(), toggleVoice(), Stage(), DECK_LIGHT, DECK_WINDOW (+11 more)

### Community 55 - "persian.ts"
Cohesion: 0.14
Nodes (18): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, clockFa(), DAY_FA, hoursRows() (+10 more)

### Community 56 - "ShopWindow.tsx"
Cohesion: 0.16
Nodes (19): Window, glide(), PageMap(), Part, sectionLabel(), Status, FIELDS, Picker() (+11 more)

### Community 57 - "Browse.tsx"
Cohesion: 0.16
Nodes (19): Browse(), Finding, RowFace(), START, nameOf(), seen, seeVoice(), anyHeard() (+11 more)

### Community 58 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 59 - "keys.ts"
Cohesion: 0.13
Nodes (18): SECURE_COOKIES, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL (+10 more)

### Community 60 - "src/constants.ts"
Cohesion: 0.15
Nodes (18): FirstAsk(), Answers, Stage, ASKABLE, handOffFirstAnswer(), SavedSurvey, surveyDoneKey(), surveyStoreKey() (+10 more)

### Community 61 - "VoiceRecorder.tsx"
Cohesion: 0.19
Nodes (18): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+10 more)

### Community 62 - "player.ts"
Cohesion: 0.16
Nodes (21): AudioKind, el(), getAnalyser(), idle(), initial, listeners, nextTrack(), Playable (+13 more)

### Community 63 - "payload.config.ts"
Cohesion: 0.11
Nodes (17): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), AnalyticsEvents, closed, EngineLog, EngineRoom, DEFAULT_MODES, MEDIA_KEYS, notifyVoiceTask (+9 more)

### Community 64 - "menu/route.ts"
Cohesion: 0.15
Nodes (18): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+10 more)

### Community 65 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 66 - "trayStore.ts"
Cohesion: 0.19
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 67 - "WaysTable.tsx"
Cohesion: 0.17
Nodes (18): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+10 more)

### Community 68 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 69 - "faNum"
Cohesion: 0.16
Nodes (19): faNum(), Sheet(), AnnounceSheet(), Entry, Group, IDEAS, initial(), Mark() (+11 more)

### Community 70 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 71 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 72 - "route.tsx"
Cohesion: 0.16
Nodes (15): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+7 more)

### Community 73 - "MenuDesk"
Cohesion: 0.12
Nodes (19): reorderCategoriesAction(), reorderItemsAction(), setCategoryVisibleAction(), setTasteAction(), blank(), hourFa(), mealHours(), MenuDesk() (+11 more)

### Community 74 - "surveys/data.ts"
Cohesion: 0.19
Nodes (17): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+9 more)

### Community 75 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 76 - "track"
Cohesion: 0.18
Nodes (15): metadata, NotFound(), AnalyticsTracker(), flush(), flushTrack(), getSource(), optedOut(), queue (+7 more)

### Community 77 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 78 - "SectionGate"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 79 - "surveys/queries.ts"
Cohesion: 0.16
Nodes (15): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), Final() (+7 more)

### Community 80 - "views.tsx"
Cohesion: 0.16
Nodes (16): Desk, DeskCategory, BadgesView(), clamp(), Drag, FlavorView(), at(), Hours() (+8 more)

### Community 81 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 82 - "SailNav.tsx"
Cohesion: 0.20
Nodes (10): useSitePath(), HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader() (+2 more)

### Community 83 - "tehranDate"
Cohesion: 0.20
Nodes (12): tehranDate(), Board, BoardCategory, BoardItem, BoardShelf, dayFor(), getTasksBoard(), idOf() (+4 more)

### Community 84 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 85 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.12
Nodes (14): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), اتاقک شنیدن (listening booth: voice moderation stamps), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger) (+6 more)

### Community 86 - "اعلام عدم حضور و حل تعارض"
Cohesion: 0.12
Nodes (17): اعلام عدم حضور برای یک یا چند روز کامل با تاریخ پایان فراگیر, اعلام عدم حضور برای بازه ساعتی, فقط درخواست‌های من برای مدیر, ویرایش یا حذف عدم حضور آینده خود, پیشنهاد و کمبود نیروی روز باز, پیشنهاد چیدمان, اعلام عدم حضور و حل تعارض, خلاصه تاریخ و دلیل و دکمه ثابت ثبت عدم حضور (+9 more)

### Community 87 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 88 - "realMenu.ts"
Cohesion: 0.17
Nodes (7): main(), up(), DRAWN, SYRUP, importRealMenu(), Row, ShelfDoc

### Community 89 - "HomeInstall.tsx"
Cohesion: 0.18
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 90 - "Voices.ts"
Cohesion: 0.16
Nodes (12): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+4 more)

### Community 91 - "Design language v2 doc"
Cohesion: 0.19
Nodes (13): packages/tokens (colour/type/space/motion tokens), Design language v2 doc, رسید با نمایش ساعت ورود و خروج کنار هم, کارت حضور با یک اقدام متناسب با آخرین ثبت, نمایشگر صندوق با کد و زمان باقی‌مانده, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), تاریخ‌گزین کوچک روز آغاز و پایان, کارکرد روزها با رسید و سابقه بررسی (+5 more)

### Community 92 - "attendance-fa.md"
Cohesion: 0.17
Nodes (15): کارکرد از نوبت‌های بسته و تأییدشده, کد شش‌رقمی حضور صندوق, ورود و خروج با کد صندوق و مکان معتبر, ساعت موظفی روزانه, ثبت ورود تازه بعد از خروج فراموش‌شده, گزارش کارکرد ماه شمسی, آزمون محلی دفتر شیفت و حضور, تنظیم محدوده کافه (+7 more)

### Community 93 - "Hall"
Cohesion: 0.23
Nodes (4): clear(), Hall, isReadyGame(), GuestClaims

### Community 94 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), run() (+5 more)

### Community 95 - "SurveyDesk.tsx"
Cohesion: 0.23
Nodes (12): avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf(), pct() (+4 more)

### Community 96 - "SeasonFeature.tsx"
Cohesion: 0.25
Nodes (13): Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two() (+5 more)

### Community 97 - "راهنمای کارکنان (Staff guide)"
Cohesion: 0.21
Nodes (15): Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), راهنمای کارکنان (Staff guide), بازه گزارش و تنظیمات حضور, تأخیر، اضافه‌کاری و اختلاف ساعت‌ها, ورود و خروج, خروج قبلی را فراموش کردی؟, گزارش فردی کارکرد ماه, بررسی نوبت‌های حضور (+7 more)

### Community 98 - "Dooz.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 99 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 100 - "demo-voices.ts"
Cohesion: 0.18
Nodes (10): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+2 more)

### Community 101 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 102 - "llms.ts"
Cohesion: 0.20
Nodes (11): GET(), revalidate, GET(), revalidate, NOT_TO_CONFUSE, TYPED_NAMES, hoursLine(), llmsText() (+3 more)

### Community 103 - "Posts.ts"
Cohesion: 0.16
Nodes (12): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+4 more)

### Community 105 - "members/collections.ts"
Cohesion: 0.14
Nodes (11): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+3 more)

### Community 106 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 107 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 108 - "proxy.ts"
Cohesion: 0.24
Nodes (11): defaultLocale, sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL (+3 more)

### Community 109 - "jalali.ts"
Cohesion: 0.38
Nodes (12): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+4 more)

### Community 110 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 111 - "تکرار شیفت"
Cohesion: 0.18
Nodes (13): تکرار روزهای انتخابی در هفته‌های یکی‌درمیان, ثبت گروهی تاریخ‌های تیک‌خورده پس از بررسی دوباره هم‌زمانی, ویرایش هر نوبت تکراری مانند شیفت عادی, برگرداندن کل ثبت گروهی شیفت‌های تکراری, پیش‌نمایش روزهای قابل ثبت و دارای تداخل, الگوی روزانه یا هفتگی، روزهای هفته و تاریخ پایان تکرار, تکرار شیفت, برنامه شیفت به وقت تهران (+5 more)

### Community 112 - "next.config.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 113 - "season.spec.ts"
Cohesion: 0.21
Nodes (11): addMonths(), monthsRange(), href(), move(), MONTH_THEMES, lastYear, MORE, now (+3 more)

### Community 114 - "watch.ts"
Cohesion: 0.21
Nodes (9): fa(), Grade, WatchDeck(), when, Drizzle, getWatch(), num(), Row (+1 more)

### Community 115 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 116 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 117 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 118 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 119 - "Shelves.tsx"
Cohesion: 0.27
Nodes (9): deleteShelfAction(), DeskItem, DeskShelf, fresh(), newOption(), ShelvesView(), pick(), remove() (+1 more)

### Community 120 - "Booth"
Cohesion: 0.22
Nodes (8): Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo(), byDay()

### Community 121 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 122 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 123 - "room.spec.ts"
Cohesion: 0.24
Nodes (5): assign(), caseDay(), copy(), moreTools(), setTime()

### Community 124 - "درخواست‌های تیم"
Cohesion: 0.22
Nodes (10): فیلتر تداخل‌ها و باز کردن مستقیم شیفت هم‌زمان, نشان متنی تداخل با شیفت, درخواست‌های جاری، آینده و گذشته تیم, نمای تداخل‌های درخواست‌های عدم حضور, درخواست‌های جاری و آینده, نمای درخواست‌های خود مدیر, روزهای گذشته درخواست‌ها, باز کردن شیفت با «بررسی شیفت» (+2 more)

### Community 125 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 126 - "import-music.ts"
Cohesion: 0.33
Nodes (6): ctx(), dirname, run(), sleeveImage(), MUSIC, dotenv

### Community 127 - "app-icon.cjs"
Cohesion: 0.22
Nodes (6): brand, fs, out, path, sharp, waves

### Community 129 - "cashier/page.tsx"
Cohesion: 0.43
Nodes (6): CashierPage(), dynamic, KeyGlyph(), readCashierCodeAction(), CashierDisplay(), tick()

### Community 130 - "run.sh"
Cohesion: 0.25
Nodes (7): ABI_SHIFT_TEST_CONTAINER, DATABASE_URL, PAYLOAD_SECRET, POSTGRES_PASSWORD, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 131 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.25
Nodes (7): امنیت، به زبان ساده, برنامه شیفت‌ها, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

### Community 132 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 133 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 134 - "Hall.ts"
Cohesion: 0.29
Nodes (6): Guest, GuestT, HALL_CHANNEL, HallState, GAMES, @colyseus/schema

### Community 135 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 136 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 137 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 138 - "getStaff"
Cohesion: 0.47
Nodes (5): dynamic, LoginPage(), metadata, safeNext(), getStaff

### Community 139 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 140 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 143 - "games.spec.ts"
Cohesion: 0.33
Nodes (3): codes, phone(), tag

### Community 144 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 145 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 148 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **72 isolated node(s):** `ABI_SHIFT_EPOCH`, `ABI_SHIFT_SUITE`, `ABI_SHIFT_TEST_CONTAINER`, `ABI_SHIFT_TEST_PASSWORD`, `DATABASE_URL` (+67 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1201 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **47 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `store.ts`, `server-only`, `engine/server.ts`, `toFaDigits`, `Shell.tsx`, `getPayloadClient`, `AttendanceMonth.tsx`, `security.ts`, `getStaff`, `jsonld.tsx`, `WritingDesk.tsx`, `journal/[slug]/page.tsx`, `MenuDesk.tsx`, `TableRoom.tsx`, `counter/actions.ts`, `serverErrors.ts`, `MusicRoom.tsx`, `Stats.tsx`, `MyCard.tsx`, `members/server.ts`, `passes.ts`, `[locale]/menu/page.tsx`, `MenuExperience.tsx`, `ItemSheet.tsx`, `counter/layout.tsx`, `TicketBooth.tsx`, `react`, `ItemRow.tsx`, `RecordFlow.tsx`, `TasksRoom.tsx`, `FlavorMap.tsx`, `Gramophone.tsx`, `[locale]/layout.tsx`, `[locale]/page.tsx`, `PhoneCorner.tsx`, `payload`, `Tapes.tsx`, `persian.ts`, `ShopWindow.tsx`, `src/constants.ts`, `VoiceRecorder.tsx`, `(payload)/layout.tsx`, `WaysTable.tsx`, `web/package.json`, `route.tsx`, `track`, `SectionGate`, `surveys/queries.ts`, `views.tsx`, `SailNav.tsx`, `SurveyDesk.tsx`, `SeasonFeature.tsx`, `proxy.ts`, `next.config.ts`, `InstagramShelf.tsx`?**
  _High betweenness centrality (0.184) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `ABI_SHIFT_EPOCH`, `ABI_SHIFT_SUITE`, `ABI_SHIFT_TEST_CONTAINER` to the rest of the system?**
  _72 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07415730337078652 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `cashier/page.tsx`, `engine/server.ts`, `next`, `toFaDigits`, `Shell.tsx`, `getPayloadClient`, `AttendanceMonth.tsx`, `MenuDesk.tsx`, `WritingDesk.tsx`, `journal/[slug]/page.tsx`, `ShiftRoom`, `TableRoom.tsx`, `Booth.tsx`, `counter/actions.ts`, `MusicRoom.tsx`, `Stats.tsx`, `SignboardRoom.tsx`, `MyCard.tsx`, `PricesRoom.tsx`, `passes.ts`, `[locale]/menu/page.tsx`, `MenuExperience.tsx`, `ItemSheet.tsx`, `PageLoading`, `menu/queries.ts`, `counter/layout.tsx`, `TicketBooth.tsx`, `HallView.tsx`, `ItemRow.tsx`, `RecordFlow.tsx`, `TasksRoom.tsx`, `FlavorMap.tsx`, `Gramophone.tsx`, `[locale]/layout.tsx`, `[locale]/page.tsx`, `Composer.tsx`, `PhoneCorner.tsx`, `Tapes.tsx`, `persian.ts`, `ShopWindow.tsx`, `Browse.tsx`, `src/constants.ts`, `VoiceRecorder.tsx`, `player.ts`, `(payload)/layout.tsx`, `trayStore.ts`, `WaysTable.tsx`, `web/package.json`, `faNum`, `SeasonLayer.tsx`, `track`, `views.tsx`, `SailNav.tsx`, `HomeInstall.tsx`, `SurveyDesk.tsx`, `SeasonFeature.tsx`, `Insights.tsx`, `Shelves.tsx`, `SurveyResults.tsx`?**
  _High betweenness centrality (0.139) - this node is a cross-community bridge._
- **Should `server-only` be split into smaller, more focused modules?**
  _Cohesion score 0.07394957983193277 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._