# Graph Report - Abi Cafe - Shifts  (2026-12-07)

## Corpus Check
- 608 files · ~359,419 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 94 file(s) not represented in the graph (top: .css 81, (none) 9, .example 2)

## Summary
- 3842 nodes · 11371 edges · 161 communities (146 shown, 15 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 136 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a2bd7c01`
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
- games/actions.ts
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
- Hall
- trayStore.ts
- holds
- VoiceRecorder.tsx
- [locale]/layout.tsx
- MenuDesk.tsx
- Voices.ts
- proxy.ts
- tags.ts
- next
- PhoneCorner.tsx
- contracts/package.json
- compilerOptions
- ShiftRoom.tsx
- menu/queries.ts
- llms.ts
- session.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- reports/data.ts
- views.tsx
- web/package.json
- [locale]/voices/page.tsx
- menu/route.ts
- server-only
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- browser.sh
- @playwright/test
- faNum
- RecordFlow.tsx
- members/collections.ts
- season.ts
- kit.tsx
- کار تیمی (Team workflow guide)
- qr.ts
- update.sh
- Composer.tsx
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
- doors.ts
- backup.sh
- SectionGate
- ping/route.ts
- SeasonLayer.tsx
- track
- inkCenter.ts
- passes.ts
- read.mjs
- EngineRoom.tsx
- engine/server.ts
- MyCard.tsx
- pwa.ts
- instagram.ts
- Posts.ts
- devDependencies
- سرور آنلاین سایت (در حال ساخت)
- surveys/data.ts
- useInstall.ts
- dependencies
- اتاق‌ها (staff rooms, one per door)
- SignboardRoom.tsx
- realMenu.ts
- install.sh
- state.ts
- TicketBooth.tsx
- engine/page.tsx
- Architecture doc
- devDependencies
- boot.ts
- identity/access.ts
- SurveyDesk.tsx
- دفتر شیفت و حضور کافه
- surveys-and-seo.test.ts
- @payloadcms/db-postgres
- seed.ts
- ipad.cjs
- useToast
- HourPicks.tsx
- install-git-hooks.sh
- SurveyRunner.tsx
- tokens/src/index.ts
- cdn-mode.sh
- engine-setup.sh
- InstagramShelf.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- keys.ts
- about/page.tsx
- Booth
- CardStamp.tsx
- Morning daily job (archive board, expire sold-out, roll up stats)
- phone.cjs
- tables/data.ts
- demo-voices.ts
- scripts
- shot.mjs
- SheetSwipe.tsx
- Hall.ts
- react
- tehranDate
- persianText.ts
- counter-music.spec.ts
- voice.spec.ts
- SurveyResults.tsx
- games.spec.ts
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
- `Adding a staff area: key -> door -> room -> collection access` --semantically_similar_to--> `Adding future modules (store, artists, events, membership)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/architecture.md

## Import Cycles
- None detected.

## Communities (161 total, 15 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.11
Nodes (34): RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton(), Tab (+26 more)

### Community 3 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.09
Nodes (37): clean(), reorderRecordsAction(), saveRecordAction(), setLiveAction(), Cover(), Deck(), Dots(), Incoming (+29 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (41): dynamic, MePage(), metadata, MyCard(), codeHashOf(), CodeResult, CONSENT_VERSION, currentMember() (+33 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.08
Nodes (69): getPayloadClient, logoutAction(), saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+61 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (28): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+20 more)

### Community 8 - "attendanceActions.ts"
Cohesion: 0.08
Nodes (63): readAttendanceMonthAction(), readAttendanceQueueAction(), readClockAction(), readDutyPlansAction(), respond(), reviewAttendanceAction(), saveAttendanceFenceAction(), saveDutyPlanAction() (+55 more)

### Community 9 - "security.ts"
Cohesion: 0.10
Nodes (52): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+44 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (40): centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door(), go() (+32 more)

### Community 12 - "games/actions.ts"
Cohesion: 0.18
Nodes (17): issuePassesAction(), replacePassAction(), PassDoc, Ticket, ticketOf(), TicketState, issue(), oneMore() (+9 more)

### Community 13 - "ShopWindow.tsx"
Cohesion: 0.15
Nodes (20): Pick, Shelf, Window, glide(), PageMap(), Part, sectionLabel(), Status (+12 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.14
Nodes (26): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), CopyGlyph(), dayOf() (+18 more)

### Community 15 - "counter/page.tsx"
Cohesion: 0.14
Nodes (17): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+9 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (33): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+25 more)

### Community 19 - "DieCard.tsx"
Cohesion: 0.29
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 20 - "TodayBoard.tsx"
Cohesion: 0.13
Nodes (21): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Findable, findVoices() (+13 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.14
Nodes (19): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, getRecords(), HarborHero(), HERO_ART, HomeFlow() (+11 more)

### Community 22 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 23 - "shifts/actions.ts"
Cohesion: 0.07
Nodes (61): down(), up(), acceptCoverageAction(), change(), coverageNeedAction(), createTeamShiftsAction(), deleteAbsenceAction(), deleteShiftAction() (+53 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (36): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+28 more)

### Community 26 - "apps_web_src_payload_types"
Cohesion: 0.16
Nodes (25): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+17 more)

### Community 27 - "toFaDigits"
Cohesion: 0.10
Nodes (46): dynamic, metadata, ShiftPage(), toFaDigits(), Dropdown(), AttendanceClock(), tick(), AttendanceDays() (+38 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (34): Bean(), Cube(), CupDiagram(), ING, Steam(), TasteMeter(), useDragRail(), ArrowIcon() (+26 more)

### Community 29 - "MenuExperience.tsx"
Cohesion: 0.07
Nodes (51): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+43 more)

### Community 30 - "ItemRow.tsx"
Cohesion: 0.11
Nodes (40): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+32 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.20
Nodes (11): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+3 more)

