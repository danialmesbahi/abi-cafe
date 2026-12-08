# Graph Report - Abi Cafe  (2026-12-08)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 4488 nodes · 13463 edges · 198 communities (149 shown, 49 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 223 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `86f28765`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- migrations/index.ts
- shifts/data.test.ts
- TasksRoom.tsx
- Gramophone.tsx
- Booth.tsx
- CoverageDesk
- CalendarBarActions
- SurveyRunner.tsx
- toFaDigits
- MenuDesk.tsx
- security.ts
- getPayloadClient
- MenuExperience.tsx
- next
- [locale]/layout.tsx
- MusicRoom.tsx
- Tapes.tsx
- TableRoom.tsx
- SignboardRoom.tsx
- state.ts
- PhoneCorner.tsx
- members/server.ts
- games.ts
- keys.ts
- LogoutKey.tsx
- PricesRoom.tsx
- shifts/access.ts
- ItemSheet.tsx
- @playwright/test
- tokens/src/index.ts
- ForYou.tsx
- ItemRow.tsx
- PageLoading
- read.ts
- برنامه شیفت‌ها
- FlavorMap.tsx
- WritingDesk.tsx
- payload
- TicketBooth.tsx
- TodayBoard.tsx
- time.ts
- گزارش کارکرد ماه شمسی
- CLAUDE.md (project instructions for Claude)
- web/package.json
- journal/[slug]/page.tsx
- persian.ts
- RecordFlow.tsx
- payload.config.ts
- EngineRoom.tsx
- revalidate.ts
- [locale]/page.tsx
- jalali.ts
- Blue Card guest profile (کارت آبی)
- menu/queries.ts
- WaysTable.tsx
- preview-main.mjs
- Stats.tsx
- tags.ts
- دیدن رسید در کارکرد روز پس از تأیید، اصلاح یا ابطال
- HarborHero.tsx
- SailNav.tsx
- Composer.tsx
- instagramFeed.ts
- src/constants.ts
- track
- Voices.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- menu/[slug]/page.tsx
- Dooz.ts
- demo-voices.ts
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
- mobile.spec.ts
- counter/actions.ts
- باز کردن پاره واقعی هم‌زمان در فرم همان صفحه
- مدیریت تکرار از نوار یک شیفت تکرارشونده
- Architecture doc
- Hall
- اعلام عدم حضور و حل تعارض
- StaffNotes.ts
- scripts
- Surveys.ts
- Posts.ts
- attendance-room.spec.ts
- deadline.ts
- کارت رسید با زمان تصمیم، نام مدیر و دلیل
- codes.ts
- بازبینی دوباره پیشنهاد پس از تغییر نتیجه
- pwa.ts
- SeasonFeature.tsx
- persianText.ts
- منوی کوچک نوار شیفت و ساعت دقیق
- compilerOptions
- DieCard.tsx
- 20261031_015100_v26_cup_layers.ts
- Task board and employee task interactions
- طرح پروفایل مهمان‌ها («کارت آبی»)
- passes.ts
- browser.sh
- Dooz
- read.mjs
- update.sh
- MeTaskScore.tsx
- proxy.ts
- [locale]/games/page.tsx
- next.config.ts
- engine.test.ts
- سرور آنلاین سایت (در حال ساخت)
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- Insights.tsx
- CashierDisplay.tsx
- dependencies
- boot.ts
- devDependencies
- Hall.ts
- voice.spec.ts
- tasks/run.sh
- scripts
- دفتر برنامه شیفت‌ها
- shifts/run.sh
- موتورخانه: پنل خصوصی توسعه‌دهنده
- tokens/package.json
- ref_path
- Three-stamp login sheet (phone, code, name/face)
- Shell.tsx
- qrcode
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- shot.mjs
- tehranDate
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
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `اولویت پوشش پیوسته طولانی‌تر برای همکار تازه` --conceptually_related_to--> `coveragePlan()`  [INFERRED]
  docs/attendance-fa.md → apps/web/src/modules/shifts/coverage.ts
- `نمایش سهم قبل و بعد از نیمه‌شب در روزهای مربوط` --conceptually_related_to--> `coveragePlan()`  [INFERRED]
  docs/attendance-fa.md → apps/web/src/modules/shifts/coverage.ts
- `روزهای متأثر از خروج جاافتاده با بازه احتمالی تا ۲۴ ساعت` --conceptually_related_to--> `summarize()`  [INFERRED]
  docs/attendance-fa.md → apps/web/src/modules/shifts/attendance/report.ts
