# Graph Report - Abi Cafe  (2026-10-16)

## Corpus Check
- 464 files · ~247,758 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 77 file(s) not represented in the graph (top: .css 65, (none) 7, .example 2)

## Summary
- 2806 nodes · 7869 edges · 142 communities (117 shown, 25 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `58fb9ced`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- session.ts
- Gramophone.tsx
- boot.ts
- security.ts
- payload.config.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SailNav.tsx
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
- MenuDesk.tsx
- PasswordForm.tsx
- counter/actions.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Voices.ts
- TasksRoom.tsx
- Crate.tsx
- toFaDigits
- Posts.ts
- seed.ts
- jalali.ts
- trayStore.ts
- route.tsx
- home/data.ts
- passes.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- SurveyRunner.tsx
- next
- StaffNotes.ts
- contracts/package.json
- compilerOptions
- EngineRoom.tsx
- soundsLike.ts
- [locale]/games/page.tsx
- engine/server.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- Users.ts
- web/package.json
- Hall.ts
- keys.ts
- Notebook.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- reports/page.tsx
- gameToken.ts
- find.ts
- PhoneDesk.tsx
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
- MenuHero.tsx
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
- SurveyResults.tsx
- site.ts
- Dooz
- season.spec.ts
- voice.spec.ts
- sfx.ts
- SeasonLayer.tsx
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- cleanFa
- qr.ts
- PricesRoom.tsx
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
- `پل آلمان: یک آدرس برای همه` --references--> `at()`  [INFERRED]
  docs/demo-server-fa.md → apps/web/src/modules/counter/rooms/games/TicketBooth.tsx
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md

## Import Cycles
- None detected.

## Communities (142 total, 25 thin omitted)

### Community 0 - "session.ts"
Cohesion: 0.18
Nodes (20): asMedia(), MediaLike, ORIGIN, relativeUrl(), Sheet, DeskImage, getDesk(), toDeskImage() (+12 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "boot.ts"
Cohesion: 0.26
Nodes (13): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, ensureEngine(), loadEngine() (+5 more)

### Community 3 - "security.ts"
Cohesion: 0.10
Nodes (47): dynamic, MISSES, POST(), dynamic, POST(), DELETE(), dynamic, GET() (+39 more)

### Community 4 - "payload.config.ts"
Cohesion: 0.17
Nodes (16): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+8 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (36): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar (+28 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.13
Nodes (43): getPayloadClient, saveWindowAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction(), first() (+35 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (28): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), ArticleBar(), BackIcon() (+20 more)

### Community 8 - "SailNav.tsx"
Cohesion: 0.06
Nodes (36): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+28 more)

### Community 9 - "apps_web_src_payload_types"
Cohesion: 0.15
Nodes (18): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+10 more)

### Community 10 - "dependencies"
Cohesion: 0.06
Nodes (34): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+26 more)

### Community 11 - "passes.ts"
Cohesion: 0.08
Nodes (42): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+34 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 13 - "src/constants.ts"
Cohesion: 0.13
Nodes (23): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+15 more)

### Community 14 - "PhoneCorner.tsx"
Cohesion: 0.07
Nodes (54): formatDayMonth(), Browse(), Finding, RowFace(), START, CORD_DOWN, CORD_FROM, CORD_TO (+46 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.09
Nodes (23): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+15 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (35): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+27 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.08
Nodes (33): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, MyCard() (+25 more)

### Community 20 - "persian.ts"
Cohesion: 0.21
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), weekday, Picker()

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.08
Nodes (30): generateMetadata(), HomePage(), revalidate, Pick, Shelf, Window, glide(), HOLDS (+22 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.15
Nodes (30): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+22 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (16): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+8 more)

### Community 25 - "PricesRoom"
Cohesion: 0.21
Nodes (15): toLatinDigits(), isMissing(), parseThousands(), Prices, roundTo(), showThousands(), Field(), move() (+7 more)

### Community 26 - "track"
Cohesion: 0.23
Nodes (11): metadata, NotFound(), flush(), getSource(), optedOut(), queue, sessionId(), track() (+3 more)

### Community 27 - "SeasonFeature.tsx"
Cohesion: 0.28
Nodes (11): Card(), SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two(), useDepth() (+3 more)

### Community 28 - "FeedbackBox.tsx"
Cohesion: 0.26
Nodes (11): FeedbackBox(), Panel(), TAB, Way, HomeAsk(), isAskable(), instagramDm(), MAP_HOSTS (+3 more)

### Community 29 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (52): ExitIcon(), Leave(), LogoutKey(), faMoney(), faNum(), Sheet(), Toast, useDialog() (+44 more)

### Community 30 - "PasswordForm.tsx"
Cohesion: 0.15
Nodes (17): dynamic, LoginPage(), metadata, safeNext(), Eye(), JsFlag(), LockIcon(), NewLockIcon() (+9 more)

