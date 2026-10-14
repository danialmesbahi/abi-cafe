# Graph Report - Abi Cafe  (2026-10-14)

## Corpus Check
- 437 files · ~230,134 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2680 nodes · 6669 edges · 167 communities (144 shown, 23 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `ca004bed`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- menu/data.ts
- Gramophone.tsx
- engine/sections.ts
- Tapes.tsx
- security.ts
- members/server.ts
- getPayloadClient
- menu/queries.ts
- Shell
- toFaDigits
- dependencies
- HallView.tsx
- TicketBooth.tsx
- counter/me/page.tsx
- keys.ts
- voice.spec.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- journal/[slug]/page.tsx
- jsonld.tsx
- HarborHero.tsx
- formatPrice
- preview-main.mjs
- games/package.json
- qr.ts
- PasswordForm.tsx
- SiteFooter.tsx
- MenuCategories.ts
- passes.ts
- llms.ts
- Browse.tsx
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- games.ts
- state.ts
- Hall.ts
- VoiceRecorder.tsx
- games.spec.ts
- boot.ts
- [locale]/layout.tsx
- trayStore.ts
- [locale]/menu/page.tsx
- home/data.ts
- counter/actions.ts
- members/collections.ts
- faNum
- seed.ts
- Voices.ts
- session.ts
- gameToken.ts
- contracts/package.json
- compilerOptions
- ItemCard.tsx
- devDependencies
- surveys/queries.ts
- soundsLike.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- Hall
- (payload)/layout.tsx
- import-music.ts
- Users.ts
- Surveys.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- Posts.ts
- engine/server.ts
- useHall.ts
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- persian.ts
- update.sh
- sfx.ts
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- ForYou.tsx
- payload.config.ts
- MyCard.tsx
- counter/layout.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- Never invent café facts (prices, address, hours)
- SailNav.tsx
- setup-password.sh
- tokens/package.json
- Morning daily job (archive board, expire sold-out, roll up stats)
- track
- backup.sh
- SectionGate.tsx
- helpers.ts
- route.tsx
- MenuDesk.tsx
- web/package.json
- doors.ts
- access.ts
- PricesRoom.tsx
- apps_web_src_modules_counter_rooms_prices_prices_module
- Blue Card guest profile (کارت آبی)
- engine/page.tsx
- persianText.ts
- اتاق‌ها (staff rooms, one per door)
- pre-commit
- StaffNotes.ts
- off-menu-to-menu.ts
- ref_vitest
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- migrations/index.ts
- Shell.tsx
- Dooz
- demo-voices.ts
- [...slug]/route.ts
- contracts/src/index.ts
- ModerationPanel.tsx
- MenuHero.tsx
- shot.mjs
- serverErrors.ts
- notes.ts
- install-git-hooks.sh
- today/data.ts
- cdn-mode.sh
- engine-setup.sh
- @abi/tokens
- next.config.ts
- AGENTS.md
- @colyseus/sdk
- cross-env
- payload
- @payloadcms/db-postgres
- @payloadcms/richtext-lexical
- @payloadcms/storage-s3
- @payloadcms/ui
- react
- zod
- SurveyResults.tsx
- engine.test.ts
- [locale]/page.tsx
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 155 edges
2. `toFaDigits()` - 83 edges
3. `actor()` - 57 edges
4. `say()` - 52 edges
5. `faNum()` - 42 edges
6. `holds()` - 38 edges
7. `logRoom()` - 36 edges
8. `requireStaff()` - 36 edges
9. `useToast()` - 31 edges
10. `track()` - 30 edges

## Surprising Connections (you probably didn't know these)
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Communities (167 total, 23 thin omitted)

### Community 0 - "menu/data.ts"
Cohesion: 0.13
Nodes (21): dynamic, metadata, MusicRoom(), Sheet, DeskImage, toDeskImage(), AddSheet(), Crate() (+13 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (50): ARM, breathes(), Crate, Gramophone(), HORN, apps_web_src_modules_music_components_gramophone_module, PLATTER, reduced() (+42 more)

### Community 2 - "engine/sections.ts"
Cohesion: 0.11
Nodes (28): manifest(), lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT (+20 more)

### Community 3 - "Tapes.tsx"
Cohesion: 0.17
Nodes (23): formatDayMonth(), formatDuration(), RowFace(), START, apps_web_src_modules_voices_components_listen_module, apps_web_src_modules_voices_components_photo_module, PhotoView(), seekVoice (+15 more)

### Community 4 - "security.ts"
Cohesion: 0.10
Nodes (49): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+41 more)

### Community 5 - "members/server.ts"
Cohesion: 0.07
Nodes (45): DELETE(), dynamic, GET(), dynamic, MePage(), metadata, codeHashOf(), CodeResult (+37 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (62): generateStaticParams(), getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction() (+54 more)

### Community 7 - "menu/queries.ts"
Cohesion: 0.19
Nodes (16): ChoiceGroupVM, apps_web_src_modules_menu_components_picks_module, DietTag, Emblem, EMBLEM_ART, Ingredient, Ink, Meal (+8 more)

### Community 8 - "Shell"
Cohesion: 0.11
Nodes (20): dynamic, metadata, dynamic, metadata, dynamic, metadata, ReportsRoom(), Shell() (+12 more)

### Community 9 - "toFaDigits"
Cohesion: 0.19
Nodes (19): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, generateMetadata() (+11 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.11
Nodes (19): apps_web_src_modules_games_components_dooz_module, centre(), DoozState, DoozTable(), Player, Tag(), Naming(), GameGlyph() (+11 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.09
Nodes (31): dynamic, GamesRoom(), metadata, issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket (+23 more)

### Community 13 - "counter/me/page.tsx"
Cohesion: 0.18
Nodes (10): dynamic, MePage(), metadata, GLYPH, INK_HEX, INK_LIGHT, KeyGlyph(), TAG_FACE (+2 more)

### Community 14 - "keys.ts"
Cohesion: 0.12
Nodes (24): dynamic, KeysPage(), metadata, KeyBoard(), label(), NewPersonSheet(), ordered(), PersonSheet() (+16 more)

### Community 15 - "voice.spec.ts"
Cohesion: 0.29
Nodes (6): call(), created, photoFile, speak(), ref_path, ref_url

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (38): dynamic, JournalRoom(), metadata, LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block (+30 more)

### Community 19 - "journal/[slug]/page.tsx"
Cohesion: 0.08
Nodes (38): ArticlePage(), authorLd(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN, relativeUrl() (+30 more)

### Community 20 - "jsonld.tsx"
Cohesion: 0.19
Nodes (16): robots(), AboutPage(), JournalPage(), metadata, revalidate, metadata, revalidate, VoicesPage() (+8 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.19
Nodes (12): apps_web_src_modules_site_components_harbor_module, Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key() (+4 more)

### Community 22 - "formatPrice"
Cohesion: 0.19
Nodes (20): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+12 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.09
Nodes (40): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+32 more)

### Community 24 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 25 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 26 - "PasswordForm.tsx"
Cohesion: 0.14
Nodes (15): LoginResult, PasswordResult, apps_web_src_modules_counter_components_counter_module, Eye(), JsFlag(), PenIcon(), LockIcon(), NewLockIcon() (+7 more)

### Community 27 - "SiteFooter.tsx"
Cohesion: 0.13
Nodes (20): apps_web_src_modules_site_components_footer_module, clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant() (+12 more)

### Community 28 - "MenuCategories.ts"
Cohesion: 0.23
Nodes (10): formatSlug(), slugField(), normalizeFa(), toLatinDigits(), slugify(), Picker(), MenuCategories, EMBLEMS (+2 more)

### Community 29 - "passes.ts"
Cohesion: 0.15
Nodes (17): dynamic, GET(), dynamic, GamesPage(), metadata, Claim, claimPass(), currentPass() (+9 more)

### Community 30 - "llms.ts"
Cohesion: 0.15
Nodes (19): GET(), revalidate, GET(), revalidate, MenuPage(), everything(), globalChange(), lastChange() (+11 more)

### Community 31 - "Browse.tsx"
Cohesion: 0.18
Nodes (19): Browse(), Finding, apps_web_src_modules_voices_components_browse_module, playCounts(), PublicVoice, anyHeard(), CALM, inSection() (+11 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.17
Nodes (20): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), fits() (+12 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (16): CLAUDE.md (project instructions for Claude), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Illustration, not photography (one house style) (+8 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "games.ts"
Cohesion: 0.15
Nodes (15): metadata, apps_web_src_modules_games_components_games_module, claim(), Door(), go(), ERRORS, GamesApp(), GuestPass (+7 more)

### Community 36 - "state.ts"
Cohesion: 0.24
Nodes (12): DEFAULT_MODES, sectionOfPath(), counterModeNow(), G, guestModeNow(), keysIn(), modesNow(), Snapshot (+4 more)

### Community 37 - "Hall.ts"
Cohesion: 0.15
Nodes (15): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+7 more)

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.10
Nodes (31): apps_web_src_modules_surveys_components_survey_module, Answers, Question(), Stage, PublicSurvey, analyse(), peaksFromLevels(), pickRecorderType() (+23 more)

### Community 39 - "games.spec.ts"
Cohesion: 0.29
Nodes (4): send(), codes, phone(), tag

### Community 40 - "boot.ts"
Cohesion: 0.40
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 41 - "[locale]/layout.tsx"
Cohesion: 0.24
Nodes (11): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), OG_IMAGE, getPriceRange (+3 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.19
Nodes (17): DieCard(), closeIcon, useFold(), apps_web_src_modules_menu_components_popups_module, Tray(), addToTray(), clearTray(), empty (+9 more)

### Community 43 - "[locale]/menu/page.tsx"
Cohesion: 0.11
Nodes (24): apps_web_src_app_site_locale_about_about_module, generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL, revalidate (+16 more)

### Community 44 - "home/data.ts"
Cohesion: 0.06
Nodes (62): HomeRoom(), addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali() (+54 more)

### Community 45 - "counter/actions.ts"
Cohesion: 0.17
Nodes (25): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+17 more)

### Community 46 - "members/collections.ts"
Cohesion: 0.14
Nodes (11): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+3 more)

### Community 47 - "faNum"
Cohesion: 0.06
Nodes (50): LogoutKey(), apps_web_src_modules_counter_rooms_home_order_module, glide(), HOLDS, label(), SectionOrder(), ShopWindow(), apps_web_src_modules_counter_rooms_home_window_module (+42 more)

### Community 48 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 49 - "Voices.ts"
Cohesion: 0.21
Nodes (9): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, fakeReq(), revalidateSite (+1 more)

### Community 50 - "session.ts"
Cohesion: 0.08
Nodes (35): ClosedRoom(), dynamic, metadata, dynamic, MenuRoom(), metadata, dynamic, metadata (+27 more)

### Community 51 - "gameToken.ts"
Cohesion: 0.18
Nodes (11): port, server, token(), until(), wait(), gamesSecret(), sign(), signGuestToken() (+3 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+9 more)

### Community 54 - "ItemCard.tsx"
Cohesion: 0.18
Nodes (17): beans(), apps_web_src_modules_menu_components_season_module, Card(), houseCardClass, seasonCardClass, SeasonDress(), SeasonFeature(), SeasonLeft() (+9 more)

### Community 55 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 56 - "surveys/queries.ts"
Cohesion: 0.20
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 57 - "soundsLike.ts"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), Haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+9 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "Hall"
Cohesion: 0.23
Nodes (4): clear(), Hall, isReadyGame(), GuestClaims

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.15
Nodes (6): apps_web_src_app_payload_admin_importmap, apps_web_src_app_payload_admin_importmap_importmap, Args, Args, apps_web_src_app_payload_custom, Args

### Community 62 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 63 - "Users.ts"
Cohesion: 0.18
Nodes (12): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+4 more)

### Community 64 - "Surveys.ts"
Cohesion: 0.12
Nodes (16): defaultLocale, href(), Locale, localeMeta, locales, JOURNAL_LISTS, revalidateSite(), SLEEVE_TONES (+8 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "کار تیمی (Team workflow guide)"
Cohesion: 0.15
Nodes (19): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), graphify usage rules (query first, update after code changes), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333) (+11 more)

### Community 67 - "Posts.ts"
Cohesion: 0.20
Nodes (10): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+2 more)

