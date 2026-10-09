# Graph Report - Abi Cafe  (2026-10-10)

## Corpus Check
- 382 files · ~202,673 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2281 nodes · 5641 edges · 146 communities (124 shown, 22 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 102 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8ca60dd3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- MenuDesk.tsx
- Gramophone.tsx
- requireStaff
- surveys/data.ts
- security.ts
- SailNav.tsx
- getPayloadClient
- MyCard.tsx
- payload.ts
- og
- dependencies
- Browse.tsx
- TicketBooth.tsx
- counter/layout.tsx
- PricesRoom.tsx
- counter/actions.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- Voices.ts
- [locale]/menu/page.tsx
- persian.ts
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
- Dooz.ts
- counter/page.tsx
- VoiceRecorder.tsx
- Hall.ts
- session.ts
- ItemCard.tsx
- Crate.tsx
- gameToken.ts
- trayStore.ts
- helpers.ts
- journal/[slug]/page.tsx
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
- games.ts
- CLAUDE.md (project instructions for Claude)
- scripts
- Architecture doc
- track
- keys.ts
- کار تیمی (Team workflow guide)
- @colyseus/sdk
- members/me/route.ts
- اتاق‌ها (staff rooms, one per door)
- DoozTable.tsx
- ItemSheet.tsx
- HarborHero.tsx
- pwa.ts
- config.ts
- Posts.ts
- SignboardRoom.tsx
- games/package.json
- src/constants.ts
- migrations/index.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- Logbook.tsx
- toFaDigits
- card/shape.ts
- HallView.tsx
- menu/constants.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- games/data.ts
- jsonld.tsx
- (payload)/layout.tsx
- Three-stamp login sheet (phone, code, name/face)
- tokens/package.json
- next.config.ts
- demo-voices.ts
- import-music.ts
- [...slug]/route.ts
- یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶)
- privacy/page.tsx
- web/package.json
- persianText.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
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
- `Privacy and consent (masked phone, audit-log, account delete)` --conceptually_related_to--> `maskMobile()`  [INFERRED]
  docs/profiles-plan-fa.md → packages/contracts/src/members.ts
- `Three-stamp login sheet (phone, code, name/face)` --conceptually_related_to--> `normalizeMobile()`  [INFERRED]
  docs/profiles-plan-fa.md → packages/contracts/src/members.ts
- `CLAUDE.md (project instructions for Claude)` --references--> `actor()`  [EXTRACTED]
  CLAUDE.md → apps/web/src/modules/counter/rooms/server.ts
