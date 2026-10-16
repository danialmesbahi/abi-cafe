# Graph Report - Abi Cafe  (2026-10-16)

## Corpus Check
- 461 files · ~246,087 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 77 file(s) not represented in the graph (top: .css 65, (none) 7, .example 2)

## Summary
- 2790 nodes · 7828 edges · 135 communities (110 shown, 25 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `155c3821`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- notes.ts
- Gramophone.tsx
- engine/sections.ts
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
- keys.ts
- PhoneCorner.tsx
- access.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- persian.ts
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- react
- menu/constants.ts
- ItemRow.tsx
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
- site.ts
- trayStore.ts
- route.tsx
- toFaDigits
- passes.ts
- menu/queries.ts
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
- members/collections.ts
- web/package.json
- Hall.ts
- menu/data.ts
- src/constants.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- reports/page.tsx
- verify/route.ts
- SailNav.tsx
- RecordFlow.tsx
- Architecture doc
- pwa.ts
- SignboardRoom.tsx
- getStaff
- update.sh
- MenuHero.tsx
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- matchScore
- next.config.ts
- engine.test.ts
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
- Hall.ts
- llms.ts
- Dooz
- tokens/src/index.ts
- fonts.ts
- counter/page.tsx
- FlavorMap.tsx
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- cleanFa
- PricesRoom.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- proxy.ts
- @payloadcms/db-postgres
- migrations/index.ts
- counter/layout.tsx
- install.sh
- @playwright/test
- dependencies
- devDependencies
- scripts
- [locale]/layout.tsx
- install-git-hooks.sh
- AGENTS.md
- cdn-mode.sh
- engine-setup.sh
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 155 edges
2. `next` - 125 edges
3. `react` - 93 edges
4. `toFaDigits()` - 89 edges
5. `actor()` - 57 edges
6. `say()` - 52 edges
7. `payload` - 44 edges
8. `faNum()` - 43 edges
9. `holds()` - 38 edges
10. `logRoom()` - 36 edges

## Surprising Connections (you probably didn't know these)
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `پل آلمان: یک آدرس برای همه` --references--> `at()`  [INFERRED]
  docs/demo-server-fa.md → apps/web/src/modules/counter/rooms/games/TicketBooth.tsx
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md

## Import Cycles
- None detected.

## Communities (135 total, 25 thin omitted)

### Community 0 - "notes.ts"
Cohesion: 0.23
Nodes (12): photoOf(), ForMeItem, getTasksBoard(), idOf(), MarkVM, namesOf(), NoteKind, notesForMe() (+4 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "engine/sections.ts"
Cohesion: 0.14
Nodes (22): manifest(), bootEngine(), forcedOff(), withCeiling(), closed, EngineLog, EngineRoom, CounterMode (+14 more)

### Community 3 - "security.ts"
Cohesion: 0.09
Nodes (44): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+36 more)

### Community 4 - "payload.config.ts"
Cohesion: 0.13
Nodes (14): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), onRequestError(), AnalyticsEvents, Authors, group, JournalCategories, Tags, G (+6 more)

