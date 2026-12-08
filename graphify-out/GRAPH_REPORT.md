# Graph Report - shift-experience-merge.hYzlxR  (2026-12-08)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 4187 nodes · 12565 edges · 185 communities (140 shown, 45 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 176 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- toFaDigits
- @payloadcms/db-postgres
- AttendanceMonth.tsx
- MenuDesk.tsx
- Stats.tsx
- next
- Hall.ts
- Booth.tsx
- engine/server.ts
- shifts/actions.ts
- getPayloadClient
- TasksRoom.tsx
- security.ts
- Shell.tsx
- keys.ts
- menu/queries.ts
- src/constants.ts
- Gramophone.tsx
- Tapes.tsx
- MenuExperience.tsx
- games.ts
- MusicRoom.tsx
- payload.config.ts
- holds
- ItemSheet.tsx
- faNum
- SignboardRoom.tsx
- members/server.ts
- ref_path
- PricesRoom.tsx
- persian.ts
- TodayBoard.tsx
- WritingDesk.tsx
- PageLoading
- MyCard.tsx
- TicketBooth.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- surveys/queries.ts
- journal/[slug]/page.tsx
- jsonld.tsx
- identity/access.ts
- CLAUDE.md (project instructions for Claude)
- ItemRow.tsx
- ForYou.tsx
- [locale]/menu/page.tsx
- useToast
- [locale]/page.tsx
- [locale]/layout.tsx
- revalidate.ts
- counter/layout.tsx
- TableRoom.tsx
- preview-main.mjs
- contracts/src/index.ts
- web/package.json
- passes.ts
- instagramFeed.ts
- tags.ts
- PhoneCorner.tsx
- RecordFlow.tsx
- relativeUrl
- trayStore.ts
- menu/[slug]/page.tsx
- tasks/actions.ts
- moveDay
- راهنمای کارکنان (Staff guide)
- dependencies
- seed.ts
- site.ts
- برنامه شیفت‌ها
- (payload)/layout.tsx
- compilerOptions
- scripts
- engine/page.tsx
- notes.ts
- ShopWindow.tsx
- Design language v2 doc
- SectionGate
- contracts/package.json
- kit.tsx
- SiteFooter.tsx
- اعلام عدم حضور و حل تعارض
- react
- Posts.ts
- Blue Card guest profile (کارت آبی)
- season.ts
- Voices.ts
- scripts
- @playwright/test
- TaskComposer
- SailNav.tsx
- codes.ts
- addMonths
- engine.spec.ts
- compilerOptions
- qr.ts
- pwa.ts
- migrations/index.ts
- shifts/access.ts
- WaysTable.tsx
- browser.sh
- read.mjs
- update.sh
- jalali.ts
- tehranDayLine
- proxy.ts
- HourPicks.tsx
- inkCenter.ts
- helpers.ts
- کارکرد از نوبت‌های بسته و تأییدشده
- next.config.ts
- DieCard.tsx
- سرور آنلاین سایت (در حال ساخت)
- devDependencies
- SeasonPicker.tsx
- Insights.tsx
- InstagramShelf.tsx
- tasks/run.sh
- طرح پروفایل مهمان‌ها («کارت آبی»)
- card/shape.ts
- mobile.spec.ts
- پنل پیشنهاد چیدمان
- home/data.ts
- CupArt.tsx
- tasks/browser-seed.ts
- shifts/run.sh
- موتورخانه: پنل خصوصی توسعه‌دهنده
- tokens/package.json
- import-music.ts
- getSiteSettings
- CalendarBarActions
- games.spec.ts
- SheetSwipe.tsx
- voice.spec.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- dependencies
- outbound.ts
- 20261031_015100_v26_cup_layers.ts
- SeasonLayer.tsx
- counter-music.spec.ts
- ping/route.ts
- LogoutKey.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- Task board and employee task interactions
- Three-stamp login sheet (phone, code, name/face)
- qrcode
- Emblem.tsx
- cdn-mode.sh
- backup.sh
- install.sh
- engine-setup.sh
- setup-password.sh
- install-git-hooks.sh
- آزمون محلی دفتر شیفت و حضور
- مقایسه حضور تأییدشده با بازه‌های شیفت

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 184 edges
2. `toFaDigits()` - 170 edges
3. `next` - 146 edges
4. `react` - 132 edges
5. `actor()` - 99 edges
6. `faNum()` - 84 edges
7. `say()` - 75 edges
8. `payload` - 61 edges
9. `ShiftRoom()` - 60 edges
10. `@payloadcms/db-postgres` - 58 edges

