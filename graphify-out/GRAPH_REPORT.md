# Graph Report - Abi Cafe  (2026-12-08)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 4498 nodes · 13483 edges · 192 communities (143 shown, 49 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 224 edges (avg confidence: 0.87)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `83134e2d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- migrations/index.ts
- shifts/data.test.ts
- TasksRoom.tsx
- Gramophone.tsx
- Booth.tsx
- CoverageDesk
- relativeUrl
- src/constants.ts
- timelineLogic.ts
- MenuDesk.tsx
- security.ts
- getPayloadClient
- MenuExperience.tsx
- next
- [locale]/layout.tsx
- MusicRoom.tsx
- PhoneCorner.tsx
- TableRoom.tsx
- SignboardRoom.tsx
- PasswordForm.tsx
- ShiftRoom
- members/server.ts
- games.ts
- Users.ts
- attendanceRoute.ts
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
- identity/access.ts
- TicketBooth.tsx
- faNum
- ShiftRoom.tsx
- گزارش کارکرد ماه شمسی
- CLAUDE.md (project instructions for Claude)
- web/package.json
- journal/[slug]/page.tsx
- toFaDigits
- RecordFlow.tsx
- payload.config.ts
- MenuDesk
- revalidate.ts
- apps_web_src_payload_types
- home/data.ts
- Blue Card guest profile (کارت آبی)
- menu/queries.ts
- WaysTable.tsx
- preview-main.mjs
- Stats.tsx
- ref_vitest
- دیدن رسید در کارکرد روز پس از تأیید، اصلاح یا ابطال
- [locale]/page.tsx
- track
- Composer.tsx
- instagramFeed.ts
- surveys/queries.ts
- views.tsx
- Voices.ts
- راهنمای کارکنان (Staff guide)
- tehranDate
- Dooz.ts
- moveDay
- راهنمای کارها و یادداشت‌ها
- seed.ts
- room.spec.ts
- SiteFooter.tsx
- پنل پیشنهاد چیدمان
- dependencies
- HourPicks.tsx
- contracts/src/index.ts
- [locale]/menu/page.tsx
- (payload)/layout.tsx
- MyCard.tsx
- soundsLike.ts
- inkCenter.ts
- trayStore.ts
- ipad.cjs
- engine/server.ts
- compilerOptions
- کارکرد روزها با رسید و سابقه بررسی
- scripts
- qr.ts
- watch.ts
- games/package.json
- SectionGate
- contracts/package.json
- mobile.spec.ts
- session.ts
- اعلام عدم حضور و حل تعارض
- مدیریت تکرار از نوار یک شیفت تکرارشونده
- TaskComposer
- Hall.ts
- counter-music.spec.ts
- Sheet
- scripts
- jalali.ts
- Posts.ts
- attendance-room.spec.ts
- deadline.ts
- SeriesDesk.tsx
- SurveyResults.tsx
- counter.spec.ts
- pwa.ts
- SeasonFeature.tsx
- persianText.ts
- MonthlyRanking.tsx
- compilerOptions
- SeasonLayer.tsx
- 20261031_015100_v26_cup_layers.ts
- games.spec.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- passes.ts
- browser.sh
- Dooz
- read.mjs
- update.sh
- TaskComposer.tsx
- proxy.ts
- GamesApp.tsx
- next.config.ts
- سرور آنلاین سایت (در حال ساخت)
- اتاق‌ها (staff rooms, one per door)
- Insights.tsx
- CashierDisplay.tsx
- dependencies
- devDependencies
- voice.spec.ts
- tasks/run.sh
- scripts
- shifts/run.sh
- موتورخانه: پنل خصوصی توسعه‌دهنده
- tokens/package.json
- phone.cjs
- Three-stamp login sheet (phone, code, name/face)
- Shell.tsx
- qrcode
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- shot.mjs
- tasks/actions.ts
- ping/route.ts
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
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `روزهای متأثر از خروج جاافتاده با بازه احتمالی تا ۲۴ ساعت` --conceptually_related_to--> `summarize()`  [INFERRED]
  docs/attendance-fa.md → apps/web/src/modules/shifts/attendance/report.ts
