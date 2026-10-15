# Graph Report - abi-cafe  (2026-10-15)

## Corpus Check
- 455 files · ~238,556 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 72 file(s) not represented in the graph (top: .css 62, (none) 7, .example 2)

## Summary
- 2752 nodes · 7697 edges · 143 communities (116 shown, 27 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6241d17a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- notes.ts
- Gramophone.tsx
- EngineRoom.tsx
- Tapes.tsx
- security.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SiteFooter.tsx
- apps_web_src_payload_types
- dependencies
- HallView.tsx
- TicketBooth.tsx
- counter/page.tsx
- StaffNotes.ts
- payload
- compilerOptions
- PageLoading
- WritingDesk.tsx
- useToast
- KeyBoard.tsx
- [locale]/page.tsx
- ItemSheet.tsx
- preview-main.mjs
- games/package.json
- faNum
- menu/queries.ts
- payload.ts
- pwa.ts
- state.ts
- matchScore
- members/me/route.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Voices.ts
- passes.ts
- MenuHero.tsx
- VoiceRecorder.tsx
- @playwright/test
- seed.ts
- counter/actions.ts
- react
- [locale]/menu/page.tsx
- home/data.ts
- PasswordForm.tsx
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- payload.config.ts
- next
- Hall.ts
- contracts/package.json
- compilerOptions
- route.tsx
- devDependencies
- Crate.tsx
- track
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- SurveyRunner.tsx
- (payload)/layout.tsx
- toFaDigits
- Notebook.tsx
- src/constants.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- Logbook.tsx
- engine/server.ts
- SailNav.tsx
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- boot.ts
- update.sh
- revalidate.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- games/actions.ts
- keys.ts
- qr.ts
- site.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- contracts/src/index.ts
- jsonld.tsx
- setup-password.sh
- tokens/package.json
- Users.ts
- Dooz.ts
- backup.sh
- SectionGate
- ping/route.ts
- Posts.ts
- members/collections.ts
- web/package.json
- Dooz
- Hall
- tokens/src/index.ts
- FlavorMap.tsx
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- persianText.ts
- اتاق‌ها (staff rooms, one per door)
- PricesRoom.tsx
- Morning daily job (archive board, expire sold-out, roll up stats)
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- SurveyResults.tsx
- @payloadcms/db-postgres
- dependencies
- next.config.ts
- devDependencies
- install.sh
- footerPages.ts
- engine.test.ts
- [locale]/layout.tsx
- scripts
- serverErrors.ts
- counter/me/page.tsx
- migrations/index.ts
- demo-meals.ts
- install-git-hooks.sh
- Never invent café facts (prices, address, hours)
- cdn-mode.sh
- engine-setup.sh
- shot.mjs
- dotenv
- seo.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 155 edges
2. `next` - 123 edges
3. `react` - 90 edges
4. `toFaDigits()` - 85 edges
5. `actor()` - 57 edges
6. `say()` - 52 edges
7. `payload` - 44 edges
8. `faNum()` - 42 edges
9. `holds()` - 38 edges
10. `logRoom()` - 36 edges

## Surprising Connections (you probably didn't know these)
- `پل آلمان: یک آدرس برای همه` --references--> `at()`  [INFERRED]
  docs/demo-server-fa.md → apps/web/src/modules/counter/rooms/games/TicketBooth.tsx
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md

## Import Cycles
- None detected.

## Communities (143 total, 27 thin omitted)

### Community 0 - "notes.ts"
Cohesion: 0.13
Nodes (21): tehranDate(), TAG_FACE, Kind, NoteIcon(), TaskIcon(), TasksRoom(), remove(), send() (+13 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "EngineRoom.tsx"
Cohesion: 0.11
Nodes (30): manifest(), PersonVM, lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom() (+22 more)

### Community 3 - "Tapes.tsx"
Cohesion: 0.10
Nodes (39): formatDayMonth(), formatDuration(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice (+31 more)

### Community 4 - "security.ts"
Cohesion: 0.12
Nodes (19): dynamic, dynamic, GET(), PURPOSES, downsample(), dynamic, maxDuration, AudioContainer (+11 more)

### Community 5 - "members/server.ts"
Cohesion: 0.05
Nodes (66): dynamic, MePage(), metadata, announceCard(), CardFace(), ERRORS, MyCard(), Profile() (+58 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.12
Nodes (51): getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+43 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (24): ArticlePage(), authorLd(), generateStaticParams(), revalidate, formatDate(), ArticleBar(), BackIcon(), BackToJournal() (+16 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.18
Nodes (16): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+8 more)

### Community 9 - "apps_web_src_payload_types"
Cohesion: 0.20
Nodes (19): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, JournalPage() (+11 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.10
Nodes (29): Invite, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+21 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.17
Nodes (18): revokePassAction(), at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip(), QrGlyph() (+10 more)

### Community 13 - "counter/page.tsx"
Cohesion: 0.10
Nodes (22): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+14 more)

### Community 14 - "StaffNotes.ts"
Cohesion: 0.21
Nodes (9): isStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes, NOTE_DETAIL_MAX (+1 more)

### Community 15 - "payload"
Cohesion: 0.16
Nodes (17): guardFields(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf(), DAILY (+9 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (33): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+25 more)

### Community 19 - "useToast"
Cohesion: 0.25
Nodes (11): setNameAction(), ExitIcon(), Leave(), LogoutKey(), NameEditor(), PenIcon(), PhotoPicker(), square() (+3 more)

### Community 20 - "KeyBoard.tsx"
Cohesion: 0.19
Nodes (24): createPersonAction(), keeper(), photoIdOf(), removePhotoAction(), resetPasswordAction(), say(), setActiveAction(), setKeysAction() (+16 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (18): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, Daypart, daypartNow(), DAYPARTS, HarborHero() (+10 more)

### Community 22 - "ItemSheet.tsx"
Cohesion: 0.14
Nodes (30): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+22 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.13
Nodes (16): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+8 more)

### Community 25 - "faNum"
Cohesion: 0.17
Nodes (18): faNum(), Sheet(), Board, BoardItem, AnnounceSheet(), Entry, Group, IDEAS (+10 more)

### Community 26 - "menu/queries.ts"
Cohesion: 0.18
Nodes (12): ChoiceGroupVM, SeasonPick, DIET_TAGS, DietTag, EMBLEMS, HOUR_RE, Ingredient, Ink (+4 more)

### Community 27 - "payload.ts"
Cohesion: 0.10
Nodes (41): asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN, relativeUrl(), doorsFor(), fa(), waitingVoices() (+33 more)

### Community 28 - "pwa.ts"
Cohesion: 0.23
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 29 - "state.ts"
Cohesion: 0.16
Nodes (19): sectionOfPath(), ensureEngine(), guestMode(), counterModeNow(), G, guestModeNow(), keysIn(), modesNow() (+11 more)

### Community 30 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 31 - "members/me/route.ts"
Cohesion: 0.12
Nodes (42): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+34 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.14
Nodes (28): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+20 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off) (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "Voices.ts"
Cohesion: 0.13
Nodes (14): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+6 more)

### Community 36 - "passes.ts"
Cohesion: 0.09
Nodes (30): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+22 more)

### Community 37 - "MenuHero.tsx"
Cohesion: 0.28
Nodes (5): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote()

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.20
Nodes (17): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+9 more)

### Community 39 - "@playwright/test"
Cohesion: 0.10
Nodes (11): pages, OWNED, codes, tag, adminApi(), BASE, isOn(), KEEPER (+3 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "counter/actions.ts"
Cohesion: 0.18
Nodes (17): forgetRate(), ActionResult, audit(), badgesAction(), changePasswordAction(), loginAction(), logoutAction(), normUsername() (+9 more)

### Community 42 - "react"
Cohesion: 0.14
Nodes (20): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+12 more)

### Community 43 - "[locale]/menu/page.tsx"
Cohesion: 0.12
Nodes (26): GET(), revalidate, GET(), revalidate, MenuListPage(), metadata, revalidate, MEAL_LABEL (+18 more)

### Community 44 - "home/data.ts"
Cohesion: 0.07
Nodes (60): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+52 more)

### Community 45 - "PasswordForm.tsx"
Cohesion: 0.19
Nodes (13): LoginResult, Eye(), JsFlag(), LockIcon(), NewLockIcon(), NightField(), PasswordInput(), PersonIcon() (+5 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (42): faMoney(), Desk, DeskCategory, DeskItem, DeskShelf, blank(), CategoriesSheet(), CategoryEditor() (+34 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.08
Nodes (36): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), day, Detail(), EraseButton() (+28 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.11
Nodes (16): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+8 more)

### Community 49 - "payload.config.ts"
Cohesion: 0.11
Nodes (18): AnalyticsEvents, Authors, group, JournalCategories, Tags, MEDIA_KEYS, notifyVoiceTask, purgeAnalyticsTask (+10 more)

### Community 50 - "next"
Cohesion: 0.08
Nodes (50): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+42 more)

### Community 51 - "Hall.ts"
Cohesion: 0.23
Nodes (9): GuestT, HALL_CHANNEL, HallNotice, HallState, gamesSecret(), GuestClaims, sign(), verifyGuestToken() (+1 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "route.tsx"
Cohesion: 0.18
Nodes (16): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+8 more)

### Community 55 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 56 - "Crate.tsx"
Cohesion: 0.16
Nodes (20): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+12 more)

