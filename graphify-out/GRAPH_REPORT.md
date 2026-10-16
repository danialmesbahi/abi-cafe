# Graph Report - Abi Cafe  (2026-10-16)

## Corpus Check
- 464 files · ~247,691 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 77 file(s) not represented in the graph (top: .css 65, (none) 7, .example 2)

## Summary
- 2805 nodes · 7859 edges · 150 communities (120 shown, 30 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3356071e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- notes.ts
- Gramophone.tsx
- boot.ts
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
- payload
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- persian.ts
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- matchScore
- route.tsx
- SeasonFeature.tsx
- config.ts
- MenuDesk.tsx
- PasswordForm.tsx
- counter/actions.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Voices.ts
- TasksRoom.tsx
- Crate.tsx
- VoiceRecorder.tsx
- Posts.ts
- seed.ts
- KeyBoard.tsx
- trayStore.ts
- route.tsx
- toFaDigits
- passes.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- SurveyRunner.tsx
- next
- Browse.tsx
- contracts/package.json
- compilerOptions
- EngineRoom.tsx
- devDependencies
- [locale]/games/page.tsx
- engine/server.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- keys.ts
- web/package.json
- Hall.ts
- session.ts
- Notebook.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- reports/page.tsx
- Hall.ts
- SailNav.tsx
- RecordFlow.tsx
- Architecture doc
- pwa.ts
- SignboardRoom.tsx
- ref_vitest
- update.sh
- server-only
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- route.tsx
- next.config.ts
- qrcode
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
- player.ts
- site.ts
- Dooz
- tokens/src/index.ts
- track
- counter/page.tsx
- RichText.tsx
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- cleanFa
- qr.ts
- PricesRoom.tsx
- voices/constants.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- proxy.ts
- @payloadcms/db-postgres
- migrations/index.ts
- getStaff
- counter/layout.tsx
- install.sh
- @playwright/test
- سرور آنلاین سایت (در حال ساخت)
- dependencies
- devDependencies
- scripts
- MenuHero.tsx
- LiveRefresh.tsx
- surveys/queries.ts
- serverErrors.ts
- install-git-hooks.sh
- AGENTS.md
- Never invent café facts (prices, address, hours)
- cdn-mode.sh
- engine-setup.sh
- shot.mjs
- SurveyResults.tsx
- FeedbackBox.tsx
- dotenv
- kit.tsx
- state.ts
- flow.test.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 155 edges
2. `next` - 126 edges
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
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md

## Import Cycles
- None detected.

## Communities (150 total, 30 thin omitted)

### Community 0 - "notes.ts"
Cohesion: 0.13
Nodes (21): dynamic, metadata, TodayRoom(), tehranDate(), tehranDayLine(), Board, BoardCategory, BoardItem (+13 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.12
Nodes (29): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+21 more)

### Community 2 - "boot.ts"
Cohesion: 0.26
Nodes (13): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, ensureEngine(), loadEngine() (+5 more)

### Community 3 - "security.ts"
Cohesion: 0.09
Nodes (53): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), dynamic (+45 more)

