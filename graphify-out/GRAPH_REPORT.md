# Graph Report - Abi Cafe  (2026-12-08)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 4472 nodes · 13421 edges · 167 communities (149 shown, 18 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 217 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1036ae24`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- @payloadcms/db-postgres
- shifts/data.test.ts
- TasksRoom.tsx
- Gramophone.tsx
- Booth.tsx
- CoverageDesk.tsx
- CalendarBarActions
- SurveyRunner.tsx
- toFaDigits
- MenuDesk.tsx
- security.ts
- getPayloadClient
- MenuExperience.tsx
- requireStaff
- [locale]/layout.tsx
- MusicRoom.tsx
- PhoneCorner.tsx
- TableRoom.tsx
- SignboardRoom.tsx
- state.ts
- ShiftRoom
- members/server.ts
- games.ts
- keys.ts
- react
- PricesRoom.tsx
- holds
- ItemSheet.tsx
- @playwright/test
- counter/page.tsx
- ForYou.tsx
- ItemRow.tsx
- PageLoading
- attendanceActions.ts
- برنامه شیفت‌ها
- FlavorMap.tsx
- WritingDesk.tsx
- TaskComposer.tsx
- TicketBooth.tsx
- TodayBoard.tsx
- moveDay
- گزارش کارکرد ماه شمسی
- CLAUDE.md (project instructions for Claude)
- web/package.json
- journal/[slug]/page.tsx
- AttendanceMonth.tsx
- RecordFlow.tsx
- payload.config.ts
- EngineRoom.tsx
- revalidate.ts
- apps_web_src_payload_types
- ShopWindow.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- menu/queries.ts
- read.ts
- preview-main.mjs
- Stats.tsx
- tags.ts
- reports/data.ts
- [locale]/page.tsx
- TaskComposer
- faNum
- instagramFeed.ts
- surveys/data.ts
- src/constants.ts
- shifts/page.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- menu/[slug]/page.tsx
- notes.ts
- demo-voices.ts
- راهنمای کارها و یادداشت‌ها
- seed.ts
- home/data.ts
- SailNav.tsx
- پنل پیشنهاد چیدمان
- dependencies
- AttendanceForms.tsx
- contracts/src/index.ts
- [locale]/menu/page.tsx
- (payload)/layout.tsx
- MyCard.tsx
- matchScore
- devDependencies
- trayStore.ts
- ipad.cjs
- engine/server.ts
- compilerOptions
- راهنمای کارکنان (Staff guide)
- scripts
- qr.ts
- engine/page.tsx
- games/package.json
- SectionGate
- contracts/package.json
- tehranDate
- counter/actions.ts
- اعلام عدم حضور و حل تعارض
- مدیریت تکرار از نوار یک شیفت تکرارشونده
- session.ts
- Hall.ts
- views.tsx
- StaffNotes.ts
- scripts
- instagram.ts
- Voices.ts
- shifts/attendance.test.ts
- validDay
- inkCenter.ts
- codes.ts
- persian.ts
- pwa.ts
- SeasonFeature.tsx
- persianText.ts
- about/page.tsx
- compilerOptions
- DieCard.tsx
- 20261031_015100_v26_cup_layers.ts
- next
- TasksRoom
- ref_vitest
- browser.sh
- counter/menu/page.tsx
- read.mjs
- update.sh
- jalali.ts
- proxy.ts
- [locale]/games/page.tsx
- next.config.ts
- InstagramShelf.tsx
- سرور آنلاین سایت (در حال ساخت)
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- Insights.tsx
- CashierDisplay.tsx
- members/collections.ts
- loadEngine
- music/queries.ts
- tasks/browser-seed.ts
- SurveyResults.tsx
- tasks/run.sh
- when.ts
- کارت جزئیات کنار نوار شیفت
- shifts/run.sh
- موتورخانه: پنل خصوصی توسعه‌دهنده
- tokens/package.json
- realMenu.ts
- demo-meals.ts
- Shell.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- tasks/actions.ts
- ping/route.ts
- serverErrors.ts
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
- site.ts

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 184 edges
2. `toFaDigits()` - 182 edges
3. `next` - 148 edges
4. `react` - 135 edges
5. `actor()` - 104 edges
6. `faNum()` - 82 edges
7. `say()` - 79 edges
8. `ShiftRoom()` - 73 edges
9. `tehranDate()` - 66 edges
10. `@payloadcms/db-postgres` - 62 edges

