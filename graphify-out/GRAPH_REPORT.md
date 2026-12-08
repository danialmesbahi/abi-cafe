# Graph Report - Abi Cafe  (2026-12-08)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 4585 nodes · 13658 edges · 179 communities (163 shown, 16 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 225 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0c214619`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- @payloadcms/db-postgres
- shifts/data.test.ts
- TasksRoom.tsx
- Gramophone.tsx
- Booth.tsx
- CoverageDesk.tsx
- relativeUrl
- src/constants.ts
- timelineLogic.ts
- MenuDesk.tsx
- security.ts
- getPayloadClient
- MenuExperience.tsx
- session.ts
- [locale]/layout.tsx
- MusicRoom.tsx
- PhoneCorner.tsx
- TableRoom.tsx
- SignboardRoom.tsx
- next
- ShiftRoom.tsx
- members/server.ts
- games.ts
- menu/[slug]/page.tsx
- AttendanceMonth.tsx
- PricesRoom.tsx
- holds
- ItemSheet.tsx
- @playwright/test
- counter/layout.tsx
- ForYou.tsx
- ItemRow.tsx
- PageLoading
- read.ts
- برنامه شیفت‌ها
- ShopWindow.tsx
- WritingDesk.tsx
- payload
- TicketBooth.tsx
- TodayBoard.tsx
- shifts/actions.ts
- گزارش کارکرد ماه شمسی
- CLAUDE.md (project instructions for Claude)
- web/package.json
- journal/[slug]/page.tsx
- AttendanceForms.tsx
- RecordFlow.tsx
- payload.config.ts
- Tapes.tsx
- revalidate.ts
- apps_web_src_payload_types
- jalali.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- menu/queries.ts
- WaysTable.tsx
- preview-main.mjs
- Stats.tsx
- tags.ts
- کارکرد روزها با رسید و سابقه بررسی
- [locale]/page.tsx
- track
- Composer.tsx
- instagramFeed.ts
- surveys/data.ts
- toFaDigits
- Voices.ts
- راهنمای کارکنان (Staff guide)
- tehranDate
- Dooz.ts
- absenceSeries.ts
- راهنمای کارها و یادداشت‌ها
- seed.ts
- FlavorMap.tsx
- SiteFooter.tsx
- پنل پیشنهاد چیدمان
- dependencies
- state.ts
- contracts/src/index.ts
- [locale]/menu/page.tsx
- (payload)/layout.tsx
- MyCard.tsx
- find.ts
- inkCenter.ts
- trayStore.ts
- ipad.cjs
- EngineRoom.tsx
- compilerOptions
- engine/server.ts
- scripts
- qr.ts
- engine/page.tsx
- Browse.tsx
- SectionGate
- contracts/package.json
- player.ts
- counter/actions.ts
- محدوده پیش‌فرض «فقط زمان تداخل»
- مدیریت تکرار از نوار یک شیفت تکرارشونده
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- Hall.ts
- counter-music.spec.ts
- Sheet
- اعلام عدم حضور و حل تعارض
- KeyArt.tsx
- Posts.ts
- keys.ts
- deadline.ts
- react
- SurveyResults.tsx
- instagram.ts
- pwa.ts
- SeasonFeature.tsx
- persianText.ts
- faNum
- compilerOptions
- SailNav.tsx
- shifts/access.ts
- room.spec.ts
- DieCard.tsx
- passes.ts
- browser.sh
- HomeInstall.tsx
- read.mjs
- update.sh
- MeTaskScore.tsx
- proxy.ts
- InstagramShelf.tsx
- next.config.ts
- ref_vitest
- سرور آنلاین سایت (در حال ساخت)
- اتاق‌ها (staff rooms, one per door)
- Insights.tsx
- CashierDisplay.tsx
- dependencies
- کارت جزئیات کنار نوار شیفت
- منوی کوچک نوار شیفت و ساعت دقیق
- devDependencies
- ref_path
- tasks/run.sh
- surveys/queries.ts
- Booth
- shifts/run.sh
- موتورخانه: پنل خصوصی توسعه‌دهنده
- tokens/package.json
- phone.cjs
- FirstAsk.tsx
- Shell.tsx
- باز کردن پاره واقعی هم‌زمان در فرم همان صفحه
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- shot.mjs
- Task board and employee task interactions
- AbsenceConflictDecision.tsx
- tasks/actions.ts
- ping/route.ts
- sfx.ts
- دفتر برنامه شیفت‌ها
- app-icon.cjs
- CupArt.tsx
- import-music.ts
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
- kit.tsx
- shortCaption
- DayBook
- serverErrors.ts
- voices-unpublish.test.ts
- site.ts

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 183 edges
2. `toFaDigits()` - 176 edges
3. `next` - 148 edges
4. `react` - 137 edges
5. `actor()` - 86 edges
6. `faNum()` - 82 edges
7. `say()` - 69 edges
8. `tehranDate()` - 65 edges
9. `@payloadcms/db-postgres` - 63 edges
10. `payload` - 63 edges

