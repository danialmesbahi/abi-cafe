# Graph Report - Abi Cafe - Shifts  (2026-12-05)

## Corpus Check
- 606 files · ~358,574 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 94 file(s) not represented in the graph (top: .css 81, (none) 9, .example 2)

## Summary
- 3836 nodes · 11356 edges · 153 communities (141 shown, 12 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 136 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `12baf1d3`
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
- persian.ts
- Rail.tsx
- instagramFeed.ts
- counter/layout.tsx
- doors.ts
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
- [locale]/menu/page.tsx
- session.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- reports/data.ts
- room.spec.ts
- web/package.json
- instagram.ts
- menu/route.ts
- server-only
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- browser.sh
- @playwright/test
- store.ts
- RecordFlow.tsx
- surveys/data.ts
- relativeUrl
- skins.ts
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
- SeasonFeature.tsx
- track
- inkCenter.ts
- ref_vitest
- read.mjs
- EngineRoom.tsx
- engine/server.ts
- MyCard.tsx
- pwa.ts
- [locale]/games/page.tsx
- RichText.tsx
- devDependencies
- سرور آنلاین سایت (در حال ساخت)
- SurveyResults.tsx
- useInstall.ts
- dependencies
- اتاق‌ها (staff rooms, one per door)
- SignboardRoom.tsx
- realMenu.ts
- install.sh
- engine.test.ts
- import-music.ts
- engine/page.tsx
- Architecture doc
- devDependencies
- journal/blocks.ts
- holds
- fonts.ts
- دفتر شیفت و حضور کافه
- InstagramShelf.tsx
- @payloadcms/db-postgres
- seed.ts
- ipad.cjs
- CafeTables.ts
- music-tags.test.ts
- install-git-hooks.sh
- SurveyRunner.tsx
- tokens/src/index.ts
- cdn-mode.sh
- engine-setup.sh
- app-icon.cjs
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- keys.ts
- Picture.tsx
- ranges.ts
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

## Communities (153 total, 12 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.07
Nodes (52): NameEditor(), PenIcon(), Toast, useToast(), decideVoiceAction(), eraseVoiceAction(), STATUSES, voiceDetailsAction() (+44 more)

### Community 3 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.10
Nodes (29): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+21 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (37): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar (+29 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (59): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, getStoryBody() (+51 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (27): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar() (+19 more)

### Community 8 - "attendanceActions.ts"
Cohesion: 0.07
Nodes (56): down(), up(), readAttendanceMonthAction(), readAttendanceQueueAction(), readCashierCodeAction(), readDutyPlansAction(), respond(), CashierDisplay() (+48 more)

### Community 9 - "security.ts"
Cohesion: 0.09
Nodes (54): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), dynamic (+46 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (41): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+33 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.10
Nodes (34): SECURE_COOKIES, issuePassesAction(), replacePassAction(), revokePassAction(), PassDoc, Ticket, ticketOf(), TicketState (+26 more)

### Community 13 - "home/data.ts"
Cohesion: 0.05
Nodes (82): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+74 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.10
Nodes (34): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), Drizzle, getTables() (+26 more)

### Community 15 - "payload"
Cohesion: 0.15
Nodes (17): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+9 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.18
Nodes (18): newKey(), Desk, blank(), BlockView(), dayOf(), domToRuns(), Editable(), Editor() (+10 more)

### Community 19 - "FlavorMap.tsx"
Cohesion: 0.08
Nodes (27): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, Answer (+19 more)

### Community 20 - "TodayBoard.tsx"
Cohesion: 0.07
Nodes (40): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Sheet(), Board (+32 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (19): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, HarborHero(), HERO_ART, HomeFlow(), Slotted (+11 more)

### Community 22 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 23 - "shifts/actions.ts"
Cohesion: 0.12
Nodes (35): down(), up(), acceptCoverageAction(), change(), coverageNeedAction(), createTeamShiftsAction(), deleteAbsenceAction(), deleteShiftAction() (+27 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (39): toLatinDigits(), getPriceBook(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant (+31 more)

### Community 26 - "apps_web_src_payload_types"
Cohesion: 0.16
Nodes (23): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, JournalPage() (+15 more)

### Community 27 - "toFaDigits"
Cohesion: 0.10
Nodes (46): toFaDigits(), Dropdown(), HOURS, QUARTERS, TimePick(), usePhone(), readClockAction(), reviewAttendanceAction() (+38 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (33): Steam(), useDragRail(), DISC_ART, ITEM_ART, ItemPage(), TAG_LABEL, ArrowIcon(), CheckIcon() (+25 more)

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
Cohesion: 0.18
Nodes (14): LoginResult, PasswordResult, Eye(), JsFlag(), LockIcon(), NewLockIcon(), NightField(), PasswordInput() (+6 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (10): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+2 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "persian.ts"
Cohesion: 0.15
Nodes (13): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), weekday, slugify() (+5 more)

### Community 36 - "Rail.tsx"
Cohesion: 0.09
Nodes (40): dynamic, LoginPage(), metadata, safeNext(), art(), dayLine(), dynamic, HELLO (+32 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "counter/layout.tsx"
Cohesion: 0.15
Nodes (19): CounterLayout(), metadata, viewport, generateMetadata(), SiteLayout(), viewport, isLocale(), websiteJsonLd() (+11 more)

### Community 39 - "doors.ts"
Cohesion: 0.15
Nodes (17): dynamic, MePage(), metadata, ExitIcon(), Leave(), LogoutKey(), Door, doorsFor() (+9 more)

### Community 40 - "payload.config.ts"
Cohesion: 0.07
Nodes (29): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+21 more)

### Community 41 - "Hall.ts"
Cohesion: 0.16
Nodes (9): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, isReadyGame() (+1 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.15
Nodes (19): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+11 more)

### Community 43 - "holds"
Cohesion: 0.15
Nodes (19): KeyHolder, canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule(), scheduleRead(), scheduleRequest(), shiftContext (+11 more)

### Community 44 - "VoiceRecorder.tsx"
Cohesion: 0.14
Nodes (23): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+15 more)

### Community 45 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (61): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), reorderCategoriesAction(), reorderItemsAction(), setCategoryVisibleAction(), setTasteAction() (+53 more)

### Community 47 - "Voices.ts"
Cohesion: 0.15
Nodes (13): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+5 more)

### Community 48 - "proxy.ts"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 49 - "tags.ts"
Cohesion: 0.17
Nodes (21): fromFile(), empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4() (+13 more)

### Community 50 - "next"
Cohesion: 0.07
Nodes (54): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, KeysPage() (+46 more)

### Community 51 - "Posts.ts"
Cohesion: 0.09
Nodes (21): Item, MEALS, formatSlug(), slugField(), readingMinutes(), articleBlocks, EmbedBlock, FigureBlock (+13 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "ShiftRoom.tsx"
Cohesion: 0.07
Nodes (82): CalendarColumn(), hourText(), Props, calendarDay(), add(), CalendarEntry, calendarGroups(), DayBook() (+74 more)

### Community 55 - "menu/queries.ts"
Cohesion: 0.10
Nodes (23): NEW, ChoiceGroupVM, Menu, DIET_TAGS, DietTag, Emblem, HOUR_RE, Ingredient (+15 more)

### Community 56 - "[locale]/menu/page.tsx"
Cohesion: 0.12
Nodes (20): AboutPage(), generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL, revalidate (+12 more)

### Community 57 - "session.ts"
Cohesion: 0.17
Nodes (27): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+19 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.16
Nodes (20): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+12 more)

### Community 59 - "reports/data.ts"
Cohesion: 0.15
Nodes (18): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+10 more)

### Community 60 - "room.spec.ts"
Cohesion: 0.28
Nodes (4): assign(), copy(), moreTools(), setTime()

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.11
Nodes (25): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+17 more)

### Community 64 - "server-only"
Cohesion: 0.19
Nodes (14): dynamic, JournalRoom(), metadata, dynamic, MenuRoom(), metadata, getWritingDesk(), idOf() (+6 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 67 - "@playwright/test"
Cohesion: 0.08
Nodes (14): pages, stamp, codes, phone(), tag, adminApi(), BASE, isOn() (+6 more)

### Community 68 - "store.ts"
Cohesion: 0.10
Nodes (23): dynamic, metadata, ShiftPage(), tehranDate(), tehranDayLine(), AttendanceDesk(), Params, MonthSection (+15 more)

### Community 69 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (25): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+17 more)

### Community 70 - "surveys/data.ts"
Cohesion: 0.19
Nodes (16): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+8 more)

### Community 71 - "relativeUrl"
Cohesion: 0.20
Nodes (14): asMedia(), MediaLike, ORIGIN, relativeUrl(), BoardCategory, BoardShelf, getBoard(), toChoicesVM() (+6 more)

### Community 72 - "skins.ts"
Cohesion: 0.18
Nodes (14): SkinPicker(), categorySkin(), FOLLOW_CATEGORY, FOLLOW_INK, INK_SKIN, isSkin(), itemSkin(), Skin (+6 more)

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
Cohesion: 0.09
Nodes (38): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+30 more)

### Community 77 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.06
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "menu/[slug]/page.tsx"
Cohesion: 0.09
Nodes (37): GET(), revalidate, GET(), revalidate, robots(), MenuPage(), generateMetadata(), generateStaticParams() (+29 more)

### Community 81 - "next.config.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "Tapes.tsx"
Cohesion: 0.10
Nodes (41): formatDayMonth(), formatDuration(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice (+33 more)

### Community 83 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (23): deviceOf(), dynamic, POST(), cachedStates(), keepStates(), attribute(), tableStates(), states (+15 more)

### Community 84 - "seo-round2.test.ts"
Cohesion: 0.16
Nodes (15): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+7 more)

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
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 93 - "SectionGate"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "SeasonFeature.tsx"
Cohesion: 0.20
Nodes (15): SeasonCard(), useNow(), Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass (+7 more)

### Community 96 - "track"
Cohesion: 0.22
Nodes (12): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+4 more)