## Surprising Connections (you probably didn't know these)
- `کلیدهای وضعیت درخواست و محدوده همکارها بالای فهرست` --conceptually_related_to--> `RequestsDesk()`  [INFERRED]
  docs/design-language.md → apps/web/src/modules/counter/rooms/shifts/RequestsDesk.tsx
- `ویرایش نیاز ثبت‌شده در «نیروی لازم»` --conceptually_related_to--> `changeNeed()`  [INFERRED]
  docs/attendance-fa.md → apps/web/src/modules/shifts/planWrites.ts
- `تداخل باز با پاره باقی‌مانده شیفت` --conceptually_related_to--> `absenceRequests()`  [INFERRED]
  docs/attendance-fa.md → apps/web/src/modules/shifts/requests.ts
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `اولویت پوشش پیوسته طولانی‌تر برای همکار تازه` --conceptually_related_to--> `coveragePlan()`  [INFERRED]
  docs/attendance-fa.md → apps/web/src/modules/shifts/coverage.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **مسیر گزارش فردی، صف بررسی و رسید تصمیم در کارکرد روز** — docs_attendance_fa_jalali_month_report, docs_attendance_fa_scoped_attendance_queue, docs_attendance_fa_review_adjustment, docs_attendance_fa_reviewed_receipt_day_link [EXTRACTED 1.00]
- **زمان پیش‌نمایش، آغاز انعطاف‌پذیر و بازبینی پیش از ثبت پیشنهادها** — docs_attendance_fa_coverage_today_remaining_hours, docs_attendance_fa_coverage_start_at_confirmation, docs_attendance_fa_coverage_fixed_future_start, docs_attendance_fa_coverage_expired_or_changed_review [EXTRACTED 1.00]
- **بررسی تداخل باقی‌مانده، بازگشت به فهرست و ثبت نتیجه رد کل درخواست** — docs_attendance_fa_absence_requests_status_queues, docs_attendance_fa_outstanding_shift_segment_overlap, docs_attendance_fa_inline_conflicting_shift_review, docs_attendance_fa_whole_absence_request_decline, docs_attendance_fa_absence_rejection_decision_record [EXTRACTED 1.00]
- **گزارش سهم نوبت شبانه با مرز نیمه‌شب تهران** — docs_attendance_fa_approved_hours, docs_attendance_fa_overnight_split, docs_attendance_fa_overnight_receipt_day_share, docs_attendance_fa_exact_midnight_checkout_attribution [EXTRACTED 1.00]
- **انتخاب محدوده، کنترل هم‌زمانی، ثبت و رسید تصمیم عدم حضور** — docs_attendance_fa_default_overlap_only_absence_override, docs_attendance_fa_whole_absence_request_decline, docs_attendance_fa_atomic_override_and_shift_save, docs_attendance_fa_absence_decision_span_snapshot [EXTRACTED 1.00]
- **پیش‌نمایش پوشش، بررسی تغییرها و تأیید دوباره برنامه** — docs_attendance_fa_role_time_coverage_counts, docs_attendance_fa_role_band_registered_unavailability, docs_attendance_fa_coverage_review_before_atomic_recording, docs_attendance_fa_coverage_reconfirmation_after_changes [EXTRACTED 1.00]
- **وضعیت صف، انتخاب محدوده، بازگشت و رسید پس از ثبت تصمیم** — docs_design_language_scoped_report_to_attendance_queue, docs_design_language_attendance_queue_scope_control, docs_design_language_attendance_queue_return_navigation, docs_design_language_review_confirmation_receipt_link [EXTRACTED 1.00]
- **ویرایش دقیقه‌ای، بازبینی تغییر و تأیید در تقویم افقی روز** — docs_design_language_daily_horizontal_shift_calendar, docs_design_language_shift_bar_keyboard_preview, docs_staff_guide_fa_shift_bar_keyboard_edge_adjustment, docs_staff_guide_fa_shift_bar_keyboard_review_confirmation [EXTRACTED 1.00]

## Communities (167 total, 18 thin omitted)

### Community 1 - "shifts/data.test.ts"
Cohesion: 0.07
Nodes (83): down(), up(), down(), up(), change(), coverageNeedAction(), deleteAbsenceAction(), deleteShiftAction() (+75 more)

### Community 2 - "TasksRoom.tsx"
Cohesion: 0.15
Nodes (30): BoardFilters, BoardSort, BoardStatusFilter, boardStatusOf(), BoardTypeFilter, buildMonthlyRanking(), duplicateNameLabels(), filterBoardNotes() (+22 more)

### Community 3 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 4 - "Booth.tsx"
Cohesion: 0.06
Nodes (59): formatDuration(), RATES, useAudio(), VoiceAudio, Back(), Details, EraseButton(), Tab (+51 more)

