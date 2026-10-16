# Graph Report - Abi Cafe  (2026-10-16)

## Corpus Check
- 462 files · ~245,507 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 2808 nodes · 7046 edges · 163 communities (141 shown, 22 thin omitted)
- Extraction: 98% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `00d4886c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- notes.ts
- Gramophone.tsx
- engine/sections.ts
- security.ts
- payload.config.ts
- members/server.ts
- actor
- journal/[slug]/page.tsx
- SiteFooter.tsx
- [locale]/menu/page.tsx
- dependencies
- passes.ts
- TicketBooth.tsx
- keys.ts
- PhoneCorner.tsx
- access.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- persian.ts
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- faNum
- menu/queries.ts
- ItemRow.tsx
- track
- MenuDesk.tsx
- PasswordForm.tsx
- counter/actions.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- src/constants.ts
- getPayloadClient
- Crate.tsx
- VoiceRecorder.tsx
- Surveys.ts
- seed.ts
- seo-round2.test.ts
- trayStore.ts
- route.tsx
- toFaDigits
- games/actions.ts
- Users.ts
- Booth.tsx
- demo-voices.ts
- SurveyRunner.tsx
- requireStaff
- Browse.tsx
- contracts/package.json
- compilerOptions
- EngineRoom.tsx
- devDependencies
- [locale]/games/page.tsx
- engine/server.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- members/collections.ts
- (payload)/layout.tsx
- Hall.ts
- StaffNotes.ts
- Notebook.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- README.md
- reports/page.tsx
- Posts.ts
- MenuHero.tsx
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- import-music.ts
- update.sh
- ref_vitest
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- matchScore
- next.config.ts
- qr.ts
- tokens/src/index.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- contracts/src/index.ts
- [...slug]/route.ts
- setup-password.sh
- tokens/package.json
- Morning daily job (archive board, expire sold-out, roll up stats)
- helpers.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- music/actions.ts
- llms.ts
- web/package.json
- کار تیمی (Team workflow guide)
- counter/page.tsx
- shot.mjs
- Blue Card guest profile (کارت آبی)
- engine/page.tsx
- cleanFa
- pre-commit
- PricesRoom.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- proxy.ts
- migrations/index.ts
- ModerationPanel.tsx
- Shell.tsx
- install.sh
- engine.spec.ts
- LiveRefresh.tsx
- holds
- serverErrors.ts
- [locale]/layout.tsx
- @abi/tokens
- install-git-hooks.sh
- AGENTS.md
- sfx.ts
- cdn-mode.sh
- engine-setup.sh
- @colyseus/sdk
- cross-env
- payload
- @payloadcms/db-postgres
- @payloadcms/richtext-lexical
- @payloadcms/storage-s3
- @payloadcms/ui
- react
- zod
- FlavorMap.tsx
- voice.spec.ts
- off-menu-to-menu.ts
- Never invent café facts (prices, address, hours)
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 155 edges
2. `toFaDigits()` - 89 edges
3. `actor()` - 57 edges
4. `say()` - 52 edges
5. `faNum()` - 43 edges
6. `holds()` - 38 edges
7. `logRoom()` - 36 edges
8. `requireStaff()` - 36 edges
9. `useToast()` - 31 edges
10. `track()` - 30 edges

## Surprising Connections (you probably didn't know these)
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Communities (163 total, 22 thin omitted)

### Community 0 - "notes.ts"
Cohesion: 0.09
Nodes (34): Body(), ForYou(), mark(), apps_web_src_modules_counter_components_foryou_module, Avatar(), createNoteAction(), fresh(), mark() (+26 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, apps_web_src_modules_music_components_gramophone_module, PLATTER, reduced() (+41 more)

### Community 2 - "engine/sections.ts"
Cohesion: 0.14
Nodes (20): manifest(), lockAction(), SwitchResult, COUNTER_MODES, CounterMode, GUEST_MODES, GuestMode, Modes (+12 more)

### Community 3 - "security.ts"
Cohesion: 0.09
Nodes (53): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), dynamic (+45 more)

### Community 4 - "payload.config.ts"
Cohesion: 0.10
Nodes (19): Item, MEALS, Authors, group, JournalCategories, Tags, closed, EngineLog (+11 more)

### Community 5 - "members/server.ts"
Cohesion: 0.07
Nodes (45): DELETE(), dynamic, GET(), dynamic, MePage(), metadata, codeHashOf(), CodeResult (+37 more)

### Community 6 - "actor"
Cohesion: 0.15
Nodes (34): saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, uploadPictureAction(), adjust() (+26 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (29): ArticlePage(), authorLd(), revalidate, mediaAbsoluteUrl(), formatDate(), apps_web_src_modules_content_components_article_module, ArticleBar(), BackToJournal() (+21 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.09
Nodes (27): apps_web_src_modules_site_components_chrome_module, apps_web_src_modules_site_components_footer_module, clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow() (+19 more)

### Community 9 - "[locale]/menu/page.tsx"
Cohesion: 0.08
Nodes (49): robots(), apps_web_src_app_site_locale_about_about_module, AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams() (+41 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): @abi/contracts, dependencies, @abi/contracts, @aws-sdk/client-s3, dotenv, graphql, next, @payloadcms/next (+17 more)

### Community 11 - "passes.ts"
Cohesion: 0.06
Nodes (50): apps_web_src_modules_games_components_dooz_module, centre(), DoozState, DoozTable(), Player, Tag(), apps_web_src_modules_games_components_games_module, claim() (+42 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.10
Nodes (18): LogoutKey(), at(), Batch, clock, dayKey, PrintStrip(), Showcase(), showCode() (+10 more)

### Community 13 - "keys.ts"
Cohesion: 0.10
Nodes (31): dynamic, KeysPage(), metadata, updateTagAction(), KeyBoard(), label(), NewPersonSheet(), ordered() (+23 more)

### Community 14 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (33): formatDayMonth(), formatDuration(), RowFace(), apps_web_src_modules_voices_components_listen_module, CORD_DOWN, CORD_FROM, CORD_TO, CORD_UP (+25 more)

### Community 15 - "access.ts"
Cohesion: 0.11
Nodes (22): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField() (+14 more)

### Community 16 - "compilerOptions"
Cohesion: 0.06
Nodes (33): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+25 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (36): dynamic, JournalRoom(), metadata, Block, blockNode(), el(), FigureImage, imageOf() (+28 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.08
Nodes (29): apps_web_src_modules_members_components_card_module, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS (+21 more)

### Community 20 - "persian.ts"
Cohesion: 0.12
Nodes (16): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, apps_web_src_modules_menu_components_choicepop_module, CupDiagram(), ING (+8 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.15
Nodes (17): apps_web_src_app_site_locale_home_module, generateMetadata(), revalidate, apps_web_src_modules_site_components_harbor_module, HarborHero(), HERO_ART, apps_web_src_modules_site_components_spotlight_module, SpotlightWall() (+9 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.20
Nodes (21): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+13 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (29): ref_node_child_process, ref_node_os, ref_node_url, acquireLock(), alive(), die(), force, gamesLog (+21 more)

### Community 24 - "games/package.json"
Cohesion: 0.06
Nodes (32): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+24 more)

### Community 25 - "faNum"
Cohesion: 0.11
Nodes (22): ShopWindow(), faNum(), CategoriesSheet(), LayerDesigner(), Slider(), AddSheet(), Board, BoardItem (+14 more)

### Community 26 - "menu/queries.ts"
Cohesion: 0.17
Nodes (15): ChoiceGroupVM, SeasonPick, DIET_TAGS, DietTag, EMBLEM_ART, Ink, MEALS, isSoldOut() (+7 more)

### Community 27 - "ItemRow.tsx"
Cohesion: 0.16
Nodes (15): beans(), ItemRow(), apps_web_src_modules_menu_components_itemrow_module, apps_web_src_modules_menu_components_season_module, houseCardClass, seasonCardClass, SeasonDress(), SeasonRibbon() (+7 more)

### Community 28 - "track"
Cohesion: 0.18
Nodes (14): metadata, useSitePath(), AnalyticsTracker(), flush(), getSource(), optedOut(), queue, sessionId() (+6 more)

### Community 29 - "MenuDesk.tsx"
Cohesion: 0.08
Nodes (33): faMoney(), Desk, DeskCategory, DeskItem, DeskShelf, apps_web_src_modules_counter_rooms_menu_ledger_module, blank(), GAPS (+25 more)

### Community 30 - "PasswordForm.tsx"
Cohesion: 0.16
Nodes (14): LoginResult, PasswordResult, apps_web_src_modules_counter_components_counter_module, Eye(), JsFlag(), LockIcon(), NewLockIcon(), NightField() (+6 more)

### Community 31 - "counter/actions.ts"
Cohesion: 0.14
Nodes (31): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+23 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.14
Nodes (26): DAYPART, daypartNow(), Group, MEAL_ART, MenuExperience(), reduced(), suggest(), Menu (+18 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (15): CLAUDE.md (project instructions for Claude), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), Illustration, not photography (one house style), Journal reading page (reading bar, share box, read next) (+7 more)

### Community 34 - "scripts"
Cohesion: 0.08
Nodes (23): description, engines, node, name, private, scripts, build, dev (+15 more)

### Community 35 - "src/constants.ts"
Cohesion: 0.09
Nodes (24): AnalyticsEvents, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, MOOD_ORDER (+16 more)

### Community 36 - "getPayloadClient"
Cohesion: 0.16
Nodes (19): generateStaticParams(), getPayloadClient, CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction(), first() (+11 more)

### Community 37 - "Crate.tsx"
Cohesion: 0.14
Nodes (16): dynamic, metadata, MusicRoom(), Crate(), move(), apps_web_src_modules_counter_rooms_music_crate_module, toneOf(), TONES (+8 more)

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.21
Nodes (18): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), apps_web_src_modules_voices_components_recorder_module (+10 more)

### Community 39 - "Surveys.ts"
Cohesion: 0.14
Nodes (14): formatSlug(), slugField(), normalizeFa(), slugify(), Picker(), MenuCategories, EMBLEMS, HOUR_RE (+6 more)

### Community 40 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 41 - "seo-round2.test.ts"
Cohesion: 0.16
Nodes (12): cafeJsonLd(), lexicalToPlainText(), LexNode, itemsInText(), mentions(), Named, storiesForItems(), StoryLink (+4 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.24
Nodes (16): Tray(), addToTray(), clearTray(), empty, lines, listeners, load(), save() (+8 more)

### Community 43 - "route.tsx"
Cohesion: 0.16
Nodes (17): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+9 more)

### Community 44 - "toFaDigits"
Cohesion: 0.06
Nodes (73): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+65 more)

### Community 45 - "games/actions.ts"
Cohesion: 0.23
Nodes (15): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+7 more)

### Community 46 - "Users.ts"
Cohesion: 0.16
Nodes (13): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+5 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.10
Nodes (28): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), day, Detail(), EraseButton() (+20 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.24
Nodes (8): Demo, DEMOS, dirname, hum(), ref(), run(), ref_fs, ref_path

### Community 49 - "SurveyRunner.tsx"
Cohesion: 0.17
Nodes (17): FirstAsk(), HomeAsk(), apps_web_src_modules_surveys_components_survey_module, Answers, Question(), Stage, SurveyRunner(), ASKABLE (+9 more)

### Community 50 - "requireStaff"
Cohesion: 0.07
Nodes (33): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+25 more)

### Community 51 - "Browse.tsx"
Cohesion: 0.15
Nodes (22): Browse(), Finding, apps_web_src_modules_voices_components_browse_module, START, photoOf(), playCounts(), PublicVoice, anyHeard() (+14 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.11
Nodes (17): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+9 more)

### Community 54 - "EngineRoom.tsx"
Cohesion: 0.18
Nodes (14): setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf(), modeOf() (+6 more)

### Community 55 - "devDependencies"
Cohesion: 0.10
Nodes (21): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+13 more)

### Community 56 - "[locale]/games/page.tsx"
Cohesion: 0.23
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 57 - "engine/server.ts"
Cohesion: 0.12
Nodes (30): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, device(), engineConfigured() (+22 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (17): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, Every change is logged (AuditLog: who, when, what), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+9 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "members/collections.ts"
Cohesion: 0.14
Nodes (11): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+3 more)

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.15
Nodes (6): apps_web_src_app_payload_admin_importmap, apps_web_src_app_payload_admin_importmap_importmap, Args, Args, apps_web_src_app_payload_custom, Args

### Community 62 - "Hall.ts"
Cohesion: 0.06
Nodes (32): port, server, Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay() (+24 more)

### Community 63 - "StaffNotes.ts"
Cohesion: 0.19
Nodes (10): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes (+2 more)

### Community 64 - "Notebook.tsx"
Cohesion: 0.06
Nodes (44): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), DraftQuestion (+36 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "README.md"
Cohesion: 0.17
Nodes (12): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), S3-compatible object storage for images/audio (access-checked voice file route), QrCodes collection (table/poster codes for analytics) (+4 more)

### Community 67 - "reports/page.tsx"
Cohesion: 0.17
Nodes (14): dynamic, metadata, ReportsRoom(), Logbook, dayLabel(), DEVICE, fa(), faD() (+6 more)

### Community 68 - "Posts.ts"
Cohesion: 0.20
Nodes (10): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+2 more)

### Community 69 - "MenuHero.tsx"
Cohesion: 0.25
Nodes (7): Daypart, LAYERS, MenuHero(), apps_web_src_modules_menu_components_menuhero_module, TABLE_CUP, ChalkNote(), apps_web_src_modules_site_components_chalknote_module

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (24): metadata, apps_web_src_app_site_locale_voices_record_record_module, Cassette(), apps_web_src_modules_voices_components_cassette_module, apps_web_src_modules_voices_components_desk_module, coil(), CORD_IN, DeskState (+16 more)

### Community 71 - "Architecture doc"
Cohesion: 0.18
Nodes (14): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Modular monolith (Next.js 16 + Payload 3 in one process), Module owns collections/queries/components; others consume view models, never tables, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants) (+6 more)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.32
Nodes (11): saveSignboardAction(), Signboard, apps_web_src_modules_counter_rooms_settings_signboard_module, fa(), SignboardRoom(), save(), weekLines(), Day (+3 more)

### Community 74 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "ref_vitest"
Cohesion: 0.13
Nodes (23): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+15 more)

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.18
Nodes (6): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.27
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), Haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 83 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (20): deviceOf(), dynamic, POST(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, packages_contracts_src_index_isallowedaudiomime (+12 more)

### Community 86 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), Today-only things expire by date (no cron), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 91 - "helpers.ts"
Cohesion: 0.22
Nodes (4): pages, adminApi(), isOn(), setSeason()

### Community 93 - "SectionGate.tsx"
Cohesion: 0.15
Nodes (3): apps_web_src_modules_engine_components_repair_module, SectionGate(), guestMode()

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "music/actions.ts"
Cohesion: 0.31
Nodes (8): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, RecordSheet()

### Community 96 - "llms.ts"
Cohesion: 0.13
Nodes (23): GET(), revalidate, GET(), revalidate, SiteLayout(), HomePage(), everything(), globalChange() (+15 more)

### Community 97 - "web/package.json"
Cohesion: 0.33
Nodes (5): description, name, private, type, version

### Community 98 - "کار تیمی (Team workflow guide)"
Cohesion: 0.28
Nodes (9): graphify usage rules (query first, update after code changes), Secrets and per-developer local data rules, packages/tokens (colour/type/space/motion tokens), «آبی» design language (blue protagonist), کار تیمی (Team workflow guide), Regenerate, never hand-merge generated files (payload-types.ts, importMap.js, graph.json), graphify setup (uv tool install graphifyy, graphify hook install merge driver), Local setup on a new machine (npm install, docker compose, .env, seed, dev) (+1 more)

### Community 100 - "counter/page.tsx"
Cohesion: 0.07
Nodes (38): dynamic, LoginPage(), metadata, safeNext(), dynamic, metadata, art(), dayLine() (+30 more)

### Community 102 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.18
Nodes (11): Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), Path B: invite only where it pays off, /me «کارت من» page, member-sessions (abi_member cookie, 180 days), members collection (phoneKey HMAC, phoneSealed AES-GCM), otp-requests (2 min expiry, 5 tries, rate limits), Privacy and consent (masked phone, audit-log, account delete) (+3 more)

### Community 103 - "engine/page.tsx"
Cohesion: 0.14
Nodes (19): dynamic, EnginePage(), metadata, unlockAction(), apps_web_src_modules_engine_components_engine_module, EngineDoor(), apps_web_src_modules_engine_components_watch_module, fa() (+11 more)

### Community 104 - "cleanFa"
Cohesion: 0.52
Nodes (6): cleanFa(), clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 106 - "pre-commit"
Cohesion: 0.50
Nodes (3): pre-commit script, GRAPHIFY_MAX_WORKERS, PYTHONHASHSEED

### Community 107 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (34): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing() (+26 more)

### Community 109 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (5): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Phones first (44px controls, Safari/WebKit in tests), اتاقک شنیدن (listening booth: voice moderation stamps), Login lockout (only wrong passwords count; 5 in a row locks 15 min), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 110 - "proxy.ts"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 114 - "Shell.tsx"
Cohesion: 0.14
Nodes (21): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), MePage(), badgesAction(), BadgeContext, Badges, FrameGate(), Frame(), Door (+13 more)

### Community 117 - "engine.spec.ts"
Cohesion: 0.13
Nodes (7): OWNED, codes, phone(), tag, BASE, KEEPER, ROOMS

### Community 122 - "LiveRefresh.tsx"
Cohesion: 0.50
Nodes (4): firstAnswer, heard(), LIVE_EVENT, LiveRefresh()

### Community 123 - "holds"
Cohesion: 0.16
Nodes (21): dynamic, metadata, VoicesRoom(), asMedia(), MediaLike, ORIGIN, relativeUrl(), getDesk() (+13 more)

### Community 126 - "[locale]/layout.tsx"
Cohesion: 0.06
Nodes (43): CounterLayout(), metadata, viewport, dynamic, GET(), displayFa, displayLatin, fontVariables (+35 more)

### Community 133 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 156 - "FlavorMap.tsx"
Cohesion: 0.38
Nodes (6): clamp(), Filter, FlavorMap(), toPos(), apps_web_src_modules_menu_components_menu_module, FlavorMap

### Community 158 - "voice.spec.ts"
Cohesion: 0.33
Nodes (5): call(), created, photoFile, speak(), ref_url

### Community 159 - "off-menu-to-menu.ts"
Cohesion: 0.60
Nodes (3): OFF_MENU, ctx(), main()

### Community 160 - "Never invent café facts (prices, address, hours)"
Cohesion: 0.50
Nodes (4): Never invent café facts (prices, address, hours), SiteSettings hoursExceptions (closures, special hours), Nothing fabricated is published, سر در (café settings room: hours on brass plate, address, map)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **674 isolated node(s):** `name`, `version`, `private`, `type`, `description` (+669 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **22 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._
- **Why does `getPayloadClient` connect `getPayloadClient` to `notes.ts`, `security.ts`, `members/server.ts`, `actor`, `journal/[slug]/page.tsx`, `[locale]/menu/page.tsx`, `passes.ts`, `keys.ts`, `WritingDesk.tsx`, `menu/queries.ts`, `counter/actions.ts`, `seo-round2.test.ts`, `route.tsx`, `toFaDigits`, `games/actions.ts`, `requireStaff`, `Browse.tsx`, `engine/server.ts`, `Notebook.tsx`, `SignboardRoom.tsx`, `contracts/src/index.ts`, `music/actions.ts`, `llms.ts`, `engine/page.tsx`, `PricesRoom.tsx`, `Shell.tsx`, `holds`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Why does `toFaDigits()` connect `toFaDigits` to `Gramophone.tsx`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `[locale]/menu/page.tsx`, `passes.ts`, `TicketBooth.tsx`, `PhoneCorner.tsx`, `MyCard.tsx`, `persian.ts`, `ItemCard.tsx`, `ItemRow.tsx`, `FlavorMap.tsx`, `MenuExperience.tsx`, `VoiceRecorder.tsx`, `Surveys.ts`, `trayStore.ts`, `route.tsx`, `SurveyRunner.tsx`, `Browse.tsx`, `Notebook.tsx`, `RecordFlow.tsx`, `counter/page.tsx`, `engine/page.tsx`, `Shell.tsx`?**
  _High betweenness centrality (0.059) - this node is a cross-community bridge._
- **Why does `اتاق‌ها (staff rooms, one per door)` connect `Shell.tsx` to `Never invent café facts (prices, address, hours)`, `CLAUDE.md (project instructions for Claude)`, `README.md`, `Morning daily job (archive board, expire sold-out, roll up stats)`, `Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)`, `فاز ۲: داده، منطق و پنل کافه (Phase 2 design)`?**
  _High betweenness centrality (0.031) - this node is a cross-community bridge._
- **What connects `name`, `version`, `private` to the rest of the system?**
  _674 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `notes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08902439024390243 - nodes in this community are weakly interconnected._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07532467532467532 - nodes in this community are weakly interconnected._