# Graph Report - Abi Cafe  (2026-10-25)

## Corpus Check
- 496 files · ~290,382 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 84 file(s) not represented in the graph (top: .css 71, (none) 8, .example 2)

## Summary
- 3155 nodes · 8774 edges · 155 communities (121 shown, 34 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8630306b`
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
- useToast
- counter/page.tsx
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- src/constants.ts
- کار تیمی (Team workflow guide)
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- PricesRoom.tsx
- player.ts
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
- engine.spec.ts
- seed.ts
- Surveys.ts
- trayStore.ts
- payload
- home/data.ts
- tags.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- games/actions.ts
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
- ref_path
- web/package.json
- WaysTable.tsx
- menu/route.ts
- counter/actions.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- surveys/queries.ts
- payload.ts
- ipad.cjs
- Dooz
- CardStamp.tsx
- PhoneCorner.tsx
- Hall.ts
- TicketBooth.tsx
- update.sh
- passes.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- import-music.ts
- next.config.ts
- voice.spec.ts
- today/data.ts
- config.ts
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
- devDependencies
- state.ts
- [locale]/layout.tsx
- scripts
- devDependencies
- holds
- EngineRoom.tsx
- site.ts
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
- dotenv
- Notebook.tsx
- skins.ts
- matchScore
- ForYou.tsx
- engine/server.ts
- demo-meals.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- serverErrors.ts
- MyCard.tsx
- install-git-hooks.sh
- AGENTS.md
- Morning daily job (archive board, expire sold-out, roll up stats)
- cdn-mode.sh
- engine-setup.sh
- engine/sections.ts
- react
- Three-stamp login sheet (phone, code, name/face)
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
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `Adding a staff area: key -> door -> room -> collection access` --semantically_similar_to--> `Adding future modules (store, artists, events, membership)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/architecture.md

## Import Cycles
- None detected.

## Communities (155 total, 34 thin omitted)

### Community 0 - "RecordFlow.tsx"
Cohesion: 0.11
Nodes (20): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+12 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.13
Nodes (29): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+21 more)

### Community 2 - "keys.ts"
Cohesion: 0.11
Nodes (26): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, PersonVM, Door (+18 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.07
Nodes (47): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), Album() (+39 more)

### Community 4 - "Voices.ts"
Cohesion: 0.15
Nodes (12): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+4 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (38): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+30 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (59): getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+51 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (30): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+22 more)

### Community 8 - "toFaDigits"
Cohesion: 0.10
Nodes (24): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, clockFa(), DAY_FA, hoursRows() (+16 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.05
Nodes (70): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+62 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.08
Nodes (41): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+33 more)

### Community 12 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (45): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction(), TONES (+37 more)

### Community 13 - "apps_web_src_payload_types"
Cohesion: 0.11
Nodes (36): AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+28 more)

### Community 14 - "useToast"
Cohesion: 0.16
Nodes (11): glide(), HOLDS, label(), SectionOrder(), Picker(), ShopWindow(), useToast(), SeasonMini() (+3 more)

### Community 15 - "counter/page.tsx"
Cohesion: 0.11
Nodes (21): dynamic, art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata (+13 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (33): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+25 more)

### Community 19 - "src/constants.ts"
Cohesion: 0.11
Nodes (27): getSource(), FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE (+19 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+7 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (19): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, HarborHero(), HERO_ART, HomeFlow(), Slotted (+11 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.13
Nodes (31): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+23 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.08
Nodes (37): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+29 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.11
Nodes (32): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+24 more)

### Community 26 - "player.ts"
Cohesion: 0.19
Nodes (17): AudioKind, el(), idle(), initial, listeners, nextTrack(), Playable, prevTrack() (+9 more)

### Community 27 - "useToast"
Cohesion: 0.12
Nodes (25): dynamic, MePage(), metadata, photoIdOf(), removePhotoAction(), say(), setNameAction(), setPhotoAction() (+17 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (41): toFaDigits(), HOURS, Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon() (+33 more)

### Community 29 - "TodayBoard.tsx"
Cohesion: 0.16
Nodes (19): faNum(), Sheet(), AnnounceSheet(), Entry, Group, IDEAS, initial(), Mark() (+11 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 31 - "Hall.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.09
Nodes (38): HourGlyph(), HourPicks(), DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph() (+30 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 36 - "PhoneCorner.tsx"
Cohesion: 0.09
Nodes (44): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+36 more)

### Community 37 - "Shell.tsx"
Cohesion: 0.15
Nodes (23): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+15 more)

### Community 38 - "[locale]/menu/page.tsx"
Cohesion: 0.11
Nodes (28): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+20 more)

### Community 39 - "engine.spec.ts"
Cohesion: 0.13
Nodes (8): OWNED, codes, phone(), tag, BASE, KEEPER, ROOMS, @axe-core/playwright

### Community 40 - "seed.ts"
Cohesion: 0.15
Nodes (19): OFF_MENU, brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+11 more)

