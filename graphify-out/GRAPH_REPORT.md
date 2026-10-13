# Graph Report - abi-cafe  (2026-10-13)

## Corpus Check
- 401 files · ~213,290 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 65 file(s) not represented in the graph (top: .css 57, (none) 6, .example 2)

## Summary
- 2468 nodes · 6836 edges · 124 communities (102 shown, 22 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 103 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `db26d9b6`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- soundsLike.ts
- Gramophone.tsx
- next
- src/constants.ts
- security.ts
- RecordFlow.tsx
- getPayloadClient
- MyCard.tsx
- counter/page.tsx
- jsonld.tsx
- dependencies
- Browse.tsx
- TicketBooth.tsx
- [locale]/layout.tsx
- PricesRoom.tsx
- counter/actions.ts
- compilerOptions
- PageLoading
- WritingDesk.tsx
- Posts.ts
- MenuDesk.tsx
- [locale]/page.tsx
- Dooz
- preview-main.mjs
- passes.ts
- qr.ts
- payload.config.ts
- faNum
- members/server.ts
- surveys/queries.ts
- site.ts
- Tapes.tsx
- MenuExperience.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- CardStamp.tsx
- Shell.tsx
- react
- keys.ts
- @playwright/test
- ItemSheet.tsx
- fonts.ts
- menu/queries.ts
- trayStore.ts
- home/data.ts
- journal/[slug]/page.tsx
- server-only
- InstallApp.tsx
- seed.ts
- contracts/src/index.ts
- Hall
- dependencies
- contracts/package.json
- compilerOptions
- Booth.tsx
- devDependencies
- SailNav.tsx
- devDependencies
- CLAUDE.md (project instructions for Claude)
- scripts
- Architecture doc
- scripts
- session.ts
- کار تیمی (Team workflow guide)
- Logbook.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- اتاق‌ها (staff rooms, one per door)
- Dooz.ts
- AnalyticsTracker.tsx
- SurveyResults.tsx
- toFaDigits
- payload
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- games/package.json
- main
- migrations/index.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- SeasonFeature.tsx
- route.tsx
- games.ts
- SiteFooter.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- Hall.ts
- [locale]/menu/page.tsx
- setup-password.sh
- tokens/package.json
- next.config.ts
- demo-voices.ts
- backup.sh
- (payload)/layout.tsx
- persian.ts
- Voices.ts
- web/package.json
- MenuHero.tsx
- access.ts
- Notebook.tsx
- sfx.ts
- Three-stamp login sheet (phone, code, name/face)
- tokens/src/index.ts
- dotenv
- manifest.webmanifest/route.ts
- [locale]/not-found.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- @payloadcms/db-postgres
- collections.ts
- shot.mjs
- notes.ts
- install-git-hooks.sh
- persianText.ts
- proxy.ts

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 147 edges
2. `next` - 110 edges
3. `react` - 85 edges
4. `toFaDigits()` - 81 edges
5. `actor()` - 56 edges
6. `say()` - 52 edges
7. `payload` - 41 edges
8. `faNum()` - 40 edges
9. `holds()` - 39 edges
10. `logRoom()` - 36 edges

## Surprising Connections (you probably didn't know these)
- `Three-stamp login sheet (phone, code, name/face)` --conceptually_related_to--> `normalizeMobile()`  [INFERRED]
  docs/profiles-plan-fa.md → packages/contracts/src/members.ts
- `Privacy and consent (masked phone, audit-log, account delete)` --conceptually_related_to--> `maskMobile()`  [INFERRED]
  docs/profiles-plan-fa.md → packages/contracts/src/members.ts
- `CLAUDE.md (project instructions for Claude)` --references--> `actor()`  [EXTRACTED]
  CLAUDE.md → apps/web/src/modules/counter/rooms/server.ts
- `Access always checked on the server, not by hiding buttons` --references--> `actor()`  [INFERRED]
  docs/phase2-design-fa.md → apps/web/src/modules/counter/rooms/server.ts
- `Adding future modules (store, artists, events, membership)` --semantically_similar_to--> `Adding a staff area: key -> door -> room -> collection access`  [INFERRED] [semantically similar]
  docs/architecture.md → CLAUDE.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Shared hot-spot files requiring coordination** — apps_web_src_payload_config, apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_proxy, apps_web_next_config, docs_architecture_packages_tokens [EXTRACTED 1.00]
- **Blue Card login flow** — docs_profiles_plan_fa_three_stamp_login, docs_profiles_plan_fa_public_member_routes, docs_profiles_plan_fa_otp_requests, docs_profiles_plan_fa_member_sessions, docs_profiles_plan_fa_sms_otp_service [EXTRACTED 1.00]
- **Adding a staff area: key, door, room, actor guard** — apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_modules_counter_rooms_server_actor, claude_adding_area_procedure, docs_architecture_adding_future_modules, docs_phase2_design_fa_access_keys [INFERRED 0.85]
- **Today-only state that expires by Tehran date** — docs_phase2_design_fa_today_expiry_principle, docs_phase2_design_fa_menuitems_soldout, docs_phase2_design_fa_todayboard, docs_staff_guide_fa_chalkboard_room, apps_web_src_lib_tehran [INFERRED 0.85]

## Communities (124 total, 22 thin omitted)

### Community 0 - "soundsLike.ts"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "next"
Cohesion: 0.08
Nodes (43): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+35 more)

