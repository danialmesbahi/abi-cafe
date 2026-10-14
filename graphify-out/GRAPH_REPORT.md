# Graph Report - abi-cafe  (2026-10-14)

## Corpus Check
- 452 files · ~237,988 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 71 file(s) not represented in the graph (top: .css 61, (none) 7, .example 2)

## Summary
- 2752 nodes · 7675 edges · 141 communities (117 shown, 24 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 103 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dba59895`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- access.ts
- Gramophone.tsx
- EngineRoom.tsx
- Tapes.tsx
- security.ts
- members/server.ts
- getPayloadClient
- menu/queries.ts
- Logbook.tsx
- apps_web_src_payload_types
- dependencies
- games.ts
- TicketBooth.tsx
- counter/page.tsx
- keys.ts
- site.ts
- compilerOptions
- PageLoading
- WritingDesk.tsx
- notes.ts
- counter/actions.ts
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- site/doors.ts
- faNum
- ItemSheet.tsx
- gameToken.ts
- Shell.tsx
- menu/actions.ts
- pwa.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- proxy.ts
- engine/sections.ts
- Hall
- toFaDigits
- @playwright/test
- members/me/route.ts
- llms.ts
- trayStore.ts
- journal/[slug]/page.tsx
- home/data.ts
- counter/me/page.tsx
- TasksRoom.tsx
- Booth.tsx
- seed.ts
- holds
- next
- contracts/src/index.ts
- contracts/package.json
- compilerOptions
- route.tsx
- devDependencies
- SailNav.tsx
- react
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- src/constants.ts
- (payload)/layout.tsx
- SeasonFeature.tsx
- passes.ts
- Voices.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- Users.ts
- engine/server.ts
- persian.ts
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- boot.ts
- update.sh
- live.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- Hall.ts
- payload.config.ts
- MyCard.tsx
- [locale]/layout.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- next.config.ts
- payload
- setup-password.sh
- tokens/package.json
- matchScore
- SiteFooter.tsx
- backup.sh
- SectionGate
- ping/route.ts
- server-only
- MenuDesk.tsx
- web/package.json
- qr.ts
- Dooz
- PricesRoom.tsx
- Notebook.tsx
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- persianText.ts
- اتاق‌ها (staff rooms, one per door)
- config.ts
- dependencies
- devDependencies
- SurveyResults.tsx
- migrations/index.ts
- counter/layout.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- install.sh script
- track
- Morning daily job (archive board, expire sold-out, roll up stats)
- fonts.ts
- LogoutKey.tsx
- serverErrors.ts
- scripts
- @payloadcms/db-postgres
- dotenv
- install-git-hooks.sh
- cdn-mode.sh
- engine-setup.sh
- shot.mjs
- demo-voices.ts
- [locale]/menu/page.tsx
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 155 edges
2. `next` - 121 edges
3. `react` - 89 edges
4. `toFaDigits()` - 83 edges
5. `actor()` - 57 edges
6. `say()` - 52 edges
7. `payload` - 44 edges
8. `faNum()` - 42 edges
9. `holds()` - 38 edges
10. `logRoom()` - 36 edges

## Surprising Connections (you probably didn't know these)
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Nothing fabricated is published`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Communities (141 total, 24 thin omitted)

### Community 0 - "access.ts"
Cohesion: 0.20
Nodes (11): guardFields(), allowField(), holdsWorking(), publishedOrStaff(), staffField(), userOf(), KeyHolder, MenuChoices (+3 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "EngineRoom.tsx"
Cohesion: 0.19
Nodes (14): setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf(), Lever() (+6 more)

### Community 3 - "Tapes.tsx"
Cohesion: 0.10
Nodes (39): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+31 more)

### Community 4 - "security.ts"
Cohesion: 0.08
Nodes (52): dynamic, POST(), deviceOf(), dynamic, POST(), dynamic, MISSES, POST() (+44 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (42): SignIn(), send(), verify(), codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac() (+34 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.14
Nodes (40): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, getStoryBody() (+32 more)

### Community 7 - "menu/queries.ts"
Cohesion: 0.16
Nodes (14): ChoiceGroupVM, DIET_TAGS, DietTag, Emblem, EMBLEMS, HOUR_RE, Ink, INKS (+6 more)

### Community 8 - "Logbook.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 9 - "apps_web_src_payload_types"
Cohesion: 0.19
Nodes (20): AboutPage(), CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+12 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (42): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+34 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 13 - "counter/page.tsx"
Cohesion: 0.15
Nodes (16): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+8 more)

### Community 14 - "keys.ts"
Cohesion: 0.25
Nodes (7): KEY_NAMES, KEYS, LEGACY_ROLE_KEYS, PresetName, PRESETS, RINGS, TAG_INKS

### Community 15 - "site.ts"
Cohesion: 0.19
Nodes (10): metadata, revalidate, VoicesPage(), DAY_MAP, ORG_ID, SITE_ID, SITE_URL, getPublicVoices() (+2 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (33): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+25 more)

### Community 19 - "notes.ts"
Cohesion: 0.15
Nodes (17): dynamic, metadata, TodayRoom(), tehranDate(), tehranDayLine(), Board, BoardCategory, BoardItem (+9 more)

### Community 20 - "counter/actions.ts"
Cohesion: 0.10
Nodes (46): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction() (+38 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (20): generateMetadata(), HomePage(), revalidate, SeasonFeature(), EMBLEM_ART, Daypart, daypartNow(), GREETING (+12 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.20
Nodes (20): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+12 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (16): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+8 more)

### Community 25 - "site/doors.ts"
Cohesion: 0.16
Nodes (19): dynamic, GET(), Carried, carriedCookies(), CARRY, cookieOptions(), doorHeaders, doorsOf() (+11 more)

### Community 26 - "faNum"
Cohesion: 0.09
Nodes (37): glide(), HOLDS, label(), SectionOrder(), Picker(), ShopWindow(), faNum(), Sheet() (+29 more)

### Community 27 - "ItemSheet.tsx"
Cohesion: 0.22
Nodes (10): CupDiagram(), Steam(), DieCard(), ItemSheet(), TAG_LABEL, closeIcon, useFold(), artStamps (+2 more)

### Community 28 - "gameToken.ts"
Cohesion: 0.26
Nodes (7): token(), until(), wait(), GuestClaims, sign(), signGuestToken(), verifyGuestToken()

### Community 29 - "Shell.tsx"
Cohesion: 0.13
Nodes (29): badgesAction(), BadgeContext, Badges, FrameGate(), useBadges(), PersonVM, Now, nowInTehran() (+21 more)

### Community 30 - "menu/actions.ts"
Cohesion: 0.10
Nodes (26): CategoryDraft, CategoryDraftInput, deleteShelfAction(), first(), ItemDraft, ItemDraftInput, money, reorderCategoriesAction() (+18 more)

### Community 31 - "pwa.ts"
Cohesion: 0.23
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.12
Nodes (27): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+19 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.15
Nodes (12): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off) (+4 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "proxy.ts"
Cohesion: 0.29
Nodes (10): sectionOfPath(), ensureEngine(), guestMode(), guestModeNow(), snapshot, config, isEngineOwner(), PAGE_HEADERS (+2 more)

### Community 36 - "engine/sections.ts"
Cohesion: 0.17
Nodes (17): SwitchResult, COUNTER_MODES, CounterMode, GUEST_MODES, GuestMode, MODE_LABEL, Modes, Section (+9 more)

### Community 37 - "Hall"
Cohesion: 0.24
Nodes (4): clear(), Guest, Hall, isReadyGame()

### Community 38 - "toFaDigits"
Cohesion: 0.16
Nodes (22): metadata, RecordPage(), formatDuration(), toFaDigits(), Question(), analyse(), fetchToken(), peaksFromLevels() (+14 more)

### Community 39 - "@playwright/test"
Cohesion: 0.10
Nodes (11): pages, OWNED, codes, tag, adminApi(), BASE, isOn(), KEEPER (+3 more)

### Community 40 - "members/me/route.ts"
Cohesion: 0.21
Nodes (16): DELETE(), dynamic, GET(), POST(), dynamic, MePage(), metadata, cleanFa() (+8 more)

### Community 41 - "llms.ts"
Cohesion: 0.13
Nodes (22): GET(), revalidate, GET(), revalidate, manifest(), robots(), MenuPage(), everything() (+14 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.25
Nodes (16): Tray(), addToTray(), clearTray(), empty, lines, listeners, load(), save() (+8 more)

### Community 43 - "journal/[slug]/page.tsx"
Cohesion: 0.08
Nodes (41): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+33 more)

### Community 44 - "home/data.ts"
Cohesion: 0.07
Nodes (58): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+50 more)

### Community 45 - "counter/me/page.tsx"
Cohesion: 0.11
Nodes (25): dynamic, LoginPage(), metadata, safeNext(), dynamic, MePage(), metadata, LoginResult (+17 more)

### Community 46 - "TasksRoom.tsx"
Cohesion: 0.11
Nodes (27): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+19 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.10
Nodes (29): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), day, Detail(), EraseButton() (+21 more)

### Community 48 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 49 - "holds"
Cohesion: 0.12
Nodes (18): isStaff(), ownerOrKeeper(), StaffPhotos, selfOrKeeper(), holds(), group, hidden(), MemberCodes (+10 more)

### Community 50 - "next"
Cohesion: 0.08
Nodes (44): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+36 more)