## Surprising Connections (you probably didn't know these)
- `کلیدهای وضعیت درخواست و محدوده همکارها بالای فهرست` --conceptually_related_to--> `RequestsDesk()`  [INFERRED]
  docs/design-language.md → apps/web/src/modules/counter/rooms/shifts/RequestsDesk.tsx
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `روزهای متأثر از خروج جاافتاده با بازه احتمالی تا ۲۴ ساعت` --conceptually_related_to--> `summarize()`  [INFERRED]
  docs/attendance-fa.md → apps/web/src/modules/shifts/attendance/report.ts
- `ویرایش نیاز ثبت‌شده در «نیروی لازم»` --conceptually_related_to--> `changeNeed()`  [INFERRED]
  docs/attendance-fa.md → apps/web/src/modules/shifts/planWrites.ts
- `تداخل باز با پاره باقی‌مانده شیفت` --conceptually_related_to--> `absenceRequests()`  [INFERRED]
  docs/attendance-fa.md → apps/web/src/modules/shifts/requests.ts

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

## Communities (179 total, 16 thin omitted)

### Community 0 - "@payloadcms/db-postgres"
Cohesion: 0.02
Nodes (12): FIX, key(), Layers, up(), down(), up(), down(), up() (+4 more)

### Community 1 - "shifts/data.test.ts"
Cohesion: 0.10
Nodes (57): Staff, absenceImpact(), changeNeed(), readRequestReview(), absenceRequests(), applySeriesChange(), ChangeRow, envelope() (+49 more)

### Community 2 - "TasksRoom.tsx"
Cohesion: 0.06
Nodes (74): Avatar(), ChevronIcon(), MonthlyRanking(), TrophyIcon(), AudienceSelection, BoardFilters, BoardSort, BoardStatusFilter (+66 more)

### Community 3 - "Gramophone.tsx"
Cohesion: 0.12
Nodes (30): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+22 more)

### Community 4 - "Booth.tsx"
Cohesion: 0.09
Nodes (41): formatDuration(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton() (+33 more)

### Community 5 - "CoverageDesk.tsx"
Cohesion: 0.21
Nodes (14): acceptCoverageAction(), coverageNeedAction(), readCoverageAction(), CoverageDesk(), cancelNeed(), change(), clearNeed(), fillNeed() (+6 more)

### Community 6 - "relativeUrl"
Cohesion: 0.27
Nodes (12): dynamic, metadata, MusicPage(), relativeUrl(), getStoryBody(), getWritingDesk(), idOf(), Sheet (+4 more)

### Community 7 - "src/constants.ts"
Cohesion: 0.14
Nodes (26): Answers, Final(), Question(), Stage, SurveyRunner(), analyse(), fetchToken(), peaksFromLevels() (+18 more)

### Community 8 - "timelineLogic.ts"
Cohesion: 0.11
Nodes (33): CalendarBarActions(), action(), dismiss(), Icon(), icons, Props, calendarDay(), add() (+25 more)

### Community 9 - "MenuDesk.tsx"
Cohesion: 0.04
Nodes (74): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), CategoryDraft, CategoryDraftInput, deleteItemAction(), deleteShelfAction() (+66 more)

### Community 10 - "security.ts"
Cohesion: 0.10
Nodes (53): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), dynamic (+45 more)

### Community 11 - "getPayloadClient"
Cohesion: 0.16
Nodes (38): getPayloadClient, saveWindowAction(), deleteStoryAction(), deleteCategoryAction(), first(), saveCategoryAction(), saveItemAction(), saveMenuSignAction() (+30 more)

### Community 12 - "MenuExperience.tsx"
Cohesion: 0.10
Nodes (35): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MenuExperience(), MoodGlyph(), reduced() (+27 more)

### Community 13 - "session.ts"
Cohesion: 0.06
Nodes (60): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+52 more)

### Community 14 - "[locale]/layout.tsx"
Cohesion: 0.10
Nodes (26): generateMetadata(), SiteLayout(), viewport, defaultLocale, isLocale(), Locale, localeMeta, locales (+18 more)

### Community 15 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (47): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction(), TONES (+39 more)

### Community 16 - "PhoneCorner.tsx"
Cohesion: 0.13
Nodes (23): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+15 more)

### Community 17 - "TableRoom.tsx"
Cohesion: 0.08
Nodes (43): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), Drizzle, getTables() (+35 more)

### Community 18 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+29 more)

### Community 19 - "next"
Cohesion: 0.09
Nodes (27): dynamic, LoginPage(), metadata, safeNext(), dynamic, MePage(), metadata, LoginResult (+19 more)

### Community 20 - "ShiftRoom.tsx"
Cohesion: 0.07
Nodes (58): AbsenceEditor(), changeStartDay(), pick(), AbsenceSeriesDesk(), change(), createTeamShiftsAction(), deleteAbsenceAction(), deleteShiftAction() (+50 more)

### Community 21 - "members/server.ts"
Cohesion: 0.08
Nodes (36): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+28 more)

### Community 22 - "games.ts"
Cohesion: 0.08
Nodes (42): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+34 more)

### Community 23 - "menu/[slug]/page.tsx"
Cohesion: 0.16
Nodes (24): MenuPage(), generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, everything(), globalChange(), lastChange() (+16 more)