- `حفظ زمان دقیق تا ثانیه برای ثبت تغییرنیافته` --conceptually_related_to--> `AttendanceForms()`  [INFERRED]
  docs/attendance-fa.md → apps/web/src/modules/counter/rooms/shifts/AttendanceForms.tsx
- `کلیدهای وضعیت درخواست و محدوده همکارها بالای فهرست` --conceptually_related_to--> `RequestsDesk()`  [INFERRED]
  docs/design-language.md → apps/web/src/modules/counter/rooms/shifts/RequestsDesk.tsx
- `ویرایش نیاز ثبت‌شده در «نیروی لازم»` --conceptually_related_to--> `changeNeed()`  [INFERRED]
  docs/attendance-fa.md → apps/web/src/modules/shifts/planWrites.ts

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

## Communities (192 total, 49 thin omitted)

### Community 1 - "shifts/data.test.ts"
Cohesion: 0.09
Nodes (66): down(), up(), down(), up(), coverageNeedAction(), readAbsenceRequestsAction(), readRequestReviewAction(), Staff (+58 more)

### Community 2 - "TasksRoom.tsx"
Cohesion: 0.10
Nodes (43): BoardFilters, BoardSort, BoardStatusFilter, boardStatusOf(), BoardTypeFilter, buildMonthlyRanking(), duplicateNameLabels(), filterBoardNotes() (+35 more)

### Community 3 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 4 - "Booth.tsx"
Cohesion: 0.06
Nodes (58): matchScore(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton() (+50 more)

### Community 5 - "CoverageDesk"
Cohesion: 0.35
Nodes (11): acceptCoverageAction(), readCoverageAction(), CoverageDesk(), cancelNeed(), change(), clearNeed(), fillNeed(), load() (+3 more)

### Community 6 - "relativeUrl"
Cohesion: 0.13
Nodes (26): asMedia(), MediaLike, ORIGIN, relativeUrl(), thumb(), getStoryBody(), getWritingDesk(), idOf() (+18 more)

### Community 7 - "src/constants.ts"
Cohesion: 0.10
Nodes (36): getSource(), FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE (+28 more)

### Community 8 - "timelineLogic.ts"
Cohesion: 0.07
Nodes (53): AbsenceDecisionTimes(), CalendarBarActions(), action(), dismiss(), Icon(), icons, Props, calendarDay() (+45 more)

### Community 9 - "MenuDesk.tsx"
Cohesion: 0.08
Nodes (36): faMoney(), Option, CategoryEditor(), Filters, GAPS, Has(), HasIcon, ING (+28 more)

### Community 10 - "security.ts"
Cohesion: 0.09
Nodes (52): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), dynamic (+44 more)

### Community 11 - "getPayloadClient"
Cohesion: 0.10
Nodes (60): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, CategoryDraft (+52 more)

### Community 12 - "MenuExperience.tsx"
Cohesion: 0.07
Nodes (48): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+40 more)

### Community 13 - "next"
Cohesion: 0.06
Nodes (52): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+44 more)

### Community 14 - "[locale]/layout.tsx"
Cohesion: 0.09
Nodes (31): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), OG_IMAGE, ErrorWatch() (+23 more)

### Community 15 - "MusicRoom.tsx"
Cohesion: 0.10
Nodes (34): useToast(), setLiveAction(), Cover(), Deck(), Dots(), Incoming, inView(), measure() (+26 more)

### Community 16 - "PhoneCorner.tsx"
Cohesion: 0.07
Nodes (59): formatDayMonth(), formatDuration(), len(), Browse(), Finding, RowFace(), START, BODY (+51 more)

### Community 17 - "TableRoom.tsx"
Cohesion: 0.10
Nodes (35): cleanFa(), blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), Drizzle (+27 more)

### Community 18 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+29 more)

### Community 19 - "PasswordForm.tsx"
Cohesion: 0.12
Nodes (21): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, setNameAction(), Eye() (+13 more)