### Community 5 - "CoverageDesk.tsx"
Cohesion: 0.08
Nodes (30): acceptCoverageAction(), weekdays, CoverageDesk(), cancelNeed(), change(), clearNeed(), fillNeed(), load() (+22 more)

### Community 6 - "CalendarBarActions"
Cohesion: 0.38
Nodes (5): CalendarBarActions(), action(), dismiss(), outside(), Icon()

### Community 7 - "SurveyRunner.tsx"
Cohesion: 0.07
Nodes (42): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), FirstAsk() (+34 more)

### Community 8 - "toFaDigits"
Cohesion: 0.07
Nodes (67): toFaDigits(), AbsenceConflictDecision(), Conflict, Props, scopes, SpanList(), AbsenceDecisionTimes(), Props (+59 more)

### Community 9 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (59): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), DeskItem, DeskShelf, Dropdown(), HOURS (+51 more)

### Community 10 - "security.ts"
Cohesion: 0.09
Nodes (53): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), dynamic (+45 more)

### Community 11 - "getPayloadClient"
Cohesion: 0.09
Nodes (61): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, CategoryDraft (+53 more)

### Community 12 - "MenuExperience.tsx"
Cohesion: 0.09
Nodes (38): HourGlyph(), HourPicks(), MealGlyph(), DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART (+30 more)

### Community 13 - "requireStaff"
Cohesion: 0.08
Nodes (43): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, KeysPage() (+35 more)

### Community 14 - "[locale]/layout.tsx"
Cohesion: 0.07
Nodes (41): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+33 more)

### Community 15 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (42): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction(), Cover() (+34 more)

### Community 16 - "PhoneCorner.tsx"
Cohesion: 0.07
Nodes (61): formatDayMonth(), Browse(), Finding, RowFace(), START, BODY, cord(), CORD_DOWN (+53 more)

### Community 17 - "TableRoom.tsx"
Cohesion: 0.09
Nodes (38): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), Drizzle, getTables() (+30 more)

### Community 18 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+29 more)

### Community 19 - "state.ts"
Cohesion: 0.16
Nodes (20): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), COUNTER_MODES, CounterMode, DEFAULT_MODES (+12 more)

### Community 20 - "ShiftRoom"
Cohesion: 0.08
Nodes (46): createTeamShiftsAction(), readRequestReviewAction(), refreshSchedule(), undoSeriesChangeAction(), calendarDay(), add(), calendarGroups(), CalendarRow() (+38 more)

### Community 21 - "members/server.ts"
Cohesion: 0.08
Nodes (39): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+31 more)

### Community 22 - "games.ts"
Cohesion: 0.08
Nodes (40): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+32 more)

### Community 23 - "keys.ts"
Cohesion: 0.09
Nodes (31): PersonVM, Door, doorsFor(), fa(), tableScansSince(), waitingVoices(), rank(), Room (+23 more)

### Community 24 - "react"
Cohesion: 0.11
Nodes (23): LoginResult, PasswordResult, Eye(), JsFlag(), ExitIcon(), Leave(), LogoutKey(), NameEditor() (+15 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (36): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+28 more)

### Community 26 - "holds"
Cohesion: 0.12
Nodes (27): keysIn(), pausedKeys(), holds(), absenceRemainder, canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule() (+19 more)

### Community 27 - "ItemSheet.tsx"
Cohesion: 0.14
Nodes (22): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+14 more)

### Community 28 - "@playwright/test"
Cohesion: 0.08
Nodes (14): [path = '/', name = 'page'], pages, stamp, codes, tag, adminApi(), BASE, isOn() (+6 more)

### Community 29 - "counter/page.tsx"
Cohesion: 0.11
Nodes (17): dynamic, art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata (+9 more)

### Community 30 - "ForYou.tsx"
Cohesion: 0.18
Nodes (26): FocusRequest, ForYou(), change(), TaskGroup(), TaskRow(), useDeadlineClock(), ConfirmedMark, currentDeadline() (+18 more)

### Community 31 - "ItemRow.tsx"
Cohesion: 0.16
Nodes (27): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+19 more)

### Community 32 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 33 - "attendanceActions.ts"
Cohesion: 0.12
Nodes (34): readAttendanceMonthAction(), readAttendanceQueueAction(), readDutyPlansAction(), cashierCode(), verifyCashierCode(), AttendanceQueueScope, AttendanceResult, ClockInput (+26 more)

