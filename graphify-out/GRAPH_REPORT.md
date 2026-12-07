# Graph Report - popover-source.ZufF2c  (2026-12-07)

## Corpus Check
- cluster-only mode — file stats not available

## Summary
- 3985 nodes · 11801 edges · 180 communities (137 shown, 43 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 159 edges (avg confidence: 0.86)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- store.ts
- tehranDate
- getPayloadClient
- ShiftRoom.tsx
- payload.config.ts
- next
- toFaDigits
- MenuExperience.tsx
- MenuDesk.tsx
- security.ts
- menu/queries.ts
- @playwright/test
- Stats.tsx
- Gramophone.tsx
- Booth.tsx
- MusicRoom.tsx
- TableRoom.tsx
- counter/actions.ts
- Tapes.tsx
- SignboardRoom.tsx
- counter/page.tsx
- journal/[slug]/page.tsx
- members/server.ts
- apps_web_src_payload_types
- PricesRoom.tsx
- src/constants.ts
- notes.ts
- faNum
- useToast
- MyCard.tsx
- PageLoading
- site.ts
- TicketBooth.tsx
- HallView.tsx
- season.ts
- ItemRow.tsx
- CLAUDE.md (project instructions for Claude)
- [locale]/menu/page.tsx
- ShopWindow.tsx
- RepeatShift.tsx
- time.ts
- WritingDesk.tsx
- PhoneCorner.tsx
- web/package.json
- ref_path
- revalidate.ts
- menu/[slug]/page.tsx
- seed.ts
- [locale]/layout.tsx
- RecordFlow.tsx
- preview-main.mjs
- keys.ts
- tags.ts
- instagramFeed.ts
- find.ts
- Composer.tsx
- ItemSheet.tsx
- games.ts
- Voices.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- Posts.ts
- WaysTable.tsx
- contracts/src/index.ts
- dependencies
- state.ts
- shifts/access.ts
- ref_vitest
- (payload)/layout.tsx
- engine/server.ts
- EngineRoom.tsx
- Hall.ts
- surveys/data.ts
- trayStore.ts
- compilerOptions
- scripts
- engine/page.tsx
- SailNav.tsx
- qr.ts
- holds
- games/package.json
- passes.ts
- instagram.ts
- SectionGate
- Blue Card guest profile (کارت آبی)
- SiteFooter.tsx
- contracts/package.json
- proxy.ts
- SurveyRunner.tsx
- views.tsx
- اتاق‌ها (staff rooms, one per door)
- room.spec.ts
- اعلام عدم حضور و حل تعارض
- scripts
- surveys/queries.ts
- persian.ts
- HomeInstall.tsx
- HarborHero.tsx
- attendance-fa.md
- برنامه شیفت‌ها
- demo-voices.ts
- [locale]/page.tsx
- راهنمای کارکنان (Staff guide)
- read.mjs
- Dooz.ts
- compilerOptions
- pwa.ts
- migrations/index.ts
- browser.sh
- update.sh
- jalali.ts
- SeasonFeature.tsx
- inkCenter.ts
- تکرار شیفت
- Design language v2 doc
- next.config.ts
- DieCard.tsx
- InstagramShelf.tsx
- سرور آنلاین سایت (در حال ساخت)
- react
- Insights.tsx
- members/collections.ts
- SurveyResults.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- Dooz
- run.sh
- موتورخانه: پنل خصوصی توسعه‌دهنده
- tokens/package.json
- tokens/src/index.ts
- fonts.ts
- SheetSwipe.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- dependencies
- devDependencies
- ErrorWatch.tsx
- persianText.ts
- 20261031_015100_v26_cup_layers.ts
- SeasonLayer.tsx
- footerPages.ts
- scripts
- ping/route.ts
- serverErrors.ts
- cdn-mode.sh
- AGENTS.md
- backup.sh
- install.sh
- engine-setup.sh
- setup-password.sh
- install-git-hooks.sh

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 179 edges
2. `toFaDigits()` - 159 edges
3. `next` - 142 edges
4. `react` - 126 edges
5. `actor()` - 95 edges
6. `faNum()` - 74 edges
7. `say()` - 73 edges
8. `ShiftRoom()` - 58 edges
9. `payload` - 57 edges
10. `@payloadcms/db-postgres` - 54 edges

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

## Communities (180 total, 43 thin omitted)

### Community 0 - "store.ts"
Cohesion: 0.08
Nodes (68): down(), up(), acceptCoverageAction(), coverageNeedAction(), readCoverageAction(), CoverageDesk(), change(), load() (+60 more)

### Community 1 - "tehranDate"
Cohesion: 0.07
Nodes (60): dynamic, metadata, ShiftPage(), tehranDate(), down(), up(), readAttendanceQueueAction(), readDutyPlansAction() (+52 more)

### Community 2 - "getPayloadClient"
Cohesion: 0.10
Nodes (57): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, Story, CategoryDraft, CategoryDraftInput, deleteCategoryAction() (+49 more)

### Community 3 - "ShiftRoom.tsx"
Cohesion: 0.08
Nodes (65): change(), createTeamShiftsAction(), deleteAbsenceAction(), deleteShiftAction(), saveAbsenceAction(), saveShiftAction(), undoTeamShiftsAction(), add() (+57 more)

### Community 4 - "payload.config.ts"
Cohesion: 0.06
Nodes (48): guardFields(), AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog (+40 more)

### Community 5 - "next"
Cohesion: 0.09
Nodes (48): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+40 more)

