# Graph Report - Abi Cafe  (2026-10-13)

## Corpus Check
- 383 files · ~203,080 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2288 nodes · 5647 edges · 142 communities (119 shown, 23 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 102 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ff1789e8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- home/data.ts
- Gramophone.tsx
- session.ts
- surveys/data.ts
- security.ts
- toFaDigits
- getPayloadClient
- MyCard.tsx
- relativeUrl
- [slug]/page/[n]/page.tsx
- dependencies
- Browse.tsx
- TicketBooth.tsx
- [locale]/layout.tsx
- PricesRoom.tsx
- counter/actions.ts
- compilerOptions
- PageLoading.tsx
- payload.ts
- Surveys.ts
- [locale]/menu/page.tsx
- [locale]/page.tsx
- RecordFlow.tsx
- preview-main.mjs
- passes.ts
- collections.ts
- payload.config.ts
- faNum
- members/server.ts
- Voices.ts
- llms.ts
- Tapes.tsx
- MenuExperience.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- Hall.ts
- counter/me/page.tsx
- src/constants.ts
- access.ts
- Users.ts
- ItemCard.tsx
- Crate.tsx
- Morning daily job (archive board, expire sold-out, roll up stats)
- HomePicks.tsx
- helpers.ts
- journal/[slug]/page.tsx
- PasswordForm.tsx
- Shell.tsx
- seed.ts
- contracts/src/index.ts
- MenuHero.tsx
- persian.ts
- contracts/package.json
- compilerOptions
- Booth.tsx
- devDependencies
- qr.ts
- sfx.ts
- CLAUDE.md (project instructions for Claude)
- scripts
- Architecture doc
- track
- keys.ts
- کار تیمی (Team workflow guide)
- @colyseus/sdk
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- اتاق‌ها (staff rooms, one per door)
- demo-meals.ts
- MenuDesk.tsx
- [[...segments]]/not-found.tsx
- pwa.ts
- config.ts
- allow
- SignboardRoom.tsx
- games/package.json
- Shelves.tsx
- migrations/index.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- SeasonFeature.tsx
- route.tsx
- games.ts
- MenuItems.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- jsonld.tsx
- (payload)/layout.tsx
- Three-stamp login sheet (phone, code, name/face)
- tokens/package.json
- next.config.ts
- demo-voices.ts
- import-music.ts
- [...slug]/route.ts
- یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶)
- web/package.json
- persianText.ts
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
- `Access always checked on the server, not by hiding buttons` --references--> `actor()`  [INFERRED]
  docs/phase2-design-fa.md → apps/web/src/modules/counter/rooms/server.ts
- `Three-stamp login sheet (phone, code, name/face)` --conceptually_related_to--> `normalizeMobile()`  [INFERRED]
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

## Communities (142 total, 23 thin omitted)

### Community 0 - "home/data.ts"
Cohesion: 0.06
Nodes (64): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+56 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.05
Nodes (64): useSitePath(), AnalyticsTracker(), setSource(), ARM, breathes(), Crate, Gramophone(), HORN (+56 more)

### Community 2 - "session.ts"
Cohesion: 0.07
Nodes (48): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+40 more)

### Community 3 - "surveys/data.ts"
Cohesion: 0.09
Nodes (33): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getNotebook() (+25 more)

### Community 4 - "security.ts"
Cohesion: 0.10
Nodes (45): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+37 more)