### Community 57 - "track"
Cohesion: 0.16
Nodes (16): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), optedOut(), queue, sessionId() (+8 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "SurveyRunner.tsx"
Cohesion: 0.13
Nodes (20): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSource() (+12 more)

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 62 - "toFaDigits"
Cohesion: 0.16
Nodes (18): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, toFaDigits(), weekday, unlockAction(), EngineDoor() (+10 more)

### Community 63 - "Notebook.tsx"
Cohesion: 0.18
Nodes (15): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), blankQ(), Builder(), dayOf() (+7 more)

### Community 64 - "src/constants.ts"
Cohesion: 0.22
Nodes (13): aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow, responsesToCsv(), AnswerValue, baseMime() (+5 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "کار تیمی (Team workflow guide)"
Cohesion: 0.15
Nodes (14): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+6 more)

### Community 67 - "Logbook.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 68 - "engine/server.ts"
Cohesion: 0.33
Nodes (13): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+5 more)

### Community 69 - "SailNav.tsx"
Cohesion: 0.14
Nodes (14): CARD_EVENT, CardHint, readCardHint(), CardStamp(), HeaderShell(), NAV, NavKey, Move (+6 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (28): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+20 more)

### Community 71 - "Architecture doc"
Cohesion: 0.16
Nodes (8): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, i18n / RTL (Persian default locale, clean URLs, logical properties), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.34
Nodes (9): Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA, Shift (+1 more)

