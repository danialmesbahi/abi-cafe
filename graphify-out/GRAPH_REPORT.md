# Graph Report - Abi Cafe  (2026-12-08)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 4459 nodes · 13377 edges · 195 communities (153 shown, 42 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 212 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cdc2fdfa`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- migrations/index.ts
- series.ts
- TasksRoom.tsx
- Gramophone.tsx
- Booth.tsx
- CoverageDesk.tsx
- timelineLogic.ts
- SurveyRunner.tsx
- ShiftRoom.tsx
- MenuDesk.tsx
- security.ts
- getPayloadClient
- MenuExperience.tsx
- next
- react
- MusicRoom.tsx
- Tapes.tsx
- TableRoom.tsx
- SignboardRoom.tsx
- shifts/data.test.ts
- toFaDigits
- members/server.ts
- HallView.tsx
- keys.ts
- apps_web_src_modules_counter_components_counter_module
- PricesRoom.tsx
- shifts/access.ts
- ItemSheet.tsx
- @playwright/test
- CardStamp.tsx
- ForYou.tsx
- ItemRow.tsx
- PageLoading
- shifts/attendance.test.ts
- برنامه شیفت‌ها
- payload
- WritingDesk.tsx
- TaskComposer.tsx
- server-only
- useToast
- time.ts
- گزارش کارکرد ماه شمسی
- Architecture doc
- web/package.json
- journal/[slug]/page.tsx
- AttendanceMonth.tsx
- PhoneCorner.tsx
- payload.config.ts
- CLAUDE.md (project instructions for Claude)
- revalidate.ts
- jsonld.tsx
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
- Surveys.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- menu/[slug]/page.tsx
- session.ts
- demo-voices.ts
- راهنمای کارها و یادداشت‌ها
- seed.ts
- season.ts
- SiteFooter.tsx
- پنل پیشنهاد چیدمان
- dependencies
- attendanceActions.ts
- contracts/src/index.ts
- [locale]/menu/page.tsx
- (payload)/layout.tsx
- passes.ts
- soundsLike.ts
- devDependencies
- trayStore.ts
- ipad.cjs
- engine/server.ts
- compilerOptions
- راهنمای کارکنان (Staff guide)
- scripts
- qr.ts
- watch.ts
- games/package.json
- SectionGate
- contracts/package.json
- tehranDate
- counter/actions.ts
- اعلام عدم حضور و حل تعارض
- مدیریت تکرار از نوار یک شیفت تکرارشونده
- ورود و خروج با کد صندوق و مکان معتبر
- Hall.ts
- views.tsx
- StaffNotes.ts
- scripts
- instagram.ts
- Posts.ts
- voice.spec.ts
- deadline.ts
- ref_vitest
- Hall
- persian.ts
- pwa.ts
- SeasonFeature.tsx
- persianText.ts
- Dooz
- compilerOptions
- voices/constants.ts
- 20261031_015100_v26_cup_layers.ts
- Users.ts
- MonthlyRanking.tsx
- gameToken.ts
- browser.sh
- room.spec.ts
- read.mjs
- update.sh
- jalali.ts
- proxy.ts
- HourPicks.tsx
- next.config.ts
- InstagramShelf.tsx
- سرور آنلاین سایت (در حال ساخت)
- Shelves.tsx
- Insights.tsx
- CashierDisplay.tsx
- members/collections.ts
- tasks/browser-seed.ts
- SurveyResults.tsx
- tasks/run.sh
- mobile.spec.ts
- music-tags.test.ts
- shifts/run.sh
- موتورخانه: پنل خصوصی توسعه‌دهنده
- tokens/package.json
- ref_path
- Shell.tsx
- counter-music.spec.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- app-icon.cjs
- @payloadcms/db-postgres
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
- season.spec.ts
- home/data.ts
- dependencies
- devDependencies
- indexnow.ts
- SeasonLayer.tsx
- scripts
- shot.mjs

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 184 edges
2. `toFaDigits()` - 180 edges
3. `next` - 148 edges
4. `react` - 134 edges
5. `actor()` - 104 edges
6. `faNum()` - 82 edges
7. `say()` - 79 edges
8. `ShiftRoom()` - 73 edges
9. `tehranDate()` - 66 edges
10. `@payloadcms/db-postgres` - 62 edges

## Surprising Connections (you probably didn't know these)
- `کلیدهای وضعیت درخواست و محدوده همکارها بالای فهرست` --conceptually_related_to--> `RequestsDesk()`  [INFERRED]
  docs/design-language.md → apps/web/src/modules/counter/rooms/shifts/RequestsDesk.tsx