### Community 6 - "toFaDigits"
Cohesion: 0.09
Nodes (48): toFaDigits(), toLatinDigits(), Dropdown(), HOURS, QUARTERS, TimePick(), usePhone(), readAttendanceMonthAction() (+40 more)

### Community 7 - "MenuExperience.tsx"
Cohesion: 0.06
Nodes (53): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+45 more)

### Community 8 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (53): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), DeskItem, DeskShelf, Option, blank() (+45 more)

### Community 9 - "security.ts"
Cohesion: 0.11
Nodes (48): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), dynamic (+40 more)

### Community 10 - "menu/queries.ts"
Cohesion: 0.07
Nodes (38): NEW, SkinPicker(), ChoiceGroupVM, Menu, DietTag, Emblem, EMBLEMS, HOUR_RE (+30 more)

### Community 11 - "@playwright/test"
Cohesion: 0.06
Nodes (18): [path = '/', name = 'page'], pages, stamp, OWNED, codes, tag, adminApi(), BASE (+10 more)

### Community 12 - "Stats.tsx"
Cohesion: 0.08
Nodes (52): dynamic, metadata, ReportsRoom(), DEVICES, Drizzle, getStats(), HOSTS, ItemRow (+44 more)

### Community 13 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 14 - "Booth.tsx"
Cohesion: 0.08
Nodes (42): useDialog(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton() (+34 more)

### Community 15 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (45): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction(), TONES (+37 more)

### Community 16 - "TableRoom.tsx"
Cohesion: 0.08
Nodes (43): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), Drizzle, getTables() (+35 more)

### Community 17 - "counter/actions.ts"
Cohesion: 0.10
Nodes (48): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction() (+40 more)

### Community 18 - "Tapes.tsx"
Cohesion: 0.10
Nodes (38): formatDayMonth(), formatDuration(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice (+30 more)

### Community 19 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+29 more)

### Community 20 - "counter/page.tsx"
Cohesion: 0.08
Nodes (38): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+30 more)

### Community 21 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (32): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+24 more)

### Community 22 - "members/server.ts"
Cohesion: 0.08
Nodes (39): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+31 more)

### Community 23 - "apps_web_src_payload_types"
Cohesion: 0.13
Nodes (29): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+21 more)

### Community 24 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (36): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+28 more)

### Community 25 - "src/constants.ts"
Cohesion: 0.10
Nodes (34): flush(), flushTrack(), optedOut(), queue, sessionId(), track(), KEPT, WebVitals() (+26 more)

### Community 26 - "notes.ts"
Cohesion: 0.10
Nodes (33): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+25 more)

### Community 27 - "faNum"
Cohesion: 0.09
Nodes (34): faNum(), Sheet(), Toast, avgOf(), dayOf(), Dossier(), Filter, FILTERS (+26 more)

### Community 28 - "useToast"
Cohesion: 0.10
Nodes (27): dynamic, LoginPage(), metadata, safeNext(), MePage(), LoginResult, PasswordResult, Eye() (+19 more)

### Community 29 - "MyCard.tsx"
Cohesion: 0.08
Nodes (32): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+24 more)

