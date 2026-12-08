# Graph Report - Abi Cafe  (2026-12-08)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 4408 nodes · 13182 edges · 173 communities (151 shown, 22 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 201 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8b936940`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- @payloadcms/db-postgres
- series.ts
- TasksRoom.tsx
- Gramophone.tsx
- faNum
- shifts/actions.ts
- ShiftRoom
- src/constants.ts
- toFaDigits
- MenuDesk.tsx
- security.ts
- getPayloadClient
- MenuExperience.tsx
- requireStaff
- [locale]/layout.tsx
- MusicRoom.tsx
- Tapes.tsx
- TableRoom.tsx
- SignboardRoom.tsx
- next
- keys.ts
- members/server.ts
- games.ts
- session.ts
- useToast
- PricesRoom.tsx
- holds
- ItemSheet.tsx
- @playwright/test
- MyCard.tsx
- ForYou.tsx
- ItemRow.tsx
- PageLoading
- shifts/attendance.test.ts
- برنامه شیفت‌ها
- payload
- WritingDesk.tsx
- tasks/actions.ts
- TicketBooth.tsx
- TodayBoard.tsx
- PhoneCorner.tsx
- گزارش کارکرد ماه شمسی
- Architecture doc
- web/package.json
- journal/[slug]/page.tsx
- attendanceView.ts
- [locale]/menu/page.tsx
- payload.config.ts
- AttendanceMonth.tsx
- revalidate.ts
- apps_web_src_payload_types
- ShopWindow.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- menu/queries.ts
- CLAUDE.md (project instructions for Claude)
- preview-main.mjs
- reports/data.ts
- tags.ts
- relativeUrl
- [locale]/page.tsx
- read.ts
- Composer.tsx
- instagramFeed.ts
- site.ts
- RecordFlow.tsx
- menu/constants.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- menu/[slug]/page.tsx
- tehranDate
- Stats.tsx
- راهنمای کارها و یادداشت‌ها
- seed.ts
- jalali.ts
- WaysTable.tsx
- پنل پیشنهاد چیدمان
- dependencies
- AttendanceForms.tsx
- contracts/src/index.ts
- route.tsx
- (payload)/layout.tsx
- GamesApp.tsx
- season.ts
- surveys/data.ts
- trayStore.ts
- ref_path
- EngineRoom.tsx
- compilerOptions
- راهنمای کارکنان (Staff guide)
- scripts
- qr.ts
- engine/page.tsx
- games/package.json
- SectionGate
- contracts/package.json
- realMenu.data.ts
- engine/server.ts
- اعلام عدم حضور و حل تعارض
- مدیریت تکرار از نوار یک شیفت تکرارشونده
- state.ts
- surveys/queries.ts
- views.tsx
- SiteFooter.tsx
- scripts
- instagram.ts
- Posts.ts
- HomeInstall.tsx
- deadline.ts
- ref_vitest
- Hall
- persian.ts
- SurveyDesk.tsx
- engine.test.ts
- Voices.ts
- Dooz.ts
- compilerOptions
- import-music.ts
- pwa.ts
- passes.ts
- RichText.tsx
- inkCenter.ts
- browser.sh
- room.spec.ts
- read.mjs
- update.sh
- gameToken.ts
- proxy.ts
- HourPicks.tsx
- next.config.ts
- InstagramShelf.tsx
- سرور آنلاین سایت (در حال ساخت)
- shifts/page.tsx
- Insights.tsx
- CashierDisplay.tsx
- DieCard.tsx
- attendance-room.spec.ts
- ipad.cjs
- MeTaskScore.tsx
- SurveyResults.tsx
- tasks/run.sh
- mobile.spec.ts
- Dooz
- shifts/run.sh
- موتورخانه: پنل خصوصی توسعه‌دهنده
- tokens/package.json
- phone.cjs
- Hall.ts
- tokens/src/index.ts
- ref_node_fs
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- dependencies
- devDependencies
- SeasonLayer.tsx
- scripts
- ping/route.ts
- serverErrors.ts
- کارت جزئیات کنار نوار شیفت
- shot.mjs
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
5. `actor()` - 86 edges
6. `faNum()` - 82 edges
7. `say()` - 69 edges
8. `ShiftRoom()` - 66 edges
9. `tehranDate()` - 66 edges
10. `payload` - 62 edges

