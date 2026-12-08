# Graph Report - Abi Cafe  (2026-12-08)

## Corpus Check
- Incremental update — 2 code files and two documentation sections re-extracted

## Summary
- 4681 nodes · 13869 edges · 185 communities (166 shown, 19 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 256 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0ce0dcc2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- @payloadcms/db-postgres
- read.ts
- ShiftRoom.tsx
- getPayloadClient
- [locale]/layout.tsx
- MenuExperience.tsx
- next
- react
- MusicRoom.tsx
- CLAUDE.md (project instructions for Claude)
- Gramophone.tsx
- SignboardRoom.tsx
- Tapes.tsx
- games.ts
- MenuDesk.tsx
- Booth.tsx
- PricesRoom.tsx
- TasksRoom.tsx
- گزارش فردی کارکرد ماه
- src/constants.ts
- TableRoom.tsx
- series.ts
- journal/[slug]/page.tsx
- راهنمای کارکنان (Staff guide)
- requireStaff
- WritingDesk.tsx
- timelineLogic.ts
- security.ts
- session.ts
- AttendanceMonth.tsx
- passes.ts
- TicketBooth.tsx
- members/server.ts
- ItemSheet.tsx
- keys.ts
- ForYou.tsx
- PageLoading
- payload
- holds
- ItemRow.tsx
- AttendanceForms.tsx
- menu/queries.ts
- counter/me/page.tsx
- SurveyRunner.tsx
- payload.config.ts
- [locale]/menu/page.tsx
- jalali.ts
- tasks/actions.ts
- revalidate.ts
- toFaDigits
- ref_path
- planWrites.ts
- contracts/src/index.ts
- kit.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- برنامه شیفت‌ها
- [locale]/page.tsx
- tags.ts
- PhoneCorner.tsx
- preview-main.mjs
- Shell.tsx
- ShopWindow.tsx
- views.tsx
- ShiftRoom
- web/package.json
- instagramFeed.ts
- MyCard.tsx
- Composer.tsx
- مدیریت تکرار از نوار یک شیفت تکرارشونده
- پنل پیشنهاد چیدمان
- کارت جزئیات کنار نوار شیفت
- counter/page.tsx
- engine/sections.ts
- menu/[slug]/page.tsx
- Stats.tsx
- راهنمای کارها و یادداشت‌ها
- counter/actions.ts
- WaysTable.tsx
- seed.ts
- Posts.ts
- season.ts
- dependencies
- EngineRoom.tsx
- engine/server.ts
- ورود و خروج
- jsonld.tsx
- (payload)/layout.tsx
- @playwright/test
- site.ts
- tehranDate
- compilerOptions
- پیوند رسید بررسی‌شده کنار پیام ثبت در گزارش یا صف
- scripts
- engine/page.tsx
- persian.ts
- trayStore.ts
- SiteFooter.tsx
- درخواست‌های جاری و آینده، تداخل‌ها، ردشده‌ها و روزهای گذشته تیم
- reports/data.ts
- games/package.json
- instagram.ts
- shifts/access.ts
- contracts/package.json
- faNum
- track
- skins.ts
- surveys/data.ts
- voices/data.ts
- room.spec.ts
- KeyBoard.tsx
- scripts
- TasksRoom
- proxy.ts
- Voices.ts
- SailNav.tsx
- deadline.ts
- ref_vitest
- باز کردن پاره واقعی هم‌زمان در فرم همان صفحه
- Hall
- tehran.ts
- RepeatShift.tsx
- TaskComposer
- engine.spec.ts
- Dooz.ts
- compilerOptions
- qr.ts
- inkCenter.ts
- browser.sh
- read.mjs
- update.sh
- soundsLike.ts
- MeTaskScore.tsx
- SeasonFeature.tsx
- اعلام عدم حضور و حل تعارض
- next.config.ts
- [locale]/games/page.tsx
- getStaff
- InstagramShelf.tsx
- سرور آنلاین سایت (در حال ساخت)
- نمایش نوبت‌های انتخاب‌شده هم‌زمان با شیفت در صف بررسی مدیر
- devDependencies
- shifts/page.tsx
- Insights.tsx
- CashierDisplay.tsx
- Cassette
- reports/page.tsx
- DayBook
- SurveyResults.tsx
- tasks/run.sh
- mobile.spec.ts
- Dooz
- CardStamp.tsx
- shifts/run.sh
- موتورخانه: پنل خصوصی توسعه‌دهنده
- tokens/package.json
- Hall.ts
- demo-voices.ts
- import-music.ts
- voice.spec.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- dependencies
- devDependencies
- persianText.ts
- SeasonLayer.tsx
- counter-music.spec.ts
- games.spec.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- scripts
- ping/route.ts
- qrcode
- AbsenceSeriesDesk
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
1. `getPayloadClient` - 183 edges
2. `toFaDigits()` - 175 edges
3. `next` - 148 edges
4. `react` - 138 edges
5. `actor()` - 110 edges
6. `say()` - 85 edges
7. `faNum()` - 82 edges
8. `tehranDate()` - 65 edges
9. `@payloadcms/db-postgres` - 63 edges
10. `payload` - 63 edges

## Surprising Connections (you probably didn't know these)
- `نمایش آخرین نوبت منتظر بررسی روزهای گذشته پس از بازگشت به صفحه` --semantically_similar_to--> `clockDay()`  [INFERRED] [semantically similar]
  docs/design-language.md → apps/web/src/modules/shifts/attendance/read.ts
- `بازگشت «همه بازه‌ها» به فهرست و تمرکز روی ردیف انتخاب قبلی` --semantically_similar_to--> `CalendarBarActions()`  [INFERRED] [semantically similar]
  docs/design-language.md → apps/web/src/modules/counter/rooms/shifts/CalendarBarActions.tsx
- `توقف بازگردانی گروهی و تازه‌کردن برنامه هنگام تغییر یکی از شیفت‌ها` --semantically_similar_to--> `undoTeamShifts()`  [INFERRED] [semantically similar]
  docs/staff-guide-fa.md → apps/web/src/modules/shifts/write.ts
- `فیلتر همکارِ صاحب درخواست در تقویم مدیر` --semantically_similar_to--> `ShiftRoom()`  [INFERRED] [semantically similar]
  docs/design-language.md → apps/web/src/modules/counter/rooms/shifts/ShiftRoom.tsx
- `تمرکز صفحه‌کلید روی رسید بررسی‌شده میان رسیدهای روز` --semantically_similar_to--> `AttendanceDays()`  [INFERRED] [semantically similar]
  docs/staff-guide-fa.md → apps/web/src/modules/counter/rooms/shifts/AttendanceDays.tsx

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **مسیر گزارش فردی، صف بررسی و رسید تصمیم در کارکرد روز** — docs_attendance_fa_jalali_month_report, docs_attendance_fa_scoped_attendance_queue, docs_attendance_fa_review_adjustment, docs_attendance_fa_reviewed_receipt_day_link [EXTRACTED 1.00]
- **زمان پیش‌نمایش، آغاز انعطاف‌پذیر و بازبینی پیش از ثبت پیشنهادها** — docs_attendance_fa_coverage_today_remaining_hours, docs_attendance_fa_coverage_start_at_confirmation, docs_attendance_fa_coverage_fixed_future_start, docs_attendance_fa_coverage_expired_or_changed_review [EXTRACTED 1.00]
- **تکمیل خروج، بازبینی نوبت و حفظ منبع ثبت در رسید مدیر** — docs_attendance_fa_missed_checkout_day_choice, docs_attendance_fa_review_jalali_endpoints_and_duration, docs_attendance_fa_preserve_exact_unchanged_punch, docs_attendance_fa_manager_corrected_attendance_punch, docs_attendance_fa_original_punch_time_and_location_verdict [EXTRACTED 1.00]
- **بررسی تداخل باقی‌مانده، بازگشت به فهرست و ثبت نتیجه رد کل درخواست** — docs_attendance_fa_absence_requests_status_queues, docs_attendance_fa_outstanding_shift_segment_overlap, docs_attendance_fa_inline_conflicting_shift_review, docs_attendance_fa_whole_absence_request_decline, docs_attendance_fa_absence_rejection_decision_record [EXTRACTED 1.00]
- **گزارش سهم نوبت شبانه با مرز نیمه‌شب تهران** — docs_attendance_fa_approved_hours, docs_attendance_fa_overnight_split, docs_attendance_fa_overnight_receipt_day_share, docs_attendance_fa_exact_midnight_checkout_attribution [EXTRACTED 1.00]
- **انتخاب محدوده، کنترل هم‌زمانی، ثبت و رسید تصمیم عدم حضور** — docs_attendance_fa_default_overlap_only_absence_override, docs_attendance_fa_whole_absence_request_decline, docs_attendance_fa_atomic_override_and_shift_save, docs_attendance_fa_absence_decision_span_snapshot [EXTRACTED 1.00]
- **پیش‌نمایش پوشش، بررسی تغییرها و تأیید دوباره برنامه** — docs_attendance_fa_role_time_coverage_counts, docs_attendance_fa_role_band_registered_unavailability, docs_attendance_fa_coverage_review_before_atomic_recording, docs_attendance_fa_coverage_reconfirmation_after_changes [EXTRACTED 1.00]
- **پوشش حضور، انتساب ساعت به پاره شیفت و علامت نیاز به تطبیق** — docs_attendance_fa_split_shift_punctuality, docs_attendance_fa_outer_endpoint_requires_full_segment_across_distinct_shifts, docs_attendance_fa_ambiguous_shift_endpoint_review, docs_attendance_fa_partial_confirmed_presence_against_planned_segment [EXTRACTED 1.00]
- **وضعیت صف، انتخاب محدوده، بازگشت و رسید پس از ثبت تصمیم** — docs_design_language_scoped_report_to_attendance_queue, docs_design_language_attendance_queue_scope_control, docs_design_language_attendance_queue_return_navigation, docs_design_language_review_confirmation_receipt_link [EXTRACTED 1.00]
- **ویرایش دقیقه‌ای، بازبینی تغییر و تأیید در تقویم افقی روز** — docs_design_language_daily_horizontal_shift_calendar, docs_design_language_shift_bar_keyboard_preview, docs_staff_guide_fa_shift_bar_keyboard_edge_adjustment, docs_staff_guide_fa_shift_bar_keyboard_review_confirmation [EXTRACTED 1.00]
- **پیش‌نمایش، ثبت و تغییر تکرار عدم حضور شخصی** — docs_design_language_personal_unavailability_repeat_preserves_input, docs_design_language_absence_recurrence_preview_per_date_result, docs_staff_guide_fa_absence_series_shift_conflict_manager_review, docs_staff_guide_fa_manage_future_repeated_unavailability, docs_staff_guide_fa_preserve_absence_series_history_and_exceptions [EXTRACTED 1.00]

## Communities (185 total, 19 thin omitted)

### Community 0 - "@payloadcms/db-postgres"
Cohesion: 0.02
Nodes (11): FIX, key(), Layers, up(), down(), up(), down(), up() (+3 more)

### Community 1 - "read.ts"
Cohesion: 0.06
Nodes (82): down(), up(), readAttendanceMonthAction(), readAttendanceQueueAction(), readDutyPlansAction(), AttendanceDesk(), Params, selectedPerson() (+74 more)

### Community 2 - "ShiftRoom.tsx"
Cohesion: 0.06
Nodes (86): acceptCoverageAction(), applyAbsenceSeriesAction(), change(), coverageNeedAction(), createTeamShiftsAction(), deleteAbsenceAction(), deleteShiftAction(), previewAbsenceRepeatAction() (+78 more)

### Community 3 - "getPayloadClient"
Cohesion: 0.10
Nodes (57): generateStaticParams(), getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+49 more)