- `نمایش سهم قبل و بعد از نیمه‌شب در روزهای مربوط` --conceptually_related_to--> `coveragePlan()`  [INFERRED]
  docs/attendance-fa.md → apps/web/src/modules/shifts/coverage.ts
- `ویرایش نیاز ثبت‌شده در «نیروی لازم»` --conceptually_related_to--> `changeNeed()`  [INFERRED]
  docs/attendance-fa.md → apps/web/src/modules/shifts/planWrites.ts
- `تداخل باز با پاره باقی‌مانده شیفت` --conceptually_related_to--> `absenceRequests()`  [INFERRED]
  docs/attendance-fa.md → apps/web/src/modules/shifts/requests.ts
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **مسیر گزارش فردی، صف بررسی و رسید تصمیم در کارکرد روز** — docs_attendance_fa_jalali_month_report, docs_attendance_fa_scoped_attendance_queue, docs_attendance_fa_review_adjustment, docs_attendance_fa_reviewed_receipt_day_link [EXTRACTED 1.00]
- **بررسی تداخل باقی‌مانده، بازگشت به فهرست و ثبت نتیجه رد کل درخواست** — docs_attendance_fa_absence_requests_status_queues, docs_attendance_fa_outstanding_shift_segment_overlap, docs_attendance_fa_inline_conflicting_shift_review, docs_attendance_fa_whole_absence_request_decline, docs_attendance_fa_absence_rejection_decision_record [EXTRACTED 1.00]
- **گزارش سهم نوبت شبانه با مرز نیمه‌شب تهران** — docs_attendance_fa_approved_hours, docs_attendance_fa_overnight_split, docs_attendance_fa_overnight_receipt_day_share, docs_attendance_fa_exact_midnight_checkout_attribution [EXTRACTED 1.00]
- **انتخاب محدوده، کنترل هم‌زمانی، ثبت و رسید تصمیم عدم حضور** — docs_attendance_fa_default_overlap_only_absence_override, docs_attendance_fa_whole_absence_request_decline, docs_attendance_fa_atomic_override_and_shift_save, docs_attendance_fa_absence_decision_span_snapshot [EXTRACTED 1.00]
- **پیش‌نمایش پوشش، بررسی تغییرها و تأیید دوباره برنامه** — docs_attendance_fa_role_time_coverage_counts, docs_attendance_fa_role_band_registered_unavailability, docs_attendance_fa_coverage_review_before_atomic_recording, docs_attendance_fa_coverage_reconfirmation_after_changes [EXTRACTED 1.00]
- **وضعیت صف، انتخاب محدوده، بازگشت و رسید پس از ثبت تصمیم** — docs_design_language_scoped_report_to_attendance_queue, docs_design_language_attendance_queue_scope_control, docs_design_language_attendance_queue_return_navigation, docs_design_language_review_confirmation_receipt_link [EXTRACTED 1.00]
- **ویرایش دقیقه‌ای، بازبینی تغییر و تأیید در تقویم افقی روز** — docs_design_language_daily_horizontal_shift_calendar, docs_design_language_shift_bar_keyboard_preview, docs_staff_guide_fa_shift_bar_keyboard_edge_adjustment, docs_staff_guide_fa_shift_bar_keyboard_review_confirmation [EXTRACTED 1.00]

## Communities (195 total, 42 thin omitted)

### Community 1 - "series.ts"
Cohesion: 0.14
Nodes (40): Staff, readRequestReview(), absenceRequests(), applySeriesChange(), ChangeRow, envelope(), inspect(), issueUndo() (+32 more)

### Community 2 - "TasksRoom.tsx"
Cohesion: 0.08
Nodes (49): NoteInput, setNoteActiveAction(), AudienceSelection, BoardFilters, BoardSort, BoardStatusFilter, boardStatusOf(), BoardTypeFilter (+41 more)

### Community 3 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 4 - "Booth.tsx"
Cohesion: 0.07
Nodes (55): formatDuration(), matchScore(), PenIcon(), RATES, useAudio(), VoiceAudio, Back(), Bars() (+47 more)

### Community 5 - "CoverageDesk.tsx"
Cohesion: 0.09
Nodes (28): readCoverageAction(), CoverageDesk(), cancelNeed(), change(), clearNeed(), fillNeed(), load(), showNeed() (+20 more)

### Community 6 - "timelineLogic.ts"
Cohesion: 0.09
Nodes (39): CalendarBarActions(), action(), dismiss(), outside(), Icon(), icons, Props, calendarDay() (+31 more)

### Community 7 - "SurveyRunner.tsx"
Cohesion: 0.07
Nodes (46): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSource() (+38 more)