### Community 5 - "toFaDigits"
Cohesion: 0.22
Nodes (18): formatDayMonth(), formatDuration(), toFaDigits(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES (+10 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.13
Nodes (45): getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+37 more)

### Community 7 - "MyCard.tsx"
Cohesion: 0.08
Nodes (27): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, MyCard() (+19 more)

### Community 8 - "relativeUrl"
Cohesion: 0.08
Nodes (32): asMedia(), MediaLike, ORIGIN, relativeUrl(), Embed(), parseEmbed(), Provider, BlockNode (+24 more)

### Community 9 - "[slug]/page/[n]/page.tsx"
Cohesion: 0.18
Nodes (19): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, JournalPage() (+11 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "Browse.tsx"
Cohesion: 0.24
Nodes (14): Browse(), Finding, anyHeard(), CALM, inSection(), matches(), Section, SECTION_NAMES (+6 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.10
Nodes (30): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, at() (+22 more)

### Community 13 - "[locale]/layout.tsx"
Cohesion: 0.11
Nodes (22): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+14 more)

### Community 14 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (31): normalizeFa(), searchKey(), toLatinDigits(), slugify(), Picker(), faMoney(), MoneyInput(), PriceBook (+23 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.17
Nodes (25): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+17 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "payload.ts"
Cohesion: 0.08
Nodes (43): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+35 more)

### Community 19 - "Surveys.ts"
Cohesion: 0.16
Nodes (11): formatSlug(), slugField(), MenuCategories, EMBLEMS, HOUR_RE, INKS, common, options (+3 more)

### Community 20 - "[locale]/menu/page.tsx"
Cohesion: 0.22
Nodes (13): generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL, revalidate, metadata (+5 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (19): generateMetadata(), HomePage(), revalidate, Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART (+11 more)

### Community 22 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (20): metadata, Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+12 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.16
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "passes.ts"
Cohesion: 0.14
Nodes (19): dynamic, GET(), dynamic, GamesPage(), metadata, Claim, claimPass(), currentPass() (+11 more)

### Community 25 - "collections.ts"
Cohesion: 0.18
Nodes (9): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, VoicePhotos (+1 more)

### Community 26 - "payload.config.ts"
Cohesion: 0.13
Nodes (16): AnalyticsEvents, Authors, group, JournalCategories, Tags, nobody(), notifyVoiceTask, purgeAnalyticsTask (+8 more)

### Community 27 - "faNum"
Cohesion: 0.08
Nodes (37): ShopWindow(), dayOf(), WritingDesk(), faNum(), Toast, useToast(), LayerDesigner(), Slider() (+29 more)

### Community 28 - "members/server.ts"
Cohesion: 0.07
Nodes (46): DELETE(), dynamic, GET(), dynamic, MePage(), metadata, codeHashOf(), CodeResult (+38 more)

### Community 29 - "Voices.ts"
Cohesion: 0.14
Nodes (14): href(), JOURNAL_LISTS, revalidateSite(), MenuChoices, SLEEVE_TONES, Tracks, audit, dropPhoto() (+6 more)

### Community 30 - "llms.ts"
Cohesion: 0.15
Nodes (16): GET(), revalidate, GET(), revalidate, globalChange(), lastChange(), newest(), Payload (+8 more)

### Community 31 - "Tapes.tsx"
Cohesion: 0.17
Nodes (22): RowFace(), START, PhotoView(), seekVoice, setVoiceSteps(), toggleVoice(), DECK_LIGHT, DECK_WINDOW (+14 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.17
Nodes (20): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), fits() (+12 more)

### Community 33 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+9 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "Hall.ts"
Cohesion: 0.06
Nodes (32): port, server, Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay() (+24 more)

### Community 36 - "counter/me/page.tsx"
Cohesion: 0.13
Nodes (18): dynamic, metadata, art(), dayLine(), dynamic, HELLO, hourNow(), LINE (+10 more)

### Community 37 - "src/constants.ts"
Cohesion: 0.11
Nodes (24): Answers, Question(), Stage, RotaryDial(), Phase, Take, MOOD_INK, MOOD_LABELS (+16 more)

### Community 38 - "access.ts"
Cohesion: 0.22
Nodes (8): isStaff(), MEDIA_KEYS, publishedOrStaff(), staffField(), userOf(), ownerOrKeeper(), StaffPhotos, Media

### Community 39 - "Users.ts"
Cohesion: 0.24
Nodes (9): SECURE_COOKIES, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL (+1 more)

### Community 40 - "ItemCard.tsx"
Cohesion: 0.22
Nodes (19): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+11 more)

### Community 41 - "Crate.tsx"
Cohesion: 0.20
Nodes (15): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+7 more)

### Community 42 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (9): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement) (+1 more)

### Community 43 - "HomePicks.tsx"
Cohesion: 0.18
Nodes (17): DieCard(), HomePicks(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty (+9 more)

### Community 44 - "helpers.ts"
Cohesion: 0.13
Nodes (9): codes, tag, adminApi(), BASE, KEEPER, ROOMS, setSeason(), created (+1 more)

### Community 45 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (25): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, MenuPage(), mediaAbsoluteUrl(), formatDate() (+17 more)

### Community 46 - "PasswordForm.tsx"
Cohesion: 0.11
Nodes (18): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, Eye(), JsFlag() (+10 more)

### Community 47 - "Shell.tsx"
Cohesion: 0.17
Nodes (17): badgesAction(), BadgeContext, Badges, FrameGate(), useBadges(), Now, nowInTehran(), onHover (+9 more)

### Community 48 - "seed.ts"
Cohesion: 0.14
Nodes (20): OFF_MENU, ctx(), main(), brand(), ctx(), dirname, Doc, ensureBucket() (+12 more)

### Community 49 - "contracts/src/index.ts"
Cohesion: 0.15
Nodes (14): analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, memberCodeSchema, MemberProfileInput, memberVerifySchema, spamGuard (+6 more)

### Community 50 - "MenuHero.tsx"
Cohesion: 0.33
Nodes (5): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote()

### Community 51 - "persian.ts"
Cohesion: 0.16
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, clamp(), Filter, FlavorMap() (+2 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+9 more)

### Community 54 - "Booth.tsx"
Cohesion: 0.14
Nodes (20): decideVoiceAction(), dropVoicePhotoAction(), eraseVoiceAction(), STATUSES, voiceWordsAction(), Booth(), decide(), dropPhoto() (+12 more)

### Community 55 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 56 - "qr.ts"
Cohesion: 0.15
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 57 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 58 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.15
Nodes (18): CLAUDE.md (project instructions for Claude), Never invent café facts (prices, address, hours), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Illustration, not photography (one house style) (+10 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "Architecture doc"
Cohesion: 0.22
Nodes (11): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+3 more)

### Community 61 - "track"
Cohesion: 0.24
Nodes (11): flush(), getSource(), optedOut(), queue, sessionId(), track(), KEPT, WebVitals() (+3 more)

### Community 62 - "keys.ts"
Cohesion: 0.08
Nodes (39): dynamic, KeysPage(), metadata, MePage(), guardFields(), KeyBoard(), label(), NewPersonSheet() (+31 more)

### Community 63 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (21): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), Secrets and per-developer local data rules, docker-compose.yml (local infra), Postgres 17 service (:5433) (+13 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.13
Nodes (15): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), Phones first (44px controls, Safari/WebKit in tests), QrCodes collection (table/poster codes for analytics), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), میز کار منو (menu workbench: category stamps, item cards, guest preview) (+7 more)