- `حفظ زمان دقیق تا ثانیه برای ثبت تغییرنیافته` --conceptually_related_to--> `AttendanceForms()`  [INFERRED]
  docs/attendance-fa.md → apps/web/src/modules/counter/rooms/shifts/AttendanceForms.tsx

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
- **وضعیت صف، انتخاب محدوده، بازگشت و رسید پس از ثبت تصمیم** — docs_design_language_scoped_report_to_attendance_queue, docs_design_language_attendance_queue_scope_control, docs_design_language_attendance_queue_return_navigation, docs_design_language_review_confirmation_receipt_link [EXTRACTED 1.00]
- **ویرایش دقیقه‌ای، بازبینی تغییر و تأیید در تقویم افقی روز** — docs_design_language_daily_horizontal_shift_calendar, docs_design_language_shift_bar_keyboard_preview, docs_staff_guide_fa_shift_bar_keyboard_edge_adjustment, docs_staff_guide_fa_shift_bar_keyboard_review_confirmation [EXTRACTED 1.00]

## Communities (198 total, 49 thin omitted)

### Community 1 - "shifts/data.test.ts"
Cohesion: 0.06
Nodes (98): down(), up(), down(), up(), acceptCoverageAction(), applySeriesChangeAction(), change(), coverageNeedAction() (+90 more)

### Community 2 - "TasksRoom.tsx"
Cohesion: 0.05
Nodes (85): JALALI_MONTHS, tehranDayLine(), Mark(), NoteInput, ChevronIcon(), MonthlyRanking(), TrophyIcon(), AudienceSelection (+77 more)

### Community 3 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (47): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+39 more)

### Community 4 - "Booth.tsx"
Cohesion: 0.06
Nodes (58): NameEditor(), PenIcon(), Toast, useToast(), RATES, useAudio(), VoiceAudio, Back() (+50 more)

### Community 5 - "CoverageDesk"
Cohesion: 0.15
Nodes (19): readCoverageAction(), CoverageDesk(), cancelNeed(), change(), clearNeed(), fillNeed(), load(), refreshPlan() (+11 more)

### Community 6 - "CalendarBarActions"
Cohesion: 0.38
Nodes (5): CalendarBarActions(), action(), dismiss(), outside(), Icon()

### Community 7 - "SurveyRunner.tsx"
Cohesion: 0.09
Nodes (32): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSource() (+24 more)

### Community 8 - "toFaDigits"
Cohesion: 0.06
Nodes (98): toFaDigits(), AbsenceConflictDecision(), SpanList(), AbsenceDecisionTimes(), AbsenceEditor(), Props, readAbsenceRequestsAction(), readRequestReviewAction() (+90 more)

### Community 9 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (77): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), faNum(), deleteShelfAction(), reorderCategoriesAction(), reorderItemsAction() (+69 more)

### Community 10 - "security.ts"
Cohesion: 0.11
Nodes (45): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), DELETE() (+37 more)

### Community 11 - "getPayloadClient"
Cohesion: 0.10
Nodes (58): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, saveStoryAction(), Story, CategoryDraft, CategoryDraftInput (+50 more)

### Community 12 - "MenuExperience.tsx"
Cohesion: 0.10
Nodes (35): ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks(), needsChoice(), pickOf(), HomePicks() (+27 more)

### Community 13 - "next"
Cohesion: 0.06
Nodes (68): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+60 more)

### Community 14 - "[locale]/layout.tsx"
Cohesion: 0.06
Nodes (50): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+42 more)

### Community 15 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (42): addRecordAction(), clean(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction(), TONES, Words (+34 more)

### Community 16 - "Tapes.tsx"
Cohesion: 0.10
Nodes (38): formatDayMonth(), formatDuration(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice (+30 more)

### Community 17 - "TableRoom.tsx"
Cohesion: 0.10
Nodes (32): blockTableAction(), createTableAction(), nameOf(), nameTaken(), renameTableAction(), Table, TablesBoard, CopyGlyph() (+24 more)

### Community 18 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 19 - "state.ts"
Cohesion: 0.20
Nodes (13): manifest(), COUNTER_MODES, CounterMode, GUEST_MODES, GuestMode, MODE_LABEL, Section, SectionId (+5 more)

### Community 20 - "PhoneCorner.tsx"
Cohesion: 0.11
Nodes (28): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+20 more)

### Community 21 - "members/server.ts"
Cohesion: 0.09
Nodes (33): dynamic, MePage(), metadata, codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf() (+25 more)