### Community 8 - "ShiftRoom.tsx"
Cohesion: 0.07
Nodes (55): AbsenceConflictDecision(), Conflict, Props, scopes, SpanList(), AbsenceDecisionTimes(), AbsenceEditor(), changeStartDay() (+47 more)

### Community 9 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (45): faMoney(), Filters, GAPS, Has(), HasIcon, ING, INK_HEX, ItemPanel() (+37 more)

### Community 10 - "security.ts"
Cohesion: 0.09
Nodes (53): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), dynamic (+45 more)

### Community 11 - "getPayloadClient"
Cohesion: 0.08
Nodes (73): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, CategoryDraft (+65 more)

### Community 12 - "MenuExperience.tsx"
Cohesion: 0.06
Nodes (57): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, Answer (+49 more)

### Community 13 - "next"
Cohesion: 0.06
Nodes (61): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+53 more)

### Community 14 - "react"
Cohesion: 0.04
Nodes (57): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin, generateMetadata(), SiteLayout() (+49 more)

### Community 15 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (46): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction() (+38 more)

### Community 16 - "Tapes.tsx"
Cohesion: 0.09
Nodes (43): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+35 more)

### Community 17 - "TableRoom.tsx"
Cohesion: 0.08
Nodes (35): Drizzle, getTables(), qrSvg(), Row, Table, TablesBoard, tableUrl(), CopyGlyph() (+27 more)

### Community 18 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+29 more)

### Community 19 - "shifts/data.test.ts"
Cohesion: 0.12
Nodes (36): down(), up(), down(), up(), acceptCoverageAction(), change(), coverageNeedAction(), createTeamShiftsAction() (+28 more)

### Community 20 - "toFaDigits"
Cohesion: 0.18
Nodes (28): toFaDigits(), readRequestReviewAction(), undoSeriesChangeAction(), shiftConflicts(), ShiftRoom(), apply(), closeEditor(), closeRequests() (+20 more)

### Community 21 - "members/server.ts"
Cohesion: 0.06
Nodes (52): dynamic, MePage(), metadata, MyCard(), SignIn(), send(), verify(), codeHashOf() (+44 more)

### Community 22 - "HallView.tsx"
Cohesion: 0.11
Nodes (28): centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO(), MarkX() (+20 more)

### Community 23 - "keys.ts"
Cohesion: 0.07
Nodes (54): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, setActiveAction() (+46 more)

### Community 24 - "apps_web_src_modules_counter_components_counter_module"
Cohesion: 0.16
Nodes (16): dynamic, LoginPage(), metadata, safeNext(), Eye(), JsFlag(), LockIcon(), NewLockIcon() (+8 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.08
Nodes (40): roomScrollBack(), roomScrollTo(), roomScrollY(), pickMeal(), PriceBook, PriceLine, PriceLog, PriceSection (+32 more)

### Community 26 - "shifts/access.ts"
Cohesion: 0.15
Nodes (19): absenceRemainder, canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule(), RemainderPermit, scheduleRead(), scheduleRequest() (+11 more)

### Community 27 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (37): formatPrice(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, needsChoice(), pickOf(), signedPrice() (+29 more)

### Community 28 - "@playwright/test"
Cohesion: 0.17
Nodes (5): pages, adminApi(), isOn(), settled(), @playwright/test

### Community 29 - "CardStamp.tsx"
Cohesion: 0.33
Nodes (6): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), MEMBER_HINT_COOKIE

### Community 30 - "ForYou.tsx"
Cohesion: 0.14
Nodes (33): FocusRequest, ForYou(), change(), Mark(), TaskGroup(), TaskRow(), useDeadlineClock(), ConfirmedMark (+25 more)

### Community 31 - "ItemRow.tsx"
Cohesion: 0.13
Nodes (26): lockScroll(), unlockScroll(), defaultPicks(), ChoicePop(), HomePicks(), beans(), ItemCard, beans() (+18 more)

### Community 32 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 33 - "shifts/attendance.test.ts"
Cohesion: 0.10
Nodes (31): down(), up(), cashierCode(), verifyCashierCode(), AttendanceQueueScope, AttendanceResult, ClockInput, Decision (+23 more)

### Community 34 - "برنامه شیفت‌ها"
Cohesion: 0.05
Nodes (45): اعلام عدم حضور برای یک یا چند روز کامل با تاریخ پایان فراگیر, خلاصه تاریخ و دلیل و دکمه ثابت ثبت عدم حضور, کارت جزئیات کنار نوار شیفت, تاریخ‌گزین کوچک روز آغاز و پایان, تقویم افقی یک‌روزه شیفت‌ها با یک ردیف برای هر همکار, ویرایش همین شیفت در کارت جزئیات نوار شیفت, فرم مستقل عدم حضور با حالت ساعتی و تمام‌روز, پیش‌نویس شیفت از لمس یا کشیدن روی زمان خالی (+37 more)