### Community 32 - "apps_web_src_modules_counter_components_counter_module"
Cohesion: 0.14
Nodes (18): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, Eye(), JsFlag() (+10 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off) (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "persian.ts"
Cohesion: 0.21
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), toLatinDigits(), weekday (+2 more)

### Community 36 - "Rail.tsx"
Cohesion: 0.13
Nodes (29): dynamic, MePage(), metadata, badgesAction(), BadgeContext, Badges, FrameGate(), useBadges() (+21 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "counter/layout.tsx"
Cohesion: 0.12
Nodes (17): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+9 more)

### Community 39 - "jalali.ts"
Cohesion: 0.17
Nodes (26): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+18 more)

### Community 40 - "payload.config.ts"
Cohesion: 0.07
Nodes (32): onRequestError(), formatSlug(), slugField(), AnalyticsEvents, Authors, group, JournalCategories, Tags (+24 more)

### Community 41 - "Hall"
Cohesion: 0.21
Nodes (5): clear(), Guest, Hall, isReadyGame(), GuestClaims

### Community 42 - "trayStore.ts"
Cohesion: 0.19
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "holds"
Cohesion: 0.16
Nodes (19): holds(), canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule(), scheduleRead(), scheduleRequest(), shiftContext (+11 more)

### Community 44 - "VoiceRecorder.tsx"
Cohesion: 0.13
Nodes (26): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+18 more)

### Community 45 - "[locale]/layout.tsx"
Cohesion: 0.11
Nodes (23): generateMetadata(), SiteLayout(), viewport, defaultLocale, isLocale(), Locale, localeMeta, locales (+15 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (43): roomScrollBack(), roomScrollTo(), roomScrollY(), DeskShelf, blank(), Filters, GAPS, Has() (+35 more)

### Community 47 - "Voices.ts"
Cohesion: 0.15
Nodes (12): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+4 more)

### Community 48 - "proxy.ts"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 49 - "tags.ts"
Cohesion: 0.12
Nodes (29): fromFile(), empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4() (+21 more)

### Community 50 - "next"
Cohesion: 0.07
Nodes (53): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+45 more)

