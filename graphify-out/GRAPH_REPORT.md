# Graph Report - Abi Cafe  (2026-10-14)

## Corpus Check
- 435 files · ~226,357 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2657 nodes · 6628 edges · 165 communities (143 shown, 22 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b3277d86`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- StaffNotes.ts
- player.ts
- EngineRoom.tsx
- Tapes.tsx
- security.ts
- members/server.ts
- getPayloadClient
- menu/queries.ts
- session.ts
- jsonld.tsx
- dependencies
- HallView.tsx
- TicketBooth.tsx
- counter/page.tsx
- keys.ts
- next.config.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- journal/[slug]/page.tsx
- [locale]/page.tsx
- HarborHero.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- qr.ts
- PasswordForm.tsx
- MenuDesk.tsx
- [slug]/route.ts
- passes.ts
- site.ts
- voices/constants.ts
- MenuExperience.tsx
- Design language v2 doc
- scripts
- contracts/src/index.ts
- config.ts
- gameToken.ts
- VoiceRecorder.tsx
- engine.spec.ts
- engine/server.ts
- [locale]/layout.tsx
- trayStore.ts
- [locale]/menu/page.tsx
- home/data.ts
- counter/actions.ts
- members/collections.ts
- faNum
- seed.ts
- Voices.ts
- Booth.tsx
- surveys/queries.ts
- contracts/package.json
- compilerOptions
- SeasonFeature.tsx
- devDependencies
- members/me/route.ts
- soundsLike.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- Hall
- (payload)/layout.tsx
- import-music.ts
- Users.ts
- Surveys.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- CLAUDE.md (project instructions for Claude)
- Posts.ts
- boot.ts
- engine/sections.ts
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- reports/page.tsx
- update.sh
- Hall.ts
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- DoozTable.tsx
- payload.config.ts
- MyCard.tsx
- toFaDigits
- طرح پروفایل مهمان‌ها («کارت آبی»)
- اتاق‌ها (staff rooms, one per door)
- Dooz
- setup-password.sh
- tokens/package.json
- Morning daily job (archive board, expire sold-out, roll up stats)
- track
- backup.sh
- SectionGate.tsx
- helpers.ts
- route.tsx
- persian.ts
- web/package.json
- maskMobile
- access.ts
- PricesRoom.tsx
- Gramophone.tsx
- Blue Card guest profile (کارت آبی)
- engine/page.tsx
- persianText.ts
- counter/layout.tsx
- pre-commit
- SailNav.tsx
- off-menu-to-menu.ts
- MiniPlayer.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- migrations/index.ts
- Rail.tsx
- games.ts
- demo-voices.ts
- [...slug]/route.ts
- src/constants.ts
- ModerationPanel.tsx
- MenuHero.tsx
- shot.mjs
- serverErrors.ts
- notes.ts
- install-git-hooks.sh
- payload.ts
- cdn-mode.sh
- engine-setup.sh
- @abi/tokens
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
- ref_node_crypto
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 155 edges
2. `toFaDigits()` - 83 edges
3. `actor()` - 57 edges
4. `say()` - 52 edges
5. `faNum()` - 40 edges
6. `holds()` - 38 edges
7. `logRoom()` - 36 edges
8. `requireStaff()` - 36 edges
9. `useToast()` - 33 edges
10. `track()` - 30 edges

## Surprising Connections (you probably didn't know these)
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Nothing fabricated is published`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/phase2-design-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md

## Import Cycles
- None detected.

## Communities (165 total, 22 thin omitted)

### Community 0 - "StaffNotes.ts"
Cohesion: 0.21
Nodes (9): isStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes, NOTE_DETAIL_MAX (+1 more)

### Community 1 - "player.ts"
Cohesion: 0.16
Nodes (21): MiniPlayer(), AudioKind, el(), idle(), initial, listeners, nextTrack(), Playable (+13 more)

### Community 2 - "EngineRoom.tsx"
Cohesion: 0.12
Nodes (23): lockAction(), setModeAction(), SwitchResult, unlockAction(), apps_web_src_modules_engine_components_engine_module, EngineDoor(), clock, COUNTER_HINT (+15 more)

### Community 3 - "Tapes.tsx"
Cohesion: 0.10
Nodes (44): formatDayMonth(), formatDuration(), Browse(), Finding, apps_web_src_modules_voices_components_browse_module, RowFace(), START, apps_web_src_modules_voices_components_listen_module (+36 more)

### Community 4 - "security.ts"
Cohesion: 0.11
Nodes (27): dynamic, POST(), POST(), dynamic, GET(), PURPOSES, downsample(), dynamic (+19 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (35): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+27 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.09
Nodes (64): getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story (+56 more)

### Community 7 - "menu/queries.ts"
Cohesion: 0.10
Nodes (25): ChoiceGroupVM, apps_web_src_modules_menu_components_choicepop_module, CupDiagram(), ING, Steam(), TasteMeter(), TAG_LABEL, apps_web_src_modules_menu_components_menu_module (+17 more)

### Community 8 - "session.ts"
Cohesion: 0.08
Nodes (45): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+37 more)

### Community 9 - "jsonld.tsx"
Cohesion: 0.15
Nodes (26): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+18 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.13
Nodes (18): Invite, clock, CLOSED, dayKey, HallView(), PickGame(), until(), Closed (+10 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.08
Nodes (34): LogoutKey(), issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+26 more)

### Community 13 - "counter/page.tsx"
Cohesion: 0.11
Nodes (20): dynamic, metadata, art(), dayLine(), dynamic, HELLO, hourNow(), LINE (+12 more)

### Community 14 - "keys.ts"
Cohesion: 0.11
Nodes (28): ClosedRoom(), dynamic, metadata, KeysPage(), MePage(), PersonVM, Door, doorsFor() (+20 more)

### Community 15 - "next.config.ts"
Cohesion: 0.22
Nodes (7): csp, dirname, httpsSite, nextConfig, securityHeaders, Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), allowedDevOrigins for phone testing on LAN

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (28): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+20 more)

