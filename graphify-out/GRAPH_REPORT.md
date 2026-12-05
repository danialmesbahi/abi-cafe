# Graph Report - Abi Cafe - Shifts  (2026-12-05)

## Corpus Check
- 597 files · ~354,072 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 93 file(s) not represented in the graph (top: .css 80, (none) 9, .example 2)

## Summary
- 3793 nodes · 11120 edges · 178 communities (141 shown, 37 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 134 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6835e5a1`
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
- TodayBoard.tsx
- [locale]/page.tsx
- payload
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
- src/constants.ts
- tags.ts
- instagramFeed.ts
- [locale]/layout.tsx
- Shell.tsx
- Voices.ts
- contracts/src/index.ts
- trayStore.ts
- holds
- SeasonFeature.tsx
- counter/me/page.tsx
- MenuDesk.tsx
- Voices.ts
- proxy.ts
- doors.ts
- next
- ShopWindow.tsx
- contracts/package.json
- compilerOptions
- ShiftRoom.tsx
- menu/queries.ts
- site.ts
- counter/actions.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- state.ts
- surveys/data.ts
- web/package.json
- engine/server.ts
- menu/route.ts
- PhoneCorner.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- browser.sh
- home/data.ts
- read.mjs
- FlavorMap.tsx
- reports/data.ts
- passes.ts
- SurveyResults.tsx
- کار تیمی (Team workflow guide)
- qr.ts
- update.sh
- faNum
- طرح پروفایل مهمان‌ها («کارت آبی»)
- Insights.tsx
- Dooz
- devDependencies
- next.config.ts
- PhoneCorner.tsx
- اتاق‌ها (staff rooms, one per door)
- [locale]/menu/page.tsx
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
- route.tsx
- Hall.ts
- GamesApp.tsx
- migrations/index.ts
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
- counter/layout.tsx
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
- session.ts
- دفتر شیفت و حضور کافه
- ipad.cjs
- @payloadcms/db-postgres
- RichText.tsx
- phone.cjs
- طرح پروفایل مهمان‌ها («کارت آبی»)
- config.ts
- install-git-hooks.sh
- inkCenter.ts
- SeasonLayer.tsx
- cdn-mode.sh
- engine-setup.sh
- season.spec.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- اتاق‌ها (staff rooms, one per door)
- identity/access.ts
- [locale]/voices/page.tsx
- jalali.ts
- CardStamp.tsx
- footerPages.ts
- SheetSwipe.tsx
- 20261031_015100_v26_cup_layers.ts
- scripts
- DEFAULT_MODES
- persianText.ts
- counter/page.tsx
- serverErrors.ts
- scripts
- @playwright/test
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 179 edges
2. `next` - 142 edges
3. `toFaDigits()` - 142 edges
4. `react` - 117 edges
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

## Communities (178 total, 37 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.06
Nodes (56): RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton(), Tab (+48 more)

### Community 3 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (42): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction(), TONES (+34 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (38): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+30 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (60): getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), LAYOUTS, Story, CategoryDraft, CategoryDraftInput (+52 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (28): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+20 more)

### Community 8 - "attendanceActions.ts"
Cohesion: 0.07
Nodes (58): down(), up(), readAttendanceMonthAction(), readAttendanceQueueAction(), readCashierCodeAction(), readDutyPlansAction(), respond(), saveDutyPlanAction() (+50 more)

### Community 9 - "security.ts"
Cohesion: 0.09
Nodes (54): POST(), dynamic, POST(), dynamic, GET(), dynamic, POST(), dynamic (+46 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.09
Nodes (35): Invite, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+27 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.13
Nodes (22): NameEditor(), PenIcon(), at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip() (+14 more)

### Community 13 - "TasksRoom.tsx"
Cohesion: 0.12
Nodes (26): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+18 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.08
Nodes (43): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), Drizzle, getTables() (+35 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.08
Nodes (25): Authors, group, JournalCategories, Tags, GamePasses, notifyVoiceTask, purgeAnalyticsTask, group (+17 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (32): openStoryAction(), saveStoryAction(), Block, blockNode(), el(), FigureImage, imageOf(), Lex (+24 more)

### Community 19 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (28): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+20 more)

### Community 20 - "TodayBoard.tsx"
Cohesion: 0.09
Nodes (29): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Sheet() (+21 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (20): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, getRecords(), HarborHero(), HERO_ART, HomeFlow() (+12 more)

### Community 22 - "payload"
Cohesion: 0.10
Nodes (18): Item, MEALS, formatSlug(), slugField(), MenuCategories, DAILY, MenuItems, PriceChanges (+10 more)

### Community 23 - "store.ts"
Cohesion: 0.08
Nodes (51): down(), up(), acceptCoverageAction(), coverageNeedAction(), weekdays, CoverageDesk(), AbsenceInput, Rejection (+43 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (36): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+28 more)

### Community 26 - "apps_web_src_payload_types"
Cohesion: 0.15
Nodes (26): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+18 more)

### Community 27 - "toFaDigits"
Cohesion: 0.16
Nodes (30): readClockAction(), reviewAttendanceAction(), saveAttendanceFenceAction(), stampAttendanceAction(), AttendanceClock(), submit(), tick(), AttendanceEntry() (+22 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.08
Nodes (34): Steam(), useDragRail(), DISC_ART, ITEM_ART, TAG_LABEL, ArrowIcon(), CheckIcon(), CupTile() (+26 more)

### Community 29 - "MenuExperience.tsx"
Cohesion: 0.09
Nodes (34): HourGlyph(), HourPicks(), MealGlyph(), DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART (+26 more)

### Community 30 - "ItemRow.tsx"
Cohesion: 0.17
Nodes (26): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+18 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "realMenu.ts"
Cohesion: 0.10
Nodes (14): ctx(), dirname, run(), sleeveImage(), MUSIC, DRAWN, sharp, vite-tsconfig-paths (+6 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (10): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+2 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "src/constants.ts"
Cohesion: 0.08
Nodes (49): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+41 more)

### Community 36 - "tags.ts"
Cohesion: 0.12
Nodes (29): fromFile(), empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4() (+21 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "[locale]/layout.tsx"
Cohesion: 0.12
Nodes (17): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin, generateMetadata(), SiteLayout() (+9 more)

### Community 39 - "Shell.tsx"
Cohesion: 0.16
Nodes (24): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+16 more)

### Community 40 - "Voices.ts"
Cohesion: 0.14
Nodes (14): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+6 more)

### Community 41 - "contracts/src/index.ts"
Cohesion: 0.12
Nodes (17): deviceOf(), dynamic, POST(), attribute(), ANALYTICS_EVENTS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema (+9 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.16
Nodes (22): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+14 more)

### Community 43 - "holds"
Cohesion: 0.16
Nodes (19): holds(), canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule(), scheduleRead(), scheduleRequest(), shiftContext (+11 more)

### Community 44 - "SeasonFeature.tsx"
Cohesion: 0.25
Nodes (12): Card(), SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two(), useDepth() (+4 more)

### Community 45 - "counter/me/page.tsx"
Cohesion: 0.18
Nodes (14): LoginResult, PasswordResult, Eye(), JsFlag(), LockIcon(), NewLockIcon(), NightField(), PasswordInput() (+6 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.04
Nodes (81): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), Desk, DeskCategory, DeskItem, DeskShelf (+73 more)

### Community 47 - "Voices.ts"
Cohesion: 0.12
Nodes (16): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+8 more)

### Community 48 - "proxy.ts"
Cohesion: 0.16
Nodes (17): everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap(), sectionOfPath() (+9 more)

### Community 49 - "doors.ts"
Cohesion: 0.13
Nodes (20): ClosedRoom(), dynamic, metadata, dynamic, MePage(), metadata, ExitIcon(), Leave() (+12 more)

### Community 50 - "next"
Cohesion: 0.07
Nodes (48): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, MenuRoom() (+40 more)

### Community 51 - "ShopWindow.tsx"
Cohesion: 0.18
Nodes (18): Pick, Shelf, Window, glide(), PageMap(), Part, sectionLabel(), Status (+10 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "ShiftRoom.tsx"
Cohesion: 0.10
Nodes (56): change(), deleteAbsenceAction(), deleteShiftAction(), saveAbsenceAction(), saveShiftAction(), Change, newPart(), Props (+48 more)

### Community 55 - "menu/queries.ts"
Cohesion: 0.08
Nodes (35): NEW, ChoiceGroupVM, Menu, DietTag, Emblem, HOUR_RE, Ingredient, Ink (+27 more)

### Community 56 - "site.ts"
Cohesion: 0.10
Nodes (31): GET(), revalidate, GET(), revalidate, robots(), generateMetadata(), generateStaticParams(), MenuItemPage() (+23 more)

### Community 57 - "counter/actions.ts"
Cohesion: 0.10
Nodes (45): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction() (+37 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "state.ts"
Cohesion: 0.25
Nodes (12): dynamic, metadata, ShiftPage(), getShiftBoard(), requireShiftRoom(), eligible(), counterModeNow(), G (+4 more)

### Community 60 - "surveys/data.ts"
Cohesion: 0.19
Nodes (17): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+9 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (22): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+14 more)

### Community 62 - "engine/server.ts"
Cohesion: 0.21
Nodes (19): manifest(), bootEngine(), forcedOff(), storedModes(), withCeiling(), Modes, SectionId, device() (+11 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "PhoneCorner.tsx"
Cohesion: 0.10
Nodes (38): formatDayMonth(), formatDuration(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice (+30 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 67 - "home/data.ts"
Cohesion: 0.16
Nodes (28): daysBetween(), JALALI_MONTHS, jalaliDayMonth(), toJalali(), tehranDate(), getShelf(), idOf(), SeasonSheet (+20 more)

### Community 68 - "read.mjs"
Cohesion: 0.19
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 69 - "FlavorMap.tsx"
Cohesion: 0.08
Nodes (25): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, Answer (+17 more)

### Community 70 - "reports/data.ts"
Cohesion: 0.12
Nodes (23): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+15 more)

### Community 71 - "passes.ts"
Cohesion: 0.11
Nodes (20): token(), until(), wait(), dynamic, MISSES, SECURE_COOKIES, avatarOf(), Claim (+12 more)

### Community 72 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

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
Cohesion: 0.09
Nodes (38): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+30 more)

### Community 77 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.10
Nodes (15): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+7 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "PhoneCorner.tsx"
Cohesion: 0.13
Nodes (23): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+15 more)

### Community 83 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 84 - "[locale]/menu/page.tsx"
Cohesion: 0.26
Nodes (10): MEAL_LABEL, MenuPage(), revalidate, itemsInText(), mentions(), Named, storiesForItems(), StoryLink (+2 more)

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

### Community 95 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 96 - "route.tsx"
Cohesion: 0.11
Nodes (24): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+16 more)

### Community 97 - "Hall.ts"
Cohesion: 0.29
Nodes (6): Guest, GuestT, HALL_CHANNEL, HallState, GAMES, @colyseus/schema

### Community 98 - "GamesApp.tsx"
Cohesion: 0.16
Nodes (16): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+8 more)

### Community 100 - "EngineRoom.tsx"
Cohesion: 0.12
Nodes (28): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+20 more)

### Community 101 - "engine.test.ts"
Cohesion: 0.19
Nodes (12): currentSessionId(), engineConfigured(), OWNER(), same(), sessionKey(), sign(), TOTP_SECRET(), unlockEngine() (+4 more)

### Community 102 - "MyCard.tsx"
Cohesion: 0.10
Nodes (27): dynamic, MePage(), metadata, announceCard(), CardFace(), ERRORS, MyCard(), Profile() (+19 more)

### Community 103 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 104 - "games/actions.ts"
Cohesion: 0.25
Nodes (14): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, joinBase() (+6 more)

### Community 105 - "demo-voices.ts"
Cohesion: 0.18
Nodes (10): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+2 more)

### Community 107 - "persian.ts"
Cohesion: 0.14
Nodes (14): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, toLatinDigits(), weekday, slugify() (+6 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.14
Nodes (19): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+11 more)

### Community 110 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 111 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 112 - "counter/layout.tsx"
Cohesion: 0.23
Nodes (11): CounterLayout(), metadata, viewport, swUrl(), AppFeel(), isWords(), KeyMagnet(), busy() (+3 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 114 - "HomeInstall.tsx"
Cohesion: 0.16
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 116 - "WaysTable.tsx"
Cohesion: 0.09
Nodes (31): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), HomeAsk() (+23 more)

### Community 117 - "InstagramShelf.tsx"
Cohesion: 0.27
Nodes (11): toFaDigits(), Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play() (+3 more)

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
Cohesion: 0.12
Nodes (20): guardFields(), audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL (+12 more)

### Community 123 - "session.ts"
Cohesion: 0.19
Nodes (14): dynamic, JournalRoom(), metadata, dynamic, metadata, MusicPage(), getWritingDesk(), idOf() (+6 more)

### Community 124 - "دفتر شیفت و حضور کافه"
Cohesion: 0.40
Nodes (4): آزمون محلی, برنامه کار, ثبت حضور و کارکرد, دفتر شیفت و حضور کافه

### Community 125 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 127 - "RichText.tsx"
Cohesion: 0.21
Nodes (9): Embed(), parseEmbed(), Provider, BlockNode, converters(), FigureFields, GalleryFields, QAFields (+1 more)

### Community 128 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 129 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 130 - "config.ts"
Cohesion: 0.29
Nodes (7): defaultLocale, Locale, localeMeta, useSitePath(), AnalyticsTracker(), setSource(), i18n / RTL (Persian default locale, clean URLs, logical properties)

### Community 132 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 137 - "season.spec.ts"
Cohesion: 0.33
Nodes (5): MONTH_THEMES, MORE, now, OFF, thisMonth

### Community 138 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 139 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.13
Nodes (13): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room) (+5 more)

### Community 140 - "identity/access.ts"
Cohesion: 0.14
Nodes (17): AnalyticsEvents, pausedKeys(), allow(), allowField(), holdsWorking(), isStaff(), MEDIA_KEYS, nobody() (+9 more)

### Community 142 - "[locale]/voices/page.tsx"
Cohesion: 0.25
Nodes (7): metadata, revalidate, VoicesPage(), ORG_ID, getPublicVoices(), photoOf(), playCounts()

### Community 143 - "jalali.ts"
Cohesion: 0.24
Nodes (19): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+11 more)

### Community 144 - "CardStamp.tsx"
Cohesion: 0.39
Nodes (5): CARD_EVENT, CardHint, readCardHint(), CardStamp(), MEMBER_HINT_COOKIE

### Community 145 - "footerPages.ts"
Cohesion: 0.43
Nodes (5): locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized()

### Community 146 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 147 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 148 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 149 - "DEFAULT_MODES"
Cohesion: 0.40
Nodes (4): closed, EngineLog, EngineRoom, DEFAULT_MODES

### Community 152 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 153 - "counter/page.tsx"
Cohesion: 0.11
Nodes (25): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+17 more)

### Community 166 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 186 - "@playwright/test"
Cohesion: 0.07
Nodes (15): [path = '/', name = 'page'], pages, stamp, OWNED, codes, tag, adminApi(), BASE (+7 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.25
Nodes (7): امنیت، به زبان ساده, برنامه شیفت‌ها, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **52 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+47 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1159 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **37 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Stats.tsx`, `Gramophone.tsx`, `config.ts`, `Booth.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `attendanceActions.ts`, `security.ts`, `TicketBooth.tsx`, `TasksRoom.tsx`, `[locale]/voices/page.tsx`, `TableRoom.tsx`, `CardStamp.tsx`, `footerPages.ts`, `WritingDesk.tsx`, `RecordFlow.tsx`, `[locale]/page.tsx`, `store.ts`, `counter/page.tsx`, `apps_web_src_payload_types`, `toFaDigits`, `ItemSheet.tsx`, `MenuExperience.tsx`, `ItemRow.tsx`, `src/constants.ts`, `serverErrors.ts`, `[locale]/layout.tsx`, `Shell.tsx`, `SeasonFeature.tsx`, `counter/me/page.tsx`, `MenuDesk.tsx`, `proxy.ts`, `doors.ts`, `ShopWindow.tsx`, `ShiftRoom.tsx`, `site.ts`, `counter/actions.ts`, `state.ts`, `web/package.json`, `engine/server.ts`, `menu/route.ts`, `PhoneCorner.tsx`, `FlavorMap.tsx`, `passes.ts`, `faNum`, `next.config.ts`, `PhoneCorner.tsx`, `[locale]/menu/page.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `SectionGate`, `route.tsx`, `GamesApp.tsx`, `EngineRoom.tsx`, `MyCard.tsx`, `games/actions.ts`, `counter/layout.tsx`, `WaysTable.tsx`, `InstagramShelf.tsx`, `engine/page.tsx`, `session.ts`?**
  _High betweenness centrality (0.220) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _52 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08961038961038961 - nodes in this community are weakly interconnected._
- **Why does `react` connect `Booth.tsx` to `Stats.tsx`, `Gramophone.tsx`, `config.ts`, `MusicRoom.tsx`, `SeasonLayer.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `attendanceActions.ts`, `games.ts`, `TicketBooth.tsx`, `TasksRoom.tsx`, `TableRoom.tsx`, `jalali.ts`, `CardStamp.tsx`, `PageLoading`, `WritingDesk.tsx`, `RecordFlow.tsx`, `TodayBoard.tsx`, `[locale]/page.tsx`, `SheetSwipe.tsx`, `store.ts`, `PricesRoom.tsx`, `toFaDigits`, `ItemSheet.tsx`, `MenuExperience.tsx`, `ItemRow.tsx`, `src/constants.ts`, `[locale]/layout.tsx`, `Shell.tsx`, `trayStore.ts`, `SeasonFeature.tsx`, `counter/me/page.tsx`, `MenuDesk.tsx`, `doors.ts`, `next`, `ShopWindow.tsx`, `ShiftRoom.tsx`, `menu/queries.ts`, `counter/actions.ts`, `web/package.json`, `PhoneCorner.tsx`, `FlavorMap.tsx`, `SurveyResults.tsx`, `faNum`, `Insights.tsx`, `PhoneCorner.tsx`, `[locale]/menu/page.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `route.tsx`, `GamesApp.tsx`, `EngineRoom.tsx`, `MyCard.tsx`, `counter/layout.tsx`, `SignboardRoom.tsx`, `HomeInstall.tsx`, `WaysTable.tsx`, `engine/page.tsx`, `session.ts`, `RichText.tsx`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **Should `Booth.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.059940059940059943 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._