### Community 51 - "PhoneCorner.tsx"
Cohesion: 0.09
Nodes (30): Cassette(), BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE (+22 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "ShiftRoom.tsx"
Cohesion: 0.08
Nodes (60): calendarDay(), add(), CalendarEntry, calendarGroups(), CalendarRow(), hourText(), Props, DayBook() (+52 more)

### Community 55 - "menu/queries.ts"
Cohesion: 0.07
Nodes (35): NEW, SkinPicker(), ChoiceGroupVM, TAG_LABEL, SeasonPick, DIET_TAGS, DietTag, HOUR_RE (+27 more)

### Community 56 - "llms.ts"
Cohesion: 0.16
Nodes (14): GET(), revalidate, GET(), revalidate, CITY_NAMES, DAY_MAP, NOT_TO_CONFUSE, SITE_ID (+6 more)

### Community 57 - "session.ts"
Cohesion: 0.13
Nodes (36): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+28 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "reports/data.ts"
Cohesion: 0.12
Nodes (22): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+14 more)

### Community 60 - "views.tsx"
Cohesion: 0.11
Nodes (23): Desk, DeskCategory, DeskItem, HOURS, Option, QUARTERS, TimePick(), usePhone() (+15 more)

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 62 - "[locale]/voices/page.tsx"
Cohesion: 0.25
Nodes (7): metadata, revalidate, VoicesPage(), ORG_ID, getPublicVoices(), photoOf(), playCounts()

### Community 63 - "menu/route.ts"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "server-only"
Cohesion: 0.18
Nodes (18): ORIGIN, relativeUrl(), getStoryBody(), getWritingDesk(), idOf(), Sheet, DeskImage, getDesk() (+10 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 67 - "@playwright/test"
Cohesion: 0.10
Nodes (11): pages, OWNED, adminApi(), BASE, isOn(), KEEPER, settled(), ROOMS (+3 more)

### Community 68 - "faNum"
Cohesion: 0.16
Nodes (20): faNum(), Sheet(), CategoryEditor(), AnnounceSheet(), Entry, Group, IDEAS, initial() (+12 more)

### Community 69 - "RecordFlow.tsx"
Cohesion: 0.13
Nodes (21): metadata, RecordPage(), LABEL_STEPS, Photo, RecordFlow(), shrinkPhoto(), Stage, STEPS (+13 more)

### Community 70 - "members/collections.ts"
Cohesion: 0.18
Nodes (9): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, VoicePhotos (+1 more)

### Community 71 - "season.ts"
Cohesion: 0.16
Nodes (24): daysBetween(), jalaliDayMonth(), tehranDate(), getShelf(), idOf(), SeasonSheet, thumb(), fa() (+16 more)

### Community 72 - "kit.tsx"
Cohesion: 0.21
Nodes (12): ExitIcon(), Leave(), LogoutKey(), faMoney(), Toast, useDialog(), fresh(), newOption() (+4 more)

### Community 73 - "کار تیمی (Team workflow guide)"
Cohesion: 0.15
Nodes (14): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+6 more)

### Community 74 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "Composer.tsx"
Cohesion: 0.13
Nodes (24): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove(), save() (+16 more)

### Community 77 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.06
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "[locale]/menu/page.tsx"
Cohesion: 0.12
Nodes (29): robots(), MEAL_LABEL, MenuPage(), revalidate, generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate (+21 more)

### Community 81 - "next.config.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "Tapes.tsx"
Cohesion: 0.11
Nodes (36): formatDayMonth(), formatDuration(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice (+28 more)

### Community 83 - "contracts/src/index.ts"
Cohesion: 0.07
Nodes (29): token(), until(), wait(), states, fakeReq(), revalidateSite, runAfterChange(), ANALYTICS_EVENTS (+21 more)

### Community 84 - "seo-round2.test.ts"
Cohesion: 0.15
Nodes (19): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+11 more)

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

### Community 91 - "doors.ts"
Cohesion: 0.15
Nodes (16): ClosedRoom(), dynamic, metadata, PersonVM, Door, doorsFor(), fa(), tableScansSince() (+8 more)

### Community 93 - "SectionGate"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 96 - "track"
Cohesion: 0.17
Nodes (15): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+7 more)

### Community 97 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 98 - "passes.ts"
Cohesion: 0.11
Nodes (26): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+18 more)

### Community 99 - "read.mjs"
Cohesion: 0.19
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 100 - "EngineRoom.tsx"
Cohesion: 0.12
Nodes (27): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+19 more)

### Community 101 - "engine/server.ts"
Cohesion: 0.19
Nodes (16): currentSessionId(), DEFAULT_MODES, device(), engineConfigured(), log(), OWNER(), same(), SESSION_MINUTES (+8 more)

