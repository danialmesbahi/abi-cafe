# Graph Report - Abi Cafe - Shifts  (2026-12-05)

## Corpus Check
- 599 files · ~354,918 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 93 file(s) not represented in the graph (top: .css 80, (none) 9, .example 2)

## Summary
- 3800 nodes · 11177 edges · 150 communities (136 shown, 14 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 134 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `21a29890`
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
- PhoneDesk.tsx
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
- app-icon.cjs
- CLAUDE.md (project instructions for Claude)
- scripts
- src/constants.ts
- session.ts
- instagramFeed.ts
- counter/layout.tsx
- Shell.tsx
- Voices.ts
- contracts/src/index.ts
- trayStore.ts
- holds
- matchScore
- counter/me/page.tsx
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
- counter/actions.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- SurveyDesk.tsx
- store.ts
- web/package.json
- state.ts
- menu/route.ts
- Surveys.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- browser.sh
- jalali.ts
- devDependencies
- members/collections.ts
- menu/actions.ts
- passes.ts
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
- Dropdown.tsx
- llms.ts
- ref_vitest
- passes.ts
- kit.tsx
- EngineRoom.tsx
- engine.test.ts
- MyCard.tsx
- pwa.ts
- season.spec.ts
- demo-voices.ts
- persian.ts
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- SeasonLayer.tsx
- dependencies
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
- today/data.ts
- دفتر شیفت و حضور کافه
- ipad.cjs
- @payloadcms/db-postgres
- realMenu.ts
- phone.cjs
- Shelves.tsx
- install-git-hooks.sh
- PhoneCorner.tsx
- cdn-mode.sh
- engine-setup.sh
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- اتاق‌ها (staff rooms, one per door)
- StaffNotes.ts
- counter-music.spec.ts
- games.spec.ts
- demo-voices.ts
- [locale]/layout.tsx
- scripts
- shot.mjs
- payload.config.ts
- notes.ts
- serverErrors.ts
- scripts
- @playwright/test
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 179 edges
2. `toFaDigits()` - 146 edges
3. `next` - 143 edges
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

## Communities (150 total, 14 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.08
Nodes (47): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+39 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.06
Nodes (57): RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton(), Tab (+49 more)

### Community 3 - "preview-main.mjs"
Cohesion: 0.08
Nodes (39): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+31 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.06
Nodes (61): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+53 more)

