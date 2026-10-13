# Graph Report - Abi Cafe  (2026-10-13)

## Corpus Check
- 393 files · ~208,122 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2427 nodes · 5950 edges · 162 communities (140 shown, 22 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dfe22228`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ShopWindow.tsx
- Gramophone.tsx
- requireStaff
- src/constants.ts
- security.ts
- VoiceRecorder.tsx
- getPayloadClient
- MyCard.tsx
- counter/page.tsx
- toFaDigits
- dependencies
- gameToken.ts
- TicketBooth.tsx
- [locale]/layout.tsx
- PricesRoom.tsx
- counter/actions.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- Posts.ts
- MenuDesk.tsx
- HarborHero.tsx
- RecordFlow.tsx
- preview-main.mjs
- passes.ts
- qr.ts
- payload.config.ts
- faNum
- members/server.ts
- surveys/queries.ts
- llms.ts
- Tapes.tsx
- MenuExperience.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- og
- Shell.tsx
- SailNav.tsx
- access.ts
- verify/route.ts
- formatPrice
- Crate.tsx
- menu/queries.ts
- trayStore.ts
- season.spec.ts
- journal/[slug]/page.tsx
- session.ts
- [locale]/menu/page.tsx
- seed.ts
- contracts/src/index.ts
- season.ts
- persian.ts
- contracts/package.json
- compilerOptions
- Booth.tsx
- devDependencies
- home/data.ts
- GamesApp.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Architecture doc
- jalali.ts
- keys.ts
- README.md
- reports/page.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- اتاق‌ها (staff rooms, one per door)
- Dooz.ts
- ItemSheet.tsx
- members/me/route.ts
- track
- config.ts
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- games/package.json
- main
- migrations/index.ts
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- Surveys.ts
- ItemCard.tsx
- route.tsx
- HallView.tsx
- soundsLike.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- Users.ts
- jsonld.tsx
- Hall
- setup-password.sh
- tokens/package.json
- next.config.ts
- demo-voices.ts
- useHall.ts
- (payload)/layout.tsx
- [locale]/page.tsx
- SurveyRunner.tsx
- Voices.ts
- web/package.json
- games.ts
- MenuItems.ts
- CardStamp.tsx
- sfx.ts
- Blue Card guest profile (کارت آبی)
- import-music.ts
- [...slug]/route.ts
- tokens/src/index.ts
- pre-commit
- off-menu-to-menu.ts
- manifest.webmanifest/route.ts
- [locale]/not-found.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- demo-meals.ts
- ModerationPanel.tsx
- shot.mjs
- SeasonLayer.tsx
- @abi/tokens
- AGENTS.md
- @colyseus/sdk
- cross-env
- StaffNotes.ts
- install-git-hooks.sh
- @payloadcms/db-postgres
- @payloadcms/richtext-lexical
- @payloadcms/storage-s3
- @payloadcms/ui
- react
- zod
- a11y.spec.ts
- persianText.ts
- SurveyResults.tsx
- logout/route.ts
- Never invent café facts (prices, address, hours)
- @abi/contracts

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 139 edges
2. `toFaDigits()` - 77 edges
3. `actor()` - 52 edges
4. `say()` - 47 edges
5. `holds()` - 39 edges
6. `faNum()` - 36 edges
7. `logRoom()` - 33 edges
8. `requireStaff()` - 31 edges
9. `useToast()` - 29 edges
10. `relativeUrl()` - 27 edges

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

## Communities (162 total, 22 thin omitted)

### Community 0 - "ShopWindow.tsx"
Cohesion: 0.15
Nodes (17): Pick, Shelf, Window, apps_web_src_modules_counter_rooms_home_order_module, glide(), HOLDS, label(), SectionOrder() (+9 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (50): ARM, breathes(), Crate, Gramophone(), HORN, apps_web_src_modules_music_components_gramophone_module, PLATTER, reduced() (+42 more)

### Community 2 - "requireStaff"
Cohesion: 0.08
Nodes (34): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, metadata (+26 more)

### Community 3 - "src/constants.ts"
Cohesion: 0.12
Nodes (26): DraftQuestion, getNotebook(), NoteSurvey, toDraft(), PublicQuestion, aggregateSurvey(), answersOf(), csvCell() (+18 more)

### Community 4 - "security.ts"
Cohesion: 0.10
Nodes (43): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), POST(), POST() (+35 more)

### Community 5 - "VoiceRecorder.tsx"
Cohesion: 0.19
Nodes (19): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), apps_web_src_modules_voices_components_recorder_module (+11 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.14
Nodes (43): generateStaticParams(), getPayloadClient, revokePassAction(), saveWindowAction(), deleteCategoryAction(), deleteShelfAction(), reorderCategoriesAction(), reorderItemsAction() (+35 more)

### Community 7 - "MyCard.tsx"
Cohesion: 0.11
Nodes (15): announceCard(), CardFace(), ERRORS, MyCard(), Profile(), pick(), since(), sinceMonth (+7 more)

### Community 8 - "counter/page.tsx"
Cohesion: 0.14
Nodes (16): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+8 more)

### Community 9 - "toFaDigits"
Cohesion: 0.15
Nodes (27): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, JournalPage() (+19 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, @aws-sdk/client-s3, dotenv, graphql, next, payload, @payloadcms/next, @payloadcms/plugin-seo (+17 more)

### Community 11 - "gameToken.ts"
Cohesion: 0.17
Nodes (12): port, server, token(), until(), wait(), gamesSecret(), sign(), signGuestToken() (+4 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.10
Nodes (29): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, at() (+21 more)

### Community 13 - "[locale]/layout.tsx"
Cohesion: 0.10
Nodes (26): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+18 more)

### Community 14 - "PricesRoom.tsx"
Cohesion: 0.12
Nodes (27): faMoney(), MoneyInput(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant (+19 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.06
Nodes (62): dynamic, LoginPage(), metadata, safeNext(), forgetRate(), ActionResult, audit(), changePasswordAction() (+54 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (33): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+25 more)

### Community 19 - "Posts.ts"
Cohesion: 0.20
Nodes (10): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+2 more)

### Community 20 - "MenuDesk.tsx"
Cohesion: 0.08
Nodes (35): CategoryDraft, CategoryDraftInput, deleteItemAction(), first(), ItemDraft, ItemDraftInput, money, saveCategoryAction() (+27 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.19
Nodes (12): apps_web_src_modules_site_components_harbor_module, Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key() (+4 more)

### Community 22 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (25): metadata, apps_web_src_app_site_locale_voices_record_record_module, Cassette(), apps_web_src_modules_voices_components_cassette_module, apps_web_src_modules_voices_components_desk_module, coil(), CORD_IN, DeskState (+17 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.09
Nodes (40): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+32 more)

### Community 24 - "passes.ts"
Cohesion: 0.13
Nodes (22): dynamic, POST(), dynamic, GET(), dynamic, GamesPage(), metadata, cleanFa() (+14 more)

### Community 25 - "qr.ts"
Cohesion: 0.15
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 26 - "payload.config.ts"
Cohesion: 0.10
Nodes (21): Authors, group, JournalCategories, Tags, StaffPhotos, notifyVoiceTask, purgeAnalyticsTask, group (+13 more)

### Community 27 - "faNum"
Cohesion: 0.08
Nodes (31): LogoutKey(), faNum(), Sheet(), Toast, useDialog(), QType, blankQ(), Builder() (+23 more)

### Community 28 - "members/server.ts"
Cohesion: 0.08
Nodes (37): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+29 more)

### Community 29 - "surveys/queries.ts"
Cohesion: 0.27
Nodes (10): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys(), getSurveyBySlug(), isSurveyOpen(), PublicSurvey (+2 more)

### Community 30 - "llms.ts"
Cohesion: 0.15
Nodes (16): GET(), revalidate, GET(), revalidate, globalChange(), lastChange(), newest(), Payload (+8 more)

### Community 31 - "Tapes.tsx"
Cohesion: 0.10
Nodes (43): formatDayMonth(), formatDuration(), Browse(), Finding, apps_web_src_modules_voices_components_browse_module, RowFace(), START, apps_web_src_modules_voices_components_listen_module (+35 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.10
Nodes (31): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Daypart (+23 more)

### Community 33 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.19
Nodes (20): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+12 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "og"
Cohesion: 0.19
Nodes (13): apps_web_src_app_site_locale_about_about_module, generateMetadata(), revalidate, generateMetadata(), generateMetadata(), metadata, metadata, revalidate (+5 more)

### Community 36 - "Shell.tsx"
Cohesion: 0.14
Nodes (23): dynamic, MePage(), metadata, badgesAction(), BadgeContext, Badges, FrameGate(), useBadges() (+15 more)

### Community 37 - "SailNav.tsx"
Cohesion: 0.13
Nodes (15): apps_web_src_modules_site_components_chrome_module, HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteFooter() (+7 more)

### Community 38 - "access.ts"
Cohesion: 0.13
Nodes (16): guardFields(), AnalyticsEvents, allow(), allowField(), isStaff(), MEDIA_KEYS, nobody(), publishedOrStaff() (+8 more)

### Community 39 - "verify/route.ts"
Cohesion: 0.25
Nodes (10): dynamic, MISSES, SignIn(), send(), verify(), phone(), memberVerifySchema, latinDigits() (+2 more)

### Community 40 - "formatPrice"
Cohesion: 0.17
Nodes (22): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+14 more)

### Community 41 - "Crate.tsx"
Cohesion: 0.16
Nodes (15): removeRecordAction(), AddSheet(), Crate(), move(), apps_web_src_modules_counter_rooms_music_crate_module, RecordSheet(), toneOf(), TONES (+7 more)

### Community 42 - "menu/queries.ts"
Cohesion: 0.16
Nodes (16): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), FlavorMap, DietTag, Ingredient (+8 more)

### Community 43 - "trayStore.ts"
Cohesion: 0.19
Nodes (17): DieCard(), closeIcon, useFold(), apps_web_src_modules_menu_components_popups_module, Tray(), addToTray(), clearTray(), empty (+9 more)

### Community 44 - "season.spec.ts"
Cohesion: 0.12
Nodes (12): MONTH_THEMES, codes, tag, adminApi(), BASE, KEEPER, ROOMS, MORE (+4 more)

### Community 45 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (28): ArticlePage(), authorLd(), generateMetadata(), revalidate, mediaAbsoluteUrl(), formatDate(), apps_web_src_modules_content_components_article_module, ArticleBar() (+20 more)

### Community 46 - "session.ts"
Cohesion: 0.13
Nodes (27): dynamic, JournalRoom(), metadata, dynamic, MenuRoom(), metadata, asMedia(), MediaLike (+19 more)

### Community 47 - "[locale]/menu/page.tsx"
Cohesion: 0.19
Nodes (11): MEAL_LABEL, MenuPage(), revalidate, mentions(), Named, storiesForItems(), StoryLink, StoryText (+3 more)

### Community 48 - "seed.ts"
Cohesion: 0.16
Nodes (18): OFF_MENU, brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+10 more)

### Community 49 - "contracts/src/index.ts"
Cohesion: 0.12
Nodes (18): dynamic, ANALYTICS_EVENTS, analyticsEventSchema, answerValueSchema, GuestNameInput, packages_contracts_src_index_isallowedaudiomime, memberCodeSchema, MemberProfileInput (+10 more)

### Community 50 - "season.ts"
Cohesion: 0.24
Nodes (15): JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), toJalali(), SeasonSheet, offSeason(), quarter(), SEASON_THEMES (+7 more)

### Community 51 - "persian.ts"
Cohesion: 0.25
Nodes (5): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+9 more)

### Community 54 - "Booth.tsx"
Cohesion: 0.14
Nodes (16): Booth(), decide(), dropPhoto(), saveWords(), EraseButton(), apps_web_src_modules_counter_rooms_voices_booth_module, MOOD_HEX, Pile (+8 more)

### Community 55 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 56 - "home/data.ts"
Cohesion: 0.21
Nodes (14): daysBetween(), tehranDate(), getShelf(), idOf(), thumb(), MenuDesk(), moveCat(), moveItem() (+6 more)

### Community 57 - "GamesApp.tsx"
Cohesion: 0.16
Nodes (12): metadata, apps_web_src_modules_games_components_games_module, claim(), Door(), go(), ERRORS, GamesApp(), GuestPass (+4 more)

### Community 58 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (19): CLAUDE.md (project instructions for Claude), graphify usage rules (query first, update after code changes), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+11 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "Architecture doc"
Cohesion: 0.18
Nodes (13): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, First-party analytics (no cookies, GPC/DNT respected, retention purge), Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants) (+5 more)

### Community 61 - "jalali.ts"
Cohesion: 0.30
Nodes (15): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+7 more)

### Community 62 - "keys.ts"
Cohesion: 0.15
Nodes (21): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), dynamic, KeysPage(), metadata, PersonVM, Door, rank(), RING_ORDER (+13 more)

### Community 63 - "README.md"
Cohesion: 0.18
Nodes (12): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+4 more)

### Community 64 - "reports/page.tsx"
Cohesion: 0.15
Nodes (17): dynamic, metadata, ReportsRoom(), Drizzle, getLogbook(), Logbook, Row, dayLabel() (+9 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.14
Nodes (14): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), Every change is logged (AuditLog: who, when, what), PriceChanges (read-only price history), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger) (+6 more)

### Community 67 - "Dooz.ts"
Cohesion: 0.15
Nodes (12): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+4 more)

### Community 68 - "ItemSheet.tsx"
Cohesion: 0.16
Nodes (13): CupDiagram(), ING, Steam(), TasteMeter(), TAG_LABEL, apps_web_src_modules_menu_components_menu_module, DIET_TAGS, Emblem (+5 more)

### Community 69 - "members/me/route.ts"
Cohesion: 0.23
Nodes (12): DELETE(), dynamic, GET(), dynamic, MePage(), metadata, currentMember(), deleteMember() (+4 more)

### Community 70 - "track"
Cohesion: 0.25
Nodes (12): useSitePath(), AnalyticsTracker(), flush(), getSource(), optedOut(), queue, sessionId(), setSource() (+4 more)

### Community 71 - "config.ts"
Cohesion: 0.23
Nodes (9): defaultLocale, Locale, localeMeta, locales, config, proxy(), withSessionHeaders(), i18n / RTL (Persian default locale, clean URLs, logical properties) (+1 more)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.29
Nodes (6): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, نکته‌ها

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.34
Nodes (10): Signboard, apps_web_src_modules_counter_rooms_settings_signboard_module, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 75 - "main"
Cohesion: 0.38
Nodes (4): main(), setup.sh script, main(), update.sh script

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.18
Nodes (6): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "Surveys.ts"
Cohesion: 0.21
Nodes (10): formatSlug(), slugField(), normalizeFa(), toLatinDigits(), slugify(), common, options, questionBlocks (+2 more)

### Community 80 - "ItemCard.tsx"
Cohesion: 0.20
Nodes (14): apps_web_src_modules_menu_components_season_module, Card(), houseCardClass, seasonCardClass, SeasonDress(), SeasonLeft(), SeasonPick, SeasonRibbon() (+6 more)

### Community 81 - "route.tsx"
Cohesion: 0.20
Nodes (14): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+6 more)

### Community 82 - "HallView.tsx"
Cohesion: 0.13
Nodes (18): apps_web_src_modules_games_components_dooz_module, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+10 more)

### Community 83 - "soundsLike.ts"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), Haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "Users.ts"
Cohesion: 0.16
Nodes (13): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+5 more)

### Community 86 - "jsonld.tsx"
Cohesion: 0.20
Nodes (12): robots(), AboutPage(), metadata, revalidate, VoicesPage(), apps_web_src_app_site_locale_voices_voices_module, DAY_MAP, ORG_ID (+4 more)

### Community 87 - "Hall"
Cohesion: 0.25
Nodes (3): clear(), Hall, GuestClaims

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "next.config.ts"
Cohesion: 0.15
Nodes (9): csp, dirname, httpsSite, nextConfig, securityHeaders, created, photoFile, ref_path (+1 more)

### Community 91 - "demo-voices.ts"
Cohesion: 0.32
Nodes (7): Demo, DEMOS, dirname, hum(), ref(), run(), ref_fs

### Community 92 - "useHall.ts"
Cohesion: 0.20
Nodes (12): Invite, Closed, Invite, Line, Outgoing, Table, toList(), useHall() (+4 more)

### Community 93 - "(payload)/layout.tsx"
Cohesion: 0.15
Nodes (6): apps_web_src_app_payload_admin_importmap, apps_web_src_app_payload_admin_importmap_importmap, Args, Args, apps_web_src_app_payload_custom, Args

### Community 94 - "[locale]/page.tsx"
Cohesion: 0.18
Nodes (11): apps_web_src_app_site_locale_home_module, generateMetadata(), HomePage(), revalidate, SeasonFeature(), DAY_FA, OpeningHours(), apps_web_src_modules_site_components_spotlight_module (+3 more)

### Community 95 - "SurveyRunner.tsx"
Cohesion: 0.16
Nodes (11): apps_web_src_modules_surveys_components_survey_module, Answers, Question(), Stage, MOOD_INK, MOOD_LABELS, MOOD_ORDER, PUBLIC_STATUSES (+3 more)

### Community 96 - "Voices.ts"
Cohesion: 0.11
Nodes (19): href(), JOURNAL_LISTS, revalidateSite(), MenuCategories, EMBLEMS, HOUR_RE, INKS, SLEEVE_TONES (+11 more)

### Community 97 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 98 - "games.ts"
Cohesion: 0.24
Nodes (8): Guest, GuestT, HallState, GamePasses, GAMES, isReadyGame(), NAME_MAX, READY_GAMES

### Community 99 - "MenuItems.ts"
Cohesion: 0.25
Nodes (6): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), ITEM_STATUS

### Community 100 - "CardStamp.tsx"
Cohesion: 0.39
Nodes (6): apps_web_src_modules_members_components_card_module, CARD_EVENT, CardHint, readCardHint(), CardStamp(), MEMBER_HINT_COOKIE

### Community 101 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 102 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.25
Nodes (8): Blue Card guest profile (کارت آبی), Path B: invite only where it pays off, /me «کارت من» page, member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 104 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 105 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 106 - "pre-commit"
Cohesion: 0.50
Nodes (3): pre-commit script, GRAPHIFY_MAX_WORKERS, PYTHONHASHSEED

### Community 110 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 125 - "SeasonLayer.tsx"
Cohesion: 0.29
Nodes (5): apps_web_src_modules_menu_components_seasonlayer_module, SeasonLayer(), SeasonMini(), SeasonPiece, SEASON_LAYERS

### Community 130 - "StaffNotes.ts"
Cohesion: 0.32
Nodes (6): ownMarks(), readMine(), StaffNoteMarks, StaffNotes, NOTE_DETAIL_MAX, NOTE_TEXT_MAX

### Community 153 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 154 - "SurveyResults.tsx"
Cohesion: 0.60
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 155 - "logout/route.ts"
Cohesion: 0.67
Nodes (3): dynamic, POST(), signOut()

### Community 156 - "Never invent café facts (prices, address, hours)"
Cohesion: 0.50
Nodes (4): Never invent café facts (prices, address, hours), SiteSettings hoursExceptions (closures, special hours), Nothing fabricated is published, سر در (café settings room: hours on brass plate, address, map)

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **596 isolated node(s):** `name`, `version`, `private`, `type`, `description` (+591 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `requireStaff`, `src/constants.ts`, `security.ts`, `counter/page.tsx`, `toFaDigits`, `TicketBooth.tsx`, `[locale]/layout.tsx`, `PricesRoom.tsx`, `counter/actions.ts`, `WritingDesk.tsx`, `MenuDesk.tsx`, `passes.ts`, `logout/route.ts`, `members/server.ts`, `surveys/queries.ts`, `llms.ts`, `Tapes.tsx`, `Shell.tsx`, `Crate.tsx`, `menu/queries.ts`, `journal/[slug]/page.tsx`, `session.ts`, `[locale]/menu/page.tsx`, `home/data.ts`, `keys.ts`, `reports/page.tsx`, `members/me/route.ts`, `SignboardRoom.tsx`, `jsonld.tsx`, `[locale]/page.tsx`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `Gramophone.tsx`, `VoiceRecorder.tsx`, `MyCard.tsx`, `counter/page.tsx`, `TicketBooth.tsx`, `RecordFlow.tsx`, `Tapes.tsx`, `MenuExperience.tsx`, `og`, `Shell.tsx`, `verify/route.ts`, `formatPrice`, `menu/queries.ts`, `trayStore.ts`, `journal/[slug]/page.tsx`, `season.ts`, `persian.ts`, `home/data.ts`, `GamesApp.tsx`, `keys.ts`, `ItemSheet.tsx`, `track`, `Surveys.ts`, `ItemCard.tsx`, `route.tsx`, `[locale]/page.tsx`, `SurveyRunner.tsx`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`, `getPayloadClient`, `config.ts`, `Never invent café facts (prices, address, hours)`, `home/data.ts`, `faNum`, `Architecture doc`, `keys.ts`, `README.md`?**
  _High betweenness centrality (0.039) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _596 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ShopWindow.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1471861471861472 - nodes in this community are weakly interconnected._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07644110275689223 - nodes in this community are weakly interconnected._