### Community 4 - "[locale]/layout.tsx"
Cohesion: 0.06
Nodes (49): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+41 more)

### Community 5 - "MenuExperience.tsx"
Cohesion: 0.06
Nodes (56): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, Answer (+48 more)

### Community 6 - "next"
Cohesion: 0.09
Nodes (42): robots(), AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN() (+34 more)

### Community 7 - "react"
Cohesion: 0.08
Nodes (38): AbsenceConflictDecision(), Conflict, Props, scopes, SpanList(), AbsenceDecisionTimes(), AbsenceEditor(), changeStartDay() (+30 more)

### Community 8 - "MusicRoom.tsx"
Cohesion: 0.07
Nodes (48): Sheet, DeskImage, toDeskImage(), addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), seconds() (+40 more)

### Community 9 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.06
Nodes (39): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), CLAUDE.md (project instructions for Claude), Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra) (+31 more)

### Community 10 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 11 - "SignboardRoom.tsx"
Cohesion: 0.09
Nodes (41): dynamic, metadata, SettingsRoom(), getSignboard(), Signboard, faShort(), openState, shiftEnd() (+33 more)

### Community 12 - "Tapes.tsx"
Cohesion: 0.09
Nodes (42): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+34 more)

### Community 13 - "games.ts"
Cohesion: 0.08
Nodes (41): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+33 more)