### Community 41 - "Surveys.ts"
Cohesion: 0.19
Nodes (9): formatSlug(), slugField(), MenuCategories, HOUR_RE, common, options, questionBlocks, surveyResultsAccess (+1 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.15
Nodes (19): Die(), DieCard(), face(), PIPS, closeIcon, useFold(), Tray(), clearTray() (+11 more)

### Community 43 - "payload"
Cohesion: 0.15
Nodes (18): guardFields(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf(), MenuChoices (+10 more)

### Community 44 - "home/data.ts"
Cohesion: 0.08
Nodes (51): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+43 more)

### Community 45 - "tags.ts"
Cohesion: 0.13
Nodes (26): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), single() (+18 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (67): Desk, DeskCategory, DeskItem, DeskShelf, Dropdown(), Option, QUARTERS, TimePick() (+59 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.08
Nodes (40): formatDuration(), len(), ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf() (+32 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.32
Nodes (6): Demo, DEMOS, dirname, hum(), ref(), run()

### Community 49 - "games/actions.ts"
Cohesion: 0.27
Nodes (13): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, joinBase() (+5 more)

### Community 50 - "requireStaff"
Cohesion: 0.09
Nodes (39): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+31 more)

### Community 51 - "VoiceRecorder.tsx"
Cohesion: 0.22
Nodes (16): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+8 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Posts.ts"
Cohesion: 0.14
Nodes (14): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+6 more)

### Community 55 - "security.ts"
Cohesion: 0.10
Nodes (48): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+40 more)

### Community 57 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "ref_path"
Cohesion: 0.18
Nodes (7): vite-tsconfig-paths, { chromium }, dir, path, repo, test, url

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.15
Nodes (20): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+12 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.13
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "counter/actions.ts"
Cohesion: 0.13
Nodes (33): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+25 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "surveys/queries.ts"
Cohesion: 0.22
Nodes (11): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+3 more)

### Community 68 - "payload.ts"
Cohesion: 0.16
Nodes (22): ORIGIN, relativeUrl(), getStoryBody(), getWritingDesk(), idOf(), Sheet, DeskImage, getDesk() (+14 more)

### Community 69 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 71 - "CardStamp.tsx"
Cohesion: 0.39
Nodes (5): CARD_EVENT, CardHint, readCardHint(), CardStamp(), MEMBER_HINT_COOKIE

### Community 72 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 73 - "Hall.ts"
Cohesion: 0.29
Nodes (6): Guest, GuestT, HALL_CHANNEL, HallState, GAMES, @colyseus/schema

### Community 74 - "TicketBooth.tsx"
Cohesion: 0.17
Nodes (17): at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip(), QrGlyph(), Showcase() (+9 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "passes.ts"
Cohesion: 0.10
Nodes (30): dynamic, POST(), dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage() (+22 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 83 - "today/data.ts"
Cohesion: 0.21
Nodes (10): dynamic, metadata, TodayRoom(), tehranDayLine(), Board, BoardCategory, BoardItem, BoardShelf (+2 more)

### Community 84 - "config.ts"
Cohesion: 0.22
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (24): token(), until(), wait(), ANALYTICS_EVENTS, QuestionShape, sign(), signGuestToken(), verifyGuestToken() (+16 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "payload.config.ts"
Cohesion: 0.11
Nodes (18): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+10 more)

### Community 91 - "Hall"
Cohesion: 0.23
Nodes (4): clear(), Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "tehranDate"
Cohesion: 0.11
Nodes (26): dynamic, metadata, TasksPage(), tehranDate(), Kind, NoteIcon(), TaskIcon(), TasksRoom() (+18 more)

### Community 96 - "pwa.ts"
Cohesion: 0.31
Nodes (9): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+1 more)

### Community 97 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 98 - "state.ts"
Cohesion: 0.24
Nodes (12): sectionOfPath(), guestModeNow(), snapshot, config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders() (+4 more)

### Community 99 - "[locale]/layout.tsx"
Cohesion: 0.09
Nodes (32): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+24 more)

### Community 100 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 102 - "holds"
Cohesion: 0.08
Nodes (30): SECURE_COOKIES, isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers() (+22 more)

### Community 103 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

### Community 104 - "site.ts"
Cohesion: 0.13
Nodes (21): GET(), revalidate, GET(), revalidate, robots(), everything(), globalChange(), lastChange() (+13 more)