### Community 68 - "engine/server.ts"
Cohesion: 0.31
Nodes (14): currentSessionId(), device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER() (+6 more)

### Community 69 - "useHall.ts"
Cohesion: 0.20
Nodes (12): Invite, Closed, Invite, Line, Outgoing, Table, toList(), useHall() (+4 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (27): metadata, apps_web_src_app_site_locale_voices_record_record_module, fetchToken(), Cassette(), apps_web_src_modules_voices_components_cassette_module, apps_web_src_modules_voices_components_desk_module, coil(), CORD_IN (+19 more)

### Community 71 - "Architecture doc"
Cohesion: 0.22
Nodes (11): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+3 more)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.20
Nodes (9): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+1 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.23
Nodes (14): dynamic, metadata, SettingsRoom(), getSignboard(), Signboard, apps_web_src_modules_counter_rooms_settings_signboard_module, fa(), SignboardRoom() (+6 more)

### Community 74 - "persian.ts"
Cohesion: 0.16
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, clamp(), Filter, FlavorMap() (+2 more)

### Community 75 - "update.sh"
Cohesion: 0.33
Nodes (7): main(), setup.sh script, deploy(), main(), retry(), update.sh script, warm()

### Community 76 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.18
Nodes (6): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "ForYou.tsx"
Cohesion: 0.22
Nodes (11): Body(), ForYou(), mark(), apps_web_src_modules_counter_components_foryou_module, mark(), markNoteAction(), seenNotesAction(), clock (+3 more)