### Community 20 - "ShiftRoom"
Cohesion: 0.15
Nodes (31): change(), createTeamShiftsAction(), deleteAbsenceAction(), deleteShiftAction(), refreshSchedule(), restoreShiftAction(), saveAbsenceAction(), saveShiftAction() (+23 more)

### Community 21 - "members/server.ts"
Cohesion: 0.08
Nodes (41): dynamic, MePage(), metadata, codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf() (+33 more)

### Community 22 - "games.ts"
Cohesion: 0.10
Nodes (31): centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO(), MarkX() (+23 more)

### Community 23 - "Users.ts"
Cohesion: 0.16
Nodes (13): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+5 more)

### Community 24 - "attendanceRoute.ts"
Cohesion: 0.14
Nodes (20): addMonths(), fromJalali(), jalaliMonthLength(), monthsRange(), pad(), href(), attendanceMonthHref(), QueueScope (+12 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.08
Nodes (40): roomScrollBack(), roomScrollTo(), roomScrollY(), pickMeal(), PriceBook, PriceLine, PriceLog, PriceSection (+32 more)

### Community 26 - "holds"
Cohesion: 0.11
Nodes (27): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, holds(), absenceRemainder, canManageShifts(), createAbsence() (+19 more)

### Community 27 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (34): ChoiceGroupVM, Steam(), useDragRail(), DISC_ART, ITEM_ART, TAG_LABEL, ArrowIcon(), CheckIcon() (+26 more)

### Community 28 - "@playwright/test"
Cohesion: 0.17
Nodes (5): pages, adminApi(), isOn(), settled(), @playwright/test

### Community 29 - "counter/layout.tsx"
Cohesion: 0.08
Nodes (30): CounterLayout(), metadata, viewport, dynamic, dynamic, metadata, ShiftPage(), displayFa (+22 more)

### Community 30 - "ForYou.tsx"
Cohesion: 0.14
Nodes (31): FocusRequest, ForYou(), change(), Mark(), TaskGroup(), TaskRow(), useDeadlineClock(), ConfirmedMark (+23 more)

### Community 31 - "ItemRow.tsx"
Cohesion: 0.15
Nodes (28): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+20 more)

### Community 32 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 33 - "read.ts"
Cohesion: 0.06
Nodes (78): down(), up(), readAttendanceMonthAction(), readAttendanceQueueAction(), readDutyPlansAction(), respond(), reviewAttendanceAction(), saveAttendanceFenceAction() (+70 more)

### Community 34 - "برنامه شیفت‌ها"
Cohesion: 0.06
Nodes (37): کارت جزئیات کنار نوار شیفت, تاریخ‌گزین کوچک روز آغاز و پایان, تقویم افقی یک‌روزه شیفت‌ها با یک ردیف برای هر همکار, ویرایش همین شیفت در کارت جزئیات نوار شیفت, پیش‌نویس شیفت از لمس یا کشیدن روی زمان خالی, مدیریت تکرار در کارت جزئیات نوار شیفت, محور شیفت از ۰۰:۰۰ راست تا ۲۴:۰۰ چپ و نام‌های ثابت, جمع ساعات برنامه‌ریزی‌شده روز کنار نام همکار (+29 more)

### Community 35 - "ShopWindow.tsx"
Cohesion: 0.20
Nodes (16): Window, glide(), PageMap(), Part, sectionLabel(), Status, FIELDS, Picker() (+8 more)

### Community 36 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (29): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+21 more)

### Community 37 - "identity/access.ts"
Cohesion: 0.09
Nodes (26): guardFields(), AnalyticsEvents, allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+18 more)

### Community 38 - "TicketBooth.tsx"
Cohesion: 0.12
Nodes (31): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+23 more)

### Community 39 - "faNum"
Cohesion: 0.10
Nodes (26): faNum(), deleteShelfAction(), DeskItem, DeskShelf, fresh(), newOption(), ShelvesView(), pick() (+18 more)

### Community 40 - "ShiftRoom.tsx"
Cohesion: 0.06
Nodes (52): AbsenceConflictDecision(), Conflict, Props, scopes, SpanList(), Availability, memberAvailability(), ShiftMembers() (+44 more)

