# Graph Report - abi-cafe  (2026-10-15)

## Corpus Check
- 455 files · ~239,241 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 72 file(s) not represented in the graph (top: .css 62, (none) 7, .example 2)

## Summary
- 2754 nodes · 7712 edges · 149 communities (123 shown, 26 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4c7e43d4`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- notes.ts
- Gramophone.tsx
- engine/sections.ts
- SurveyRunner.tsx
- Hall.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SiteFooter.tsx
- seo.ts
- dependencies
- games.ts
- passes.ts
- counter/page.tsx
- Tapes.tsx
- payload
- compilerOptions
- PageLoading
- WritingDesk.tsx
- MyCard.tsx
- counter/actions.ts
- [locale]/page.tsx
- ItemSheet.tsx
- preview-main.mjs
- games/package.json
- faNum
- menu/queries.ts
- payload.config.ts
- useToast
- payload.ts
- code/route.ts
- security.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Voices.ts
- ItemCard.tsx
- MenuHero.tsx
- VoiceRecorder.tsx
- @playwright/test
- seed.ts
- json
- trayStore.ts
- route.tsx
- home/data.ts
- PasswordForm.tsx
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- revalidate.ts
- next
- members/me/route.ts
- contracts/package.json
- compilerOptions
- EngineRoom.tsx
- devDependencies
- Crate.tsx
- track
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- keys.ts
- (payload)/layout.tsx
- pwa.ts
- SailNav.tsx
- src/constants.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- Logbook.tsx
- engine/server.ts
- counter/me/page.tsx
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- persian.ts
- update.sh
- menu/route.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- fonts.ts
- Surveys.ts
- qr.ts
- Posts.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- contracts/src/index.ts
- ref_vitest
- setup-password.sh
- tokens/package.json
- toFaDigits
- Dooz
- backup.sh
- SectionGate
- ping/route.ts
- gameToken.ts
- KeyBoard.tsx
- web/package.json
- StaffNotes.ts
- Hall
- tokens/src/index.ts
- journal/blocks.ts
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- persianText.ts
- config.ts
- PricesRoom.tsx
- Morning daily job (archive board, expire sold-out, roll up stats)
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- proxy.ts
- migrations/index.ts
- site.ts
- next.config.ts
- اتاق‌ها (staff rooms, one per door)
- install.sh
- sitemap.ts
- members/collections.ts
- [locale]/layout.tsx
- FlavorMap.tsx
- @payloadcms/db-postgres
- serverErrors.ts
- Rail.tsx
- voices/constants.ts
- dependencies
- devDependencies
- install-git-hooks.sh
- scripts
- cdn-mode.sh
- engine-setup.sh
- SurveyResults.tsx
- shot.mjs
- demo-meals.ts
- LiveRefresh.tsx
- Never invent café facts (prices, address, hours)
- react
- dotenv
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
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `پل آلمان: یک آدرس برای همه` --references--> `at()`  [INFERRED]
  docs/demo-server-fa.md → apps/web/src/modules/counter/rooms/games/TicketBooth.tsx
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md

## Import Cycles
- None detected.

## Communities (149 total, 26 thin omitted)

### Community 0 - "notes.ts"
Cohesion: 0.10
Nodes (30): tehranDate(), TAG_FACE, createNoteAction(), fresh(), mark(), NoteInput, seenNotesAction(), setNoteActiveAction() (+22 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "engine/sections.ts"
Cohesion: 0.13
Nodes (23): manifest(), PersonVM, bootEngine(), forcedOff(), withCeiling(), closed, EngineLog, EngineRoom (+15 more)

### Community 3 - "SurveyRunner.tsx"
Cohesion: 0.15
Nodes (17): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSource() (+9 more)

### Community 4 - "Hall.ts"
Cohesion: 0.18
Nodes (13): DoozState, PlayerT, Seat, canPlay(), LINES, Mark, winningLine(), GuestT (+5 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (36): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+28 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (58): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block (+50 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (30): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+22 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.18
Nodes (16): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+8 more)

### Community 9 - "seo.ts"
Cohesion: 0.16
Nodes (25): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+17 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "games.ts"
Cohesion: 0.06
Nodes (54): Invite, JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl() (+46 more)

### Community 12 - "passes.ts"
Cohesion: 0.08
Nodes (46): SECURE_COOKIES, issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf() (+38 more)

### Community 13 - "counter/page.tsx"
Cohesion: 0.16
Nodes (15): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+7 more)

### Community 14 - "Tapes.tsx"
Cohesion: 0.10
Nodes (41): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+33 more)

### Community 15 - "payload"
Cohesion: 0.16
Nodes (16): guardFields(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf(), DAILY (+8 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.13
Nodes (21): Desk, Sheet, blank(), BlockView(), domToRuns(), Editable(), Editor(), insertAfter() (+13 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.11
Nodes (19): announceCard(), CARD_EVENT, CardHint, CardFace(), ERRORS, Profile(), pick(), since() (+11 more)

### Community 20 - "counter/actions.ts"
Cohesion: 0.17
Nodes (27): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+19 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (19): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, getRecords(), Daypart, daypartNow(), DAYPARTS (+11 more)

### Community 22 - "ItemSheet.tsx"
Cohesion: 0.17
Nodes (21): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+13 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.13
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (16): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+8 more)

### Community 25 - "faNum"
Cohesion: 0.10
Nodes (29): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), faNum(), Board (+21 more)

### Community 26 - "menu/queries.ts"
Cohesion: 0.17
Nodes (13): ChoiceGroupVM, Bean(), Cube(), ING, TasteMeter(), DIET_TAGS, DietTag, Ingredient (+5 more)

### Community 27 - "payload.config.ts"
Cohesion: 0.12
Nodes (16): AnalyticsEvents, Authors, group, JournalCategories, Tags, GamePasses, MEDIA_KEYS, notifyVoiceTask (+8 more)

### Community 28 - "useToast"
Cohesion: 0.16
Nodes (15): Body(), ForYou(), mark(), dayOf(), WritingDesk(), useToast(), blankQ(), Builder() (+7 more)

### Community 29 - "payload.ts"
Cohesion: 0.15
Nodes (22): relativeUrl(), doorsFor(), fa(), waitingVoices(), roomsOf(), getStoryBody(), getWritingDesk(), idOf() (+14 more)

### Community 30 - "code/route.ts"
Cohesion: 0.25
Nodes (10): dynamic, POST(), SignIn(), send(), verify(), phone(), memberCodeSchema, latinDigits() (+2 more)

### Community 31 - "security.ts"
Cohesion: 0.11
Nodes (27): deviceOf(), dynamic, POST(), dynamic, POST(), dynamic, POST(), downsample() (+19 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.14
Nodes (29): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+21 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (13): CLAUDE.md (project instructions for Claude), docker-compose.yml (local infra), SeaweedFS S3 gateway service (:8333), S3-compatible object storage for images/audio (access-checked voice file route), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+5 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "Voices.ts"
Cohesion: 0.11
Nodes (20): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+12 more)

### Community 36 - "ItemCard.tsx"
Cohesion: 0.21
Nodes (14): beans(), ItemCard(), beans(), ItemRow(), houseCardClass, seasonCardClass, SeasonDress(), SeasonRibbon() (+6 more)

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

### Community 41 - "json"
Cohesion: 0.18
Nodes (18): POST(), dynamic, POST(), dynamic, GET(), dynamic, MISSES, POST() (+10 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (18): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+10 more)

### Community 43 - "route.tsx"
Cohesion: 0.10
Nodes (34): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+26 more)

### Community 44 - "home/data.ts"
Cohesion: 0.08
Nodes (52): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+44 more)

### Community 45 - "PasswordForm.tsx"
Cohesion: 0.15
Nodes (17): dynamic, LoginPage(), metadata, safeNext(), PasswordResult, Eye(), JsFlag(), LockIcon() (+9 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.08
Nodes (39): dynamic, MenuRoom(), metadata, faMoney(), Desk, DeskCategory, DeskItem, DeskShelf (+31 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.10
Nodes (30): formatDuration(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), day, Detail() (+22 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.11
Nodes (16): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+8 more)

### Community 49 - "revalidate.ts"
Cohesion: 0.18
Nodes (12): href(), JOURNAL_LISTS, revalidateSite(), warmPage(), SLEEVE_TONES, Tracks, group, HomePage (+4 more)

### Community 50 - "next"
Cohesion: 0.09
Nodes (47): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+39 more)

### Community 51 - "members/me/route.ts"
Cohesion: 0.24
Nodes (14): DELETE(), dynamic, GET(), POST(), dynamic, MePage(), metadata, sniffImage() (+6 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "EngineRoom.tsx"
Cohesion: 0.19
Nodes (15): setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf(), Lever() (+7 more)

### Community 55 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 56 - "Crate.tsx"
Cohesion: 0.32
Nodes (10): Sheet(), AddSheet(), Crate(), move(), RecordSheet(), toneOf(), TONES, Turntable() (+2 more)

### Community 57 - "track"
Cohesion: 0.17
Nodes (16): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), optedOut(), queue, sessionId() (+8 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "keys.ts"
Cohesion: 0.19
Nodes (12): ClosedRoom(), dynamic, metadata, grantedKeys(), KEY_BY_NAME, KEY_NAMES, LEGACY_ROLE_KEYS, PresetName (+4 more)

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 62 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 63 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 64 - "src/constants.ts"
Cohesion: 0.12
Nodes (26): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), PublicQuestion, aggregateSurvey(), answersOf() (+18 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (11): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod), کار تیمی (Team workflow guide) (+3 more)

### Community 67 - "Logbook.tsx"
Cohesion: 0.27
Nodes (9): dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT, VITAL (+1 more)

### Community 68 - "engine/server.ts"
Cohesion: 0.19
Nodes (22): lockAction(), SwitchResult, storedModes(), cleanModes(), COUNTER_MODES, device(), ENGINE_PATH, engineConfigured() (+14 more)

### Community 69 - "counter/me/page.tsx"
Cohesion: 0.18
Nodes (12): dynamic, MePage(), metadata, NameEditor(), PenIcon(), Door, rank(), RING_ORDER (+4 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (27): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+19 more)

### Community 71 - "Architecture doc"
Cohesion: 0.18
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "persian.ts"
Cohesion: 0.24
Nodes (9): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), toLatinDigits(), weekday (+1 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "menu/route.ts"
Cohesion: 0.15
Nodes (18): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+10 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 81 - "Surveys.ts"
Cohesion: 0.16
Nodes (11): formatSlug(), slugField(), MenuCategories, EMBLEMS, HOUR_RE, INKS, common, options (+3 more)

### Community 82 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 83 - "Posts.ts"
Cohesion: 0.17
Nodes (12): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+4 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.12
Nodes (14): dynamic, MISSES, analyticsEventSchema, answerValueSchema, GuestNameInput, guestNameSchema, MemberProfileInput, passClaimSchema (+6 more)

### Community 86 - "ref_vitest"
Cohesion: 0.15
Nodes (9): base32(), totpAt(), RFC-6238, RFC-6238, fakeReq(), revalidateSite, runAfterChange(), bytes (+1 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "toFaDigits"
Cohesion: 0.32
Nodes (12): toFaDigits(), Card(), SeasonFeature(), SeasonLeft(), SeasonPick, SeasonTile(), two(), useDepth() (+4 more)

### Community 91 - "Dooz"
Cohesion: 0.29
Nodes (3): Dooz, DoozPlayer, isFull()

### Community 93 - "SectionGate"
Cohesion: 0.18
Nodes (11): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+3 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "gameToken.ts"
Cohesion: 0.26
Nodes (7): token(), until(), wait(), GuestClaims, sign(), signGuestToken(), verifyGuestToken()

### Community 96 - "KeyBoard.tsx"
Cohesion: 0.31
Nodes (13): Face(), KeyBoard(), label(), NewPersonSheet(), ordered(), PersonSheet(), roleOf(), Swatches() (+5 more)

### Community 97 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 98 - "StaffNotes.ts"
Cohesion: 0.19
Nodes (10): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes (+2 more)

### Community 99 - "Hall"
Cohesion: 0.24
Nodes (4): clear(), Guest, Hall, isReadyGame()

### Community 100 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 101 - "journal/blocks.ts"
Cohesion: 0.27
Nodes (11): blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey(), Run (+3 more)

### Community 102 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.13
Nodes (18): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+10 more)

### Community 104 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "config.ts"
Cohesion: 0.22
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 107 - "PricesRoom.tsx"
Cohesion: 0.11
Nodes (32): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+24 more)

### Community 108 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 109 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 110 - "proxy.ts"
Cohesion: 0.26
Nodes (11): sectionOfPath(), guestModeNow(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL (+3 more)

### Community 112 - "site.ts"
Cohesion: 0.09
Nodes (24): GET(), revalidate, GET(), revalidate, robots(), AboutPage(), generateMetadata(), revalidate (+16 more)

### Community 113 - "next.config.ts"
Cohesion: 0.25
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 114 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.15
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 117 - "sitemap.ts"
Cohesion: 0.39
Nodes (7): everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap()

### Community 119 - "members/collections.ts"
Cohesion: 0.22
Nodes (8): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, NAME_MAX

### Community 122 - "[locale]/layout.tsx"
Cohesion: 0.15
Nodes (18): CounterLayout(), metadata, viewport, generateMetadata(), SiteLayout(), viewport, isLocale(), websiteJsonLd() (+10 more)

### Community 123 - "FlavorMap.tsx"
Cohesion: 0.38
Nodes (5): clamp(), Filter, FlavorMap(), toPos(), FlavorMap

### Community 126 - "Rail.tsx"
Cohesion: 0.18
Nodes (18): badgesAction(), BadgeContext, Badges, FrameGate(), useBadges(), Now, nowInTehran(), onHover (+10 more)

### Community 127 - "voices/constants.ts"
Cohesion: 0.29
Nodes (6): MOOD_INK, MOOD_ORDER, PUBLIC_STATUSES, VOICE_STATUS, VoiceStatus, Mood

### Community 128 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 130 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 132 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 137 - "SurveyResults.tsx"
Cohesion: 0.70
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 140 - "LiveRefresh.tsx"
Cohesion: 0.50
Nodes (4): firstAnswer, heard(), LIVE_EVENT, LiveRefresh()

### Community 149 - "react"
Cohesion: 0.14
Nodes (13): ExitIcon(), Leave(), LogoutKey(), glide(), HOLDS, label(), SectionOrder(), Picker() (+5 more)

### Community 159 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 870 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **26 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `notes.ts`, `Gramophone.tsx`, `engine/sections.ts`, `SurveyRunner.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `seo.ts`, `games.ts`, `passes.ts`, `counter/page.tsx`, `Tapes.tsx`, `LiveRefresh.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `counter/actions.ts`, `react`, `[locale]/page.tsx`, `ItemSheet.tsx`, `useToast`, `security.ts`, `MenuExperience.tsx`, `ItemCard.tsx`, `MenuHero.tsx`, `VoiceRecorder.tsx`, `trayStore.ts`, `route.tsx`, `PasswordForm.tsx`, `MenuDesk.tsx`, `revalidate.ts`, `members/me/route.ts`, `EngineRoom.tsx`, `Crate.tsx`, `track`, `keys.ts`, `(payload)/layout.tsx`, `SailNav.tsx`, `Logbook.tsx`, `engine/server.ts`, `counter/me/page.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `fonts.ts`, `toFaDigits`, `SectionGate`, `KeyBoard.tsx`, `web/package.json`, `engine/page.tsx`, `config.ts`, `proxy.ts`, `site.ts`, `next.config.ts`, `sitemap.ts`, `[locale]/layout.tsx`, `serverErrors.ts`, `Rail.tsx`?**
  _High betweenness centrality (0.233) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `notes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09672830725462304 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `notes.ts`, `Gramophone.tsx`, `SurveyRunner.tsx`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `SurveyResults.tsx`, `games.ts`, `passes.ts`, `LiveRefresh.tsx`, `Tapes.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `counter/actions.ts`, `[locale]/page.tsx`, `ItemSheet.tsx`, `faNum`, `useToast`, `payload.ts`, `MenuExperience.tsx`, `ItemCard.tsx`, `MenuHero.tsx`, `VoiceRecorder.tsx`, `trayStore.ts`, `route.tsx`, `home/data.ts`, `PasswordForm.tsx`, `MenuDesk.tsx`, `Booth.tsx`, `next`, `EngineRoom.tsx`, `Crate.tsx`, `track`, `(payload)/layout.tsx`, `SailNav.tsx`, `counter/me/page.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Insights.tsx`, `toFaDigits`, `KeyBoard.tsx`, `web/package.json`, `engine/page.tsx`, `PricesRoom.tsx`, `[locale]/layout.tsx`, `FlavorMap.tsx`, `Rail.tsx`?**
  _High betweenness centrality (0.139) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08583959899749373 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `notes.ts`, `SurveyRunner.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `seo.ts`, `passes.ts`, `Tapes.tsx`, `counter/actions.ts`, `[locale]/page.tsx`, `menu/queries.ts`, `payload.ts`, `security.ts`, `route.tsx`, `home/data.ts`, `MenuDesk.tsx`, `next`, `members/me/route.ts`, `src/constants.ts`, `engine/server.ts`, `SignboardRoom.tsx`, `engine/page.tsx`, `PricesRoom.tsx`, `site.ts`, `sitemap.ts`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._