### Community 102 - "MyCard.tsx"
Cohesion: 0.10
Nodes (23): CardFace(), ERRORS, Profile(), pick(), SignIn(), send(), verify(), since() (+15 more)

### Community 103 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 104 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 105 - "Posts.ts"
Cohesion: 0.14
Nodes (14): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+6 more)

### Community 107 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "surveys/data.ts"
Cohesion: 0.19
Nodes (16): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+8 more)

### Community 110 - "useInstall.ts"
Cohesion: 0.19
Nodes (12): tehranDayLine(), clock(), HomeInstall(), INSIDE, InstallApp(), LABEL, InstallPrompt, InstallState (+4 more)

### Community 111 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 112 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+29 more)

### Community 114 - "realMenu.ts"
Cohesion: 0.14
Nodes (7): DRAWN, brand, fs, out, path, sharp, waves

### Community 116 - "state.ts"
Cohesion: 0.23
Nodes (11): manifest(), CounterMode, GuestMode, SectionId, offSections(), counterModeNow(), G, guestModeNow() (+3 more)

### Community 117 - "TicketBooth.tsx"
Cohesion: 0.21
Nodes (15): revokePassAction(), at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip(), QrGlyph() (+7 more)

### Community 118 - "engine/page.tsx"
Cohesion: 0.16
Nodes (17): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+9 more)

### Community 119 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 120 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 121 - "boot.ts"
Cohesion: 0.29
Nodes (11): bootEngine(), forcedOff(), storedModes(), withCeiling(), SECTIONS, ensureEngine(), loadEngine(), readStoredModes() (+3 more)

### Community 122 - "identity/access.ts"
Cohesion: 0.10
Nodes (24): allow(), allowField(), holdsWorking(), isStaff(), nobody(), staffField(), userOf(), ownerOrKeeper() (+16 more)

### Community 123 - "SurveyDesk.tsx"
Cohesion: 0.19
Nodes (13): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+5 more)

### Community 124 - "دفتر شیفت و حضور کافه"
Cohesion: 0.40
Nodes (4): آزمون محلی, برنامه کار, ثبت حضور و کارکرد, دفتر شیفت و حضور کافه

### Community 125 - "surveys-and-seo.test.ts"
Cohesion: 0.16
Nodes (12): cafeJsonLd(), Embed(), parseEmbed(), Provider, BlockNode, converters(), FigureFields, GalleryFields (+4 more)

### Community 126 - "@payloadcms/db-postgres"
Cohesion: 0.02
Nodes (8): FIX, key(), Layers, up(), down(), up(), migrations, @payloadcms/db-postgres

### Community 127 - "seed.ts"
Cohesion: 0.14
Nodes (19): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+11 more)

### Community 128 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 129 - "useToast"
Cohesion: 0.21
Nodes (11): Body(), ForYou(), mark(), NameEditor(), PenIcon(), useToast(), markNoteAction(), clock (+3 more)

### Community 130 - "HourPicks.tsx"
Cohesion: 0.21
Nodes (7): HourGlyph(), HourPicks(), Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote()

### Community 132 - "SurveyRunner.tsx"
Cohesion: 0.11
Nodes (26): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), FirstAsk() (+18 more)

### Community 133 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 137 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 138 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 139 - "keys.ts"
Cohesion: 0.08
Nodes (28): dynamic, KeysPage(), metadata, guardFields(), onThisSite(), offKeys(), audit, guardDelete() (+20 more)

### Community 140 - "about/page.tsx"
Cohesion: 0.29
Nodes (7): AboutPage(), generateMetadata(), revalidate, DAY_FA, OpeningHours(), getPriceRange, getSiteSettings

### Community 142 - "Booth"
Cohesion: 0.22
Nodes (8): Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo(), byDay()

### Community 143 - "CardStamp.tsx"
Cohesion: 0.33
Nodes (6): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), MEMBER_HINT_COOKIE

### Community 144 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 145 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 146 - "tables/data.ts"
Cohesion: 0.38
Nodes (6): Drizzle, getTables(), qrSvg(), Row, TablesBoard, tableUrl()

