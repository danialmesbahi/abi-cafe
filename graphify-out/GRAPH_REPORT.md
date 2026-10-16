# Graph Report - abi-cafe  (2026-10-15)

## Corpus Check
- 455 files · ~240,980 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 74 file(s) not represented in the graph (top: .css 63, (none) 7, .example 2)

## Summary
- 2767 nodes · 7747 edges · 139 communities (115 shown, 24 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e5c3b50a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- notes.ts
- Gramophone.tsx
- engine/sections.ts
- security.ts
- [locale]/menu/page.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SiteFooter.tsx
- site.ts
- dependencies
- games.ts
- TicketBooth.tsx
- counter/me/page.tsx
- PhoneCorner.tsx
- payload.config.ts
- compilerOptions
- PageLoading
- WritingDesk.tsx
- MyCard.tsx
- PasswordForm.tsx
- [locale]/page.tsx
- ItemSheet.tsx
- preview-main.mjs
- games/package.json
- faNum
- menu/queries.ts
- ItemRow.tsx
- track
- MenuDesk.tsx
- holds
- counter/actions.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Voices.ts
- toFaDigits
- Crate.tsx
- VoiceRecorder.tsx
- Rail.tsx
- seed.ts
- passes.ts
- react
- route.tsx
- home/data.ts
- Hall
- menu/actions.ts
- Booth.tsx
- demo-voices.ts
- SurveyRunner.tsx
- next
- Browse.tsx
- contracts/package.json
- compilerOptions
- EngineRoom.tsx
- devDependencies
- tasks/actions.ts
- boot.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- gameToken.ts
- (payload)/layout.tsx
- Dooz
- SailNav.tsx
- src/constants.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- Logbook.tsx
- engine/server.ts
- keys.ts
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- Surveys.ts
- update.sh
- revalidate.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- matchScore
- next.config.ts
- qr.ts
- Posts.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- contracts/src/index.ts
- members/collections.ts
- setup-password.sh
- tokens/package.json
- Morning daily job (archive board, expire sold-out, roll up stats)
- Hall.ts
- backup.sh
- SectionGate
- ping/route.ts
- KeyBoard.tsx
- llms.ts
- web/package.json
- dependencies
- scripts
- counter/page.tsx
- shot.mjs
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- persianText.ts
- PricesRoom.tsx
- devDependencies
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- proxy.ts
- @payloadcms/db-postgres
- SurveyResults.tsx
- اتاق‌ها (staff rooms, one per door)
- install.sh
- @playwright/test
- [locale]/layout.tsx
- payload.ts
- migrations/index.ts
- serverErrors.ts
- counter/layout.tsx
- install-git-hooks.sh
- sfx.ts
- cdn-mode.sh
- engine-setup.sh
- payload
- ShopWindow.tsx
- dotenv
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 155 edges
2. `next` - 122 edges
3. `react` - 91 edges
4. `toFaDigits()` - 85 edges
5. `actor()` - 57 edges
6. `say()` - 52 edges
7. `payload` - 44 edges
8. `faNum()` - 42 edges
9. `holds()` - 38 edges
10. `logRoom()` - 36 edges

## Surprising Connections (you probably didn't know these)
- `پل آلمان: یک آدرس برای همه` --references--> `at()`  [INFERRED]
  docs/demo-server-fa.md → apps/web/src/modules/counter/rooms/games/TicketBooth.tsx
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md

## Import Cycles
- None detected.

## Communities (139 total, 24 thin omitted)

### Community 0 - "notes.ts"
Cohesion: 0.16
Nodes (17): Kind, NoteIcon(), TaskIcon(), TasksRoom(), remove(), send(), ForMeItem, getTasksBoard() (+9 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "engine/sections.ts"
Cohesion: 0.18
Nodes (15): manifest(), CounterMode, GUEST_MODES, GuestMode, MODE_LABEL, Section, SECTION_BY_ID, SectionId (+7 more)

### Community 3 - "security.ts"
Cohesion: 0.09
Nodes (47): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+39 more)

### Community 4 - "[locale]/menu/page.tsx"
Cohesion: 0.16
Nodes (11): generateMetadata(), revalidate, generateMetadata(), MEAL_LABEL, revalidate, metadata, clip(), OG_IMAGE (+3 more)

### Community 5 - "members/server.ts"
Cohesion: 0.07
Nodes (45): DELETE(), dynamic, GET(), POST(), dynamic, MePage(), metadata, cleanFa() (+37 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.17
Nodes (37): getPayloadClient, deleteStoryAction(), deleteCategoryAction(), deleteItemAction(), first(), saveCategoryAction(), saveItemAction(), saveShelfAction() (+29 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.08
Nodes (39): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+31 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.18
Nodes (16): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+8 more)

### Community 9 - "site.ts"
Cohesion: 0.12
Nodes (34): robots(), AboutPage(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf() (+26 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (41): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+33 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (33): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+25 more)

### Community 13 - "counter/me/page.tsx"
Cohesion: 0.15
Nodes (14): ClosedRoom(), dynamic, metadata, dynamic, MePage(), metadata, rank(), RING_ORDER (+6 more)

### Community 14 - "PhoneCorner.tsx"
Cohesion: 0.11
Nodes (30): formatDayMonth(), CORD_DOWN, CORD_FROM, CORD_TO, CORD_UP, HANDSET, HANDSET_MID, HandsetIcon() (+22 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.08
Nodes (24): Item, MEALS, AnalyticsEvents, Authors, group, JournalCategories, Tags, closed (+16 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (30): openStoryAction(), saveStoryAction(), blockNode(), el(), FigureImage, imageOf(), Lex, lexText() (+22 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.08
Nodes (35): Naming(), announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS (+27 more)

### Community 20 - "PasswordForm.tsx"
Cohesion: 0.16
Nodes (16): LoginResult, PasswordResult, Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon(), NewLockIcon() (+8 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.11
Nodes (20): HomePage(), revalidate, formatDate(), PostCard(), EMBLEM_ART, HarborHero(), HERO_ART, DAY_FA (+12 more)

### Community 22 - "ItemSheet.tsx"
Cohesion: 0.16
Nodes (18): ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks(), pickOf(), signedPrice(), Bean() (+10 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.07
Nodes (45): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, dynamic (+37 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (16): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+8 more)

### Community 25 - "faNum"
Cohesion: 0.11
Nodes (32): ExitIcon(), Leave(), LogoutKey(), faNum(), Sheet(), Toast, useDialog(), useToast() (+24 more)

### Community 26 - "menu/queries.ts"
Cohesion: 0.16
Nodes (16): ChoiceGroupVM, SeasonPick, Menu, useFreshMenu(), DietTag, Ingredient, Ink, Meal (+8 more)

### Community 27 - "ItemRow.tsx"
Cohesion: 0.27
Nodes (16): formatPrice(), lockScroll(), unlockScroll(), needsChoice(), Pick, ChoicePop(), beans(), ItemCard() (+8 more)

### Community 28 - "track"
Cohesion: 0.18
Nodes (14): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), optedOut(), queue, sessionId() (+6 more)

### Community 29 - "MenuDesk.tsx"
Cohesion: 0.09
Nodes (27): faMoney(), ING, INK_HEX, ItemPanel(), remove(), LayerDesigner(), MoneyInput(), Need (+19 more)

### Community 30 - "holds"
Cohesion: 0.12
Nodes (21): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+13 more)

### Community 31 - "counter/actions.ts"
Cohesion: 0.16
Nodes (28): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+20 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.11
Nodes (28): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+20 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.18
Nodes (9): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+1 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "Voices.ts"
Cohesion: 0.15
Nodes (12): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), syncPhoto(), Voices, PUBLIC_STATUSES (+4 more)

### Community 36 - "toFaDigits"
Cohesion: 0.13
Nodes (20): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, toFaDigits(), weekday, clamp(), Filter (+12 more)

### Community 37 - "Crate.tsx"
Cohesion: 0.20
Nodes (14): reorderRecordsAction(), AddSheet(), Crate(), move(), RecordSheet(), toneOf(), TONES, Turntable() (+6 more)

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.22
Nodes (16): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+8 more)

### Community 39 - "Rail.tsx"
Cohesion: 0.18
Nodes (18): dynamic, LoginPage(), metadata, safeNext(), useBadges(), Now, nowInTehran(), onHover (+10 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "passes.ts"
Cohesion: 0.16
Nodes (15): dynamic, GET(), SECURE_COOKIES, avatarOf(), Claim, claimPass(), currentPass(), GuestPass (+7 more)

### Community 42 - "react"
Cohesion: 0.15
Nodes (20): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+12 more)

### Community 43 - "route.tsx"
Cohesion: 0.14
Nodes (23): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+15 more)

### Community 44 - "home/data.ts"
Cohesion: 0.07
Nodes (56): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+48 more)

### Community 45 - "Hall"
Cohesion: 0.24
Nodes (4): clear(), Guest, Hall, isReadyGame()

### Community 46 - "menu/actions.ts"
Cohesion: 0.11
Nodes (22): CategoryDraft, CategoryDraftInput, deleteShelfAction(), ItemDraft, ItemDraftInput, money, reorderCategoriesAction(), reorderItemsAction() (+14 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.08
Nodes (39): dynamic, metadata, VoicesRoom(), formatDuration(), decideVoiceAction(), dropVoicePhotoAction(), eraseVoiceAction(), STATUSES (+31 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.13
Nodes (15): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+7 more)

### Community 49 - "SurveyRunner.tsx"
Cohesion: 0.13
Nodes (20): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSource() (+12 more)

### Community 50 - "next"
Cohesion: 0.09
Nodes (42): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+34 more)

### Community 51 - "Browse.tsx"
Cohesion: 0.16
Nodes (20): Browse(), Finding, RowFace(), START, playCounts(), PublicVoice, anyHeard(), CALM (+12 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "EngineRoom.tsx"
Cohesion: 0.15
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

### Community 55 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 56 - "tasks/actions.ts"
Cohesion: 0.22
Nodes (12): Body(), ForYou(), mark(), mark(), markNoteAction(), NoteInput, seenNotesAction(), dayFor() (+4 more)

### Community 57 - "boot.ts"
Cohesion: 0.26
Nodes (13): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, ensureEngine(), loadEngine() (+5 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (16): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "gameToken.ts"
Cohesion: 0.26
Nodes (7): token(), until(), wait(), GuestClaims, sign(), signGuestToken(), verifyGuestToken()

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 62 - "Dooz"
Cohesion: 0.29
Nodes (3): Dooz, DoozPlayer, isFull()

### Community 63 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 64 - "src/constants.ts"
Cohesion: 0.14
Nodes (21): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+13 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "کار تیمی (Team workflow guide)"
Cohesion: 0.17
Nodes (11): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod), کار تیمی (Team workflow guide) (+3 more)

### Community 67 - "Logbook.tsx"
Cohesion: 0.19
Nodes (12): Drizzle, Logbook, Row, dayLabel(), DEVICE, fa(), faD(), Logbook() (+4 more)

### Community 68 - "engine/server.ts"
Cohesion: 0.23
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 69 - "keys.ts"
Cohesion: 0.31
Nodes (7): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), Door, Room, PresetName, RINGS, TagInk, Shared hot-spot files (coordinate before editing)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (25): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+17 more)

### Community 71 - "Architecture doc"
Cohesion: 0.15
Nodes (9): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+1 more)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.34
Nodes (9): Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA, Shift (+1 more)