### Community 5 - "members/server.ts"
Cohesion: 0.07
Nodes (48): DELETE(), dynamic, GET(), dynamic, MePage(), metadata, MyCard(), codeHashOf() (+40 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.13
Nodes (48): getPayloadClient, saveWindowAction(), deleteStoryAction(), deleteCategoryAction(), deleteItemAction(), first(), saveCategoryAction(), saveItemAction() (+40 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (27): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+19 more)

### Community 8 - "attendanceActions.ts"
Cohesion: 0.09
Nodes (54): readAttendanceMonthAction(), readAttendanceQueueAction(), readCashierCodeAction(), readDutyPlansAction(), respond(), Staff, counterModeNow(), cashierCode() (+46 more)

### Community 9 - "security.ts"
Cohesion: 0.10
Nodes (48): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+40 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (39): centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door(), go() (+31 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (33): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+25 more)

### Community 13 - "home/data.ts"
Cohesion: 0.16
Nodes (25): daysBetween(), jalaliDayMonth(), toJalali(), getShelf(), idOf(), Pick, SeasonSheet, Shelf (+17 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.08
Nodes (43): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), Drizzle, getTables() (+35 more)

### Community 15 - "payload"
Cohesion: 0.14
Nodes (18): guardFields(), allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField(), userOf() (+10 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (43): relativeUrl(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+35 more)

### Community 19 - "PhoneDesk.tsx"
Cohesion: 0.29
Nodes (6): coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW

### Community 20 - "TodayBoard.tsx"
Cohesion: 0.14
Nodes (19): faNum(), signed(), remove(), AnnounceSheet(), Entry, Group, IDEAS, initial() (+11 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.10
Nodes (24): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, getRecords(), RecordVM, HarborHero(), HERO_ART (+16 more)

### Community 22 - "SurveyRunner.tsx"
Cohesion: 0.09
Nodes (34): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSource() (+26 more)

### Community 23 - "shifts/actions.ts"
Cohesion: 0.11
Nodes (38): down(), up(), Sheet(), acceptCoverageAction(), change(), coverageNeedAction(), deleteAbsenceAction(), deleteShiftAction() (+30 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (37): roomScrollTo(), pickMeal(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant (+29 more)

### Community 26 - "apps_web_src_payload_types"
Cohesion: 0.13
Nodes (23): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+15 more)

### Community 27 - "toFaDigits"
Cohesion: 0.15
Nodes (34): readClockAction(), reviewAttendanceAction(), saveAttendanceFenceAction(), saveDutyPlanAction(), stampAttendanceAction(), AttendanceClock(), submit(), tick() (+26 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.08
Nodes (35): Steam(), useDragRail(), DISC_ART, ITEM_ART, TAG_LABEL, ArrowIcon(), CheckIcon(), CupTile() (+27 more)

### Community 29 - "MenuExperience.tsx"
Cohesion: 0.06
Nodes (53): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+45 more)

### Community 30 - "ItemRow.tsx"
Cohesion: 0.10
Nodes (41): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+33 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.14
Nodes (16): DoozState, PlayerT, Seat, canPlay(), LINES, Mark, winningLine(), Guest (+8 more)

### Community 32 - "app-icon.cjs"
Cohesion: 0.22
Nodes (6): brand, fs, out, path, sharp, waves

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.18
Nodes (9): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+1 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "src/constants.ts"
Cohesion: 0.07
Nodes (51): metadata, NotFound(), metadata, RecordPage(), useSitePath(), formatDuration(), AnalyticsTracker(), flush() (+43 more)

### Community 36 - "session.ts"
Cohesion: 0.18
Nodes (17): dynamic, KeysPage(), metadata, dynamic, LoginPage(), metadata, safeNext(), logoutAction() (+9 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.08
Nodes (37): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), cleanHandle() (+29 more)

### Community 38 - "counter/layout.tsx"
Cohesion: 0.09
Nodes (25): CounterLayout(), metadata, viewport, dynamic, displayFa, displayLatin, fontVariables, serifFa (+17 more)

### Community 39 - "Shell.tsx"
Cohesion: 0.07
Nodes (46): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+38 more)

### Community 40 - "Voices.ts"
Cohesion: 0.14
Nodes (13): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit, Posts (+5 more)

### Community 41 - "contracts/src/index.ts"
Cohesion: 0.13
Nodes (16): QuestionShape, ratingBounds(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, memberCodeSchema, MemberProfileInput (+8 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.11
Nodes (26): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, closeIcon (+18 more)

### Community 43 - "holds"
Cohesion: 0.16
Nodes (19): holds(), canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule(), scheduleRead(), scheduleRequest(), shiftContext (+11 more)

### Community 44 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 45 - "counter/me/page.tsx"
Cohesion: 0.14
Nodes (21): dynamic, MePage(), metadata, LoginResult, PasswordResult, Eye(), JsFlag(), NameEditor() (+13 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (44): faMoney(), Option, Filters, GAPS, HasIcon, ING, INK_HEX, ItemPanel() (+36 more)

### Community 47 - "Voices.ts"
Cohesion: 0.14
Nodes (13): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+5 more)

### Community 48 - "proxy.ts"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 49 - "views.tsx"
Cohesion: 0.21
Nodes (14): BadgesView(), clamp(), Drag, FlavorView(), at(), Hours(), ink(), INK_HEX (+6 more)

### Community 50 - "next"
Cohesion: 0.06
Nodes (56): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+48 more)

### Community 51 - "ShopWindow.tsx"
Cohesion: 0.20
Nodes (16): Window, glide(), PageMap(), Part, sectionLabel(), Status, FIELDS, Picker() (+8 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "ShiftRoom.tsx"
Cohesion: 0.10
Nodes (53): Change, newPart(), Props, ShiftRoom(), create(), edit(), open(), replaceWithLatest() (+45 more)

### Community 55 - "menu/queries.ts"
Cohesion: 0.10
Nodes (26): NEW, ChoiceGroupVM, SeasonPick, Menu, DietTag, Emblem, HOUR_RE, Ingredient (+18 more)

### Community 56 - "site.ts"
Cohesion: 0.12
Nodes (25): robots(), AboutPage(), revalidate, JournalPage(), metadata, revalidate, metadata, revalidate (+17 more)

### Community 57 - "counter/actions.ts"
Cohesion: 0.12
Nodes (38): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+30 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.19
Nodes (19): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), DailyStats (nightly rollup of raw events), در آبی (blue door login), امروز (staff home: greeting + doors for held keys) (+11 more)

### Community 59 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (13): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+5 more)

### Community 60 - "store.ts"
Cohesion: 0.08
Nodes (33): dynamic, metadata, ShiftPage(), tehranDate(), AttendanceDesk(), Params, getShiftBoard(), requireShiftRoom() (+25 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "state.ts"
Cohesion: 0.17
Nodes (19): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), COUNTER_MODES, CounterMode, DEFAULT_MODES (+11 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "Surveys.ts"
Cohesion: 0.21
Nodes (8): formatSlug(), slugField(), MenuCategories, common, options, questionBlocks, surveyResultsAccess, Surveys

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 67 - "jalali.ts"
Cohesion: 0.24
Nodes (19): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+11 more)

### Community 68 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 69 - "members/collections.ts"
Cohesion: 0.18
Nodes (9): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, VoicePhotos (+1 more)

### Community 70 - "menu/actions.ts"
Cohesion: 0.08
Nodes (32): CategoryDraft, CategoryDraftInput, Flags, ItemDraft, ItemDraftInput, money, reorderCategoriesAction(), reorderItemsAction() (+24 more)

### Community 71 - "passes.ts"
Cohesion: 0.24
Nodes (8): token(), until(), wait(), sign(), signGuestToken(), verifyGuestToken(), guestNameSchema, passClaimSchema

### Community 72 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 73 - "کار تیمی (Team workflow guide)"
Cohesion: 0.17
Nodes (11): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod), کار تیمی (Team workflow guide) (+3 more)

### Community 74 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "faNum"
Cohesion: 0.14
Nodes (22): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), save(), dayOf() (+14 more)

### Community 77 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.06
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "Dooz"
Cohesion: 0.29
Nodes (3): Dooz, DoozPlayer, isFull()

### Community 80 - "menu/[slug]/page.tsx"
Cohesion: 0.20
Nodes (19): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, everything(), globalChange(), lastChange(), newest() (+11 more)

### Community 81 - "next.config.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "Tapes.tsx"
Cohesion: 0.10
Nodes (41): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+33 more)

### Community 83 - "surveys/data.ts"
Cohesion: 0.33
Nodes (8): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), SurveyResults, toQuestionShapes()