### Community 41 - "گزارش کارکرد ماه شمسی"
Cohesion: 0.08
Nodes (28): کارکرد از نوبت‌های بسته و تأییدشده, ذخیره نشدن مختصات گوشی و کد صندوق در رسید حضور, نیازمند بررسی برای نوبت منتظر تأیید یا خروج فراموش‌شده, بازگشت از صف حضور با حفظ همکار و روز پایان گزارش, انتخاب میان همه نوبت‌های مجاز و نوبت‌های همکار در بازه گزارش, کد شش‌رقمی حضور صندوق, چرخش یک‌دقیقه‌ای کد شش‌رقمی صندوق, شمارش اعتبار باقی‌مانده کد صندوق بر اساس زمان سرور (+20 more)

### Community 42 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.07
Nodes (32): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), CLAUDE.md (project instructions for Claude), Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra), Postgres 17 service (:5433) (+24 more)

### Community 43 - "web/package.json"
Cohesion: 0.06
Nodes (33): description, devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react (+25 more)

### Community 44 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (26): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar() (+18 more)

### Community 45 - "toFaDigits"
Cohesion: 0.06
Nodes (76): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, toFaDigits(), toLatinDigits(), weekday, Dropdown() (+68 more)

### Community 46 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (29): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+21 more)

### Community 47 - "payload.config.ts"
Cohesion: 0.06
Nodes (36): Item, MEALS, VISIT_FACTS, onRequestError(), Authors, group, JournalCategories, Tags (+28 more)

### Community 48 - "MenuDesk"
Cohesion: 0.12
Nodes (19): reorderCategoriesAction(), reorderItemsAction(), setCategoryVisibleAction(), setTasteAction(), blank(), hourFa(), mealHours(), MenuDesk() (+11 more)

### Community 49 - "revalidate.ts"
Cohesion: 0.11
Nodes (26): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+18 more)

### Community 50 - "apps_web_src_payload_types"
Cohesion: 0.11
Nodes (34): AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+26 more)

### Community 51 - "home/data.ts"
Cohesion: 0.17
Nodes (23): daysBetween(), jalaliDayMonth(), toJalali(), getShelf(), idOf(), Pick, SeasonSheet, Shelf (+15 more)

### Community 52 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 53 - "menu/queries.ts"
Cohesion: 0.08
Nodes (30): NEW, Menu, EMBLEMS, HOUR_RE, Ingredient, Ink, INKS, isSoldOut() (+22 more)

### Community 54 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 55 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 56 - "Stats.tsx"
Cohesion: 0.08
Nodes (47): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+39 more)

### Community 57 - "ref_vitest"
Cohesion: 0.07
Nodes (37): fromFile(), submit(), empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1 (+29 more)

### Community 58 - "دیدن رسید در کارکرد روز پس از تأیید، اصلاح یا ابطال"
Cohesion: 0.09
Nodes (20): احتساب خروج ساعت ۰۰:۰۰ در روز قبل, تفکیک برچسب ساعت اصلاح‌شده و خروج ثبت‌شده توسط مدیر, سهم روز از نوبت شبانه کنار رسید کامل, تفکیک حضور شبانه در نیمه‌شب تهران, حفظ زمان دقیق تا ثانیه برای ثبت تغییرنیافته, اصلاح یا ابطال نوبت با سابقه تصمیم, بازبینی روزهای شمسی و مدت ورود تا خروج پیش از ثبت, دیدن رسید در کارکرد روز پس از تأیید، اصلاح یا ابطال (+12 more)

### Community 59 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (22): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, HarborHero(), HERO_ART, HomeFlow(), Slotted (+14 more)

### Community 60 - "track"
Cohesion: 0.12
Nodes (20): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), optedOut(), queue (+12 more)

### Community 61 - "Composer.tsx"
Cohesion: 0.08
Nodes (41): ExitIcon(), Leave(), LogoutKey(), Toast, useDialog(), Arrow(), blankQ(), Card() (+33 more)

### Community 62 - "instagramFeed.ts"
Cohesion: 0.07
Nodes (47): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), Album() (+39 more)