### Community 147 - "demo-voices.ts"
Cohesion: 0.13
Nodes (14): Item, MEALS, Demo, DEMOS, dirname, hum(), ref(), run() (+6 more)

### Community 148 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 150 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 151 - "Hall.ts"
Cohesion: 0.33
Nodes (5): GuestT, HallState, Invite, GAMES, @colyseus/schema

### Community 153 - "tehranDate"
Cohesion: 0.12
Nodes (22): dynamic, metadata, TasksPage(), Kind, NoteIcon(), TaskIcon(), TasksRoom(), remove() (+14 more)

### Community 154 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 156 - "voice.spec.ts"
Cohesion: 0.40
Nodes (4): call(), created, photoFile, speak()

### Community 157 - "SurveyResults.tsx"
Cohesion: 0.70
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1166 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **15 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Stats.tsx`, `useToast`, `HourPicks.tsx`, `Gramophone.tsx`, `SurveyRunner.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `MusicRoom.tsx`, `security.ts`, `attendanceActions.ts`, `keys.ts`, `about/page.tsx`, `games/actions.ts`, `ShopWindow.tsx`, `counter/page.tsx`, `TableRoom.tsx`, `CardStamp.tsx`, `WritingDesk.tsx`, `DieCard.tsx`, `[locale]/page.tsx`, `WaysTable.tsx`, `shifts/actions.ts`, `react`, `tehranDate`, `apps_web_src_payload_types`, `toFaDigits`, `ItemSheet.tsx`, `MenuExperience.tsx`, `ItemRow.tsx`, `apps_web_src_modules_counter_components_counter_module`, `Rail.tsx`, `counter/layout.tsx`, `payload.config.ts`, `VoiceRecorder.tsx`, `[locale]/layout.tsx`, `MenuDesk.tsx`, `proxy.ts`, `InstagramShelf.tsx`, `PhoneCorner.tsx`, `menu/queries.ts`, `session.ts`, `views.tsx`, `web/package.json`, `[locale]/voices/page.tsx`, `menu/route.ts`, `RecordFlow.tsx`, `[locale]/menu/page.tsx`, `next.config.ts`, `Tapes.tsx`, `seo-round2.test.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `doors.ts`, `SectionGate`, `track`, `passes.ts`, `EngineRoom.tsx`, `engine/server.ts`, `MyCard.tsx`, `state.ts`, `TicketBooth.tsx`, `engine/page.tsx`, `SurveyDesk.tsx`?**
  _High betweenness centrality (0.228) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _52 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Stats.tsx`, `useToast`, `Booth.tsx`, `HourPicks.tsx`, `MusicRoom.tsx`, `Gramophone.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SurveyRunner.tsx`, `games.ts`, `about/page.tsx`, `ShopWindow.tsx`, `TableRoom.tsx`, `counter/page.tsx`, `CardStamp.tsx`, `PageLoading`, `WritingDesk.tsx`, `DieCard.tsx`, `[locale]/page.tsx`, `WaysTable.tsx`, `SheetSwipe.tsx`, `PricesRoom.tsx`, `tehranDate`, `toFaDigits`, `ItemSheet.tsx`, `MenuExperience.tsx`, `ItemRow.tsx`, `SurveyResults.tsx`, `apps_web_src_modules_counter_components_counter_module`, `Rail.tsx`, `counter/layout.tsx`, `jalali.ts`, `trayStore.ts`, `VoiceRecorder.tsx`, `[locale]/layout.tsx`, `MenuDesk.tsx`, `next`, `PhoneCorner.tsx`, `ShiftRoom.tsx`, `session.ts`, `views.tsx`, `web/package.json`, `faNum`, `RecordFlow.tsx`, `kit.tsx`, `Composer.tsx`, `Insights.tsx`, `[locale]/menu/page.tsx`, `Tapes.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `SeasonLayer.tsx`, `track`, `EngineRoom.tsx`, `MyCard.tsx`, `useInstall.ts`, `SignboardRoom.tsx`, `TicketBooth.tsx`, `engine/page.tsx`, `SurveyDesk.tsx`, `surveys-and-seo.test.ts`?**
  _High betweenness centrality (0.133) - this node is a cross-community bridge._
- **Should `Booth.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11184939091915837 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._