### Community 14 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (44): roomScrollBack(), roomScrollTo(), roomScrollY(), Option, blank(), Filters, GAPS, Has() (+36 more)

### Community 15 - "Booth.tsx"
Cohesion: 0.09
Nodes (39): useDialog(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton() (+31 more)

### Community 16 - "PricesRoom.tsx"
Cohesion: 0.08
Nodes (41): dynamic, metadata, PricesPage(), getPriceBook(), PriceBook, PriceLine, PriceLog, PriceSection (+33 more)

### Community 17 - "TasksRoom.tsx"
Cohesion: 0.11
Nodes (40): Avatar(), ChevronIcon(), MonthlyRanking(), TrophyIcon(), AudienceSelection, BoardFilters, BoardSort, BoardStatusFilter (+32 more)

### Community 18 - "گزارش فردی کارکرد ماه"
Cohesion: 0.05
Nodes (47): کارکرد از نوبت‌های بسته و تأییدشده, ذخیره نشدن مختصات گوشی و کد صندوق در رسید حضور, بازگشت از صف حضور با حفظ همکار و روز پایان گزارش, انتخاب میان همه نوبت‌های مجاز و نوبت‌های همکار در بازه گزارش, کد شش‌رقمی حضور صندوق, چرخش یک‌دقیقه‌ای کد شش‌رقمی صندوق, شمارش اعتبار باقی‌مانده کد صندوق بر اساس زمان سرور, انتظار چندثانیه‌ای برای کد تازه نزدیک پایان اعتبار (+39 more)

### Community 19 - "src/constants.ts"
Cohesion: 0.09
Nodes (37): metadata, RecordPage(), formatDuration(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES (+29 more)

### Community 20 - "TableRoom.tsx"
Cohesion: 0.09
Nodes (39): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), Drizzle, Row (+31 more)

### Community 21 - "series.ts"
Cohesion: 0.08
Nodes (41): applySeriesChangeAction(), previewSeriesChangeAction(), blockingIntervals(), intervals(), SeriesDesk(), showPreview(), submit(), SeriesPreview (+33 more)

### Community 22 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (32): ArticlePage(), authorLd(), generateMetadata(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN (+24 more)

### Community 23 - "راهنمای کارکنان (Staff guide)"
Cohesion: 0.07
Nodes (43): First-party analytics (no cookies, GPC/DNT respected, retention purge), ثبت‌های اخیر امتیاز کارهای همکار, Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter) (+35 more)

### Community 24 - "requireStaff"
Cohesion: 0.09
Nodes (36): dynamic, HomeRoom(), metadata, dynamic, MenuRoom(), metadata, dynamic, metadata (+28 more)

### Community 25 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (39): dynamic, JournalRoom(), metadata, LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block (+31 more)

### Community 26 - "timelineLogic.ts"
Cohesion: 0.11
Nodes (34): barViewport(), CalendarBarActions(), action(), dismiss(), entryDescription(), Icon(), icons, Props (+26 more)

### Community 27 - "security.ts"
Cohesion: 0.11
Nodes (35): deviceOf(), dynamic, POST(), dynamic, POST(), dynamic, POST(), dynamic (+27 more)

### Community 28 - "session.ts"
Cohesion: 0.11
Nodes (33): readCoverageAction(), spanDuration(), Staff, pausedKeys(), repeatRows(), Rejection, ShiftPeriod, readRequestReview() (+25 more)

### Community 29 - "AttendanceMonth.tsx"
Cohesion: 0.10
Nodes (35): AttendanceDays(), Day, DayFilter, dayFilters, deviation(), matches(), Editor, AttendanceMonth() (+27 more)

### Community 30 - "passes.ts"
Cohesion: 0.10
Nodes (37): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), DELETE() (+29 more)

### Community 31 - "TicketBooth.tsx"
Cohesion: 0.10
Nodes (36): dynamic, GamesRoom(), metadata, issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc (+28 more)

### Community 32 - "members/server.ts"
Cohesion: 0.08
Nodes (36): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+28 more)

