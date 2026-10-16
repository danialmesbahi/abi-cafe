# Graph Report - Abi Cafe  (2026-10-17)

## Corpus Check
- 468 files · ~258,547 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 79 file(s) not represented in the graph (top: .css 67, (none) 7, .example 2)

## Summary
- 2890 nodes · 8113 edges · 148 communities (119 shown, 29 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 103 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ef506350`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- passes.ts
- Gramophone.tsx
- PhoneCorner.tsx
- Shell.tsx
- payload
- members/server.ts
- actor
- journal/[slug]/page.tsx
- SailNav.tsx
- [locale]/menu/page.tsx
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
- CupArt.tsx
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- PricesRoom.tsx
- tokens/src/index.ts
- home/data.ts
- ItemSheet.tsx
- faNum
- PasswordForm.tsx
- Posts.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Morning daily job (archive board, expire sold-out, roll up stats)
- counter/me/page.tsx
- track
- src/constants.ts
- members/me/route.ts
- seed.ts
- [locale]/layout.tsx
- trayStore.ts
- route.tsx
- season.ts
- Voices.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- persian.ts
- requireStaff
- counter/actions.ts
- contracts/package.json
- compilerOptions
- menu/queries.ts
- security.ts
- access.ts
- WaysTable.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- engine/server.ts
- web/package.json
- Hall.ts
- revalidate.ts
- SurveyRunner.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- reports/page.tsx
- surveys/queries.ts
- pwa.ts
- RecordFlow.tsx
- کار تیمی (Team workflow guide)
- اتاق‌ها (staff rooms, one per door)
- SignboardRoom.tsx
- session.ts
- update.sh
- EngineRoom.tsx
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- llms.ts
- next.config.ts
- normalizeMobile
- [locale]/games/page.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- contracts/src/index.ts
- (payload)/layout.tsx
- setup-password.sh
- tokens/package.json
- KeyBoard.tsx
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- dotenv
- toFaDigits
- TasksRoom.tsx
- Never invent café facts (prices, address, hours)
- keys.ts
- react
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- shot.mjs
- qr.ts
- getPayloadClient
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- proxy.ts
- @payloadcms/db-postgres
- migrations/index.ts
- engine/sections.ts
- src/constants.ts
- install.sh
- @playwright/test
- matchScore
- config.ts
- boot.ts
- say
- members/collections.ts
- import-music.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- install-git-hooks.sh
- AGENTS.md
- fonts.ts
- cdn-mode.sh
- engine-setup.sh
- sameOrigin
- devDependencies
- gameToken.ts
- serverErrors.ts
- LiveRefresh.tsx
- InstallApp.tsx
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 160 edges
2. `next` - 126 edges
3. `toFaDigits()` - 100 edges
4. `react` - 95 edges
5. `actor()` - 60 edges
6. `say()` - 55 edges
7. `faNum()` - 51 edges
8. `payload` - 44 edges
9. `MenuDesk()` - 41 edges
10. `holds()` - 38 edges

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

## Communities (148 total, 29 thin omitted)

### Community 0 - "passes.ts"
Cohesion: 0.17
Nodes (21): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), json() (+13 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "PhoneCorner.tsx"
Cohesion: 0.11
Nodes (31): cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut(), easeOut() (+23 more)

### Community 3 - "Shell.tsx"
Cohesion: 0.10
Nodes (36): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+28 more)

### Community 4 - "payload"
Cohesion: 0.15
Nodes (11): Item, MEALS, formatSlug(), slugField(), MenuCategories, common, options, questionBlocks (+3 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (35): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+27 more)

### Community 6 - "actor"
Cohesion: 0.13
Nodes (35): revokePassAction(), saveWindowAction(), deleteStoryAction(), openStoryAction(), saveStoryAction(), deleteCategoryAction(), deleteItemAction(), first() (+27 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.08
Nodes (36): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), MediaLike, formatDate() (+28 more)

### Community 8 - "SailNav.tsx"
Cohesion: 0.19
Nodes (16): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+8 more)

### Community 9 - "[locale]/menu/page.tsx"
Cohesion: 0.12
Nodes (20): generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL, revalidate, metadata (+12 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "games.ts"
Cohesion: 0.10
Nodes (28): centre(), DoozState, DoozTable(), Player, Tag(), GuestPass, GameGlyph(), MarkO() (+20 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, at() (+24 more)

### Community 13 - "toFaDigits"
Cohesion: 0.16
Nodes (22): AboutPage(), CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+14 more)

### Community 14 - "Tapes.tsx"
Cohesion: 0.10
Nodes (38): formatDayMonth(), formatDuration(), TapeCard(), Browse(), Finding, RowFace(), START, PhotoView() (+30 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.11
Nodes (18): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+10 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (32): blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey(), Run (+24 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.08
Nodes (35): MePage(), claim(), Door(), go(), ERRORS, Naming(), avatarOf(), announceCard() (+27 more)

### Community 20 - "CupArt.tsx"
Cohesion: 0.25
Nodes (8): Bean(), Cube(), ING, TasteMeter(), clamp(), Filter, FlavorMap(), toPos()

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.14
Nodes (18): generateMetadata(), HomePage(), revalidate, HarborHero(), HERO_ART, SpotlightWall(), Daypart, daypartNow() (+10 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.16
Nodes (22): lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks(), needsChoice() (+14 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.08
Nodes (27): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, @colyseus/sdk (+19 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (36): toLatinDigits(), adjust(), bulkPriceAction(), clean(), setPriceAction(), setShelfPricesAction(), PriceBook, PriceLine (+28 more)

### Community 26 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 27 - "home/data.ts"
Cohesion: 0.16
Nodes (16): dynamic, metadata, daysBetween(), tehranDate(), getShelf(), idOf(), thumb(), Window (+8 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.12
Nodes (28): formatPrice(), signedPrice(), Steam(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf() (+20 more)

### Community 29 - "faNum"
Cohesion: 0.07
Nodes (46): revoke(), faNum(), Sheet(), Toast, useToast(), CategoriesSheet(), CategoryEditor(), reorderRecordsAction() (+38 more)

### Community 30 - "PasswordForm.tsx"
Cohesion: 0.18
Nodes (14): LoginResult, PasswordResult, Eye(), JsFlag(), LockIcon(), NewLockIcon(), NightField(), PasswordInput() (+6 more)

### Community 31 - "Posts.ts"
Cohesion: 0.13
Nodes (15): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+7 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.10
Nodes (33): DieCard(), DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience() (+25 more)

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
Cohesion: 0.27
Nodes (9): dynamic, metadata, ExitIcon(), Leave(), LogoutKey(), rank(), RING_ORDER, ROOMS (+1 more)

### Community 37 - "track"
Cohesion: 0.11
Nodes (23): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), optedOut(), queue (+15 more)

### Community 38 - "src/constants.ts"
Cohesion: 0.22
Nodes (16): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+8 more)

### Community 39 - "members/me/route.ts"
Cohesion: 0.25
Nodes (12): DELETE(), dynamic, GET(), POST(), dynamic, metadata, cleanFa(), currentMember() (+4 more)

### Community 40 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 41 - "[locale]/layout.tsx"
Cohesion: 0.15
Nodes (19): CounterLayout(), metadata, viewport, generateMetadata(), SiteLayout(), viewport, isLocale(), websiteJsonLd() (+11 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.22
Nodes (16): Tray(), addToTray(), clearTray(), empty, lines, listeners, load(), save() (+8 more)

### Community 43 - "route.tsx"
Cohesion: 0.16
Nodes (16): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+8 more)

### Community 44 - "season.ts"
Cohesion: 0.07
Nodes (53): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+45 more)

### Community 45 - "Voices.ts"
Cohesion: 0.13
Nodes (14): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+6 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.04
Nodes (79): faMoney(), CategoryDraft, CategoryDraftInput, deleteShelfAction(), Flags, ItemDraft, ItemDraftInput, money (+71 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.08
Nodes (37): dropVoicePhotoAction(), voiceWordsAction(), ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf() (+29 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.17
Nodes (10): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+2 more)

### Community 49 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), weekday, slugify()

### Community 50 - "requireStaff"
Cohesion: 0.10
Nodes (37): dynamic, GamesRoom(), metadata, HomeRoom(), dynamic, JournalRoom(), metadata, MePage() (+29 more)

### Community 51 - "counter/actions.ts"
Cohesion: 0.22
Nodes (17): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+9 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "menu/queries.ts"
Cohesion: 0.12
Nodes (20): ChoiceGroupVM, SeasonPick, seasonRowClass, Menu, DietTag, Emblem, EMBLEM_ART, HOUR_RE (+12 more)

### Community 55 - "security.ts"
Cohesion: 0.11
Nodes (27): deviceOf(), dynamic, POST(), dynamic, POST(), dynamic, GET(), PURPOSES (+19 more)

### Community 56 - "access.ts"
Cohesion: 0.13
Nodes (18): guardFields(), AnalyticsEvents, allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+10 more)

### Community 57 - "WaysTable.tsx"
Cohesion: 0.18
Nodes (16): HomeAsk(), ART, InstaGlyph(), Phone(), Tile(), Way, WaysTable(), isAskable() (+8 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (16): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

### Community 59 - "scripts"
Cohesion: 0.07
Nodes (27): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+19 more)

### Community 60 - "engine/server.ts"
Cohesion: 0.23
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (22): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+14 more)

### Community 62 - "Hall.ts"
Cohesion: 0.15
Nodes (12): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+4 more)

### Community 63 - "revalidate.ts"
Cohesion: 0.12
Nodes (23): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+15 more)

### Community 64 - "SurveyRunner.tsx"
Cohesion: 0.14
Nodes (21): getSource(), FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE (+13 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "reports/page.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 68 - "surveys/queries.ts"
Cohesion: 0.22
Nodes (11): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+3 more)

### Community 69 - "pwa.ts"
Cohesion: 0.23
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (21): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+13 more)

### Community 71 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 72 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.24
Nodes (13): dynamic, metadata, SettingsRoom(), getSignboard(), Signboard, fa(), SignboardRoom(), save() (+5 more)

### Community 74 - "session.ts"
Cohesion: 0.14
Nodes (18): dynamic, KeysPage(), metadata, dynamic, LoginPage(), metadata, safeNext(), PersonVM (+10 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "EngineRoom.tsx"
Cohesion: 0.13
Nodes (22): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+14 more)

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "llms.ts"
Cohesion: 0.14
Nodes (21): GET(), revalidate, GET(), revalidate, robots(), MenuPage(), everything(), globalChange() (+13 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "normalizeMobile"
Cohesion: 0.23
Nodes (12): dynamic, MISSES, POST(), SignIn(), send(), verify(), phone(), memberVerifySchema (+4 more)

### Community 83 - "[locale]/games/page.tsx"
Cohesion: 0.27
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (16): dynamic, POST(), LIMIT_SCALE, analyticsEventSchema, answerValueSchema, GuestNameInput, memberCodeSchema, MemberProfileInput (+8 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "KeyBoard.tsx"
Cohesion: 0.23
Nodes (17): setActiveAction(), setKeysAction(), updateTagAction(), Face(), KeyBoard(), label(), NewPersonSheet(), ordered() (+9 more)

### Community 91 - "Hall"
Cohesion: 0.15
Nodes (10): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallState, Invite, GAMES (+2 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 96 - "toFaDigits"
Cohesion: 0.30
Nodes (13): toFaDigits(), SeasonCard(), useNow(), Card(), SeasonDress(), SeasonFeature(), SeasonLeft(), SeasonTile() (+5 more)

### Community 97 - "TasksRoom.tsx"
Cohesion: 0.09
Nodes (35): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+27 more)

### Community 99 - "keys.ts"
Cohesion: 0.11
Nodes (25): SECURE_COOKIES, isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+17 more)

### Community 100 - "react"
Cohesion: 0.12
Nodes (12): badgesAction(), BadgeContext, Badges, FrameGate(), Bar(), fa(), MOOD_FA, SurveyResults() (+4 more)

### Community 101 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.12
Nodes (17): ClosedRoom(), dynamic, metadata, dynamic, EnginePage(), metadata, unlockAction(), EngineDoor() (+9 more)

### Community 105 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 107 - "getPayloadClient"
Cohesion: 0.11
Nodes (37): asMedia(), ORIGIN, relativeUrl(), getPayloadClient, LAYOUTS, Story, Block, getStoryBody() (+29 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 110 - "proxy.ts"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 113 - "engine/sections.ts"
Cohesion: 0.18
Nodes (15): manifest(), CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode, Section, SECTION_BY_ID, SectionId (+7 more)

### Community 114 - "src/constants.ts"
Cohesion: 0.17
Nodes (17): aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow, responsesToCsv(), StoredQuestion, toQuestionShapes() (+9 more)

### Community 117 - "@playwright/test"
Cohesion: 0.10
Nodes (11): pages, OWNED, codes, tag, adminApi(), BASE, isOn(), KEEPER (+3 more)

### Community 119 - "matchScore"
Cohesion: 0.22
Nodes (12): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond, capp (+4 more)

### Community 123 - "config.ts"
Cohesion: 0.23
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 124 - "boot.ts"
Cohesion: 0.32
Nodes (11): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), ensureEngine(), loadEngine(), readStoredModes() (+3 more)

### Community 125 - "say"
Cohesion: 0.35
Nodes (9): photoIdOf(), removePhotoAction(), say(), setNameAction(), setPhotoAction(), NameEditor(), PenIcon(), PhotoPicker() (+1 more)

### Community 126 - "members/collections.ts"
Cohesion: 0.18
Nodes (9): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, VoicePhotos (+1 more)

### Community 127 - "import-music.ts"
Cohesion: 0.39
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 133 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 137 - "sameOrigin"
Cohesion: 0.60
Nodes (4): dynamic, POST(), sameOrigin(), signOut()

### Community 138 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 139 - "gameToken.ts"
Cohesion: 0.22
Nodes (9): token(), until(), wait(), gamesSecret(), sign(), signGuestToken(), verifyGuestToken(), guestNameSchema (+1 more)

### Community 142 - "LiveRefresh.tsx"
Cohesion: 0.50
Nodes (4): firstAnswer, heard(), LIVE_EVENT, LiveRefresh()

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 912 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **29 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `toFaDigits` to `passes.ts`, `Gramophone.tsx`, `PhoneCorner.tsx`, `Shell.tsx`, `fonts.ts`, `actor`, `journal/[slug]/page.tsx`, `members/server.ts`, `[locale]/menu/page.tsx`, `SailNav.tsx`, `serverErrors.ts`, `TicketBooth.tsx`, `Tapes.tsx`, `LiveRefresh.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `home/data.ts`, `ItemSheet.tsx`, `faNum`, `PasswordForm.tsx`, `MenuExperience.tsx`, `counter/me/page.tsx`, `track`, `src/constants.ts`, `members/me/route.ts`, `[locale]/layout.tsx`, `route.tsx`, `season.ts`, `MenuDesk.tsx`, `requireStaff`, `counter/actions.ts`, `menu/queries.ts`, `WaysTable.tsx`, `engine/server.ts`, `web/package.json`, `revalidate.ts`, `SurveyRunner.tsx`, `reports/page.tsx`, `surveys/queries.ts`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `session.ts`, `EngineRoom.tsx`, `llms.ts`, `next.config.ts`, `[locale]/games/page.tsx`, `contracts/src/index.ts`, `(payload)/layout.tsx`, `KeyBoard.tsx`, `SectionGate.tsx`, `toFaDigits`, `TasksRoom.tsx`, `react`, `engine/page.tsx`, `getPayloadClient`, `proxy.ts`, `engine/sections.ts`, `config.ts`, `say`?**
  _High betweenness centrality (0.231) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08636363636363636 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Gramophone.tsx`, `PhoneCorner.tsx`, `Shell.tsx`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `games.ts`, `TicketBooth.tsx`, `Tapes.tsx`, `InstallApp.tsx`, `LiveRefresh.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `CupArt.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `ItemSheet.tsx`, `faNum`, `PasswordForm.tsx`, `MenuExperience.tsx`, `counter/me/page.tsx`, `track`, `src/constants.ts`, `[locale]/layout.tsx`, `trayStore.ts`, `season.ts`, `MenuDesk.tsx`, `Booth.tsx`, `menu/queries.ts`, `WaysTable.tsx`, `web/package.json`, `SurveyRunner.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `session.ts`, `EngineRoom.tsx`, `Insights.tsx`, `(payload)/layout.tsx`, `KeyBoard.tsx`, `toFaDigits`, `TasksRoom.tsx`, `engine/page.tsx`, `getPayloadClient`, `say`?**
  _High betweenness centrality (0.166) - this node is a cross-community bridge._
- **Should `PhoneCorner.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10756302521008404 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `passes.ts`, `Shell.tsx`, `members/server.ts`, `actor`, `journal/[slug]/page.tsx`, `sameOrigin`, `TicketBooth.tsx`, `toFaDigits`, `WritingDesk.tsx`, `[locale]/page.tsx`, `PricesRoom.tsx`, `home/data.ts`, `faNum`, `members/me/route.ts`, `MenuDesk.tsx`, `Booth.tsx`, `counter/actions.ts`, `menu/queries.ts`, `security.ts`, `engine/server.ts`, `surveys/queries.ts`, `SignboardRoom.tsx`, `session.ts`, `llms.ts`, `contracts/src/index.ts`, `KeyBoard.tsx`, `TasksRoom.tsx`, `engine/page.tsx`, `boot.ts`, `say`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._