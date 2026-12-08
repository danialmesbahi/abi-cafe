# Graph Report - Abi Cafe  (2026-12-08)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 4432 nodes · 13303 edges · 189 communities (143 shown, 46 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 206 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `23a2a876`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- migrations/index.ts
- shifts/actions.ts
- TasksRoom.tsx
- Gramophone.tsx
- Booth.tsx
- CoverageDesk.tsx
- ShiftRoom.tsx
- src/constants.ts
- RepeatShift.tsx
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
- track
- ShiftRoom
- members/server.ts
- HallView.tsx
- keys.ts
- react
- PricesRoom.tsx
- payload
- toFaDigits
- @playwright/test
- MyCard.tsx
- ForYou.tsx
- ItemRow.tsx
- PageLoading
- read.ts
- برنامه شیفت‌ها
- identity/access.ts
- WritingDesk.tsx
- tasks/actions.ts
- TicketBooth.tsx
- faNum
- Deck.tsx
- گزارش کارکرد ماه شمسی
- CLAUDE.md (project instructions for Claude)
- web/package.json
- journal/[slug]/page.tsx
- AttendanceMonth.tsx
- route.tsx
- payload.config.ts
- VoiceRecorder.tsx
- revalidate.ts
- next
- ShopWindow.tsx
- Blue Card guest profile (کارت آبی)
- menu/queries.ts
- TasksRoom
- preview-main.mjs
- Stats.tsx
- tags.ts
- session.ts
- [locale]/page.tsx
- TaskComposer
- Composer.tsx
- instagramFeed.ts
- SeriesDesk.tsx
- RecordFlow.tsx
- Surveys.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- llms.ts
- tehranDate
- demo-voices.ts
- راهنمای کارها و یادداشت‌ها
- seed.ts
- jalali.ts
- WaysTable.tsx
- پنل پیشنهاد چیدمان
- dependencies
- AttendanceForms.tsx
- contracts/src/index.ts
- seo-round2.test.ts
- (payload)/layout.tsx
- passes.ts
- soundsLike.ts
- devDependencies
- trayStore.ts
- ref_path
- engine/sections.ts
- compilerOptions
- راهنمای کارکنان (Staff guide)
- scripts
- qr.ts
- engine/page.tsx
- games/package.json
- SectionGate
- contracts/package.json
- realMenu.ts
- engine/server.ts
- اعلام عدم حضور و حل تعارض
- مدیریت تکرار از نوار یک شیفت تکرارشونده
- ورود و خروج با کد صندوق و مکان معتبر
- og
- طرح پروفایل مهمان‌ها («کارت آبی»)
- CalendarBarActions
- scripts
- instagram.ts
- Posts.ts
- voice.spec.ts
- deadline.ts
- ref_vitest
- Hall.ts
- persian.ts
- SurveyDesk.tsx
- boot.ts
- persianText.ts
- Dooz.ts
- compilerOptions
- import-music.ts
- 20261031_015100_v26_cup_layers.ts
- Users.ts
- MonthlyRanking.tsx
- footerPages.ts
- browser.sh
- room.spec.ts
- read.mjs
- update.sh
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- proxy.ts
- kit.tsx
- next.config.ts
- InstagramShelf.tsx
- سرور آنلاین سایت (در حال ساخت)
- ref_node_crypto
- Insights.tsx
- CashierDisplay.tsx
- Three-stamp login sheet (phone, code, name/face)
- SurveyResults.tsx
- tasks/run.sh
- mobile.spec.ts
- shifts/run.sh
- موتورخانه: پنل خصوصی توسعه‌دهنده
- tokens/package.json
- phone.cjs
- tokens/src/index.ts
- counter-music.spec.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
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

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 184 edges
2. `toFaDigits()` - 180 edges
3. `next` - 148 edges
4. `react` - 133 edges
5. `actor()` - 104 edges
6. `faNum()` - 82 edges
7. `say()` - 79 edges
8. `ShiftRoom()` - 72 edges
9. `tehranDate()` - 66 edges
10. `@payloadcms/db-postgres` - 62 edges

