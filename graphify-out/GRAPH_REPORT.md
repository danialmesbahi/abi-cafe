# Graph Report - Abi Cafe  (2026-12-08)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 4614 nodes · 13652 edges · 177 communities (157 shown, 20 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 227 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `aea86a66`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- @payloadcms/db-postgres
- shifts/data.test.ts
- TasksRoom.tsx
- Gramophone.tsx
- Booth.tsx
- CoverageDesk.tsx
- shifts/actions.ts
- src/constants.ts
- timelineLogic.ts
- skins.ts
- security.ts
- getPayloadClient
- MenuExperience.tsx
- next
- [locale]/layout.tsx
- MusicRoom.tsx
- PhoneCorner.tsx
- TableRoom.tsx
- SignboardRoom.tsx
- useToast
- series.ts
- members/server.ts
- games.ts
- [locale]/menu/page.tsx
- site.ts
- PricesRoom.tsx
- keys.ts
- ItemSheet.tsx
- @playwright/test
- Shell.tsx
- ForYou.tsx
- ItemRow.tsx
- PageLoading
- read.ts
- دفتر برنامه شیفت‌ها
- ShopWindow.tsx
- WritingDesk.tsx
- identity/access.ts
- TicketBooth.tsx
- TodayBoard.tsx
- time.ts
- گزارش کارکرد ماه شمسی
- CLAUDE.md (project instructions for Claude)
- web/package.json
- journal/[slug]/page.tsx
- toFaDigits
- RecordFlow.tsx
- payload.config.ts
- Tapes.tsx
- revalidate.ts
- apps_web_src_payload_types
- season.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- menu/queries.ts
- surveys/queries.ts
- preview-main.mjs
- Stats.tsx
- CashierDisplay.tsx
- کارکرد روزها با رسید و سابقه بررسی
- [locale]/page.tsx
- jalali.ts
- faNum
- instagramFeed.ts
- persian.ts
- demo-voices.ts
- Voices.ts
- راهنمای کارکنان (Staff guide)
- tehranDate
- Dooz.ts
- absenceSeries.ts
- Task board and employee task interactions
- seed.ts
- menu/[slug]/page.tsx
- SiteFooter.tsx
- پنل پیشنهاد چیدمان
- dependencies
- boot.ts
- contracts/src/index.ts
- room.spec.ts
- (payload)/layout.tsx
- MyCard.tsx
- Architecture doc
- inkCenter.ts
- trayStore.ts
- Hall
- engine/sections.ts
- compilerOptions
- engine/server.ts
- scripts
- qr.ts
- engine/page.tsx
- ref_vitest
- SectionGate
- contracts/package.json
- GamesApp.tsx
- counter/actions.ts
- محدوده پیش‌فرض «فقط زمان تداخل»
- مدیریت تکرار از نوار یک شیفت تکرارشونده
- RepeatShift.tsx
- games/package.json
- ref_node_fs
- tasks/actions.ts
- اعلام عدم حضور و حل تعارض
- tokens/src/index.ts
- payload
- counter/me/page.tsx
- validDay
- react
- mobile.spec.ts
- Dooz
- pwa.ts
- SeasonFeature.tsx
- persianText.ts
- views.tsx
- compilerOptions
- track
- shifts/access.ts
- مدیریت تکرار برای جابه‌جایی یا لغو نوبت‌های آینده
- Hall.ts
- passes.ts
- browser.sh
- addMonths
- read.mjs
- update.sh
- StaffNotes.ts
- proxy.ts
- voice.spec.ts
- next.config.ts
- Posts.ts
- سرور آنلاین سایت (در حال ساخت)
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- Insights.tsx
- holds
- dependencies
- کارت جزئیات کنار نوار شیفت
- home/data.ts
- برنامه شیفت‌ها
- realMenu.ts
- tasks/run.sh
- surveys/data.ts
- devDependencies
- shifts/run.sh
- موتورخانه: پنل خصوصی توسعه‌دهنده
- tokens/package.json
- 20261031_015100_v26_cup_layers.ts
- نیاز به تطبیق ورود یا خروج در صورت پوشش ناقص پاره مربوط
- راهنمای کارها و یادداشت‌ها
- باز کردن پاره واقعی هم‌زمان در فرم همان صفحه
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- SeriesDesk
- CafeTables.ts
- scripts
- چیدمان و کمبودهای روز انتخاب‌شده
- ping/route.ts
- CupArt.tsx
- phone.cjs
- AbsenceEditor
- MenuDesk.tsx
- DayBook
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
- SeasonLayer.tsx
- acceptPlan
- serverErrors.ts

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 183 edges
2. `toFaDigits()` - 173 edges
3. `next` - 148 edges
4. `react` - 137 edges
5. `actor()` - 86 edges
6. `faNum()` - 82 edges
7. `say()` - 69 edges
8. `tehranDate()` - 65 edges
9. `@payloadcms/db-postgres` - 63 edges
10. `payload` - 63 edges

