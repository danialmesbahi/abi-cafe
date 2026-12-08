# Graph Report - Abi Cafe  (2026-12-08)

## Corpus Check
- Incremental update — 5 code files and one changed staff-guide section re-extracted

## Summary
- 4635 nodes · 13695 edges · 179 communities (157 shown, 22 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 235 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `efedc989`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Hall
- Dooz
- MenuDesk.tsx
- react
- shifts/access.ts
- counter/page.tsx
- skins.ts
- RepeatShift.tsx
- SurveyDesk.tsx
- Posts.ts
- KeyBoard.tsx
- HomeInstall.tsx
- absenceSeries.ts
- deadline.ts
- Dooz.ts
- read.ts
- inkCenter.ts
- Insights.tsx
- DieCard.tsx
- SurveyResults.tsx
- Gramophone.tsx
- surveys/data.ts
- Hall.ts
- demo-voices.ts
- counter/actions.ts
- 20261031_015100_v26_cup_layers.ts
- games.ts
- jalali.ts
- keys.ts
- Tapes.tsx
- getPayloadClient
- Stats.tsx
- SignboardRoom.tsx
- RecordFlow.tsx
- [locale]/layout.tsx
- timelineLogic.ts
- instagramFeed.ts
- TableRoom.tsx
- home/data.ts
- WritingDesk.tsx
- AttendanceForms.tsx
- TasksRoom.tsx
- [locale]/page.tsx
- journal/[slug]/page.tsx
- ItemSheet.tsx
- apps_web_src_payload_types
- menu/queries.ts
- server-only
- seed.ts
- shifts/data.test.ts
- members/server.ts
- ForYou.tsx
- contracts/src/index.ts
- shifts/contract.ts
- AttendanceMonth.tsx
- llms.ts
- ItemRow.tsx
- PricesRoom.tsx
- src/constants.ts
- MusicRoom.tsx
- revalidate.ts
- TodayBoard.tsx
- shifts/actions.ts
- counter/layout.tsx
- passes.ts
- ShopWindow.tsx
- faNum
- web/package.json
- route.tsx
- PhoneCorner.tsx
- series.ts
- notes.ts
- Composer.tsx
- MenuExperience.tsx
- toFaDigits
- EngineRoom.tsx
- engine/server.ts
- SurveyRunner.tsx
- tasks/actions.ts
- SailNav.tsx
- unit/attendance.test.ts
- WaysTable.tsx
- engine/page.tsx
- payload.config.ts
- (payload)/layout.tsx
- trayStore.ts
- state.ts
- KeyArt.tsx
- Rail.tsx
- security.ts
- AttendanceDesk.tsx
- SiteFooter.tsx
- shifts/page.tsx
- @payloadcms/db-postgres
- ipad.cjs
- room.spec.ts
- next
- surveys/queries.ts
- pwa.ts
- tasks/browser-seed.ts
- read.mjs
- persian.ts
- next.config.ts
- proxy.ts
- mobile.spec.ts
- members/collections.ts
- import-music.ts
- ref_node_fs
- voice.spec.ts
- persianText.ts
- ping/route.ts
- serverErrors.ts
- AbsenceEditor
- shot.mjs
- @playwright/test
- ShiftRoom
- PageLoading
- [locale]/menu/page.tsx
- MyCard.tsx
- preview-main.mjs
- طرح پروفایل مهمان‌ها («کارت آبی»)
- ref_vitest
- qr.ts
- counter/me/page.tsx
- games/package.json
- SectionGate
- track
- دیدن همان رسید بررسی‌شده در کارکرد روز پس از ثبت تصمیم
- کارت جزئیات کنار نوار شیفت
- مدیریت تکرار برای جابه‌جایی یا لغو نوبت‌های آینده
- باز کردن پاره واقعی هم‌زمان در فرم همان صفحه
- مدیریت تکرار از نوار یک شیفت تکرارشونده
- اعلام عدم حضور و حل تعارض
- contracts/package.json
- scripts
- compilerOptions
- browser.sh
- update.sh
- سرور آنلاین سایت (در حال ساخت)
- devDependencies
- tasks/run.sh
- shifts/run.sh
- موتورخانه: پنل خصوصی توسعه‌دهنده
- tokens/package.json
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- dependencies
- devDependencies
- scripts
- cdn-mode.sh
- backup.sh
- install.sh
- engine-setup.sh
- setup-password.sh
- install-git-hooks.sh
- dependencies
- compilerOptions
- scripts
- Design language v2 doc
- راهنمای کارها و یادداشت‌ها
- گزارش فردی کارکرد ماه
- پیشنهاد چیدمان
- Task board and employee task interactions
- Neutral skeleton shared by public site and staff rooms
- آزمون محلی دفتر شیفت و حضور
- حساب من، خروج هر دستگاه و دسترسی‌های همکار
- نصب پیشخوان به صورت اپ جدا از سایت
- راهنمای کارکنان (Staff guide)
- CLAUDE.md (project instructions for Claude)
- گزارش کارکرد ماه شمسی
- پنل پیشنهاد چیدمان
- اتاق‌ها (staff rooms, one per door)
- برنامه شیفت‌ها
- درخواست‌های جاری و آینده، تداخل‌ها، ردشده‌ها و روزهای گذشته تیم

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 183 edges
2. `toFaDigits()` - 171 edges
3. `next` - 148 edges
4. `react` - 138 edges
5. `actor()` - 110 edges
6. `say()` - 85 edges
7. `faNum()` - 82 edges
8. `tehranDate()` - 64 edges
9. `@payloadcms/db-postgres` - 63 edges
10. `payload` - 63 edges

## Surprising Connections (you probably didn't know these)
- `undoTeamShifts()` --semantically_similar_to--> `توقف بازگردانی گروهی و تازه‌کردن برنامه هنگام تغییر یکی از شیفت‌ها`  [INFERRED] [semantically similar]
  apps/web/src/modules/shifts/write.ts → docs/staff-guide-fa.md
- `AttendanceDays()` --semantically_similar_to--> `تمرکز صفحه‌کلید روی رسید بررسی‌شده میان رسیدهای روز`  [INFERRED] [semantically similar]
  apps/web/src/modules/counter/rooms/shifts/AttendanceDays.tsx → docs/staff-guide-fa.md
- `undoSeriesChange()` --semantically_similar_to--> `بازگردانی تغییرات نوبت‌های ثبت‌شده در مدیریت تکرار`  [INFERRED] [semantically similar]
  apps/web/src/modules/shifts/series.ts → docs/design-language.md
- `RequestsDesk()` --semantically_similar_to--> `باز کردن تقویم از «دیدن در برنامه» در دفتر درخواست‌ها`  [INFERRED] [semantically similar]
  apps/web/src/modules/counter/rooms/shifts/RequestsDesk.tsx → docs/design-language.md
- `DayBook()` --semantically_similar_to--> `قرار گرفتن محور ساعت راست‌به‌چپ نزدیک ساعت تداخل در روز انتخاب‌شده`  [INFERRED] [semantically similar]
  apps/web/src/modules/counter/rooms/shifts/DayBook.tsx → docs/design-language.md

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

## Communities (179 total, 22 thin omitted)

### Community 115 - "Hall"
Cohesion: 0.23
Nodes (4): Hall, GuestClaims, clear(), isReadyGame()

### Community 0 - "MenuDesk.tsx"
Cohesion: 0.04
Nodes (97): CategoryDraftInput, ItemDraftInput, ShelfDraftInput, Desk, DeskCategory, DeskItem, DeskShelf, Option (+89 more)

### Community 10 - "react"
Cohesion: 0.07
Nodes (40): Props, AbsenceRepeatCallbacks, Props, RequestCalendarTarget, Message, Response, Props, RequestSelection (+32 more)

### Community 100 - "shifts/access.ts"
Cohesion: 0.22
Nodes (16): RemainderPermit, absenceRead(), canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule(), scheduleRead(), scheduleRequest() (+8 more)

### Community 104 - "counter/page.tsx"
Cohesion: 0.18
Nodes (16): Part, Door, Room, art(), dayLine(), hourNow(), partOf(), TodayPage() (+8 more)

### Community 106 - "skins.ts"
Cohesion: 0.19
Nodes (13): SkinDef, SkinPicker(), categorySkin(), isSkin(), itemSkin(), skinOf(), contrast(), lum() (+5 more)

### Community 107 - "RepeatShift.tsx"
Cohesion: 0.23
Nodes (14): Props, previewSeriesAction(), saveSeriesAction(), AllCheckbox(), assignmentKey(), availableForDay(), RepeatShift(), checkOrSave() (+6 more)

### Community 111 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (13): Filter, Status, avgOf(), dayOf(), Dossier(), Glass(), metaOf(), pct() (+5 more)

### Community 117 - "Posts.ts"
Cohesion: 0.15
Nodes (12): AuditOptions, auditHooks(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock (+4 more)

### Community 118 - "KeyBoard.tsx"
Cohesion: 0.30
Nodes (14): Toast, KeyChip(), Face(), KeyBoard(), label(), NewPersonSheet(), ordered(), PersonSheet() (+6 more)

### Community 119 - "HomeInstall.tsx"
Cohesion: 0.19
Nodes (10): InstallPrompt, InstallState, clock(), HomeInstall(), subscribe(), tell(), useInstall(), INSIDE (+2 more)

### Community 12 - "absenceSeries.ts"
Cohesion: 0.07
Nodes (53): SeriesRow, AbsenceRepeatInput, AbsenceRepeatResult, AbsenceRepeatRow, AbsenceSeriesCommand, AbsenceSeriesPreview, AbsenceSeriesResult, Revision (+45 more)

### Community 120 - "deadline.ts"
Cohesion: 0.27
Nodes (13): DeadlineValidation, Occurrence, Repeat, TaskDeadlineFields, oneOffCutoff(), optionalField(), parseTaskDeadline(), taskDeadlineCutoff() (+5 more)

### Community 122 - "Dooz.ts"
Cohesion: 0.22
Nodes (10): PlayerT, Seat, Mark, HallNotice, canPlay(), isFull(), winningLine(), DoozPlayer (+2 more)

### Community 13 - "read.ts"
Cohesion: 0.10
Nodes (42): AttendanceQueueScope, AttendanceResult, ClockInput, Decision, DutyPlan, EntryStatus, FenceInput, MonthInput (+34 more)

### Community 130 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 135 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): Drizzle, Insights, Row, fa(), Insights(), List(), getInsights(), rows() (+1 more)

### Community 136 - "DieCard.tsx"
Cohesion: 0.29
Nodes (8): Lie, between(), Die(), DieCard(), face(), lieStyle(), pushPopupStep(), PIPS

### Community 137 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): VoiceDoc, Bar(), fa(), SurveyResults(), MOOD_FA, ACTIONS, @payloadcms/ui

### Community 14 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): IconProps, RecordVM, AudioKind, Playable, State, breathes(), Gramophone(), Key() (+41 more)

### Community 143 - "surveys/data.ts"
Cohesion: 0.36
Nodes (7): DraftQuestion, NoteSurvey, QType, SurveyResults, getNotebook(), toDraft(), aggregateSurvey()

### Community 148 - "Hall.ts"
Cohesion: 0.29
Nodes (6): GuestT, Guest, HALL_CHANNEL, HallState, GAMES, @colyseus/schema

### Community 149 - "demo-voices.ts"
Cohesion: 0.38
Nodes (6): Demo, hum(), ref(), run(), DEMOS, dirname

### Community 15 - "counter/actions.ts"
Cohesion: 0.09
Nodes (44): ActionResult, LoginResult, PasswordResult, Field, FieldName, Notice, TagInk, forgetRate() (+36 more)

### Community 157 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): Layers, key(), up(), FIX

### Community 16 - "games.ts"
Cohesion: 0.08
Nodes (42): Invite, DoozState, Player, GuestPass, Closed, Invite, Line, Outgoing (+34 more)

### Community 17 - "jalali.ts"
Cohesion: 0.08
Nodes (41): JDate, SeasonSheet, SeasonDraft, SeasonFields, seasonTheme, addMonths(), d2g(), d2j() (+33 more)

### Community 18 - "keys.ts"
Cohesion: 0.06
Nodes (39): Person, KeyHolder, PresetName, isStaff(), publishedOrStaff(), ownerOrKeeper(), guardDelete(), guardKeepers() (+31 more)

### Community 19 - "Tapes.tsx"
Cohesion: 0.10
Nodes (40): Finding, Shared, PublicVoice, Section, Sort, TapeLike, VoiceMood, VoiceTheme (+32 more)

### Community 2 - "getPayloadClient"
Cohesion: 0.08
Nodes (67): Story, Words, Done, SurveyWords, down(), up(), down(), up() (+59 more)

### Community 20 - "Stats.tsx"
Cohesion: 0.08
Nodes (48): Drizzle, ItemRow, Pair, Ranked, Rate, Row, Stats, RangeKey (+40 more)

### Community 21 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): Signboard, openState, Spot, Day, Shift, Week, faShort(), shiftEnd() (+29 more)

### Community 22 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (36): recordSupport, DeskState, Photo, Stage, Take, TakePhase, Phase, Take (+28 more)

### Community 23 - "[locale]/layout.tsx"
Cohesion: 0.08
Nodes (33): Locale, Pull, GET(), generateMetadata(), SiteLayout(), isLocale(), useSitePath(), websiteJsonLd() (+25 more)

### Community 24 - "timelineLogic.ts"
Cohesion: 0.11
Nodes (35): Props, CalendarEntry, CalendarAdjustment, Props, Props, Draft, Kind, Absence (+27 more)

### Community 25 - "instagramFeed.ts"
Cohesion: 0.09
Nodes (36): Init, InstagramAccount, InstagramFeed, InstagramPost, InstagramPostKind, ReaderPost, GET(), outboundFetch() (+28 more)

### Community 26 - "TableRoom.tsx"
Cohesion: 0.08
Nodes (36): Drizzle, Row, Table, TablesBoard, Filter, TableState, getTables(), qrSvg() (+28 more)

### Community 27 - "home/data.ts"
Cohesion: 0.10
Nodes (35): MediaLike, PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, Board (+27 more)

### Community 28 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (38): Block, FigureImage, Lex, Run, Desk, Sheet, DeskImage, CrateRecord (+30 more)

### Community 29 - "AttendanceForms.tsx"
Cohesion: 0.11
Nodes (34): ShiftView, PositionResult, PositionSample, ShiftPage(), toLatinDigits(), readAttendanceMonthAction(), readAttendanceQueueAction(), readClockAction() (+26 more)

### Community 3 - "TasksRoom.tsx"
Cohesion: 0.07
Nodes (68): BoardFilters, BoardSort, BoardStatusFilter, BoardTypeFilter, MonthlyRankEntry, RaceWinner, RankedPerson, TaskBoardVM (+60 more)

### Community 31 - "[locale]/page.tsx"
Cohesion: 0.09
Nodes (28): SeasonPick, SeasonVM, Slotted, Daypart, HomePage(), Card(), SeasonFeature(), SeasonLeft() (+20 more)

### Community 32 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (31): Provider, BlockNode, FigureFields, GalleryFields, QAFields, LexNode, ArticlePage(), authorLd() (+23 more)

### Community 33 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (34): optionLook, Bean(), Cube(), CupDiagram(), Steam(), TasteMeter(), useDragRail(), ArrowIcon() (+26 more)

### Community 34 - "apps_web_src_payload_types"
Cohesion: 0.13
Nodes (24): OpenGraph, generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf() (+16 more)

### Community 35 - "menu/queries.ts"
Cohesion: 0.10
Nodes (24): ChoiceGroupVM, Menu, DietTag, Emblem, Ingredient, Ink, Meal, MealNow (+16 more)

### Community 36 - "server-only"
Cohesion: 0.11
Nodes (34): PassDoc, Ticket, TicketState, Batch, issuePassesAction(), replacePassAction(), revokePassAction(), getTickets() (+26 more)

### Community 38 - "seed.ts"
Cohesion: 0.08
Nodes (25): Doc, Row, ShelfDoc, main(), brand(), ctx(), ensureBucket(), fileReachable() (+17 more)

### Community 4 - "shifts/data.test.ts"
Cohesion: 0.09
Nodes (57): ShiftInput, ShiftPeriod, ShiftResult, Assignment, CoverageBand, Shortage, StaffingSlot, CoverageNeedFields (+49 more)

### Community 40 - "members/server.ts"
Cohesion: 0.09
Nodes (34): CodeResult, Jar, MemberDoc, PhotoDoc, ProfileChange, Signed, VerifyResult, smsDriver (+26 more)

### Community 41 - "ForYou.tsx"
Cohesion: 0.15
Nodes (30): FocusRequest, ConfirmedMark, ItemMode, Occurrence, RaceState, ForMeItem, ForYou(), change() (+22 more)

### Community 42 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (30): QuestionResult, ResponseRow, StoredQuestion, QuestionShape, GuestNameInput, MemberProfileInput, SurveyResponseInput, VoiceSubmission (+22 more)

### Community 44 - "shifts/contract.ts"
Cohesion: 0.08
Nodes (27): Conflict, Props, Props, PriorOccurrence, UndoData, AbsenceDecisionScope, AbsenceInput, SeriesChange (+19 more)

### Community 45 - "AttendanceMonth.tsx"
Cohesion: 0.14
Nodes (28): Day, DayFilter, Editor, Props, Person, AttendanceLinkOptions, AttendanceSection, AttendanceWindow (+20 more)

### Community 46 - "llms.ts"
Cohesion: 0.11
Nodes (30): Payload, GET(), GET(), generateMetadata(), generateStaticParams(), MenuItemPage(), everything(), globalChange() (+22 more)

### Community 47 - "ItemRow.tsx"
Cohesion: 0.17
Nodes (26): ChoiceOptionVM, ChoiceRow, Choosable, Pick, formatPrice(), lockScroll(), unlockScroll(), choiceRows() (+18 more)

### Community 48 - "PricesRoom.tsx"
Cohesion: 0.12
Nodes (30): Prices, Bulk, Extras, Filter, isMissing(), parseThousands(), roundTo(), showThousands() (+22 more)

### Community 49 - "src/constants.ts"
Cohesion: 0.09
Nodes (28): Findable, Shelf, VoiceStatus, AnalyticsEventInput, AnalyticsEventName, Mood, QuestionType, findVoices() (+20 more)

### Community 5 - "MusicRoom.tsx"
Cohesion: 0.05
Nodes (64): Incoming, View, FileTags, Cover(), Deck(), Dots(), inView(), len() (+56 more)

### Community 51 - "revalidate.ts"
Cohesion: 0.10
Nodes (27): Menu, LiveState, GET(), GET(), href(), bumpLive(), lastChange(), liveVersion() (+19 more)

### Community 52 - "TodayBoard.tsx"
Cohesion: 0.10
Nodes (29): haystack, Entry, Group, Out, View, searchKey(), faWord(), latinWord() (+21 more)

### Community 55 - "shifts/actions.ts"
Cohesion: 0.12
Nodes (31): CoverageNeedChange, CoverageReview, acceptCoverageAction(), applyAbsenceSeriesAction(), change(), coverageNeedAction(), createTeamShiftsAction(), deleteAbsenceAction() (+23 more)

### Community 56 - "counter/layout.tsx"
Cohesion: 0.11
Nodes (24): Badges, CounterLayout(), swUrl(), badgesAction(), FrameGate(), Frame(), waitingVoices(), AppFeel() (+16 more)

### Community 58 - "passes.ts"
Cohesion: 0.10
Nodes (25): Claim, GuestPass, PassDoc, GET(), JoinPage(), GamesPage(), gamesUrl(), twinAddress() (+17 more)

### Community 59 - "ShopWindow.tsx"
Cohesion: 0.13
Nodes (21): Pick, Shelf, Window, Part, Status, SeasonPiece, HomeSection, glide() (+13 more)

### Community 6 - "faNum"
Cohesion: 0.07
Nodes (50): Toast, VoiceAudio, Details, Tab, Last, BoothVoice, VoiceStatus, formatDuration() (+42 more)

### Community 60 - "web/package.json"
Cohesion: 0.07
Nodes (25): Item, description, name, private, type, version, MEALS, @colyseus/sdk (+17 more)

### Community 61 - "route.tsx"
Cohesion: 0.12
Nodes (22): Card, Named, StoryLink, StoryText, asset(), cardFor(), drawable(), GET() (+14 more)

### Community 63 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): Pose, cord(), cordAt(), easeInOut(), easeOut(), HandsetIcon(), moved(), PhoneCorner() (+18 more)

### Community 66 - "series.ts"
Cohesion: 0.15
Nodes (25): SeriesSelectionMode, SeriesVersion, ChangeRow, UndoData, previewSeriesChangeAction(), undoSeriesChangeAction(), applySeriesChange(), envelope() (+17 more)

### Community 68 - "notes.ts"
Cohesion: 0.17
Nodes (22): NoteKind, NoteVM, PersonVM, TasksBoard, TaskShiftRoster, TasksPage(), getTaskScheduleAction(), pickDay() (+14 more)

### Community 69 - "Composer.tsx"
Cohesion: 0.14
Nodes (23): Pane, Q, Words, Arrow(), blankQ(), Card(), Composer(), add() (+15 more)

### Community 7 - "MenuExperience.tsx"
Cohesion: 0.06
Nodes (55): Answer, Course, Mark, Props, Question, Talk, Temp, Group (+47 more)

### Community 70 - "toFaDigits"
Cohesion: 0.14
Nodes (18): StaffTaskScoreData, InstagramProfile, toFaDigits(), tehranDate(), faInt(), formatCurrentMonthLabel(), safeInt(), currentJalaliMonthLabel() (+10 more)

### Community 71 - "EngineRoom.tsx"
Cohesion: 0.13
Nodes (23): SwitchResult, Side, LogLine, Unlock, lockAction(), setModeAction(), EngineRoom(), labelOf() (+15 more)

### Community 73 - "engine/server.ts"
Cohesion: 0.17
Nodes (21): SectionId, snapshot, manifest(), currentSessionId(), engineConfigured(), ensureEngine(), guestMode(), loadEngine() (+13 more)

### Community 74 - "SurveyRunner.tsx"
Cohesion: 0.16
Nodes (18): Answers, Stage, SavedSurvey, PublicQuestion, AnswerValue, getSource(), FirstAsk(), Final() (+10 more)

### Community 75 - "tasks/actions.ts"
Cohesion: 0.14
Nodes (20): CreatedNote, NoteInput, ShiftSelection, AudienceSelection, EditorProps, Wording, Sheet(), activeRecipients() (+12 more)

### Community 76 - "SailNav.tsx"
Cohesion: 0.14
Nodes (14): CardHint, NavKey, Move, readCardHint(), CardStamp(), HeaderShell(), SailNav(), SiteHeader() (+6 more)

### Community 77 - "unit/attendance.test.ts"
Cohesion: 0.12
Nodes (19): Fence, LocationVerdict, Interval, checkedFence(), coordinates(), locate(), compareShifts(), fullyCovers() (+11 more)

### Community 78 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): Way, PublicSurvey, MapPlace, WayKey, HomeAsk(), instaWay(), art(), Facts() (+11 more)

### Community 79 - "engine/page.tsx"
Cohesion: 0.15
Nodes (17): Grade, Drizzle, Row, Watch, EnginePage(), unlockAction(), EngineDoor(), fa() (+9 more)

### Community 8 - "payload.config.ts"
Cohesion: 0.07
Nodes (43): Priced, guardFields(), formatSlug(), slugField(), allow(), allowField(), holdsWorking(), nobody() (+35 more)

### Community 80 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, Args, DELETE, GET, OPTIONS, PATCH, POST (+2 more)

### Community 81 - "trayStore.ts"
Cohesion: 0.19
Nodes (18): TrayLine, TrayStock, useFold(), Tray(), addToTray(), clearTray(), load(), save() (+10 more)

### Community 82 - "state.ts"
Cohesion: 0.19
Nodes (18): CounterMode, GuestMode, Modes, Section, bootEngine(), forcedOff(), storedModes(), withCeiling() (+10 more)

### Community 88 - "KeyArt.tsx"
Cohesion: 0.11
Nodes (14): PersonVM, KeyName, ColorToken, ClosedRoom(), dynamic, metadata, dynamic, GLYPH (+6 more)

### Community 89 - "Rail.tsx"
Cohesion: 0.19
Nodes (16): Now, Me, LoginPage(), safeNext(), useBadges(), nowInTehran(), Brand(), here() (+8 more)

### Community 9 - "security.ts"
Cohesion: 0.09
Nodes (52): AudioContainer, ImageKind, POST(), POST(), POST(), POST(), DELETE(), GET() (+44 more)

### Community 90 - "AttendanceDesk.tsx"
Cohesion: 0.16
Nodes (17): Params, AttendanceDesk(), selectedPerson(), AttendanceMonth(), href(), AttendanceQueue(), href(), personName() (+9 more)

### Community 91 - "SiteFooter.tsx"
Cohesion: 0.20
Nodes (15): Hours, clockFa(), hoursRows(), FooterRoom(), OpenNow(), Pendant(), statusLine(), tehranNow() (+7 more)

### Community 95 - "shifts/page.tsx"
Cohesion: 0.18
Nodes (15): Display, CashierPage(), readCashierCodeAction(), CashierDisplay(), resetAfterHiding(), restoreFromCache(), show(), tick() (+7 more)

### Community 103 - "ipad.cjs"
Cohesion: 0.10
Nodes (15): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+7 more)

### Community 105 - "room.spec.ts"
Cohesion: 0.16
Nodes (11): assign(), barDetails(), calendarRow(), chooseRange(), copy(), editBar(), followRequest(), moreTools() (+3 more)

### Community 11 - "next"
Cohesion: 0.10
Nodes (45): GamesRoom(), HomeRoom(), JournalRoom(), MenuRoom(), MusicPage(), PricesPage(), ReportsRoom(), SettingsRoom() (+37 more)

### Community 116 - "surveys/queries.ts"
Cohesion: 0.22
Nodes (11): SurveysPage(), generateMetadata(), generateStaticParams(), SurveyPage(), getOpenSurveys(), getSurveyBySlug(), isSurveyOpen(), toPublicSurvey() (+3 more)

### Community 124 - "pwa.ts"
Cohesion: 0.27
Nodes (10): GET(), GET(), buildId(), counterWorker(), offlinePage(), siteWorker(), dynamic, dynamic (+2 more)

### Community 125 - "tasks/browser-seed.ts"
Cohesion: 0.19
Nodes (4): requireShiftTestDatabase(), requireTestCluster(), address, port

### Community 127 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), main(), readOnce(), EVERY_H, HANDLE (+3 more)

### Community 129 - "persian.ts"
Cohesion: 0.23
Nodes (8): normalizeFa(), readingMinutes(), slugify(), ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday

### Community 131 - "next.config.ts"
Cohesion: 0.18
Nodes (8): headers(), payloadHint(), csp, dirname, httpsSite, nextConfig, securityHeaders, withCms

### Community 132 - "proxy.ts"
Cohesion: 0.27
Nodes (10): sectionOfPath(), isEngineOwner(), pageHeaders(), proxy(), withSessionHeaders(), ask(), config, EDGE_HEADERS (+2 more)

### Community 144 - "members/collections.ts"
Cohesion: 0.25
Nodes (7): hidden(), group, MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions

### Community 150 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), run(), sleeveImage(), dirname, MUSIC

### Community 152 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), speak(), created, photoFile

### Community 156 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), onCollection(), onGlobal(), persianText(), KEEP

### Community 159 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 161 - "AbsenceEditor"
Cohesion: 0.67
Nodes (3): AbsenceEditor(), changeStartDay(), pick()

### Community 30 - "@playwright/test"
Cohesion: 0.09
Nodes (12): adminApi(), isOn(), settled(), pages, OWNED, codes, tag, BASE (+4 more)

### Community 37 - "ShiftRoom"
Cohesion: 0.10
Nodes (34): DayBook(), endMove(), move(), newPart(), shiftConflicts(), ShiftRoom(), absenceRepeatSaved(), absenceSeriesChanged() (+26 more)

### Community 39 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 43 - "[locale]/menu/page.tsx"
Cohesion: 0.12
Nodes (27): robots(), AboutPage(), JournalPage(), MenuPage(), VoicesPage(), pingIndexNow(), send(), breadcrumbJsonLd() (+19 more)

### Community 54 - "MyCard.tsx"
Cohesion: 0.10
Nodes (26): announceCard(), CardFace(), MyCard(), Profile(), pick(), SignIn(), send(), verify() (+18 more)

### Community 57 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), gamesUp(), git(), lanUrls(), listeners() (+20 more)

### Community 62 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.07
Nodes (23): سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani (+15 more)

### Community 87 - "ref_vitest"
Cohesion: 0.14
Nodes (12): token(), until(), wait(), fakeReq(), runAfterChange(), sign(), signGuestToken(), verifyGuestToken() (+4 more)

### Community 93 - "qr.ts"
Cohesion: 0.13
Nodes (15): bareSvg(), font(), main(), qrPath(), tableCard(), args, codes, dirname (+7 more)

### Community 94 - "counter/me/page.tsx"
Cohesion: 0.18
Nodes (17): KeysPage(), MePage(), MeTaskScore(), rank(), roomsOf(), onThisSite(), photoOf(), counterModeNow() (+9 more)

### Community 97 - "games/package.json"
Cohesion: 0.12
Nodes (17): gamesSecret(), description, name, private, type, version, port, server (+9 more)

### Community 98 - "SectionGate"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 99 - "track"
Cohesion: 0.18
Nodes (14): NotFound(), flush(), flushTrack(), optedOut(), sessionId(), track(), ErrorWatch(), TrackNotFound() (+6 more)

### Community 108 - "دیدن همان رسید بررسی‌شده در کارکرد روز پس از ثبت تصمیم"
Cohesion: 0.12
Nodes (15): تمرکز صفحه‌کلید روی رسید بررسی‌شده میان رسیدهای روز, رفتن به ماه شروع رسید اصلاح‌شده بعد از زدن پیوند, ثبت ورود تازه بعد از خروج فراموش‌شده, تفکیک برچسب ساعت اصلاح‌شده و خروج ثبت‌شده توسط مدیر, سهم روز از نوبت شبانه کنار رسید کامل, اصلاح یا ابطال نوبت با سابقه تصمیم, دیدن رسید در کارکرد روز پس از تأیید، اصلاح یا ابطال, باز کردن تاریخ تازه اگر زمان اصلاح‌شده خارج بازه گزارش باشد (+7 more)

### Community 112 - "کارت جزئیات کنار نوار شیفت"
Cohesion: 0.14
Nodes (12): جداسازی ویرایش همین نوبت و مدیریت تکرار عدم حضور در منوی نوار, انتخاب نوبت تکرار با تاریخ و نام همکار در پیش‌نمایش مدیریت, بازگردانی تغییرات نوبت‌های ثبت‌شده در مدیریت تکرار, ساعت فعلی نوبت و ساعت پیشنهادی جابه‌جایی در پیش‌نمایش, ویرایش همین نوبت از نوار تقویم, حفظ نوبت‌های گذشته، ویرایش‌های تکی و تصمیم‌های مدیر, برگرداندن آخرین تغییر ثبت‌شده در تکرار عدم حضور, کارت جزئیات کنار نوار شیفت (+4 more)

### Community 114 - "مدیریت تکرار برای جابه‌جایی یا لغو نوبت‌های آینده"
Cohesion: 0.12
Nodes (16): لغو فقط نوبت‌های تیک‌خورده برنامه تکراری, برگردون برای همان نوبت‌های جابه‌جا یا لغوشده, بررسی دوباره انتخاب‌ها پیش از تأیید جابه‌جایی نوبت‌ها, تداخل ساعت جابه‌جایی با نوبت شبانه‌ای که تیک آن برداشته شده است, تاریخ‌گزین کوچک روز آغاز و پایان, کپی شیفت به روز دیگر همراه پاره‌ها و فاصله‌ها, ویرایش شیفت از منوی نوار و ورود دقیقه با صفحه‌کلید, ویرایش جداگانه شیفت‌های ثبت‌شده پیش از مدیریت تکرار (+8 more)

### Community 121 - "باز کردن پاره واقعی هم‌زمان در فرم همان صفحه"
Cohesion: 0.16
Nodes (14): روز امروز یا روز آغاز درخواست در تقویمِ بدون تداخل باقی‌مانده, امکان باز شدن روز بعد برای تداخل باقی‌مانده بازه شبانه, رفتن از «دیدن در برنامه» به تاریخ و ساعت نخستین تداخل باقی‌مانده, نمای تداخل‌های درخواست‌های عدم حضور, درخواست‌های جاری و آینده, حفظ درخواست با تغییر ساعت شیفت, نمای درخواست‌های خود مدیر, حفظ زمان‌های دیگر با «فقط زمان تداخل» (+6 more)

### Community 64 - "مدیریت تکرار از نوار یک شیفت تکرارشونده"
Cohesion: 0.09
Nodes (27): انتخاب شیفت‌های آزاد برای هر همکار و تاریخ, فهرست تمام تاریخ‌های الگو در پیش‌نمایش تکرار شیفت, شمارش شیفت‌های انتخاب‌شده در پیش‌نمایش و دکمه ثبت, ثبت فقط شیفت‌های تیک‌خورده در برنامه تکراری, انتخاب دستی شیفت‌هایی که پس از به‌روزرسانی تازه آزاد شده‌اند, بازبینی تاریخ‌ها و ثبت دوباره پس از تداخل یکی از انتخاب‌ها, انتخاب جداگانه همکارها در تاریخ‌های تکرار شیفت, تکرار روزهای انتخابی در هفته‌های یکی‌درمیان (+19 more)

### Community 96 - "اعلام عدم حضور و حل تعارض"
Cohesion: 0.12
Nodes (17): تکرار عدم حضور با بازه و دلیل فرم اصلی, کنار گذاشتن نوبت هم‌پوشان با عدم حضور قبلی, ثبت نوبت هم‌زمان با شیفت و نمایش آن در تداخل‌ها, ثبت عدم حضور شخصی هفتگی یا یک هفته در میان, فهرست تداخل پاره‌های فعال و باز کردن فرم بررسی کنار تقویم, چهار صف درخواست عدم حضور, اعلام عدم حضور برای یک یا چند روز کامل با تاریخ پایان فراگیر, اعلام عدم حضور برای بازه ساعتی (+9 more)

### Community 102 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 110 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 123 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 126 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 128 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 133 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 134 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 138 - "tasks/run.sh"
Cohesion: 0.20
Nodes (8): ABI_TASK_QA_CONTAINER, ABI_TASK_QA_DIR, ABI_TASK_QA_PASSWORD, NEXT_TELEMETRY_DISABLED, PAYLOAD_SECRET, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 145 - "shifts/run.sh"
Cohesion: 0.25
Nodes (7): ABI_SHIFT_TEST_CONTAINER, DATABASE_URL, PAYLOAD_SECRET, POSTGRES_PASSWORD, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 146 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.25
Nodes (7): امنیت، به زبان ساده, برنامه شیفت‌ها, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

### Community 147 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 153 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 154 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 155 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 158 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 72 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 83 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 86 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 101 - "Design language v2 doc"
Cohesion: 0.13
Nodes (14): packages/tokens (colour/type/space/motion tokens), کارت حضور با یک اقدام متناسب با آخرین ثبت, نمایشگر صندوق با کد و زمان باقی‌مانده, زمان باقی‌مانده کد صندوق بر اساس ساعت سرور, پیام صبر برای کد بعدی نزدیک پایان اعتبار, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next) (+6 more)

