# Graph Report - Abi Cafe  (2026-12-08)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 4366 nodes · 13048 edges · 182 communities (159 shown, 23 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 185 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6a08af18`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- shifts/data.test.ts
- toFaDigits
- next
- src/constants.ts
- getPayloadClient
- TasksRoom.tsx
- counter/actions.ts
- counter/me/page.tsx
- security.ts
- shifts/actions.ts
- Booth.tsx
- Gramophone.tsx
- MenuExperience.tsx
- MenuDesk.tsx
- CLAUDE.md (project instructions for Claude)
- Tapes.tsx
- Stats.tsx
- TableRoom.tsx
- games.ts
- MusicRoom.tsx
- time.ts
- menu/queries.ts
- shifts/attendance.test.ts
- payload.ts
- SignboardRoom.tsx
- members/server.ts
- @playwright/test
- PhoneCorner.tsx
- dependencies
- MyCard.tsx
- payload
- ForYou.tsx
- TicketBooth.tsx
- PricesRoom.tsx
- PageLoading
- faNum
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- payload.config.ts
- ItemSheet.tsx
- ItemRow.tsx
- DayBook.tsx
- journal/[slug]/page.tsx
- TodayBoard.tsx
- apps_web_src_payload_types
- web/package.json
- timelineLogic.ts
- revalidate.ts
- ShopWindow.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- WritingDesk.tsx
- tehranDate
- kit.tsx
- tags.ts
- ShiftRoom
- preview-main.mjs
- passes.ts
- [locale]/layout.tsx
- site.ts
- AttendanceMonth.tsx
- contracts/src/index.ts
- [locale]/page.tsx
- Posts.ts
- HomeAsk.tsx
- گزارش کارکرد ماه شمسی
- instagramFeed.ts
- [locale]/menu/page.tsx
- trayStore.ts
- menu/[slug]/page.tsx
- برنامه شیفت‌ها
- holds
- realMenu.ts
- attendanceActions.ts
- season.ts
- AttendanceQueue.tsx
- EngineRoom.tsx
- دفتر برنامه شیفت‌ها
- (payload)/layout.tsx
- og
- keys.ts
- compilerOptions
- راهنمای کارکنان (Staff guide)
- scripts
- AttendanceClock.tsx
- engine/page.tsx
- state.ts
- games/package.json
- notes.ts
- SectionGate
- views.tsx
- engine/server.ts
- contracts/package.json
- SiteFooter.tsx
- اعلام عدم حضور و حل تعارض
- demo-voices.ts
- season.spec.ts
- persian.ts
- Hall
- track
- config.ts
- TasksRoom
- SailNav.tsx
- ref_vitest
- Dooz.ts
- qr.ts
- seed.ts
- SurveyDesk.tsx
- StaffNotes.ts
- SeasonFeature.tsx
- HomeInstall.tsx
- deadline.ts
- compilerOptions
- pwa.ts
- llms.ts
- proxy.ts
- browser.sh
- read.mjs
- update.sh
- gameToken.ts
- inkCenter.ts
- next.config.ts
- RichText.tsx
- SurveyResults.tsx
- Voices.ts
- unit/attendance.test.ts
- WaysTable.tsx
- سرور آنلاین سایت (در حال ساخت)
- منوی کوچک نوار شیفت و ساعت دقیق
- jalali.ts
- Insights.tsx
- Shelves.tsx
- CashierDisplay.tsx
- InstagramShelf.tsx
- ipad.cjs
- DieCard.tsx
- tasks/run.sh
- ورود و خروج با کد صندوق و مکان معتبر
- راهنمای کارها و یادداشت‌ها
- card/shape.ts
- boot.ts
- mobile.spec.ts
- Dooz
- CupArt.tsx
- attendance-room.spec.ts
- shifts/run.sh
- Task board and employee task interactions
- موتورخانه: پنل خصوصی توسعه‌دهنده
- tokens/package.json
- phone.cjs
- tokens/src/index.ts
- fonts.ts
- SheetSwipe.tsx
- ref_node_fs
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- dependencies
- devDependencies
- Hall.ts
- SeasonLayer.tsx
- voice.spec.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- scripts
- ping/route.ts
- serverErrors.ts
- FrameGate.tsx
- LiveRefresh.tsx
- ref_node_crypto
- shot.mjs
- مقایسه حضور تأییدشده با بازه‌های شیفت
- Neutral skeleton shared by public site and staff rooms
- cdn-mode.sh
- backup.sh
- install.sh
- engine-setup.sh
- setup-password.sh
- install-git-hooks.sh
- آزمون محلی دفتر شیفت و حضور
- حساب من، خروج هر دستگاه و دسترسی‌های همکار
- نصب پیشخوان به صورت اپ جدا از سایت

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 184 edges
2. `toFaDigits()` - 173 edges
3. `next` - 149 edges
4. `react` - 135 edges
5. `actor()` - 103 edges
6. `faNum()` - 84 edges
7. `say()` - 78 edges
8. `ShiftRoom()` - 65 edges
9. `tehranDate()` - 63 edges
10. `payload` - 61 edges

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