### Community 22 - "games.ts"
Cohesion: 0.08
Nodes (40): centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door(), go() (+32 more)

### Community 23 - "keys.ts"
Cohesion: 0.08
Nodes (30): GamePasses, ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+22 more)

### Community 24 - "LogoutKey.tsx"
Cohesion: 0.80
Nodes (4): ExitIcon(), Leave(), LogoutKey(), useDialog()

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (36): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+28 more)

### Community 26 - "shifts/access.ts"
Cohesion: 0.13
Nodes (21): KeyHolder, absenceRemainder, canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule(), RemainderPermit, scheduleRead() (+13 more)

### Community 27 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (32): Bean(), Cube(), CupDiagram(), ING, Steam(), TasteMeter(), useDragRail(), ArrowIcon() (+24 more)

### Community 28 - "@playwright/test"
Cohesion: 0.09
Nodes (13): pages, OWNED, codes, phone(), tag, adminApi(), BASE, isOn() (+5 more)

### Community 29 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 30 - "ForYou.tsx"
Cohesion: 0.14
Nodes (31): FocusRequest, ForYou(), change(), TaskGroup(), TaskRow(), useDeadlineClock(), ConfirmedMark, currentDeadline() (+23 more)

### Community 31 - "ItemRow.tsx"
Cohesion: 0.12
Nodes (33): formatPrice(), lockScroll(), unlockScroll(), Pick, signedPrice(), ChoicePop(), beans(), ItemCard (+25 more)

### Community 32 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 33 - "read.ts"
Cohesion: 0.07
Nodes (61): down(), up(), readAttendanceMonthAction(), readAttendanceQueueAction(), readDutyPlansAction(), AttendanceDesk(), Params, selectedPerson() (+53 more)

### Community 34 - "برنامه شیفت‌ها"
Cohesion: 0.13
Nodes (16): جمع ساعات برنامه‌ریزی‌شده روز کنار نام همکار, تقویم روزانه با ردیف هر همکار، محور راست به چپ و افزودن کنار نام, ثبت تاریخ‌های تیک‌خورده بعد از پیش‌نمایش تداخل‌ها, برگردون برای ثبت گروهی تکرار شیفت, تکرار شیفت پس از انتخاب همکار و ساعت, فهرست بازه‌ها برای دیدن ساعت دقیق شیفت‌های همان روز, تغییر دقیقه‌ای پاره با صفحه‌کلید و پیکان‌ها, تداخل‌های این روز در تقویم شیفت‌ها (+8 more)

### Community 35 - "FlavorMap.tsx"
Cohesion: 0.10
Nodes (23): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+15 more)

### Community 36 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (39): openStoryAction(), Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText() (+31 more)

### Community 37 - "payload"
Cohesion: 0.19
Nodes (14): guardFields(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf(), DAILY (+6 more)

### Community 38 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (33): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+25 more)

### Community 39 - "TodayBoard.tsx"
Cohesion: 0.12
Nodes (21): Sheet(), OpenEditor(), submit(), Board, BoardItem, AnnounceSheet(), Entry, Group (+13 more)

### Community 40 - "time.ts"
Cohesion: 0.07
Nodes (33): Conflict, Props, scopes, changeStartDay(), mode(), pick(), patternOptions, patterns (+25 more)

### Community 41 - "گزارش کارکرد ماه شمسی"
Cohesion: 0.07
Nodes (31): کارکرد از نوبت‌های بسته و تأییدشده, ذخیره نشدن مختصات گوشی و کد صندوق در رسید حضور, نیازمند بررسی برای نوبت منتظر تأیید یا خروج فراموش‌شده, بازگشت از صف حضور با حفظ همکار و روز پایان گزارش, انتخاب میان همه نوبت‌های مجاز و نوبت‌های همکار در بازه گزارش, کد شش‌رقمی حضور صندوق, چرخش یک‌دقیقه‌ای کد شش‌رقمی صندوق, شمارش اعتبار باقی‌مانده کد صندوق بر اساس زمان سرور (+23 more)

### Community 42 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.09
Nodes (24): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), CLAUDE.md (project instructions for Claude), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+16 more)

### Community 43 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 44 - "journal/[slug]/page.tsx"
Cohesion: 0.07
Nodes (44): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+36 more)

### Community 45 - "persian.ts"
Cohesion: 0.06
Nodes (73): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, toLatinDigits(), weekday, Dropdown(), HOURS (+65 more)