### Community 24 - "AttendanceMonth.tsx"
Cohesion: 0.13
Nodes (26): monthsRange(), Dropdown(), usePhone(), DayFilter, AttendanceDesk(), Params, selectedPerson(), Editor (+18 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (36): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+28 more)

### Community 26 - "holds"
Cohesion: 0.08
Nodes (30): SECURE_COOKIES, isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers() (+22 more)

### Community 27 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (39): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+31 more)

### Community 28 - "@playwright/test"
Cohesion: 0.11
Nodes (12): MONTH_THEMES, pages, adminApi(), isOn(), settled(), lastYear, MORE, now (+4 more)

### Community 29 - "counter/layout.tsx"
Cohesion: 0.11
Nodes (23): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+15 more)

### Community 30 - "ForYou.tsx"
Cohesion: 0.16
Nodes (29): FocusRequest, ForYou(), change(), Mark(), TaskGroup(), TaskRow(), useDeadlineClock(), ConfirmedMark (+21 more)

### Community 31 - "ItemRow.tsx"
Cohesion: 0.19
Nodes (16): needsChoice(), Pick, HourGlyph(), HourPicks(), beans(), ItemCard, beans(), ItemRow (+8 more)

### Community 32 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 33 - "read.ts"
Cohesion: 0.06
Nodes (70): down(), up(), readAttendanceMonthAction(), readAttendanceQueueAction(), readCashierCodeAction(), readClockAction(), readDutyPlansAction(), respond() (+62 more)

### Community 34 - "برنامه شیفت‌ها"
Cohesion: 0.15
Nodes (14): تقویم روزانه با ردیف هر همکار، محور راست به چپ و افزودن کنار نام, ثبت تاریخ‌های تیک‌خورده بعد از پیش‌نمایش تداخل‌ها, برگردون برای ثبت گروهی تکرار شیفت, تکرار شیفت پس از انتخاب همکار و ساعت, فهرست بازه‌ها برای دیدن ساعت دقیق شیفت‌های همان روز, تغییر دقیقه‌ای پاره با صفحه‌کلید و پیکان‌ها, تداخل‌های این روز در تقویم شیفت‌ها, تغییر پایان نوار با Shift و شروع نوار با Alt (+6 more)

### Community 35 - "ShopWindow.tsx"
Cohesion: 0.15
Nodes (23): daysBetween(), getShelf(), idOf(), Pick, Shelf, thumb(), Window, glide() (+15 more)

### Community 36 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (33): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+25 more)

### Community 37 - "payload"
Cohesion: 0.11
Nodes (25): guardFields(), GamePasses, allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+17 more)

### Community 38 - "TicketBooth.tsx"
Cohesion: 0.12
Nodes (31): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+23 more)

### Community 39 - "TodayBoard.tsx"
Cohesion: 0.12
Nodes (20): Board, BoardCategory, BoardItem, BoardShelf, AnnounceSheet(), Entry, Group, IDEAS (+12 more)

### Community 40 - "shifts/actions.ts"
Cohesion: 0.08
Nodes (38): Availability, memberAvailability(), ShiftMembers(), AbsenceInput, Rejection, SeriesCommand, SeriesPreview, SeriesUndo (+30 more)

### Community 41 - "گزارش کارکرد ماه شمسی"
Cohesion: 0.08
Nodes (28): کارکرد از نوبت‌های بسته و تأییدشده, ذخیره نشدن مختصات گوشی و کد صندوق در رسید حضور, نیازمند بررسی برای نوبت منتظر تأیید یا خروج فراموش‌شده, بازگشت از صف حضور با حفظ همکار و روز پایان گزارش, انتخاب میان همه نوبت‌های مجاز و نوبت‌های همکار در بازه گزارش, کد شش‌رقمی حضور صندوق, چرخش یک‌دقیقه‌ای کد شش‌رقمی صندوق, شمارش اعتبار باقی‌مانده کد صندوق بر اساس زمان سرور (+20 more)

### Community 42 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.07
Nodes (31): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), CLAUDE.md (project instructions for Claude), Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra) (+23 more)

### Community 43 - "web/package.json"
Cohesion: 0.07
Nodes (25): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+17 more)

### Community 44 - "journal/[slug]/page.tsx"
Cohesion: 0.08
Nodes (38): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+30 more)

### Community 45 - "AttendanceForms.tsx"
Cohesion: 0.11
Nodes (40): toLatinDigits(), reviewAttendanceAction(), saveAttendanceFenceAction(), saveDutyPlanAction(), stampAttendanceAction(), AttendanceClock(), submit(), AttendanceDays() (+32 more)

### Community 46 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (21): metadata, RecordPage(), uploadWithProgress(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+13 more)

### Community 47 - "payload.config.ts"
Cohesion: 0.08
Nodes (24): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+16 more)

### Community 48 - "Tapes.tsx"
Cohesion: 0.19
Nodes (17): formatDayMonth(), PhotoView(), seekVoice, Stage(), DECK_LIGHT, DECK_WINDOW, nameOf(), NowPlaying() (+9 more)

