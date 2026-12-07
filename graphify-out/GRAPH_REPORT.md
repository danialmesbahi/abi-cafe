# Graph Report - Abi Cafe - Shifts  (2026-12-07)

## Corpus Check
- 606 files · ~358,795 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 94 file(s) not represented in the graph (top: .css 81, (none) 9, .example 2)

## Summary
- 3838 nodes · 11358 edges · 145 communities (133 shown, 12 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 136 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d757bcee`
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
- ShopWindow.tsx
- TableRoom.tsx
- counter/page.tsx
- compilerOptions
- PageLoading
- WritingDesk.tsx
- DieCard.tsx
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
- jalali.ts
- payload.config.ts
- Hall.ts
- trayStore.ts
- holds
- VoiceRecorder.tsx
- config.ts
- MenuDesk.tsx
- Voices.ts
- proxy.ts
- tags.ts
- next
- Posts.ts
- contracts/package.json
- compilerOptions
- ShiftRoom.tsx
- menu/queries.ts
- llms.ts
- session.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- player.ts
- views.tsx
- web/package.json
- site.ts
- menu/route.ts
- relativeUrl
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- browser.sh
- @playwright/test
- store.ts
- RecordFlow.tsx
- members/collections.ts
- season.ts
- menu/actions.ts
- کار تیمی (Team workflow guide)
- qr.ts
- update.sh
- faNum
- طرح پروفایل مهمان‌ها («کارت آبی»)
- Insights.tsx
- Dooz
- [locale]/menu/page.tsx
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
- codes.ts
- backup.sh
- SectionGate
- ping/route.ts
- SeasonFeature.tsx
- track
- inkCenter.ts
- passes.ts
- read.mjs
- EngineRoom.tsx
- engine/server.ts
- MyCard.tsx
- pwa.ts
- GamesApp.tsx
- content/blocks.ts
- devDependencies
- سرور آنلاین سایت (در حال ساخت)
- 20261031_015100_v26_cup_layers.ts
- useInstall.ts
- dependencies
- اتاق‌ها (staff rooms, one per door)
- SignboardRoom.tsx
- realMenu.ts
- install.sh
- state.ts
- import-music.ts
- engine/page.tsx
- Architecture doc
- devDependencies
- loadEngine
- holds
- دفتر شیفت و حضور کافه
- @payloadcms/db-postgres
- seed.ts
- ipad.cjs
- CafeTables.ts
- install-git-hooks.sh
- surveys/queries.ts
- tokens/src/index.ts
- cdn-mode.sh
- engine-setup.sh
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- keys.ts
- demo-voices.ts
- scripts
- shot.mjs
- SheetSwipe.tsx
- tehranDate
- serverErrors.ts
- scripts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 179 edges
2. `toFaDigits()` - 154 edges
3. `next` - 142 edges
4. `react` - 121 edges
5. `actor()` - 91 edges
6. `faNum()` - 74 edges
7. `say()` - 69 edges
8. `payload` - 56 edges
9. `@payloadcms/db-postgres` - 52 edges
10. `ShiftRoom()` - 49 edges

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

## Communities (145 total, 12 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.06
Nodes (67): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+59 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.14
Nodes (26): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+18 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.07
Nodes (50): formatDuration(), Toast, useDialog(), RATES, useAudio(), VoiceAudio, Back(), Bars() (+42 more)

### Community 3 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (43): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction(), TONES (+35 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (37): DELETE(), dynamic, GET(), POST(), dynamic, MePage(), metadata, codeHashOf() (+29 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.11
Nodes (50): getPayloadClient, saveWindowAction(), deleteCategoryAction(), deleteItemAction(), deleteShelfAction(), first(), saveCategoryAction(), saveItemAction() (+42 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (32): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+24 more)

### Community 8 - "attendanceActions.ts"
Cohesion: 0.07
Nodes (67): readAttendanceMonthAction(), readAttendanceQueueAction(), readCashierCodeAction(), readDutyPlansAction(), respond(), reviewAttendanceAction(), saveAttendanceFenceAction(), saveDutyPlanAction() (+59 more)

### Community 9 - "security.ts"
Cohesion: 0.11
Nodes (40): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), dynamic (+32 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.10
Nodes (33): Invite, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+25 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): SECURE_COOKIES, issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf() (+24 more)

### Community 13 - "ShopWindow.tsx"
Cohesion: 0.13
Nodes (25): daysBetween(), getShelf(), idOf(), Pick, SeasonSheet, Shelf, thumb(), Window (+17 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.10
Nodes (33): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), Drizzle, getTables() (+25 more)

### Community 15 - "counter/page.tsx"
Cohesion: 0.09
Nodes (26): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+18 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (34): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+26 more)

### Community 19 - "DieCard.tsx"
Cohesion: 0.26
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 20 - "TodayBoard.tsx"
Cohesion: 0.13
Nodes (22): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Findable (+14 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.11
Nodes (22): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, ON_GRAMOPHONE, getRecords(), RecordVM, HarborHero() (+14 more)

### Community 22 - "WaysTable.tsx"
Cohesion: 0.14
Nodes (19): instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone(), Tile() (+11 more)

### Community 23 - "shifts/actions.ts"
Cohesion: 0.09
Nodes (40): down(), up(), acceptCoverageAction(), change(), coverageNeedAction(), deleteAbsenceAction(), deleteShiftAction(), saveAbsenceAction() (+32 more)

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
Nodes (39): toFaDigits(), Dropdown(), readClockAction(), stampAttendanceAction(), AttendanceClock(), submit(), tick(), AttendanceDays() (+31 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.08
Nodes (36): Steam(), useDragRail(), DISC_ART, ITEM_ART, ItemPage(), TAG_LABEL, ArrowIcon(), CheckIcon() (+28 more)

### Community 29 - "MenuExperience.tsx"
Cohesion: 0.06
Nodes (55): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+47 more)

### Community 30 - "ItemRow.tsx"
Cohesion: 0.14
Nodes (31): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+23 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "apps_web_src_modules_counter_components_counter_module"
Cohesion: 0.13
Nodes (21): MePage(), LoginResult, PasswordResult, Eye(), JsFlag(), ExitIcon(), Leave(), LogoutKey() (+13 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (10): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+2 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "persian.ts"
Cohesion: 0.21
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), toLatinDigits(), weekday (+2 more)

### Community 36 - "Rail.tsx"
Cohesion: 0.08
Nodes (39): dynamic, LoginPage(), metadata, safeNext(), dynamic, metadata, badgesAction(), BadgeContext (+31 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.07
Nodes (47): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), Album() (+39 more)

### Community 38 - "counter/layout.tsx"
Cohesion: 0.09
Nodes (30): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+22 more)

### Community 39 - "jalali.ts"
Cohesion: 0.16
Nodes (25): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+17 more)

### Community 40 - "payload.config.ts"
Cohesion: 0.08
Nodes (26): clean(), KEEP, onCollection(), onGlobal(), persianText(), AnalyticsEvents, Authors, group (+18 more)

### Community 41 - "Hall.ts"
Cohesion: 0.11
Nodes (15): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, token() (+7 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.17
Nodes (19): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+11 more)

### Community 43 - "holds"
Cohesion: 0.16
Nodes (19): holds(), canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule(), scheduleRead(), scheduleRequest(), shiftContext (+11 more)

### Community 44 - "VoiceRecorder.tsx"
Cohesion: 0.09
Nodes (39): getSource(), FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE (+31 more)

### Community 45 - "config.ts"
Cohesion: 0.22
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.09
Nodes (31): faMoney(), Filters, GAPS, Has(), HasIcon, ING, INK_HEX, ItemPanel() (+23 more)

### Community 47 - "Voices.ts"
Cohesion: 0.12
Nodes (16): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+8 more)

### Community 48 - "proxy.ts"
Cohesion: 0.23
Nodes (12): sectionOfPath(), guestModeNow(), modesNow(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders() (+4 more)

### Community 49 - "tags.ts"
Cohesion: 0.13
Nodes (28): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile() (+20 more)

### Community 50 - "next"
Cohesion: 0.06
Nodes (53): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+45 more)

### Community 51 - "Posts.ts"
Cohesion: 0.11
Nodes (16): Item, MEALS, formatSlug(), slugField(), DAILY, MenuItems, PriceChanges, Priced (+8 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "ShiftRoom.tsx"
Cohesion: 0.06
Nodes (78): createTeamShiftsAction(), calendarDay(), add(), CalendarEntry, calendarGroups(), CalendarRow(), hourText(), Props (+70 more)

### Community 55 - "menu/queries.ts"
Cohesion: 0.08
Nodes (32): NEW, SkinPicker(), ChoiceGroupVM, DietTag, EMBLEMS, HOUR_RE, Ingredient, Ink (+24 more)

### Community 56 - "llms.ts"
Cohesion: 0.12
Nodes (18): GET(), revalidate, GET(), revalidate, AboutPage(), generateMetadata(), revalidate, NOT_TO_CONFUSE (+10 more)

### Community 57 - "session.ts"
Cohesion: 0.11
Nodes (42): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction() (+34 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.16
Nodes (20): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+12 more)

### Community 59 - "player.ts"
Cohesion: 0.16
Nodes (21): AudioKind, el(), getAnalyser(), idle(), initial, listeners, nextTrack(), Playable (+13 more)

### Community 60 - "views.tsx"
Cohesion: 0.14
Nodes (19): HOURS, Option, QUARTERS, TimePick(), usePhone(), BadgesView(), clamp(), Drag (+11 more)

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (25): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+17 more)

### Community 62 - "site.ts"
Cohesion: 0.16
Nodes (16): robots(), metadata, revalidate, VoicesPage(), INDEXNOW_KEY, pending, pingIndexNow(), send() (+8 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "relativeUrl"
Cohesion: 0.15
Nodes (20): dynamic, metadata, MusicPage(), relativeUrl(), getStoryBody(), getWritingDesk(), idOf(), Sheet (+12 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 67 - "@playwright/test"
Cohesion: 0.07
Nodes (14): pages, stamp, OWNED, codes, phone(), tag, adminApi(), BASE (+6 more)

### Community 68 - "store.ts"
Cohesion: 0.16
Nodes (15): dynamic, metadata, ShiftPage(), tehranDate(), tehranDayLine(), AttendanceDesk(), Params, MonthSection (+7 more)

### Community 69 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (27): metadata, RecordPage(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+19 more)

### Community 70 - "members/collections.ts"
Cohesion: 0.14
Nodes (11): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+3 more)

### Community 71 - "season.ts"
Cohesion: 0.15
Nodes (24): JALALI_MONTHS, jalaliDayMonth(), toJalali(), fa(), LENGTHS, SeasonDraft, SeasonPicker(), SeasonsView() (+16 more)

### Community 72 - "menu/actions.ts"
Cohesion: 0.07
Nodes (31): CategoryDraft, CategoryDraftInput, Flags, ItemDraft, ItemDraftInput, money, reorderCategoriesAction(), reorderItemsAction() (+23 more)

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
Cohesion: 0.06
Nodes (54): faNum(), Sheet(), CategoryEditor(), Arrow(), blankQ(), Card(), CLOSES, Composer() (+46 more)

### Community 77 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.06
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "[locale]/menu/page.tsx"
Cohesion: 0.16
Nodes (22): generateMetadata(), MEAL_LABEL, MenuPage(), revalidate, generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate (+14 more)

### Community 81 - "next.config.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "Tapes.tsx"
Cohesion: 0.07
Nodes (60): formatDayMonth(), Browse(), Finding, RowFace(), START, Cassette(), BODY, cord() (+52 more)

### Community 83 - "contracts/src/index.ts"
Cohesion: 0.12
Nodes (15): ANALYTICS_EVENTS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, memberCodeSchema, MemberProfileInput, memberVerifySchema (+7 more)

### Community 84 - "seo-round2.test.ts"
Cohesion: 0.12
Nodes (21): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+13 more)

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
Nodes (13): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+5 more)

### Community 91 - "codes.ts"
Cohesion: 0.28
Nodes (9): deviceOf(), dynamic, POST(), cachedStates(), keepStates(), attribute(), tableStates(), TableState (+1 more)

### Community 93 - "SectionGate"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "SeasonFeature.tsx"
Cohesion: 0.15
Nodes (15): Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two() (+7 more)

### Community 96 - "track"
Cohesion: 0.16
Nodes (16): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), optedOut(), queue (+8 more)

### Community 97 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 98 - "passes.ts"
Cohesion: 0.14
Nodes (21): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+13 more)

### Community 99 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 100 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (22): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+14 more)

### Community 101 - "engine/server.ts"
Cohesion: 0.23
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 102 - "MyCard.tsx"
Cohesion: 0.07
Nodes (38): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, MyCard() (+30 more)

### Community 103 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 104 - "GamesApp.tsx"
Cohesion: 0.14
Nodes (18): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+10 more)

### Community 105 - "content/blocks.ts"
Cohesion: 0.29
Nodes (6): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock

### Community 107 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 110 - "useInstall.ts"
Cohesion: 0.24
Nodes (9): clock(), HomeInstall(), INSIDE, InstallPrompt, InstallState, subs, subscribe(), tell() (+1 more)

### Community 111 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 112 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.13
Nodes (15): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), DailyStats (nightly rollup of raw events), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export) (+7 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+29 more)

### Community 114 - "realMenu.ts"
Cohesion: 0.08
Nodes (14): DRAWN, vite-tsconfig-paths, brand, fs, out, path, sharp, waves (+6 more)

### Community 116 - "state.ts"
Cohesion: 0.17
Nodes (18): manifest(), bootEngine(), forcedOff(), storedModes(), withCeiling(), COUNTER_MODES, CounterMode, DEFAULT_MODES (+10 more)

### Community 117 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 118 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 119 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 120 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 121 - "loadEngine"
Cohesion: 0.60
Nodes (5): ensureEngine(), loadEngine(), readStoredModes(), writeMode(), snapshot

### Community 122 - "holds"
Cohesion: 0.10
Nodes (29): audit, Posts, pausedKeys(), allow(), allowField(), holdsWorking(), isStaff(), nobody() (+21 more)

### Community 124 - "دفتر شیفت و حضور کافه"
Cohesion: 0.40
Nodes (4): آزمون محلی, برنامه کار, ثبت حضور و کارکرد, دفتر شیفت و حضور کافه

### Community 126 - "@payloadcms/db-postgres"
Cohesion: 0.02
Nodes (5): down(), up(), migrations, inside, @payloadcms/db-postgres

### Community 127 - "seed.ts"
Cohesion: 0.14
Nodes (19): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+11 more)

### Community 128 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 129 - "CafeTables.ts"
Cohesion: 0.32
Nodes (6): forgetTableCodes(), CafeTables, CODE_RE, STATE_LABEL, TABLE_NAME_MAX, TABLE_STATES

### Community 132 - "surveys/queries.ts"
Cohesion: 0.22
Nodes (11): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+3 more)

### Community 133 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 138 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 139 - "keys.ts"
Cohesion: 0.17
Nodes (12): guardFields(), keysIn(), offKeys(), grantedKeys(), KEY_NAMES, keysOf(), LEGACY_ROLE_KEYS, PresetName (+4 more)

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
Cohesion: 0.12
Nodes (23): dynamic, metadata, TasksPage(), Kind, NoteIcon(), TaskIcon(), TasksRoom(), remove() (+15 more)

### Community 166 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.25
Nodes (7): امنیت، به زبان ساده, برنامه شیفت‌ها, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **52 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+47 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1165 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Stats.tsx`, `Gramophone.tsx`, `surveys/queries.ts`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `MusicRoom.tsx`, `security.ts`, `attendanceActions.ts`, `TicketBooth.tsx`, `ShopWindow.tsx`, `TableRoom.tsx`, `counter/page.tsx`, `WritingDesk.tsx`, `DieCard.tsx`, `[locale]/page.tsx`, `WaysTable.tsx`, `shifts/actions.ts`, `tehranDate`, `apps_web_src_payload_types`, `toFaDigits`, `ItemSheet.tsx`, `MenuExperience.tsx`, `ItemRow.tsx`, `apps_web_src_modules_counter_components_counter_module`, `Rail.tsx`, `serverErrors.ts`, `counter/layout.tsx`, `instagramFeed.ts`, `VoiceRecorder.tsx`, `config.ts`, `MenuDesk.tsx`, `proxy.ts`, `ShiftRoom.tsx`, `llms.ts`, `session.ts`, `views.tsx`, `web/package.json`, `site.ts`, `menu/route.ts`, `relativeUrl`, `store.ts`, `RecordFlow.tsx`, `menu/actions.ts`, `faNum`, `[locale]/menu/page.tsx`, `next.config.ts`, `Tapes.tsx`, `seo-round2.test.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `SectionGate`, `SeasonFeature.tsx`, `track`, `passes.ts`, `EngineRoom.tsx`, `engine/server.ts`, `MyCard.tsx`, `GamesApp.tsx`, `state.ts`, `engine/page.tsx`?**
  _High betweenness centrality (0.228) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _52 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Stats.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.056842105263157895 - nodes in this community are weakly interconnected._
- **Why does `react` connect `trayStore.ts` to `Stats.tsx`, `Gramophone.tsx`, `Booth.tsx`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `games.ts`, `TicketBooth.tsx`, `ShopWindow.tsx`, `TableRoom.tsx`, `counter/page.tsx`, `PageLoading`, `WritingDesk.tsx`, `DieCard.tsx`, `[locale]/page.tsx`, `WaysTable.tsx`, `shifts/actions.ts`, `SheetSwipe.tsx`, `PricesRoom.tsx`, `tehranDate`, `toFaDigits`, `ItemSheet.tsx`, `MenuExperience.tsx`, `ItemRow.tsx`, `apps_web_src_modules_counter_components_counter_module`, `Rail.tsx`, `counter/layout.tsx`, `jalali.ts`, `VoiceRecorder.tsx`, `MenuDesk.tsx`, `next`, `ShiftRoom.tsx`, `llms.ts`, `session.ts`, `player.ts`, `views.tsx`, `web/package.json`, `relativeUrl`, `RecordFlow.tsx`, `faNum`, `Insights.tsx`, `Tapes.tsx`, `seo-round2.test.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `SeasonFeature.tsx`, `track`, `EngineRoom.tsx`, `MyCard.tsx`, `GamesApp.tsx`, `useInstall.ts`, `SignboardRoom.tsx`, `engine/page.tsx`?**
  _High betweenness centrality (0.115) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14193548387096774 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._