### Community 46 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (37): metadata, RecordPage(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport (+29 more)

### Community 47 - "payload.config.ts"
Cohesion: 0.08
Nodes (22): Item, MEALS, AnalyticsEvents, Authors, group, JournalCategories, Tags, closed (+14 more)

### Community 48 - "EngineRoom.tsx"
Cohesion: 0.20
Nodes (16): setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf(), Lever() (+8 more)

### Community 49 - "revalidate.ts"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 50 - "[locale]/page.tsx"
Cohesion: 0.09
Nodes (35): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+27 more)

### Community 51 - "jalali.ts"
Cohesion: 0.06
Nodes (68): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+60 more)

### Community 52 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 53 - "menu/queries.ts"
Cohesion: 0.07
Nodes (34): NEW, SkinPicker(), ChoiceGroupVM, Menu, DietTag, HOUR_RE, Ingredient, Ink (+26 more)

### Community 54 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 55 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 56 - "Stats.tsx"
Cohesion: 0.08
Nodes (48): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+40 more)

### Community 57 - "tags.ts"
Cohesion: 0.13
Nodes (28): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile() (+20 more)

### Community 58 - "دیدن رسید در کارکرد روز پس از تأیید، اصلاح یا ابطال"
Cohesion: 0.09
Nodes (21): ثبت ورود تازه بعد از خروج فراموش‌شده, تفکیک برچسب ساعت اصلاح‌شده و خروج ثبت‌شده توسط مدیر, سهم روز از نوبت شبانه کنار رسید کامل, حفظ زمان دقیق تا ثانیه برای ثبت تغییرنیافته, اصلاح یا ابطال نوبت با سابقه تصمیم, بازبینی روزهای شمسی و مدت ورود تا خروج پیش از ثبت, دیدن رسید در کارکرد روز پس از تأیید، اصلاح یا ابطال, باز کردن تاریخ تازه اگر زمان اصلاح‌شده خارج بازه گزارش باشد (+13 more)

### Community 59 - "HarborHero.tsx"
Cohesion: 0.23
Nodes (10): HarborHero(), HERO_ART, Daypart, daypartNow(), DAYPARTS, cx(), Key(), MenuKey() (+2 more)

### Community 60 - "SailNav.tsx"
Cohesion: 0.21
Nodes (10): useSitePath(), AnalyticsTracker(), setSource(), HeaderShell(), Move, MOVES, SailNav(), SiteHeader() (+2 more)

### Community 61 - "Composer.tsx"
Cohesion: 0.09
Nodes (36): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove(), save() (+28 more)

### Community 62 - "instagramFeed.ts"
Cohesion: 0.07
Nodes (47): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), Album() (+39 more)

### Community 63 - "src/constants.ts"
Cohesion: 0.12
Nodes (24): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), Bar(), fa(), MOOD_FA (+16 more)

### Community 64 - "track"
Cohesion: 0.16
Nodes (15): metadata, NotFound(), flush(), flushTrack(), optedOut(), queue, sessionId(), track() (+7 more)

### Community 65 - "Voices.ts"
Cohesion: 0.15
Nodes (12): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+4 more)

### Community 66 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.08
Nodes (35): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), DailyStats (nightly rollup of raw events) (+27 more)

### Community 67 - "menu/[slug]/page.tsx"
Cohesion: 0.26
Nodes (14): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, ItemPage(), TAG_LABEL, DIET_TAGS, findItem() (+6 more)

### Community 68 - "Dooz.ts"
Cohesion: 0.20
Nodes (11): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+3 more)

### Community 69 - "demo-voices.ts"
Cohesion: 0.17
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+4 more)

### Community 70 - "راهنمای کارها و یادداشت‌ها"
Cohesion: 0.12
Nodes (16): مهلت یک‌باره یا روزانه، نزدیک‌ترین مهلت و دیرکرد, پیگیری کارها، وضعیت گیرندگان و گزارش روز, کار فردی، داوطلبانه و یادداشت, انتخاب روز و بازه کاری از تقویم شیفت‌ها, گیرندگان ثابت بر اساس فرد، نقش و برنامه واقعی شیفت‌ها, اصلاح متن و بازیابی کار بایگانی‌شده, راهنمای کارها و یادداشت‌ها, نوبت روزانه تهران و امتیاز کار (+8 more)

### Community 71 - "seed.ts"
Cohesion: 0.14
Nodes (19): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+11 more)

