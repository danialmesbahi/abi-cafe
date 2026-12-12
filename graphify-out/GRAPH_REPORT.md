# Graph Report - abi-tasks-dev-graph.YwD8cG  (2026-12-02)

## Corpus Check
- 622 files · ~379,600 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 98 file(s) not represented in the graph (top: .css 85, (none) 9, .example 2)

## Summary
- 4025 nodes · 11796 edges · 192 communities (144 shown, 48 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 131 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `26fdbdba`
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
- Browse.tsx
- json
- dependencies
- HallView.tsx
- TicketBooth.tsx
- tehranDate
- kit.tsx
- payload.config.ts
- compilerOptions
- PageLoading
- WritingDesk.tsx
- RecordFlow.tsx
- TasksRoom.tsx
- [locale]/page.tsx
- Voices.ts
- card.ts
- games/package.json
- PricesRoom.tsx
- apps_web_src_payload_types
- apps_web_src_modules_counter_components_counter_module
- ItemSheet.tsx
- MenuExperience.tsx
- ItemRow.tsx
- Dooz.ts
- instagram-avatar.cjs
- CLAUDE.md (project instructions for Claude)
- scripts
- SurveyRunner.tsx
- config.ts
- instagramFeed.ts
- [locale]/layout.tsx
- surveys/data.ts
- instagram.ts
- contracts/src/index.ts
- trayStore.ts
- keys.ts
- menu/actions.ts
- [locale]/menu/page.tsx
- MenuDesk.tsx
- TodayBoard.tsx
- proxy.ts
- Shell.tsx
- next
- jsonld.tsx
- contracts/package.json
- compilerOptions
- HomeInstall.tsx
- payload.ts
- route.tsx
- Posts.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- 20261031_015100_v26_cup_layers.ts
- CallAlerts.tsx
- web/package.json
- ShopWindow.tsx
- revalidate.ts
- PhoneCorner.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- reports/data.ts
- jalali.ts
- matchScore
- members.ts
- tags.ts
- StaffNotes.ts
- security.ts
- کار تیمی (Team workflow guide)
- qr.ts
- update.sh
- faNum
- طرح پروفایل مهمان‌ها («کارت آبی»)
- Insights.tsx
- calls.ts
- SurveyDesk.tsx
- next.config.ts
- react
- اتاق‌ها (staff rooms, one per door)
- menu/[slug]/page.tsx
- SailNav.tsx
- (payload)/layout.tsx
- counter/page.tsx
- setup-password.sh
- tokens/package.json
- SiteFooter.tsx
- Hall.ts
- backup.sh
- SectionGate
- ping/route.ts
- TableBell.tsx
- seo-round2.test.ts
- games.ts
- ref_vitest
- StaffTaskShifts.tsx
- engine/server.ts
- InstagramShelf.tsx
- toFaDigits
- pwa.ts
- src/constants.ts
- devDependencies
- engine.spec.ts
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- members/collections.ts
- persianText.ts
- [locale]/games/page.tsx
- SignboardRoom.tsx
- tables/data.ts
- install.sh
- season.spec.ts
- @playwright/test
- server-only
- Architecture doc
- persian.ts
- DoozTable.tsx
- inkCenter.ts
- TabSettings
- points/actions.ts
- cleanFa
- run.sh
- browser-seed.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- cardCode.ts
- SurveyResults.tsx
- install-git-hooks.sh
- track
- ref_path
- cdn-mode.sh
- engine-setup.sh
- menu/queries.ts
- games.spec.ts
- read.mjs
- [locale]/me/page.tsx
- ipad.cjs
- data.test.ts
- ranges.ts
- Morning daily job (archive board, expire sold-out, roll up stats)
- migrations/index.ts
- @payloadcms/db-postgres
- counter-music.spec.ts
- scripts
- SheetSwipe.tsx
- ref_node_crypto
- serverErrors.ts
- tokens/src/index.ts
- voice.spec.ts
- members.spec.ts
- tables/limits.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 216 edges
2. `toFaDigits()` - 158 edges
3. `next` - 144 edges
4. `react` - 126 edges
5. `faNum()` - 85 edges
6. `actor()` - 81 edges
7. `say()` - 74 edges
8. `@payloadcms/db-postgres` - 58 edges
9. `tehranDate()` - 53 edges
10. `payload` - 52 edges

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

## Communities (192 total, 48 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.07
Nodes (53): formatDuration(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton() (+45 more)

### Community 3 - "preview-main.mjs"
Cohesion: 0.08
Nodes (38): envFile, [model = 'gemini-3.8-flash-tts', voice = 'Zephyr'], ones, out, root, tables(), takes, tens (+30 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (47): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction() (+39 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (33): dynamic, POST(), CardFields, isTaken(), renewCode(), withCardCode(), withNumber(), codeHashOf() (+25 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.12
Nodes (49): getPayloadClient, revokePassAction(), saveWindowAction(), saveMenuSignAction(), SignView(), printDoneAction(), adjust(), bulkPriceAction() (+41 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (35): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+27 more)

### Community 8 - "Browse.tsx"
Cohesion: 0.19
Nodes (16): Browse(), Finding, RowFace(), START, anyHeard(), CALM, inSection(), matches() (+8 more)

### Community 9 - "json"
Cohesion: 0.13
Nodes (49): dynamic, MISSES, POST(), POST(), dynamic, POST(), dynamic, GET() (+41 more)

### Community 10 - "dependencies"
Cohesion: 0.05
Nodes (41): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+33 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.14
Nodes (20): GameGlyph(), clock, CLOSED, Countdown(), dayKey, HallView(), LineDot(), PickGame() (+12 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.16
Nodes (18): at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip(), QrGlyph(), Showcase() (+10 more)

### Community 13 - "tehranDate"
Cohesion: 0.09
Nodes (35): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), dynamic, metadata, PointsPage(), dynamic, metadata, TodayRoom(), tehranDate() (+27 more)

### Community 14 - "kit.tsx"
Cohesion: 0.13
Nodes (22): Toast, useToast(), CallDutySheet(), CopyGlyph(), dayOf(), Dossier(), block(), rename() (+14 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.07
Nodes (43): guardFields(), AnalyticsEvents, Authors, group, JournalCategories, Tags, GamePasses, allow() (+35 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.11
Nodes (19): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+11 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (39): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+31 more)

### Community 19 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (30): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+22 more)

### Community 20 - "TasksRoom.tsx"
Cohesion: 0.05
Nodes (79): Body(), ForYou(), lockItem(), mark(), unlockItem(), LockMark(), TrophyMark(), isActionableForMe() (+71 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.11
Nodes (23): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, getRecords(), HarborHero(), HERO_ART, HomeFlow() (+15 more)

### Community 22 - "Voices.ts"
Cohesion: 0.08
Nodes (25): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+17 more)

### Community 23 - "card.ts"
Cohesion: 0.07
Nodes (71): fromJalali(), pad(), formatNumber(), PointsBoard, activityOf(), Drizzle, faceDay(), factsOf() (+63 more)

### Community 24 - "games/package.json"
Cohesion: 0.07
Nodes (29): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+21 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.08
Nodes (41): toLatinDigits(), roomScrollBack(), roomScrollTo(), roomScrollY(), pickMeal(), PriceBook, PriceLine, PriceLog (+33 more)

### Community 26 - "apps_web_src_payload_types"
Cohesion: 0.19
Nodes (20): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, JournalPage() (+12 more)

### Community 27 - "apps_web_src_modules_counter_components_counter_module"
Cohesion: 0.11
Nodes (24): dynamic, LoginPage(), metadata, safeNext(), changePasswordAction(), LoginResult, PasswordResult, setNameAction() (+16 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.07
Nodes (40): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), flagOf(), ING, ItemSheet() (+32 more)

### Community 29 - "MenuExperience.tsx"
Cohesion: 0.06
Nodes (55): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, Answer (+47 more)

### Community 30 - "ItemRow.tsx"
Cohesion: 0.13
Nodes (32): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+24 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.17
Nodes (10): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+2 more)

### Community 32 - "instagram-avatar.cjs"
Cohesion: 0.29
Nodes (7): fs, out(), reach(), sharp, svg(), T, whale()

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (10): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off) (+2 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "SurveyRunner.tsx"
Cohesion: 0.08
Nodes (40): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSource() (+32 more)

### Community 36 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.20
Nodes (16): GET(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramPostKind, isPostId(), KINDS (+8 more)

### Community 38 - "[locale]/layout.tsx"
Cohesion: 0.11
Nodes (26): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+18 more)

### Community 39 - "surveys/data.ts"
Cohesion: 0.19
Nodes (16): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+8 more)

### Community 40 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 41 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (23): deviceOf(), dynamic, POST(), dynamic, attribute(), ANALYTICS_EVENTS, analyticsBatchSchema, analyticsEventSchema (+15 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "keys.ts"
Cohesion: 0.08
Nodes (57): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, forgetRate(), ActionResult (+49 more)

### Community 44 - "menu/actions.ts"
Cohesion: 0.07
Nodes (40): CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction(), first(), Flags, ItemDraft (+32 more)

### Community 45 - "[locale]/menu/page.tsx"
Cohesion: 0.13
Nodes (19): AboutPage(), generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL, revalidate (+11 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (60): faMoney(), Desk, DeskCategory, DeskItem, DeskShelf, Dropdown(), HOURS, Option (+52 more)

### Community 47 - "TodayBoard.tsx"
Cohesion: 0.13
Nodes (20): Sheet(), Board, BoardItem, AnnounceSheet(), Entry, Group, IDEAS, initial() (+12 more)

### Community 48 - "proxy.ts"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 49 - "Shell.tsx"
Cohesion: 0.15
Nodes (18): dynamic, MePage(), metadata, badgesAction(), BadgeContext, Badges, FrameGate(), TAG_FACE (+10 more)

### Community 50 - "next"
Cohesion: 0.07
Nodes (52): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+44 more)

### Community 51 - "jsonld.tsx"
Cohesion: 0.12
Nodes (20): GET(), revalidate, GET(), revalidate, robots(), pending, pingIndexNow(), send() (+12 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "HomeInstall.tsx"
Cohesion: 0.21
Nodes (9): clock(), HomeInstall(), LABEL, InstallPrompt, InstallState, subs, subscribe(), tell() (+1 more)

### Community 55 - "payload.ts"
Cohesion: 0.19
Nodes (15): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, joinBase() (+7 more)

### Community 56 - "route.tsx"
Cohesion: 0.21
Nodes (15): asset(), Card, cardFor(), drawable(), GET(), Words(), everything(), globalChange() (+7 more)

### Community 57 - "Posts.ts"
Cohesion: 0.11
Nodes (20): formatSlug(), slugField(), normalizeFa(), readingMinutes(), slugify(), articleBlocks, EmbedBlock, FigureBlock (+12 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "CallAlerts.tsx"
Cohesion: 0.23
Nodes (7): ago(), CallAlerts(), sleep(), Voice, CALL_REASON, StaffCall, StaffCalls

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (26): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+18 more)

### Community 62 - "ShopWindow.tsx"
Cohesion: 0.19
Nodes (17): Window, glide(), PageMap(), Part, sectionLabel(), Status, FIELDS, Picker() (+9 more)

### Community 63 - "revalidate.ts"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "PhoneCorner.tsx"
Cohesion: 0.10
Nodes (39): formatDayMonth(), BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE (+31 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "reports/data.ts"
Cohesion: 0.15
Nodes (18): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+10 more)

### Community 67 - "jalali.ts"
Cohesion: 0.13
Nodes (33): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), g2d(), isLeapJalali() (+25 more)

### Community 68 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 69 - "members.ts"
Cohesion: 0.08
Nodes (37): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CharacterFace(), ErrorLine(), ERRORS (+29 more)

### Community 70 - "tags.ts"
Cohesion: 0.13
Nodes (27): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readTags() (+19 more)

### Community 71 - "StaffNotes.ts"
Cohesion: 0.31
Nodes (8): isStaff(), ownMarks(), readMine(), StaffNoteMarks, StaffNotes, isMarkWrite(), markContext, writeOwnMark()

### Community 72 - "security.ts"
Cohesion: 0.10
Nodes (31): dynamic, dynamic, dynamic, POST(), dynamic, GET(), dynamic, GET() (+23 more)

### Community 73 - "کار تیمی (Team workflow guide)"
Cohesion: 0.17
Nodes (11): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod), کار تیمی (Team workflow guide) (+3 more)

### Community 74 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "faNum"
Cohesion: 0.13
Nodes (26): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+18 more)

### Community 77 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.07
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "calls.ts"
Cohesion: 0.17
Nodes (21): dynamic, GET(), acceptCall(), AcceptResult, alone(), bump(), callsVersion(), cancelCall() (+13 more)

### Community 80 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (13): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+5 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "react"
Cohesion: 0.14
Nodes (7): firstAnswer, heard(), LIVE_EVENT, LiveRefresh(), fmt, yearFmt, react

### Community 83 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.15
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 84 - "menu/[slug]/page.tsx"
Cohesion: 0.18
Nodes (18): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, ItemPage(), TAG_LABEL, findItem(), itemPath() (+10 more)

### Community 85 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "counter/page.tsx"
Cohesion: 0.12
Nodes (26): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+18 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SiteFooter.tsx"
Cohesion: 0.23
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 91 - "Hall.ts"
Cohesion: 0.13
Nodes (12): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, Invite (+4 more)

### Community 93 - "SectionGate"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "TableBell.tsx"
Cohesion: 0.19
Nodes (13): noteSitting(), openTableSitting(), SITTING_EVENT, sittingUntil(), CALL_REASONS, GuestCall, Line(), post() (+5 more)

### Community 96 - "seo-round2.test.ts"
Cohesion: 0.13
Nodes (17): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+9 more)

### Community 97 - "games.ts"
Cohesion: 0.18
Nodes (15): claim(), Door(), go(), ERRORS, GuestPass, Naming(), AVATARS, AvatarSlug (+7 more)

### Community 98 - "ref_vitest"
Cohesion: 0.08
Nodes (28): token(), until(), wait(), dynamic, dynamic, GET(), avatarOf(), Claim (+20 more)

### Community 99 - "StaffTaskShifts.tsx"
Cohesion: 0.36
Nodes (10): formatStaffShiftsSummary(), normalizeStaffShifts(), PersonFace(), ShiftGlyph(), STAFF_SHIFT_LABELS, StaffPersonShiftsField(), StaffShiftPerson, StaffTaskShifts() (+2 more)

### Community 100 - "engine/server.ts"
Cohesion: 0.07
Nodes (67): manifest(), lockAction(), setModeAction(), SwitchResult, bootEngine(), forcedOff(), storedModes(), withCeiling() (+59 more)

### Community 101 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 102 - "toFaDigits"
Cohesion: 0.07
Nodes (61): Loading(), JALALI_MONTHS, toFaDigits(), formatCurrentMonthLabel(), LedgerLine, AboutTarget, CardAbout(), CardFront() (+53 more)

### Community 103 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 104 - "src/constants.ts"
Cohesion: 0.12
Nodes (28): analyse(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial(), Take (+20 more)

### Community 105 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 107 - "engine.spec.ts"
Cohesion: 0.16
Nodes (4): OWNED, BASE, KEEPER, ROOMS

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.18
Nodes (15): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+7 more)

### Community 110 - "members/collections.ts"
Cohesion: 0.14
Nodes (14): CardRulesGlobal, group, hidden(), MemberCodes, memberCollections, MemberPhotos, MemberPoints, MemberPrintRequests (+6 more)

### Community 111 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 112 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+29 more)

### Community 114 - "tables/data.ts"
Cohesion: 0.25
Nodes (10): Drizzle, getTables(), qrSvg(), Row, TablesBoard, tableUrl(), callDuties(), Hub (+2 more)

### Community 116 - "season.spec.ts"
Cohesion: 0.20
Nodes (7): MONTH_THEMES, adminApi(), MORE, now, OFF, setSeason(), thisMonth

### Community 117 - "@playwright/test"
Cohesion: 0.16
Nodes (5): [path = '/', name = 'page'], pages, isOn(), settled(), @playwright/test

### Community 118 - "server-only"
Cohesion: 0.14
Nodes (16): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+8 more)