### Community 74 - "Surveys.ts"
Cohesion: 0.22
Nodes (9): formatSlug(), slugField(), normalizeFa(), slugify(), common, options, questionBlocks, surveyResultsAccess (+1 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "revalidate.ts"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.15
Nodes (8): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 83 - "Posts.ts"
Cohesion: 0.15
Nodes (13): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+5 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (20): fakeReq(), revalidateSite, runAfterChange(), ANALYTICS_EVENTS, analyticsEventSchema, answerValueSchema, GuestNameInput, guestNameSchema (+12 more)

### Community 86 - "members/collections.ts"
Cohesion: 0.18
Nodes (9): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, VoicePhotos (+1 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 91 - "Hall.ts"
Cohesion: 0.18
Nodes (13): DoozState, PlayerT, Seat, canPlay(), LINES, Mark, winningLine(), GuestT (+5 more)

### Community 93 - "SectionGate"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "KeyBoard.tsx"
Cohesion: 0.15
Nodes (23): dynamic, KeysPage(), metadata, Face(), KeyBoard(), label(), NewPersonSheet(), ordered() (+15 more)

### Community 96 - "llms.ts"
Cohesion: 0.24
Nodes (9): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+1 more)

### Community 97 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 98 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 99 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 100 - "counter/page.tsx"
Cohesion: 0.14
Nodes (18): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+10 more)