### Community 4 - "payload.config.ts"
Cohesion: 0.07
Nodes (41): Item, MEALS, AnalyticsEvents, closed, EngineLog, EngineRoom, GamePasses, allow() (+33 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (37): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+29 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.12
Nodes (47): generateStaticParams(), getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story (+39 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.16
Nodes (19): ArticlePage(), authorLd(), generateMetadata(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar(), BackIcon() (+11 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.18
Nodes (16): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+8 more)

### Community 9 - "apps_web_src_payload_types"
Cohesion: 0.19
Nodes (20): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, JournalPage() (+12 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "passes.ts"
Cohesion: 0.08
Nodes (42): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+34 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 13 - "src/constants.ts"
Cohesion: 0.14
Nodes (22): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), PublicQuestion, aggregateSurvey(), answersOf() (+14 more)

### Community 14 - "PhoneCorner.tsx"
Cohesion: 0.11
Nodes (31): formatDayMonth(), formatDuration(), CORD_DOWN, CORD_FROM, CORD_TO, CORD_UP, HANDSET, HANDSET_MID (+23 more)

### Community 15 - "payload"
Cohesion: 0.10
Nodes (21): href(), formatSlug(), slugField(), JOURNAL_LISTS, revalidateSite(), warmPage(), Authors, group (+13 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.10
Nodes (23): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+15 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (30): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+22 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.08
Nodes (32): dynamic, metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace() (+24 more)

### Community 20 - "persian.ts"
Cohesion: 0.15
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, clamp(), Filter, FlavorMap() (+2 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (18): generateMetadata(), HomePage(), revalidate, HarborHero(), HERO_ART, HomeFlow(), Slotted, SpotlightWall() (+10 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.14
Nodes (28): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+20 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.13
Nodes (16): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+8 more)

### Community 25 - "matchScore"
Cohesion: 0.16
Nodes (17): normalizeFa(), searchKey(), toLatinDigits(), slugify(), FA, faWord(), haystack, latinWord() (+9 more)

### Community 26 - "route.tsx"
Cohesion: 0.20
Nodes (15): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+7 more)

### Community 27 - "SeasonFeature.tsx"
Cohesion: 0.25
Nodes (16): toFaDigits(), beans(), ItemRow(), Card(), houseCardClass, SeasonDress(), SeasonFeature(), SeasonLeft() (+8 more)

### Community 28 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 29 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (48): faMoney(), faNum(), Sheet(), deleteShelfAction(), reorderCategoriesAction(), reorderItemsAction(), saveShelfAction(), DeskShelf (+40 more)

### Community 30 - "PasswordForm.tsx"
Cohesion: 0.16
Nodes (16): LoginResult, PasswordResult, Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon(), NewLockIcon() (+8 more)

### Community 31 - "counter/actions.ts"
Cohesion: 0.16
Nodes (28): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+20 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.14
Nodes (28): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+20 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (12): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+4 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "Voices.ts"
Cohesion: 0.22
Nodes (8): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), syncPhoto(), Voices, AUDIO_MIME_TYPES

### Community 36 - "TasksRoom.tsx"
Cohesion: 0.12
Nodes (25): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+17 more)

### Community 37 - "Crate.tsx"
Cohesion: 0.17
Nodes (16): Sheet, DeskImage, reorderRecordsAction(), AddSheet(), Crate(), move(), RecordSheet(), toneOf() (+8 more)

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.20
Nodes (17): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+9 more)

### Community 39 - "Posts.ts"
Cohesion: 0.16
Nodes (12): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+4 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "KeyBoard.tsx"
Cohesion: 0.31
Nodes (13): Face(), KeyBoard(), label(), NewPersonSheet(), ordered(), PersonSheet(), roleOf(), Swatches() (+5 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.15
Nodes (20): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+12 more)

### Community 43 - "route.tsx"
Cohesion: 0.14
Nodes (13): cafeJsonLd(), DAY_MAP, SITE_ID, SITE_URL, itemsInText(), mentions(), Named, storiesForItems() (+5 more)

### Community 44 - "toFaDigits"
Cohesion: 0.07
Nodes (59): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+51 more)

