# Graph Report - abi-cafe  (2026-10-13)

## Corpus Check
- 431 files · ~224,738 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 68 file(s) not represented in the graph (top: .css 60, (none) 6, .example 2)

## Summary
- 2626 nodes · 7349 edges · 126 communities (103 shown, 23 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 103 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e9ecbb61`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- keys.ts
- Gramophone.tsx
- EngineRoom.tsx
- Notebook.tsx
- security.ts
- members/server.ts
- getPayloadClient
- MenuDesk.tsx
- next
- jsonld.tsx
- payload.ts
- games.ts
- TicketBooth.tsx
- Hall.ts
- track
- session.ts
- compilerOptions
- PageLoading
- WritingDesk.tsx
- journal/[slug]/page.tsx
- SeasonFeature.tsx
- [locale]/page.tsx
- ItemSheet.tsx
- preview-main.mjs
- Browse.tsx
- qr.ts
- counter/me/page.tsx
- faNum
- toFaDigits
- passes.ts
- site.ts
- counter/page.tsx
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- contracts/src/index.ts
- payload
- scripts
- src/constants.ts
- dotenv
- engine/server.ts
- [locale]/layout.tsx
- react
- Tapes.tsx
- season.ts
- Posts.ts
- payload.config.ts
- menu/queries.ts
- seed.ts
- Surveys.ts
- Booth.tsx
- games/package.json
- contracts/package.json
- compilerOptions
- Shell.tsx
- devDependencies
- fonts.ts
- persian.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- dependencies
- Hall
- (payload)/layout.tsx
- next.config.ts
- scripts
- holds
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- gameToken.ts
- proxy.ts
- engine/sections.ts
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- reports/page.tsx
- main
- Never invent café facts (prices, address, hours)
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- notes.ts
- route.tsx
- MyCard.tsx
- SailNav.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- اتاق‌ها (staff rooms, one per door)
- Dooz
- setup-password.sh
- tokens/package.json
- demo-voices.ts
- backup.sh
- SectionGate
- TodayBoard.tsx
- QR card generator (npm run qr)
- web/package.json
- access.ts
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- persianText.ts
- tokens/src/index.ts
- dependencies
- devDependencies
- @payloadcms/db-postgres
- MenuHero.tsx
- ShopWindow.tsx
- shot.mjs
- manifest.webmanifest/route.ts
- Voices.ts
- serverErrors.ts
- install-git-hooks.sh
- migrations/index.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده
- @playwright/test

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 155 edges
2. `next` - 118 edges
3. `react` - 88 edges
4. `toFaDigits()` - 83 edges
5. `actor()` - 57 edges
6. `say()` - 52 edges
7. `payload` - 44 edges
8. `faNum()` - 40 edges
9. `holds()` - 39 edges
10. `logRoom()` - 36 edges

## Surprising Connections (you probably didn't know these)
- `Three-stamp login sheet (phone, code, name/face)` --conceptually_related_to--> `normalizeMobile()`  [INFERRED]
  docs/profiles-plan-fa.md → packages/contracts/src/members.ts
- `Privacy and consent (masked phone, audit-log, account delete)` --conceptually_related_to--> `maskMobile()`  [INFERRED]
  docs/profiles-plan-fa.md → packages/contracts/src/members.ts
- `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)` --semantically_similar_to--> `Never invent café facts (prices, address, hours)`  [INFERRED] [semantically similar]
  docs/team-workflow-fa.md → CLAUDE.md
- `CLAUDE.md (project instructions for Claude)` --references--> `actor()`  [EXTRACTED]
  CLAUDE.md → apps/web/src/modules/counter/rooms/server.ts
- `Access always checked on the server, not by hiding buttons` --references--> `actor()`  [INFERRED]
  docs/phase2-design-fa.md → apps/web/src/modules/counter/rooms/server.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Shared hot-spot files requiring coordination** — apps_web_src_payload_config, apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_proxy, apps_web_next_config, docs_architecture_packages_tokens [EXTRACTED 1.00]
- **Blue Card login flow** — docs_profiles_plan_fa_three_stamp_login, docs_profiles_plan_fa_public_member_routes, docs_profiles_plan_fa_otp_requests, docs_profiles_plan_fa_member_sessions, docs_profiles_plan_fa_sms_otp_service [EXTRACTED 1.00]
- **Adding a staff area: key, door, room, actor guard** — apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_modules_counter_rooms_server_actor, claude_adding_area_procedure, docs_architecture_adding_future_modules, docs_phase2_design_fa_access_keys [INFERRED 0.85]
- **Today-only state that expires by Tehran date** — docs_phase2_design_fa_today_expiry_principle, docs_phase2_design_fa_menuitems_soldout, docs_phase2_design_fa_todayboard, docs_staff_guide_fa_chalkboard_room, apps_web_src_lib_tehran [INFERRED 0.85]

## Communities (126 total, 23 thin omitted)

### Community 0 - "keys.ts"
Cohesion: 0.09
Nodes (39): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, Face(), KeyBoard() (+31 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "EngineRoom.tsx"
Cohesion: 0.12
Nodes (23): lockAction(), setModeAction(), SwitchResult, unlockAction(), EngineDoor(), clock, COUNTER_HINT, EngineRoom() (+15 more)

### Community 3 - "Notebook.tsx"
Cohesion: 0.09
Nodes (32): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), blankQ(), Builder(), dayOf() (+24 more)

### Community 4 - "security.ts"
Cohesion: 0.10
Nodes (45): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), DELETE() (+37 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (39): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+31 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.11
Nodes (51): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, saveStoryAction(), Story, CategoryDraft, CategoryDraftInput (+43 more)

### Community 7 - "MenuDesk.tsx"
Cohesion: 0.10
Nodes (30): Desk, DeskCategory, DeskItem, ING, INK_HEX, ItemEditor(), remove(), save() (+22 more)

### Community 8 - "next"
Cohesion: 0.08
Nodes (40): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+32 more)

### Community 9 - "jsonld.tsx"
Cohesion: 0.12
Nodes (33): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+25 more)

### Community 10 - "payload.ts"
Cohesion: 0.12
Nodes (33): asMedia(), ORIGIN, relativeUrl(), thumb(), getStoryBody(), getWritingDesk(), idOf(), Sheet (+25 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (42): Invite, JoinPage(), metadata, centre(), DoozState, DoozTable(), Player, Tag() (+34 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 13 - "Hall.ts"
Cohesion: 0.17
Nodes (13): DoozState, PlayerT, Seat, canPlay(), LINES, Mark, winningLine(), GuestT (+5 more)

### Community 14 - "track"
Cohesion: 0.23
Nodes (12): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), getSource(), optedOut(), queue (+4 more)

### Community 15 - "session.ts"
Cohesion: 0.16
Nodes (28): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+20 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (33): openStoryAction(), Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText() (+25 more)

### Community 19 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (29): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), MediaLike, formatDate() (+21 more)

### Community 20 - "SeasonFeature.tsx"
Cohesion: 0.24
Nodes (10): Card(), houseCardClass, seasonCardClass, SeasonLeft(), SeasonPick, SeasonTile(), two(), useDepth() (+2 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.10
Nodes (23): HomePage(), revalidate, SeasonFeature(), EMBLEM_ART, Daypart, daypartNow(), GREETING, HarborHero() (+15 more)

### Community 22 - "ItemSheet.tsx"
Cohesion: 0.16
Nodes (26): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+18 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.09
Nodes (35): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+27 more)

### Community 24 - "Browse.tsx"
Cohesion: 0.17
Nodes (19): Browse(), Finding, START, PublicVoice, anyHeard(), CALM, inSection(), lineUp() (+11 more)

### Community 25 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 26 - "counter/me/page.tsx"
Cohesion: 0.11
Nodes (25): dynamic, LoginPage(), metadata, safeNext(), dynamic, MePage(), metadata, LoginResult (+17 more)

### Community 27 - "faNum"
Cohesion: 0.09
Nodes (45): faMoney(), faNum(), Sheet(), Toast, useToast(), blank(), CategoryEditor(), MenuDesk() (+37 more)

### Community 28 - "toFaDigits"
Cohesion: 0.15
Nodes (19): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), toFaDigits() (+11 more)

### Community 29 - "passes.ts"
Cohesion: 0.12
Nodes (24): dynamic, POST(), dynamic, GET(), dynamic, GamesPage(), metadata, cleanFa() (+16 more)

### Community 30 - "site.ts"
Cohesion: 0.14
Nodes (18): GET(), revalidate, GET(), revalidate, robots(), everything(), globalChange(), lastChange() (+10 more)

### Community 31 - "counter/page.tsx"
Cohesion: 0.15
Nodes (17): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+9 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.16
Nodes (25): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+17 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.14
Nodes (13): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die) (+5 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (21): deviceOf(), dynamic, POST(), ANALYTICS_EVENTS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput (+13 more)

### Community 36 - "payload"
Cohesion: 0.12
Nodes (14): Item, MEALS, GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos (+6 more)

### Community 37 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 38 - "src/constants.ts"
Cohesion: 0.11
Nodes (30): analyse(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial(), Take (+22 more)

### Community 39 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 40 - "engine/server.ts"
Cohesion: 0.15
Nodes (25): bootEngine(), storedModes(), withCeiling(), cleanModes(), device(), engineConfigured(), ensureEngine(), guestMode() (+17 more)

### Community 41 - "[locale]/layout.tsx"
Cohesion: 0.12
Nodes (20): AboutPage(), generateMetadata(), revalidate, generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd() (+12 more)

### Community 42 - "react"
Cohesion: 0.14
Nodes (17): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+9 more)

### Community 43 - "Tapes.tsx"
Cohesion: 0.17
Nodes (20): formatDayMonth(), RowFace(), PhotoView(), seekVoice, setVoiceSteps(), toggleVoice(), Stage(), DECK_LIGHT (+12 more)

### Community 44 - "season.ts"
Cohesion: 0.09
Nodes (49): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+41 more)

### Community 45 - "Posts.ts"
Cohesion: 0.14
Nodes (14): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+6 more)

### Community 46 - "payload.config.ts"
Cohesion: 0.11
Nodes (18): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+10 more)

### Community 47 - "menu/queries.ts"
Cohesion: 0.23
Nodes (6): ChoiceGroupVM, DietTag, Emblem, MenuItemVM, MenuSettingsVM, toChoicesVM()

### Community 48 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 49 - "Surveys.ts"
Cohesion: 0.19
Nodes (9): formatSlug(), slugField(), MenuCategories, HOUR_RE, common, options, questionBlocks, surveyResultsAccess (+1 more)

### Community 50 - "Booth.tsx"
Cohesion: 0.15
Nodes (20): decideVoiceAction(), dropVoicePhotoAction(), eraseVoiceAction(), STATUSES, voiceWordsAction(), Booth(), decide(), dropPhoto() (+12 more)

### Community 51 - "games/package.json"
Cohesion: 0.13
Nodes (16): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+8 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Shell.tsx"
Cohesion: 0.15
Nodes (23): CounterLayout(), metadata, viewport, badgesAction(), BadgeContext, Badges, FrameGate(), useBadges() (+15 more)

### Community 55 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 56 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 57 - "persian.ts"
Cohesion: 0.16
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, clamp(), Filter, FlavorMap() (+2 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.16
Nodes (17): First-party analytics (no cookies, GPC/DNT respected, retention purge), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, DailyStats (nightly rollup of raw events), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys), MenuItems visibility + soldOutOn (Tehran date) (+9 more)

### Community 59 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 60 - "Hall"
Cohesion: 0.24
Nodes (4): clear(), Guest, Hall, isReadyGame()

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 62 - "next.config.ts"
Cohesion: 0.29
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 63 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 64 - "holds"
Cohesion: 0.13
Nodes (20): SECURE_COOKIES, isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers() (+12 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+7 more)

### Community 67 - "gameToken.ts"
Cohesion: 0.23
Nodes (8): token(), until(), wait(), gamesSecret(), GuestClaims, sign(), signGuestToken(), verifyGuestToken()

### Community 68 - "proxy.ts"
Cohesion: 0.22
Nodes (11): defaultLocale, Locale, localeMeta, locales, sectionOfPath(), guestModeNow(), config, isEngineOwner() (+3 more)

### Community 69 - "engine/sections.ts"
Cohesion: 0.20
Nodes (15): manifest(), forcedOff(), CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode, Modes, Section (+7 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (29): metadata, RecordPage(), formatDuration(), fetchToken(), Cassette(), coil(), CORD_IN, DeskState (+21 more)

### Community 71 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.25
Nodes (7): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, نکته‌ها, پشتیبان

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.34
Nodes (9): Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA, Shift (+1 more)

### Community 74 - "reports/page.tsx"
Cohesion: 0.18
Nodes (13): dynamic, metadata, ReportsRoom(), Logbook, dayLabel(), DEVICE, fa(), faD() (+5 more)

### Community 75 - "main"
Cohesion: 0.36
Nodes (5): main(), setup.sh script, main(), retry(), update.sh script

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.15
Nodes (8): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "notes.ts"
Cohesion: 0.09
Nodes (35): tehranDate(), Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction() (+27 more)

### Community 81 - "route.tsx"
Cohesion: 0.11
Nodes (29): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+21 more)

### Community 82 - "MyCard.tsx"
Cohesion: 0.10
Nodes (27): dynamic, MePage(), metadata, announceCard(), CardFace(), ERRORS, MyCard(), Profile() (+19 more)

### Community 83 - "SailNav.tsx"
Cohesion: 0.08
Nodes (30): CARD_EVENT, CardHint, readCardHint(), CardStamp(), clockFa(), DAY_FA, hoursRows(), FooterRoom() (+22 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.21
Nodes (12): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Gramophone (record crate, persistent mini player), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), راهنمای کارکنان (Staff guide), اتاقک شنیدن (listening booth: voice moderation stamps), میز کار منو (menu workbench: category stamps, item cards, guest preview) (+4 more)

### Community 86 - "Dooz"
Cohesion: 0.29
Nodes (3): Dooz, DoozPlayer, isFull()

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 91 - "demo-voices.ts"
Cohesion: 0.12
Nodes (14): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+6 more)

### Community 93 - "SectionGate"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "TodayBoard.tsx"
Cohesion: 0.09
Nodes (29): normalizeFa(), searchKey(), toLatinDigits(), slugify(), FA, faWord(), haystack, latinWord() (+21 more)

### Community 95 - "QR card generator (npm run qr)"
Cohesion: 0.67
Nodes (3): QrCodes collection (table/poster codes for analytics), دفتر نظرها (surveys room: results, QR, Excel export), QR card generator (npm run qr)

### Community 97 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 99 - "access.ts"
Cohesion: 0.15
Nodes (16): guardFields(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf(), DAILY (+8 more)

### Community 102 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.18
Nodes (15): dynamic, EnginePage(), metadata, fa(), Grade, WatchDeck(), when, engineLog() (+7 more)

### Community 104 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 107 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 108 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 112 - "MenuHero.tsx"
Cohesion: 0.28
Nodes (5): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote()

### Community 113 - "ShopWindow.tsx"
Cohesion: 0.13
Nodes (18): ExitIcon(), Leave(), LogoutKey(), Pick, Shelf, Window, glide(), HOLDS (+10 more)

### Community 117 - "Voices.ts"
Cohesion: 0.15
Nodes (14): href(), JOURNAL_LISTS, revalidateSite(), SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf() (+6 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

### Community 827 - "@playwright/test"
Cohesion: 0.10
Nodes (11): pages, OWNED, codes, tag, adminApi(), BASE, isOn(), KEEPER (+3 more)

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 827 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `keys.ts`, `Gramophone.tsx`, `EngineRoom.tsx`, `Notebook.tsx`, `security.ts`, `members/server.ts`, `getPayloadClient`, `MenuDesk.tsx`, `jsonld.tsx`, `games.ts`, `TicketBooth.tsx`, `track`, `session.ts`, `WritingDesk.tsx`, `journal/[slug]/page.tsx`, `SeasonFeature.tsx`, `[locale]/page.tsx`, `ItemSheet.tsx`, `counter/me/page.tsx`, `faNum`, `toFaDigits`, `passes.ts`, `site.ts`, `counter/page.tsx`, `MenuExperience.tsx`, `src/constants.ts`, `engine/server.ts`, `[locale]/layout.tsx`, `react`, `Tapes.tsx`, `menu/queries.ts`, `Booth.tsx`, `Shell.tsx`, `fonts.ts`, `(payload)/layout.tsx`, `next.config.ts`, `proxy.ts`, `engine/sections.ts`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `reports/page.tsx`, `notes.ts`, `route.tsx`, `MyCard.tsx`, `SailNav.tsx`, `SectionGate`, `web/package.json`, `engine/page.tsx`, `MenuHero.tsx`, `ShopWindow.tsx`, `Voices.ts`, `serverErrors.ts`?**
  _High betweenness centrality (0.237) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `keys.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08953900709219859 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `keys.ts`, `Gramophone.tsx`, `EngineRoom.tsx`, `Notebook.tsx`, `MenuDesk.tsx`, `payload.ts`, `games.ts`, `TicketBooth.tsx`, `track`, `session.ts`, `WritingDesk.tsx`, `journal/[slug]/page.tsx`, `SeasonFeature.tsx`, `[locale]/page.tsx`, `ItemSheet.tsx`, `Browse.tsx`, `counter/me/page.tsx`, `faNum`, `toFaDigits`, `MenuExperience.tsx`, `src/constants.ts`, `[locale]/layout.tsx`, `Tapes.tsx`, `season.ts`, `menu/queries.ts`, `Booth.tsx`, `Shell.tsx`, `persian.ts`, `(payload)/layout.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Insights.tsx`, `notes.ts`, `route.tsx`, `MyCard.tsx`, `SailNav.tsx`, `TodayBoard.tsx`, `web/package.json`, `MenuHero.tsx`, `ShopWindow.tsx`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08583959899749373 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `keys.ts`, `Notebook.tsx`, `security.ts`, `members/server.ts`, `next`, `jsonld.tsx`, `payload.ts`, `TicketBooth.tsx`, `session.ts`, `journal/[slug]/page.tsx`, `[locale]/page.tsx`, `Browse.tsx`, `counter/me/page.tsx`, `toFaDigits`, `passes.ts`, `site.ts`, `counter/page.tsx`, `contracts/src/index.ts`, `engine/server.ts`, `[locale]/layout.tsx`, `season.ts`, `menu/queries.ts`, `Booth.tsx`, `Shell.tsx`, `SignboardRoom.tsx`, `notes.ts`, `route.tsx`, `engine/page.tsx`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._