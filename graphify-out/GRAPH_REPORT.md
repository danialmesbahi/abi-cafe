# Graph Report - Abi Cafe  (2026-12-08)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 4374 nodes · 13080 edges · 198 communities (164 shown, 34 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 198 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `cd56ae02`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- TasksRoom.tsx
- Booth.tsx
- security.ts
- shifts/actions.ts
- ItemSheet.tsx
- getPayloadClient
- @payloadcms/db-postgres
- MenuExperience.tsx
- Gramophone.tsx
- requireStaff
- MenuDesk.tsx
- CLAUDE.md (project instructions for Claude)
- games.ts
- Tapes.tsx
- SignboardRoom.tsx
- ShiftRoom.tsx
- timelineLogic.ts
- site.ts
- jsonld.tsx
- attendanceActions.ts
- faNum
- [locale]/menu/page.tsx
- [locale]/layout.tsx
- menu/actions.ts
- journal/[slug]/page.tsx
- counter/actions.ts
- برنامه شیفت‌ها
- Hall.ts
- MusicRoom.tsx
- ForYou.tsx
- dependencies
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- PageLoading
- MyCard.tsx
- tehranDate
- members/server.ts
- next
- WritingDesk.tsx
- payload
- react
- RecordFlow.tsx
- relativeUrl
- menu/queries.ts
- series.ts
- SiteFooter.tsx
- web/package.json
- Stats.tsx
- [locale]/page.tsx
- trayStore.ts
- identity/access.ts
- attendanceView.ts
- TableRoom.tsx
- src/constants.ts
- گزارش کارکرد ماه شمسی
- preview-main.mjs
- passes.ts
- games/package.json
- payload.config.ts
- engine/server.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- instagramFeed.ts
- revalidate.ts
- EngineRoom.tsx
- Shell.tsx
- AttendanceForms.tsx
- read.ts
- ItemRow.tsx
- TicketBooth.tsx
- AttendanceMonth.tsx
- holds
- WaysTable.tsx
- session.ts
- doors.ts
- (payload)/layout.tsx
- @playwright/test
- ref_path
- toJalali
- persian.ts
- ShiftRoom
- surveys/data.ts
- tags.ts
- compilerOptions
- scripts
- Dooz.ts
- engine/page.tsx
- track
- ShopWindow.tsx
- TodayBoard.tsx
- راهنمای کارها و یادداشت‌ها
- راهنمای کارکنان (Staff guide)
- PhoneCorner.tsx
- instagram.ts
- KeyArt.tsx
- SectionGate
- SurveyRunner.tsx
- views.tsx
- shifts/contract.ts
- ref_vitest
- contracts/package.json
- notes.ts
- home/data.ts
- SeasonPicker.tsx
- PricesRoom.tsx
- reports/data.ts
- اعلام عدم حضور و حل تعارض
- contracts/src/index.ts
- games/actions.ts
- مدیریت تکرار از نوار یک شیفت تکرارشونده
- state.ts
- keys.ts
- Voices.ts
- SailNav.tsx
- seed.ts
- surveys/queries.ts
- matchScore
- CoverageDesk.tsx
- room.spec.ts
- compilerOptions
- qr.ts
- shifts/page.tsx
- pwa.ts
- Users.ts
- StaffTaskShifts.tsx
- kit.tsx
- members/collections.ts
- StaffNotes.ts
- browser.sh
- read.mjs
- update.sh
- toFaDigits
- inkCenter.ts
- next.config.ts
- codes.ts
- jalali.ts
- ledger.ts
- proxy.ts
- counter-music.spec.ts
- سرور آنلاین سایت (در حال ساخت)
- Insights.tsx
- CashierDisplay.tsx
- ipad.cjs
- realMenu.ts
- PricesRoom
- SurveyResults.tsx
- attendance-room.spec.ts
- tasks/run.sh
- ورود و خروج با کد صندوق و مکان معتبر
- پنل پیشنهاد چیدمان
- import-music.ts
- counter.spec.ts
- mobile.spec.ts
- music-tags.test.ts
- shifts/run.sh
- موتورخانه: پنل خصوصی توسعه‌دهنده
- tokens/package.json
- phone.cjs
- MeTaskScore.tsx
- CalendarBarActions
- voice.spec.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- 20261031_015100_v26_cup_layers.ts
- HeldPage.tsx
- games.spec.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- ping/route.ts
- serverErrors.ts
- qrcode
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
2. `toFaDigits()` - 167 edges
3. `next` - 149 edges
4. `react` - 134 edges
5. `actor()` - 103 edges
6. `faNum()` - 84 edges
7. `say()` - 78 edges
8. `tehranDate()` - 63 edges
9. `payload` - 61 edges
10. `@payloadcms/db-postgres` - 61 edges

