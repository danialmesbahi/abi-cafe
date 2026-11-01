# Graph Report - Abi Cafe  (2026-11-01)

## Corpus Check
- 538 files · ~323,474 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 90 file(s) not represented in the graph (top: .css 77, (none) 8, .example 2)

## Summary
- 3431 nodes · 9661 edges · 170 communities (135 shown, 35 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 109 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `faff583a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [locale]/menu/page.tsx
- Gramophone.tsx
- Booth.tsx
- instagramFeed.ts
- MusicRoom.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SiteFooter.tsx
- tags.ts
- dependencies
- games.ts
- server-only
- Posts.ts
- TableRoom.tsx
- counter/actions.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- tehranDate
- [locale]/page.tsx
- matchScore
- codes.ts
- games/package.json
- PricesRoom.tsx
- [slug]/page/[n]/page.tsx
- [locale]/layout.tsx
- ItemSheet.tsx
- scripts
- formatPrice
- Hall.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- PhoneCorner.tsx
- Stats.tsx
- instagramFeed.ts
- SurveyRunner.tsx
- tehran.ts
- journal/data.ts
- HourPicks.tsx
- trayStore.ts
- apps_web_src_modules_counter_components_counter_module
- GamesApp.tsx
- VoiceRecorder.tsx
- MenuDesk.tsx
- faNum
- tehranDate
- DieCard.tsx
- next
- Dooz
- contracts/package.json
- compilerOptions
- EngineRoom.tsx
- security.ts
- menu/queries.ts
- route.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- 20261031_015100_v26_cup_layers.ts
- site.ts
- web/package.json
- WaysTable.tsx
- menu/route.ts
- Shell.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Surveys.ts
- ShopWindow.tsx
- Voices.ts
- access.ts
- passes.ts
- Tapes.tsx
- counter/layout.tsx
- tasks/actions.ts
- qr.ts
- update.sh
- faNum
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- payload.config.ts
- Tapes.tsx
- next.config.ts
- devDependencies
- اتاق‌ها (staff rooms, one per door)
- jalali.ts
- contracts/src/index.ts
- (payload)/layout.tsx
- toFaDigits
- setup-password.sh
- tokens/package.json
- persian.ts
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- doors.ts
- realMenu.data.ts
- migrations/index.ts
- state.ts
- ref_path
- scripts
- [locale]/layout.tsx
- serverErrors.ts
- RecordFlow.tsx
- AGENTS.md
- track
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- watch.ts
- jalali.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- SignboardRoom.tsx
- install.sh
- @playwright/test
- counter/me/page.tsx
- کار تیمی (Team workflow guide)
- server-only
- CafeTables.ts
- SurveyResults.tsx
- Booth
- ipad.cjs
- sfx.ts
- holds
- SailNav.tsx
- install-git-hooks.sh
- inkCenter.ts
- home/data.ts
- cdn-mode.sh
- engine-setup.sh
- Morning daily job (archive board, expire sold-out, roll up stats)
- tokens/src/index.ts
- season.spec.ts
- voices/data.ts
- @payloadcms/db-postgres
- members/collections.ts
- import-music.ts
- fonts.ts
- engine/sections.ts
- persianText.ts
- demo-voices.ts
- SeasonLayer.tsx
- engine/collections.ts
- loadEngine
- shot.mjs
- SheetSwipe.tsx
- dependencies
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 175 edges
2. `next` - 133 edges
3. `toFaDigits()` - 117 edges
4. `react` - 108 edges
5. `faNum()` - 74 edges
6. `actor()` - 69 edges
7. `say()` - 64 edges
8. `payload` - 46 edges
9. `MenuDesk()` - 43 edges
10. `logRoom()` - 42 edges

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

## Communities (170 total, 35 thin omitted)

### Community 0 - "[locale]/menu/page.tsx"
Cohesion: 0.10
Nodes (36): GET(), revalidate, GET(), revalidate, MenuPage(), generateMetadata(), generateStaticParams(), MenuItemPage() (+28 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.13
Nodes (28): Back(), Bars(), Details, EraseButton(), Tab, TABS, Last, TapeCard() (+20 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.12
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.09
Nodes (35): Cover(), Deck(), Dots(), Incoming, inView(), measure(), moveTo(), MusicRoom() (+27 more)

### Community 5 - "members/server.ts"
Cohesion: 0.07
Nodes (46): DELETE(), dynamic, GET(), dynamic, MePage(), metadata, codeHashOf(), CodeResult (+38 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.09
Nodes (66): generateStaticParams(), getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story (+58 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (36): ArticlePage(), authorLd(), generateMetadata(), revalidate, cafeJsonLd(), asMedia(), mediaAbsoluteUrl(), MediaLike (+28 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.24
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 9 - "tags.ts"
Cohesion: 0.13
Nodes (27): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readTags() (+19 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.09
Nodes (36): GuestT, HALL_CHANNEL, HallNotice, HallState, Invite, centre(), DoozState, DoozTable() (+28 more)

### Community 12 - "server-only"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 13 - "Posts.ts"
Cohesion: 0.15
Nodes (12): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit, Posts (+4 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.12
Nodes (28): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), Table, TablesBoard (+20 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.12
Nodes (36): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+28 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (19): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+11 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (29): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+21 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.11
Nodes (25): announceCard(), CardFace(), ERRORS, MyCard(), Profile(), pick(), SignIn(), send() (+17 more)

### Community 20 - "tehranDate"
Cohesion: 0.10
Nodes (31): Body(), ForYou(), mark(), mark(), markNoteAction(), NoteInput, seenNotesAction(), Kind (+23 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (21): generateMetadata(), HomePage(), revalidate, SeasonFeature(), HarborHero(), HERO_ART, HomeFlow(), SpotlightWall() (+13 more)

### Community 22 - "matchScore"
Cohesion: 0.12
Nodes (23): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), VoiceStatus (+15 more)

### Community 23 - "codes.ts"
Cohesion: 0.28
Nodes (10): deviceOf(), dynamic, POST(), cachedStates(), forgetTableCodes(), keepStates(), attribute(), tableStates() (+2 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (36): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+28 more)

### Community 26 - "[slug]/page/[n]/page.tsx"
Cohesion: 0.12
Nodes (31): generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf() (+23 more)

### Community 27 - "[locale]/layout.tsx"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (28): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+20 more)

### Community 29 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 30 - "formatPrice"
Cohesion: 0.12
Nodes (33): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+25 more)

### Community 31 - "Hall.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.07
Nodes (49): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+41 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 36 - "Stats.tsx"
Cohesion: 0.08
Nodes (52): dynamic, metadata, ReportsRoom(), DEVICES, Drizzle, getStats(), HOSTS, ItemRow (+44 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.06
Nodes (48): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), cleanHandle() (+40 more)

### Community 38 - "SurveyRunner.tsx"
Cohesion: 0.09
Nodes (34): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSource(), Answers, Final(), Stage (+26 more)

### Community 39 - "tehran.ts"
Cohesion: 0.13
Nodes (11): clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs, subscribe() (+3 more)

### Community 40 - "journal/data.ts"
Cohesion: 0.18
Nodes (14): dynamic, JournalRoom(), metadata, dynamic, metadata, MusicPage(), getWritingDesk(), idOf() (+6 more)

### Community 41 - "HourPicks.tsx"
Cohesion: 0.19
Nodes (7): HourGlyph(), HourPicks(), Daypart, LAYERS, TABLE_CUP, ChalkNote(), react-dom

### Community 42 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "apps_web_src_modules_counter_components_counter_module"
Cohesion: 0.16
Nodes (16): dynamic, LoginPage(), metadata, safeNext(), Eye(), JsFlag(), LockIcon(), NewLockIcon() (+8 more)

### Community 44 - "GamesApp.tsx"
Cohesion: 0.13
Nodes (20): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+12 more)

### Community 45 - "VoiceRecorder.tsx"
Cohesion: 0.22
Nodes (16): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+8 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (77): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), faNum(), Desk, DeskCategory, DeskItem (+69 more)

### Community 47 - "faNum"
Cohesion: 0.11
Nodes (29): photoIdOf(), removePhotoAction(), setPhotoAction(), PhotoPicker(), square(), Sheet(), Toast, useToast() (+21 more)

### Community 48 - "tehranDate"
Cohesion: 0.13
Nodes (18): dynamic, metadata, TodayRoom(), tehranDate(), tehranDayLine(), Board, BoardCategory, BoardItem (+10 more)

### Community 49 - "DieCard.tsx"
Cohesion: 0.26
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 50 - "next"
Cohesion: 0.08
Nodes (43): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+35 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "EngineRoom.tsx"
Cohesion: 0.13
Nodes (22): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+14 more)

### Community 55 - "security.ts"
Cohesion: 0.10
Nodes (50): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), dynamic (+42 more)

### Community 56 - "menu/queries.ts"
Cohesion: 0.08
Nodes (33): SkinPicker(), ChoiceGroupVM, Bean(), Cube(), ING, TasteMeter(), SeasonPick, Menu (+25 more)

### Community 57 - "route.tsx"
Cohesion: 0.10
Nodes (25): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+17 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "site.ts"
Cohesion: 0.19
Nodes (12): robots(), metadata, revalidate, pending, pingIndexNow(), send(), CITY_NAMES, DAY_MAP (+4 more)

### Community 61 - "web/package.json"
Cohesion: 0.08
Nodes (23): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+15 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.15
Nodes (20): FirstAsk(), HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS (+12 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.12
Nodes (23): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+15 more)

### Community 64 - "Shell.tsx"
Cohesion: 0.11
Nodes (30): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+22 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Surveys.ts"
Cohesion: 0.18
Nodes (10): formatSlug(), slugField(), MenuCategories, EMBLEMS, FOLLOW_INK, common, options, questionBlocks (+2 more)

### Community 67 - "ShopWindow.tsx"
Cohesion: 0.19
Nodes (16): Window, glide(), PageMap(), Part, sectionLabel(), Status, FIELDS, Picker() (+8 more)

### Community 68 - "Voices.ts"
Cohesion: 0.12
Nodes (15): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+7 more)

### Community 69 - "access.ts"
Cohesion: 0.17
Nodes (14): allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf(), DAILY, MenuItems (+6 more)

### Community 70 - "passes.ts"
Cohesion: 0.16
Nodes (15): SECURE_COOKIES, avatarOf(), Claim, claimPass(), GuestPass, hashCode(), nameGuest(), PASS_COOKIE (+7 more)

### Community 71 - "Tapes.tsx"
Cohesion: 0.09
Nodes (45): formatDayMonth(), formatDuration(), len(), Browse(), Finding, RowFace(), START, PhotoView() (+37 more)

### Community 72 - "counter/layout.tsx"
Cohesion: 0.13
Nodes (22): CounterLayout(), metadata, viewport, dynamic, GET(), dynamic, GET(), buildId() (+14 more)

### Community 73 - "tasks/actions.ts"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 74 - "qr.ts"
Cohesion: 0.12
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "faNum"
Cohesion: 0.07
Nodes (41): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove(), save() (+33 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.10
Nodes (15): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+7 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "payload.config.ts"
Cohesion: 0.09
Nodes (22): Item, MEALS, AnalyticsEvents, Authors, group, JournalCategories, Tags, GamePasses (+14 more)

### Community 80 - "Tapes.tsx"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 83 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 84 - "jalali.ts"
Cohesion: 0.19
Nodes (22): JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), toJalali(), SeasonSheet, fa(), LENGTHS, SeasonDraft (+14 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (25): token(), until(), wait(), states, ANALYTICS_EVENTS, QuestionShape, sign(), signGuestToken() (+17 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "toFaDigits"
Cohesion: 0.21
Nodes (10): AboutPage(), metadata, revalidate, SurveysPage(), toFaDigits(), count(), InstagramShelf(), DAY_FA (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "persian.ts"
Cohesion: 0.21
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), toLatinDigits(), weekday (+2 more)

### Community 91 - "Hall"
Cohesion: 0.23
Nodes (4): clear(), Guest, Hall, GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "doors.ts"
Cohesion: 0.27
Nodes (11): PersonVM, Door, doorsFor(), fa(), tableScansSince(), rank(), RING_ORDER, Room (+3 more)

### Community 96 - "realMenu.data.ts"
Cohesion: 0.18
Nodes (10): HOUR_RE, DINNER, REAL_MENU, RealCategory, RealItem, SYRUP, TASTE, Row (+2 more)

### Community 98 - "state.ts"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 99 - "ref_path"
Cohesion: 0.10
Nodes (13): vite-tsconfig-paths, brand, fs, out, path, sharp, waves, { chromium } (+5 more)

### Community 100 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 101 - "[locale]/layout.tsx"
Cohesion: 0.13
Nodes (17): generateMetadata(), SiteLayout(), viewport, isLocale(), websiteJsonLd(), OG_IMAGE, AppFeel(), isWords() (+9 more)

### Community 103 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (21): metadata, RecordPage(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+13 more)

### Community 107 - "track"
Cohesion: 0.16
Nodes (16): metadata, NotFound(), flush(), flushTrack(), optedOut(), queue, sessionId(), track() (+8 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "seed.ts"
Cohesion: 0.16
Nodes (16): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+8 more)

### Community 110 - "watch.ts"
Cohesion: 0.10
Nodes (27): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+19 more)

### Community 111 - "jalali.ts"
Cohesion: 0.38
Nodes (12): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+4 more)

### Community 112 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 117 - "@playwright/test"
Cohesion: 0.08
Nodes (13): pages, stamp, OWNED, codes, tag, adminApi(), BASE, isOn() (+5 more)

### Community 118 - "counter/me/page.tsx"
Cohesion: 0.28
Nodes (10): dynamic, MePage(), metadata, setNameAction(), ExitIcon(), Leave(), LogoutKey(), NameEditor() (+2 more)

### Community 119 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+7 more)

### Community 122 - "server-only"
Cohesion: 0.25
Nodes (9): dynamic, metadata, TablesRoom(), Drizzle, getTables(), qrSvg(), Row, tableUrl() (+1 more)

### Community 123 - "CafeTables.ts"
Cohesion: 0.38
Nodes (5): CafeTables, CODE_RE, STATE_LABEL, TABLE_NAME_MAX, TABLE_STATES

### Community 124 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 125 - "Booth"
Cohesion: 0.22
Nodes (8): Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo(), byDay()

### Community 127 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "holds"
Cohesion: 0.10
Nodes (27): guardFields(), isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+19 more)

### Community 130 - "SailNav.tsx"
Cohesion: 0.15
Nodes (13): CARD_EVENT, CardHint, readCardHint(), CardStamp(), HeaderShell(), NAV, NavKey, Move (+5 more)

### Community 132 - "inkCenter.ts"
Cohesion: 0.24
Nodes (13): Fit, inkOf(), boxOf(), centerInk(), inkBox(), inkWorker(), inWorker(), keep() (+5 more)

### Community 133 - "home/data.ts"
Cohesion: 0.39
Nodes (7): daysBetween(), getShelf(), idOf(), Pick, Shelf, thumb(), homeOrder()

### Community 137 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 138 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 140 - "season.spec.ts"
Cohesion: 0.27
Nodes (9): addMonths(), monthsRange(), MONTH_THEMES, lastYear, MORE, now, OFF, setSeason() (+1 more)

### Community 142 - "voices/data.ts"
Cohesion: 0.25
Nodes (6): RATES, useAudio(), VoiceAudio, NO_STATS, tehranDay, VoiceStats

### Community 147 - "members/collections.ts"
Cohesion: 0.25
Nodes (7): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions

### Community 149 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 150 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 158 - "engine/sections.ts"
Cohesion: 0.16
Nodes (21): manifest(), bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, GUEST_MODES (+13 more)

### Community 160 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 161 - "demo-voices.ts"
Cohesion: 0.18
Nodes (10): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+2 more)

### Community 162 - "SeasonLayer.tsx"
Cohesion: 0.33
Nodes (3): SeasonMini(), SeasonPiece, SEASON_LAYERS

### Community 163 - "engine/collections.ts"
Cohesion: 0.50
Nodes (3): closed, EngineLog, EngineRoom

### Community 166 - "loadEngine"
Cohesion: 0.47
Nodes (6): ensureEngine(), guestMode(), loadEngine(), readStoredModes(), writeMode(), snapshot

### Community 170 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 171 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1075 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **35 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `[slug]/page/[n]/page.tsx` to `[locale]/menu/page.tsx`, `Gramophone.tsx`, `SailNav.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `server-only`, `TableRoom.tsx`, `counter/actions.ts`, `WritingDesk.tsx`, `MyCard.tsx`, `tehranDate`, `[locale]/page.tsx`, `fonts.ts`, `[locale]/layout.tsx`, `ItemSheet.tsx`, `engine/sections.ts`, `formatPrice`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `Stats.tsx`, `SurveyRunner.tsx`, `tehran.ts`, `journal/data.ts`, `HourPicks.tsx`, `apps_web_src_modules_counter_components_counter_module`, `GamesApp.tsx`, `VoiceRecorder.tsx`, `MenuDesk.tsx`, `faNum`, `tehranDate`, `DieCard.tsx`, `next`, `EngineRoom.tsx`, `security.ts`, `route.tsx`, `site.ts`, `web/package.json`, `WaysTable.tsx`, `menu/route.ts`, `Shell.tsx`, `ShopWindow.tsx`, `passes.ts`, `Tapes.tsx`, `counter/layout.tsx`, `faNum`, `next.config.ts`, `(payload)/layout.tsx`, `toFaDigits`, `SectionGate.tsx`, `state.ts`, `[locale]/layout.tsx`, `serverErrors.ts`, `RecordFlow.tsx`, `track`, `watch.ts`, `counter/me/page.tsx`, `server-only`?**
  _High betweenness centrality (0.227) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `[locale]/menu/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09696969696969697 - nodes in this community are weakly interconnected._
- **Why does `react` connect `tehran.ts` to `[locale]/menu/page.tsx`, `Gramophone.tsx`, `Booth.tsx`, `SailNav.tsx`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `games.ts`, `server-only`, `TableRoom.tsx`, `counter/actions.ts`, `voices/data.ts`, `PageLoading.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `tehranDate`, `[locale]/page.tsx`, `PricesRoom.tsx`, `[locale]/layout.tsx`, `ItemSheet.tsx`, `formatPrice`, `MenuExperience.tsx`, `SeasonLayer.tsx`, `PhoneCorner.tsx`, `Stats.tsx`, `SurveyRunner.tsx`, `HourPicks.tsx`, `trayStore.ts`, `apps_web_src_modules_counter_components_counter_module`, `GamesApp.tsx`, `VoiceRecorder.tsx`, `MenuDesk.tsx`, `faNum`, `SheetSwipe.tsx`, `DieCard.tsx`, `next`, `EngineRoom.tsx`, `menu/queries.ts`, `route.tsx`, `web/package.json`, `WaysTable.tsx`, `Shell.tsx`, `ShopWindow.tsx`, `Tapes.tsx`, `counter/layout.tsx`, `faNum`, `Insights.tsx`, `(payload)/layout.tsx`, `[locale]/layout.tsx`, `RecordFlow.tsx`, `track`, `watch.ts`, `SignboardRoom.tsx`, `counter/me/page.tsx`, `SurveyResults.tsx`?**
  _High betweenness centrality (0.149) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `[locale]/menu/page.tsx`, `MusicRoom.tsx`, `home/data.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `server-only`, `TableRoom.tsx`, `counter/actions.ts`, `voices/data.ts`, `tehranDate`, `[locale]/page.tsx`, `codes.ts`, `PricesRoom.tsx`, `[slug]/page/[n]/page.tsx`, `Stats.tsx`, `SurveyRunner.tsx`, `loadEngine`, `journal/data.ts`, `GamesApp.tsx`, `MenuDesk.tsx`, `faNum`, `tehranDate`, `next`, `security.ts`, `menu/queries.ts`, `route.tsx`, `passes.ts`, `counter/layout.tsx`, `faNum`, `toFaDigits`, `doors.ts`, `watch.ts`, `SignboardRoom.tsx`, `counter/me/page.tsx`, `server-only`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._