### Community 19 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (29): ArticlePage(), authorLd(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), MediaLike, formatDate(), apps_web_src_modules_content_components_article_module (+21 more)

### Community 20 - "[locale]/page.tsx"
Cohesion: 0.16
Nodes (17): apps_web_src_app_site_locale_home_module, MenuPage(), generateMetadata(), HomePage(), revalidate, everything(), globalChange(), lastChange() (+9 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.19
Nodes (12): apps_web_src_modules_site_components_harbor_module, Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key() (+4 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.20
Nodes (21): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+13 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.09
Nodes (40): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+32 more)

### Community 24 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 25 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 26 - "PasswordForm.tsx"
Cohesion: 0.19
Nodes (14): setNameAction(), apps_web_src_modules_counter_components_counter_module, Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon(), NewLockIcon() (+6 more)

### Community 27 - "MenuDesk.tsx"
Cohesion: 0.09
Nodes (27): deleteItemAction(), Desk, DeskCategory, DeskItem, DeskShelf, blank(), CategoryEditor(), ING (+19 more)

### Community 28 - "[slug]/route.ts"
Cohesion: 0.19
Nodes (22): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+14 more)

### Community 29 - "passes.ts"
Cohesion: 0.12
Nodes (24): dynamic, POST(), dynamic, GET(), dynamic, GamesPage(), metadata, cleanFa() (+16 more)

### Community 30 - "site.ts"
Cohesion: 0.13
Nodes (18): GET(), revalidate, GET(), revalidate, robots(), AboutPage(), metadata, revalidate (+10 more)

### Community 31 - "voices/constants.ts"
Cohesion: 0.25
Nodes (7): MOOD_ORDER, MOOD_TAPE, PUBLIC_STATUSES, THEME_LABELS, VOICE_STATUS, VoiceStatus, Mood

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.16
Nodes (23): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Meal (+15 more)

### Community 33 - "Design language v2 doc"
Cohesion: 0.20
Nodes (12): packages/tokens (colour/type/space/motion tokens), Design language v2 doc, «آبی» design language (blue protagonist), Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Illustration, not photography (one house style), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die) (+4 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "contracts/src/index.ts"
Cohesion: 0.12
Nodes (17): analyticsEventSchema, answerValueSchema, GuestNameInput, packages_contracts_src_index_isallowedaudiomime, memberCodeSchema, MemberProfileInput, memberProfileSchema, memberVerifySchema (+9 more)

### Community 36 - "config.ts"
Cohesion: 0.25
Nodes (8): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), i18n / RTL (Persian default locale, clean URLs, logical properties)