### Community 109 - "راهنمای کارها و یادداشت‌ها"
Cohesion: 0.12
Nodes (16): Selectable task text and separate response control, فعالیت امروز برای برگرداندن انجام فردی یا خواندن یادداشت, برای تو و جدایی کارهای باز از یادداشت‌ها, ثبت انجام کار داوطلبانه و به‌روزرسانی وضعیت گروه, ثبت کار و گرفتن امتیاز بعد از مهلت، همراه برچسب با تأخیر, بازبینی فهرست تازه وقتی برنامه پیش از ارسال عوض شده, انتخاب گیرندگان بر اساس تاریخ، بازه واقعی و عنوان شغلی, بسته شدن نوبت کار داوطلبانه برای گروه پس از اولین ثبت تأییدشده (+8 more)

### Community 113 - "گزارش فردی کارکرد ماه"
Cohesion: 0.14
Nodes (15): بازگشت به گزارش در ردیف بخش‌های کارکرد, برچسب اختلاف موقت در جزئیات روز و یادداشت جمع اختلاف روزها, کارکرد روزها با رسید و سابقه بررسی, برگ کارکرد ماه با الگوی اتاق آمار, نمایش میزان حضور تأییدشده کنار مدت کامل پاره, پیوند نوبت‌های همان بازه از گزارش فردی, هشدار کنار پاره و دسترسی به فیلتر نیازمند تطبیق ساعت شیفت, محدوده نوبت‌ها برای تغییر بین بازه گزارش و همه ماه‌ها (+7 more)