## Surprising Connections (you probably didn't know these)
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `نمایش سهم قبل و بعد از نیمه‌شب در روزهای مربوط` --conceptually_related_to--> `coveragePlan()`  [INFERRED]
  docs/attendance-fa.md → apps/web/src/modules/shifts/coverage.ts
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `بازبینی دوباره پیشنهاد پس از تغییر نتیجه` --conceptually_related_to--> `acceptPlan()`  [INFERRED]
  docs/attendance-fa.md → apps/web/src/modules/shifts/planWrites.ts
- `مقایسه دوباره چیدمان و پوشش قبل از ثبت تراکنشی` --conceptually_related_to--> `acceptPlan()`  [INFERRED]
  docs/attendance-fa.md → apps/web/src/modules/shifts/planWrites.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **مسیر گزارش فردی، صف بررسی و رسید تصمیم در کارکرد روز** — docs_attendance_fa_jalali_month_report, docs_attendance_fa_scoped_attendance_queue, docs_attendance_fa_review_adjustment, docs_attendance_fa_reviewed_receipt_day_link [EXTRACTED 1.00]
- **گزارش سهم نوبت شبانه با مرز نیمه‌شب تهران** — docs_attendance_fa_approved_hours, docs_attendance_fa_overnight_split, docs_attendance_fa_overnight_receipt_day_share, docs_attendance_fa_exact_midnight_checkout_attribution [EXTRACTED 1.00]
- **پیش‌نمایش پوشش، بررسی تغییرها و تأیید دوباره برنامه** — docs_attendance_fa_role_time_coverage_counts, docs_attendance_fa_role_band_registered_unavailability, docs_attendance_fa_coverage_review_before_atomic_recording, docs_attendance_fa_coverage_reconfirmation_after_changes [EXTRACTED 1.00]
- **وضعیت صف، انتخاب محدوده، بازگشت و رسید پس از ثبت تصمیم** — docs_design_language_scoped_report_to_attendance_queue, docs_design_language_attendance_queue_scope_control, docs_design_language_attendance_queue_return_navigation, docs_design_language_review_confirmation_receipt_link [EXTRACTED 1.00]
- **ویرایش دقیقه‌ای، بازبینی تغییر و تأیید در تقویم افقی روز** — docs_design_language_daily_horizontal_shift_calendar, docs_design_language_shift_bar_keyboard_preview, docs_staff_guide_fa_shift_bar_keyboard_edge_adjustment, docs_staff_guide_fa_shift_bar_keyboard_review_confirmation [EXTRACTED 1.00]

## Communities (173 total, 22 thin omitted)

### Community 0 - "@payloadcms/db-postgres"
Cohesion: 0.03
Nodes (6): FIX, key(), Layers, up(), migrations, @payloadcms/db-postgres

### Community 1 - "series.ts"
Cohesion: 0.07
Nodes (75): changeStartDay(), mode(), pick(), Staff, Rejection, Revision, Span, Occurrence (+67 more)

### Community 2 - "TasksRoom.tsx"
Cohesion: 0.06
Nodes (71): tehranDayLine(), Avatar(), Sheet(), Toast, parseClock(), ChevronIcon(), MonthlyRanking(), TrophyIcon() (+63 more)

### Community 3 - "Gramophone.tsx"
Cohesion: 0.06
Nodes (58): useSitePath(), ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER (+50 more)

### Community 4 - "faNum"
Cohesion: 0.07
Nodes (56): formatDuration(), faNum(), sendButtonLabel(), RATES, useAudio(), VoiceAudio, Back(), Bars() (+48 more)

### Community 5 - "shifts/actions.ts"
Cohesion: 0.06
Nodes (54): down(), up(), down(), up(), acceptCoverageAction(), change(), coverageNeedAction(), createTeamShiftsAction() (+46 more)

### Community 6 - "ShiftRoom"
Cohesion: 0.07
Nodes (52): CalendarBarActions(), action(), dismiss(), outside(), Icon(), icons, Props, calendarDay() (+44 more)

### Community 7 - "src/constants.ts"
Cohesion: 0.07
Nodes (51): metadata, NotFound(), AnalyticsTracker(), flush(), flushTrack(), getSource(), optedOut(), queue (+43 more)

### Community 8 - "toFaDigits"
Cohesion: 0.09
Nodes (50): toFaDigits(), AbsenceEditor(), Props, applySeriesChangeAction(), previewSeriesAction(), previewSeriesChangeAction(), readAbsenceRequestsAction(), saveSeriesAction() (+42 more)

