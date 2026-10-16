# Graph Report - Abi Cafe  (2026-10-16)

## Corpus Check
- 467 files · ~254,493 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 78 file(s) not represented in the graph (top: .css 66, (none) 7, .example 2)

## Summary
- 2863 nodes · 8008 edges · 151 communities (121 shown, 30 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1c07d73d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- passes.ts
- Gramophone.tsx
- SurveyRunner.tsx
- security.ts
- access.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SiteFooter.tsx
- sfx.ts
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
- TodayBoard.tsx
- PasswordForm.tsx
- getStaff
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Morning daily job (archive board, expire sold-out, roll up stats)
- keys.ts
- Posts.ts
- src/constants.ts
- members/collections.ts
- seed.ts
- [locale]/layout.tsx
- trayStore.ts
- route.tsx
- season.ts
- src/constants.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- persian.ts
- session.ts
- counter/actions.ts
- contracts/package.json
- compilerOptions
- Crate.tsx
- members/me/route.ts
- Browse.tsx
- engine.test.ts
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
- FlavorMap.tsx
- pwa.ts
- RecordFlow.tsx
- کار تیمی (Team workflow guide)
- اتاق‌ها (staff rooms, one per door)
- SignboardRoom.tsx
- useToast
- update.sh
- EngineRoom.tsx
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- llms.ts
- next.config.ts
- DoozTable.tsx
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
- site.ts
- SurveyResults.tsx
- player.ts
- Users.ts
- Never invent café facts (prices, address, hours)
- shot.mjs
- engine/page.tsx
- track
- qr.ts
- TasksRoom.tsx
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- proxy.ts
- @payloadcms/db-postgres
- migrations/index.ts
- engine/sections.ts
- Surveys.ts
- install.sh
- @playwright/test
- MenuHero.tsx
- games.ts
- menu/queries.ts
- SeasonFeature.tsx
- SailNav.tsx
- scripts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- install-git-hooks.sh
- AGENTS.md
- jalali.ts
- cdn-mode.sh
- engine-setup.sh
- config.ts
- devDependencies
- RichText.tsx
- tehranDate
- StaffNotes.ts
- tokens/src/index.ts
- SeasonLayer.tsx
- ref_node_crypto
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 160 edges
2. `next` - 125 edges
3. `toFaDigits()` - 96 edges
4. `react` - 94 edges
5. `actor()` - 60 edges
6. `say()` - 55 edges
7. `faNum()` - 47 edges
8. `payload` - 44 edges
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

## Communities (151 total, 30 thin omitted)

### Community 0 - "passes.ts"
Cohesion: 0.12
Nodes (22): token(), until(), wait(), dynamic, POST(), dynamic, GET(), cleanFa() (+14 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.13
Nodes (29): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+21 more)

### Community 2 - "SurveyRunner.tsx"
Cohesion: 0.08
Nodes (39): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSource(), FirstAsk(), HomeAsk(), Answers (+31 more)

### Community 3 - "security.ts"
Cohesion: 0.11
Nodes (19): dynamic, dynamic, GET(), PURPOSES, downsample(), dynamic, maxDuration, AudioContainer (+11 more)

### Community 4 - "access.ts"
Cohesion: 0.17
Nodes (14): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField() (+6 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (40): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+32 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (57): generateStaticParams(), getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, Story, CategoryDraft, CategoryDraftInput (+49 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (33): ArticlePage(), authorLd(), generateMetadata(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN (+25 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.18
Nodes (15): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+7 more)

### Community 9 - "sfx.ts"
Cohesion: 0.44
Nodes (8): audio(), beep(), clack(), click(), dialPulses(), dialTone(), lift(), tone()

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "games.ts"
Cohesion: 0.14
Nodes (21): Invite, GameGlyph(), clock, CLOSED, Countdown(), dayKey, HallView(), LineDot() (+13 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (31): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+23 more)

### Community 13 - "toFaDigits"
Cohesion: 0.11
Nodes (36): AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+28 more)

### Community 14 - "Tapes.tsx"
Cohesion: 0.09
Nodes (41): formatDayMonth(), formatDuration(), RowFace(), cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt() (+33 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.08
Nodes (23): Item, MEALS, AnalyticsEvents, Authors, group, JournalCategories, Tags, closed (+15 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (43): openStoryAction(), saveStoryAction(), Block, blockNode(), el(), FigureImage, imageOf(), Lex (+35 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.08
Nodes (33): dynamic, MePage(), metadata, avatarOf(), announceCard(), CARD_EVENT, CardHint, readCardHint() (+25 more)

### Community 20 - "menu/constants.ts"
Cohesion: 0.16
Nodes (15): formatSlug(), slugField(), MenuCategories, DAILY, MenuItems, recordPriceChanges(), DIET_TAGS, DietTag (+7 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.15
Nodes (17): generateMetadata(), HomePage(), revalidate, SeasonFeature(), HarborHero(), HERO_ART, SpotlightWall(), Daypart (+9 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.17
Nodes (25): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+17 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.09
Nodes (22): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, @colyseus/sdk (+14 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.11
Nodes (32): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+24 more)

### Community 26 - "counter/page.tsx"
Cohesion: 0.11
Nodes (29): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+21 more)

### Community 27 - "ShopWindow.tsx"
Cohesion: 0.14
Nodes (19): getShelf(), idOf(), Pick, SeasonSheet, Shelf, thumb(), Window, glide() (+11 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (29): Steam(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), Gauge(), ING (+21 more)

### Community 29 - "TodayBoard.tsx"
Cohesion: 0.09
Nodes (33): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), faNum() (+25 more)

### Community 30 - "PasswordForm.tsx"
Cohesion: 0.16
Nodes (16): LoginResult, PasswordResult, Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon(), NewLockIcon() (+8 more)

### Community 31 - "getStaff"
Cohesion: 0.43
Nodes (6): dynamic, LoginPage(), metadata, safeNext(), nowInTehran(), getStaff

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.13
Nodes (29): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+21 more)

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
Cohesion: 0.09
Nodes (39): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), dynamic, KeysPage(), metadata, dynamic, MePage(), metadata, badgesAction() (+31 more)

### Community 37 - "Posts.ts"
Cohesion: 0.20
Nodes (10): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+2 more)

### Community 38 - "src/constants.ts"
Cohesion: 0.20
Nodes (17): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+9 more)

### Community 39 - "members/collections.ts"
Cohesion: 0.22
Nodes (8): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, NAME_MAX

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "[locale]/layout.tsx"
Cohesion: 0.09
Nodes (29): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+21 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (19): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+11 more)

### Community 43 - "route.tsx"
Cohesion: 0.11
Nodes (26): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+18 more)

### Community 44 - "season.ts"
Cohesion: 0.20
Nodes (21): daysBetween(), JALALI_MONTHS, jalaliDayMonth(), toJalali(), toVM(), fa(), LENGTHS, SeasonDraft (+13 more)

### Community 45 - "src/constants.ts"
Cohesion: 0.10
Nodes (21): SLEEVE_TONES, Tracks, VoicePhotos, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+13 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (39): faMoney(), Desk, DeskCategory, DeskItem, DeskShelf, blank(), GAPS, ING (+31 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.07
Nodes (44): ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay() (+36 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.11
Nodes (16): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+8 more)

### Community 49 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, toLatinDigits(), weekday, slugify()

### Community 50 - "session.ts"
Cohesion: 0.07
Nodes (50): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+42 more)

### Community 51 - "counter/actions.ts"
Cohesion: 0.15
Nodes (31): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+23 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Crate.tsx"
Cohesion: 0.26
Nodes (13): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), AddSheet(), Crate(), move(), RecordSheet() (+5 more)

