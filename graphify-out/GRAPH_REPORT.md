# Graph Report - Abi Cafe  (2026-10-16)

## Corpus Check
- 465 files · ~248,182 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 77 file(s) not represented in the graph (top: .css 65, (none) 7, .example 2)

## Summary
- 2806 nodes · 7868 edges · 142 communities (115 shown, 27 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0528b238`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- session.ts
- Gramophone.tsx
- loadEngine
- security.ts
- payload.config.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SiteFooter.tsx
- apps_web_src_payload_types
- dependencies
- passes.ts
- TicketBooth.tsx
- src/constants.ts
- PhoneCorner.tsx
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
- PricesRoom
- track
- SeasonFeature.tsx
- FeedbackBox.tsx
- faNum
- PasswordForm.tsx
- route.tsx
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Voices.ts
- TasksRoom.tsx
- Crate.tsx
- VoiceRecorder.tsx
- Posts.ts
- seed.ts
- menu/actions.ts
- trayStore.ts
- route.tsx
- home/data.ts
- passes.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- SurveyRunner.tsx
- next
- holds
- contracts/package.json
- compilerOptions
- EngineRoom.tsx
- soundsLike.ts
- [locale]/games/page.tsx
- engine/server.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- revalidate.ts
- web/package.json
- Hall.ts
- keys.ts
- SailNav.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- reports/page.tsx
- gameToken.ts
- config.ts
- RecordFlow.tsx
- کار تیمی (Team workflow guide)
- pwa.ts
- SignboardRoom.tsx
- ref_vitest
- update.sh
- members/collections.ts
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- route.tsx
- next.config.ts
- ref_vitest
- Morning daily job (archive board, expire sold-out, roll up stats)
- طرح پروفایل مهمان‌ها («کارت آبی»)
- contracts/src/index.ts
- (payload)/layout.tsx
- setup-password.sh
- tokens/package.json
- اتاق‌ها (staff rooms, one per door)
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- devDependencies
- site.ts
- Dooz
- notes.ts
- voice.spec.ts
- off-menu-to-menu.ts
- shot.mjs
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- cleanFa
- qr.ts
- prices/data.ts
- tokens/src/index.ts
- LiveRefresh.tsx
- proxy.ts
- @payloadcms/db-postgres
- migrations/index.ts
- Shell.tsx
- counter/layout.tsx
- install.sh
- @playwright/test
- سرور آنلاین سایت (در حال ساخت)
- dependencies
- devDependencies
- scripts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- menu/queries.ts
- serverErrors.ts
- install-git-hooks.sh
- AGENTS.md
- cdn-mode.sh
- engine-setup.sh
- engine/sections.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 156 edges
2. `next` - 125 edges
3. `react` - 94 edges
4. `toFaDigits()` - 91 edges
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
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md

## Import Cycles
- None detected.

## Communities (142 total, 27 thin omitted)

### Community 0 - "session.ts"
Cohesion: 0.14
Nodes (22): dynamic, metadata, MusicRoom(), dynamic, metadata, TodayRoom(), asMedia(), MediaLike (+14 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "loadEngine"
Cohesion: 0.43
Nodes (7): storedModes(), cleanModes(), ensureEngine(), loadEngine(), readStoredModes(), writeMode(), snapshot

### Community 3 - "security.ts"
Cohesion: 0.10
Nodes (45): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), DELETE() (+37 more)

### Community 4 - "payload.config.ts"
Cohesion: 0.15
Nodes (17): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+9 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (37): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+29 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.13
Nodes (45): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, getStoryBody() (+37 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (29): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar() (+21 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.18
Nodes (15): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+7 more)

### Community 9 - "apps_web_src_payload_types"
Cohesion: 0.16
Nodes (22): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+14 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "passes.ts"
Cohesion: 0.07
Nodes (43): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+35 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): SECURE_COOKIES, issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf() (+24 more)

### Community 13 - "src/constants.ts"
Cohesion: 0.11
Nodes (29): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), Bar(), fa(), MOOD_FA (+21 more)

### Community 14 - "PhoneCorner.tsx"
Cohesion: 0.08
Nodes (53): formatDayMonth(), formatDuration(), Browse(), Finding, RowFace(), START, CORD_DOWN, CORD_FROM (+45 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.12
Nodes (17): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+9 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.08
Nodes (26): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+18 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (29): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+21 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.08
Nodes (32): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+24 more)

### Community 20 - "persian.ts"
Cohesion: 0.15
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, clamp(), Filter, FlavorMap() (+2 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.11
Nodes (22): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, HarborHero(), HERO_ART, HomeFlow(), Slotted (+14 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.18
Nodes (25): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+17 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (16): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+8 more)

### Community 25 - "PricesRoom"
Cohesion: 0.14
Nodes (26): isMissing(), parseThousands(), Prices, roundTo(), showThousands(), Bulk, dayOf(), Extras (+18 more)

### Community 26 - "track"
Cohesion: 0.19
Nodes (13): metadata, NotFound(), flush(), getSource(), optedOut(), queue, sessionId(), track() (+5 more)

### Community 27 - "SeasonFeature.tsx"
Cohesion: 0.31
Nodes (12): toFaDigits(), Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), seasonRowClass, SeasonTile(), two() (+4 more)

### Community 28 - "FeedbackBox.tsx"
Cohesion: 0.25
Nodes (11): FeedbackBox(), Panel(), TAB, Way, HomeAsk(), isAskable(), instagramDm(), MAP_HOSTS (+3 more)

### Community 29 - "faNum"
Cohesion: 0.10
Nodes (31): faNum(), Sheet(), CategoriesSheet(), CategoryEditor(), setSurveyStatusAction(), blankQ(), Builder(), dayOf() (+23 more)

### Community 30 - "PasswordForm.tsx"
Cohesion: 0.14
Nodes (18): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, Eye(), JsFlag() (+10 more)

### Community 31 - "route.tsx"
Cohesion: 0.15
Nodes (23): asset(), Card, cardFor(), drawable(), GET(), Words(), generateMetadata(), MEAL_LABEL (+15 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.12
Nodes (27): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+19 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off) (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "Voices.ts"
Cohesion: 0.15
Nodes (13): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+5 more)

### Community 36 - "TasksRoom.tsx"
Cohesion: 0.09
Nodes (35): Body(), ForYou(), mark(), ExitIcon(), Leave(), LogoutKey(), NameEditor(), PenIcon() (+27 more)

### Community 37 - "Crate.tsx"
Cohesion: 0.20
Nodes (13): reorderRecordsAction(), AddSheet(), Crate(), move(), RecordSheet(), toneOf(), TONES, Turntable() (+5 more)

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.20
Nodes (17): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+9 more)

### Community 39 - "Posts.ts"
Cohesion: 0.18
Nodes (11): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+3 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "menu/actions.ts"
Cohesion: 0.11
Nodes (22): CategoryDraft, CategoryDraftInput, deleteShelfAction(), ItemDraft, ItemDraftInput, money, reorderCategoriesAction(), reorderItemsAction() (+14 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.14
Nodes (20): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+12 more)

### Community 43 - "route.tsx"
Cohesion: 0.17
Nodes (13): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+5 more)

### Community 44 - "home/data.ts"
Cohesion: 0.06
Nodes (63): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+55 more)

### Community 45 - "passes.ts"
Cohesion: 0.15
Nodes (20): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+12 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.08
Nodes (36): faMoney(), Desk, DeskCategory, DeskItem, GAPS, ING, INK_HEX, ItemPanel() (+28 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.11
Nodes (28): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay(), day, Detail() (+20 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.16
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+4 more)

### Community 49 - "SurveyRunner.tsx"
Cohesion: 0.11
Nodes (25): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), FirstAsk() (+17 more)

### Community 50 - "next"
Cohesion: 0.08
Nodes (40): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+32 more)

### Community 51 - "holds"
Cohesion: 0.15
Nodes (17): isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+9 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

### Community 55 - "soundsLike.ts"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 56 - "[locale]/games/page.tsx"
Cohesion: 0.27
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 57 - "engine/server.ts"
Cohesion: 0.23
Nodes (17): currentSessionId(), device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER() (+9 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "revalidate.ts"
Cohesion: 0.11
Nodes (17): href(), formatSlug(), slugField(), JOURNAL_LISTS, revalidateSite(), warmPage(), MenuCategories, MenuChoices (+9 more)

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 62 - "Hall.ts"
Cohesion: 0.17
Nodes (14): DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark, Guest (+6 more)

### Community 63 - "keys.ts"
Cohesion: 0.09
Nodes (53): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction() (+45 more)

### Community 64 - "SailNav.tsx"
Cohesion: 0.17
Nodes (12): useSitePath(), AnalyticsTracker(), setSource(), HeaderShell(), NAV, NavKey, Move, MOVES (+4 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.16
Nodes (13): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+5 more)

### Community 67 - "reports/page.tsx"
Cohesion: 0.16
Nodes (16): dynamic, metadata, ReportsRoom(), Drizzle, getLogbook(), Logbook, Row, dayLabel() (+8 more)

### Community 68 - "gameToken.ts"
Cohesion: 0.26
Nodes (7): token(), until(), wait(), GuestClaims, sign(), signGuestToken(), verifyGuestToken()

### Community 69 - "config.ts"
Cohesion: 0.23
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (29): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+21 more)

### Community 71 - "کار تیمی (Team workflow guide)"
Cohesion: 0.22
Nodes (8): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), کار تیمی (Team workflow guide), graphify setup (uv tool install graphifyy, graphify hook install merge driver), Shared hot-spot files (coordinate before editing), allowedDevOrigins for phone testing on LAN

### Community 72 - "pwa.ts"
Cohesion: 0.23
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "ref_vitest"
Cohesion: 0.15
Nodes (18): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+10 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "members/collections.ts"
Cohesion: 0.12
Nodes (14): Item, MEALS, GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos (+6 more)

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "route.tsx"
Cohesion: 0.16
Nodes (18): robots(), AboutPage(), revalidate, JournalPage(), metadata, revalidate, metadata, revalidate (+10 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "ref_vitest"
Cohesion: 0.24
Nodes (7): normalizeFa(), toLatinDigits(), slugify(), fakeReq(), revalidateSite, runAfterChange(), vite-tsconfig-paths

### Community 83 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (19): deviceOf(), dynamic, POST(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, guestNameSchema (+11 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.14
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 96 - "site.ts"
Cohesion: 0.21
Nodes (11): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+3 more)

### Community 97 - "Dooz"
Cohesion: 0.29
Nodes (3): Dooz, DoozPlayer, winningLine()

### Community 98 - "notes.ts"
Cohesion: 0.40
Nodes (8): tehranDate(), dayFor(), getTasksBoard(), idOf(), namesOf(), NoteKind, notesForMe(), toVM()

### Community 99 - "voice.spec.ts"
Cohesion: 0.40
Nodes (4): call(), created, photoFile, speak()

### Community 100 - "off-menu-to-menu.ts"
Cohesion: 0.60
Nodes (3): OFF_MENU, ctx(), main()

### Community 102 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 104 - "cleanFa"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 107 - "prices/data.ts"
Cohesion: 0.29
Nodes (6): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant

### Community 108 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 109 - "LiveRefresh.tsx"
Cohesion: 0.50
Nodes (4): firstAnswer, heard(), LIVE_EVENT, LiveRefresh()

### Community 110 - "proxy.ts"
Cohesion: 0.21
Nodes (12): sectionOfPath(), guestMode(), guestModeNow(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders() (+4 more)

### Community 113 - "Shell.tsx"
Cohesion: 0.08
Nodes (43): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+35 more)

### Community 114 - "counter/layout.tsx"
Cohesion: 0.11
Nodes (26): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+18 more)

### Community 117 - "@playwright/test"
Cohesion: 0.09
Nodes (12): pages, OWNED, codes, phone(), tag, adminApi(), BASE, isOn() (+4 more)

### Community 119 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 122 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 123 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 124 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 125 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 126 - "menu/queries.ts"
Cohesion: 0.16
Nodes (16): ChoiceGroupVM, SeasonPick, Menu, useFreshMenu(), DietTag, Ingredient, Ink, Meal (+8 more)

### Community 143 - "engine/sections.ts"
Cohesion: 0.18
Nodes (18): manifest(), bootEngine(), forcedOff(), withCeiling(), CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode (+10 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 889 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **27 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Shell.tsx` to `session.ts`, `serverErrors.ts`, `Gramophone.tsx`, `security.ts`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `apps_web_src_payload_types`, `TicketBooth.tsx`, `PhoneCorner.tsx`, `engine/sections.ts`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `track`, `SeasonFeature.tsx`, `FeedbackBox.tsx`, `faNum`, `PasswordForm.tsx`, `route.tsx`, `MenuExperience.tsx`, `TasksRoom.tsx`, `Crate.tsx`, `VoiceRecorder.tsx`, `menu/actions.ts`, `trayStore.ts`, `home/data.ts`, `passes.ts`, `MenuDesk.tsx`, `SurveyRunner.tsx`, `next`, `EngineRoom.tsx`, `[locale]/games/page.tsx`, `engine/server.ts`, `revalidate.ts`, `web/package.json`, `keys.ts`, `SailNav.tsx`, `reports/page.tsx`, `config.ts`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `route.tsx`, `next.config.ts`, `(payload)/layout.tsx`, `SectionGate.tsx`, `engine/page.tsx`, `LiveRefresh.tsx`, `proxy.ts`, `counter/layout.tsx`?**
  _High betweenness centrality (0.265) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `session.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1380952380952381 - nodes in this community are weakly interconnected._
- **Why does `react` connect `trayStore.ts` to `session.ts`, `Gramophone.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `passes.ts`, `TicketBooth.tsx`, `src/constants.ts`, `PhoneCorner.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `persian.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom`, `track`, `SeasonFeature.tsx`, `FeedbackBox.tsx`, `faNum`, `PasswordForm.tsx`, `MenuExperience.tsx`, `TasksRoom.tsx`, `Crate.tsx`, `VoiceRecorder.tsx`, `menu/actions.ts`, `route.tsx`, `home/data.ts`, `MenuDesk.tsx`, `Booth.tsx`, `SurveyRunner.tsx`, `EngineRoom.tsx`, `web/package.json`, `keys.ts`, `SailNav.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Insights.tsx`, `(payload)/layout.tsx`, `site.ts`, `engine/page.tsx`, `LiveRefresh.tsx`, `Shell.tsx`, `counter/layout.tsx`, `menu/queries.ts`?**
  _High betweenness centrality (0.140) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08583959899749373 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `session.ts`, `loadEngine`, `security.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `apps_web_src_payload_types`, `TicketBooth.tsx`, `src/constants.ts`, `PhoneCorner.tsx`, `PageLoading.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `faNum`, `route.tsx`, `TasksRoom.tsx`, `Crate.tsx`, `menu/actions.ts`, `route.tsx`, `home/data.ts`, `passes.ts`, `SurveyRunner.tsx`, `next`, `engine/server.ts`, `keys.ts`, `reports/page.tsx`, `SignboardRoom.tsx`, `contracts/src/index.ts`, `site.ts`, `notes.ts`, `engine/page.tsx`, `prices/data.ts`, `Shell.tsx`, `menu/queries.ts`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._