### Community 72 - "room.spec.ts"
Cohesion: 0.18
Nodes (9): assign(), barDetails(), caseDay(), chooseRange(), copy(), editBar(), moreTools(), setTime() (+1 more)

### Community 73 - "SiteFooter.tsx"
Cohesion: 0.10
Nodes (26): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+18 more)

### Community 74 - "پنل پیشنهاد چیدمان"
Cohesion: 0.11
Nodes (15): ساعت آغاز ثابت سایر پیشنهادها, محاسبه پوشش امروز از ساعت نشان‌داده‌شده, تعداد لازم، در برنامه، پیشنهادی و کمبود باقی‌مانده هر بازه, پیشنهاد و کمبود نیروی روز باز, ویرایش نیاز ثبت‌شده در «نیروی لازم», پیشنهاد چیدمان, نام همکارهای دارای عدم حضور زیر بازه مرتبط, تعداد لازم، در برنامه، پیشنهادی و وضعیت باقی‌مانده در یک ردیف (+7 more)

### Community 75 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 76 - "HourPicks.tsx"
Cohesion: 0.19
Nodes (8): HourGlyph(), HourPicks(), Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote(), react-dom

### Community 77 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (24): token(), until(), wait(), ANALYTICS_EVENTS, VOICE_MOODS, sign(), signGuestToken(), verifyGuestToken() (+16 more)

### Community 78 - "[locale]/menu/page.tsx"
Cohesion: 0.13
Nodes (22): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+14 more)

### Community 79 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 80 - "MyCard.tsx"
Cohesion: 0.07
Nodes (36): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, MyCard() (+28 more)

### Community 81 - "matchScore"
Cohesion: 0.18
Nodes (15): normalizeFa(), searchKey(), slugify(), FA, faWord(), haystack, latinWord(), matchScore() (+7 more)

### Community 82 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 83 - "trayStore.ts"
Cohesion: 0.16
Nodes (22): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+14 more)

### Community 84 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 85 - "engine/server.ts"
Cohesion: 0.23
Nodes (18): lockAction(), SwitchResult, Modes, device(), ENGINE_PATH, engineConfigured(), engineOwner(), engineSession() (+10 more)

### Community 86 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 87 - "راهنمای کارکنان (Staff guide)"
Cohesion: 0.15
Nodes (21): ثبت‌های اخیر امتیاز کارهای همکار, راهنمای کارکنان (Staff guide), نیازمند بررسی پس از گذشت ۱۶ ساعت یا ثبت ورود تازه پس از خروج فراموش‌شده, بازه گزارش و تنظیمات حضور, تأخیر، اضافه‌کاری و اختلاف ساعت‌ها, گرفتن کد تازه وقتی اعتبار کد صندوق رو به پایان است, دیدن ساعت اولیه و نتیجه بررسی مکان در سابقه بررسی مدیر, ورود و خروج (+13 more)

### Community 88 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 89 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 90 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 91 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 92 - "SectionGate"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 93 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 95 - "counter/actions.ts"
Cohesion: 0.07
Nodes (55): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+47 more)

### Community 96 - "باز کردن پاره واقعی هم‌زمان در فرم همان صفحه"
Cohesion: 0.12
Nodes (15): ثبت تراکنشی شیفت و تصمیم درباره محدوده عدم حضور, اثر رد کامل وقتی پاره‌های شیفت تمام درخواست را می‌پوشانند, حفظ عدم حضور در فاصله بین پاره‌ها و روزهای دیگر, انتخاب صریح رد کل درخواست با وجود زمان باقی‌مانده, درخواست‌های جاری و آینده, حفظ درخواست با تغییر ساعت شیفت, نمای درخواست‌های خود مدیر, حفظ زمان‌های دیگر با «فقط زمان تداخل» (+7 more)

### Community 97 - "مدیریت تکرار از نوار یک شیفت تکرارشونده"
Cohesion: 0.15
Nodes (17): تکرار روزهای انتخابی در هفته‌های یکی‌درمیان, ثبت گروهی تاریخ‌های تیک‌خورده پس از بررسی دوباره هم‌زمانی, ویرایش هر نوبت تکراری مانند شیفت عادی, برگرداندن کل ثبت گروهی شیفت‌های تکراری, پیش‌نمایش روزهای قابل ثبت و دارای تداخل, الگوی روزانه یا هفتگی، روزهای هفته و تاریخ پایان تکرار, محدوده نوبت‌های آینده از روز نوار برای همین همکار یا همه همکارهای برنامه, حفظ نوبت‌های شروع‌شده و جداگانه ویرایش‌شده در مدیریت تکرار (+9 more)