## Surprising Connections (you probably didn't know these)
- `نمایش سهم قبل و بعد از نیمه‌شب در روزهای مربوط` --conceptually_related_to--> `coveragePlan()`  [INFERRED]
  docs/attendance-fa.md → apps/web/src/modules/shifts/coverage.ts
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `کلیدهای وضعیت درخواست و محدوده همکارها بالای فهرست` --conceptually_related_to--> `RequestsDesk()`  [INFERRED]
  docs/design-language.md → apps/web/src/modules/counter/rooms/shifts/RequestsDesk.tsx
- `بازبینی دوباره پیشنهاد پس از تغییر نتیجه` --conceptually_related_to--> `acceptPlan()`  [INFERRED]
  docs/attendance-fa.md → apps/web/src/modules/shifts/planWrites.ts
- `مقایسه دوباره چیدمان و پوشش قبل از ثبت تراکنشی` --conceptually_related_to--> `acceptPlan()`  [INFERRED]
  docs/attendance-fa.md → apps/web/src/modules/shifts/planWrites.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **مسیر گزارش فردی، صف بررسی و رسید تصمیم در کارکرد روز** — docs_attendance_fa_jalali_month_report, docs_attendance_fa_scoped_attendance_queue, docs_attendance_fa_review_adjustment, docs_attendance_fa_reviewed_receipt_day_link [EXTRACTED 1.00]
- **بررسی تداخل باقی‌مانده، بازگشت به فهرست و ثبت نتیجه رد کل درخواست** — docs_attendance_fa_absence_requests_status_queues, docs_attendance_fa_outstanding_shift_segment_overlap, docs_attendance_fa_inline_conflicting_shift_review, docs_attendance_fa_whole_absence_request_decline, docs_attendance_fa_absence_rejection_decision_record [EXTRACTED 1.00]
- **گزارش سهم نوبت شبانه با مرز نیمه‌شب تهران** — docs_attendance_fa_approved_hours, docs_attendance_fa_overnight_split, docs_attendance_fa_overnight_receipt_day_share, docs_attendance_fa_exact_midnight_checkout_attribution [EXTRACTED 1.00]
- **پیش‌نمایش پوشش، بررسی تغییرها و تأیید دوباره برنامه** — docs_attendance_fa_role_time_coverage_counts, docs_attendance_fa_role_band_registered_unavailability, docs_attendance_fa_coverage_review_before_atomic_recording, docs_attendance_fa_coverage_reconfirmation_after_changes [EXTRACTED 1.00]
- **وضعیت صف، انتخاب محدوده، بازگشت و رسید پس از ثبت تصمیم** — docs_design_language_scoped_report_to_attendance_queue, docs_design_language_attendance_queue_scope_control, docs_design_language_attendance_queue_return_navigation, docs_design_language_review_confirmation_receipt_link [EXTRACTED 1.00]
- **ویرایش دقیقه‌ای، بازبینی تغییر و تأیید در تقویم افقی روز** — docs_design_language_daily_horizontal_shift_calendar, docs_design_language_shift_bar_keyboard_preview, docs_staff_guide_fa_shift_bar_keyboard_edge_adjustment, docs_staff_guide_fa_shift_bar_keyboard_review_confirmation [EXTRACTED 1.00]

## Communities (189 total, 46 thin omitted)

### Community 1 - "shifts/actions.ts"
Cohesion: 0.05
Nodes (101): down(), up(), down(), up(), acceptCoverageAction(), change(), coverageNeedAction(), deleteAbsenceAction() (+93 more)

### Community 2 - "TasksRoom.tsx"
Cohesion: 0.11
Nodes (40): BoardFilters, BoardSort, BoardStatusFilter, boardStatusOf(), BoardTypeFilter, buildMonthlyRanking(), DEFAULT_TASK_POINTS, duplicateNameLabels() (+32 more)

### Community 3 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 4 - "Booth.tsx"
Cohesion: 0.09
Nodes (36): dynamic, metadata, VoicesRoom(), matchScore(), decideVoiceAction(), STATUSES, voiceDetailsAction(), voicePhotoShownAction() (+28 more)

### Community 5 - "CoverageDesk.tsx"
Cohesion: 0.22
Nodes (12): readCoverageAction(), CoverageDesk(), cancelNeed(), change(), clearNeed(), fillNeed(), load(), showNeed() (+4 more)