### Community 34 - "برنامه شیفت‌ها"
Cohesion: 0.06
Nodes (40): اعلام عدم حضور برای یک یا چند روز کامل با تاریخ پایان فراگیر, خلاصه تاریخ و دلیل و دکمه ثابت ثبت عدم حضور, تاریخ‌گزین کوچک روز آغاز و پایان, تقویم افقی یک‌روزه شیفت‌ها با یک ردیف برای هر همکار, فرم مستقل عدم حضور با حالت ساعتی و تمام‌روز, پیش‌نویس شیفت از لمس یا کشیدن روی زمان خالی, محور شیفت از ۰۰:۰۰ راست تا ۲۴:۰۰ چپ و نام‌های ثابت, جمع ساعات برنامه‌ریزی‌شده روز کنار نام همکار (+32 more)

### Community 35 - "FlavorMap.tsx"
Cohesion: 0.10
Nodes (20): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+12 more)

### Community 36 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (33): dynamic, JournalRoom(), metadata, Block, blockNode(), el(), FigureImage, imageOf() (+25 more)

### Community 37 - "TaskComposer.tsx"
Cohesion: 0.12
Nodes (18): Sheet(), parseClock(), AudienceSelection, DEFAULT_TASK_POINTS, POINT_PRESETS, TaskMode, deadlineDayLabel, emptyAudience (+10 more)

### Community 38 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 39 - "TodayBoard.tsx"
Cohesion: 0.14
Nodes (17): Board, BoardItem, AnnounceSheet(), Entry, Group, IDEAS, initial(), Mark() (+9 more)

### Community 40 - "moveDay"
Cohesion: 0.07
Nodes (34): AbsenceEditor(), changeStartDay(), mode(), pick(), previewSeriesAction(), saveSeriesAction(), patternOptions, patterns (+26 more)

### Community 41 - "گزارش کارکرد ماه شمسی"
Cohesion: 0.06
Nodes (40): کارکرد از نوبت‌های بسته و تأییدشده, ذخیره نشدن مختصات گوشی و کد صندوق در رسید حضور, نیازمند بررسی برای نوبت منتظر تأیید یا خروج فراموش‌شده, بازگشت از صف حضور با حفظ همکار و روز پایان گزارش, انتخاب میان همه نوبت‌های مجاز و نوبت‌های همکار در بازه گزارش, کد شش‌رقمی حضور صندوق, چرخش یک‌دقیقه‌ای کد شش‌رقمی صندوق, شمارش اعتبار باقی‌مانده کد صندوق بر اساس زمان سرور (+32 more)

### Community 42 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.06
Nodes (37): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), CLAUDE.md (project instructions for Claude), Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra) (+29 more)

### Community 43 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 44 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (30): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+22 more)

### Community 45 - "AttendanceMonth.tsx"
Cohesion: 0.13
Nodes (29): AttendanceDays(), Day, DayFilter, dayFilters, deviation(), matches(), AttendanceEntry(), Editor (+21 more)

### Community 46 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (28): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+20 more)

### Community 47 - "payload.config.ts"
Cohesion: 0.06
Nodes (52): guardFields(), formatSlug(), slugField(), AnalyticsEvents, Authors, group, JournalCategories, Tags (+44 more)

### Community 48 - "EngineRoom.tsx"
Cohesion: 0.16
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

### Community 49 - "revalidate.ts"
Cohesion: 0.12
Nodes (25): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+17 more)

### Community 50 - "apps_web_src_payload_types"
Cohesion: 0.13
Nodes (30): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+22 more)

### Community 51 - "ShopWindow.tsx"
Cohesion: 0.13
Nodes (21): Pick, Shelf, Window, glide(), PageMap(), Part, sectionLabel(), Status (+13 more)

### Community 52 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.08
Nodes (23): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, member-sessions (abi_member cookie, 180 days) (+15 more)

### Community 53 - "menu/queries.ts"
Cohesion: 0.07
Nodes (38): NEW, SkinPicker(), ChoiceGroupVM, Bean(), Cube(), CupDiagram(), ING, TasteMeter() (+30 more)

### Community 54 - "read.ts"
Cohesion: 0.22
Nodes (17): compareShifts(), punctualityTotals(), attendancePeople(), attendanceRoster(), attendanceWindowWhere(), monthlyReport(), outstanding(), planHistory() (+9 more)

### Community 55 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 56 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 57 - "tags.ts"
Cohesion: 0.13
Nodes (28): submit(), empty(), fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile() (+20 more)

### Community 58 - "reports/data.ts"
Cohesion: 0.12
Nodes (23): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+15 more)

### Community 59 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (19): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, HarborHero(), HERO_ART, HomeFlow(), Slotted (+11 more)