### Community 5 - "members/server.ts"
Cohesion: 0.07
Nodes (45): DELETE(), dynamic, GET(), dynamic, MePage(), metadata, codeHashOf(), CodeResult (+37 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.14
Nodes (42): generateStaticParams(), getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story (+34 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.16
Nodes (18): ArticlePage(), authorLd(), generateMetadata(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar(), BackIcon() (+10 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.17
Nodes (16): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+8 more)

### Community 9 - "apps_web_src_payload_types"
Cohesion: 0.12
Nodes (31): AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+23 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "passes.ts"
Cohesion: 0.10
Nodes (29): Invite, centre(), DoozState, DoozTable(), Player, Tag(), GuestPass, GameGlyph() (+21 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.07
Nodes (43): SECURE_COOKIES, issuePassesAction(), replacePassAction(), revokePassAction(), PassDoc, Ticket, ticketOf(), TicketState (+35 more)

### Community 13 - "keys.ts"
Cohesion: 0.09
Nodes (35): Door, doorsFor(), fa(), rank(), Room, ROOMS, roomsOf(), GamePasses (+27 more)

### Community 14 - "PhoneCorner.tsx"
Cohesion: 0.10
Nodes (33): Cassette(), CORD_DOWN, CORD_FROM, CORD_TO, CORD_UP, HANDSET, HANDSET_MID, HandsetIcon() (+25 more)

### Community 15 - "access.ts"
Cohesion: 0.11
Nodes (24): guardFields(), allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField(), userOf() (+16 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (33): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+25 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.08
Nodes (33): claim(), Door(), go(), ERRORS, Naming(), announceCard(), CARD_EVENT, CardHint (+25 more)

### Community 20 - "persian.ts"
Cohesion: 0.21
Nodes (10): ARABIC_TO_PERSIAN, formatDayMonth(), formatDuration(), jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey() (+2 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (19): generateMetadata(), HomePage(), revalidate, HarborHero(), HERO_ART, HomeFlow(), Slotted, SpotlightWall() (+11 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.19
Nodes (20): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+12 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "react"
Cohesion: 0.08
Nodes (40): matchScore(), Window, glide(), HOLDS, label(), SectionOrder(), Picker(), ShopWindow() (+32 more)

### Community 26 - "menu/constants.ts"
Cohesion: 0.17
Nodes (15): ChoiceGroupVM, MenuCategories, Bean(), Cube(), ING, TasteMeter(), DietTag, EMBLEM_ART (+7 more)

### Community 27 - "ItemRow.tsx"
Cohesion: 0.19
Nodes (14): beans(), beans(), ItemRow(), houseCardClass, seasonCardClass, SeasonDress(), SeasonRibbon(), seasonRowClass (+6 more)

### Community 28 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 29 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (50): faMoney(), CategoryDraft, CategoryDraftInput, deleteItemAction(), deleteShelfAction(), first(), ItemDraft, ItemDraftInput (+42 more)

### Community 30 - "PasswordForm.tsx"
Cohesion: 0.10
Nodes (29): dynamic, MePage(), metadata, forgetRate(), audit(), changePasswordAction(), loginAction(), LoginResult (+21 more)

### Community 31 - "counter/actions.ts"
Cohesion: 0.14
Nodes (32): ActionResult, createPersonAction(), keeper(), normUsername(), PHOTO_TYPES, photoIdOf(), removePhotoAction(), resetPasswordAction() (+24 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.14
Nodes (29): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+21 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (10): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off) (+2 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "Voices.ts"
Cohesion: 0.11
Nodes (21): href(), bumpLive(), markChanged(), JOURNAL_LISTS, revalidateSite(), warmPage(), auditHooks(), AuditLog (+13 more)

### Community 36 - "TasksRoom.tsx"
Cohesion: 0.13
Nodes (23): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+15 more)

### Community 37 - "Crate.tsx"
Cohesion: 0.33
Nodes (9): AddSheet(), Crate(), move(), RecordSheet(), toneOf(), TONES, Turntable(), useDeck() (+1 more)

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.12
Nodes (29): flush(), getSource(), optedOut(), queue, sessionId(), track(), analyse(), fetchToken() (+21 more)

### Community 39 - "Posts.ts"
Cohesion: 0.11
Nodes (18): formatSlug(), slugField(), readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock (+10 more)

### Community 40 - "seed.ts"
Cohesion: 0.13
Nodes (21): OFF_MENU, ctx(), main(), brand(), ctx(), dirname, Doc, ensureBucket() (+13 more)

### Community 41 - "site.ts"
Cohesion: 0.21
Nodes (9): metadata, revalidate, VoicesPage(), DAY_MAP, ORG_ID, SITE_ID, SITE_URL, getPublicVoices() (+1 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (19): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+11 more)

### Community 43 - "route.tsx"
Cohesion: 0.10
Nodes (26): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+18 more)

### Community 44 - "toFaDigits"
Cohesion: 0.05
Nodes (82): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+74 more)

### Community 45 - "passes.ts"
Cohesion: 0.15
Nodes (20): dynamic, POST(), dynamic, GET(), cleanFa(), apiGate(), avatarOf(), Claim (+12 more)

### Community 46 - "menu/queries.ts"
Cohesion: 0.11
Nodes (21): asMedia(), MediaLike, ORIGIN, relativeUrl(), Embed(), parseEmbed(), Provider, BlockNode (+13 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.11
Nodes (27): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), day, Detail(), EraseButton() (+19 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.16
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+4 more)

### Community 49 - "SurveyRunner.tsx"
Cohesion: 0.10
Nodes (30): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), FirstAsk() (+22 more)

### Community 50 - "next"
Cohesion: 0.07
Nodes (48): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+40 more)

### Community 51 - "Browse.tsx"
Cohesion: 0.15
Nodes (21): Browse(), Finding, RowFace(), START, playCounts(), PublicVoice, anyHeard(), CALM (+13 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

### Community 55 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 56 - "[locale]/games/page.tsx"
Cohesion: 0.27
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 57 - "engine/server.ts"
Cohesion: 0.25
Nodes (18): currentSessionId(), storedModes(), cleanModes(), device(), engineConfigured(), engineOwner(), engineSession(), lockEngine() (+10 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "members/collections.ts"
Cohesion: 0.25
Nodes (7): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 62 - "Hall.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 63 - "menu/data.ts"
Cohesion: 0.16
Nodes (17): dynamic, JournalRoom(), metadata, dynamic, MenuRoom(), metadata, getWritingDesk(), idOf() (+9 more)

### Community 64 - "src/constants.ts"
Cohesion: 0.11
Nodes (26): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), Bar(), fa(), MOOD_FA (+18 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "کار تیمی (Team workflow guide)"
Cohesion: 0.17
Nodes (11): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod), کار تیمی (Team workflow guide) (+3 more)

### Community 67 - "reports/page.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 68 - "verify/route.ts"
Cohesion: 0.18
Nodes (14): dynamic, MISSES, POST(), SignIn(), send(), verify(), phone(), Guests room (guests key, wooden card catalogue) (+6 more)

### Community 69 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (27): metadata, RecordPage(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+19 more)

### Community 71 - "Architecture doc"
Cohesion: 0.15
Nodes (9): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+1 more)

### Community 72 - "pwa.ts"
Cohesion: 0.23
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "getStaff"
Cohesion: 0.24
Nodes (9): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), logoutAction(), waitingVoices(), cookieName() (+1 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "MenuHero.tsx"
Cohesion: 0.24
Nodes (6): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote(), react-dom

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.15
Nodes (8): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "matchScore"
Cohesion: 0.22
Nodes (11): FA, faWord(), haystack, latinWord(), skeletons(), almond, capp, chai (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "engine.test.ts"
Cohesion: 0.20
Nodes (7): base32(), totpAt(), RFC-6238, RFC-6238, qrcode, bytes, require

### Community 83 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (22): token(), until(), wait(), getMenu, fakeReq(), revalidateSite, runAfterChange(), ANALYTICS_EVENTS (+14 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.15
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 91 - "Hall"
Cohesion: 0.23
Nodes (4): clear(), Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "Hall.ts"
Cohesion: 0.29
Nodes (6): Guest, GuestT, HALL_CHANNEL, HallState, GAMES, @colyseus/schema

### Community 96 - "llms.ts"
Cohesion: 0.14
Nodes (21): GET(), revalidate, GET(), revalidate, robots(), MenuPage(), everything(), globalChange() (+13 more)

### Community 98 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 99 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 100 - "counter/page.tsx"
Cohesion: 0.11
Nodes (30): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+22 more)

### Community 101 - "FlavorMap.tsx"
Cohesion: 0.38
Nodes (5): clamp(), Filter, FlavorMap(), toPos(), FlavorMap

### Community 102 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 104 - "cleanFa"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 107 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (35): toLatinDigits(), getPriceBook(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant (+27 more)

### Community 109 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 110 - "proxy.ts"
Cohesion: 0.20
Nodes (15): sectionOfPath(), ensureEngine(), guestMode(), loadEngine(), guestModeNow(), snapshot, config, EDGE_HEADERS (+7 more)

### Community 114 - "counter/layout.tsx"
Cohesion: 0.17
Nodes (15): CounterLayout(), metadata, viewport, swUrl(), BadgeContext, Badges, FrameGate(), Frame() (+7 more)

### Community 117 - "@playwright/test"
Cohesion: 0.05
Nodes (29): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+21 more)

### Community 122 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 123 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 124 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 126 - "[locale]/layout.tsx"
Cohesion: 0.12
Nodes (17): generateMetadata(), SiteLayout(), viewport, metadata, NotFound(), isLocale(), websiteJsonLd(), OG_IMAGE (+9 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 884 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **25 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Gramophone.tsx`, `engine/sections.ts`, `security.ts`, `payload.config.ts`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `apps_web_src_payload_types`, `TicketBooth.tsx`, `PhoneCorner.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `react`, `ItemRow.tsx`, `config.ts`, `MenuDesk.tsx`, `PasswordForm.tsx`, `counter/actions.ts`, `MenuExperience.tsx`, `Voices.ts`, `TasksRoom.tsx`, `Crate.tsx`, `VoiceRecorder.tsx`, `site.ts`, `trayStore.ts`, `route.tsx`, `toFaDigits`, `passes.ts`, `menu/queries.ts`, `SurveyRunner.tsx`, `EngineRoom.tsx`, `[locale]/games/page.tsx`, `engine/server.ts`, `web/package.json`, `menu/data.ts`, `reports/page.tsx`, `SailNav.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `getStaff`, `MenuHero.tsx`, `next.config.ts`, `(payload)/layout.tsx`, `SectionGate.tsx`, `llms.ts`, `fonts.ts`, `counter/page.tsx`, `engine/page.tsx`, `proxy.ts`, `counter/layout.tsx`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.245) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08506493506493507 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Gramophone.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `passes.ts`, `TicketBooth.tsx`, `PhoneCorner.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `ItemRow.tsx`, `config.ts`, `MenuDesk.tsx`, `PasswordForm.tsx`, `counter/actions.ts`, `MenuExperience.tsx`, `TasksRoom.tsx`, `Crate.tsx`, `VoiceRecorder.tsx`, `trayStore.ts`, `route.tsx`, `toFaDigits`, `menu/queries.ts`, `Booth.tsx`, `SurveyRunner.tsx`, `next`, `Browse.tsx`, `EngineRoom.tsx`, `web/package.json`, `src/constants.ts`, `SailNav.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `MenuHero.tsx`, `Insights.tsx`, `(payload)/layout.tsx`, `counter/page.tsx`, `FlavorMap.tsx`, `engine/page.tsx`, `PricesRoom.tsx`, `counter/layout.tsx`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.155) - this node is a cross-community bridge._
- **Should `engine/sections.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1396011396011396 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `notes.ts`, `security.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `apps_web_src_payload_types`, `TicketBooth.tsx`, `keys.ts`, `WritingDesk.tsx`, `[locale]/page.tsx`, `MenuDesk.tsx`, `PasswordForm.tsx`, `counter/actions.ts`, `TasksRoom.tsx`, `site.ts`, `route.tsx`, `toFaDigits`, `passes.ts`, `menu/queries.ts`, `SurveyRunner.tsx`, `next`, `Browse.tsx`, `engine/server.ts`, `menu/data.ts`, `src/constants.ts`, `SignboardRoom.tsx`, `getStaff`, `llms.ts`, `engine/page.tsx`, `PricesRoom.tsx`?**
  _High betweenness centrality (0.077) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._