### Community 45 - "passes.ts"
Cohesion: 0.14
Nodes (19): token(), dynamic, GET(), SECURE_COOKIES, avatarOf(), Claim, claimPass(), currentPass() (+11 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.09
Nodes (25): GAPS, ING, INK_HEX, Need, NEEDS, Section, SECTIONS, ChoiceGroupVM (+17 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.11
Nodes (29): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay(), day, Detail() (+21 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.11
Nodes (16): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+8 more)

### Community 49 - "SurveyRunner.tsx"
Cohesion: 0.15
Nodes (20): FeedbackBox(), Panel(), FirstAsk(), HomeAsk(), NapkinBox(), Answers, Final(), Question() (+12 more)

### Community 50 - "next"
Cohesion: 0.08
Nodes (39): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+31 more)

### Community 51 - "Browse.tsx"
Cohesion: 0.18
Nodes (17): Browse(), Finding, RowFace(), START, nameOf(), anyHeard(), CALM, inSection() (+9 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "EngineRoom.tsx"
Cohesion: 0.11
Nodes (29): manifest(), lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT (+21 more)

### Community 55 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 56 - "[locale]/games/page.tsx"
Cohesion: 0.27
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 57 - "engine/server.ts"
Cohesion: 0.18
Nodes (17): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+9 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "keys.ts"
Cohesion: 0.09
Nodes (29): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), guardFields(), waitingVoices(), isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete() (+21 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "Hall.ts"
Cohesion: 0.25
Nodes (9): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+1 more)

### Community 63 - "session.ts"
Cohesion: 0.15
Nodes (17): dynamic, KeysPage(), metadata, dynamic, MenuRoom(), metadata, getWritingDesk(), idOf() (+9 more)

### Community 64 - "Notebook.tsx"
Cohesion: 0.21
Nodes (14): deleteSurveyAction(), saveSurveyAction(), setSurveyStatusAction(), SurveyWords, toBlocks(), TYPES, blankQ(), Builder() (+6 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 67 - "reports/page.tsx"
Cohesion: 0.16
Nodes (16): dynamic, metadata, ReportsRoom(), Drizzle, getLogbook(), Logbook, Row, dayLabel() (+8 more)

### Community 68 - "Hall.ts"
Cohesion: 0.21
Nodes (10): Guest, GuestT, HALL_CHANNEL, HallNotice, HallState, gamesSecret(), GuestClaims, sign() (+2 more)

### Community 69 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (28): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+20 more)

### Community 71 - "Architecture doc"
Cohesion: 0.18
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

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

### Community 76 - "server-only"
Cohesion: 0.30
Nodes (10): asMedia(), MediaLike, ORIGIN, relativeUrl(), toItemVM(), getRecords(), getPublicVoices(), photoOf() (+2 more)

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.15
Nodes (8): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "route.tsx"
Cohesion: 0.14
Nodes (18): AboutPage(), generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL, revalidate (+10 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "qrcode"
Cohesion: 0.40
Nodes (3): qrcode, bytes, require

### Community 83 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (20): deviceOf(), dynamic, POST(), ANALYTICS_EVENTS, VOICE_MOODS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema (+12 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "player.ts"
Cohesion: 0.17
Nodes (20): AudioKind, el(), getAnalyser(), idle(), initial, listeners, nextTrack(), prevTrack() (+12 more)

### Community 96 - "site.ts"
Cohesion: 0.13
Nodes (22): GET(), revalidate, GET(), revalidate, robots(), MenuPage(), everything(), globalChange() (+14 more)

### Community 98 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 99 - "track"
Cohesion: 0.23
Nodes (11): metadata, NotFound(), flush(), getSource(), optedOut(), queue, sessionId(), track() (+3 more)

### Community 100 - "counter/page.tsx"
Cohesion: 0.10
Nodes (37): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+29 more)

### Community 101 - "RichText.tsx"
Cohesion: 0.21
Nodes (9): Embed(), parseEmbed(), Provider, BlockNode, converters(), FigureFields, GalleryFields, QAFields (+1 more)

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
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 107 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (34): getPriceBook(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing() (+26 more)

### Community 108 - "voices/constants.ts"
Cohesion: 0.22
Nodes (9): MOOD_INK, MOOD_ORDER, PUBLIC_STATUSES, VOICE_STATUS, VoiceStatus, TapeLike, Mood, VoiceMood (+1 more)

### Community 109 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 110 - "proxy.ts"
Cohesion: 0.18
Nodes (13): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+5 more)

### Community 113 - "getStaff"
Cohesion: 0.24
Nodes (9): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+1 more)

### Community 114 - "counter/layout.tsx"
Cohesion: 0.11
Nodes (25): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+17 more)

### Community 117 - "@playwright/test"
Cohesion: 0.11
Nodes (10): pages, codes, tag, adminApi(), BASE, isOn(), KEEPER, ROOMS (+2 more)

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

### Community 125 - "MenuHero.tsx"
Cohesion: 0.24
Nodes (6): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote(), react-dom

### Community 126 - "LiveRefresh.tsx"
Cohesion: 0.50
Nodes (4): firstAnswer, heard(), LIVE_EVENT, LiveRefresh()