### Community 63 - "surveys/queries.ts"
Cohesion: 0.10
Nodes (29): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), DraftQuestion (+21 more)

### Community 64 - "views.tsx"
Cohesion: 0.19
Nodes (15): JALALI_MONTHS, BadgesView(), clamp(), Drag, FlavorView(), at(), Hours(), ink() (+7 more)

### Community 65 - "Voices.ts"
Cohesion: 0.15
Nodes (12): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+4 more)

### Community 66 - "راهنمای کارکنان (Staff guide)"
Cohesion: 0.08
Nodes (39): First-party analytics (no cookies, GPC/DNT respected, retention purge), ثبت‌های اخیر امتیاز کارهای همکار, فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), DailyStats (nightly rollup of raw events), در آبی (blue door login) (+31 more)

### Community 67 - "tehranDate"
Cohesion: 0.18
Nodes (12): tehranDate(), tehranDayLine(), formatCurrentMonthLabel(), currentJalaliMonthLabel(), dayFor(), getStaffTaskScore(), idOf(), NoteKind (+4 more)

### Community 68 - "Dooz.ts"
Cohesion: 0.18
Nodes (12): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+4 more)

### Community 69 - "moveDay"
Cohesion: 0.18
Nodes (15): AbsenceEditor(), changeStartDay(), mode(), pick(), startCopy(), Occurrence, Recurrence, REPEAT_HORIZON (+7 more)

### Community 70 - "راهنمای کارها و یادداشت‌ها"
Cohesion: 0.07
Nodes (24): مهلت یک‌باره یا روزانه، نزدیک‌ترین مهلت و دیرکرد, پیگیری کارها، وضعیت گیرندگان و گزارش روز, کار فردی، داوطلبانه و یادداشت, انتخاب روز و بازه کاری از تقویم شیفت‌ها, گیرندگان ثابت بر اساس فرد، نقش و برنامه واقعی شیفت‌ها, اصلاح متن و بازیابی کار بایگانی‌شده, راهنمای کارها و یادداشت‌ها, نوبت روزانه تهران و امتیاز کار (+16 more)

### Community 71 - "seed.ts"
Cohesion: 0.06
Nodes (36): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+28 more)

### Community 72 - "room.spec.ts"
Cohesion: 0.18
Nodes (9): assign(), barDetails(), caseDay(), chooseRange(), copy(), editBar(), moreTools(), setTime() (+1 more)

### Community 73 - "SiteFooter.tsx"
Cohesion: 0.10
Nodes (26): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+18 more)

### Community 74 - "پنل پیشنهاد چیدمان"
Cohesion: 0.09
Nodes (21): ساعت آغاز ثابت سایر پیشنهادها, محاسبه پوشش امروز از ساعت نشان‌داده‌شده, تعداد لازم، در برنامه، پیشنهادی و کمبود باقی‌مانده هر بازه, پیشنهاد و کمبود نیروی روز باز, نام همکارهای دارای عدم حضور زیر بازه مرتبط, تعداد لازم، در برنامه، پیشنهادی و وضعیت باقی‌مانده در یک ردیف, فهرست نیازهای قابل ویرایش پیش از فرم نیروی لازم, پنل پیشنهاد چیدمان (+13 more)

### Community 75 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 76 - "HourPicks.tsx"
Cohesion: 0.19
Nodes (7): HourGlyph(), HourPicks(), Daypart, LAYERS, TABLE_CUP, ChalkNote(), react-dom

### Community 77 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (23): deviceOf(), dynamic, POST(), cachedStates(), keepStates(), attribute(), tableStates(), QuestionShape (+15 more)

### Community 78 - "[locale]/menu/page.tsx"
Cohesion: 0.11
Nodes (29): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+21 more)

### Community 79 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 80 - "MyCard.tsx"
Cohesion: 0.10
Nodes (28): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, MyCard() (+20 more)

### Community 81 - "soundsLike.ts"
Cohesion: 0.22
Nodes (11): FA, faWord(), haystack, latinWord(), skeletons(), almond, capp, chai (+3 more)