## Surprising Connections (you probably didn't know these)
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Communities (185 total, 45 thin omitted)

### Community 0 - "toFaDigits"
Cohesion: 0.06
Nodes (96): toFaDigits(), AbsenceEditor(), Props, createTeamShiftsAction(), previewSeriesAction(), readAbsenceRequestsAction(), saveSeriesAction(), icons (+88 more)

### Community 1 - "@payloadcms/db-postgres"
Cohesion: 0.07
Nodes (64): CashierPage(), dynamic, dynamic, metadata, ShiftPage(), tehranDate(), down(), up() (+56 more)

### Community 2 - "AttendanceMonth.tsx"
Cohesion: 0.06
Nodes (66): KeyGlyph(), readCashierCodeAction(), readClockAction(), respond(), reviewAttendanceAction(), saveAttendanceFenceAction(), saveDutyPlanAction(), stampAttendanceAction() (+58 more)

### Community 3 - "MenuDesk.tsx"
Cohesion: 0.04
Nodes (70): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), Desk, DeskCategory, DeskItem, DeskShelf (+62 more)

### Community 4 - "Stats.tsx"
Cohesion: 0.05
Nodes (71): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+63 more)

### Community 5 - "next"
Cohesion: 0.06
Nodes (60): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+52 more)

### Community 6 - "Hall.ts"
Cohesion: 0.04
Nodes (50): description, devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest, @colyseus/sdk (+42 more)

### Community 7 - "Booth.tsx"
Cohesion: 0.07
Nodes (57): formatDuration(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton() (+49 more)

### Community 8 - "engine/server.ts"
Cohesion: 0.07
Nodes (63): manifest(), lockAction(), setModeAction(), SwitchResult, bootEngine(), forcedOff(), storedModes(), withCeiling() (+55 more)

### Community 9 - "shifts/actions.ts"
Cohesion: 0.08
Nodes (59): down(), up(), acceptCoverageAction(), change(), coverageNeedAction(), deleteAbsenceAction(), deleteShiftAction(), saveAbsenceAction() (+51 more)

### Community 10 - "getPayloadClient"
Cohesion: 0.11
Nodes (52): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, saveStoryAction(), Story, CategoryDraft, CategoryDraftInput (+44 more)

### Community 11 - "TasksRoom.tsx"
Cohesion: 0.08
Nodes (53): Avatar(), ChevronIcon(), MonthlyRanking(), TrophyIcon(), ALL_SHIFTS, AudienceSelection, BoardFilters, BoardStatusFilter (+45 more)

### Community 12 - "security.ts"
Cohesion: 0.10
Nodes (50): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), dynamic (+42 more)

### Community 13 - "Shell.tsx"
Cohesion: 0.08
Nodes (46): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+38 more)

### Community 14 - "keys.ts"
Cohesion: 0.08
Nodes (51): ClosedRoom(), dynamic, metadata, forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction() (+43 more)

### Community 15 - "menu/queries.ts"
Cohesion: 0.07
Nodes (35): NEW, SkinPicker(), ChoiceGroupVM, Menu, DietTag, Emblem, HOUR_RE, Ingredient (+27 more)

### Community 16 - "src/constants.ts"
Cohesion: 0.09
Nodes (45): flush(), flushTrack(), getSource(), optedOut(), queue, sessionId(), track(), Answers (+37 more)

### Community 17 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 18 - "Tapes.tsx"
Cohesion: 0.10
Nodes (40): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+32 more)

### Community 19 - "MenuExperience.tsx"
Cohesion: 0.07
Nodes (46): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+38 more)