### Community 6 - "ShiftRoom.tsx"
Cohesion: 0.09
Nodes (42): icons, Props, calendarDay(), add(), CalendarEntry, calendarGroups(), CalendarAdjustment, CalendarRow() (+34 more)

### Community 7 - "src/constants.ts"
Cohesion: 0.07
Nodes (46): FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer() (+38 more)

### Community 8 - "RepeatShift.tsx"
Cohesion: 0.10
Nodes (30): AbsenceEditor(), changeStartDay(), mode(), pick(), Props, previewSeriesAction(), readAbsenceRequestsAction(), saveSeriesAction() (+22 more)

### Community 9 - "MenuDesk.tsx"
Cohesion: 0.04
Nodes (78): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), Desk, DeskCategory, DeskItem, DeskShelf (+70 more)

### Community 10 - "security.ts"
Cohesion: 0.09
Nodes (55): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), dynamic (+47 more)

### Community 11 - "getPayloadClient"
Cohesion: 0.11
Nodes (50): getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+42 more)

### Community 12 - "MenuExperience.tsx"
Cohesion: 0.05
Nodes (62): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, Answer (+54 more)

### Community 13 - "requireStaff"
Cohesion: 0.05
Nodes (79): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+71 more)

### Community 14 - "[locale]/layout.tsx"
Cohesion: 0.06
Nodes (48): CounterLayout(), metadata, viewport, dynamic, GET(), displayFa, displayLatin, fontVariables (+40 more)

### Community 15 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (43): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction(), TONES (+35 more)

### Community 16 - "PhoneCorner.tsx"
Cohesion: 0.07
Nodes (60): formatDayMonth(), formatDuration(), Browse(), Finding, RowFace(), START, Cassette(), BODY (+52 more)

### Community 17 - "TableRoom.tsx"
Cohesion: 0.09
Nodes (39): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), Table, TablesBoard (+31 more)

### Community 18 - "SignboardRoom.tsx"
Cohesion: 0.09
Nodes (42): dynamic, metadata, SettingsRoom(), saveSignboardAction(), getSignboard(), Signboard, faShort(), openState (+34 more)

### Community 19 - "track"
Cohesion: 0.10
Nodes (25): metadata, NotFound(), defaultLocale, useSitePath(), AnalyticsTracker(), flush(), flushTrack(), getSource() (+17 more)

### Community 20 - "ShiftRoom"
Cohesion: 0.14
Nodes (32): createTeamShiftsAction(), readRequestReviewAction(), refreshSchedule(), restoreShiftAction(), undoSeriesChangeAction(), undoTeamShiftsAction(), shiftConflicts(), ShiftRoom() (+24 more)

### Community 21 - "members/server.ts"
Cohesion: 0.09
Nodes (35): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+27 more)

### Community 22 - "HallView.tsx"
Cohesion: 0.10
Nodes (29): Invite, centre(), DoozState, DoozTable(), Player, Tag(), GuestPass, GameGlyph() (+21 more)

### Community 23 - "keys.ts"
Cohesion: 0.06
Nodes (72): [path = '/', name = 'page'], dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), badgesAction() (+64 more)

### Community 24 - "react"
Cohesion: 0.12
Nodes (20): changePasswordAction(), LoginResult, PasswordResult, setNameAction(), Eye(), JsFlag(), NameEditor(), PenIcon() (+12 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (34): PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices, roundTo() (+26 more)

### Community 26 - "payload"
Cohesion: 0.17
Nodes (19): holds(), canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule(), scheduleRead(), scheduleRequest(), shiftContext (+11 more)

### Community 27 - "toFaDigits"
Cohesion: 0.07
Nodes (45): toFaDigits(), Bean(), Cube(), CupDiagram(), ING, Steam(), TasteMeter(), useDragRail() (+37 more)

### Community 28 - "@playwright/test"
Cohesion: 0.09
Nodes (12): pages, OWNED, codes, tag, adminApi(), BASE, isOn(), KEEPER (+4 more)

### Community 29 - "MyCard.tsx"
Cohesion: 0.10
Nodes (25): dynamic, metadata, announceCard(), CardFace(), ERRORS, MyCard(), Profile(), pick() (+17 more)

### Community 30 - "ForYou.tsx"
Cohesion: 0.17
Nodes (29): FocusRequest, ForYou(), change(), TaskGroup(), TaskRow(), useDeadlineClock(), ConfirmedMark, currentDeadline() (+21 more)

### Community 31 - "ItemRow.tsx"
Cohesion: 0.12
Nodes (37): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+29 more)

