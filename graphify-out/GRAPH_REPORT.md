# Graph Report - abi-cafe  (2026-10-13)

## Corpus Check
- 432 files · ~224,951 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 68 file(s) not represented in the graph (top: .css 60, (none) 6, .example 2)

## Summary
- 2629 nodes · 7351 edges · 134 communities (109 shown, 25 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 103 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `885e84af`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- keys.ts
- Gramophone.tsx
- EngineRoom.tsx
- surveys/data.ts
- security.ts
- members/server.ts
- getPayloadClient
- MenuDesk.tsx
- next
- seo.ts
- session.ts
- HallView.tsx
- games/actions.ts
- Hall.ts
- track
- counter/me/page.tsx
- compilerOptions
- PageLoading
- WritingDesk.tsx
- journal/[slug]/page.tsx
- SeasonFeature.tsx
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- Browse.tsx
- qr.ts
- counter/actions.ts
- PricesRoom.tsx
- menu/actions.ts
- passes.ts
- [locale]/menu/page.tsx
- holds
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- contracts/src/index.ts
- src/constants.ts
- scripts
- VoiceRecorder.tsx
- soundsLike.ts
- engine/server.ts
- [locale]/layout.tsx
- HomePicks.tsx
- toFaDigits
- home/data.ts
- Posts.ts
- payload.config.ts
- menu/queries.ts
- seed.ts
- Surveys.ts
- Booth.tsx
- games/package.json
- contracts/package.json
- compilerOptions
- Shell.tsx
- devDependencies
- StaffNotes.ts
- persian.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- dependencies
- Hall
- (payload)/layout.tsx
- next.config.ts
- scripts
- Voices.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- gameToken.ts
- proxy.ts
- engine/sections.ts
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- Logbook.tsx
- main
- llms.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- TasksRoom.tsx
- route.tsx
- MyCard.tsx
- SailNav.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- اتاق‌ها (staff rooms, one per door)
- Dooz
- setup-password.sh
- tokens/package.json
- Crate.tsx
- demo-voices.ts
- backup.sh
- SectionGate
- faNum
- ItemSheet.tsx
- engine.spec.ts
- web/package.json
- notes.ts
- payload
- games.spec.ts
- voice.spec.ts
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- persianText.ts
- tokens/src/index.ts
- dependencies
- devDependencies
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- qrcode
- migrations/index.ts
- MenuHero.tsx
- react
- shot.mjs
- manifest.webmanifest/route.ts
- engine-setup.sh
- serverErrors.ts
- install-git-hooks.sh
- @payloadcms/db-postgres
- موتورخانه: پنل خصوصی توسعه‌دهنده
- @playwright/test

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 155 edges
2. `next` - 118 edges
3. `react` - 88 edges
4. `toFaDigits()` - 83 edges
5. `actor()` - 57 edges
6. `say()` - 52 edges
7. `payload` - 44 edges
8. `faNum()` - 40 edges
9. `holds()` - 39 edges
10. `logRoom()` - 36 edges

## Surprising Connections (you probably didn't know these)
- `Privacy and consent (masked phone, audit-log, account delete)` --conceptually_related_to--> `maskMobile()`  [INFERRED]
  docs/profiles-plan-fa.md → packages/contracts/src/members.ts
- `Three-stamp login sheet (phone, code, name/face)` --conceptually_related_to--> `normalizeMobile()`  [INFERRED]
  docs/profiles-plan-fa.md → packages/contracts/src/members.ts
- `CLAUDE.md (project instructions for Claude)` --references--> `actor()`  [EXTRACTED]
  CLAUDE.md → apps/web/src/modules/counter/rooms/server.ts
- `Access always checked on the server, not by hiding buttons` --references--> `actor()`  [INFERRED]
  docs/phase2-design-fa.md → apps/web/src/modules/counter/rooms/server.ts
- `Adding future modules (store, artists, events, membership)` --semantically_similar_to--> `Adding a staff area: key -> door -> room -> collection access`  [INFERRED] [semantically similar]
  docs/architecture.md → CLAUDE.md

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Shared hot-spot files requiring coordination** — apps_web_src_payload_config, apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_proxy, apps_web_next_config, docs_architecture_packages_tokens [EXTRACTED 1.00]
- **Blue Card login flow** — docs_profiles_plan_fa_three_stamp_login, docs_profiles_plan_fa_public_member_routes, docs_profiles_plan_fa_otp_requests, docs_profiles_plan_fa_member_sessions, docs_profiles_plan_fa_sms_otp_service [EXTRACTED 1.00]
- **Adding a staff area: key, door, room, actor guard** — apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_modules_counter_rooms_server_actor, claude_adding_area_procedure, docs_architecture_adding_future_modules, docs_phase2_design_fa_access_keys [INFERRED 0.85]
- **Today-only state that expires by Tehran date** — docs_phase2_design_fa_today_expiry_principle, docs_phase2_design_fa_menuitems_soldout, docs_phase2_design_fa_todayboard, docs_staff_guide_fa_chalkboard_room, apps_web_src_lib_tehran [INFERRED 0.85]

## Communities (134 total, 25 thin omitted)

### Community 0 - "keys.ts"
Cohesion: 0.09
Nodes (46): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, createPersonAction(), keeper() (+38 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "EngineRoom.tsx"
Cohesion: 0.18
Nodes (16): lockAction(), setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf() (+8 more)

### Community 3 - "surveys/data.ts"
Cohesion: 0.07
Nodes (39): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), DraftQuestion (+31 more)

### Community 4 - "security.ts"
Cohesion: 0.08
Nodes (59): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+51 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (39): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac() (+31 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.14
Nodes (42): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, getStoryBody() (+34 more)

### Community 7 - "MenuDesk.tsx"
Cohesion: 0.09
Nodes (33): Desk, DeskCategory, DeskItem, DeskShelf, ING, INK_HEX, ItemEditor(), remove() (+25 more)

### Community 8 - "next"
Cohesion: 0.08
Nodes (38): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, MenuRoom() (+30 more)

### Community 9 - "seo.ts"
Cohesion: 0.14
Nodes (28): generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf() (+20 more)

### Community 10 - "session.ts"
Cohesion: 0.14
Nodes (25): dynamic, JournalRoom(), metadata, asMedia(), MediaLike, ORIGIN, relativeUrl(), getWritingDesk() (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.10
Nodes (29): Invite, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+21 more)

### Community 12 - "games/actions.ts"
Cohesion: 0.19
Nodes (17): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, issue() (+9 more)

### Community 13 - "Hall.ts"
Cohesion: 0.18
Nodes (13): DoozState, PlayerT, Seat, canPlay(), LINES, Mark, winningLine(), GuestT (+5 more)

### Community 14 - "track"
Cohesion: 0.23
Nodes (12): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), getSource(), optedOut(), queue (+4 more)

### Community 15 - "counter/me/page.tsx"
Cohesion: 0.23
Nodes (13): dynamic, MePage(), metadata, photoIdOf(), removePhotoAction(), setPhotoAction(), ExitIcon(), Leave() (+5 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (33): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+25 more)

### Community 19 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (28): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar() (+20 more)

### Community 20 - "SeasonFeature.tsx"
Cohesion: 0.25
Nodes (13): Card(), houseCardClass, seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, SeasonTile(), two() (+5 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.10
Nodes (22): generateMetadata(), HomePage(), revalidate, Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART (+14 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.19
Nodes (20): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+12 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.09
Nodes (35): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+27 more)

### Community 24 - "Browse.tsx"
Cohesion: 0.19
Nodes (15): Browse(), Finding, START, anyHeard(), CALM, inSection(), matches(), Section (+7 more)

### Community 25 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 26 - "counter/actions.ts"
Cohesion: 0.09
Nodes (34): dynamic, LoginPage(), metadata, safeNext(), forgetRate(), ActionResult, audit(), changePasswordAction() (+26 more)

### Community 27 - "PricesRoom.tsx"
Cohesion: 0.13
Nodes (27): normalizeFa(), toLatinDigits(), slugify(), faMoney(), setShelfPricesAction(), PriceBook, PriceLine, PriceLog (+19 more)

### Community 28 - "menu/actions.ts"
Cohesion: 0.13
Nodes (22): CategoryDraft, CategoryDraftInput, deleteShelfAction(), first(), ItemDraft, ItemDraftInput, money, reorderCategoriesAction() (+14 more)

### Community 29 - "passes.ts"
Cohesion: 0.09
Nodes (29): JoinPage(), metadata, dynamic, GamesPage(), metadata, claim(), Door(), go() (+21 more)

### Community 30 - "[locale]/menu/page.tsx"
Cohesion: 0.13
Nodes (24): robots(), AboutPage(), MEAL_LABEL, MenuPage(), revalidate, metadata, revalidate, VoicesPage() (+16 more)

### Community 31 - "holds"
Cohesion: 0.16
Nodes (15): dynamic, metadata, TodayRoom(), tehranDate(), tehranDayLine(), Door, doorsFor(), fa() (+7 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.16
Nodes (25): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+17 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (10): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+2 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (20): token(), until(), wait(), ANALYTICS_EVENTS, signGuestToken(), analyticsEventSchema, answerValueSchema, GuestNameInput (+12 more)

### Community 36 - "src/constants.ts"
Cohesion: 0.15
Nodes (16): MOOD_ORDER, MOOD_TAPE, THEME_LABELS, VoiceStatus, PublicVoice, TapeLike, AnalyticsEventInput, AnalyticsEventName (+8 more)

### Community 37 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.13
Nodes (25): Answers, Final(), Question(), Stage, SurveyRunner(), analyse(), fetchToken(), peaksFromLevels() (+17 more)

### Community 39 - "soundsLike.ts"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 40 - "engine/server.ts"
Cohesion: 0.16
Nodes (23): storedModes(), cleanModes(), device(), engineConfigured(), ensureEngine(), guestMode(), loadEngine(), lockEngine() (+15 more)

### Community 41 - "[locale]/layout.tsx"
Cohesion: 0.10
Nodes (27): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+19 more)

### Community 42 - "HomePicks.tsx"
Cohesion: 0.21
Nodes (14): HomePicks(), Tray(), addToTray(), clearTray(), empty, lines, listeners, load() (+6 more)

### Community 43 - "toFaDigits"
Cohesion: 0.16
Nodes (22): formatDayMonth(), formatDuration(), toFaDigits(), RowFace(), PhotoView(), seekVoice, setVoiceSteps(), toggleVoice() (+14 more)

### Community 44 - "home/data.ts"
Cohesion: 0.08
Nodes (49): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+41 more)

### Community 45 - "Posts.ts"
Cohesion: 0.18
Nodes (11): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+3 more)