### Community 82 - "inkCenter.ts"
Cohesion: 0.24
Nodes (13): Fit, inkOf(), boxOf(), centerInk(), inkBox(), inkWorker(), inWorker(), keep() (+5 more)

### Community 83 - "trayStore.ts"
Cohesion: 0.13
Nodes (25): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, closeIcon (+17 more)

### Community 84 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 85 - "engine/server.ts"
Cohesion: 0.07
Nodes (68): dynamic, EnginePage(), metadata, manifest(), lockAction(), setModeAction(), SwitchResult, unlockAction() (+60 more)

### Community 86 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 87 - "کارکرد روزها با رسید و سابقه بررسی"
Cohesion: 0.17
Nodes (11): بازگشت به گزارش در ردیف بخش‌های کارکرد, برچسب اختلاف موقت در جزئیات روز و یادداشت جمع اختلاف روزها, کارکرد روزها با رسید و سابقه بررسی, برگ کارکرد ماه با الگوی اتاق آمار, نمایش میزان حضور تأییدشده کنار مدت کامل پاره, پیوند نوبت‌های همان بازه از گزارش فردی, هشدار کنار پاره و دسترسی به فیلتر نیازمند تطبیق ساعت شیفت, تأخیر، اضافه‌کاری و اختلاف ساعت‌ها (+3 more)

### Community 88 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 89 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 90 - "watch.ts"
Cohesion: 0.21
Nodes (9): fa(), Grade, WatchDeck(), when, Drizzle, getWatch(), num(), Row (+1 more)

### Community 91 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 92 - "SectionGate"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 93 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 95 - "session.ts"
Cohesion: 0.07
Nodes (62): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, ActionResult (+54 more)

### Community 96 - "اعلام عدم حضور و حل تعارض"
Cohesion: 0.05
Nodes (40): فهرست تداخل پاره‌های فعال و باز کردن فرم بررسی کنار تقویم, رسید بازه اصلی، بازه‌های ردشده و بازه‌های باقی‌مانده در زمان تصمیم, تاریخ، تصمیم‌گیرنده و دلیل در رسید ردشده‌ها, چهار صف درخواست عدم حضور, اعلام عدم حضور برای یک یا چند روز کامل با تاریخ پایان فراگیر, ثبت تراکنشی شیفت و تصمیم درباره محدوده عدم حضور, اثر رد کامل وقتی پاره‌های شیفت تمام درخواست را می‌پوشانند, اعلام عدم حضور برای بازه ساعتی (+32 more)

### Community 97 - "مدیریت تکرار از نوار یک شیفت تکرارشونده"
Cohesion: 0.13
Nodes (19): تکرار روزهای انتخابی در هفته‌های یکی‌درمیان, ثبت گروهی تاریخ‌های تیک‌خورده پس از بررسی دوباره هم‌زمانی, ویرایش هر نوبت تکراری مانند شیفت عادی, برگرداندن کل ثبت گروهی شیفت‌های تکراری, پیش‌نمایش روزهای قابل ثبت و دارای تداخل, الگوی روزانه یا هفتگی، روزهای هفته و تاریخ پایان تکرار, محدوده نوبت‌های آینده از روز نوار برای همین همکار یا همه همکارهای برنامه, حفظ نوبت‌های شروع‌شده و جداگانه ویرایش‌شده در مدیریت تکرار (+11 more)

### Community 98 - "TaskComposer"
Cohesion: 0.20
Nodes (11): clampPoints(), toggleAudienceRecipient(), TaskComposer(), audienceSummaryLabel(), clearAudience(), pickScheduleDay(), reset(), send() (+3 more)

### Community 99 - "Hall.ts"
Cohesion: 0.10
Nodes (17): clear(), Guest, GuestT, Hall, HallState, Invite, token(), until() (+9 more)

### Community 100 - "counter-music.spec.ts"
Cohesion: 0.17
Nodes (3): stamp, OWNED, KEEPER

### Community 101 - "Sheet"
Cohesion: 0.18
Nodes (13): Sheet(), TaskDescriptionField(), EditorProps, OpenEditor(), TaskTextEditor(), Wording, NOTE_DETAIL_MAX, NOTE_TEXT_MAX (+5 more)