## Surprising Connections (you probably didn't know these)
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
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
- **ویرایش دقیقه‌ای، بازبینی تغییر و تأیید در تقویم افقی روز** — docs_design_language_daily_horizontal_shift_calendar, docs_design_language_shift_bar_keyboard_preview, docs_staff_guide_fa_shift_bar_keyboard_edge_adjustment, docs_staff_guide_fa_shift_bar_keyboard_review_confirmation [EXTRACTED 1.00]

## Communities (198 total, 34 thin omitted)

### Community 0 - "TasksRoom.tsx"
Cohesion: 0.06
Nodes (76): Mark(), Avatar(), ChevronIcon(), MonthlyRanking(), TrophyIcon(), ALL_SHIFTS, AudienceSelection, BoardFilters (+68 more)

### Community 1 - "Booth.tsx"
Cohesion: 0.06
Nodes (58): formatDuration(), len(), RATES, useAudio(), VoiceAudio, Back(), Details, EraseButton() (+50 more)

### Community 2 - "security.ts"
Cohesion: 0.09
Nodes (56): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), dynamic (+48 more)

### Community 3 - "shifts/actions.ts"
Cohesion: 0.09
Nodes (55): down(), up(), down(), up(), acceptCoverageAction(), change(), coverageNeedAction(), createTeamShiftsAction() (+47 more)

### Community 4 - "ItemSheet.tsx"
Cohesion: 0.06
Nodes (50): ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks(), pickOf(), signedPrice(), Steam() (+42 more)

### Community 5 - "getPayloadClient"
Cohesion: 0.13
Nodes (46): getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), deleteCategoryAction(), deleteItemAction(), saveItemAction(), saveMenuSignAction() (+38 more)

### Community 7 - "MenuExperience.tsx"
Cohesion: 0.07
Nodes (49): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+41 more)

### Community 8 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 9 - "requireStaff"
Cohesion: 0.08
Nodes (42): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+34 more)

### Community 10 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (46): faMoney(), Filters, GAPS, Has(), HasIcon, ING, INK_HEX, ItemPanel() (+38 more)

### Community 11 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.07
Nodes (34): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), CLAUDE.md (project instructions for Claude), Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra) (+26 more)

### Community 12 - "games.ts"
Cohesion: 0.08
Nodes (39): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+31 more)

### Community 13 - "Tapes.tsx"
Cohesion: 0.10
Nodes (38): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+30 more)

### Community 14 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+29 more)

### Community 15 - "ShiftRoom.tsx"
Cohesion: 0.09
Nodes (40): AbsenceEditor(), changeStartDay(), mode(), pick(), Props, previewSeriesAction(), readAbsenceRequestsAction(), saveSeriesAction() (+32 more)

### Community 16 - "timelineLogic.ts"
Cohesion: 0.11
Nodes (36): icons, Props, calendarDay(), add(), CalendarEntry, calendarGroups(), CalendarAdjustment, CalendarRow() (+28 more)

### Community 17 - "site.ts"
Cohesion: 0.09
Nodes (40): GET(), revalidate, GET(), revalidate, robots(), MenuPage(), generateMetadata(), generateStaticParams() (+32 more)

### Community 18 - "jsonld.tsx"
Cohesion: 0.12
Nodes (32): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+24 more)

### Community 19 - "attendanceActions.ts"
Cohesion: 0.11
Nodes (34): down(), up(), counterModeNow(), cashierCode(), verifyCashierCode(), AttendanceResult, ClockInput, Decision (+26 more)

### Community 20 - "faNum"
Cohesion: 0.08
Nodes (39): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+31 more)

### Community 21 - "[locale]/menu/page.tsx"
Cohesion: 0.08
Nodes (33): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+25 more)

### Community 22 - "[locale]/layout.tsx"
Cohesion: 0.08
Nodes (33): generateMetadata(), SiteLayout(), viewport, defaultLocale, isLocale(), Locale, localeMeta, locales (+25 more)

### Community 23 - "menu/actions.ts"
Cohesion: 0.07
Nodes (39): CategoryDraft, CategoryDraftInput, deleteShelfAction(), first(), Flags, ItemDraft, ItemDraftInput, money (+31 more)

### Community 24 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (30): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), MediaLike, formatDate() (+22 more)

### Community 25 - "counter/actions.ts"
Cohesion: 0.12
Nodes (40): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+32 more)