## Surprising Connections (you probably didn't know these)
- `undoSeriesChange()` --semantically_similar_to--> `بازگردانی تغییرات نوبت‌های ثبت‌شده در مدیریت تکرار`  [INFERRED] [semantically similar]
  apps/web/src/modules/shifts/series.ts → docs/design-language.md
- `applySeriesChange()` --semantically_similar_to--> `لغو فقط نوبت‌های تیک‌خورده برنامه تکراری`  [INFERRED] [semantically similar]
  apps/web/src/modules/shifts/series.ts → docs/staff-guide-fa.md
- `previewSeries()` --semantically_similar_to--> `فهرست تمام تاریخ‌های الگو در پیش‌نمایش تکرار شیفت`  [INFERRED] [semantically similar]
  apps/web/src/modules/shifts/series.ts → docs/design-language.md
- `previewSeriesChange()` --semantically_similar_to--> `بررسی انتخاب‌ها با شیفت‌های باقی‌مانده در زمان فعلی`  [INFERRED] [semantically similar]
  apps/web/src/modules/shifts/series.ts → docs/design-language.md
- `saveSeries()` --semantically_similar_to--> `ثبت فقط شیفت‌های تیک‌خورده در برنامه تکراری`  [INFERRED] [semantically similar]
  apps/web/src/modules/shifts/series.ts → docs/staff-guide-fa.md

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

## Communities (177 total, 20 thin omitted)

### Community 0 - "@payloadcms/db-postgres"
Cohesion: 0.03
Nodes (5): down(), up(), up(), migrations, @payloadcms/db-postgres

### Community 1 - "shifts/data.test.ts"
Cohesion: 0.11
Nodes (46): down(), up(), Staff, applyAbsenceSeries(), prepareChange(), issueAbsenceUndo(), AbsenceInput, ShiftInput (+38 more)

### Community 2 - "TasksRoom.tsx"
Cohesion: 0.06
Nodes (72): tehranDayLine(), Avatar(), ChevronIcon(), MonthlyRanking(), TrophyIcon(), AudienceSelection, BoardFilters, BoardSort (+64 more)

### Community 3 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 4 - "Booth.tsx"
Cohesion: 0.06
Nodes (59): matchScore(), ExitIcon(), Leave(), LogoutKey(), Toast, useDialog(), decideVoiceAction(), RATES (+51 more)

### Community 5 - "CoverageDesk.tsx"
Cohesion: 0.12
Nodes (23): readCoverageAction(), weekdays, CoverageDesk(), cancelNeed(), change(), clearNeed(), fillNeed(), load() (+15 more)

### Community 6 - "shifts/actions.ts"
Cohesion: 0.09
Nodes (50): acceptCoverageAction(), applyAbsenceSeriesAction(), change(), coverageNeedAction(), createTeamShiftsAction(), deleteAbsenceAction(), deleteShiftAction(), previewAbsenceRepeatAction() (+42 more)

### Community 7 - "src/constants.ts"
Cohesion: 0.08
Nodes (43): getSource(), FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE (+35 more)

### Community 8 - "timelineLogic.ts"
Cohesion: 0.11
Nodes (34): CalendarBarActions(), action(), dismiss(), Icon(), icons, Props, calendarDay(), add() (+26 more)

### Community 9 - "skins.ts"
Cohesion: 0.16
Nodes (14): SkinPicker(), Ink, INKS, categorySkin(), FOLLOW_CATEGORY, FOLLOW_INK, INK_SKIN, isSkin() (+6 more)

### Community 10 - "security.ts"
Cohesion: 0.11
Nodes (45): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), DELETE() (+37 more)

### Community 11 - "getPayloadClient"
Cohesion: 0.10
Nodes (62): getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+54 more)

### Community 12 - "MenuExperience.tsx"
Cohesion: 0.06
Nodes (48): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, Answer (+40 more)

### Community 13 - "next"
Cohesion: 0.06
Nodes (54): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+46 more)

### Community 14 - "[locale]/layout.tsx"
Cohesion: 0.09
Nodes (27): generateMetadata(), SiteLayout(), viewport, defaultLocale, isLocale(), Locale, localeMeta, locales (+19 more)

### Community 15 - "MusicRoom.tsx"
Cohesion: 0.06
Nodes (59): CrateRecord, Cover(), Deck(), Dots(), Incoming, inView(), len(), measure() (+51 more)

### Community 16 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 17 - "TableRoom.tsx"
Cohesion: 0.09
Nodes (37): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), Drizzle, getTables() (+29 more)

### Community 18 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+29 more)

### Community 19 - "useToast"
Cohesion: 0.12
Nodes (22): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, setNameAction(), Eye() (+14 more)

### Community 20 - "series.ts"
Cohesion: 0.15
Nodes (25): SeriesCommand, SeriesSelectionMode, SeriesVersion, applySeriesChange(), ChangeRow, envelope(), inspect(), issueUndo() (+17 more)

### Community 21 - "members/server.ts"
Cohesion: 0.07
Nodes (43): dynamic, MePage(), metadata, MyCard(), codeHashOf(), CodeResult, CONSENT_VERSION, currentMember() (+35 more)

### Community 22 - "games.ts"
Cohesion: 0.11
Nodes (31): centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO(), MarkX() (+23 more)