### Community 49 - "revalidate.ts"
Cohesion: 0.11
Nodes (25): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+17 more)

### Community 50 - "apps_web_src_payload_types"
Cohesion: 0.12
Nodes (31): AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+23 more)

### Community 51 - "jalali.ts"
Cohesion: 0.10
Nodes (39): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+31 more)

### Community 52 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.06
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 53 - "menu/queries.ts"
Cohesion: 0.08
Nodes (31): NEW, SkinPicker(), ChoiceGroupVM, DIET_TAGS, DietTag, HOUR_RE, Ingredient, Ink (+23 more)

### Community 54 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 55 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 56 - "Stats.tsx"
Cohesion: 0.08
Nodes (47): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+39 more)

### Community 57 - "tags.ts"
Cohesion: 0.12
Nodes (27): submit(), empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4() (+19 more)

### Community 58 - "کارکرد روزها با رسید و سابقه بررسی"
Cohesion: 0.09
Nodes (21): ثبت ورود تازه بعد از خروج فراموش‌شده, تفکیک برچسب ساعت اصلاح‌شده و خروج ثبت‌شده توسط مدیر, سهم روز از نوبت شبانه کنار رسید کامل, اصلاح یا ابطال نوبت با سابقه تصمیم, دیدن رسید در کارکرد روز پس از تأیید، اصلاح یا ابطال, باز کردن تاریخ تازه اگر زمان اصلاح‌شده خارج بازه گزارش باشد, رسید با نمایش ساعت ورود و خروج کنار هم, بازگشت به گزارش در ردیف بخش‌های کارکرد (+13 more)

### Community 59 - "[locale]/page.tsx"
Cohesion: 0.10
Nodes (24): generateMetadata(), HomePage(), revalidate, metadata, revalidate, SurveysPage(), EMBLEM_ART, getRecords() (+16 more)

### Community 60 - "track"
Cohesion: 0.20
Nodes (14): metadata, NotFound(), AnalyticsTracker(), flush(), flushTrack(), getSource(), optedOut(), queue (+6 more)

### Community 61 - "Composer.tsx"
Cohesion: 0.12
Nodes (25): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove(), save() (+17 more)

### Community 62 - "instagramFeed.ts"
Cohesion: 0.20
Nodes (18): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramPostKind, isPostId() (+10 more)

### Community 63 - "surveys/data.ts"
Cohesion: 0.22
Nodes (15): getNotebook(), NoteSurvey, toDraft(), aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow (+7 more)

### Community 64 - "toFaDigits"
Cohesion: 0.15
Nodes (21): jalaliDayMonth(), toFaDigits(), HOURS, QUARTERS, TimePick(), BadgesView(), clamp(), Drag (+13 more)

### Community 65 - "Voices.ts"
Cohesion: 0.15
Nodes (13): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+5 more)

### Community 66 - "راهنمای کارکنان (Staff guide)"
Cohesion: 0.10
Nodes (29): ثبت‌های اخیر امتیاز کارهای همکار, هشدار کنار پاره و دسترسی به فیلتر نیازمند تطبیق ساعت شیفت, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), راهنمای کارکنان (Staff guide), نیازمند بررسی پس از گذشت ۱۶ ساعت یا ثبت ورود تازه پس از خروج فراموش‌شده, محدوده نوبت‌ها برای تغییر بین بازه گزارش و همه ماه‌ها (+21 more)

### Community 67 - "tehranDate"
Cohesion: 0.11
Nodes (10): tehranDate(), dayFor(), getStaffTaskScore(), idOf(), notesForMe(), NoteVM, PersonVM, toVM() (+2 more)

### Community 68 - "Dooz.ts"
Cohesion: 0.17
Nodes (10): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+2 more)

### Community 69 - "absenceSeries.ts"
Cohesion: 0.07
Nodes (53): applyAbsenceSeriesAction(), previewAbsenceRepeatAction(), previewAbsenceSeriesAction(), applyAbsenceSeries(), compareSpans(), dayOf(), markMoveConflicts(), ownAbsences() (+45 more)

### Community 70 - "راهنمای کارها و یادداشت‌ها"
Cohesion: 0.12
Nodes (16): مهلت یک‌باره یا روزانه، نزدیک‌ترین مهلت و دیرکرد, پیگیری کارها، وضعیت گیرندگان و گزارش روز, کار فردی، داوطلبانه و یادداشت, انتخاب روز و بازه کاری از تقویم شیفت‌ها, گیرندگان ثابت بر اساس فرد، نقش و برنامه واقعی شیفت‌ها, اصلاح متن و بازیابی کار بایگانی‌شده, راهنمای کارها و یادداشت‌ها, نوبت روزانه تهران و امتیاز کار (+8 more)

### Community 71 - "seed.ts"
Cohesion: 0.15
Nodes (18): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+10 more)

### Community 72 - "FlavorMap.tsx"
Cohesion: 0.10
Nodes (21): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+13 more)

### Community 73 - "SiteFooter.tsx"
Cohesion: 0.24
Nodes (13): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+5 more)