## Hyperedges (group relationships)
- **مسیر گزارش فردی، صف بررسی و رسید تصمیم در کارکرد روز** — docs_attendance_fa_jalali_month_report, docs_attendance_fa_scoped_attendance_queue, docs_attendance_fa_review_adjustment, docs_attendance_fa_reviewed_receipt_day_link [EXTRACTED 1.00]
- **گزارش سهم نوبت شبانه با مرز نیمه‌شب تهران** — docs_attendance_fa_approved_hours, docs_attendance_fa_overnight_split, docs_attendance_fa_overnight_receipt_day_share, docs_attendance_fa_exact_midnight_checkout_attribution [EXTRACTED 1.00]
- **وضعیت صف، انتخاب محدوده، بازگشت و رسید پس از ثبت تصمیم** — docs_design_language_scoped_report_to_attendance_queue, docs_design_language_attendance_queue_scope_control, docs_design_language_attendance_queue_return_navigation, docs_design_language_review_confirmation_receipt_link [EXTRACTED 1.00]

## Communities (182 total, 23 thin omitted)

### Community 0 - "shifts/data.test.ts"
Cohesion: 0.02
Nodes (12): FIX, key(), Layers, up(), down(), up(), down(), up() (+4 more)

### Community 1 - "toFaDigits"
Cohesion: 0.08
Nodes (57): toFaDigits(), toLatinDigits(), AbsenceEditor(), Props, acceptCoverageAction(), applySeriesChangeAction(), coverageNeedAction(), previewSeriesAction() (+49 more)

### Community 2 - "next"
Cohesion: 0.07
Nodes (57): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, JournalRoom() (+49 more)

### Community 3 - "src/constants.ts"
Cohesion: 0.06
Nodes (57): metadata, RecordPage(), FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner() (+49 more)

### Community 4 - "getPayloadClient"
Cohesion: 0.09
Nodes (61): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, CategoryDraft (+53 more)

### Community 5 - "TasksRoom.tsx"
Cohesion: 0.08
Nodes (58): Avatar(), ChevronIcon(), MonthlyRanking(), TrophyIcon(), ALL_SHIFTS, AudienceSelection, BoardFilters, BoardSort (+50 more)

### Community 6 - "counter/actions.ts"
Cohesion: 0.08
Nodes (55): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+47 more)

### Community 7 - "counter/me/page.tsx"
Cohesion: 0.06
Nodes (54): dynamic, LoginPage(), metadata, safeNext(), dynamic, MePage(), metadata, art() (+46 more)

### Community 8 - "security.ts"
Cohesion: 0.09
Nodes (53): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+45 more)

### Community 9 - "shifts/actions.ts"
Cohesion: 0.10
Nodes (58): getShiftBoard(), requireShiftRoom(), counterModeNow(), AbsenceInput, Rejection, Revision, ShiftInput, ShiftResult (+50 more)

### Community 10 - "Booth.tsx"
Cohesion: 0.07
Nodes (50): formatDuration(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton() (+42 more)

### Community 11 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (50): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+42 more)

### Community 12 - "MenuExperience.tsx"
Cohesion: 0.07
Nodes (50): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+42 more)

### Community 13 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (47): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), blank(), Filters, GAPS, Has() (+39 more)

### Community 14 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.06
Nodes (37): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), CLAUDE.md (project instructions for Claude), Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra) (+29 more)

### Community 15 - "Tapes.tsx"
Cohesion: 0.10
Nodes (39): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, Stage() (+31 more)

### Community 16 - "Stats.tsx"
Cohesion: 0.08
Nodes (47): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+39 more)

### Community 17 - "TableRoom.tsx"
Cohesion: 0.08
Nodes (42): createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), Drizzle, getTables(), qrSvg() (+34 more)

### Community 18 - "games.ts"
Cohesion: 0.08
Nodes (39): centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door(), go() (+31 more)

### Community 19 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (42): addRecordAction(), clean(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction(), TONES, Words (+34 more)

### Community 20 - "time.ts"
Cohesion: 0.08
Nodes (37): changeStartDay(), mode(), pick(), compareShifts(), punctualityTotals(), monthWindow(), ShiftPeriod, Assignment (+29 more)

