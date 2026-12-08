# Graph Report - Abi Cafe  (2026-12-08)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 4631 nodes · 13620 edges · 202 communities (155 shown, 47 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 231 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1136a166`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- migrations/index.ts
- shifts/actions.ts
- TaskComposer.tsx
- Gramophone.tsx
- Booth.tsx
- time.ts
- ShiftRoom
- src/constants.ts
- react
- persian.ts
- security.ts
- getPayloadClient
- FlavorMap.tsx
- session.ts
- [locale]/layout.tsx
- MusicRoom.tsx
- MenuExperience.tsx
- TableRoom.tsx
- SignboardRoom.tsx
- apps_web_src_modules_counter_components_counter_module
- series.ts
- members/server.ts
- games.ts
- absolute
- jsonld.tsx
- PricesRoom.tsx
- keys.ts
- ItemSheet.tsx
- @playwright/test
- tokens/src/index.ts
- ForYou.tsx
- ItemRow.tsx
- PageLoading
- read.ts
- برنامه شیفت‌ها
- ShopWindow.tsx
- WritingDesk.tsx
- payload
- TicketBooth.tsx
- find.ts
- tasks/actions.ts
- گزارش کارکرد ماه شمسی
- CLAUDE.md (project instructions for Claude)
- web/package.json
- RichText.tsx
- faNum
- RecordFlow.tsx
- payload.config.ts
- PhoneCorner.tsx
- revalidate.ts
- journal/[slug]/page.tsx
- toFaDigits
- Blue Card guest profile (کارت آبی)
- menu/queries.ts
- WaysTable.tsx
- preview-main.mjs
- Stats.tsx
- CashierDisplay.tsx
- دیدن همان رسید بررسی‌شده در کارکرد روز پس از ثبت تصمیم
- [locale]/page.tsx
- jalali.ts
- Composer.tsx
- instagramFeed.ts
- surveys/data.ts
- import-music.ts
- Voices.ts
- room.spec.ts
- tehranDate
- Dooz.ts
- surveys/queries.ts
- skins.ts
- seed.ts
- SeasonFeature.tsx
- SiteFooter.tsx
- پنل پیشنهاد چیدمان
- dependencies
- tags.ts
- contracts/src/index.ts
- scripts
- (payload)/layout.tsx
- SurveyDesk.tsx
- codes.ts
- inkCenter.ts
- trayStore.ts
- Hall
- devDependencies
- compilerOptions
- engine/server.ts
- scripts
- qr.ts
- Booth
- members/collections.ts
- SectionGate
- contracts/package.json
- [locale]/games/page.tsx
- counter/actions.ts
- درخواست‌های جاری و آینده، تداخل‌ها، ردشده‌ها و روزهای گذشته تیم
- مدیریت تکرار از نوار یک شیفت تکرارشونده
- CoverageDesk
- games/package.json
- ref_vitest
- StaffNotes.ts
- اعلام عدم حضور ساعتی یا تمام روز با احتساب تاریخ پایان
- TasksRoom.tsx
- Posts.ts
- Shell.tsx
- deadline.ts
- DayBook
- mobile.spec.ts
- [locale]/menu/page.tsx
- site.ts
- اتاق‌ها (staff rooms, one per door)
- persianText.ts
- views.tsx
- compilerOptions
- track
- shifts/access.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- Hall.ts
- passes.ts
- browser.sh
- اعلام عدم حضور و حل تعارض
- read.mjs
- update.sh
- instagram.ts
- next
- Dooz
- next.config.ts
- Users.ts
- سرور آنلاین سایت (در حال ساخت)
- راهنمای کارکنان (Staff guide)
- Insights.tsx
- CupArt.tsx
- dependencies
- کارت جزئیات کنار نوار شیفت
- server-only
- phone.cjs
- ref_path
- tasks/run.sh
- MonthlyRanking.tsx
- گزارش فردی کارکرد ماه
- shifts/run.sh
- موتورخانه: پنل خصوصی توسعه‌دهنده
- tokens/package.json
- TaskComposer
- نیاز به تطبیق ورود یا خروج در صورت پوشش ناقص پاره مربوط
- راهنمای کارها و یادداشت‌ها
- باز کردن پاره واقعی هم‌زمان در فرم همان صفحه
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- devDependencies
- 20261031_015100_v26_cup_layers.ts
- scripts
- Three-stamp login sheet (phone, code, name/face)
- ping/route.ts
- MeTaskScore.tsx
- DieCard.tsx
- InstagramShelf.tsx
- MenuDesk.tsx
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
- serverErrors.ts
- shot.mjs

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 183 edges
2. `toFaDigits()` - 171 edges
3. `next` - 148 edges
4. `react` - 138 edges
5. `actor()` - 86 edges
6. `faNum()` - 82 edges
7. `say()` - 69 edges
8. `tehranDate()` - 64 edges
9. `@payloadcms/db-postgres` - 63 edges
10. `payload` - 63 edges

