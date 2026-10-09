# Graph Report - Abi Cafe  (2026-10-10)

## Corpus Check
- 378 files · ~201,309 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2270 nodes · 5615 edges · 150 communities (127 shown, 23 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 102 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0a0ec812`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- home/data.ts
- Gramophone.tsx
- requireStaff
- src/constants.ts
- security.ts
- keys.ts
- getPayloadClient
- MyCard.tsx
- relativeUrl
- [slug]/page/[n]/page.tsx
- dependencies
- menu/actions.ts
- faNum
- [locale]/layout.tsx
- PricesRoom.tsx
- counter/actions.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- Voices.ts
- [locale]/menu/page.tsx
- Rail.tsx
- RecordFlow.tsx
- preview-main.mjs
- passes.ts
- access.ts
- payload.config.ts
- useToast
- members/server.ts
- Surveys.ts
- llms.ts
- Tapes.tsx
- MenuExperience.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- Dooz.ts
- counter/page.tsx
- toFaDigits
- gameToken.ts
- session.ts
- formatPrice
- Crate.tsx
- useHall.ts
- trayStore.ts
- helpers.ts
- journal/[slug]/page.tsx
- PasswordForm.tsx
- Shell.tsx
- seed.ts
- contracts/src/index.ts
- games.ts
- menu/queries.ts
- contracts/package.json
- compilerOptions
- Booth.tsx
- devDependencies
- qr.ts
- Notebook.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Architecture doc
- surveys/queries.ts
- Users.ts
- کار تیمی (Team workflow guide)
- @colyseus/sdk
- FlavorMap.tsx
- اتاق‌ها (staff rooms, one per door)
- Hall.ts
- MenuDesk.tsx
- [locale]/page.tsx
- pwa.ts
- proxy.ts
- persian.ts
- SignboardRoom.tsx
- games/package.json
- games/actions.ts
- migrations/index.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- reports/page.tsx
- ItemCard.tsx
- route.tsx
- HallView.tsx
- MenuItems.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- RichText.tsx
- jsonld.tsx
- sfx.ts
- Three-stamp login sheet (phone, code, name/face)
- tokens/package.json
- next.config.ts
- demo-voices.ts
- import-music.ts
- [...slug]/route.ts
- Shelves.tsx
- SignIn
- Never invent café facts (prices, address, hours)
- web/package.json
- cleanFa
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- demo-meals.ts
- [[...segments]]/not-found.tsx
- [[...segments]]/page.tsx
- یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶)
- ModerationPanel.tsx
- tokens/src/index.ts
- pre-commit
- shot.mjs
- manifest.webmanifest/route.ts
- [locale]/not-found.tsx
- AGENTS.md
- @payloadcms/richtext-lexical
- @payloadcms/storage-s3
- a11y.spec.ts
- install-git-hooks.sh
- @abi/tokens
- cross-env
- payload
- @payloadcms/db-postgres
- @payloadcms/ui
- react
- zod

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 139 edges
2. `toFaDigits()` - 77 edges
3. `actor()` - 52 edges
4. `say()` - 47 edges
5. `faNum()` - 36 edges
6. `holds()` - 36 edges
7. `logRoom()` - 33 edges
8. `useToast()` - 31 edges
9. `requireStaff()` - 31 edges
10. `relativeUrl()` - 27 edges

## Surprising Connections (you probably didn't know these)
- `Privacy and consent (masked phone, audit-log, account delete)` --conceptually_related_to--> `maskMobile()`  [INFERRED]
  docs/profiles-plan-fa.md → packages/contracts/src/members.ts
- `Access always checked on the server, not by hiding buttons` --references--> `actor()`  [INFERRED]
  docs/phase2-design-fa.md → apps/web/src/modules/counter/rooms/server.ts
- `Three-stamp login sheet (phone, code, name/face)` --conceptually_related_to--> `normalizeMobile()`  [INFERRED]
  docs/profiles-plan-fa.md → packages/contracts/src/members.ts
- `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)` --semantically_similar_to--> `Never invent café facts (prices, address, hours)`  [INFERRED] [semantically similar]
  docs/team-workflow-fa.md → CLAUDE.md
- `CLAUDE.md (project instructions for Claude)` --references--> `actor()`  [EXTRACTED]
  CLAUDE.md → apps/web/src/modules/counter/rooms/server.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Shared hot-spot files requiring coordination** — apps_web_src_payload_config, apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_proxy, apps_web_next_config, docs_architecture_packages_tokens [EXTRACTED 1.00]
- **Blue Card login flow** — docs_profiles_plan_fa_three_stamp_login, docs_profiles_plan_fa_public_member_routes, docs_profiles_plan_fa_otp_requests, docs_profiles_plan_fa_member_sessions, docs_profiles_plan_fa_sms_otp_service [EXTRACTED 1.00]
- **Adding a staff area: key, door, room, actor guard** — apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_modules_counter_rooms_server_actor, claude_adding_area_procedure, docs_architecture_adding_future_modules, docs_phase2_design_fa_access_keys [INFERRED 0.85]
- **Today-only state that expires by Tehran date** — docs_phase2_design_fa_today_expiry_principle, docs_phase2_design_fa_menuitems_soldout, docs_phase2_design_fa_todayboard, docs_staff_guide_fa_chalkboard_room, apps_web_src_lib_tehran [INFERRED 0.85]

## Communities (150 total, 23 thin omitted)

### Community 0 - "home/data.ts"
Cohesion: 0.05
Nodes (73): dynamic, metadata, TodayRoom(), addMonths(), BREAKS, d2g(), d2j(), daysBetween() (+65 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.05
Nodes (64): useSitePath(), AnalyticsTracker(), setSource(), ARM, breathes(), Crate, Gramophone(), HORN (+56 more)

### Community 2 - "requireStaff"
Cohesion: 0.08
Nodes (34): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+26 more)

### Community 3 - "src/constants.ts"
Cohesion: 0.10
Nodes (30): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), Bar(), fa(), MOOD_FA (+22 more)

### Community 4 - "security.ts"
Cohesion: 0.11
Nodes (40): POST(), dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST() (+32 more)

### Community 5 - "keys.ts"
Cohesion: 0.11
Nodes (24): KeyBoard(), label(), NewPersonSheet(), ordered(), PersonSheet(), PersonVM, roleOf(), TAG_HEX (+16 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.16
Nodes (39): getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), deleteCategoryAction(), deleteShelfAction(), reorderCategoriesAction(), reorderItemsAction() (+31 more)

### Community 7 - "MyCard.tsx"
Cohesion: 0.07
Nodes (35): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, MyCard() (+27 more)

### Community 8 - "relativeUrl"
Cohesion: 0.22
Nodes (14): asMedia(), MediaLike, ORIGIN, relativeUrl(), getPriceBook(), PriceSection, PriceVariant, Drizzle (+6 more)

### Community 9 - "[slug]/page/[n]/page.tsx"
Cohesion: 0.18
Nodes (19): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, JournalPage() (+11 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "menu/actions.ts"
Cohesion: 0.15
Nodes (17): CategoryDraft, CategoryDraftInput, deleteItemAction(), first(), ItemDraft, ItemDraftInput, money, saveCategoryAction() (+9 more)

### Community 12 - "faNum"
Cohesion: 0.09
Nodes (28): Ticket, at(), Batch, clock, dayKey, PrintStrip(), Showcase(), showCode() (+20 more)

### Community 13 - "[locale]/layout.tsx"
Cohesion: 0.11
Nodes (22): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+14 more)

### Community 14 - "PricesRoom.tsx"
Cohesion: 0.14
Nodes (23): faMoney(), PriceBook, PriceLine, PriceLog, PriceShelf, BulkSheet(), dayOf(), LogSheet() (+15 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.17
Nodes (26): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+18 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (35): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+27 more)

### Community 19 - "Voices.ts"
Cohesion: 0.16
Nodes (12): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+4 more)

### Community 20 - "[locale]/menu/page.tsx"
Cohesion: 0.19
Nodes (13): generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL, revalidate, metadata (+5 more)

### Community 21 - "Rail.tsx"
Cohesion: 0.18
Nodes (14): dynamic, LoginPage(), metadata, safeNext(), useBadges(), Now, nowInTehran(), onHover (+6 more)

### Community 22 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (20): metadata, Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+12 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.16
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "passes.ts"
Cohesion: 0.13
Nodes (22): dynamic, POST(), dynamic, GET(), dynamic, GamesPage(), metadata, Claim (+14 more)

### Community 25 - "access.ts"
Cohesion: 0.11
Nodes (19): guardFields(), AnalyticsEvents, allow(), allowField(), isStaff(), MEDIA_KEYS, nobody(), publishedOrStaff() (+11 more)

### Community 26 - "payload.config.ts"
Cohesion: 0.10
Nodes (21): Authors, group, JournalCategories, Tags, GamePasses, notifyVoiceTask, purgeAnalyticsTask, group (+13 more)

### Community 27 - "useToast"
Cohesion: 0.16
Nodes (12): dynamic, metadata, NameEditor(), PenIcon(), PasswordForm(), useToast(), ShelfTiles(), toggle() (+4 more)

### Community 28 - "members/server.ts"
Cohesion: 0.09
Nodes (39): DELETE(), dynamic, GET(), POST(), dynamic, MePage(), metadata, codeHashOf() (+31 more)

### Community 29 - "Surveys.ts"
Cohesion: 0.13
Nodes (14): href(), Locale, localeMeta, locales, JOURNAL_LISTS, revalidateSite(), SLEEVE_TONES, Tracks (+6 more)

### Community 30 - "llms.ts"
Cohesion: 0.15
Nodes (16): GET(), revalidate, GET(), revalidate, globalChange(), lastChange(), newest(), Payload (+8 more)

### Community 31 - "Tapes.tsx"
Cohesion: 0.11
Nodes (41): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+33 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.10
Nodes (28): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Daypart (+20 more)

### Community 33 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+9 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "Dooz.ts"
Cohesion: 0.15
Nodes (12): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+4 more)

### Community 36 - "counter/page.tsx"
Cohesion: 0.14
Nodes (16): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+8 more)

### Community 37 - "toFaDigits"
Cohesion: 0.12
Nodes (33): formatDuration(), toFaDigits(), flush(), getSource(), optedOut(), queue, sessionId(), track() (+25 more)

### Community 38 - "gameToken.ts"
Cohesion: 0.18
Nodes (11): port, server, token(), until(), wait(), gamesSecret(), sign(), signGuestToken() (+3 more)

### Community 39 - "session.ts"
Cohesion: 0.18
Nodes (17): dynamic, KeysPage(), metadata, DeskImage, getDesk(), toDeskImage(), CrateRecord, getCrate() (+9 more)

### Community 40 - "formatPrice"
Cohesion: 0.28
Nodes (15): formatPrice(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks(), needsChoice(), Pick (+7 more)

### Community 41 - "Crate.tsx"
Cohesion: 0.31
Nodes (7): AddSheet(), Crate(), move(), toneOf(), TONES, Turntable(), useDeck()

### Community 42 - "useHall.ts"
Cohesion: 0.23
Nodes (10): Invite, Closed, Invite, Line, Outgoing, Table, toList(), useHall() (+2 more)

### Community 43 - "trayStore.ts"
Cohesion: 0.20
Nodes (16): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+8 more)

### Community 44 - "helpers.ts"
Cohesion: 0.13
Nodes (10): codes, phone(), tag, adminApi(), BASE, KEEPER, ROOMS, setSeason() (+2 more)

### Community 45 - "journal/[slug]/page.tsx"
Cohesion: 0.12
Nodes (25): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, MenuPage(), mediaAbsoluteUrl(), formatDate() (+17 more)

### Community 46 - "PasswordForm.tsx"
Cohesion: 0.21
Nodes (12): LoginResult, PasswordResult, Eye(), JsFlag(), LockIcon(), NewLockIcon(), NightField(), PasswordInput() (+4 more)

### Community 47 - "Shell.tsx"
Cohesion: 0.20
Nodes (15): MePage(), badgesAction(), BadgeContext, Badges, FrameGate(), Frame(), Door, doorsFor() (+7 more)

### Community 48 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 49 - "contracts/src/index.ts"
Cohesion: 0.14
Nodes (15): deviceOf(), dynamic, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, memberCodeSchema, MemberProfileInput (+7 more)

### Community 50 - "games.ts"
Cohesion: 0.16
Nodes (13): metadata, claim(), Door(), go(), ERRORS, GamesApp(), GuestPass, Naming() (+5 more)

### Community 51 - "menu/queries.ts"
Cohesion: 0.20
Nodes (16): ChoiceGroupVM, MenuCategories, DietTag, Emblem, EMBLEMS, HOUR_RE, Ingredient, Ink (+8 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+9 more)

### Community 54 - "Booth.tsx"
Cohesion: 0.14
Nodes (17): eraseVoiceAction(), Booth(), decide(), dropPhoto(), saveWords(), EraseButton(), MOOD_HEX, Pile (+9 more)

### Community 55 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 56 - "qr.ts"
Cohesion: 0.15
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 57 - "Notebook.tsx"
Cohesion: 0.15
Nodes (15): blankQ(), Builder(), dayOf(), MOOD_HEX, Notebook(), setStatus(), pct(), STATUS (+7 more)

### Community 58 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.13
Nodes (21): CLAUDE.md (project instructions for Claude), Secrets and per-developer local data rules, docker-compose.yml (local infra), SeaweedFS S3 gateway service (:8333), S3-compatible object storage for images/audio (access-checked voice file route), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist) (+13 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "Architecture doc"
Cohesion: 0.22
Nodes (11): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, i18n / RTL (Persian default locale, clean URLs, logical properties), Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants) (+3 more)

### Community 61 - "surveys/queries.ts"
Cohesion: 0.22
Nodes (12): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+4 more)

### Community 62 - "Users.ts"
Cohesion: 0.22
Nodes (10): SECURE_COOKIES, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL (+2 more)

### Community 63 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (16): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod) (+8 more)

### Community 65 - "FlavorMap.tsx"
Cohesion: 0.47
Nodes (5): clamp(), Filter, FlavorMap(), toPos(), FlavorMap

### Community 66 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.16
Nodes (16): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), QrCodes collection (table/poster codes for analytics), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement) (+8 more)

### Community 67 - "Hall.ts"
Cohesion: 0.17
Nodes (8): clear(), Guest, GuestT, Hall, HallState, GAMES, isReadyGame(), GuestClaims

### Community 68 - "MenuDesk.tsx"
Cohesion: 0.12
Nodes (15): Desk, DeskCategory, DeskItem, ING, INK_HEX, MoneyInput(), STATUS, Tab (+7 more)

### Community 69 - "[locale]/page.tsx"
Cohesion: 0.11
Nodes (21): AboutPage(), generateMetadata(), HomePage(), revalidate, EMBLEM_ART, Daypart, daypartNow(), GREETING (+13 more)

### Community 70 - "pwa.ts"
Cohesion: 0.32
Nodes (9): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+1 more)

### Community 71 - "proxy.ts"
Cohesion: 0.29
Nodes (7): defaultLocale, config, proxy(), withSessionHeaders(), QR short links as rewrites, not redirects (/m/<code>, /s/<survey>/<code>), Room actions re-check keys server-side and write via Local API with overrideAccess:false, Access always checked on the server, not by hiding buttons

### Community 72 - "persian.ts"
Cohesion: 0.11
Nodes (21): formatSlug(), slugField(), ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes() (+13 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.36
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 75 - "games/actions.ts"
Cohesion: 0.29
Nodes (12): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, ticketOf(), TicketState, joinBase(), joinUrl() (+4 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.17
Nodes (8): Handoff 2026-10-07: work awaiting Dani's approval, Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), Path B: invite only where it pays off, /me «کارت من» page, members collection (phoneKey HMAC, phoneSealed AES-GCM), MEMBERS_ENABLED feature flag, Privacy and consent (masked phone, audit-log, account delete)

### Community 78 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "reports/page.tsx"
Cohesion: 0.19
Nodes (13): dynamic, metadata, ReportsRoom(), Logbook, dayLabel(), DEVICE, fa(), faD() (+5 more)

### Community 80 - "ItemCard.tsx"
Cohesion: 0.23
Nodes (14): beans(), Card(), seasonCardClass, SeasonDress(), SeasonFeature(), SeasonLeft(), SeasonPick, SeasonRibbon() (+6 more)

### Community 81 - "route.tsx"
Cohesion: 0.19
Nodes (15): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+7 more)

### Community 82 - "HallView.tsx"
Cohesion: 0.13
Nodes (17): centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO(), MarkX() (+9 more)

### Community 83 - "MenuItems.ts"
Cohesion: 0.22
Nodes (7): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), DIET_TAGS, ITEM_STATUS

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "RichText.tsx"
Cohesion: 0.22
Nodes (8): Embed(), parseEmbed(), Provider, BlockNode, FigureFields, GalleryFields, QAFields, RichText()

### Community 86 - "jsonld.tsx"
Cohesion: 0.27
Nodes (8): robots(), metadata, revalidate, VoicesPage(), DAY_MAP, SITE_ID, absolute(), SITE_URL

### Community 87 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 88 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "next.config.ts"
Cohesion: 0.29
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 91 - "demo-voices.ts"
Cohesion: 0.38
Nodes (6): Demo, DEMOS, dirname, hum(), ref(), run()

### Community 92 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 93 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 94 - "Shelves.tsx"
Cohesion: 0.43
Nodes (6): DeskShelf, fresh(), newOption(), Shelves(), remove(), save()

### Community 96 - "Never invent café facts (prices, address, hours)"
Cohesion: 0.50
Nodes (4): Never invent café facts (prices, address, hours), SiteSettings hoursExceptions (closures, special hours), Nothing fabricated is published, سر در (café settings room: hours on brass plate, address, map)

### Community 97 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 98 - "cleanFa"
Cohesion: 0.52
Nodes (6): cleanFa(), clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 99 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 103 - "یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶)"
Cohesion: 0.50
Nodes (4): سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶)

### Community 105 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 106 - "pre-commit"
Cohesion: 0.50
Nodes (3): pre-commit script, GRAPHIFY_MAX_WORKERS, PYTHONHASHSEED

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **574 isolated node(s):** `name`, `version`, `private`, `type`, `description` (+569 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `home/data.ts`, `requireStaff`, `src/constants.ts`, `security.ts`, `relativeUrl`, `[slug]/page/[n]/page.tsx`, `menu/actions.ts`, `counter/actions.ts`, `WritingDesk.tsx`, `passes.ts`, `members/server.ts`, `llms.ts`, `Tapes.tsx`, `session.ts`, `journal/[slug]/page.tsx`, `Shell.tsx`, `contracts/src/index.ts`, `menu/queries.ts`, `Booth.tsx`, `surveys/queries.ts`, `[locale]/page.tsx`, `SignboardRoom.tsx`, `games/actions.ts`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `home/data.ts`, `Gramophone.tsx`, `MyCard.tsx`, `[slug]/page/[n]/page.tsx`, `faNum`, `[locale]/menu/page.tsx`, `Rail.tsx`, `RecordFlow.tsx`, `useToast`, `Tapes.tsx`, `MenuExperience.tsx`, `formatPrice`, `trayStore.ts`, `journal/[slug]/page.tsx`, `Shell.tsx`, `games.ts`, `surveys/queries.ts`, `FlavorMap.tsx`, `MenuDesk.tsx`, `[locale]/page.tsx`, `persian.ts`, `ItemCard.tsx`, `route.tsx`?**
  _High betweenness centrality (0.080) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `home/data.ts`, `Never invent café facts (prices, address, hours)`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `getPayloadClient`, `proxy.ts`, `faNum`, `Shell.tsx`, `Architecture doc`, `کار تیمی (Team workflow guide)`?**
  _High betweenness centrality (0.035) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _574 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `home/data.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.05446727185857621 - nodes in this community are weakly interconnected._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05 - nodes in this community are weakly interconnected._