# Graph Report - abi-cafe  (2026-10-15)

## Corpus Check
- 450 files · ~236,502 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 71 file(s) not represented in the graph (top: .css 61, (none) 7, .example 2)

## Summary
- 2729 nodes · 7603 edges · 141 communities (117 shown, 24 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `428d7860`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Hall.ts
- Gramophone.tsx
- EngineRoom.tsx
- toFaDigits
- security.ts
- members/server.ts
- getPayloadClient
- menu/queries.ts
- server-only
- apps_web_src_payload_types
- dependencies
- games.ts
- TicketBooth.tsx
- counter/page.tsx
- keys.ts
- site.ts
- compilerOptions
- PageLoading
- WritingDesk.tsx
- [locale]/menu/page.tsx
- counter/actions.ts
- [locale]/page.tsx
- formatPrice
- preview-main.mjs
- games/package.json
- SailNav.tsx
- faNum
- gameToken.ts
- [locale]/games/page.tsx
- config.ts
- mentions.ts
- pwa.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- proxy.ts
- engine/sections.ts
- Hall
- VoiceRecorder.tsx
- games.spec.ts
- useToast
- llms.ts
- react
- journal/[slug]/page.tsx
- home/data.ts
- PasswordForm.tsx
- notes.ts
- Booth.tsx
- seed.ts
- payload.config.ts
- next
- contracts/src/index.ts
- contracts/package.json
- compilerOptions
- route.tsx
- devDependencies
- Shelves.tsx
- track
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- Surveys.ts
- (payload)/layout.tsx
- ItemCard.tsx
- passes.ts
- src/constants.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- ref_vitest
- engine/server.ts
- persian.ts
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- boot.ts
- update.sh
- revalidate.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- @playwright/test
- Morning daily job (archive board, expire sold-out, roll up stats)
- MyCard.tsx
- [locale]/layout.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- next.config.ts
- persian.test.ts
- setup-password.sh
- tokens/package.json
- matchScore
- SiteFooter.tsx
- backup.sh
- SectionGate
- ping/route.ts
- dependencies
- MenuDesk.tsx
- web/package.json
- qr.ts
- Dooz
- PricesRoom.tsx
- Notebook.tsx
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- cleanFa
- اتاق‌ها (staff rooms, one per door)
- devDependencies
- scripts
- FooterGate.tsx
- ModerationPanel.tsx
- migrations/index.ts
- InstallApp.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- install.sh
- surveys/queries.ts
- import-music.ts
- fonts.ts
- serverErrors.ts
- counter/layout.tsx
- @payloadcms/db-postgres
- dotenv
- install-git-hooks.sh
- [...slug]/route.ts
- cdn-mode.sh
- engine-setup.sh
- engine.test.ts
- shot.mjs
- demo-voices.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 155 edges
2. `next` - 121 edges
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
- `پل آلمان: یک آدرس برای همه` --references--> `at()`  [INFERRED]
  docs/demo-server-fa.md → apps/web/src/modules/counter/rooms/games/TicketBooth.tsx
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md

## Import Cycles
- None detected.

## Communities (141 total, 24 thin omitted)

### Community 0 - "Hall.ts"
Cohesion: 0.15
Nodes (15): DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark, Guest (+7 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (50): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+42 more)

### Community 2 - "EngineRoom.tsx"
Cohesion: 0.21
Nodes (14): setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf(), Lever() (+6 more)

### Community 3 - "toFaDigits"
Cohesion: 0.12
Nodes (38): formatDayMonth(), formatDuration(), toFaDigits(), Browse(), Finding, RowFace(), START, PhotoView() (+30 more)

### Community 4 - "security.ts"
Cohesion: 0.11
Nodes (43): dynamic, MISSES, POST(), dynamic, POST(), DELETE(), dynamic, GET() (+35 more)

### Community 5 - "members/server.ts"
Cohesion: 0.10
Nodes (32): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac() (+24 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.14
Nodes (40): getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), first() (+32 more)

### Community 7 - "menu/queries.ts"
Cohesion: 0.16
Nodes (13): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), SeasonPick, DietTag, Ingredient (+5 more)

### Community 8 - "server-only"
Cohesion: 0.09
Nodes (36): asMedia(), MediaLike, ORIGIN, relativeUrl(), getWritingDesk(), idOf(), Sheet, DeskImage (+28 more)

### Community 9 - "apps_web_src_payload_types"
Cohesion: 0.20
Nodes (19): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, JournalPage() (+11 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "games.ts"
Cohesion: 0.07
Nodes (43): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+35 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 13 - "counter/page.tsx"
Cohesion: 0.13
Nodes (23): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+15 more)