### Community 102 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 104 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 107 - "PricesRoom.tsx"
Cohesion: 0.11
Nodes (33): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing() (+25 more)

### Community 108 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 109 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 110 - "proxy.ts"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 113 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 114 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.15
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 117 - "@playwright/test"
Cohesion: 0.10
Nodes (12): pages, OWNED, codes, tag, adminApi(), BASE, isOn(), KEEPER (+4 more)

### Community 122 - "[locale]/layout.tsx"
Cohesion: 0.10
Nodes (26): generateMetadata(), SiteLayout(), viewport, defaultLocale, isLocale(), Locale, localeMeta, locales (+18 more)

### Community 123 - "payload.ts"
Cohesion: 0.16
Nodes (21): relativeUrl(), LAYOUTS, Story, Block, getStoryBody(), getWritingDesk(), idOf(), Sheet (+13 more)

### Community 126 - "counter/layout.tsx"
Cohesion: 0.09
Nodes (22): CounterLayout(), metadata, viewport, dynamic, displayFa, displayLatin, fontVariables, serifFa (+14 more)

### Community 132 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 139 - "payload"
Cohesion: 0.17
Nodes (16): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+8 more)

### Community 149 - "ShopWindow.tsx"
Cohesion: 0.19
Nodes (14): saveWindowAction(), Window, glide(), HOLDS, label(), SectionOrder(), Picker(), ShopWindow() (+6 more)

