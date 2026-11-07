# Graph Report - Abi Cafe  (2026-11-07)

## Corpus Check
- 542 files · ~325,474 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 90 file(s) not represented in the graph (top: .css 77, (none) 8, .example 2)

## Summary
- 3449 nodes · 9691 edges · 150 communities (126 shown, 24 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 109 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `faf89e13`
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
- tehranDate
- [locale]/page.tsx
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
- demo-voices.ts
- CLAUDE.md (project instructions for Claude)
- scripts
- PhoneCorner.tsx
- Stats.tsx
- instagramFeed.ts
- toFaDigits
- FlavorMap.tsx
- server-only
- views.tsx
- trayStore.ts
- apps_web_src_modules_counter_components_counter_module
- [locale]/games/page.tsx
- RecordFlow.tsx
- MenuDesk.tsx
- TodayBoard.tsx
- config.ts
- DieCard.tsx
- next
- InstagramShelf.tsx
- contracts/package.json
- compilerOptions
- EngineRoom.tsx
- security.ts
- menu/queries.ts
- track
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- 20261031_015100_v26_cup_layers.ts
- Surveys.ts
- web/package.json
- WaysTable.tsx
- tehranDate
- next
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- payload
- ShopWindow.tsx
- Voices.ts
- engine/server.ts
- surveys/queries.ts
- Tapes.tsx
- pwa.ts
- tasks/actions.ts
- qr.ts
- update.sh
- Composer.tsx
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- payload.config.ts
- Tapes.tsx
- next.config.ts
- MenuHero.tsx
- اتاق‌ها (staff rooms, one per door)
- jalali.ts
- codes.ts
- (payload)/layout.tsx
- jsonld.tsx
- setup-password.sh
- tokens/package.json
- persian.ts
- Hall.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- session.ts
- tokens/src/index.ts
- @payloadcms/db-postgres
- state.ts
- ref_path
- engine.spec.ts
- [locale]/layout.tsx
- read.mjs
- Dooz
- cleanFa
- AGENTS.md
- Hall.ts
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- watch.ts
- voice.spec.ts
- devDependencies
- SignboardRoom.tsx
- install.sh
- instagram-avatar.cjs
- @playwright/test
- holds
- کار تیمی (Team workflow guide)
- scripts
- SeasonFeature.tsx
- serverErrors.ts
- demo-meals.ts
- SeasonLayer.tsx
- loadEngine
- ipad.cjs
- sfx.ts
- holds
- install-git-hooks.sh
- inkCenter.ts
- cdn-mode.sh
- engine-setup.sh
- Morning daily job (archive board, expire sold-out, roll up stats)
- CafeTables.ts
- Never invent café facts (prices, address, hours)
- counter-music.spec.ts
- games.spec.ts
- qrcode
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

## Communities (150 total, 24 thin omitted)

### Community 0 - "llms.ts"
Cohesion: 0.12
Nodes (31): robots(), MEAL_LABEL, MenuPage(), revalidate, generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate (+23 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.06
Nodes (56): RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton(), Tab (+48 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.12
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (46): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction() (+38 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (38): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+30 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.09
Nodes (60): generateStaticParams(), getPayloadClient, saveWindowAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+52 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (31): ArticlePage(), authorLd(), generateMetadata(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN (+23 more)

### Community 8 - "realMenu.data.ts"
Cohesion: 0.13
Nodes (13): main(), up(), NEW, DINNER, REAL_MENU, RealCategory, RealItem, SYRUP (+5 more)

### Community 9 - "tags.ts"
Cohesion: 0.13
Nodes (26): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), single() (+18 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (42): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+34 more)

### Community 12 - "server-only"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 13 - "Posts.ts"
Cohesion: 0.14
Nodes (14): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+6 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.10
Nodes (34): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), Drizzle, getTables() (+26 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.11
Nodes (41): forgetRate(), ActionResult, audit(), createPersonAction(), keeper(), loginAction(), LoginResult, logoutAction() (+33 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (19): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+11 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (42): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+34 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.08
Nodes (32): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+24 more)

### Community 20 - "tehranDate"
Cohesion: 0.11
Nodes (25): Body(), ForYou(), mark(), markNoteAction(), Kind, NoteIcon(), TaskIcon(), TasksRoom() (+17 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (23): generateMetadata(), HomePage(), revalidate, relativeUrl(), getPriceBook(), getRecords(), HarborHero(), HERO_ART (+15 more)

### Community 22 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 23 - "MenuExperience.tsx"
Cohesion: 0.12
Nodes (32): MealGlyph(), DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MenuExperience(), MoodGlyph() (+24 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (36): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+28 more)

### Community 26 - "[slug]/page/[n]/page.tsx"
Cohesion: 0.11
Nodes (36): AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+28 more)

### Community 27 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (24): token(), until(), wait(), states, ANALYTICS_EVENTS, QuestionShape, sign(), signGuestToken() (+16 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (31): Bean(), Cube(), CupDiagram(), ING, Steam(), TasteMeter(), useDragRail(), ArrowIcon() (+23 more)

### Community 29 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 30 - "formatPrice"
Cohesion: 0.13
Nodes (30): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+22 more)

### Community 31 - "Hall.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "demo-voices.ts"
Cohesion: 0.17
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+4 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (12): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+4 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 36 - "Stats.tsx"
Cohesion: 0.08
Nodes (47): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+39 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "toFaDigits"
Cohesion: 0.10
Nodes (39): formatDuration(), toFaDigits(), len(), FirstAsk(), Answers, Final(), Question(), Stage (+31 more)

### Community 39 - "FlavorMap.tsx"
Cohesion: 0.11
Nodes (19): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+11 more)

### Community 40 - "server-only"
Cohesion: 0.14
Nodes (19): asset(), Card, cardFor(), drawable(), GET(), Words(), GET(), revalidate (+11 more)

### Community 41 - "views.tsx"
Cohesion: 0.17
Nodes (17): Desk, DeskCategory, TimePick(), BadgesView(), clamp(), Drag, FlavorView(), at() (+9 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "apps_web_src_modules_counter_components_counter_module"
Cohesion: 0.10
Nodes (26): dynamic, MePage(), metadata, changePasswordAction(), Eye(), JsFlag(), ExitIcon(), Leave() (+18 more)

### Community 44 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 45 - "RecordFlow.tsx"
Cohesion: 0.11
Nodes (20): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+12 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (59): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), faNum(), DeskItem, DeskShelf, Dropdown() (+51 more)

### Community 47 - "TodayBoard.tsx"
Cohesion: 0.08
Nodes (36): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Sheet() (+28 more)

### Community 48 - "config.ts"
Cohesion: 0.22
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 49 - "DieCard.tsx"
Cohesion: 0.26
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 50 - "next"
Cohesion: 0.08
Nodes (51): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+43 more)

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
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

### Community 55 - "security.ts"
Cohesion: 0.11
Nodes (45): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), DELETE() (+37 more)