### Community 21 - "menu/queries.ts"
Cohesion: 0.08
Nodes (32): NEW, Menu, DietTag, HOUR_RE, Ingredient, Ink, INKS, ITEM_STATUS (+24 more)

### Community 22 - "shifts/attendance.test.ts"
Cohesion: 0.10
Nodes (32): down(), up(), cashierCode(), verifyCashierCode(), AttendanceQueueScope, ClockInput, Decision, EntryStatus (+24 more)

### Community 23 - "payload.ts"
Cohesion: 0.11
Nodes (32): asMedia(), MediaLike, ORIGIN, relativeUrl(), getStoryBody(), getWritingDesk(), idOf(), Sheet (+24 more)

### Community 24 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 25 - "members/server.ts"
Cohesion: 0.08
Nodes (37): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+29 more)

### Community 26 - "@playwright/test"
Cohesion: 0.09
Nodes (14): pages, OWNED, codes, phone(), tag, adminApi(), BASE, isOn() (+6 more)

### Community 27 - "PhoneCorner.tsx"
Cohesion: 0.08
Nodes (35): Cassette(), BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE (+27 more)

### Community 28 - "dependencies"
Cohesion: 0.05
Nodes (40): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+32 more)

### Community 29 - "MyCard.tsx"
Cohesion: 0.08
Nodes (31): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+23 more)

### Community 30 - "payload"
Cohesion: 0.10
Nodes (26): guardFields(), GamePasses, allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+18 more)

### Community 31 - "ForYou.tsx"
Cohesion: 0.14
Nodes (32): FocusRequest, ForYou(), change(), Mark(), TaskGroup(), TaskRow(), useDeadlineClock(), ConfirmedMark (+24 more)

### Community 32 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (34): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+26 more)

### Community 33 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (34): PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices, roundTo() (+26 more)

### Community 34 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 35 - "faNum"
Cohesion: 0.10
Nodes (33): faNum(), Dropdown(), HOURS, Option, QUARTERS, usePhone(), CategoryEditor(), Arrow() (+25 more)

### Community 36 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.08
Nodes (36): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), «منوی آبی» menu (coasters, tray, flavour map, die), Shared tray and card-dressed order slip, فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections (+28 more)

### Community 37 - "payload.config.ts"
Cohesion: 0.07
Nodes (28): Item, MEALS, clean(), KEEP, onCollection(), onGlobal(), persianText(), AnalyticsEvents (+20 more)

### Community 38 - "ItemSheet.tsx"
Cohesion: 0.10
Nodes (32): formatPrice(), choiceRows(), pickOf(), signedPrice(), Steam(), useDragRail(), ArrowIcon(), CheckIcon() (+24 more)

### Community 39 - "ItemRow.tsx"
Cohesion: 0.13
Nodes (26): lockScroll(), unlockScroll(), ChoiceGroupVM, ChoiceOptionVM, ChoiceRow, Choosable, defaultPicks(), needsChoice() (+18 more)

### Community 40 - "DayBook.tsx"
Cohesion: 0.10
Nodes (24): CalendarBarActions(), action(), dismiss(), outside(), Icon(), icons, Props, calendarDay() (+16 more)

### Community 41 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (27): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, MenuPage(), mediaAbsoluteUrl(), formatDate() (+19 more)

### Community 42 - "TodayBoard.tsx"
Cohesion: 0.09
Nodes (31): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Board (+23 more)

### Community 43 - "apps_web_src_payload_types"
Cohesion: 0.18
Nodes (23): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+15 more)

### Community 44 - "web/package.json"
Cohesion: 0.06
Nodes (32): description, devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react (+24 more)

### Community 45 - "timelineLogic.ts"
Cohesion: 0.15
Nodes (31): newPart(), create(), Gesture, Mark, percent(), placeLabels(), Props, Timeline() (+23 more)

### Community 46 - "revalidate.ts"
Cohesion: 0.11
Nodes (25): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+17 more)

### Community 47 - "ShopWindow.tsx"
Cohesion: 0.14
Nodes (25): dynamic, HomeRoom(), metadata, getShelf(), idOf(), Pick, Shelf, thumb() (+17 more)

### Community 48 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.06
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 49 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (29): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+21 more)

### Community 50 - "tehranDate"
Cohesion: 0.12
Nodes (20): tehranDate(), down(), up(), down(), up(), awardDate, faInt(), formatCurrentMonthLabel() (+12 more)