### Community 74 - "پنل پیشنهاد چیدمان"
Cohesion: 0.09
Nodes (20): ساعت آغاز ثابت سایر پیشنهادها, محاسبه پوشش امروز از ساعت نشان‌داده‌شده, تعداد لازم، در برنامه، پیشنهادی و کمبود باقی‌مانده هر بازه, پیشنهاد و کمبود نیروی روز باز, نام همکارهای دارای عدم حضور زیر بازه مرتبط, تعداد لازم، در برنامه، پیشنهادی و وضعیت باقی‌مانده در یک ردیف, پنل پیشنهاد چیدمان, فهرست شیفت‌های پیشنهادی (+12 more)

### Community 75 - "dependencies"
Cohesion: 0.05
Nodes (40): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+32 more)

### Community 76 - "state.ts"
Cohesion: 0.17
Nodes (19): manifest(), bootEngine(), forcedOff(), storedModes(), withCeiling(), COUNTER_MODES, CounterMode, DEFAULT_MODES (+11 more)

### Community 77 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (20): deviceOf(), dynamic, POST(), attribute(), ANALYTICS_EVENTS, QuestionShape, analyticsBatchSchema, analyticsEventSchema (+12 more)

### Community 78 - "[locale]/menu/page.tsx"
Cohesion: 0.13
Nodes (20): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+12 more)

### Community 79 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 80 - "MyCard.tsx"
Cohesion: 0.08
Nodes (30): dynamic, metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace() (+22 more)

### Community 81 - "find.ts"
Cohesion: 0.11
Nodes (24): normalizeFa(), searchKey(), slugify(), FA, faWord(), haystack, latinWord(), matchScore() (+16 more)

### Community 82 - "inkCenter.ts"
Cohesion: 0.24
Nodes (13): Fit, inkOf(), boxOf(), centerInk(), inkBox(), inkWorker(), inWorker(), keep() (+5 more)

### Community 83 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 84 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 85 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (22): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+14 more)

### Community 86 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 87 - "engine/server.ts"
Cohesion: 0.18
Nodes (20): device(), engineConfigured(), ensureEngine(), guestMode(), loadEngine(), log(), OWNER(), readStoredModes() (+12 more)

### Community 88 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 89 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 90 - "engine/page.tsx"
Cohesion: 0.16
Nodes (17): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+9 more)

### Community 91 - "Browse.tsx"
Cohesion: 0.17
Nodes (17): Browse(), Finding, RowFace(), START, seen, seeVoice(), anyHeard(), CALM (+9 more)

### Community 92 - "SectionGate"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 93 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 94 - "player.ts"
Cohesion: 0.18
Nodes (18): AudioKind, el(), idle(), initial, listeners, Playable, prevTrack(), queue (+10 more)

### Community 95 - "counter/actions.ts"
Cohesion: 0.10
Nodes (44): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction() (+36 more)

### Community 96 - "محدوده پیش‌فرض «فقط زمان تداخل»"
Cohesion: 0.12
Nodes (16): رسید بازه اصلی، بازه‌های ردشده و بازه‌های باقی‌مانده در زمان تصمیم, تاریخ، تصمیم‌گیرنده و دلیل در رسید ردشده‌ها, ثبت تراکنشی شیفت و تصمیم درباره محدوده عدم حضور, اثر رد کامل وقتی پاره‌های شیفت تمام درخواست را می‌پوشانند, حفظ عدم حضور در فاصله بین پاره‌ها و روزهای دیگر, انتخاب صریح رد کل درخواست با وجود زمان باقی‌مانده, نمایش جداگانه بازه اصلی، ردشده و باقی‌مانده در کارت تصمیم, نمایش نتیجه رد عدم حضور در تقویم شخصی (+8 more)

### Community 97 - "مدیریت تکرار از نوار یک شیفت تکرارشونده"
Cohesion: 0.14
Nodes (18): تکرار روزهای انتخابی در هفته‌های یکی‌درمیان, ثبت گروهی تاریخ‌های تیک‌خورده پس از بررسی دوباره هم‌زمانی, ویرایش هر نوبت تکراری مانند شیفت عادی, برگرداندن کل ثبت گروهی شیفت‌های تکراری, پیش‌نمایش روزهای قابل ثبت و دارای تداخل, الگوی روزانه یا هفتگی، روزهای هفته و تاریخ پایان تکرار, محدوده نوبت‌های آینده از روز نوار برای همین همکار یا همه همکارهای برنامه, حفظ نوبت‌های شروع‌شده و جداگانه ویرایش‌شده در مدیریت تکرار (+10 more)

### Community 98 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.15
Nodes (18): First-party analytics (no cookies, GPC/DNT respected, retention purge), «منوی آبی» menu (coasters, tray, flavour map, die), Shared tray and card-dressed order slip, فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, DailyStats (nightly rollup of raw events), Events collection (music nights, workshops) (+10 more)

### Community 99 - "Hall.ts"
Cohesion: 0.05
Nodes (46): description, devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest, @colyseus/sdk (+38 more)

### Community 100 - "counter-music.spec.ts"
Cohesion: 0.09
Nodes (9): stamp, OWNED, codes, phone(), tag, BASE, KEEPER, ROOMS (+1 more)