### Community 33 - "ItemSheet.tsx"
Cohesion: 0.08
Nodes (35): Bean(), Cube(), CupDiagram(), ING, Steam(), TasteMeter(), useDragRail(), ArrowIcon() (+27 more)

### Community 34 - "keys.ts"
Cohesion: 0.10
Nodes (32): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, PersonVM, Door (+24 more)

### Community 35 - "ForYou.tsx"
Cohesion: 0.14
Nodes (33): FocusRequest, ForYou(), change(), TaskGroup(), TaskRow(), useDeadlineClock(), ConfirmedMark, currentDeadline() (+25 more)

### Community 36 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 37 - "payload"
Cohesion: 0.11
Nodes (24): guardFields(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf(), group (+16 more)

### Community 38 - "holds"
Cohesion: 0.08
Nodes (30): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+22 more)

### Community 39 - "ItemRow.tsx"
Cohesion: 0.16
Nodes (28): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+20 more)

### Community 40 - "AttendanceForms.tsx"
Cohesion: 0.15
Nodes (29): toLatinDigits(), readClockAction(), respond(), reviewAttendanceAction(), saveAttendanceFenceAction(), saveDutyPlanAction(), stampAttendanceAction(), AttendanceClock() (+21 more)

### Community 41 - "menu/queries.ts"
Cohesion: 0.11
Nodes (21): NEW, ChoiceGroupVM, Menu, DietTag, Emblem, HOUR_RE, Ingredient, Ink (+13 more)

### Community 42 - "counter/me/page.tsx"
Cohesion: 0.12
Nodes (24): dynamic, MePage(), metadata, LoginResult, PasswordResult, Eye(), JsFlag(), ExitIcon() (+16 more)

### Community 43 - "SurveyRunner.tsx"
Cohesion: 0.11
Nodes (27): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), Answers (+19 more)

### Community 44 - "payload.config.ts"
Cohesion: 0.07
Nodes (25): onRequestError(), AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog (+17 more)

### Community 45 - "[locale]/menu/page.tsx"
Cohesion: 0.11
Nodes (26): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+18 more)

### Community 46 - "jalali.ts"
Cohesion: 0.12
Nodes (25): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+17 more)

### Community 47 - "tasks/actions.ts"
Cohesion: 0.11
Nodes (27): down(), up(), down(), up(), activeRecipients(), CreatedNote, createNoteAction(), editNoteTextAction() (+19 more)

### Community 48 - "revalidate.ts"
Cohesion: 0.12
Nodes (25): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+17 more)

### Community 49 - "toFaDigits"
Cohesion: 0.12
Nodes (23): toFaDigits(), Dropdown(), HOURS, QUARTERS, TimePick(), usePhone(), locateCafe(), weekdays (+15 more)

### Community 50 - "ref_path"
Cohesion: 0.06
Nodes (22): DRAWN, brand, fs, out, path, sharp, waves, args (+14 more)

### Community 51 - "planWrites.ts"
Cohesion: 0.09
Nodes (22): Availability, memberAvailability(), ShiftMembers(), dayWindow(), ShiftBoard, Assignment, continues(), CoverageBand (+14 more)

### Community 52 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (23): token(), until(), wait(), dynamic, MISSES, QuestionShape, sign(), signGuestToken() (+15 more)

### Community 53 - "kit.tsx"
Cohesion: 0.10
Nodes (26): matchScore(), faMoney(), Sheet(), Toast, CategoryEditor(), Board, BoardCategory, BoardItem (+18 more)

### Community 54 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.06
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 55 - "برنامه شیفت‌ها"
Cohesion: 0.08
Nodes (29): تاریخ‌گزین کوچک روز آغاز و پایان, تقویم افقی یک‌روزه شیفت‌ها با یک ردیف برای هر همکار, پیش‌نویس شیفت از لمس یا کشیدن روی زمان خالی, محور شیفت از ۰۰:۰۰ راست تا ۲۴:۰۰ چپ و نام‌های ثابت, جمع ساعات برنامه‌ریزی‌شده روز کنار نام همکار, دفتر برنامه شیفت‌ها, حفظ روز و همکار انتخاب‌شده با جابه‌جایی بین تقویم، ورود و خروج و کارکرد ماه, جای ثابت دکمه امروز کنار تاریخ (+21 more)

### Community 56 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (20): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, getRecords(), HarborHero(), HERO_ART, HomeFlow() (+12 more)

### Community 57 - "tags.ts"
Cohesion: 0.12
Nodes (29): fromFile(), empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4() (+21 more)

### Community 58 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (28): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+20 more)

### Community 59 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 60 - "Shell.tsx"
Cohesion: 0.15
Nodes (22): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+14 more)

### Community 61 - "ShopWindow.tsx"
Cohesion: 0.14
Nodes (24): daysBetween(), getShelf(), idOf(), Pick, SeasonSheet, Shelf, thumb(), Window (+16 more)

### Community 62 - "views.tsx"
Cohesion: 0.11
Nodes (24): Desk, DeskCategory, DeskItem, DeskShelf, fresh(), newOption(), ShelvesView(), pick() (+16 more)

### Community 63 - "ShiftRoom"
Cohesion: 0.15
Nodes (27): newPart(), shiftConflicts(), ShiftRoom(), absenceRepeatSaved(), absenceSeriesChanged(), apply(), closeEditor(), closeRequests() (+19 more)

### Community 64 - "web/package.json"
Cohesion: 0.07
Nodes (25): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+17 more)

### Community 65 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 66 - "MyCard.tsx"
Cohesion: 0.11
Nodes (24): POST(), announceCard(), CardFace(), ERRORS, MyCard(), Profile(), pick(), SignIn() (+16 more)

### Community 67 - "Composer.tsx"
Cohesion: 0.13
Nodes (24): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove(), save() (+16 more)