### Community 23 - "[locale]/menu/page.tsx"
Cohesion: 0.08
Nodes (39): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+31 more)

### Community 24 - "site.ts"
Cohesion: 0.12
Nodes (21): GET(), revalidate, GET(), revalidate, robots(), pending, pingIndexNow(), send() (+13 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (36): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+28 more)

### Community 26 - "keys.ts"
Cohesion: 0.11
Nodes (20): audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL, Users (+12 more)

### Community 27 - "ItemSheet.tsx"
Cohesion: 0.10
Nodes (29): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+21 more)

### Community 28 - "@playwright/test"
Cohesion: 0.08
Nodes (13): [path = '/', name = 'page'], pages, OWNED, codes, tag, adminApi(), BASE, isOn() (+5 more)

### Community 29 - "Shell.tsx"
Cohesion: 0.11
Nodes (26): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+18 more)

### Community 30 - "ForYou.tsx"
Cohesion: 0.10
Nodes (41): FocusRequest, ForYou(), change(), Mark(), TaskGroup(), TaskRow(), useDeadlineClock(), ConfirmedMark (+33 more)

### Community 31 - "ItemRow.tsx"
Cohesion: 0.15
Nodes (28): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+20 more)

### Community 32 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 33 - "read.ts"
Cohesion: 0.09
Nodes (50): down(), up(), readAttendanceMonthAction(), readAttendanceQueueAction(), readDutyPlansAction(), AttendanceDesk(), Params, selectedPerson() (+42 more)

### Community 34 - "دفتر برنامه شیفت‌ها"
Cohesion: 0.14
Nodes (14): تقویم افقی یک‌روزه شیفت‌ها با یک ردیف برای هر همکار, پیش‌نویس شیفت از لمس یا کشیدن روی زمان خالی, محور شیفت از ۰۰:۰۰ راست تا ۲۴:۰۰ چپ و نام‌های ثابت, جمع ساعات برنامه‌ریزی‌شده روز کنار نام همکار, دفتر برنامه شیفت‌ها, حفظ روز و همکار انتخاب‌شده با جابه‌جایی بین تقویم، ورود و خروج و کارکرد ماه, جای ثابت دکمه امروز کنار تاریخ, تقویم روزانه با ردیف هر همکار، محور راست به چپ و افزودن کنار نام (+6 more)

### Community 35 - "ShopWindow.tsx"
Cohesion: 0.19
Nodes (17): Window, glide(), PageMap(), Part, sectionLabel(), Status, FIELDS, Picker() (+9 more)

### Community 36 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (44): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+36 more)

### Community 37 - "identity/access.ts"
Cohesion: 0.15
Nodes (16): guardFields(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf(), DAILY (+8 more)

### Community 38 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (33): SECURE_COOKIES, issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf() (+25 more)

### Community 39 - "TodayBoard.tsx"
Cohesion: 0.08
Nodes (32): FA, faWord(), haystack, latinWord(), skeletons(), Sheet(), Board, BoardCategory (+24 more)

### Community 40 - "time.ts"
Cohesion: 0.13
Nodes (25): durationErrors, reviewInstant(), positionMessage, PositionResult, spanDuration(), DutyPlan, Entry, compareShifts() (+17 more)

### Community 41 - "گزارش کارکرد ماه شمسی"
Cohesion: 0.08
Nodes (29): کارکرد از نوبت‌های بسته و تأییدشده, ذخیره نشدن مختصات گوشی و کد صندوق در رسید حضور, نیازمند بررسی برای نوبت منتظر تأیید یا خروج فراموش‌شده, بازگشت از صف حضور با حفظ همکار و روز پایان گزارش, انتخاب میان همه نوبت‌های مجاز و نوبت‌های همکار در بازه گزارش, کد شش‌رقمی حضور صندوق, چرخش یک‌دقیقه‌ای کد شش‌رقمی صندوق, شمارش اعتبار باقی‌مانده کد صندوق بر اساس زمان سرور (+21 more)

### Community 42 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.09
Nodes (24): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), CLAUDE.md (project instructions for Claude), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333) (+16 more)

### Community 43 - "web/package.json"
Cohesion: 0.06
Nodes (32): description, devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react (+24 more)

### Community 44 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (31): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+23 more)

### Community 45 - "toFaDigits"
Cohesion: 0.08
Nodes (55): toFaDigits(), Dropdown(), HOURS, QUARTERS, TimePick(), usePhone(), readClockAction(), stampAttendanceAction() (+47 more)

### Community 46 - "RecordFlow.tsx"
Cohesion: 0.11
Nodes (20): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+12 more)

### Community 47 - "payload.config.ts"
Cohesion: 0.06
Nodes (30): AnalyticsEvents, closed, EngineLog, EngineRoom, GamePasses, MEDIA_KEYS, notifyVoiceTask, purgeAnalyticsTask (+22 more)

### Community 48 - "Tapes.tsx"
Cohesion: 0.10
Nodes (39): formatDayMonth(), formatDuration(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice (+31 more)

### Community 49 - "revalidate.ts"
Cohesion: 0.11
Nodes (25): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+17 more)