### Community 139 - "پیشنهاد چیدمان"
Cohesion: 0.22
Nodes (4): بازبینی هم‌زمانی و ثبت تراکنشی پیشنهادهای پذیرفته‌شده, ویرایش نیاز ثبت‌شده در «نیروی لازم», پیشنهاد چیدمان, فهرست نیازهای قابل ویرایش پیش از فرم نیروی لازم

### Community 140 - "Task board and employee task interactions"
Cohesion: 0.20
Nodes (8): Task board disclosures for recipient progress, advanced filters and ranking, Same-day links between the shift calendar and task board, Individual completion undo with focus returned to the completion key, Recipient review when the schedule changes before sending, Night composer sheet with persistent send key, keyboard choice groups, and exact recipient preview, Jalali deadlines, Tehran clock, deadline sorting and late text, Actual work segments for task targeting and filtering, Task board and employee task interactions

### Community 50 - "راهنمای کارکنان (Staff guide)"
Cohesion: 0.10
Nodes (33): First-party analytics (no cookies, GPC/DNT respected, retention purge), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), DailyStats (nightly rollup of raw events), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+25 more)

### Community 53 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.10
Nodes (22): CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+14 more)

### Community 65 - "گزارش کارکرد ماه شمسی"
Cohesion: 0.08
Nodes (28): کارکرد از نوبت‌های بسته و تأییدشده, ذخیره نشدن مختصات گوشی و کد صندوق در رسید حضور, نیازمند بررسی برای نوبت منتظر تأیید یا خروج فراموش‌شده, بازگشت از صف حضور با حفظ همکار و روز پایان گزارش, انتخاب میان همه نوبت‌های مجاز و نوبت‌های همکار در بازه گزارش, کد شش‌رقمی حضور صندوق, چرخش یک‌دقیقه‌ای کد شش‌رقمی صندوق, شمارش اعتبار باقی‌مانده کد صندوق بر اساس زمان سرور (+20 more)