### Community 32 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 33 - "read.ts"
Cohesion: 0.09
Nodes (54): dynamic, metadata, ShiftPage(), down(), up(), readAttendanceMonthAction(), readAttendanceQueueAction(), readCashierCodeAction() (+46 more)

### Community 34 - "برنامه شیفت‌ها"
Cohesion: 0.05
Nodes (45): اعلام عدم حضور برای یک یا چند روز کامل با تاریخ پایان فراگیر, خلاصه تاریخ و دلیل و دکمه ثابت ثبت عدم حضور, کارت جزئیات کنار نوار شیفت, تاریخ‌گزین کوچک روز آغاز و پایان, تقویم افقی یک‌روزه شیفت‌ها با یک ردیف برای هر همکار, ویرایش همین شیفت در کارت جزئیات نوار شیفت, فرم مستقل عدم حضور با حالت ساعتی و تمام‌روز, پیش‌نویس شیفت از لمس یا کشیدن روی زمان خالی (+37 more)

### Community 35 - "identity/access.ts"
Cohesion: 0.11
Nodes (21): guardFields(), allow(), allowField(), holdsWorking(), isStaff(), nobody(), publishedOrStaff(), staffField() (+13 more)

### Community 36 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (34): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+26 more)

### Community 37 - "tasks/actions.ts"
Cohesion: 0.12
Nodes (26): Sheet(), activeRecipients(), CreatedNote, createNoteAction(), editNoteTextAction(), fresh(), getTaskScheduleAction(), NoteInput (+18 more)

### Community 38 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 39 - "faNum"
Cohesion: 0.13
Nodes (21): faNum(), sendButtonLabel(), Board, BoardItem, AnnounceSheet(), Entry, Group, IDEAS (+13 more)

### Community 40 - "Deck.tsx"
Cohesion: 0.14
Nodes (24): Back(), Details, EraseButton(), Tab, TABS, TapeCard(), Deck(), take() (+16 more)

### Community 41 - "گزارش کارکرد ماه شمسی"
Cohesion: 0.08
Nodes (31): کارکرد از نوبت‌های بسته و تأییدشده, نیازمند بررسی برای نوبت منتظر تأیید یا خروج فراموش‌شده, بازگشت از صف حضور با حفظ همکار و روز پایان گزارش, انتخاب میان همه نوبت‌های مجاز و نوبت‌های همکار در بازه گزارش, جمع روزانه کسری و اضافه‌کاری در گزارش ماه شمسی, ورود ساعت و دقیقه موظفی با ارقام فارسی، عربی و لاتین, احتساب خروج ساعت ۰۰:۰۰ در روز قبل, ساعت موظفی روزانه (+23 more)

### Community 42 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.07
Nodes (35): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), CLAUDE.md (project instructions for Claude), Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra) (+27 more)

### Community 43 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 44 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (28): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), MediaLike, formatDate() (+20 more)

### Community 45 - "AttendanceMonth.tsx"
Cohesion: 0.08
Nodes (52): AttendanceDays(), Day, DayFilter, dayFilters, deviation(), matches(), Editor, AttendanceMonth() (+44 more)

### Community 46 - "route.tsx"
Cohesion: 0.17
Nodes (19): asset(), Card, cardFor(), drawable(), GET(), Words(), manifest(), generateMetadata() (+11 more)

### Community 47 - "payload.config.ts"
Cohesion: 0.07
Nodes (30): AnalyticsEvents, closed, EngineLog, EngineRoom, MEDIA_KEYS, notifyVoiceTask, purgeAnalyticsTask, Media (+22 more)

### Community 48 - "VoiceRecorder.tsx"
Cohesion: 0.20
Nodes (17): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+9 more)

### Community 49 - "revalidate.ts"
Cohesion: 0.10
Nodes (28): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+20 more)

### Community 50 - "next"
Cohesion: 0.09
Nodes (43): robots(), AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN() (+35 more)

### Community 51 - "ShopWindow.tsx"
Cohesion: 0.16
Nodes (19): Pick, Shelf, Window, glide(), PageMap(), Part, sectionLabel(), Status (+11 more)