### Community 50 - "apps_web_src_payload_types"
Cohesion: 0.11
Nodes (34): AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+26 more)

### Community 51 - "season.ts"
Cohesion: 0.22
Nodes (19): jalaliDayMonth(), toJalali(), fa(), LENGTHS, SeasonDraft, SeasonPicker(), SeasonsView(), getBoard() (+11 more)

### Community 52 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.07
Nodes (23): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, member-sessions (abi_member cookie, 180 days) (+15 more)

### Community 53 - "menu/queries.ts"
Cohesion: 0.07
Nodes (37): NEW, ChoiceGroupVM, Menu, DIET_TAGS, DietTag, EMBLEM_ART, EMBLEMS, HOUR_RE (+29 more)

### Community 54 - "surveys/queries.ts"
Cohesion: 0.09
Nodes (31): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), HomeAsk() (+23 more)

### Community 55 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 56 - "Stats.tsx"
Cohesion: 0.08
Nodes (47): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+39 more)

### Community 57 - "CashierDisplay.tsx"
Cohesion: 0.18
Nodes (15): readCashierCodeAction(), respond(), reviewAttendanceAction(), saveAttendanceFenceAction(), saveDutyPlanAction(), save(), reviewTimeIssue(), CashierDisplay() (+7 more)

### Community 58 - "کارکرد روزها با رسید و سابقه بررسی"
Cohesion: 0.09
Nodes (21): ثبت ورود تازه بعد از خروج فراموش‌شده, تفکیک برچسب ساعت اصلاح‌شده و خروج ثبت‌شده توسط مدیر, سهم روز از نوبت شبانه کنار رسید کامل, اصلاح یا ابطال نوبت با سابقه تصمیم, دیدن رسید در کارکرد روز پس از تأیید، اصلاح یا ابطال, باز کردن تاریخ تازه اگر زمان اصلاح‌شده خارج بازه گزارش باشد, رسید با نمایش ساعت ورود و خروج کنار هم, بازگشت به گزارش در ردیف بخش‌های کارکرد (+13 more)

### Community 59 - "[locale]/page.tsx"
Cohesion: 0.10
Nodes (24): generateMetadata(), HomePage(), revalidate, ON_GRAMOPHONE, getRecords(), RecordVM, HarborHero(), HERO_ART (+16 more)

### Community 60 - "jalali.ts"
Cohesion: 0.25
Nodes (17): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+9 more)

### Community 61 - "faNum"
Cohesion: 0.09
Nodes (38): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+30 more)

### Community 62 - "instagramFeed.ts"
Cohesion: 0.07
Nodes (47): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), Album() (+39 more)

### Community 63 - "persian.ts"
Cohesion: 0.21
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), toLatinDigits(), weekday (+2 more)

### Community 64 - "demo-voices.ts"
Cohesion: 0.17
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+4 more)

### Community 65 - "Voices.ts"
Cohesion: 0.15
Nodes (13): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+5 more)

### Community 66 - "راهنمای کارکنان (Staff guide)"
Cohesion: 0.10
Nodes (29): ثبت‌های اخیر امتیاز کارهای همکار, هشدار کنار پاره و دسترسی به فیلتر نیازمند تطبیق ساعت شیفت, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), راهنمای کارکنان (Staff guide), نیازمند بررسی پس از گذشت ۱۶ ساعت یا ثبت ورود تازه پس از خروج فراموش‌شده, محدوده نوبت‌ها برای تغییر بین بازه گزارش و همه ماه‌ها (+21 more)

### Community 67 - "tehranDate"
Cohesion: 0.12
Nodes (23): dynamic, metadata, TasksPage(), tehranDate(), down(), up(), down(), up() (+15 more)

### Community 68 - "Dooz.ts"
Cohesion: 0.20
Nodes (11): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+3 more)

### Community 69 - "absenceSeries.ts"
Cohesion: 0.07
Nodes (50): compareSpans(), dayOf(), markMoveConflicts(), ownAbsences(), ownedBy(), prepareRepeat(), previewAbsenceRepeat(), previewAbsenceSeries() (+42 more)

### Community 70 - "Task board and employee task interactions"
Cohesion: 0.12
Nodes (14): کار فردی، داوطلبانه و یادداشت, Task board and employee task interactions, Selectable task text and separate response control, Task board disclosures for recipient progress, advanced filters and ranking, Same-day links between the shift calendar and task board, Individual completion undo with focus returned to the completion key, Recipient review when the schedule changes before sending, Night composer sheet with persistent send key, keyboard choice groups, and exact recipient preview (+6 more)

### Community 71 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), run() (+5 more)

### Community 72 - "menu/[slug]/page.tsx"
Cohesion: 0.29
Nodes (13): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, ItemPage(), TAG_LABEL, findItem(), itemPath() (+5 more)

### Community 73 - "SiteFooter.tsx"
Cohesion: 0.12
Nodes (24): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+16 more)