### Community 84 - "seo-round2.test.ts"
Cohesion: 0.10
Nodes (31): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+23 more)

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
Nodes (13): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+5 more)

### Community 91 - "Hall"
Cohesion: 0.25
Nodes (3): clear(), Hall, GuestClaims

### Community 93 - "SectionGate"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "Dropdown.tsx"
Cohesion: 0.36
Nodes (6): Dropdown(), HOURS, QUARTERS, TimePick(), usePhone(), CategoryEditor()

### Community 96 - "llms.ts"
Cohesion: 0.15
Nodes (14): GET(), revalidate, GET(), revalidate, lexicalToPlainText(), LexNode, hoursLine(), llmsText() (+6 more)

### Community 97 - "ref_vitest"
Cohesion: 0.32
Nodes (4): fakeReq(), revalidateSite, runAfterChange(), vite-tsconfig-paths

### Community 98 - "passes.ts"
Cohesion: 0.10
Nodes (25): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+17 more)

### Community 99 - "kit.tsx"
Cohesion: 0.52
Nodes (5): ExitIcon(), Leave(), LogoutKey(), Toast, useDialog()

### Community 100 - "EngineRoom.tsx"
Cohesion: 0.15
Nodes (21): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+13 more)

### Community 101 - "engine.test.ts"
Cohesion: 0.19
Nodes (19): device(), engineConfigured(), ensureEngine(), guestMode(), loadEngine(), log(), OWNER(), readStoredModes() (+11 more)