### Community 52 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 53 - "menu/queries.ts"
Cohesion: 0.07
Nodes (39): NEW, ChoiceGroupVM, MenuCategories, Menu, DietTag, Emblem, EMBLEMS, HOUR_RE (+31 more)

### Community 54 - "TasksRoom"
Cohesion: 0.11
Nodes (19): currentJalaliMonthLabel(), noteKindLabel(), closeMenu(), SearchIcon(), ShiftIcon(), TasksRoom(), changeActive(), clearBoardFilters() (+11 more)

### Community 55 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 56 - "Stats.tsx"
Cohesion: 0.08
Nodes (52): dynamic, metadata, ReportsRoom(), DEVICES, Drizzle, getStats(), HOSTS, ItemRow (+44 more)

### Community 57 - "tags.ts"
Cohesion: 0.12
Nodes (29): fromFile(), empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4() (+21 more)

### Community 58 - "session.ts"
Cohesion: 0.15
Nodes (24): asMedia(), ORIGIN, relativeUrl(), Sheet, DeskImage, toDeskImage(), CrateRecord, getCrate() (+16 more)

### Community 59 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (20): HomePage(), revalidate, EMBLEM_ART, HarborHero(), HERO_ART, HomeFlow(), SpotlightWall(), Daypart (+12 more)

### Community 60 - "TaskComposer"
Cohesion: 0.16
Nodes (14): Mark(), clampPoints(), toggleAudienceRecipient(), TaskComposer(), audienceSummaryLabel(), clearAudience(), reset(), send() (+6 more)

### Community 61 - "Composer.tsx"
Cohesion: 0.10
Nodes (30): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove(), save() (+22 more)

### Community 62 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 63 - "SeriesDesk.tsx"
Cohesion: 0.18
Nodes (11): applySeriesChangeAction(), previewSeriesChangeAction(), ClockField(), parseClock(), intervals(), issues, Props, SeriesDesk() (+3 more)

### Community 64 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (29): metadata, RecordPage(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+21 more)

### Community 65 - "Surveys.ts"
Cohesion: 0.16
Nodes (11): formatSlug(), slugField(), Authors, group, JournalCategories, Tags, common, options (+3 more)

### Community 66 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.08
Nodes (37): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), «منوی آبی» menu (coasters, tray, flavour map, die), Shared tray and card-dressed order slip, فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections (+29 more)

### Community 67 - "llms.ts"
Cohesion: 0.12
Nodes (27): GET(), revalidate, GET(), revalidate, generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate (+19 more)

### Community 68 - "tehranDate"
Cohesion: 0.12
Nodes (22): dynamic, metadata, TasksPage(), tehranDate(), down(), up(), down(), up() (+14 more)

### Community 69 - "demo-voices.ts"
Cohesion: 0.18
Nodes (9): Item, MEALS, Demo, DEMOS, dirname, hum(), ref(), run() (+1 more)

### Community 70 - "راهنمای کارها و یادداشت‌ها"
Cohesion: 0.07
Nodes (24): مهلت یک‌باره یا روزانه، نزدیک‌ترین مهلت و دیرکرد, پیگیری کارها، وضعیت گیرندگان و گزارش روز, کار فردی، داوطلبانه و یادداشت, انتخاب روز و بازه کاری از تقویم شیفت‌ها, گیرندگان ثابت بر اساس فرد، نقش و برنامه واقعی شیفت‌ها, اصلاح متن و بازیابی کار بایگانی‌شده, راهنمای کارها و یادداشت‌ها, نوبت روزانه تهران و امتیاز کار (+16 more)

### Community 71 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), run() (+5 more)

### Community 72 - "jalali.ts"
Cohesion: 0.09
Nodes (54): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+46 more)

### Community 73 - "WaysTable.tsx"
Cohesion: 0.06
Nodes (44): tehranDayLine(), clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant() (+36 more)

