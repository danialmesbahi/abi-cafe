# Graph Report - Abi Cafe - Shifts  (2026-12-05)

## Corpus Check
- 603 files · ~357,418 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 93 file(s) not represented in the graph (top: .css 80, (none) 9, .example 2)

## Summary
- 3821 nodes · 11295 edges · 154 communities (140 shown, 14 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 136 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6e7907f7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Stats.tsx
- Gramophone.tsx
- Booth.tsx
- preview-main.mjs
- MusicRoom.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- attendanceActions.ts
- security.ts
- dependencies
- games.ts
- TicketBooth.tsx
- home/data.ts
- TableRoom.tsx
- payload
- compilerOptions
- PageLoading
- WritingDesk.tsx
- FlavorMap.tsx
- TodayBoard.tsx
- [locale]/page.tsx
- WaysTable.tsx
- shifts/actions.ts
- games/package.json
- PricesRoom.tsx
- apps_web_src_payload_types
- toFaDigits
- ItemSheet.tsx
- MenuExperience.tsx
- ItemRow.tsx
- Dooz.ts
- apps_web_src_modules_counter_components_counter_module
- CLAUDE.md (project instructions for Claude)
- scripts
- MenuDesk.tsx
- Shell.tsx
- instagramFeed.ts
- counter/layout.tsx
- counter/page.tsx
- payload.config.ts
- contracts/src/index.ts
- trayStore.ts
- holds
- src/constants.ts
- config.ts
- views.tsx
- Voices.ts
- proxy.ts
- menu/actions.ts
- next
- Surveys.ts
- contracts/package.json
- compilerOptions
- ShiftRoom.tsx
- menu/queries.ts
- site.ts
- session.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- reports/data.ts
- tehran.ts
- web/package.json
- state.ts
- menu/route.ts
- persian.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- browser.sh
- @playwright/test
- time.ts
- RecordFlow.tsx
- surveys/data.ts
- surveys/queries.ts
- counter-music.spec.ts
- کار تیمی (Team workflow guide)
- qr.ts
- update.sh
- faNum
- طرح پروفایل مهمان‌ها («کارت آبی»)
- Insights.tsx
- Dooz
- menu/[slug]/page.tsx
- next.config.ts
- Tapes.tsx
- KeyBoard.tsx
- seo-round2.test.ts
- SailNav.tsx
- (payload)/layout.tsx
- run.sh
- setup-password.sh
- tokens/package.json
- SiteFooter.tsx
- Hall
- backup.sh
- SectionGate
- ping/route.ts
- codes.ts
- instagram.ts
- inkCenter.ts
- passes.ts
- read.mjs
- EngineRoom.tsx
- engine.test.ts
- MyCard.tsx
- pwa.ts
- SeasonFeature.tsx
- voice.spec.ts
- devDependencies
- سرور آنلاین سایت (در حال ساخت)
- SurveyResults.tsx
- useInstall.ts
- dependencies
- Morning daily job (archive board, expire sold-out, roll up stats)
- SignboardRoom.tsx
- phone.cjs
- install.sh
- llms.ts
- members/collections.ts
- engine/page.tsx
- Architecture doc
- devDependencies
- Hall.ts
- keys.ts
- fonts.ts
- دفتر شیفت و حضور کافه
- ipad.cjs
- @payloadcms/db-postgres
- seed.ts
- ref_path
- content/blocks.ts
- season.spec.ts
- install-git-hooks.sh
- track
- tokens/src/index.ts
- cdn-mode.sh
- engine-setup.sh
- InstagramShelf.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- اتاق‌ها (staff rooms, one per door)
- demo-meals.ts
- LogoutKey.tsx
- [locale]/layout.tsx
- demo-voices.ts
- scripts
- shot.mjs
- SheetSwipe.tsx
- tehranDate
- serverErrors.ts
- scripts
- persianText.ts
- games.spec.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 179 edges
2. `toFaDigits()` - 152 edges
3. `next` - 142 edges
4. `react` - 120 edges
5. `actor()` - 91 edges
6. `faNum()` - 74 edges
7. `say()` - 69 edges
8. `payload` - 56 edges
9. `@payloadcms/db-postgres` - 52 edges
10. `holds()` - 49 edges

## Surprising Connections (you probably didn't know these)
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Room actions re-check keys server-side and write via Local API with overrideAccess:false`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → docs/architecture.md

## Import Cycles
- None detected.

## Communities (154 total, 14 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.08
Nodes (46): formatDuration(), Toast, useDialog(), RATES, useAudio(), VoiceAudio, Back(), Bars() (+38 more)

### Community 3 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.06
Nodes (63): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+55 more)

### Community 5 - "members/server.ts"
Cohesion: 0.06
Nodes (56): DELETE(), dynamic, GET(), dynamic, MISSES, dynamic, MePage(), metadata (+48 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.13
Nodes (47): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, getStoryBody() (+39 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.08
Nodes (38): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+30 more)

### Community 8 - "attendanceActions.ts"
Cohesion: 0.09
Nodes (46): down(), up(), readAttendanceQueueAction(), cashierCode(), verifyCashierCode(), AttendanceResult, ClockInput, Decision (+38 more)

### Community 9 - "security.ts"
Cohesion: 0.11
Nodes (45): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+37 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.07
Nodes (42): Invite, GamePasses, centre(), DoozState, DoozTable(), Player, Tag(), claim() (+34 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 13 - "home/data.ts"
Cohesion: 0.06
Nodes (62): BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d(), isLeapJalali() (+54 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.13
Nodes (27): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), TablesBoard, CopyGlyph() (+19 more)

### Community 15 - "payload"
Cohesion: 0.13
Nodes (24): href(), guardFields(), JOURNAL_LISTS, revalidateSite(), warmPage(), audit, allow(), allowField() (+16 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.08
Nodes (42): dynamic, JournalRoom(), metadata, dynamic, metadata, MusicPage(), Block, blockNode() (+34 more)

### Community 19 - "FlavorMap.tsx"
Cohesion: 0.08
Nodes (27): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, Answer (+19 more)

### Community 20 - "TodayBoard.tsx"
Cohesion: 0.13
Nodes (19): SignView(), setAnnouncementAction(), Board, AnnounceSheet(), Entry, Group, IDEAS, initial() (+11 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.10
Nodes (25): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, HarborHero(), HERO_ART, HomeFlow(), Slotted (+17 more)

### Community 22 - "WaysTable.tsx"
Cohesion: 0.15
Nodes (20): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+12 more)

### Community 23 - "shifts/actions.ts"
Cohesion: 0.09
Nodes (56): down(), up(), acceptCoverageAction(), change(), coverageNeedAction(), deleteAbsenceAction(), deleteShiftAction(), saveAbsenceAction() (+48 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (38): roomScrollTo(), pickMeal(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant (+30 more)

### Community 26 - "apps_web_src_payload_types"
Cohesion: 0.12
Nodes (31): AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+23 more)

### Community 27 - "toFaDigits"
Cohesion: 0.13
Nodes (39): toFaDigits(), Sheet(), readAttendanceMonthAction(), readClockAction(), readDutyPlansAction(), respond(), reviewAttendanceAction(), saveAttendanceFenceAction() (+31 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (31): useDragRail(), DISC_ART, ITEM_ART, TAG_LABEL, ArrowIcon(), CheckIcon(), CupTile(), DownIcon() (+23 more)

### Community 29 - "MenuExperience.tsx"
Cohesion: 0.09
Nodes (33): HourGlyph(), HourPicks(), DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MenuExperience() (+25 more)

### Community 30 - "ItemRow.tsx"
Cohesion: 0.17
Nodes (26): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+18 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "apps_web_src_modules_counter_components_counter_module"
Cohesion: 0.16
Nodes (16): dynamic, LoginPage(), metadata, safeNext(), Eye(), JsFlag(), LockIcon(), NewLockIcon() (+8 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (10): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+2 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (45): faMoney(), Filters, GAPS, Has(), HasIcon, ING, INK_HEX, ItemPanel() (+37 more)

### Community 36 - "Shell.tsx"
Cohesion: 0.10
Nodes (37): dynamic, MePage(), metadata, badgesAction(), BadgeContext, Badges, FrameGate(), useBadges() (+29 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "counter/layout.tsx"
Cohesion: 0.19
Nodes (11): CounterLayout(), metadata, viewport, swUrl(), AppFeel(), isWords(), KeyMagnet(), busy() (+3 more)

### Community 39 - "counter/page.tsx"
Cohesion: 0.13
Nodes (19): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+11 more)

### Community 40 - "payload.config.ts"
Cohesion: 0.09
Nodes (22): AnalyticsEvents, Posts, Authors, group, JournalCategories, Tags, MEDIA_KEYS, AuditLog (+14 more)

### Community 41 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (24): token(), until(), wait(), ANALYTICS_EVENTS, QuestionShape, sign(), signGuestToken(), verifyGuestToken() (+16 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.17
Nodes (19): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+11 more)

### Community 43 - "holds"
Cohesion: 0.16
Nodes (17): canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule(), scheduleRead(), scheduleRequest(), shiftContext, updateAbsence() (+9 more)

### Community 44 - "src/constants.ts"
Cohesion: 0.10
Nodes (36): FirstAsk(), Answers, Question(), Stage, ASKABLE, handOffFirstAnswer(), SavedSurvey, surveyDoneKey() (+28 more)

### Community 45 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 46 - "views.tsx"
Cohesion: 0.10
Nodes (25): Desk, DeskCategory, DeskItem, Dropdown(), HOURS, Option, QUARTERS, TimePick() (+17 more)

### Community 47 - "Voices.ts"
Cohesion: 0.14
Nodes (14): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, PUBLIC_STATUSES, VOICE_STATUS (+6 more)

### Community 48 - "proxy.ts"
Cohesion: 0.23
Nodes (12): sectionOfPath(), guestModeNow(), modesNow(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders() (+4 more)

### Community 49 - "menu/actions.ts"
Cohesion: 0.08
Nodes (37): CategoryDraft, CategoryDraftInput, deleteShelfAction(), first(), Flags, ItemDraft, ItemDraftInput, money (+29 more)

### Community 50 - "next"
Cohesion: 0.07
Nodes (54): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+46 more)

### Community 51 - "Surveys.ts"
Cohesion: 0.23
Nodes (8): formatSlug(), slugField(), slugify(), common, options, questionBlocks, surveyResultsAccess, Surveys

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "ShiftRoom.tsx"
Cohesion: 0.07
Nodes (70): addMonths(), jalaliMonthLength(), tehranDayLine(), createTeamShiftsAction(), undoTeamShiftsAction(), href(), CalendarColumn(), hourText() (+62 more)

### Community 55 - "menu/queries.ts"
Cohesion: 0.10
Nodes (25): NEW, ChoiceGroupVM, Menu, DietTag, Emblem, EMBLEMS, HOUR_RE, Ingredient (+17 more)

### Community 56 - "site.ts"
Cohesion: 0.17
Nodes (14): robots(), metadata, revalidate, INDEXNOW_KEY, pending, pingIndexNow(), send(), cafeJsonLd() (+6 more)

### Community 57 - "session.ts"
Cohesion: 0.15
Nodes (28): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+20 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "reports/data.ts"
Cohesion: 0.12
Nodes (22): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+14 more)

### Community 60 - "tehran.ts"
Cohesion: 0.12
Nodes (12): tehranDate(), Drizzle, getTables(), qrSvg(), Row, tableUrl(), requireShiftTestDatabase(), address (+4 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "state.ts"
Cohesion: 0.15
Nodes (18): manifest(), forcedOff(), closed, EngineLog, EngineRoom, COUNTER_MODES, CounterMode, DEFAULT_MODES (+10 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.15
Nodes (18): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+10 more)

### Community 64 - "persian.ts"
Cohesion: 0.08
Nodes (31): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), searchKey(), toLatinDigits() (+23 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 67 - "@playwright/test"
Cohesion: 0.10
Nodes (10): pages, OWNED, adminApi(), BASE, isOn(), KEEPER, settled(), ROOMS (+2 more)

### Community 68 - "time.ts"
Cohesion: 0.14
Nodes (24): dynamic, metadata, ShiftPage(), monthsRange(), KeyGlyph(), readCashierCodeAction(), AttendanceDesk(), Params (+16 more)

### Community 69 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (28): metadata, RecordPage(), uploadWithProgress(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+20 more)

### Community 70 - "surveys/data.ts"
Cohesion: 0.17
Nodes (18): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+10 more)

### Community 71 - "surveys/queries.ts"
Cohesion: 0.19
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), Final() (+5 more)

### Community 73 - "کار تیمی (Team workflow guide)"
Cohesion: 0.22
Nodes (8): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), کار تیمی (Team workflow guide), graphify setup (uv tool install graphifyy, graphify hook install merge driver), Shared hot-spot files (coordinate before editing), allowedDevOrigins for phone testing on LAN

### Community 74 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "faNum"
Cohesion: 0.08
Nodes (43): faNum(), deleteSurveyAction(), saveSurveyAction(), setSurveyStatusAction(), SurveyWords, toBlocks(), TYPES, Arrow() (+35 more)

### Community 77 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.06
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "menu/[slug]/page.tsx"
Cohesion: 0.20
Nodes (18): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, everything(), globalChange(), lastChange(), newest() (+10 more)

### Community 81 - "next.config.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "Tapes.tsx"
Cohesion: 0.07
Nodes (59): formatDayMonth(), Browse(), Finding, RowFace(), START, BODY, cord(), CORD_DOWN (+51 more)

### Community 83 - "KeyBoard.tsx"
Cohesion: 0.20
Nodes (19): dynamic, KeysPage(), metadata, KeyChip(), Face(), KeyBoard(), label(), NewPersonSheet() (+11 more)

### Community 84 - "seo-round2.test.ts"
Cohesion: 0.11
Nodes (29): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+21 more)

### Community 85 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "run.sh"
Cohesion: 0.25
Nodes (7): ABI_SHIFT_TEST_CONTAINER, DATABASE_URL, PAYLOAD_SECRET, POSTGRES_PASSWORD, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SiteFooter.tsx"
Cohesion: 0.25
Nodes (13): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+5 more)

### Community 91 - "Hall"
Cohesion: 0.23
Nodes (4): clear(), Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "codes.ts"
Cohesion: 0.20
Nodes (12): Table, cachedStates(), forgetTableCodes(), keepStates(), tableStates(), CafeTables, CODE_RE, STATE_LABEL (+4 more)

### Community 96 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 97 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 98 - "passes.ts"
Cohesion: 0.11
Nodes (26): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+18 more)

### Community 99 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 100 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (22): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+14 more)

### Community 101 - "engine.test.ts"
Cohesion: 0.15
Nodes (26): getStaff, bootEngine(), storedModes(), withCeiling(), device(), engineConfigured(), ensureEngine(), guestMode() (+18 more)

### Community 102 - "MyCard.tsx"
Cohesion: 0.10
Nodes (21): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, Profile() (+13 more)

### Community 103 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 104 - "SeasonFeature.tsx"
Cohesion: 0.25
Nodes (13): Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two() (+5 more)

### Community 105 - "voice.spec.ts"
Cohesion: 0.40
Nodes (4): call(), created, photoFile, speak()

### Community 107 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 110 - "useInstall.ts"
Cohesion: 0.29
Nodes (8): InstallApp(), LABEL, InstallPrompt, InstallState, subs, subscribe(), tell(), useInstall()

### Community 111 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 112 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+29 more)

### Community 114 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 116 - "llms.ts"
Cohesion: 0.18
Nodes (13): GET(), revalidate, GET(), revalidate, NOT_TO_CONFUSE, TYPED_NAMES, hoursLine(), llmsText() (+5 more)

### Community 117 - "members/collections.ts"
Cohesion: 0.22
Nodes (8): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, PHOTO_MIME_TYPES

### Community 118 - "engine/page.tsx"
Cohesion: 0.15
Nodes (17): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+9 more)

### Community 119 - "Architecture doc"
Cohesion: 0.13
Nodes (13): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+5 more)

### Community 120 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 121 - "Hall.ts"
Cohesion: 0.29
Nodes (6): Guest, GuestT, HALL_CHANNEL, HallState, GAMES, @colyseus/schema

### Community 122 - "keys.ts"
Cohesion: 0.11
Nodes (28): SECURE_COOKIES, isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+20 more)

### Community 123 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 124 - "دفتر شیفت و حضور کافه"
Cohesion: 0.40
Nodes (4): آزمون محلی, برنامه کار, ثبت حضور و کارکرد, دفتر شیفت و حضور کافه

### Community 125 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 126 - "@payloadcms/db-postgres"
Cohesion: 0.03
Nodes (6): FIX, key(), Layers, up(), migrations, @payloadcms/db-postgres

### Community 127 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), run() (+5 more)

### Community 128 - "ref_path"
Cohesion: 0.10
Nodes (13): main(), up(), DRAWN, SYRUP, importRealMenu(), Row, ShelfDoc, brand (+5 more)

### Community 129 - "content/blocks.ts"
Cohesion: 0.29
Nodes (6): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock

### Community 130 - "season.spec.ts"
Cohesion: 0.29
Nodes (6): MONTH_THEMES, MORE, now, OFF, setSeason(), thisMonth

### Community 132 - "track"
Cohesion: 0.21
Nodes (13): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+5 more)

### Community 133 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 137 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 138 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 139 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.13
Nodes (13): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room) (+5 more)

### Community 142 - "LogoutKey.tsx"
Cohesion: 1.00
Nodes (3): ExitIcon(), Leave(), LogoutKey()

### Community 145 - "[locale]/layout.tsx"
Cohesion: 0.18
Nodes (12): generateMetadata(), SiteLayout(), viewport, isLocale(), websiteJsonLd(), OG_IMAGE, KEPT, WebVitals() (+4 more)

### Community 147 - "demo-voices.ts"
Cohesion: 0.17
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+4 more)

### Community 148 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 150 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 153 - "tehranDate"
Cohesion: 0.11
Nodes (22): Body(), ForYou(), mark(), mark(), markNoteAction(), seenNotesAction(), Kind, NoteIcon() (+14 more)

### Community 166 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 170 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 186 - "games.spec.ts"
Cohesion: 0.33
Nodes (3): codes, phone(), tag

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.25
Nodes (7): امنیت، به زبان ساده, برنامه شیفت‌ها, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **52 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+47 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1158 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Stats.tsx`, `Gramophone.tsx`, `track`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `MusicRoom.tsx`, `security.ts`, `attendanceActions.ts`, `InstagramShelf.tsx`, `TicketBooth.tsx`, `home/data.ts`, `TableRoom.tsx`, `payload`, `[locale]/layout.tsx`, `WritingDesk.tsx`, `FlavorMap.tsx`, `[locale]/page.tsx`, `WaysTable.tsx`, `shifts/actions.ts`, `apps_web_src_payload_types`, `toFaDigits`, `ItemSheet.tsx`, `MenuExperience.tsx`, `ItemRow.tsx`, `apps_web_src_modules_counter_components_counter_module`, `MenuDesk.tsx`, `Shell.tsx`, `serverErrors.ts`, `counter/layout.tsx`, `counter/page.tsx`, `src/constants.ts`, `config.ts`, `views.tsx`, `proxy.ts`, `menu/actions.ts`, `ShiftRoom.tsx`, `site.ts`, `session.ts`, `web/package.json`, `state.ts`, `time.ts`, `RecordFlow.tsx`, `surveys/queries.ts`, `faNum`, `menu/[slug]/page.tsx`, `next.config.ts`, `Tapes.tsx`, `KeyBoard.tsx`, `seo-round2.test.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `SectionGate`, `passes.ts`, `EngineRoom.tsx`, `engine.test.ts`, `MyCard.tsx`, `SeasonFeature.tsx`, `engine/page.tsx`, `fonts.ts`?**
  _High betweenness centrality (0.214) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _52 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `react` connect `trayStore.ts` to `Stats.tsx`, `Gramophone.tsx`, `Booth.tsx`, `track`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `games.ts`, `TicketBooth.tsx`, `home/data.ts`, `LogoutKey.tsx`, `TableRoom.tsx`, `[locale]/layout.tsx`, `WritingDesk.tsx`, `FlavorMap.tsx`, `TodayBoard.tsx`, `[locale]/page.tsx`, `WaysTable.tsx`, `SheetSwipe.tsx`, `PageLoading`, `tehranDate`, `PricesRoom.tsx`, `toFaDigits`, `ItemSheet.tsx`, `MenuExperience.tsx`, `ItemRow.tsx`, `apps_web_src_modules_counter_components_counter_module`, `MenuDesk.tsx`, `Shell.tsx`, `counter/layout.tsx`, `src/constants.ts`, `config.ts`, `views.tsx`, `menu/actions.ts`, `next`, `ShiftRoom.tsx`, `menu/queries.ts`, `session.ts`, `web/package.json`, `time.ts`, `RecordFlow.tsx`, `faNum`, `Insights.tsx`, `menu/[slug]/page.tsx`, `Tapes.tsx`, `KeyBoard.tsx`, `seo-round2.test.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `EngineRoom.tsx`, `MyCard.tsx`, `SeasonFeature.tsx`, `SurveyResults.tsx`, `useInstall.ts`, `SignboardRoom.tsx`, `llms.ts`, `engine/page.tsx`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Should `Booth.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07720782654680064 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._