### Community 68 - "مدیریت تکرار از نوار یک شیفت تکرارشونده"
Cohesion: 0.09
Nodes (26): تکرار روزهای انتخابی در هفته‌های یکی‌درمیان, ثبت گروهی تاریخ‌های تیک‌خورده پس از بررسی دوباره هم‌زمانی, ویرایش هر نوبت تکراری مانند شیفت عادی, برگرداندن کل ثبت گروهی شیفت‌های تکراری, پیش‌نمایش روزهای قابل ثبت و دارای تداخل, الگوی روزانه یا هفتگی، روزهای هفته و تاریخ پایان تکرار, محدوده نوبت‌های آینده از روز نوار برای همین همکار یا همه همکارهای برنامه, حفظ نوبت‌های شروع‌شده و جداگانه ویرایش‌شده در مدیریت تکرار (+18 more)

### Community 69 - "پنل پیشنهاد چیدمان"
Cohesion: 0.08
Nodes (23): ساعت آغاز ثابت سایر پیشنهادها, محاسبه پوشش امروز از ساعت نشان‌داده‌شده, تعداد لازم، در برنامه، پیشنهادی و کمبود باقی‌مانده هر بازه, پیشنهاد و کمبود نیروی روز باز, نام همکارهای دارای عدم حضور زیر بازه مرتبط, تعداد لازم، در برنامه، پیشنهادی و وضعیت باقی‌مانده در یک ردیف, پنل پیشنهاد چیدمان, فهرست شیفت‌های پیشنهادی (+15 more)

### Community 70 - "کارت جزئیات کنار نوار شیفت"
Cohesion: 0.08
Nodes (23): جداسازی ویرایش همین نوبت و مدیریت تکرار عدم حضور در منوی نوار, کارت جزئیات کنار نوار شیفت, ویرایش همین شیفت در کارت جزئیات نوار شیفت, بازگشت «همه بازه‌ها» به فهرست و تمرکز روی ردیف انتخاب قبلی, نمایش نوع و ساعت بازه‌های هم‌پوشان در کارت نوار, جزئیات و کارهای مجاز بازه انتخاب‌شده در همان کارت, مدیریت تکرار در کارت جزئیات نوار شیفت, انتخاب نوبت تکرار با تاریخ و نام همکار در پیش‌نمایش مدیریت (+15 more)

### Community 71 - "counter/page.tsx"
Cohesion: 0.11
Nodes (20): dynamic, art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata (+12 more)

### Community 72 - "engine/sections.ts"
Cohesion: 0.13
Nodes (16): manifest(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout() (+8 more)

### Community 73 - "menu/[slug]/page.tsx"
Cohesion: 0.17
Nodes (22): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, everything(), globalChange(), lastChange(), newest() (+14 more)

### Community 74 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 75 - "راهنمای کارها و یادداشت‌ها"
Cohesion: 0.07
Nodes (24): مهلت یک‌باره یا روزانه، نزدیک‌ترین مهلت و دیرکرد, پیگیری کارها، وضعیت گیرندگان و گزارش روز, کار فردی، داوطلبانه و یادداشت, انتخاب روز و بازه کاری از تقویم شیفت‌ها, گیرندگان ثابت بر اساس فرد، نقش و برنامه واقعی شیفت‌ها, اصلاح متن و بازیابی کار بایگانی‌شده, راهنمای کارها و یادداشت‌ها, نوبت روزانه تهران و امتیاز کار (+16 more)

### Community 76 - "counter/actions.ts"
Cohesion: 0.19
Nodes (24): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+16 more)

### Community 77 - "WaysTable.tsx"
Cohesion: 0.15
Nodes (20): FirstAsk(), HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS (+12 more)

### Community 78 - "seed.ts"
Cohesion: 0.14
Nodes (18): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+10 more)

### Community 79 - "Posts.ts"
Cohesion: 0.10
Nodes (19): formatSlug(), slugField(), readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock (+11 more)

### Community 80 - "season.ts"
Cohesion: 0.19
Nodes (19): JALALI_MONTHS, jalaliDayMonth(), toJalali(), fa(), LENGTHS, SeasonDraft, SeasonPicker(), SeasonsView() (+11 more)

### Community 81 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 82 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (22): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+14 more)

### Community 83 - "engine/server.ts"
Cohesion: 0.19
Nodes (20): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, Modes, Section (+12 more)

### Community 84 - "ورود و خروج"
Cohesion: 0.10
Nodes (22): نیازمند بررسی برای نوبت منتظر تأیید یا خروج فراموش‌شده, ثبت ورود تازه بعد از خروج فراموش‌شده, نمایش آخرین نوبت منتظر بررسی روزهای گذشته در «پیگیری نوبت قبلی» پس از بازگشت, پیوند «دیدن رسید قبلی» به همان رسید در روز و ماه مربوط, تأیید ثبت ورود تازه و فرستادن نوبت قبلی برای بررسی, انتقال نوبت باز بیش از ۱۶ ساعت به نیازمند بررسی, نمایش آخرین نوبت منتظر بررسی روزهای گذشته پس از بازگشت به صفحه, تأیید ثبت ساعت ورود تازه و فرستادن نوبت قبلی برای بررسی مدیر (+14 more)