### Community 9 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (55): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), Desk, DeskCategory, DeskItem, DeskShelf (+47 more)

### Community 10 - "security.ts"
Cohesion: 0.10
Nodes (51): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), dynamic (+43 more)

### Community 11 - "getPayloadClient"
Cohesion: 0.11
Nodes (52): getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+44 more)

### Community 12 - "MenuExperience.tsx"
Cohesion: 0.07
Nodes (52): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+44 more)

### Community 13 - "requireStaff"
Cohesion: 0.08
Nodes (46): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, KeysPage(), dynamic (+38 more)

### Community 14 - "[locale]/layout.tsx"
Cohesion: 0.07
Nodes (41): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+33 more)

### Community 15 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (46): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction() (+38 more)

### Community 16 - "Tapes.tsx"
Cohesion: 0.10
Nodes (39): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, Stage() (+31 more)

### Community 17 - "TableRoom.tsx"
Cohesion: 0.08
Nodes (43): tableScansSince(), blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), Drizzle (+35 more)

### Community 18 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+29 more)

### Community 19 - "next"
Cohesion: 0.09
Nodes (35): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+27 more)

### Community 20 - "keys.ts"
Cohesion: 0.08
Nodes (36): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, dynamic, metadata, PersonVM, Door (+28 more)

### Community 21 - "members/server.ts"
Cohesion: 0.08
Nodes (38): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+30 more)

### Community 22 - "games.ts"
Cohesion: 0.09
Nodes (35): Invite, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+27 more)

### Community 23 - "session.ts"
Cohesion: 0.12
Nodes (40): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+32 more)

### Community 24 - "useToast"
Cohesion: 0.10
Nodes (30): dynamic, LoginPage(), metadata, safeNext(), dynamic, MePage(), metadata, LoginResult (+22 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (36): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+28 more)

### Community 26 - "holds"
Cohesion: 0.08
Nodes (34): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+26 more)

### Community 27 - "ItemSheet.tsx"
Cohesion: 0.08
Nodes (36): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+28 more)

### Community 28 - "@playwright/test"
Cohesion: 0.09
Nodes (12): pages, OWNED, codes, tag, adminApi(), BASE, isOn(), KEEPER (+4 more)

### Community 29 - "MyCard.tsx"
Cohesion: 0.08
Nodes (32): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+24 more)

### Community 30 - "ForYou.tsx"
Cohesion: 0.14
Nodes (33): FocusRequest, ForYou(), change(), Mark(), TaskGroup(), TaskRow(), useDeadlineClock(), ConfirmedMark (+25 more)

### Community 31 - "ItemRow.tsx"
Cohesion: 0.15
Nodes (30): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+22 more)

### Community 32 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 33 - "shifts/attendance.test.ts"
Cohesion: 0.11
Nodes (28): down(), up(), cashierCode(), verifyCashierCode(), ClockInput, Decision, EntryStatus, Fence (+20 more)

### Community 34 - "برنامه شیفت‌ها"
Cohesion: 0.06
Nodes (36): نمایش نتیجه رد عدم حضور در تقویم شخصی, تاریخ‌گزین کوچک روز آغاز و پایان, تقویم افقی یک‌روزه شیفت‌ها با یک ردیف برای هر همکار, پیش‌نویس شیفت از لمس یا کشیدن روی زمان خالی, محور شیفت از ۰۰:۰۰ راست تا ۲۴:۰۰ چپ و نام‌های ثابت, فهرست تداخل‌های شیفت و عدم حضور روز انتخاب‌شده, جمع ساعات برنامه‌ریزی‌شده روز کنار نام همکار, دفتر برنامه شیفت‌ها (+28 more)

### Community 35 - "payload"
Cohesion: 0.11
Nodes (24): guardFields(), allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField(), userOf() (+16 more)

### Community 36 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (34): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+26 more)

### Community 37 - "tasks/actions.ts"
Cohesion: 0.10
Nodes (32): activeRecipients(), CreatedNote, createNoteAction(), editNoteTextAction(), fresh(), getTaskScheduleAction(), noteText(), setNoteActiveAction() (+24 more)

### Community 38 - "TicketBooth.tsx"
Cohesion: 0.12
Nodes (31): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+23 more)