### Community 119 - "Architecture doc"
Cohesion: 0.15
Nodes (9): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+1 more)

### Community 120 - "persian.ts"
Cohesion: 0.13
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, Daypart, LAYERS, TABLE_CUP (+2 more)

### Community 121 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 122 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 123 - "TabSettings"
Cohesion: 0.12
Nodes (18): applyMode(), MODE_BAR, MODE_CHOICES, MODE_KEY, MODE_SCRIPT, ModeChoice, resolve(), setChoice() (+10 more)

### Community 124 - "points/actions.ts"
Cohesion: 0.11
Nodes (38): cardOf(), findCardAction(), FoundCard, MemberDoc, renewCardAction(), RULE_LIMITS, saveRulesAction(), slotClash() (+30 more)

### Community 125 - "cleanFa"
Cohesion: 0.27
Nodes (7): cleanFa(), count(), InstagramFeed, parseReader(), shortCaption(), INSTAGRAM_SAMPLE, post()

### Community 126 - "run.sh"
Cohesion: 0.20
Nodes (8): ABI_TASK_QA_DIR, ABI_TASK_QA_PASSWORD, DATABASE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_SECRET, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "cardCode.ts"
Cohesion: 0.42
Nodes (8): up(), cardCodeKey(), issueCardCode(), newCardCode(), openCardCode(), sealCardCode(), sealKey(), secret()