### Community 14 - "keys.ts"
Cohesion: 0.08
Nodes (44): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, BadgeContext, Badges (+36 more)

### Community 15 - "site.ts"
Cohesion: 0.13
Nodes (14): AboutPage(), revalidate, metadata, revalidate, VoicesPage(), DAY_MAP, ORG_ID, SITE_ID (+6 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (34): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+26 more)

### Community 19 - "[locale]/menu/page.tsx"
Cohesion: 0.23
Nodes (12): generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL, revalidate, metadata (+4 more)

### Community 20 - "counter/actions.ts"
Cohesion: 0.16
Nodes (28): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+20 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (18): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, Daypart, daypartNow(), GREETING, HarborHero() (+10 more)

### Community 22 - "formatPrice"
Cohesion: 0.18
Nodes (18): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+10 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.13
Nodes (16): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+8 more)

### Community 25 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 26 - "faNum"
Cohesion: 0.10
Nodes (28): faNum(), reorderCategoriesAction(), reorderItemsAction(), blank(), CategoriesSheet(), CategoryEditor(), onScroll(), MenuDesk() (+20 more)

### Community 27 - "gameToken.ts"
Cohesion: 0.22
Nodes (9): token(), until(), wait(), gamesSecret(), sign(), signGuestToken(), verifyGuestToken(), guestNameSchema (+1 more)

### Community 28 - "[locale]/games/page.tsx"
Cohesion: 0.27
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 29 - "config.ts"
Cohesion: 0.25
Nodes (8): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), i18n / RTL (Persian default locale, clean URLs, logical properties)

### Community 30 - "mentions.ts"
Cohesion: 0.25
Nodes (9): lexicalToPlainText(), LexNode, itemsInText(), mentions(), Named, storiesForItems(), StoryLink, StoryText (+1 more)

### Community 31 - "pwa.ts"
Cohesion: 0.21
Nodes (11): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+3 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.10
Nodes (33): DieCard(), DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience() (+25 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.15
Nodes (14): CLAUDE.md (project instructions for Claude), docker-compose.yml (local infra), SeaweedFS S3 gateway service (:8333), S3-compatible object storage for images/audio (access-checked voice file route), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+6 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "proxy.ts"
Cohesion: 0.21
Nodes (14): sectionOfPath(), ensureEngine(), guestMode(), guestModeNow(), snapshot, config, EDGE_HEADERS, isEngineOwner() (+6 more)

### Community 36 - "engine/sections.ts"
Cohesion: 0.23
Nodes (11): COUNTER_MODES, CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode, MODE_LABEL, Section, SECTIONS (+3 more)

### Community 37 - "Hall"
Cohesion: 0.25
Nodes (3): clear(), Hall, GuestClaims

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.14
Nodes (24): Answers, Final(), Question(), Stage, SurveyRunner(), analyse(), fetchToken(), peaksFromLevels() (+16 more)

### Community 39 - "games.spec.ts"
Cohesion: 0.18
Nodes (6): codes, tag, BASE, KEEPER, ROOMS, @axe-core/playwright

### Community 40 - "useToast"
Cohesion: 0.13
Nodes (23): ExitIcon(), Leave(), LogoutKey(), NameEditor(), PenIcon(), Sheet(), Toast, useDialog() (+15 more)

### Community 41 - "llms.ts"
Cohesion: 0.13
Nodes (22): GET(), revalidate, GET(), revalidate, manifest(), robots(), MenuPage(), everything() (+14 more)

### Community 42 - "react"
Cohesion: 0.13
Nodes (20): TAG_LABEL, closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+12 more)

### Community 43 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (25): ArticlePage(), authorLd(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar(), BackIcon() (+17 more)

### Community 44 - "home/data.ts"
Cohesion: 0.06
Nodes (62): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+54 more)

### Community 45 - "PasswordForm.tsx"
Cohesion: 0.18
Nodes (14): LoginResult, PasswordResult, Eye(), JsFlag(), LockIcon(), NewLockIcon(), NightField(), PasswordInput() (+6 more)

### Community 46 - "notes.ts"
Cohesion: 0.10
Nodes (34): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+26 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.10
Nodes (28): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), day, Detail(), EraseButton() (+20 more)

### Community 48 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 49 - "payload.config.ts"
Cohesion: 0.04
Nodes (77): guardFields(), AnalyticsEvents, articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock (+69 more)