### Community 26 - "برنامه شیفت‌ها"
Cohesion: 0.06
Nodes (40): نمایش نتیجه رد عدم حضور در تقویم شخصی, کارت جزئیات کنار نوار شیفت, تاریخ‌گزین کوچک روز آغاز و پایان, تقویم افقی یک‌روزه شیفت‌ها با یک ردیف برای هر همکار, ویرایش همین شیفت در کارت جزئیات نوار شیفت, پیش‌نویس شیفت از لمس یا کشیدن روی زمان خالی, مدیریت تکرار در کارت جزئیات نوار شیفت, محور شیفت از ۰۰:۰۰ راست تا ۲۴:۰۰ چپ و نام‌های ثابت (+32 more)

### Community 27 - "Hall.ts"
Cohesion: 0.08
Nodes (24): port, server, clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice (+16 more)

### Community 28 - "MusicRoom.tsx"
Cohesion: 0.09
Nodes (36): clean(), saveRecordAction(), setLiveAction(), Cover(), Deck(), Dots(), Incoming, inView() (+28 more)

### Community 29 - "ForYou.tsx"
Cohesion: 0.13
Nodes (33): FocusRequest, ForYou(), change(), TaskGroup(), TaskRow(), useDeadlineClock(), ConfirmedMark, currentDeadline() (+25 more)

### Community 30 - "dependencies"
Cohesion: 0.05
Nodes (40): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+32 more)

### Community 31 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.08
Nodes (37): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), «منوی آبی» menu (coasters, tray, flavour map, die), Shared tray and card-dressed order slip, فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections (+29 more)

### Community 32 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 33 - "MyCard.tsx"
Cohesion: 0.09
Nodes (30): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, MyCard() (+22 more)

### Community 34 - "tehranDate"
Cohesion: 0.12
Nodes (28): dynamic, metadata, TasksPage(), tehranDate(), down(), up(), down(), up() (+20 more)

### Community 35 - "members/server.ts"
Cohesion: 0.09
Nodes (33): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+25 more)

### Community 36 - "next"
Cohesion: 0.11
Nodes (28): dynamic, LoginPage(), metadata, safeNext(), art(), dayLine(), dynamic, HELLO (+20 more)

### Community 37 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (33): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+25 more)

### Community 38 - "payload"
Cohesion: 0.09
Nodes (24): Item, MEALS, formatSlug(), slugField(), normalizeFa(), readingMinutes(), slugify(), articleBlocks (+16 more)

### Community 39 - "react"
Cohesion: 0.12
Nodes (18): LoginResult, PasswordResult, Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon(), NewLockIcon() (+10 more)

### Community 40 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (26): metadata, RecordPage(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+18 more)

### Community 41 - "relativeUrl"
Cohesion: 0.11
Nodes (27): asMedia(), ORIGIN, relativeUrl(), Desk, getWritingDesk(), idOf(), Sheet, Desk (+19 more)

### Community 42 - "menu/queries.ts"
Cohesion: 0.12
Nodes (18): NEW, ChoiceGroupVM, DietTag, Emblem, HOUR_RE, Ingredient, Ink, Meal (+10 more)

### Community 43 - "series.ts"
Cohesion: 0.13
Nodes (31): Occurrence, Recurrence, REPEAT_LIMIT, RepeatInput, RepeatIssue, RepeatPreview, shiftOccurrences(), applySeriesChange() (+23 more)

### Community 44 - "SiteFooter.tsx"
Cohesion: 0.11
Nodes (24): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+16 more)

### Community 45 - "web/package.json"
Cohesion: 0.06
Nodes (32): description, devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react (+24 more)

### Community 46 - "Stats.tsx"
Cohesion: 0.14
Nodes (30): Stats, RangeKey, RANGES, ViewKey, VIEWS, Bars(), Card(), dayFmt (+22 more)

### Community 47 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (21): generateMetadata(), HomePage(), revalidate, HomePicks(), EMBLEM_ART, getRecords(), HarborHero(), HERO_ART (+13 more)

### Community 48 - "trayStore.ts"
Cohesion: 0.13
Nodes (25): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, closeIcon (+17 more)

### Community 49 - "identity/access.ts"
Cohesion: 0.11
Nodes (21): allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField(), userOf(), Media (+13 more)

### Community 50 - "attendanceView.ts"
Cohesion: 0.12
Nodes (23): Dropdown(), HOURS, Option, QUARTERS, usePhone(), AttendanceDays(), Day, DayFilter (+15 more)

### Community 51 - "TableRoom.tsx"
Cohesion: 0.14
Nodes (26): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), CopyGlyph(), dayOf() (+18 more)

### Community 52 - "src/constants.ts"
Cohesion: 0.14
Nodes (24): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+16 more)