## Surprising Connections (you probably didn't know these)
- `undoSeriesChange()` --semantically_similar_to--> `بازگردانی تغییرات نوبت‌های ثبت‌شده در مدیریت تکرار`  [INFERRED] [semantically similar]
  apps/web/src/modules/shifts/series.ts → docs/design-language.md
- `AttendanceDays()` --semantically_similar_to--> `تمرکز صفحه‌کلید روی رسید بررسی‌شده میان رسیدهای روز`  [INFERRED] [semantically similar]
  apps/web/src/modules/counter/rooms/shifts/AttendanceDays.tsx → docs/staff-guide-fa.md
- `ShiftRoom()` --semantically_similar_to--> `فیلتر همکارِ صاحب درخواست در تقویم مدیر`  [INFERRED] [semantically similar]
  apps/web/src/modules/counter/rooms/shifts/ShiftRoom.tsx → docs/design-language.md
- `applySeriesChange()` --semantically_similar_to--> `لغو فقط نوبت‌های تیک‌خورده برنامه تکراری`  [INFERRED] [semantically similar]
  apps/web/src/modules/shifts/series.ts → docs/staff-guide-fa.md
- `previewSeries()` --semantically_similar_to--> `فهرست تمام تاریخ‌های الگو در پیش‌نمایش تکرار شیفت`  [INFERRED] [semantically similar]
  apps/web/src/modules/shifts/series.ts → docs/design-language.md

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

## Communities (202 total, 47 thin omitted)

### Community 1 - "shifts/actions.ts"
Cohesion: 0.04
Nodes (101): down(), up(), down(), up(), up(), acceptCoverageAction(), applyAbsenceSeriesAction(), change() (+93 more)

### Community 2 - "TaskComposer.tsx"
Cohesion: 0.09
Nodes (32): AudienceSelection, BoardFilters, BoardSort, BoardStatusFilter, BoardTypeFilter, DEFAULT_TASK_POINTS, MonthlyRankEntry, parsePointsInput() (+24 more)

### Community 3 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (50): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+42 more)

### Community 4 - "Booth.tsx"
Cohesion: 0.12
Nodes (33): formatDuration(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton() (+25 more)

### Community 5 - "time.ts"
Cohesion: 0.10
Nodes (27): absenceImpact(), ShiftPeriod, Assignment, continues(), CoverageBand, coveragePlan(), Need, Shortage (+19 more)

### Community 6 - "ShiftRoom"
Cohesion: 0.15
Nodes (27): newPart(), shiftConflicts(), ShiftRoom(), absenceRepeatSaved(), absenceSeriesChanged(), apply(), closeEditor(), closeRequests() (+19 more)

### Community 7 - "src/constants.ts"
Cohesion: 0.09
Nodes (44): getSource(), FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE (+36 more)

### Community 8 - "react"
Cohesion: 0.04
Nodes (106): AbsenceConflictDecision(), Conflict, Props, scopes, SpanList(), AbsenceDecisionTimes(), AbsenceEditor(), changeStartDay() (+98 more)

### Community 9 - "persian.ts"
Cohesion: 0.05
Nodes (74): ShiftPage(), ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, toLatinDigits(), weekday (+66 more)

### Community 10 - "security.ts"
Cohesion: 0.11
Nodes (44): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+36 more)

### Community 11 - "getPayloadClient"
Cohesion: 0.09
Nodes (62): generateStaticParams(), getPayloadClient, saveWindowAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+54 more)

### Community 12 - "FlavorMap.tsx"
Cohesion: 0.11
Nodes (19): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+11 more)

### Community 13 - "session.ts"
Cohesion: 0.08
Nodes (51): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+43 more)

### Community 14 - "[locale]/layout.tsx"
Cohesion: 0.07
Nodes (42): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+34 more)

### Community 15 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (46): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction() (+38 more)

### Community 16 - "MenuExperience.tsx"
Cohesion: 0.09
Nodes (35): HourGlyph(), HourPicks(), DISC_ART, ITEM_ART, DAYPART, daypartNow(), FlavorMap, Group (+27 more)

### Community 17 - "TableRoom.tsx"
Cohesion: 0.14
Nodes (21): pauseTableAction(), TablesBoard, CopyGlyph(), dayOf(), Dossier(), block(), rename(), Filter (+13 more)

### Community 18 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+29 more)

### Community 19 - "apps_web_src_modules_counter_components_counter_module"
Cohesion: 0.12
Nodes (22): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, Eye(), JsFlag() (+14 more)

### Community 20 - "series.ts"
Cohesion: 0.09
Nodes (41): previewSeriesAction(), saveSeriesAction(), AllCheckbox(), assignmentKey(), availableForDay(), patternOptions, patterns, Props (+33 more)