### Community 55 - "members/me/route.ts"
Cohesion: 0.16
Nodes (31): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+23 more)

### Community 56 - "Browse.tsx"
Cohesion: 0.15
Nodes (19): Browse(), Finding, START, playCounts(), PublicVoice, anyHeard(), CALM, inSection() (+11 more)

### Community 57 - "engine.test.ts"
Cohesion: 0.17
Nodes (11): engineConfigured(), OWNER(), sessionKey(), sign(), TOTP_SECRET(), unlockEngine(), base32(), totpAt() (+3 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (16): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "engine/server.ts"
Cohesion: 0.19
Nodes (22): lockAction(), SwitchResult, bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), Modes (+14 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "Hall.ts"
Cohesion: 0.17
Nodes (10): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+2 more)

### Community 63 - "revalidate.ts"
Cohesion: 0.16
Nodes (21): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+13 more)

### Community 64 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "reports/page.tsx"
Cohesion: 0.19
Nodes (13): dynamic, metadata, ReportsRoom(), getLogbook(), dayLabel(), DEVICE, fa(), faD() (+5 more)

### Community 68 - "FlavorMap.tsx"
Cohesion: 0.38
Nodes (5): clamp(), Filter, FlavorMap(), toPos(), FlavorMap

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
Cohesion: 0.18
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.34
Nodes (9): Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA, Shift (+1 more)