### Community 37 - "gameToken.ts"
Cohesion: 0.18
Nodes (11): port, server, token(), until(), wait(), gamesSecret(), sign(), signGuestToken() (+3 more)

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.23
Nodes (15): analyse(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, apps_web_src_modules_voices_components_recorder_module, RotaryDial(), Take (+7 more)

### Community 39 - "engine.spec.ts"
Cohesion: 0.14
Nodes (6): OWNED, codes, tag, BASE, KEEPER, ROOMS

### Community 40 - "engine/server.ts"
Cohesion: 0.28
Nodes (15): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), readStoredModes() (+7 more)

### Community 41 - "[locale]/layout.tsx"
Cohesion: 0.11
Nodes (21): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin, generateMetadata(), SiteLayout() (+13 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.19
Nodes (17): DieCard(), closeIcon, useFold(), apps_web_src_modules_menu_components_popups_module, Tray(), addToTray(), clearTray(), empty (+9 more)

### Community 43 - "[locale]/menu/page.tsx"
Cohesion: 0.11
Nodes (24): apps_web_src_app_site_locale_about_about_module, generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL, revalidate (+16 more)

### Community 44 - "home/data.ts"
Cohesion: 0.06
Nodes (67): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+59 more)

### Community 45 - "counter/actions.ts"
Cohesion: 0.09
Nodes (40): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+32 more)

### Community 46 - "members/collections.ts"
Cohesion: 0.14
Nodes (11): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+3 more)

### Community 47 - "faNum"
Cohesion: 0.06
Nodes (47): Body(), ForYou(), mark(), apps_web_src_modules_counter_components_foryou_module, faNum(), useToast(), AddSheet(), Crate() (+39 more)

### Community 48 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 49 - "Voices.ts"
Cohesion: 0.19
Nodes (10): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+2 more)

### Community 50 - "Booth.tsx"
Cohesion: 0.14
Nodes (16): Booth(), decide(), dropPhoto(), saveWords(), EraseButton(), apps_web_src_modules_counter_rooms_voices_booth_module, Pile, pileOf() (+8 more)

### Community 51 - "surveys/queries.ts"
Cohesion: 0.20
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+9 more)

### Community 54 - "SeasonFeature.tsx"
Cohesion: 0.20
Nodes (15): apps_web_src_modules_menu_components_season_module, Card(), houseCardClass, seasonCardClass, SeasonDress(), SeasonFeature(), SeasonLeft(), SeasonPick (+7 more)

### Community 55 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 56 - "members/me/route.ts"
Cohesion: 0.25
Nodes (11): DELETE(), dynamic, GET(), dynamic, MePage(), metadata, currentMember(), deleteMember() (+3 more)

### Community 57 - "soundsLike.ts"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), Haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (18): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+10 more)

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
Cohesion: 0.19
Nodes (11): ctx(), dirname, run(), sleeveImage(), MUSIC, call(), created, photoFile (+3 more)

### Community 63 - "Users.ts"
Cohesion: 0.24
Nodes (9): SECURE_COOKIES, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL (+1 more)

### Community 64 - "Surveys.ts"
Cohesion: 0.12
Nodes (15): href(), JOURNAL_LISTS, revalidateSite(), MenuCategories, EMBLEMS, HOUR_RE, INKS, SLEEVE_TONES (+7 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (21): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), CLAUDE.md (project instructions for Claude), graphify usage rules (query first, update after code changes), Never invent café facts (prices, address, hours), Secrets and per-developer local data rules (+13 more)

### Community 67 - "Posts.ts"
Cohesion: 0.15
Nodes (16): formatSlug(), slugField(), normalizeFa(), readingMinutes(), toLatinDigits(), slugify(), articleBlocks, EmbedBlock (+8 more)

### Community 68 - "boot.ts"
Cohesion: 0.24
Nodes (11): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, setSnapshot(), base32() (+3 more)