### Community 21 - "members/server.ts"
Cohesion: 0.05
Nodes (70): DELETE(), dynamic, GET(), dynamic, MePage(), metadata, announceCard(), CardFace() (+62 more)

### Community 22 - "games.ts"
Cohesion: 0.07
Nodes (45): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+37 more)

### Community 23 - "absolute"
Cohesion: 0.16
Nodes (23): robots(), MenuPage(), generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, everything(), globalChange() (+15 more)

### Community 24 - "jsonld.tsx"
Cohesion: 0.09
Nodes (26): GET(), revalidate, GET(), revalidate, cafeJsonLd(), CITY_NAMES, DAY_MAP, NOT_TO_CONFUSE (+18 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (34): PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices, roundTo() (+26 more)

### Community 26 - "keys.ts"
Cohesion: 0.08
Nodes (44): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, dynamic, metadata, PersonVM, Door (+36 more)

### Community 27 - "ItemSheet.tsx"
Cohesion: 0.12
Nodes (25): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+17 more)

### Community 28 - "@playwright/test"
Cohesion: 0.09
Nodes (12): pages, stamp, codes, tag, adminApi(), BASE, isOn(), KEEPER (+4 more)

### Community 29 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 30 - "ForYou.tsx"
Cohesion: 0.18
Nodes (27): FocusRequest, ForYou(), change(), Mark(), TaskGroup(), TaskRow(), useDeadlineClock(), ConfirmedMark (+19 more)

### Community 31 - "ItemRow.tsx"
Cohesion: 0.17
Nodes (26): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+18 more)

### Community 32 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 33 - "read.ts"
Cohesion: 0.07
Nodes (75): down(), up(), readAttendanceMonthAction(), readAttendanceQueueAction(), readCashierCodeAction(), readClockAction(), readDutyPlansAction(), respond() (+67 more)

### Community 34 - "برنامه شیفت‌ها"
Cohesion: 0.08
Nodes (27): تاریخ‌گزین کوچک روز آغاز و پایان, تقویم افقی یک‌روزه شیفت‌ها با یک ردیف برای هر همکار, پیش‌نویس شیفت از لمس یا کشیدن روی زمان خالی, محور شیفت از ۰۰:۰۰ راست تا ۲۴:۰۰ چپ و نام‌های ثابت, جمع ساعات برنامه‌ریزی‌شده روز کنار نام همکار, دفتر برنامه شیفت‌ها, حفظ روز و همکار انتخاب‌شده با جابه‌جایی بین تقویم، ورود و خروج و کارکرد ماه, جای ثابت دکمه امروز کنار تاریخ (+19 more)

### Community 35 - "ShopWindow.tsx"
Cohesion: 0.12
Nodes (22): Pick, Shelf, Window, glide(), PageMap(), Part, sectionLabel(), Status (+14 more)

### Community 36 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (33): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+25 more)

### Community 37 - "payload"
Cohesion: 0.10
Nodes (25): guardFields(), GamePasses, allow(), allowField(), holdsWorking(), isStaff(), MEDIA_KEYS, nobody() (+17 more)

### Community 38 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 39 - "find.ts"
Cohesion: 0.12
Nodes (23): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), VoiceStatus (+15 more)

### Community 40 - "tasks/actions.ts"
Cohesion: 0.17
Nodes (20): down(), up(), down(), up(), activeRecipients(), CreatedNote, createNoteAction(), editNoteTextAction() (+12 more)

### Community 41 - "گزارش کارکرد ماه شمسی"
Cohesion: 0.08
Nodes (28): کارکرد از نوبت‌های بسته و تأییدشده, ذخیره نشدن مختصات گوشی و کد صندوق در رسید حضور, نیازمند بررسی برای نوبت منتظر تأیید یا خروج فراموش‌شده, بازگشت از صف حضور با حفظ همکار و روز پایان گزارش, انتخاب میان همه نوبت‌های مجاز و نوبت‌های همکار در بازه گزارش, کد شش‌رقمی حضور صندوق, چرخش یک‌دقیقه‌ای کد شش‌رقمی صندوق, شمارش اعتبار باقی‌مانده کد صندوق بر اساس زمان سرور (+20 more)

### Community 42 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.06
Nodes (31): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), CLAUDE.md (project instructions for Claude), Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra), Postgres 17 service (:5433) (+23 more)

### Community 43 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 44 - "RichText.tsx"
Cohesion: 0.21
Nodes (9): Embed(), parseEmbed(), Provider, BlockNode, converters(), FigureFields, GalleryFields, QAFields (+1 more)

### Community 45 - "faNum"
Cohesion: 0.12
Nodes (20): faNum(), Sheet(), Toast, remove(), sendButtonLabel(), Board, BoardItem, AnnounceSheet() (+12 more)