### Community 53 - "گزارش کارکرد ماه شمسی"
Cohesion: 0.08
Nodes (30): کارکرد از نوبت‌های بسته و تأییدشده, نیازمند بررسی برای نوبت منتظر تأیید یا خروج فراموش‌شده, بازگشت از صف حضور با حفظ همکار و روز پایان گزارش, انتخاب میان همه نوبت‌های مجاز و نوبت‌های همکار در بازه گزارش, جمع روزانه کسری و اضافه‌کاری در گزارش ماه شمسی, ورود ساعت و دقیقه موظفی با ارقام فارسی، عربی و لاتین, احتساب خروج ساعت ۰۰:۰۰ در روز قبل, ساعت موظفی روزانه (+22 more)

### Community 54 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 55 - "passes.ts"
Cohesion: 0.11
Nodes (25): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+17 more)

### Community 56 - "games/package.json"
Cohesion: 0.07
Nodes (28): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+20 more)

### Community 57 - "payload.config.ts"
Cohesion: 0.10
Nodes (22): clean(), KEEP, onCollection(), onGlobal(), persianText(), AnalyticsEvents, Authors, group (+14 more)

### Community 58 - "engine/server.ts"
Cohesion: 0.15
Nodes (25): currentSessionId(), bootEngine(), storedModes(), withCeiling(), engineConfigured(), engineOwner(), ensureEngine(), guestMode() (+17 more)

### Community 59 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.07
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 60 - "instagramFeed.ts"
Cohesion: 0.15
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 61 - "revalidate.ts"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 62 - "EngineRoom.tsx"
Cohesion: 0.13
Nodes (26): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+18 more)

### Community 63 - "Shell.tsx"
Cohesion: 0.13
Nodes (20): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+12 more)

### Community 64 - "AttendanceForms.tsx"
Cohesion: 0.18
Nodes (22): readAttendanceMonthAction(), readAttendanceQueueAction(), readClockAction(), readDutyPlansAction(), respond(), reviewAttendanceAction(), saveAttendanceFenceAction(), saveDutyPlanAction() (+14 more)

### Community 65 - "read.ts"
Cohesion: 0.19
Nodes (21): AttendanceQueueScope, DutyPlan, Entry, compareShifts(), punctualityTotals(), attendancePeople(), attendanceRoster(), attendanceWindowWhere() (+13 more)

### Community 66 - "ItemRow.tsx"
Cohesion: 0.21
Nodes (20): formatPrice(), lockScroll(), unlockScroll(), needsChoice(), Pick, ChoicePop(), beans(), ItemCard (+12 more)

### Community 67 - "TicketBooth.tsx"
Cohesion: 0.13
Nodes (22): ExitIcon(), Leave(), LogoutKey(), at(), Batch, clock, dayKey, PrintGlyph() (+14 more)

### Community 68 - "AttendanceMonth.tsx"
Cohesion: 0.18
Nodes (19): Params, selectedPerson(), Editor, href(), Props, AttendanceQueue(), href(), personName() (+11 more)

### Community 69 - "holds"
Cohesion: 0.16
Nodes (19): holds(), canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule(), scheduleRead(), scheduleRequest(), shiftContext (+11 more)

### Community 70 - "WaysTable.tsx"
Cohesion: 0.15
Nodes (20): FirstAsk(), HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS (+12 more)

### Community 71 - "session.ts"
Cohesion: 0.13
Nodes (19): dynamic, metadata, TablesRoom(), dynamic, metadata, TodayRoom(), tehranDayLine(), Drizzle (+11 more)

### Community 72 - "doors.ts"
Cohesion: 0.15
Nodes (20): dynamic, KeysPage(), metadata, PersonVM, Door, doorsFor(), fa(), tableScansSince() (+12 more)

### Community 73 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 74 - "@playwright/test"
Cohesion: 0.17
Nodes (5): pages, adminApi(), isOn(), settled(), @playwright/test

### Community 75 - "ref_path"
Cohesion: 0.11
Nodes (13): Demo, DEMOS, dirname, hum(), ref(), run(), DRAWN, brand (+5 more)

### Community 76 - "toJalali"
Cohesion: 0.20
Nodes (18): addMonths(), fromJalali(), JALALI_MONTHS, jalaliMonthLength(), monthsRange(), toJalali(), WeekDatePicker(), move() (+10 more)

### Community 77 - "persian.ts"
Cohesion: 0.11
Nodes (13): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, HourGlyph(), HourPicks(), Daypart (+5 more)

### Community 78 - "ShiftRoom"
Cohesion: 0.17
Nodes (19): shiftConflicts(), ShiftRoom(), apply(), edit(), filterBy(), href(), open(), repeatForOthers() (+11 more)