### Community 30 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 31 - "site.ts"
Cohesion: 0.09
Nodes (27): GET(), revalidate, GET(), revalidate, robots(), AboutPage(), revalidate, metadata (+19 more)

### Community 32 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 33 - "HallView.tsx"
Cohesion: 0.11
Nodes (29): Invite, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+21 more)

### Community 34 - "season.ts"
Cohesion: 0.12
Nodes (30): addMonths(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), monthsRange(), toJalali(), fa(), LENGTHS (+22 more)

### Community 35 - "ItemRow.tsx"
Cohesion: 0.16
Nodes (28): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+20 more)

### Community 36 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.09
Nodes (24): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), CLAUDE.md (project instructions for Claude), Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra), Postgres 17 service (:5433) (+16 more)

### Community 37 - "[locale]/menu/page.tsx"
Cohesion: 0.11
Nodes (29): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+21 more)

### Community 38 - "ShopWindow.tsx"
Cohesion: 0.11
Nodes (28): daysBetween(), getShelf(), idOf(), Pick, SeasonSheet, Shelf, thumb(), Window (+20 more)

### Community 39 - "RepeatShift.tsx"
Cohesion: 0.13
Nodes (27): AbsenceEditor(), mode(), pick(), Props, previewSeriesAction(), readAbsenceRequestsAction(), saveSeriesAction(), patterns (+19 more)

### Community 40 - "time.ts"
Cohesion: 0.11
Nodes (21): CalendarBarActions(), action(), dismiss(), Icon(), icons, Props, calendarDay(), CalendarEntry (+13 more)

### Community 41 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (32): openStoryAction(), saveStoryAction(), Block, blockNode(), el(), FigureImage, imageOf(), Lex (+24 more)

### Community 42 - "PhoneCorner.tsx"
Cohesion: 0.09
Nodes (29): Cassette(), BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE (+21 more)

### Community 43 - "web/package.json"
Cohesion: 0.06
Nodes (33): description, devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react (+25 more)

### Community 44 - "ref_path"
Cohesion: 0.06
Nodes (22): DRAWN, brand, fs, out, path, sharp, waves, args (+14 more)

### Community 45 - "revalidate.ts"
Cohesion: 0.12
Nodes (25): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+17 more)

### Community 46 - "menu/[slug]/page.tsx"
Cohesion: 0.13
Nodes (25): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, everything(), globalChange(), lastChange(), newest() (+17 more)

### Community 47 - "seed.ts"
Cohesion: 0.11
Nodes (21): Item, MEALS, main(), brand(), ctx(), dirname, Doc, ensureBucket() (+13 more)

### Community 48 - "[locale]/layout.tsx"
Cohesion: 0.15
Nodes (20): CounterLayout(), metadata, viewport, generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd() (+12 more)

### Community 49 - "RecordFlow.tsx"
Cohesion: 0.11
Nodes (24): metadata, RecordPage(), LABEL_STEPS, Photo, RecordFlow(), shrinkPhoto(), Stage, STEPS (+16 more)

### Community 50 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 51 - "keys.ts"
Cohesion: 0.12
Nodes (23): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, dynamic, metadata, Door, doorsFor() (+15 more)

### Community 52 - "tags.ts"
Cohesion: 0.13
Nodes (28): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile() (+20 more)

### Community 53 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 54 - "find.ts"
Cohesion: 0.12
Nodes (23): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), VoiceStatus (+15 more)

### Community 55 - "Composer.tsx"
Cohesion: 0.12
Nodes (24): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove(), save() (+16 more)

### Community 56 - "ItemSheet.tsx"
Cohesion: 0.12
Nodes (25): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+17 more)

### Community 57 - "games.ts"
Cohesion: 0.13
Nodes (20): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+12 more)

### Community 58 - "Voices.ts"
Cohesion: 0.09
Nodes (23): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+15 more)

### Community 59 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.12
Nodes (22): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), DailyStats (nightly rollup of raw events), در آبی (blue door login), امروز (staff home: greeting + doors for held keys) (+14 more)

### Community 60 - "Posts.ts"
Cohesion: 0.11
Nodes (19): formatSlug(), slugField(), normalizeFa(), readingMinutes(), slugify(), articleBlocks, EmbedBlock, FigureBlock (+11 more)

### Community 61 - "WaysTable.tsx"
Cohesion: 0.15
Nodes (20): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+12 more)