### Community 102 - "MyCard.tsx"
Cohesion: 0.09
Nodes (26): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, Profile() (+18 more)

### Community 103 - "pwa.ts"
Cohesion: 0.31
Nodes (9): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+1 more)

### Community 104 - "season.spec.ts"
Cohesion: 0.29
Nodes (6): MONTH_THEMES, MORE, now, OFF, setSeason(), thisMonth

### Community 105 - "demo-voices.ts"
Cohesion: 0.33
Nodes (6): ctx(), dirname, run(), sleeveImage(), MUSIC, dotenv

### Community 107 - "persian.ts"
Cohesion: 0.21
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), toLatinDigits(), weekday (+2 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), run() (+5 more)

### Community 111 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+29 more)

### Community 114 - "HomeInstall.tsx"
Cohesion: 0.19
Nodes (12): tehranDayLine(), clock(), HomeInstall(), INSIDE, InstallApp(), LABEL, InstallPrompt, InstallState (+4 more)

### Community 116 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 117 - "InstagramShelf.tsx"
Cohesion: 0.19
Nodes (17): toFaDigits(), Card(), SeasonFeature(), SeasonLeft(), two(), useNow(), timeLeft(), Album() (+9 more)

### Community 118 - "engine/page.tsx"
Cohesion: 0.15
Nodes (17): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+9 more)

### Community 119 - "Architecture doc"
Cohesion: 0.15
Nodes (9): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+1 more)

### Community 120 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 122 - "keys.ts"
Cohesion: 0.11
Nodes (23): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), SECURE_COOKIES, doorsFor(), fa(), tableScansSince(), audit, guardDelete(), guardKeepers() (+15 more)

### Community 123 - "today/data.ts"
Cohesion: 0.33
Nodes (6): Board, BoardCategory, BoardItem, BoardShelf, getBoard(), offSeason()

### Community 124 - "دفتر شیفت و حضور کافه"
Cohesion: 0.40
Nodes (4): آزمون محلی, برنامه کار, ثبت حضور و کارکرد, دفتر شیفت و حضور کافه

### Community 125 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 126 - "@payloadcms/db-postgres"
Cohesion: 0.02
Nodes (8): FIX, key(), Layers, up(), down(), up(), migrations, @payloadcms/db-postgres

### Community 127 - "realMenu.ts"
Cohesion: 0.17
Nodes (7): main(), up(), DRAWN, SYRUP, importRealMenu(), Row, ShelfDoc

### Community 128 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 129 - "Shelves.tsx"
Cohesion: 0.20
Nodes (11): deleteShelfAction(), Desk, DeskCategory, DeskItem, DeskShelf, fresh(), newOption(), ShelvesView() (+3 more)

### Community 133 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 138 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 139 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.11
Nodes (16): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), PriceChanges (read-only price history), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export) (+8 more)

### Community 140 - "StaffNotes.ts"
Cohesion: 0.24
Nodes (7): isStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes

### Community 143 - "games.spec.ts"
Cohesion: 0.33
Nodes (3): codes, phone(), tag

### Community 144 - "demo-voices.ts"
Cohesion: 0.18
Nodes (10): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+2 more)