### Community 46 - "payload.config.ts"
Cohesion: 0.10
Nodes (20): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+12 more)

### Community 47 - "menu/queries.ts"
Cohesion: 0.15
Nodes (11): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), FlavorMap, DietTag, Ink (+3 more)

### Community 48 - "seed.ts"
Cohesion: 0.13
Nodes (21): OFF_MENU, ctx(), main(), brand(), ctx(), dirname, Doc, ensureBucket() (+13 more)

### Community 49 - "Surveys.ts"
Cohesion: 0.12
Nodes (17): href(), formatSlug(), slugField(), JOURNAL_LISTS, revalidateSite(), MenuCategories, SLEEVE_TONES, Tracks (+9 more)

### Community 50 - "Booth.tsx"
Cohesion: 0.15
Nodes (15): Booth(), decide(), dropPhoto(), saveWords(), EraseButton(), MOOD_HEX, Pile, pileOf() (+7 more)

### Community 51 - "games/package.json"
Cohesion: 0.13
Nodes (15): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+7 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Shell.tsx"
Cohesion: 0.11
Nodes (33): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+25 more)

### Community 55 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 56 - "StaffNotes.ts"
Cohesion: 0.19
Nodes (10): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes (+2 more)

### Community 57 - "persian.ts"
Cohesion: 0.25
Nodes (5): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.19
Nodes (19): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), DailyStats (nightly rollup of raw events), در آبی (blue door login), امروز (staff home: greeting + doors for held keys) (+11 more)