### Community 56 - "menu/queries.ts"
Cohesion: 0.10
Nodes (28): SkinPicker(), ChoiceGroupVM, SeasonPick, DIET_TAGS, DietTag, EMBLEM_ART, EMBLEMS, HOUR_RE (+20 more)

### Community 57 - "track"
Cohesion: 0.11
Nodes (23): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), getSource(), optedOut() (+15 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (16): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "Surveys.ts"
Cohesion: 0.24
Nodes (7): formatSlug(), slugField(), common, options, questionBlocks, surveyResultsAccess, Surveys

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (22): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+14 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.15
Nodes (20): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+12 more)

### Community 63 - "tehranDate"
Cohesion: 0.07
Nodes (42): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+34 more)

### Community 64 - "next"
Cohesion: 0.08
Nodes (40): dynamic, LoginPage(), metadata, safeNext(), art(), dayLine(), dynamic, HELLO (+32 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "payload"
Cohesion: 0.13
Nodes (18): href(), guardFields(), bumpLive(), markChanged(), JOURNAL_LISTS, revalidateSite(), warmPage(), MenuChoices (+10 more)

### Community 67 - "ShopWindow.tsx"
Cohesion: 0.13
Nodes (25): daysBetween(), getShelf(), idOf(), Pick, SeasonSheet, Shelf, thumb(), Window (+17 more)

### Community 68 - "Voices.ts"
Cohesion: 0.16
Nodes (12): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, PUBLIC_STATUSES, VOICE_STATUS (+4 more)

### Community 69 - "engine/server.ts"
Cohesion: 0.20
Nodes (18): currentSessionId(), device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER() (+10 more)

### Community 70 - "surveys/queries.ts"
Cohesion: 0.17
Nodes (14): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+6 more)