### Community 102 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 103 - "jalali.ts"
Cohesion: 0.45
Nodes (10): BREAKS, d2g(), d2j(), div(), g2d(), isLeapJalali(), j2d(), jalCal() (+2 more)

### Community 104 - "Posts.ts"
Cohesion: 0.10
Nodes (22): formatSlug(), slugField(), normalizeFa(), readingMinutes(), searchKey(), slugify(), articleBlocks, EmbedBlock (+14 more)

### Community 106 - "deadline.ts"
Cohesion: 0.26
Nodes (14): deadlineDay, DeadlineValidation, Occurrence, oneOffCutoff(), optionalField(), parseTaskDeadline(), Repeat, taskDeadlineCutoff() (+6 more)

### Community 107 - "SeriesDesk.tsx"
Cohesion: 0.27
Nodes (9): applySeriesChangeAction(), previewSeriesChangeAction(), intervals(), issues, Props, SeriesDesk(), submit(), SeriesPreview (+1 more)

### Community 108 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 109 - "counter.spec.ts"
Cohesion: 0.25
Nodes (3): BASE, ROOMS, @axe-core/playwright

### Community 110 - "pwa.ts"
Cohesion: 0.25
Nodes (9): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+1 more)

### Community 111 - "SeasonFeature.tsx"
Cohesion: 0.25
Nodes (13): Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two() (+5 more)

### Community 112 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 113 - "MonthlyRanking.tsx"
Cohesion: 0.53
Nodes (5): Avatar(), ChevronIcon(), MonthlyRanking(), TrophyIcon(), RankedPerson

### Community 114 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 116 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 117 - "games.spec.ts"
Cohesion: 0.33
Nodes (3): codes, phone(), tag

### Community 118 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 119 - "passes.ts"
Cohesion: 0.18
Nodes (15): dynamic, GET(), avatarOf(), Claim, claimPass(), currentPass(), GuestPass, guestTicket() (+7 more)

### Community 120 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 122 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 123 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 124 - "TaskComposer.tsx"
Cohesion: 0.13
Nodes (16): awardDate, faInt(), MeTaskScore(), safeInt(), StaffTaskScoreData, AudienceSelection, DEFAULT_TASK_POINTS, POINT_PRESETS (+8 more)

### Community 125 - "proxy.ts"
Cohesion: 0.22
Nodes (11): defaultLocale, sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL (+3 more)

### Community 126 - "GamesApp.tsx"
Cohesion: 0.14
Nodes (18): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+10 more)

### Community 127 - "next.config.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 129 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 130 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.10
Nodes (17): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), باجه بلیت بازی با بلیت جداگانه هر نفر, اتاقک شنیدن (listening booth: voice moderation stamps), میز کار منو (menu workbench: category stamps, item cards, guest preview) (+9 more)

### Community 131 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 132 - "CashierDisplay.tsx"
Cohesion: 0.35
Nodes (9): readCashierCodeAction(), CashierDisplay(), resetAfterHiding(), restoreFromCache(), show(), tick(), Display, CASHIER_ROLLOVER_WARNING_SECONDS (+1 more)

### Community 133 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 135 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 137 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 138 - "tasks/run.sh"
Cohesion: 0.20
Nodes (8): ABI_TASK_QA_CONTAINER, ABI_TASK_QA_DIR, ABI_TASK_QA_PASSWORD, NEXT_TELEMETRY_DISABLED, PAYLOAD_SECRET, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 139 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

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

### Community 145 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 146 - "Shell.tsx"
Cohesion: 0.09
Nodes (44): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+36 more)

### Community 147 - "qrcode"
Cohesion: 0.40
Nodes (3): qrcode, bytes, require

### Community 148 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 152 - "tasks/actions.ts"
Cohesion: 0.14
Nodes (25): down(), up(), down(), up(), activeRecipients(), CreatedNote, createNoteAction(), editNoteTextAction() (+17 more)