### Community 74 - "useToast"
Cohesion: 0.13
Nodes (23): photoIdOf(), removePhotoAction(), setPhotoAction(), ExitIcon(), Leave(), LogoutKey(), PhotoPicker(), square() (+15 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "EngineRoom.tsx"
Cohesion: 0.21
Nodes (14): setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf(), Lever() (+6 more)

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.11
Nodes (13): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, member-sessions (abi_member cookie, 180 days) (+5 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "llms.ts"
Cohesion: 0.21
Nodes (11): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 83 - "[locale]/games/page.tsx"
Cohesion: 0.22
Nodes (10): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+2 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (20): getMenu, fakeReq(), revalidateSite, runAfterChange(), ANALYTICS_EVENTS, analyticsEventSchema, answerValueSchema, GuestNameInput (+12 more)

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
Cohesion: 0.14
Nodes (12): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, gamesSecret() (+4 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 96 - "site.ts"
Cohesion: 0.19
Nodes (12): robots(), metadata, revalidate, VoicesPage(), cafeJsonLd(), DAY_MAP, ORG_ID, SITE_ID (+4 more)

### Community 97 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 98 - "player.ts"
Cohesion: 0.18
Nodes (19): AudioKind, el(), idle(), initial, listeners, nextTrack(), Playable, prevTrack() (+11 more)

### Community 99 - "Users.ts"
Cohesion: 0.16
Nodes (13): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+5 more)

### Community 103 - "engine/page.tsx"
Cohesion: 0.14
Nodes (18): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+10 more)

### Community 104 - "track"
Cohesion: 0.18
Nodes (15): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), optedOut(), queue (+7 more)

### Community 105 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 107 - "TasksRoom.tsx"
Cohesion: 0.10
Nodes (31): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+23 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 110 - "proxy.ts"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 113 - "engine/sections.ts"
Cohesion: 0.18
Nodes (14): manifest(), COUNTER_MODES, CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode, MODE_LABEL, SECTION_BY_ID (+6 more)

### Community 114 - "Surveys.ts"
Cohesion: 0.13
Nodes (22): getNotebook(), NoteSurvey, toDraft(), common, options, questionBlocks, surveyResultsAccess, Surveys (+14 more)

### Community 117 - "@playwright/test"
Cohesion: 0.11
Nodes (10): pages, codes, tag, adminApi(), BASE, isOn(), KEEPER, ROOMS (+2 more)

### Community 119 - "MenuHero.tsx"
Cohesion: 0.24
Nodes (6): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote(), react-dom

### Community 123 - "games.ts"
Cohesion: 0.16
Nodes (14): claim(), Door(), go(), ERRORS, GuestPass, AVATARS, AvatarSlug, GAMES (+6 more)

### Community 124 - "menu/queries.ts"
Cohesion: 0.20
Nodes (11): everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap(), getMenu() (+3 more)

### Community 125 - "SeasonFeature.tsx"
Cohesion: 0.20
Nodes (14): ChoiceGroupVM, Card(), seasonCardClass, SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two() (+6 more)

### Community 126 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 127 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 133 - "jalali.ts"
Cohesion: 0.35
Nodes (13): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+5 more)