### Community 68 - "MenuDesk.tsx"
Cohesion: 0.10
Nodes (30): Desk, DeskCategory, DeskItem, blank(), ING, INK_HEX, STATUS, Tab (+22 more)

### Community 70 - "pwa.ts"
Cohesion: 0.32
Nodes (9): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+1 more)

### Community 71 - "config.ts"
Cohesion: 0.21
Nodes (10): defaultLocale, Locale, localeMeta, locales, config, proxy(), withSessionHeaders(), i18n / RTL (Persian default locale, clean URLs, logical properties) (+2 more)

### Community 72 - "allow"
Cohesion: 0.15
Nodes (14): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+6 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.64
Nodes (5): Signboard, Day, DAY_FA, Shift, WEEK

### Community 74 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 75 - "Shelves.tsx"
Cohesion: 0.43
Nodes (6): DeskShelf, fresh(), newOption(), Shelves(), remove(), save()

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.17
Nodes (8): Handoff 2026-10-07: work awaiting Dani's approval, Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), Path B: invite only where it pays off, /me «کارت من» page, members collection (phoneKey HMAC, phoneSealed AES-GCM), MEMBERS_ENABLED feature flag, Privacy and consent (masked phone, audit-log, account delete)

### Community 78 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "SeasonFeature.tsx"
Cohesion: 0.24
Nodes (13): Card(), seasonCardClass, SeasonDress(), SeasonFeature(), SeasonLeft(), SeasonPick, SeasonRibbon(), SeasonTile() (+5 more)

### Community 81 - "route.tsx"
Cohesion: 0.19
Nodes (15): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+7 more)

### Community 82 - "games.ts"
Cohesion: 0.07
Nodes (41): metadata, GamePasses, centre(), DoozState, DoozTable(), Player, Tag(), claim() (+33 more)

### Community 83 - "MenuItems.ts"
Cohesion: 0.22
Nodes (7): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), DIET_TAGS, ITEM_STATUS

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 86 - "jsonld.tsx"
Cohesion: 0.23
Nodes (10): robots(), AboutPage(), metadata, revalidate, VoicesPage(), DAY_MAP, SITE_ID, absolute() (+2 more)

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
- **580 isolated node(s):** `name`, `version`, `private`, `type`, `description` (+575 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `home/data.ts`, `session.ts`, `surveys/data.ts`, `security.ts`, `relativeUrl`, `[slug]/page/[n]/page.tsx`, `TicketBooth.tsx`, `PricesRoom.tsx`, `counter/actions.ts`, `payload.ts`, `[locale]/page.tsx`, `passes.ts`, `faNum`, `members/server.ts`, `llms.ts`, `Tapes.tsx`, `Crate.tsx`, `journal/[slug]/page.tsx`, `Shell.tsx`, `Booth.tsx`, `keys.ts`, `MenuDesk.tsx`, `SignboardRoom.tsx`, `jsonld.tsx`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `home/data.ts`, `Gramophone.tsx`, `surveys/data.ts`, `MyCard.tsx`, `[slug]/page/[n]/page.tsx`, `Browse.tsx`, `TicketBooth.tsx`, `PricesRoom.tsx`, `[locale]/menu/page.tsx`, `[locale]/page.tsx`, `RecordFlow.tsx`, `Tapes.tsx`, `MenuExperience.tsx`, `counter/me/page.tsx`, `src/constants.ts`, `ItemCard.tsx`, `HomePicks.tsx`, `journal/[slug]/page.tsx`, `Shell.tsx`, `persian.ts`, `track`, `keys.ts`, `MenuDesk.tsx`, `SeasonFeature.tsx`, `route.tsx`, `games.ts`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `home/data.ts`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `getPayloadClient`, `config.ts`, `payload.ts`, `faNum`, `Architecture doc`, `keys.ts`, `کار تیمی (Team workflow guide)`?**
  _High betweenness centrality (0.028) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _580 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `home/data.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06455696202531645 - nodes in this community are weakly interconnected._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05 - nodes in this community are weakly interconnected._