### Community 59 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 60 - "Hall"
Cohesion: 0.27
Nodes (3): clear(), Guest, Hall

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 62 - "next.config.ts"
Cohesion: 0.29
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 63 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 64 - "Voices.ts"
Cohesion: 0.10
Nodes (22): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+14 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "کار تیمی (Team workflow guide)"
Cohesion: 0.22
Nodes (8): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), کار تیمی (Team workflow guide), graphify setup (uv tool install graphifyy, graphify hook install merge driver), Shared hot-spot files (coordinate before editing), allowedDevOrigins for phone testing on LAN

### Community 67 - "gameToken.ts"
Cohesion: 0.47
Nodes (4): gamesSecret(), GuestClaims, sign(), verifyGuestToken()

### Community 68 - "proxy.ts"
Cohesion: 0.20
Nodes (11): defaultLocale, Locale, localeMeta, locales, sectionOfPath(), guestModeNow(), config, isEngineOwner() (+3 more)

### Community 69 - "engine/sections.ts"
Cohesion: 0.15
Nodes (21): manifest(), SwitchResult, bootEngine(), forcedOff(), withCeiling(), COUNTER_MODES, CounterMode, DEFAULT_MODES (+13 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (26): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+18 more)

### Community 71 - "Architecture doc"
Cohesion: 0.16
Nodes (13): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+5 more)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.22
Nodes (8): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشتیبان

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "Logbook.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 75 - "main"
Cohesion: 0.36
Nodes (5): main(), setup.sh script, main(), retry(), update.sh script