### Community 153 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 187 - "site.ts"
Cohesion: 0.08
Nodes (41): GET(), revalidate, GET(), revalidate, robots(), generateMetadata(), generateStaticParams(), MenuItemPage() (+33 more)

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **136 isolated node(s):** `ABI_SHIFT_EPOCH`, `ABI_SHIFT_SUITE`, `ABI_SHIFT_TEST_CONTAINER`, `ABI_SHIFT_TEST_PASSWORD`, `DATABASE_URL` (+131 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1335 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **49 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `shifts/data.test.ts`, `TasksRoom.tsx`, `Gramophone.tsx`, `relativeUrl`, `src/constants.ts`, `MenuDesk.tsx`, `security.ts`, `getPayloadClient`, `MenuExperience.tsx`, `[locale]/layout.tsx`, `MusicRoom.tsx`, `PhoneCorner.tsx`, `TableRoom.tsx`, `Shell.tsx`, `PasswordForm.tsx`, `members/server.ts`, `tasks/actions.ts`, `ItemSheet.tsx`, `counter/layout.tsx`, `ForYou.tsx`, `ItemRow.tsx`, `read.ts`, `ShopWindow.tsx`, `WritingDesk.tsx`, `TicketBooth.tsx`, `ShiftRoom.tsx`, `web/package.json`, `journal/[slug]/page.tsx`, `toFaDigits`, `RecordFlow.tsx`, `payload.config.ts`, `revalidate.ts`, `apps_web_src_payload_types`, `WaysTable.tsx`, `Stats.tsx`, `[locale]/page.tsx`, `track`, `site.ts`, `Composer.tsx`, `surveys/queries.ts`, `views.tsx`, `instagramFeed.ts`, `SiteFooter.tsx`, `HourPicks.tsx`, `[locale]/menu/page.tsx`, `(payload)/layout.tsx`, `MyCard.tsx`, `trayStore.ts`, `engine/server.ts`, `SectionGate`, `session.ts`, `SeasonFeature.tsx`, `passes.ts`, `proxy.ts`, `GamesApp.tsx`, `next.config.ts`?**
  _High betweenness centrality (0.197) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `ABI_SHIFT_EPOCH`, `ABI_SHIFT_SUITE`, `ABI_SHIFT_TEST_CONTAINER` to the rest of the system?**
  _136 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `migrations/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `react` connect `toFaDigits` to `TasksRoom.tsx`, `Insights.tsx`, `CashierDisplay.tsx`, `Booth.tsx`, `Gramophone.tsx`, `src/constants.ts`, `timelineLogic.ts`, `MenuDesk.tsx`, `getPayloadClient`, `MenuExperience.tsx`, `next`, `[locale]/layout.tsx`, `MusicRoom.tsx`, `PhoneCorner.tsx`, `TableRoom.tsx`, `Shell.tsx`, `PasswordForm.tsx`, `SignboardRoom.tsx`, `games.ts`, `attendanceRoute.ts`, `PricesRoom.tsx`, `ItemSheet.tsx`, `counter/layout.tsx`, `ForYou.tsx`, `ItemRow.tsx`, `PageLoading`, `ShopWindow.tsx`, `WritingDesk.tsx`, `TicketBooth.tsx`, `faNum`, `ShiftRoom.tsx`, `web/package.json`, `journal/[slug]/page.tsx`, `RecordFlow.tsx`, `menu/queries.ts`, `WaysTable.tsx`, `Stats.tsx`, `site.ts`, `track`, `Composer.tsx`, `[locale]/page.tsx`, `views.tsx`, `Brand.tsx`, `SiteFooter.tsx`, `HourPicks.tsx`, `[locale]/menu/page.tsx`, `(payload)/layout.tsx`, `MyCard.tsx`, `trayStore.ts`, `engine/server.ts`, `session.ts`, `Sheet`, `SeriesDesk.tsx`, `SurveyResults.tsx`, `SeasonFeature.tsx`, `MonthlyRanking.tsx`, `SeasonLayer.tsx`, `TaskComposer.tsx`, `GamesApp.tsx`?**
  _High betweenness centrality (0.162) - this node is a cross-community bridge._
- **Should `shifts/data.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09193438140806562 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._