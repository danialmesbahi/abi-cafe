# Graph Report - abi-cafe  (2026-10-14)

## Corpus Check
- 444 files · ~234,472 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 71 file(s) not represented in the graph (top: .css 61, (none) 7, .example 2)

## Summary
- 2704 nodes · 7547 edges · 135 communities (111 shown, 24 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 103 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bd56748c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ShopWindow.tsx
- Gramophone.tsx
- EngineRoom.tsx
- Tapes.tsx
- security.ts
- members/server.ts
- getPayloadClient
- menu/queries.ts
- Logbook.tsx
- og
- dependencies
- HallView.tsx
- passes.ts
- counter/page.tsx
- keys.ts
- demo-voices.ts
- compilerOptions
- PageLoading
- WritingDesk.tsx
- payload.ts
- home/data.ts
- HarborHero.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- counter/layout.tsx
- route.tsx
- persian.ts
- ref_vitest
- counter/me/page.tsx
- PasswordForm.tsx
- games.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- sitemap.ts
- state.ts
- Hall
- VoiceRecorder.tsx
- @playwright/test
- boot.ts
- llms.ts
- trayStore.ts
- journal/[slug]/page.tsx
- season.ts
- counter/actions.ts
- useToast
- Booth.tsx
- seed.ts
- next
- contracts/src/index.ts
- contracts/package.json
- compilerOptions
- toFaDigits
- devDependencies
- Crate.tsx
- react
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- results.ts
- (payload)/layout.tsx
- Notebook.tsx
- Users.ts
- src/constants.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- Posts.ts
- engine/server.ts
- Dooz
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- Morning daily job (archive board, expire sold-out, roll up stats)
- update.sh
- revalidate.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- Dooz.ts
- payload.config.ts
- MyCard.tsx
- [locale]/layout.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- dependencies
- Surveys.ts
- setup-password.sh
- tokens/package.json
- TodayBoard.tsx
- SiteFooter.tsx
- backup.sh
- SectionGate
- devDependencies
- seo-round2.test.ts
- MenuDesk.tsx
- web/package.json
- Hall.ts
- payload
- PricesRoom.tsx
- scripts
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- persianText.ts
- اتاق‌ها (staff rooms, one per door)
- StaffNotes.ts
- FlavorMap.tsx
- qrcode
- logout/route.ts
- migrations/index.ts
- Rail.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- ir-ranges.sh
- surveys/data.ts
- SurveyResults.tsx
- serverErrors.ts
- @payloadcms/db-postgres
- install-git-hooks.sh
- cdn-mode.sh
- engine-setup.sh
- next.config.ts
- [locale]/menu/page.tsx
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 155 edges
2. `next` - 119 edges
3. `react` - 88 edges
4. `toFaDigits()` - 83 edges
5. `actor()` - 57 edges
6. `say()` - 52 edges
7. `payload` - 44 edges
8. `faNum()` - 42 edges
9. `holds()` - 38 edges
10. `logRoom()` - 36 edges

## Surprising Connections (you probably didn't know these)
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Room actions re-check keys server-side and write via Local API with overrideAccess:false`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → docs/architecture.md

## Import Cycles
- None detected.

## Communities (135 total, 24 thin omitted)

### Community 0 - "ShopWindow.tsx"
Cohesion: 0.15
Nodes (14): Pick, Shelf, glide(), HOLDS, label(), SectionOrder(), Picker(), ShopWindow() (+6 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.06
Nodes (60): useSitePath(), ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER (+52 more)

### Community 2 - "EngineRoom.tsx"
Cohesion: 0.11
Nodes (29): PersonVM, lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT (+21 more)

### Community 3 - "Tapes.tsx"
Cohesion: 0.11
Nodes (38): formatDayMonth(), formatDuration(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice (+30 more)

### Community 4 - "security.ts"
Cohesion: 0.09
Nodes (54): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), dynamic (+46 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (41): dynamic, MePage(), metadata, MyCard(), codeHashOf(), CodeResult, CONSENT_VERSION, currentMember() (+33 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (55): getPayloadClient, logoutAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction(), first() (+47 more)

### Community 7 - "menu/queries.ts"
Cohesion: 0.12
Nodes (21): ChoiceGroupVM, Bean(), Cube(), CupDiagram(), ING, Steam(), TasteMeter(), TAG_LABEL (+13 more)

### Community 8 - "Logbook.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 9 - "og"
Cohesion: 0.17
Nodes (25): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+17 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.11
Nodes (28): centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO(), MarkX() (+20 more)

### Community 12 - "passes.ts"
Cohesion: 0.09
Nodes (41): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+33 more)

### Community 13 - "counter/page.tsx"
Cohesion: 0.12
Nodes (19): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+11 more)

### Community 14 - "keys.ts"
Cohesion: 0.19
Nodes (13): rank(), RING_ORDER, ROOMS, offKeys(), grantedKeys(), KEY_NAMES, KeyHolder, KEYS (+5 more)

### Community 15 - "demo-voices.ts"
Cohesion: 0.16
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+4 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (33): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+25 more)

### Community 19 - "payload.ts"
Cohesion: 0.11
Nodes (37): HomePage(), asMedia(), ORIGIN, relativeUrl(), Door, doorsFor(), fa(), waitingVoices() (+29 more)

### Community 20 - "home/data.ts"
Cohesion: 0.19
Nodes (14): tehranDate(), saveWindowAction(), getShelf(), idOf(), thumb(), Window, homeOrder(), HomeSection (+6 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.23
Nodes (10): Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key(), MenuKey() (+2 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.20
Nodes (21): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+13 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.09
Nodes (35): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+27 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "counter/layout.tsx"
Cohesion: 0.16
Nodes (13): CounterLayout(), metadata, viewport, dynamic, badgesAction(), BadgeContext, Badges, FrameGate() (+5 more)

### Community 26 - "route.tsx"
Cohesion: 0.15
Nodes (14): asset(), Card, cardFor(), drawable(), GET(), Words(), AboutPage(), generateMetadata() (+6 more)

### Community 27 - "persian.ts"
Cohesion: 0.24
Nodes (9): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), toLatinDigits(), weekday (+1 more)

### Community 28 - "ref_vitest"
Cohesion: 0.17
Nodes (11): token(), until(), wait(), fakeReq(), revalidateSite, runAfterChange(), sign(), signGuestToken() (+3 more)

### Community 29 - "counter/me/page.tsx"
Cohesion: 0.23
Nodes (13): dynamic, MePage(), metadata, setNameAction(), ExitIcon(), Leave(), LogoutKey(), NameEditor() (+5 more)

### Community 30 - "PasswordForm.tsx"
Cohesion: 0.16
Nodes (16): dynamic, LoginPage(), metadata, safeNext(), Eye(), JsFlag(), LockIcon(), NewLockIcon() (+8 more)

### Community 31 - "games.ts"
Cohesion: 0.11
Nodes (22): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+14 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.11
Nodes (29): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+21 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (10): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+2 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "sitemap.ts"
Cohesion: 0.24
Nodes (11): manifest(), everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap() (+3 more)

### Community 36 - "state.ts"
Cohesion: 0.20
Nodes (14): defaultLocale, DEFAULT_MODES, counterModeNow(), G, guestModeNow(), keysIn(), modesNow(), snapshot (+6 more)

### Community 37 - "Hall"
Cohesion: 0.21
Nodes (5): clear(), Guest, Hall, isReadyGame(), GuestClaims

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.13
Nodes (25): Answers, Final(), Question(), Stage, SurveyRunner(), PublicSurvey, analyse(), fetchToken() (+17 more)

### Community 39 - "@playwright/test"
Cohesion: 0.05
Nodes (30): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+22 more)

### Community 40 - "boot.ts"
Cohesion: 0.35
Nodes (10): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), ensureEngine(), loadEngine(), readStoredModes() (+2 more)

### Community 41 - "llms.ts"
Cohesion: 0.24
Nodes (9): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+1 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (19): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+11 more)

### Community 43 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (30): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), MediaLike, formatDate() (+22 more)

### Community 44 - "season.ts"
Cohesion: 0.10
Nodes (44): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+36 more)

### Community 45 - "counter/actions.ts"
Cohesion: 0.12
Nodes (39): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+31 more)

### Community 46 - "useToast"
Cohesion: 0.12
Nodes (20): Body(), ForYou(), mark(), useToast(), markNoteAction(), Kind, NoteIcon(), TaskIcon() (+12 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.10
Nodes (28): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), day, Detail(), EraseButton() (+20 more)

### Community 48 - "seed.ts"
Cohesion: 0.13
Nodes (21): OFF_MENU, ctx(), main(), brand(), ctx(), dirname, Doc, ensureBucket() (+13 more)

### Community 50 - "next"
Cohesion: 0.08
Nodes (51): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+43 more)

### Community 51 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (18): deviceOf(), dynamic, POST(), AnswerValue, QuestionShape, analyticsBatchSchema, analyticsEventSchema, answerValueSchema (+10 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "toFaDigits"
Cohesion: 0.13
Nodes (21): revalidate, metadata, revalidate, SurveysPage(), toFaDigits(), Card(), houseCardClass, seasonCardClass (+13 more)

### Community 55 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 56 - "Crate.tsx"
Cohesion: 0.16
Nodes (20): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+12 more)

### Community 57 - "react"
Cohesion: 0.15
Nodes (13): metadata, NotFound(), AnalyticsTracker(), flush(), getSource(), optedOut(), queue, sessionId() (+5 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (16): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "results.ts"
Cohesion: 0.26
Nodes (10): cafeJsonLd(), aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow, responsesToCsv(), rows (+2 more)

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 62 - "Notebook.tsx"
Cohesion: 0.25
Nodes (9): QType, blankQ(), Builder(), dayOf(), Notebook(), setStatus(), pct(), STATUS (+1 more)

### Community 63 - "Users.ts"
Cohesion: 0.18
Nodes (12): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+4 more)

### Community 64 - "src/constants.ts"
Cohesion: 0.11
Nodes (21): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, MOOD_ORDER, MOOD_TAPE (+13 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "کار تیمی (Team workflow guide)"
Cohesion: 0.15
Nodes (14): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+6 more)

### Community 67 - "Posts.ts"
Cohesion: 0.18
Nodes (11): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+3 more)

### Community 68 - "engine/server.ts"
Cohesion: 0.23
Nodes (17): currentSessionId(), device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER() (+9 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (27): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+19 more)

### Community 71 - "Architecture doc"
Cohesion: 0.16
Nodes (8): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, i18n / RTL (Persian default locale, clean URLs, logical properties), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 75 - "update.sh"
Cohesion: 0.33
Nodes (7): main(), setup.sh script, deploy(), main(), retry(), update.sh script, warm()

### Community 76 - "revalidate.ts"
Cohesion: 0.18
Nodes (16): dynamic, GET(), href(), bumpLive(), g, KEY, LiveState, liveVersion() (+8 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "Dooz.ts"
Cohesion: 0.20
Nodes (11): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+3 more)

### Community 81 - "payload.config.ts"
Cohesion: 0.13
Nodes (15): Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom, notifyVoiceTask (+7 more)

### Community 82 - "MyCard.tsx"
Cohesion: 0.09
Nodes (27): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, Profile() (+19 more)

### Community 83 - "[locale]/layout.tsx"
Cohesion: 0.10
Nodes (23): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin, generateMetadata(), SiteLayout() (+15 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 86 - "Surveys.ts"
Cohesion: 0.16
Nodes (11): formatSlug(), slugField(), MenuCategories, EMBLEMS, HOUR_RE, INKS, common, options (+3 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "TodayBoard.tsx"
Cohesion: 0.10
Nodes (30): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Sheet(), CategoriesSheet() (+22 more)

### Community 91 - "SiteFooter.tsx"
Cohesion: 0.21
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 93 - "SectionGate"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 95 - "seo-round2.test.ts"
Cohesion: 0.26
Nodes (8): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord()

### Community 96 - "MenuDesk.tsx"
Cohesion: 0.09
Nodes (35): faMoney(), faNum(), Toast, Desk, DeskCategory, DeskItem, DeskShelf, blank() (+27 more)

### Community 97 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 98 - "Hall.ts"
Cohesion: 0.33
Nodes (5): GuestT, HallState, Invite, GAMES, @colyseus/schema

### Community 99 - "payload"
Cohesion: 0.08
Nodes (33): guardFields(), AnalyticsEvents, allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField() (+25 more)

### Community 100 - "PricesRoom.tsx"
Cohesion: 0.12
Nodes (30): PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices, roundTo() (+22 more)

### Community 101 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 102 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.12
Nodes (18): ClosedRoom(), dynamic, metadata, dynamic, EnginePage(), metadata, unlockAction(), EngineDoor() (+10 more)

### Community 104 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 107 - "StaffNotes.ts"
Cohesion: 0.29
Nodes (8): isStaff(), publishedOrStaff(), ownMarks(), readMine(), StaffNoteMarks, StaffNotes, NOTE_DETAIL_MAX, NOTE_TEXT_MAX

### Community 108 - "FlavorMap.tsx"
Cohesion: 0.60
Nodes (4): clamp(), Filter, FlavorMap(), toPos()

### Community 109 - "qrcode"
Cohesion: 0.40
Nodes (3): qrcode, bytes, require

### Community 110 - "logout/route.ts"
Cohesion: 0.67
Nodes (3): dynamic, POST(), signOut()

### Community 112 - "Rail.tsx"
Cohesion: 0.25
Nodes (13): useBadges(), Now, nowInTehran(), onHover, SLIM_COOKIE, Avatar(), Brand(), here() (+5 more)

### Community 113 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 117 - "surveys/data.ts"
Cohesion: 0.20
Nodes (13): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getNotebook(), toDraft(), getOpenSurveys(), getSurveyBySlug() (+5 more)

### Community 119 - "SurveyResults.tsx"
Cohesion: 0.21
Nodes (9): NoteSurvey, Bar(), fa(), MOOD_FA, SurveyResults(), SurveyResults, ACTIONS, VoiceDoc (+1 more)

### Community 139 - "next.config.ts"
Cohesion: 0.29
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 164 - "[locale]/menu/page.tsx"
Cohesion: 0.12
Nodes (20): robots(), generateMetadata(), MEAL_LABEL, MenuPage(), revalidate, metadata, revalidate, DAY_MAP (+12 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 852 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `ShopWindow.tsx`, `Gramophone.tsx`, `EngineRoom.tsx`, `Tapes.tsx`, `security.ts`, `members/server.ts`, `getPayloadClient`, `menu/queries.ts`, `Logbook.tsx`, `og`, `next.config.ts`, `passes.ts`, `counter/page.tsx`, `WritingDesk.tsx`, `home/data.ts`, `HarborHero.tsx`, `ItemCard.tsx`, `counter/layout.tsx`, `route.tsx`, `counter/me/page.tsx`, `PasswordForm.tsx`, `games.ts`, `MenuExperience.tsx`, `sitemap.ts`, `[locale]/menu/page.tsx`, `state.ts`, `VoiceRecorder.tsx`, `trayStore.ts`, `journal/[slug]/page.tsx`, `counter/actions.ts`, `toFaDigits`, `Crate.tsx`, `react`, `(payload)/layout.tsx`, `Notebook.tsx`, `engine/server.ts`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `revalidate.ts`, `MyCard.tsx`, `[locale]/layout.tsx`, `SiteFooter.tsx`, `SectionGate`, `MenuDesk.tsx`, `web/package.json`, `engine/page.tsx`, `Rail.tsx`, `surveys/data.ts`, `serverErrors.ts`?**
  _High betweenness centrality (0.235) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ShopWindow.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1471861471861472 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `ShopWindow.tsx`, `Gramophone.tsx`, `EngineRoom.tsx`, `Tapes.tsx`, `menu/queries.ts`, `HallView.tsx`, `passes.ts`, `counter/page.tsx`, `WritingDesk.tsx`, `payload.ts`, `HarborHero.tsx`, `ItemCard.tsx`, `counter/layout.tsx`, `counter/me/page.tsx`, `PasswordForm.tsx`, `games.ts`, `MenuExperience.tsx`, `[locale]/menu/page.tsx`, `VoiceRecorder.tsx`, `trayStore.ts`, `journal/[slug]/page.tsx`, `season.ts`, `counter/actions.ts`, `useToast`, `Booth.tsx`, `next`, `toFaDigits`, `Crate.tsx`, `(payload)/layout.tsx`, `Notebook.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Insights.tsx`, `MyCard.tsx`, `[locale]/layout.tsx`, `TodayBoard.tsx`, `SiteFooter.tsx`, `MenuDesk.tsx`, `web/package.json`, `PricesRoom.tsx`, `engine/page.tsx`, `FlavorMap.tsx`, `Rail.tsx`, `SurveyResults.tsx`?**
  _High betweenness centrality (0.153) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.060350877192982454 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `Tapes.tsx`, `security.ts`, `members/server.ts`, `menu/queries.ts`, `og`, `passes.ts`, `WritingDesk.tsx`, `payload.ts`, `home/data.ts`, `counter/me/page.tsx`, `sitemap.ts`, `[locale]/menu/page.tsx`, `boot.ts`, `llms.ts`, `journal/[slug]/page.tsx`, `counter/actions.ts`, `next`, `contracts/src/index.ts`, `Crate.tsx`, `engine/server.ts`, `SignboardRoom.tsx`, `[locale]/layout.tsx`, `engine/page.tsx`, `logout/route.ts`, `surveys/data.ts`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._