### Community 35 - "payload"
Cohesion: 0.16
Nodes (16): guardFields(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf(), DAILY (+8 more)

### Community 36 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (39): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+31 more)

### Community 37 - "TaskComposer.tsx"
Cohesion: 0.11
Nodes (26): Sheet(), Toast, parseClock(), activeRecipients(), CreatedNote, createNoteAction(), editNoteTextAction(), fresh() (+18 more)

### Community 38 - "server-only"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 39 - "useToast"
Cohesion: 0.10
Nodes (27): useToast(), SignView(), setAnnouncementAction(), setOptionOutAction(), setOutAction(), setSpecialAction(), Board, BoardCategory (+19 more)

### Community 40 - "time.ts"
Cohesion: 0.08
Nodes (27): previewSeriesAction(), saveSeriesAction(), patternOptions, patterns, Props, RepeatShift(), checkOrSave(), unitOptions (+19 more)

### Community 41 - "گزارش کارکرد ماه شمسی"
Cohesion: 0.08
Nodes (31): کارکرد از نوبت‌های بسته و تأییدشده, نیازمند بررسی برای نوبت منتظر تأیید یا خروج فراموش‌شده, بازگشت از صف حضور با حفظ همکار و روز پایان گزارش, انتخاب میان همه نوبت‌های مجاز و نوبت‌های همکار در بازه گزارش, جمع روزانه کسری و اضافه‌کاری در گزارش ماه شمسی, ورود ساعت و دقیقه موظفی با ارقام فارسی، عربی و لاتین, احتساب خروج ساعت ۰۰:۰۰ در روز قبل, ساعت موظفی روزانه (+23 more)

### Community 42 - "Architecture doc"
Cohesion: 0.07
Nodes (26): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333) (+18 more)

### Community 43 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 44 - "journal/[slug]/page.tsx"
Cohesion: 0.08
Nodes (37): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+29 more)

### Community 45 - "AttendanceMonth.tsx"
Cohesion: 0.09
Nodes (40): Dropdown(), HOURS, Option, QUARTERS, usePhone(), AttendanceDays(), Day, DayFilter (+32 more)

### Community 46 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (27): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+19 more)

### Community 47 - "payload.config.ts"
Cohesion: 0.08
Nodes (24): ALT_URLS, SECURE_COOKIES, AnalyticsEvents, Authors, group, JournalCategories, Tags, closed (+16 more)

### Community 48 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.11
Nodes (19): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, رسید با نمایش ساعت ورود و خروج کنار هم, کارت حضور با یک اقدام متناسب با آخرین ثبت, نمایشگر صندوق با کد و زمان باقی‌مانده, زمان باقی‌مانده کد صندوق بر اساس ساعت سرور, پیام صبر برای کد بعدی نزدیک پایان اعتبار (+11 more)

### Community 49 - "revalidate.ts"
Cohesion: 0.12
Nodes (24): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+16 more)

### Community 50 - "jsonld.tsx"
Cohesion: 0.10
Nodes (40): robots(), AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN() (+32 more)

### Community 51 - "ShopWindow.tsx"
Cohesion: 0.19
Nodes (16): Window, glide(), PageMap(), Part, sectionLabel(), Status, FIELDS, Picker() (+8 more)

### Community 52 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.08
Nodes (23): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, member-sessions (abi_member cookie, 180 days) (+15 more)

### Community 53 - "menu/queries.ts"
Cohesion: 0.10
Nodes (24): NEW, ChoiceGroupVM, TAG_LABEL, Menu, DIET_TAGS, DietTag, Emblem, HOUR_RE (+16 more)

### Community 54 - "read.ts"
Cohesion: 0.16
Nodes (27): monthsRange(), AttendanceDesk(), Params, selectedPerson(), pickDay(), DutyPlan, MonthInput, compareShifts() (+19 more)

### Community 55 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 56 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 57 - "tags.ts"
Cohesion: 0.18
Nodes (18): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), single() (+10 more)

### Community 58 - "reports/data.ts"
Cohesion: 0.12
Nodes (23): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+15 more)

### Community 59 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (20): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, HarborHero(), HERO_ART, HomeFlow(), Slotted (+12 more)

### Community 60 - "TaskComposer"
Cohesion: 0.15
Nodes (15): getTaskScheduleAction(), clampPoints(), parsePointsInput(), toggleAudienceRecipient(), TaskComposer(), audienceSummaryLabel(), clearAudience(), pickScheduleDay() (+7 more)