### Community 74 - "پنل پیشنهاد چیدمان"
Cohesion: 0.11
Nodes (15): ساعت آغاز ثابت سایر پیشنهادها, محاسبه پوشش امروز از ساعت نشان‌داده‌شده, تعداد لازم، در برنامه، پیشنهادی و کمبود باقی‌مانده هر بازه, پیشنهاد و کمبود نیروی روز باز, ویرایش نیاز ثبت‌شده در «نیروی لازم», پیشنهاد چیدمان, نام همکارهای دارای عدم حضور زیر بازه مرتبط, تعداد لازم، در برنامه، پیشنهادی و وضعیت باقی‌مانده در یک ردیف (+7 more)

### Community 75 - "dependencies"
Cohesion: 0.05
Nodes (40): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+32 more)

### Community 76 - "boot.ts"
Cohesion: 0.29
Nodes (11): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), Section, ensureEngine(), loadEngine() (+3 more)

### Community 77 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (19): deviceOf(), dynamic, POST(), attribute(), ANALYTICS_EVENTS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema (+11 more)

### Community 78 - "room.spec.ts"
Cohesion: 0.16
Nodes (10): assign(), barDetails(), calendarRow(), chooseRange(), copy(), editBar(), moreTools(), openDay() (+2 more)

### Community 79 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 80 - "MyCard.tsx"
Cohesion: 0.08
Nodes (29): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, Profile() (+21 more)

### Community 81 - "Architecture doc"
Cohesion: 0.13
Nodes (10): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit), Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log) (+2 more)

### Community 82 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 83 - "trayStore.ts"
Cohesion: 0.19
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 84 - "Hall"
Cohesion: 0.21
Nodes (5): clear(), Guest, Hall, isReadyGame(), GuestClaims

### Community 85 - "engine/sections.ts"
Cohesion: 0.12
Nodes (28): manifest(), lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT (+20 more)

### Community 86 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 87 - "engine/server.ts"
Cohesion: 0.24
Nodes (17): currentSessionId(), device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER() (+9 more)

### Community 88 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 89 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 90 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 91 - "ref_vitest"
Cohesion: 0.13
Nodes (13): token(), until(), wait(), states, fakeReq(), revalidateSite, runAfterChange(), sign() (+5 more)

### Community 92 - "SectionGate"
Cohesion: 0.18
Nodes (11): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+3 more)

### Community 93 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 94 - "GamesApp.tsx"
Cohesion: 0.14
Nodes (18): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+10 more)

### Community 95 - "counter/actions.ts"
Cohesion: 0.13
Nodes (37): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+29 more)

### Community 96 - "محدوده پیش‌فرض «فقط زمان تداخل»"
Cohesion: 0.12
Nodes (16): رسید بازه اصلی، بازه‌های ردشده و بازه‌های باقی‌مانده در زمان تصمیم, تاریخ، تصمیم‌گیرنده و دلیل در رسید ردشده‌ها, ثبت تراکنشی شیفت و تصمیم درباره محدوده عدم حضور, اثر رد کامل وقتی پاره‌های شیفت تمام درخواست را می‌پوشانند, حفظ عدم حضور در فاصله بین پاره‌ها و روزهای دیگر, انتخاب صریح رد کل درخواست با وجود زمان باقی‌مانده, نمایش جداگانه بازه اصلی، ردشده و باقی‌مانده در کارت تصمیم, نمایش نتیجه رد عدم حضور در تقویم شخصی (+8 more)

### Community 97 - "مدیریت تکرار از نوار یک شیفت تکرارشونده"
Cohesion: 0.11
Nodes (19): تکرار روزهای انتخابی در هفته‌های یکی‌درمیان, ثبت گروهی تاریخ‌های تیک‌خورده پس از بررسی دوباره هم‌زمانی, ویرایش هر نوبت تکراری مانند شیفت عادی, برگرداندن کل ثبت گروهی شیفت‌های تکراری, پیش‌نمایش روزهای قابل ثبت و دارای تداخل, الگوی روزانه یا هفتگی، روزهای هفته و تاریخ پایان تکرار, محدوده نوبت‌های آینده از روز نوار برای همین همکار یا همه همکارهای برنامه, حفظ نوبت‌های شروع‌شده و جداگانه ویرایش‌شده در مدیریت تکرار (+11 more)

### Community 98 - "RepeatShift.tsx"
Cohesion: 0.29
Nodes (12): previewSeriesAction(), AllCheckbox(), assignmentKey(), availableForDay(), patternOptions, patterns, Props, RepeatShift() (+4 more)

### Community 99 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 100 - "ref_node_fs"
Cohesion: 0.16
Nodes (3): stamp, requireTestCluster(), port

### Community 101 - "tasks/actions.ts"
Cohesion: 0.18
Nodes (18): activeRecipients(), CreatedNote, createNoteAction(), editNoteTextAction(), fresh(), noteText(), ShiftSelection, validIds() (+10 more)