### Community 71 - "Tapes.tsx"
Cohesion: 0.10
Nodes (40): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+32 more)

### Community 72 - "pwa.ts"
Cohesion: 0.25
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 73 - "tasks/actions.ts"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 74 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "Composer.tsx"
Cohesion: 0.05
Nodes (57): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove(), save() (+49 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.07
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "payload.config.ts"
Cohesion: 0.11
Nodes (18): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+10 more)

### Community 80 - "Tapes.tsx"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "MenuHero.tsx"
Cohesion: 0.24
Nodes (6): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote(), react-dom

### Community 83 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 84 - "jalali.ts"
Cohesion: 0.12
Nodes (40): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+32 more)

### Community 85 - "codes.ts"
Cohesion: 0.35
Nodes (8): deviceOf(), dynamic, POST(), cachedStates(), keepStates(), attribute(), tableStates(), analyticsBatchSchema

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "jsonld.tsx"
Cohesion: 0.09
Nodes (23): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+15 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, toLatinDigits(), weekday, slugify()

### Community 91 - "Hall.ts"
Cohesion: 0.23
Nodes (4): clear(), Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "session.ts"
Cohesion: 0.10
Nodes (31): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, PersonVM (+23 more)

### Community 96 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 98 - "state.ts"
Cohesion: 0.21
Nodes (14): sectionOfPath(), ensureEngine(), guestMode(), guestModeNow(), snapshot, config, EDGE_HEADERS, isEngineOwner() (+6 more)

### Community 99 - "ref_path"
Cohesion: 0.08
Nodes (14): DRAWN, vite-tsconfig-paths, brand, fs, out, path, sharp, waves (+6 more)

### Community 100 - "engine.spec.ts"
Cohesion: 0.18
Nodes (5): OWNED, BASE, KEEPER, ROOMS, @axe-core/playwright

### Community 101 - "[locale]/layout.tsx"
Cohesion: 0.08
Nodes (36): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+28 more)

### Community 102 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 104 - "cleanFa"
Cohesion: 0.17
Nodes (18): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+10 more)

### Community 107 - "Hall.ts"
Cohesion: 0.29
Nodes (6): Guest, GuestT, HALL_CHANNEL, HallState, GAMES, @colyseus/schema

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.27
Nodes (12): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), run() (+4 more)

### Community 110 - "watch.ts"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 111 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 112 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (34): saveSignboardAction(), Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin() (+26 more)

### Community 116 - "instagram-avatar.cjs"
Cohesion: 0.53
Nodes (5): bubbles(), fs, make(), mark(), sharp

### Community 117 - "@playwright/test"
Cohesion: 0.22
Nodes (5): pages, adminApi(), isOn(), settled(), @playwright/test

### Community 118 - "holds"
Cohesion: 0.13
Nodes (19): SECURE_COOKIES, isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+11 more)

### Community 119 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 121 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 122 - "SeasonFeature.tsx"
Cohesion: 0.27
Nodes (12): SeasonCard(), useNow(), Card(), SeasonFeature(), SeasonLeft(), seasonRowClass, SeasonTile(), two() (+4 more)

### Community 126 - "loadEngine"
Cohesion: 1.00
Nodes (3): loadEngine(), readStoredModes(), writeMode()