### Community 85 - "jsonld.tsx"
Cohesion: 0.12
Nodes (17): GET(), revalidate, GET(), revalidate, cafeJsonLd(), CITY_NAMES, DAY_MAP, NOT_TO_CONFUSE (+9 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "@playwright/test"
Cohesion: 0.17
Nodes (5): pages, adminApi(), isOn(), settled(), @playwright/test

### Community 88 - "site.ts"
Cohesion: 0.16
Nodes (15): dynamic, GET(), dynamic, GET(), INDEXNOW_KEY, pending, pingIndexNow(), send() (+7 more)

### Community 89 - "tehranDate"
Cohesion: 0.20
Nodes (18): dynamic, metadata, TasksPage(), tehranDate(), getTaskScheduleAction(), currentJalaliMonthLabel(), completedThisMonth(), dayFor() (+10 more)

### Community 90 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 91 - "پیوند رسید بررسی‌شده کنار پیام ثبت در گزارش یا صف"
Cohesion: 0.10
Nodes (18): تفکیک برچسب ساعت اصلاح‌شده و خروج ثبت‌شده توسط مدیر, اصلاح یا ابطال نوبت با سابقه تصمیم, دیدن رسید در کارکرد روز پس از تأیید، اصلاح یا ابطال, باز کردن تاریخ تازه اگر زمان اصلاح‌شده خارج بازه گزارش باشد, ساعت درشت و یکپارچه در سطر اول و تاریخ شمسی همان ثبت زیر ساعت, پیام تأیید ساده برای تنظیم ساعت کاری و محدوده کافه, چیدمان یکسان ساعت، تاریخ و نتیجه ثبت در رسید و «ثبت اولیه», تاریخ مستقل ستون ورود و خروج در رسید نوبت شبانه (+10 more)

### Community 92 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 93 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 94 - "persian.ts"
Cohesion: 0.13
Nodes (12): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), weekday, slugify() (+4 more)

### Community 95 - "trayStore.ts"
Cohesion: 0.20
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 96 - "SiteFooter.tsx"
Cohesion: 0.19
Nodes (15): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+7 more)

### Community 97 - "درخواست‌های جاری و آینده، تداخل‌ها، ردشده‌ها و روزهای گذشته تیم"
Cohesion: 0.12
Nodes (15): رسید بازه اصلی، بازه‌های ردشده و بازه‌های باقی‌مانده در زمان تصمیم, تاریخ، تصمیم‌گیرنده و دلیل در رسید ردشده‌ها, ثبت تراکنشی شیفت و تصمیم درباره محدوده عدم حضور, اثر رد کامل وقتی پاره‌های شیفت تمام درخواست را می‌پوشانند, انتخاب صریح رد کل درخواست با وجود زمان باقی‌مانده, نمایش جداگانه بازه اصلی، ردشده و باقی‌مانده در کارت تصمیم, نمایش نتیجه رد عدم حضور در تقویم شخصی, کلیدهای وضعیت درخواست و محدوده همکارها بالای فهرست (+7 more)

### Community 98 - "reports/data.ts"
Cohesion: 0.14
Nodes (19): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+11 more)

### Community 99 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 100 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 101 - "shifts/access.ts"
Cohesion: 0.22
Nodes (16): absenceRead(), absenceRemainder, absenceSeriesMutation, canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule(), readStoppedAbsences (+8 more)

### Community 102 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 103 - "faNum"
Cohesion: 0.20
Nodes (15): SurveysRoom(), faNum(), avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass() (+7 more)

### Community 104 - "track"
Cohesion: 0.19
Nodes (13): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+5 more)

### Community 105 - "skins.ts"
Cohesion: 0.18
Nodes (14): SkinPicker(), INKS, categorySkin(), FOLLOW_CATEGORY, FOLLOW_INK, INK_SKIN, isSkin(), itemSkin() (+6 more)

### Community 106 - "surveys/data.ts"
Cohesion: 0.20
Nodes (15): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+7 more)

### Community 107 - "voices/data.ts"
Cohesion: 0.18
Nodes (13): NO_STATS, tehranDay, VoiceStats, VoiceStatus, Findable, findVoices(), hayOf(), hays (+5 more)

### Community 108 - "room.spec.ts"
Cohesion: 0.16
Nodes (12): member(), assign(), barDetails(), calendarRow(), chooseRange(), copy(), editBar(), followRequest() (+4 more)

### Community 109 - "KeyBoard.tsx"
Cohesion: 0.23
Nodes (14): [path = '/', name = 'page'], Face(), KeyBoard(), label(), NewPersonSheet(), ordered(), PersonSheet(), roleOf() (+6 more)

### Community 110 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 111 - "TasksRoom"
Cohesion: 0.17
Nodes (15): setNoteActiveAction(), noteKindLabel(), closeMenu(), SearchIcon(), ShiftIcon(), TasksRoom(), changeActive(), clearBoardFilters() (+7 more)

### Community 112 - "proxy.ts"
Cohesion: 0.21
Nodes (14): sectionOfPath(), ensureEngine(), guestMode(), guestModeNow(), snapshot, config, EDGE_HEADERS, isEngineOwner() (+6 more)

### Community 113 - "Voices.ts"
Cohesion: 0.15
Nodes (13): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+5 more)

### Community 114 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 115 - "deadline.ts"
Cohesion: 0.26
Nodes (14): deadlineDay, DeadlineValidation, Occurrence, oneOffCutoff(), optionalField(), parseTaskDeadline(), Repeat, taskDeadlineCutoff() (+6 more)

### Community 116 - "ref_vitest"
Cohesion: 0.17
Nodes (7): requireTestCluster(), port, states, fakeReq(), revalidateSite, runAfterChange(), vite-tsconfig-paths

### Community 117 - "باز کردن پاره واقعی هم‌زمان در فرم همان صفحه"
Cohesion: 0.15
Nodes (15): حفظ عدم حضور در فاصله بین پاره‌ها و روزهای دیگر, نمای تداخل‌های درخواست‌های عدم حضور, درخواست‌های جاری و آینده, حفظ درخواست با تغییر ساعت شیفت, نمای درخواست‌های خود مدیر, حفظ زمان‌های دیگر با «فقط زمان تداخل», روزهای گذشته درخواست‌ها, انتخاب «کل درخواست» برای رد همه زمان‌های درخواست (+7 more)

