# Graph Report - Abi Cafe  (2026-10-17)

## Corpus Check
- 476 files · ~262,979 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 79 file(s) not represented in the graph (top: .css 67, (none) 7, .example 2)

## Summary
- 2945 nodes · 8237 edges · 150 communities (123 shown, 27 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 103 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ffe1c419`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- passes.ts
- Gramophone.tsx
- PhoneCorner.tsx
- ShopWindow.tsx
- find.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SailNav.tsx
- counter/me/page.tsx
- dependencies
- games.ts
- TicketBooth.tsx
- toFaDigits
- counter/page.tsx
- payload.config.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- payload
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- PricesRoom.tsx
- Shell.tsx
- Tapes.tsx
- ItemSheet.tsx
- faNum
- PasswordForm.tsx
- route.tsx
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- اتاق‌ها (staff rooms, one per door)
- keys.ts
- [locale]/layout.tsx
- games.spec.ts
- SailNav.tsx
- seed.ts
- fonts.ts
- trayStore.ts
- seo-round2.test.ts
- toFaDigits
- Voices.ts
- MenuDesk.tsx
- Booth.tsx
- voice.spec.ts
- views.tsx
- requireStaff
- KeyBoard.tsx
- contracts/package.json
- compilerOptions
- menu/queries.ts
- security.ts
- Notebook.tsx
- gameToken.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- counter/layout.tsx
- web/package.json
- Dooz.ts
- revalidate.ts
- StaffNotes.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- reports/page.tsx
- persian.ts
- pwa.ts
- RecordFlow.tsx
- کار تیمی (Team workflow guide)
- ItemRow.tsx
- SignboardRoom.tsx
- Crate.tsx
- update.sh
- EngineRoom.tsx
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- site.ts
- next.config.ts
- [locale]/games/page.tsx
- Users.ts
- next
- contracts/src/index.ts
- (payload)/layout.tsx
- setup-password.sh
- tokens/package.json
- demo-voices.ts
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- dotenv
- sitemap.ts
- TasksRoom.tsx
- ref_vitest
- members/collections.ts
- formatPrice
- devDependencies
- engine/page.tsx
- shot.mjs
- qr.ts
- session.ts
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- state.ts
- migrations/index.ts
- @payloadcms/db-postgres
- boot.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- install.sh
- @playwright/test
- engine/server.ts
- footerPages.ts
- menu/constants.ts
- import-music.ts
- tokens/src/index.ts
- dependencies
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- Posts.ts
- install-git-hooks.sh
- AGENTS.md
- qrcode
- cdn-mode.sh
- engine-setup.sh
- SurveyRunner.tsx
- serverErrors.ts
- Dooz
- devDependencies
- scripts
- LiveRefresh.tsx
- Three-stamp login sheet (phone, code, name/face)
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 160 edges
2. `next` - 126 edges
3. `toFaDigits()` - 101 edges
4. `react` - 96 edges
5. `actor()` - 60 edges
6. `say()` - 55 edges
7. `faNum()` - 50 edges
8. `payload` - 44 edges
9. `MenuDesk()` - 41 edges
10. `holds()` - 38 edges

## Surprising Connections (you probably didn't know these)
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Room actions re-check keys server-side and write via Local API with overrideAccess:false`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → docs/architecture.md

## Import Cycles
- None detected.

## Communities (150 total, 27 thin omitted)

### Community 0 - "passes.ts"
Cohesion: 0.15
Nodes (20): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+12 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (27): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+19 more)

### Community 3 - "ShopWindow.tsx"
Cohesion: 0.15
Nodes (17): daysBetween(), saveWindowAction(), getShelf(), idOf(), Pick, Shelf, thumb(), Window (+9 more)