### Community 76 - "llms.ts"
Cohesion: 0.24
Nodes (9): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+1 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "TasksRoom.tsx"
Cohesion: 0.12
Nodes (24): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+16 more)

### Community 81 - "route.tsx"
Cohesion: 0.12
Nodes (22): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+14 more)

### Community 82 - "MyCard.tsx"
Cohesion: 0.08
Nodes (31): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+23 more)

### Community 83 - "SailNav.tsx"
Cohesion: 0.10
Nodes (25): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+17 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.12
Nodes (16): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), PriceChanges (read-only price history), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export) (+8 more)

### Community 86 - "Dooz"
Cohesion: 0.29
Nodes (3): Dooz, DoozPlayer, isFull()

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "Crate.tsx"
Cohesion: 0.32
Nodes (10): reorderRecordsAction(), AddSheet(), Crate(), move(), RecordSheet(), toneOf(), TONES, Turntable() (+2 more)

### Community 91 - "demo-voices.ts"
Cohesion: 0.18
Nodes (11): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+3 more)

### Community 93 - "SectionGate"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "faNum"
Cohesion: 0.08
Nodes (44): revokePassAction(), at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip(), QrGlyph() (+36 more)

### Community 95 - "ItemSheet.tsx"
Cohesion: 0.32
Nodes (8): CupDiagram(), Steam(), DieCard(), ItemSheet(), TAG_LABEL, closeIcon, useFold(), Emblem()

### Community 96 - "engine.spec.ts"
Cohesion: 0.20
Nodes (4): OWNED, BASE, KEEPER, ROOMS

### Community 97 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 98 - "notes.ts"
Cohesion: 0.33
Nodes (9): photoOf(), ForMeItem, getTasksBoard(), idOf(), namesOf(), NoteKind, notesForMe(), NoteVM (+1 more)

### Community 99 - "payload"
Cohesion: 0.12
Nodes (23): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+15 more)

### Community 100 - "games.spec.ts"
Cohesion: 0.22
Nodes (5): pages, codes, phone(), tag, @axe-core/playwright

