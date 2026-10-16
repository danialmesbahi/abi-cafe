# Graph Report - Abi Cafe  (2026-10-16)

## Corpus Check
- 467 files · ~254,021 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 78 file(s) not represented in the graph (top: .css 66, (none) 7, .example 2)

## Summary
- 2858 nodes · 7993 edges · 139 communities (111 shown, 28 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a04b8533`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- passes.ts
- Gramophone.tsx
- SurveyRunner.tsx
- security.ts
- access.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SailNav.tsx
- PhoneCorner.tsx
- dependencies
- games.ts
- TicketBooth.tsx
- toFaDigits
- Tapes.tsx
- payload.config.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- payload
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- PricesRoom.tsx
- counter/page.tsx
- ShopWindow.tsx
- ItemSheet.tsx
- TodayBoard.tsx
- PasswordForm.tsx
- Shell.tsx
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Morning daily job (archive board, expire sold-out, roll up stats)
- counter/me/page.tsx
- Posts.ts
- src/constants.ts
- members/collections.ts
- seed.ts
- [locale]/layout.tsx
- trayStore.ts
- route.tsx
- home/data.ts
- Voices.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- persian.ts
- session.ts
- counter/actions.ts
- contracts/package.json
- compilerOptions
- Crate.tsx
- members/me/route.ts
- HomeAsk.tsx
- engine/server.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- boot.ts
- web/package.json
- Hall.ts
- voices-unpublish.test.ts
- devDependencies
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- reports/page.tsx
- FlavorMap.tsx
- pwa.ts
- RecordFlow.tsx
- کار تیمی (Team workflow guide)
- اتاق‌ها (staff rooms, one per door)
- SignboardRoom.tsx
- Notebook.tsx
- update.sh
- EngineRoom.tsx
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- formatPrice
- next.config.ts
- DoozTable.tsx
- [locale]/games/page.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- contracts/src/index.ts
- (payload)/layout.tsx
- setup-password.sh
- tokens/package.json
- dotenv
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- serverErrors.ts
- site.ts
- SurveyResults.tsx
- Three-stamp login sheet (phone, code, name/face)
- holds
- Never invent café facts (prices, address, hours)
- shot.mjs
- engine/page.tsx
- track
- qr.ts
- TasksRoom.tsx
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- proxy.ts
- @payloadcms/db-postgres
- migrations/index.ts
- src/constants.ts
- install.sh
- @playwright/test
- MenuHero.tsx
- server-only
- scripts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- install-git-hooks.sh
- AGENTS.md
- cdn-mode.sh
- engine-setup.sh
- devDependencies
- gameToken.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 157 edges
2. `next` - 125 edges
3. `toFaDigits()` - 96 edges
4. `react` - 94 edges
5. `actor()` - 57 edges
6. `say()` - 52 edges
7. `faNum()` - 47 edges
8. `payload` - 44 edges
9. `holds()` - 38 edges
10. `logRoom()` - 36 edges

## Surprising Connections (you probably didn't know these)
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `پل آلمان: یک آدرس برای همه` --references--> `at()`  [INFERRED]
  docs/demo-server-fa.md → apps/web/src/modules/counter/rooms/games/TicketBooth.tsx
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md

## Import Cycles
- None detected.

## Communities (139 total, 28 thin omitted)

### Community 0 - "passes.ts"
Cohesion: 0.17
Nodes (18): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+10 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "SurveyRunner.tsx"
Cohesion: 0.09
Nodes (35): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), toFaDigits() (+27 more)

### Community 3 - "security.ts"
Cohesion: 0.10
Nodes (42): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), POST() (+34 more)

### Community 4 - "access.ts"
Cohesion: 0.19
Nodes (13): pausedKeys(), allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField(), userOf() (+5 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (35): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+27 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.16
Nodes (38): getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story (+30 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.08
Nodes (39): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+31 more)

### Community 8 - "SailNav.tsx"
Cohesion: 0.08
Nodes (30): CARD_EVENT, CardHint, readCardHint(), CardStamp(), clockFa(), DAY_FA, hoursRows(), FooterRoom() (+22 more)

### Community 9 - "PhoneCorner.tsx"
Cohesion: 0.13
Nodes (25): cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut(), easeOut() (+17 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "games.ts"
Cohesion: 0.13
Nodes (22): GameGlyph(), clock, CLOSED, Countdown(), dayKey, HallView(), LineDot(), PickGame() (+14 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.14
Nodes (23): issuePassesAction(), replacePassAction(), Ticket, at(), Batch, clock, dayKey, PrintGlyph() (+15 more)

### Community 13 - "toFaDigits"
Cohesion: 0.12
Nodes (31): AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+23 more)

### Community 14 - "Tapes.tsx"
Cohesion: 0.09
Nodes (43): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+35 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.08
Nodes (23): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), Item, MEALS, AnalyticsEvents, Authors, JournalCategories, Tags, closed (+15 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.07
Nodes (45): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+37 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.11
Nodes (24): announceCard(), CardFace(), ERRORS, MyCard(), Profile(), pick(), SignIn(), send() (+16 more)

### Community 20 - "payload"
Cohesion: 0.12
Nodes (19): href(), guardFields(), formatSlug(), slugField(), JOURNAL_LISTS, revalidateSite(), warmPage(), group (+11 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (21): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, getRecords(), HarborHero(), HERO_ART, HomeFlow() (+13 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.12
Nodes (34): formatPrice(), lockScroll(), unlockScroll(), ChoiceGroupVM, ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable (+26 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.09
Nodes (24): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, @colyseus/sdk (+16 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (35): toLatinDigits(), getPriceBook(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant (+27 more)

### Community 26 - "counter/page.tsx"
Cohesion: 0.08
Nodes (32): dynamic, art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata (+24 more)

### Community 27 - "ShopWindow.tsx"
Cohesion: 0.14
Nodes (18): ExitIcon(), Leave(), LogoutKey(), Window, glide(), HOLDS, label(), SectionOrder() (+10 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (38): Steam(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), Gauge(), ING (+30 more)

### Community 29 - "TodayBoard.tsx"
Cohesion: 0.10
Nodes (29): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Sheet(), AnnounceSheet() (+21 more)

### Community 30 - "PasswordForm.tsx"
Cohesion: 0.16
Nodes (16): LoginResult, PasswordResult, Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon(), NewLockIcon() (+8 more)

### Community 31 - "Shell.tsx"
Cohesion: 0.14
Nodes (23): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+15 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.14
Nodes (28): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+20 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (12): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+4 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 36 - "counter/me/page.tsx"
Cohesion: 0.15
Nodes (17): ClosedRoom(), dynamic, metadata, dynamic, MePage(), metadata, PersonVM, Door (+9 more)

### Community 37 - "Posts.ts"
Cohesion: 0.16
Nodes (12): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+4 more)

### Community 38 - "src/constants.ts"
Cohesion: 0.20
Nodes (17): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+9 more)

### Community 39 - "members/collections.ts"
Cohesion: 0.14
Nodes (11): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+3 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "[locale]/layout.tsx"
Cohesion: 0.08
Nodes (34): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+26 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.11
Nodes (24): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+16 more)

### Community 43 - "route.tsx"
Cohesion: 0.10
Nodes (26): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+18 more)

### Community 44 - "home/data.ts"
Cohesion: 0.05
Nodes (72): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+64 more)

### Community 45 - "Voices.ts"
Cohesion: 0.19
Nodes (10): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+2 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (51): faMoney(), faNum(), CategoryDraft, CategoryDraftInput, deleteItemAction(), deleteShelfAction(), ItemDraft, ItemDraftInput (+43 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.08
Nodes (38): ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay() (+30 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.11
Nodes (16): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+8 more)

### Community 49 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), weekday, slugify()

### Community 50 - "session.ts"
Cohesion: 0.09
Nodes (44): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+36 more)

### Community 51 - "counter/actions.ts"
Cohesion: 0.11
Nodes (44): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction() (+36 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Crate.tsx"
Cohesion: 0.22
Nodes (16): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+8 more)

### Community 55 - "members/me/route.ts"
Cohesion: 0.29
Nodes (10): DELETE(), dynamic, GET(), dynamic, MePage(), metadata, currentMember(), deleteMember() (+2 more)

### Community 56 - "HomeAsk.tsx"
Cohesion: 0.21
Nodes (14): HomeAsk(), ART, InstaGlyph(), Phone(), Tile(), Way, WaysTable(), isAskable() (+6 more)

### Community 57 - "engine/server.ts"
Cohesion: 0.18
Nodes (22): logoutAction(), cookieName(), currentSessionId(), getStaff, device(), engineConfigured(), engineOwner(), engineSession() (+14 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "boot.ts"
Cohesion: 0.30
Nodes (11): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), Section, SECTIONS, loadEngine() (+3 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "Hall.ts"
Cohesion: 0.16
Nodes (11): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+3 more)

### Community 63 - "voices-unpublish.test.ts"
Cohesion: 0.67
Nodes (3): fakeReq(), revalidateSite, runAfterChange()

### Community 64 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.18
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "reports/page.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 68 - "FlavorMap.tsx"
Cohesion: 0.23
Nodes (9): Bean(), Cube(), ING, TasteMeter(), clamp(), Filter, FlavorMap(), toPos() (+1 more)

### Community 69 - "pwa.ts"
Cohesion: 0.25
Nodes (9): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+1 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (22): metadata, RecordPage(), formatDuration(), TapeCard(), Cassette(), coil(), CORD_IN, DeskState (+14 more)

### Community 71 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 72 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "Notebook.tsx"
Cohesion: 0.25
Nodes (9): DraftQuestion, blankQ(), Builder(), dayOf(), Notebook(), setStatus(), pct(), STATUS (+1 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "EngineRoom.tsx"
Cohesion: 0.12
Nodes (26): manifest(), lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT (+18 more)

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "formatPrice"
Cohesion: 0.14
Nodes (21): GET(), revalidate, GET(), revalidate, robots(), MenuPage(), everything(), globalChange() (+13 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 83 - "[locale]/games/page.tsx"
Cohesion: 0.15
Nodes (17): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+9 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (20): deviceOf(), dynamic, POST(), ANALYTICS_EVENTS, VOICE_MOODS, VOICE_THEMES, AVATARS, analyticsBatchSchema (+12 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 91 - "Hall"
Cohesion: 0.13
Nodes (13): clear(), Guest, GuestT, Hall, HallNotice, HallState, Invite, Invite (+5 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 96 - "site.ts"
Cohesion: 0.17
Nodes (11): metadata, revalidate, VoicesPage(), DAY_MAP, ORG_ID, SITE_ID, DOORS, SITE_URL (+3 more)

### Community 97 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 98 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 99 - "holds"
Cohesion: 0.11
Nodes (25): SECURE_COOKIES, isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+17 more)

### Community 103 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 104 - "track"
Cohesion: 0.17
Nodes (16): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), optedOut(), queue (+8 more)

### Community 105 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 107 - "TasksRoom.tsx"
Cohesion: 0.13
Nodes (23): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+15 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 110 - "proxy.ts"
Cohesion: 0.16
Nodes (18): DEFAULT_MODES, sectionOfPath(), counterModeNow(), G, guestModeNow(), keysIn(), modesNow(), snapshot (+10 more)

### Community 114 - "src/constants.ts"
Cohesion: 0.18
Nodes (15): aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow, responsesToCsv(), rows, stored (+7 more)

### Community 117 - "@playwright/test"
Cohesion: 0.09
Nodes (13): pages, OWNED, codes, phone(), tag, adminApi(), BASE, isOn() (+5 more)

### Community 119 - "MenuHero.tsx"
Cohesion: 0.24
Nodes (6): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote(), react-dom

### Community 126 - "server-only"
Cohesion: 0.19
Nodes (15): getTickets(), PassDoc, ticketOf(), TicketState, joinBase(), joinUrl(), qrSvg(), getNotebook() (+7 more)

### Community 127 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 138 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 140 - "gameToken.ts"
Cohesion: 0.24
Nodes (8): token(), until(), wait(), sign(), signGuestToken(), verifyGuestToken(), guestNameSchema, passClaimSchema

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 903 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **28 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `session.ts` to `passes.ts`, `Gramophone.tsx`, `SurveyRunner.tsx`, `security.ts`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `PhoneCorner.tsx`, `TicketBooth.tsx`, `toFaDigits`, `Tapes.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `payload`, `[locale]/page.tsx`, `ItemCard.tsx`, `counter/page.tsx`, `ShopWindow.tsx`, `ItemSheet.tsx`, `PasswordForm.tsx`, `Shell.tsx`, `MenuExperience.tsx`, `counter/me/page.tsx`, `src/constants.ts`, `[locale]/layout.tsx`, `trayStore.ts`, `route.tsx`, `MenuDesk.tsx`, `counter/actions.ts`, `Crate.tsx`, `members/me/route.ts`, `HomeAsk.tsx`, `engine/server.ts`, `web/package.json`, `reports/page.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Notebook.tsx`, `EngineRoom.tsx`, `formatPrice`, `next.config.ts`, `[locale]/games/page.tsx`, `(payload)/layout.tsx`, `SectionGate.tsx`, `serverErrors.ts`, `site.ts`, `engine/page.tsx`, `track`, `TasksRoom.tsx`, `proxy.ts`, `MenuHero.tsx`, `server-only`?**
  _High betweenness centrality (0.240) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08636363636363636 - nodes in this community are weakly interconnected._
- **Why does `react` connect `trayStore.ts` to `Gramophone.tsx`, `SurveyRunner.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `PhoneCorner.tsx`, `games.ts`, `TicketBooth.tsx`, `Tapes.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `ShopWindow.tsx`, `ItemSheet.tsx`, `TodayBoard.tsx`, `PasswordForm.tsx`, `Shell.tsx`, `MenuExperience.tsx`, `src/constants.ts`, `[locale]/layout.tsx`, `route.tsx`, `home/data.ts`, `MenuDesk.tsx`, `Booth.tsx`, `session.ts`, `counter/actions.ts`, `Crate.tsx`, `HomeAsk.tsx`, `web/package.json`, `FlavorMap.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Notebook.tsx`, `EngineRoom.tsx`, `Insights.tsx`, `DoozTable.tsx`, `[locale]/games/page.tsx`, `(payload)/layout.tsx`, `SurveyResults.tsx`, `engine/page.tsx`, `track`, `TasksRoom.tsx`, `MenuHero.tsx`?**
  _High betweenness centrality (0.150) - this node is a cross-community bridge._
- **Should `SurveyRunner.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0898989898989899 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `passes.ts`, `SurveyRunner.tsx`, `security.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `TicketBooth.tsx`, `toFaDigits`, `Tapes.tsx`, `WritingDesk.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `counter/page.tsx`, `Shell.tsx`, `counter/me/page.tsx`, `route.tsx`, `home/data.ts`, `MenuDesk.tsx`, `Booth.tsx`, `session.ts`, `counter/actions.ts`, `Crate.tsx`, `members/me/route.ts`, `engine/server.ts`, `boot.ts`, `SignboardRoom.tsx`, `formatPrice`, `contracts/src/index.ts`, `site.ts`, `engine/page.tsx`, `TasksRoom.tsx`, `server-only`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._