### Community 81 - "payload.config.ts"
Cohesion: 0.10
Nodes (20): Item, MEALS, AnalyticsEvents, Authors, group, JournalCategories, Tags, closed (+12 more)

### Community 82 - "MyCard.tsx"
Cohesion: 0.09
Nodes (21): apps_web_src_modules_members_components_card_module, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS (+13 more)

### Community 83 - "counter/layout.tsx"
Cohesion: 0.10
Nodes (19): CounterLayout(), metadata, viewport, dynamic, displayFa, displayLatin, fontVariables, serifFa (+11 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "Never invent café facts (prices, address, hours)"
Cohesion: 0.50
Nodes (4): Never invent café facts (prices, address, hours), SiteSettings hoursExceptions (closures, special hours), Nothing fabricated is published, سر در (café settings room: hours on brass plate, address, map)

### Community 86 - "SailNav.tsx"
Cohesion: 0.23
Nodes (8): apps_web_src_modules_site_components_chrome_module, HeaderShell(), Move, MOVES, SailNav(), SiteHeader(), Logo(), Whale()

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 91 - "track"
Cohesion: 0.15
Nodes (17): metadata, useSitePath(), AnalyticsTracker(), flush(), getSource(), optedOut(), queue, sessionId() (+9 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.13
Nodes (5): apps_web_src_modules_engine_components_repair_module, SectionGate(), SECTION_BY_ID, ensureEngine(), guestMode()

### Community 94 - "helpers.ts"
Cohesion: 0.14
Nodes (7): pages, adminApi(), BASE, isOn(), KEEPER, ROOMS, setSeason()

### Community 95 - "route.tsx"
Cohesion: 0.19
Nodes (15): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+7 more)

### Community 96 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (31): Desk, DeskCategory, DeskItem, DeskShelf, blank(), CategoriesSheet(), ING, INK_HEX (+23 more)

### Community 97 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 98 - "doors.ts"
Cohesion: 0.26
Nodes (10): Door, doorsFor(), fa(), rank(), RING_ORDER, Room, ROOMS, roomsOf() (+2 more)

### Community 99 - "access.ts"
Cohesion: 0.15
Nodes (15): guardFields(), allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField(), userOf() (+7 more)

### Community 100 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (35): PricesPage(), getPriceBook(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant (+27 more)

### Community 102 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.25
Nodes (8): Blue Card guest profile (کارت آبی), Path B: invite only where it pays off, /me «کارت من» page, member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.14
Nodes (17): dynamic, EnginePage(), metadata, unlockAction(), apps_web_src_modules_engine_components_engine_module, EngineDoor(), apps_web_src_modules_engine_components_watch_module, fa() (+9 more)

### Community 104 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (12): Adding a staff area: key -> door -> room -> collection access, Adding future modules (store, artists, events, membership), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room) (+4 more)

### Community 106 - "pre-commit"
Cohesion: 0.50
Nodes (3): pre-commit script, GRAPHIFY_MAX_WORKERS, PYTHONHASHSEED

### Community 107 - "StaffNotes.ts"
Cohesion: 0.22
Nodes (8): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes

### Community 108 - "off-menu-to-menu.ts"
Cohesion: 0.60
Nodes (3): OFF_MENU, ctx(), main()

### Community 109 - "ref_vitest"
Cohesion: 0.22
Nodes (10): SignIn(), verify(), Guests room (guests key, wooden card catalogue), members collection (phoneKey HMAC, phoneSealed AES-GCM), Privacy and consent (masked phone, audit-log, account delete), memberProfileSchema, latinDigits(), maskMobile() (+2 more)

### Community 110 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 112 - "Shell.tsx"
Cohesion: 0.09
Nodes (33): dynamic, LoginPage(), metadata, safeNext(), art(), dayLine(), dynamic, HELLO (+25 more)

### Community 114 - "demo-voices.ts"
Cohesion: 0.32
Nodes (7): Demo, DEMOS, dirname, hum(), ref(), run(), ref_fs

### Community 115 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 117 - "contracts/src/index.ts"
Cohesion: 0.06
Nodes (49): dynamic, dynamic, metadata, SITE, SurveysRoom(), LIMIT_SCALE, SECURE_COOKIES, DraftQuestion (+41 more)

### Community 122 - "MenuHero.tsx"
Cohesion: 0.25
Nodes (7): Daypart, LAYERS, MenuHero(), apps_web_src_modules_menu_components_menuhero_module, TABLE_CUP, ChalkNote(), apps_web_src_modules_site_components_chalknote_module

### Community 130 - "notes.ts"
Cohesion: 0.12
Nodes (22): dynamic, metadata, TasksPage(), tehranDate(), Avatar(), apps_web_src_modules_counter_rooms_tasks_tasks_module, Kind, NOTE_DETAIL_MAX (+14 more)

### Community 132 - "today/data.ts"
Cohesion: 0.22
Nodes (9): dynamic, metadata, TodayRoom(), tehranDayLine(), Board, BoardCategory, BoardItem, BoardShelf (+1 more)

### Community 139 - "next.config.ts"
Cohesion: 0.29
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 161 - "SurveyResults.tsx"
Cohesion: 0.60
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 162 - "engine.test.ts"
Cohesion: 0.17
Nodes (9): base32(), totpAt(), RFC-6238, OWNED, RFC-6238, ref_node_crypto, ref_node_module, bytes (+1 more)

### Community 164 - "[locale]/page.tsx"
Cohesion: 0.20
Nodes (10): apps_web_src_app_site_locale_home_module, generateMetadata(), HomePage(), revalidate, getRecords(), DAY_FA, OpeningHours(), apps_web_src_modules_site_components_spotlight_module (+2 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **644 isolated node(s):** `name`, `version`, `private`, `type`, `description` (+639 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **23 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `menu/data.ts`, `notes.ts`, `security.ts`, `today/data.ts`, `members/server.ts`, `menu/queries.ts`, `toFaDigits`, `TicketBooth.tsx`, `counter/me/page.tsx`, `keys.ts`, `WritingDesk.tsx`, `journal/[slug]/page.tsx`, `passes.ts`, `llms.ts`, `Browse.tsx`, `[locale]/page.tsx`, `boot.ts`, `[locale]/layout.tsx`, `[locale]/menu/page.tsx`, `home/data.ts`, `counter/actions.ts`, `session.ts`, `surveys/queries.ts`, `engine/server.ts`, `SignboardRoom.tsx`, `ForYou.tsx`, `route.tsx`, `doors.ts`, `PricesRoom.tsx`, `engine/page.tsx`, `Shell.tsx`, `contracts/src/index.ts`?**
  _High betweenness centrality (0.112) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `Gramophone.tsx`, `Tapes.tsx`, `TicketBooth.tsx`, `counter/me/page.tsx`, `journal/[slug]/page.tsx`, `formatPrice`, `SiteFooter.tsx`, `MenuCategories.ts`, `Browse.tsx`, `MenuExperience.tsx`, `games.ts`, `[locale]/page.tsx`, `VoiceRecorder.tsx`, `games.spec.ts`, `trayStore.ts`, `home/data.ts`, `ItemCard.tsx`, `surveys/queries.ts`, `RecordFlow.tsx`, `persian.ts`, `MyCard.tsx`, `track`, `route.tsx`, `MenuDesk.tsx`, `doors.ts`, `engine/page.tsx`, `ref_vitest`, `Shell.tsx`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Why does `members collection (phoneKey HMAC, phoneSealed AES-GCM)` connect `ref_vitest` to `Blue Card guest profile (کارت آبی)`, `members/collections.ts`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _644 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `menu/data.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12962962962962962 - nodes in this community are weakly interconnected._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07644110275689223 - nodes in this community are weakly interconnected._