### Community 69 - "engine/sections.ts"
Cohesion: 0.14
Nodes (20): manifest(), CounterMode, GUEST_MODES, GuestMode, MODE_LABEL, Section, SECTION_BY_ID, SectionId (+12 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.07
Nodes (34): metadata, apps_web_src_app_site_locale_voices_record_record_module, fetchToken(), uploadWithProgress(), Cassette(), apps_web_src_modules_voices_components_cassette_module, apps_web_src_modules_voices_components_desk_module, coil() (+26 more)

### Community 71 - "Architecture doc"
Cohesion: 0.18
Nodes (13): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), SeaweedFS S3 gateway service (:8333), Architecture doc, Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants) (+5 more)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.20
Nodes (9): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+1 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.34
Nodes (10): Signboard, apps_web_src_modules_counter_rooms_settings_signboard_module, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "reports/page.tsx"
Cohesion: 0.17
Nodes (14): dynamic, metadata, ReportsRoom(), Logbook, dayLabel(), DEVICE, fa(), faD() (+6 more)

### Community 75 - "update.sh"
Cohesion: 0.33
Nodes (7): main(), setup.sh script, deploy(), main(), retry(), update.sh script, warm()

### Community 76 - "Hall.ts"
Cohesion: 0.16
Nodes (14): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+6 more)

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.18
Nodes (6): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "DoozTable.tsx"
Cohesion: 0.21
Nodes (9): apps_web_src_modules_games_components_dooz_module, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+1 more)

### Community 81 - "payload.config.ts"
Cohesion: 0.11
Nodes (18): Item, MEALS, Authors, group, JournalCategories, Tags, closed, EngineLog (+10 more)

### Community 82 - "MyCard.tsx"
Cohesion: 0.10
Nodes (21): apps_web_src_modules_members_components_card_module, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS (+13 more)

### Community 83 - "toFaDigits"
Cohesion: 0.12
Nodes (23): toFaDigits(), apps_web_src_modules_site_components_footer_module, clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow() (+15 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (9): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement) (+1 more)

### Community 91 - "track"
Cohesion: 0.13
Nodes (17): metadata, flush(), getSource(), optedOut(), queue, sessionId(), track(), ErrorWatch() (+9 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.15
Nodes (3): apps_web_src_modules_engine_components_repair_module, SectionGate(), guestMode()

### Community 94 - "helpers.ts"
Cohesion: 0.23
Nodes (4): pages, adminApi(), isOn(), setSeason()

### Community 95 - "route.tsx"
Cohesion: 0.19
Nodes (15): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+7 more)

### Community 96 - "persian.ts"
Cohesion: 0.16
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, clamp(), Filter, FlavorMap() (+2 more)

### Community 97 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 98 - "maskMobile"
Cohesion: 0.22
Nodes (10): SignIn(), send(), verify(), phone(), Guests room (guests key, wooden card catalogue), members collection (phoneKey HMAC, phoneSealed AES-GCM), Privacy and consent (masked phone, audit-log, account delete), latinDigits() (+2 more)

### Community 99 - "access.ts"
Cohesion: 0.11
Nodes (21): guardFields(), AnalyticsEvents, pausedKeys(), allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody() (+13 more)

