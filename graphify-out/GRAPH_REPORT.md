# Graph Report - Abi Cafe - Shifts  (2026-12-05)

## Corpus Check
- 598 files · ~354,648 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 93 file(s) not represented in the graph (top: .css 80, (none) 9, .example 2)

## Summary
- 3797 nodes · 11172 edges · 183 communities (140 shown, 43 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 134 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d0daf1cf`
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
- tasks/actions.ts
- TableRoom.tsx
- payload
- compilerOptions
- PageLoading
- WritingDesk.tsx
- RecordFlow.tsx
- TodayBoard.tsx
- [locale]/page.tsx
- SurveyRunner.tsx
- shifts/actions.ts
- games/package.json
- PricesRoom.tsx
- apps_web_src_payload_types
- toFaDigits
- ItemSheet.tsx
- MenuExperience.tsx
- ItemRow.tsx
- Dooz.ts
- realMenu.ts
- CLAUDE.md (project instructions for Claude)
- scripts
- src/constants.ts
- tags.ts
- instagramFeed.ts
- [locale]/layout.tsx
- Shell.tsx
- Voices.ts
- contracts/src/index.ts
- trayStore.ts
- holds
- find.ts
- counter/me/page.tsx
- MenuDesk.tsx
- Voices.ts
- proxy.ts
- [locale]/menu/page.tsx
- next
- ShopWindow.tsx
- contracts/package.json
- compilerOptions
- ShiftRoom.tsx
- menu/queries.ts
- site.ts
- counter/actions.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- tehranDate
- store.ts
- web/package.json
- state.ts
- menu/route.ts
- Browse.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- browser.sh
- season.ts
- read.mjs
- tables/data.ts
- MenuDesk
- passes.ts
- codes.ts
- کار تیمی (Team workflow guide)
- qr.ts
- update.sh
- faNum
- طرح پروفایل مهمان‌ها («کارت آبی»)
- Insights.tsx
- Dooz
- menu/[slug]/page.tsx
- next.config.ts
- PhoneCorner.tsx
- اتاق‌ها (staff rooms, one per door)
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
- instagram.ts
- about/page.tsx
- Hall.ts
- GamesApp.tsx
- EngineRoom.tsx
- engine.test.ts
- MyCard.tsx
- pwa.ts
- games/actions.ts
- demo-voices.ts
- persian.ts
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- tokens/src/index.ts
- dependencies
- Booth
- SignboardRoom.tsx
- HomeInstall.tsx
- install.sh
- WaysTable.tsx
- InstagramShelf.tsx
- engine/page.tsx
- Architecture doc
- devDependencies
- environment.ts
- keys.ts
- server-only
- دفتر شیفت و حضور کافه
- ipad.cjs
- @payloadcms/db-postgres
- realMenu.ts
- phone.cjs
- Shelves.tsx
- track
- install-git-hooks.sh
- inkCenter.ts
- sfx.ts
- cdn-mode.sh
- engine-setup.sh
- data.test.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- اتاق‌ها (staff rooms, one per door)
- StaffNotes.ts
- counter-music.spec.ts
- games.spec.ts
- voice.spec.ts
- footerPages.ts
- SheetSwipe.tsx
- 20261031_015100_v26_cup_layers.ts
- scripts
- shot.mjs
- payload.config.ts
- notes.ts
- serverErrors.ts
- scripts
- migrations/index.ts
- @playwright/test
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 179 edges
2. `toFaDigits()` - 146 edges
3. `next` - 142 edges
4. `react` - 118 edges
5. `actor()` - 89 edges
6. `faNum()` - 74 edges
7. `say()` - 68 edges
8. `payload` - 56 edges
9. `@payloadcms/db-postgres` - 51 edges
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

## Communities (183 total, 43 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.05
Nodes (69): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+61 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (47): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+39 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.10
Nodes (37): RATES, VoiceAudio, Back(), Bars(), Details, EraseButton(), Tab, TABS (+29 more)

### Community 3 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (39): clean(), reorderRecordsAction(), saveRecordAction(), setLiveAction(), Cover(), Deck(), Dots(), Incoming (+31 more)

### Community 5 - "members/server.ts"
Cohesion: 0.07
Nodes (48): dynamic, MePage(), metadata, MyCard(), SignIn(), send(), verify(), codeHashOf() (+40 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (61): getPayloadClient, revokePassAction(), saveWindowAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+53 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (31): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+23 more)

### Community 8 - "attendanceActions.ts"
Cohesion: 0.08
Nodes (42): down(), up(), readAttendanceMonthAction(), readAttendanceQueueAction(), readDutyPlansAction(), respond(), reviewAttendanceAction(), saveAttendanceFenceAction() (+34 more)

### Community 9 - "security.ts"
Cohesion: 0.09
Nodes (57): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), dynamic (+49 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.11
Nodes (28): centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO(), MarkX() (+20 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.13
Nodes (22): NameEditor(), PenIcon(), at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip() (+14 more)

### Community 13 - "tasks/actions.ts"
Cohesion: 0.22
Nodes (12): Body(), ForYou(), mark(), mark(), markNoteAction(), NoteInput, seenNotesAction(), dayFor() (+4 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.14
Nodes (26): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), CopyGlyph(), dayOf() (+18 more)

### Community 15 - "payload"
Cohesion: 0.08
Nodes (32): guardFields(), AnalyticsEvents, allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+24 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (33): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+25 more)

### Community 19 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (21): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+13 more)

### Community 20 - "TodayBoard.tsx"
Cohesion: 0.15
Nodes (19): Sheet(), CategoryEditor(), AnnounceSheet(), Entry, Group, IDEAS, initial(), Mark() (+11 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (19): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, getRecords(), HarborHero(), HERO_ART, HomeFlow() (+11 more)

### Community 22 - "SurveyRunner.tsx"
Cohesion: 0.11
Nodes (25): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), Answers (+17 more)

### Community 23 - "shifts/actions.ts"
Cohesion: 0.14
Nodes (32): acceptCoverageAction(), change(), coverageNeedAction(), deleteAbsenceAction(), deleteShiftAction(), saveAbsenceAction(), saveShiftAction(), CoverageDesk() (+24 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (38): roomScrollTo(), pickMeal(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant (+30 more)

### Community 26 - "apps_web_src_payload_types"
Cohesion: 0.16
Nodes (25): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+17 more)

### Community 27 - "toFaDigits"
Cohesion: 0.12
Nodes (35): readClockAction(), AttendanceClock(), submit(), tick(), AttendanceEntry(), AttendanceForms(), locateCafe(), save() (+27 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (32): Steam(), useDragRail(), DISC_ART, ITEM_ART, TAG_LABEL, ArrowIcon(), CheckIcon(), CupTile() (+24 more)

### Community 29 - "MenuExperience.tsx"
Cohesion: 0.05
Nodes (60): Pick, between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS (+52 more)

### Community 30 - "ItemRow.tsx"
Cohesion: 0.11
Nodes (40): formatPrice(), toFaDigits(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable (+32 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.20
Nodes (11): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+3 more)

### Community 32 - "realMenu.ts"
Cohesion: 0.12
Nodes (8): DRAWN, vite-tsconfig-paths, brand, fs, out, path, sharp, waves

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (10): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+2 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "src/constants.ts"
Cohesion: 0.15
Nodes (23): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+15 more)

### Community 36 - "tags.ts"
Cohesion: 0.13
Nodes (28): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile() (+20 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "[locale]/layout.tsx"
Cohesion: 0.10
Nodes (29): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+21 more)

### Community 39 - "Shell.tsx"
Cohesion: 0.08
Nodes (47): dynamic, metadata, art(), dayLine(), dynamic, HELLO, hourNow(), LINE (+39 more)

### Community 40 - "Voices.ts"
Cohesion: 0.10
Nodes (20): formatSlug(), slugField(), readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock (+12 more)

### Community 41 - "contracts/src/index.ts"
Cohesion: 0.12
Nodes (18): deviceOf(), dynamic, POST(), attribute(), QuestionShape, analyticsBatchSchema, analyticsEventSchema, answerValueSchema (+10 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "holds"
Cohesion: 0.16
Nodes (19): holds(), canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule(), scheduleRead(), scheduleRequest(), updateAbsence() (+11 more)

### Community 44 - "find.ts"
Cohesion: 0.12
Nodes (22): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), VoiceStatus, Findable (+14 more)

### Community 45 - "counter/me/page.tsx"
Cohesion: 0.11
Nodes (25): dynamic, LoginPage(), metadata, safeNext(), MePage(), forgetRate(), loginAction(), LoginResult (+17 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (51): Desk, DeskCategory, DeskItem, DeskShelf, HOURS, Option, QUARTERS, TimePick() (+43 more)

### Community 47 - "Voices.ts"
Cohesion: 0.14
Nodes (14): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, PUBLIC_STATUSES, VOICE_STATUS (+6 more)

### Community 48 - "proxy.ts"
Cohesion: 0.21
Nodes (13): sectionOfPath(), guestMode(), guestModeNow(), modesNow(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS (+5 more)

### Community 49 - "[locale]/menu/page.tsx"
Cohesion: 0.16
Nodes (22): asset(), Card, cardFor(), drawable(), GET(), Words(), generateMetadata(), MEAL_LABEL (+14 more)

### Community 50 - "next"
Cohesion: 0.06
Nodes (51): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+43 more)

### Community 51 - "ShopWindow.tsx"
Cohesion: 0.24
Nodes (14): Pick, Shelf, glide(), PageMap(), Part, sectionLabel(), Status, FIELDS (+6 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "ShiftRoom.tsx"
Cohesion: 0.09
Nodes (57): Dropdown(), usePhone(), Pick(), Change, newPart(), Props, ShiftRoom(), create() (+49 more)

### Community 55 - "menu/queries.ts"
Cohesion: 0.08
Nodes (38): SkinPicker(), ChoiceGroupVM, Menu, DietTag, Emblem, EMBLEMS, HOUR_RE, Ingredient (+30 more)

### Community 56 - "site.ts"
Cohesion: 0.09
Nodes (27): GET(), revalidate, GET(), revalidate, robots(), metadata, revalidate, VoicesPage() (+19 more)

### Community 57 - "counter/actions.ts"
Cohesion: 0.11
Nodes (44): dynamic, KeysPage(), metadata, ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper() (+36 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "tehranDate"
Cohesion: 0.13
Nodes (33): CashierPage(), dynamic, dynamic, metadata, ShiftPage(), tehranDate(), readCashierCodeAction(), AttendanceDesk() (+25 more)

### Community 60 - "store.ts"
Cohesion: 0.13
Nodes (14): shiftContext, Rejection, absenceView(), boardFromStore(), Locks, Options, owner(), shiftView() (+6 more)

### Community 61 - "web/package.json"
Cohesion: 0.06
Nodes (32): description, devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react (+24 more)

### Community 62 - "state.ts"
Cohesion: 0.14
Nodes (21): manifest(), bootEngine(), forcedOff(), storedModes(), withCeiling(), closed, EngineLog, EngineRoom (+13 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.12
Nodes (24): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+16 more)

### Community 64 - "Browse.tsx"
Cohesion: 0.15
Nodes (21): formatDuration(), len(), Browse(), Finding, RowFace(), START, PublicVoice, anyHeard() (+13 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 67 - "season.ts"
Cohesion: 0.10
Nodes (46): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+38 more)

### Community 68 - "read.mjs"
Cohesion: 0.19
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 69 - "tables/data.ts"
Cohesion: 0.15
Nodes (13): dynamic, metadata, TablesRoom(), Drizzle, getTables(), qrSvg(), Row, Table (+5 more)

### Community 70 - "MenuDesk"
Cohesion: 0.13
Nodes (14): blank(), hourFa(), mealHours(), MenuDesk(), categoryShown(), flag(), moveCat(), moveItem() (+6 more)

### Community 71 - "passes.ts"
Cohesion: 0.12
Nodes (16): token(), until(), wait(), avatarOf(), Claim, GuestPass, PASS_COOKIE, PASS_MS (+8 more)

### Community 72 - "codes.ts"
Cohesion: 0.22
Nodes (11): cachedStates(), forgetTableCodes(), keepStates(), tableStates(), CafeTables, CODE_RE, STATE_LABEL, TABLE_NAME_MAX (+3 more)

### Community 73 - "کار تیمی (Team workflow guide)"
Cohesion: 0.22
Nodes (8): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), کار تیمی (Team workflow guide), graphify setup (uv tool install graphifyy, graphify hook install merge driver), Shared hot-spot files (coordinate before editing), allowedDevOrigins for phone testing on LAN

### Community 74 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "faNum"
Cohesion: 0.09
Nodes (39): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+31 more)

### Community 77 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.07
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "menu/[slug]/page.tsx"
Cohesion: 0.37
Nodes (11): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, ItemPage(), findItem(), itemPath(), MEAL_LABEL (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "PhoneCorner.tsx"
Cohesion: 0.10
Nodes (40): formatDayMonth(), BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE (+32 more)

### Community 83 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 84 - "seo-round2.test.ts"
Cohesion: 0.15
Nodes (15): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+7 more)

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
Cohesion: 0.23
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 91 - "Hall"
Cohesion: 0.21
Nodes (5): clear(), Guest, Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 96 - "about/page.tsx"
Cohesion: 0.26
Nodes (8): AboutPage(), generateMetadata(), revalidate, DAY_FA, OpeningHours(), getHomePage, getPriceRange, getSiteSettings

### Community 97 - "Hall.ts"
Cohesion: 0.33
Nodes (5): GuestT, HallState, Invite, GAMES, @colyseus/schema

### Community 98 - "GamesApp.tsx"
Cohesion: 0.16
Nodes (16): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+8 more)

### Community 100 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (22): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+14 more)

### Community 101 - "engine.test.ts"
Cohesion: 0.18
Nodes (20): currentSessionId(), device(), engineConfigured(), ensureEngine(), loadEngine(), log(), OWNER(), readStoredModes() (+12 more)

### Community 102 - "MyCard.tsx"
Cohesion: 0.08
Nodes (28): GamePasses, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS (+20 more)

### Community 103 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 104 - "games/actions.ts"
Cohesion: 0.25
Nodes (14): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, joinBase() (+6 more)

### Community 105 - "demo-voices.ts"
Cohesion: 0.17
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+4 more)

### Community 107 - "persian.ts"
Cohesion: 0.22
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), toLatinDigits(), weekday (+2 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), run() (+5 more)

### Community 110 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 111 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 112 - "Booth"
Cohesion: 0.20
Nodes (9): useAudio(), Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo() (+1 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+29 more)

### Community 114 - "HomeInstall.tsx"
Cohesion: 0.13
Nodes (11): clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs, subscribe() (+3 more)

### Community 116 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): FirstAsk(), HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS (+11 more)

### Community 117 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 118 - "engine/page.tsx"
Cohesion: 0.16
Nodes (17): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+9 more)

### Community 119 - "Architecture doc"
Cohesion: 0.13
Nodes (13): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+5 more)

### Community 120 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 122 - "keys.ts"
Cohesion: 0.13
Nodes (19): SECURE_COOKIES, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL (+11 more)

### Community 123 - "server-only"
Cohesion: 0.13
Nodes (24): ORIGIN, relativeUrl(), getShelf(), idOf(), thumb(), Window, Desk, getStoryBody() (+16 more)

### Community 124 - "دفتر شیفت و حضور کافه"
Cohesion: 0.40
Nodes (4): آزمون محلی, برنامه کار, ثبت حضور و کارکرد, دفتر شیفت و حضور کافه

### Community 125 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 127 - "realMenu.ts"
Cohesion: 0.29
Nodes (6): main(), up(), SYRUP, importRealMenu(), Row, ShelfDoc

### Community 128 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 129 - "Shelves.tsx"
Cohesion: 0.33
Nodes (7): faMoney(), fresh(), newOption(), ShelvesView(), pick(), remove(), save()

### Community 130 - "track"
Cohesion: 0.18
Nodes (16): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), getSource(), optedOut() (+8 more)

### Community 132 - "inkCenter.ts"
Cohesion: 0.24
Nodes (13): Fit, inkOf(), boxOf(), centerInk(), inkBox(), inkWorker(), inWorker(), keep() (+5 more)

### Community 133 - "sfx.ts"
Cohesion: 0.44
Nodes (8): audio(), beep(), clack(), click(), dialPulses(), dialTone(), lift(), tone()

### Community 137 - "data.test.ts"
Cohesion: 0.38
Nodes (3): down(), up(), as()

### Community 138 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 139 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.13
Nodes (13): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room) (+5 more)

### Community 140 - "StaffNotes.ts"
Cohesion: 0.19
Nodes (10): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes (+2 more)

### Community 143 - "games.spec.ts"
Cohesion: 0.33
Nodes (3): codes, phone(), tag

### Community 144 - "voice.spec.ts"
Cohesion: 0.40
Nodes (4): call(), created, photoFile, speak()

### Community 145 - "footerPages.ts"
Cohesion: 0.22
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 146 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 147 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 148 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 152 - "payload.config.ts"
Cohesion: 0.10
Nodes (20): Item, MEALS, clean(), KEEP, onCollection(), onGlobal(), persianText(), Authors (+12 more)

### Community 153 - "notes.ts"
Cohesion: 0.14
Nodes (21): dynamic, metadata, TasksPage(), Kind, NoteIcon(), TaskIcon(), TasksRoom(), remove() (+13 more)

### Community 166 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 186 - "@playwright/test"
Cohesion: 0.10
Nodes (11): pages, OWNED, adminApi(), BASE, isOn(), KEEPER, settled(), ROOMS (+3 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.25
Nodes (7): امنیت، به زبان ساده, برنامه شیفت‌ها, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **52 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+47 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1156 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **43 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Stats.tsx`, `Gramophone.tsx`, `track`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `attendanceActions.ts`, `security.ts`, `TicketBooth.tsx`, `tasks/actions.ts`, `TableRoom.tsx`, `footerPages.ts`, `WritingDesk.tsx`, `RecordFlow.tsx`, `[locale]/page.tsx`, `SurveyRunner.tsx`, `shifts/actions.ts`, `notes.ts`, `apps_web_src_payload_types`, `toFaDigits`, `ItemSheet.tsx`, `MenuExperience.tsx`, `ItemRow.tsx`, `src/constants.ts`, `serverErrors.ts`, `[locale]/layout.tsx`, `Shell.tsx`, `counter/me/page.tsx`, `MenuDesk.tsx`, `proxy.ts`, `[locale]/menu/page.tsx`, `ShopWindow.tsx`, `ShiftRoom.tsx`, `site.ts`, `counter/actions.ts`, `tehranDate`, `web/package.json`, `state.ts`, `menu/route.ts`, `tables/data.ts`, `passes.ts`, `faNum`, `menu/[slug]/page.tsx`, `next.config.ts`, `PhoneCorner.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `SectionGate`, `about/page.tsx`, `GamesApp.tsx`, `EngineRoom.tsx`, `engine.test.ts`, `MyCard.tsx`, `games/actions.ts`, `HomeInstall.tsx`, `WaysTable.tsx`, `InstagramShelf.tsx`, `engine/page.tsx`?**
  _High betweenness centrality (0.239) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _52 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Stats.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05322947095098994 - nodes in this community are weakly interconnected._
- **Why does `react` connect `HomeInstall.tsx` to `Stats.tsx`, `Shelves.tsx`, `track`, `Booth.tsx`, `MusicRoom.tsx`, `Gramophone.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `games.ts`, `TicketBooth.tsx`, `tasks/actions.ts`, `TableRoom.tsx`, `PageLoading`, `WritingDesk.tsx`, `RecordFlow.tsx`, `TodayBoard.tsx`, `[locale]/page.tsx`, `SurveyRunner.tsx`, `shifts/actions.ts`, `SheetSwipe.tsx`, `PricesRoom.tsx`, `notes.ts`, `toFaDigits`, `ItemSheet.tsx`, `MenuExperience.tsx`, `ItemRow.tsx`, `src/constants.ts`, `[locale]/layout.tsx`, `Shell.tsx`, `trayStore.ts`, `counter/me/page.tsx`, `MenuDesk.tsx`, `ShopWindow.tsx`, `ShiftRoom.tsx`, `menu/queries.ts`, `counter/actions.ts`, `tehranDate`, `web/package.json`, `Browse.tsx`, `season.ts`, `faNum`, `Insights.tsx`, `menu/[slug]/page.tsx`, `PhoneCorner.tsx`, `seo-round2.test.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `about/page.tsx`, `GamesApp.tsx`, `EngineRoom.tsx`, `MyCard.tsx`, `persian.ts`, `SignboardRoom.tsx`, `WaysTable.tsx`, `engine/page.tsx`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08888888888888889 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._