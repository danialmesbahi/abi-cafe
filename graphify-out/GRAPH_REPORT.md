# Graph Report - Abi Cafe  (2026-10-25)

## Corpus Check
- 496 files · ~290,439 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 84 file(s) not represented in the graph (top: .css 71, (none) 8, .example 2)

## Summary
- 3159 nodes · 8777 edges · 162 communities (126 shown, 36 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a339eada`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- RecordFlow.tsx
- Gramophone.tsx
- keys.ts
- instagramFeed.ts
- Voices.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- toFaDigits
- Stats.tsx
- dependencies
- HallView.tsx
- MusicRoom.tsx
- apps_web_src_payload_types
- home/data.ts
- counter/page.tsx
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- views.tsx
- کار تیمی (Team workflow guide)
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- PricesRoom.tsx
- react
- useToast
- ItemSheet.tsx
- TodayBoard.tsx
- engine/page.tsx
- Hall.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- اتاق‌ها (staff rooms, one per door)
- PhoneCorner.tsx
- Shell.tsx
- [locale]/menu/page.tsx
- site.ts
- seed.ts
- revalidate.ts
- trayStore.ts
- payload
- season.ts
- tags.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- RichText.tsx
- requireStaff
- VoiceRecorder.tsx
- contracts/package.json
- compilerOptions
- Posts.ts
- security.ts
- counter-music.spec.ts
- SailNav.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- ipad.cjs
- web/package.json
- SurveyRunner.tsx
- menu/route.ts
- counter/actions.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- instagram.ts
- voices/data.ts
- route.tsx
- Dooz
- toFaDigits
- PhoneCorner.tsx
- KeyBoard.tsx
- TicketBooth.tsx
- update.sh
- passes.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- SeasonLayer.tsx
- next.config.ts
- menu/constants.ts
- InstagramShelf.tsx
- config.ts
- contracts/src/index.ts
- (payload)/layout.tsx
- setup-password.sh
- tokens/package.json
- payload.config.ts
- Hall.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- tehranDate
- pwa.ts
- devDependencies
- state.ts
- [locale]/layout.tsx
- scripts
- devDependencies
- holds
- EngineRoom.tsx
- llms.ts
- qr.ts
- track
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- FlavorMap.tsx
- migrations/index.ts
- @payloadcms/db-postgres
- SignboardRoom.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- install.sh
- dependencies
- @playwright/test
- persian.ts
- Notebook.tsx
- skins.ts
- matchScore
- ForYou.tsx
- engine/server.ts
- read.mjs
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- serverErrors.ts
- MyCard.tsx
- install-git-hooks.sh
- AGENTS.md
- Morning daily job (archive board, expire sold-out, roll up stats)
- cdn-mode.sh
- engine-setup.sh
- tokens/src/index.ts
- jalali.ts
- boot.ts
- menu/queries.ts
- Shelves.tsx
- Three-stamp login sheet (phone, code, name/face)
- sfx.ts
- ref_vitest
- .tmp-audit.mjs
- shot.mjs
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 163 edges
2. `next` - 128 edges
3. `toFaDigits()` - 108 edges
4. `react` - 98 edges
5. `actor()` - 63 edges
6. `say()` - 58 edges
7. `faNum()` - 56 edges
8. `payload` - 44 edges
9. `MenuDesk()` - 40 edges
10. `holds()` - 38 edges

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

## Communities (162 total, 36 thin omitted)

### Community 0 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (25): metadata, RecordPage(), LABEL_STEPS, Photo, RecordFlow(), shrinkPhoto(), Stage, STEPS (+17 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "keys.ts"
Cohesion: 0.17
Nodes (17): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), guardFields(), Door, rank(), Room, ROOMS, grantedKeys(), KEY_NAMES (+9 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 4 - "Voices.ts"
Cohesion: 0.10
Nodes (21): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, SLEEVE_TONES (+13 more)

### Community 5 - "members/server.ts"
Cohesion: 0.10
Nodes (32): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac() (+24 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.13
Nodes (41): generateStaticParams(), getPayloadClient, saveWindowAction(), LAYOUTS, Story, Block, getStoryBody(), getWritingDesk() (+33 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.12
Nodes (27): ArticlePage(), authorLd(), generateMetadata(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN (+19 more)

### Community 8 - "toFaDigits"
Cohesion: 0.18
Nodes (16): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+8 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.08
Nodes (48): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+40 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.08
Nodes (40): centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door(), go() (+32 more)

### Community 12 - "MusicRoom.tsx"
Cohesion: 0.09
Nodes (43): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction() (+35 more)

### Community 13 - "apps_web_src_payload_types"
Cohesion: 0.13
Nodes (25): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+17 more)

### Community 14 - "home/data.ts"
Cohesion: 0.14
Nodes (19): daysBetween(), getShelf(), idOf(), Pick, SeasonSheet, Shelf, thumb(), Window (+11 more)

### Community 15 - "counter/page.tsx"
Cohesion: 0.10
Nodes (27): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+19 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (34): deleteStoryAction(), openStoryAction(), saveStoryAction(), blockNode(), el(), FigureImage, imageOf(), Lex (+26 more)

### Community 19 - "views.tsx"
Cohesion: 0.21
Nodes (14): BadgesView(), clamp(), Drag, FlavorView(), at(), Hours(), ink(), INK_HEX (+6 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.17
Nodes (11): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod), کار تیمی (Team workflow guide) (+3 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (22): generateMetadata(), HomePage(), revalidate, getRecords(), HarborHero(), HERO_ART, HomeFlow(), Slotted (+14 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.11
Nodes (35): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+27 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.11
Nodes (33): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+25 more)

### Community 26 - "react"
Cohesion: 0.16
Nodes (15): CounterLayout(), metadata, viewport, swUrl(), BadgeContext, Badges, FrameGate(), AppFeel() (+7 more)

### Community 27 - "useToast"
Cohesion: 0.16
Nodes (16): LoginResult, PasswordResult, Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon(), NewLockIcon() (+8 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (27): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+19 more)

### Community 29 - "TodayBoard.tsx"
Cohesion: 0.11
Nodes (27): faMoney(), faNum(), Sheet(), Toast, useDialog(), MoneyInput(), setAnnouncementAction(), Board (+19 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.16
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 31 - "Hall.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.11
Nodes (29): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+21 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.18
Nodes (9): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+1 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.14
Nodes (13): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room) (+5 more)

### Community 36 - "PhoneCorner.tsx"
Cohesion: 0.11
Nodes (34): formatDayMonth(), formatDuration(), TapeCard(), Browse(), Finding, RowFace(), START, PhotoView() (+26 more)

### Community 37 - "Shell.tsx"
Cohesion: 0.19
Nodes (18): dynamic, LoginPage(), metadata, safeNext(), useBadges(), Now, nowInTehran(), SLIM_COOKIE (+10 more)

### Community 38 - "[locale]/menu/page.tsx"
Cohesion: 0.13
Nodes (19): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+11 more)

### Community 39 - "site.ts"
Cohesion: 0.15
Nodes (20): robots(), AboutPage(), revalidate, JournalPage(), metadata, revalidate, MenuPage(), metadata (+12 more)

### Community 40 - "seed.ts"
Cohesion: 0.12
Nodes (22): OFF_MENU, ctx(), main(), brand(), ctx(), dirname, Doc, ensureBucket() (+14 more)

### Community 41 - "revalidate.ts"
Cohesion: 0.12
Nodes (18): href(), formatSlug(), slugField(), JOURNAL_LISTS, revalidateSite(), warmPage(), MenuCategories, DAILY (+10 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.16
Nodes (22): Die(), DieCard(), face(), PIPS, closeIcon, useFold(), Tray(), addToTray() (+14 more)

### Community 43 - "payload"
Cohesion: 0.15
Nodes (16): AnalyticsEvents, allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField(), userOf() (+8 more)

### Community 44 - "season.ts"
Cohesion: 0.22
Nodes (22): addMonths(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), monthsRange(), toJalali(), fa(), LENGTHS (+14 more)

### Community 45 - "tags.ts"
Cohesion: 0.13
Nodes (26): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), single() (+18 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (66): CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), first(), Flags, ItemDraft, ItemDraftInput (+58 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.09
Nodes (27): ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay() (+19 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.13
Nodes (15): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+7 more)

### Community 49 - "RichText.tsx"
Cohesion: 0.18
Nodes (10): Embed(), parseEmbed(), Provider, BlockNode, converters(), FigureFields, GalleryFields, QAFields (+2 more)

### Community 50 - "requireStaff"
Cohesion: 0.08
Nodes (46): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+38 more)

### Community 51 - "VoiceRecorder.tsx"
Cohesion: 0.21
Nodes (17): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+9 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Posts.ts"
Cohesion: 0.14
Nodes (13): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit, Posts (+5 more)

### Community 55 - "security.ts"
Cohesion: 0.10
Nodes (50): deviceOf(), dynamic, POST(), POST(), dynamic, POST(), dynamic, GET() (+42 more)

### Community 57 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "ipad.cjs"
Cohesion: 0.09
Nodes (16): vite-tsconfig-paths, args, { chromium }, dir, path, repo, startLandscape, startModel (+8 more)

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 62 - "SurveyRunner.tsx"
Cohesion: 0.05
Nodes (62): SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSource(), DraftQuestion, getNotebook() (+54 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.18
Nodes (17): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+9 more)

### Community 64 - "counter/actions.ts"
Cohesion: 0.13
Nodes (32): KeysPage(), forgetRate(), ActionResult, audit(), badgesAction(), changePasswordAction(), createPersonAction(), keeper() (+24 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.18
Nodes (9): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+1 more)

### Community 67 - "instagram.ts"
Cohesion: 0.18
Nodes (16): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+8 more)

### Community 68 - "voices/data.ts"
Cohesion: 0.20
Nodes (12): BoothVoice, NO_STATS, tehranDay, VoiceStats, VoiceStatus, Findable, findVoices(), hayOf() (+4 more)

### Community 69 - "route.tsx"
Cohesion: 0.20
Nodes (16): asset(), Card, cardFor(), drawable(), GET(), Words(), everything(), globalChange() (+8 more)

### Community 71 - "toFaDigits"
Cohesion: 0.29
Nodes (13): toFaDigits(), fa(), Card(), SeasonFeature(), SeasonLeft(), SeasonPick, SeasonTile(), two() (+5 more)

### Community 72 - "PhoneCorner.tsx"
Cohesion: 0.09
Nodes (29): Cassette(), BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE (+21 more)

### Community 73 - "KeyBoard.tsx"
Cohesion: 0.22
Nodes (16): dynamic, metadata, Face(), KeyBoard(), label(), NewPersonSheet(), ordered(), PersonSheet() (+8 more)

### Community 74 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "passes.ts"
Cohesion: 0.10
Nodes (26): dynamic, MISSES, JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+18 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "menu/constants.ts"
Cohesion: 0.14
Nodes (15): ChoiceGroupVM, Bean(), Cube(), CupDiagram(), ING, TasteMeter(), DIET_TAGS, DietTag (+7 more)

### Community 83 - "InstagramShelf.tsx"
Cohesion: 0.24
Nodes (10): tehranDate(), Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play() (+2 more)

### Community 84 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.12
Nodes (16): QuestionShape, QuestionType, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, memberCodeSchema, MemberProfileInput (+8 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "payload.config.ts"
Cohesion: 0.13
Nodes (14): Item, MEALS, Authors, group, JournalCategories, Tags, closed, EngineLog (+6 more)

### Community 91 - "Hall.ts"
Cohesion: 0.10
Nodes (18): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, Invite (+10 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "tehranDate"
Cohesion: 0.12
Nodes (23): dynamic, metadata, TasksPage(), Kind, NoteIcon(), TaskIcon(), TasksRoom(), remove() (+15 more)

### Community 96 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 97 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 98 - "state.ts"
Cohesion: 0.14
Nodes (19): sectionOfPath(), ensureEngine(), guestMode(), counterModeNow(), G, guestModeNow(), keysIn(), modesNow() (+11 more)

### Community 99 - "[locale]/layout.tsx"
Cohesion: 0.10
Nodes (21): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin, generateMetadata(), SiteLayout() (+13 more)

### Community 100 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 102 - "holds"
Cohesion: 0.13
Nodes (19): SECURE_COOKIES, isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+11 more)

### Community 103 - "EngineRoom.tsx"
Cohesion: 0.12
Nodes (28): manifest(), lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT (+20 more)

### Community 104 - "llms.ts"
Cohesion: 0.19
Nodes (12): GET(), revalidate, GET(), revalidate, lexicalToPlainText(), LexNode, hoursLine(), llmsText() (+4 more)

### Community 105 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 107 - "track"
Cohesion: 0.21
Nodes (12): flush(), flushTrack(), optedOut(), queue, sessionId(), track(), KEPT, WebVitals() (+4 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 110 - "FlavorMap.tsx"
Cohesion: 0.16
Nodes (13): Compass(), FlavorMap(), FRESH, Marks(), Pen(), Props, still(), STRONG (+5 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 114 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 116 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 117 - "@playwright/test"
Cohesion: 0.08
Nodes (18): MONTH_THEMES, pages, OWNED, codes, tag, adminApi(), BASE, isOn() (+10 more)

### Community 119 - "persian.ts"
Cohesion: 0.21
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), toLatinDigits(), weekday (+2 more)

### Community 120 - "Notebook.tsx"
Cohesion: 0.19
Nodes (14): deleteSurveyAction(), saveSurveyAction(), setSurveyStatusAction(), SurveyWords, toBlocks(), TYPES, blankQ(), Builder() (+6 more)

### Community 123 - "skins.ts"
Cohesion: 0.18
Nodes (13): SkinPicker(), INKS, categorySkin(), FOLLOW_CATEGORY, FOLLOW_INK, INK_SKIN, isSkin(), itemSkin() (+5 more)

### Community 124 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 125 - "ForYou.tsx"
Cohesion: 0.22
Nodes (11): Body(), ForYou(), mark(), mark(), markNoteAction(), seenNotesAction(), dayFor(), clock (+3 more)

### Community 126 - "engine/server.ts"
Cohesion: 0.20
Nodes (18): DEFAULT_MODES, device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER() (+10 more)

### Community 127 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "MyCard.tsx"
Cohesion: 0.06
Nodes (41): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+33 more)

### Community 133 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 137 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 138 - "jalali.ts"
Cohesion: 0.38
Nodes (12): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+4 more)

### Community 139 - "boot.ts"
Cohesion: 0.40
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 140 - "menu/queries.ts"
Cohesion: 0.26
Nodes (8): Menu, Ink, Meal, MealNow, MenuCategoryVM, MenuSettingsVM, toChoicesVM(), Skin

### Community 143 - "Shelves.tsx"
Cohesion: 0.27
Nodes (10): deleteShelfAction(), saveShelfAction(), DeskItem, DeskShelf, fresh(), newOption(), ShelvesView(), pick() (+2 more)

### Community 144 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 145 - "sfx.ts"
Cohesion: 0.44
Nodes (8): audio(), beep(), clack(), click(), dialPulses(), dialTone(), lift(), tone()

### Community 146 - "ref_vitest"
Cohesion: 0.29
Nodes (4): getMenu, fakeReq(), revalidateSite, runAfterChange()

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 999 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **36 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `requireStaff` to `RecordFlow.tsx`, `serverErrors.ts`, `MyCard.tsx`, `Gramophone.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `MusicRoom.tsx`, `apps_web_src_payload_types`, `home/data.ts`, `counter/page.tsx`, `WritingDesk.tsx`, `views.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `react`, `useToast`, `ItemSheet.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `Shell.tsx`, `[locale]/menu/page.tsx`, `site.ts`, `revalidate.ts`, `trayStore.ts`, `MenuDesk.tsx`, `VoiceRecorder.tsx`, `security.ts`, `SailNav.tsx`, `web/package.json`, `SurveyRunner.tsx`, `counter/actions.ts`, `route.tsx`, `toFaDigits`, `PhoneCorner.tsx`, `KeyBoard.tsx`, `TicketBooth.tsx`, `passes.ts`, `next.config.ts`, `InstagramShelf.tsx`, `config.ts`, `(payload)/layout.tsx`, `SectionGate.tsx`, `tehranDate`, `state.ts`, `[locale]/layout.tsx`, `EngineRoom.tsx`, `track`, `FlavorMap.tsx`, `SignboardRoom.tsx`, `Notebook.tsx`, `engine/server.ts`?**
  _High betweenness centrality (0.238) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `RecordFlow.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09462365591397849 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `RecordFlow.tsx`, `Gramophone.tsx`, `MyCard.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `HallView.tsx`, `MusicRoom.tsx`, `menu/queries.ts`, `home/data.ts`, `counter/page.tsx`, `Shelves.tsx`, `WritingDesk.tsx`, `views.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `Brand.tsx`, `PricesRoom.tsx`, `useToast`, `ItemSheet.tsx`, `TodayBoard.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `Shell.tsx`, `[locale]/menu/page.tsx`, `trayStore.ts`, `MenuDesk.tsx`, `Booth.tsx`, `RichText.tsx`, `VoiceRecorder.tsx`, `SailNav.tsx`, `web/package.json`, `SurveyRunner.tsx`, `counter/actions.ts`, `toFaDigits`, `PhoneCorner.tsx`, `KeyBoard.tsx`, `TicketBooth.tsx`, `Insights.tsx`, `SeasonLayer.tsx`, `config.ts`, `(payload)/layout.tsx`, `tehranDate`, `[locale]/layout.tsx`, `EngineRoom.tsx`, `FlavorMap.tsx`, `SignboardRoom.tsx`, `Notebook.tsx`, `ForYou.tsx`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08961038961038961 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `keys.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `Stats.tsx`, `boot.ts`, `MusicRoom.tsx`, `apps_web_src_payload_types`, `home/data.ts`, `counter/page.tsx`, `Shelves.tsx`, `menu/queries.ts`, `WritingDesk.tsx`, `[locale]/page.tsx`, `PricesRoom.tsx`, `TodayBoard.tsx`, `engine/page.tsx`, `PhoneCorner.tsx`, `Shell.tsx`, `[locale]/menu/page.tsx`, `MenuDesk.tsx`, `requireStaff`, `security.ts`, `SurveyRunner.tsx`, `counter/actions.ts`, `voices/data.ts`, `route.tsx`, `KeyBoard.tsx`, `TicketBooth.tsx`, `passes.ts`, `tehranDate`, `llms.ts`, `SignboardRoom.tsx`, `Notebook.tsx`, `ForYou.tsx`, `engine/server.ts`?**
  _High betweenness centrality (0.054) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._