### Community 101 - "Sheet"
Cohesion: 0.24
Nodes (10): Sheet(), TaskDescriptionField(), EditorProps, OpenEditor(), TaskTextEditor(), Wording, NOTE_DETAIL_MAX, NOTE_TEXT_MAX (+2 more)

### Community 102 - "اعلام عدم حضور و حل تعارض"
Cohesion: 0.12
Nodes (18): فهرست تداخل پاره‌های فعال و باز کردن فرم بررسی کنار تقویم, چهار صف درخواست عدم حضور, اعلام عدم حضور برای یک یا چند روز کامل با تاریخ پایان فراگیر, اعلام عدم حضور برای بازه ساعتی, انتخاب همه همکاران یا درخواست‌های من, ویرایش یا حذف عدم حضور آینده خود, اعلام عدم حضور و حل تعارض, خلاصه تاریخ و دلیل و دکمه ثابت ثبت عدم حضور (+10 more)

### Community 103 - "KeyArt.tsx"
Cohesion: 0.11
Nodes (12): ClosedRoom(), dynamic, metadata, dynamic, GLYPH, INK_HEX, INK_LIGHT, TAG_FACE (+4 more)

### Community 104 - "Posts.ts"
Cohesion: 0.10
Nodes (20): formatSlug(), slugField(), readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock (+12 more)

### Community 105 - "keys.ts"
Cohesion: 0.12
Nodes (17): rank(), RING_ORDER, ROOMS, keysIn(), offKeys(), grantedKeys(), KEY_NAMES, KeyHolder (+9 more)

### Community 106 - "deadline.ts"
Cohesion: 0.27
Nodes (13): deadlineDay, DeadlineValidation, Occurrence, oneOffCutoff(), optionalField(), parseTaskDeadline(), Repeat, taskDeadlineCutoff() (+5 more)

### Community 107 - "react"
Cohesion: 0.07
Nodes (50): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, AbsenceDecisionTimes(), Props, AbsenceRepeat() (+42 more)

### Community 108 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 109 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 110 - "pwa.ts"
Cohesion: 0.31
Nodes (9): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+1 more)

### Community 111 - "SeasonFeature.tsx"
Cohesion: 0.25
Nodes (13): Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two() (+5 more)

### Community 112 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 113 - "faNum"
Cohesion: 0.20
Nodes (15): faNum(), TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass() (+7 more)

### Community 114 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 115 - "SailNav.tsx"
Cohesion: 0.21
Nodes (10): useSitePath(), HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader() (+2 more)

### Community 116 - "shifts/access.ts"
Cohesion: 0.29
Nodes (13): absenceRead(), absenceRemainder, absenceSeriesMutation, canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule(), readStoppedAbsences (+5 more)

### Community 117 - "room.spec.ts"
Cohesion: 0.17
Nodes (10): assign(), barDetails(), calendarRow(), chooseRange(), copy(), editBar(), moreTools(), openDay() (+2 more)

### Community 118 - "DieCard.tsx"
Cohesion: 0.26
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 119 - "passes.ts"
Cohesion: 0.11
Nodes (25): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+17 more)

### Community 120 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 121 - "HomeInstall.tsx"
Cohesion: 0.24
Nodes (9): clock(), HomeInstall(), INSIDE, InstallPrompt, InstallState, subs, subscribe(), tell() (+1 more)

### Community 122 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 123 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 124 - "MeTaskScore.tsx"
Cohesion: 0.28
Nodes (6): awardDate, faInt(), formatCurrentMonthLabel(), safeInt(), StaffTaskScoreData, VOLUNTEER_TASK_LABEL

### Community 125 - "proxy.ts"
Cohesion: 0.24
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 126 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 127 - "next.config.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 128 - "ref_vitest"
Cohesion: 0.24
Nodes (3): requireTestCluster(), port, vite-tsconfig-paths

### Community 129 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 130 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.10
Nodes (18): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), باجه بلیت بازی با بلیت جداگانه هر نفر, اتاقک شنیدن (listening booth: voice moderation stamps), میز کار منو (menu workbench: category stamps, item cards, guest preview) (+10 more)

### Community 131 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 132 - "CashierDisplay.tsx"
Cohesion: 0.31
Nodes (8): CashierDisplay(), resetAfterHiding(), restoreFromCache(), show(), tick(), Display, CASHIER_ROLLOVER_WARNING_SECONDS, cashierDisplayDeadline()

### Community 133 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 134 - "کارت جزئیات کنار نوار شیفت"
Cohesion: 0.20
Nodes (9): جداسازی ویرایش همین نوبت و مدیریت تکرار عدم حضور در منوی نوار, کارت جزئیات کنار نوار شیفت, ویرایش همین شیفت در کارت جزئیات نوار شیفت, مدیریت تکرار در کارت جزئیات نوار شیفت, پیش‌نمایش نوبت‌ها، محدوده همکارها و تاریخ آغاز تغییر تکرار, قرارگیری کارت بالای نوار و در صورت کمبود جا زیر آن, ویرایش همین نوبت از نوار تقویم, حفظ نوبت‌های گذشته، ویرایش‌های تکی و تصمیم‌های مدیر (+1 more)