### Community 102 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.15
Nodes (17): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+9 more)

### Community 104 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 107 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 108 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 109 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 110 - "qrcode"
Cohesion: 0.40
Nodes (3): qrcode, bytes, require

### Community 112 - "MenuHero.tsx"
Cohesion: 0.28
Nodes (5): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote()

### Community 113 - "react"
Cohesion: 0.15
Nodes (13): Window, glide(), HOLDS, label(), SectionOrder(), Picker(), ShopWindow(), useToast() (+5 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

### Community 827 - "@playwright/test"
Cohesion: 0.24
Nodes (3): adminApi(), isOn(), @playwright/test

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 830 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **25 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `keys.ts`, `Gramophone.tsx`, `EngineRoom.tsx`, `surveys/data.ts`, `security.ts`, `members/server.ts`, `getPayloadClient`, `MenuDesk.tsx`, `seo.ts`, `session.ts`, `games/actions.ts`, `track`, `counter/me/page.tsx`, `WritingDesk.tsx`, `journal/[slug]/page.tsx`, `SeasonFeature.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `counter/actions.ts`, `PricesRoom.tsx`, `menu/actions.ts`, `passes.ts`, `[locale]/menu/page.tsx`, `holds`, `MenuExperience.tsx`, `VoiceRecorder.tsx`, `engine/server.ts`, `[locale]/layout.tsx`, `HomePicks.tsx`, `toFaDigits`, `Surveys.ts`, `Shell.tsx`, `(payload)/layout.tsx`, `next.config.ts`, `proxy.ts`, `engine/sections.ts`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Logbook.tsx`, `TasksRoom.tsx`, `route.tsx`, `MyCard.tsx`, `SailNav.tsx`, `Crate.tsx`, `SectionGate`, `faNum`, `ItemSheet.tsx`, `web/package.json`, `engine/page.tsx`, `MenuHero.tsx`, `react`, `serverErrors.ts`?**
  _High betweenness centrality (0.242) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `keys.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08672699849170437 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `keys.ts`, `Gramophone.tsx`, `EngineRoom.tsx`, `surveys/data.ts`, `getPayloadClient`, `MenuDesk.tsx`, `next`, `session.ts`, `HallView.tsx`, `track`, `counter/me/page.tsx`, `WritingDesk.tsx`, `journal/[slug]/page.tsx`, `SeasonFeature.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `Browse.tsx`, `counter/actions.ts`, `PricesRoom.tsx`, `menu/actions.ts`, `passes.ts`, `MenuExperience.tsx`, `VoiceRecorder.tsx`, `[locale]/layout.tsx`, `HomePicks.tsx`, `toFaDigits`, `home/data.ts`, `menu/queries.ts`, `Booth.tsx`, `Shell.tsx`, `(payload)/layout.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Insights.tsx`, `TasksRoom.tsx`, `route.tsx`, `MyCard.tsx`, `SailNav.tsx`, `Crate.tsx`, `faNum`, `ItemSheet.tsx`, `web/package.json`, `engine/page.tsx`, `MenuHero.tsx`?**
  _High betweenness centrality (0.129) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08583959899749373 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `keys.ts`, `surveys/data.ts`, `security.ts`, `members/server.ts`, `next`, `seo.ts`, `session.ts`, `games/actions.ts`, `counter/me/page.tsx`, `WritingDesk.tsx`, `journal/[slug]/page.tsx`, `[locale]/page.tsx`, `counter/actions.ts`, `PricesRoom.tsx`, `menu/actions.ts`, `passes.ts`, `[locale]/menu/page.tsx`, `holds`, `src/constants.ts`, `engine/server.ts`, `[locale]/layout.tsx`, `home/data.ts`, `menu/queries.ts`, `SignboardRoom.tsx`, `llms.ts`, `TasksRoom.tsx`, `route.tsx`, `Crate.tsx`, `faNum`, `notes.ts`, `engine/page.tsx`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._