### Community 20 - "games.ts"
Cohesion: 0.08
Nodes (40): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+32 more)

### Community 21 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (44): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction(), TONES (+36 more)

### Community 22 - "payload.config.ts"
Cohesion: 0.07
Nodes (34): onRequestError(), formatSlug(), slugField(), clean(), KEEP, onCollection(), onGlobal(), persianText() (+26 more)

### Community 23 - "holds"
Cohesion: 0.06
Nodes (38): SECURE_COOKIES, GamePasses, isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers() (+30 more)

### Community 24 - "ItemSheet.tsx"
Cohesion: 0.08
Nodes (39): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+31 more)

### Community 25 - "faNum"
Cohesion: 0.09
Nodes (39): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+31 more)

### Community 26 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 27 - "members/server.ts"
Cohesion: 0.08
Nodes (38): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+30 more)

### Community 28 - "ref_path"
Cohesion: 0.05
Nodes (29): Demo, DEMOS, dirname, hum(), ref(), run(), DRAWN, vite-tsconfig-paths (+21 more)

### Community 29 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (36): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+28 more)

### Community 30 - "persian.ts"
Cohesion: 0.08
Nodes (29): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, toLatinDigits(), weekday, slugify() (+21 more)

### Community 31 - "TodayBoard.tsx"
Cohesion: 0.09
Nodes (36): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), setAnnouncementAction() (+28 more)

### Community 32 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (37): openStoryAction(), Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText() (+29 more)

### Community 33 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 34 - "MyCard.tsx"
Cohesion: 0.08
Nodes (30): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+22 more)

### Community 35 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (33): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+25 more)

### Community 36 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.08
Nodes (34): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter) (+26 more)

### Community 37 - "surveys/queries.ts"
Cohesion: 0.10
Nodes (29): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), cleanHandle() (+21 more)

### Community 38 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (27): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, MenuPage(), mediaAbsoluteUrl(), formatDate() (+19 more)

### Community 39 - "jsonld.tsx"
Cohesion: 0.16
Nodes (24): AboutPage(), CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+16 more)

### Community 40 - "identity/access.ts"
Cohesion: 0.09
Nodes (24): guardFields(), AnalyticsEvents, allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField() (+16 more)

### Community 41 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.10
Nodes (24): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), CLAUDE.md (project instructions for Claude), Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra) (+16 more)

### Community 42 - "ItemRow.tsx"
Cohesion: 0.17
Nodes (26): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+18 more)

### Community 43 - "ForYou.tsx"
Cohesion: 0.15
Nodes (29): FocusRequest, ForYou(), change(), Mark(), TaskGroup(), TaskRow(), ConfirmedMark, isActionableForMe() (+21 more)

### Community 44 - "[locale]/menu/page.tsx"
Cohesion: 0.11
Nodes (24): asset(), Card, cardFor(), drawable(), GET(), Words(), generateMetadata(), revalidate (+16 more)

### Community 45 - "useToast"
Cohesion: 0.13
Nodes (21): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, Eye(), JsFlag() (+13 more)

### Community 46 - "[locale]/page.tsx"
Cohesion: 0.11
Nodes (22): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, HarborHero(), HERO_ART, HomeFlow(), Slotted (+14 more)

### Community 47 - "[locale]/layout.tsx"
Cohesion: 0.11
Nodes (22): generateMetadata(), SiteLayout(), viewport, defaultLocale, isLocale(), Locale, localeMeta, locales (+14 more)

### Community 48 - "revalidate.ts"
Cohesion: 0.12
Nodes (24): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+16 more)

### Community 49 - "counter/layout.tsx"
Cohesion: 0.10
Nodes (21): CounterLayout(), metadata, viewport, dynamic, displayFa, displayLatin, fontVariables, serifFa (+13 more)

### Community 50 - "TableRoom.tsx"
Cohesion: 0.13
Nodes (26): blockTableAction(), createTableAction(), nameOf(), nameTaken(), renameTableAction(), TablesBoard, CopyGlyph(), dayOf() (+18 more)