### Community 46 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (29): metadata, RecordPage(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+21 more)

### Community 47 - "payload.config.ts"
Cohesion: 0.07
Nodes (27): Item, MEALS, AnalyticsEvents, Authors, group, JournalCategories, Tags, closed (+19 more)

### Community 48 - "PhoneCorner.tsx"
Cohesion: 0.07
Nodes (55): formatDayMonth(), Browse(), Finding, RowFace(), START, BODY, cord(), CORD_DOWN (+47 more)

### Community 49 - "revalidate.ts"
Cohesion: 0.12
Nodes (25): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+17 more)

### Community 50 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (46): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+38 more)

### Community 51 - "toFaDigits"
Cohesion: 0.17
Nodes (23): daysBetween(), jalaliDayMonth(), toFaDigits(), getShelf(), idOf(), SeasonSheet, thumb(), fa() (+15 more)

### Community 52 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 53 - "menu/queries.ts"
Cohesion: 0.09
Nodes (28): NEW, ChoiceGroupVM, Menu, DietTag, Emblem, EMBLEM_ART, HOUR_RE, Ingredient (+20 more)

### Community 54 - "WaysTable.tsx"
Cohesion: 0.17
Nodes (18): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+10 more)

### Community 55 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 56 - "Stats.tsx"
Cohesion: 0.08
Nodes (52): dynamic, metadata, ReportsRoom(), DEVICES, Drizzle, getStats(), HOSTS, ItemRow (+44 more)

### Community 57 - "CashierDisplay.tsx"
Cohesion: 0.36
Nodes (8): CashierDisplay(), resetAfterHiding(), restoreFromCache(), show(), tick(), Display, CASHIER_ROLLOVER_WARNING_SECONDS, cashierDisplayDeadline()

### Community 58 - "دیدن همان رسید بررسی‌شده در کارکرد روز پس از ثبت تصمیم"
Cohesion: 0.09
Nodes (21): احتساب خروج ساعت ۰۰:۰۰ در روز قبل, تفکیک برچسب ساعت اصلاح‌شده و خروج ثبت‌شده توسط مدیر, سهم روز از نوبت شبانه کنار رسید کامل, تفکیک حضور شبانه در نیمه‌شب تهران, اصلاح یا ابطال نوبت با سابقه تصمیم, دیدن رسید در کارکرد روز پس از تأیید، اصلاح یا ابطال, باز کردن تاریخ تازه اگر زمان اصلاح‌شده خارج بازه گزارش باشد, رسید با نمایش ساعت ورود و خروج کنار هم (+13 more)

### Community 59 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (20): manifest(), generateMetadata(), HomePage(), revalidate, SectionId, offSections(), HarborHero(), HERO_ART (+12 more)

### Community 60 - "jalali.ts"
Cohesion: 0.13
Nodes (30): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+22 more)

### Community 61 - "Composer.tsx"
Cohesion: 0.14
Nodes (23): useDialog(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), save() (+15 more)

### Community 62 - "instagramFeed.ts"
Cohesion: 0.15
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 63 - "surveys/data.ts"
Cohesion: 0.15
Nodes (20): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), Bar(), fa(), MOOD_FA (+12 more)

### Community 64 - "import-music.ts"
Cohesion: 0.20
Nodes (9): ctx(), dirname, run(), sleeveImage(), MUSIC, call(), created, photoFile (+1 more)

### Community 65 - "Voices.ts"
Cohesion: 0.14
Nodes (13): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+5 more)

### Community 66 - "room.spec.ts"
Cohesion: 0.16
Nodes (11): assign(), barDetails(), calendarRow(), chooseRange(), copy(), editBar(), followRequest(), moreTools() (+3 more)

### Community 67 - "tehranDate"
Cohesion: 0.18
Nodes (16): dynamic, metadata, TasksPage(), tehranDate(), Drizzle, getTables(), qrSvg(), Row (+8 more)

### Community 68 - "Dooz.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 69 - "surveys/queries.ts"
Cohesion: 0.18
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 70 - "skins.ts"
Cohesion: 0.20
Nodes (13): SkinPicker(), categorySkin(), FOLLOW_CATEGORY, INK_SKIN, isSkin(), itemSkin(), Skin, SKIN_VALUES (+5 more)

### Community 71 - "seed.ts"
Cohesion: 0.15
Nodes (17): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+9 more)

### Community 72 - "SeasonFeature.tsx"
Cohesion: 0.21
Nodes (15): SeasonCard(), useNow(), Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass (+7 more)

### Community 73 - "SiteFooter.tsx"
Cohesion: 0.11
Nodes (24): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+16 more)

