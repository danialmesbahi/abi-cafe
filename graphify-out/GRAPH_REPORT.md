# Graph Report - Abi Cafe  (2026-10-17)

## Corpus Check
- 486 files · ~281,060 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 80 file(s) not represented in the graph (top: .css 68, (none) 7, .example 2)

## Summary
- 3084 nodes · 8616 edges · 156 communities (123 shown, 33 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `4fb1014a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- passes.ts
- Gramophone.tsx
- instagramFeed.ts
- WaysTable.tsx
- Voices.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SiteFooter.tsx
- Stats.tsx
- dependencies
- HallView.tsx
- MusicRoom.tsx
- toFaDigits
- Browse.tsx
- llms.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- کار تیمی (Team workflow guide)
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- PricesRoom.tsx
- Shell.tsx
- useToast
- ItemSheet.tsx
- TodayBoard.tsx
- engine/page.tsx
- Dooz.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- اتاق‌ها (staff rooms, one per door)
- PhoneCorner.tsx
- surveys/data.ts
- keys.ts
- Users.ts
- seed.ts
- site.ts
- trayStore.ts
- [locale]/layout.tsx
- views.tsx
- reports/data.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- InstagramShelf.tsx
- requireStaff
- tehranDate
- contracts/package.json
- compilerOptions
- Posts.ts
- security.ts
- track
- SailNav.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- engine/server.ts
- web/package.json
- SurveyRunner.tsx
- menu/route.ts
- counter/actions.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- matchScore
- voices/data.ts
- RecordFlow.tsx
- menu/constants.ts
- payload.config.ts
- menu/queries.ts
- SignboardRoom.tsx
- faNum
- update.sh
- engine/sections.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- StaffNotes.ts
- next.config.ts
- tags.ts
- pwa.ts
- toFaDigits
- contracts/src/index.ts
- (payload)/layout.tsx
- setup-password.sh
- tokens/package.json
- access.ts
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- dotenv
- shot.mjs
- ForYou.tsx
- ref_vitest
- reports/page.tsx
- [locale]/menu/page.tsx
- devDependencies
- EngineRoom.tsx
- Dooz
- qr.ts
- devDependencies
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- Morning daily job (archive board, expire sold-out, roll up stats)
- migrations/index.ts
- @payloadcms/db-postgres
- Hall.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- install.sh
- dependencies
- @playwright/test
- VoiceRecorder.tsx
- Surveys.ts
- config.ts
- route.tsx
- SurveyResults.tsx
- CardStamp.tsx
- scripts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- serverErrors.ts
- tokens/src/index.ts
- install-git-hooks.sh
- AGENTS.md
- persian.ts
- cdn-mode.sh
- engine-setup.sh
- fonts.ts
- instagramSample.ts
- boot.ts
- InstallApp.tsx
- counter-music.spec.ts
- LiveRefresh.tsx
- Never invent café facts (prices, address, hours)
- Three-stamp login sheet (phone, code, name/face)
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 163 edges
2. `next` - 127 edges
3. `toFaDigits()` - 110 edges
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

## Communities (156 total, 33 thin omitted)

### Community 0 - "passes.ts"
Cohesion: 0.12
Nodes (23): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+15 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (47): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+39 more)

### Community 2 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (26): GET(), Init, kept, outboundFetch(), proxyAgent(), ApiMedia, currentToken(), feedFile() (+18 more)

### Community 3 - "WaysTable.tsx"
Cohesion: 0.12
Nodes (26): cleanHandle(), count(), counts(), decode(), getInstagramProfile(), meta(), parseProfile(), HomeAsk() (+18 more)

### Community 4 - "Voices.ts"
Cohesion: 0.16
Nodes (14): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, MOOD_LABELS, PUBLIC_STATUSES (+6 more)

### Community 5 - "members/server.ts"
Cohesion: 0.07
Nodes (46): DELETE(), dynamic, GET(), dynamic, MePage(), metadata, codeHashOf(), CodeResult (+38 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.12
Nodes (45): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, saveStoryAction(), Story, deleteCategoryAction(), saveItemAction() (+37 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (28): ArticlePage(), authorLd(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN (+20 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.24
Nodes (13): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+5 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.08
Nodes (42): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+34 more)

### Community 12 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (41): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction(), TONES (+33 more)

### Community 13 - "toFaDigits"
Cohesion: 0.18
Nodes (21): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, JournalPage() (+13 more)

### Community 14 - "Browse.tsx"
Cohesion: 0.15
Nodes (21): Browse(), Finding, START, PublicVoice, seen, seeVoice(), anyHeard(), CALM (+13 more)

### Community 15 - "llms.ts"
Cohesion: 0.12
Nodes (22): GET(), revalidate, GET(), revalidate, GET(), revalidate, everything(), globalChange() (+14 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.08
Nodes (47): relativeUrl(), openStoryAction(), Block, blockNode(), el(), FigureImage, imageOf(), Lex (+39 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.11
Nodes (24): announceCard(), CardFace(), ERRORS, MyCard(), Profile(), pick(), SignIn(), send() (+16 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.14
Nodes (18): HomePage(), revalidate, SeasonFeature(), useNow(), getRecords(), HarborHero(), HERO_ART, SpotlightWall() (+10 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.15
Nodes (26): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+18 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.11
Nodes (33): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+25 more)

### Community 26 - "Shell.tsx"
Cohesion: 0.09
Nodes (36): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+28 more)

### Community 27 - "useToast"
Cohesion: 0.13
Nodes (20): dynamic, LoginPage(), metadata, safeNext(), setNameAction(), Eye(), JsFlag(), NameEditor() (+12 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (26): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+18 more)

### Community 29 - "TodayBoard.tsx"
Cohesion: 0.09
Nodes (28): ExitIcon(), Leave(), LogoutKey(), Sheet(), Toast, useDialog(), DraftQuestion, blankQ() (+20 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.10
Nodes (34): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+26 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (12): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+4 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 36 - "PhoneCorner.tsx"
Cohesion: 0.09
Nodes (41): formatDayMonth(), formatDuration(), RowFace(), BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO (+33 more)

### Community 37 - "surveys/data.ts"
Cohesion: 0.19
Nodes (17): getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell(), QuestionResult (+9 more)

### Community 38 - "keys.ts"
Cohesion: 0.10
Nodes (34): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, dynamic (+26 more)

### Community 39 - "Users.ts"
Cohesion: 0.18
Nodes (12): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+4 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "site.ts"
Cohesion: 0.17
Nodes (12): robots(), AboutPage(), revalidate, metadata, revalidate, DAY_MAP, ORG_ID, SITE_ID (+4 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.14
Nodes (20): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+12 more)

### Community 43 - "[locale]/layout.tsx"
Cohesion: 0.15
Nodes (19): CounterLayout(), metadata, viewport, generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd() (+11 more)

### Community 44 - "views.tsx"
Cohesion: 0.05
Nodes (77): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+69 more)

### Community 45 - "reports/data.ts"
Cohesion: 0.14
Nodes (19): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+11 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (74): faMoney(), faNum(), CategoryDraft, CategoryDraftInput, deleteItemAction(), deleteShelfAction(), first(), Flags (+66 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.12
Nodes (20): ago(), Bars(), byDay(), day, Detail(), EraseButton(), fullDay(), hour (+12 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.11
Nodes (16): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+8 more)

### Community 49 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 50 - "requireStaff"
Cohesion: 0.09
Nodes (46): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+38 more)

### Community 51 - "tehranDate"
Cohesion: 0.10
Nodes (26): tehranDate(), Kind, NoteIcon(), TaskIcon(), TasksRoom(), remove(), send(), Board (+18 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Posts.ts"
Cohesion: 0.16
Nodes (13): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+5 more)

### Community 55 - "security.ts"
Cohesion: 0.09
Nodes (47): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+39 more)

### Community 56 - "track"
Cohesion: 0.19
Nodes (13): metadata, NotFound(), flush(), flushTrack(), optedOut(), queue, sessionId(), track() (+5 more)

### Community 57 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (16): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "engine/server.ts"
Cohesion: 0.23
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "SurveyRunner.tsx"
Cohesion: 0.11
Nodes (28): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSource() (+20 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.11
Nodes (26): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+18 more)

### Community 64 - "counter/actions.ts"
Cohesion: 0.11
Nodes (42): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+34 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 68 - "voices/data.ts"
Cohesion: 0.15
Nodes (16): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), BoothVoice, VoiceStatus, Findable (+8 more)

### Community 69 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (30): metadata, RecordPage(), TapeCard(), Cassette(), coil(), CORD_IN, DeskState, LIGHT (+22 more)

### Community 70 - "menu/constants.ts"
Cohesion: 0.15
Nodes (16): MenuCategories, Bean(), Cube(), CupDiagram(), ING, TasteMeter(), Emblem, EMBLEM_ART (+8 more)

### Community 71 - "payload.config.ts"
Cohesion: 0.07
Nodes (30): Item, MEALS, AnalyticsEvents, closed, EngineLog, EngineRoom, GamePasses, MEDIA_KEYS (+22 more)

### Community 72 - "menu/queries.ts"
Cohesion: 0.14
Nodes (14): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), FlavorMap, SeasonPick, DietTag (+6 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "faNum"
Cohesion: 0.11
Nodes (34): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+26 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "engine/sections.ts"
Cohesion: 0.18
Nodes (15): manifest(), CounterMode, GUEST_MODES, GuestMode, MODE_LABEL, Section, SECTION_BY_ID, SectionId (+7 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "StaffNotes.ts"
Cohesion: 0.21
Nodes (9): isStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes, NOTE_DETAIL_MAX (+1 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "tags.ts"
Cohesion: 0.13
Nodes (28): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile() (+20 more)

### Community 83 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 84 - "toFaDigits"
Cohesion: 0.20
Nodes (12): toFaDigits(), SeasonCard(), useNow(), Card(), SeasonLeft(), SeasonTile(), two(), useDepth() (+4 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (23): token(), until(), wait(), getMenu, sign(), signGuestToken(), verifyGuestToken(), analyticsBatchSchema (+15 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "access.ts"
Cohesion: 0.14
Nodes (18): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+10 more)

### Community 91 - "Hall"
Cohesion: 0.23
Nodes (4): clear(), Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 97 - "ForYou.tsx"
Cohesion: 0.27
Nodes (8): Body(), ForYou(), mark(), markNoteAction(), clock, date, dayKey, whenFa()

### Community 98 - "ref_vitest"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 99 - "reports/page.tsx"
Cohesion: 0.29
Nodes (8): dynamic, metadata, ReportsRoom(), rangeOf(), RANGES, ViewKey, viewOf(), VIEWS

### Community 100 - "[locale]/menu/page.tsx"
Cohesion: 0.21
Nodes (13): generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL, revalidate, generateMetadata(), metadata (+5 more)

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 103 - "EngineRoom.tsx"
Cohesion: 0.15
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

### Community 105 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 107 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 110 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 113 - "Hall.ts"
Cohesion: 0.29
Nodes (6): Guest, GuestT, HALL_CHANNEL, HallState, GAMES, @colyseus/schema

### Community 114 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 116 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 117 - "@playwright/test"
Cohesion: 0.10
Nodes (12): pages, OWNED, codes, tag, adminApi(), BASE, isOn(), KEEPER (+4 more)

### Community 119 - "VoiceRecorder.tsx"
Cohesion: 0.14
Nodes (23): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+15 more)

### Community 120 - "Surveys.ts"
Cohesion: 0.24
Nodes (7): formatSlug(), slugField(), common, options, questionBlocks, surveyResultsAccess, Surveys

### Community 123 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 124 - "route.tsx"
Cohesion: 0.11
Nodes (24): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+16 more)

### Community 125 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 126 - "CardStamp.tsx"
Cohesion: 0.39
Nodes (5): CARD_EVENT, CardHint, readCardHint(), CardStamp(), MEMBER_HINT_COOKIE

### Community 127 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 133 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, toLatinDigits(), weekday, slugify()

### Community 137 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 138 - "instagramSample.ts"
Cohesion: 0.50
Nodes (3): InstagramFeed, INSTAGRAM_SAMPLE, post()

### Community 139 - "boot.ts"
Cohesion: 0.26
Nodes (13): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, ensureEngine(), loadEngine() (+5 more)

### Community 144 - "LiveRefresh.tsx"
Cohesion: 0.50
Nodes (4): firstAnswer, heard(), LIVE_EVENT, LiveRefresh()

### Community 152 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 961 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **33 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `requireStaff` to `passes.ts`, `serverErrors.ts`, `Gramophone.tsx`, `WaysTable.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `fonts.ts`, `Stats.tsx`, `MusicRoom.tsx`, `toFaDigits`, `llms.ts`, `LiveRefresh.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `Shell.tsx`, `useToast`, `ItemSheet.tsx`, `TodayBoard.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `keys.ts`, `site.ts`, `trayStore.ts`, `[locale]/layout.tsx`, `views.tsx`, `MenuDesk.tsx`, `InstagramShelf.tsx`, `security.ts`, `track`, `SailNav.tsx`, `engine/server.ts`, `web/package.json`, `SurveyRunner.tsx`, `menu/route.ts`, `counter/actions.ts`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `faNum`, `engine/sections.ts`, `next.config.ts`, `toFaDigits`, `(payload)/layout.tsx`, `SectionGate.tsx`, `ref_vitest`, `reports/page.tsx`, `[locale]/menu/page.tsx`, `EngineRoom.tsx`, `VoiceRecorder.tsx`, `config.ts`, `route.tsx`, `CardStamp.tsx`?**
  _High betweenness centrality (0.231) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `passes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11904761904761904 - nodes in this community are weakly interconnected._
- **Why does `react` connect `trayStore.ts` to `Gramophone.tsx`, `WaysTable.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `Stats.tsx`, `HallView.tsx`, `MusicRoom.tsx`, `InstallApp.tsx`, `Browse.tsx`, `llms.ts`, `LiveRefresh.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `Shell.tsx`, `useToast`, `ItemSheet.tsx`, `TodayBoard.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `[locale]/layout.tsx`, `views.tsx`, `MenuDesk.tsx`, `Booth.tsx`, `requireStaff`, `tehranDate`, `track`, `SailNav.tsx`, `web/package.json`, `SurveyRunner.tsx`, `counter/actions.ts`, `RecordFlow.tsx`, `menu/queries.ts`, `SignboardRoom.tsx`, `faNum`, `Insights.tsx`, `toFaDigits`, `(payload)/layout.tsx`, `ForYou.tsx`, `EngineRoom.tsx`, `VoiceRecorder.tsx`, `config.ts`, `route.tsx`, `SurveyResults.tsx`, `CardStamp.tsx`?**
  _High betweenness centrality (0.161) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08888888888888889 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `passes.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `boot.ts`, `MusicRoom.tsx`, `toFaDigits`, `Browse.tsx`, `llms.ts`, `WritingDesk.tsx`, `[locale]/page.tsx`, `PricesRoom.tsx`, `Shell.tsx`, `useToast`, `engine/page.tsx`, `surveys/data.ts`, `keys.ts`, `views.tsx`, `reports/data.ts`, `MenuDesk.tsx`, `requireStaff`, `tehranDate`, `security.ts`, `engine/server.ts`, `SurveyRunner.tsx`, `counter/actions.ts`, `menu/queries.ts`, `SignboardRoom.tsx`, `faNum`, `route.tsx`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._