### Community 51 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 52 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (22): token(), until(), wait(), ANALYTICS_EVENTS, QuestionShape, sign(), signGuestToken(), verifyGuestToken() (+14 more)

### Community 53 - "web/package.json"
Cohesion: 0.07
Nodes (25): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+17 more)

### Community 54 - "passes.ts"
Cohesion: 0.11
Nodes (24): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+16 more)

### Community 55 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 56 - "tags.ts"
Cohesion: 0.13
Nodes (27): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readTags() (+19 more)

### Community 57 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 58 - "RecordFlow.tsx"
Cohesion: 0.11
Nodes (19): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+11 more)

### Community 59 - "relativeUrl"
Cohesion: 0.12
Nodes (21): asMedia(), MediaLike, ORIGIN, relativeUrl(), Embed(), parseEmbed(), Provider, BlockNode (+13 more)

### Community 60 - "trayStore.ts"
Cohesion: 0.16
Nodes (22): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+14 more)

### Community 61 - "menu/[slug]/page.tsx"
Cohesion: 0.18
Nodes (21): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, everything(), globalChange(), lastChange(), newest() (+13 more)

### Community 62 - "tasks/actions.ts"
Cohesion: 0.15
Nodes (20): down(), up(), editNoteTextAction(), fresh(), NoteInput, noteText(), seenNotesAction(), setNoteActiveAction() (+12 more)

### Community 63 - "moveDay"
Cohesion: 0.11
Nodes (16): changeStartDay(), mode(), pick(), startCopy(), shiftOccurrences(), moveDay(), periodDays(), reason() (+8 more)

### Community 64 - "راهنمای کارکنان (Staff guide)"
Cohesion: 0.11
Nodes (26): پیگیری کارها، وضعیت گیرندگان و گزارش روز, کار فردی، رقابتی و یادداشت, ثبت‌های اخیر امتیاز کارهای همکار, گیرندگان ثابت بر اساس فرد، نقش و برچسب شیفت, اصلاح متن و بازیابی کار بایگانی‌شده, راهنمای کارها و یادداشت‌ها, نوبت روزانه تهران و امتیاز کار, Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off) (+18 more)

### Community 65 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 66 - "seed.ts"
Cohesion: 0.15
Nodes (18): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+10 more)

### Community 67 - "site.ts"
Cohesion: 0.13
Nodes (18): GET(), revalidate, GET(), revalidate, robots(), INDEXNOW_KEY, pending, pingIndexNow() (+10 more)

### Community 68 - "برنامه شیفت‌ها"
Cohesion: 0.09
Nodes (24): تکرار روزهای انتخابی در هفته‌های یکی‌درمیان, ثبت گروهی تاریخ‌های تیک‌خورده پس از بررسی دوباره هم‌زمانی, ویرایش هر نوبت تکراری مانند شیفت عادی, برگرداندن کل ثبت گروهی شیفت‌های تکراری, پیش‌نمایش روزهای قابل ثبت و دارای تداخل, الگوی روزانه یا هفتگی، روزهای هفته و تاریخ پایان تکرار, تکرار شیفت, برنامه شیفت به وقت تهران (+16 more)

### Community 69 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 70 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 71 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 72 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 73 - "notes.ts"
Cohesion: 0.20
Nodes (17): dynamic, MePage(), metadata, MeTaskScore(), photoOf(), completedThisMonth(), dayFor(), getStaffTaskScore() (+9 more)

### Community 74 - "ShopWindow.tsx"
Cohesion: 0.20
Nodes (16): Window, glide(), PageMap(), Part, sectionLabel(), Status, FIELDS, Picker() (+8 more)

### Community 75 - "Design language v2 doc"
Cohesion: 0.14
Nodes (17): packages/tokens (colour/type/space/motion tokens), Design language v2 doc, نمایش نتیجه رد عدم حضور در تقویم شخصی, کارت جزئیات کنار نوار شیفت, رسید با نمایش ساعت ورود و خروج کنار هم, کارت حضور با یک اقدام متناسب با آخرین ثبت, نمایشگر صندوق با کد و زمان باقی‌مانده, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand) (+9 more)