### Community 79 - "surveys/data.ts"
Cohesion: 0.17
Nodes (18): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+10 more)

### Community 80 - "tags.ts"
Cohesion: 0.17
Nodes (21): submit(), empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4() (+13 more)

### Community 81 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 82 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 83 - "Dooz.ts"
Cohesion: 0.17
Nodes (10): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+2 more)

### Community 84 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 85 - "track"
Cohesion: 0.17
Nodes (15): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), optedOut(), queue (+7 more)

### Community 86 - "ShopWindow.tsx"
Cohesion: 0.20
Nodes (16): Window, glide(), PageMap(), Part, sectionLabel(), Status, FIELDS, Picker() (+8 more)

### Community 87 - "TodayBoard.tsx"
Cohesion: 0.13
Nodes (18): Board, BoardItem, AnnounceSheet(), Entry, Group, IDEAS, initial(), Mark() (+10 more)

### Community 88 - "راهنمای کارها و یادداشت‌ها"
Cohesion: 0.10
Nodes (18): مهلت یک‌باره یا روزانه، نزدیک‌ترین مهلت و دیرکرد, پیگیری کارها، وضعیت گیرندگان و گزارش روز, کار فردی، داوطلبانه و یادداشت, گیرندگان ثابت بر اساس فرد، نقش و برچسب شیفت, اصلاح متن و بازیابی کار بایگانی‌شده, راهنمای کارها و یادداشت‌ها, نوبت روزانه تهران و امتیاز کار, Task board and employee task interactions (+10 more)

### Community 89 - "راهنمای کارکنان (Staff guide)"
Cohesion: 0.15
Nodes (21): ثبت‌های اخیر امتیاز کارهای همکار, Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), راهنمای کارکنان (Staff guide), نیازمند بررسی پس از گذشت ۱۶ ساعت یا ثبت ورود تازه پس از خروج فراموش‌شده, بازه گزارش و تنظیمات حضور, تأخیر، اضافه‌کاری و اختلاف ساعت‌ها, گرفتن کد تازه وقتی اعتبار کد صندوق رو به پایان است, ورود و خروج (+13 more)

### Community 90 - "PhoneCorner.tsx"
Cohesion: 0.15
Nodes (18): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+10 more)

### Community 91 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 92 - "KeyArt.tsx"
Cohesion: 0.12
Nodes (12): ClosedRoom(), dynamic, metadata, dynamic, GLYPH, INK_HEX, INK_LIGHT, TAG_FACE (+4 more)

### Community 93 - "SectionGate"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "SurveyRunner.tsx"
Cohesion: 0.21
Nodes (15): getSource(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer() (+7 more)

### Community 95 - "views.tsx"
Cohesion: 0.17
Nodes (16): TimePick(), BadgesView(), clamp(), Drag, FlavorView(), at(), Hours(), ink() (+8 more)

### Community 96 - "shifts/contract.ts"
Cohesion: 0.17
Nodes (16): applySeriesChangeAction(), previewSeriesChangeAction(), intervals(), issues, Props, SeriesDesk(), submit(), AbsenceInput (+8 more)

### Community 97 - "ref_vitest"
Cohesion: 0.14
Nodes (7): requireTestCluster(), port, states, fakeReq(), revalidateSite, runAfterChange(), vite-tsconfig-paths

### Community 98 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 99 - "notes.ts"
Cohesion: 0.24
Nodes (14): dynamic, MePage(), metadata, MeTaskScore(), photoOf(), pausedKeys(), dayFor(), getStaffTaskScore() (+6 more)

### Community 100 - "home/data.ts"
Cohesion: 0.21
Nodes (16): daysBetween(), jalaliDayMonth(), getShelf(), idOf(), Pick, Shelf, thumb(), SeasonsView() (+8 more)

### Community 101 - "SeasonPicker.tsx"
Cohesion: 0.16
Nodes (11): SeasonSheet, fa(), LENGTHS, SeasonDraft, SeasonPicker(), SeasonMini(), SeasonPiece, quarter() (+3 more)

### Community 102 - "PricesRoom.tsx"
Cohesion: 0.14
Nodes (16): PriceBook, PriceLine, PriceLog, PriceShelf, Bulk, dayOf(), Extras, Filter (+8 more)

### Community 103 - "reports/data.ts"
Cohesion: 0.16
Nodes (17): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+9 more)

### Community 104 - "اعلام عدم حضور و حل تعارض"
Cohesion: 0.12
Nodes (18): فیلتر تداخل‌ها و باز کردن مستقیم شیفت هم‌زمان, اعلام عدم حضور برای یک یا چند روز کامل با تاریخ پایان فراگیر, اعلام عدم حضور برای بازه ساعتی, فقط درخواست‌های من برای مدیر, ویرایش یا حذف عدم حضور آینده خود, اعلام عدم حضور و حل تعارض, خلاصه تاریخ و دلیل و دکمه ثابت ثبت عدم حضور, فرم مستقل عدم حضور با حالت ساعتی و تمام‌روز (+10 more)

