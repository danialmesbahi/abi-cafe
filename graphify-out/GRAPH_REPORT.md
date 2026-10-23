# Graph Report - Abi Cafe  (2026-10-23)

## Corpus Check
- 496 files · ~288,382 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 83 file(s) not represented in the graph (top: .css 70, (none) 8, .example 2)

## Summary
- 3141 nodes · 8741 edges · 155 communities (122 shown, 33 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f64a3f47`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- RecordFlow.tsx
- Gramophone.tsx
- instagramFeed.ts
- WaysTable.tsx
- Voices.ts
- members/server.ts
- actor
- journal/[slug]/page.tsx
- toFaDigits
- Stats.tsx
- dependencies
- HallView.tsx
- MusicRoom.tsx
- [locale]/menu/page.tsx
- games.ts
- llms.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- site.ts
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
- Hall.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- اتاق‌ها (staff rooms, one per door)
- PhoneCorner.tsx
- counter/page.tsx
- route.tsx
- toFaDigits
- seed.ts
- Surveys.ts
- trayStore.ts
- ShopWindow.tsx
- season.ts
- tags.ts
- MenuDesk.tsx
- Booth
- demo-voices.ts
- menu/queries.ts
- requireStaff
- views.tsx
- contracts/package.json
- compilerOptions
- Posts.ts
- security.ts
- counter-music.spec.ts
- track
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- tehranDate
- web/package.json
- surveys/queries.ts
- menu/route.ts
- counter/actions.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- members.ts
- session.ts
- RecordFlow.tsx
- Booth.tsx
- payload
- PhoneCorner.tsx
- instagram.ts
- TicketBooth.tsx
- update.sh
- passes.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- keys.ts
- next.config.ts
- ipad.cjs
- InstagramShelf.tsx
- Notebook.tsx
- contracts/src/index.ts
- (payload)/layout.tsx
- setup-password.sh
- tokens/package.json
- payload.config.ts
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- tehranDate
- pwa.ts
- engine/sections.ts
- state.ts
- gameToken.ts
- matchScore
- devDependencies
- access.ts
- EngineRoom.tsx
- games.ts
- qr.ts
- Users.ts
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- HourPicks.tsx
- migrations/index.ts
- @payloadcms/db-postgres
- SignboardRoom.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- install.sh
- dependencies
- @playwright/test
- persian.ts
- ref_vitest
- skins.ts
- token/route.ts
- voice.spec.ts
- engine/server.ts
- [locale]/layout.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- serverErrors.ts
- MyCard.tsx
- install-git-hooks.sh
- AGENTS.md
- Morning daily job (archive board, expire sold-out, roll up stats)
- cdn-mode.sh
- engine-setup.sh
- boot.ts
- Three-stamp login sheet (phone, code, name/face)
- Never invent café facts (prices, address, hours)
- shot.mjs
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

## Communities (155 total, 33 thin omitted)

### Community 0 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (42): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+34 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 3 - "WaysTable.tsx"
Cohesion: 0.12
Nodes (26): FirstAsk(), HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS (+18 more)

### Community 4 - "Voices.ts"
Cohesion: 0.19
Nodes (12): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, MOOD_LABELS, MOOD_ORDER (+4 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (33): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac() (+25 more)

### Community 6 - "actor"
Cohesion: 0.13
Nodes (45): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, getStoryBody() (+37 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (28): ArticlePage(), authorLd(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN (+20 more)

### Community 8 - "toFaDigits"
Cohesion: 0.17
Nodes (16): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+8 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.06
Nodes (67): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+59 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.11
Nodes (29): Invite, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+21 more)

### Community 12 - "MusicRoom.tsx"
Cohesion: 0.10
Nodes (36): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+28 more)

### Community 13 - "[locale]/menu/page.tsx"
Cohesion: 0.12
Nodes (26): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+18 more)

### Community 14 - "games.ts"
Cohesion: 0.22
Nodes (10): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+2 more)

### Community 15 - "llms.ts"
Cohesion: 0.15
Nodes (17): GET(), revalidate, GET(), revalidate, everything(), globalChange(), lastChange(), newest() (+9 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (29): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+21 more)

### Community 19 - "site.ts"
Cohesion: 0.16
Nodes (19): robots(), AboutPage(), revalidate, JournalPage(), metadata, revalidate, MenuPage(), metadata (+11 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.14
Nodes (18): HomePage(), revalidate, SeasonPick, EMBLEM_ART, getRecords(), HarborHero(), HERO_ART, SpotlightWall() (+10 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.15
Nodes (28): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+20 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.08
Nodes (37): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+29 more)

### Community 24 - "games/package.json"
Cohesion: 0.07
Nodes (28): description, devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest, @colyseus/sdk (+20 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (34): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing() (+26 more)

### Community 26 - "Shell.tsx"
Cohesion: 0.09
Nodes (20): CounterLayout(), metadata, viewport, dynamic, displayFa, displayLatin, fontVariables, serifFa (+12 more)

### Community 27 - "useToast"
Cohesion: 0.11
Nodes (28): dynamic, MePage(), metadata, Eye(), JsFlag(), ExitIcon(), Leave(), LogoutKey() (+20 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.12
Nodes (25): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+17 more)

### Community 29 - "TodayBoard.tsx"
Cohesion: 0.14
Nodes (22): faNum(), Sheet(), CategoryEditor(), Board, BoardItem, AnnounceSheet(), Entry, Group (+14 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.15
Nodes (17): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+9 more)

### Community 31 - "Hall.ts"
Cohesion: 0.15
Nodes (12): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+4 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.13
Nodes (30): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+22 more)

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
Nodes (45): formatDayMonth(), formatDuration(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice (+37 more)

### Community 37 - "counter/page.tsx"
Cohesion: 0.10
Nodes (33): dynamic, LoginPage(), metadata, safeNext(), art(), dayLine(), dynamic, HELLO (+25 more)

### Community 38 - "route.tsx"
Cohesion: 0.11
Nodes (25): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+17 more)

### Community 39 - "toFaDigits"
Cohesion: 0.27
Nodes (13): toFaDigits(), SeasonCard(), useNow(), Card(), SeasonFeature(), SeasonLeft(), SeasonTile(), two() (+5 more)

### Community 40 - "seed.ts"
Cohesion: 0.13
Nodes (21): OFF_MENU, ctx(), main(), brand(), ctx(), dirname, Doc, ensureBucket() (+13 more)

### Community 41 - "Surveys.ts"
Cohesion: 0.15
Nodes (12): formatSlug(), slugField(), MenuCategories, EMBLEMS, HOUR_RE, MEALS, FOLLOW_INK, common (+4 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (19): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+11 more)

### Community 43 - "ShopWindow.tsx"
Cohesion: 0.14
Nodes (16): Pick, Shelf, Window, glide(), HOLDS, label(), SectionOrder(), HomeFlow() (+8 more)

### Community 44 - "season.ts"
Cohesion: 0.09
Nodes (49): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+41 more)

### Community 45 - "tags.ts"
Cohesion: 0.13
Nodes (26): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), single() (+18 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (62): faMoney(), CategoryDraft, CategoryDraftInput, deleteItemAction(), deleteShelfAction(), Flags, ItemDraft, ItemDraftInput (+54 more)

### Community 47 - "Booth"
Cohesion: 0.13
Nodes (18): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay(), useAudio(), BoothVoice (+10 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.12
Nodes (14): Item, MEALS, Demo, DEMOS, dirname, hum(), ref(), run() (+6 more)

### Community 49 - "menu/queries.ts"
Cohesion: 0.10
Nodes (22): ChoiceGroupVM, Bean(), Cube(), CupDiagram(), ING, TasteMeter(), clamp(), Filter (+14 more)

### Community 50 - "requireStaff"
Cohesion: 0.08
Nodes (41): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, MenuRoom() (+33 more)

### Community 51 - "views.tsx"
Cohesion: 0.11
Nodes (23): Desk, DeskCategory, Dropdown(), HOURS, Option, QUARTERS, TimePick(), usePhone() (+15 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Posts.ts"
Cohesion: 0.17
Nodes (12): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+4 more)

### Community 55 - "security.ts"
Cohesion: 0.15
Nodes (36): dynamic, MISSES, POST(), dynamic, POST(), DELETE(), dynamic, GET() (+28 more)

### Community 57 - "track"
Cohesion: 0.17
Nodes (12): useSitePath(), AnalyticsTracker(), setSource(), HeaderShell(), NAV, NavKey, Move, MOVES (+4 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (16): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "tehranDate"
Cohesion: 0.15
Nodes (17): dynamic, metadata, TodayRoom(), tehranDate(), tehranDayLine(), TAG_FACE, BoardCategory, BoardShelf (+9 more)

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 62 - "surveys/queries.ts"
Cohesion: 0.18
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.13
Nodes (24): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+16 more)

### Community 64 - "counter/actions.ts"
Cohesion: 0.10
Nodes (47): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction() (+39 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "members.ts"
Cohesion: 0.14
Nodes (18): dynamic, MISSES, SignIn(), send(), verify(), phone(), memberProfileSchema, memberVerifySchema (+10 more)

### Community 68 - "session.ts"
Cohesion: 0.21
Nodes (15): dynamic, JournalRoom(), metadata, relativeUrl(), getWritingDesk(), idOf(), Sheet, DeskImage (+7 more)

### Community 69 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (21): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+13 more)

### Community 70 - "Booth.tsx"
Cohesion: 0.14
Nodes (19): ago(), Bars(), day, Detail(), EraseButton(), fullDay(), hour, inkOf() (+11 more)

### Community 71 - "payload"
Cohesion: 0.16
Nodes (11): guardFields(), PRESETS, MenuChoices, DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges() (+3 more)

### Community 72 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 73 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 74 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (33): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+25 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "passes.ts"
Cohesion: 0.17
Nodes (18): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+10 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "keys.ts"
Cohesion: 0.13
Nodes (22): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, Door, doorsFor(), fa(), waitingVoices() (+14 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "ipad.cjs"
Cohesion: 0.09
Nodes (16): vite-tsconfig-paths, args, { chromium }, dir, path, repo, startLandscape, startModel (+8 more)

### Community 83 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 84 - "Notebook.tsx"
Cohesion: 0.17
Nodes (17): deleteSurveyAction(), saveSurveyAction(), setSurveyStatusAction(), SurveyWords, toBlocks(), TYPES, DraftQuestion, QType (+9 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.13
Nodes (15): deviceOf(), dynamic, POST(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, memberCodeSchema (+7 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "payload.config.ts"
Cohesion: 0.09
Nodes (23): Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom, GamePasses (+15 more)

### Community 91 - "Hall"
Cohesion: 0.19
Nodes (7): clear(), Guest, GuestT, Hall, HallState, isReadyGame(), @colyseus/schema

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "tehranDate"
Cohesion: 0.12
Nodes (26): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+18 more)

### Community 96 - "pwa.ts"
Cohesion: 0.28
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 97 - "engine/sections.ts"
Cohesion: 0.19
Nodes (14): manifest(), CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode, MODE_LABEL, Section, SectionId (+6 more)

### Community 98 - "state.ts"
Cohesion: 0.21
Nodes (14): sectionOfPath(), ensureEngine(), guestMode(), guestModeNow(), snapshot, config, EDGE_HEADERS, isEngineOwner() (+6 more)

### Community 99 - "gameToken.ts"
Cohesion: 0.21
Nodes (9): token(), until(), wait(), GuestClaims, sign(), signGuestToken(), verifyGuestToken(), guestNameSchema (+1 more)

### Community 100 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 102 - "access.ts"
Cohesion: 0.12
Nodes (21): AnalyticsEvents, pausedKeys(), allow(), allowField(), holdsWorking(), isStaff(), MEDIA_KEYS, nobody() (+13 more)

### Community 103 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (21): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+13 more)

### Community 104 - "games.ts"
Cohesion: 0.19
Nodes (12): claim(), Door(), go(), ERRORS, GuestPass, AVATARS, AvatarSlug, GAMES (+4 more)

### Community 105 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 107 - "Users.ts"
Cohesion: 0.16
Nodes (13): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+5 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 110 - "HourPicks.tsx"
Cohesion: 0.19
Nodes (8): HourGlyph(), HourPicks(), Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote(), react-dom

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (9): Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA, Shift (+1 more)

### Community 114 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 116 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 117 - "@playwright/test"
Cohesion: 0.10
Nodes (12): pages, OWNED, codes, tag, adminApi(), BASE, isOn(), KEEPER (+4 more)

### Community 119 - "persian.ts"
Cohesion: 0.22
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, weekday, slugify(), Picker()

### Community 120 - "ref_vitest"
Cohesion: 0.29
Nodes (4): getMenu, fakeReq(), revalidateSite, runAfterChange()

### Community 123 - "skins.ts"
Cohesion: 0.18
Nodes (14): SkinPicker(), INKS, categorySkin(), FOLLOW_CATEGORY, INK_SKIN, isSkin(), itemSkin(), Skin (+6 more)

### Community 124 - "token/route.ts"
Cohesion: 0.33
Nodes (6): dynamic, GET(), PURPOSES, b64(), issueFormToken(), sign()

### Community 125 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 126 - "engine/server.ts"
Cohesion: 0.20
Nodes (15): currentSessionId(), device(), engineConfigured(), log(), OWNER(), same(), SESSION_MINUTES, sessionKey() (+7 more)

### Community 127 - "[locale]/layout.tsx"
Cohesion: 0.09
Nodes (28): generateMetadata(), SiteLayout(), viewport, defaultLocale, isLocale(), Locale, localeMeta, locales (+20 more)

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "MyCard.tsx"
Cohesion: 0.09
Nodes (25): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+17 more)

### Community 133 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 139 - "boot.ts"
Cohesion: 0.40
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 144 - "Three-stamp login sheet (phone, code, name/face)"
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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 989 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **33 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Shell.tsx` to `RecordFlow.tsx`, `serverErrors.ts`, `MyCard.tsx`, `Gramophone.tsx`, `WaysTable.tsx`, `members/server.ts`, `actor`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `MusicRoom.tsx`, `[locale]/menu/page.tsx`, `games.ts`, `llms.ts`, `WritingDesk.tsx`, `site.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `useToast`, `ItemSheet.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `counter/page.tsx`, `route.tsx`, `toFaDigits`, `trayStore.ts`, `ShopWindow.tsx`, `MenuDesk.tsx`, `requireStaff`, `views.tsx`, `security.ts`, `track`, `tehranDate`, `web/package.json`, `surveys/queries.ts`, `menu/route.ts`, `counter/actions.ts`, `session.ts`, `RecordFlow.tsx`, `PhoneCorner.tsx`, `TicketBooth.tsx`, `passes.ts`, `keys.ts`, `next.config.ts`, `InstagramShelf.tsx`, `Notebook.tsx`, `(payload)/layout.tsx`, `SectionGate.tsx`, `tehranDate`, `engine/sections.ts`, `state.ts`, `EngineRoom.tsx`, `HourPicks.tsx`, `engine/server.ts`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.239) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `RecordFlow.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08245981830887492 - nodes in this community are weakly interconnected._
- **Why does `react` connect `useToast` to `RecordFlow.tsx`, `Gramophone.tsx`, `MyCard.tsx`, `WaysTable.tsx`, `actor`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `HallView.tsx`, `MusicRoom.tsx`, `WritingDesk.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `Shell.tsx`, `ItemSheet.tsx`, `TodayBoard.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `counter/page.tsx`, `route.tsx`, `toFaDigits`, `trayStore.ts`, `ShopWindow.tsx`, `season.ts`, `MenuDesk.tsx`, `menu/queries.ts`, `views.tsx`, `track`, `web/package.json`, `counter/actions.ts`, `session.ts`, `RecordFlow.tsx`, `Booth.tsx`, `PhoneCorner.tsx`, `TicketBooth.tsx`, `Insights.tsx`, `Notebook.tsx`, `(payload)/layout.tsx`, `tehranDate`, `EngineRoom.tsx`, `games.ts`, `HourPicks.tsx`, `SignboardRoom.tsx`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.133) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08065458796025717 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `actor` to `Gramophone.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `Stats.tsx`, `boot.ts`, `MusicRoom.tsx`, `[locale]/menu/page.tsx`, `llms.ts`, `[locale]/page.tsx`, `PricesRoom.tsx`, `useToast`, `engine/page.tsx`, `PhoneCorner.tsx`, `route.tsx`, `season.ts`, `MenuDesk.tsx`, `menu/queries.ts`, `requireStaff`, `security.ts`, `tehranDate`, `surveys/queries.ts`, `counter/actions.ts`, `session.ts`, `TicketBooth.tsx`, `passes.ts`, `keys.ts`, `Notebook.tsx`, `contracts/src/index.ts`, `tehranDate`, `SignboardRoom.tsx`, `engine/server.ts`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._