### Community 74 - "boot.ts"
Cohesion: 0.40
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "revalidate.ts"
Cohesion: 0.13
Nodes (25): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+17 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.15
Nodes (8): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "games/actions.ts"
Cohesion: 0.23
Nodes (15): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, joinBase() (+7 more)

### Community 81 - "keys.ts"
Cohesion: 0.13
Nodes (17): ClosedRoom(), dynamic, metadata, Door, rank(), Room, ROOMS, grantedKeys() (+9 more)

### Community 82 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 83 - "site.ts"
Cohesion: 0.15
Nodes (16): robots(), metadata, revalidate, VoicesPage(), everything(), globalChange(), lastChange(), newest() (+8 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (21): token(), until(), wait(), getMenu, ANALYTICS_EVENTS, signGuestToken(), analyticsBatchSchema, analyticsEventSchema (+13 more)

### Community 86 - "jsonld.tsx"
Cohesion: 0.23
Nodes (6): cafeJsonLd(), DAY_MAP, SITE_ID, SITE_URL, rows, stored

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "Users.ts"
Cohesion: 0.16
Nodes (13): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+5 more)

### Community 91 - "Dooz.ts"
Cohesion: 0.25
Nodes (9): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+1 more)

### Community 93 - "SectionGate"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "Posts.ts"
Cohesion: 0.11
Nodes (20): formatSlug(), slugField(), normalizeFa(), readingMinutes(), slugify(), articleBlocks, EmbedBlock, FigureBlock (+12 more)

### Community 96 - "members/collections.ts"
Cohesion: 0.18
Nodes (9): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+1 more)

### Community 97 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 99 - "Hall"
Cohesion: 0.24
Nodes (4): clear(), Guest, Hall, isReadyGame()

### Community 100 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 101 - "FlavorMap.tsx"
Cohesion: 0.38
Nodes (5): clamp(), Filter, FlavorMap(), toPos(), FlavorMap

### Community 102 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.18
Nodes (13): dynamic, EnginePage(), metadata, fa(), Grade, WatchDeck(), when, engineLog() (+5 more)