### Community 51 - "kit.tsx"
Cohesion: 0.13
Nodes (24): formatStaffShiftsSummary(), normalizeStaffShifts(), PersonFace(), ShiftGlyph(), STAFF_SHIFT_LABELS, StaffPersonShiftsField(), StaffShiftPerson, StaffTaskShifts() (+16 more)

### Community 52 - "tags.ts"
Cohesion: 0.12
Nodes (29): fromFile(), empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4() (+21 more)

### Community 53 - "ShiftRoom"
Cohesion: 0.14
Nodes (31): change(), createTeamShiftsAction(), deleteAbsenceAction(), deleteShiftAction(), restoreShiftAction(), saveAbsenceAction(), saveShiftAction(), undoSeriesChangeAction() (+23 more)

### Community 54 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 55 - "passes.ts"
Cohesion: 0.11
Nodes (25): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+17 more)

### Community 56 - "[locale]/layout.tsx"
Cohesion: 0.14
Nodes (19): CounterLayout(), metadata, viewport, generateMetadata(), SiteLayout(), viewport, isLocale(), swUrl() (+11 more)

### Community 57 - "site.ts"
Cohesion: 0.11
Nodes (18): robots(), metadata, revalidate, INDEXNOW_KEY, pending, pingIndexNow(), send(), cafeJsonLd() (+10 more)

### Community 58 - "AttendanceMonth.tsx"
Cohesion: 0.15
Nodes (25): AttendanceDays(), Day, DayFilter, dayFilters, deviation(), matches(), AttendanceEntry(), durationErrors (+17 more)

### Community 59 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (25): aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow, responsesToCsv(), StoredQuestion, ANALYTICS_EVENTS (+17 more)

### Community 60 - "[locale]/page.tsx"
Cohesion: 0.14
Nodes (18): HomePage(), revalidate, EMBLEM_ART, HarborHero(), HERO_ART, HomeFlow(), Slotted, SpotlightWall() (+10 more)

### Community 61 - "Posts.ts"
Cohesion: 0.10
Nodes (21): formatSlug(), slugField(), normalizeFa(), readingMinutes(), slugify(), articleBlocks, EmbedBlock, FigureBlock (+13 more)

### Community 62 - "HomeAsk.tsx"
Cohesion: 0.13
Nodes (23): Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count(), counts(), decode() (+15 more)

### Community 63 - "گزارش کارکرد ماه شمسی"
Cohesion: 0.08
Nodes (28): کارکرد از نوبت‌های بسته و تأییدشده, نیازمند بررسی برای نوبت منتظر تأیید یا خروج فراموش‌شده, بازگشت از صف حضور با حفظ همکار و روز پایان گزارش, انتخاب میان همه نوبت‌های مجاز و نوبت‌های همکار در بازه گزارش, جمع روزانه کسری و اضافه‌کاری در گزارش ماه شمسی, ورود ساعت و دقیقه موظفی با ارقام فارسی، عربی و لاتین, احتساب خروج ساعت ۰۰:۰۰ در روز قبل, ساعت موظفی روزانه (+20 more)

### Community 64 - "instagramFeed.ts"
Cohesion: 0.15
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 65 - "[locale]/menu/page.tsx"
Cohesion: 0.14
Nodes (20): GET(), revalidate, asset(), Card, cardFor(), drawable(), GET(), Words() (+12 more)

### Community 66 - "trayStore.ts"
Cohesion: 0.16
Nodes (21): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+13 more)

### Community 67 - "menu/[slug]/page.tsx"
Cohesion: 0.18
Nodes (21): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, everything(), globalChange(), lastChange(), newest() (+13 more)

### Community 68 - "برنامه شیفت‌ها"
Cohesion: 0.10
Nodes (26): تکرار روزهای انتخابی در هفته‌های یکی‌درمیان, ثبت گروهی تاریخ‌های تیک‌خورده پس از بررسی دوباره هم‌زمانی, ویرایش هر نوبت تکراری مانند شیفت عادی, برگرداندن کل ثبت گروهی شیفت‌های تکراری, پیش‌نمایش روزهای قابل ثبت و دارای تداخل, الگوی روزانه یا هفتگی، روزهای هفته و تاریخ پایان تکرار, محدوده نوبت‌های آینده از روز نوار برای همین همکار یا همه همکارهای برنامه, حفظ نوبت‌های شروع‌شده و جداگانه ویرایش‌شده در مدیریت تکرار (+18 more)

### Community 69 - "holds"
Cohesion: 0.16
Nodes (19): holds(), canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule(), scheduleRead(), scheduleRequest(), shiftContext (+11 more)

### Community 70 - "realMenu.ts"
Cohesion: 0.11
Nodes (12): main(), up(), DRAWN, importRealMenu(), Row, ShelfDoc, brand, fs (+4 more)