### Community 51 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (19): analyticsBatchSchema, analyticsEventSchema, answerValueSchema, DOOR_LIMITS, DoorSpare, doorSpareSchema, GuestNameInput, guestNameSchema (+11 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "route.tsx"
Cohesion: 0.21
Nodes (14): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+6 more)

### Community 55 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 56 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 57 - "react"
Cohesion: 0.20
Nodes (5): metadata, NotFound(), ErrorWatch(), TrackNotFound(), react

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "src/constants.ts"
Cohesion: 0.11
Nodes (29): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), PublicQuestion, aggregateSurvey(), answersOf() (+21 more)

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 62 - "SeasonFeature.tsx"
Cohesion: 0.23
Nodes (12): Card(), houseCardClass, seasonCardClass, SeasonDress(), SeasonLeft(), SeasonPick, SeasonTile(), two() (+4 more)

### Community 63 - "passes.ts"
Cohesion: 0.11
Nodes (23): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+15 more)

### Community 64 - "Voices.ts"
Cohesion: 0.19
Nodes (10): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, fakeReq(), revalidateSite (+2 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+7 more)

### Community 67 - "Users.ts"
Cohesion: 0.13
Nodes (18): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+10 more)

### Community 68 - "engine/server.ts"
Cohesion: 0.21
Nodes (15): lockAction(), device(), engineConfigured(), lockEngine(), log(), OWNER(), same(), SESSION_MINUTES (+7 more)