### Community 118 - "Hall"
Cohesion: 0.23
Nodes (4): clear(), Hall, isReadyGame(), GuestClaims

### Community 119 - "tehran.ts"
Cohesion: 0.20
Nodes (10): tehranDayLine(), clock(), HomeInstall(), INSIDE, InstallPrompt, InstallState, subs, subscribe() (+2 more)

### Community 120 - "RepeatShift.tsx"
Cohesion: 0.26
Nodes (13): previewSeriesAction(), AllCheckbox(), assignmentKey(), availableForDay(), patternOptions, patterns, Props, RepeatShift() (+5 more)

### Community 121 - "TaskComposer"
Cohesion: 0.18
Nodes (12): clampPoints(), parsePointsInput(), toggleAudienceRecipient(), TaskComposer(), audienceSummaryLabel(), clearAudience(), pickScheduleDay(), reset() (+4 more)

### Community 122 - "engine.spec.ts"
Cohesion: 0.16
Nodes (5): OWNED, BASE, KEEPER, ROOMS, @axe-core/playwright

### Community 123 - "Dooz.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 124 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 125 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 126 - "inkCenter.ts"
Cohesion: 0.23
Nodes (12): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+4 more)

### Community 127 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 128 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 129 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 130 - "soundsLike.ts"
Cohesion: 0.22
Nodes (11): FA, faWord(), haystack, latinWord(), skeletons(), almond, capp, chai (+3 more)

### Community 131 - "MeTaskScore.tsx"
Cohesion: 0.22
Nodes (10): Mark(), awardDate, faInt(), formatCurrentMonthLabel(), MeTaskScore(), safeInt(), StaffTaskScoreData, NoteIcon() (+2 more)

### Community 132 - "SeasonFeature.tsx"
Cohesion: 0.27
Nodes (11): Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, two(), useDepth() (+3 more)

### Community 133 - "اعلام عدم حضور و حل تعارض"
Cohesion: 0.18
Nodes (13): فهرست تداخل پاره‌های فعال و باز کردن فرم بررسی کنار تقویم, چهار صف درخواست عدم حضور, اعلام عدم حضور برای یک یا چند روز کامل با تاریخ پایان فراگیر, اعلام عدم حضور برای بازه ساعتی, انتخاب همه همکاران یا درخواست‌های من, ویرایش یا حذف عدم حضور آینده خود, اعلام عدم حضور و حل تعارض, خلاصه تاریخ و دلیل و دکمه ثابت ثبت عدم حضور (+5 more)

### Community 134 - "next.config.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 135 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 136 - "getStaff"
Cohesion: 0.24
Nodes (12): logoutAction(), cookieName(), currentSessionId(), getStaff, engineConfigured(), engineOwner(), OWNER(), same() (+4 more)

### Community 137 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 138 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 139 - "نمایش نوبت‌های انتخاب‌شده هم‌زمان با شیفت در صف بررسی مدیر"
Cohesion: 0.20
Nodes (9): تیک مستقل هر تاریخ تکرار عدم حضور با انتخاب اولیه نوبت‌های قابل ثبت, شمارنده ثبت بر اساس تعداد نوبت‌های انتخاب‌شده, هشدار هم‌زمانی با شیفت برای نوبت‌های انتخاب‌شده, تکرار عدم حضور با بازه و دلیل فرم اصلی, بدون تیک ماندن تاریخ‌های کنارگذاشته‌شده در پیش‌نمایش تازه, برداشتن تیک تاریخ بدون کلاس در پیش‌نمایش تکرار عدم حضور, کنار گذاشتن نوبت هم‌پوشان با عدم حضور قبلی, نمایش نوبت‌های انتخاب‌شده هم‌زمان با شیفت در صف بررسی مدیر (+1 more)

### Community 140 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 141 - "shifts/page.tsx"
Cohesion: 0.35
Nodes (8): dynamic, metadata, ShiftPage(), carryCalendarContext(), ShiftView, shiftWorkspaceHref(), ShiftTabs(), tabs

### Community 142 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 143 - "CashierDisplay.tsx"
Cohesion: 0.35
Nodes (9): readCashierCodeAction(), CashierDisplay(), resetAfterHiding(), restoreFromCache(), show(), tick(), Display, CASHIER_ROLLOVER_WARNING_SECONDS (+1 more)

### Community 144 - "Cassette"
Cohesion: 0.24
Nodes (7): Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW

### Community 145 - "reports/page.tsx"
Cohesion: 0.29
Nodes (8): dynamic, metadata, ReportsRoom(), rangeOf(), RANGES, ViewKey, viewOf(), VIEWS

### Community 146 - "DayBook"
Cohesion: 0.22
Nodes (7): DayBook(), endMove(), move(), انتخاب امروز برای درخواست جاری و روز شروع برای درخواست آینده یا گذشته بدون تداخل, فیلتر همکارِ صاحب درخواست در تقویم مدیر, قرار گرفتن محور ساعت راست‌به‌چپ نزدیک ساعت تداخل در روز انتخاب‌شده, باز کردن تقویم از «دیدن در برنامه» در دفتر درخواست‌ها

### Community 147 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 148 - "tasks/run.sh"
Cohesion: 0.20
Nodes (8): ABI_TASK_QA_CONTAINER, ABI_TASK_QA_DIR, ABI_TASK_QA_PASSWORD, NEXT_TELEMETRY_DISABLED, PAYLOAD_SECRET, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 151 - "CardStamp.tsx"
Cohesion: 0.39
Nodes (5): CARD_EVENT, CardHint, readCardHint(), CardStamp(), MEMBER_HINT_COOKIE

### Community 152 - "shifts/run.sh"
Cohesion: 0.25
Nodes (7): ABI_SHIFT_TEST_CONTAINER, DATABASE_URL, PAYLOAD_SECRET, POSTGRES_PASSWORD, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 153 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.25
Nodes (7): امنیت، به زبان ساده, برنامه شیفت‌ها, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