### Community 4 - "find.ts"
Cohesion: 0.11
Nodes (24): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), pickShelf() (+16 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (31): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar (+23 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.11
Nodes (56): getPayloadClient, tehranDate(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction(), first() (+48 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (26): ArticlePage(), authorLd(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), MediaLike, formatDate(), ArticleBar() (+18 more)

### Community 8 - "SailNav.tsx"
Cohesion: 0.18
Nodes (16): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+8 more)

### Community 9 - "counter/me/page.tsx"
Cohesion: 0.14
Nodes (19): dynamic, MePage(), metadata, ExitIcon(), Leave(), LogoutKey(), Door, doorsFor() (+11 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (41): Invite, GamePasses, centre(), DoozState, DoozTable(), Player, Tag(), claim() (+33 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (33): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+25 more)

### Community 13 - "toFaDigits"
Cohesion: 0.16
Nodes (25): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+17 more)

### Community 14 - "counter/page.tsx"
Cohesion: 0.15
Nodes (16): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+8 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.10
Nodes (18): Item, MEALS, AnalyticsEvents, Authors, group, JournalCategories, Tags, closed (+10 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (33): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+25 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.07
Nodes (39): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+31 more)

### Community 20 - "payload"
Cohesion: 0.13
Nodes (19): guardFields(), allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField(), userOf() (+11 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.06
Nodes (48): generateMetadata(), HomePage(), revalidate, metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams() (+40 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.19
Nodes (18): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+10 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.05
Nodes (61): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), cleanHandle() (+53 more)

### Community 24 - "games/package.json"
Cohesion: 0.13
Nodes (16): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+8 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.11
Nodes (31): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices (+23 more)

### Community 26 - "Shell.tsx"
Cohesion: 0.15
Nodes (24): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+16 more)

### Community 27 - "Tapes.tsx"
Cohesion: 0.10
Nodes (40): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+32 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.10
Nodes (33): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), Dots(), DownIcon(), flagOf() (+25 more)

### Community 29 - "faNum"
Cohesion: 0.14
Nodes (20): faNum(), Board, BoardItem, AnnounceSheet(), Entry, Group, IDEAS, initial() (+12 more)

### Community 30 - "PasswordForm.tsx"
Cohesion: 0.15
Nodes (18): LoginResult, PasswordResult, setNameAction(), Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon() (+10 more)

### Community 31 - "route.tsx"
Cohesion: 0.25
Nodes (13): asset(), Card, cardFor(), drawable(), GET(), Words(), generateMetadata(), MEAL_LABEL (+5 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.11
Nodes (29): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+21 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off) (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.11
Nodes (20): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), DailyStats (nightly rollup of raw events), SiteSettings hoursExceptions (closures, special hours), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats) (+12 more)

### Community 36 - "keys.ts"
Cohesion: 0.13
Nodes (18): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, PersonVM, onThisSite() (+10 more)

### Community 37 - "[locale]/layout.tsx"
Cohesion: 0.15
Nodes (15): generateMetadata(), SiteLayout(), viewport, metadata, NotFound(), isLocale(), websiteJsonLd(), OG_IMAGE (+7 more)

### Community 38 - "games.spec.ts"
Cohesion: 0.16
Nodes (7): codes, phone(), tag, BASE, KEEPER, ROOMS, @axe-core/playwright

### Community 39 - "SailNav.tsx"
Cohesion: 0.16
Nodes (13): defaultLocale, useSitePath(), AnalyticsTracker(), setSource(), HeaderShell(), NAV, NavKey, Move (+5 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (19): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+11 more)

### Community 43 - "seo-round2.test.ts"
Cohesion: 0.13
Nodes (17): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+9 more)

### Community 44 - "toFaDigits"
Cohesion: 0.10
Nodes (43): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+35 more)

### Community 45 - "Voices.ts"
Cohesion: 0.15
Nodes (12): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+4 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (45): faMoney(), DeskShelf, blank(), Filters, GAPS, Has(), HasIcon, hourFa() (+37 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.11
Nodes (25): ago(), Bars(), Booth(), decide(), dropPhoto(), saveWords(), byDay(), day (+17 more)

### Community 48 - "voice.spec.ts"
Cohesion: 0.22
Nodes (5): call(), created, photoFile, speak(), vite-tsconfig-paths

### Community 49 - "views.tsx"
Cohesion: 0.18
Nodes (16): Desk, DeskCategory, DeskItem, BadgesView(), clamp(), FlavorView(), at(), Hours() (+8 more)

### Community 50 - "requireStaff"
Cohesion: 0.08
Nodes (38): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+30 more)

### Community 51 - "KeyBoard.tsx"
Cohesion: 0.12
Nodes (38): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+30 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "menu/queries.ts"
Cohesion: 0.19
Nodes (12): ChoiceGroupVM, SeasonPick, Menu, DietTag, Ink, Meal, MealNow, MenuCategoryVM (+4 more)

### Community 55 - "security.ts"
Cohesion: 0.10
Nodes (45): dynamic, MISSES, POST(), dynamic, POST(), DELETE(), dynamic, GET() (+37 more)

### Community 56 - "Notebook.tsx"
Cohesion: 0.07
Nodes (38): dynamic, metadata, SITE, SurveysRoom(), DraftQuestion, getNotebook(), NoteSurvey, QType (+30 more)