### Community 71 - "attendanceActions.ts"
Cohesion: 0.16
Nodes (21): dynamic, metadata, ShiftPage(), readAttendanceMonthAction(), readAttendanceQueueAction(), readDutyPlansAction(), respond(), reviewAttendanceAction() (+13 more)

### Community 72 - "season.ts"
Cohesion: 0.20
Nodes (21): daysBetween(), JALALI_MONTHS, jalaliDayMonth(), toJalali(), SeasonSheet, fa(), LENGTHS, SeasonDraft (+13 more)

### Community 73 - "AttendanceQueue.tsx"
Cohesion: 0.16
Nodes (16): AttendanceForms(), AttendanceMonth(), href(), AttendanceQueue(), href(), personName(), review(), Person (+8 more)

### Community 74 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (22): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+14 more)

### Community 75 - "دفتر برنامه شیفت‌ها"
Cohesion: 0.08
Nodes (24): بازبینی هم‌زمانی و ثبت تراکنشی پیشنهادهای پذیرفته‌شده, پیشنهاد و کمبود نیروی روز باز, پیشنهاد چیدمان, نمایش نتیجه رد عدم حضور در تقویم شخصی, کارت جزئیات کنار نوار شیفت, پنل پیشنهاد چیدمان, فهرست شیفت‌های پیشنهادی, تاریخ روز باز در پیشنهاد چیدمان (+16 more)

### Community 76 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 77 - "og"
Cohesion: 0.14
Nodes (16): generateMetadata(), metadata, metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate (+8 more)

### Community 78 - "keys.ts"
Cohesion: 0.13
Nodes (17): SECURE_COOKIES, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL (+9 more)

### Community 79 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 80 - "راهنمای کارکنان (Staff guide)"
Cohesion: 0.14
Nodes (22): ثبت‌های اخیر امتیاز کارهای همکار, Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), راهنمای کارکنان (Staff guide), نیازمند بررسی پس از گذشت ۱۶ ساعت یا ثبت ورود تازه پس از خروج فراموش‌شده, بازه گزارش و تنظیمات حضور, تأخیر، اضافه‌کاری و اختلاف ساعت‌ها, گرفتن کد تازه وقتی اعتبار کد صندوق رو به پایان است, ورود و خروج (+14 more)

### Community 81 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 82 - "AttendanceClock.tsx"
Cohesion: 0.19
Nodes (14): KeyGlyph(), readClockAction(), stampAttendanceAction(), AttendanceClock(), submit(), carryCalendarContext(), ShiftView, shiftWorkspaceHref() (+6 more)

### Community 83 - "engine/page.tsx"
Cohesion: 0.16
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 84 - "state.ts"
Cohesion: 0.17
Nodes (16): manifest(), COUNTER_MODES, CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode, Modes, Section (+8 more)

### Community 85 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 86 - "notes.ts"
Cohesion: 0.21
Nodes (15): dynamic, metadata, TasksPage(), pickDay(), validDay(), dayFor(), getTasksBoard(), idOf() (+7 more)

### Community 87 - "SectionGate"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 88 - "views.tsx"
Cohesion: 0.17
Nodes (17): Desk, DeskCategory, TimePick(), BadgesView(), clamp(), Drag, FlavorView(), at() (+9 more)

### Community 89 - "engine/server.ts"
Cohesion: 0.24
Nodes (17): currentSessionId(), device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER() (+9 more)

### Community 90 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 91 - "SiteFooter.tsx"
Cohesion: 0.24
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 92 - "اعلام عدم حضور و حل تعارض"
Cohesion: 0.12
Nodes (18): فیلتر تداخل‌ها و باز کردن مستقیم شیفت هم‌زمان, اعلام عدم حضور برای یک یا چند روز کامل با تاریخ پایان فراگیر, اعلام عدم حضور برای بازه ساعتی, فقط درخواست‌های من برای مدیر, ویرایش یا حذف عدم حضور آینده خود, اعلام عدم حضور و حل تعارض, خلاصه تاریخ و دلیل و دکمه ثابت ثبت عدم حضور, فرم مستقل عدم حضور با حالت ساعتی و تمام‌روز (+10 more)

### Community 93 - "demo-voices.ts"
Cohesion: 0.17
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+4 more)

### Community 94 - "season.spec.ts"
Cohesion: 0.19
Nodes (15): addMonths(), fromJalali(), jalaliMonthLength(), monthsRange(), pad(), move(), TaskDatePicker(), navigate() (+7 more)

### Community 95 - "persian.ts"
Cohesion: 0.12
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, Daypart, LAYERS, TABLE_CUP (+2 more)