### Community 76 - "SectionGate"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 77 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 78 - "kit.tsx"
Cohesion: 0.24
Nodes (14): formatStaffShiftsSummary(), normalizeStaffShifts(), PersonFace(), ShiftGlyph(), STAFF_SHIFT_LABELS, StaffPersonShiftsField(), StaffShiftPerson, StaffTaskShifts() (+6 more)

### Community 79 - "SiteFooter.tsx"
Cohesion: 0.24
Nodes (13): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+5 more)

### Community 80 - "اعلام عدم حضور و حل تعارض"
Cohesion: 0.12
Nodes (18): فیلتر تداخل‌ها و باز کردن مستقیم شیفت هم‌زمان, اعلام عدم حضور برای یک یا چند روز کامل با تاریخ پایان فراگیر, اعلام عدم حضور برای بازه ساعتی, فقط درخواست‌های من برای مدیر, ویرایش یا حذف عدم حضور آینده خود, اعلام عدم حضور و حل تعارض, خلاصه تاریخ و دلیل و دکمه ثابت ثبت عدم حضور, فرم مستقل عدم حضور با حالت ساعتی و تمام‌روز (+10 more)

### Community 81 - "react"
Cohesion: 0.14
Nodes (9): metadata, NotFound(), ErrorWatch(), TrackNotFound(), firstAnswer, heard(), LIVE_EVENT, LiveRefresh() (+1 more)

### Community 82 - "Posts.ts"
Cohesion: 0.14
Nodes (14): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+6 more)

### Community 83 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 84 - "season.ts"
Cohesion: 0.19
Nodes (14): SeasonSheet, BoardCategory, BoardItem, BoardShelf, getBoard(), MONTH_THEMES, offSeason(), quarter() (+6 more)

### Community 85 - "Voices.ts"
Cohesion: 0.14
Nodes (14): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, PUBLIC_STATUSES, VOICE_STATUS (+6 more)

### Community 86 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 87 - "@playwright/test"
Cohesion: 0.14
Nodes (3): [path = '/', name = 'page'], adminApi(), @playwright/test

### Community 88 - "TaskComposer"
Cohesion: 0.18
Nodes (12): createNoteAction(), clampPoints(), notePointsOf(), parsePointsInput(), toggleAudienceRecipient(), TaskComposer(), clearAudience(), reset() (+4 more)

### Community 89 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 90 - "codes.ts"
Cohesion: 0.23
Nodes (11): deviceOf(), dynamic, POST(), Table, cachedStates(), keepStates(), attribute(), tableStates() (+3 more)

### Community 91 - "addMonths"
Cohesion: 0.20
Nodes (13): addMonths(), JALALI_MONTHS, jalaliMonthLength(), monthsRange(), move(), TaskDatePicker(), navigate(), lastYear (+5 more)

### Community 92 - "engine.spec.ts"
Cohesion: 0.16
Nodes (5): OWNED, BASE, KEEPER, ROOMS, @axe-core/playwright

### Community 93 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 94 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 95 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 97 - "shifts/access.ts"
Cohesion: 0.32
Nodes (11): canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule(), scheduleRead(), scheduleRequest(), shiftContext, updateAbsence() (+3 more)

### Community 98 - "WaysTable.tsx"
Cohesion: 0.25
Nodes (11): FirstAsk(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone(), Tile() (+3 more)

### Community 99 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 100 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 101 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 102 - "jalali.ts"
Cohesion: 0.38
Nodes (12): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+4 more)

### Community 103 - "tehranDayLine"
Cohesion: 0.23
Nodes (10): tehranDayLine(), clock(), HomeInstall(), INSIDE, InstallPrompt, InstallState, subs, subscribe() (+2 more)

### Community 104 - "proxy.ts"
Cohesion: 0.24
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 105 - "HourPicks.tsx"
Cohesion: 0.21
Nodes (7): HourGlyph(), HourPicks(), Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote()