### Community 98 - "Architecture doc"
Cohesion: 0.16
Nodes (10): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, Payload DB-backed job queue (notifyVoice, purgeAnalytics), S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants) (+2 more)

### Community 99 - "Hall"
Cohesion: 0.21
Nodes (5): clear(), Guest, Hall, isReadyGame(), GuestClaims

### Community 100 - "اعلام عدم حضور و حل تعارض"
Cohesion: 0.16
Nodes (14): فهرست تداخل پاره‌های فعال و باز کردن فرم بررسی کنار تقویم, چهار صف درخواست عدم حضور, اعلام عدم حضور برای یک یا چند روز کامل با تاریخ پایان فراگیر, اعلام عدم حضور برای بازه ساعتی, انتخاب همه همکاران یا درخواست‌های من, ویرایش یا حذف عدم حضور آینده خود, اعلام عدم حضور و حل تعارض, خلاصه تاریخ و دلیل و دکمه ثابت ثبت عدم حضور (+6 more)

### Community 101 - "StaffNotes.ts"
Cohesion: 0.27
Nodes (9): isStaff(), publishedOrStaff(), ownMarks(), readMine(), StaffNoteMarks, StaffNotes, isMarkWrite(), markContext (+1 more)

### Community 102 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 103 - "Surveys.ts"
Cohesion: 0.19
Nodes (9): formatSlug(), slugField(), MenuCategories, SKINS, common, options, questionBlocks, surveyResultsAccess (+1 more)

### Community 104 - "Posts.ts"
Cohesion: 0.15
Nodes (13): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+5 more)

### Community 106 - "deadline.ts"
Cohesion: 0.26
Nodes (14): deadlineDay, DeadlineValidation, Occurrence, oneOffCutoff(), optionalField(), parseTaskDeadline(), Repeat, taskDeadlineCutoff() (+6 more)

### Community 107 - "کارت رسید با زمان تصمیم، نام مدیر و دلیل"
Cohesion: 0.19
Nodes (11): رسید بازه اصلی، بازه‌های ردشده و بازه‌های باقی‌مانده در زمان تصمیم, تاریخ، تصمیم‌گیرنده و دلیل در رسید ردشده‌ها, نمایش جداگانه بازه اصلی، ردشده و باقی‌مانده در کارت تصمیم, نمایش نتیجه رد عدم حضور در تقویم شخصی, کلیدهای وضعیت درخواست و محدوده همکارها بالای فهرست, انتخاب پیش‌فرض هم‌پوشانی و گزینه کل درخواست هنگام وجود باقی‌مانده, کارت رسید با زمان تصمیم، نام مدیر و دلیل, فرم آخرین پاره در همان صفحه و بازگشت به فهرست و تقویم قبلی (+3 more)

### Community 108 - "codes.ts"
Cohesion: 0.27
Nodes (9): deviceOf(), dynamic, POST(), cachedStates(), forgetTableCodes(), keepStates(), attribute(), tableStates() (+1 more)

### Community 109 - "بازبینی دوباره پیشنهاد پس از تغییر نتیجه"
Cohesion: 0.17
Nodes (9): بازبینی هم‌زمانی و ثبت تراکنشی پیشنهادهای پذیرفته‌شده, کلید به‌روزرسانی در سربرگ و پیش‌نمایش تازه در همان پنجره, افزودن یا ویرایش نیاز هم‌زمان با انتخاب عنوان، روز، ساعت و تعداد, به‌روزرسانی پیشنهادها و بازبینی دوباره قبل از ثبت, چیدمان و کمبودهای روز انتخاب‌شده, بررسی تعداد لازم، شیفت موجود، افراد پیشنهادی، کمبود و عدم حضور, بررسی دوباره نتیجه تازه پیش از ثبت پیشنهاد, انتخاب عنوان کاری پوشش نیرو از فهرست کارکنان (+1 more)

### Community 110 - "pwa.ts"
Cohesion: 0.31
Nodes (9): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+1 more)

### Community 111 - "SeasonFeature.tsx"
Cohesion: 0.24
Nodes (11): Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, two(), useDepth() (+3 more)

