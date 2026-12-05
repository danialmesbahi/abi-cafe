# Graph Report - Abi Cafe - Shifts  (2026-12-05)

## Corpus Check
- 605 files · ~357,678 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 93 file(s) not represented in the graph (top: .css 80, (none) 9, .example 2)

## Summary
- 3826 nodes · 11311 edges · 150 communities (136 shown, 14 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 136 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3812e3d4`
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
- store.ts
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
- persian.ts
- Rail.tsx
- instagramFeed.ts
- counter/layout.tsx
- counter/page.tsx
- payload.config.ts
- ref_vitest
- trayStore.ts
- holds
- VoiceRecorder.tsx
- config.ts
- MenuDesk.tsx
- Voices.ts
- proxy.ts
- MenuDesk
- next
- Posts.ts
- contracts/package.json
- compilerOptions
- ShiftRoom.tsx
- menu/queries.ts
- site.ts
- session.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- reports/data.ts
- room.spec.ts
- web/package.json
- boot.ts
- menu/route.ts
- matchScore
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- browser.sh
- @playwright/test
- tehranDate
- RecordFlow.tsx
- surveys/data.ts
- surveys/queries.ts
- ShopWindow.tsx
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
- contracts/src/index.ts
- seo-round2.test.ts
- SailNav.tsx
- (payload)/layout.tsx
- run.sh
- setup-password.sh
- tokens/package.json
- SiteFooter.tsx
- PhoneCorner.tsx
- backup.sh
- SectionGate
- ping/route.ts
- SurveyDesk.tsx
- Booth
- inkCenter.ts
- passes.ts
- read.mjs
- EngineRoom.tsx
- engine/server.ts
- MyCard.tsx
- pwa.ts
- [locale]/games/page.tsx
- HourPicks.tsx
- devDependencies
- سرور آنلاین سایت (در حال ساخت)
- SurveyResults.tsx
- useInstall.ts
- dependencies
- Morning daily job (archive board, expire sold-out, roll up stats)
- SignboardRoom.tsx
- phone.cjs
- install.sh
- engine.test.ts
- import-music.ts
- engine/page.tsx
- Architecture doc
- devDependencies
- prices/data.ts
- Users.ts
- fonts.ts
- دفتر شیفت و حضور کافه
- 20261031_015100_v26_cup_layers.ts
- @payloadcms/db-postgres
- seed.ts
- ref_path
- HeldPage.tsx
- browser-seed.ts
- install-git-hooks.sh
- src/constants.ts
- tokens/src/index.ts
- cdn-mode.sh
- engine-setup.sh
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- keys.ts
- LiveRefresh.tsx
- demo-voices.ts
- scripts
- shot.mjs
- SheetSwipe.tsx
- tehranDate
- serverErrors.ts
- scripts
- persianText.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 179 edges
2. `toFaDigits()` - 152 edges
3. `next` - 142 edges
4. `react` - 121 edges
5. `actor()` - 91 edges
6. `faNum()` - 74 edges
7. `say()` - 69 edges
8. `payload` - 56 edges
9. `@payloadcms/db-postgres` - 52 edges
10. `ShiftRoom()` - 49 edges

## Surprising Connections (you probably didn't know these)
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md

## Import Cycles
- None detected.

## Communities (150 total, 14 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.08
Nodes (47): formatDuration(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, Tab (+39 more)

### Community 3 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.06
Nodes (58): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+50 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (36): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+28 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (63): getPayloadClient, deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction(), first() (+55 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (37): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+29 more)

### Community 8 - "attendanceActions.ts"
Cohesion: 0.07
Nodes (63): down(), up(), readAttendanceMonthAction(), readAttendanceQueueAction(), readCashierCodeAction(), readClockAction(), readDutyPlansAction(), respond() (+55 more)

### Community 9 - "security.ts"
Cohesion: 0.11
Nodes (45): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), DELETE() (+37 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (42): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+34 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 13 - "home/data.ts"
Cohesion: 0.08
Nodes (53): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+45 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.08
Nodes (42): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), Drizzle, getTables() (+34 more)

### Community 15 - "payload"
Cohesion: 0.10
Nodes (26): Item, MEALS, guardFields(), allow(), allowField(), holdsWorking(), isStaff(), nobody() (+18 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (39): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+31 more)

### Community 19 - "store.ts"
Cohesion: 0.12
Nodes (30): memberAvailability(), ShiftMembers(), Rejection, SHIFT_REASON_MAX, SHIFT_SEGMENTS_MAX, ShiftPeriod, Span, Assignment (+22 more)

### Community 20 - "TodayBoard.tsx"
Cohesion: 0.15
Nodes (18): Sheet(), AnnounceSheet(), Entry, Group, IDEAS, initial(), Mark(), NoteSheet() (+10 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (20): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, HarborHero(), HERO_ART, HomeFlow(), SpotlightWall() (+12 more)

### Community 22 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 23 - "shifts/actions.ts"
Cohesion: 0.14
Nodes (33): down(), up(), acceptCoverageAction(), change(), coverageNeedAction(), createTeamShiftsAction(), deleteAbsenceAction(), deleteShiftAction() (+25 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.12
Nodes (30): isMissing(), parseThousands(), Prices, roundTo(), showThousands(), Bulk, dayOf(), Extras (+22 more)

### Community 26 - "apps_web_src_payload_types"
Cohesion: 0.11
Nodes (33): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+25 more)

### Community 27 - "toFaDigits"
Cohesion: 0.14
Nodes (32): toFaDigits(), Dropdown(), AttendanceClock(), submit(), tick(), AttendanceEntry(), AttendanceForms(), locateCafe() (+24 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.08
Nodes (36): Steam(), useDragRail(), DISC_ART, ITEM_ART, TAG_LABEL, ArrowIcon(), CheckIcon(), CupTile() (+28 more)

### Community 29 - "MenuExperience.tsx"
Cohesion: 0.07
Nodes (52): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+44 more)

### Community 30 - "ItemRow.tsx"
Cohesion: 0.12
Nodes (35): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+27 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.18
Nodes (12): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+4 more)

### Community 32 - "apps_web_src_modules_counter_components_counter_module"
Cohesion: 0.11
Nodes (24): dynamic, MePage(), metadata, Eye(), JsFlag(), ExitIcon(), Leave(), LogoutKey() (+16 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.14
Nodes (14): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), Journal reading page (reading bar, share box, read next) (+6 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "persian.ts"
Cohesion: 0.14
Nodes (11): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, Bean(), Cube(), CupDiagram() (+3 more)

### Community 36 - "Rail.tsx"
Cohesion: 0.14
Nodes (23): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+15 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.07
Nodes (47): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), Album() (+39 more)

### Community 38 - "counter/layout.tsx"
Cohesion: 0.14
Nodes (20): CounterLayout(), metadata, viewport, generateMetadata(), SiteLayout(), viewport, isLocale(), websiteJsonLd() (+12 more)

### Community 39 - "counter/page.tsx"
Cohesion: 0.12
Nodes (20): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+12 more)

### Community 40 - "payload.config.ts"
Cohesion: 0.07
Nodes (29): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+21 more)

### Community 41 - "ref_vitest"
Cohesion: 0.09
Nodes (18): clear(), Guest, GuestT, Hall, HallState, token(), until(), wait() (+10 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.13
Nodes (25): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, closeIcon (+17 more)

### Community 43 - "holds"
Cohesion: 0.16
Nodes (19): holds(), canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule(), scheduleRead(), scheduleRequest(), shiftContext (+11 more)

### Community 44 - "VoiceRecorder.tsx"
Cohesion: 0.22
Nodes (16): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+8 more)

### Community 45 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (57): faMoney(), Toast, Desk, DeskCategory, DeskItem, DeskShelf, HOURS, Option (+49 more)

### Community 47 - "Voices.ts"
Cohesion: 0.12
Nodes (16): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+8 more)

### Community 48 - "proxy.ts"
Cohesion: 0.26
Nodes (11): sectionOfPath(), guestModeNow(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL (+3 more)

### Community 49 - "MenuDesk"
Cohesion: 0.12
Nodes (15): blank(), hourFa(), mealHours(), MenuDesk(), categoryShown(), flag(), moveCat(), moveItem() (+7 more)

### Community 50 - "next"
Cohesion: 0.08
Nodes (56): dynamic, GamesRoom(), metadata, dynamic, JournalRoom(), metadata, dynamic, MenuRoom() (+48 more)

### Community 51 - "Posts.ts"
Cohesion: 0.10
Nodes (21): formatSlug(), slugField(), normalizeFa(), readingMinutes(), toLatinDigits(), slugify(), articleBlocks, EmbedBlock (+13 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "ShiftRoom.tsx"
Cohesion: 0.08
Nodes (61): CalendarColumn(), hourText(), Props, calendarDay(), add(), CalendarEntry, calendarGroups(), DayBook() (+53 more)

### Community 55 - "menu/queries.ts"
Cohesion: 0.08
Nodes (31): NEW, SkinPicker(), ChoiceGroupVM, SeasonPick, EMBLEMS, HOUR_RE, Ingredient, Ink (+23 more)

### Community 56 - "site.ts"
Cohesion: 0.12
Nodes (19): robots(), AboutPage(), revalidate, metadata, revalidate, INDEXNOW_KEY, pending, pingIndexNow() (+11 more)

### Community 57 - "session.ts"
Cohesion: 0.10
Nodes (45): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction() (+37 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.13
Nodes (23): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), SiteSettings hoursExceptions (closures, special hours) (+15 more)

### Community 59 - "reports/data.ts"
Cohesion: 0.12
Nodes (23): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+15 more)

### Community 60 - "room.spec.ts"
Cohesion: 0.28
Nodes (4): assign(), copy(), moreTools(), setTime()

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "boot.ts"
Cohesion: 0.36
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), ensureEngine(), loadEngine(), setSnapshot() (+1 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.12
Nodes (23): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+15 more)

### Community 64 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 67 - "@playwright/test"
Cohesion: 0.08
Nodes (13): pages, stamp, codes, tag, adminApi(), BASE, isOn(), KEEPER (+5 more)

### Community 68 - "tehranDate"
Cohesion: 0.21
Nodes (12): dynamic, metadata, ShiftPage(), tehranDate(), getShiftBoard(), requireShiftRoom(), DEFAULT_MODES, counterModeNow() (+4 more)

### Community 69 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (27): metadata, RecordPage(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+19 more)

### Community 70 - "surveys/data.ts"
Cohesion: 0.19
Nodes (17): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+9 more)

### Community 71 - "surveys/queries.ts"
Cohesion: 0.18
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 72 - "ShopWindow.tsx"
Cohesion: 0.14
Nodes (25): dynamic, HomeRoom(), metadata, saveWindowAction(), getShelf(), idOf(), Pick, Shelf (+17 more)

### Community 73 - "کار تیمی (Team workflow guide)"
Cohesion: 0.16
Nodes (11): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod), کار تیمی (Team workflow guide) (+3 more)

### Community 74 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "faNum"
Cohesion: 0.14
Nodes (25): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+17 more)

### Community 77 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.07
Nodes (23): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, member-sessions (abi_member cookie, 180 days) (+15 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "menu/[slug]/page.tsx"
Cohesion: 0.11
Nodes (31): GET(), revalidate, GET(), revalidate, generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate (+23 more)

### Community 81 - "next.config.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "Tapes.tsx"
Cohesion: 0.09
Nodes (43): formatDayMonth(), STATUSES, Browse(), Finding, RowFace(), START, PhotoView(), seekVoice (+35 more)

### Community 83 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (19): deviceOf(), dynamic, POST(), attribute(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput (+11 more)

### Community 84 - "seo-round2.test.ts"
Cohesion: 0.11
Nodes (23): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+15 more)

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
Cohesion: 0.24
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 91 - "PhoneCorner.tsx"
Cohesion: 0.15
Nodes (18): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+10 more)

### Community 93 - "SectionGate"
Cohesion: 0.18
Nodes (11): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+3 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (13): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+5 more)

### Community 96 - "Booth"
Cohesion: 0.20
Nodes (12): decideVoiceAction(), voiceDetailsAction(), voicePhotoShownAction(), voiceWordsAction(), Booth(), decide(), moveOn(), saveDetails() (+4 more)

### Community 97 - "inkCenter.ts"
Cohesion: 0.23
Nodes (12): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+4 more)

### Community 98 - "passes.ts"
Cohesion: 0.16
Nodes (19): dynamic, POST(), dynamic, GET(), cleanFa(), SECURE_COOKIES, avatarOf(), Claim (+11 more)

### Community 99 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 100 - "EngineRoom.tsx"
Cohesion: 0.13
Nodes (22): manifest(), setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf() (+14 more)

### Community 101 - "engine/server.ts"
Cohesion: 0.16
Nodes (26): logoutAction(), cookieName(), currentSessionId(), getStaff, lockAction(), SwitchResult, Modes, Section (+18 more)

### Community 102 - "MyCard.tsx"
Cohesion: 0.07
Nodes (35): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+27 more)

### Community 103 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 104 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 105 - "HourPicks.tsx"
Cohesion: 0.21
Nodes (6): HourGlyph(), HourPicks(), Daypart, LAYERS, TABLE_CUP, ChalkNote()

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
Cohesion: 0.18
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 111 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 112 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+29 more)

### Community 114 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 116 - "engine.test.ts"
Cohesion: 0.29
Nodes (5): base32(), totpAt(), RFC-6238, OWNED, RFC-6238

### Community 117 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 118 - "engine/page.tsx"
Cohesion: 0.16
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 119 - "Architecture doc"
Cohesion: 0.15
Nodes (9): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+1 more)

### Community 120 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 121 - "prices/data.ts"
Cohesion: 0.29
Nodes (6): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant

### Community 122 - "Users.ts"
Cohesion: 0.16
Nodes (13): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+5 more)

### Community 123 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 124 - "دفتر شیفت و حضور کافه"
Cohesion: 0.40
Nodes (4): آزمون محلی, برنامه کار, ثبت حضور و کارکرد, دفتر شیفت و حضور کافه

### Community 125 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 127 - "seed.ts"
Cohesion: 0.15
Nodes (17): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+9 more)

### Community 128 - "ref_path"
Cohesion: 0.07
Nodes (19): DRAWN, SYRUP, Row, ShelfDoc, brand, fs, out, path (+11 more)

### Community 129 - "HeldPage.tsx"
Cohesion: 0.33
Nodes (4): roomScrollBack(), roomScrollTo(), roomScrollY(), pickMeal()

### Community 132 - "src/constants.ts"
Cohesion: 0.09
Nodes (32): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+24 more)

### Community 133 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 138 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 139 - "keys.ts"
Cohesion: 0.11
Nodes (24): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, PersonVM, Door, doorsFor(), fa() (+16 more)

### Community 145 - "LiveRefresh.tsx"
Cohesion: 0.50
Nodes (4): firstAnswer, heard(), LIVE_EVENT, LiveRefresh()

### Community 147 - "demo-voices.ts"
Cohesion: 0.18
Nodes (10): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+2 more)

### Community 148 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 150 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 153 - "tehranDate"
Cohesion: 0.09
Nodes (30): dynamic, metadata, TasksPage(), Body(), ForYou(), mark(), markNoteAction(), Kind (+22 more)

### Community 166 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 170 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.25
Nodes (7): امنیت، به زبان ساده, برنامه شیفت‌ها, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **52 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+47 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1159 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **14 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Stats.tsx`, `Gramophone.tsx`, `src/constants.ts`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `attendanceActions.ts`, `security.ts`, `members/server.ts`, `keys.ts`, `TicketBooth.tsx`, `TableRoom.tsx`, `LiveRefresh.tsx`, `WritingDesk.tsx`, `[locale]/page.tsx`, `WaysTable.tsx`, `shifts/actions.ts`, `tehranDate`, `apps_web_src_payload_types`, `toFaDigits`, `ItemSheet.tsx`, `MenuExperience.tsx`, `ItemRow.tsx`, `apps_web_src_modules_counter_components_counter_module`, `Rail.tsx`, `serverErrors.ts`, `counter/layout.tsx`, `counter/page.tsx`, `instagramFeed.ts`, `trayStore.ts`, `VoiceRecorder.tsx`, `config.ts`, `MenuDesk.tsx`, `proxy.ts`, `ShiftRoom.tsx`, `site.ts`, `session.ts`, `web/package.json`, `menu/route.ts`, `tehranDate`, `RecordFlow.tsx`, `surveys/queries.ts`, `ShopWindow.tsx`, `menu/[slug]/page.tsx`, `next.config.ts`, `Tapes.tsx`, `seo-round2.test.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `PhoneCorner.tsx`, `SectionGate`, `SurveyDesk.tsx`, `passes.ts`, `EngineRoom.tsx`, `engine/server.ts`, `MyCard.tsx`, `[locale]/games/page.tsx`, `HourPicks.tsx`, `engine/page.tsx`, `fonts.ts`?**
  _High betweenness centrality (0.206) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _52 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08636363636363636 - nodes in this community are weakly interconnected._
- **Why does `react` connect `apps_web_src_modules_counter_components_counter_module` to `Stats.tsx`, `Gramophone.tsx`, `Booth.tsx`, `src/constants.ts`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `games.ts`, `TicketBooth.tsx`, `home/data.ts`, `TableRoom.tsx`, `LiveRefresh.tsx`, `WritingDesk.tsx`, `store.ts`, `TodayBoard.tsx`, `[locale]/page.tsx`, `WaysTable.tsx`, `SheetSwipe.tsx`, `PageLoading`, `tehranDate`, `PricesRoom.tsx`, `toFaDigits`, `ItemSheet.tsx`, `MenuExperience.tsx`, `ItemRow.tsx`, `Rail.tsx`, `counter/layout.tsx`, `counter/page.tsx`, `trayStore.ts`, `VoiceRecorder.tsx`, `config.ts`, `MenuDesk.tsx`, `next`, `ShiftRoom.tsx`, `site.ts`, `session.ts`, `web/package.json`, `RecordFlow.tsx`, `ShopWindow.tsx`, `faNum`, `Insights.tsx`, `menu/[slug]/page.tsx`, `Tapes.tsx`, `seo-round2.test.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `PhoneCorner.tsx`, `SurveyDesk.tsx`, `EngineRoom.tsx`, `MyCard.tsx`, `HourPicks.tsx`, `SurveyResults.tsx`, `useInstall.ts`, `SignboardRoom.tsx`, `engine/page.tsx`?**
  _High betweenness centrality (0.140) - this node is a cross-community bridge._
- **Should `Booth.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07932310946589106 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._