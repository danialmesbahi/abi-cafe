# Graph Report - Abi Cafe - Shifts  (2026-12-05)

## Corpus Check
- 603 files · ~357,650 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 93 file(s) not represented in the graph (top: .css 80, (none) 9, .example 2)

## Summary
- 3827 nodes · 11305 edges · 182 communities (144 shown, 38 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 137 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `eb5a8378`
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
- HourPicks.tsx
- ItemRow.tsx
- Dooz.ts
- apps_web_src_modules_counter_components_counter_module
- CLAUDE.md (project instructions for Claude)
- scripts
- RecordFlow.tsx
- KeyBoard.tsx
- instagramFeed.ts
- counter/layout.tsx
- Shell.tsx
- Voices.ts
- contracts/src/index.ts
- trayStore.ts
- holds
- src/constants.ts
- track
- MenuDesk.tsx
- Voices.ts
- proxy.ts
- views.tsx
- next
- ShopWindow.tsx
- contracts/package.json
- compilerOptions
- ShiftRoom.tsx
- menu/queries.ts
- site.ts
- session.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- games/actions.ts
- store.ts
- web/package.json
- state.ts
- menu/route.ts
- find.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- browser.sh
- Browse.tsx
- devDependencies
- PhoneCorner.tsx
- player.ts
- SurveyRunner.tsx
- SurveyResults.tsx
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
- surveys/data.ts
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
- @payloadcms/db-postgres
- instagram.ts
- inkCenter.ts
- passes.ts
- read.mjs
- EngineRoom.tsx
- engine.test.ts
- MyCard.tsx
- pwa.ts
- tehran.ts
- demo-voices.ts
- persian.ts
- سرور آنلاین سایت (در حال ساخت)
- kit.tsx
- SeasonLayer.tsx
- dependencies
- SurveyDesk.tsx
- SignboardRoom.tsx
- surveys/queries.ts
- install.sh
- llms.ts
- members/collections.ts
- engine/page.tsx
- Architecture doc
- devDependencies
- codes.ts
- keys.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- دفتر شیفت و حضور کافه
- ipad.cjs
- migrations/index.ts
- seed.ts
- ref_path
- payload.ts
- StaffNotes.ts
- install-git-hooks.sh
- react
- tokens/src/index.ts
- cdn-mode.sh
- engine-setup.sh
- InstagramShelf.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- اتاق‌ها (staff rooms, one per door)
- 20261031_015100_v26_cup_layers.ts
- getMenu
- Booth
- boot.ts
- [locale]/layout.tsx
- sfx.ts
- import-music.ts
- scripts
- shot.mjs
- SheetSwipe.tsx
- payload.config.ts
- tehranDate
- serverErrors.ts
- scripts
- persianText.ts
- MePage
- demo-meals.ts
- @playwright/test
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 179 edges
2. `toFaDigits()` - 152 edges
3. `next` - 143 edges
4. `react` - 120 edges
5. `actor()` - 91 edges
6. `faNum()` - 74 edges
7. `say()` - 69 edges
8. `payload` - 56 edges
9. `@payloadcms/db-postgres` - 52 edges
10. `ShiftRoom()` - 50 edges

## Surprising Connections (you probably didn't know these)
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `Adding a staff area: key -> door -> room -> collection access` --semantically_similar_to--> `Adding future modules (store, artists, events, membership)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/architecture.md

## Import Cycles
- None detected.

## Communities (182 total, 38 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.08
Nodes (47): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+39 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.12
Nodes (30): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+22 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.10
Nodes (40): formatDuration(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton() (+32 more)

### Community 3 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.06
Nodes (62): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+54 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (38): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+30 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.08
Nodes (69): getPayloadClient, revokePassAction(), saveWindowAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+61 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (32): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+24 more)

### Community 8 - "attendanceActions.ts"
Cohesion: 0.07
Nodes (58): down(), up(), readAttendanceMonthAction(), readAttendanceQueueAction(), readCashierCodeAction(), readDutyPlansAction(), respond(), reviewAttendanceAction() (+50 more)

### Community 9 - "security.ts"
Cohesion: 0.11
Nodes (49): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), dynamic (+41 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (41): centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door(), go() (+33 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.16
Nodes (18): at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip(), QrGlyph(), Showcase() (+10 more)

### Community 13 - "home/data.ts"
Cohesion: 0.13
Nodes (40): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+32 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.09
Nodes (38): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), Drizzle, getTables() (+30 more)

### Community 15 - "payload"
Cohesion: 0.11
Nodes (24): guardFields(), formatSlug(), slugField(), pausedKeys(), allow(), allowField(), holdsWorking(), nobody() (+16 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (33): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+25 more)

### Community 19 - "FlavorMap.tsx"
Cohesion: 0.06
Nodes (56): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, Answer (+48 more)

### Community 20 - "TodayBoard.tsx"
Cohesion: 0.11
Nodes (27): faMoney(), faNum(), Sheet(), CategoryEditor(), fresh(), newOption(), ShelvesView(), pick() (+19 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (21): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, getRecords(), HarborHero(), HERO_ART, HomeFlow() (+13 more)

### Community 22 - "WaysTable.tsx"
Cohesion: 0.15
Nodes (18): instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone(), Tile() (+10 more)

### Community 23 - "shifts/actions.ts"
Cohesion: 0.12
Nodes (41): down(), up(), acceptCoverageAction(), change(), coverageNeedAction(), deleteAbsenceAction(), deleteShiftAction(), saveAbsenceAction() (+33 more)

### Community 24 - "games/package.json"
Cohesion: 0.13
Nodes (16): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+8 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (39): toLatinDigits(), getPriceBook(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant (+31 more)

### Community 26 - "apps_web_src_payload_types"
Cohesion: 0.15
Nodes (26): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+18 more)

### Community 27 - "toFaDigits"
Cohesion: 0.17
Nodes (28): toFaDigits(), Dropdown(), readClockAction(), AttendanceClock(), submit(), tick(), AttendanceEntry(), AttendanceForms() (+20 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (35): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+27 more)

### Community 29 - "HourPicks.tsx"
Cohesion: 0.19
Nodes (7): HourGlyph(), HourPicks(), Daypart, LAYERS, TABLE_CUP, ChalkNote(), react-dom

### Community 30 - "ItemRow.tsx"
Cohesion: 0.18
Nodes (23): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+15 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.18
Nodes (12): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+4 more)

### Community 32 - "apps_web_src_modules_counter_components_counter_module"
Cohesion: 0.14
Nodes (18): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, Eye(), JsFlag() (+10 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (10): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+2 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (20): metadata, RecordPage(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+12 more)

### Community 36 - "KeyBoard.tsx"
Cohesion: 0.22
Nodes (16): dynamic, metadata, Face(), KeyBoard(), label(), NewPersonSheet(), ordered(), PersonSheet() (+8 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "counter/layout.tsx"
Cohesion: 0.11
Nodes (20): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+12 more)

### Community 39 - "Shell.tsx"
Cohesion: 0.09
Nodes (44): dynamic, metadata, art(), dayLine(), dynamic, HELLO, hourNow(), LINE (+36 more)

### Community 40 - "Voices.ts"
Cohesion: 0.14
Nodes (14): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+6 more)

### Community 41 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (26): token(), until(), wait(), states, fakeReq(), revalidateSite, runAfterChange(), gamesSecret() (+18 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "holds"
Cohesion: 0.16
Nodes (19): holds(), canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule(), scheduleRead(), scheduleRequest(), shiftContext (+11 more)

### Community 44 - "src/constants.ts"
Cohesion: 0.16
Nodes (22): analyse(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial(), Take (+14 more)

### Community 45 - "track"
Cohesion: 0.21
Nodes (12): flush(), flushTrack(), getSource(), optedOut(), queue, sessionId(), track(), KEPT (+4 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.04
Nodes (61): roomScrollBack(), roomScrollTo(), roomScrollY(), DeskShelf, blank(), Filters, GAPS, Has() (+53 more)

### Community 47 - "Voices.ts"
Cohesion: 0.16
Nodes (11): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+3 more)

### Community 48 - "proxy.ts"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 49 - "views.tsx"
Cohesion: 0.12
Nodes (22): Desk, DeskCategory, DeskItem, HOURS, Option, QUARTERS, TimePick(), usePhone() (+14 more)

### Community 50 - "next"
Cohesion: 0.07
Nodes (52): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+44 more)

### Community 51 - "ShopWindow.tsx"
Cohesion: 0.15
Nodes (22): idOf(), Pick, SeasonSheet, Shelf, thumb(), Window, glide(), PageMap() (+14 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "ShiftRoom.tsx"
Cohesion: 0.07
Nodes (72): createTeamShiftsAction(), CalendarColumn(), hourText(), Props, calendarDay(), add(), CalendarEntry, calendarGroups() (+64 more)

### Community 55 - "menu/queries.ts"
Cohesion: 0.10
Nodes (25): NEW, ChoiceGroupVM, Menu, DIET_TAGS, DietTag, Emblem, EMBLEMS, HOUR_RE (+17 more)

### Community 56 - "site.ts"
Cohesion: 0.12
Nodes (18): robots(), AboutPage(), revalidate, metadata, revalidate, VoicesPage(), INDEXNOW_KEY, pending (+10 more)

### Community 57 - "session.ts"
Cohesion: 0.14
Nodes (34): KeysPage(), forgetRate(), ActionResult, audit(), badgesAction(), changePasswordAction(), createPersonAction(), keeper() (+26 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.16
Nodes (20): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+12 more)

### Community 59 - "games/actions.ts"
Cohesion: 0.24
Nodes (14): SECURE_COOKIES, issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+6 more)

### Community 60 - "store.ts"
Cohesion: 0.09
Nodes (34): dynamic, metadata, ShiftPage(), AttendanceDesk(), Params, getShiftBoard(), requireShiftRoom(), counterModeNow() (+26 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (22): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+14 more)

### Community 62 - "state.ts"
Cohesion: 0.18
Nodes (15): manifest(), COUNTER_MODES, CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode, Section, SECTION_BY_ID (+7 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "find.ts"
Cohesion: 0.13
Nodes (21): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Findable, findVoices() (+13 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 67 - "Browse.tsx"
Cohesion: 0.17
Nodes (19): Browse(), Finding, RowFace(), seeVoice(), anyHeard(), CALM, inSection(), lineUp() (+11 more)

### Community 68 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 69 - "PhoneCorner.tsx"
Cohesion: 0.15
Nodes (20): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+12 more)

### Community 70 - "player.ts"
Cohesion: 0.18
Nodes (19): AudioKind, el(), idle(), initial, listeners, nextTrack(), Playable, prevTrack() (+11 more)

### Community 71 - "SurveyRunner.tsx"
Cohesion: 0.20
Nodes (16): FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer() (+8 more)

### Community 72 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 73 - "کار تیمی (Team workflow guide)"
Cohesion: 0.15
Nodes (14): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+6 more)

### Community 74 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "faNum"
Cohesion: 0.13
Nodes (23): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove(), save() (+15 more)

### Community 77 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.10
Nodes (15): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+7 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "menu/[slug]/page.tsx"
Cohesion: 0.18
Nodes (18): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, ItemPage(), TAG_LABEL, findItem(), itemPath() (+10 more)

### Community 81 - "next.config.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "Tapes.tsx"
Cohesion: 0.15
Nodes (22): formatDayMonth(), START, PhotoView(), seekVoice, setVoiceSteps(), toggleVoice(), Stage(), DECK_LIGHT (+14 more)

### Community 83 - "surveys/data.ts"
Cohesion: 0.17
Nodes (19): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+11 more)

### Community 84 - "seo-round2.test.ts"
Cohesion: 0.10
Nodes (28): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+20 more)

### Community 85 - "SailNav.tsx"
Cohesion: 0.17
Nodes (12): useSitePath(), AnalyticsTracker(), setSource(), HeaderShell(), NAV, NavKey, Move, MOVES (+4 more)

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

### Community 91 - "Hall"
Cohesion: 0.16
Nodes (9): clear(), Guest, GuestT, Hall, HallState, Invite, GAMES, isReadyGame() (+1 more)

### Community 93 - "SectionGate"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 96 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 97 - "inkCenter.ts"
Cohesion: 0.24
Nodes (13): Fit, inkOf(), boxOf(), centerInk(), inkBox(), inkWorker(), inWorker(), keep() (+5 more)

### Community 98 - "passes.ts"
Cohesion: 0.12
Nodes (24): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+16 more)

### Community 99 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 100 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (23): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+15 more)

### Community 101 - "engine.test.ts"
Cohesion: 0.23
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 102 - "MyCard.tsx"
Cohesion: 0.08
Nodes (32): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+24 more)

### Community 103 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 104 - "tehran.ts"
Cohesion: 0.16
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 105 - "demo-voices.ts"
Cohesion: 0.18
Nodes (10): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+2 more)

### Community 107 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), weekday, slugify()

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "kit.tsx"
Cohesion: 0.19
Nodes (12): Body(), ForYou(), mark(), NameEditor(), PenIcon(), Toast, useToast(), markNoteAction() (+4 more)

### Community 111 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 112 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (13): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+5 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+29 more)

### Community 114 - "surveys/queries.ts"
Cohesion: 0.22
Nodes (11): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+3 more)

### Community 116 - "llms.ts"
Cohesion: 0.20
Nodes (11): GET(), revalidate, GET(), revalidate, NOT_TO_CONFUSE, TYPED_NAMES, hoursLine(), llmsText() (+3 more)

### Community 117 - "members/collections.ts"
Cohesion: 0.14
Nodes (11): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+3 more)

### Community 118 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 119 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 120 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 121 - "codes.ts"
Cohesion: 0.27
Nodes (9): deviceOf(), dynamic, POST(), cachedStates(), forgetTableCodes(), keepStates(), attribute(), tableStates() (+1 more)

### Community 122 - "keys.ts"
Cohesion: 0.11
Nodes (18): audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL, Users (+10 more)

### Community 123 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 124 - "دفتر شیفت و حضور کافه"
Cohesion: 0.40
Nodes (4): آزمون محلی, برنامه کار, ثبت حضور و کارکرد, دفتر شیفت و حضور کافه

### Community 125 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 127 - "seed.ts"
Cohesion: 0.14
Nodes (19): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+11 more)

### Community 128 - "ref_path"
Cohesion: 0.08
Nodes (14): DRAWN, vite-tsconfig-paths, brand, fs, out, path, sharp, waves (+6 more)

### Community 129 - "payload.ts"
Cohesion: 0.16
Nodes (20): ORIGIN, relativeUrl(), Desk, getStoryBody(), getWritingDesk(), idOf(), Sheet, DeskImage (+12 more)

### Community 130 - "StaffNotes.ts"
Cohesion: 0.21
Nodes (9): isStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes, NOTE_DETAIL_MAX (+1 more)

### Community 132 - "react"
Cohesion: 0.20
Nodes (5): metadata, NotFound(), ErrorWatch(), TrackNotFound(), react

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
Nodes (15): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), DailyStats (nightly rollup of raw events), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export) (+7 more)

### Community 140 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 142 - "getMenu"
Cohesion: 0.27
Nodes (10): everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap(), getMenu() (+2 more)

### Community 143 - "Booth"
Cohesion: 0.22
Nodes (8): Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo(), byDay()

### Community 144 - "boot.ts"
Cohesion: 0.33
Nodes (10): bootEngine(), forcedOff(), storedModes(), withCeiling(), ensureEngine(), loadEngine(), readStoredModes(), writeMode() (+2 more)

### Community 145 - "[locale]/layout.tsx"
Cohesion: 0.12
Nodes (22): generateMetadata(), SiteLayout(), viewport, defaultLocale, isLocale(), Locale, localeMeta, locales (+14 more)

### Community 146 - "sfx.ts"
Cohesion: 0.44
Nodes (8): audio(), beep(), clack(), click(), dialPulses(), dialTone(), lift(), tone()

### Community 147 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 148 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 150 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 152 - "payload.config.ts"
Cohesion: 0.10
Nodes (21): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+13 more)

### Community 153 - "tehranDate"
Cohesion: 0.13
Nodes (22): dynamic, metadata, TasksPage(), tehranDate(), Kind, NoteIcon(), TaskIcon(), TasksRoom() (+14 more)

### Community 166 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 170 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 175 - "MePage"
Cohesion: 0.70
Nodes (4): MePage(), ExitIcon(), Leave(), LogoutKey()

### Community 186 - "@playwright/test"
Cohesion: 0.06
Nodes (19): MONTH_THEMES, pages, stamp, OWNED, codes, tag, adminApi(), BASE (+11 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.25
Nodes (7): امنیت، به زبان ساده, برنامه شیفت‌ها, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **52 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+47 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1162 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **38 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Stats.tsx`, `payload.ts`, `Gramophone.tsx`, `react`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `attendanceActions.ts`, `security.ts`, `members/server.ts`, `InstagramShelf.tsx`, `TicketBooth.tsx`, `getMenu`, `TableRoom.tsx`, `[locale]/layout.tsx`, `WritingDesk.tsx`, `FlavorMap.tsx`, `[locale]/page.tsx`, `WaysTable.tsx`, `shifts/actions.ts`, `tehranDate`, `apps_web_src_payload_types`, `toFaDigits`, `ItemSheet.tsx`, `HourPicks.tsx`, `ItemRow.tsx`, `apps_web_src_modules_counter_components_counter_module`, `RecordFlow.tsx`, `KeyBoard.tsx`, `serverErrors.ts`, `counter/layout.tsx`, `Shell.tsx`, `src/constants.ts`, `track`, `MenuDesk.tsx`, `proxy.ts`, `views.tsx`, `ShopWindow.tsx`, `ShiftRoom.tsx`, `site.ts`, `session.ts`, `games/actions.ts`, `store.ts`, `web/package.json`, `state.ts`, `menu/route.ts`, `PhoneCorner.tsx`, `SurveyRunner.tsx`, `menu/[slug]/page.tsx`, `next.config.ts`, `Tapes.tsx`, `seo-round2.test.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `SectionGate`, `passes.ts`, `EngineRoom.tsx`, `engine.test.ts`, `MyCard.tsx`, `kit.tsx`, `SurveyDesk.tsx`, `surveys/queries.ts`, `engine/page.tsx`?**
  _High betweenness centrality (0.203) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _52 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Stats.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08470588235294117 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Stats.tsx`, `payload.ts`, `Booth.tsx`, `Gramophone.tsx`, `MusicRoom.tsx`, `journal/[slug]/page.tsx`, `attendanceActions.ts`, `games.ts`, `TicketBooth.tsx`, `home/data.ts`, `TableRoom.tsx`, `[locale]/layout.tsx`, `WritingDesk.tsx`, `FlavorMap.tsx`, `TodayBoard.tsx`, `[locale]/page.tsx`, `WaysTable.tsx`, `shifts/actions.ts`, `SheetSwipe.tsx`, `PricesRoom.tsx`, `tehranDate`, `toFaDigits`, `ItemSheet.tsx`, `HourPicks.tsx`, `ItemRow.tsx`, `apps_web_src_modules_counter_components_counter_module`, `RecordFlow.tsx`, `KeyBoard.tsx`, `counter/layout.tsx`, `Shell.tsx`, `trayStore.ts`, `src/constants.ts`, `MenuDesk.tsx`, `MePage`, `views.tsx`, `ShopWindow.tsx`, `ShiftRoom.tsx`, `menu/queries.ts`, `session.ts`, `web/package.json`, `Browse.tsx`, `PhoneCorner.tsx`, `player.ts`, `SurveyRunner.tsx`, `SurveyResults.tsx`, `faNum`, `Insights.tsx`, `menu/[slug]/page.tsx`, `Tapes.tsx`, `seo-round2.test.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `PageLoading`, `SiteFooter.tsx`, `EngineRoom.tsx`, `MyCard.tsx`, `tehran.ts`, `kit.tsx`, `SeasonLayer.tsx`, `SurveyDesk.tsx`, `SignboardRoom.tsx`, `engine/page.tsx`?**
  _High betweenness centrality (0.147) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1226890756302521 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._