### Community 74 - "پنل پیشنهاد چیدمان"
Cohesion: 0.09
Nodes (20): ساعت آغاز ثابت سایر پیشنهادها, محاسبه پوشش امروز از ساعت نشان‌داده‌شده, تعداد لازم، در برنامه، پیشنهادی و کمبود باقی‌مانده هر بازه, پیشنهاد و کمبود نیروی روز باز, نام همکارهای دارای عدم حضور زیر بازه مرتبط, تعداد لازم، در برنامه، پیشنهادی و وضعیت باقی‌مانده در یک ردیف, پنل پیشنهاد چیدمان, فهرست شیفت‌های پیشنهادی (+12 more)

### Community 75 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 76 - "tags.ts"
Cohesion: 0.13
Nodes (28): submit(), empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4() (+20 more)

### Community 77 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (24): token(), until(), wait(), ANALYTICS_EVENTS, QuestionShape, sign(), signGuestToken(), verifyGuestToken() (+16 more)

### Community 78 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 79 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 80 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (13): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+5 more)

### Community 81 - "codes.ts"
Cohesion: 0.24
Nodes (11): Table, cachedStates(), forgetTableCodes(), keepStates(), tableStates(), CafeTables, CODE_RE, STATE_LABEL (+3 more)

### Community 82 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 83 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 84 - "Hall"
Cohesion: 0.23
Nodes (4): clear(), Hall, isReadyGame(), GuestClaims

### Community 85 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 86 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 87 - "engine/server.ts"
Cohesion: 0.06
Nodes (67): dynamic, EnginePage(), metadata, lockAction(), setModeAction(), SwitchResult, unlockAction(), bootEngine() (+59 more)

### Community 88 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 89 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 90 - "Booth"
Cohesion: 0.22
Nodes (8): Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo(), byDay()

### Community 91 - "members/collections.ts"
Cohesion: 0.18
Nodes (9): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, VoicePhotos (+1 more)

### Community 92 - "SectionGate"
Cohesion: 0.18
Nodes (11): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+3 more)

### Community 93 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 94 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 95 - "counter/actions.ts"
Cohesion: 0.12
Nodes (40): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+32 more)

### Community 96 - "درخواست‌های جاری و آینده، تداخل‌ها، ردشده‌ها و روزهای گذشته تیم"
Cohesion: 0.14
Nodes (14): رسید بازه اصلی، بازه‌های ردشده و بازه‌های باقی‌مانده در زمان تصمیم, تاریخ، تصمیم‌گیرنده و دلیل در رسید ردشده‌ها, ثبت تراکنشی شیفت و تصمیم درباره محدوده عدم حضور, اثر رد کامل وقتی پاره‌های شیفت تمام درخواست را می‌پوشانند, انتخاب صریح رد کل درخواست با وجود زمان باقی‌مانده, نمایش جداگانه بازه اصلی، ردشده و باقی‌مانده در کارت تصمیم, نمایش نتیجه رد عدم حضور در تقویم شخصی, کلیدهای وضعیت درخواست و محدوده همکارها بالای فهرست (+6 more)

### Community 97 - "مدیریت تکرار از نوار یک شیفت تکرارشونده"
Cohesion: 0.09
Nodes (26): تکرار روزهای انتخابی در هفته‌های یکی‌درمیان, ثبت گروهی تاریخ‌های تیک‌خورده پس از بررسی دوباره هم‌زمانی, ویرایش هر نوبت تکراری مانند شیفت عادی, برگرداندن کل ثبت گروهی شیفت‌های تکراری, پیش‌نمایش روزهای قابل ثبت و دارای تداخل, الگوی روزانه یا هفتگی، روزهای هفته و تاریخ پایان تکرار, محدوده نوبت‌های آینده از روز نوار برای همین همکار یا همه همکارهای برنامه, حفظ نوبت‌های شروع‌شده و جداگانه ویرایش‌شده در مدیریت تکرار (+18 more)

### Community 98 - "CoverageDesk"
Cohesion: 0.40
Nodes (10): readCoverageAction(), CoverageDesk(), cancelNeed(), change(), clearNeed(), fillNeed(), load(), refreshPlan() (+2 more)

### Community 99 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 100 - "ref_vitest"
Cohesion: 0.18
Nodes (7): requireTestCluster(), port, states, fakeReq(), revalidateSite, runAfterChange(), vite-tsconfig-paths

### Community 101 - "StaffNotes.ts"
Cohesion: 0.22
Nodes (11): TaskDescriptionField(), EditorProps, OpenEditor(), Wording, NOTE_DETAIL_MAX, NOTE_TEXT_MAX, STAFF_SEEN_BATCH, TASK_POINTS_MAX (+3 more)