### Community 60 - "TaskComposer"
Cohesion: 0.14
Nodes (16): tehranDayLine(), Mark(), clampPoints(), toggleAudienceRecipient(), TaskComposer(), audienceSummaryLabel(), clearAudience(), pickScheduleDay() (+8 more)

### Community 61 - "faNum"
Cohesion: 0.09
Nodes (40): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+32 more)

### Community 62 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 63 - "surveys/data.ts"
Cohesion: 0.19
Nodes (17): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+9 more)

### Community 64 - "src/constants.ts"
Cohesion: 0.09
Nodes (38): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), getSource(), optedOut() (+30 more)

### Community 65 - "shifts/page.tsx"
Cohesion: 0.19
Nodes (15): dynamic, LoginPage(), metadata, safeNext(), dynamic, metadata, ShiftPage(), KeyGlyph() (+7 more)

### Community 66 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.08
Nodes (35): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), DailyStats (nightly rollup of raw events) (+27 more)

### Community 67 - "menu/[slug]/page.tsx"
Cohesion: 0.18
Nodes (18): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, ItemPage(), TAG_LABEL, findItem(), itemPath() (+10 more)

### Community 68 - "notes.ts"
Cohesion: 0.27
Nodes (8): dayFor(), idOf(), NoteKind, notesForMe(), NoteVM, PersonVM, TasksBoard, toVM()

### Community 69 - "demo-voices.ts"
Cohesion: 0.12
Nodes (16): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+8 more)

### Community 70 - "راهنمای کارها و یادداشت‌ها"
Cohesion: 0.07
Nodes (24): مهلت یک‌باره یا روزانه، نزدیک‌ترین مهلت و دیرکرد, پیگیری کارها، وضعیت گیرندگان و گزارش روز, کار فردی، داوطلبانه و یادداشت, انتخاب روز و بازه کاری از تقویم شیفت‌ها, گیرندگان ثابت بر اساس فرد، نقش و برنامه واقعی شیفت‌ها, اصلاح متن و بازیابی کار بایگانی‌شده, راهنمای کارها و یادداشت‌ها, نوبت روزانه تهران و امتیاز کار (+16 more)

### Community 71 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), run() (+5 more)

### Community 72 - "home/data.ts"
Cohesion: 0.14
Nodes (25): daysBetween(), jalaliDayMonth(), getShelf(), idOf(), SeasonSheet, thumb(), fa(), LENGTHS (+17 more)

### Community 73 - "SailNav.tsx"
Cohesion: 0.07
Nodes (33): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+25 more)

### Community 74 - "پنل پیشنهاد چیدمان"
Cohesion: 0.09
Nodes (20): ساعت آغاز ثابت سایر پیشنهادها, محاسبه پوشش امروز از ساعت نشان‌داده‌شده, تعداد لازم، در برنامه، پیشنهادی و کمبود باقی‌مانده هر بازه, پیشنهاد و کمبود نیروی روز باز, نام همکارهای دارای عدم حضور زیر بازه مرتبط, تعداد لازم، در برنامه، پیشنهادی و وضعیت باقی‌مانده در یک ردیف, پنل پیشنهاد چیدمان, فهرست شیفت‌های پیشنهادی (+12 more)

### Community 75 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 76 - "AttendanceForms.tsx"
Cohesion: 0.21
Nodes (20): toLatinDigits(), readClockAction(), respond(), reviewAttendanceAction(), saveAttendanceFenceAction(), saveDutyPlanAction(), stampAttendanceAction(), AttendanceClock() (+12 more)

### Community 77 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (25): dynamic, MISSES, POST(), overLimit(), SignIn(), send(), verify(), phone() (+17 more)

### Community 78 - "[locale]/menu/page.tsx"
Cohesion: 0.08
Nodes (39): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+31 more)

### Community 79 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 80 - "MyCard.tsx"
Cohesion: 0.09
Nodes (25): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+17 more)

### Community 81 - "matchScore"
Cohesion: 0.20
Nodes (13): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), PinSheet(), almond (+5 more)

### Community 82 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 83 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 84 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 85 - "engine/server.ts"
Cohesion: 0.18
Nodes (17): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+9 more)

### Community 86 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 87 - "راهنمای کارکنان (Staff guide)"
Cohesion: 0.15
Nodes (21): ثبت‌های اخیر امتیاز کارهای همکار, Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), راهنمای کارکنان (Staff guide), نیازمند بررسی پس از گذشت ۱۶ ساعت یا ثبت ورود تازه پس از خروج فراموش‌شده, بازه گزارش و تنظیمات حضور, تأخیر، اضافه‌کاری و اختلاف ساعت‌ها, گرفتن کد تازه وقتی اعتبار کد صندوق رو به پایان است, ورود و خروج (+13 more)

