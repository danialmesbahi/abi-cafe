# Graph Report - Abi Cafe  (2026-10-10)

## Corpus Check
- 381 files · ~202,265 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2278 nodes · 5632 edges · 143 communities (122 shown, 21 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 102 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `90cc2ec9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- home/data.ts
- Gramophone.tsx
- requireStaff
- src/constants.ts
- security.ts
- KeyBoard.tsx
- getPayloadClient
- MyCard.tsx
- relativeUrl
- og
- dependencies
- Browse.tsx
- TicketBooth.tsx
- [locale]/layout.tsx
- PricesRoom.tsx
- counter/actions.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- Voices.ts
- [locale]/menu/page.tsx
- [locale]/page.tsx
- RecordFlow.tsx
- preview-main.mjs
- passes.ts
- access.ts
- payload.config.ts
- faNum
- members/server.ts
- Surveys.ts
- llms.ts
- Tapes.tsx
- MenuExperience.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- Hall.ts
- counter/me/page.tsx
- VoiceRecorder.tsx
- globals.ts
- session.ts
- ItemSheet.tsx
- Crate.tsx
- collections.ts
- trayStore.ts
- helpers.ts
- toFaDigits
- PasswordForm.tsx
- Shell.tsx
- seed.ts
- contracts/src/index.ts
- MenuHero.tsx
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
- track
- keys.ts
- کار تیمی (Team workflow guide)
- @colyseus/sdk
- SurveyResults.tsx
- اتاق‌ها (staff rooms, one per door)
- MenuDesk.tsx
- HarborHero.tsx
- pwa.ts
- proxy.ts
- Posts.ts
- SignboardRoom.tsx
- games/package.json
- migrations/index.ts
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- Logbook.tsx
- SeasonFeature.tsx
- route.tsx
- games.ts
- MenuItems.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- RichText.tsx
- jsonld.tsx
- sfx.ts
- Blue Card guest profile (کارت آبی)
- tokens/package.json
- next.config.ts
- demo-voices.ts
- import-music.ts
- [...slug]/route.ts
- web/package.json
- persianText.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- demo-meals.ts
- [[...segments]]/page.tsx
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
- `Access always checked on the server, not by hiding buttons` --references--> `actor()`  [INFERRED]
  docs/phase2-design-fa.md → apps/web/src/modules/counter/rooms/server.ts
- `Three-stamp login sheet (phone, code, name/face)` --conceptually_related_to--> `normalizeMobile()`  [INFERRED]
  docs/profiles-plan-fa.md → packages/contracts/src/members.ts
- `Privacy and consent (masked phone, audit-log, account delete)` --conceptually_related_to--> `maskMobile()`  [INFERRED]
  docs/profiles-plan-fa.md → packages/contracts/src/members.ts
- `CLAUDE.md (project instructions for Claude)` --references--> `actor()`  [EXTRACTED]
  CLAUDE.md → apps/web/src/modules/counter/rooms/server.ts
- `Room actions re-check keys server-side and write via Local API with overrideAccess:false` --references--> `actor()`  [EXTRACTED]
  docs/architecture.md → apps/web/src/modules/counter/rooms/server.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Shared hot-spot files requiring coordination** — apps_web_src_payload_config, apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_proxy, apps_web_next_config, docs_architecture_packages_tokens [EXTRACTED 1.00]
- **Blue Card login flow** — docs_profiles_plan_fa_three_stamp_login, docs_profiles_plan_fa_public_member_routes, docs_profiles_plan_fa_otp_requests, docs_profiles_plan_fa_member_sessions, docs_profiles_plan_fa_sms_otp_service [EXTRACTED 1.00]
- **Adding a staff area: key, door, room, actor guard** — apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_modules_counter_rooms_server_actor, claude_adding_area_procedure, docs_architecture_adding_future_modules, docs_phase2_design_fa_access_keys [INFERRED 0.85]
- **Today-only state that expires by Tehran date** — docs_phase2_design_fa_today_expiry_principle, docs_phase2_design_fa_menuitems_soldout, docs_phase2_design_fa_todayboard, docs_staff_guide_fa_chalkboard_room, apps_web_src_lib_tehran [INFERRED 0.85]

## Communities (143 total, 21 thin omitted)

### Community 0 - "home/data.ts"
Cohesion: 0.06
Nodes (66): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+58 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.05
Nodes (64): useSitePath(), AnalyticsTracker(), setSource(), ARM, breathes(), Crate, Gramophone(), HORN (+56 more)

### Community 2 - "requireStaff"
Cohesion: 0.06
Nodes (45): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+37 more)

### Community 3 - "src/constants.ts"
Cohesion: 0.18
Nodes (17): aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow, responsesToCsv(), StoredQuestion, toQuestionShapes() (+9 more)

### Community 4 - "security.ts"
Cohesion: 0.10
Nodes (50): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), dynamic (+42 more)

### Community 5 - "KeyBoard.tsx"
Cohesion: 0.18
Nodes (12): KeyBoard(), label(), NewPersonSheet(), ordered(), PersonSheet(), roleOf(), TAG_HEX, TAG_NAME (+4 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.11
Nodes (54): getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story (+46 more)

### Community 7 - "MyCard.tsx"
Cohesion: 0.08
Nodes (26): dynamic, metadata, Naming(), PickGame(), avatarOf(), announceCard(), CARD_EVENT, CardHint (+18 more)

### Community 8 - "relativeUrl"
Cohesion: 0.14
Nodes (22): asMedia(), MediaLike, ORIGIN, relativeUrl(), Sheet, DeskImage, DeskShelf, getDesk() (+14 more)

### Community 9 - "og"
Cohesion: 0.14
Nodes (27): generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf() (+19 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "Browse.tsx"
Cohesion: 0.18
Nodes (19): Browse(), Finding, playCounts(), PublicVoice, anyHeard(), CALM, inSection(), matches() (+11 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.10
Nodes (28): SECURE_COOKIES, issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+20 more)

### Community 13 - "[locale]/layout.tsx"
Cohesion: 0.11
Nodes (24): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+16 more)

### Community 14 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (35): toLatinDigits(), faMoney(), Sheet(), Toast, useDialog(), deleteShelfAction(), MoneyInput(), fresh() (+27 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.16
Nodes (27): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+19 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (30): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+22 more)

### Community 19 - "Voices.ts"
Cohesion: 0.18
Nodes (11): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+3 more)

### Community 20 - "[locale]/menu/page.tsx"
Cohesion: 0.19
Nodes (13): generateMetadata(), MEAL_LABEL, MenuPage(), revalidate, itemsInText(), mentions(), Named, storiesForItems() (+5 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.24
Nodes (8): generateMetadata(), HomePage(), revalidate, SeasonFeature(), DAY_FA, OpeningHours(), SpotlightWall(), getHomePage

### Community 22 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (25): metadata, Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+17 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.16
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "passes.ts"
Cohesion: 0.14
Nodes (19): dynamic, GET(), dynamic, GamesPage(), metadata, Claim, claimPass(), currentPass() (+11 more)

### Community 25 - "access.ts"
Cohesion: 0.23
Nodes (10): AnalyticsEvents, allow(), isStaff(), MEDIA_KEYS, nobody(), publishedOrStaff(), staffField(), userOf() (+2 more)

### Community 26 - "payload.config.ts"
Cohesion: 0.12
Nodes (12): Args, Args, Authors, group, JournalCategories, Tags, GamePasses, notifyVoiceTask (+4 more)

### Community 27 - "faNum"
Cohesion: 0.14
Nodes (19): normalizeFa(), faNum(), LayerDesigner(), Slider(), Board, BoardCategory, BoardItem, BoardShelf (+11 more)

### Community 28 - "members/server.ts"
Cohesion: 0.08
Nodes (39): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+31 more)

### Community 29 - "Surveys.ts"
Cohesion: 0.13
Nodes (14): href(), Locale, localeMeta, locales, JOURNAL_LISTS, revalidateSite(), SLEEVE_TONES, Tracks (+6 more)

### Community 30 - "llms.ts"
Cohesion: 0.20
Nodes (11): GET(), revalidate, GET(), revalidate, lexicalToPlainText(), LexNode, hoursLine(), llmsText() (+3 more)

### Community 31 - "Tapes.tsx"
Cohesion: 0.17
Nodes (22): formatDayMonth(), RowFace(), START, PhotoView(), seekVoice, setVoiceSteps(), toggleVoice(), DECK_LIGHT (+14 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.15
Nodes (24): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Ink (+16 more)

### Community 33 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.16
Nodes (24): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), DailyStats (nightly rollup of raw events), در آبی (blue door login) (+16 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "Hall.ts"
Cohesion: 0.06
Nodes (30): port, server, Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay() (+22 more)

### Community 36 - "counter/me/page.tsx"
Cohesion: 0.13
Nodes (18): dynamic, metadata, art(), dayLine(), dynamic, HELLO, hourNow(), LINE (+10 more)

### Community 37 - "VoiceRecorder.tsx"
Cohesion: 0.19
Nodes (19): formatDuration(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress() (+11 more)

### Community 38 - "globals.ts"
Cohesion: 0.24
Nodes (7): guardFields(), allowField(), MenuChoices, group, HomePage, SiteSettings, HOME_SECTION_LABELS

### Community 39 - "session.ts"
Cohesion: 0.16
Nodes (14): dynamic, KeysPage(), metadata, dynamic, LoginPage(), metadata, safeNext(), logoutAction() (+6 more)

### Community 40 - "ItemSheet.tsx"
Cohesion: 0.23
Nodes (19): formatPrice(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks(), needsChoice(), Pick (+11 more)

### Community 41 - "Crate.tsx"
Cohesion: 0.20
Nodes (15): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+7 more)

### Community 42 - "collections.ts"
Cohesion: 0.18
Nodes (9): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, VoicePhotos (+1 more)

### Community 43 - "trayStore.ts"
Cohesion: 0.20
Nodes (16): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+8 more)

### Community 44 - "helpers.ts"
Cohesion: 0.13
Nodes (9): codes, tag, adminApi(), BASE, KEEPER, ROOMS, setSeason(), created (+1 more)

### Community 45 - "toFaDigits"
Cohesion: 0.10
Nodes (28): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, metadata, revalidate, SurveysPage() (+20 more)

### Community 46 - "PasswordForm.tsx"
Cohesion: 0.21
Nodes (12): LoginResult, PasswordResult, Eye(), JsFlag(), LockIcon(), NewLockIcon(), NightField(), PasswordInput() (+4 more)

### Community 47 - "Shell.tsx"
Cohesion: 0.11
Nodes (29): MePage(), badgesAction(), BadgeContext, Badges, FrameGate(), useBadges(), PersonVM, Now (+21 more)

### Community 48 - "seed.ts"
Cohesion: 0.14
Nodes (20): OFF_MENU, ctx(), main(), brand(), ctx(), dirname, Doc, ensureBucket() (+12 more)

### Community 49 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (28): deviceOf(), dynamic, POST(), dynamic, MISSES, SignIn(), send(), verify() (+20 more)

### Community 50 - "MenuHero.tsx"
Cohesion: 0.33
Nodes (5): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote()

### Community 51 - "menu/queries.ts"
Cohesion: 0.22
Nodes (12): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), FlavorMap, DietTag, isSoldOut() (+4 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+9 more)

### Community 54 - "Booth.tsx"
Cohesion: 0.14
Nodes (16): Booth(), decide(), dropPhoto(), saveWords(), EraseButton(), MOOD_HEX, Pile, pileOf() (+8 more)

### Community 55 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 56 - "qr.ts"
Cohesion: 0.15
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 57 - "Notebook.tsx"
Cohesion: 0.20
Nodes (13): DraftQuestion, NoteSurvey, QType, blankQ(), Builder(), dayOf(), MOOD_HEX, Notebook() (+5 more)

### Community 58 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.18
Nodes (16): CLAUDE.md (project instructions for Claude), Never invent café facts (prices, address, hours), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+8 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "Architecture doc"
Cohesion: 0.18
Nodes (13): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, i18n / RTL (Persian default locale, clean URLs, logical properties), Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, S3-compatible object storage for images/audio (access-checked voice file route) (+5 more)

### Community 61 - "track"
Cohesion: 0.11
Nodes (24): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), flush(), getSource(), optedOut(), queue (+16 more)

### Community 62 - "keys.ts"
Cohesion: 0.14
Nodes (18): ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper() (+10 more)

### Community 63 - "کار تیمی (Team workflow guide)"
Cohesion: 0.17
Nodes (18): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+10 more)

### Community 65 - "SurveyResults.tsx"
Cohesion: 0.60
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 66 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.12
Nodes (16): Adding a staff area: key -> door -> room -> collection access, Adding future modules (store, artists, events, membership), First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview) (+8 more)

### Community 68 - "MenuDesk.tsx"
Cohesion: 0.09
Nodes (25): Desk, DeskCategory, DeskItem, blank(), ING, INK_HEX, STATUS, Tab (+17 more)

### Community 69 - "HarborHero.tsx"
Cohesion: 0.23
Nodes (10): Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key(), MenuKey() (+2 more)

### Community 70 - "pwa.ts"
Cohesion: 0.32
Nodes (9): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+1 more)

### Community 71 - "proxy.ts"
Cohesion: 0.29
Nodes (7): defaultLocale, config, proxy(), withSessionHeaders(), QR short links as rewrites, not redirects (/m/<code>, /s/<survey>/<code>), Room actions re-check keys server-side and write via Local API with overrideAccess:false, Access always checked on the server, not by hiding buttons

### Community 72 - "Posts.ts"
Cohesion: 0.18
Nodes (11): formatSlug(), slugField(), slugify(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock (+3 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.38
Nodes (9): Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA, Shift (+1 more)

### Community 74 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.18
Nodes (6): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "Logbook.tsx"
Cohesion: 0.27
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 80 - "SeasonFeature.tsx"
Cohesion: 0.24
Nodes (11): Card(), seasonCardClass, SeasonDress(), SeasonLeft(), SeasonPick, SeasonRibbon(), SeasonTile(), two() (+3 more)

### Community 81 - "route.tsx"
Cohesion: 0.20
Nodes (14): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+6 more)

### Community 82 - "games.ts"
Cohesion: 0.07
Nodes (38): Invite, metadata, centre(), DoozState, DoozTable(), Player, Tag(), claim() (+30 more)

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
Cohesion: 0.15
Nodes (17): robots(), AboutPage(), metadata, revalidate, VoicesPage(), globalChange(), lastChange(), newest() (+9 more)

### Community 87 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 88 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.25
Nodes (8): Blue Card guest profile (کارت آبی), Path B: invite only where it pays off, /me «کارت من» page, member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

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

### Community 97 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 98 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 99 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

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
- **575 isolated node(s):** `name`, `version`, `private`, `type`, `description` (+570 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **21 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `home/data.ts`, `requireStaff`, `security.ts`, `relativeUrl`, `og`, `Browse.tsx`, `TicketBooth.tsx`, `[locale]/layout.tsx`, `PricesRoom.tsx`, `counter/actions.ts`, `WritingDesk.tsx`, `[locale]/menu/page.tsx`, `[locale]/page.tsx`, `passes.ts`, `faNum`, `members/server.ts`, `llms.ts`, `session.ts`, `Crate.tsx`, `toFaDigits`, `Shell.tsx`, `contracts/src/index.ts`, `menu/queries.ts`, `Booth.tsx`, `Notebook.tsx`, `track`, `SignboardRoom.tsx`, `jsonld.tsx`?**
  _High betweenness centrality (0.127) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `home/data.ts`, `Gramophone.tsx`, `MyCard.tsx`, `og`, `Browse.tsx`, `TicketBooth.tsx`, `[locale]/page.tsx`, `RecordFlow.tsx`, `Tapes.tsx`, `MenuExperience.tsx`, `counter/me/page.tsx`, `VoiceRecorder.tsx`, `ItemSheet.tsx`, `trayStore.ts`, `Shell.tsx`, `contracts/src/index.ts`, `menu/queries.ts`, `track`, `MenuDesk.tsx`, `SeasonFeature.tsx`, `route.tsx`, `games.ts`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `home/data.ts`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `اتاق‌ها (staff rooms, one per door)`, `getPayloadClient`, `proxy.ts`, `PricesRoom.tsx`, `Architecture doc`, `کار تیمی (Team workflow guide)`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _575 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `home/data.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06202950918398073 - nodes in this community are weakly interconnected._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05 - nodes in this community are weakly interconnected._