### Community 39 - "TodayBoard.tsx"
Cohesion: 0.09
Nodes (31): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Board (+23 more)

### Community 40 - "PhoneCorner.tsx"
Cohesion: 0.09
Nodes (29): Cassette(), BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE (+21 more)

### Community 41 - "گزارش کارکرد ماه شمسی"
Cohesion: 0.07
Nodes (34): کارکرد از نوبت‌های بسته و تأییدشده, ذخیره نشدن مختصات گوشی و کد صندوق در رسید حضور, نیازمند بررسی برای نوبت منتظر تأیید یا خروج فراموش‌شده, بازگشت از صف حضور با حفظ همکار و روز پایان گزارش, انتخاب میان همه نوبت‌های مجاز و نوبت‌های همکار در بازه گزارش, کد شش‌رقمی حضور صندوق, چرخش یک‌دقیقه‌ای کد شش‌رقمی صندوق, شمارش اعتبار باقی‌مانده کد صندوق بر اساس زمان سرور (+26 more)

### Community 42 - "Architecture doc"
Cohesion: 0.07
Nodes (24): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333) (+16 more)

### Community 43 - "web/package.json"
Cohesion: 0.06
Nodes (33): description, devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react (+25 more)

### Community 44 - "journal/[slug]/page.tsx"
Cohesion: 0.12
Nodes (25): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, MenuPage(), mediaAbsoluteUrl(), formatDate() (+17 more)

### Community 45 - "attendanceView.ts"
Cohesion: 0.13
Nodes (27): AttendanceDays(), Day, DayFilter, dayFilters, deviation(), matches(), AttendanceEntry(), balance() (+19 more)

### Community 46 - "[locale]/menu/page.tsx"
Cohesion: 0.11
Nodes (19): generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL, revalidate, metadata (+11 more)

### Community 47 - "payload.config.ts"
Cohesion: 0.08
Nodes (27): clean(), KEEP, onCollection(), onGlobal(), persianText(), AnalyticsEvents, Authors, group (+19 more)

### Community 48 - "AttendanceMonth.tsx"
Cohesion: 0.13
Nodes (24): Dropdown(), HOURS, QUARTERS, TimePick(), usePhone(), CategoryEditor(), Editor, AttendanceMonth() (+16 more)

### Community 49 - "revalidate.ts"
Cohesion: 0.12
Nodes (25): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+17 more)

### Community 50 - "apps_web_src_payload_types"
Cohesion: 0.18
Nodes (21): AboutPage(), CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+13 more)

### Community 51 - "ShopWindow.tsx"
Cohesion: 0.13
Nodes (24): daysBetween(), getShelf(), idOf(), Pick, SeasonSheet, Shelf, thumb(), Window (+16 more)

### Community 52 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.06
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 53 - "menu/queries.ts"
Cohesion: 0.11
Nodes (22): SkinPicker(), ChoiceGroupVM, DietTag, Ingredient, Ink, INKS, isSoldOut(), MenuItemVM (+14 more)

### Community 54 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.09
Nodes (24): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), سهم روز از نوبت شبانه کنار رسید کامل, Design language v2 doc, رسید با نمایش ساعت ورود و خروج کنار هم, کارت حضور با یک اقدام متناسب با آخرین ثبت, نمایشگر صندوق با کد و زمان باقی‌مانده, زمان باقی‌مانده کد صندوق بر اساس ساعت سرور (+16 more)

### Community 55 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 56 - "reports/data.ts"
Cohesion: 0.11
Nodes (27): dynamic, metadata, ReportsRoom(), DEVICES, Drizzle, getStats(), HOSTS, ItemRow (+19 more)

### Community 57 - "tags.ts"
Cohesion: 0.13
Nodes (28): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile() (+20 more)

### Community 58 - "relativeUrl"
Cohesion: 0.15
Nodes (21): dynamic, JournalRoom(), metadata, dynamic, metadata, TodayRoom(), asMedia(), MediaLike (+13 more)

### Community 59 - "[locale]/page.tsx"
Cohesion: 0.14
Nodes (19): generateMetadata(), HomePage(), revalidate, SeasonFeature(), getRecords(), HarborHero(), HERO_ART, HomeFlow() (+11 more)

### Community 60 - "read.ts"
Cohesion: 0.18
Nodes (25): readAttendanceMonthAction(), readAttendanceQueueAction(), readClockAction(), readDutyPlansAction(), respond(), AttendanceDesk(), Params, selectedPerson() (+17 more)