### Community 145 - "[locale]/layout.tsx"
Cohesion: 0.10
Nodes (24): generateMetadata(), SiteLayout(), viewport, defaultLocale, isLocale(), Locale, localeMeta, locales (+16 more)

### Community 148 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 152 - "payload.config.ts"
Cohesion: 0.08
Nodes (26): Item, MEALS, clean(), KEEP, onCollection(), onGlobal(), persianText(), AnalyticsEvents (+18 more)

### Community 153 - "notes.ts"
Cohesion: 0.10
Nodes (34): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+26 more)

### Community 166 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 186 - "@playwright/test"
Cohesion: 0.10
Nodes (10): pages, OWNED, adminApi(), BASE, isOn(), KEEPER, settled(), ROOMS (+2 more)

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

- **Why does `next` connect `next` to `Stats.tsx`, `Gramophone.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `attendanceActions.ts`, `security.ts`, `PhoneCorner.tsx`, `TicketBooth.tsx`, `TableRoom.tsx`, `[locale]/layout.tsx`, `WritingDesk.tsx`, `[locale]/page.tsx`, `SurveyRunner.tsx`, `shifts/actions.ts`, `notes.ts`, `apps_web_src_payload_types`, `toFaDigits`, `ItemSheet.tsx`, `MenuExperience.tsx`, `ItemRow.tsx`, `src/constants.ts`, `session.ts`, `serverErrors.ts`, `counter/layout.tsx`, `Shell.tsx`, `trayStore.ts`, `counter/me/page.tsx`, `MenuDesk.tsx`, `proxy.ts`, `views.tsx`, `ShopWindow.tsx`, `ShiftRoom.tsx`, `site.ts`, `counter/actions.ts`, `SurveyDesk.tsx`, `store.ts`, `web/package.json`, `state.ts`, `menu/route.ts`, `menu/actions.ts`, `menu/[slug]/page.tsx`, `next.config.ts`, `Tapes.tsx`, `seo-round2.test.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `SectionGate`, `passes.ts`, `EngineRoom.tsx`, `engine.test.ts`, `MyCard.tsx`, `WaysTable.tsx`, `InstagramShelf.tsx`, `engine/page.tsx`?**
  _High betweenness centrality (0.229) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _52 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Stats.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08470588235294117 - nodes in this community are weakly interconnected._
- **Why does `react` connect `trayStore.ts` to `Stats.tsx`, `Shelves.tsx`, `Booth.tsx`, `Gramophone.tsx`, `MusicRoom.tsx`, `PhoneCorner.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `games.ts`, `TicketBooth.tsx`, `TableRoom.tsx`, `[locale]/layout.tsx`, `WritingDesk.tsx`, `PhoneDesk.tsx`, `TodayBoard.tsx`, `[locale]/page.tsx`, `SurveyRunner.tsx`, `shifts/actions.ts`, `PageLoading`, `notes.ts`, `PricesRoom.tsx`, `toFaDigits`, `ItemSheet.tsx`, `MenuExperience.tsx`, `ItemRow.tsx`, `src/constants.ts`, `session.ts`, `counter/layout.tsx`, `Shell.tsx`, `counter/me/page.tsx`, `MenuDesk.tsx`, `views.tsx`, `next`, `ShopWindow.tsx`, `ShiftRoom.tsx`, `menu/queries.ts`, `counter/actions.ts`, `SurveyDesk.tsx`, `web/package.json`, `jalali.ts`, `SurveyResults.tsx`, `faNum`, `Insights.tsx`, `menu/[slug]/page.tsx`, `Tapes.tsx`, `seo-round2.test.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `Dropdown.tsx`, `llms.ts`, `kit.tsx`, `EngineRoom.tsx`, `MyCard.tsx`, `SeasonLayer.tsx`, `SignboardRoom.tsx`, `HomeInstall.tsx`, `WaysTable.tsx`, `engine/page.tsx`?**
  _High betweenness centrality (0.131) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08961038961038961 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._