### Community 50 - "next"
Cohesion: 0.08
Nodes (52): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+44 more)

### Community 51 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (19): deviceOf(), dynamic, POST(), ANALYTICS_EVENTS, AnswerValue, analyticsBatchSchema, analyticsEventSchema, answerValueSchema (+11 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "route.tsx"
Cohesion: 0.17
Nodes (16): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+8 more)

### Community 55 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 56 - "Shelves.tsx"
Cohesion: 0.50
Nodes (7): deleteShelfAction(), saveShelfAction(), fresh(), newOption(), Shelves(), remove(), save()

### Community 57 - "track"
Cohesion: 0.29
Nodes (9): metadata, NotFound(), flush(), getSource(), optedOut(), queue, sessionId(), track() (+1 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "Surveys.ts"
Cohesion: 0.12
Nodes (25): getNotebook(), NoteSurvey, toDraft(), Bar(), fa(), MOOD_FA, SurveyResults(), common (+17 more)

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.16
Nodes (4): Args, Args, Args, @payloadcms/next

### Community 62 - "ItemCard.tsx"
Cohesion: 0.24
Nodes (15): beans(), ItemCard(), Card(), houseCardClass, seasonCardClass, SeasonDress(), SeasonFeature(), SeasonLeft() (+7 more)

### Community 63 - "passes.ts"
Cohesion: 0.17
Nodes (18): dynamic, POST(), dynamic, GET(), SECURE_COOKIES, avatarOf(), Claim, claimPass() (+10 more)

### Community 64 - "src/constants.ts"
Cohesion: 0.11
Nodes (22): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, MOOD_LABELS, MOOD_ORDER (+14 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (11): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod), کار تیمی (Team workflow guide) (+3 more)

### Community 67 - "ref_vitest"
Cohesion: 0.33
Nodes (4): fakeReq(), revalidateSite, runAfterChange(), vite-tsconfig-paths

### Community 68 - "engine/server.ts"
Cohesion: 0.23
Nodes (18): lockAction(), SwitchResult, Modes, device(), ENGINE_PATH, engineConfigured(), engineOwner(), engineSession() (+10 more)

### Community 69 - "persian.ts"
Cohesion: 0.25
Nodes (5): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (28): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+20 more)

### Community 71 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "boot.ts"
Cohesion: 0.40
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "revalidate.ts"
Cohesion: 0.24
Nodes (15): dynamic, GET(), href(), bumpLive(), g, KEY, lastChange(), LiveState (+7 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "@playwright/test"
Cohesion: 0.18
Nodes (5): pages, adminApi(), isOn(), setSeason(), @playwright/test

### Community 81 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 82 - "MyCard.tsx"
Cohesion: 0.07
Nodes (40): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+32 more)