### Community 69 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), weekday, slugify()

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (25): Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW, LABEL_STEPS (+17 more)

### Community 71 - "Architecture doc"
Cohesion: 0.20
Nodes (8): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, i18n / RTL (Persian default locale, clean URLs, logical properties), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "boot.ts"
Cohesion: 0.29
Nodes (11): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, loadEngine(), readStoredModes() (+3 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): main(), setup.sh script, setvar(), two-doors.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "live.ts"
Cohesion: 0.31
Nodes (9): dynamic, GET(), bumpLive(), g, KEY, LiveState, liveVersion(), newTehranDay() (+1 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "Hall.ts"
Cohesion: 0.18
Nodes (13): DoozState, PlayerT, Seat, canPlay(), LINES, Mark, winningLine(), GuestT (+5 more)

### Community 81 - "payload.config.ts"
Cohesion: 0.09
Nodes (19): Item, MEALS, AnalyticsEvents, Posts, closed, EngineLog, EngineRoom, GamePasses (+11 more)

### Community 82 - "MyCard.tsx"
Cohesion: 0.11
Nodes (20): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, Profile() (+12 more)

### Community 83 - "[locale]/layout.tsx"
Cohesion: 0.18
Nodes (13): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), OG_IMAGE, KEPT (+5 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "next.config.ts"
Cohesion: 0.25
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 86 - "payload"
Cohesion: 0.10
Nodes (24): href(), formatSlug(), slugField(), JOURNAL_LISTS, revalidateSite(), warmPage(), Authors, group (+16 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "matchScore"
Cohesion: 0.22
Nodes (12): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond, capp (+4 more)

### Community 91 - "SiteFooter.tsx"
Cohesion: 0.17
Nodes (16): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+8 more)

### Community 93 - "SectionGate"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "server-only"
Cohesion: 0.33
Nodes (10): getWritingDesk(), idOf(), Sheet, DeskImage, getDesk(), toDeskImage(), CrateRecord, getCrate() (+2 more)

### Community 96 - "MenuDesk.tsx"
Cohesion: 0.08
Nodes (30): faMoney(), Desk, DeskCategory, DeskItem, ING, INK_HEX, ItemPanel(), remove() (+22 more)

### Community 97 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 98 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 99 - "Dooz"
Cohesion: 0.29
Nodes (3): Dooz, DoozPlayer, isFull()

### Community 100 - "PricesRoom.tsx"
Cohesion: 0.11
Nodes (33): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing() (+25 more)

### Community 101 - "Notebook.tsx"
Cohesion: 0.24
Nodes (10): saveSurveyAction(), toBlocks(), blankQ(), Builder(), dayOf(), Notebook(), setStatus(), pct() (+2 more)

### Community 102 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.16
Nodes (17): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+9 more)