### Community 3 - "src/constants.ts"
Cohesion: 0.13
Nodes (25): getNotebook(), NoteSurvey, toDraft(), aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow (+17 more)

### Community 4 - "security.ts"
Cohesion: 0.09
Nodes (49): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+41 more)

### Community 5 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (29): metadata, RecordPage(), uploadWithProgress(), Cassette(), coil(), CORD_IN, DeskState, LIGHT (+21 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.14
Nodes (40): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, deleteCategoryAction() (+32 more)

### Community 7 - "MyCard.tsx"
Cohesion: 0.10
Nodes (27): dynamic, MePage(), metadata, announceCard(), CardFace(), ERRORS, MyCard(), Profile() (+19 more)

### Community 8 - "counter/page.tsx"
Cohesion: 0.11
Nodes (24): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+16 more)

### Community 9 - "jsonld.tsx"
Cohesion: 0.16
Nodes (23): AboutPage(), CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+15 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "Browse.tsx"
Cohesion: 0.17
Nodes (20): Browse(), Finding, getPublicVoices(), photoOf(), playCounts(), PublicVoice, anyHeard(), CALM (+12 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (34): SITE_URL, issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf() (+26 more)

### Community 13 - "[locale]/layout.tsx"
Cohesion: 0.19
Nodes (13): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), OG_IMAGE, getPriceRange (+5 more)

### Community 14 - "PricesRoom.tsx"
Cohesion: 0.13
Nodes (27): normalizeFa(), toLatinDigits(), slugify(), faMoney(), setShelfPricesAction(), PriceBook, PriceLine, PriceLog (+19 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.12
Nodes (36): forgetRate(), ActionResult, audit(), createPersonAction(), keeper(), loginAction(), normUsername(), PasswordResult (+28 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (32): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+24 more)

### Community 19 - "Posts.ts"
Cohesion: 0.18
Nodes (11): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+3 more)

### Community 20 - "MenuDesk.tsx"
Cohesion: 0.08
Nodes (44): CategoryDraft, CategoryDraftInput, deleteItemAction(), deleteShelfAction(), first(), ItemDraft, ItemDraftInput, money (+36 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.15
Nodes (16): HomePage(), revalidate, HomePicks(), Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART (+8 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.09
Nodes (35): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+27 more)

### Community 24 - "passes.ts"
Cohesion: 0.13
Nodes (23): dynamic, POST(), dynamic, GET(), dynamic, GamesPage(), metadata, cleanFa() (+15 more)

### Community 25 - "qr.ts"
Cohesion: 0.14
Nodes (13): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+5 more)