### Community 83 - "[locale]/layout.tsx"
Cohesion: 0.15
Nodes (16): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), OG_IMAGE, ErrorWatch() (+8 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "next.config.ts"
Cohesion: 0.25
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 86 - "persian.test.ts"
Cohesion: 0.36
Nodes (7): formatSlug(), slugField(), normalizeFa(), readingMinutes(), toLatinDigits(), slugify(), computeReadingTime()

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 91 - "SiteFooter.tsx"
Cohesion: 0.23
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 93 - "SectionGate"
Cohesion: 0.18
Nodes (11): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+3 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 96 - "MenuDesk.tsx"
Cohesion: 0.08
Nodes (35): faMoney(), Desk, DeskCategory, DeskItem, DeskShelf, ING, INK_HEX, ItemPanel() (+27 more)

### Community 97 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 98 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 99 - "Dooz"
Cohesion: 0.29
Nodes (3): Dooz, DoozPlayer, winningLine()

### Community 100 - "PricesRoom.tsx"
Cohesion: 0.12
Nodes (30): PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices, roundTo() (+22 more)

### Community 101 - "Notebook.tsx"
Cohesion: 0.18
Nodes (16): deleteSurveyAction(), saveSurveyAction(), setSurveyStatusAction(), SurveyWords, toBlocks(), TYPES, DraftQuestion, QType (+8 more)

### Community 102 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 104 - "cleanFa"
Cohesion: 0.52
Nodes (6): cleanFa(), clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.14
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 107 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 108 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 109 - "FooterGate.tsx"
Cohesion: 0.60
Nodes (3): FooterGate(), FOOTER_PAGES, hasFooter()

### Community 110 - "ModerationPanel.tsx"
Cohesion: 0.40
Nodes (3): ACTIONS, VoiceDoc, @payloadcms/ui

### Community 112 - "InstallApp.tsx"
Cohesion: 0.33
Nodes (4): InstallPrompt, LABEL, busy(), ServiceWorker()

### Community 113 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 117 - "surveys/queries.ts"
Cohesion: 0.18
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 119 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 122 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 126 - "counter/layout.tsx"
Cohesion: 0.13
Nodes (19): CounterLayout(), metadata, viewport, dynamic, LoginPage(), metadata, safeNext(), dynamic (+11 more)

### Community 130 - "dotenv"
Cohesion: 0.22
Nodes (6): Item, MEALS, OFF_MENU, ctx(), main(), dotenv

### Community 132 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 137 - "engine.test.ts"
Cohesion: 0.16
Nodes (8): base32(), totpAt(), RFC-6238, OWNED, RFC-6238, qrcode, bytes, require

### Community 139 - "demo-voices.ts"
Cohesion: 0.16
Nodes (10): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+2 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 860 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Gramophone.tsx`, `EngineRoom.tsx`, `toFaDigits`, `security.ts`, `members/server.ts`, `getPayloadClient`, `server-only`, `apps_web_src_payload_types`, `TicketBooth.tsx`, `counter/page.tsx`, `keys.ts`, `site.ts`, `WritingDesk.tsx`, `[locale]/menu/page.tsx`, `counter/actions.ts`, `[locale]/page.tsx`, `formatPrice`, `SailNav.tsx`, `[locale]/games/page.tsx`, `config.ts`, `MenuExperience.tsx`, `proxy.ts`, `VoiceRecorder.tsx`, `useToast`, `llms.ts`, `react`, `journal/[slug]/page.tsx`, `home/data.ts`, `PasswordForm.tsx`, `notes.ts`, `route.tsx`, `track`, `(payload)/layout.tsx`, `ItemCard.tsx`, `passes.ts`, `engine/server.ts`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `revalidate.ts`, `MyCard.tsx`, `[locale]/layout.tsx`, `next.config.ts`, `SiteFooter.tsx`, `SectionGate`, `MenuDesk.tsx`, `web/package.json`, `Notebook.tsx`, `engine/page.tsx`, `FooterGate.tsx`, `surveys/queries.ts`, `fonts.ts`, `serverErrors.ts`, `counter/layout.tsx`?**
  _High betweenness centrality (0.215) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08408953418027829 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Gramophone.tsx`, `EngineRoom.tsx`, `toFaDigits`, `getPayloadClient`, `menu/queries.ts`, `games.ts`, `TicketBooth.tsx`, `keys.ts`, `WritingDesk.tsx`, `counter/actions.ts`, `[locale]/page.tsx`, `formatPrice`, `SailNav.tsx`, `faNum`, `config.ts`, `mentions.ts`, `MenuExperience.tsx`, `VoiceRecorder.tsx`, `useToast`, `journal/[slug]/page.tsx`, `home/data.ts`, `PasswordForm.tsx`, `notes.ts`, `Booth.tsx`, `next`, `Shelves.tsx`, `track`, `Surveys.ts`, `(payload)/layout.tsx`, `ItemCard.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Insights.tsx`, `MyCard.tsx`, `[locale]/layout.tsx`, `SiteFooter.tsx`, `MenuDesk.tsx`, `web/package.json`, `PricesRoom.tsx`, `Notebook.tsx`, `engine/page.tsx`, `ModerationPanel.tsx`, `InstallApp.tsx`, `counter/layout.tsx`?**
  _High betweenness centrality (0.138) - this node is a cross-community bridge._
- **Should `toFaDigits` be split into smaller, more focused modules?**
  _Cohesion score 0.11510204081632654 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `toFaDigits`, `security.ts`, `members/server.ts`, `menu/queries.ts`, `server-only`, `apps_web_src_payload_types`, `TicketBooth.tsx`, `counter/page.tsx`, `keys.ts`, `site.ts`, `WritingDesk.tsx`, `counter/actions.ts`, `[locale]/page.tsx`, `faNum`, `mentions.ts`, `useToast`, `llms.ts`, `journal/[slug]/page.tsx`, `home/data.ts`, `notes.ts`, `next`, `contracts/src/index.ts`, `route.tsx`, `Shelves.tsx`, `Surveys.ts`, `passes.ts`, `engine/server.ts`, `SignboardRoom.tsx`, `boot.ts`, `[locale]/layout.tsx`, `Notebook.tsx`, `engine/page.tsx`, `surveys/queries.ts`, `counter/layout.tsx`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._