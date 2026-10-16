# Graph Report - Abi Cafe  (2026-10-16)

## Corpus Check
- 465 files · ~251,130 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 78 file(s) not represented in the graph (top: .css 66, (none) 7, .example 2)

## Summary
- 2834 nodes · 7941 edges · 143 communities (115 shown, 28 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `13a437c0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- passes.ts
- Gramophone.tsx
- site.ts
- security.ts
- access.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SiteFooter.tsx
- PhoneCorner.tsx
- dependencies
- games.ts
- TicketBooth.tsx
- RichText.tsx
- Tapes.tsx
- payload.config.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- persian.ts
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- PricesRoom.tsx
- menu/constants.ts
- members.ts
- ItemSheet.tsx
- TodayBoard.tsx
- PasswordForm.tsx
- session.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Morning daily job (archive board, expire sold-out, roll up stats)
- TasksRoom.tsx
- server-only
- src/constants.ts
- Posts.ts
- seed.ts
- tokens/src/index.ts
- trayStore.ts
- route.tsx
- home/data.ts
- Voices.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- toFaDigits
- next
- keys.ts
- contracts/package.json
- compilerOptions
- Crate.tsx
- SailNav.tsx
- HomeAsk.tsx
- engine/server.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- Notebook.tsx
- web/package.json
- Hall.ts
- keys.ts
- devDependencies
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- reports/page.tsx
- games.ts
- pwa.ts
- RecordFlow.tsx
- کار تیمی (Team workflow guide)
- اتاق‌ها (staff rooms, one per door)
- SignboardRoom.tsx
- ref_vitest
- update.sh
- EngineRoom.tsx
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- formatPrice
- next.config.ts
- Users.ts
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
- apps_web_src_payload_types
- members/collections.ts
- shot.mjs
- StaffNotes.ts
- SeasonFeature.tsx
- useHall.ts
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- react
- qr.ts
- SurveyResults.tsx
- card/shape.ts
- persianText.ts
- proxy.ts
- @payloadcms/db-postgres
- migrations/index.ts
- token/route.ts
- config.ts
- install.sh
- @playwright/test
- سرور آنلاین سایت (در حال ساخت)
- voices/constants.ts
- demo-meals.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- menu/queries.ts
- Never invent café facts (prices, address, hours)
- install-git-hooks.sh
- AGENTS.md
- cdn-mode.sh
- engine-setup.sh
- devDependencies
- gameToken.ts
- boot.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 156 edges
2. `next` - 125 edges
3. `toFaDigits()` - 96 edges
4. `react` - 94 edges
5. `actor()` - 57 edges
6. `say()` - 52 edges
7. `payload` - 44 edges
8. `faNum()` - 43 edges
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

## Communities (143 total, 28 thin omitted)

### Community 0 - "passes.ts"
Cohesion: 0.16
Nodes (19): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+11 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "site.ts"
Cohesion: 0.17
Nodes (12): robots(), AboutPage(), revalidate, metadata, revalidate, DAY_MAP, ORG_ID, SITE_ID (+4 more)

### Community 3 - "security.ts"
Cohesion: 0.11
Nodes (42): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+34 more)

### Community 4 - "access.ts"
Cohesion: 0.14
Nodes (22): href(), guardFields(), JOURNAL_LISTS, revalidateSite(), warmPage(), pausedKeys(), allow(), allowField() (+14 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (31): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar (+23 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.13
Nodes (45): getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+37 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.13
Nodes (25): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar() (+17 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.17
Nodes (16): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+8 more)

### Community 9 - "PhoneCorner.tsx"
Cohesion: 0.13
Nodes (24): cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), easeInOut(), easeOut(), HANDSET (+16 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "games.ts"
Cohesion: 0.17
Nodes (19): centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO(), MarkX() (+11 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 13 - "RichText.tsx"
Cohesion: 0.23
Nodes (8): Embed(), parseEmbed(), Provider, BlockNode, converters(), FigureFields, GalleryFields, QAFields

### Community 14 - "Tapes.tsx"
Cohesion: 0.10
Nodes (38): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+30 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.11
Nodes (18): Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom, MEDIA_KEYS (+10 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (36): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+28 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.09
Nodes (24): dynamic, metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace() (+16 more)

### Community 20 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), weekday, slugify()

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (19): HomePage(), revalidate, HarborHero(), HERO_ART, HomeFlow(), Slotted, SpotlightWall(), Daypart (+11 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.13
Nodes (30): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+22 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.07
Nodes (27): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, @colyseus/sdk (+19 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.08
Nodes (43): toLatinDigits(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), PriceBook (+35 more)

### Community 26 - "menu/constants.ts"
Cohesion: 0.29
Nodes (8): MenuCategories, DIET_TAGS, EMBLEM_ART, EMBLEMS, HOUR_RE, INKS, ITEM_STATUS, MEALS

### Community 27 - "members.ts"
Cohesion: 0.14
Nodes (18): dynamic, MISSES, SignIn(), send(), verify(), phone(), memberProfileSchema, memberVerifySchema (+10 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.10
Nodes (32): Bean(), Cube(), CupDiagram(), ING, Steam(), TasteMeter(), ArrowIcon(), CheckIcon() (+24 more)

### Community 29 - "TodayBoard.tsx"
Cohesion: 0.15
Nodes (19): tehranDate(), setAnnouncementAction(), setOptionOutAction(), setOutAction(), setSpecialAction(), Entry, Group, IDEAS (+11 more)

### Community 30 - "PasswordForm.tsx"
Cohesion: 0.12
Nodes (21): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, setNameAction(), Eye() (+13 more)

### Community 31 - "session.ts"
Cohesion: 0.09
Nodes (40): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+32 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.10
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

### Community 36 - "TasksRoom.tsx"
Cohesion: 0.10
Nodes (28): Body(), ForYou(), mark(), dayOf(), WritingDesk(), useToast(), markNoteAction(), Kind (+20 more)

### Community 37 - "server-only"
Cohesion: 0.13
Nodes (29): asMedia(), MediaLike, ORIGIN, relativeUrl(), Sheet, DeskImage, toDeskImage(), CrateRecord (+21 more)

### Community 38 - "src/constants.ts"
Cohesion: 0.10
Nodes (33): flush(), getSource(), optedOut(), queue, sessionId(), track(), AnalyticsEvents, KEPT (+25 more)

### Community 39 - "Posts.ts"
Cohesion: 0.11
Nodes (18): formatSlug(), slugField(), readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock (+10 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (19): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+11 more)

### Community 43 - "route.tsx"
Cohesion: 0.15
Nodes (21): asset(), Card, cardFor(), drawable(), GET(), Words(), manifest(), MEAL_LABEL (+13 more)

### Community 44 - "home/data.ts"
Cohesion: 0.06
Nodes (61): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+53 more)

### Community 45 - "Voices.ts"
Cohesion: 0.14
Nodes (14): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, PUBLIC_STATUSES, VOICE_STATUS (+6 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.08
Nodes (44): faMoney(), faNum(), Sheet(), Toast, reorderCategoriesAction(), reorderItemsAction(), Desk, DeskCategory (+36 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.11
Nodes (29): formatDuration(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay(), day (+21 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.11
Nodes (16): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+8 more)

### Community 49 - "toFaDigits"
Cohesion: 0.11
Nodes (28): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), toFaDigits() (+20 more)

### Community 50 - "next"
Cohesion: 0.07
Nodes (47): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+39 more)

### Community 51 - "keys.ts"
Cohesion: 0.08
Nodes (46): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, setActiveAction() (+38 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Crate.tsx"
Cohesion: 0.22
Nodes (16): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+8 more)

### Community 55 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 56 - "HomeAsk.tsx"
Cohesion: 0.25
Nodes (11): HomeAsk(), ART, Tile(), Way, WaysTable(), isAskable(), instagramDm(), MAP_HOSTS (+3 more)

### Community 57 - "engine/server.ts"
Cohesion: 0.20
Nodes (18): DEFAULT_MODES, device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER() (+10 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "Notebook.tsx"
Cohesion: 0.18
Nodes (15): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), blankQ(), Builder(), dayOf() (+7 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "Hall.ts"
Cohesion: 0.12
Nodes (17): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+9 more)

### Community 63 - "keys.ts"
Cohesion: 0.15
Nodes (26): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+18 more)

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

### Community 68 - "games.ts"
Cohesion: 0.16
Nodes (14): claim(), Door(), go(), ERRORS, GuestPass, AVATARS, AvatarSlug, GAMES (+6 more)

### Community 69 - "pwa.ts"
Cohesion: 0.23
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.11
Nodes (20): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+12 more)

### Community 71 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 72 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (9): Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA, Shift (+1 more)

### Community 74 - "ref_vitest"
Cohesion: 0.15
Nodes (18): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+10 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "EngineRoom.tsx"
Cohesion: 0.13
Nodes (26): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+18 more)

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "formatPrice"
Cohesion: 0.21
Nodes (11): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "Users.ts"
Cohesion: 0.16
Nodes (13): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+5 more)

### Community 83 - "[locale]/games/page.tsx"
Cohesion: 0.22
Nodes (10): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+2 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (24): answersOf(), csvCell(), QuestionResult, ResponseRow, responsesToCsv(), StoredQuestion, toQuestionShapes(), rows (+16 more)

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
Cohesion: 0.22
Nodes (4): clear(), Guest, Hall, isReadyGame()

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 96 - "apps_web_src_payload_types"
Cohesion: 0.12
Nodes (31): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+23 more)

### Community 97 - "members/collections.ts"
Cohesion: 0.14
Nodes (11): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+3 more)

### Community 99 - "StaffNotes.ts"
Cohesion: 0.19
Nodes (10): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes (+2 more)

### Community 100 - "SeasonFeature.tsx"
Cohesion: 0.27
Nodes (12): Card(), SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two(), useDepth() (+4 more)

### Community 101 - "useHall.ts"
Cohesion: 0.23
Nodes (9): Invite, Closed, Invite, Line, Outgoing, Table, toList(), connect() (+1 more)

### Community 102 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 104 - "react"
Cohesion: 0.07
Nodes (33): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+25 more)

### Community 105 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 107 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 108 - "card/shape.ts"
Cohesion: 0.33
Nodes (8): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord()

### Community 109 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 110 - "proxy.ts"
Cohesion: 0.16
Nodes (19): CounterMode, sectionOfPath(), ensureEngine(), guestMode(), counterModeNow(), G, guestModeNow(), keysIn() (+11 more)

### Community 113 - "token/route.ts"
Cohesion: 0.40
Nodes (5): dynamic, GET(), PURPOSES, b64(), issueFormToken()

### Community 114 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 117 - "@playwright/test"
Cohesion: 0.10
Nodes (11): pages, OWNED, codes, tag, adminApi(), BASE, isOn(), KEEPER (+3 more)

### Community 119 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 123 - "voices/constants.ts"
Cohesion: 0.40
Nodes (4): MOOD_ORDER, MOOD_TAPE, VoiceStatus, Mood

### Community 125 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 126 - "menu/queries.ts"
Cohesion: 0.15
Nodes (9): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), FlavorMap, DietTag, MenuItemVM (+1 more)

### Community 138 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 140 - "gameToken.ts"
Cohesion: 0.24
Nodes (8): token(), until(), wait(), sign(), signGuestToken(), verifyGuestToken(), guestNameSchema, passClaimSchema

### Community 143 - "boot.ts"
Cohesion: 0.40
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 891 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **28 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `passes.ts`, `Gramophone.tsx`, `site.ts`, `security.ts`, `access.ts`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `PhoneCorner.tsx`, `TicketBooth.tsx`, `Tapes.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `ItemSheet.tsx`, `TodayBoard.tsx`, `PasswordForm.tsx`, `session.ts`, `MenuExperience.tsx`, `server-only`, `src/constants.ts`, `trayStore.ts`, `route.tsx`, `home/data.ts`, `MenuDesk.tsx`, `toFaDigits`, `keys.ts`, `Crate.tsx`, `SailNav.tsx`, `HomeAsk.tsx`, `engine/server.ts`, `Notebook.tsx`, `web/package.json`, `keys.ts`, `reports/page.tsx`, `RecordFlow.tsx`, `EngineRoom.tsx`, `next.config.ts`, `[locale]/games/page.tsx`, `(payload)/layout.tsx`, `SectionGate.tsx`, `serverErrors.ts`, `apps_web_src_payload_types`, `SeasonFeature.tsx`, `engine/page.tsx`, `react`, `proxy.ts`, `config.ts`?**
  _High betweenness centrality (0.213) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08831168831168831 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Gramophone.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `PhoneCorner.tsx`, `games.ts`, `TicketBooth.tsx`, `RichText.tsx`, `Tapes.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `ItemSheet.tsx`, `TodayBoard.tsx`, `PasswordForm.tsx`, `session.ts`, `MenuExperience.tsx`, `TasksRoom.tsx`, `src/constants.ts`, `trayStore.ts`, `home/data.ts`, `MenuDesk.tsx`, `Booth.tsx`, `toFaDigits`, `keys.ts`, `Crate.tsx`, `SailNav.tsx`, `HomeAsk.tsx`, `Notebook.tsx`, `web/package.json`, `keys.ts`, `games.ts`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `EngineRoom.tsx`, `Insights.tsx`, `formatPrice`, `(payload)/layout.tsx`, `SeasonFeature.tsx`, `useHall.ts`, `engine/page.tsx`, `SurveyResults.tsx`, `config.ts`, `menu/queries.ts`?**
  _High betweenness centrality (0.155) - this node is a cross-community bridge._
- **Should `security.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11250873515024458 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `passes.ts`, `security.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `TicketBooth.tsx`, `Tapes.tsx`, `boot.ts`, `WritingDesk.tsx`, `[locale]/page.tsx`, `TodayBoard.tsx`, `PasswordForm.tsx`, `session.ts`, `TasksRoom.tsx`, `server-only`, `route.tsx`, `home/data.ts`, `MenuDesk.tsx`, `toFaDigits`, `next`, `keys.ts`, `Crate.tsx`, `engine/server.ts`, `Notebook.tsx`, `keys.ts`, `SignboardRoom.tsx`, `formatPrice`, `apps_web_src_payload_types`, `engine/page.tsx`, `menu/queries.ts`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._