### Community 102 - "اعلام عدم حضور و حل تعارض"
Cohesion: 0.12
Nodes (18): فهرست تداخل پاره‌های فعال و باز کردن فرم بررسی کنار تقویم, چهار صف درخواست عدم حضور, اعلام عدم حضور برای یک یا چند روز کامل با تاریخ پایان فراگیر, اعلام عدم حضور برای بازه ساعتی, انتخاب همه همکاران یا درخواست‌های من, ویرایش یا حذف عدم حضور آینده خود, اعلام عدم حضور و حل تعارض, خلاصه تاریخ و دلیل و دکمه ثابت ثبت عدم حضور (+10 more)

### Community 103 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 104 - "payload"
Cohesion: 0.12
Nodes (15): Item, MEALS, formatSlug(), slugField(), Authors, group, JournalCategories, Tags (+7 more)

### Community 105 - "counter/me/page.tsx"
Cohesion: 0.08
Nodes (43): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+35 more)

### Community 106 - "validDay"
Cohesion: 0.24
Nodes (16): pickDay(), validDay(), deadlineDay, DeadlineValidation, Occurrence, oneOffCutoff(), optionalField(), parseTaskDeadline() (+8 more)

### Community 107 - "react"
Cohesion: 0.08
Nodes (51): AbsenceConflictDecision(), Conflict, Props, scopes, SpanList(), AbsenceDecisionTimes(), Props, AbsenceRepeatCallbacks (+43 more)

### Community 110 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 111 - "SeasonFeature.tsx"
Cohesion: 0.24
Nodes (12): Card(), houseCardClass, seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, two() (+4 more)

### Community 112 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 113 - "views.tsx"
Cohesion: 0.21
Nodes (14): BadgesView(), clamp(), Drag, FlavorView(), at(), Hours(), ink(), INK_HEX (+6 more)

### Community 114 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 115 - "track"
Cohesion: 0.11
Nodes (23): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), optedOut(), queue (+15 more)

### Community 116 - "shifts/access.ts"
Cohesion: 0.21
Nodes (17): absenceRead(), absenceRemainder, absenceSeriesMutation, canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule(), readStoppedAbsences (+9 more)

### Community 117 - "مدیریت تکرار برای جابه‌جایی یا لغو نوبت‌های آینده"
Cohesion: 0.12
Nodes (16): تاریخ‌گزین کوچک روز آغاز و پایان, کپی شیفت به روز دیگر همراه پاره‌ها و فاصله‌ها, ویرایش شیفت از منوی نوار و ورود دقیقه با صفحه‌کلید, ویرایش جداگانه شیفت‌های ثبت‌شده پیش از مدیریت تکرار, تبدیل ورودی ۸ و ۸۳۰ به ۰۸:۰۰ و ۰۸:۳۰ در فرم شیفت, حفظ نوبت‌های شروع‌شده یا جداگانه ویرایش‌شده, مدیریت تکرار برای جابه‌جایی یا لغو نوبت‌های آینده, همین شیفت برای همکار دیگر (+8 more)

### Community 118 - "Hall.ts"
Cohesion: 0.33
Nodes (5): GuestT, HallState, Invite, GAMES, @colyseus/schema

### Community 119 - "passes.ts"
Cohesion: 0.16
Nodes (19): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+11 more)

### Community 120 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 121 - "addMonths"
Cohesion: 0.16
Nodes (10): addMonths(), monthsRange(), move(), MONTH_THEMES, lastYear, MORE, now, OFF (+2 more)

### Community 122 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 123 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 124 - "StaffNotes.ts"
Cohesion: 0.18
Nodes (11): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes (+3 more)

### Community 125 - "proxy.ts"
Cohesion: 0.26
Nodes (11): sectionOfPath(), guestModeNow(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL (+3 more)

### Community 126 - "voice.spec.ts"
Cohesion: 0.40
Nodes (4): call(), created, photoFile, speak()

### Community 127 - "next.config.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 128 - "Posts.ts"
Cohesion: 0.18
Nodes (11): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+3 more)

### Community 129 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 130 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.08
Nodes (33): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), «منوی آبی» menu (coasters, tray, flavour map, die), Shared tray and card-dressed order slip, فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections (+25 more)

### Community 131 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 132 - "holds"
Cohesion: 0.13
Nodes (26): dynamic, KeysPage(), metadata, dynamic, metadata, ShiftPage(), carryCalendarContext(), ShiftView (+18 more)

### Community 133 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 134 - "کارت جزئیات کنار نوار شیفت"
Cohesion: 0.14
Nodes (12): جداسازی ویرایش همین نوبت و مدیریت تکرار عدم حضور در منوی نوار, کارت جزئیات کنار نوار شیفت, ویرایش همین شیفت در کارت جزئیات نوار شیفت, مدیریت تکرار در کارت جزئیات نوار شیفت, انتخاب نوبت تکرار با تاریخ و نام همکار در پیش‌نمایش مدیریت, بازگردانی تغییرات نوبت‌های ثبت‌شده در مدیریت تکرار, ساعت فعلی نوبت و ساعت پیشنهادی جابه‌جایی در پیش‌نمایش, پیش‌نمایش نوبت‌ها، محدوده همکارها و تاریخ آغاز تغییر تکرار (+4 more)