### Community 61 - "Composer.tsx"
Cohesion: 0.12
Nodes (24): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove(), save() (+16 more)

### Community 62 - "instagramFeed.ts"
Cohesion: 0.15
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 63 - "site.ts"
Cohesion: 0.12
Nodes (21): GET(), revalidate, GET(), revalidate, robots(), INDEXNOW_KEY, pending, pingIndexNow() (+13 more)

### Community 64 - "RecordFlow.tsx"
Cohesion: 0.12
Nodes (22): metadata, RecordPage(), uploadWithProgress(), LABEL_STEPS, Photo, RecordFlow(), shrinkPhoto(), Stage (+14 more)

### Community 65 - "menu/constants.ts"
Cohesion: 0.11
Nodes (19): formatSlug(), slugField(), normalizeFa(), slugify(), MenuCategories, DAILY, MenuItems, DIET_TAGS (+11 more)

### Community 66 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.11
Nodes (23): First-party analytics (no cookies, GPC/DNT respected, retention purge), «منوی آبی» menu (coasters, tray, flavour map, die), Shared tray and card-dressed order slip, فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), DailyStats (nightly rollup of raw events) (+15 more)

### Community 67 - "menu/[slug]/page.tsx"
Cohesion: 0.17
Nodes (22): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, everything(), globalChange(), lastChange(), newest() (+14 more)

### Community 68 - "tehranDate"
Cohesion: 0.16
Nodes (18): tehranDate(), down(), up(), down(), up(), NoteInput, markStaffNote(), markContext (+10 more)

### Community 69 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 70 - "راهنمای کارها و یادداشت‌ها"
Cohesion: 0.07
Nodes (24): مهلت یک‌باره یا روزانه، نزدیک‌ترین مهلت و دیرکرد, پیگیری کارها، وضعیت گیرندگان و گزارش روز, کار فردی، داوطلبانه و یادداشت, انتخاب روز و بازه کاری از تقویم شیفت‌ها, گیرندگان ثابت بر اساس فرد، نقش و برنامه واقعی شیفت‌ها, اصلاح متن و بازیابی کار بایگانی‌شده, راهنمای کارها و یادداشت‌ها, نوبت روزانه تهران و امتیاز کار (+16 more)

### Community 71 - "seed.ts"
Cohesion: 0.13
Nodes (18): Item, MEALS, main(), brand(), ctx(), dirname, Doc, ensureBucket() (+10 more)

### Community 72 - "jalali.ts"
Cohesion: 0.15
Nodes (24): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+16 more)

### Community 73 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 74 - "پنل پیشنهاد چیدمان"
Cohesion: 0.09
Nodes (21): محاسبه پوشش امروز از ساعت نشان‌داده‌شده, بازبینی هم‌زمانی و ثبت تراکنشی پیشنهادهای پذیرفته‌شده, تعداد لازم، در برنامه، پیشنهادی و کمبود باقی‌مانده هر بازه, پیشنهاد و کمبود نیروی روز باز, ویرایش نیاز ثبت‌شده در «نیروی لازم», پیشنهاد چیدمان, نام همکارهای دارای عدم حضور زیر بازه مرتبط, تعداد لازم، در برنامه، پیشنهادی و وضعیت باقی‌مانده در یک ردیف (+13 more)

### Community 75 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 76 - "AttendanceForms.tsx"
Cohesion: 0.21
Nodes (18): toLatinDigits(), reviewAttendanceAction(), saveAttendanceFenceAction(), saveDutyPlanAction(), stampAttendanceAction(), AttendanceClock(), submit(), AttendanceForms() (+10 more)

### Community 77 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (19): deviceOf(), dynamic, POST(), attribute(), ANALYTICS_EVENTS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema (+11 more)

### Community 78 - "route.tsx"
Cohesion: 0.15
Nodes (19): GET(), revalidate, asset(), Card, cardFor(), drawable(), GET(), Words() (+11 more)

### Community 79 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 80 - "GamesApp.tsx"
Cohesion: 0.15
Nodes (17): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+9 more)

### Community 81 - "season.ts"
Cohesion: 0.23
Nodes (20): jalaliDayMonth(), jalaliMonthLength(), toJalali(), fa(), LENGTHS, SeasonDraft, SeasonPicker(), SeasonsView() (+12 more)