### Community 104 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.20
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 107 - "config.ts"
Cohesion: 0.29
Nodes (7): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource()

### Community 108 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 109 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 110 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 112 - "counter/layout.tsx"
Cohesion: 0.13
Nodes (15): CounterLayout(), metadata, viewport, dynamic, swUrl(), AppFeel(), isWords(), DoorKey() (+7 more)

### Community 113 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 117 - "track"
Cohesion: 0.09
Nodes (29): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), flush() (+21 more)

### Community 119 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 122 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 124 - "LogoutKey.tsx"
Cohesion: 0.60
Nodes (5): ExitIcon(), Leave(), LogoutKey(), useDialog(), react-dom

### Community 126 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 130 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 139 - "demo-voices.ts"
Cohesion: 0.11
Nodes (16): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+8 more)

### Community 164 - "[locale]/menu/page.tsx"
Cohesion: 0.12
Nodes (21): generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL, revalidate, metadata (+13 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 866 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Gramophone.tsx`, `EngineRoom.tsx`, `Tapes.tsx`, `security.ts`, `members/server.ts`, `getPayloadClient`, `Logbook.tsx`, `apps_web_src_payload_types`, `TicketBooth.tsx`, `counter/page.tsx`, `site.ts`, `WritingDesk.tsx`, `notes.ts`, `counter/actions.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `site/doors.ts`, `faNum`, `ItemSheet.tsx`, `Shell.tsx`, `menu/actions.ts`, `MenuExperience.tsx`, `proxy.ts`, `engine/sections.ts`, `[locale]/menu/page.tsx`, `toFaDigits`, `members/me/route.ts`, `llms.ts`, `journal/[slug]/page.tsx`, `counter/me/page.tsx`, `TasksRoom.tsx`, `route.tsx`, `SailNav.tsx`, `react`, `(payload)/layout.tsx`, `SeasonFeature.tsx`, `passes.ts`, `engine/server.ts`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `MyCard.tsx`, `[locale]/layout.tsx`, `next.config.ts`, `payload`, `SiteFooter.tsx`, `SectionGate`, `MenuDesk.tsx`, `web/package.json`, `Notebook.tsx`, `engine/page.tsx`, `config.ts`, `counter/layout.tsx`, `track`, `fonts.ts`, `serverErrors.ts`?**
  _High betweenness centrality (0.225) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08583959899749373 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Gramophone.tsx`, `EngineRoom.tsx`, `Tapes.tsx`, `getPayloadClient`, `games.ts`, `TicketBooth.tsx`, `WritingDesk.tsx`, `counter/actions.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `faNum`, `ItemSheet.tsx`, `Shell.tsx`, `menu/actions.ts`, `MenuExperience.tsx`, `[locale]/menu/page.tsx`, `toFaDigits`, `trayStore.ts`, `journal/[slug]/page.tsx`, `home/data.ts`, `counter/me/page.tsx`, `TasksRoom.tsx`, `Booth.tsx`, `next`, `SailNav.tsx`, `(payload)/layout.tsx`, `SeasonFeature.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Insights.tsx`, `MyCard.tsx`, `[locale]/layout.tsx`, `SiteFooter.tsx`, `MenuDesk.tsx`, `web/package.json`, `PricesRoom.tsx`, `Notebook.tsx`, `engine/page.tsx`, `config.ts`, `SurveyResults.tsx`, `counter/layout.tsx`, `track`, `LogoutKey.tsx`?**
  _High betweenness centrality (0.139) - this node is a cross-community bridge._
- **Should `Tapes.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.102322206095791 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `Tapes.tsx`, `security.ts`, `members/server.ts`, `menu/queries.ts`, `apps_web_src_payload_types`, `TicketBooth.tsx`, `site.ts`, `WritingDesk.tsx`, `notes.ts`, `counter/actions.ts`, `[locale]/page.tsx`, `faNum`, `Shell.tsx`, `menu/actions.ts`, `[locale]/menu/page.tsx`, `members/me/route.ts`, `llms.ts`, `journal/[slug]/page.tsx`, `home/data.ts`, `counter/me/page.tsx`, `TasksRoom.tsx`, `Booth.tsx`, `next`, `src/constants.ts`, `passes.ts`, `engine/server.ts`, `SignboardRoom.tsx`, `boot.ts`, `[locale]/layout.tsx`, `server-only`, `PricesRoom.tsx`, `Notebook.tsx`, `engine/page.tsx`, `track`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._