### Community 137 - "config.ts"
Cohesion: 0.22
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 138 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 139 - "RichText.tsx"
Cohesion: 0.21
Nodes (9): Embed(), parseEmbed(), Provider, BlockNode, converters(), FigureFields, GalleryFields, QAFields (+1 more)

### Community 140 - "tehranDate"
Cohesion: 0.23
Nodes (9): addMonths(), monthsRange(), tehranDate(), lastYear, MORE, now, OFF, setSeason() (+1 more)

### Community 142 - "StaffNotes.ts"
Cohesion: 0.29
Nodes (8): isStaff(), publishedOrStaff(), ownMarks(), readMine(), StaffNoteMarks, StaffNotes, NOTE_DETAIL_MAX, NOTE_TEXT_MAX

### Community 143 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 145 - "ref_node_crypto"
Cohesion: 0.33
Nodes (3): qrcode, bytes, require

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 905 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **30 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `session.ts` to `passes.ts`, `Gramophone.tsx`, `SurveyRunner.tsx`, `security.ts`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `config.ts`, `TicketBooth.tsx`, `toFaDigits`, `Tapes.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `counter/page.tsx`, `ShopWindow.tsx`, `ItemSheet.tsx`, `PasswordForm.tsx`, `getStaff`, `MenuExperience.tsx`, `keys.ts`, `src/constants.ts`, `[locale]/layout.tsx`, `trayStore.ts`, `route.tsx`, `MenuDesk.tsx`, `counter/actions.ts`, `Crate.tsx`, `engine/server.ts`, `web/package.json`, `revalidate.ts`, `reports/page.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `useToast`, `EngineRoom.tsx`, `next.config.ts`, `[locale]/games/page.tsx`, `(payload)/layout.tsx`, `SectionGate.tsx`, `serverErrors.ts`, `site.ts`, `engine/page.tsx`, `track`, `TasksRoom.tsx`, `proxy.ts`, `engine/sections.ts`, `MenuHero.tsx`, `menu/queries.ts`, `SeasonFeature.tsx`, `SailNav.tsx`?**
  _High betweenness centrality (0.255) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `passes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12433862433862433 - nodes in this community are weakly interconnected._
- **Why does `react` connect `[locale]/layout.tsx` to `Gramophone.tsx`, `SurveyRunner.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `RichText.tsx`, `TicketBooth.tsx`, `games.ts`, `Tapes.tsx`, `SeasonLayer.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `Brand.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `counter/page.tsx`, `ShopWindow.tsx`, `ItemSheet.tsx`, `TodayBoard.tsx`, `PasswordForm.tsx`, `MenuExperience.tsx`, `keys.ts`, `src/constants.ts`, `trayStore.ts`, `route.tsx`, `MenuDesk.tsx`, `Booth.tsx`, `session.ts`, `counter/actions.ts`, `Crate.tsx`, `Browse.tsx`, `web/package.json`, `FlavorMap.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `useToast`, `EngineRoom.tsx`, `Insights.tsx`, `llms.ts`, `DoozTable.tsx`, `(payload)/layout.tsx`, `SurveyResults.tsx`, `player.ts`, `engine/page.tsx`, `track`, `TasksRoom.tsx`, `MenuHero.tsx`, `games.ts`, `SeasonFeature.tsx`, `SailNav.tsx`?**
  _High betweenness centrality (0.158) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1265597147950089 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `passes.ts`, `SurveyRunner.tsx`, `security.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `TicketBooth.tsx`, `toFaDigits`, `WritingDesk.tsx`, `[locale]/page.tsx`, `PricesRoom.tsx`, `ShopWindow.tsx`, `getStaff`, `keys.ts`, `route.tsx`, `Booth.tsx`, `session.ts`, `counter/actions.ts`, `Crate.tsx`, `members/me/route.ts`, `Browse.tsx`, `engine.test.ts`, `engine/server.ts`, `reports/page.tsx`, `SignboardRoom.tsx`, `useToast`, `llms.ts`, `site.ts`, `engine/page.tsx`, `TasksRoom.tsx`, `Surveys.ts`, `menu/queries.ts`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._