### Community 82 - "surveys/data.ts"
Cohesion: 0.17
Nodes (19): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+11 more)

### Community 83 - "trayStore.ts"
Cohesion: 0.19
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 84 - "ref_path"
Cohesion: 0.11
Nodes (13): Demo, DEMOS, dirname, hum(), ref(), run(), DRAWN, brand (+5 more)

### Community 85 - "EngineRoom.tsx"
Cohesion: 0.16
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

### Community 86 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 87 - "راهنمای کارکنان (Staff guide)"
Cohesion: 0.14
Nodes (22): ثبت‌های اخیر امتیاز کارهای همکار, Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), راهنمای کارکنان (Staff guide), نیازمند بررسی پس از گذشت ۱۶ ساعت یا ثبت ورود تازه پس از خروج فراموش‌شده, بازه گزارش و تنظیمات حضور, تأخیر، اضافه‌کاری و اختلاف ساعت‌ها, گرفتن کد تازه وقتی اعتبار کد صندوق رو به پایان است, ورود و خروج (+14 more)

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
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 92 - "SectionGate"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 93 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 94 - "realMenu.data.ts"
Cohesion: 0.16
Nodes (11): NEW, HOUR_RE, DINNER, REAL_MENU, RealCategory, RealItem, SYRUP, TASTE (+3 more)

### Community 95 - "engine/server.ts"
Cohesion: 0.25
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 96 - "اعلام عدم حضور و حل تعارض"
Cohesion: 0.12
Nodes (18): فیلتر تداخل‌ها و باز کردن مستقیم شیفت هم‌زمان, اعلام عدم حضور برای یک یا چند روز کامل با تاریخ پایان فراگیر, اعلام عدم حضور برای بازه ساعتی, فقط درخواست‌های من برای مدیر, ویرایش یا حذف عدم حضور آینده خود, اعلام عدم حضور و حل تعارض, خلاصه تاریخ و دلیل و دکمه ثابت ثبت عدم حضور, فرم مستقل عدم حضور با حالت ساعتی و تمام‌روز (+10 more)

### Community 97 - "مدیریت تکرار از نوار یک شیفت تکرارشونده"
Cohesion: 0.14
Nodes (18): تکرار روزهای انتخابی در هفته‌های یکی‌درمیان, ثبت گروهی تاریخ‌های تیک‌خورده پس از بررسی دوباره هم‌زمانی, ویرایش هر نوبت تکراری مانند شیفت عادی, برگرداندن کل ثبت گروهی شیفت‌های تکراری, پیش‌نمایش روزهای قابل ثبت و دارای تداخل, الگوی روزانه یا هفتگی، روزهای هفته و تاریخ پایان تکرار, محدوده نوبت‌های آینده از روز نوار برای همین همکار یا همه همکارهای برنامه, حفظ نوبت‌های شروع‌شده و جداگانه ویرایش‌شده در مدیریت تکرار (+10 more)

### Community 98 - "state.ts"
Cohesion: 0.18
Nodes (14): manifest(), COUNTER_MODES, CounterMode, GUEST_MODES, GuestMode, MODE_LABEL, Modes, SECTION_BY_ID (+6 more)

### Community 99 - "surveys/queries.ts"
Cohesion: 0.18
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 100 - "views.tsx"
Cohesion: 0.19
Nodes (15): JALALI_MONTHS, BadgesView(), clamp(), Drag, FlavorView(), at(), Hours(), ink() (+7 more)

### Community 101 - "SiteFooter.tsx"
Cohesion: 0.25
Nodes (13): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+5 more)

### Community 102 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 103 - "instagram.ts"
Cohesion: 0.23
Nodes (13): Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count(), counts(), decode() (+5 more)

### Community 104 - "Posts.ts"
Cohesion: 0.15
Nodes (13): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+5 more)

### Community 105 - "HomeInstall.tsx"
Cohesion: 0.18
Nodes (11): clock(), HomeInstall(), INSIDE, InstallApp(), LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 106 - "deadline.ts"
Cohesion: 0.26
Nodes (14): deadlineDay, DeadlineValidation, Occurrence, oneOffCutoff(), optionalField(), parseTaskDeadline(), Repeat, taskDeadlineCutoff() (+6 more)

