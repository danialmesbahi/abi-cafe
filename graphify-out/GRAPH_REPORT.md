# Graph Report - Abi Cafe - Shifts  (2026-12-05)

## Corpus Check
- 595 files · ~352,747 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 92 file(s) not represented in the graph (top: .css 79, (none) 9, .example 2)

## Summary
- 3786 nodes · 11079 edges · 152 communities (139 shown, 13 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 134 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6efe816d`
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
- TasksRoom.tsx
- TableRoom.tsx
- payload.config.ts
- compilerOptions
- PageLoading
- WritingDesk.tsx
- RecordFlow.tsx
- kit.tsx
- [locale]/page.tsx
- revalidate.ts
- store.ts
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
- VoiceRecorder.tsx
- tags.ts
- instagramFeed.ts
- react
- Shell.tsx
- Voices.ts
- contracts/src/index.ts
- trayStore.ts
- holds
- SeasonFeature.tsx
- counter/me/page.tsx
- MenuDesk.tsx
- src/constants.ts
- proxy.ts
- keys.ts
- next
- ShopWindow.tsx
- contracts/package.json
- compilerOptions
- ShiftRoom.tsx
- menu/queries.ts
- site.ts
- counter/actions.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- shifts/page.tsx
- surveys/data.ts
- web/package.json
- state.ts
- menu/route.ts
- PhoneCorner.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- browser.sh
- home/data.ts
- read.mjs
- FlavorMap.tsx
- reports/data.ts
- menu/[slug]/page.tsx
- SurveyResults.tsx
- README.md
- qr.ts
- update.sh
- faNum
- طرح پروفایل مهمان‌ها («کارت آبی»)
- Insights.tsx
- Dooz
- devDependencies
- next.config.ts
- surveys/queries.ts
- اتاق‌ها (staff rooms, one per door)
- llms.ts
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
- tehranDate
- [locale]/menu/page.tsx
- Hall.ts
- passes.ts
- @payloadcms/db-postgres
- EngineRoom.tsx
- engine/server.ts
- MyCard.tsx
- pwa.ts
- find.ts
- demo-voices.ts
- persian.ts
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- tokens/src/index.ts
- dependencies
- skins.ts
- SignboardRoom.tsx
- HomeInstall.tsx
- install.sh
- WaysTable.tsx
- InstagramShelf.tsx
- engine/page.tsx
- Architecture doc
- devDependencies
- environment.ts
- Users.ts
- session.ts
- دفتر شیفت و حضور کافه
- ipad.cjs
- music-tags.test.ts
- CupArt.tsx
- phone.cjs
- Picture.tsx
- config.ts
- install-git-hooks.sh
- inkCenter.ts
- SeasonLayer.tsx
- cdn-mode.sh
- engine-setup.sh
- season.spec.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- Never invent café facts (prices, address, hours)
- payload
- jalali.ts
- scripts
- persianText.ts
- counter/page.tsx
- track
- serverErrors.ts
- scripts
- voice.spec.ts
- @playwright/test
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 179 edges
2. `next` - 142 edges
3. `toFaDigits()` - 135 edges
4. `react` - 116 edges
5. `actor()` - 89 edges
6. `faNum()` - 74 edges
7. `say()` - 68 edges
8. `payload` - 56 edges
9. `@payloadcms/db-postgres` - 51 edges
10. `holds()` - 49 edges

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

## Communities (152 total, 13 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.08
Nodes (44): formatDuration(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton() (+36 more)

### Community 3 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.10
Nodes (30): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+22 more)

### Community 5 - "members/server.ts"
Cohesion: 0.07
Nodes (47): DELETE(), dynamic, GET(), dynamic, MePage(), metadata, MyCard(), codeHashOf() (+39 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.09
Nodes (62): getPayloadClient, deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, getStoryBody(), CategoryDraft (+54 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (37): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+29 more)

### Community 8 - "attendanceActions.ts"
Cohesion: 0.09
Nodes (58): ShiftPage(), readAttendanceMonthAction(), readAttendanceQueueAction(), readCashierCodeAction(), readClockAction(), readDutyPlansAction(), respond(), stampAttendanceAction() (+50 more)

### Community 9 - "security.ts"
Cohesion: 0.10
Nodes (47): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+39 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (40): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+32 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (31): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+23 more)

### Community 13 - "TasksRoom.tsx"
Cohesion: 0.12
Nodes (25): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+17 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.08
Nodes (40): tableScansSince(), blockTableAction(), nameOf(), pauseTableAction(), renameTableAction(), Drizzle, getTables(), qrSvg() (+32 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.07
Nodes (28): Item, MEALS, AnalyticsEvents, closed, EngineLog, EngineRoom, GamePasses, MEDIA_KEYS (+20 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (29): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+21 more)

### Community 19 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (28): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+20 more)

### Community 20 - "kit.tsx"
Cohesion: 0.12
Nodes (27): ExitIcon(), Leave(), LogoutKey(), PhotoPicker(), square(), Sheet(), Toast, useDialog() (+19 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (20): generateMetadata(), HomePage(), revalidate, HarborHero(), HERO_ART, HomeFlow(), Slotted, SpotlightWall() (+12 more)

### Community 22 - "revalidate.ts"
Cohesion: 0.12
Nodes (18): href(), formatSlug(), slugField(), JOURNAL_LISTS, revalidateSite(), warmPage(), Authors, group (+10 more)

### Community 23 - "store.ts"
Cohesion: 0.07
Nodes (56): down(), up(), acceptCoverageAction(), change(), coverageNeedAction(), deleteAbsenceAction(), deleteShiftAction(), saveAbsenceAction() (+48 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (36): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+28 more)

### Community 26 - "apps_web_src_payload_types"
Cohesion: 0.19
Nodes (20): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, JournalPage() (+12 more)

### Community 27 - "toFaDigits"
Cohesion: 0.15
Nodes (32): toFaDigits(), reviewAttendanceAction(), saveAttendanceFenceAction(), saveDutyPlanAction(), AttendanceClock(), submit(), tick(), onePosition() (+24 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.10
Nodes (29): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+21 more)

### Community 29 - "MenuExperience.tsx"
Cohesion: 0.09
Nodes (35): HourGlyph(), HourPicks(), DISC_ART, ITEM_ART, DAYPART, daypartNow(), FlavorMap, Group (+27 more)

### Community 30 - "ItemRow.tsx"
Cohesion: 0.17
Nodes (26): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+18 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "realMenu.ts"
Cohesion: 0.10
Nodes (13): main(), up(), DRAWN, SYRUP, importRealMenu(), Row, ShelfDoc, brand (+5 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.14
Nodes (15): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Gramophone (record crate, persistent mini player), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die) (+7 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "VoiceRecorder.tsx"
Cohesion: 0.22
Nodes (16): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+8 more)

### Community 36 - "tags.ts"
Cohesion: 0.20
Nodes (19): empty(), fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile(), readTags() (+11 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.08
Nodes (37): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), cleanHandle() (+29 more)

### Community 38 - "react"
Cohesion: 0.08
Nodes (36): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+28 more)

### Community 39 - "Shell.tsx"
Cohesion: 0.16
Nodes (22): dynamic, LoginPage(), metadata, safeNext(), BadgeContext, Badges, FrameGate(), useBadges() (+14 more)

### Community 40 - "Voices.ts"
Cohesion: 0.10
Nodes (19): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit, Posts (+11 more)

### Community 41 - "contracts/src/index.ts"
Cohesion: 0.07
Nodes (28): token(), until(), wait(), states, fakeReq(), revalidateSite, runAfterChange(), QuestionShape (+20 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.19
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "holds"
Cohesion: 0.16
Nodes (19): holds(), canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule(), scheduleRead(), scheduleRequest(), shiftContext (+11 more)

### Community 44 - "SeasonFeature.tsx"
Cohesion: 0.25
Nodes (13): Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two() (+5 more)

### Community 45 - "counter/me/page.tsx"
Cohesion: 0.14
Nodes (19): dynamic, MePage(), metadata, LoginResult, PasswordResult, Eye(), JsFlag(), NameEditor() (+11 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.04
Nodes (79): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), deleteItemAction(), deleteShelfAction(), reorderItemsAction(), saveShelfAction() (+71 more)

### Community 47 - "src/constants.ts"
Cohesion: 0.10
Nodes (29): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSource(), FirstAsk(), Answers, Final() (+21 more)

### Community 48 - "proxy.ts"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 49 - "keys.ts"
Cohesion: 0.14
Nodes (21): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), dynamic, KeysPage(), metadata, PersonVM, Door, rank(), Room (+13 more)

### Community 50 - "next"
Cohesion: 0.07
Nodes (47): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+39 more)

### Community 51 - "ShopWindow.tsx"
Cohesion: 0.20
Nodes (17): saveWindowAction(), Window, glide(), PageMap(), Part, sectionLabel(), Status, FIELDS (+9 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "ShiftRoom.tsx"
Cohesion: 0.11
Nodes (50): Change, newPart(), Props, ShiftRoom(), choosePerson(), edit(), open(), replaceWithLatest() (+42 more)

### Community 55 - "menu/queries.ts"
Cohesion: 0.10
Nodes (24): NEW, ChoiceGroupVM, Menu, DIET_TAGS, DietTag, Emblem, EMBLEM_ART, EMBLEMS (+16 more)

### Community 56 - "site.ts"
Cohesion: 0.12
Nodes (18): robots(), AboutPage(), revalidate, metadata, revalidate, INDEXNOW_KEY, pending, pingIndexNow() (+10 more)

### Community 57 - "counter/actions.ts"
Cohesion: 0.12
Nodes (40): forgetRate(), ActionResult, audit(), badgesAction(), changePasswordAction(), createPersonAction(), keeper(), loginAction() (+32 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "shifts/page.tsx"
Cohesion: 0.24
Nodes (9): CashierPage(), dynamic, dynamic, metadata, CashierDisplay(), tick(), getShiftBoard(), requireShiftRoom() (+1 more)

### Community 60 - "surveys/data.ts"
Cohesion: 0.17
Nodes (17): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+9 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "state.ts"
Cohesion: 0.24
Nodes (12): manifest(), forcedOff(), COUNTER_MODES, CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode, Modes (+4 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.15
Nodes (18): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+10 more)

### Community 64 - "PhoneCorner.tsx"
Cohesion: 0.07
Nodes (61): Browse(), Finding, RowFace(), START, BODY, cord(), CORD_DOWN, CORD_FROM (+53 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 67 - "home/data.ts"
Cohesion: 0.15
Nodes (25): daysBetween(), JALALI_MONTHS, jalaliDayMonth(), toJalali(), getShelf(), idOf(), Pick, SeasonSheet (+17 more)

### Community 68 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 69 - "FlavorMap.tsx"
Cohesion: 0.09
Nodes (27): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, Answer (+19 more)

### Community 70 - "reports/data.ts"
Cohesion: 0.12
Nodes (22): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+14 more)

### Community 71 - "menu/[slug]/page.tsx"
Cohesion: 0.29
Nodes (13): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, ItemPage(), TAG_LABEL, findItem(), itemPath() (+5 more)

### Community 72 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 73 - "README.md"
Cohesion: 0.14
Nodes (13): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+5 more)

### Community 74 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "faNum"
Cohesion: 0.09
Nodes (40): faNum(), deleteSurveyAction(), setSurveyStatusAction(), Arrow(), blankQ(), Card(), CLOSES, Composer() (+32 more)

### Community 77 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.06
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "surveys/queries.ts"
Cohesion: 0.29
Nodes (8): metadata, revalidate, SurveysPage(), getOpenSurveys(), isSurveyOpen(), PublicQuestion, toPublicSurvey(), StoredQuestion

### Community 83 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (13): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement) (+5 more)

### Community 84 - "llms.ts"
Cohesion: 0.13
Nodes (21): GET(), revalidate, GET(), revalidate, MenuPage(), everything(), globalChange(), lastChange() (+13 more)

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

### Community 91 - "Hall"
Cohesion: 0.23
Nodes (4): clear(), Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "tehranDate"
Cohesion: 0.16
Nodes (16): tehranDate(), Board, BoardCategory, BoardItem, BoardShelf, getBoard(), offSeason(), dayFor() (+8 more)

### Community 96 - "[locale]/menu/page.tsx"
Cohesion: 0.09
Nodes (34): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+26 more)

### Community 97 - "Hall.ts"
Cohesion: 0.29
Nodes (6): Guest, GuestT, HALL_CHANNEL, HallState, GAMES, @colyseus/schema

### Community 98 - "passes.ts"
Cohesion: 0.10
Nodes (28): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+20 more)

### Community 99 - "@payloadcms/db-postgres"
Cohesion: 0.02
Nodes (8): FIX, key(), Layers, up(), down(), up(), migrations, @payloadcms/db-postgres

### Community 100 - "EngineRoom.tsx"
Cohesion: 0.13
Nodes (26): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+18 more)

### Community 101 - "engine/server.ts"
Cohesion: 0.15
Nodes (25): currentSessionId(), bootEngine(), storedModes(), withCeiling(), engineConfigured(), engineOwner(), ensureEngine(), guestMode() (+17 more)

### Community 102 - "MyCard.tsx"
Cohesion: 0.09
Nodes (28): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, Profile() (+20 more)

### Community 103 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 104 - "find.ts"
Cohesion: 0.12
Nodes (23): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Findable (+15 more)

### Community 105 - "demo-voices.ts"
Cohesion: 0.17
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+4 more)

### Community 107 - "persian.ts"
Cohesion: 0.19
Nodes (11): ARABIC_TO_PERSIAN, formatDayMonth(), jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), toLatinDigits() (+3 more)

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

### Community 112 - "skins.ts"
Cohesion: 0.18
Nodes (13): SkinPicker(), INKS, categorySkin(), FOLLOW_CATEGORY, FOLLOW_INK, INK_SKIN, isSkin(), itemSkin() (+5 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+29 more)

### Community 114 - "HomeInstall.tsx"
Cohesion: 0.18
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 116 - "WaysTable.tsx"
Cohesion: 0.15
Nodes (20): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+12 more)

### Community 117 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 118 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 119 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 120 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 122 - "Users.ts"
Cohesion: 0.22
Nodes (10): audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL, Users (+2 more)

### Community 123 - "session.ts"
Cohesion: 0.20
Nodes (15): dynamic, JournalRoom(), metadata, dynamic, metadata, MusicPage(), getWritingDesk(), idOf() (+7 more)

### Community 124 - "دفتر شیفت و حضور کافه"
Cohesion: 0.40
Nodes (4): آزمون محلی, برنامه کار, ثبت حضور و کارکرد, دفتر شیفت و حضور کافه

### Community 125 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 126 - "music-tags.test.ts"
Cohesion: 0.42
Nodes (8): ascii(), be32(), cat(), enc, frame(), id3(), jpeg, safe()

### Community 127 - "CupArt.tsx"
Cohesion: 0.32
Nodes (6): Bean(), Cube(), CupDiagram(), ING, TasteMeter(), INGREDIENTS

### Community 128 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 129 - "Picture.tsx"
Cohesion: 0.33
Nodes (5): sendCover(), fromFile(), PicturePicker(), send(), shrink()

### Community 130 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 132 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 133 - "SeasonLayer.tsx"
Cohesion: 0.33
Nodes (3): SeasonMini(), SeasonPiece, SEASON_LAYERS

### Community 137 - "season.spec.ts"
Cohesion: 0.29
Nodes (6): MONTH_THEMES, MORE, now, OFF, setSeason(), thisMonth

### Community 138 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 140 - "payload"
Cohesion: 0.11
Nodes (26): guardFields(), keysIn(), pausedKeys(), allow(), allowField(), holdsWorking(), isStaff(), nobody() (+18 more)

### Community 143 - "jalali.ts"
Cohesion: 0.26
Nodes (17): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+9 more)

### Community 148 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 152 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 153 - "counter/page.tsx"
Cohesion: 0.12
Nodes (21): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+13 more)

### Community 154 - "track"
Cohesion: 0.18
Nodes (14): metadata, NotFound(), flush(), flushTrack(), optedOut(), queue, sessionId(), track() (+6 more)

### Community 166 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 173 - "voice.spec.ts"
Cohesion: 0.40
Nodes (4): call(), created, photoFile, speak()

### Community 186 - "@playwright/test"
Cohesion: 0.07
Nodes (14): [path = '/', name = 'page'], pages, stamp, OWNED, codes, tag, adminApi(), BASE (+6 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.25
Nodes (7): امنیت، به زبان ساده, برنامه شیفت‌ها, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **52 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+47 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1158 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **13 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Stats.tsx`, `Gramophone.tsx`, `config.ts`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `attendanceActions.ts`, `security.ts`, `TicketBooth.tsx`, `TasksRoom.tsx`, `TableRoom.tsx`, `WritingDesk.tsx`, `RecordFlow.tsx`, `kit.tsx`, `[locale]/page.tsx`, `revalidate.ts`, `store.ts`, `counter/page.tsx`, `apps_web_src_payload_types`, `track`, `toFaDigits`, `ItemSheet.tsx`, `ItemRow.tsx`, `MenuExperience.tsx`, `VoiceRecorder.tsx`, `serverErrors.ts`, `react`, `Shell.tsx`, `SeasonFeature.tsx`, `counter/me/page.tsx`, `MenuDesk.tsx`, `src/constants.ts`, `proxy.ts`, `keys.ts`, `ShopWindow.tsx`, `ShiftRoom.tsx`, `site.ts`, `counter/actions.ts`, `shifts/page.tsx`, `web/package.json`, `state.ts`, `PhoneCorner.tsx`, `FlavorMap.tsx`, `menu/[slug]/page.tsx`, `faNum`, `next.config.ts`, `surveys/queries.ts`, `llms.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `SectionGate`, `[locale]/menu/page.tsx`, `passes.ts`, `EngineRoom.tsx`, `engine/server.ts`, `MyCard.tsx`, `WaysTable.tsx`, `InstagramShelf.tsx`, `engine/page.tsx`, `session.ts`?**
  _High betweenness centrality (0.237) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _52 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Stats.tsx`, `Picture.tsx`, `config.ts`, `Booth.tsx`, `MusicRoom.tsx`, `SeasonLayer.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `Gramophone.tsx`, `games.ts`, `TicketBooth.tsx`, `TasksRoom.tsx`, `TableRoom.tsx`, `PageLoading`, `WritingDesk.tsx`, `RecordFlow.tsx`, `kit.tsx`, `[locale]/page.tsx`, `store.ts`, `PricesRoom.tsx`, `track`, `toFaDigits`, `ItemSheet.tsx`, `MenuExperience.tsx`, `ItemRow.tsx`, `VoiceRecorder.tsx`, `Shell.tsx`, `trayStore.ts`, `SeasonFeature.tsx`, `counter/me/page.tsx`, `MenuDesk.tsx`, `src/constants.ts`, `ShopWindow.tsx`, `ShiftRoom.tsx`, `menu/queries.ts`, `counter/actions.ts`, `shifts/page.tsx`, `web/package.json`, `PhoneCorner.tsx`, `FlavorMap.tsx`, `menu/[slug]/page.tsx`, `SurveyResults.tsx`, `faNum`, `Insights.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `[locale]/menu/page.tsx`, `EngineRoom.tsx`, `MyCard.tsx`, `SignboardRoom.tsx`, `HomeInstall.tsx`, `WaysTable.tsx`, `engine/page.tsx`, `session.ts`?**
  _High betweenness centrality (0.136) - this node is a cross-community bridge._
- **Should `Booth.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08441558441558442 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._