### Community 100 - "PricesRoom.tsx"
Cohesion: 0.12
Nodes (27): faMoney(), MoneyInput(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant (+19 more)

### Community 101 - "Gramophone.tsx"
Cohesion: 0.13
Nodes (20): ARM, breathes(), Crate, Gramophone(), HORN, apps_web_src_modules_music_components_gramophone_module, PLATTER, reduced() (+12 more)

### Community 102 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.25
Nodes (8): Blue Card guest profile (کارت آبی), Path B: invite only where it pays off, /me «کارت من» page, member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.16
Nodes (16): dynamic, EnginePage(), metadata, apps_web_src_modules_engine_components_watch_module, fa(), Grade, WatchDeck(), when (+8 more)

### Community 104 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "counter/layout.tsx"
Cohesion: 0.14
Nodes (14): CounterLayout(), metadata, viewport, dynamic, badgesAction(), BadgeContext, Badges, FrameGate() (+6 more)

### Community 106 - "pre-commit"
Cohesion: 0.50
Nodes (3): pre-commit script, GRAPHIFY_MAX_WORKERS, PYTHONHASHSEED

### Community 107 - "SailNav.tsx"
Cohesion: 0.23
Nodes (8): apps_web_src_modules_site_components_chrome_module, HeaderShell(), Move, MOVES, SailNav(), SiteHeader(), Logo(), Whale()

### Community 108 - "off-menu-to-menu.ts"
Cohesion: 0.60
Nodes (3): OFF_MENU, ctx(), main()

### Community 109 - "MiniPlayer.tsx"
Cohesion: 0.25
Nodes (9): Bars(), ChevronStart(), CloseIcon(), IconProps, NextIcon(), PauseIcon(), PlayIcon(), PrevIcon() (+1 more)

### Community 110 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 112 - "Rail.tsx"
Cohesion: 0.14
Nodes (15): dynamic, LoginPage(), metadata, safeNext(), useBadges(), Now, nowInTehran(), onHover (+7 more)

### Community 113 - "games.ts"
Cohesion: 0.14
Nodes (15): metadata, apps_web_src_modules_games_components_games_module, claim(), Door(), go(), ERRORS, GamesApp(), GuestPass (+7 more)

### Community 114 - "demo-voices.ts"
Cohesion: 0.32
Nodes (7): Demo, DEMOS, dirname, hum(), ref(), run(), ref_fs

### Community 115 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 117 - "src/constants.ts"
Cohesion: 0.12
Nodes (26): DraftQuestion, getNotebook(), NoteSurvey, toDraft(), PublicQuestion, aggregateSurvey(), answersOf(), csvCell() (+18 more)

### Community 122 - "MenuHero.tsx"
Cohesion: 0.25
Nodes (7): Daypart, LAYERS, MenuHero(), apps_web_src_modules_menu_components_menuhero_module, TABLE_CUP, ChalkNote(), apps_web_src_modules_site_components_chalknote_module

### Community 130 - "notes.ts"
Cohesion: 0.15
Nodes (17): tehranDate(), Avatar(), apps_web_src_modules_counter_rooms_tasks_tasks_module, Kind, dayFor(), ForMeItem, getTasksBoard(), idOf() (+9 more)

### Community 132 - "payload.ts"
Cohesion: 0.13
Nodes (29): asMedia(), ORIGIN, relativeUrl(), waitingVoices(), getStoryBody(), getWritingDesk(), idOf(), Sheet (+21 more)

### Community 161 - "SurveyResults.tsx"
Cohesion: 0.60
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 162 - "ref_node_crypto"
Cohesion: 0.40
Nodes (4): ref_node_crypto, ref_node_module, bytes, require

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **640 isolated node(s):** `name`, `version`, `private`, `type`, `description` (+635 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `notes.ts`, `Tapes.tsx`, `security.ts`, `payload.ts`, `members/server.ts`, `menu/queries.ts`, `session.ts`, `jsonld.tsx`, `TicketBooth.tsx`, `keys.ts`, `journal/[slug]/page.tsx`, `[locale]/page.tsx`, `PasswordForm.tsx`, `MenuDesk.tsx`, `[slug]/route.ts`, `passes.ts`, `site.ts`, `engine/server.ts`, `[locale]/layout.tsx`, `[locale]/menu/page.tsx`, `home/data.ts`, `counter/actions.ts`, `surveys/queries.ts`, `members/me/route.ts`, `SignboardRoom.tsx`, `route.tsx`, `PricesRoom.tsx`, `engine/page.tsx`, `counter/layout.tsx`, `src/constants.ts`?**
  _High betweenness centrality (0.111) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `EngineRoom.tsx`, `Tapes.tsx`, `menu/queries.ts`, `jsonld.tsx`, `TicketBooth.tsx`, `counter/page.tsx`, `keys.ts`, `journal/[slug]/page.tsx`, `ItemCard.tsx`, `MenuExperience.tsx`, `VoiceRecorder.tsx`, `trayStore.ts`, `[locale]/menu/page.tsx`, `home/data.ts`, `surveys/queries.ts`, `SeasonFeature.tsx`, `Posts.ts`, `RecordFlow.tsx`, `MyCard.tsx`, `track`, `route.tsx`, `persian.ts`, `maskMobile`, `Gramophone.tsx`, `Rail.tsx`, `games.ts`?**
  _High betweenness centrality (0.047) - this node is a cross-community bridge._
- **Why does `CLAUDE.md (project instructions for Claude)` connect `CLAUDE.md (project instructions for Claude)` to `Design language v2 doc`, `notes.ts`, `engine/sections.ts`, `getPayloadClient`, `Architecture doc`, `TicketBooth.tsx`, `keys.ts`, `next.config.ts`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`?**
  _High betweenness centrality (0.025) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _640 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `EngineRoom.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11965811965811966 - nodes in this community are weakly interconnected._
- **Should `Tapes.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09724238026124818 - nodes in this community are weakly interconnected._