### Community 104 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 107 - "PricesRoom.tsx"
Cohesion: 0.14
Nodes (27): toLatinDigits(), isMissing(), parseThousands(), Prices, roundTo(), showThousands(), Bulk, dayOf() (+19 more)

### Community 108 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 109 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 110 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 112 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 113 - "next.config.ts"
Cohesion: 0.25
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 114 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 117 - "footerPages.ts"
Cohesion: 0.53
Nodes (4): FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized()

### Community 119 - "engine.test.ts"
Cohesion: 0.14
Nodes (10): closed, EngineLog, EngineRoom, DEFAULT_MODES, base32(), totpAt(), RFC-6238, RFC-6238 (+2 more)

### Community 122 - "[locale]/layout.tsx"
Cohesion: 0.10
Nodes (26): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+18 more)

### Community 123 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 126 - "counter/me/page.tsx"
Cohesion: 0.14
Nodes (23): dynamic, LoginPage(), metadata, safeNext(), dynamic, MePage(), metadata, useBadges() (+15 more)

### Community 159 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 164 - "seo.ts"
Cohesion: 0.18
Nodes (14): AboutPage(), generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), metadata (+6 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 869 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **27 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Gramophone.tsx`, `EngineRoom.tsx`, `Tapes.tsx`, `security.ts`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `apps_web_src_payload_types`, `TicketBooth.tsx`, `counter/page.tsx`, `WritingDesk.tsx`, `useToast`, `KeyBoard.tsx`, `[locale]/page.tsx`, `ItemSheet.tsx`, `payload.ts`, `state.ts`, `MenuExperience.tsx`, `seo.ts`, `passes.ts`, `MenuHero.tsx`, `VoiceRecorder.tsx`, `counter/actions.ts`, `react`, `[locale]/menu/page.tsx`, `home/data.ts`, `PasswordForm.tsx`, `MenuDesk.tsx`, `route.tsx`, `Crate.tsx`, `track`, `SurveyRunner.tsx`, `(payload)/layout.tsx`, `toFaDigits`, `Notebook.tsx`, `Logbook.tsx`, `engine/server.ts`, `SailNav.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `revalidate.ts`, `games/actions.ts`, `keys.ts`, `site.ts`, `SectionGate`, `web/package.json`, `engine/page.tsx`, `next.config.ts`, `footerPages.ts`, `[locale]/layout.tsx`, `serverErrors.ts`, `counter/me/page.tsx`?**
  _High betweenness centrality (0.240) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `notes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12923076923076923 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `notes.ts`, `Gramophone.tsx`, `EngineRoom.tsx`, `Tapes.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `HallView.tsx`, `TicketBooth.tsx`, `counter/page.tsx`, `WritingDesk.tsx`, `useToast`, `KeyBoard.tsx`, `[locale]/page.tsx`, `ItemSheet.tsx`, `faNum`, `payload.ts`, `MenuExperience.tsx`, `passes.ts`, `MenuHero.tsx`, `VoiceRecorder.tsx`, `counter/actions.ts`, `[locale]/menu/page.tsx`, `home/data.ts`, `PasswordForm.tsx`, `MenuDesk.tsx`, `Booth.tsx`, `next`, `Crate.tsx`, `track`, `SurveyRunner.tsx`, `(payload)/layout.tsx`, `toFaDigits`, `Notebook.tsx`, `SailNav.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Insights.tsx`, `web/package.json`, `FlavorMap.tsx`, `PricesRoom.tsx`, `SurveyResults.tsx`, `[locale]/layout.tsx`, `counter/me/page.tsx`?**
  _High betweenness centrality (0.145) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08583959899749373 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `notes.ts`, `Tapes.tsx`, `security.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `apps_web_src_payload_types`, `TicketBooth.tsx`, `WritingDesk.tsx`, `useToast`, `KeyBoard.tsx`, `[locale]/page.tsx`, `menu/queries.ts`, `payload.ts`, `members/me/route.ts`, `passes.ts`, `counter/actions.ts`, `[locale]/menu/page.tsx`, `home/data.ts`, `next`, `route.tsx`, `Crate.tsx`, `SurveyRunner.tsx`, `Notebook.tsx`, `engine/server.ts`, `SignboardRoom.tsx`, `boot.ts`, `games/actions.ts`, `site.ts`, `engine/page.tsx`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.078) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._