### Community 26 - "payload.config.ts"
Cohesion: 0.13
Nodes (11): Item, MEALS, GamePasses, MEDIA_KEYS, notifyVoiceTask, purgeAnalyticsTask, Media, dirname (+3 more)

### Community 27 - "faNum"
Cohesion: 0.11
Nodes (29): faNum(), Sheet(), Toast, reorderRecordsAction(), AddSheet(), Crate(), move(), RecordSheet() (+21 more)

### Community 28 - "members/server.ts"
Cohesion: 0.08
Nodes (38): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+30 more)

### Community 29 - "surveys/queries.ts"
Cohesion: 0.18
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 30 - "site.ts"
Cohesion: 0.10
Nodes (26): GET(), revalidate, GET(), revalidate, robots(), MenuPage(), globalChange(), lastChange() (+18 more)

### Community 31 - "Tapes.tsx"
Cohesion: 0.15
Nodes (22): formatDayMonth(), RowFace(), START, PhotoView(), seekVoice, setVoiceSteps(), toggleVoice(), Stage() (+14 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.14
Nodes (29): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+21 more)

### Community 33 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.19
Nodes (19): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), DailyStats (nightly rollup of raw events), در آبی (blue door login), امروز (staff home: greeting + doors for held keys) (+11 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "CardStamp.tsx"
Cohesion: 0.39
Nodes (5): CARD_EVENT, CardHint, readCardHint(), CardStamp(), MEMBER_HINT_COOKIE

### Community 36 - "Shell.tsx"
Cohesion: 0.12
Nodes (28): CounterLayout(), metadata, viewport, dynamic, LoginPage(), metadata, safeNext(), badgesAction() (+20 more)

### Community 37 - "react"
Cohesion: 0.12
Nodes (19): changePasswordAction(), LoginResult, setNameAction(), Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon() (+11 more)

### Community 38 - "keys.ts"
Cohesion: 0.11
Nodes (24): isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+16 more)

### Community 39 - "@playwright/test"
Cohesion: 0.10
Nodes (10): pages, codes, tag, adminApi(), BASE, KEEPER, ROOMS, setSeason() (+2 more)

### Community 40 - "ItemSheet.tsx"
Cohesion: 0.18
Nodes (23): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+15 more)

### Community 41 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 42 - "menu/queries.ts"
Cohesion: 0.10
Nodes (21): ChoiceGroupVM, Bean(), Cube(), ING, TasteMeter(), clamp(), Filter, FlavorMap() (+13 more)

### Community 43 - "trayStore.ts"
Cohesion: 0.19
Nodes (16): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+8 more)

### Community 44 - "home/data.ts"
Cohesion: 0.06
Nodes (62): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+54 more)

### Community 45 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (25): ArticlePage(), authorLd(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar(), BackIcon() (+17 more)

### Community 46 - "server-only"
Cohesion: 0.12
Nodes (30): asMedia(), MediaLike, ORIGIN, relativeUrl(), getStoryBody(), getWritingDesk(), idOf(), Sheet (+22 more)

### Community 47 - "InstallApp.tsx"
Cohesion: 0.33
Nodes (4): InstallPrompt, LABEL, busy(), ServiceWorker()

### Community 48 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 49 - "contracts/src/index.ts"
Cohesion: 0.07
Nodes (24): token(), until(), wait(), ANALYTICS_EVENTS, VOICE_MOODS, VOICE_THEMES, signGuestToken(), analyticsBatchSchema (+16 more)

### Community 51 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Booth.tsx"
Cohesion: 0.15
Nodes (15): Booth(), decide(), dropPhoto(), saveWords(), EraseButton(), MOOD_HEX, Pile, pileOf() (+7 more)