### Community 74 - "پنل پیشنهاد چیدمان"
Cohesion: 0.09
Nodes (21): محاسبه پوشش امروز از ساعت نشان‌داده‌شده, بازبینی هم‌زمانی و ثبت تراکنشی پیشنهادهای پذیرفته‌شده, تعداد لازم، در برنامه، پیشنهادی و کمبود باقی‌مانده هر بازه, پیشنهاد و کمبود نیروی روز باز, ویرایش نیاز ثبت‌شده در «نیروی لازم», پیشنهاد چیدمان, نام همکارهای دارای عدم حضور زیر بازه مرتبط, تعداد لازم، در برنامه، پیشنهادی و وضعیت باقی‌مانده در یک ردیف (+13 more)

### Community 75 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 76 - "AttendanceForms.tsx"
Cohesion: 0.18
Nodes (21): toLatinDigits(), readClockAction(), respond(), reviewAttendanceAction(), saveAttendanceFenceAction(), saveDutyPlanAction(), stampAttendanceAction(), AttendanceClock() (+13 more)

### Community 77 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (18): deviceOf(), dynamic, POST(), attribute(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput (+10 more)

### Community 78 - "seo-round2.test.ts"
Cohesion: 0.13
Nodes (18): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+10 more)

### Community 79 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 80 - "passes.ts"
Cohesion: 0.06
Nodes (43): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+35 more)

### Community 81 - "soundsLike.ts"
Cohesion: 0.22
Nodes (11): FA, faWord(), haystack, latinWord(), skeletons(), almond, capp, chai (+3 more)

### Community 82 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 83 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 84 - "ref_path"
Cohesion: 0.08
Nodes (16): DRAWN, brand, fs, out, path, sharp, waves, args (+8 more)

### Community 85 - "engine/sections.ts"
Cohesion: 0.12
Nodes (27): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+19 more)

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
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 90 - "engine/page.tsx"
Cohesion: 0.18
Nodes (13): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+5 more)

### Community 91 - "games/package.json"
Cohesion: 0.06
Nodes (35): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+27 more)

### Community 92 - "SectionGate"
Cohesion: 0.18
Nodes (11): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+3 more)

### Community 93 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 94 - "realMenu.ts"
Cohesion: 0.29
Nodes (6): main(), up(), SYRUP, importRealMenu(), Row, ShelfDoc

### Community 95 - "engine/server.ts"
Cohesion: 0.24
Nodes (17): currentSessionId(), device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER() (+9 more)

### Community 96 - "اعلام عدم حضور و حل تعارض"
Cohesion: 0.09
Nodes (25): فهرست تداخل پاره‌های فعال و باز کردن فرم بررسی کنار تقویم, تاریخ، تصمیم‌گیرنده و دلیل در صف ردشده‌ها, چهار صف درخواست عدم حضور, اعلام عدم حضور برای بازه ساعتی, انتخاب همه همکاران یا درخواست‌های من, ویرایش یا حذف عدم حضور آینده خود, اعلام عدم حضور و حل تعارض, رد کل درخواست عدم حضور همراه ثبت شیفت و دلیل مدیر (+17 more)

### Community 97 - "مدیریت تکرار از نوار یک شیفت تکرارشونده"
Cohesion: 0.15
Nodes (17): تکرار روزهای انتخابی در هفته‌های یکی‌درمیان, ثبت گروهی تاریخ‌های تیک‌خورده پس از بررسی دوباره هم‌زمانی, ویرایش هر نوبت تکراری مانند شیفت عادی, برگرداندن کل ثبت گروهی شیفت‌های تکراری, پیش‌نمایش روزهای قابل ثبت و دارای تداخل, الگوی روزانه یا هفتگی، روزهای هفته و تاریخ پایان تکرار, محدوده نوبت‌های آینده از روز نوار برای همین همکار یا همه همکارهای برنامه, حفظ نوبت‌های شروع‌شده و جداگانه ویرایش‌شده در مدیریت تکرار (+9 more)

### Community 98 - "ورود و خروج با کد صندوق و مکان معتبر"
Cohesion: 0.20
Nodes (10): ذخیره نشدن مختصات گوشی و کد صندوق در رسید حضور, کد شش‌رقمی حضور صندوق, چرخش یک‌دقیقه‌ای کد شش‌رقمی صندوق, شمارش اعتبار باقی‌مانده کد صندوق بر اساس زمان سرور, انتظار چندثانیه‌ای برای کد تازه نزدیک پایان اعتبار, ورود و خروج با کد صندوق و مکان معتبر, تنظیم محدوده کافه, دفتر شیفت و حضور کافه (+2 more)

