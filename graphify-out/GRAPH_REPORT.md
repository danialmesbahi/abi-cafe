# Graph Report - Abi Cafe  (2026-11-09)

## Corpus Check
- 594 files · ~359,832 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 96 file(s) not represented in the graph (top: .css 83, (none) 8, .example 2)

## Summary
- 3834 nodes · 11153 edges · 199 communities (153 shown, 46 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 121 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f94f2946`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Stats.tsx
- Gramophone.tsx
- Booth.tsx
- instagramFeed.ts
- MusicRoom.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- TabSettings.tsx
- TabPoints.tsx
- dependencies
- games.ts
- server-only
- Posts.ts
- TableRoom.tsx
- counter/actions.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- VoiceRecorder.tsx
- counter/page.tsx
- [locale]/page.tsx
- payload
- MenuExperience.tsx
- games/package.json
- persian.ts
- [slug]/page/[n]/page.tsx
- tables/limits.ts
- ItemSheet.tsx
- FlavorMap.tsx
- formatPrice
- Hall.ts
- ref_path
- CLAUDE.md (project instructions for Claude)
- scripts
- PhoneCorner.tsx
- reports/data.ts
- instagramFeed.ts
- counter/layout.tsx
- json
- Browse.tsx
- contracts/src/index.ts
- trayStore.ts
- react
- apiGate
- holds
- MenuDesk.tsx
- faNum
- state.ts
- tables/data.ts
- requireStaff
- SeasonFeature.tsx
- contracts/package.json
- compilerOptions
- HomeInstall.tsx
- card.ts
- menu/constants.ts
- keys.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- 20261031_015100_v26_cup_layers.ts
- home/data.ts
- web/package.json
- WaysTable.tsx
- tehranDate
- Tapes.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Rail.tsx
- ShopWindow.tsx
- read.mjs
- menu/queries.ts
- calls.ts
- tags.ts
- pwa.ts
- tasks/actions.ts
- qr.ts
- update.sh
- Composer.tsx
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- ipHash
- Tapes.tsx
- next.config.ts
- surveys/queries.ts
- اتاق‌ها (staff rooms, one per door)
- EngineRoom.tsx
- SailNav.tsx
- (payload)/layout.tsx
- [locale]/menu/page.tsx
- setup-password.sh
- tokens/package.json
- SiteFooter.tsx
- Hall.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- security.ts
- FrameGate.tsx
- [locale]/games/page.tsx
- views.tsx
- voices/data.ts
- session.ts
- ProfileHome.tsx
- TableBell.tsx
- track
- AGENTS.md
- site.ts
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- react
- counter/page.tsx
- devDependencies
- SignboardRoom.tsx
- install.sh
- [locale]/menu/page.tsx
- @playwright/test
- engine/page.tsx
- Architecture doc
- menu/[slug]/page.tsx
- Voices.ts
- HourPicks.tsx
- points/actions.ts
- CardStamp.tsx
- instagram-avatar-genz.cjs
- SurveyRunner.tsx
- sfx.ts
- payload.config.ts
- [locale]/layout.tsx
- install-git-hooks.sh
- inkCenter.ts
- demo-voices.ts
- cdn-mode.sh
- engine-setup.sh
- Morning daily job (archive board, expire sold-out, roll up stats)
- SurveyDesk.tsx
- ref_vitest
- engine.test.ts
- engine/server.ts
- @payloadcms/db-postgres
- migrations/index.ts
- voice.spec.ts
- toFaDigits
- persian.ts
- instagram-avatar.cjs
- counter/menu/page.tsx
- ipad.cjs
- jalali.ts
- Booth
- realMenu.ts
- boot.ts
- persianText.ts
- shot.mjs
- serverErrors.ts
- voices/route.ts
- state.ts
- Dooz
- RecordFlow.tsx
- dependencies
- phone.cjs
- Hall.ts
- members.spec.ts
- fonts.ts
- games.spec.ts
- scripts
- SurveyResults.tsx
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 209 edges
2. `toFaDigits()` - 151 edges
3. `next` - 142 edges
4. `react` - 123 edges
5. `actor()` - 78 edges
6. `faNum()` - 77 edges
7. `say()` - 73 edges
8. `@payloadcms/db-postgres` - 49 edges
9. `logRoom()` - 49 edges
10. `payload` - 47 edges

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

## Communities (199 total, 46 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.08
Nodes (52): dynamic, metadata, ReportsRoom(), DEVICES, Drizzle, getStats(), HOSTS, ItemRow (+44 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.11
Nodes (35): Sheet(), Toast, useDialog(), Back(), Bars(), Details, EraseButton(), Tab (+27 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.08
Nodes (38): envFile, [model = 'gemini-3.8-flash-tts', voice = 'Zephyr'], ones, out, root, tables(), takes, tens (+30 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.07
Nodes (47): dynamic, metadata, MusicPage(), Sheet, DeskImage, clean(), reorderRecordsAction(), saveRecordAction() (+39 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (34): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+26 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.09
Nodes (68): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, Story, CategoryDraft, CategoryDraftInput, deleteCategoryAction() (+60 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (31): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+23 more)

### Community 8 - "TabSettings.tsx"
Cohesion: 0.14
Nodes (18): openPhoto(), PhotoCrop(), Source, FaceGrid(), ProfileForm(), save(), sendProfile(), Face() (+10 more)

### Community 9 - "TabPoints.tsx"
Cohesion: 0.18
Nodes (26): ActivityLine, clock, dayOf(), fa(), onDay(), relDay(), weeksOf(), calm() (+18 more)

### Community 10 - "dependencies"
Cohesion: 0.05
Nodes (41): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+33 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (42): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+34 more)

### Community 12 - "server-only"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 13 - "Posts.ts"
Cohesion: 0.15
Nodes (12): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit, Posts (+4 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.13
Nodes (30): useToast(), blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), setCallDutyAction() (+22 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.17
Nodes (26): createPersonAction(), keeper(), photoIdOf(), removePhotoAction(), resetPasswordAction(), say(), setActiveAction(), setKeysAction() (+18 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (19): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+11 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (38): dynamic, JournalRoom(), metadata, openStoryAction(), saveStoryAction(), Block, blockNode(), el() (+30 more)

### Community 19 - "VoiceRecorder.tsx"
Cohesion: 0.14
Nodes (24): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+16 more)

### Community 20 - "counter/page.tsx"
Cohesion: 0.09
Nodes (30): dynamic, metadata, TasksPage(), Body(), ForYou(), mark(), markNoteAction(), Kind (+22 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.10
Nodes (24): HomePage(), revalidate, EMBLEM_ART, ON_GRAMOPHONE, getRecords(), RecordVM, HarborHero(), HERO_ART (+16 more)

### Community 22 - "payload"
Cohesion: 0.11
Nodes (16): Item, MEALS, formatSlug(), slugField(), MenuCategories, DAILY, MenuItems, PriceChanges (+8 more)

### Community 23 - "MenuExperience.tsx"
Cohesion: 0.13
Nodes (30): MealGlyph(), DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MenuExperience(), MoodGlyph() (+22 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "persian.ts"
Cohesion: 0.09
Nodes (36): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+28 more)

### Community 26 - "[slug]/page/[n]/page.tsx"
Cohesion: 0.11
Nodes (36): AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+28 more)

### Community 27 - "tables/limits.ts"
Cohesion: 0.17
Nodes (14): Table, cachedStates(), forgetTableCodes(), keepStates(), tableStates(), CALL_REASON_KEYS, CallState, CODE_RE (+6 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.12
Nodes (24): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), flagOf(), ING, ItemSheet() (+16 more)

### Community 29 - "FlavorMap.tsx"
Cohesion: 0.09
Nodes (26): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, Answer (+18 more)

### Community 30 - "formatPrice"
Cohesion: 0.15
Nodes (27): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+19 more)

### Community 31 - "Hall.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "ref_path"
Cohesion: 0.12
Nodes (8): DRAWN, vite-tsconfig-paths, brand, fs, out, path, sharp, waves

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (10): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off) (+2 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 36 - "reports/data.ts"
Cohesion: 0.18
Nodes (18): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+10 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.07
Nodes (47): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), Album() (+39 more)

### Community 38 - "counter/layout.tsx"
Cohesion: 0.11
Nodes (21): CounterLayout(), metadata, viewport, dynamic, swUrl(), AppFeel(), isWords(), KeyMagnet() (+13 more)

### Community 39 - "json"
Cohesion: 0.13
Nodes (31): deviceOf(), dynamic, POST(), dynamic, POST(), DELETE(), dynamic, GET() (+23 more)

### Community 40 - "Browse.tsx"
Cohesion: 0.15
Nodes (20): Browse(), Finding, START, PublicVoice, seen, seeVoice(), anyHeard(), CALM (+12 more)

### Community 41 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (27): dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST(), LIMIT_SCALE (+19 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "react"
Cohesion: 0.16
Nodes (16): LoginResult, setNameAction(), Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon(), NewLockIcon() (+8 more)

### Community 44 - "apiGate"
Cohesion: 0.14
Nodes (22): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), cleanFa() (+14 more)

### Community 45 - "holds"
Cohesion: 0.15
Nodes (22): allow(), allowField(), holdsWorking(), isStaff(), nobody(), publishedOrStaff(), staffField(), userOf() (+14 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (51): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), Dropdown(), usePhone(), blank(), CategoryEditor() (+43 more)

### Community 47 - "faNum"
Cohesion: 0.09
Nodes (35): dynamic, metadata, TodayRoom(), searchKey(), FA, faWord(), haystack, latinWord() (+27 more)

### Community 48 - "state.ts"
Cohesion: 0.26
Nodes (11): sectionOfPath(), snapshot, config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL (+3 more)

### Community 49 - "tables/data.ts"
Cohesion: 0.23
Nodes (11): Drizzle, getTables(), qrSvg(), Row, TablesBoard, tableUrl(), Staff, callDuties() (+3 more)

### Community 50 - "requireStaff"
Cohesion: 0.10
Nodes (32): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+24 more)

### Community 51 - "SeasonFeature.tsx"
Cohesion: 0.23
Nodes (14): SeasonCard(), useNow(), Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, SeasonTile() (+6 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "HomeInstall.tsx"
Cohesion: 0.19
Nodes (10): clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs, subscribe() (+2 more)

### Community 55 - "card.ts"
Cohesion: 0.07
Nodes (66): fromJalali(), pad(), up(), activityOf(), CardFields, Drizzle, findByCode(), isLive() (+58 more)

### Community 56 - "menu/constants.ts"
Cohesion: 0.10
Nodes (20): NEW, Bean(), Cube(), ING, TasteMeter(), Emblem, HOUR_RE, Ingredient (+12 more)

### Community 57 - "keys.ts"
Cohesion: 0.11
Nodes (24): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), guardFields(), Door, doorsFor(), fa(), tableScansSince(), rank(), Room (+16 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "home/data.ts"
Cohesion: 0.11
Nodes (35): addMonths(), daysBetween(), jalaliDayMonth(), jalaliMonthLength(), monthsRange(), toJalali(), tehranDate(), getShelf() (+27 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (22): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+14 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.15
Nodes (20): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+12 more)

### Community 63 - "tehranDate"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "Tapes.tsx"
Cohesion: 0.16
Nodes (21): formatDayMonth(), formatDuration(), RowFace(), PhotoView(), seekVoice, setVoiceSteps(), Stage(), DECK_LIGHT (+13 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Rail.tsx"
Cohesion: 0.13
Nodes (28): dynamic, MePage(), metadata, badgesAction(), BadgeContext, Badges, FrameGate(), useBadges() (+20 more)

### Community 67 - "ShopWindow.tsx"
Cohesion: 0.11
Nodes (25): relativeUrl(), idOf(), Pick, SeasonSheet, Shelf, thumb(), Window, glide() (+17 more)

### Community 68 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 69 - "menu/queries.ts"
Cohesion: 0.14
Nodes (18): ChoiceGroupVM, DietTag, isSoldOut(), MenuItemVM, toChoicesVM(), toItemVM(), categorySkin(), INK_SKIN (+10 more)

### Community 70 - "calls.ts"
Cohesion: 0.17
Nodes (21): dynamic, GET(), acceptCall(), AcceptResult, alone(), bump(), callsVersion(), cancelCall() (+13 more)

### Community 71 - "tags.ts"
Cohesion: 0.13
Nodes (26): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), single() (+18 more)

### Community 72 - "pwa.ts"
Cohesion: 0.28
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 73 - "tasks/actions.ts"
Cohesion: 0.17
Nodes (11): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod), کار تیمی (Team workflow guide) (+3 more)

### Community 74 - "qr.ts"
Cohesion: 0.12
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "Composer.tsx"
Cohesion: 0.13
Nodes (23): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove(), save() (+15 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.07
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "ipHash"
Cohesion: 0.13
Nodes (20): dynamic, GET(), dynamic, POST(), dynamic, GET(), dynamic, POST() (+12 more)

### Community 80 - "Tapes.tsx"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "surveys/queries.ts"
Cohesion: 0.20
Nodes (12): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+4 more)

### Community 83 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.15
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 84 - "EngineRoom.tsx"
Cohesion: 0.12
Nodes (27): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+19 more)

### Community 85 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "[locale]/menu/page.tsx"
Cohesion: 0.13
Nodes (18): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+10 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SiteFooter.tsx"
Cohesion: 0.24
Nodes (13): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+5 more)

### Community 91 - "Hall.ts"
Cohesion: 0.23
Nodes (4): clear(), Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.18
Nodes (11): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+3 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "security.ts"
Cohesion: 0.14
Nodes (21): dynamic, POST(), dynamic, GET(), PURPOSES, AudioContainer, b64(), ImageKind (+13 more)

### Community 96 - "FrameGate.tsx"
Cohesion: 0.27
Nodes (5): ago(), CallAlerts(), sleep(), Voice, StaffCall

### Community 98 - "[locale]/games/page.tsx"
Cohesion: 0.27
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 99 - "views.tsx"
Cohesion: 0.09
Nodes (29): JALALI_MONTHS, Desk, DeskCategory, DeskItem, DeskShelf, HOURS, Option, QUARTERS (+21 more)

### Community 100 - "voices/data.ts"
Cohesion: 0.13
Nodes (17): RATES, useAudio(), VoiceAudio, BoothVoice, NO_STATS, tehranDay, VoiceStats, VoiceStatus (+9 more)

### Community 101 - "session.ts"
Cohesion: 0.15
Nodes (20): dynamic, LoginPage(), metadata, safeNext(), forgetRate(), ActionResult, audit(), changePasswordAction() (+12 more)

### Community 102 - "ProfileHome.tsx"
Cohesion: 0.14
Nodes (16): Loading(), isTab(), Last, ProfileHome(), go(), keys(), recall(), since() (+8 more)

### Community 103 - "TableBell.tsx"
Cohesion: 0.21
Nodes (11): noteSitting(), openTableSitting(), SITTING_EVENT, sittingUntil(), CALL_REASON, CALL_REASONS, GuestCall, GuestTable (+3 more)

### Community 104 - "track"
Cohesion: 0.16
Nodes (17): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), optedOut(), queue (+9 more)

### Community 107 - "site.ts"
Cohesion: 0.13
Nodes (20): GET(), revalidate, GET(), revalidate, robots(), pending, pingIndexNow(), send() (+12 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), run() (+5 more)

### Community 110 - "react"
Cohesion: 0.13
Nodes (6): ACTIONS, VoiceDoc, fmt, yearFmt, @payloadcms/ui, react

### Community 111 - "counter/page.tsx"
Cohesion: 0.14
Nodes (18): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+10 more)

### Community 112 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): dynamic, metadata, SettingsRoom(), getSignboard(), Signboard, faShort(), openState, shiftEnd() (+29 more)

### Community 116 - "[locale]/menu/page.tsx"
Cohesion: 0.14
Nodes (20): manifest(), MEAL_LABEL, MenuPage(), revalidate, everything(), globalChange(), lastChange(), newest() (+12 more)

### Community 117 - "@playwright/test"
Cohesion: 0.10
Nodes (11): pages, stamp, adminApi(), BASE, isOn(), KEEPER, settled(), ROOMS (+3 more)

### Community 118 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 119 - "Architecture doc"
Cohesion: 0.15
Nodes (9): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+1 more)

### Community 121 - "menu/[slug]/page.tsx"
Cohesion: 0.25
Nodes (15): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, ItemPage(), TAG_LABEL, DIET_TAGS, findItem() (+7 more)

### Community 122 - "Voices.ts"
Cohesion: 0.15
Nodes (12): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+4 more)

### Community 123 - "HourPicks.tsx"
Cohesion: 0.19
Nodes (8): HourGlyph(), HourPicks(), Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote(), react-dom

### Community 124 - "points/actions.ts"
Cohesion: 0.10
Nodes (39): formatNumber(), cardOf(), findCardAction(), FoundCard, MemberDoc, printDoneAction(), renewCardAction(), RULE_LIMITS (+31 more)

### Community 125 - "CardStamp.tsx"
Cohesion: 0.48
Nodes (4): CARD_EVENT, CardHint, readCardHint(), CardStamp()

### Community 126 - "instagram-avatar-genz.cjs"
Cohesion: 0.20
Nodes (7): { chromium }, designs, fluke(), flukeMark(), fs, subs, T

### Community 127 - "SurveyRunner.tsx"
Cohesion: 0.23
Nodes (14): getSource(), FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE (+6 more)

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "payload.config.ts"
Cohesion: 0.06
Nodes (31): AnalyticsEvents, Authors, group, JournalCategories, Tags, GamePasses, MEDIA_KEYS, notifyVoiceTask (+23 more)

### Community 130 - "[locale]/layout.tsx"
Cohesion: 0.11
Nodes (22): generateMetadata(), SiteLayout(), viewport, defaultLocale, isLocale(), Locale, localeMeta, locales (+14 more)

### Community 132 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 133 - "demo-voices.ts"
Cohesion: 0.17
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+4 more)

### Community 137 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 138 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (13): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+5 more)

### Community 139 - "ref_vitest"
Cohesion: 0.21
Nodes (8): token(), until(), wait(), states, sign(), signGuestToken(), verifyGuestToken(), guestNameSchema

### Community 140 - "engine.test.ts"
Cohesion: 0.17
Nodes (9): closed, EngineLog, EngineRoom, DEFAULT_MODES, base32(), totpAt(), RFC-6238, OWNED (+1 more)

### Community 144 - "engine/server.ts"
Cohesion: 0.32
Nodes (13): clientIp(), device(), engineConfigured(), engineOwner(), engineSession(), log(), OWNER(), same() (+5 more)

### Community 149 - "voice.spec.ts"
Cohesion: 0.40
Nodes (4): call(), created, photoFile, speak()

### Community 151 - "toFaDigits"
Cohesion: 0.12
Nodes (26): toFaDigits(), CardFront(), announceCard(), Ceremony(), story(), load(), saveStory(), storyBlob() (+18 more)

### Community 152 - "persian.ts"
Cohesion: 0.23
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), toLatinDigits(), weekday (+2 more)

### Community 153 - "instagram-avatar.cjs"
Cohesion: 0.29
Nodes (7): fs, out(), reach(), sharp, svg(), T, whale()

### Community 154 - "counter/menu/page.tsx"
Cohesion: 0.25
Nodes (9): dynamic, MenuRoom(), metadata, dynamic, metadata, PricesPage(), HeldPage(), getDesk() (+1 more)

### Community 155 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 156 - "jalali.ts"
Cohesion: 0.45
Nodes (10): BREAKS, d2g(), d2j(), div(), g2d(), isLeapJalali(), j2d(), jalCal() (+2 more)

### Community 157 - "Booth"
Cohesion: 0.22
Nodes (8): Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo(), byDay()

### Community 158 - "realMenu.ts"
Cohesion: 0.29
Nodes (6): main(), up(), SYRUP, importRealMenu(), Row, ShelfDoc

### Community 159 - "boot.ts"
Cohesion: 0.40
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 160 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 166 - "voices/route.ts"
Cohesion: 0.33
Nodes (8): POST(), downsample(), dynamic, maxDuration, POST(), CONTAINER_MIME, sniffImage(), isAllowedPhotoMime()

### Community 168 - "state.ts"
Cohesion: 0.39
Nodes (8): cardsShut(), counterModeNow(), G, guestModeNow(), keysIn(), modesNow(), offKeys(), pausedKeys()

### Community 173 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (21): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+13 more)

### Community 176 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 178 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 179 - "Hall.ts"
Cohesion: 0.29
Nodes (6): Guest, GuestT, HALL_CHANNEL, HallState, GAMES, @colyseus/schema

### Community 182 - "members.spec.ts"
Cohesion: 0.32
Nodes (3): axe(), getCard(), latin()

### Community 188 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 189 - "games.spec.ts"
Cohesion: 0.33
Nodes (3): codes, phone(), tag

### Community 190 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 191 - "SurveyResults.tsx"
Cohesion: 0.70
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1181 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **46 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `[slug]/page/[n]/page.tsx` to `Stats.tsx`, `Gramophone.tsx`, `[locale]/layout.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `TabSettings.tsx`, `TabPoints.tsx`, `SurveyDesk.tsx`, `server-only`, `TableRoom.tsx`, `counter/actions.ts`, `engine/server.ts`, `WritingDesk.tsx`, `VoiceRecorder.tsx`, `counter/page.tsx`, `[locale]/page.tsx`, `toFaDigits`, `MenuExperience.tsx`, `counter/menu/page.tsx`, `ItemSheet.tsx`, `FlavorMap.tsx`, `formatPrice`, `PhoneCorner.tsx`, `serverErrors.ts`, `counter/layout.tsx`, `instagramFeed.ts`, `contracts/src/index.ts`, `react`, `apiGate`, `RecordFlow.tsx`, `MenuDesk.tsx`, `faNum`, `state.ts`, `requireStaff`, `SeasonFeature.tsx`, `fonts.ts`, `web/package.json`, `WaysTable.tsx`, `tehranDate`, `Tapes.tsx`, `Rail.tsx`, `ShopWindow.tsx`, `ipHash`, `next.config.ts`, `surveys/queries.ts`, `EngineRoom.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `[locale]/menu/page.tsx`, `SiteFooter.tsx`, `SectionGate.tsx`, `security.ts`, `[locale]/games/page.tsx`, `views.tsx`, `session.ts`, `track`, `site.ts`, `react`, `counter/page.tsx`, `SignboardRoom.tsx`, `[locale]/menu/page.tsx`, `engine/page.tsx`, `menu/[slug]/page.tsx`, `HourPicks.tsx`, `points/actions.ts`, `CardStamp.tsx`, `SurveyRunner.tsx`?**
  _High betweenness centrality (0.238) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Stats.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07769423558897243 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Stats.tsx`, `Gramophone.tsx`, `Booth.tsx`, `[locale]/layout.tsx`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `TabSettings.tsx`, `TabPoints.tsx`, `SurveyDesk.tsx`, `games.ts`, `server-only`, `TableRoom.tsx`, `counter/actions.ts`, `WritingDesk.tsx`, `VoiceRecorder.tsx`, `counter/page.tsx`, `[locale]/page.tsx`, `toFaDigits`, `MenuExperience.tsx`, `persian.ts`, `ItemSheet.tsx`, `FlavorMap.tsx`, `formatPrice`, `PhoneCorner.tsx`, `counter/layout.tsx`, `Browse.tsx`, `trayStore.ts`, `react`, `RecordFlow.tsx`, `MenuDesk.tsx`, `faNum`, `SeasonFeature.tsx`, `HomeInstall.tsx`, `web/package.json`, `WaysTable.tsx`, `SurveyResults.tsx`, `Tapes.tsx`, `Rail.tsx`, `ShopWindow.tsx`, `Composer.tsx`, `Insights.tsx`, `EngineRoom.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `FrameGate.tsx`, `views.tsx`, `voices/data.ts`, `session.ts`, `ProfileHome.tsx`, `TableBell.tsx`, `track`, `SignboardRoom.tsx`, `[locale]/menu/page.tsx`, `engine/page.tsx`, `menu/[slug]/page.tsx`, `HourPicks.tsx`, `points/actions.ts`, `CardStamp.tsx`, `SurveyRunner.tsx`?**
  _High betweenness centrality (0.152) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08771929824561403 - nodes in this community are weakly interconnected._
- **Why does `@payloadcms/db-postgres` connect `@payloadcms/db-postgres` to `Stats.tsx`, `payload.config.ts`, `20261001_224607_v3_staff_keys.ts`, `20261004_164725_v8_staff_photos.ts`, `20260930_015645_v2_music.ts`, `migrations/index.ts`, `20260930_022547_v2_menu_taste.ts`, `20261006_192307_v12_voice_moods.ts`, `realMenu.ts`, `ref_path`, `20261003_204607_v5_seasonal_items.ts`, `20261101_002201_v27a_tables_key.ts`, `20261102_233138_v28a_drink_ingredients.ts`, `20261006_233000_v13_game_passes.ts`, `20261007_004153_v14_menu_choices.ts`, `20261013_041522_v17_tasks_key.ts`, `20261005_022113_v10_about_faq.ts`, `20261013_041521_v16_staff_notes.ts`, `20261016_150125_v20_voice_listens.ts`, `20261017_080213_v21_home_instagram.ts`, `tables/data.ts`, `20260929_223055_initial.ts`, `20261017_221037_v22_instagram_abicafebar.ts`, `20261031_015029_v26a_cup_ingredients.ts`, `20261006_065057_v11_web_vitals.ts`, `20261101_002200_v27_cafe_tables.ts`, `menu/constants.ts`, `20261031_015100_v26_cup_layers.ts`, `20261108_151803_v31_member_links.ts`, `web/package.json`, `20261108_164101_v32_seen_tier.ts`, `card.ts`, `20261007_015741_v15_members.ts`, `20261020_225353_v23_card_skins.ts`, `20261028_010023_v24_voice_photo_shown.ts`, `20261029_115200_v25a_menu_emblems_tags.ts`, `20261108_170451_v33_table_calls.ts`, `20261108_173557_v34_urgent_call.ts`, `Insights.tsx`, `20261004_151351_v7_voice_photos.ts`, `engine/page.tsx`, `20261002_131854_v4_counter_rooms.ts`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._