### Community 112 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 113 - "منوی کوچک نوار شیفت و ساعت دقیق"
Cohesion: 0.18
Nodes (11): تاریخ‌گزین کوچک روز آغاز و پایان, کپی شیفت به روز دیگر همراه پاره‌ها و فاصله‌ها, ویرایش شیفت از منوی نوار و ورود دقیقه با صفحه‌کلید, ویرایش جداگانه شیفت‌های ثبت‌شده پیش از مدیریت تکرار, تبدیل ورودی ۸ و ۸۳۰ به ۰۸:۰۰ و ۰۸:۳۰ در فرم شیفت, حفظ نوبت‌های شروع‌شده یا جداگانه ویرایش‌شده, مدیریت تکرار برای جابه‌جایی یا لغو نوبت‌های آینده, همین شیفت برای همکار دیگر (+3 more)

### Community 114 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 115 - "DieCard.tsx"
Cohesion: 0.26
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 116 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 117 - "Task board and employee task interactions"
Cohesion: 0.20
Nodes (8): Task board and employee task interactions, Task board disclosures for recipient progress, advanced filters and ranking, Same-day links between the shift calendar and task board, Individual completion undo with focus returned to the completion key, Recipient review when the schedule changes before sending, Night composer sheet with persistent send key, keyboard choice groups, and exact recipient preview, Jalali deadlines, Tehran clock, deadline sorting and late text, Actual work segments for task targeting and filtering

### Community 118 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 119 - "passes.ts"
Cohesion: 0.16
Nodes (19): dynamic, POST(), dynamic, GET(), cleanFa(), SECURE_COOKIES, avatarOf(), Claim (+11 more)

### Community 120 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 122 - "read.mjs"
Cohesion: 0.10
Nodes (14): stamp, requireTestCluster(), port, captionOf(), count(), dayOf(), decode(), EVERY_H (+6 more)

### Community 123 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 124 - "MeTaskScore.tsx"
Cohesion: 0.33
Nodes (5): awardDate, faInt(), formatCurrentMonthLabel(), safeInt(), StaffTaskScoreData

### Community 125 - "proxy.ts"
Cohesion: 0.16
Nodes (17): everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap(), sectionOfPath() (+9 more)

### Community 126 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 127 - "next.config.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 128 - "engine.test.ts"
Cohesion: 0.38
Nodes (5): DEFAULT_MODES, base32(), totpAt(), RFC-6238, RFC-6238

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

### Community 133 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 134 - "boot.ts"
Cohesion: 0.29
Nodes (11): bootEngine(), forcedOff(), storedModes(), withCeiling(), ensureEngine(), guestMode(), loadEngine(), readStoredModes() (+3 more)

### Community 135 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 136 - "Hall.ts"
Cohesion: 0.33
Nodes (5): GuestT, HallState, Invite, GAMES, @colyseus/schema

### Community 137 - "voice.spec.ts"
Cohesion: 0.40
Nodes (4): call(), created, photoFile, speak()

### Community 138 - "tasks/run.sh"
Cohesion: 0.20
Nodes (8): ABI_TASK_QA_CONTAINER, ABI_TASK_QA_DIR, ABI_TASK_QA_PASSWORD, NEXT_TELEMETRY_DISABLED, PAYLOAD_SECRET, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 139 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 140 - "دفتر برنامه شیفت‌ها"
Cohesion: 0.18
Nodes (11): کارت جزئیات کنار نوار شیفت, تقویم افقی یک‌روزه شیفت‌ها با یک ردیف برای هر همکار, ویرایش همین شیفت در کارت جزئیات نوار شیفت, پیش‌نویس شیفت از لمس یا کشیدن روی زمان خالی, مدیریت تکرار در کارت جزئیات نوار شیفت, محور شیفت از ۰۰:۰۰ راست تا ۲۴:۰۰ چپ و نام‌های ثابت, پیش‌نمایش نوبت‌ها، محدوده همکارها و تاریخ آغاز تغییر تکرار, دفتر برنامه شیفت‌ها (+3 more)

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
Cohesion: 0.08
Nodes (14): DRAWN, vite-tsconfig-paths, brand, fs, out, path, sharp, waves (+6 more)

### Community 145 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 146 - "Shell.tsx"
Cohesion: 0.08
Nodes (50): ClosedRoom(), dynamic, metadata, dynamic, MePage(), metadata, art(), dayLine() (+42 more)

### Community 147 - "qrcode"
Cohesion: 0.40
Nodes (3): qrcode, bytes, require

### Community 148 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 152 - "tehranDate"
Cohesion: 0.08
Nodes (41): dynamic, metadata, TasksPage(), tehranDate(), down(), up(), down(), up() (+33 more)