### Community 102 - "اعلام عدم حضور ساعتی یا تمام روز با احتساب تاریخ پایان"
Cohesion: 0.18
Nodes (10): اعلام عدم حضور برای یک یا چند روز کامل با تاریخ پایان فراگیر, خلاصه تاریخ و دلیل و دکمه ثابت ثبت عدم حضور, فرم مستقل عدم حضور با حالت ساعتی و تمام‌روز, تکرار عدم حضور با بازه و دلیل فرم اصلی, کنار گذاشتن نوبت هم‌پوشان با عدم حضور قبلی, شروع از فردا برای عدم حضور تمام‌روز, اصلاح یا حذف بازه آینده پیش از رد شدن, اعلام عدم حضور ساعتی یا تمام روز با احتساب تاریخ پایان (+2 more)

### Community 103 - "TasksRoom.tsx"
Cohesion: 0.11
Nodes (31): tehranDayLine(), boardStatusOf(), buildMonthlyRanking(), currentJalaliMonthLabel(), duplicateNameLabels(), filterBoardNotes(), findRaceWinner(), normalizeSearch() (+23 more)

### Community 104 - "Posts.ts"
Cohesion: 0.10
Nodes (20): formatSlug(), slugField(), readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock (+12 more)

### Community 105 - "Shell.tsx"
Cohesion: 0.08
Nodes (42): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+34 more)

### Community 106 - "deadline.ts"
Cohesion: 0.26
Nodes (14): deadlineDay, DeadlineValidation, Occurrence, oneOffCutoff(), optionalField(), parseTaskDeadline(), Repeat, taskDeadlineCutoff() (+6 more)

### Community 107 - "DayBook"
Cohesion: 0.22
Nodes (7): DayBook(), endMove(), move(), انتخاب امروز برای درخواست جاری و روز شروع برای درخواست آینده یا گذشته بدون تداخل, فیلتر همکارِ صاحب درخواست در تقویم مدیر, قرار گرفتن محور ساعت راست‌به‌چپ نزدیک ساعت تداخل در روز انتخاب‌شده, باز کردن تقویم از «دیدن در برنامه» در دفتر درخواست‌ها

### Community 109 - "[locale]/menu/page.tsx"
Cohesion: 0.09
Nodes (28): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+20 more)

### Community 110 - "site.ts"
Cohesion: 0.18
Nodes (14): dynamic, GET(), dynamic, GET(), pending, pingIndexNow(), send(), buildId() (+6 more)

### Community 111 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.12
Nodes (16): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), باجه بلیت بازی با بلیت جداگانه هر نفر, میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export) (+8 more)

### Community 112 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 113 - "views.tsx"
Cohesion: 0.18
Nodes (16): Desk, DeskCategory, BadgesView(), clamp(), Drag, FlavorView(), at(), Hours() (+8 more)

### Community 114 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 115 - "track"
Cohesion: 0.10
Nodes (24): metadata, NotFound(), defaultLocale, useSitePath(), AnalyticsTracker(), flush(), flushTrack(), optedOut() (+16 more)

### Community 116 - "shifts/access.ts"
Cohesion: 0.21
Nodes (17): absenceRead(), absenceRemainder, absenceSeriesMutation, canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule(), readStoppedAbsences (+9 more)

### Community 117 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 118 - "Hall.ts"
Cohesion: 0.29
Nodes (6): Guest, GuestT, HALL_CHANNEL, HallState, GAMES, @colyseus/schema

### Community 119 - "passes.ts"
Cohesion: 0.15
Nodes (20): dynamic, POST(), dynamic, GET(), cleanFa(), SECURE_COOKIES, avatarOf(), Claim (+12 more)

### Community 120 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 121 - "اعلام عدم حضور و حل تعارض"
Cohesion: 0.28
Nodes (7): فهرست تداخل پاره‌های فعال و باز کردن فرم بررسی کنار تقویم, چهار صف درخواست عدم حضور, اعلام عدم حضور برای بازه ساعتی, انتخاب همه همکاران یا درخواست‌های من, ویرایش یا حذف عدم حضور آینده خود, اعلام عدم حضور و حل تعارض, برگشت از بررسی شیفت به فهرست قبلی درخواست‌ها

### Community 122 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 123 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 124 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 125 - "next"
Cohesion: 0.16
Nodes (13): metadata, sectionOfPath(), guestModeNow(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders() (+5 more)

### Community 127 - "next.config.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 128 - "Users.ts"
Cohesion: 0.18
Nodes (12): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+4 more)

### Community 129 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 130 - "راهنمای کارکنان (Staff guide)"
Cohesion: 0.09
Nodes (35): ثبت‌های اخیر امتیاز کارهای همکار, «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Shared tray and card-dressed order slip, فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter) (+27 more)

### Community 131 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 132 - "CupArt.tsx"
Cohesion: 0.32
Nodes (6): Bean(), Cube(), CupDiagram(), ING, TasteMeter(), INGREDIENTS