### Community 97 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 98 - "ref_vitest"
Cohesion: 0.09
Nodes (20): token(), until(), wait(), avatarOf(), Claim, GuestPass, PASS_COOKIE, PassDoc (+12 more)

### Community 99 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 100 - "EngineRoom.tsx"
Cohesion: 0.11
Nodes (33): manifest(), lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT (+25 more)

### Community 101 - "engine/server.ts"
Cohesion: 0.19
Nodes (22): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), device(), engineConfigured(), ensureEngine() (+14 more)

### Community 102 - "MyCard.tsx"
Cohesion: 0.08
Nodes (34): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+26 more)

### Community 103 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 104 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 105 - "RichText.tsx"
Cohesion: 0.21
Nodes (9): Embed(), parseEmbed(), Provider, BlockNode, converters(), FigureFields, GalleryFields, QAFields (+1 more)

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
Cohesion: 0.19
Nodes (10): clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs, subscribe() (+2 more)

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
Cohesion: 0.10
Nodes (13): main(), up(), DRAWN, SYRUP, importRealMenu(), Row, ShelfDoc, { chromium } (+5 more)

### Community 116 - "engine.test.ts"
Cohesion: 0.25
Nodes (6): DEFAULT_MODES, base32(), totpAt(), RFC-6238, OWNED, RFC-6238