### Community 57 - "gameToken.ts"
Cohesion: 0.22
Nodes (9): token(), until(), wait(), gamesSecret(), sign(), signGuestToken(), verifyGuestToken(), guestNameSchema (+1 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "counter/layout.tsx"
Cohesion: 0.15
Nodes (12): CounterLayout(), metadata, viewport, swUrl(), AppFeel(), isWords(), KeyMagnet(), busy() (+4 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (22): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+14 more)

### Community 62 - "Dooz.ts"
Cohesion: 0.15
Nodes (15): DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark, Guest (+7 more)

### Community 63 - "revalidate.ts"
Cohesion: 0.14
Nodes (24): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+16 more)

### Community 64 - "StaffNotes.ts"
Cohesion: 0.22
Nodes (8): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.14
Nodes (10): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, i18n / RTL (Persian default locale, clean URLs, logical properties), S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants) (+2 more)

### Community 67 - "reports/page.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 68 - "persian.ts"
Cohesion: 0.15
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, clamp(), Filter, FlavorMap() (+2 more)

### Community 69 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (36): formatDuration(), toFaDigits(), Question(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES (+28 more)

### Community 71 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (12): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod) (+4 more)

### Community 72 - "ItemRow.tsx"
Cohesion: 0.16
Nodes (17): beans(), ItemRow(), houseCardClass, seasonCardClass, SeasonDress(), SeasonLeft(), SeasonRibbon(), seasonRowClass (+9 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "Crate.tsx"
Cohesion: 0.16
Nodes (21): Sheet(), addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words (+13 more)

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

### Community 80 - "site.ts"
Cohesion: 0.14
Nodes (17): robots(), AboutPage(), revalidate, MenuPage(), metadata, revalidate, VoicesPage(), breadcrumbJsonLd() (+9 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "[locale]/games/page.tsx"
Cohesion: 0.31
Nodes (8): JoinPage(), metadata, dynamic, GamesPage(), metadata, gamesUrl(), twinAddress(), GamesApp()

### Community 83 - "Users.ts"
Cohesion: 0.20
Nodes (11): SECURE_COOKIES, auditHooks(), audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper() (+3 more)

### Community 84 - "next"
Cohesion: 0.20
Nodes (4): metadata, metadata, RecordPage(), next

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (17): deviceOf(), dynamic, POST(), ANALYTICS_EVENTS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput (+9 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "demo-voices.ts"
Cohesion: 0.32
Nodes (6): Demo, DEMOS, dirname, hum(), ref(), run()

### Community 91 - "Hall"
Cohesion: 0.25
Nodes (3): clear(), Hall, GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.17
Nodes (12): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+4 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 96 - "sitemap.ts"
Cohesion: 0.26
Nodes (10): manifest(), everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap() (+2 more)

### Community 97 - "TasksRoom.tsx"
Cohesion: 0.09
Nodes (30): dynamic, metadata, TasksPage(), Body(), ForYou(), mark(), markNoteAction(), Kind (+22 more)

### Community 98 - "ref_vitest"
Cohesion: 0.29
Nodes (4): getMenu, fakeReq(), revalidateSite, runAfterChange()

### Community 99 - "members/collections.ts"
Cohesion: 0.22
Nodes (8): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, PHOTO_MIME_TYPES

### Community 100 - "formatPrice"
Cohesion: 0.24
Nodes (9): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+1 more)

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 103 - "engine/page.tsx"
Cohesion: 0.16
Nodes (13): dynamic, metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck(), when (+5 more)

### Community 105 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 107 - "session.ts"
Cohesion: 0.11
Nodes (36): asMedia(), ORIGIN, relativeUrl(), getWritingDesk(), idOf(), Sheet, DeskImage, getDesk() (+28 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 110 - "state.ts"
Cohesion: 0.13
Nodes (24): CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode, MODE_LABEL, Section, sectionOfPath(), counterModeNow() (+16 more)

### Community 113 - "boot.ts"
Cohesion: 0.31
Nodes (10): bootEngine(), forcedOff(), storedModes(), withCeiling(), Modes, SECTIONS, loadEngine(), readStoredModes() (+2 more)

### Community 114 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 117 - "@playwright/test"
Cohesion: 0.19
Nodes (4): pages, adminApi(), isOn(), @playwright/test

### Community 119 - "engine/server.ts"
Cohesion: 0.17
Nodes (19): EnginePage(), device(), engineConfigured(), engineLog(), engineOwner(), engineSession(), lockEngine(), log() (+11 more)

### Community 123 - "footerPages.ts"
Cohesion: 0.53
Nodes (4): FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized()

### Community 124 - "menu/constants.ts"
Cohesion: 0.16
Nodes (15): MenuCategories, Bean(), Cube(), CupDiagram(), ING, TasteMeter(), DIET_TAGS, EMBLEM_ART (+7 more)

### Community 125 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 126 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 127 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "Posts.ts"
Cohesion: 0.11
Nodes (20): formatSlug(), slugField(), normalizeFa(), readingMinutes(), slugify(), articleBlocks, EmbedBlock, FigureBlock (+12 more)

### Community 133 - "qrcode"
Cohesion: 0.40
Nodes (3): qrcode, bytes, require

### Community 138 - "SurveyRunner.tsx"
Cohesion: 0.10
Nodes (33): flush(), flushTrack(), getSource(), optedOut(), queue, sessionId(), track(), FirstAsk() (+25 more)

### Community 143 - "Dooz"
Cohesion: 0.29
Nodes (3): Dooz, DoozPlayer, winningLine()

### Community 145 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 146 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 151 - "LiveRefresh.tsx"
Cohesion: 0.50
Nodes (4): firstAnswer, heard(), LIVE_EVENT, LiveRefresh()

### Community 152 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 928 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **27 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `passes.ts`, `Gramophone.tsx`, `PhoneCorner.tsx`, `ShopWindow.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `counter/me/page.tsx`, `SurveyRunner.tsx`, `serverErrors.ts`, `toFaDigits`, `counter/page.tsx`, `TicketBooth.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `LiveRefresh.tsx`, `Shell.tsx`, `Tapes.tsx`, `ItemSheet.tsx`, `PasswordForm.tsx`, `route.tsx`, `MenuExperience.tsx`, `keys.ts`, `[locale]/layout.tsx`, `SailNav.tsx`, `fonts.ts`, `trayStore.ts`, `MenuDesk.tsx`, `views.tsx`, `requireStaff`, `KeyBoard.tsx`, `security.ts`, `Notebook.tsx`, `counter/layout.tsx`, `web/package.json`, `revalidate.ts`, `reports/page.tsx`, `RecordFlow.tsx`, `ItemRow.tsx`, `SignboardRoom.tsx`, `Crate.tsx`, `EngineRoom.tsx`, `site.ts`, `next.config.ts`, `[locale]/games/page.tsx`, `(payload)/layout.tsx`, `SectionGate.tsx`, `sitemap.ts`, `TasksRoom.tsx`, `engine/page.tsx`, `session.ts`, `state.ts`, `engine/server.ts`, `footerPages.ts`?**
  _High betweenness centrality (0.253) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `react` connect `counter/layout.tsx` to `Gramophone.tsx`, `PhoneCorner.tsx`, `ShopWindow.tsx`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `counter/me/page.tsx`, `SurveyRunner.tsx`, `games.ts`, `TicketBooth.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `LiveRefresh.tsx`, `PricesRoom.tsx`, `Shell.tsx`, `Tapes.tsx`, `ItemSheet.tsx`, `faNum`, `PasswordForm.tsx`, `MenuExperience.tsx`, `[locale]/layout.tsx`, `SailNav.tsx`, `trayStore.ts`, `seo-round2.test.ts`, `toFaDigits`, `MenuDesk.tsx`, `Booth.tsx`, `views.tsx`, `KeyBoard.tsx`, `menu/queries.ts`, `Notebook.tsx`, `web/package.json`, `persian.ts`, `RecordFlow.tsx`, `ItemRow.tsx`, `SignboardRoom.tsx`, `Crate.tsx`, `EngineRoom.tsx`, `Insights.tsx`, `(payload)/layout.tsx`, `TasksRoom.tsx`, `engine/page.tsx`, `session.ts`?**
  _High betweenness centrality (0.128) - this node is a cross-community bridge._
- **Should `PhoneCorner.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11612903225806452 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `passes.ts`, `ShopWindow.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `counter/me/page.tsx`, `TicketBooth.tsx`, `toFaDigits`, `WritingDesk.tsx`, `[locale]/page.tsx`, `Shell.tsx`, `Tapes.tsx`, `PasswordForm.tsx`, `route.tsx`, `keys.ts`, `[locale]/layout.tsx`, `seo-round2.test.ts`, `requireStaff`, `KeyBoard.tsx`, `menu/queries.ts`, `security.ts`, `Notebook.tsx`, `SignboardRoom.tsx`, `Crate.tsx`, `contracts/src/index.ts`, `sitemap.ts`, `TasksRoom.tsx`, `formatPrice`, `engine/page.tsx`, `session.ts`, `boot.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._