### Community 130 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 132 - "track"
Cohesion: 0.16
Nodes (16): metadata, NotFound(), flush(), flushTrack(), optedOut(), queue, sessionId(), track() (+8 more)

### Community 133 - "ref_path"
Cohesion: 0.06
Nodes (29): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+21 more)

### Community 137 - "menu/queries.ts"
Cohesion: 0.06
Nodes (42): NEW, ChoiceGroupVM, DAILY, Menu, DIET_TAGS, DietTag, EMBLEMS, HOUR_RE (+34 more)

### Community 138 - "games.spec.ts"
Cohesion: 0.18
Nodes (4): codes, phone(), tag, @axe-core/playwright

### Community 139 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 140 - "[locale]/me/page.tsx"
Cohesion: 0.40
Nodes (5): dynamic, MePage(), metadata, TAB_IDS, loadRules()

### Community 142 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 143 - "data.test.ts"
Cohesion: 0.43
Nodes (5): down(), up(), NoteInput, create(), staff()

### Community 144 - "ranges.ts"
Cohesion: 0.33
Nodes (5): Stats, RangeKey, RANGES, ViewKey, VIEWS

### Community 152 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 159 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 161 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 164 - "ref_node_crypto"
Cohesion: 0.33
Nodes (3): qrcode, bytes, require