### Community 31 - "counter/actions.ts"
Cohesion: 0.16
Nodes (27): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+19 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.14
Nodes (29): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+21 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off) (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "Voices.ts"
Cohesion: 0.10
Nodes (22): href(), bumpLive(), markChanged(), JOURNAL_LISTS, revalidateSite(), warmPage(), SLEEVE_TONES, Tracks (+14 more)

### Community 36 - "TasksRoom.tsx"
Cohesion: 0.09
Nodes (35): Body(), ForYou(), mark(), NameEditor(), PenIcon(), useToast(), createNoteAction(), fresh() (+27 more)

### Community 37 - "Crate.tsx"
Cohesion: 0.16
Nodes (20): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+12 more)

### Community 38 - "toFaDigits"
Cohesion: 0.10
Nodes (33): metadata, RecordPage(), formatDuration(), toFaDigits(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType() (+25 more)

### Community 39 - "Posts.ts"
Cohesion: 0.11
Nodes (18): formatSlug(), slugField(), readingMinutes(), slugify(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock (+10 more)

### Community 40 - "seed.ts"
Cohesion: 0.13
Nodes (21): OFF_MENU, ctx(), main(), brand(), ctx(), dirname, Doc, ensureBucket() (+13 more)

### Community 41 - "jalali.ts"
Cohesion: 0.38
Nodes (12): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+4 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.14
Nodes (19): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+11 more)

### Community 43 - "route.tsx"
Cohesion: 0.13
Nodes (21): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+13 more)

### Community 44 - "home/data.ts"
Cohesion: 0.18
Nodes (25): daysBetween(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), toJalali(), getShelf(), idOf(), SeasonSheet (+17 more)

### Community 45 - "passes.ts"
Cohesion: 0.16
Nodes (19): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+11 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.10
Nodes (24): Desk, DeskCategory, DeskItem, GAPS, ING, INK_HEX, Need, NEEDS (+16 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.12
Nodes (21): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay(), day, Detail() (+13 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.16
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+4 more)

### Community 49 - "SurveyRunner.tsx"
Cohesion: 0.11
Nodes (27): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), FirstAsk() (+19 more)

### Community 50 - "next"
Cohesion: 0.07
Nodes (49): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+41 more)

### Community 51 - "StaffNotes.ts"
Cohesion: 0.19
Nodes (10): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes (+2 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "EngineRoom.tsx"
Cohesion: 0.21
Nodes (14): setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf(), Lever() (+6 more)

### Community 55 - "soundsLike.ts"
Cohesion: 0.22
Nodes (11): FA, faWord(), haystack, latinWord(), skeletons(), almond, capp, chai (+3 more)

### Community 56 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 57 - "engine/server.ts"
Cohesion: 0.23
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "Users.ts"
Cohesion: 0.16
Nodes (13): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+5 more)

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 62 - "Hall.ts"
Cohesion: 0.18
Nodes (13): DoozState, PlayerT, Seat, canPlay(), LINES, Mark, winningLine(), GuestT (+5 more)

### Community 63 - "keys.ts"
Cohesion: 0.10
Nodes (38): dynamic, KeysPage(), metadata, setActiveAction(), setKeysAction(), Face(), KeyBoard(), label() (+30 more)

### Community 64 - "Notebook.tsx"
Cohesion: 0.29
Nodes (8): blankQ(), Builder(), dayOf(), Notebook(), setStatus(), pct(), STATUS, TYPES

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.16
Nodes (13): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+5 more)

### Community 67 - "reports/page.tsx"
Cohesion: 0.18
Nodes (13): dynamic, metadata, ReportsRoom(), Logbook, dayLabel(), DEVICE, fa(), faD() (+5 more)

### Community 68 - "gameToken.ts"
Cohesion: 0.26
Nodes (7): token(), until(), wait(), GuestClaims, sign(), signGuestToken(), verifyGuestToken()

### Community 69 - "find.ts"
Cohesion: 0.28
Nodes (9): matchScore(), VoiceStatus, Findable, findVoices(), hayOf(), hays, onShelf(), shelfCounts() (+1 more)

### Community 70 - "PhoneDesk.tsx"
Cohesion: 0.24
Nodes (7): Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW

### Community 71 - "کار تیمی (Team workflow guide)"
Cohesion: 0.22
Nodes (8): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), کار تیمی (Team workflow guide), graphify setup (uv tool install graphifyy, graphify hook install merge driver), Shared hot-spot files (coordinate before editing), allowedDevOrigins for phone testing on LAN