### Community 96 - "Hall"
Cohesion: 0.21
Nodes (5): clear(), Guest, Hall, isReadyGame(), GuestClaims

### Community 97 - "track"
Cohesion: 0.21
Nodes (13): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+5 more)

### Community 98 - "config.ts"
Cohesion: 0.19
Nodes (11): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+3 more)

### Community 99 - "TasksRoom"
Cohesion: 0.17
Nodes (14): tehranDayLine(), setNoteActiveAction(), closeMenu(), SearchIcon(), ShiftIcon(), TasksRoom(), changeActive(), clearBoardFilters() (+6 more)

### Community 100 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 101 - "ref_vitest"
Cohesion: 0.17
Nodes (7): requireTestCluster(), port, states, fakeReq(), revalidateSite, runAfterChange(), vite-tsconfig-paths

### Community 102 - "Dooz.ts"
Cohesion: 0.20
Nodes (11): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+3 more)

### Community 103 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 104 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), run() (+5 more)

### Community 105 - "SurveyDesk.tsx"
Cohesion: 0.23
Nodes (12): avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf(), pct() (+4 more)

### Community 106 - "StaffNotes.ts"
Cohesion: 0.18
Nodes (11): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes (+3 more)

### Community 107 - "SeasonFeature.tsx"
Cohesion: 0.22
Nodes (12): Card(), houseCardClass, seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, two() (+4 more)

### Community 108 - "HomeInstall.tsx"
Cohesion: 0.19
Nodes (10): clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs, subscribe() (+2 more)

### Community 109 - "deadline.ts"
Cohesion: 0.27
Nodes (13): deadlineDay, DeadlineValidation, Occurrence, oneOffCutoff(), optionalField(), parseTaskDeadline(), Repeat, taskDeadlineCutoff() (+5 more)

### Community 110 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 111 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 112 - "llms.ts"
Cohesion: 0.20
Nodes (11): GET(), revalidate, GET(), revalidate, NOT_TO_CONFUSE, TYPED_NAMES, hoursLine(), llmsText() (+3 more)

### Community 113 - "proxy.ts"
Cohesion: 0.23
Nodes (12): sectionOfPath(), ensureEngine(), snapshot, config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders() (+4 more)

### Community 114 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 115 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 116 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 117 - "gameToken.ts"
Cohesion: 0.24
Nodes (8): token(), until(), wait(), sign(), signGuestToken(), verifyGuestToken(), guestNameSchema, passClaimSchema

### Community 118 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 119 - "next.config.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 120 - "RichText.tsx"
Cohesion: 0.23
Nodes (8): Embed(), parseEmbed(), Provider, BlockNode, converters(), FigureFields, GalleryFields, QAFields

### Community 121 - "SurveyResults.tsx"
Cohesion: 0.21
Nodes (9): NoteSurvey, Bar(), fa(), MOOD_FA, SurveyResults(), SurveyResults, ACTIONS, VoiceDoc (+1 more)

### Community 122 - "Voices.ts"
Cohesion: 0.21
Nodes (9): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+1 more)

### Community 123 - "unit/attendance.test.ts"
Cohesion: 0.32
Nodes (8): DutyPlan, Entry, attendanceRecordState(), overdue(), OVERDUE_MS, summarize(), plan, site

### Community 124 - "WaysTable.tsx"
Cohesion: 0.27
Nodes (10): art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone(), Tile(), Way (+2 more)

### Community 125 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 126 - "منوی کوچک نوار شیفت و ساعت دقیق"
Cohesion: 0.17
Nodes (12): تاریخ‌گزین کوچک روز آغاز و پایان, کپی شیفت به روز دیگر همراه پاره‌ها و فاصله‌ها, ویرایش شیفت از منوی نوار و ورود دقیقه با صفحه‌کلید, ویرایش جداگانه شیفت‌های ثبت‌شده پیش از مدیریت تکرار, تبدیل ورودی ۸ و ۸۳۰ به ۰۸:۰۰ و ۰۸:۳۰ در فرم شیفت, حفظ نوبت‌های شروع‌شده یا جداگانه ویرایش‌شده, مدیریت تکرار برای جابه‌جایی یا لغو نوبت‌های آینده, همین شیفت برای همکار دیگر (+4 more)

### Community 127 - "jalali.ts"
Cohesion: 0.45
Nodes (10): BREAKS, d2g(), d2j(), div(), g2d(), isLeapJalali(), j2d(), jalCal() (+2 more)

### Community 128 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 129 - "Shelves.tsx"
Cohesion: 0.24
Nodes (8): DeskItem, DeskShelf, fresh(), newOption(), ShelvesView(), pick(), remove(), save()