- `Access always checked on the server, not by hiding buttons` --references--> `actor()`  [INFERRED]
  docs/phase2-design-fa.md → apps/web/src/modules/counter/rooms/server.ts
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Nothing fabricated is published`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Shared hot-spot files requiring coordination** — apps_web_src_payload_config, apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_proxy, apps_web_next_config, docs_architecture_packages_tokens [EXTRACTED 1.00]
- **Blue Card login flow** — docs_profiles_plan_fa_three_stamp_login, docs_profiles_plan_fa_public_member_routes, docs_profiles_plan_fa_otp_requests, docs_profiles_plan_fa_member_sessions, docs_profiles_plan_fa_sms_otp_service [EXTRACTED 1.00]
- **Adding a staff area: key, door, room, actor guard** — apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_modules_counter_rooms_server_actor, claude_adding_area_procedure, docs_architecture_adding_future_modules, docs_phase2_design_fa_access_keys [INFERRED 0.85]
- **Today-only state that expires by Tehran date** — docs_phase2_design_fa_today_expiry_principle, docs_phase2_design_fa_menuitems_soldout, docs_phase2_design_fa_todayboard, docs_staff_guide_fa_chalkboard_room, apps_web_src_lib_tehran [INFERRED 0.85]

## Communities (146 total, 22 thin omitted)

### Community 0 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (77): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+69 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, PLATTER, reduced(), TONE (+40 more)

### Community 2 - "requireStaff"
Cohesion: 0.07
Nodes (40): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+32 more)

### Community 3 - "surveys/data.ts"
Cohesion: 0.07
Nodes (39): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), Embed() (+31 more)

### Community 4 - "security.ts"
Cohesion: 0.10
Nodes (41): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+33 more)

### Community 5 - "SailNav.tsx"
Cohesion: 0.14
Nodes (13): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteFooter(), SiteHeader() (+5 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.13
Nodes (48): getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+40 more)

### Community 7 - "MyCard.tsx"
Cohesion: 0.09
Nodes (24): PickGame(), avatarOf(), announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace() (+16 more)

### Community 8 - "payload.ts"
Cohesion: 0.12
Nodes (31): asMedia(), ORIGIN, relativeUrl(), thumb(), getWritingDesk(), idOf(), Sheet, DeskImage (+23 more)

### Community 9 - "og"
Cohesion: 0.17
Nodes (23): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+15 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "Browse.tsx"
Cohesion: 0.23
Nodes (14): Browse(), Finding, anyHeard(), CALM, inSection(), matches(), Section, SECTION_NAMES (+6 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.13
Nodes (19): issuePassesAction(), replacePassAction(), Ticket, at(), Batch, clock, dayKey, PrintStrip() (+11 more)

### Community 13 - "counter/layout.tsx"
Cohesion: 0.14
Nodes (14): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+6 more)

### Community 14 - "PricesRoom.tsx"
Cohesion: 0.12
Nodes (26): faMoney(), MoneyInput(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant (+18 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.10
Nodes (38): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+30 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (32): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+24 more)

### Community 19 - "Voices.ts"
Cohesion: 0.18
Nodes (11): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+3 more)

### Community 20 - "[locale]/menu/page.tsx"
Cohesion: 0.14
Nodes (20): asset(), Card, cardFor(), drawable(), GET(), generateMetadata(), MEAL_LABEL, MenuPage() (+12 more)

### Community 21 - "persian.ts"
Cohesion: 0.10
Nodes (23): generateMetadata(), SiteLayout(), viewport, generateMetadata(), HomePage(), revalidate, isLocale(), cafeJsonLd() (+15 more)

### Community 22 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (28): metadata, uploadWithProgress(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+20 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.16
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "passes.ts"
Cohesion: 0.13
Nodes (22): dynamic, POST(), dynamic, GET(), dynamic, GamesPage(), metadata, cleanFa() (+14 more)

### Community 25 - "access.ts"
Cohesion: 0.10
Nodes (23): GamePasses, allow(), isStaff(), MEDIA_KEYS, nobody(), publishedOrStaff(), staffField(), userOf() (+15 more)

### Community 26 - "payload.config.ts"
Cohesion: 0.09
Nodes (18): Item, MEALS, Args, AnalyticsEvents, Authors, group, JournalCategories, Tags (+10 more)

### Community 27 - "faNum"
Cohesion: 0.08
Nodes (35): Showcase(), faNum(), Sheet(), Toast, useDialog(), DeskShelf, LayerDesigner(), Slider() (+27 more)

### Community 28 - "members/server.ts"
Cohesion: 0.09
Nodes (34): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+26 more)

### Community 29 - "Surveys.ts"
Cohesion: 0.14
Nodes (12): href(), JOURNAL_LISTS, revalidateSite(), MenuChoices, SLEEVE_TONES, Tracks, common, options (+4 more)

### Community 30 - "llms.ts"
Cohesion: 0.15
Nodes (16): GET(), revalidate, GET(), revalidate, globalChange(), lastChange(), newest(), Payload (+8 more)

### Community 31 - "Tapes.tsx"
Cohesion: 0.18
Nodes (22): formatDayMonth(), formatDuration(), RowFace(), START, PhotoView(), seekVoice, setVoiceSteps(), toggleVoice() (+14 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.15
Nodes (24): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Ink (+16 more)

### Community 33 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.16
Nodes (24): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), DailyStats (nightly rollup of raw events), در آبی (blue door login) (+16 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "Dooz.ts"
Cohesion: 0.16
Nodes (11): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+3 more)

### Community 36 - "counter/page.tsx"
Cohesion: 0.21
Nodes (12): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+4 more)

### Community 37 - "VoiceRecorder.tsx"
Cohesion: 0.11
Nodes (28): getSource(), Answers, Question(), Stage, SurveyRunner(), analyse(), fetchToken(), peaksFromLevels() (+20 more)

### Community 38 - "Hall.ts"
Cohesion: 0.17
Nodes (8): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallState, isReadyGame(), GuestClaims

### Community 39 - "session.ts"
Cohesion: 0.16
Nodes (14): dynamic, KeysPage(), metadata, dynamic, LoginPage(), metadata, safeNext(), logoutAction() (+6 more)

### Community 40 - "ItemCard.tsx"
Cohesion: 0.17
Nodes (22): lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks(), needsChoice() (+14 more)

### Community 41 - "Crate.tsx"
Cohesion: 0.20
Nodes (15): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+7 more)

### Community 42 - "gameToken.ts"
Cohesion: 0.18
Nodes (11): port, server, token(), until(), wait(), gamesSecret(), sign(), signGuestToken() (+3 more)

### Community 43 - "trayStore.ts"
Cohesion: 0.20
Nodes (16): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+8 more)

### Community 44 - "helpers.ts"
Cohesion: 0.13
Nodes (9): codes, tag, adminApi(), BASE, KEEPER, ROOMS, setSeason(), created (+1 more)

### Community 45 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (24): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), MediaLike, formatDate() (+16 more)

### Community 46 - "PasswordForm.tsx"
Cohesion: 0.21
Nodes (12): LoginResult, PasswordResult, Eye(), JsFlag(), LockIcon(), NewLockIcon(), NightField(), PasswordInput() (+4 more)

### Community 47 - "Shell.tsx"
Cohesion: 0.10
Nodes (34): dynamic, MePage(), metadata, badgesAction(), BadgeContext, Badges, FrameGate(), useBadges() (+26 more)

### Community 48 - "seed.ts"
Cohesion: 0.14
Nodes (20): OFF_MENU, ctx(), main(), brand(), ctx(), dirname, Doc, ensureBucket() (+12 more)

### Community 49 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (24): dynamic, MISSES, POST(), SignIn(), send(), verify(), phone(), analyticsBatchSchema (+16 more)

### Community 50 - "MenuHero.tsx"
Cohesion: 0.33
Nodes (5): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote()

### Community 51 - "menu/queries.ts"
Cohesion: 0.21
Nodes (13): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), FlavorMap, DietTag, Ingredient (+5 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+9 more)

### Community 54 - "Booth.tsx"
Cohesion: 0.16
Nodes (14): Booth(), decide(), dropPhoto(), saveWords(), EraseButton(), MOOD_HEX, Pile, pileOf() (+6 more)

### Community 55 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 56 - "qr.ts"
Cohesion: 0.15
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 57 - "games.ts"
Cohesion: 0.17
Nodes (12): metadata, claim(), Door(), go(), ERRORS, GamesApp(), Naming(), AVATARS (+4 more)

### Community 58 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (17): CLAUDE.md (project instructions for Claude), Never invent café facts (prices, address, hours), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+9 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "Architecture doc"
Cohesion: 0.16
Nodes (16): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Modular monolith (Next.js 16 + Payload 3 in one process) (+8 more)

### Community 61 - "track"
Cohesion: 0.28
Nodes (10): useSitePath(), AnalyticsTracker(), flush(), optedOut(), queue, sessionId(), setSource(), track() (+2 more)

### Community 62 - "keys.ts"
Cohesion: 0.11
Nodes (23): guardFields(), allowField(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+15 more)

### Community 63 - "کار تیمی (Team workflow guide)"
Cohesion: 0.22
Nodes (13): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), کار تیمی (Team workflow guide), Branch workflow (feat/fix/docs <area>-<topic>, PR to main, merge main daily), Regenerate, never hand-merge generated files (payload-types.ts, importMap.js, graph.json) (+5 more)

### Community 65 - "members/me/route.ts"
Cohesion: 0.28
Nodes (11): DELETE(), dynamic, GET(), POST(), dynamic, MePage(), metadata, currentMember() (+3 more)

### Community 66 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.14
Nodes (14): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room) (+6 more)

### Community 67 - "DoozTable.tsx"
Cohesion: 0.24
Nodes (8): centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO(), MarkX()

### Community 68 - "ItemSheet.tsx"
Cohesion: 0.19
Nodes (9): CupDiagram(), ING, Steam(), TasteMeter(), TAG_LABEL, Emblem, artStamps, Emblem() (+1 more)

### Community 69 - "HarborHero.tsx"
Cohesion: 0.23
Nodes (10): Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key(), MenuKey() (+2 more)

### Community 70 - "pwa.ts"
Cohesion: 0.32
Nodes (9): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+1 more)

### Community 71 - "config.ts"
Cohesion: 0.23
Nodes (9): defaultLocale, Locale, localeMeta, locales, config, proxy(), withSessionHeaders(), i18n / RTL (Persian default locale, clean URLs, logical properties) (+1 more)

### Community 72 - "Posts.ts"
Cohesion: 0.15
Nodes (16): formatSlug(), slugField(), normalizeFa(), readingMinutes(), searchKey(), toLatinDigits(), slugify(), articleBlocks (+8 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.38
Nodes (9): Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA, Shift (+1 more)

### Community 74 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 75 - "src/constants.ts"
Cohesion: 0.27
Nodes (9): PublicVoice, TapeLike, AnalyticsEventInput, AnalyticsEventName, QUESTION_TYPES, VOICE_MOODS, VOICE_PHOTO_LIMITS, VoiceMood (+1 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.17
Nodes (8): Handoff 2026-10-07: work awaiting Dani's approval, Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), Path B: invite only where it pays off, /me «کارت من» page, members collection (phoneKey HMAC, phoneSealed AES-GCM), MEMBERS_ENABLED feature flag, Privacy and consent (masked phone, audit-log, account delete)

### Community 78 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "Logbook.tsx"
Cohesion: 0.27
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 80 - "toFaDigits"
Cohesion: 0.36
Nodes (11): toFaDigits(), Card(), SeasonFeature(), SeasonLeft(), SeasonPick, SeasonTile(), two(), useDepth() (+3 more)

### Community 81 - "card/shape.ts"
Cohesion: 0.29
Nodes (9): Words(), dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin() (+1 more)

### Community 82 - "HallView.tsx"
Cohesion: 0.13
Nodes (18): Invite, GuestPass, clock, CLOSED, dayKey, HallView(), until(), Closed (+10 more)

### Community 83 - "menu/constants.ts"
Cohesion: 0.21
Nodes (10): MenuCategories, DAILY, MenuItems, DIET_TAGS, EMBLEM_ART, EMBLEMS, HOUR_RE, INGREDIENTS (+2 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "games/data.ts"
Cohesion: 0.38
Nodes (8): getTickets(), PassDoc, ticketOf(), TicketState, joinBase(), joinUrl(), qrSvg(), unsealCode()

### Community 86 - "jsonld.tsx"
Cohesion: 0.18
Nodes (15): robots(), AboutPage(), revalidate, metadata, revalidate, VoicesPage(), DAY_MAP, JsonLd() (+7 more)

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

### Community 94 - "یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶)"
Cohesion: 0.50
Nodes (4): سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶)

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
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `MenuDesk.tsx`, `requireStaff`, `surveys/data.ts`, `security.ts`, `payload.ts`, `og`, `TicketBooth.tsx`, `PricesRoom.tsx`, `counter/actions.ts`, `WritingDesk.tsx`, `[locale]/menu/page.tsx`, `persian.ts`, `passes.ts`, `members/server.ts`, `llms.ts`, `session.ts`, `Crate.tsx`, `journal/[slug]/page.tsx`, `Shell.tsx`, `menu/queries.ts`, `members/me/route.ts`, `SignboardRoom.tsx`, `src/constants.ts`, `games/data.ts`, `jsonld.tsx`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `MenuDesk.tsx`, `Gramophone.tsx`, `surveys/data.ts`, `MyCard.tsx`, `og`, `Browse.tsx`, `TicketBooth.tsx`, `[locale]/menu/page.tsx`, `persian.ts`, `RecordFlow.tsx`, `Tapes.tsx`, `MenuExperience.tsx`, `VoiceRecorder.tsx`, `ItemCard.tsx`, `trayStore.ts`, `journal/[slug]/page.tsx`, `Shell.tsx`, `contracts/src/index.ts`, `menu/queries.ts`, `games.ts`, `ItemSheet.tsx`, `Posts.ts`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `MenuDesk.tsx`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `getPayloadClient`, `config.ts`, `faNum`, `Architecture doc`, `keys.ts`, `کار تیمی (Team workflow guide)`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _575 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `MenuDesk.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05021929824561404 - nodes in this community are weakly interconnected._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08080808080808081 - nodes in this community are weakly interconnected._