### Community 153 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 159 - "مقایسه حضور تأییدشده با بازه‌های شیفت"
Cohesion: 0.67
Nodes (3): گزارش اختلاف شیفت شبانه زیر تاریخ شروع شیفت, مقایسه حضور تأییدشده با بازه‌های شیفت, انتساب ورود و خروج پیوسته به اولین و آخرین پاره شیفت

### Community 187 - "site.ts"
Cohesion: 0.08
Nodes (36): GET(), revalidate, GET(), revalidate, robots(), AboutPage(), revalidate, JournalPage() (+28 more)

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **134 isolated node(s):** `ABI_SHIFT_EPOCH`, `ABI_SHIFT_SUITE`, `ABI_SHIFT_TEST_CONTAINER`, `ABI_SHIFT_TEST_PASSWORD`, `DATABASE_URL` (+129 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1334 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **49 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `shifts/data.test.ts`, `TasksRoom.tsx`, `Gramophone.tsx`, `Booth.tsx`, `SurveyRunner.tsx`, `toFaDigits`, `MenuDesk.tsx`, `security.ts`, `getPayloadClient`, `MenuExperience.tsx`, `[locale]/layout.tsx`, `MusicRoom.tsx`, `Tapes.tsx`, `TableRoom.tsx`, `Shell.tsx`, `state.ts`, `PhoneCorner.tsx`, `members/server.ts`, `tehranDate`, `serverErrors.ts`, `ItemSheet.tsx`, `ForYou.tsx`, `ItemRow.tsx`, `read.ts`, `FlavorMap.tsx`, `WritingDesk.tsx`, `TicketBooth.tsx`, `web/package.json`, `journal/[slug]/page.tsx`, `persian.ts`, `RecordFlow.tsx`, `EngineRoom.tsx`, `revalidate.ts`, `[locale]/page.tsx`, `jalali.ts`, `WaysTable.tsx`, `Stats.tsx`, `site.ts`, `SailNav.tsx`, `Composer.tsx`, `instagramFeed.ts`, `HarborHero.tsx`, `track`, `menu/[slug]/page.tsx`, `SiteFooter.tsx`, `HourPicks.tsx`, `[locale]/menu/page.tsx`, `(payload)/layout.tsx`, `MyCard.tsx`, `engine/server.ts`, `engine/page.tsx`, `SectionGate`, `counter/actions.ts`, `SeasonFeature.tsx`, `DieCard.tsx`, `passes.ts`, `proxy.ts`, `[locale]/games/page.tsx`, `next.config.ts`?**
  _High betweenness centrality (0.193) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `ABI_SHIFT_EPOCH`, `ABI_SHIFT_SUITE`, `ABI_SHIFT_TEST_CONTAINER` to the rest of the system?**
  _134 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `migrations/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `react` connect `toFaDigits` to `TasksRoom.tsx`, `Insights.tsx`, `Booth.tsx`, `CashierDisplay.tsx`, `Gramophone.tsx`, `SurveyRunner.tsx`, `MenuDesk.tsx`, `getPayloadClient`, `MenuExperience.tsx`, `next`, `[locale]/layout.tsx`, `MusicRoom.tsx`, `Tapes.tsx`, `TableRoom.tsx`, `Shell.tsx`, `SignboardRoom.tsx`, `PhoneCorner.tsx`, `games.ts`, `LogoutKey.tsx`, `PricesRoom.tsx`, `ItemSheet.tsx`, `ForYou.tsx`, `ItemRow.tsx`, `PageLoading`, `FlavorMap.tsx`, `WritingDesk.tsx`, `TicketBooth.tsx`, `TodayBoard.tsx`, `time.ts`, `web/package.json`, `journal/[slug]/page.tsx`, `persian.ts`, `RecordFlow.tsx`, `EngineRoom.tsx`, `[locale]/page.tsx`, `jalali.ts`, `menu/queries.ts`, `WaysTable.tsx`, `Stats.tsx`, `HarborHero.tsx`, `SailNav.tsx`, `Composer.tsx`, `src/constants.ts`, `track`, `menu/[slug]/page.tsx`, `Brand.tsx`, `SiteFooter.tsx`, `HourPicks.tsx`, `(payload)/layout.tsx`, `MyCard.tsx`, `trayStore.ts`, `engine/page.tsx`, `counter/actions.ts`, `SeasonFeature.tsx`, `DieCard.tsx`?**
  _High betweenness centrality (0.139) - this node is a cross-community bridge._
- **Should `shifts/data.test.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06336915297092288 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._