### Community 135 - "home/data.ts"
Cohesion: 0.24
Nodes (11): daysBetween(), relativeUrl(), getShelf(), idOf(), Pick, SeasonSheet, Shelf, thumb() (+3 more)

### Community 136 - "برنامه شیفت‌ها"
Cohesion: 0.20
Nodes (12): ثبت شیفت‌های تیک‌خورده برای همکار و تاریخ انتخاب‌شده, برگردون برای ثبت گروهی تکرار شیفت, ثبت فقط شیفت‌های تیک‌خورده در برنامه تکراری, انتخاب دستی شیفت‌هایی که پس از به‌روزرسانی تازه آزاد شده‌اند, بازبینی تاریخ‌ها و ثبت دوباره پس از تداخل یکی از انتخاب‌ها, تکرار شیفت پس از انتخاب همکار و ساعت, انتخاب جداگانه همکارها در تاریخ‌های تکرار شیفت, تداخل‌های این روز در تقویم شیفت‌ها (+4 more)

### Community 137 - "realMenu.ts"
Cohesion: 0.07
Nodes (22): main(), up(), DRAWN, SYRUP, importRealMenu(), Row, ShelfDoc, brand (+14 more)

### Community 138 - "tasks/run.sh"
Cohesion: 0.20
Nodes (8): ABI_TASK_QA_CONTAINER, ABI_TASK_QA_DIR, ABI_TASK_QA_PASSWORD, NEXT_TELEMETRY_DISABLED, PAYLOAD_SECRET, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 139 - "surveys/data.ts"
Cohesion: 0.11
Nodes (25): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), Bar(), fa(), MOOD_FA (+17 more)

### Community 140 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 141 - "shifts/run.sh"
Cohesion: 0.25
Nodes (7): ABI_SHIFT_TEST_CONTAINER, DATABASE_URL, PAYLOAD_SECRET, POSTGRES_PASSWORD, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 142 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.25
Nodes (7): امنیت، به زبان ساده, برنامه شیفت‌ها, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

### Community 143 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 144 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 145 - "نیاز به تطبیق ورود یا خروج در صورت پوشش ناقص پاره مربوط"
Cohesion: 0.33
Nodes (4): گزارش اختلاف شیفت شبانه زیر تاریخ شروع شیفت, مدت حضور تأییدشده در کنار طول کامل پاره, مقایسه حضور تأییدشده با بازه‌های شیفت, انتساب ورود و خروج پیوسته به اولین و آخرین پاره شیفت

### Community 146 - "راهنمای کارها و یادداشت‌ها"
Cohesion: 0.20
Nodes (10): مهلت یک‌باره یا روزانه، نزدیک‌ترین مهلت و دیرکرد, پیگیری کارها، وضعیت گیرندگان و گزارش روز, انتخاب روز و بازه کاری از تقویم شیفت‌ها, گیرندگان ثابت بر اساس فرد، نقش و برنامه واقعی شیفت‌ها, اصلاح متن و بازیابی کار بایگانی‌شده, راهنمای کارها و یادداشت‌ها, نوبت روزانه تهران و امتیاز کار, ثبت کار و گرفتن امتیاز بعد از مهلت، همراه برچسب با تأخیر (+2 more)

### Community 147 - "باز کردن پاره واقعی هم‌زمان در فرم همان صفحه"
Cohesion: 0.22
Nodes (10): درخواست‌های جاری و آینده, حفظ درخواست با تغییر ساعت شیفت, نمای درخواست‌های خود مدیر, حفظ زمان‌های دیگر با «فقط زمان تداخل», روزهای گذشته درخواست‌ها, انتخاب «کل درخواست» برای رد همه زمان‌های درخواست, رسید اصلی، بخش‌های ردشده و بخش‌های باقی‌مانده در «ردشده‌ها», صف «ردشده‌ها» و اطلاعات تصمیم (+2 more)

### Community 148 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 149 - "SeriesDesk"
Cohesion: 0.31
Nodes (7): applySeriesChangeAction(), previewSeriesChangeAction(), blockingIntervals(), intervals(), SeriesDesk(), showPreview(), submit()

### Community 150 - "CafeTables.ts"
Cohesion: 0.33
Nodes (6): forgetTableCodes(), CafeTables, CODE_RE, STATE_LABEL, TABLE_NAME_MAX, TABLE_STATES

### Community 151 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 152 - "چیدمان و کمبودهای روز انتخاب‌شده"
Cohesion: 0.22
Nodes (8): کلید به‌روزرسانی در سربرگ و پیش‌نمایش تازه در همان پنجره, افزودن یا ویرایش نیاز هم‌زمان با انتخاب عنوان، روز، ساعت و تعداد, به‌روزرسانی پیشنهادها و بازبینی دوباره قبل از ثبت, چیدمان و کمبودهای روز انتخاب‌شده, بررسی تعداد لازم، شیفت موجود، افراد پیشنهادی، کمبود و عدم حضور, بررسی دوباره نتیجه تازه پیش از ثبت پیشنهاد, انتخاب عنوان کاری پوشش نیرو از فهرست کارکنان, کمبود نیرو برای عنوان کاری بدون همکار ثبت‌شده