### Community 61 - "faNum"
Cohesion: 0.09
Nodes (38): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+30 more)

### Community 62 - "instagramFeed.ts"
Cohesion: 0.15
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 63 - "surveys/data.ts"
Cohesion: 0.19
Nodes (17): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+9 more)

### Community 64 - "src/constants.ts"
Cohesion: 0.06
Nodes (53): metadata, RecordPage(), flush(), flushTrack(), optedOut(), queue, sessionId(), track() (+45 more)

### Community 65 - "Surveys.ts"
Cohesion: 0.21
Nodes (8): formatSlug(), slugField(), MenuCategories, common, options, questionBlocks, surveyResultsAccess, Surveys

### Community 66 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.12
Nodes (22): «منوی آبی» menu (coasters, tray, flavour map, die), Shared tray and card-dressed order slip, فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), DailyStats (nightly rollup of raw events), در آبی (blue door login) (+14 more)

### Community 67 - "menu/[slug]/page.tsx"
Cohesion: 0.20
Nodes (18): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, everything(), globalChange(), lastChange(), newest() (+10 more)

### Community 68 - "session.ts"
Cohesion: 0.13
Nodes (28): dynamic, MePage(), metadata, TAG_FACE, ExitIcon(), Leave(), LogoutKey(), useDialog() (+20 more)

### Community 69 - "demo-voices.ts"
Cohesion: 0.13
Nodes (14): Item, MEALS, Demo, DEMOS, dirname, hum(), ref(), run() (+6 more)

### Community 70 - "راهنمای کارها و یادداشت‌ها"
Cohesion: 0.07
Nodes (24): مهلت یک‌باره یا روزانه، نزدیک‌ترین مهلت و دیرکرد, پیگیری کارها، وضعیت گیرندگان و گزارش روز, کار فردی، داوطلبانه و یادداشت, انتخاب روز و بازه کاری از تقویم شیفت‌ها, گیرندگان ثابت بر اساس فرد، نقش و برنامه واقعی شیفت‌ها, اصلاح متن و بازیابی کار بایگانی‌شده, راهنمای کارها و یادداشت‌ها, نوبت روزانه تهران و امتیاز کار (+16 more)

### Community 71 - "seed.ts"
Cohesion: 0.13
Nodes (19): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+11 more)

### Community 72 - "season.ts"
Cohesion: 0.18
Nodes (24): addMonths(), jalaliDayMonth(), jalaliMonthLength(), toJalali(), SeasonSheet, fa(), LENGTHS, SeasonDraft (+16 more)

### Community 73 - "SiteFooter.tsx"
Cohesion: 0.10
Nodes (26): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+18 more)

### Community 74 - "پنل پیشنهاد چیدمان"
Cohesion: 0.12
Nodes (17): محاسبه پوشش امروز از ساعت نشان‌داده‌شده, تعداد لازم، در برنامه، پیشنهادی و کمبود باقی‌مانده هر بازه, پیشنهاد و کمبود نیروی روز باز, نام همکارهای دارای عدم حضور زیر بازه مرتبط, تعداد لازم، در برنامه، پیشنهادی و وضعیت باقی‌مانده در یک ردیف, پنل پیشنهاد چیدمان, فهرست شیفت‌های پیشنهادی, بازه‌های پوشش به ترتیب ساعت زیر عنوان هر نقش (+9 more)

### Community 75 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 76 - "attendanceActions.ts"
Cohesion: 0.15
Nodes (28): toLatinDigits(), readAttendanceMonthAction(), readAttendanceQueueAction(), readClockAction(), readDutyPlansAction(), respond(), reviewAttendanceAction(), saveAttendanceFenceAction() (+20 more)

### Community 77 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (21): deviceOf(), dynamic, POST(), attribute(), ANALYTICS_EVENTS, VOICE_MOODS, analyticsBatchSchema, analyticsEventSchema (+13 more)

### Community 78 - "[locale]/menu/page.tsx"
Cohesion: 0.07
Nodes (43): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+35 more)

### Community 79 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 80 - "passes.ts"
Cohesion: 0.05
Nodes (48): JoinPage(), metadata, dynamic, GamesPage(), metadata, gamesUrl(), twinAddress(), claim() (+40 more)

### Community 81 - "soundsLike.ts"
Cohesion: 0.22
Nodes (11): FA, faWord(), haystack, latinWord(), skeletons(), almond, capp, chai (+3 more)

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
Cohesion: 0.07
Nodes (60): dynamic, EnginePage(), metadata, manifest(), lockAction(), setModeAction(), SwitchResult, unlockAction() (+52 more)