### Community 62 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (20): deviceOf(), dynamic, POST(), attribute(), ANALYTICS_EVENTS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema (+12 more)

### Community 63 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 64 - "state.ts"
Cohesion: 0.16
Nodes (20): manifest(), bootEngine(), forcedOff(), storedModes(), withCeiling(), COUNTER_MODES, CounterMode, GUEST_MODES (+12 more)

### Community 65 - "shifts/access.ts"
Cohesion: 0.16
Nodes (18): canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule(), scheduleRead(), scheduleRequest(), shiftContext, updateAbsence() (+10 more)

### Community 66 - "ref_vitest"
Cohesion: 0.13
Nodes (13): token(), until(), wait(), states, fakeReq(), revalidateSite, runAfterChange(), sign() (+5 more)

### Community 67 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 68 - "engine/server.ts"
Cohesion: 0.19
Nodes (19): getStaff, DEFAULT_MODES, device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log() (+11 more)

### Community 69 - "EngineRoom.tsx"
Cohesion: 0.15
Nodes (21): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+13 more)

### Community 70 - "Hall.ts"
Cohesion: 0.15
Nodes (10): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, GAMES (+2 more)

### Community 71 - "surveys/data.ts"
Cohesion: 0.18
Nodes (18): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+10 more)

### Community 72 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 73 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 74 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 75 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 76 - "SailNav.tsx"
Cohesion: 0.17
Nodes (12): useSitePath(), AnalyticsTracker(), setSource(), HeaderShell(), NAV, NavKey, Move, MOVES (+4 more)

### Community 77 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 78 - "holds"
Cohesion: 0.22
Nodes (16): relativeUrl(), getWritingDesk(), idOf(), Sheet, DeskImage, getDesk(), toDeskImage(), CrateRecord (+8 more)

### Community 79 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 80 - "passes.ts"
Cohesion: 0.16
Nodes (17): dynamic, GET(), avatarOf(), Claim, claimPass(), currentPass(), GuestPass, guestTicket() (+9 more)

### Community 81 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 82 - "SectionGate"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 83 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.11
Nodes (13): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, member-sessions (abi_member cookie, 180 days) (+5 more)

### Community 84 - "SiteFooter.tsx"
Cohesion: 0.23
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 85 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 86 - "proxy.ts"
Cohesion: 0.17
Nodes (15): defaultLocale, sectionOfPath(), ensureEngine(), loadEngine(), readStoredModes(), snapshot, config, EDGE_HEADERS (+7 more)

### Community 87 - "SurveyRunner.tsx"
Cohesion: 0.23
Nodes (14): getSource(), FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE (+6 more)

### Community 88 - "views.tsx"
Cohesion: 0.18
Nodes (16): Desk, DeskCategory, BadgesView(), clamp(), Drag, FlavorView(), at(), Hours() (+8 more)

### Community 89 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.11
Nodes (15): First-party analytics (no cookies, GPC/DNT respected, retention purge), Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), اتاقک شنیدن (listening booth: voice moderation stamps), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export) (+7 more)

### Community 90 - "room.spec.ts"
Cohesion: 0.15
Nodes (8): periodDays(), requireShiftTestDatabase(), address, assign(), caseDay(), copy(), moreTools(), setTime()

### Community 91 - "اعلام عدم حضور و حل تعارض"
Cohesion: 0.12
Nodes (17): فیلتر تداخل‌ها و باز کردن مستقیم شیفت هم‌زمان, اعلام عدم حضور برای یک یا چند روز کامل با تاریخ پایان فراگیر, اعلام عدم حضور برای بازه ساعتی, فقط درخواست‌های من برای مدیر, ویرایش یا حذف عدم حضور آینده خود, اعلام عدم حضور و حل تعارض, نشان متنی تداخل با شیفت, خلاصه تاریخ و دلیل و دکمه ثابت ثبت عدم حضور (+9 more)

### Community 92 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 93 - "surveys/queries.ts"
Cohesion: 0.20
Nodes (12): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+4 more)

### Community 94 - "persian.ts"
Cohesion: 0.14
Nodes (11): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, Bean(), Cube(), CupDiagram() (+3 more)

### Community 95 - "HomeInstall.tsx"
Cohesion: 0.18
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 96 - "HarborHero.tsx"
Cohesion: 0.23
Nodes (10): HarborHero(), HERO_ART, Daypart, daypartNow(), DAYPARTS, cx(), Key(), MenuKey() (+2 more)