### Community 127 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "holds"
Cohesion: 0.12
Nodes (21): pausedKeys(), GamePasses, allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+13 more)

### Community 132 - "inkCenter.ts"
Cohesion: 0.24
Nodes (13): Fit, inkOf(), boxOf(), centerInk(), inkBox(), inkWorker(), inWorker(), keep() (+5 more)

### Community 137 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 138 - "CafeTables.ts"
Cohesion: 0.32
Nodes (6): forgetTableCodes(), CafeTables, CODE_RE, STATE_LABEL, TABLE_NAME_MAX, TABLE_STATES

### Community 149 - "qrcode"
Cohesion: 0.40
Nodes (3): qrcode, bytes, require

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1085 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `llms.ts`, `Gramophone.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `server-only`, `TableRoom.tsx`, `counter/actions.ts`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `MenuExperience.tsx`, `[slug]/page/[n]/page.tsx`, `ItemSheet.tsx`, `engine/sections.ts`, `formatPrice`, `PhoneCorner.tsx`, `Stats.tsx`, `toFaDigits`, `FlavorMap.tsx`, `server-only`, `views.tsx`, `apps_web_src_modules_counter_components_counter_module`, `[locale]/games/page.tsx`, `RecordFlow.tsx`, `MenuDesk.tsx`, `config.ts`, `DieCard.tsx`, `InstagramShelf.tsx`, `EngineRoom.tsx`, `security.ts`, `track`, `web/package.json`, `WaysTable.tsx`, `tehranDate`, `next`, `payload`, `ShopWindow.tsx`, `engine/server.ts`, `surveys/queries.ts`, `Tapes.tsx`, `Composer.tsx`, `next.config.ts`, `MenuHero.tsx`, `(payload)/layout.tsx`, `SectionGate.tsx`, `session.ts`, `state.ts`, `[locale]/layout.tsx`, `cleanFa`, `watch.ts`, `SignboardRoom.tsx`, `SeasonFeature.tsx`, `serverErrors.ts`?**
  _High betweenness centrality (0.208) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `llms.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12051282051282051 - nodes in this community are weakly interconnected._
- **Why does `react` connect `apps_web_src_modules_counter_components_counter_module` to `llms.ts`, `Gramophone.tsx`, `Booth.tsx`, `MusicRoom.tsx`, `journal/[slug]/page.tsx`, `games.ts`, `server-only`, `TableRoom.tsx`, `counter/actions.ts`, `PageLoading.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `tehranDate`, `[locale]/page.tsx`, `MenuExperience.tsx`, `PricesRoom.tsx`, `ItemSheet.tsx`, `formatPrice`, `PhoneCorner.tsx`, `Stats.tsx`, `toFaDigits`, `FlavorMap.tsx`, `server-only`, `views.tsx`, `trayStore.ts`, `RecordFlow.tsx`, `MenuDesk.tsx`, `TodayBoard.tsx`, `DieCard.tsx`, `next`, `EngineRoom.tsx`, `track`, `web/package.json`, `WaysTable.tsx`, `tehranDate`, `next`, `ShopWindow.tsx`, `Tapes.tsx`, `Composer.tsx`, `Insights.tsx`, `MenuHero.tsx`, `(payload)/layout.tsx`, `jsonld.tsx`, `[locale]/layout.tsx`, `watch.ts`, `SignboardRoom.tsx`, `SeasonFeature.tsx`, `SeasonLayer.tsx`?**
  _High betweenness centrality (0.155) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `@payloadcms/db-postgres` connect `@payloadcms/db-postgres` to `ref_path`, `Stats.tsx`, `realMenu.data.ts`, `Insights.tsx`, `20261016_150125_v20_voice_listens.ts`, `TableRoom.tsx`, `watch.ts`, `payload.config.ts`, `20261017_221037_v22_instagram_abicafebar.ts`, `20261002_131854_v4_counter_rooms.ts`, `20261031_015100_v26_cup_layers.ts`, `web/package.json`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._