### Community 86 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 87 - "راهنمای کارکنان (Staff guide)"
Cohesion: 0.16
Nodes (20): ثبت‌های اخیر امتیاز کارهای همکار, Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), راهنمای کارکنان (Staff guide), نیازمند بررسی پس از گذشت ۱۶ ساعت یا ثبت ورود تازه پس از خروج فراموش‌شده, بازه گزارش و تنظیمات حضور, تأخیر، اضافه‌کاری و اختلاف ساعت‌ها, گرفتن کد تازه وقتی اعتبار کد صندوق رو به پایان است, ورود و خروج (+12 more)

### Community 88 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 89 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 90 - "watch.ts"
Cohesion: 0.21
Nodes (9): fa(), Grade, WatchDeck(), when, Drizzle, getWatch(), num(), Row (+1 more)

### Community 91 - "games/package.json"
Cohesion: 0.13
Nodes (16): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+8 more)

### Community 92 - "SectionGate"
Cohesion: 0.18
Nodes (11): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+3 more)

### Community 93 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 94 - "tehranDate"
Cohesion: 0.16
Nodes (13): JALALI_MONTHS, tehranDate(), tehranDayLine(), awardDate, faInt(), formatCurrentMonthLabel(), MeTaskScore(), safeInt() (+5 more)

### Community 95 - "counter/actions.ts"
Cohesion: 0.15
Nodes (27): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+19 more)

### Community 96 - "اعلام عدم حضور و حل تعارض"
Cohesion: 0.07
Nodes (33): فهرست تداخل پاره‌های فعال و باز کردن فرم بررسی کنار تقویم, رسید بازه اصلی، بازه‌های ردشده و بازه‌های باقی‌مانده در زمان تصمیم, تاریخ، تصمیم‌گیرنده و دلیل در رسید ردشده‌ها, چهار صف درخواست عدم حضور, ثبت تراکنشی شیفت و تصمیم درباره محدوده عدم حضور, اثر رد کامل وقتی پاره‌های شیفت تمام درخواست را می‌پوشانند, اعلام عدم حضور برای بازه ساعتی, انتخاب همه همکاران یا درخواست‌های من (+25 more)

### Community 97 - "مدیریت تکرار از نوار یک شیفت تکرارشونده"
Cohesion: 0.15
Nodes (17): تکرار روزهای انتخابی در هفته‌های یکی‌درمیان, ثبت گروهی تاریخ‌های تیک‌خورده پس از بررسی دوباره هم‌زمانی, ویرایش هر نوبت تکراری مانند شیفت عادی, برگرداندن کل ثبت گروهی شیفت‌های تکراری, پیش‌نمایش روزهای قابل ثبت و دارای تداخل, الگوی روزانه یا هفتگی، روزهای هفته و تاریخ پایان تکرار, محدوده نوبت‌های آینده از روز نوار برای همین همکار یا همه همکارهای برنامه, حفظ نوبت‌های شروع‌شده و جداگانه ویرایش‌شده در مدیریت تکرار (+9 more)

### Community 98 - "ورود و خروج با کد صندوق و مکان معتبر"
Cohesion: 0.20
Nodes (10): ذخیره نشدن مختصات گوشی و کد صندوق در رسید حضور, کد شش‌رقمی حضور صندوق, چرخش یک‌دقیقه‌ای کد شش‌رقمی صندوق, شمارش اعتبار باقی‌مانده کد صندوق بر اساس زمان سرور, انتظار چندثانیه‌ای برای کد تازه نزدیک پایان اعتبار, ورود و خروج با کد صندوق و مکان معتبر, تنظیم محدوده کافه, دفتر شیفت و حضور کافه (+2 more)

### Community 99 - "Hall.ts"
Cohesion: 0.16
Nodes (14): DoozState, PlayerT, Seat, canPlay(), LINES, Mark, winningLine(), GuestT (+6 more)

### Community 100 - "views.tsx"
Cohesion: 0.20
Nodes (15): TimePick(), BadgesView(), clamp(), Drag, FlavorView(), at(), Hours(), ink() (+7 more)

### Community 101 - "StaffNotes.ts"
Cohesion: 0.18
Nodes (11): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes (+3 more)

### Community 102 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 103 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 104 - "Posts.ts"
Cohesion: 0.18
Nodes (11): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+3 more)

### Community 105 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 106 - "deadline.ts"
Cohesion: 0.26
Nodes (14): deadlineDay, DeadlineValidation, Occurrence, oneOffCutoff(), optionalField(), parseTaskDeadline(), Repeat, taskDeadlineCutoff() (+6 more)

### Community 107 - "ref_vitest"
Cohesion: 0.24
Nodes (5): states, fakeReq(), revalidateSite, runAfterChange(), vite-tsconfig-paths