### Community 99 - "og"
Cohesion: 0.14
Nodes (16): generateMetadata(), metadata, metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate (+8 more)

### Community 100 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 101 - "CalendarBarActions"
Cohesion: 0.38
Nodes (5): CalendarBarActions(), action(), dismiss(), outside(), Icon()

### Community 102 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 103 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 104 - "Posts.ts"
Cohesion: 0.17
Nodes (12): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+4 more)

### Community 105 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 106 - "deadline.ts"
Cohesion: 0.26
Nodes (14): deadlineDay, DeadlineValidation, Occurrence, oneOffCutoff(), optionalField(), parseTaskDeadline(), Repeat, taskDeadlineCutoff() (+6 more)

### Community 107 - "ref_vitest"
Cohesion: 0.18
Nodes (6): requireTestCluster(), port, fakeReq(), revalidateSite, runAfterChange(), vite-tsconfig-paths

### Community 108 - "Hall.ts"
Cohesion: 0.10
Nodes (18): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, token() (+10 more)

### Community 109 - "persian.ts"
Cohesion: 0.14
Nodes (13): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), weekday, slugify() (+5 more)

### Community 110 - "SurveyDesk.tsx"
Cohesion: 0.23
Nodes (12): avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf(), pct() (+4 more)

### Community 111 - "boot.ts"
Cohesion: 0.36
Nodes (8): bootEngine(), forcedOff(), storedModes(), withCeiling(), Section, loadEngine(), readStoredModes(), writeMode()

### Community 112 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 113 - "Dooz.ts"
Cohesion: 0.17
Nodes (10): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+2 more)

### Community 114 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 115 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 116 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 117 - "Users.ts"
Cohesion: 0.16
Nodes (13): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+5 more)

### Community 118 - "MonthlyRanking.tsx"
Cohesion: 0.47
Nodes (4): ChevronIcon(), MonthlyRanking(), TrophyIcon(), RankedPerson

### Community 119 - "footerPages.ts"
Cohesion: 0.53
Nodes (4): FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized()

### Community 120 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 121 - "room.spec.ts"
Cohesion: 0.20
Nodes (8): assign(), barDetails(), chooseRange(), copy(), editBar(), moreTools(), setTime(), timeOnRow()

### Community 122 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 123 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 124 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.33
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 125 - "proxy.ts"
Cohesion: 0.21
Nodes (14): sectionOfPath(), ensureEngine(), guestMode(), guestModeNow(), snapshot, config, EDGE_HEADERS, isEngineOwner() (+6 more)

### Community 126 - "kit.tsx"
Cohesion: 0.36
Nodes (6): ExitIcon(), Leave(), LogoutKey(), Toast, useDialog(), react-dom

### Community 127 - "next.config.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 128 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 129 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 130 - "ref_node_crypto"
Cohesion: 0.33
Nodes (3): qrcode, bytes, require

### Community 131 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 132 - "CashierDisplay.tsx"
Cohesion: 0.20
Nodes (14): KeyGlyph(), carryCalendarContext(), ShiftView, shiftWorkspaceHref(), CashierDisplay(), resetAfterHiding(), restoreFromCache(), show() (+6 more)

### Community 133 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 137 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 138 - "tasks/run.sh"
Cohesion: 0.20
Nodes (8): ABI_TASK_QA_CONTAINER, ABI_TASK_QA_DIR, ABI_TASK_QA_PASSWORD, NEXT_TELEMETRY_DISABLED, PAYLOAD_SECRET, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 141 - "shifts/run.sh"
Cohesion: 0.25
Nodes (7): ABI_SHIFT_TEST_CONTAINER, DATABASE_URL, PAYLOAD_SECRET, POSTGRES_PASSWORD, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 142 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.25
Nodes (7): امنیت، به زبان ساده, برنامه شیفت‌ها, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