### Community 97 - "attendance-fa.md"
Cohesion: 0.17
Nodes (15): کارکرد از نوبت‌های بسته و تأییدشده, کد شش‌رقمی حضور صندوق, ورود و خروج با کد صندوق و مکان معتبر, ساعت موظفی روزانه, ثبت ورود تازه بعد از خروج فراموش‌شده, گزارش کارکرد ماه شمسی, آزمون محلی دفتر شیفت و حضور, تنظیم محدوده کافه (+7 more)

### Community 98 - "برنامه شیفت‌ها"
Cohesion: 0.12
Nodes (16): پیشنهاد و کمبود نیروی روز باز, پیشنهاد چیدمان, تاریخ‌گزین کوچک روز آغاز و پایان, پنل پیشنهاد چیدمان, فهرست شیفت‌های پیشنهادی, تاریخ روز باز در پیشنهاد چیدمان, فهرست بازه‌های کمبود نیرو, کپی شیفت به روز دیگر همراه پاره‌ها و فاصله‌ها (+8 more)

### Community 99 - "demo-voices.ts"
Cohesion: 0.19
Nodes (11): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+3 more)

### Community 100 - "[locale]/page.tsx"
Cohesion: 0.20
Nodes (11): HomePage(), revalidate, EMBLEM_ART, getRecords(), HomeFlow(), SpotlightWall(), getHomePage, countPublicVoices() (+3 more)

### Community 101 - "راهنمای کارکنان (Staff guide)"
Cohesion: 0.21
Nodes (15): Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), راهنمای کارکنان (Staff guide), بازه گزارش و تنظیمات حضور, تأخیر، اضافه‌کاری و اختلاف ساعت‌ها, ورود و خروج, خروج قبلی را فراموش کردی؟, گزارش فردی کارکرد ماه, بررسی نوبت‌های حضور (+7 more)

### Community 102 - "read.mjs"
Cohesion: 0.19
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 103 - "Dooz.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 104 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 105 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 107 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 108 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 109 - "jalali.ts"
Cohesion: 0.38
Nodes (12): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+4 more)

### Community 110 - "SeasonFeature.tsx"
Cohesion: 0.27
Nodes (11): Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, two(), useDepth() (+3 more)

### Community 111 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 112 - "تکرار شیفت"
Cohesion: 0.18
Nodes (13): تکرار روزهای انتخابی در هفته‌های یکی‌درمیان, ثبت گروهی تاریخ‌های تیک‌خورده پس از بررسی دوباره هم‌زمانی, ویرایش هر نوبت تکراری مانند شیفت عادی, برگرداندن کل ثبت گروهی شیفت‌های تکراری, پیش‌نمایش روزهای قابل ثبت و دارای تداخل, الگوی روزانه یا هفتگی، روزهای هفته و تاریخ پایان تکرار, تکرار شیفت, برنامه شیفت به وقت تهران (+5 more)

### Community 113 - "Design language v2 doc"
Cohesion: 0.24
Nodes (12): Design language v2 doc, کارت جزئیات کنار نوار شیفت, رسید با نمایش ساعت ورود و خروج کنار هم, کارت حضور با یک اقدام متناسب با آخرین ثبت, نمایشگر صندوق با کد و زمان باقی‌مانده, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), کارکرد روزها با رسید و سابقه بررسی, Floating navy header capsule (single nav, no bottom bar) (+4 more)

### Community 114 - "next.config.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 115 - "DieCard.tsx"
Cohesion: 0.26
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 116 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 117 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 118 - "react"
Cohesion: 0.20
Nodes (5): firstAnswer, heard(), LIVE_EVENT, LiveRefresh(), react

### Community 119 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 120 - "members/collections.ts"
Cohesion: 0.20
Nodes (9): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, PHOTO_MIME_TYPES (+1 more)

### Community 121 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 122 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 124 - "run.sh"
Cohesion: 0.25
Nodes (7): ABI_SHIFT_TEST_CONTAINER, DATABASE_URL, PAYLOAD_SECRET, POSTGRES_PASSWORD, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 125 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.25
Nodes (7): امنیت، به زبان ساده, برنامه شیفت‌ها, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

### Community 126 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 127 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 128 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 129 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 130 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 131 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 132 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 133 - "ErrorWatch.tsx"
Cohesion: 0.47
Nodes (4): metadata, NotFound(), ErrorWatch(), TrackNotFound()

