# Graph Report - Abi Cafe  (2026-10-16)

## Corpus Check
- 468 files · ~258,113 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 78 file(s) not represented in the graph (top: .css 66, (none) 7, .example 2)

## Summary
- 2892 nodes · 8109 edges · 145 communities (119 shown, 26 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 103 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e24157b3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- passes.ts
- Gramophone.tsx
- Browse.tsx
- Shell.tsx
- payload
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SiteFooter.tsx
- journal/data.ts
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
- menu/queries.ts
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- PricesRoom.tsx
- counter/page.tsx
- ShopWindow.tsx
- ItemSheet.tsx
- faNum
- PasswordForm.tsx
- getStaff
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Morning daily job (archive board, expire sold-out, roll up stats)
- keys.ts
- views.tsx
- src/constants.ts
- members/me/route.ts
- seed.ts
- next
- trayStore.ts
- route.tsx
- season.ts
- src/constants.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- ref_vitest
- session.ts
- counter/actions.ts
- contracts/package.json
- compilerOptions
- Crate.tsx
- security.ts
- SurveyRunner.tsx
- SurveyRunner.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- engine/server.ts
- web/package.json
- Hall.ts
- revalidate.ts
- devDependencies
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- reports/page.tsx
- holds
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
- llms.ts
- next.config.ts
- RoomHead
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
- serverErrors.ts
- [...slug]/route.ts
- TasksRoom.tsx
- matchScore
- access.ts
- SurveyResults.tsx
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- engine.test.ts
- payload.ts
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- proxy.ts
- @payloadcms/db-postgres
- migrations/index.ts
- boot.ts
- Surveys.ts
- install.sh
- @playwright/test
- counter/layout.tsx
- dependencies
- ItemRow.tsx
- SailNav.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- install-git-hooks.sh
- AGENTS.md
- jalali.ts
- cdn-mode.sh
- engine-setup.sh
- devDependencies
- gameToken.ts
- tehranDate
- SeasonLayer.tsx
- FlavorMap.tsx
- voices-unpublish.test.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 160 edges
2. `next` - 126 edges
3. `toFaDigits()` - 96 edges
4. `react` - 95 edges
5. `actor()` - 60 edges
6. `say()` - 55 edges
7. `faNum()` - 53 edges
8. `payload` - 44 edges
9. `MenuDesk()` - 41 edges
10. `holds()` - 38 edges

## Surprising Connections (you probably didn't know these)
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md

## Import Cycles
- None detected.

## Communities (145 total, 26 thin omitted)

### Community 0 - "passes.ts"
Cohesion: 0.16
Nodes (19): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+11 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "Browse.tsx"
Cohesion: 0.14
Nodes (22): Browse(), Finding, getPublicVoices(), photoOf(), playCounts(), PublicVoice, seen, seeVoice() (+14 more)

### Community 3 - "Shell.tsx"
Cohesion: 0.16
Nodes (23): CounterLayout(), MePage(), badgesAction(), BadgeContext, Badges, FrameGate(), useBadges(), Now (+15 more)

### Community 4 - "payload"
Cohesion: 0.09
Nodes (22): VISIT_FACTS, formatSlug(), slugField(), readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock (+14 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (36): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+28 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.13
Nodes (41): generateStaticParams(), getPayloadClient, saveWindowAction(), deleteStoryAction(), saveStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction() (+33 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (28): ArticlePage(), authorLd(), generateMetadata(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar(), BackIcon() (+20 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.12
Nodes (23): metadata, revalidate, SurveysPage(), ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, toFaDigits() (+15 more)

### Community 9 - "journal/data.ts"
Cohesion: 0.17
Nodes (18): LAYOUTS, Story, Block, blockNode(), el(), FigureImage, imageOf(), Lex (+10 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "games.ts"
Cohesion: 0.11
Nodes (29): Invite, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+21 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 13 - "toFaDigits"
Cohesion: 0.11
Nodes (36): AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+28 more)

### Community 14 - "Tapes.tsx"
Cohesion: 0.08
Nodes (43): formatDayMonth(), formatDuration(), TapeCard(), RowFace(), START, Cassette(), cord(), CORD_DOWN (+35 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.10
Nodes (20): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+12 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (27): dynamic, JournalRoom(), metadata, openStoryAction(), Sheet, blank(), BlockView(), dayOf() (+19 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.10
Nodes (27): dynamic, MISSES, announceCard(), CardFace(), ERRORS, MyCard(), Profile(), pick() (+19 more)

### Community 20 - "menu/queries.ts"
Cohesion: 0.13
Nodes (20): ChoiceGroupVM, MenuCategories, SeasonPick, Menu, useFreshMenu(), DietTag, EMBLEM_ART, EMBLEMS (+12 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.14
Nodes (18): generateMetadata(), HomePage(), revalidate, HarborHero(), HERO_ART, HomeFlow(), Slotted, SpotlightWall() (+10 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.17
Nodes (17): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+9 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.09
Nodes (22): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+14 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.12
Nodes (26): PriceBook, PriceLine, PriceLog, PriceShelf, showThousands(), Bulk, dayOf(), Extras (+18 more)

### Community 26 - "counter/page.tsx"
Cohesion: 0.13
Nodes (16): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+8 more)

### Community 27 - "ShopWindow.tsx"
Cohesion: 0.14
Nodes (19): dynamic, HomeRoom(), metadata, daysBetween(), tehranDate(), getShelf(), idOf(), Pick (+11 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.13
Nodes (25): Steam(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), Gauge(), ING (+17 more)

### Community 29 - "faNum"
Cohesion: 0.12
Nodes (28): faNum(), Sheet(), CategoriesSheet(), CategoryEditor(), setAnnouncementAction(), setOptionOutAction(), setOutAction(), setSpecialAction() (+20 more)

### Community 30 - "PasswordForm.tsx"
Cohesion: 0.09
Nodes (28): dynamic, metadata, LoginResult, PasswordResult, Eye(), JsFlag(), ExitIcon(), Leave() (+20 more)

### Community 31 - "getStaff"
Cohesion: 0.50
Nodes (4): dynamic, LoginPage(), metadata, safeNext()

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.11
Nodes (28): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+20 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 36 - "keys.ts"
Cohesion: 0.19
Nodes (9): guardFields(), grantedKeys(), KEY_NAMES, LEGACY_ROLE_KEYS, PresetName, PRESETS, RINGS, TagInk (+1 more)

### Community 37 - "views.tsx"
Cohesion: 0.18
Nodes (15): Desk, DeskCategory, DeskItem, BadgesView(), clamp(), FlavorView(), at(), Hours() (+7 more)

### Community 38 - "src/constants.ts"
Cohesion: 0.12
Nodes (29): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), getSource(), optedOut() (+21 more)

### Community 39 - "members/me/route.ts"
Cohesion: 0.28
Nodes (10): DELETE(), dynamic, GET(), dynamic, MePage(), metadata, currentMember(), deleteMember() (+2 more)

### Community 40 - "seed.ts"
Cohesion: 0.15
Nodes (19): OFF_MENU, ctx(), main(), brand(), ctx(), dirname, Doc, ensureBucket() (+11 more)

### Community 41 - "next"
Cohesion: 0.08
Nodes (30): generateMetadata(), SiteLayout(), viewport, metadata, defaultLocale, isLocale(), Locale, localeMeta (+22 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (19): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+11 more)

### Community 43 - "route.tsx"
Cohesion: 0.08
Nodes (37): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+29 more)

### Community 44 - "season.ts"
Cohesion: 0.21
Nodes (21): JALALI_MONTHS, jalaliDayMonth(), toJalali(), SeasonSheet, Row(), fa(), LENGTHS, SeasonDraft (+13 more)

### Community 45 - "src/constants.ts"
Cohesion: 0.08
Nodes (27): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, SLEEVE_TONES (+19 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (55): faMoney(), deleteShelfAction(), reorderCategoriesAction(), reorderItemsAction(), saveShelfAction(), setCategoryVisibleAction(), setTasteAction(), DeskShelf (+47 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.08
Nodes (35): ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay() (+27 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.13
Nodes (14): Item, MEALS, Demo, DEMOS, dirname, hum(), ref(), run() (+6 more)

### Community 49 - "ref_vitest"
Cohesion: 0.22
Nodes (9): normalizeFa(), toLatinDigits(), slugify(), Picker(), isMissing(), parseThousands(), Prices, roundTo() (+1 more)

### Community 50 - "session.ts"
Cohesion: 0.10
Nodes (26): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, MenuRoom() (+18 more)

### Community 51 - "counter/actions.ts"
Cohesion: 0.19
Nodes (24): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+16 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Crate.tsx"
Cohesion: 0.22
Nodes (16): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+8 more)

### Community 55 - "security.ts"
Cohesion: 0.11
Nodes (40): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), POST() (+32 more)

### Community 56 - "SurveyRunner.tsx"
Cohesion: 0.20
Nodes (15): FirstAsk(), HomeAsk(), ART, InstaGlyph(), Phone(), Tile(), Way, WaysTable() (+7 more)

### Community 57 - "SurveyRunner.tsx"
Cohesion: 0.13
Nodes (23): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), Answers, Final(), Question(), Stage (+15 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "engine/server.ts"
Cohesion: 0.24
Nodes (17): currentSessionId(), device(), ENGINE_PATH, engineConfigured(), engineOwner(), engineSession(), lockEngine(), log() (+9 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (22): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+14 more)

### Community 62 - "Hall.ts"
Cohesion: 0.15
Nodes (12): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+4 more)

### Community 63 - "revalidate.ts"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "reports/page.tsx"
Cohesion: 0.16
Nodes (16): dynamic, metadata, ReportsRoom(), Drizzle, getLogbook(), Logbook, Row, dayLabel() (+8 more)

### Community 68 - "holds"
Cohesion: 0.26
Nodes (8): dynamic, metadata, TodayRoom(), tehranDayLine(), doorsFor(), fa(), getBoard(), holds()

### Community 69 - "pwa.ts"
Cohesion: 0.20
Nodes (13): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+5 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (32): metadata, RecordPage(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+24 more)

### Community 71 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+7 more)

### Community 72 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.24
Nodes (13): dynamic, metadata, SettingsRoom(), getSignboard(), Signboard, fa(), SignboardRoom(), save() (+5 more)

### Community 74 - "Notebook.tsx"
Cohesion: 0.23
Nodes (10): DraftQuestion, QType, blankQ(), Builder(), dayOf(), Notebook(), setStatus(), pct() (+2 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (25): manifest(), lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT (+17 more)

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "llms.ts"
Cohesion: 0.24
Nodes (9): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+1 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "RoomHead"
Cohesion: 0.33
Nodes (8): dynamic, KeysPage(), metadata, PersonVM, RoomHead(), onThisSite(), offKeys(), keysOf()

### Community 83 - "[locale]/games/page.tsx"
Cohesion: 0.13
Nodes (19): JoinPage(), metadata, dynamic, GamesPage(), metadata, gamesUrl(), claim(), Door() (+11 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (17): deviceOf(), dynamic, POST(), ANALYTICS_EVENTS, MOODS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema (+9 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.16
Nodes (4): Args, Args, Args, @payloadcms/next

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "KeyBoard.tsx"
Cohesion: 0.16
Nodes (21): Face(), KeyBoard(), label(), NewPersonSheet(), ordered(), PersonSheet(), roleOf(), Swatches() (+13 more)

### Community 91 - "Hall"
Cohesion: 0.16
Nodes (9): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallState, GAMES, isReadyGame() (+1 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 96 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 97 - "TasksRoom.tsx"
Cohesion: 0.09
Nodes (37): dynamic, metadata, TasksPage(), Body(), ForYou(), mark(), createNoteAction(), fresh() (+29 more)

### Community 98 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 99 - "access.ts"
Cohesion: 0.09
Nodes (28): pausedKeys(), allow(), allowField(), holdsWorking(), isStaff(), MEDIA_KEYS, nobody(), staffField() (+20 more)

### Community 100 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 101 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 105 - "engine.test.ts"
Cohesion: 0.16
Nodes (8): base32(), totpAt(), RFC-6238, OWNED, RFC-6238, qrcode, bytes, require

### Community 107 - "payload.ts"
Cohesion: 0.18
Nodes (19): asMedia(), MediaLike, ORIGIN, relativeUrl(), toDeskImage(), getCrate(), getPriceBook(), PriceSection (+11 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 110 - "proxy.ts"
Cohesion: 0.18
Nodes (16): CounterMode, sectionOfPath(), counterModeNow(), G, guestModeNow(), keysIn(), modesNow(), config (+8 more)

### Community 113 - "boot.ts"
Cohesion: 0.25
Nodes (13): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, ensureEngine(), guestMode() (+5 more)

### Community 114 - "Surveys.ts"
Cohesion: 0.13
Nodes (22): getNotebook(), NoteSurvey, toDraft(), common, options, questionBlocks, surveyResultsAccess, Surveys (+14 more)

### Community 117 - "@playwright/test"
Cohesion: 0.06
Nodes (28): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+20 more)

### Community 119 - "counter/layout.tsx"
Cohesion: 0.08
Nodes (20): metadata, viewport, dynamic, displayFa, displayLatin, fontVariables, serifFa, textFa (+12 more)

### Community 123 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 125 - "ItemRow.tsx"
Cohesion: 0.15
Nodes (23): needsChoice(), beans(), ItemCard(), beans(), ItemRow(), Card(), houseCardClass, seasonCardClass (+15 more)

### Community 126 - "SailNav.tsx"
Cohesion: 0.15
Nodes (13): CARD_EVENT, CardHint, readCardHint(), CardStamp(), HeaderShell(), NAV, NavKey, Move (+5 more)

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 133 - "jalali.ts"
Cohesion: 0.35
Nodes (13): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+5 more)

### Community 138 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 139 - "gameToken.ts"
Cohesion: 0.24
Nodes (8): token(), until(), wait(), sign(), signGuestToken(), verifyGuestToken(), guestNameSchema, passClaimSchema

### Community 140 - "tehranDate"
Cohesion: 0.27
Nodes (9): addMonths(), monthsRange(), MONTH_THEMES, lastYear, MORE, now, OFF, setSeason() (+1 more)

### Community 144 - "SeasonLayer.tsx"
Cohesion: 0.33
Nodes (3): SeasonMini(), SeasonPiece, SEASON_LAYERS

### Community 146 - "FlavorMap.tsx"
Cohesion: 0.47
Nodes (5): clamp(), Filter, FlavorMap(), toPos(), FlavorMap

### Community 148 - "voices-unpublish.test.ts"
Cohesion: 0.67
Nodes (3): fakeReq(), revalidateSite, runAfterChange()

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 913 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **26 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `passes.ts`, `Gramophone.tsx`, `Shell.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `journal/data.ts`, `TicketBooth.tsx`, `toFaDigits`, `Tapes.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `counter/page.tsx`, `ShopWindow.tsx`, `ItemSheet.tsx`, `faNum`, `PasswordForm.tsx`, `getStaff`, `MenuExperience.tsx`, `views.tsx`, `src/constants.ts`, `members/me/route.ts`, `trayStore.ts`, `route.tsx`, `MenuDesk.tsx`, `session.ts`, `counter/actions.ts`, `Crate.tsx`, `security.ts`, `SurveyRunner.tsx`, `SurveyRunner.tsx`, `engine/server.ts`, `web/package.json`, `revalidate.ts`, `reports/page.tsx`, `holds`, `pwa.ts`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Notebook.tsx`, `EngineRoom.tsx`, `next.config.ts`, `RoomHead`, `[locale]/games/page.tsx`, `(payload)/layout.tsx`, `KeyBoard.tsx`, `SectionGate.tsx`, `serverErrors.ts`, `TasksRoom.tsx`, `engine/page.tsx`, `payload.ts`, `proxy.ts`, `counter/layout.tsx`, `ItemRow.tsx`, `SailNav.tsx`?**
  _High betweenness centrality (0.241) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `react` connect `PasswordForm.tsx` to `Gramophone.tsx`, `Browse.tsx`, `Shell.tsx`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `games.ts`, `TicketBooth.tsx`, `Tapes.tsx`, `SeasonLayer.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `FlavorMap.tsx`, `menu/queries.ts`, `ItemCard.tsx`, `[locale]/page.tsx`, `PricesRoom.tsx`, `ShopWindow.tsx`, `ItemSheet.tsx`, `faNum`, `MenuExperience.tsx`, `views.tsx`, `src/constants.ts`, `next`, `trayStore.ts`, `route.tsx`, `MenuDesk.tsx`, `Booth.tsx`, `session.ts`, `Crate.tsx`, `SurveyRunner.tsx`, `SurveyRunner.tsx`, `web/package.json`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Notebook.tsx`, `EngineRoom.tsx`, `Insights.tsx`, `[locale]/games/page.tsx`, `(payload)/layout.tsx`, `KeyBoard.tsx`, `TasksRoom.tsx`, `SurveyResults.tsx`, `engine/page.tsx`, `payload.ts`, `counter/layout.tsx`, `ItemRow.tsx`, `SailNav.tsx`?**
  _High betweenness centrality (0.164) - this node is a cross-community bridge._
- **Should `Browse.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `passes.ts`, `Browse.tsx`, `Shell.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `journal/data.ts`, `TicketBooth.tsx`, `toFaDigits`, `WritingDesk.tsx`, `menu/queries.ts`, `[locale]/page.tsx`, `ShopWindow.tsx`, `faNum`, `members/me/route.ts`, `next`, `route.tsx`, `MenuDesk.tsx`, `session.ts`, `counter/actions.ts`, `Crate.tsx`, `security.ts`, `SurveyRunner.tsx`, `engine/server.ts`, `reports/page.tsx`, `holds`, `SignboardRoom.tsx`, `llms.ts`, `RoomHead`, `contracts/src/index.ts`, `TasksRoom.tsx`, `engine/page.tsx`, `payload.ts`, `boot.ts`, `Surveys.ts`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._