### Community 106 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 107 - "helpers.ts"
Cohesion: 0.24
Nodes (3): pages, isOn(), settled()

### Community 108 - "کارکرد از نوبت‌های بسته و تأییدشده"
Cohesion: 0.15
Nodes (13): کارکرد از نوبت‌های بسته و تأییدشده, نیازمند بررسی برای نوبت منتظر تأیید یا خروج فراموش‌شده, کد شش‌رقمی حضور صندوق, ورود و خروج با کد صندوق و مکان معتبر, ساعت موظفی روزانه, ثبت ورود تازه بعد از خروج فراموش‌شده, در حال کار برای ورودهای جاری, برچسب در حال کار در گزارش روز و احتساب ساعت بعد از خروج و تأیید (+5 more)

### Community 109 - "next.config.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 110 - "DieCard.tsx"
Cohesion: 0.26
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 111 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 112 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 113 - "SeasonPicker.tsx"
Cohesion: 0.38
Nodes (10): jalaliDayMonth(), toJalali(), fa(), LENGTHS, SeasonDraft, SeasonPicker(), SeasonsView(), SeasonMini() (+2 more)

### Community 114 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 115 - "InstagramShelf.tsx"
Cohesion: 0.29
Nodes (9): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+1 more)

### Community 116 - "tasks/run.sh"
Cohesion: 0.20
Nodes (8): ABI_TASK_QA_CONTAINER, ABI_TASK_QA_DIR, ABI_TASK_QA_PASSWORD, NEXT_TELEMETRY_DISABLED, PAYLOAD_SECRET, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 117 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 118 - "card/shape.ts"
Cohesion: 0.33
Nodes (8): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord()

### Community 120 - "پنل پیشنهاد چیدمان"
Cohesion: 0.22
Nodes (9): پیشنهاد و کمبود نیروی روز باز, پیشنهاد چیدمان, پنل پیشنهاد چیدمان, فهرست شیفت‌های پیشنهادی, تاریخ روز باز در پیشنهاد چیدمان, فهرست بازه‌های کمبود نیرو, چیدمان و کمبودهای روز انتخاب‌شده, انتخاب عنوان کاری پوشش نیرو از فهرست کارکنان (+1 more)

### Community 121 - "home/data.ts"
Cohesion: 0.39
Nodes (7): daysBetween(), getShelf(), idOf(), Pick, Shelf, thumb(), seasonPhase

### Community 122 - "CupArt.tsx"
Cohesion: 0.32
Nodes (6): Bean(), Cube(), CupDiagram(), ING, TasteMeter(), INGREDIENTS

### Community 124 - "shifts/run.sh"
Cohesion: 0.25
Nodes (7): ABI_SHIFT_TEST_CONTAINER, DATABASE_URL, PAYLOAD_SECRET, POSTGRES_PASSWORD, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 125 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.25
Nodes (7): امنیت، به زبان ساده, برنامه شیفت‌ها, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

### Community 126 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 127 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 128 - "getSiteSettings"
Cohesion: 0.48
Nodes (5): GET(), revalidate, getInstagramAvatar(), getPriceRange, getSiteSettings

### Community 129 - "CalendarBarActions"
Cohesion: 0.38
Nodes (5): CalendarBarActions(), action(), dismiss(), outside(), Icon()

### Community 130 - "games.spec.ts"
Cohesion: 0.29
Nodes (4): send(), codes, phone(), tag

### Community 131 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 132 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 133 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 134 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 135 - "outbound.ts"
Cohesion: 0.40
Nodes (5): Init, kept, outboundFetch(), proxyAgent(), undici

### Community 136 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 139 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 140 - "LogoutKey.tsx"
Cohesion: 0.80
Nodes (4): ExitIcon(), Leave(), LogoutKey(), useDialog()

### Community 141 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 142 - "Task board and employee task interactions"
Cohesion: 0.40
Nodes (5): Task board and employee task interactions, Selectable task text and separate response control, Task board disclosures for recipient progress, advanced filters and ranking, Individual completion undo with focus returned to the completion key, Night composer sheet with persistent send key, keyboard choice groups, and the exact recipient preview