### Community 130 - "CashierDisplay.tsx"
Cohesion: 0.35
Nodes (9): readCashierCodeAction(), CashierDisplay(), resetAfterHiding(), restoreFromCache(), show(), tick(), Display, CASHIER_ROLLOVER_WARNING_SECONDS (+1 more)

### Community 131 - "InstagramShelf.tsx"
Cohesion: 0.29
Nodes (9): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+1 more)

### Community 132 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 133 - "DieCard.tsx"
Cohesion: 0.29
Nodes (7): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS

### Community 134 - "tasks/run.sh"
Cohesion: 0.20
Nodes (8): ABI_TASK_QA_CONTAINER, ABI_TASK_QA_DIR, ABI_TASK_QA_PASSWORD, NEXT_TELEMETRY_DISABLED, PAYLOAD_SECRET, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 135 - "ورود و خروج با کد صندوق و مکان معتبر"
Cohesion: 0.20
Nodes (10): ذخیره نشدن مختصات گوشی و کد صندوق در رسید حضور, کد شش‌رقمی حضور صندوق, چرخش یک‌دقیقه‌ای کد شش‌رقمی صندوق, شمارش اعتبار باقی‌مانده کد صندوق بر اساس زمان سرور, انتظار چندثانیه‌ای برای کد تازه نزدیک پایان اعتبار, ورود و خروج با کد صندوق و مکان معتبر, تنظیم محدوده کافه, دفتر شیفت و حضور کافه (+2 more)

### Community 136 - "راهنمای کارها و یادداشت‌ها"
Cohesion: 0.20
Nodes (10): مهلت یک‌باره یا روزانه، نزدیک‌ترین مهلت و دیرکرد, پیگیری کارها، وضعیت گیرندگان و گزارش روز, کار فردی، رقابتی و یادداشت, گیرندگان ثابت بر اساس فرد، نقش و برچسب شیفت, اصلاح متن و بازیابی کار بایگانی‌شده, راهنمای کارها و یادداشت‌ها, نوبت روزانه تهران و امتیاز کار, فعالیت امروز برای برگرداندن انجام فردی یا خواندن یادداشت (+2 more)

### Community 137 - "card/shape.ts"
Cohesion: 0.33
Nodes (8): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord()

### Community 138 - "boot.ts"
Cohesion: 0.42
Nodes (8): bootEngine(), forcedOff(), storedModes(), withCeiling(), loadEngine(), readStoredModes(), writeMode(), setSnapshot()

### Community 141 - "CupArt.tsx"
Cohesion: 0.32
Nodes (6): Bean(), Cube(), CupDiagram(), ING, TasteMeter(), INGREDIENTS

### Community 143 - "shifts/run.sh"
Cohesion: 0.25
Nodes (7): ABI_SHIFT_TEST_CONTAINER, DATABASE_URL, PAYLOAD_SECRET, POSTGRES_PASSWORD, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 144 - "Task board and employee task interactions"
Cohesion: 0.25
Nodes (6): Task board and employee task interactions, Selectable task text and separate response control, Task board disclosures for recipient progress, advanced filters and ranking, Individual completion undo with focus returned to the completion key, Night composer sheet with persistent send key, keyboard choice groups, and exact recipient preview, Jalali deadlines, Tehran clock, deadline sorting and late text

### Community 145 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.25
Nodes (7): امنیت، به زبان ساده, برنامه شیفت‌ها, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

### Community 146 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 147 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 148 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 149 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 150 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 152 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 153 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 154 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 155 - "Hall.ts"
Cohesion: 0.33
Nodes (5): GuestT, HallState, Invite, GAMES, @colyseus/schema

### Community 157 - "voice.spec.ts"
Cohesion: 0.40
Nodes (4): call(), created, photoFile, speak()

### Community 158 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.33
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 159 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 160 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 162 - "FrameGate.tsx"
Cohesion: 0.50
Nodes (4): badgesAction(), BadgeContext, Badges, FrameGate()

### Community 163 - "LiveRefresh.tsx"
Cohesion: 0.50
Nodes (4): firstAnswer, heard(), LIVE_EVENT, LiveRefresh()