### Community 134 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 135 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 137 - "footerPages.ts"
Cohesion: 0.53
Nodes (4): FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized()

### Community 138 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 139 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **74 isolated node(s):** `ABI_SHIFT_EPOCH`, `ABI_SHIFT_SUITE`, `ABI_SHIFT_TEST_CONTAINER`, `ABI_SHIFT_TEST_PASSWORD`, `DATABASE_URL` (+69 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1208 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **43 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `fonts.ts`, `tehranDate`, `getPayloadClient`, `store.ts`, `ShiftRoom.tsx`, `ErrorWatch.tsx`, `toFaDigits`, `MenuExperience.tsx`, `MenuDesk.tsx`, `security.ts`, `menu/queries.ts`, `footerPages.ts`, `Stats.tsx`, `serverErrors.ts`, `Gramophone.tsx`, `MusicRoom.tsx`, `TableRoom.tsx`, `counter/actions.ts`, `Tapes.tsx`, `counter/page.tsx`, `journal/[slug]/page.tsx`, `members/server.ts`, `apps_web_src_payload_types`, `src/constants.ts`, `notes.ts`, `faNum`, `useToast`, `MyCard.tsx`, `site.ts`, `TicketBooth.tsx`, `ItemRow.tsx`, `[locale]/menu/page.tsx`, `ShopWindow.tsx`, `WritingDesk.tsx`, `PhoneCorner.tsx`, `web/package.json`, `revalidate.ts`, `menu/[slug]/page.tsx`, `[locale]/layout.tsx`, `RecordFlow.tsx`, `keys.ts`, `ItemSheet.tsx`, `games.ts`, `WaysTable.tsx`, `state.ts`, `(payload)/layout.tsx`, `engine/server.ts`, `EngineRoom.tsx`, `engine/page.tsx`, `SailNav.tsx`, `passes.ts`, `SectionGate`, `SiteFooter.tsx`, `proxy.ts`, `SurveyRunner.tsx`, `views.tsx`, `surveys/queries.ts`, `HarborHero.tsx`, `[locale]/page.tsx`, `SeasonFeature.tsx`, `next.config.ts`, `DieCard.tsx`, `InstagramShelf.tsx`, `react`?**
  _High betweenness centrality (0.187) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `ABI_SHIFT_EPOCH`, `ABI_SHIFT_SUITE`, `ABI_SHIFT_TEST_CONTAINER` to the rest of the system?**
  _74 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `store.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07551299589603283 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `store.ts`, `SheetSwipe.tsx`, `getPayloadClient`, `ShiftRoom.tsx`, `ErrorWatch.tsx`, `toFaDigits`, `next`, `MenuDesk.tsx`, `MenuExperience.tsx`, `menu/queries.ts`, `SeasonLayer.tsx`, `Stats.tsx`, `Gramophone.tsx`, `Booth.tsx`, `MusicRoom.tsx`, `TableRoom.tsx`, `counter/actions.ts`, `Tapes.tsx`, `SignboardRoom.tsx`, `counter/page.tsx`, `journal/[slug]/page.tsx`, `PricesRoom.tsx`, `src/constants.ts`, `notes.ts`, `faNum`, `useToast`, `MyCard.tsx`, `PageLoading`, `TicketBooth.tsx`, `HallView.tsx`, `ItemRow.tsx`, `[locale]/menu/page.tsx`, `ShopWindow.tsx`, `RepeatShift.tsx`, `time.ts`, `WritingDesk.tsx`, `PhoneCorner.tsx`, `web/package.json`, `menu/[slug]/page.tsx`, `[locale]/layout.tsx`, `RecordFlow.tsx`, `Composer.tsx`, `ItemSheet.tsx`, `games.ts`, `WaysTable.tsx`, `(payload)/layout.tsx`, `EngineRoom.tsx`, `trayStore.ts`, `engine/page.tsx`, `SailNav.tsx`, `SiteFooter.tsx`, `SurveyRunner.tsx`, `views.tsx`, `HomeInstall.tsx`, `HarborHero.tsx`, `[locale]/page.tsx`, `SeasonFeature.tsx`, `DieCard.tsx`, `Insights.tsx`, `SurveyResults.tsx`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **Should `tehranDate` be split into smaller, more focused modules?**
  _Cohesion score 0.07317073170731707 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._