### Community 105 - "contracts/src/index.ts"
Cohesion: 0.14
Nodes (15): ANALYTICS_EVENTS, QuestionShape, analyticsEventSchema, answerValueSchema, GuestNameInput, guestNameSchema, memberCodeSchema, MemberProfileInput (+7 more)

### Community 106 - "games/actions.ts"
Cohesion: 0.25
Nodes (14): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, joinBase() (+6 more)

### Community 107 - "مدیریت تکرار از نوار یک شیفت تکرارشونده"
Cohesion: 0.15
Nodes (17): تکرار روزهای انتخابی در هفته‌های یکی‌درمیان, ثبت گروهی تاریخ‌های تیک‌خورده پس از بررسی دوباره هم‌زمانی, ویرایش هر نوبت تکراری مانند شیفت عادی, برگرداندن کل ثبت گروهی شیفت‌های تکراری, پیش‌نمایش روزهای قابل ثبت و دارای تداخل, الگوی روزانه یا هفتگی، روزهای هفته و تاریخ پایان تکرار, محدوده نوبت‌های آینده از روز نوار برای همین همکار یا همه همکارهای برنامه, حفظ نوبت‌های شروع‌شده و جداگانه ویرایش‌شده در مدیریت تکرار (+9 more)

### Community 108 - "state.ts"
Cohesion: 0.24
Nodes (12): manifest(), forcedOff(), COUNTER_MODES, CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode, Modes (+4 more)

### Community 109 - "keys.ts"
Cohesion: 0.19
Nodes (9): guardFields(), grantedKeys(), KEY_NAMES, LEGACY_ROLE_KEYS, PresetName, PRESETS, RINGS, TagInk (+1 more)

### Community 110 - "Voices.ts"
Cohesion: 0.14
Nodes (13): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+5 more)

### Community 111 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 112 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), run() (+5 more)

### Community 113 - "surveys/queries.ts"
Cohesion: 0.22
Nodes (11): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+3 more)

### Community 114 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 115 - "CoverageDesk.tsx"
Cohesion: 0.25
Nodes (10): toLatinDigits(), readCoverageAction(), ClockField(), parseClock(), CoverageDesk(), change(), load(), start() (+2 more)

### Community 116 - "room.spec.ts"
Cohesion: 0.18
Nodes (8): assign(), barDetails(), chooseRange(), copy(), editBar(), moreTools(), setTime(), timeOnRow()

### Community 117 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 118 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 119 - "shifts/page.tsx"
Cohesion: 0.27
Nodes (11): dynamic, metadata, ShiftPage(), KeyGlyph(), AttendanceDesk(), carryCalendarContext(), ShiftView, shiftWorkspaceHref() (+3 more)

### Community 120 - "pwa.ts"
Cohesion: 0.27
Nodes (9): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+1 more)

### Community 121 - "Users.ts"
Cohesion: 0.18
Nodes (12): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+4 more)

### Community 122 - "StaffTaskShifts.tsx"
Cohesion: 0.33
Nodes (12): formatStaffShiftsSummary(), normalizeStaffShifts(), PersonFace(), ShiftGlyph(), STAFF_SHIFT_LABELS, StaffPersonShiftsField(), StaffShiftPerson, StaffTaskShifts() (+4 more)

### Community 123 - "kit.tsx"
Cohesion: 0.22
Nodes (9): Toast, TaskDescriptionField(), EditorProps, OpenEditor(), TaskTextEditor(), Wording, NOTE_DETAIL_MAX, NOTE_TEXT_MAX (+1 more)

### Community 124 - "members/collections.ts"
Cohesion: 0.14
Nodes (11): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+3 more)

### Community 125 - "StaffNotes.ts"
Cohesion: 0.20
Nodes (10): isStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes, isMarkWrite() (+2 more)

### Community 126 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 127 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 128 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 129 - "toFaDigits"
Cohesion: 0.27
Nodes (11): toFaDigits(), Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play() (+3 more)

### Community 130 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 131 - "next.config.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 132 - "codes.ts"
Cohesion: 0.32
Nodes (9): deviceOf(), dynamic, POST(), cachedStates(), keepStates(), attribute(), tableStates(), TableState (+1 more)

### Community 133 - "jalali.ts"
Cohesion: 0.39
Nodes (11): BREAKS, d2g(), d2j(), div(), g2d(), isLeapJalali(), j2d(), jalCal() (+3 more)