### Community 127 - "surveys/queries.ts"
Cohesion: 0.22
Nodes (11): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+3 more)

### Community 138 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 139 - "FeedbackBox.tsx"
Cohesion: 0.24
Nodes (5): TAB, Way, MAP_HOSTS, MapPlace, WayKey

### Community 140 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 142 - "kit.tsx"
Cohesion: 0.52
Nodes (5): ExitIcon(), Leave(), LogoutKey(), Toast, useDialog()

### Community 143 - "state.ts"
Cohesion: 0.48
Nodes (6): counterModeNow(), G, guestModeNow(), keysIn(), modesNow(), pausedKeys()

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 890 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **30 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `notes.ts`, `serverErrors.ts`, `Gramophone.tsx`, `security.ts`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `apps_web_src_payload_types`, `FeedbackBox.tsx`, `TicketBooth.tsx`, `PhoneCorner.tsx`, `payload`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `route.tsx`, `SeasonFeature.tsx`, `config.ts`, `PasswordForm.tsx`, `counter/actions.ts`, `MenuExperience.tsx`, `TasksRoom.tsx`, `Crate.tsx`, `VoiceRecorder.tsx`, `KeyBoard.tsx`, `trayStore.ts`, `toFaDigits`, `passes.ts`, `MenuDesk.tsx`, `SurveyRunner.tsx`, `EngineRoom.tsx`, `[locale]/games/page.tsx`, `engine/server.ts`, `web/package.json`, `session.ts`, `Notebook.tsx`, `reports/page.tsx`, `SailNav.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `server-only`, `route.tsx`, `next.config.ts`, `(payload)/layout.tsx`, `SectionGate.tsx`, `site.ts`, `track`, `counter/page.tsx`, `engine/page.tsx`, `proxy.ts`, `getStaff`, `counter/layout.tsx`, `MenuHero.tsx`, `LiveRefresh.tsx`, `surveys/queries.ts`?**
  _High betweenness centrality (0.248) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `notes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13105413105413105 - nodes in this community are weakly interconnected._
- **Why does `react` connect `trayStore.ts` to `Gramophone.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `SurveyResults.tsx`, `passes.ts`, `TicketBooth.tsx`, `FeedbackBox.tsx`, `kit.tsx`, `PhoneCorner.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `persian.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `SeasonFeature.tsx`, `config.ts`, `MenuDesk.tsx`, `PasswordForm.tsx`, `counter/actions.ts`, `MenuExperience.tsx`, `TasksRoom.tsx`, `Crate.tsx`, `VoiceRecorder.tsx`, `KeyBoard.tsx`, `route.tsx`, `toFaDigits`, `MenuDesk.tsx`, `Booth.tsx`, `SurveyRunner.tsx`, `next`, `Browse.tsx`, `EngineRoom.tsx`, `web/package.json`, `session.ts`, `Notebook.tsx`, `SailNav.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Insights.tsx`, `(payload)/layout.tsx`, `player.ts`, `track`, `counter/page.tsx`, `RichText.tsx`, `engine/page.tsx`, `PricesRoom.tsx`, `getStaff`, `counter/layout.tsx`, `MenuHero.tsx`, `LiveRefresh.tsx`?**
  _High betweenness centrality (0.166) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12477718360071301 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `notes.ts`, `boot.ts`, `security.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `apps_web_src_payload_types`, `TicketBooth.tsx`, `src/constants.ts`, `PageLoading.tsx`, `[locale]/page.tsx`, `MenuDesk.tsx`, `counter/actions.ts`, `TasksRoom.tsx`, `Crate.tsx`, `route.tsx`, `toFaDigits`, `passes.ts`, `MenuDesk.tsx`, `next`, `engine/server.ts`, `keys.ts`, `session.ts`, `Notebook.tsx`, `reports/page.tsx`, `SignboardRoom.tsx`, `server-only`, `contracts/src/index.ts`, `site.ts`, `counter/page.tsx`, `engine/page.tsx`, `PricesRoom.tsx`, `getStaff`, `surveys/queries.ts`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._