### Community 133 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 134 - "کارت جزئیات کنار نوار شیفت"
Cohesion: 0.09
Nodes (20): جداسازی ویرایش همین نوبت و مدیریت تکرار عدم حضور در منوی نوار, کارت جزئیات کنار نوار شیفت, ویرایش همین شیفت در کارت جزئیات نوار شیفت, مدیریت تکرار در کارت جزئیات نوار شیفت, انتخاب نوبت تکرار با تاریخ و نام همکار در پیش‌نمایش مدیریت, بازگردانی تغییرات نوبت‌های ثبت‌شده در مدیریت تکرار, ساعت فعلی نوبت و ساعت پیشنهادی جابه‌جایی در پیش‌نمایش, پیش‌نمایش نوبت‌ها، محدوده همکارها و تاریخ آغاز تغییر تکرار (+12 more)

### Community 135 - "server-only"
Cohesion: 0.16
Nodes (23): asMedia(), MediaLike, ORIGIN, relativeUrl(), Sheet, DeskImage, toDeskImage(), CrateRecord (+15 more)

### Community 136 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 137 - "ref_path"
Cohesion: 0.07
Nodes (22): Demo, DEMOS, dirname, hum(), ref(), run(), DRAWN, brand (+14 more)

### Community 138 - "tasks/run.sh"
Cohesion: 0.20
Nodes (8): ABI_TASK_QA_CONTAINER, ABI_TASK_QA_DIR, ABI_TASK_QA_PASSWORD, NEXT_TELEMETRY_DISABLED, PAYLOAD_SECRET, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 139 - "MonthlyRanking.tsx"
Cohesion: 0.43
Nodes (5): Avatar(), ChevronIcon(), MonthlyRanking(), TrophyIcon(), RankedPerson

### Community 140 - "گزارش فردی کارکرد ماه"
Cohesion: 0.14
Nodes (15): بازگشت به گزارش در ردیف بخش‌های کارکرد, برچسب اختلاف موقت در جزئیات روز و یادداشت جمع اختلاف روزها, کارکرد روزها با رسید و سابقه بررسی, برگ کارکرد ماه با الگوی اتاق آمار, نمایش میزان حضور تأییدشده کنار مدت کامل پاره, پیوند نوبت‌های همان بازه از گزارش فردی, هشدار کنار پاره و دسترسی به فیلتر نیازمند تطبیق ساعت شیفت, محدوده نوبت‌ها برای تغییر بین بازه گزارش و همه ماه‌ها (+7 more)

### Community 141 - "shifts/run.sh"
Cohesion: 0.25
Nodes (7): ABI_SHIFT_TEST_CONTAINER, DATABASE_URL, PAYLOAD_SECRET, POSTGRES_PASSWORD, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 142 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.25
Nodes (7): امنیت، به زبان ساده, برنامه شیفت‌ها, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

### Community 143 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 144 - "TaskComposer"
Cohesion: 0.20
Nodes (11): clampPoints(), toggleAudienceRecipient(), TaskComposer(), audienceSummaryLabel(), clearAudience(), pickScheduleDay(), reset(), send() (+3 more)

### Community 145 - "نیاز به تطبیق ورود یا خروج در صورت پوشش ناقص پاره مربوط"
Cohesion: 0.33
Nodes (4): گزارش اختلاف شیفت شبانه زیر تاریخ شروع شیفت, مدت حضور تأییدشده در کنار طول کامل پاره, مقایسه حضور تأییدشده با بازه‌های شیفت, انتساب ورود و خروج پیوسته به اولین و آخرین پاره شیفت

### Community 146 - "راهنمای کارها و یادداشت‌ها"
Cohesion: 0.07
Nodes (24): مهلت یک‌باره یا روزانه، نزدیک‌ترین مهلت و دیرکرد, پیگیری کارها، وضعیت گیرندگان و گزارش روز, کار فردی، داوطلبانه و یادداشت, انتخاب روز و بازه کاری از تقویم شیفت‌ها, گیرندگان ثابت بر اساس فرد، نقش و برنامه واقعی شیفت‌ها, اصلاح متن و بازیابی کار بایگانی‌شده, راهنمای کارها و یادداشت‌ها, نوبت روزانه تهران و امتیاز کار (+16 more)

### Community 147 - "باز کردن پاره واقعی هم‌زمان در فرم همان صفحه"
Cohesion: 0.14
Nodes (16): حفظ عدم حضور در فاصله بین پاره‌ها و روزهای دیگر, نمای تداخل‌های درخواست‌های عدم حضور, ثبت نوبت هم‌زمان با شیفت و نمایش آن در تداخل‌ها, درخواست‌های جاری و آینده, حفظ درخواست با تغییر ساعت شیفت, نمای درخواست‌های خود مدیر, حفظ زمان‌های دیگر با «فقط زمان تداخل», روزهای گذشته درخواست‌ها (+8 more)