### Community 105 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 107 - "track"
Cohesion: 0.18
Nodes (15): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), optedOut(), queue (+7 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 110 - "FlavorMap.tsx"
Cohesion: 0.12
Nodes (18): Ask(), FlavorMap(), FRESH, Marks(), Pen(), Props, still(), STRONG (+10 more)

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
Cohesion: 0.18
Nodes (5): pages, adminApi(), isOn(), settled(), @playwright/test

### Community 119 - "dotenv"
Cohesion: 0.40
Nodes (3): ctx(), main(), dotenv

### Community 120 - "Notebook.tsx"
Cohesion: 0.29
Nodes (8): blankQ(), Builder(), dayOf(), Notebook(), setStatus(), pct(), STATUS, TYPES

### Community 123 - "skins.ts"
Cohesion: 0.12
Nodes (22): SkinPicker(), ChoiceGroupVM, DietTag, Ingredient, isSoldOut(), MenuItemVM, toChoicesVM(), toItemVM() (+14 more)

### Community 124 - "matchScore"
Cohesion: 0.17
Nodes (16): normalizeFa(), searchKey(), toLatinDigits(), slugify(), FA, faWord(), haystack, latinWord() (+8 more)

### Community 125 - "ForYou.tsx"
Cohesion: 0.53
Nodes (4): Body(), ForYou(), mark(), markNoteAction()

### Community 126 - "engine/server.ts"
Cohesion: 0.16
Nodes (25): logoutAction(), cookieName(), currentSessionId(), getStaff, device(), engineConfigured(), engineOwner(), engineSession() (+17 more)

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "MyCard.tsx"
Cohesion: 0.10
Nodes (26): dynamic, MePage(), metadata, announceCard(), CardFace(), ERRORS, MyCard(), Profile() (+18 more)

### Community 133 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 139 - "engine/sections.ts"
Cohesion: 0.16
Nodes (21): manifest(), bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), CounterMode, DEFAULT_MODES (+13 more)

### Community 143 - "react"
Cohesion: 0.13
Nodes (14): ExitIcon(), Leave(), LogoutKey(), faMoney(), Toast, useDialog(), fresh(), newOption() (+6 more)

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 996 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **34 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `requireStaff` to `RecordFlow.tsx`, `serverErrors.ts`, `keys.ts`, `MyCard.tsx`, `Gramophone.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `instagramFeed.ts`, `Stats.tsx`, `toFaDigits`, `engine/sections.ts`, `MusicRoom.tsx`, `apps_web_src_payload_types`, `useToast`, `counter/page.tsx`, `react`, `WritingDesk.tsx`, `src/constants.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `useToast`, `ItemSheet.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `Shell.tsx`, `[locale]/menu/page.tsx`, `trayStore.ts`, `MenuDesk.tsx`, `games/actions.ts`, `VoiceRecorder.tsx`, `security.ts`, `SailNav.tsx`, `web/package.json`, `WaysTable.tsx`, `menu/route.ts`, `counter/actions.ts`, `surveys/queries.ts`, `CardStamp.tsx`, `PhoneCorner.tsx`, `TicketBooth.tsx`, `passes.ts`, `next.config.ts`, `today/data.ts`, `config.ts`, `(payload)/layout.tsx`, `SectionGate.tsx`, `tehranDate`, `state.ts`, `[locale]/layout.tsx`, `EngineRoom.tsx`, `site.ts`, `track`, `FlavorMap.tsx`, `SignboardRoom.tsx`, `Notebook.tsx`, `engine/server.ts`?**
  _High betweenness centrality (0.231) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `RecordFlow.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10591133004926108 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `RecordFlow.tsx`, `Gramophone.tsx`, `keys.ts`, `MyCard.tsx`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `HallView.tsx`, `MusicRoom.tsx`, `useToast`, `WritingDesk.tsx`, `src/constants.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `player.ts`, `useToast`, `ItemSheet.tsx`, `TodayBoard.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `Shell.tsx`, `[locale]/menu/page.tsx`, `trayStore.ts`, `MenuDesk.tsx`, `Booth.tsx`, `VoiceRecorder.tsx`, `SailNav.tsx`, `web/package.json`, `WaysTable.tsx`, `counter/actions.ts`, `payload.ts`, `CardStamp.tsx`, `PhoneCorner.tsx`, `TicketBooth.tsx`, `Insights.tsx`, `(payload)/layout.tsx`, `tehranDate`, `[locale]/layout.tsx`, `EngineRoom.tsx`, `track`, `FlavorMap.tsx`, `SignboardRoom.tsx`, `Notebook.tsx`, `ForYou.tsx`?**
  _High betweenness centrality (0.130) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1265597147950089 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `keys.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `Stats.tsx`, `MusicRoom.tsx`, `apps_web_src_payload_types`, `counter/page.tsx`, `WritingDesk.tsx`, `[locale]/page.tsx`, `PricesRoom.tsx`, `useToast`, `engine/page.tsx`, `Shell.tsx`, `[locale]/menu/page.tsx`, `home/data.ts`, `games/actions.ts`, `requireStaff`, `security.ts`, `counter/actions.ts`, `surveys/queries.ts`, `payload.ts`, `passes.ts`, `today/data.ts`, `tehranDate`, `[locale]/layout.tsx`, `site.ts`, `SignboardRoom.tsx`, `skins.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._