### Community 117 - "import-music.ts"
Cohesion: 0.33
Nodes (6): ctx(), dirname, run(), sleeveImage(), MUSIC, dotenv

### Community 118 - "engine/page.tsx"
Cohesion: 0.16
Nodes (17): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+9 more)

### Community 119 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 120 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 121 - "journal/blocks.ts"
Cohesion: 0.24
Nodes (11): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), Run (+3 more)

### Community 122 - "holds"
Cohesion: 0.15
Nodes (17): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+9 more)

### Community 123 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 124 - "دفتر شیفت و حضور کافه"
Cohesion: 0.40
Nodes (4): آزمون محلی, برنامه کار, ثبت حضور و کارکرد, دفتر شیفت و حضور کافه

### Community 125 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 126 - "@payloadcms/db-postgres"
Cohesion: 0.03
Nodes (6): FIX, key(), Layers, up(), migrations, @payloadcms/db-postgres

### Community 127 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), run() (+5 more)

### Community 128 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 129 - "CafeTables.ts"
Cohesion: 0.33
Nodes (6): forgetTableCodes(), CafeTables, CODE_RE, STATE_LABEL, TABLE_NAME_MAX, TABLE_STATES

### Community 130 - "music-tags.test.ts"
Cohesion: 0.42
Nodes (8): ascii(), be32(), cat(), enc, frame(), id3(), jpeg, safe()