### Community 143 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 144 - "qrcode"
Cohesion: 0.40
Nodes (3): qrcode, bytes, require

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **102 isolated node(s):** `@colyseus/sdk`, `tsx`, `@types/node`, `typescript`, `vitest` (+97 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1261 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **45 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `toFaDigits`, `@payloadcms/db-postgres`, `AttendanceMonth.tsx`, `MenuDesk.tsx`, `Stats.tsx`, `engine/server.ts`, `shifts/actions.ts`, `getPayloadClient`, `TasksRoom.tsx`, `security.ts`, `Shell.tsx`, `keys.ts`, `src/constants.ts`, `Gramophone.tsx`, `Tapes.tsx`, `MenuExperience.tsx`, `MusicRoom.tsx`, `payload.config.ts`, `ItemSheet.tsx`, `faNum`, `members/server.ts`, `persian.ts`, `TodayBoard.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `TicketBooth.tsx`, `surveys/queries.ts`, `journal/[slug]/page.tsx`, `jsonld.tsx`, `ItemRow.tsx`, `ForYou.tsx`, `[locale]/menu/page.tsx`, `useToast`, `[locale]/page.tsx`, `[locale]/layout.tsx`, `revalidate.ts`, `counter/layout.tsx`, `TableRoom.tsx`, `web/package.json`, `passes.ts`, `PhoneCorner.tsx`, `RecordFlow.tsx`, `relativeUrl`, `menu/[slug]/page.tsx`, `tasks/actions.ts`, `site.ts`, `(payload)/layout.tsx`, `engine/page.tsx`, `notes.ts`, `ShopWindow.tsx`, `SectionGate`, `kit.tsx`, `SiteFooter.tsx`, `react`, `SailNav.tsx`, `WaysTable.tsx`, `proxy.ts`, `HourPicks.tsx`, `next.config.ts`, `DieCard.tsx`, `InstagramShelf.tsx`?**
  _High betweenness centrality (0.178) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@colyseus/sdk`, `tsx`, `@types/node` to the rest of the system?**
  _102 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `toFaDigits` be split into smaller, more focused modules?**
  _Cohesion score 0.05867768595041322 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `toFaDigits`, `getSiteSettings`, `AttendanceMonth.tsx`, `MenuDesk.tsx`, `Stats.tsx`, `next`, `SheetSwipe.tsx`, `Booth.tsx`, `engine/server.ts`, `SeasonLayer.tsx`, `getPayloadClient`, `TasksRoom.tsx`, `LogoutKey.tsx`, `Shell.tsx`, `keys.ts`, `menu/queries.ts`, `src/constants.ts`, `Gramophone.tsx`, `Tapes.tsx`, `MenuExperience.tsx`, `games.ts`, `MusicRoom.tsx`, `ItemSheet.tsx`, `faNum`, `SignboardRoom.tsx`, `PricesRoom.tsx`, `persian.ts`, `TodayBoard.tsx`, `WritingDesk.tsx`, `PageLoading`, `MyCard.tsx`, `TicketBooth.tsx`, `journal/[slug]/page.tsx`, `ItemRow.tsx`, `ForYou.tsx`, `useToast`, `[locale]/page.tsx`, `[locale]/layout.tsx`, `counter/layout.tsx`, `TableRoom.tsx`, `web/package.json`, `PhoneCorner.tsx`, `RecordFlow.tsx`, `relativeUrl`, `trayStore.ts`, `menu/[slug]/page.tsx`, `tasks/actions.ts`, `(payload)/layout.tsx`, `engine/page.tsx`, `ShopWindow.tsx`, `kit.tsx`, `SiteFooter.tsx`, `SailNav.tsx`, `addMonths`, `WaysTable.tsx`, `tehranDayLine`, `HourPicks.tsx`, `DieCard.tsx`, `Insights.tsx`?**
  _High betweenness centrality (0.157) - this node is a cross-community bridge._
- **Should `@payloadcms/db-postgres` be split into smaller, more focused modules?**
  _Cohesion score 0.07183908045977011 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._