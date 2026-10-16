# Graph Report - Abi Cafe  (2026-10-16)

## Corpus Check
- 465 files · ~248,507 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 77 file(s) not represented in the graph (top: .css 65, (none) 7, .example 2)

## Summary
- 2811 nodes · 7887 edges · 154 communities (125 shown, 29 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c391c4a9`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- session.ts
- Gramophone.tsx
- Browse.tsx
- security.ts
- payload
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SiteFooter.tsx
- [locale]/menu/page.tsx
- dependencies
- games.ts
- TicketBooth.tsx
- surveys/data.ts
- PhoneCorner.tsx
- payload.config.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- persian.ts
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- PricesRoom.tsx
- track
- SeasonFeature.tsx
- ItemSheet.tsx
- faNum
- PasswordForm.tsx
- counter/page.tsx
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- RecordFlow.tsx
- TasksRoom.tsx
- Crate.tsx
- VoiceRecorder.tsx
- Posts.ts
- seed.ts
- season.ts
- trayStore.ts
- route.tsx
- home/data.ts
- passes.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- SurveyRunner.tsx
- next
- keys.ts
- contracts/package.json
- compilerOptions
- engine/sections.ts
- FeedbackBox.tsx
- tehranDate
- engine/server.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- Notebook.tsx
- web/package.json
- Hall.ts
- keys.ts
- SailNav.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- reports/page.tsx
- surveys/queries.ts
- find.ts
- RecordFlow
- README.md
- pwa.ts
- SignboardRoom.tsx
- ref_vitest
- update.sh
- EngineRoom.tsx
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- formatPrice
- next.config.ts
- holds
- Voices.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- contracts/src/index.ts
- (payload)/layout.tsx
- setup-password.sh
- tokens/package.json
- react
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- devDependencies
- site.ts
- Dooz
- SurveyResults.tsx
- voice.spec.ts
- engine.spec.ts
- shot.mjs
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- KeyBoard.tsx
- qr.ts
- config.ts
- tokens/src/index.ts
- games.spec.ts
- proxy.ts
- @payloadcms/db-postgres
- migrations/index.ts
- Shell.tsx
- counter/layout.tsx
- install.sh
- @playwright/test
- سرور آنلاین سایت (در حال ساخت)
- qrcode
- Never invent café facts (prices, address, hours)
- ref_vitest
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- menu/constants.ts
- serverErrors.ts
- install-git-hooks.sh
- AGENTS.md
- jalali.ts
- cdn-mode.sh
- engine-setup.sh
- dependencies
- devDependencies
- scripts
- gameToken.ts
- toFaDigits
- engine/sections.ts
- members/collections.ts
- MenuHero.tsx
- PhoneDesk.tsx
- FlavorMap.tsx
- SeasonLayer.tsx
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 156 edges
2. `next` - 126 edges
3. `react` - 95 edges
4. `toFaDigits()` - 93 edges
5. `actor()` - 57 edges
6. `say()` - 52 edges
7. `payload` - 44 edges
8. `faNum()` - 43 edges
9. `holds()` - 38 edges
10. `logRoom()` - 36 edges

## Surprising Connections (you probably didn't know these)
- `پل آلمان: یک آدرس برای همه` --references--> `at()`  [INFERRED]
  docs/demo-server-fa.md → apps/web/src/modules/counter/rooms/games/TicketBooth.tsx
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md

## Import Cycles
- None detected.

## Communities (154 total, 29 thin omitted)

### Community 0 - "session.ts"
Cohesion: 0.14
Nodes (25): VoicesPage(), asMedia(), MediaLike, ORIGIN, relativeUrl(), Sheet, DeskImage, toDeskImage() (+17 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "Browse.tsx"
Cohesion: 0.20
Nodes (15): Browse(), Finding, RowFace(), START, anyHeard(), CALM, inSection(), matches() (+7 more)

### Community 3 - "security.ts"
Cohesion: 0.10
Nodes (48): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), dynamic (+40 more)

### Community 4 - "payload"
Cohesion: 0.15
Nodes (18): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+10 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (39): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+31 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.12
Nodes (46): generateStaticParams(), getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story (+38 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (30): ArticlePage(), authorLd(), generateMetadata(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar(), BackIcon() (+22 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.23
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 9 - "[locale]/menu/page.tsx"
Cohesion: 0.16
Nodes (25): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+17 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (41): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+33 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (34): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+26 more)

### Community 13 - "surveys/data.ts"
Cohesion: 0.17
Nodes (18): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), PublicQuestion, aggregateSurvey(), answersOf() (+10 more)

### Community 14 - "PhoneCorner.tsx"
Cohesion: 0.11
Nodes (30): formatDayMonth(), CORD_DOWN, CORD_FROM, CORD_TO, CORD_UP, HANDSET, HANDSET_MID, HandsetIcon() (+22 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.08
Nodes (27): clean(), KEEP, onCollection(), onGlobal(), persianText(), AnalyticsEvents, Authors, group (+19 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (33): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+25 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.08
Nodes (33): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+25 more)

### Community 20 - "persian.ts"
Cohesion: 0.21
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), toLatinDigits(), weekday (+2 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.14
Nodes (17): generateMetadata(), HomePage(), revalidate, HarborHero(), HERO_ART, HomeFlow(), Slotted, SpotlightWall() (+9 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.14
Nodes (28): lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks(), needsChoice() (+20 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (16): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+8 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.12
Nodes (30): PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices, roundTo() (+22 more)

### Community 26 - "track"
Cohesion: 0.18
Nodes (15): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), getSource(), optedOut(), queue (+7 more)

### Community 27 - "SeasonFeature.tsx"
Cohesion: 0.27
Nodes (12): Card(), SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two(), useDepth() (+4 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.22
Nodes (11): Bean(), Cube(), CupDiagram(), ING, Steam(), TasteMeter(), DieCard(), ItemSheet() (+3 more)

### Community 29 - "faNum"
Cohesion: 0.16
Nodes (19): faNum(), Sheet(), CategoryEditor(), AnnounceSheet(), Entry, Group, IDEAS, initial() (+11 more)

### Community 30 - "PasswordForm.tsx"
Cohesion: 0.09
Nodes (29): dynamic, MePage(), metadata, LoginResult, PasswordResult, Eye(), JsFlag(), GLYPH (+21 more)

### Community 31 - "counter/page.tsx"
Cohesion: 0.22
Nodes (12): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+4 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.14
Nodes (29): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+21 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.12
Nodes (17): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), Journal reading page (reading bar, share box, read next) (+9 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "RecordFlow.tsx"
Cohesion: 0.13
Nodes (19): LABEL_STEPS, Photo, STEPS, THEME_ORDER, MOOD_ORDER, VoiceStatus, ALL_SPARKS, THEME_WORDS (+11 more)

### Community 36 - "TasksRoom.tsx"
Cohesion: 0.10
Nodes (33): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+25 more)

### Community 37 - "Crate.tsx"
Cohesion: 0.22
Nodes (16): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+8 more)

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.19
Nodes (18): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+10 more)

### Community 39 - "Posts.ts"
Cohesion: 0.10
Nodes (19): formatSlug(), slugField(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock (+11 more)

### Community 40 - "seed.ts"
Cohesion: 0.13
Nodes (21): OFF_MENU, ctx(), main(), brand(), ctx(), dirname, Doc, ensureBucket() (+13 more)

### Community 41 - "season.ts"
Cohesion: 0.19
Nodes (18): jalaliDayMonth(), jalaliMonthLength(), toJalali(), SeasonSheet, Board, BoardCategory, BoardItem, BoardShelf (+10 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.24
Nodes (16): Tray(), addToTray(), clearTray(), empty, lines, listeners, load(), save() (+8 more)

### Community 43 - "route.tsx"
Cohesion: 0.11
Nodes (28): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+20 more)

### Community 44 - "home/data.ts"
Cohesion: 0.16
Nodes (16): daysBetween(), getShelf(), idOf(), Pick, Shelf, thumb(), Window, glide() (+8 more)

### Community 45 - "passes.ts"
Cohesion: 0.11
Nodes (25): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+17 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.08
Nodes (36): faMoney(), Desk, DeskCategory, DeskItem, DeskShelf, blank(), CategoriesSheet(), GAPS (+28 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.14
Nodes (19): formatDuration(), Booth(), decide(), dropPhoto(), saveWords(), byDay(), day, Detail() (+11 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.11
Nodes (15): Item, MEALS, Demo, DEMOS, dirname, hum(), ref(), run() (+7 more)

### Community 49 - "SurveyRunner.tsx"
Cohesion: 0.20
Nodes (14): FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer() (+6 more)

### Community 50 - "next"
Cohesion: 0.07
Nodes (47): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+39 more)

### Community 51 - "keys.ts"
Cohesion: 0.10
Nodes (30): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, PersonVM (+22 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "engine/sections.ts"
Cohesion: 0.18
Nodes (15): manifest(), CounterMode, GUEST_MODES, GuestMode, MODE_LABEL, Section, SECTION_BY_ID, SectionId (+7 more)

### Community 55 - "FeedbackBox.tsx"
Cohesion: 0.25
Nodes (11): FeedbackBox(), Panel(), TAB, Way, HomeAsk(), isAskable(), instagramDm(), MAP_HOSTS (+3 more)

### Community 56 - "tehranDate"
Cohesion: 0.17
Nodes (16): addMonths(), JALALI_MONTHS, monthsRange(), tehranDate(), fa(), LENGTHS, SeasonDraft, SeasonPicker() (+8 more)

### Community 57 - "engine/server.ts"
Cohesion: 0.23
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.17
Nodes (19): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+11 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "Notebook.tsx"
Cohesion: 0.19
Nodes (15): deleteSurveyAction(), saveSurveyAction(), setSurveyStatusAction(), SurveyWords, toBlocks(), TYPES, blankQ(), Builder() (+7 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "Hall.ts"
Cohesion: 0.18
Nodes (13): DoozState, PlayerT, Seat, canPlay(), LINES, Mark, winningLine(), GuestT (+5 more)

### Community 63 - "keys.ts"
Cohesion: 0.16
Nodes (28): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+20 more)

### Community 64 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.18
Nodes (10): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, First-party analytics (no cookies, GPC/DNT respected, retention purge), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit) (+2 more)

### Community 67 - "reports/page.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 68 - "surveys/queries.ts"
Cohesion: 0.31
Nodes (8): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys(), getSurveyBySlug(), isSurveyOpen(), toPublicSurvey()

### Community 69 - "find.ts"
Cohesion: 0.10
Nodes (26): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), pickShelf() (+18 more)

### Community 70 - "RecordFlow"
Cohesion: 0.21
Nodes (12): metadata, RecordPage(), RecordFlow(), shrinkPhoto(), Stage, audio(), beep(), clack() (+4 more)

### Community 71 - "README.md"
Cohesion: 0.14
Nodes (13): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+5 more)

### Community 72 - "pwa.ts"
Cohesion: 0.23
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "ref_vitest"
Cohesion: 0.16
Nodes (21): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+13 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "EngineRoom.tsx"
Cohesion: 0.15
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.15
Nodes (8): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "formatPrice"
Cohesion: 0.21
Nodes (12): GET(), revalidate, GET(), revalidate, formatPrice(), hoursLine(), llmsText(), MEAL_EN (+4 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "holds"
Cohesion: 0.13
Nodes (19): SECURE_COOKIES, isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+11 more)

### Community 83 - "Voices.ts"
Cohesion: 0.14
Nodes (13): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+5 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (19): deviceOf(), dynamic, POST(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, guestNameSchema (+11 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "react"
Cohesion: 0.14
Nodes (7): InstallPrompt, LABEL, firstAnswer, heard(), LIVE_EVENT, LiveRefresh(), react

### Community 91 - "Hall"
Cohesion: 0.24
Nodes (4): clear(), Guest, Hall, isReadyGame()

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 96 - "site.ts"
Cohesion: 0.11
Nodes (22): robots(), AboutPage(), generateMetadata(), revalidate, metadata, revalidate, everything(), globalChange() (+14 more)

### Community 97 - "Dooz"
Cohesion: 0.29
Nodes (3): Dooz, DoozPlayer, isFull()

### Community 98 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 99 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 100 - "engine.spec.ts"
Cohesion: 0.20
Nodes (4): OWNED, BASE, KEEPER, ROOMS

### Community 102 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 104 - "KeyBoard.tsx"
Cohesion: 0.30
Nodes (14): KeyChip(), Face(), KeyBoard(), label(), NewPersonSheet(), ordered(), PersonSheet(), roleOf() (+6 more)

### Community 105 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 107 - "config.ts"
Cohesion: 0.22
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 108 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 109 - "games.spec.ts"
Cohesion: 0.25
Nodes (4): pages, codes, tag, @axe-core/playwright

### Community 110 - "proxy.ts"
Cohesion: 0.24
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 113 - "Shell.tsx"
Cohesion: 0.14
Nodes (24): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+16 more)

### Community 114 - "counter/layout.tsx"
Cohesion: 0.11
Nodes (24): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+16 more)

### Community 117 - "@playwright/test"
Cohesion: 0.22
Nodes (4): adminApi(), isOn(), setSeason(), @playwright/test

### Community 119 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 122 - "qrcode"
Cohesion: 0.40
Nodes (3): qrcode, bytes, require

### Community 124 - "ref_vitest"
Cohesion: 0.19
Nodes (7): HOME_SECTION_LABELS, HOME_SECTIONS, homeOrder(), getMenu, fakeReq(), revalidateSite, runAfterChange()

### Community 125 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 126 - "menu/constants.ts"
Cohesion: 0.24
Nodes (10): ChoiceGroupVM, MenuCategories, DietTag, EMBLEM_ART, EMBLEMS, HOUR_RE, Ingredient, INKS (+2 more)

### Community 133 - "jalali.ts"
Cohesion: 0.38
Nodes (12): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+4 more)

### Community 137 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 138 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 139 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 140 - "gameToken.ts"
Cohesion: 0.26
Nodes (7): token(), until(), wait(), GuestClaims, sign(), signGuestToken(), verifyGuestToken()

### Community 142 - "toFaDigits"
Cohesion: 0.24
Nodes (8): metadata, revalidate, SurveysPage(), toFaDigits(), ART, Tile(), Way, WaysTable()

### Community 143 - "engine/sections.ts"
Cohesion: 0.26
Nodes (13): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, ensureEngine(), loadEngine() (+5 more)

### Community 144 - "members/collections.ts"
Cohesion: 0.22
Nodes (8): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, PHOTO_MIME_TYPES

### Community 145 - "MenuHero.tsx"
Cohesion: 0.28
Nodes (5): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote()

### Community 146 - "PhoneDesk.tsx"
Cohesion: 0.29
Nodes (6): coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW

### Community 147 - "FlavorMap.tsx"
Cohesion: 0.47
Nodes (5): clamp(), Filter, FlavorMap(), toPos(), FlavorMap

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 891 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **29 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Shell.tsx` to `serverErrors.ts`, `Gramophone.tsx`, `session.ts`, `security.ts`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `[locale]/menu/page.tsx`, `TicketBooth.tsx`, `toFaDigits`, `PhoneCorner.tsx`, `MenuHero.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `track`, `SeasonFeature.tsx`, `ItemSheet.tsx`, `PasswordForm.tsx`, `counter/page.tsx`, `MenuExperience.tsx`, `RecordFlow.tsx`, `TasksRoom.tsx`, `Crate.tsx`, `VoiceRecorder.tsx`, `route.tsx`, `home/data.ts`, `passes.ts`, `MenuDesk.tsx`, `SurveyRunner.tsx`, `next`, `keys.ts`, `engine/sections.ts`, `FeedbackBox.tsx`, `engine/server.ts`, `Notebook.tsx`, `web/package.json`, `keys.ts`, `SailNav.tsx`, `reports/page.tsx`, `surveys/queries.ts`, `RecordFlow`, `SignboardRoom.tsx`, `ref_vitest`, `EngineRoom.tsx`, `next.config.ts`, `(payload)/layout.tsx`, `react`, `SectionGate.tsx`, `site.ts`, `engine/page.tsx`, `KeyBoard.tsx`, `config.ts`, `proxy.ts`, `counter/layout.tsx`?**
  _High betweenness centrality (0.243) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `session.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1358974358974359 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `session.ts`, `Gramophone.tsx`, `Browse.tsx`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `games.ts`, `TicketBooth.tsx`, `toFaDigits`, `PhoneCorner.tsx`, `MenuHero.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `FlavorMap.tsx`, `SeasonLayer.tsx`, `ItemCard.tsx`, `[locale]/page.tsx`, `PhoneDesk.tsx`, `PricesRoom.tsx`, `track`, `SeasonFeature.tsx`, `ItemSheet.tsx`, `faNum`, `PasswordForm.tsx`, `MenuExperience.tsx`, `RecordFlow.tsx`, `TasksRoom.tsx`, `Crate.tsx`, `VoiceRecorder.tsx`, `trayStore.ts`, `route.tsx`, `home/data.ts`, `MenuDesk.tsx`, `Booth.tsx`, `SurveyRunner.tsx`, `next`, `FeedbackBox.tsx`, `Notebook.tsx`, `web/package.json`, `keys.ts`, `SailNav.tsx`, `SignboardRoom.tsx`, `EngineRoom.tsx`, `Insights.tsx`, `formatPrice`, `(payload)/layout.tsx`, `SurveyResults.tsx`, `engine/page.tsx`, `KeyBoard.tsx`, `Shell.tsx`, `counter/layout.tsx`?**
  _High betweenness centrality (0.147) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08583959899749373 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `session.ts`, `security.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `[locale]/menu/page.tsx`, `TicketBooth.tsx`, `surveys/data.ts`, `engine/sections.ts`, `WritingDesk.tsx`, `[locale]/page.tsx`, `TasksRoom.tsx`, `Crate.tsx`, `season.ts`, `route.tsx`, `home/data.ts`, `passes.ts`, `next`, `keys.ts`, `engine/server.ts`, `Notebook.tsx`, `keys.ts`, `surveys/queries.ts`, `SignboardRoom.tsx`, `formatPrice`, `contracts/src/index.ts`, `site.ts`, `engine/page.tsx`, `Shell.tsx`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._