### Community 88 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 89 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 90 - "engine/page.tsx"
Cohesion: 0.16
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 91 - "games/package.json"
Cohesion: 0.06
Nodes (33): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+25 more)

### Community 92 - "SectionGate"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 93 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 94 - "tehranDate"
Cohesion: 0.10
Nodes (14): tehranDate(), awardDate, faInt(), formatCurrentMonthLabel(), safeInt(), StaffTaskScoreData, MONTH_THEMES, getStaffTaskScore() (+6 more)

### Community 95 - "counter/actions.ts"
Cohesion: 0.12
Nodes (39): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+31 more)

### Community 96 - "اعلام عدم حضور و حل تعارض"
Cohesion: 0.07
Nodes (33): فهرست تداخل پاره‌های فعال و باز کردن فرم بررسی کنار تقویم, رسید بازه اصلی، بازه‌های ردشده و بازه‌های باقی‌مانده در زمان تصمیم, تاریخ، تصمیم‌گیرنده و دلیل در رسید ردشده‌ها, چهار صف درخواست عدم حضور, ثبت تراکنشی شیفت و تصمیم درباره محدوده عدم حضور, اثر رد کامل وقتی پاره‌های شیفت تمام درخواست را می‌پوشانند, اعلام عدم حضور برای بازه ساعتی, انتخاب همه همکاران یا درخواست‌های من (+25 more)

### Community 97 - "مدیریت تکرار از نوار یک شیفت تکرارشونده"
Cohesion: 0.15
Nodes (17): تکرار روزهای انتخابی در هفته‌های یکی‌درمیان, ثبت گروهی تاریخ‌های تیک‌خورده پس از بررسی دوباره هم‌زمانی, ویرایش هر نوبت تکراری مانند شیفت عادی, برگرداندن کل ثبت گروهی شیفت‌های تکراری, پیش‌نمایش روزهای قابل ثبت و دارای تداخل, الگوی روزانه یا هفتگی، روزهای هفته و تاریخ پایان تکرار, محدوده نوبت‌های آینده از روز نوار برای همین همکار یا همه همکارهای برنامه, حفظ نوبت‌های شروع‌شده و جداگانه ویرایش‌شده در مدیریت تکرار (+9 more)

### Community 98 - "session.ts"
Cohesion: 0.28
Nodes (12): dynamic, metadata, MusicPage(), relativeUrl(), getStoryBody(), getWritingDesk(), idOf(), DeskImage (+4 more)

### Community 99 - "Hall.ts"
Cohesion: 0.08
Nodes (21): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+13 more)

### Community 100 - "views.tsx"
Cohesion: 0.18
Nodes (16): Desk, DeskCategory, BadgesView(), clamp(), Drag, FlavorView(), at(), Hours() (+8 more)

### Community 101 - "StaffNotes.ts"
Cohesion: 0.31
Nodes (8): isStaff(), ownMarks(), readMine(), StaffNoteMarks, StaffNotes, isMarkWrite(), markContext, writeOwnMark()

### Community 102 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 103 - "instagram.ts"
Cohesion: 0.23
Nodes (13): Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count(), counts(), decode() (+5 more)

### Community 104 - "Voices.ts"
Cohesion: 0.08
Nodes (25): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+17 more)

### Community 105 - "shifts/attendance.test.ts"
Cohesion: 0.17
Nodes (6): down(), up(), EntryStatus, inside, requireShiftTestDatabase(), address

### Community 106 - "validDay"
Cohesion: 0.26
Nodes (15): validDay(), deadlineDay, DeadlineValidation, Occurrence, oneOffCutoff(), optionalField(), parseTaskDeadline(), Repeat (+7 more)

### Community 107 - "inkCenter.ts"
Cohesion: 0.24
Nodes (13): Fit, inkOf(), boxOf(), centerInk(), inkBox(), inkWorker(), inWorker(), keep() (+5 more)

### Community 108 - "codes.ts"
Cohesion: 0.27
Nodes (9): deviceOf(), dynamic, POST(), cachedStates(), forgetTableCodes(), keepStates(), attribute(), tableStates() (+1 more)

### Community 109 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), weekday, slugify()

### Community 110 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 111 - "SeasonFeature.tsx"
Cohesion: 0.25
Nodes (13): Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two() (+5 more)

### Community 112 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 113 - "about/page.tsx"
Cohesion: 0.24
Nodes (8): GET(), revalidate, AboutPage(), revalidate, DAY_FA, OpeningHours(), getPriceRange, getSiteSettings