### Community 167 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 173 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 182 - "members.spec.ts"
Cohesion: 0.32
Nodes (3): axe(), getCard(), latin()

### Community 184 - "tables/limits.ts"
Cohesion: 0.22
Nodes (11): Table, cachedStates(), keepStates(), tableStates(), CALL_REASON_KEYS, CallState, CODE_RE, GuestTable (+3 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **41 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+36 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1218 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **48 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Stats.tsx`, `Gramophone.tsx`, `track`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `members/server.ts`, `[locale]/me/page.tsx`, `tehranDate`, `TicketBooth.tsx`, `kit.tsx`, `WritingDesk.tsx`, `RecordFlow.tsx`, `TasksRoom.tsx`, `[locale]/page.tsx`, `apps_web_src_payload_types`, `apps_web_src_modules_counter_components_counter_module`, `ItemSheet.tsx`, `MenuExperience.tsx`, `ItemRow.tsx`, `SurveyRunner.tsx`, `config.ts`, `serverErrors.ts`, `[locale]/layout.tsx`, `keys.ts`, `menu/actions.ts`, `[locale]/menu/page.tsx`, `MenuDesk.tsx`, `proxy.ts`, `Shell.tsx`, `jsonld.tsx`, `payload.ts`, `route.tsx`, `web/package.json`, `ShopWindow.tsx`, `revalidate.ts`, `PhoneCorner.tsx`, `members.ts`, `security.ts`, `SurveyDesk.tsx`, `next.config.ts`, `react`, `menu/[slug]/page.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `counter/page.tsx`, `SiteFooter.tsx`, `SectionGate`, `ref_vitest`, `StaffTaskShifts.tsx`, `engine/server.ts`, `InstagramShelf.tsx`, `toFaDigits`, `src/constants.ts`, `[locale]/games/page.tsx`, `server-only`, `persian.ts`, `points/actions.ts`?**
  _High betweenness centrality (0.194) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _41 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08636363636363636 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Stats.tsx`, `Gramophone.tsx`, `Booth.tsx`, `SurveyResults.tsx`, `track`, `MusicRoom.tsx`, `journal/[slug]/page.tsx`, `Browse.tsx`, `menu/queries.ts`, `HallView.tsx`, `TicketBooth.tsx`, `kit.tsx`, `WritingDesk.tsx`, `RecordFlow.tsx`, `TasksRoom.tsx`, `[locale]/page.tsx`, `PricesRoom.tsx`, `apps_web_src_modules_counter_components_counter_module`, `ItemSheet.tsx`, `MenuExperience.tsx`, `ItemRow.tsx`, `SheetSwipe.tsx`, `SurveyRunner.tsx`, `config.ts`, `[locale]/layout.tsx`, `trayStore.ts`, `keys.ts`, `MenuDesk.tsx`, `TodayBoard.tsx`, `Shell.tsx`, `next`, `HomeInstall.tsx`, `payload.ts`, `CallAlerts.tsx`, `web/package.json`, `ShopWindow.tsx`, `PhoneCorner.tsx`, `members.ts`, `faNum`, `Insights.tsx`, `SurveyDesk.tsx`, `menu/[slug]/page.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `counter/page.tsx`, `SiteFooter.tsx`, `TableBell.tsx`, `seo-round2.test.ts`, `games.ts`, `StaffTaskShifts.tsx`, `engine/server.ts`, `toFaDigits`, `src/constants.ts`, `SignboardRoom.tsx`, `server-only`, `persian.ts`, `DoozTable.tsx`, `TabSettings`, `points/actions.ts`?**
  _High betweenness centrality (0.136) - this node is a cross-community bridge._
- **Should `Booth.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0670807453416149 - nodes in this community are weakly interconnected._
- **Why does `@payloadcms/db-postgres` connect `@payloadcms/db-postgres` to `cardCode.ts`, `ref_path`, `getPayloadClient`, `menu/queries.ts`, `tehranDate`, `data.test.ts`, `payload.config.ts`, `20260929_223055_initial.ts`, `20261001_224607_v3_staff_keys.ts`, `20261004_164725_v8_staff_photos.ts`, `20261004_191816_v9_menu_meals.ts`, `20261006_065057_v11_web_vitals.ts`, `20261006_192307_v12_voice_moods.ts`, `card.ts`, `20261006_233000_v13_game_passes.ts`, `migrations/index.ts`, `20260930_015645_v2_music.ts`, `20261013_041522_v17_tasks_key.ts`, `20261020_225353_v23_card_skins.ts`, `20261004_151351_v7_voice_photos.ts`, `20261005_022113_v10_about_faq.ts`, `20261013_053221_v18_engine_room.ts`, `20261013_041521_v16_staff_notes.ts`, `20261101_002200_v27_cafe_tables.ts`, `20261013_055625_v19_watch_events.ts`, `20261016_150125_v20_voice_listens.ts`, `20261108_164101_v32_seen_tier.ts`, `20261017_221037_v22_instagram_abicafebar.ts`, `20261017_080213_v21_home_instagram.ts`, `20261102_233138_v28a_drink_ingredients.ts`, `20261108_142916_v30_member_points.ts`, `20261029_115200_v25a_menu_emblems_tags.ts`, `20261031_015029_v26a_cup_ingredients.ts`, `20261101_002201_v27a_tables_key.ts`, `20261031_015100_v26_cup_layers.ts`, `20261108_173557_v34_urgent_call.ts`, `web/package.json`, `20261028_010023_v24_voice_photo_shown.ts`, `20261109_174616_v37_unlocked_tier.ts`, `20261003_212156_v6_home_sections.ts`, `20261109_175952_member_theme.ts`, `reports/data.ts`, `20261007_015741_v15_members.ts`, `20261109_172630_v36_card_missions.ts`, `20261110_105248_v38_tax_percent.ts`, `Insights.tsx`, `seed.ts`, `tables/data.ts`, `server-only`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._