### Community 154 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 155 - "Hall.ts"
Cohesion: 0.29
Nodes (6): Guest, GuestT, HALL_CHANNEL, HallState, GAMES, @colyseus/schema

### Community 156 - "demo-voices.ts"
Cohesion: 0.38
Nodes (6): Demo, DEMOS, dirname, hum(), ref(), run()

### Community 157 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 158 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 159 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 160 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 161 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 162 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 165 - "games.spec.ts"
Cohesion: 0.33
Nodes (3): codes, phone(), tag

### Community 166 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.33
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 167 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 168 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 169 - "qrcode"
Cohesion: 0.40
Nodes (3): qrcode, bytes, require

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **149 isolated node(s):** `بدون تیک ماندن تاریخ‌های کنارگذاشته‌شده در پیش‌نمایش تازه`, `کنار گذاشتن نوبت هم‌پوشان با عدم حضور قبلی`, `روز امروز یا روز آغاز درخواست در تقویمِ بدون تداخل باقی‌مانده`, `امکان باز شدن روز بعد برای تداخل باقی‌مانده بازه شبانه`, `برگرداندن آخرین تغییر ثبت‌شده در تکرار عدم حضور` (+144 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1369 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `read.ts`, `ShiftRoom.tsx`, `getPayloadClient`, `[locale]/layout.tsx`, `MenuExperience.tsx`, `next.config.ts`, `[locale]/games/page.tsx`, `MusicRoom.tsx`, `SeasonFeature.tsx`, `Gramophone.tsx`, `SignboardRoom.tsx`, `InstagramShelf.tsx`, `shifts/page.tsx`, `MenuDesk.tsx`, `Tapes.tsx`, `PricesRoom.tsx`, `reports/page.tsx`, `TasksRoom.tsx`, `src/constants.ts`, `TableRoom.tsx`, `journal/[slug]/page.tsx`, `CardStamp.tsx`, `requireStaff`, `WritingDesk.tsx`, `security.ts`, `session.ts`, `AttendanceMonth.tsx`, `passes.ts`, `TicketBooth.tsx`, `members/server.ts`, `ItemSheet.tsx`, `keys.ts`, `ForYou.tsx`, `ItemRow.tsx`, `AttendanceForms.tsx`, `menu/queries.ts`, `counter/me/page.tsx`, `SurveyRunner.tsx`, `payload.config.ts`, `[locale]/menu/page.tsx`, `tasks/actions.ts`, `revalidate.ts`, `toFaDigits`, `[locale]/page.tsx`, `PhoneCorner.tsx`, `Shell.tsx`, `ShopWindow.tsx`, `views.tsx`, `web/package.json`, `MyCard.tsx`, `counter/page.tsx`, `engine/sections.ts`, `menu/[slug]/page.tsx`, `Stats.tsx`, `counter/actions.ts`, `WaysTable.tsx`, `EngineRoom.tsx`, `engine/server.ts`, `(payload)/layout.tsx`, `tehranDate`, `engine/page.tsx`, `persian.ts`, `SiteFooter.tsx`, `faNum`, `track`, `KeyBoard.tsx`, `proxy.ts`, `SailNav.tsx`?**
  _High betweenness centrality (0.171) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `بدون تیک ماندن تاریخ‌های کنارگذاشته‌شده در پیش‌نمایش تازه`, `کنار گذاشتن نوبت هم‌پوشان با عدم حضور قبلی`, `روز امروز یا روز آغاز درخواست در تقویمِ بدون تداخل باقی‌مانده` to the rest of the system?**
  _149 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `@payloadcms/db-postgres` be split into smaller, more focused modules?**
  _Cohesion score 0.02313305387362211 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `ShiftRoom.tsx`, `getPayloadClient`, `[locale]/layout.tsx`, `MenuExperience.tsx`, `next`, `SeasonFeature.tsx`, `MusicRoom.tsx`, `Gramophone.tsx`, `SignboardRoom.tsx`, `Tapes.tsx`, `games.ts`, `Insights.tsx`, `MenuDesk.tsx`, `PricesRoom.tsx`, `CashierDisplay.tsx`, `TasksRoom.tsx`, `Booth.tsx`, `TableRoom.tsx`, `SurveyResults.tsx`, `journal/[slug]/page.tsx`, `CardStamp.tsx`, `Cassette`, `WritingDesk.tsx`, `timelineLogic.ts`, `src/constants.ts`, `session.ts`, `AttendanceMonth.tsx`, `TicketBooth.tsx`, `ItemSheet.tsx`, `ForYou.tsx`, `SeasonLayer.tsx`, `PageLoading`, `ItemRow.tsx`, `AttendanceForms.tsx`, `menu/queries.ts`, `counter/me/page.tsx`, `SurveyRunner.tsx`, `[locale]/menu/page.tsx`, `jalali.ts`, `tasks/actions.ts`, `toFaDigits`, `planWrites.ts`, `kit.tsx`, `[locale]/page.tsx`, `PhoneCorner.tsx`, `Shell.tsx`, `ShopWindow.tsx`, `views.tsx`, `web/package.json`, `MyCard.tsx`, `Composer.tsx`, `menu/[slug]/page.tsx`, `Stats.tsx`, `counter/actions.ts`, `WaysTable.tsx`, `EngineRoom.tsx`, `(payload)/layout.tsx`, `engine/page.tsx`, `persian.ts`, `trayStore.ts`, `SiteFooter.tsx`, `faNum`, `track`, `KeyBoard.tsx`, `SailNav.tsx`, `tehran.ts`, `RepeatShift.tsx`?**
  _High betweenness centrality (0.154) - this node is a cross-community bridge._
- **Should `read.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05728625822083766 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._