### Community 134 - "ledger.ts"
Cohesion: 0.29
Nodes (10): isMissing(), parseThousands(), Prices, roundTo(), showThousands(), Field(), move(), Preview() (+2 more)

### Community 135 - "proxy.ts"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 136 - "counter-music.spec.ts"
Cohesion: 0.17
Nodes (3): stamp, OWNED, KEEPER

### Community 137 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 138 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 139 - "CashierDisplay.tsx"
Cohesion: 0.35
Nodes (9): readCashierCodeAction(), CashierDisplay(), resetAfterHiding(), restoreFromCache(), show(), tick(), Display, CASHIER_ROLLOVER_WARNING_SECONDS (+1 more)

### Community 140 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 141 - "realMenu.ts"
Cohesion: 0.29
Nodes (6): main(), up(), SYRUP, importRealMenu(), Row, ShelfDoc

### Community 142 - "PricesRoom"
Cohesion: 0.27
Nodes (8): pricesOf(), PricesRoom(), applyBulk(), closeBulk(), entriesFor(), saveLine(), signed(), slide()

### Community 143 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 145 - "tasks/run.sh"
Cohesion: 0.20
Nodes (8): ABI_TASK_QA_CONTAINER, ABI_TASK_QA_DIR, ABI_TASK_QA_PASSWORD, NEXT_TELEMETRY_DISABLED, PAYLOAD_SECRET, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 146 - "ورود و خروج با کد صندوق و مکان معتبر"
Cohesion: 0.20
Nodes (10): ذخیره نشدن مختصات گوشی و کد صندوق در رسید حضور, کد شش‌رقمی حضور صندوق, چرخش یک‌دقیقه‌ای کد شش‌رقمی صندوق, شمارش اعتبار باقی‌مانده کد صندوق بر اساس زمان سرور, انتظار چندثانیه‌ای برای کد تازه نزدیک پایان اعتبار, ورود و خروج با کد صندوق و مکان معتبر, تنظیم محدوده کافه, دفتر شیفت و حضور کافه (+2 more)

### Community 147 - "پنل پیشنهاد چیدمان"
Cohesion: 0.20
Nodes (10): بازبینی هم‌زمانی و ثبت تراکنشی پیشنهادهای پذیرفته‌شده, پیشنهاد و کمبود نیروی روز باز, پیشنهاد چیدمان, پنل پیشنهاد چیدمان, فهرست شیفت‌های پیشنهادی, تاریخ روز باز در پیشنهاد چیدمان, فهرست بازه‌های کمبود نیرو, چیدمان و کمبودهای روز انتخاب‌شده (+2 more)

### Community 148 - "import-music.ts"
Cohesion: 0.33
Nodes (6): ctx(), dirname, run(), sleeveImage(), MUSIC, dotenv

### Community 149 - "counter.spec.ts"
Cohesion: 0.25
Nodes (3): BASE, ROOMS, @axe-core/playwright

### Community 151 - "music-tags.test.ts"
Cohesion: 0.42
Nodes (8): ascii(), be32(), cat(), enc, frame(), id3(), jpeg, safe()

### Community 152 - "shifts/run.sh"
Cohesion: 0.25
Nodes (7): ABI_SHIFT_TEST_CONTAINER, DATABASE_URL, PAYLOAD_SECRET, POSTGRES_PASSWORD, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 153 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.25
Nodes (7): امنیت، به زبان ساده, برنامه شیفت‌ها, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

### Community 154 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 155 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 156 - "MeTaskScore.tsx"
Cohesion: 0.33
Nodes (5): awardDate, faInt(), formatCurrentMonthLabel(), safeInt(), StaffTaskScoreData

### Community 157 - "CalendarBarActions"
Cohesion: 0.38
Nodes (5): CalendarBarActions(), action(), dismiss(), outside(), Icon()

### Community 158 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 159 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 160 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 161 - "HeldPage.tsx"
Cohesion: 0.33
Nodes (4): roomScrollBack(), roomScrollTo(), roomScrollY(), pickMeal()

### Community 162 - "games.spec.ts"
Cohesion: 0.33
Nodes (3): codes, phone(), tag

### Community 163 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.33
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 164 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 166 - "qrcode"
Cohesion: 0.40
Nodes (3): qrcode, bytes, require