### Community 135 - "منوی کوچک نوار شیفت و ساعت دقیق"
Cohesion: 0.17
Nodes (12): تاریخ‌گزین کوچک روز آغاز و پایان, کپی شیفت به روز دیگر همراه پاره‌ها و فاصله‌ها, ویرایش شیفت از منوی نوار و ورود دقیقه با صفحه‌کلید, ویرایش جداگانه شیفت‌های ثبت‌شده پیش از مدیریت تکرار, تبدیل ورودی ۸ و ۸۳۰ به ۰۸:۰۰ و ۰۸:۳۰ در فرم شیفت, حفظ نوبت‌های شروع‌شده یا جداگانه ویرایش‌شده, مدیریت تکرار برای جابه‌جایی یا لغو نوبت‌های آینده, همین شیفت برای همکار دیگر (+4 more)

### Community 136 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 137 - "ref_path"
Cohesion: 0.13
Nodes (11): Demo, DEMOS, dirname, hum(), ref(), run(), DRAWN, call() (+3 more)

### Community 138 - "tasks/run.sh"
Cohesion: 0.20
Nodes (8): ABI_TASK_QA_CONTAINER, ABI_TASK_QA_DIR, ABI_TASK_QA_PASSWORD, NEXT_TELEMETRY_DISABLED, PAYLOAD_SECRET, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 139 - "surveys/queries.ts"
Cohesion: 0.25
Nodes (8): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSurveyBySlug(), PublicQuestion, PublicSurvey, toPublicSurvey()

### Community 140 - "Booth"
Cohesion: 0.22
Nodes (8): Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo(), byDay()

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

### Community 145 - "FirstAsk.tsx"
Cohesion: 0.33
Nodes (8): FirstAsk(), ASKABLE, handOffFirstAnswer(), SavedSurvey, surveyDoneKey(), surveyStoreKey(), MOOD_INK, AnswerValue

### Community 146 - "Shell.tsx"
Cohesion: 0.09
Nodes (38): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+30 more)

### Community 147 - "باز کردن پاره واقعی هم‌زمان در فرم همان صفحه"
Cohesion: 0.22
Nodes (10): درخواست‌های جاری و آینده, حفظ درخواست با تغییر ساعت شیفت, نمای درخواست‌های خود مدیر, حفظ زمان‌های دیگر با «فقط زمان تداخل», روزهای گذشته درخواست‌ها, انتخاب «کل درخواست» برای رد همه زمان‌های درخواست, رسید اصلی، بخش‌های ردشده و بخش‌های باقی‌مانده در «ردشده‌ها», صف «ردشده‌ها» و اطلاعات تصمیم (+2 more)

### Community 148 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 150 - "Task board and employee task interactions"
Cohesion: 0.20
Nodes (8): Task board and employee task interactions, Task board disclosures for recipient progress, advanced filters and ranking, Same-day links between the shift calendar and task board, Individual completion undo with focus returned to the completion key, Recipient review when the schedule changes before sending, Night composer sheet with persistent send key, keyboard choice groups, and exact recipient preview, Jalali deadlines, Tehran clock, deadline sorting and late text, Actual work segments for task targeting and filtering

### Community 151 - "AbsenceConflictDecision.tsx"
Cohesion: 0.25
Nodes (7): AbsenceConflictDecision(), Conflict, Props, scopes, SpanList(), AbsenceDecisionScope, SHIFT_REASON_MAX

### Community 152 - "tasks/actions.ts"
Cohesion: 0.14
Nodes (25): down(), up(), down(), up(), activeRecipients(), CreatedNote, createNoteAction(), editNoteTextAction() (+17 more)

### Community 153 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 154 - "sfx.ts"
Cohesion: 0.44
Nodes (8): audio(), beep(), clack(), click(), dialPulses(), dialTone(), lift(), tone()

### Community 155 - "دفتر برنامه شیفت‌ها"
Cohesion: 0.25
Nodes (8): تقویم افقی یک‌روزه شیفت‌ها با یک ردیف برای هر همکار, پیش‌نویس شیفت از لمس یا کشیدن روی زمان خالی, محور شیفت از ۰۰:۰۰ راست تا ۲۴:۰۰ چپ و نام‌های ثابت, جمع ساعات برنامه‌ریزی‌شده روز کنار نام همکار, دفتر برنامه شیفت‌ها, حفظ روز و همکار انتخاب‌شده با جابه‌جایی بین تقویم، ورود و خروج و کارکرد ماه, جای ثابت دکمه امروز کنار تاریخ, محاسبه جداگانه ساعات برنامه‌ریزی‌شده و کارکرد واقعی

### Community 157 - "app-icon.cjs"
Cohesion: 0.22
Nodes (6): brand, fs, out, path, sharp, waves

### Community 158 - "CupArt.tsx"
Cohesion: 0.32
Nodes (6): Bean(), Cube(), CupDiagram(), ING, TasteMeter(), INGREDIENTS

### Community 159 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 173 - "kit.tsx"
Cohesion: 0.52
Nodes (5): ExitIcon(), Leave(), LogoutKey(), Toast, useDialog()