### Community 108 - "Hall"
Cohesion: 0.24
Nodes (4): clear(), Guest, Hall, isReadyGame()

### Community 109 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), weekday, slugify()

### Community 110 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 111 - "SeasonFeature.tsx"
Cohesion: 0.24
Nodes (12): Card(), houseCardClass, seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, two() (+4 more)

### Community 112 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 113 - "Dooz"
Cohesion: 0.29
Nodes (3): Dooz, DoozPlayer, isFull()

### Community 114 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 115 - "voices/constants.ts"
Cohesion: 0.21
Nodes (11): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, MOOD_LABELS, PUBLIC_STATUSES (+3 more)

### Community 116 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 117 - "Users.ts"
Cohesion: 0.16
Nodes (13): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+5 more)

### Community 118 - "MonthlyRanking.tsx"
Cohesion: 0.53
Nodes (5): Avatar(), ChevronIcon(), MonthlyRanking(), TrophyIcon(), RankedPerson

### Community 119 - "gameToken.ts"
Cohesion: 0.23
Nodes (8): token(), until(), wait(), gamesSecret(), GuestClaims, sign(), signGuestToken(), verifyGuestToken()

### Community 120 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 121 - "room.spec.ts"
Cohesion: 0.18
Nodes (9): assign(), barDetails(), caseDay(), chooseRange(), copy(), editBar(), moreTools(), setTime() (+1 more)

### Community 122 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 123 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 124 - "jalali.ts"
Cohesion: 0.38
Nodes (12): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+4 more)

### Community 125 - "proxy.ts"
Cohesion: 0.22
Nodes (13): sectionOfPath(), ensureEngine(), guestModeNow(), snapshot, config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS (+5 more)

### Community 126 - "HourPicks.tsx"
Cohesion: 0.18
Nodes (8): Pick, HourGlyph(), HourPicks(), Daypart, LAYERS, TABLE_CUP, ChalkNote(), react-dom

### Community 127 - "next.config.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 128 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 129 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 130 - "Shelves.tsx"
Cohesion: 0.31
Nodes (8): deleteShelfAction(), DeskShelf, fresh(), newOption(), ShelvesView(), pick(), remove(), save()

### Community 131 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 132 - "CashierDisplay.tsx"
Cohesion: 0.30
Nodes (9): readCashierCodeAction(), CashierDisplay(), resetAfterHiding(), restoreFromCache(), show(), tick(), Display, CASHIER_ROLLOVER_WARNING_SECONDS (+1 more)

### Community 133 - "members/collections.ts"
Cohesion: 0.22
Nodes (8): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, PHOTO_MIME_TYPES

### Community 137 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 138 - "tasks/run.sh"
Cohesion: 0.20
Nodes (8): ABI_TASK_QA_CONTAINER, ABI_TASK_QA_DIR, ABI_TASK_QA_PASSWORD, NEXT_TELEMETRY_DISABLED, PAYLOAD_SECRET, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 140 - "music-tags.test.ts"
Cohesion: 0.42
Nodes (8): ascii(), be32(), cat(), enc, frame(), id3(), jpeg, safe()

### Community 141 - "shifts/run.sh"
Cohesion: 0.25
Nodes (7): ABI_SHIFT_TEST_CONTAINER, DATABASE_URL, PAYLOAD_SECRET, POSTGRES_PASSWORD, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 142 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.25
Nodes (7): امنیت، به زبان ساده, برنامه شیفت‌ها, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

### Community 143 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 144 - "ref_path"
Cohesion: 0.15
Nodes (7): DRAWN, { chromium }, dir, path, repo, test, url

### Community 146 - "Shell.tsx"
Cohesion: 0.08
Nodes (41): CounterLayout(), metadata, viewport, dynamic, art(), dayLine(), dynamic, HELLO (+33 more)

### Community 147 - "counter-music.spec.ts"
Cohesion: 0.11
Nodes (7): stamp, codes, tag, BASE, KEEPER, ROOMS, @axe-core/playwright

### Community 148 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 150 - "app-icon.cjs"
Cohesion: 0.22
Nodes (6): brand, fs, out, path, sharp, waves

### Community 152 - "@payloadcms/db-postgres"
Cohesion: 0.17
Nodes (8): down(), up(), down(), up(), markStaffNote(), create(), staff(), @payloadcms/db-postgres

### Community 153 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 159 - "مقایسه حضور تأییدشده با بازه‌های شیفت"
Cohesion: 0.67
Nodes (3): گزارش اختلاف شیفت شبانه زیر تاریخ شروع شیفت, مقایسه حضور تأییدشده با بازه‌های شیفت, انتساب ورود و خروج پیوسته به اولین و آخرین پاره شیفت