### Community 55 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 56 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 57 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 58 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (10): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+2 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "Architecture doc"
Cohesion: 0.16
Nodes (13): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+5 more)

### Community 61 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 62 - "session.ts"
Cohesion: 0.16
Nodes (18): dynamic, KeysPage(), metadata, logoutAction(), PersonVM, Door, doorsFor(), fa() (+10 more)

### Community 63 - "کار تیمی (Team workflow guide)"
Cohesion: 0.22
Nodes (8): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), کار تیمی (Team workflow guide), graphify setup (uv tool install graphifyy, graphify hook install merge driver), Shared hot-spot files (coordinate before editing), allowedDevOrigins for phone testing on LAN

### Community 64 - "Logbook.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.12
Nodes (16): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), PriceChanges (read-only price history), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export) (+8 more)

### Community 67 - "Dooz.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 68 - "AnalyticsTracker.tsx"
Cohesion: 0.70
Nodes (3): useSitePath(), AnalyticsTracker(), setSource()

### Community 69 - "SurveyResults.tsx"
Cohesion: 0.70
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 70 - "toFaDigits"
Cohesion: 0.12
Nodes (30): formatDuration(), toFaDigits(), flush(), getSource(), optedOut(), queue, sessionId(), track() (+22 more)

### Community 71 - "payload"
Cohesion: 0.13
Nodes (19): href(), formatSlug(), slugField(), JOURNAL_LISTS, revalidateSite(), Authors, group, JournalCategories (+11 more)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.25
Nodes (7): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, نکته‌ها, پشتیبان

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (9): Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA, Shift (+1 more)

### Community 74 - "games/package.json"
Cohesion: 0.13
Nodes (16): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+8 more)

### Community 75 - "main"
Cohesion: 0.38
Nodes (4): main(), setup.sh script, main(), update.sh script

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.15
Nodes (8): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "SeasonFeature.tsx"
Cohesion: 0.23
Nodes (14): Card(), houseCardClass, seasonCardClass, SeasonDress(), SeasonFeature(), SeasonLeft(), SeasonPick, SeasonTile() (+6 more)

### Community 81 - "route.tsx"
Cohesion: 0.14
Nodes (19): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+11 more)

### Community 82 - "games.ts"
Cohesion: 0.07
Nodes (45): Invite, JoinPage(), metadata, centre(), DoozState, DoozTable(), Player, Tag() (+37 more)

### Community 83 - "SiteFooter.tsx"
Cohesion: 0.20
Nodes (15): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+7 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "Hall.ts"
Cohesion: 0.19
Nodes (10): Guest, GuestT, HALL_CHANNEL, HallNotice, HallState, isReadyGame(), gamesSecret(), GuestClaims (+2 more)

### Community 86 - "[locale]/menu/page.tsx"
Cohesion: 0.15
Nodes (17): generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL, revalidate (+9 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "next.config.ts"
Cohesion: 0.29
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 91 - "demo-voices.ts"
Cohesion: 0.14
Nodes (13): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+5 more)

### Community 93 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 94 - "persian.ts"
Cohesion: 0.25
Nodes (5): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday

### Community 96 - "Voices.ts"
Cohesion: 0.21
Nodes (9): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+1 more)

### Community 97 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 98 - "MenuHero.tsx"
Cohesion: 0.29
Nodes (4): Daypart, LAYERS, TABLE_CUP, ChalkNote()

### Community 99 - "access.ts"
Cohesion: 0.14
Nodes (17): guardFields(), AnalyticsEvents, allow(), allowField(), nobody(), staffField(), userOf(), MenuChoices (+9 more)

### Community 100 - "Notebook.tsx"
Cohesion: 0.21
Nodes (12): setSurveyStatusAction(), DraftQuestion, QType, blankQ(), Builder(), dayOf(), MOOD_HEX, Notebook() (+4 more)

### Community 101 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 102 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 105 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 107 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 110 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 112 - "collections.ts"
Cohesion: 0.18
Nodes (9): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, VoicePhotos (+1 more)