### Community 184 - "مقایسه حضور تأییدشده با بازه‌های شیفت"
Cohesion: 0.67
Nodes (3): گزارش اختلاف شیفت شبانه زیر تاریخ شروع شیفت, مقایسه حضور تأییدشده با بازه‌های شیفت, انتساب ورود و خروج پیوسته به اولین و آخرین پاره شیفت

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **125 isolated node(s):** `پیام صبر برای کد بعدی نزدیک پایان اعتبار`, `Neutral whale placeholder behind transparent menu illustrations`, `خلاصه تاریخ و دلیل و دکمه ثابت ثبت عدم حضور`, `شروع از فردا برای عدم حضور تمام‌روز`, `درخواست‌های جاری و آینده` (+120 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1315 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **34 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `TasksRoom.tsx`, `toFaDigits`, `security.ts`, `next.config.ts`, `shifts/actions.ts`, `getPayloadClient`, `ItemSheet.tsx`, `MenuExperience.tsx`, `Gramophone.tsx`, `requireStaff`, `MenuDesk.tsx`, `proxy.ts`, `Tapes.tsx`, `ShiftRoom.tsx`, `site.ts`, `jsonld.tsx`, `attendanceActions.ts`, `faNum`, `[locale]/menu/page.tsx`, `[locale]/layout.tsx`, `menu/actions.ts`, `journal/[slug]/page.tsx`, `counter/actions.ts`, `MusicRoom.tsx`, `ForYou.tsx`, `MyCard.tsx`, `tehranDate`, `members/server.ts`, `serverErrors.ts`, `WritingDesk.tsx`, `react`, `RecordFlow.tsx`, `menu/queries.ts`, `SiteFooter.tsx`, `web/package.json`, `Stats.tsx`, `[locale]/page.tsx`, `trayStore.ts`, `TableRoom.tsx`, `src/constants.ts`, `passes.ts`, `engine/server.ts`, `revalidate.ts`, `EngineRoom.tsx`, `Shell.tsx`, `AttendanceForms.tsx`, `ItemRow.tsx`, `TicketBooth.tsx`, `AttendanceMonth.tsx`, `WaysTable.tsx`, `session.ts`, `doors.ts`, `(payload)/layout.tsx`, `persian.ts`, `engine/page.tsx`, `track`, `ShopWindow.tsx`, `PhoneCorner.tsx`, `KeyArt.tsx`, `SectionGate`, `SurveyRunner.tsx`, `views.tsx`, `notes.ts`, `games/actions.ts`, `state.ts`, `SailNav.tsx`, `surveys/queries.ts`, `CoverageDesk.tsx`, `shifts/page.tsx`, `StaffTaskShifts.tsx`?**
  _High betweenness centrality (0.181) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `پیام صبر برای کد بعدی نزدیک پایان اعتبار`, `Neutral whale placeholder behind transparent menu illustrations`, `خلاصه تاریخ و دلیل و دکمه ثابت ثبت عدم حضور` to the rest of the system?**
  _125 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `TasksRoom.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.057631257631257635 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `TasksRoom.tsx`, `Booth.tsx`, `ItemSheet.tsx`, `getPayloadClient`, `MenuExperience.tsx`, `Gramophone.tsx`, `Insights.tsx`, `MenuDesk.tsx`, `CashierDisplay.tsx`, `games.ts`, `SignboardRoom.tsx`, `ShiftRoom.tsx`, `timelineLogic.ts`, `site.ts`, `SurveyResults.tsx`, `Tapes.tsx`, `faNum`, `[locale]/menu/page.tsx`, `[locale]/layout.tsx`, `menu/actions.ts`, `journal/[slug]/page.tsx`, `counter/actions.ts`, `MusicRoom.tsx`, `ForYou.tsx`, `PageLoading`, `MyCard.tsx`, `next`, `WritingDesk.tsx`, `RecordFlow.tsx`, `menu/queries.ts`, `SiteFooter.tsx`, `web/package.json`, `Stats.tsx`, `[locale]/page.tsx`, `trayStore.ts`, `attendanceView.ts`, `TableRoom.tsx`, `src/constants.ts`, `EngineRoom.tsx`, `Shell.tsx`, `AttendanceForms.tsx`, `ItemRow.tsx`, `TicketBooth.tsx`, `AttendanceMonth.tsx`, `WaysTable.tsx`, `session.ts`, `(payload)/layout.tsx`, `toJalali`, `persian.ts`, `engine/page.tsx`, `track`, `ShopWindow.tsx`, `TodayBoard.tsx`, `PhoneCorner.tsx`, `SurveyRunner.tsx`, `views.tsx`, `shifts/contract.ts`, `SeasonPicker.tsx`, `PricesRoom.tsx`, `SailNav.tsx`, `CoverageDesk.tsx`, `StaffTaskShifts.tsx`, `kit.tsx`?**
  _High betweenness centrality (0.128) - this node is a cross-community bridge._
- **Should `Booth.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06322624743677376 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._