### Community 174 - "shortCaption"
Cohesion: 0.33
Nodes (4): InstagramFeed, shortCaption(), INSTAGRAM_SAMPLE, post()

### Community 175 - "DayBook"
Cohesion: 0.40
Nodes (3): DayBook(), endMove(), move()

### Community 177 - "voices-unpublish.test.ts"
Cohesion: 0.67
Nodes (3): fakeReq(), revalidateSite, runAfterChange()

### Community 187 - "site.ts"
Cohesion: 0.09
Nodes (27): GET(), revalidate, GET(), revalidate, robots(), metadata, revalidate, VoicesPage() (+19 more)

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **138 isolated node(s):** `ABI_SHIFT_EPOCH`, `ABI_SHIFT_SUITE`, `ABI_SHIFT_TEST_CONTAINER`, `ABI_SHIFT_TEST_PASSWORD`, `DATABASE_URL` (+133 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1352 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `TasksRoom.tsx`, `Gramophone.tsx`, `CoverageDesk.tsx`, `relativeUrl`, `src/constants.ts`, `MenuDesk.tsx`, `security.ts`, `surveys/queries.ts`, `getPayloadClient`, `session.ts`, `[locale]/layout.tsx`, `MusicRoom.tsx`, `MenuExperience.tsx`, `TableRoom.tsx`, `Shell.tsx`, `FirstAsk.tsx`, `ShiftRoom.tsx`, `members/server.ts`, `PhoneCorner.tsx`, `menu/[slug]/page.tsx`, `AttendanceMonth.tsx`, `tasks/actions.ts`, `ItemSheet.tsx`, `counter/layout.tsx`, `ForYou.tsx`, `ItemRow.tsx`, `read.ts`, `ShopWindow.tsx`, `WritingDesk.tsx`, `TicketBooth.tsx`, `shifts/actions.ts`, `web/package.json`, `journal/[slug]/page.tsx`, `AttendanceForms.tsx`, `RecordFlow.tsx`, `serverErrors.ts`, `revalidate.ts`, `apps_web_src_payload_types`, `Tapes.tsx`, `WaysTable.tsx`, `Stats.tsx`, `site.ts`, `track`, `[locale]/page.tsx`, `toFaDigits`, `FlavorMap.tsx`, `SiteFooter.tsx`, `state.ts`, `[locale]/menu/page.tsx`, `(payload)/layout.tsx`, `MyCard.tsx`, `EngineRoom.tsx`, `engine/server.ts`, `engine/page.tsx`, `SectionGate`, `counter/actions.ts`, `KeyArt.tsx`, `SeasonFeature.tsx`, `faNum`, `SailNav.tsx`, `DieCard.tsx`, `passes.ts`, `proxy.ts`, `InstagramShelf.tsx`, `next.config.ts`?**
  _High betweenness centrality (0.168) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `ABI_SHIFT_EPOCH`, `ABI_SHIFT_SUITE`, `ABI_SHIFT_TEST_CONTAINER` to the rest of the system?**
  _138 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `@payloadcms/db-postgres` be split into smaller, more focused modules?**
  _Cohesion score 0.02313305387362211 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `TasksRoom.tsx`, `Insights.tsx`, `CashierDisplay.tsx`, `CoverageDesk.tsx`, `Booth.tsx`, `Gramophone.tsx`, `timelineLogic.ts`, `MenuDesk.tsx`, `src/constants.ts`, `getPayloadClient`, `MenuExperience.tsx`, `session.ts`, `[locale]/layout.tsx`, `MusicRoom.tsx`, `PhoneCorner.tsx`, `TableRoom.tsx`, `Shell.tsx`, `next`, `SignboardRoom.tsx`, `ShiftRoom.tsx`, `games.ts`, `AbsenceConflictDecision.tsx`, `AttendanceMonth.tsx`, `PricesRoom.tsx`, `menu/[slug]/page.tsx`, `ItemSheet.tsx`, `counter/layout.tsx`, `ForYou.tsx`, `ItemRow.tsx`, `PageLoading`, `ShopWindow.tsx`, `WritingDesk.tsx`, `TicketBooth.tsx`, `TodayBoard.tsx`, `shifts/actions.ts`, `web/package.json`, `journal/[slug]/page.tsx`, `kit.tsx`, `AttendanceForms.tsx`, `RecordFlow.tsx`, `Tapes.tsx`, `jalali.ts`, `WaysTable.tsx`, `Stats.tsx`, `[locale]/page.tsx`, `track`, `Composer.tsx`, `toFaDigits`, `FlavorMap.tsx`, `SiteFooter.tsx`, `(payload)/layout.tsx`, `MyCard.tsx`, `trayStore.ts`, `EngineRoom.tsx`, `engine/page.tsx`, `FirstAsk.tsx`, `Browse.tsx`, `player.ts`, `counter/actions.ts`, `Sheet`, `SurveyResults.tsx`, `SeasonFeature.tsx`, `faNum`, `SailNav.tsx`, `DieCard.tsx`, `HomeInstall.tsx`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `shifts/data.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10476190476190476 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._