### Community 67 - "پنل پیشنهاد چیدمان"
Cohesion: 0.08
Nodes (23): ساعت آغاز ثابت سایر پیشنهادها, محاسبه پوشش امروز از ساعت نشان‌داده‌شده, تعداد لازم، در برنامه، پیشنهادی و کمبود باقی‌مانده هر بازه, پیشنهاد و کمبود نیروی روز باز, نام همکارهای دارای عدم حضور زیر بازه مرتبط, تعداد لازم، در برنامه، پیشنهادی و وضعیت باقی‌مانده در یک ردیف, پنل پیشنهاد چیدمان, فهرست شیفت‌های پیشنهادی (+15 more)

### Community 84 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.09
Nodes (17): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), باجه بلیت بازی با بلیت جداگانه هر نفر, اتاقک شنیدن (listening booth: voice moderation stamps), میز کار منو (menu workbench: category stamps, item cards, guest preview) (+9 more)

### Community 85 - "برنامه شیفت‌ها"
Cohesion: 0.11
Nodes (19): تقویم افقی یک‌روزه شیفت‌ها با یک ردیف برای هر همکار, پیش‌نویس شیفت از لمس یا کشیدن روی زمان خالی, محور شیفت از ۰۰:۰۰ راست تا ۲۴:۰۰ چپ و نام‌های ثابت, جمع ساعات برنامه‌ریزی‌شده روز کنار نام همکار, دفتر برنامه شیفت‌ها, حفظ روز و همکار انتخاب‌شده با جابه‌جایی بین تقویم، ورود و خروج و کارکرد ماه, جای ثابت دکمه امروز کنار تاریخ, تقویم روزانه با ردیف هر همکار، محور راست به چپ و افزودن کنار نام (+11 more)

