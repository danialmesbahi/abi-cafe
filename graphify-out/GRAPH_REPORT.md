# Graph Report - Abi Cafe  (2026-11-07)

## Corpus Check
- 542 files · ~326,211 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 90 file(s) not represented in the graph (top: .css 77, (none) 8, .example 2)

## Summary
- 3454 nodes · 9700 edges · 168 communities (132 shown, 36 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 110 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f889c160`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- llms.ts
- Gramophone.tsx
- Booth.tsx
- instagramFeed.ts
- MusicRoom.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- realMenu.data.ts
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
- tasks/actions.ts
- HarborHero.tsx
- instagram.ts
- MenuExperience.tsx
- games/package.json
- PricesRoom.tsx
- [slug]/page/[n]/page.tsx
- contracts/src/index.ts
- ItemSheet.tsx
- scripts
- formatPrice
- Hall.ts
- ref_path
- CLAUDE.md (project instructions for Claude)
- scripts
- PhoneCorner.tsx
- Stats.tsx
- instagramFeed.ts
- toFaDigits
- FlavorMap.tsx
- jsonld.tsx
- views.tsx
- trayStore.ts
- apps_web_src_modules_counter_components_counter_module
- GamesApp.tsx
- Cassette
- MenuDesk.tsx
- TodayBoard.tsx
- proxy.ts
- DieCard.tsx
- next
- InstagramShelf.tsx
- contracts/package.json
- compilerOptions
- EngineRoom.tsx
- security.ts
- menu/queries.ts
- SurveyRunner.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- 20261031_015100_v26_cup_layers.ts
- home/data.ts
- web/package.json
- WaysTable.tsx
- tehranDate
- Rail.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- counter/page.tsx
- ShopWindow.tsx
- Voices.ts
- engine/server.ts
- [locale]/layout.tsx
- Tapes.tsx
- pwa.ts
- tasks/actions.ts
- qr.ts
- update.sh
- faNum
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- payload.config.ts
- Tapes.tsx
- next.config.ts
- menu/[slug]/page.tsx
- اتاق‌ها (staff rooms, one per door)
- jalali.ts
- codes.ts
- (payload)/layout.tsx
- route.tsx
- setup-password.sh
- tokens/package.json
- toFaDigits
- Hall.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- doors.ts
- tehran.ts
- migrations/index.ts
- react
- app-icon.cjs
- [locale]/page.tsx
- [locale]/layout.tsx
- read.mjs
- Dooz
- cleanFa
- AGENTS.md
- SurveyDesk.tsx
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- watch.ts
- voice.spec.ts
- devDependencies
- SignboardRoom.tsx
- install.sh
- instagram-avatar.cjs
- @playwright/test
- keys.ts
- کار تیمی (Team workflow guide)
- scripts
- SeasonFeature.tsx
- SailNav.tsx
- server-only
- Booth
- kit.tsx
- ipad.cjs
- sfx.ts
- access.ts
- phone.cjs
- install-git-hooks.sh
- inkCenter.ts
- import-music.ts
- cdn-mode.sh
- engine-setup.sh
- Morning daily job (archive board, expire sold-out, roll up stats)
- CafeTables.ts
- persian.test.ts
- @payloadcms/db-postgres
- counter-music.spec.ts
- games.spec.ts
- engine/sections.ts
- persianText.ts
- shot.mjs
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
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Communities (168 total, 36 thin omitted)

### Community 0 - "llms.ts"
Cohesion: 0.12
Nodes (26): robots(), MEAL_LABEL, MenuPage(), revalidate, everything(), globalChange(), lastChange(), newest() (+18 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): useSitePath(), ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER (+41 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.08
Nodes (47): RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton(), Tab (+39 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.12
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (45): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction(), TONES (+37 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (41): dynamic, MePage(), metadata, MyCard(), codeHashOf(), CodeResult, CONSENT_VERSION, currentMember() (+33 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (58): generateStaticParams(), getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, Story, CategoryDraft, CategoryDraftInput (+50 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (32): ArticlePage(), authorLd(), generateMetadata(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN (+24 more)

### Community 8 - "realMenu.data.ts"
Cohesion: 0.12
Nodes (14): NEW, Bean(), Cube(), CupDiagram(), ING, TasteMeter(), HOUR_RE, Ingredient (+6 more)

### Community 9 - "tags.ts"
Cohesion: 0.13
Nodes (28): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile() (+20 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.09
Nodes (35): Invite, GamePasses, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph() (+27 more)

### Community 12 - "server-only"
Cohesion: 0.12
Nodes (30): SECURE_COOKIES, issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf() (+22 more)

### Community 13 - "Posts.ts"
Cohesion: 0.13
Nodes (15): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+7 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.10
Nodes (34): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), Drizzle, getTables() (+26 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.10
Nodes (47): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), badgesAction(), changePasswordAction() (+39 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (19): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+11 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (32): openStoryAction(), saveStoryAction(), Block, blockNode(), el(), FigureImage, imageOf(), Lex (+24 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.08
Nodes (28): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, Profile() (+20 more)

### Community 20 - "tasks/actions.ts"
Cohesion: 0.14
Nodes (20): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+12 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.23
Nodes (10): HarborHero(), HERO_ART, Daypart, daypartNow(), DAYPARTS, cx(), Key(), MenuKey() (+2 more)

### Community 22 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 23 - "MenuExperience.tsx"
Cohesion: 0.10
Nodes (33): HourGlyph(), HourPicks(), DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MenuExperience() (+25 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (38): getPriceBook(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing() (+30 more)

### Community 26 - "[slug]/page/[n]/page.tsx"
Cohesion: 0.12
Nodes (33): AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+25 more)

### Community 27 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (25): token(), until(), wait(), states, fakeReq(), revalidateSite, runAfterChange(), sign() (+17 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (27): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+19 more)

### Community 29 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 30 - "formatPrice"
Cohesion: 0.16
Nodes (24): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+16 more)

### Community 31 - "Hall.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "ref_path"
Cohesion: 0.16
Nodes (8): Demo, DEMOS, dirname, hum(), ref(), run(), DRAWN, vite-tsconfig-paths

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off) (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 36 - "Stats.tsx"
Cohesion: 0.06
Nodes (65): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+57 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.15
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "toFaDigits"
Cohesion: 0.08
Nodes (38): metadata, RecordPage(), formatDuration(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES (+30 more)

### Community 39 - "FlavorMap.tsx"
Cohesion: 0.10
Nodes (21): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+13 more)

### Community 40 - "jsonld.tsx"
Cohesion: 0.16
Nodes (14): GET(), revalidate, GET(), revalidate, CITY_NAMES, DAY_MAP, NOT_TO_CONFUSE, SITE_ID (+6 more)

### Community 41 - "views.tsx"
Cohesion: 0.18
Nodes (16): Desk, DeskCategory, BadgesView(), clamp(), Drag, FlavorView(), at(), Hours() (+8 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "apps_web_src_modules_counter_components_counter_module"
Cohesion: 0.13
Nodes (22): dynamic, MePage(), metadata, LoginResult, PasswordResult, setNameAction(), Eye(), JsFlag() (+14 more)

### Community 44 - "GamesApp.tsx"
Cohesion: 0.14
Nodes (18): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+10 more)

### Community 45 - "Cassette"
Cohesion: 0.24
Nodes (7): Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (57): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), DeskItem, DeskShelf, Dropdown(), HOURS (+49 more)

### Community 47 - "TodayBoard.tsx"
Cohesion: 0.10
Nodes (31): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Sheet() (+23 more)

### Community 48 - "proxy.ts"
Cohesion: 0.12
Nodes (19): defaultLocale, Locale, localeMeta, locales, sectionOfPath(), FooterGate(), FOOTER_PAGES, hasFooter() (+11 more)

### Community 49 - "DieCard.tsx"
Cohesion: 0.26
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 50 - "next"
Cohesion: 0.08
Nodes (49): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+41 more)

### Community 51 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (21): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+13 more)

### Community 55 - "security.ts"
Cohesion: 0.11
Nodes (48): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), dynamic (+40 more)

### Community 56 - "menu/queries.ts"
Cohesion: 0.11
Nodes (27): SkinPicker(), ChoiceGroupVM, Menu, DietTag, Ink, INKS, Meal, MEALS (+19 more)

### Community 57 - "SurveyRunner.tsx"
Cohesion: 0.11
Nodes (27): metadata, NotFound(), AnalyticsTracker(), flush(), flushTrack(), getSource(), optedOut(), queue (+19 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "home/data.ts"
Cohesion: 0.12
Nodes (30): daysBetween(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), getShelf(), idOf(), SeasonSheet, thumb() (+22 more)

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.10
Nodes (28): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), HomeAsk(), instaWay(), art(), Facts() (+20 more)

### Community 63 - "tehranDate"
Cohesion: 0.14
Nodes (23): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+15 more)

### Community 64 - "Rail.tsx"
Cohesion: 0.15
Nodes (19): dynamic, LoginPage(), metadata, safeNext(), BadgeContext, Badges, useBadges(), Now (+11 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "counter/page.tsx"
Cohesion: 0.10
Nodes (28): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+20 more)

### Community 67 - "ShopWindow.tsx"
Cohesion: 0.13
Nodes (20): Pick, Shelf, Window, glide(), PageMap(), Part, sectionLabel(), Status (+12 more)

### Community 68 - "Voices.ts"
Cohesion: 0.14
Nodes (13): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+5 more)

### Community 69 - "engine/server.ts"
Cohesion: 0.17
Nodes (21): device(), engineConfigured(), ensureEngine(), guestMode(), loadEngine(), log(), OWNER(), readStoredModes() (+13 more)

### Community 70 - "[locale]/layout.tsx"
Cohesion: 0.15
Nodes (17): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), OG_IMAGE, ErrorWatch() (+9 more)

### Community 71 - "Tapes.tsx"
Cohesion: 0.10
Nodes (41): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+33 more)

### Community 72 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 73 - "tasks/actions.ts"
Cohesion: 0.16
Nodes (13): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+5 more)

### Community 74 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "faNum"
Cohesion: 0.14
Nodes (24): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+16 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.07
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "payload.config.ts"
Cohesion: 0.08
Nodes (27): onRequestError(), formatSlug(), slugField(), Authors, group, JournalCategories, Tags, closed (+19 more)

### Community 80 - "Tapes.tsx"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "menu/[slug]/page.tsx"
Cohesion: 0.27
Nodes (14): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, ItemPage(), TAG_LABEL, findItem(), itemPath() (+6 more)

### Community 83 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.14
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 84 - "jalali.ts"
Cohesion: 0.18
Nodes (22): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+14 more)

### Community 85 - "codes.ts"
Cohesion: 0.35
Nodes (8): deviceOf(), dynamic, POST(), cachedStates(), keepStates(), attribute(), tableStates(), analyticsBatchSchema

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "route.tsx"
Cohesion: 0.15
Nodes (17): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+9 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "toFaDigits"
Cohesion: 0.10
Nodes (25): metadata, revalidate, SurveysPage(), ARABIC_TO_PERSIAN, formatDate(), jalaliLong, jalaliShort, numberFmt (+17 more)

### Community 91 - "Hall.ts"
Cohesion: 0.15
Nodes (10): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, GAMES (+2 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "doors.ts"
Cohesion: 0.17
Nodes (15): ClosedRoom(), dynamic, metadata, PersonVM, Door, doorsFor(), fa(), tableScansSince() (+7 more)

### Community 96 - "tehran.ts"
Cohesion: 0.16
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 98 - "react"
Cohesion: 0.16
Nodes (8): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui, react

### Community 99 - "app-icon.cjs"
Cohesion: 0.22
Nodes (6): brand, fs, out, path, sharp, waves

### Community 100 - "[locale]/page.tsx"
Cohesion: 0.19
Nodes (11): generateMetadata(), HomePage(), revalidate, SeasonFeature(), EMBLEM_ART, getRecords(), HomeFlow(), Slotted (+3 more)

### Community 101 - "[locale]/layout.tsx"
Cohesion: 0.08
Nodes (29): CounterLayout(), metadata, viewport, dynamic, displayFa, displayLatin, fontVariables, serifFa (+21 more)

### Community 102 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 104 - "cleanFa"
Cohesion: 0.15
Nodes (18): dynamic, GET(), avatarOf(), Claim, claimPass(), currentPass(), GuestPass, guestTicket() (+10 more)

### Community 107 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (13): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+5 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.14
Nodes (19): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+11 more)

### Community 110 - "watch.ts"
Cohesion: 0.15
Nodes (17): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+9 more)

### Community 111 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 112 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 116 - "instagram-avatar.cjs"
Cohesion: 0.29
Nodes (7): fs, out(), reach(), sharp, svg(), T, whale()

### Community 117 - "@playwright/test"
Cohesion: 0.11
Nodes (10): pages, OWNED, adminApi(), BASE, isOn(), KEEPER, settled(), ROOMS (+2 more)

### Community 118 - "keys.ts"
Cohesion: 0.07
Nodes (38): Kind, isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+30 more)

### Community 119 - "کار تیمی (Team workflow guide)"
Cohesion: 0.22
Nodes (8): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), کار تیمی (Team workflow guide), graphify setup (uv tool install graphifyy, graphify hook install merge driver), Shared hot-spot files (coordinate before editing), allowedDevOrigins for phone testing on LAN

### Community 121 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 122 - "SeasonFeature.tsx"
Cohesion: 0.23
Nodes (10): Card(), houseCardClass, seasonCardClass, SeasonLeft(), SeasonPick, seasonRowClass, two(), useDepth() (+2 more)

### Community 123 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 124 - "server-only"
Cohesion: 0.33
Nodes (10): getWritingDesk(), idOf(), Sheet, DeskImage, getDesk(), toDeskImage(), CrateRecord, getCrate() (+2 more)

### Community 125 - "Booth"
Cohesion: 0.22
Nodes (8): Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo(), byDay()

### Community 126 - "kit.tsx"
Cohesion: 0.43
Nodes (5): ExitIcon(), Leave(), LogoutKey(), Toast, useDialog()

### Community 127 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "access.ts"
Cohesion: 0.11
Nodes (23): guardFields(), AnalyticsEvents, pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField() (+15 more)

### Community 130 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 132 - "inkCenter.ts"
Cohesion: 0.24
Nodes (13): Fit, inkOf(), boxOf(), centerInk(), inkBox(), inkWorker(), inWorker(), keep() (+5 more)

### Community 133 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 137 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 138 - "CafeTables.ts"
Cohesion: 0.32
Nodes (6): forgetTableCodes(), CafeTables, CODE_RE, STATE_LABEL, TABLE_NAME_MAX, TABLE_STATES

### Community 139 - "persian.test.ts"
Cohesion: 0.80
Nodes (3): normalizeFa(), toLatinDigits(), slugify()

### Community 147 - "games.spec.ts"
Cohesion: 0.33
Nodes (3): codes, phone(), tag

### Community 158 - "engine/sections.ts"
Cohesion: 0.18
Nodes (19): manifest(), bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), CounterMode, DEFAULT_MODES (+11 more)

### Community 160 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1089 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **36 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `llms.ts`, `Gramophone.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `server-only`, `TableRoom.tsx`, `counter/actions.ts`, `WritingDesk.tsx`, `MyCard.tsx`, `tasks/actions.ts`, `HarborHero.tsx`, `MenuExperience.tsx`, `[slug]/page/[n]/page.tsx`, `ItemSheet.tsx`, `engine/sections.ts`, `formatPrice`, `PhoneCorner.tsx`, `Stats.tsx`, `toFaDigits`, `FlavorMap.tsx`, `views.tsx`, `apps_web_src_modules_counter_components_counter_module`, `GamesApp.tsx`, `MenuDesk.tsx`, `proxy.ts`, `DieCard.tsx`, `InstagramShelf.tsx`, `EngineRoom.tsx`, `security.ts`, `SurveyRunner.tsx`, `web/package.json`, `WaysTable.tsx`, `tehranDate`, `Rail.tsx`, `counter/page.tsx`, `ShopWindow.tsx`, `engine/server.ts`, `[locale]/layout.tsx`, `Tapes.tsx`, `payload.config.ts`, `next.config.ts`, `menu/[slug]/page.tsx`, `(payload)/layout.tsx`, `route.tsx`, `toFaDigits`, `SectionGate.tsx`, `doors.ts`, `react`, `[locale]/page.tsx`, `[locale]/layout.tsx`, `cleanFa`, `SurveyDesk.tsx`, `watch.ts`, `SeasonFeature.tsx`, `SailNav.tsx`?**
  _High betweenness centrality (0.215) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `llms.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11693548387096774 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `llms.ts`, `Gramophone.tsx`, `Booth.tsx`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `games.ts`, `server-only`, `TableRoom.tsx`, `counter/actions.ts`, `PageLoading.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `tasks/actions.ts`, `HarborHero.tsx`, `MenuExperience.tsx`, `PricesRoom.tsx`, `ItemSheet.tsx`, `formatPrice`, `PhoneCorner.tsx`, `Stats.tsx`, `toFaDigits`, `FlavorMap.tsx`, `views.tsx`, `trayStore.ts`, `apps_web_src_modules_counter_components_counter_module`, `GamesApp.tsx`, `Cassette`, `MenuDesk.tsx`, `TodayBoard.tsx`, `DieCard.tsx`, `next`, `EngineRoom.tsx`, `menu/queries.ts`, `SurveyRunner.tsx`, `web/package.json`, `WaysTable.tsx`, `Rail.tsx`, `ShopWindow.tsx`, `[locale]/layout.tsx`, `Tapes.tsx`, `faNum`, `Insights.tsx`, `menu/[slug]/page.tsx`, `(payload)/layout.tsx`, `toFaDigits`, `tehran.ts`, `[locale]/page.tsx`, `[locale]/layout.tsx`, `SurveyDesk.tsx`, `watch.ts`, `SignboardRoom.tsx`, `keys.ts`, `SeasonFeature.tsx`, `SailNav.tsx`, `kit.tsx`?**
  _High betweenness centrality (0.149) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08590441621294616 - nodes in this community are weakly interconnected._
- **Why does `toFaDigits()` connect `toFaDigits` to `Gramophone.tsx`, `journal/[slug]/page.tsx`, `realMenu.data.ts`, `persian.test.ts`, `server-only`, `MyCard.tsx`, `MenuExperience.tsx`, `[slug]/page/[n]/page.tsx`, `ItemSheet.tsx`, `formatPrice`, `PhoneCorner.tsx`, `Stats.tsx`, `toFaDigits`, `FlavorMap.tsx`, `views.tsx`, `trayStore.ts`, `apps_web_src_modules_counter_components_counter_module`, `GamesApp.tsx`, `MenuDesk.tsx`, `InstagramShelf.tsx`, `SurveyRunner.tsx`, `home/data.ts`, `WaysTable.tsx`, `Rail.tsx`, `Tapes.tsx`, `menu/[slug]/page.tsx`, `route.tsx`, `doors.ts`, `[locale]/page.tsx`, `watch.ts`, `SignboardRoom.tsx`, `SeasonFeature.tsx`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._