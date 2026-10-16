# Graph Report - Abi Cafe  (2026-10-17)

## Corpus Check
- 469 files · ~259,697 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 79 file(s) not represented in the graph (top: .css 67, (none) 7, .example 2)

## Summary
- 2895 nodes · 8123 edges · 148 communities (118 shown, 30 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 103 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `099d572b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- passes.ts
- Gramophone.tsx
- PhoneCorner.tsx
- Shell.tsx
- Surveys.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SailNav.tsx
- seo.ts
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
- persian.ts
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- PricesRoom.tsx
- Shell.tsx
- menu/actions.ts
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
- SailNav.tsx
- seed.ts
- [locale]/layout.tsx
- trayStore.ts
- jsonld.tsx
- season.ts
- src/constants.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- player.ts
- requireStaff
- payload
- contracts/package.json
- compilerOptions
- menu/queries.ts
- security.ts
- access.ts
- SurveyRunner.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- gameToken.ts
- web/package.json
- Hall.ts
- revalidate.ts
- menu/constants.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- reports/page.tsx
- [locale]/games/page.tsx
- pwa.ts
- RecordFlow.tsx
- کار تیمی (Team workflow guide)
- اتاق‌ها (staff rooms, one per door)
- SignboardRoom.tsx
- kit.tsx
- update.sh
- EngineRoom.tsx
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- [locale]/menu/page.tsx
- next.config.ts
- games.ts
- Users.ts
- members/me/route.ts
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
- notes.ts
- TasksRoom.tsx
- DoozTable.tsx
- members/collections.ts
- MenuHero.tsx
- devDependencies
- engine/page.tsx
- shot.mjs
- qr.ts
- server-only
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- proxy.ts
- migrations/index.ts
- @payloadcms/db-postgres
- engine/sections.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- install.sh
- @playwright/test
- ref_vitest
- config.ts
- engine/server.ts
- Notebook.tsx
- tokens/src/index.ts
- dependencies
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- Three-stamp login sheet (phone, code, name/face)
- install-git-hooks.sh
- AGENTS.md
- demo-meals.ts
- cdn-mode.sh
- engine-setup.sh
- logout/route.ts
- verify/route.ts
- Never invent café facts (prices, address, hours)
- serverErrors.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 160 edges
2. `next` - 126 edges
3. `toFaDigits()` - 100 edges
4. `react` - 96 edges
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

## Communities (148 total, 30 thin omitted)

### Community 0 - "passes.ts"
Cohesion: 0.14
Nodes (22): dynamic, POST(), dynamic, GET(), cleanFa(), SECURE_COOKIES, avatarOf(), Claim (+14 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.13
Nodes (28): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+20 more)

### Community 2 - "PhoneCorner.tsx"
Cohesion: 0.11
Nodes (34): cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut(), easeOut() (+26 more)

### Community 3 - "Shell.tsx"
Cohesion: 0.11
Nodes (21): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+13 more)

### Community 4 - "Surveys.ts"
Cohesion: 0.29
Nodes (5): common, options, questionBlocks, surveyResultsAccess, Surveys

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (35): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+27 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.14
Nodes (40): generateStaticParams(), getPayloadClient, saveWindowAction(), deleteStoryAction(), deleteCategoryAction(), deleteItemAction(), saveCategoryAction(), saveItemAction() (+32 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (27): ArticlePage(), authorLd(), generateMetadata(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar(), BackIcon() (+19 more)

### Community 8 - "SailNav.tsx"
Cohesion: 0.20
Nodes (15): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+7 more)

### Community 9 - "seo.ts"
Cohesion: 0.18
Nodes (13): generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), metadata, metadata, revalidate (+5 more)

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
Cohesion: 0.15
Nodes (24): AboutPage(), CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+16 more)

### Community 14 - "Tapes.tsx"
Cohesion: 0.16
Nodes (18): formatDuration(), Browse(), Finding, RowFace(), START, seen, seeVoice(), anyHeard() (+10 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.10
Nodes (19): Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom, ownerOrKeeper() (+11 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (39): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+31 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.12
Nodes (23): announceCard(), CardFace(), ERRORS, MyCard(), Profile(), pick(), SignIn(), send() (+15 more)

### Community 20 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), weekday, slugify()

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.15
Nodes (17): HomePage(), revalidate, HarborHero(), HERO_ART, SpotlightWall(), Daypart, daypartNow(), DAYPARTS (+9 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.15
Nodes (28): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+20 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.07
Nodes (27): description, devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest, @colyseus/sdk (+19 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (35): toLatinDigits(), getPriceBook(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant (+27 more)

### Community 26 - "Shell.tsx"
Cohesion: 0.17
Nodes (21): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+13 more)

### Community 27 - "menu/actions.ts"
Cohesion: 0.14
Nodes (20): CategoryDraft, CategoryDraftInput, deleteShelfAction(), first(), Flags, ItemDraft, ItemDraftInput, money (+12 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.08
Nodes (42): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), Dots(), DownIcon(), flagOf() (+34 more)

### Community 29 - "faNum"
Cohesion: 0.09
Nodes (27): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Board, BoardItem (+19 more)

### Community 30 - "PasswordForm.tsx"
Cohesion: 0.13
Nodes (23): dynamic, MePage(), metadata, LoginResult, PasswordResult, Eye(), JsFlag(), NameEditor() (+15 more)

### Community 31 - "Posts.ts"
Cohesion: 0.16
Nodes (12): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+4 more)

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

### Community 36 - "keys.ts"
Cohesion: 0.14
Nodes (20): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, Door, doorsFor(), fa(), rank() (+12 more)

### Community 37 - "track"
Cohesion: 0.18
Nodes (15): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), optedOut(), queue (+7 more)

### Community 38 - "src/constants.ts"
Cohesion: 0.19
Nodes (18): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+10 more)

### Community 39 - "SailNav.tsx"
Cohesion: 0.18
Nodes (11): CARD_EVENT, CardHint, readCardHint(), CardStamp(), HeaderShell(), Move, MOVES, SailNav() (+3 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "[locale]/layout.tsx"
Cohesion: 0.09
Nodes (29): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+21 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (19): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+11 more)

### Community 43 - "jsonld.tsx"
Cohesion: 0.12
Nodes (22): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+14 more)

### Community 44 - "season.ts"
Cohesion: 0.06
Nodes (63): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+55 more)

### Community 45 - "src/constants.ts"
Cohesion: 0.09
Nodes (29): formatDayMonth(), audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, DECK_LIGHT (+21 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (70): faMoney(), faNum(), Sheet(), reorderCategoriesAction(), reorderItemsAction(), setCategoryVisibleAction(), setTasteAction(), Desk (+62 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.08
Nodes (43): decideVoiceAction(), dropVoicePhotoAction(), eraseVoiceAction(), STATUSES, voiceWordsAction(), ago(), Bars(), Booth() (+35 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.11
Nodes (16): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+8 more)

### Community 49 - "player.ts"
Cohesion: 0.17
Nodes (20): AudioKind, el(), getAnalyser(), idle(), initial, listeners, nextTrack(), Playable (+12 more)

### Community 50 - "requireStaff"
Cohesion: 0.07
Nodes (50): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+42 more)

### Community 51 - "payload"
Cohesion: 0.19
Nodes (12): href(), guardFields(), JOURNAL_LISTS, revalidateSite(), warmPage(), PRESETS, SLEEVE_TONES, Tracks (+4 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "menu/queries.ts"
Cohesion: 0.16
Nodes (11): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), FlavorMap, DietTag, Ingredient (+3 more)

### Community 55 - "security.ts"
Cohesion: 0.12
Nodes (35): dynamic, MISSES, POST(), dynamic, POST(), POST(), POST(), dynamic (+27 more)

### Community 56 - "access.ts"
Cohesion: 0.15
Nodes (16): AnalyticsEvents, pausedKeys(), allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField() (+8 more)

### Community 57 - "SurveyRunner.tsx"
Cohesion: 0.06
Nodes (59): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSource(), getNotebook(), NoteSurvey, toDraft() (+51 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (16): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "gameToken.ts"
Cohesion: 0.21
Nodes (9): token(), until(), wait(), GuestClaims, sign(), signGuestToken(), verifyGuestToken(), guestNameSchema (+1 more)

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 62 - "Hall.ts"
Cohesion: 0.12
Nodes (16): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+8 more)

### Community 63 - "revalidate.ts"
Cohesion: 0.15
Nodes (18): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+10 more)

### Community 64 - "menu/constants.ts"
Cohesion: 0.19
Nodes (12): formatSlug(), slugField(), MenuCategories, DAILY, MenuItems, DIET_TAGS, EMBLEM_ART, EMBLEMS (+4 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "reports/page.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 68 - "[locale]/games/page.tsx"
Cohesion: 0.22
Nodes (10): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+2 more)

### Community 69 - "pwa.ts"
Cohesion: 0.23
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (28): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+20 more)

### Community 71 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 72 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "kit.tsx"
Cohesion: 0.14
Nodes (19): ExitIcon(), Leave(), LogoutKey(), Toast, useDialog(), reorderRecordsAction(), AddSheet(), Crate() (+11 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "[locale]/menu/page.tsx"
Cohesion: 0.09
Nodes (32): GET(), revalidate, GET(), revalidate, robots(), MEAL_LABEL, MenuPage(), revalidate (+24 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "games.ts"
Cohesion: 0.19
Nodes (12): claim(), Door(), go(), ERRORS, GuestPass, AVATARS, AvatarSlug, GAMES (+4 more)

### Community 83 - "Users.ts"
Cohesion: 0.16
Nodes (13): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+5 more)

### Community 84 - "members/me/route.ts"
Cohesion: 0.28
Nodes (10): DELETE(), dynamic, GET(), dynamic, MePage(), metadata, currentMember(), deleteMember() (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (18): deviceOf(), dynamic, POST(), MOODS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput (+10 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "KeyBoard.tsx"
Cohesion: 0.11
Nodes (45): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction() (+37 more)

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

### Community 96 - "notes.ts"
Cohesion: 0.36
Nodes (9): tehranDate(), photoOf(), dayFor(), getTasksBoard(), idOf(), namesOf(), NoteKind, notesForMe() (+1 more)

### Community 97 - "TasksRoom.tsx"
Cohesion: 0.10
Nodes (24): Body(), ForYou(), mark(), markNoteAction(), Kind, NoteIcon(), TaskIcon(), TasksRoom() (+16 more)

### Community 98 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 99 - "members/collections.ts"
Cohesion: 0.14
Nodes (11): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+3 more)

### Community 100 - "MenuHero.tsx"
Cohesion: 0.24
Nodes (6): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote(), react-dom

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 103 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 105 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 107 - "server-only"
Cohesion: 0.24
Nodes (13): asMedia(), MediaLike, ORIGIN, relativeUrl(), toDeskImage(), getCrate(), Drizzle, getLogbook() (+5 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 110 - "proxy.ts"
Cohesion: 0.20
Nodes (15): sectionOfPath(), ensureEngine(), guestMode(), loadEngine(), guestModeNow(), snapshot, config, EDGE_HEADERS (+7 more)

### Community 113 - "engine/sections.ts"
Cohesion: 0.18
Nodes (18): manifest(), bootEngine(), forcedOff(), withCeiling(), CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode (+10 more)

### Community 114 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 117 - "@playwright/test"
Cohesion: 0.10
Nodes (12): pages, OWNED, codes, phone(), tag, adminApi(), BASE, isOn() (+4 more)

### Community 119 - "ref_vitest"
Cohesion: 0.50
Nodes (3): fakeReq(), revalidateSite, runAfterChange()

### Community 123 - "config.ts"
Cohesion: 0.22
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 124 - "engine/server.ts"
Cohesion: 0.19
Nodes (21): currentSessionId(), storedModes(), cleanModes(), device(), engineConfigured(), engineOwner(), engineSession(), lockEngine() (+13 more)

### Community 125 - "Notebook.tsx"
Cohesion: 0.23
Nodes (10): DraftQuestion, QType, blankQ(), Builder(), dayOf(), Notebook(), setStatus(), pct() (+2 more)

### Community 126 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 127 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 137 - "logout/route.ts"
Cohesion: 0.67
Nodes (3): dynamic, POST(), signOut()

### Community 138 - "verify/route.ts"
Cohesion: 0.50
Nodes (3): dynamic, MISSES, memberVerifySchema

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 912 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **30 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `requireStaff` to `passes.ts`, `Gramophone.tsx`, `PhoneCorner.tsx`, `Shell.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `seo.ts`, `serverErrors.ts`, `toFaDigits`, `TicketBooth.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `Shell.tsx`, `menu/actions.ts`, `ItemSheet.tsx`, `PasswordForm.tsx`, `MenuExperience.tsx`, `keys.ts`, `track`, `src/constants.ts`, `SailNav.tsx`, `[locale]/layout.tsx`, `trayStore.ts`, `jsonld.tsx`, `season.ts`, `MenuDesk.tsx`, `Booth.tsx`, `payload`, `security.ts`, `SurveyRunner.tsx`, `web/package.json`, `reports/page.tsx`, `[locale]/games/page.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `kit.tsx`, `EngineRoom.tsx`, `[locale]/menu/page.tsx`, `next.config.ts`, `members/me/route.ts`, `(payload)/layout.tsx`, `KeyBoard.tsx`, `SectionGate.tsx`, `MenuHero.tsx`, `engine/page.tsx`, `server-only`, `proxy.ts`, `engine/sections.ts`, `config.ts`, `engine/server.ts`, `Notebook.tsx`?**
  _High betweenness centrality (0.235) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `passes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13666666666666666 - nodes in this community are weakly interconnected._
- **Why does `react` connect `[locale]/layout.tsx` to `Gramophone.tsx`, `PhoneCorner.tsx`, `Shell.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `games.ts`, `TicketBooth.tsx`, `Tapes.tsx`, `Brand.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `Shell.tsx`, `menu/actions.ts`, `ItemSheet.tsx`, `faNum`, `PasswordForm.tsx`, `MenuExperience.tsx`, `track`, `src/constants.ts`, `SailNav.tsx`, `trayStore.ts`, `jsonld.tsx`, `season.ts`, `src/constants.ts`, `MenuDesk.tsx`, `Booth.tsx`, `player.ts`, `requireStaff`, `menu/queries.ts`, `SurveyRunner.tsx`, `web/package.json`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `kit.tsx`, `EngineRoom.tsx`, `Insights.tsx`, `games.ts`, `(payload)/layout.tsx`, `KeyBoard.tsx`, `TasksRoom.tsx`, `DoozTable.tsx`, `MenuHero.tsx`, `engine/page.tsx`, `Notebook.tsx`?**
  _High betweenness centrality (0.157) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13068181818181818 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `passes.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `logout/route.ts`, `TicketBooth.tsx`, `toFaDigits`, `WritingDesk.tsx`, `[locale]/page.tsx`, `PricesRoom.tsx`, `Shell.tsx`, `menu/actions.ts`, `keys.ts`, `jsonld.tsx`, `season.ts`, `src/constants.ts`, `MenuDesk.tsx`, `Booth.tsx`, `requireStaff`, `menu/queries.ts`, `security.ts`, `SurveyRunner.tsx`, `SignboardRoom.tsx`, `kit.tsx`, `[locale]/menu/page.tsx`, `members/me/route.ts`, `contracts/src/index.ts`, `KeyBoard.tsx`, `notes.ts`, `engine/page.tsx`, `server-only`, `engine/server.ts`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._