### Community 148 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 149 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 150 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 151 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 152 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 153 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 154 - "MeTaskScore.tsx"
Cohesion: 0.29
Nodes (7): awardDate, faInt(), MeTaskScore(), safeInt(), StaffTaskScoreData, TaskIcon(), VOLUNTEER_TASK_LABEL

### Community 155 - "DieCard.tsx"
Cohesion: 0.26
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 157 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 158 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (59): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), DeskItem, DeskShelf, Dropdown(), HOURS (+51 more)

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **143 isolated node(s):** `کنار گذاشتن نوبت هم‌پوشان با عدم حضور قبلی`, `برگردون برای همان نوبت‌های جابه‌جا یا لغوشده`, `تداخل ساعت جابه‌جایی با نوبت شبانه‌ای که تیک آن برداشته شده است`, `برگرداندن آخرین تغییر ثبت‌شده در تکرار عدم حضور`, `انتخاب دستی شیفت‌هایی که پس از به‌روزرسانی تازه آزاد شده‌اند` (+138 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1366 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **47 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `shifts/actions.ts`, `Gramophone.tsx`, `src/constants.ts`, `react`, `persian.ts`, `security.ts`, `getPayloadClient`, `FlavorMap.tsx`, `session.ts`, `[locale]/layout.tsx`, `MusicRoom.tsx`, `MenuExperience.tsx`, `TableRoom.tsx`, `apps_web_src_modules_counter_components_counter_module`, `members/server.ts`, `games.ts`, `absolute`, `keys.ts`, `DieCard.tsx`, `ItemSheet.tsx`, `InstagramShelf.tsx`, `ForYou.tsx`, `MenuDesk.tsx`, `ItemRow.tsx`, `read.ts`, `ShopWindow.tsx`, `WritingDesk.tsx`, `TicketBooth.tsx`, `tasks/actions.ts`, `server-only`, `web/package.json`, `RecordFlow.tsx`, `serverErrors.ts`, `revalidate.ts`, `journal/[slug]/page.tsx`, `PhoneCorner.tsx`, `WaysTable.tsx`, `Stats.tsx`, `[locale]/page.tsx`, `tehranDate`, `surveys/queries.ts`, `SeasonFeature.tsx`, `SiteFooter.tsx`, `(payload)/layout.tsx`, `SurveyDesk.tsx`, `engine/server.ts`, `SectionGate`, `[locale]/games/page.tsx`, `counter/actions.ts`, `TasksRoom.tsx`, `Shell.tsx`, `[locale]/menu/page.tsx`, `views.tsx`, `track`, `passes.ts`, `next.config.ts`?**
  _High betweenness centrality (0.168) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `actor()` (e.g. with `shifts/attendance.test.ts` and `tasks/data.test.ts`) actually correct?**
  _`actor()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `کنار گذاشتن نوبت هم‌پوشان با عدم حضور قبلی`, `برگردون برای همان نوبت‌های جابه‌جا یا لغوشده`, `تداخل ساعت جابه‌جایی با نوبت شبانه‌ای که تیک آن برداشته شده است` to the rest of the system?**
  _143 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `migrations/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `TaskComposer.tsx`, `Insights.tsx`, `Booth.tsx`, `Gramophone.tsx`, `src/constants.ts`, `persian.ts`, `getPayloadClient`, `MonthlyRanking.tsx`, `session.ts`, `FlavorMap.tsx`, `MusicRoom.tsx`, `MenuExperience.tsx`, `TableRoom.tsx`, `SignboardRoom.tsx`, `apps_web_src_modules_counter_components_counter_module`, `[locale]/layout.tsx`, `series.ts`, `games.ts`, `absolute`, `jsonld.tsx`, `PricesRoom.tsx`, `members/server.ts`, `DieCard.tsx`, `ItemSheet.tsx`, `MenuDesk.tsx`, `ForYou.tsx`, `ItemRow.tsx`, `PageLoading`, `ShopWindow.tsx`, `WritingDesk.tsx`, `TicketBooth.tsx`, `web/package.json`, `RichText.tsx`, `faNum`, `RecordFlow.tsx`, `PhoneCorner.tsx`, `journal/[slug]/page.tsx`, `menu/queries.ts`, `WaysTable.tsx`, `Stats.tsx`, `CashierDisplay.tsx`, `[locale]/page.tsx`, `jalali.ts`, `Composer.tsx`, `surveys/data.ts`, `SeasonFeature.tsx`, `SiteFooter.tsx`, `(payload)/layout.tsx`, `SurveyDesk.tsx`, `trayStore.ts`, `engine/server.ts`, `counter/actions.ts`, `StaffNotes.ts`, `TasksRoom.tsx`, `Shell.tsx`, `[locale]/menu/page.tsx`, `views.tsx`, `track`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Should `shifts/actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.04170767716535433 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._