### Community 114 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 115 - "DieCard.tsx"
Cohesion: 0.26
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 116 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 117 - "next"
Cohesion: 0.18
Nodes (5): ClosedRoom(), dynamic, metadata, KEY_BY_NAME, next

### Community 118 - "TasksRoom"
Cohesion: 0.13
Nodes (20): Avatar(), ChevronIcon(), MonthlyRanking(), TrophyIcon(), currentJalaliMonthLabel(), noteKindLabel(), RankedPerson, closeMenu() (+12 more)

### Community 119 - "ref_vitest"
Cohesion: 0.08
Nodes (23): token(), until(), wait(), avatarOf(), Claim, GuestPass, PASS_COOKIE, PASS_MS (+15 more)

### Community 120 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 121 - "counter/menu/page.tsx"
Cohesion: 0.25
Nodes (9): dynamic, MenuRoom(), metadata, dynamic, metadata, PricesPage(), HeldPage(), getDesk() (+1 more)

### Community 122 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 123 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 124 - "jalali.ts"
Cohesion: 0.13
Nodes (32): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+24 more)

### Community 125 - "proxy.ts"
Cohesion: 0.24
Nodes (11): defaultLocale, sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL (+3 more)

### Community 126 - "[locale]/games/page.tsx"
Cohesion: 0.33
Nodes (8): JoinPage(), metadata, dynamic, GamesPage(), metadata, gamesUrl(), twinAddress(), GamesApp()

### Community 127 - "next.config.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 128 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 129 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 130 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.33
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 131 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 132 - "CashierDisplay.tsx"
Cohesion: 0.35
Nodes (9): readCashierCodeAction(), CashierDisplay(), resetAfterHiding(), restoreFromCache(), show(), tick(), Display, CASHIER_ROLLOVER_WARNING_SECONDS (+1 more)

### Community 133 - "members/collections.ts"
Cohesion: 0.20
Nodes (9): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, PHOTO_MIME_TYPES (+1 more)

### Community 134 - "loadEngine"
Cohesion: 0.60
Nodes (5): ensureEngine(), loadEngine(), readStoredModes(), writeMode(), snapshot

### Community 135 - "music/queries.ts"
Cohesion: 0.50
Nodes (3): ON_GRAMOPHONE, getRecords(), RecordVM

### Community 137 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 138 - "tasks/run.sh"
Cohesion: 0.20
Nodes (8): ABI_TASK_QA_CONTAINER, ABI_TASK_QA_DIR, ABI_TASK_QA_PASSWORD, NEXT_TELEMETRY_DISABLED, PAYLOAD_SECRET, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 139 - "when.ts"
Cohesion: 0.40
Nodes (4): clock, date, dayKey, whenFa()

### Community 140 - "کارت جزئیات کنار نوار شیفت"
Cohesion: 0.40
Nodes (5): کارت جزئیات کنار نوار شیفت, ویرایش همین شیفت در کارت جزئیات نوار شیفت, مدیریت تکرار در کارت جزئیات نوار شیفت, پیش‌نمایش نوبت‌ها، محدوده همکارها و تاریخ آغاز تغییر تکرار, قرارگیری کارت بالای نوار و در صورت کمبود جا زیر آن

### Community 141 - "shifts/run.sh"
Cohesion: 0.25
Nodes (7): ABI_SHIFT_TEST_CONTAINER, DATABASE_URL, PAYLOAD_SECRET, POSTGRES_PASSWORD, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 142 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.25
Nodes (7): امنیت، به زبان ساده, برنامه شیفت‌ها, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

### Community 143 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 144 - "realMenu.ts"
Cohesion: 0.07
Nodes (19): main(), up(), DRAWN, SYRUP, importRealMenu(), Row, ShelfDoc, brand (+11 more)

### Community 146 - "Shell.tsx"
Cohesion: 0.14
Nodes (26): dynamic, MePage(), metadata, badgesAction(), BadgeContext, Badges, FrameGate(), useBadges() (+18 more)

### Community 148 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 152 - "tasks/actions.ts"
Cohesion: 0.16
Nodes (20): down(), up(), down(), up(), activeRecipients(), CreatedNote, createNoteAction(), editNoteTextAction() (+12 more)

### Community 153 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 159 - "مقایسه حضور تأییدشده با بازه‌های شیفت"
Cohesion: 0.67
Nodes (3): گزارش اختلاف شیفت شبانه زیر تاریخ شروع شیفت, مقایسه حضور تأییدشده با بازه‌های شیفت, انتساب ورود و خروج پیوسته به اولین و آخرین پاره شیفت