### Community 143 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 144 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 146 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 148 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 153 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 159 - "مقایسه حضور تأییدشده با بازه‌های شیفت"
Cohesion: 0.67
Nodes (3): گزارش اختلاف شیفت شبانه زیر تاریخ شروع شیفت, مقایسه حضور تأییدشده با بازه‌های شیفت, انتساب ورود و خروج پیوسته به اولین و آخرین پاره شیفت

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **132 isolated node(s):** `گزارش اختلاف شیفت شبانه زیر تاریخ شروع شیفت`, `انتساب ورود و خروج پیوسته به اولین و آخرین پاره شیفت`, `Neutral whale placeholder behind transparent menu illustrations`, `حساب من، خروج هر دستگاه و دسترسی‌های همکار`, `نصب پیشخوان به صورت اپ جدا از سایت` (+127 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1322 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **46 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `InstagramShelf.tsx`, `shifts/actions.ts`, `TasksRoom.tsx`, `Gramophone.tsx`, `Booth.tsx`, `CoverageDesk.tsx`, `ShiftRoom.tsx`, `CashierDisplay.tsx`, `src/constants.ts`, `MenuDesk.tsx`, `security.ts`, `getPayloadClient`, `MenuExperience.tsx`, `requireStaff`, `[locale]/layout.tsx`, `MusicRoom.tsx`, `PhoneCorner.tsx`, `TableRoom.tsx`, `SignboardRoom.tsx`, `track`, `members/server.ts`, `keys.ts`, `react`, `serverErrors.ts`, `toFaDigits`, `MyCard.tsx`, `ForYou.tsx`, `ItemRow.tsx`, `read.ts`, `WritingDesk.tsx`, `tasks/actions.ts`, `TicketBooth.tsx`, `web/package.json`, `journal/[slug]/page.tsx`, `AttendanceMonth.tsx`, `route.tsx`, `VoiceRecorder.tsx`, `revalidate.ts`, `ShopWindow.tsx`, `Stats.tsx`, `session.ts`, `[locale]/page.tsx`, `RecordFlow.tsx`, `llms.ts`, `tehranDate`, `WaysTable.tsx`, `AttendanceForms.tsx`, `(payload)/layout.tsx`, `passes.ts`, `engine/sections.ts`, `engine/page.tsx`, `SectionGate`, `engine/server.ts`, `og`, `SurveyDesk.tsx`, `footerPages.ts`, `proxy.ts`, `next.config.ts`?**
  _High betweenness centrality (0.187) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `گزارش اختلاف شیفت شبانه زیر تاریخ شروع شیفت`, `انتساب ورود و خروج پیوسته به اولین و آخرین پاره شیفت`, `Neutral whale placeholder behind transparent menu illustrations` to the rest of the system?**
  _132 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `migrations/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `TasksRoom.tsx`, `Insights.tsx`, `CashierDisplay.tsx`, `CoverageDesk.tsx`, `ShiftRoom.tsx`, `Booth.tsx`, `RepeatShift.tsx`, `MenuDesk.tsx`, `Gramophone.tsx`, `SurveyResults.tsx`, `MenuExperience.tsx`, `requireStaff`, `[locale]/layout.tsx`, `MusicRoom.tsx`, `src/constants.ts`, `TableRoom.tsx`, `SignboardRoom.tsx`, `track`, `PhoneCorner.tsx`, `HallView.tsx`, `keys.ts`, `PricesRoom.tsx`, `toFaDigits`, `MyCard.tsx`, `ForYou.tsx`, `ItemRow.tsx`, `PageLoading`, `WritingDesk.tsx`, `tasks/actions.ts`, `TicketBooth.tsx`, `faNum`, `Deck.tsx`, `web/package.json`, `journal/[slug]/page.tsx`, `AttendanceMonth.tsx`, `VoiceRecorder.tsx`, `ShopWindow.tsx`, `menu/queries.ts`, `Stats.tsx`, `session.ts`, `[locale]/page.tsx`, `Composer.tsx`, `SeriesDesk.tsx`, `RecordFlow.tsx`, `llms.ts`, `jalali.ts`, `WaysTable.tsx`, `AttendanceForms.tsx`, `seo-round2.test.ts`, `(payload)/layout.tsx`, `passes.ts`, `trayStore.ts`, `engine/sections.ts`, `engine/page.tsx`, `SurveyDesk.tsx`, `MonthlyRanking.tsx`, `kit.tsx`?**
  _High betweenness centrality (0.133) - this node is a cross-community bridge._
- **Should `shifts/actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.051700208188757805 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._