### Community 92 - "درخواست‌های جاری و آینده، تداخل‌ها، ردشده‌ها و روزهای گذشته تیم"
Cohesion: 0.12
Nodes (16): رسید بازه اصلی، بازه‌های ردشده و بازه‌های باقی‌مانده در زمان تصمیم, تاریخ، تصمیم‌گیرنده و دلیل در رسید ردشده‌ها, ثبت تراکنشی شیفت و تصمیم درباره محدوده عدم حضور, اثر رد کامل وقتی پاره‌های شیفت تمام درخواست را می‌پوشانند, حفظ عدم حضور در فاصله بین پاره‌ها و روزهای دیگر, انتخاب صریح رد کل درخواست با وجود زمان باقی‌مانده, نمایش جداگانه بازه اصلی، ردشده و باقی‌مانده در کارت تصمیم, نمایش نتیجه رد عدم حضور در تقویم شخصی (+8 more)

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **144 isolated node(s):** `رفتن به ماه شروع رسید اصلاح‌شده بعد از زدن پیوند`, `برگرداندن آخرین تغییر ثبت‌شده در تکرار عدم حضور`, `برگردون برای همان نوبت‌های جابه‌جا یا لغوشده`, `تداخل ساعت جابه‌جایی با نوبت شبانه‌ای که تیک آن برداشته شده است`, `روز امروز یا روز آغاز درخواست در تقویمِ بدون تداخل باقی‌مانده` (+139 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1364 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `MenuDesk.tsx`, `getPayloadClient`, `next.config.ts`, `TasksRoom.tsx`, `MusicRoom.tsx`, `proxy.ts`, `MenuExperience.tsx`, `DieCard.tsx`, `security.ts`, `react`, `read.ts`, `Gramophone.tsx`, `counter/actions.ts`, `Tapes.tsx`, `Stats.tsx`, `RecordFlow.tsx`, `[locale]/layout.tsx`, `TableRoom.tsx`, `home/data.ts`, `WritingDesk.tsx`, `AttendanceForms.tsx`, `[locale]/page.tsx`, `journal/[slug]/page.tsx`, `serverErrors.ts`, `apps_web_src_payload_types`, `menu/queries.ts`, `server-only`, `ItemSheet.tsx`, `error.tsx`, `[...rest]/page.tsx`, `members/server.ts`, `ForYou.tsx`, `contracts/src/index.ts`, `[locale]/menu/page.tsx`, `AttendanceMonth.tsx`, `llms.ts`, `ItemRow.tsx`, `revalidate.ts`, `MyCard.tsx`, `shifts/actions.ts`, `counter/layout.tsx`, `passes.ts`, `ShopWindow.tsx`, `web/package.json`, `route.tsx`, `PhoneCorner.tsx`, `notes.ts`, `toFaDigits`, `EngineRoom.tsx`, `engine/server.ts`, `SurveyRunner.tsx`, `tasks/actions.ts`, `SailNav.tsx`, `WaysTable.tsx`, `engine/page.tsx`, `(payload)/layout.tsx`, `KeyArt.tsx`, `Rail.tsx`, `AttendanceDesk.tsx`, `SiteFooter.tsx`, `counter/me/page.tsx`, `shifts/page.tsx`, `SectionGate`, `track`, `counter/page.tsx`, `SurveyDesk.tsx`, `surveys/queries.ts`, `KeyBoard.tsx`?**
  _High betweenness centrality (0.156) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `actor()` (e.g. with `shifts/attendance.test.ts` and `as()`) actually correct?**
  _`actor()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `رفتن به ماه شروع رسید اصلاح‌شده بعد از زدن پیوند`, `برگرداندن آخرین تغییر ثبت‌شده در تکرار عدم حضور`, `برگردون برای همان نوبت‌های جابه‌جا یا لغوشده` to the rest of the system?**
  _144 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `MenuDesk.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.037644787644787646 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `MenuDesk.tsx`, `getPayloadClient`, `TasksRoom.tsx`, `MusicRoom.tsx`, `faNum`, `Insights.tsx`, `DieCard.tsx`, `MenuExperience.tsx`, `SurveyResults.tsx`, `next`, `absenceSeries.ts`, `Gramophone.tsx`, `counter/actions.ts`, `games.ts`, `Tapes.tsx`, `Stats.tsx`, `SignboardRoom.tsx`, `RecordFlow.tsx`, `[locale]/layout.tsx`, `timelineLogic.ts`, `TableRoom.tsx`, `WritingDesk.tsx`, `AttendanceForms.tsx`, `[locale]/page.tsx`, `journal/[slug]/page.tsx`, `ItemSheet.tsx`, `menu/queries.ts`, `server-only`, `error.tsx`, `PageLoading`, `ForYou.tsx`, `shifts/contract.ts`, `AttendanceMonth.tsx`, `llms.ts`, `ItemRow.tsx`, `PricesRoom.tsx`, `TodayBoard.tsx`, `MyCard.tsx`, `counter/layout.tsx`, `ShopWindow.tsx`, `web/package.json`, `route.tsx`, `PhoneCorner.tsx`, `Composer.tsx`, `EngineRoom.tsx`, `SurveyRunner.tsx`, `tasks/actions.ts`, `SailNav.tsx`, `WaysTable.tsx`, `engine/page.tsx`, `(payload)/layout.tsx`, `trayStore.ts`, `Rail.tsx`, `SiteFooter.tsx`, `shifts/page.tsx`, `track`, `RepeatShift.tsx`, `SurveyDesk.tsx`, `KeyBoard.tsx`, `HomeInstall.tsx`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **Should `react` be split into smaller, more focused modules?**
  _Cohesion score 0.07403846153846154 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._