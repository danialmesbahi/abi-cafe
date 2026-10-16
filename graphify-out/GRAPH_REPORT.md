# Graph Report - Abi Cafe  (2026-10-16)

## Corpus Check
- 468 files · ~258,420 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 79 file(s) not represented in the graph (top: .css 67, (none) 7, .example 2)

## Summary
- 2892 nodes · 8114 edges · 138 communities (111 shown, 27 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 103 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `75fb7b2f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- passes.ts
- Gramophone.tsx
- Browse.tsx
- Shell.tsx
- Surveys.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SailNav.tsx
- Hall.ts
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
- menu/constants.ts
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
- Posts.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Morning daily job (archive board, expire sold-out, roll up stats)
- keys.ts
- track
- src/constants.ts
- members/me/route.ts
- seed.ts
- next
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
- Crate.tsx
- security.ts
- sitemap.ts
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
- DoozTable.tsx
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
- closed/page.tsx
- TasksRoom.tsx
- Never invent café facts (prices, address, hours)
- access.ts
- SurveyResults.tsx
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- shot.mjs
- qr.ts
- payload.ts
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- proxy.ts
- @payloadcms/db-postgres
- migrations/index.ts
- engine/sections.ts
- src/constants.ts
- install.sh
- @playwright/test
- dependencies
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- install-git-hooks.sh
- AGENTS.md
- cdn-mode.sh
- engine-setup.sh
- devDependencies
- gameToken.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 160 edges
2. `next` - 126 edges
3. `toFaDigits()` - 100 edges
4. `react` - 95 edges
5. `actor()` - 60 edges
6. `say()` - 55 edges
7. `faNum()` - 52 edges
8. `payload` - 44 edges
9. `MenuDesk()` - 41 edges
10. `holds()` - 38 edges

## Surprising Connections (you probably didn't know these)
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md

## Import Cycles
- None detected.

## Communities (138 total, 27 thin omitted)

### Community 0 - "passes.ts"
Cohesion: 0.16
Nodes (19): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+11 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "Browse.tsx"
Cohesion: 0.20
Nodes (13): Finding, START, anyHeard(), CALM, inSection(), matches(), Section, SECTION_NAMES (+5 more)

### Community 3 - "Shell.tsx"
Cohesion: 0.15
Nodes (25): dynamic, MePage(), metadata, badgesAction(), BadgeContext, Badges, FrameGate(), useBadges() (+17 more)

### Community 4 - "Surveys.ts"
Cohesion: 0.12
Nodes (14): formatSlug(), slugField(), DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), DIET_TAGS (+6 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (34): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+26 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.19
Nodes (33): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, getStoryBody() (+25 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (31): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar() (+23 more)

### Community 8 - "SailNav.tsx"
Cohesion: 0.10
Nodes (25): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+17 more)

### Community 9 - "Hall.ts"
Cohesion: 0.17
Nodes (15): port, server, DoozState, PlayerT, Seat, GuestT, HALL_CHANNEL, HallNotice (+7 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "games.ts"
Cohesion: 0.14
Nodes (22): Invite, GameGlyph(), clock, CLOSED, Countdown(), dayKey, HallView(), LineDot() (+14 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 13 - "toFaDigits"
Cohesion: 0.09
Nodes (42): robots(), AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN() (+34 more)

### Community 14 - "Tapes.tsx"
Cohesion: 0.09
Nodes (43): formatDayMonth(), formatDuration(), Browse(), RowFace(), cord(), CORD_DOWN, CORD_FROM, CORD_TO (+35 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.08
Nodes (25): Item, MEALS, AnalyticsEvents, Authors, group, JournalCategories, Tags, closed (+17 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.12
Nodes (27): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+19 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.10
Nodes (21): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, Profile() (+13 more)

### Community 20 - "menu/constants.ts"
Cohesion: 0.12
Nodes (20): ChoiceGroupVM, MenuCategories, Bean(), Cube(), CupDiagram(), ING, TasteMeter(), clamp() (+12 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (20): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, HarborHero(), HERO_ART, SpotlightWall(), Daypart (+12 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.15
Nodes (27): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+19 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.11
Nodes (18): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+10 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.11
Nodes (31): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices (+23 more)

### Community 26 - "counter/page.tsx"
Cohesion: 0.10
Nodes (19): dynamic, art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata (+11 more)

### Community 27 - "ShopWindow.tsx"
Cohesion: 0.14
Nodes (16): Pick, Shelf, Window, glide(), HOLDS, label(), SectionOrder(), Picker() (+8 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (40): Steam(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), Gauge(), ING (+32 more)

### Community 29 - "faNum"
Cohesion: 0.08
Nodes (40): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), ExitIcon(), Leave() (+32 more)

### Community 30 - "PasswordForm.tsx"
Cohesion: 0.13
Nodes (21): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, Eye(), JsFlag() (+13 more)

### Community 31 - "Posts.ts"
Cohesion: 0.15
Nodes (13): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+5 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.09
Nodes (35): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+27 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (12): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+4 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 36 - "keys.ts"
Cohesion: 0.19
Nodes (14): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), guardFields(), Door, rank(), Room, ROOMS, KeyHolder, KeyName (+6 more)

### Community 37 - "track"
Cohesion: 0.26
Nodes (10): flush(), flushTrack(), getSource(), optedOut(), queue, sessionId(), track(), seen (+2 more)

### Community 38 - "src/constants.ts"
Cohesion: 0.20
Nodes (17): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+9 more)

### Community 39 - "members/me/route.ts"
Cohesion: 0.26
Nodes (11): DELETE(), dynamic, GET(), dynamic, MePage(), metadata, MyCard(), currentMember() (+3 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "next"
Cohesion: 0.06
Nodes (47): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+39 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.15
Nodes (20): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+12 more)

### Community 43 - "route.tsx"
Cohesion: 0.11
Nodes (27): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+19 more)

### Community 44 - "season.ts"
Cohesion: 0.09
Nodes (43): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+35 more)

### Community 45 - "Voices.ts"
Cohesion: 0.18
Nodes (11): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, PUBLIC_STATUSES, VOICE_STATUS (+3 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (76): faMoney(), CategoryDraft, CategoryDraftInput, deleteShelfAction(), first(), Flags, ItemDraft, ItemDraftInput (+68 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.08
Nodes (38): ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay() (+30 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.11
Nodes (16): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+8 more)

### Community 49 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), weekday, slugify()

### Community 50 - "requireStaff"
Cohesion: 0.07
Nodes (50): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+42 more)

### Community 51 - "counter/actions.ts"
Cohesion: 0.13
Nodes (35): KeysPage(), forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction() (+27 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Crate.tsx"
Cohesion: 0.16
Nodes (19): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+11 more)

### Community 55 - "security.ts"
Cohesion: 0.09
Nodes (46): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+38 more)

### Community 56 - "sitemap.ts"
Cohesion: 0.29
Nodes (9): manifest(), everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap() (+1 more)

### Community 57 - "SurveyRunner.tsx"
Cohesion: 0.08
Nodes (41): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), toFaDigits() (+33 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "engine/server.ts"
Cohesion: 0.15
Nodes (25): bootEngine(), storedModes(), withCeiling(), cleanModes(), device(), engineConfigured(), ensureEngine(), guestMode() (+17 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "Hall.ts"
Cohesion: 0.19
Nodes (7): Dooz, DoozPlayer, canPlay(), isFull(), LINES, Mark, winningLine()

### Community 63 - "revalidate.ts"
Cohesion: 0.12
Nodes (24): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+16 more)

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

### Community 68 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 69 - "pwa.ts"
Cohesion: 0.20
Nodes (13): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+5 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (30): metadata, RecordPage(), TapeCard(), Cassette(), coil(), CORD_IN, DeskState, LIGHT (+22 more)

### Community 71 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 72 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (9): Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA, Shift (+1 more)

### Community 74 - "Notebook.tsx"
Cohesion: 0.17
Nodes (17): deleteSurveyAction(), saveSurveyAction(), SurveyWords, toBlocks(), TYPES, DraftQuestion, NoteSurvey, QType (+9 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (21): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+13 more)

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

### Community 82 - "normalizeMobile"
Cohesion: 0.31
Nodes (9): SignIn(), send(), verify(), phone(), memberProfileSchema, latinDigits(), maskMobile(), normalizeMobile() (+1 more)

### Community 83 - "[locale]/games/page.tsx"
Cohesion: 0.12
Nodes (21): JoinPage(), metadata, dynamic, GamesPage(), metadata, gamesUrl(), claim(), Door() (+13 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (18): ANALYTICS_EVENTS, VOICE_MOODS, VOICE_THEMES, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, guestNameSchema (+10 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "KeyBoard.tsx"
Cohesion: 0.20
Nodes (18): dynamic, metadata, KeyChip(), Face(), KeyBoard(), label(), NewPersonSheet(), ordered() (+10 more)

### Community 91 - "Hall"
Cohesion: 0.27
Nodes (3): clear(), Guest, Hall

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 96 - "closed/page.tsx"
Cohesion: 0.33
Nodes (5): ClosedRoom(), dynamic, metadata, KEY_BY_NAME, KEY_NAMES

### Community 97 - "TasksRoom.tsx"
Cohesion: 0.09
Nodes (37): tehranDate(), Body(), ForYou(), mark(), doorsFor(), fa(), createNoteAction(), fresh() (+29 more)

### Community 99 - "access.ts"
Cohesion: 0.09
Nodes (33): GamePasses, allow(), allowField(), holdsWorking(), isStaff(), nobody(), publishedOrStaff(), staffField() (+25 more)

### Community 100 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 101 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.15
Nodes (17): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+9 more)

### Community 105 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 107 - "payload.ts"
Cohesion: 0.12
Nodes (30): daysBetween(), asMedia(), MediaLike, ORIGIN, relativeUrl(), getShelf(), idOf(), thumb() (+22 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "persianText.ts"
Cohesion: 0.25
Nodes (7): onRequestError(), clean(), KEEP, onCollection(), onGlobal(), persianText(), G

### Community 110 - "proxy.ts"
Cohesion: 0.26
Nodes (11): sectionOfPath(), guestModeNow(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL (+3 more)

### Community 113 - "engine/sections.ts"
Cohesion: 0.27
Nodes (12): forcedOff(), CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode, Modes, Section, SectionId (+4 more)

### Community 114 - "src/constants.ts"
Cohesion: 0.12
Nodes (23): aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow, responsesToCsv(), MOOD_INK, MOOD_ORDER (+15 more)

### Community 117 - "@playwright/test"
Cohesion: 0.10
Nodes (11): pages, OWNED, codes, tag, adminApi(), BASE, isOn(), KEEPER (+3 more)

### Community 123 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 138 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 139 - "gameToken.ts"
Cohesion: 0.38
Nodes (4): token(), until(), wait(), signGuestToken()

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 913 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **27 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `toFaDigits` to `passes.ts`, `Gramophone.tsx`, `Shell.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `TicketBooth.tsx`, `Tapes.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `counter/page.tsx`, `ShopWindow.tsx`, `ItemSheet.tsx`, `PasswordForm.tsx`, `MenuExperience.tsx`, `src/constants.ts`, `members/me/route.ts`, `next`, `trayStore.ts`, `route.tsx`, `MenuDesk.tsx`, `requireStaff`, `counter/actions.ts`, `Crate.tsx`, `security.ts`, `sitemap.ts`, `SurveyRunner.tsx`, `engine/server.ts`, `web/package.json`, `revalidate.ts`, `reports/page.tsx`, `pwa.ts`, `RecordFlow.tsx`, `Notebook.tsx`, `EngineRoom.tsx`, `next.config.ts`, `[locale]/games/page.tsx`, `(payload)/layout.tsx`, `KeyBoard.tsx`, `SectionGate.tsx`, `closed/page.tsx`, `TasksRoom.tsx`, `engine/page.tsx`, `payload.ts`, `persianText.ts`, `proxy.ts`?**
  _High betweenness centrality (0.241) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08636363636363636 - nodes in this community are weakly interconnected._
- **Why does `react` connect `trayStore.ts` to `Gramophone.tsx`, `Browse.tsx`, `Shell.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `games.ts`, `TicketBooth.tsx`, `toFaDigits`, `Tapes.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `menu/constants.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `ShopWindow.tsx`, `ItemSheet.tsx`, `faNum`, `PasswordForm.tsx`, `MenuExperience.tsx`, `src/constants.ts`, `next`, `route.tsx`, `season.ts`, `MenuDesk.tsx`, `Booth.tsx`, `counter/actions.ts`, `Crate.tsx`, `SurveyRunner.tsx`, `web/package.json`, `DoozTable.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Notebook.tsx`, `EngineRoom.tsx`, `Insights.tsx`, `[locale]/games/page.tsx`, `(payload)/layout.tsx`, `KeyBoard.tsx`, `TasksRoom.tsx`, `SurveyResults.tsx`, `engine/page.tsx`?**
  _High betweenness centrality (0.157) - this node is a cross-community bridge._
- **Should `Shell.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14717741935483872 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `passes.ts`, `Shell.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `TicketBooth.tsx`, `toFaDigits`, `[locale]/page.tsx`, `keys.ts`, `members/me/route.ts`, `next`, `route.tsx`, `MenuDesk.tsx`, `Booth.tsx`, `requireStaff`, `counter/actions.ts`, `Crate.tsx`, `security.ts`, `sitemap.ts`, `SurveyRunner.tsx`, `engine/server.ts`, `SignboardRoom.tsx`, `Notebook.tsx`, `llms.ts`, `KeyBoard.tsx`, `TasksRoom.tsx`, `engine/page.tsx`, `payload.ts`, `src/constants.ts`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._