### Community 107 - "ref_vitest"
Cohesion: 0.17
Nodes (7): requireTestCluster(), port, states, fakeReq(), revalidateSite, runAfterChange(), vite-tsconfig-paths

### Community 108 - "Hall"
Cohesion: 0.23
Nodes (4): clear(), Hall, isReadyGame(), GuestClaims

### Community 109 - "persian.ts"
Cohesion: 0.15
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, Bean(), Cube(), CupDiagram() (+2 more)

### Community 110 - "SurveyDesk.tsx"
Cohesion: 0.23
Nodes (12): avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf(), pct() (+4 more)

### Community 111 - "engine.test.ts"
Cohesion: 0.26
Nodes (13): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, ensureEngine(), loadEngine() (+5 more)

### Community 112 - "Voices.ts"
Cohesion: 0.15
Nodes (12): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+4 more)

### Community 113 - "Dooz.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 114 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 115 - "import-music.ts"
Cohesion: 0.20
Nodes (9): ctx(), dirname, run(), sleeveImage(), MUSIC, call(), created, photoFile (+1 more)

### Community 116 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 117 - "passes.ts"
Cohesion: 0.19
Nodes (13): SECURE_COOKIES, avatarOf(), Claim, claimPass(), GuestPass, hashCode(), nameGuest(), PASS_COOKIE (+5 more)

### Community 118 - "RichText.tsx"
Cohesion: 0.19
Nodes (10): Embed(), parseEmbed(), Provider, BlockNode, converters(), FigureFields, GalleryFields, QAFields (+2 more)

### Community 119 - "inkCenter.ts"
Cohesion: 0.23
Nodes (12): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+4 more)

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

### Community 124 - "gameToken.ts"
Cohesion: 0.24
Nodes (8): token(), until(), wait(), sign(), signGuestToken(), verifyGuestToken(), guestNameSchema, passClaimSchema

### Community 125 - "proxy.ts"
Cohesion: 0.24
Nodes (11): defaultLocale, sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL (+3 more)

### Community 126 - "HourPicks.tsx"
Cohesion: 0.19
Nodes (7): HourGlyph(), HourPicks(), Daypart, LAYERS, TABLE_CUP, ChalkNote(), react-dom

### Community 127 - "next.config.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 128 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 129 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 130 - "shifts/page.tsx"
Cohesion: 0.35
Nodes (8): dynamic, metadata, ShiftPage(), ShiftView, shiftWorkspaceHref(), getShiftBoard(), ShiftTabs(), tabs

### Community 131 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 132 - "CashierDisplay.tsx"
Cohesion: 0.35
Nodes (9): readCashierCodeAction(), CashierDisplay(), resetAfterHiding(), restoreFromCache(), show(), tick(), Display, CASHIER_ROLLOVER_WARNING_SECONDS (+1 more)

### Community 133 - "DieCard.tsx"
Cohesion: 0.29
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 135 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 136 - "MeTaskScore.tsx"
Cohesion: 0.27
Nodes (7): awardDate, faInt(), formatCurrentMonthLabel(), MeTaskScore(), safeInt(), StaffTaskScoreData, VOLUNTEER_TASK_LABEL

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

### Community 145 - "Hall.ts"
Cohesion: 0.29
Nodes (6): Guest, GuestT, HALL_CHANNEL, HallState, GAMES, @colyseus/schema

### Community 146 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 148 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 149 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 150 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 152 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 153 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 155 - "کارت جزئیات کنار نوار شیفت"
Cohesion: 0.40
Nodes (5): کارت جزئیات کنار نوار شیفت, ویرایش همین شیفت در کارت جزئیات نوار شیفت, مدیریت تکرار در کارت جزئیات نوار شیفت, پیش‌نمایش نوبت‌ها، محدوده همکارها و تاریخ آغاز تغییر تکرار, قرارگیری کارت بالای نوار و در صورت کمبود جا زیر آن