### Community 187 - "site.ts"
Cohesion: 0.12
Nodes (22): GET(), revalidate, GET(), revalidate, robots(), pending, pingIndexNow(), send() (+14 more)

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **132 isolated node(s):** `ABI_SHIFT_EPOCH`, `ABI_SHIFT_SUITE`, `ABI_SHIFT_TEST_CONTAINER`, `ABI_SHIFT_TEST_PASSWORD`, `DATABASE_URL` (+127 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1332 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `InstagramShelf.tsx`, `shifts/data.test.ts`, `TasksRoom.tsx`, `Gramophone.tsx`, `CoverageDesk.tsx`, `SurveyRunner.tsx`, `toFaDigits`, `MenuDesk.tsx`, `security.ts`, `getPayloadClient`, `MenuExperience.tsx`, `requireStaff`, `[locale]/layout.tsx`, `MusicRoom.tsx`, `PhoneCorner.tsx`, `TableRoom.tsx`, `Shell.tsx`, `state.ts`, `members/server.ts`, `react`, `tasks/actions.ts`, `serverErrors.ts`, `ItemSheet.tsx`, `counter/page.tsx`, `ForYou.tsx`, `ItemRow.tsx`, `attendanceActions.ts`, `FlavorMap.tsx`, `WritingDesk.tsx`, `TicketBooth.tsx`, `web/package.json`, `journal/[slug]/page.tsx`, `AttendanceMonth.tsx`, `RecordFlow.tsx`, `EngineRoom.tsx`, `revalidate.ts`, `apps_web_src_payload_types`, `ShopWindow.tsx`, `Stats.tsx`, `site.ts`, `[locale]/page.tsx`, `faNum`, `src/constants.ts`, `shifts/page.tsx`, `menu/[slug]/page.tsx`, `SailNav.tsx`, `AttendanceForms.tsx`, `[locale]/menu/page.tsx`, `(payload)/layout.tsx`, `MyCard.tsx`, `engine/server.ts`, `engine/page.tsx`, `SectionGate`, `counter/actions.ts`, `session.ts`, `views.tsx`, `SeasonFeature.tsx`, `about/page.tsx`, `DieCard.tsx`, `ref_vitest`, `counter/menu/page.tsx`, `jalali.ts`, `proxy.ts`, `[locale]/games/page.tsx`, `next.config.ts`?**
  _High betweenness centrality (0.219) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `ABI_SHIFT_EPOCH`, `ABI_SHIFT_SUITE`, `ABI_SHIFT_TEST_CONTAINER` to the rest of the system?**
  _132 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `@payloadcms/db-postgres` be split into smaller, more focused modules?**
  _Cohesion score 0.0258202290817317 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `TasksRoom.tsx`, `Insights.tsx`, `CashierDisplay.tsx`, `CoverageDesk.tsx`, `Booth.tsx`, `Gramophone.tsx`, `toFaDigits`, `MenuDesk.tsx`, `SurveyResults.tsx`, `getPayloadClient`, `MenuExperience.tsx`, `SurveyRunner.tsx`, `[locale]/layout.tsx`, `MusicRoom.tsx`, `PhoneCorner.tsx`, `TableRoom.tsx`, `Shell.tsx`, `SignboardRoom.tsx`, `games.ts`, `PricesRoom.tsx`, `ItemSheet.tsx`, `ForYou.tsx`, `ItemRow.tsx`, `PageLoading`, `FlavorMap.tsx`, `WritingDesk.tsx`, `TaskComposer.tsx`, `TicketBooth.tsx`, `TodayBoard.tsx`, `moveDay`, `web/package.json`, `journal/[slug]/page.tsx`, `AttendanceMonth.tsx`, `RecordFlow.tsx`, `EngineRoom.tsx`, `ShopWindow.tsx`, `Stats.tsx`, `[locale]/page.tsx`, `faNum`, `src/constants.ts`, `menu/[slug]/page.tsx`, `SailNav.tsx`, `AttendanceForms.tsx`, `[locale]/menu/page.tsx`, `(payload)/layout.tsx`, `MyCard.tsx`, `trayStore.ts`, `engine/page.tsx`, `counter/actions.ts`, `session.ts`, `views.tsx`, `SeasonFeature.tsx`, `about/page.tsx`, `DieCard.tsx`, `next`, `TasksRoom`, `jalali.ts`?**
  _High betweenness centrality (0.139) - this node is a cross-community bridge._
- **Should `shifts/data.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07373737373737374 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._