### Community 168 - "مقایسه حضور تأییدشده با بازه‌های شیفت"
Cohesion: 0.67
Nodes (3): گزارش اختلاف شیفت شبانه زیر تاریخ شروع شیفت, مقایسه حضور تأییدشده با بازه‌های شیفت, انتساب ورود و خروج پیوسته به اولین و آخرین پاره شیفت

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **127 isolated node(s):** `پیام صبر برای کد بعدی نزدیک پایان اعتبار`, `Neutral whale placeholder behind transparent menu illustrations`, `Selectable task text and separate response control`, `Task board disclosures for recipient progress, advanced filters and ranking`, `Individual completion undo with focus returned to the completion key` (+122 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1314 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `toFaDigits`, `src/constants.ts`, `getPayloadClient`, `TasksRoom.tsx`, `counter/actions.ts`, `counter/me/page.tsx`, `security.ts`, `shifts/actions.ts`, `DieCard.tsx`, `Gramophone.tsx`, `MenuExperience.tsx`, `MenuDesk.tsx`, `Tapes.tsx`, `Stats.tsx`, `TableRoom.tsx`, `MusicRoom.tsx`, `InstagramShelf.tsx`, `fonts.ts`, `payload.ts`, `members/server.ts`, `PhoneCorner.tsx`, `MyCard.tsx`, `ForYou.tsx`, `TicketBooth.tsx`, `serverErrors.ts`, `FrameGate.tsx`, `LiveRefresh.tsx`, `ItemSheet.tsx`, `ItemRow.tsx`, `journal/[slug]/page.tsx`, `apps_web_src_payload_types`, `web/package.json`, `revalidate.ts`, `ShopWindow.tsx`, `WritingDesk.tsx`, `tehranDate`, `kit.tsx`, `passes.ts`, `[locale]/layout.tsx`, `site.ts`, `AttendanceMonth.tsx`, `[locale]/page.tsx`, `[locale]/menu/page.tsx`, `menu/[slug]/page.tsx`, `attendanceActions.ts`, `AttendanceQueue.tsx`, `EngineRoom.tsx`, `(payload)/layout.tsx`, `og`, `AttendanceClock.tsx`, `engine/page.tsx`, `state.ts`, `notes.ts`, `SectionGate`, `views.tsx`, `engine/server.ts`, `SiteFooter.tsx`, `persian.ts`, `track`, `config.ts`, `SailNav.tsx`, `SurveyDesk.tsx`, `SeasonFeature.tsx`, `proxy.ts`, `next.config.ts`, `WaysTable.tsx`?**
  _High betweenness centrality (0.171) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `as()`) actually correct?**
  _`actor()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `پیام صبر برای کد بعدی نزدیک پایان اعتبار`, `Neutral whale placeholder behind transparent menu illustrations`, `Selectable task text and separate response control` to the rest of the system?**
  _127 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `shifts/data.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.023388305847076463 - nodes in this community are weakly interconnected._
- **Why does `react` connect `toFaDigits` to `Insights.tsx`, `Shelves.tsx`, `CashierDisplay.tsx`, `next`, `src/constants.ts`, `TasksRoom.tsx`, `counter/actions.ts`, `counter/me/page.tsx`, `DieCard.tsx`, `Booth.tsx`, `Gramophone.tsx`, `MenuExperience.tsx`, `MenuDesk.tsx`, `Tapes.tsx`, `Stats.tsx`, `TableRoom.tsx`, `games.ts`, `MusicRoom.tsx`, `menu/queries.ts`, `SheetSwipe.tsx`, `payload.ts`, `SignboardRoom.tsx`, `PhoneCorner.tsx`, `SeasonLayer.tsx`, `MyCard.tsx`, `ForYou.tsx`, `TicketBooth.tsx`, `PricesRoom.tsx`, `FrameGate.tsx`, `faNum`, `LiveRefresh.tsx`, `PageLoading`, `ItemSheet.tsx`, `ItemRow.tsx`, `DayBook.tsx`, `journal/[slug]/page.tsx`, `TodayBoard.tsx`, `Brand.tsx`, `web/package.json`, `timelineLogic.ts`, `ShopWindow.tsx`, `WritingDesk.tsx`, `kit.tsx`, `[locale]/layout.tsx`, `AttendanceMonth.tsx`, `[locale]/page.tsx`, `[locale]/menu/page.tsx`, `trayStore.ts`, `menu/[slug]/page.tsx`, `AttendanceQueue.tsx`, `EngineRoom.tsx`, `(payload)/layout.tsx`, `AttendanceClock.tsx`, `engine/page.tsx`, `views.tsx`, `SiteFooter.tsx`, `season.spec.ts`, `persian.ts`, `track`, `config.ts`, `SailNav.tsx`, `SurveyDesk.tsx`, `SeasonFeature.tsx`, `HomeInstall.tsx`, `RichText.tsx`, `SurveyResults.tsx`, `WaysTable.tsx`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Should `toFaDigits` be split into smaller, more focused modules?**
  _Cohesion score 0.07625707625707626 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._