### Community 159 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 878 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Gramophone.tsx`, `engine/sections.ts`, `security.ts`, `[locale]/menu/page.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `site.ts`, `TicketBooth.tsx`, `counter/me/page.tsx`, `PhoneCorner.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `PasswordForm.tsx`, `[locale]/page.tsx`, `ShopWindow.tsx`, `preview-main.mjs`, `ItemSheet.tsx`, `faNum`, `ItemRow.tsx`, `track`, `MenuDesk.tsx`, `counter/actions.ts`, `MenuExperience.tsx`, `toFaDigits`, `Crate.tsx`, `VoiceRecorder.tsx`, `Rail.tsx`, `passes.ts`, `react`, `route.tsx`, `menu/actions.ts`, `Booth.tsx`, `SurveyRunner.tsx`, `EngineRoom.tsx`, `tasks/actions.ts`, `(payload)/layout.tsx`, `SailNav.tsx`, `Logbook.tsx`, `engine/server.ts`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `revalidate.ts`, `next.config.ts`, `SectionGate`, `KeyBoard.tsx`, `web/package.json`, `counter/page.tsx`, `engine/page.tsx`, `proxy.ts`, `[locale]/layout.tsx`, `payload.ts`, `serverErrors.ts`, `counter/layout.tsx`?**
  _High betweenness centrality (0.238) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08506493506493507 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `notes.ts`, `Gramophone.tsx`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `games.ts`, `TicketBooth.tsx`, `PhoneCorner.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `PasswordForm.tsx`, `ShopWindow.tsx`, `ItemSheet.tsx`, `[locale]/page.tsx`, `faNum`, `menu/queries.ts`, `ItemRow.tsx`, `track`, `MenuDesk.tsx`, `counter/actions.ts`, `MenuExperience.tsx`, `toFaDigits`, `Crate.tsx`, `VoiceRecorder.tsx`, `Rail.tsx`, `home/data.ts`, `menu/actions.ts`, `Booth.tsx`, `SurveyRunner.tsx`, `next`, `Browse.tsx`, `EngineRoom.tsx`, `tasks/actions.ts`, `(payload)/layout.tsx`, `SailNav.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Insights.tsx`, `KeyBoard.tsx`, `web/package.json`, `engine/page.tsx`, `PricesRoom.tsx`, `SurveyResults.tsx`, `[locale]/layout.tsx`, `payload.ts`, `counter/layout.tsx`?**
  _High betweenness centrality (0.141) - this node is a cross-community bridge._
- **Should `security.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0912568306010929 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `notes.ts`, `security.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `site.ts`, `TicketBooth.tsx`, `counter/me/page.tsx`, `WritingDesk.tsx`, `ShopWindow.tsx`, `[locale]/page.tsx`, `menu/queries.ts`, `counter/actions.ts`, `Crate.tsx`, `passes.ts`, `route.tsx`, `home/data.ts`, `menu/actions.ts`, `Booth.tsx`, `SurveyRunner.tsx`, `next`, `Browse.tsx`, `tasks/actions.ts`, `boot.ts`, `src/constants.ts`, `Logbook.tsx`, `engine/server.ts`, `keys.ts`, `SignboardRoom.tsx`, `KeyBoard.tsx`, `llms.ts`, `counter/page.tsx`, `engine/page.tsx`, `PricesRoom.tsx`, `[locale]/layout.tsx`, `payload.ts`, `counter/layout.tsx`?**
  _High betweenness centrality (0.087) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._