### Community 132 - "SurveyRunner.tsx"
Cohesion: 0.11
Nodes (27): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), FirstAsk() (+19 more)

### Community 133 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 137 - "app-icon.cjs"
Cohesion: 0.22
Nodes (6): brand, fs, out, path, sharp, waves

### Community 138 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 139 - "keys.ts"
Cohesion: 0.12
Nodes (26): ClosedRoom(), dynamic, metadata, Face(), KeyBoard(), label(), NewPersonSheet(), ordered() (+18 more)

### Community 140 - "Picture.tsx"
Cohesion: 0.48
Nodes (5): sendCover(), PicturePicker(), send(), shrink(), uploadPictureAction()

### Community 142 - "ranges.ts"
Cohesion: 0.33
Nodes (5): Stats, RangeKey, RANGES, ViewKey, VIEWS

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
Cohesion: 0.10
Nodes (34): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+26 more)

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1163 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **12 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Stats.tsx`, `Gramophone.tsx`, `Booth.tsx`, `SurveyRunner.tsx`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `attendanceActions.ts`, `security.ts`, `members/server.ts`, `keys.ts`, `TicketBooth.tsx`, `home/data.ts`, `TableRoom.tsx`, `LiveRefresh.tsx`, `WritingDesk.tsx`, `FlavorMap.tsx`, `[locale]/page.tsx`, `WaysTable.tsx`, `shifts/actions.ts`, `tehranDate`, `apps_web_src_payload_types`, `toFaDigits`, `ItemSheet.tsx`, `MenuExperience.tsx`, `ItemRow.tsx`, `apps_web_src_modules_counter_components_counter_module`, `Rail.tsx`, `serverErrors.ts`, `counter/layout.tsx`, `doors.ts`, `trayStore.ts`, `VoiceRecorder.tsx`, `config.ts`, `MenuDesk.tsx`, `proxy.ts`, `ShiftRoom.tsx`, `[locale]/menu/page.tsx`, `session.ts`, `web/package.json`, `menu/route.ts`, `server-only`, `store.ts`, `RecordFlow.tsx`, `relativeUrl`, `faNum`, `menu/[slug]/page.tsx`, `next.config.ts`, `Tapes.tsx`, `seo-round2.test.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `PhoneCorner.tsx`, `SectionGate`, `SeasonFeature.tsx`, `track`, `ref_vitest`, `EngineRoom.tsx`, `engine/server.ts`, `MyCard.tsx`, `[locale]/games/page.tsx`, `engine/page.tsx`, `fonts.ts`, `InstagramShelf.tsx`?**
  _High betweenness centrality (0.210) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _52 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `react` connect `trayStore.ts` to `Stats.tsx`, `Gramophone.tsx`, `Booth.tsx`, `MusicRoom.tsx`, `SurveyRunner.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `attendanceActions.ts`, `keys.ts`, `TicketBooth.tsx`, `home/data.ts`, `Picture.tsx`, `TableRoom.tsx`, `games.ts`, `LiveRefresh.tsx`, `WritingDesk.tsx`, `FlavorMap.tsx`, `TodayBoard.tsx`, `[locale]/page.tsx`, `WaysTable.tsx`, `shifts/actions.ts`, `SheetSwipe.tsx`, `tehranDate`, `PricesRoom.tsx`, `toFaDigits`, `ItemSheet.tsx`, `MenuExperience.tsx`, `ItemRow.tsx`, `apps_web_src_modules_counter_components_counter_module`, `Rail.tsx`, `counter/layout.tsx`, `doors.ts`, `VoiceRecorder.tsx`, `config.ts`, `MenuDesk.tsx`, `next`, `ShiftRoom.tsx`, `menu/queries.ts`, `session.ts`, `web/package.json`, `RecordFlow.tsx`, `faNum`, `Insights.tsx`, `menu/[slug]/page.tsx`, `Tapes.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `PageLoading`, `SiteFooter.tsx`, `PhoneCorner.tsx`, `SeasonFeature.tsx`, `track`, `EngineRoom.tsx`, `MyCard.tsx`, `RichText.tsx`, `SurveyResults.tsx`, `useInstall.ts`, `SignboardRoom.tsx`, `engine/page.tsx`?**
  _High betweenness centrality (0.136) - this node is a cross-community bridge._
- **Should `Booth.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07287093942054433 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._