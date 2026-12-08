# Graph Report - abi-task-volunteer-graph.iuNaQJqU  (2026-12-08)

## Corpus Check
- 652 files · ~399,206 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 100 file(s) not represented in the graph (top: .css 86, (none) 10, .example 2)

## Summary
- 4368 nodes · 13170 edges · 195 communities (148 shown, 47 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 193 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- migrations/index.ts
- toFaDigits
- requireStaff
- src/constants.ts
- getPayloadClient
- taskBoardLogic.ts
- counter/actions.ts
- next
- security.ts
- shifts/actions.ts
- Booth.tsx
- Gramophone.tsx
- MenuExperience.tsx
- MenuDesk.tsx
- CLAUDE.md (project instructions for Claude)
- PhoneCorner.tsx
- Stats.tsx
- TableRoom.tsx
- games.ts
- MusicRoom.tsx
- time.ts
- menu/queries.ts
- read.ts
- payload.ts
- SignboardRoom.tsx
- members/server.ts
- @playwright/test
- RecordFlow.tsx
- dependencies
- MyCard.tsx
- identity/access.ts
- ForYou.tsx
- TicketBooth.tsx
- PricesRoom.tsx
- PageLoading
- faNum
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- payload.config.ts
- ItemSheet.tsx
- ItemRow.tsx
- menu/actions.ts
- journal/[slug]/page.tsx
- TodayBoard.tsx
- absolute
- web/package.json
- timelineLogic.ts
- revalidate.ts
- ShopWindow.tsx
- Blue Card guest profile (کارت آبی)
- WritingDesk.tsx
- tehranDate
- kit.tsx
- tags.ts
- ShiftRoom
- preview-main.mjs
- passes.ts
- counter/layout.tsx
- surveys/data.ts
- AttendanceMonth.tsx
- ref_vitest
- [locale]/page.tsx
- payload
- WaysTable.tsx
- گزارش کارکرد ماه شمسی
- instagramFeed.ts
- [locale]/menu/page.tsx
- trayStore.ts
- menu/[slug]/page.tsx
- مدیریت تکرار از نوار یک شیفت تکرارشونده
- holds
- realMenu.ts
- PasswordForm.tsx
- season.ts
- useToast
- EngineRoom.tsx
- برنامه شیفت‌ها
- (payload)/layout.tsx
- surveys/queries.ts
- keys.ts
- compilerOptions
- راهنمای کارکنان (Staff guide)
- scripts
- attendanceActions.ts
- engine/page.tsx
- state.ts
- games/package.json
- codes.ts
- SectionGate
- views.tsx
- engine/server.ts
- contracts/package.json
- SailNav.tsx
- اعلام عدم حضور و حل تعارض
- demo-voices.ts
- addMonths
- MenuHero.tsx
- Hall.ts
- scripts
- [locale]/layout.tsx
- TasksRoom.tsx
- tasks/actions.ts
- Users.ts
- session.ts
- qr.ts
- seed.ts
- SurveyDesk.tsx
- StaffNotes.ts
- Posts.ts
- TaskComposer
- validDay
- compilerOptions
- pwa.ts
- site.ts
- proxy.ts
- browser.sh
- read.mjs
- update.sh
- devDependencies
- inkCenter.ts
- next.config.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- SurveyResults.tsx
- Voices.ts
- persianText.ts
- 20261031_015100_v26_cup_layers.ts
- سرور آنلاین سایت (در حال ساخت)
- منوی کوچک نوار شیفت و ساعت دقیق
- jalali.ts
- Insights.tsx
- Shelves.tsx
- LogoutKey.tsx
- کارت جزئیات کنار نوار شیفت
- ipad.cjs
- DieCard.tsx
- tasks/run.sh
- راهنمای کارها و یادداشت‌ها
- loadEngine
- mobile.spec.ts
- shifts/run.sh
- Task board, volunteer work and employee task interactions
- موتورخانه: پنل خصوصی توسعه‌دهنده
- tokens/package.json
- phone.cjs
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- SeasonLayer.tsx
- voice.spec.ts
- Architecture doc
- ping/route.ts
- serverErrors.ts
- tables/data.ts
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
2. `toFaDigits()` - 178 edges
3. `next` - 149 edges
4. `react` - 135 edges
5. `actor()` - 103 edges
6. `faNum()` - 84 edges
7. `say()` - 78 edges
8. `ShiftRoom()` - 66 edges
9. `tehranDate()` - 65 edges
10. `@payloadcms/db-postgres` - 61 edges

## Surprising Connections (you probably didn't know these)
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Nothing fabricated is published`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **مسیر گزارش فردی، صف بررسی و رسید تصمیم در کارکرد روز** — docs_attendance_fa_jalali_month_report, docs_attendance_fa_scoped_attendance_queue, docs_attendance_fa_review_adjustment, docs_attendance_fa_reviewed_receipt_day_link [EXTRACTED 1.00]
- **گزارش سهم نوبت شبانه با مرز نیمه‌شب تهران** — docs_attendance_fa_approved_hours, docs_attendance_fa_overnight_split, docs_attendance_fa_overnight_receipt_day_share, docs_attendance_fa_exact_midnight_checkout_attribution [EXTRACTED 1.00]
- **وضعیت صف، انتخاب محدوده، بازگشت و رسید پس از ثبت تصمیم** — docs_design_language_scoped_report_to_attendance_queue, docs_design_language_attendance_queue_scope_control, docs_design_language_attendance_queue_return_navigation, docs_design_language_review_confirmation_receipt_link [EXTRACTED 1.00]

## Communities (195 total, 47 thin omitted)

### Community 1 - "toFaDigits"
Cohesion: 0.06
Nodes (74): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, toFaDigits(), weekday, AbsenceEditor(), Props (+66 more)

### Community 2 - "requireStaff"
Cohesion: 0.07
Nodes (48): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+40 more)

### Community 3 - "src/constants.ts"
Cohesion: 0.07
Nodes (52): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+44 more)

### Community 4 - "getPayloadClient"
Cohesion: 0.15
Nodes (36): getPayloadClient, saveWindowAction(), saveMenuSignAction(), SignView(), adjust(), bulkPriceAction(), clean(), setPriceAction() (+28 more)

### Community 5 - "taskBoardLogic.ts"
Cohesion: 0.08
Nodes (41): Avatar(), NoteInput, ChevronIcon(), MonthlyRanking(), TrophyIcon(), ALL_SHIFTS, AudienceSelection, BoardFilters (+33 more)

### Community 6 - "counter/actions.ts"
Cohesion: 0.11
Nodes (43): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction() (+35 more)

### Community 7 - "next"
Cohesion: 0.10
Nodes (29): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+21 more)

### Community 8 - "security.ts"
Cohesion: 0.09
Nodes (53): dynamic, MISSES, POST(), dynamic, GET(), dynamic, POST(), dynamic (+45 more)

### Community 9 - "shifts/actions.ts"
Cohesion: 0.08
Nodes (78): down(), up(), down(), up(), acceptCoverageAction(), applySeriesChangeAction(), coverageNeedAction(), previewSeriesChangeAction() (+70 more)

### Community 10 - "Booth.tsx"
Cohesion: 0.06
Nodes (56): formatDuration(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton() (+48 more)

### Community 11 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (47): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+39 more)

### Community 12 - "MenuExperience.tsx"
Cohesion: 0.07
Nodes (52): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+44 more)

### Community 13 - "MenuDesk.tsx"
Cohesion: 0.08
Nodes (32): faMoney(), Option, Filters, GAPS, HasIcon, ING, INK_HEX, ItemPanel() (+24 more)

### Community 14 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.09
Nodes (23): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, نمایش نتیجه رد عدم حضور در تقویم شخصی, رسید با نمایش ساعت ورود و خروج کنار هم, کارت حضور با یک اقدام متناسب با آخرین ثبت, نمایشگر صندوق با کد و زمان باقی‌مانده, زمان باقی‌مانده کد صندوق بر اساس ساعت سرور (+15 more)

### Community 15 - "PhoneCorner.tsx"
Cohesion: 0.07
Nodes (59): formatDayMonth(), Browse(), Finding, RowFace(), START, BODY, cord(), CORD_DOWN (+51 more)

### Community 16 - "Stats.tsx"
Cohesion: 0.08
Nodes (47): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+39 more)

### Community 17 - "TableRoom.tsx"
Cohesion: 0.14
Nodes (26): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), CopyGlyph(), dayOf() (+18 more)

### Community 18 - "games.ts"
Cohesion: 0.08
Nodes (42): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+34 more)

### Community 19 - "MusicRoom.tsx"
Cohesion: 0.10
Nodes (38): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction() (+30 more)

### Community 20 - "time.ts"
Cohesion: 0.10
Nodes (25): changeStartDay(), mode(), pick(), openRepeat(), startCopy(), Occurrence, Recurrence, REPEAT_HORIZON (+17 more)

### Community 21 - "menu/queries.ts"
Cohesion: 0.08
Nodes (34): NEW, ChoiceGroupVM, DIET_TAGS, DietTag, EMBLEMS, HOUR_RE, Ingredient, Ink (+26 more)

### Community 22 - "read.ts"
Cohesion: 0.08
Nodes (50): down(), up(), cashierCode(), verifyCashierCode(), AttendanceQueueScope, ClockInput, Decision, DutyPlan (+42 more)

### Community 23 - "payload.ts"
Cohesion: 0.14
Nodes (23): asMedia(), relativeUrl(), thumb(), getStoryBody(), getWritingDesk(), idOf(), Sheet, DeskImage (+15 more)

### Community 24 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+29 more)

### Community 25 - "members/server.ts"
Cohesion: 0.08
Nodes (38): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+30 more)

### Community 26 - "@playwright/test"
Cohesion: 0.10
Nodes (13): send(), pages, codes, phone(), tag, adminApi(), BASE, isOn() (+5 more)

### Community 27 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (27): metadata, RecordPage(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+19 more)

### Community 28 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 29 - "MyCard.tsx"
Cohesion: 0.09
Nodes (25): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+17 more)

### Community 30 - "identity/access.ts"
Cohesion: 0.10
Nodes (23): GamePasses, allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField(), userOf() (+15 more)

### Community 31 - "ForYou.tsx"
Cohesion: 0.17
Nodes (28): FocusRequest, ForYou(), change(), TaskGroup(), TaskRow(), useDeadlineClock(), ConfirmedMark, currentDeadline() (+20 more)

### Community 32 - "TicketBooth.tsx"
Cohesion: 0.12
Nodes (31): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+23 more)

### Community 33 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (38): roomScrollTo(), pickMeal(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant (+30 more)

### Community 34 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 35 - "faNum"
Cohesion: 0.13
Nodes (25): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+17 more)

### Community 36 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.08
Nodes (36): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), «منوی آبی» menu (coasters, tray, flavour map, die), Shared tray and card-dressed order slip, فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections (+28 more)

### Community 37 - "payload.config.ts"
Cohesion: 0.12
Nodes (18): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+10 more)

### Community 38 - "ItemSheet.tsx"
Cohesion: 0.12
Nodes (24): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+16 more)

### Community 39 - "ItemRow.tsx"
Cohesion: 0.15
Nodes (29): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+21 more)

### Community 40 - "menu/actions.ts"
Cohesion: 0.08
Nodes (36): CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), first(), Flags, ItemDraft, ItemDraftInput (+28 more)

### Community 41 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (31): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), MediaLike, ORIGIN (+23 more)

### Community 42 - "TodayBoard.tsx"
Cohesion: 0.09
Nodes (31): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Board (+23 more)

### Community 43 - "absolute"
Cohesion: 0.11
Nodes (36): robots(), AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN() (+28 more)

### Community 44 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 45 - "timelineLogic.ts"
Cohesion: 0.18
Nodes (27): newPart(), create(), Gesture, Mark, percent(), placeLabels(), Props, Timeline() (+19 more)

### Community 46 - "revalidate.ts"
Cohesion: 0.12
Nodes (23): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+15 more)

### Community 47 - "ShopWindow.tsx"
Cohesion: 0.16
Nodes (22): daysBetween(), getShelf(), idOf(), Pick, Shelf, Window, glide(), PageMap() (+14 more)

### Community 48 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.11
Nodes (13): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, member-sessions (abi_member cookie, 180 days) (+5 more)

### Community 49 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (34): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+26 more)

### Community 50 - "tehranDate"
Cohesion: 0.10
Nodes (30): dynamic, metadata, TasksPage(), dynamic, metadata, TodayRoom(), tehranDate(), tehranDayLine() (+22 more)

### Community 51 - "kit.tsx"
Cohesion: 0.24
Nodes (14): formatStaffShiftsSummary(), normalizeStaffShifts(), PersonFace(), ShiftGlyph(), STAFF_SHIFT_LABELS, StaffPersonShiftsField(), StaffShiftPerson, StaffTaskShifts() (+6 more)

### Community 52 - "tags.ts"
Cohesion: 0.12
Nodes (29): fromFile(), empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4() (+21 more)

### Community 53 - "ShiftRoom"
Cohesion: 0.14
Nodes (30): change(), createTeamShiftsAction(), deleteAbsenceAction(), deleteShiftAction(), restoreShiftAction(), saveAbsenceAction(), saveShiftAction(), undoSeriesChangeAction() (+22 more)

### Community 54 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 55 - "passes.ts"
Cohesion: 0.11
Nodes (26): dynamic, POST(), JoinPage(), metadata, dynamic, GamesPage(), metadata, cleanFa() (+18 more)

### Community 56 - "counter/layout.tsx"
Cohesion: 0.07
Nodes (33): CounterLayout(), metadata, viewport, dynamic, displayFa, displayLatin, fontVariables, serifFa (+25 more)

### Community 57 - "surveys/data.ts"
Cohesion: 0.18
Nodes (17): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+9 more)

### Community 58 - "AttendanceMonth.tsx"
Cohesion: 0.09
Nodes (48): Dropdown(), HOURS, QUARTERS, TimePick(), usePhone(), AttendanceDays(), Day, DayFilter (+40 more)

### Community 59 - "ref_vitest"
Cohesion: 0.06
Nodes (31): token(), until(), wait(), states, fakeReq(), revalidateSite, runAfterChange(), ANALYTICS_EVENTS (+23 more)

### Community 60 - "[locale]/page.tsx"
Cohesion: 0.09
Nodes (31): generateMetadata(), HomePage(), revalidate, Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick (+23 more)

### Community 61 - "payload"
Cohesion: 0.12
Nodes (16): Item, MEALS, formatSlug(), slugField(), normalizeFa(), slugify(), MenuCategories, DAILY (+8 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 63 - "گزارش کارکرد ماه شمسی"
Cohesion: 0.07
Nodes (35): کارکرد از نوبت‌های بسته و تأییدشده, ذخیره نشدن مختصات گوشی و کد صندوق در رسید حضور, نیازمند بررسی برای نوبت منتظر تأیید یا خروج فراموش‌شده, بازگشت از صف حضور با حفظ همکار و روز پایان گزارش, انتخاب میان همه نوبت‌های مجاز و نوبت‌های همکار در بازه گزارش, کد شش‌رقمی حضور صندوق, چرخش یک‌دقیقه‌ای کد شش‌رقمی صندوق, شمارش اعتبار باقی‌مانده کد صندوق بر اساس زمان سرور (+27 more)

### Community 64 - "instagramFeed.ts"
Cohesion: 0.07
Nodes (47): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), Album() (+39 more)

### Community 65 - "[locale]/menu/page.tsx"
Cohesion: 0.10
Nodes (30): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+22 more)

### Community 66 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 67 - "menu/[slug]/page.tsx"
Cohesion: 0.13
Nodes (25): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, everything(), globalChange(), lastChange(), newest() (+17 more)

### Community 68 - "مدیریت تکرار از نوار یک شیفت تکرارشونده"
Cohesion: 0.13
Nodes (19): تکرار روزهای انتخابی در هفته‌های یکی‌درمیان, ثبت گروهی تاریخ‌های تیک‌خورده پس از بررسی دوباره هم‌زمانی, ویرایش هر نوبت تکراری مانند شیفت عادی, برگرداندن کل ثبت گروهی شیفت‌های تکراری, پیش‌نمایش روزهای قابل ثبت و دارای تداخل, الگوی روزانه یا هفتگی، روزهای هفته و تاریخ پایان تکرار, محدوده نوبت‌های آینده از روز نوار برای همین همکار یا همه همکارهای برنامه, حفظ نوبت‌های شروع‌شده و جداگانه ویرایش‌شده در مدیریت تکرار (+11 more)

### Community 69 - "holds"
Cohesion: 0.15
Nodes (20): holds(), canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule(), scheduleRead(), scheduleRequest(), shiftContext (+12 more)

### Community 70 - "realMenu.ts"
Cohesion: 0.10
Nodes (13): main(), up(), DRAWN, SYRUP, importRealMenu(), Row, ShelfDoc, brand (+5 more)

### Community 71 - "PasswordForm.tsx"
Cohesion: 0.18
Nodes (14): LoginResult, PasswordResult, Eye(), JsFlag(), LockIcon(), NewLockIcon(), NightField(), PasswordInput() (+6 more)

### Community 72 - "season.ts"
Cohesion: 0.23
Nodes (18): jalaliDayMonth(), toJalali(), SeasonSheet, fa(), LENGTHS, SeasonDraft, SeasonPicker(), SeasonsView() (+10 more)

### Community 73 - "useToast"
Cohesion: 0.16
Nodes (16): dynamic, MePage(), metadata, awardDate, faInt(), formatCurrentMonthLabel(), MeTaskScore(), safeInt() (+8 more)

### Community 74 - "EngineRoom.tsx"
Cohesion: 0.15
Nodes (21): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+13 more)

### Community 75 - "برنامه شیفت‌ها"
Cohesion: 0.10
Nodes (21): بازبینی هم‌زمانی و ثبت تراکنشی پیشنهادهای پذیرفته‌شده, پیشنهاد و کمبود نیروی روز باز, پیشنهاد چیدمان, پنل پیشنهاد چیدمان, فهرست شیفت‌های پیشنهادی, تاریخ روز باز در پیشنهاد چیدمان, فهرست بازه‌های کمبود نیرو, تقویم افقی یک‌روزه شیفت‌ها با یک ردیف برای هر همکار (+13 more)

### Community 76 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 77 - "surveys/queries.ts"
Cohesion: 0.20
Nodes (12): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+4 more)

### Community 78 - "keys.ts"
Cohesion: 0.15
Nodes (21): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), guardFields(), Door, doorsFor(), fa(), tableScansSince(), rank(), Room (+13 more)

### Community 79 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 80 - "راهنمای کارکنان (Staff guide)"
Cohesion: 0.11
Nodes (26): تنظیم محدوده کافه, اعتبار مکان با دقت حداکثر ۷۵ متر و قرار گرفتن دایره خطا در محدوده کافه, ثبت‌های اخیر امتیاز کارهای همکار, Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), راهنمای کارکنان (Staff guide), نیازمند بررسی پس از گذشت ۱۶ ساعت یا ثبت ورود تازه پس از خروج فراموش‌شده, بازه گزارش و تنظیمات حضور, تأخیر، اضافه‌کاری و اختلاف ساعت‌ها (+18 more)

### Community 81 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 82 - "attendanceActions.ts"
Cohesion: 0.08
Nodes (45): dynamic, metadata, ShiftPage(), toLatinDigits(), readAttendanceMonthAction(), readAttendanceQueueAction(), readCashierCodeAction(), readClockAction() (+37 more)

### Community 83 - "engine/page.tsx"
Cohesion: 0.16
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 84 - "state.ts"
Cohesion: 0.23
Nodes (15): bootEngine(), forcedOff(), storedModes(), withCeiling(), COUNTER_MODES, CounterMode, DEFAULT_MODES, GUEST_MODES (+7 more)

### Community 85 - "games/package.json"
Cohesion: 0.06
Nodes (34): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+26 more)

### Community 86 - "codes.ts"
Cohesion: 0.18
Nodes (14): deviceOf(), dynamic, POST(), cachedStates(), forgetTableCodes(), keepStates(), attribute(), tableStates() (+6 more)

### Community 87 - "SectionGate"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 88 - "views.tsx"
Cohesion: 0.18
Nodes (16): Desk, DeskCategory, BadgesView(), clamp(), Drag, FlavorView(), at(), Hours() (+8 more)

### Community 89 - "engine/server.ts"
Cohesion: 0.19
Nodes (18): currentSessionId(), device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER() (+10 more)

### Community 90 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 91 - "SailNav.tsx"
Cohesion: 0.07
Nodes (33): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+25 more)

### Community 92 - "اعلام عدم حضور و حل تعارض"
Cohesion: 0.12
Nodes (18): فیلتر تداخل‌ها و باز کردن مستقیم شیفت هم‌زمان, اعلام عدم حضور برای یک یا چند روز کامل با تاریخ پایان فراگیر, اعلام عدم حضور برای بازه ساعتی, فقط درخواست‌های من برای مدیر, ویرایش یا حذف عدم حضور آینده خود, اعلام عدم حضور و حل تعارض, خلاصه تاریخ و دلیل و دکمه ثابت ثبت عدم حضور, فرم مستقل عدم حضور با حالت ساعتی و تمام‌روز (+10 more)

### Community 93 - "demo-voices.ts"
Cohesion: 0.17
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+4 more)

### Community 94 - "addMonths"
Cohesion: 0.13
Nodes (12): addMonths(), monthsRange(), move(), MONTH_THEMES, lastYear, MORE, now, OFF (+4 more)

### Community 95 - "MenuHero.tsx"
Cohesion: 0.29
Nodes (4): Daypart, LAYERS, TABLE_CUP, ChalkNote()

### Community 96 - "Hall.ts"
Cohesion: 0.08
Nodes (22): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+14 more)

### Community 97 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 98 - "[locale]/layout.tsx"
Cohesion: 0.09
Nodes (28): generateMetadata(), SiteLayout(), viewport, defaultLocale, isLocale(), Locale, localeMeta, locales (+20 more)

### Community 99 - "TasksRoom.tsx"
Cohesion: 0.11
Nodes (33): Mark(), setNoteActiveAction(), boardStatusOf(), buildMonthlyRanking(), currentJalaliMonthLabel(), duplicateNameLabels(), filterBoardNotes(), findRaceWinner() (+25 more)

### Community 100 - "tasks/actions.ts"
Cohesion: 0.26
Nodes (12): createNoteAction(), editNoteTextAction(), fresh(), noteText(), TaskDescriptionField(), EditorProps, OpenEditor(), submit() (+4 more)

### Community 101 - "Users.ts"
Cohesion: 0.16
Nodes (13): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+5 more)

### Community 102 - "session.ts"
Cohesion: 0.19
Nodes (10): ClosedRoom(), dynamic, metadata, dynamic, LoginPage(), metadata, safeNext(), getStaff (+2 more)

### Community 103 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 104 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), run() (+5 more)

### Community 105 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (13): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+5 more)

### Community 106 - "StaffNotes.ts"
Cohesion: 0.20
Nodes (10): isStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes, isMarkWrite() (+2 more)

### Community 107 - "Posts.ts"
Cohesion: 0.16
Nodes (12): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+4 more)

### Community 108 - "TaskComposer"
Cohesion: 0.23
Nodes (8): clampPoints(), toggleAudienceRecipient(), TaskComposer(), clearAudience(), reset(), send(), stepPoints(), togglePerson()

### Community 109 - "validDay"
Cohesion: 0.24
Nodes (16): pickDay(), validDay(), deadlineDay, DeadlineValidation, Occurrence, oneOffCutoff(), optionalField(), parseTaskDeadline() (+8 more)

### Community 110 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 111 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 112 - "site.ts"
Cohesion: 0.12
Nodes (19): GET(), revalidate, GET(), revalidate, INDEXNOW_KEY, pending, pingIndexNow(), send() (+11 more)

### Community 113 - "proxy.ts"
Cohesion: 0.22
Nodes (13): sectionOfPath(), guestMode(), guestModeNow(), snapshot, config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS (+5 more)

### Community 114 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 115 - "read.mjs"
Cohesion: 0.12
Nodes (12): stamp, captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main() (+4 more)

### Community 116 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 117 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 118 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 119 - "next.config.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 120 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 121 - "SurveyResults.tsx"
Cohesion: 0.70
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 122 - "Voices.ts"
Cohesion: 0.20
Nodes (9): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+1 more)

### Community 123 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 124 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 125 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 126 - "منوی کوچک نوار شیفت و ساعت دقیق"
Cohesion: 0.17
Nodes (12): تاریخ‌گزین کوچک روز آغاز و پایان, کپی شیفت به روز دیگر همراه پاره‌ها و فاصله‌ها, ویرایش شیفت از منوی نوار و ورود دقیقه با صفحه‌کلید, ویرایش جداگانه شیفت‌های ثبت‌شده پیش از مدیریت تکرار, تبدیل ورودی ۸ و ۸۳۰ به ۰۸:۰۰ و ۰۸:۳۰ در فرم شیفت, حفظ نوبت‌های شروع‌شده یا جداگانه ویرایش‌شده, مدیریت تکرار برای جابه‌جایی یا لغو نوبت‌های آینده, همین شیفت برای همکار دیگر (+4 more)

### Community 127 - "jalali.ts"
Cohesion: 0.27
Nodes (16): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+8 more)

### Community 128 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 129 - "Shelves.tsx"
Cohesion: 0.24
Nodes (10): deleteShelfAction(), saveShelfAction(), DeskItem, DeskShelf, fresh(), newOption(), ShelvesView(), pick() (+2 more)

### Community 130 - "LogoutKey.tsx"
Cohesion: 0.80
Nodes (4): ExitIcon(), Leave(), LogoutKey(), useDialog()

### Community 131 - "کارت جزئیات کنار نوار شیفت"
Cohesion: 0.40
Nodes (5): کارت جزئیات کنار نوار شیفت, ویرایش همین شیفت در کارت جزئیات نوار شیفت, مدیریت تکرار در کارت جزئیات نوار شیفت, پیش‌نمایش نوبت‌ها، محدوده همکارها و تاریخ آغاز تغییر تکرار, قرارگیری کارت بالای نوار و در صورت کمبود جا زیر آن

### Community 132 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 133 - "DieCard.tsx"
Cohesion: 0.26
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 134 - "tasks/run.sh"
Cohesion: 0.20
Nodes (8): ABI_TASK_QA_CONTAINER, ABI_TASK_QA_DIR, ABI_TASK_QA_PASSWORD, NEXT_TELEMETRY_DISABLED, PAYLOAD_SECRET, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 136 - "راهنمای کارها و یادداشت‌ها"
Cohesion: 0.25
Nodes (8): مهلت یک‌باره یا روزانه، نزدیک‌ترین مهلت و دیرکرد, پیگیری کارها، وضعیت گیرندگان و گزارش روز, کار فردی، کار داوطلبانه و یادداشت, گیرندگان ثابت بر اساس فرد، نقش و برچسب شیفت, اصلاح متن و بازیابی کار بایگانی‌شده, راهنمای کارها و یادداشت‌ها, نوبت روزانه تهران و امتیاز کار, ثبت کار و گرفتن امتیاز بعد از مهلت، همراه برچسب با تأخیر

### Community 138 - "loadEngine"
Cohesion: 1.00
Nodes (3): loadEngine(), readStoredModes(), writeMode()

### Community 139 - "mobile.spec.ts"
Cohesion: 0.14
Nodes (4): requireTestCluster(), login(), managerBoard(), port

### Community 143 - "shifts/run.sh"
Cohesion: 0.25
Nodes (7): ABI_SHIFT_TEST_CONTAINER, DATABASE_URL, PAYLOAD_SECRET, POSTGRES_PASSWORD, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 144 - "Task board, volunteer work and employee task interactions"
Cohesion: 0.25
Nodes (6): Task board, volunteer work and employee task interactions, Selectable task text and separate response control, Task board disclosures for recipient progress, advanced filters and ranking, Individual completion undo with focus returned to the completion key, Night composer sheet with persistent send key, keyboard choice groups, and exact recipient preview, Jalali deadlines, Tehran clock, deadline sorting and late text

### Community 145 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.25
Nodes (7): امنیت، به زبان ساده, برنامه شیفت‌ها, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

### Community 146 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 147 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 152 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 157 - "voice.spec.ts"
Cohesion: 0.40
Nodes (4): call(), created, photoFile, speak()

### Community 158 - "Architecture doc"
Cohesion: 0.09
Nodes (20): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333) (+12 more)

### Community 160 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 164 - "tables/data.ts"
Cohesion: 0.18
Nodes (10): Drizzle, getTables(), qrSvg(), Row, Table, TablesBoard, tableUrl(), qrcode (+2 more)

### Community 168 - "مقایسه حضور تأییدشده با بازه‌های شیفت"
Cohesion: 0.67
Nodes (3): گزارش اختلاف شیفت شبانه زیر تاریخ شروع شیفت, مقایسه حضور تأییدشده با بازه‌های شیفت, انتساب ورود و خروج پیوسته به اولین و آخرین پاره شیفت

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **129 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+124 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1314 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **47 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `toFaDigits`, `requireStaff`, `src/constants.ts`, `getPayloadClient`, `DieCard.tsx`, `counter/actions.ts`, `security.ts`, `shifts/actions.ts`, `Gramophone.tsx`, `MenuExperience.tsx`, `MenuDesk.tsx`, `PhoneCorner.tsx`, `Stats.tsx`, `TableRoom.tsx`, `MusicRoom.tsx`, `members/server.ts`, `RecordFlow.tsx`, `MyCard.tsx`, `ForYou.tsx`, `TicketBooth.tsx`, `serverErrors.ts`, `ItemSheet.tsx`, `ItemRow.tsx`, `menu/actions.ts`, `journal/[slug]/page.tsx`, `absolute`, `web/package.json`, `revalidate.ts`, `ShopWindow.tsx`, `WritingDesk.tsx`, `tehranDate`, `kit.tsx`, `passes.ts`, `counter/layout.tsx`, `AttendanceMonth.tsx`, `[locale]/page.tsx`, `WaysTable.tsx`, `instagramFeed.ts`, `[locale]/menu/page.tsx`, `menu/[slug]/page.tsx`, `PasswordForm.tsx`, `useToast`, `EngineRoom.tsx`, `(payload)/layout.tsx`, `surveys/queries.ts`, `attendanceActions.ts`, `engine/page.tsx`, `SectionGate`, `views.tsx`, `engine/server.ts`, `SailNav.tsx`, `MenuHero.tsx`, `[locale]/layout.tsx`, `TasksRoom.tsx`, `tasks/actions.ts`, `session.ts`, `SurveyDesk.tsx`, `proxy.ts`, `next.config.ts`?**
  _High betweenness centrality (0.165) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _129 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `migrations/index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `react` connect `toFaDigits` to `Insights.tsx`, `Shelves.tsx`, `LogoutKey.tsx`, `src/constants.ts`, `taskBoardLogic.ts`, `counter/actions.ts`, `next`, `DieCard.tsx`, `Booth.tsx`, `Gramophone.tsx`, `MenuExperience.tsx`, `MenuDesk.tsx`, `PhoneCorner.tsx`, `Stats.tsx`, `TableRoom.tsx`, `games.ts`, `MusicRoom.tsx`, `payload.ts`, `SignboardRoom.tsx`, `RecordFlow.tsx`, `SeasonLayer.tsx`, `MyCard.tsx`, `ForYou.tsx`, `TicketBooth.tsx`, `PricesRoom.tsx`, `PageLoading`, `faNum`, `ItemSheet.tsx`, `ItemRow.tsx`, `Brand.tsx`, `journal/[slug]/page.tsx`, `TodayBoard.tsx`, `web/package.json`, `timelineLogic.ts`, `ShopWindow.tsx`, `WritingDesk.tsx`, `kit.tsx`, `counter/layout.tsx`, `AttendanceMonth.tsx`, `[locale]/page.tsx`, `WaysTable.tsx`, `[locale]/menu/page.tsx`, `trayStore.ts`, `menu/[slug]/page.tsx`, `PasswordForm.tsx`, `useToast`, `EngineRoom.tsx`, `(payload)/layout.tsx`, `attendanceActions.ts`, `engine/page.tsx`, `views.tsx`, `SailNav.tsx`, `MenuHero.tsx`, `[locale]/layout.tsx`, `TasksRoom.tsx`, `tasks/actions.ts`, `session.ts`, `SurveyDesk.tsx`, `SurveyResults.tsx`, `jalali.ts`?**
  _High betweenness centrality (0.109) - this node is a cross-community bridge._
- **Should `toFaDigits` be split into smaller, more focused modules?**
  _Cohesion score 0.059190031152647975 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._