### Community 130 - "notes.ts"
Cohesion: 0.09
Nodes (35): tehranDate(), Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction() (+27 more)

### Community 153 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 155 - "proxy.ts"
Cohesion: 0.24
Nodes (8): defaultLocale, Locale, localeMeta, locales, config, proxy(), withSessionHeaders(), i18n / RTL (Persian default locale, clean URLs, logical properties)

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **32 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+27 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 792 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Gramophone.tsx`, `notes.ts`, `security.ts`, `RecordFlow.tsx`, `getPayloadClient`, `MyCard.tsx`, `counter/page.tsx`, `jsonld.tsx`, `TicketBooth.tsx`, `[locale]/layout.tsx`, `PricesRoom.tsx`, `counter/actions.ts`, `WritingDesk.tsx`, `MenuDesk.tsx`, `[locale]/page.tsx`, `passes.ts`, `faNum`, `members/server.ts`, `surveys/queries.ts`, `site.ts`, `Tapes.tsx`, `MenuExperience.tsx`, `proxy.ts`, `CardStamp.tsx`, `Shell.tsx`, `react`, `ItemSheet.tsx`, `fonts.ts`, `menu/queries.ts`, `trayStore.ts`, `home/data.ts`, `journal/[slug]/page.tsx`, `server-only`, `SailNav.tsx`, `session.ts`, `Logbook.tsx`, `AnalyticsTracker.tsx`, `toFaDigits`, `payload`, `SeasonFeature.tsx`, `route.tsx`, `games.ts`, `SiteFooter.tsx`, `[locale]/menu/page.tsx`, `next.config.ts`, `(payload)/layout.tsx`, `web/package.json`, `MenuHero.tsx`, `Notebook.tsx`, `[locale]/not-found.tsx`?**
  _High betweenness centrality (0.233) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _32 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08583959899749373 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Gramophone.tsx`, `notes.ts`, `RecordFlow.tsx`, `getPayloadClient`, `MyCard.tsx`, `counter/page.tsx`, `Browse.tsx`, `TicketBooth.tsx`, `[locale]/layout.tsx`, `PricesRoom.tsx`, `counter/actions.ts`, `WritingDesk.tsx`, `MenuDesk.tsx`, `[locale]/page.tsx`, `faNum`, `site.ts`, `Tapes.tsx`, `MenuExperience.tsx`, `CardStamp.tsx`, `Shell.tsx`, `ItemSheet.tsx`, `menu/queries.ts`, `trayStore.ts`, `home/data.ts`, `journal/[slug]/page.tsx`, `InstallApp.tsx`, `Booth.tsx`, `SailNav.tsx`, `session.ts`, `AnalyticsTracker.tsx`, `SurveyResults.tsx`, `toFaDigits`, `SignboardRoom.tsx`, `Insights.tsx`, `SeasonFeature.tsx`, `games.ts`, `SiteFooter.tsx`, `(payload)/layout.tsx`, `web/package.json`, `MenuHero.tsx`, `Notebook.tsx`?**
  _High betweenness centrality (0.165) - this node is a cross-community bridge._
- **Should `next` be split into smaller, more focused modules?**
  _Cohesion score 0.0807909604519774 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `next`, `src/constants.ts`, `security.ts`, `notes.ts`, `jsonld.tsx`, `Browse.tsx`, `TicketBooth.tsx`, `[locale]/layout.tsx`, `PricesRoom.tsx`, `counter/actions.ts`, `MenuDesk.tsx`, `[locale]/page.tsx`, `passes.ts`, `faNum`, `members/server.ts`, `surveys/queries.ts`, `site.ts`, `Shell.tsx`, `react`, `menu/queries.ts`, `home/data.ts`, `journal/[slug]/page.tsx`, `server-only`, `session.ts`, `SignboardRoom.tsx`, `route.tsx`, `Notebook.tsx`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._