### Community 72 - "pwa.ts"
Cohesion: 0.21
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "ref_vitest"
Cohesion: 0.15
Nodes (17): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+9 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "members/collections.ts"
Cohesion: 0.20
Nodes (9): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, PHOTO_MIME_TYPES (+1 more)

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.15
Nodes (8): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "route.tsx"
Cohesion: 0.11
Nodes (29): robots(), AboutPage(), generateMetadata(), revalidate, JournalPage(), metadata, revalidate, generateMetadata() (+21 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "MenuHero.tsx"
Cohesion: 0.24
Nodes (6): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote(), react-dom

### Community 83 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (21): deviceOf(), dynamic, POST(), ANALYTICS_EVENTS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput (+13 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.14
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 91 - "Hall"
Cohesion: 0.24
Nodes (4): clear(), Guest, Hall, isReadyGame()

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 96 - "site.ts"
Cohesion: 0.15
Nodes (18): GET(), revalidate, GET(), revalidate, everything(), globalChange(), lastChange(), newest() (+10 more)

### Community 97 - "Dooz"
Cohesion: 0.29
Nodes (3): Dooz, DoozPlayer, isFull()

### Community 98 - "season.spec.ts"
Cohesion: 0.27
Nodes (9): addMonths(), monthsRange(), MONTH_THEMES, lastYear, MORE, now, OFF, setSeason() (+1 more)

### Community 99 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 100 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 101 - "SeasonLayer.tsx"
Cohesion: 0.32
Nodes (4): SeasonLayer(), SeasonMini(), SeasonPiece, SEASON_LAYERS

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

### Community 107 - "PricesRoom.tsx"
Cohesion: 0.14
Nodes (18): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, Bulk, dayOf() (+10 more)

### Community 108 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 109 - "LiveRefresh.tsx"
Cohesion: 0.50
Nodes (4): firstAnswer, heard(), LIVE_EVENT, LiveRefresh()

### Community 110 - "proxy.ts"
Cohesion: 0.24
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 113 - "Shell.tsx"
Cohesion: 0.09
Nodes (42): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+34 more)

### Community 114 - "counter/layout.tsx"
Cohesion: 0.10
Nodes (28): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+20 more)

### Community 117 - "@playwright/test"
Cohesion: 0.09
Nodes (12): [path = '/', name = 'page'], pages, OWNED, codes, tag, adminApi(), BASE, isOn() (+4 more)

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
Nodes (12): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), FlavorMap, DietTag, Ingredient (+4 more)

### Community 143 - "engine/sections.ts"
Cohesion: 0.14
Nodes (20): manifest(), lockAction(), SwitchResult, COUNTER_MODES, CounterMode, GUEST_MODES, GuestMode, MODE_LABEL (+12 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 888 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **25 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `serverErrors.ts`, `session.ts`, `Gramophone.tsx`, `security.ts`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `apps_web_src_payload_types`, `TicketBooth.tsx`, `PhoneCorner.tsx`, `engine/sections.ts`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `track`, `SeasonFeature.tsx`, `FeedbackBox.tsx`, `PasswordForm.tsx`, `counter/actions.ts`, `MenuExperience.tsx`, `Voices.ts`, `TasksRoom.tsx`, `Crate.tsx`, `toFaDigits`, `trayStore.ts`, `route.tsx`, `passes.ts`, `MenuDesk.tsx`, `SurveyRunner.tsx`, `EngineRoom.tsx`, `[locale]/games/page.tsx`, `engine/server.ts`, `web/package.json`, `keys.ts`, `Notebook.tsx`, `reports/page.tsx`, `SignboardRoom.tsx`, `route.tsx`, `next.config.ts`, `MenuHero.tsx`, `(payload)/layout.tsx`, `SectionGate.tsx`, `site.ts`, `engine/page.tsx`, `LiveRefresh.tsx`, `proxy.ts`, `Shell.tsx`, `counter/layout.tsx`?**
  _High betweenness centrality (0.284) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08583959899749373 - nodes in this community are weakly interconnected._
- **Why does `react` connect `trayStore.ts` to `session.ts`, `Gramophone.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `passes.ts`, `TicketBooth.tsx`, `PhoneCorner.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `track`, `SeasonFeature.tsx`, `FeedbackBox.tsx`, `MenuDesk.tsx`, `PasswordForm.tsx`, `counter/actions.ts`, `MenuExperience.tsx`, `TasksRoom.tsx`, `Crate.tsx`, `toFaDigits`, `route.tsx`, `MenuDesk.tsx`, `Booth.tsx`, `SurveyRunner.tsx`, `EngineRoom.tsx`, `web/package.json`, `keys.ts`, `Notebook.tsx`, `PhoneDesk.tsx`, `SignboardRoom.tsx`, `Insights.tsx`, `MenuHero.tsx`, `(payload)/layout.tsx`, `SurveyResults.tsx`, `SeasonLayer.tsx`, `engine/page.tsx`, `PricesRoom.tsx`, `LiveRefresh.tsx`, `Shell.tsx`, `counter/layout.tsx`, `menu/queries.ts`?**
  _High betweenness centrality (0.153) - this node is a cross-community bridge._
- **Should `security.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09624537281861449 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `session.ts`, `boot.ts`, `security.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `apps_web_src_payload_types`, `TicketBooth.tsx`, `src/constants.ts`, `PhoneCorner.tsx`, `WritingDesk.tsx`, `[locale]/page.tsx`, `PasswordForm.tsx`, `counter/actions.ts`, `TasksRoom.tsx`, `Crate.tsx`, `route.tsx`, `home/data.ts`, `passes.ts`, `SurveyRunner.tsx`, `next`, `engine/server.ts`, `keys.ts`, `SignboardRoom.tsx`, `route.tsx`, `contracts/src/index.ts`, `site.ts`, `engine/page.tsx`, `PricesRoom.tsx`, `Shell.tsx`, `counter/layout.tsx`, `menu/queries.ts`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._