### Community 153 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 154 - "CupArt.tsx"
Cohesion: 0.32
Nodes (6): Bean(), Cube(), CupDiagram(), ING, TasteMeter(), INGREDIENTS

### Community 155 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 157 - "AbsenceEditor"
Cohesion: 0.33
Nodes (5): AbsenceEditor(), changeStartDay(), pick(), AbsenceRepeat(), rowStatus()

### Community 158 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (56): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), Desk, DeskCategory, DeskItem, DeskShelf (+48 more)

### Community 159 - "DayBook"
Cohesion: 0.40
Nodes (3): DayBook(), endMove(), move()

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **138 isolated node(s):** `کنار گذاشتن نوبت هم‌پوشان با عدم حضور قبلی`, `برگرداندن آخرین تغییر ثبت‌شده در تکرار عدم حضور`, `انتخاب دستی شیفت‌هایی که پس از به‌روزرسانی تازه آزاد شده‌اند`, `ABI_SHIFT_EPOCH`, `ABI_SHIFT_SUITE` (+133 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1359 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **20 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `TasksRoom.tsx`, `Gramophone.tsx`, `holds`, `CoverageDesk.tsx`, `shifts/actions.ts`, `src/constants.ts`, `security.ts`, `getPayloadClient`, `MenuExperience.tsx`, `[locale]/layout.tsx`, `MusicRoom.tsx`, `PhoneCorner.tsx`, `TableRoom.tsx`, `useToast`, `members/server.ts`, `[locale]/menu/page.tsx`, `site.ts`, `ItemSheet.tsx`, `Shell.tsx`, `ForYou.tsx`, `MenuDesk.tsx`, `ItemRow.tsx`, `read.ts`, `ShopWindow.tsx`, `WritingDesk.tsx`, `TicketBooth.tsx`, `time.ts`, `web/package.json`, `journal/[slug]/page.tsx`, `toFaDigits`, `RecordFlow.tsx`, `serverErrors.ts`, `revalidate.ts`, `apps_web_src_payload_types`, `Tapes.tsx`, `surveys/queries.ts`, `Stats.tsx`, `[locale]/page.tsx`, `faNum`, `instagramFeed.ts`, `tehranDate`, `menu/[slug]/page.tsx`, `SiteFooter.tsx`, `(payload)/layout.tsx`, `MyCard.tsx`, `engine/sections.ts`, `engine/server.ts`, `engine/page.tsx`, `SectionGate`, `GamesApp.tsx`, `counter/actions.ts`, `tasks/actions.ts`, `counter/me/page.tsx`, `react`, `SeasonFeature.tsx`, `views.tsx`, `track`, `passes.ts`, `proxy.ts`, `next.config.ts`?**
  _High betweenness centrality (0.176) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `actor()` (e.g. with `shifts/attendance.test.ts` and `tasks/data.test.ts`) actually correct?**
  _`actor()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `کنار گذاشتن نوبت هم‌پوشان با عدم حضور قبلی`, `برگرداندن آخرین تغییر ثبت‌شده در تکرار عدم حضور`, `انتخاب دستی شیفت‌هایی که پس از به‌روزرسانی تازه آزاد شده‌اند` to the rest of the system?**
  _138 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `@payloadcms/db-postgres` be split into smaller, more focused modules?**
  _Cohesion score 0.025091575091575093 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `TasksRoom.tsx`, `Insights.tsx`, `Booth.tsx`, `CoverageDesk.tsx`, `Gramophone.tsx`, `src/constants.ts`, `timelineLogic.ts`, `getPayloadClient`, `MenuExperience.tsx`, `next`, `[locale]/layout.tsx`, `MusicRoom.tsx`, `surveys/data.ts`, `TableRoom.tsx`, `SignboardRoom.tsx`, `useToast`, `PhoneCorner.tsx`, `games.ts`, `[locale]/menu/page.tsx`, `PricesRoom.tsx`, `ItemSheet.tsx`, `Shell.tsx`, `ForYou.tsx`, `MenuDesk.tsx`, `ItemRow.tsx`, `PageLoading`, `ShopWindow.tsx`, `WritingDesk.tsx`, `TicketBooth.tsx`, `TodayBoard.tsx`, `time.ts`, `web/package.json`, `journal/[slug]/page.tsx`, `toFaDigits`, `SeasonLayer.tsx`, `Brand.tsx`, `Tapes.tsx`, `RecordFlow.tsx`, `menu/queries.ts`, `surveys/queries.ts`, `Stats.tsx`, `CashierDisplay.tsx`, `[locale]/page.tsx`, `jalali.ts`, `faNum`, `menu/[slug]/page.tsx`, `SiteFooter.tsx`, `(payload)/layout.tsx`, `MyCard.tsx`, `trayStore.ts`, `engine/sections.ts`, `engine/page.tsx`, `GamesApp.tsx`, `counter/actions.ts`, `RepeatShift.tsx`, `tasks/actions.ts`, `counter/me/page.tsx`, `SeasonFeature.tsx`, `views.tsx`, `track`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **Should `shifts/data.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10714285714285714 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._