### Community 159 - "مقایسه حضور تأییدشده با بازه‌های شیفت"
Cohesion: 0.67
Nodes (3): گزارش اختلاف شیفت شبانه زیر تاریخ شروع شیفت, مقایسه حضور تأییدشده با بازه‌های شیفت, انتساب ورود و خروج پیوسته به اولین و آخرین پاره شیفت

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **133 isolated node(s):** `پیام صبر برای کد بعدی نزدیک پایان اعتبار`, `Neutral whale placeholder behind transparent menu illustrations`, `باجه بلیت بازی با بلیت جداگانه هر نفر`, `میزها و QR با کارت چاپی و شمارش بازدید میز`, `خلاصه تاریخ و دلیل و دکمه ثابت ثبت عدم حضور` (+128 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1324 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `InstagramShelf.tsx`, `shifts/page.tsx`, `Gramophone.tsx`, `TasksRoom.tsx`, `shifts/actions.ts`, `DieCard.tsx`, `src/constants.ts`, `toFaDigits`, `MenuDesk.tsx`, `security.ts`, `getPayloadClient`, `MenuExperience.tsx`, `requireStaff`, `[locale]/layout.tsx`, `MusicRoom.tsx`, `Tapes.tsx`, `TableRoom.tsx`, `keys.ts`, `members/server.ts`, `session.ts`, `useToast`, `serverErrors.ts`, `ItemSheet.tsx`, `MyCard.tsx`, `ForYou.tsx`, `ItemRow.tsx`, `WritingDesk.tsx`, `tasks/actions.ts`, `TicketBooth.tsx`, `PhoneCorner.tsx`, `web/package.json`, `journal/[slug]/page.tsx`, `[locale]/menu/page.tsx`, `AttendanceMonth.tsx`, `revalidate.ts`, `apps_web_src_payload_types`, `ShopWindow.tsx`, `reports/data.ts`, `relativeUrl`, `[locale]/page.tsx`, `read.ts`, `site.ts`, `RecordFlow.tsx`, `menu/[slug]/page.tsx`, `Stats.tsx`, `WaysTable.tsx`, `AttendanceForms.tsx`, `route.tsx`, `(payload)/layout.tsx`, `GamesApp.tsx`, `EngineRoom.tsx`, `engine/page.tsx`, `SectionGate`, `engine/server.ts`, `state.ts`, `surveys/queries.ts`, `views.tsx`, `SiteFooter.tsx`, `SurveyDesk.tsx`, `passes.ts`, `proxy.ts`, `HourPicks.tsx`, `next.config.ts`?**
  _High betweenness centrality (0.177) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `پیام صبر برای کد بعدی نزدیک پایان اعتبار`, `Neutral whale placeholder behind transparent menu illustrations`, `باجه بلیت بازی با بلیت جداگانه هر نفر` to the rest of the system?**
  _133 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `@payloadcms/db-postgres` be split into smaller, more focused modules?**
  _Cohesion score 0.025091575091575093 - nodes in this community are weakly interconnected._
- **Why does `react` connect `toFaDigits` to `TasksRoom.tsx`, `Insights.tsx`, `CashierDisplay.tsx`, `shifts/actions.ts`, `ShiftRoom`, `src/constants.ts`, `faNum`, `MenuDesk.tsx`, `DieCard.tsx`, `getPayloadClient`, `MenuExperience.tsx`, `SurveyResults.tsx`, `[locale]/layout.tsx`, `MusicRoom.tsx`, `Gramophone.tsx`, `TableRoom.tsx`, `SignboardRoom.tsx`, `next`, `Tapes.tsx`, `games.ts`, `session.ts`, `useToast`, `PricesRoom.tsx`, `SeasonLayer.tsx`, `ItemSheet.tsx`, `MyCard.tsx`, `ForYou.tsx`, `ItemRow.tsx`, `Brand.tsx`, `PageLoading`, `WritingDesk.tsx`, `tasks/actions.ts`, `TicketBooth.tsx`, `TodayBoard.tsx`, `PhoneCorner.tsx`, `web/package.json`, `journal/[slug]/page.tsx`, `attendanceView.ts`, `AttendanceMonth.tsx`, `ShopWindow.tsx`, `[locale]/page.tsx`, `Composer.tsx`, `RecordFlow.tsx`, `menu/[slug]/page.tsx`, `Stats.tsx`, `WaysTable.tsx`, `AttendanceForms.tsx`, `route.tsx`, `(payload)/layout.tsx`, `GamesApp.tsx`, `trayStore.ts`, `EngineRoom.tsx`, `engine/page.tsx`, `views.tsx`, `SiteFooter.tsx`, `HomeInstall.tsx`, `SurveyDesk.tsx`, `RichText.tsx`, `HourPicks.tsx`?**
  _High betweenness centrality (0.098) - this node is a cross-community bridge._
- **Should `series.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06880076445293837 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._