### Community 175 - "season.spec.ts"
Cohesion: 0.25
Nodes (7): MONTH_THEMES, lastYear, MORE, now, OFF, setSeason(), thisMonth

### Community 176 - "home/data.ts"
Cohesion: 0.43
Nodes (6): daysBetween(), getShelf(), idOf(), Pick, Shelf, thumb()

### Community 177 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 181 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 187 - "indexnow.ts"
Cohesion: 0.40
Nodes (5): INDEXNOW_KEY, pending, pingIndexNow(), send(), SITE_URL

### Community 189 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **133 isolated node(s):** `ABI_SHIFT_EPOCH`, `ABI_SHIFT_SUITE`, `ABI_SHIFT_TEST_CONTAINER`, `ABI_SHIFT_TEST_PASSWORD`, `DATABASE_URL` (+128 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1331 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **42 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `InstagramShelf.tsx`, `TasksRoom.tsx`, `Gramophone.tsx`, `CoverageDesk.tsx`, `SurveyRunner.tsx`, `ShiftRoom.tsx`, `MenuDesk.tsx`, `security.ts`, `getPayloadClient`, `MenuExperience.tsx`, `react`, `MusicRoom.tsx`, `Tapes.tsx`, `TableRoom.tsx`, `Shell.tsx`, `shifts/data.test.ts`, `members/server.ts`, `keys.ts`, `apps_web_src_modules_counter_components_counter_module`, `serverErrors.ts`, `ItemSheet.tsx`, `CardStamp.tsx`, `ForYou.tsx`, `ItemRow.tsx`, `WritingDesk.tsx`, `TaskComposer.tsx`, `server-only`, `useToast`, `web/package.json`, `journal/[slug]/page.tsx`, `AttendanceMonth.tsx`, `PhoneCorner.tsx`, `revalidate.ts`, `jsonld.tsx`, `ShopWindow.tsx`, `menu/queries.ts`, `read.ts`, `Stats.tsx`, `[locale]/page.tsx`, `faNum`, `src/constants.ts`, `menu/[slug]/page.tsx`, `session.ts`, `SiteFooter.tsx`, `attendanceActions.ts`, `[locale]/menu/page.tsx`, `(payload)/layout.tsx`, `passes.ts`, `engine/server.ts`, `SectionGate`, `counter/actions.ts`, `views.tsx`, `SeasonFeature.tsx`, `proxy.ts`, `HourPicks.tsx`, `next.config.ts`?**
  _High betweenness centrality (0.183) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `ABI_SHIFT_EPOCH`, `ABI_SHIFT_SUITE`, `ABI_SHIFT_TEST_CONTAINER` to the rest of the system?**
  _133 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `migrations/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06896551724137931 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Shelves.tsx`, `Insights.tsx`, `CashierDisplay.tsx`, `CoverageDesk.tsx`, `timelineLogic.ts`, `TasksRoom.tsx`, `ShiftRoom.tsx`, `MenuDesk.tsx`, `Booth.tsx`, `getPayloadClient`, `MenuExperience.tsx`, `SurveyResults.tsx`, `SurveyRunner.tsx`, `MusicRoom.tsx`, `Gramophone.tsx`, `TableRoom.tsx`, `Shell.tsx`, `SignboardRoom.tsx`, `Tapes.tsx`, `HallView.tsx`, `keys.ts`, `apps_web_src_modules_counter_components_counter_module`, `PricesRoom.tsx`, `ItemSheet.tsx`, `CardStamp.tsx`, `ForYou.tsx`, `ItemRow.tsx`, `PageLoading`, `WritingDesk.tsx`, `TaskComposer.tsx`, `server-only`, `useToast`, `time.ts`, `web/package.json`, `journal/[slug]/page.tsx`, `AttendanceMonth.tsx`, `PhoneCorner.tsx`, `ShopWindow.tsx`, `menu/queries.ts`, `Stats.tsx`, `[locale]/page.tsx`, `SeasonLayer.tsx`, `faNum`, `src/constants.ts`, `menu/[slug]/page.tsx`, `session.ts`, `SiteFooter.tsx`, `attendanceActions.ts`, `[locale]/menu/page.tsx`, `(payload)/layout.tsx`, `passes.ts`, `trayStore.ts`, `engine/server.ts`, `tehranDate`, `counter/actions.ts`, `views.tsx`, `SeasonFeature.tsx`, `MonthlyRanking.tsx`, `HourPicks.tsx`?**
  _High betweenness centrality (0.153) - this node is a cross-community bridge._
- **Should `series.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14009661835748793 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._