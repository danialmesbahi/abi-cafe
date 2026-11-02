# Graph Report - Abi Cafe  (2026-11-03)

## Corpus Check
- 540 files · ~324,476 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 90 file(s) not represented in the graph (top: .css 77, (none) 8, .example 2)

## Summary
- 3438 nodes · 9673 edges · 167 communities (131 shown, 36 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 109 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `df10e65e`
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
- Browse.tsx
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
- FlavorMap.tsx
- games/package.json
- PricesRoom.tsx
- [slug]/page/[n]/page.tsx
- ref_vitest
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
- surveys/[slug]/page.tsx
- instagram.ts
- payload.ts
- views.tsx
- trayStore.ts
- apps_web_src_modules_counter_components_counter_module
- [locale]/games/page.tsx
- src/constants.ts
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
- engine/server.ts
- passes.ts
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
- devDependencies
- اتاق‌ها (staff rooms, one per door)
- jalali.ts
- contracts/src/index.ts
- (payload)/layout.tsx
- route.tsx
- setup-password.sh
- tokens/package.json
- persian.ts
- Hall.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- keys.ts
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
- games/actions.ts
- کار تیمی (Team workflow guide)
- next
- SurveyDesk.tsx
- SeasonFeature.tsx
- Booth
- ipad.cjs
- sfx.ts
- holds
- SailNav.tsx
- install-git-hooks.sh
- inkCenter.ts
- read.mjs
- cdn-mode.sh
- engine-setup.sh
- Morning daily job (archive board, expire sold-out, roll up stats)
- tokens/src/index.ts
- CupArt.tsx
- login/page.tsx
- @payloadcms/db-postgres
- members/collections.ts
- import-music.ts
- engine/sections.ts
- persianText.ts
- demo-voices.ts
- boot.ts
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
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `Adding a staff area: key -> door -> room -> collection access` --semantically_similar_to--> `Adding future modules (store, artists, events, membership)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/architecture.md

## Import Cycles
- None detected.

## Communities (167 total, 36 thin omitted)

### Community 0 - "[locale]/menu/page.tsx"
Cohesion: 0.18
Nodes (20): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, everything(), globalChange(), lastChange(), newest() (+12 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.11
Nodes (36): formatDuration(), RATES, VoiceAudio, Back(), Bars(), Details, EraseButton(), Tab (+28 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.12
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (47): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction() (+39 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (39): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+31 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (56): getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+48 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (26): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), ArticleBar(), BackIcon() (+18 more)

### Community 8 - "Browse.tsx"
Cohesion: 0.15
Nodes (21): Finding, START, getPublicVoices(), photoOf(), playCounts(), PublicVoice, anyHeard(), CALM (+13 more)

### Community 9 - "tags.ts"
Cohesion: 0.13
Nodes (26): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), single() (+18 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.09
Nodes (36): centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door(), go() (+28 more)

### Community 12 - "server-only"
Cohesion: 0.17
Nodes (17): at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip(), QrGlyph(), Showcase() (+9 more)

### Community 13 - "Posts.ts"
Cohesion: 0.15
Nodes (12): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit, Posts (+4 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.08
Nodes (42): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), Drizzle, getTables() (+34 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.08
Nodes (54): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), badgesAction(), changePasswordAction() (+46 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (19): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+11 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.12
Nodes (27): saveStoryAction(), blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+19 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.09
Nodes (27): dynamic, MePage(), metadata, CardFace(), ERRORS, MyCard(), Profile(), pick() (+19 more)

### Community 20 - "tehranDate"
Cohesion: 0.10
Nodes (34): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+26 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (18): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, HarborHero(), HERO_ART, HomeFlow(), Slotted (+10 more)

### Community 22 - "matchScore"
Cohesion: 0.12
Nodes (22): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), VoiceStatus, Findable (+14 more)

### Community 23 - "FlavorMap.tsx"
Cohesion: 0.10
Nodes (21): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+13 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (34): PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices, roundTo() (+26 more)

### Community 26 - "[slug]/page/[n]/page.tsx"
Cohesion: 0.14
Nodes (30): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+22 more)

### Community 27 - "ref_vitest"
Cohesion: 0.15
Nodes (12): token(), until(), wait(), states, fakeReq(), revalidateSite, runAfterChange(), sign() (+4 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (33): pickOf(), signedPrice(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf() (+25 more)

### Community 29 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 30 - "formatPrice"
Cohesion: 0.21
Nodes (21): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+13 more)

### Community 31 - "Hall.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.09
Nodes (32): Pick, HourGlyph(), HourPicks(), DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART (+24 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "PhoneCorner.tsx"
Cohesion: 0.15
Nodes (18): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+10 more)

### Community 36 - "Stats.tsx"
Cohesion: 0.08
Nodes (52): dynamic, metadata, ReportsRoom(), DEVICES, Drizzle, getStats(), HOSTS, ItemRow (+44 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "surveys/[slug]/page.tsx"
Cohesion: 0.47
Nodes (5): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSurveyBySlug()

### Community 39 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 40 - "payload.ts"
Cohesion: 0.11
Nodes (34): asMedia(), MediaLike, ORIGIN, relativeUrl(), thumb(), LAYOUTS, openStoryAction(), Story (+26 more)

### Community 41 - "views.tsx"
Cohesion: 0.16
Nodes (17): Desk, DeskCategory, BadgesView(), clamp(), Drag, FlavorView(), at(), Hours() (+9 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "apps_web_src_modules_counter_components_counter_module"
Cohesion: 0.14
Nodes (16): Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon(), NewLockIcon(), NightField(), PasswordInput() (+8 more)

### Community 44 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 45 - "src/constants.ts"
Cohesion: 0.10
Nodes (38): FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer() (+30 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (61): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), faNum(), DeskItem, DeskShelf, Dropdown() (+53 more)

### Community 47 - "faNum"
Cohesion: 0.13
Nodes (19): ExitIcon(), Leave(), LogoutKey(), Sheet(), Toast, useDialog(), AnnounceSheet(), Entry (+11 more)

### Community 48 - "tehranDate"
Cohesion: 0.26
Nodes (11): tehranDate(), Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play() (+3 more)

### Community 49 - "DieCard.tsx"
Cohesion: 0.26
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 50 - "next"
Cohesion: 0.07
Nodes (49): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+41 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "EngineRoom.tsx"
Cohesion: 0.21
Nodes (14): setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf(), Lever() (+6 more)

### Community 55 - "security.ts"
Cohesion: 0.11
Nodes (46): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), DELETE() (+38 more)

### Community 56 - "menu/queries.ts"
Cohesion: 0.10
Nodes (25): ChoiceGroupVM, Menu, useFreshMenu(), DIET_TAGS, DietTag, Emblem, Ingredient, Ink (+17 more)

### Community 57 - "route.tsx"
Cohesion: 0.12
Nodes (22): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+14 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "site.ts"
Cohesion: 0.13
Nodes (18): GET(), revalidate, GET(), revalidate, robots(), pending, pingIndexNow(), send() (+10 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (22): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+14 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.15
Nodes (20): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+12 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "Shell.tsx"
Cohesion: 0.08
Nodes (44): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+36 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Surveys.ts"
Cohesion: 0.18
Nodes (10): formatSlug(), slugField(), MenuCategories, EMBLEMS, SKINS, common, options, questionBlocks (+2 more)

### Community 67 - "ShopWindow.tsx"
Cohesion: 0.13
Nodes (21): Pick, Shelf, Window, glide(), PageMap(), Part, sectionLabel(), Status (+13 more)

### Community 68 - "Voices.ts"
Cohesion: 0.16
Nodes (11): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+3 more)

### Community 69 - "engine/server.ts"
Cohesion: 0.23
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 70 - "passes.ts"
Cohesion: 0.17
Nodes (18): dynamic, POST(), dynamic, GET(), cleanFa(), SECURE_COOKIES, Claim, claimPass() (+10 more)

### Community 71 - "Tapes.tsx"
Cohesion: 0.17
Nodes (21): formatDayMonth(), Browse(), RowFace(), PhotoView(), seekVoice, setVoiceSteps(), toggleVoice(), Stage() (+13 more)

### Community 72 - "pwa.ts"
Cohesion: 0.31
Nodes (9): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+1 more)

### Community 73 - "tasks/actions.ts"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 74 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "faNum"
Cohesion: 0.05
Nodes (51): SurveysPage(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+43 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.11
Nodes (13): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, member-sessions (abi_member cookie, 180 days) (+5 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "payload.config.ts"
Cohesion: 0.07
Nodes (38): Item, MEALS, AnalyticsEvents, Authors, group, JournalCategories, Tags, closed (+30 more)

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
Cohesion: 0.15
Nodes (33): addMonths(), daysBetween(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), monthsRange(), toJalali(), toFaDigits() (+25 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (20): deviceOf(), dynamic, POST(), attribute(), QuestionShape, VOICE_MOODS, analyticsBatchSchema, analyticsEventSchema (+12 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "route.tsx"
Cohesion: 0.16
Nodes (16): asset(), Card, cardFor(), drawable(), GET(), Words(), AboutPage(), generateMetadata() (+8 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "persian.ts"
Cohesion: 0.21
Nodes (11): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), searchKey(), toLatinDigits() (+3 more)

### Community 91 - "Hall.ts"
Cohesion: 0.10
Nodes (18): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, Invite (+10 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "keys.ts"
Cohesion: 0.16
Nodes (12): guardFields(), rank(), ROOMS, KEY_NAMES, KeyHolder, KeyName, KEYS, LEGACY_ROLE_KEYS (+4 more)

### Community 96 - "realMenu.data.ts"
Cohesion: 0.15
Nodes (11): NEW, HOUR_RE, DINNER, REAL_MENU, RealCategory, RealItem, SYRUP, TASTE (+3 more)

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
Cohesion: 0.07
Nodes (45): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+37 more)

### Community 103 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (27): metadata, RecordPage(), uploadWithProgress(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+19 more)

### Community 107 - "track"
Cohesion: 0.16
Nodes (16): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), getSource(), optedOut() (+8 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "seed.ts"
Cohesion: 0.16
Nodes (16): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+8 more)

### Community 110 - "watch.ts"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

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

### Community 118 - "games/actions.ts"
Cohesion: 0.25
Nodes (14): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, joinBase() (+6 more)

### Community 119 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+7 more)

### Community 122 - "next"
Cohesion: 0.16
Nodes (6): metadata, metadata, revalidate, formatDate(), PostCard(), next

### Community 123 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (12): avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf(), pct() (+4 more)

### Community 124 - "SeasonFeature.tsx"
Cohesion: 0.23
Nodes (12): Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two() (+4 more)

### Community 125 - "Booth"
Cohesion: 0.12
Nodes (16): dynamic, metadata, VoicesRoom(), useAudio(), Booth(), decide(), moveOn(), saveDetails() (+8 more)

### Community 127 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "holds"
Cohesion: 0.15
Nodes (17): isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+9 more)

### Community 130 - "SailNav.tsx"
Cohesion: 0.06
Nodes (39): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), clockFa(), DAY_FA, hoursRows() (+31 more)

### Community 132 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 133 - "read.mjs"
Cohesion: 0.19
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 137 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 138 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 140 - "CupArt.tsx"
Cohesion: 0.32
Nodes (7): Bean(), Cube(), CupDiagram(), ING, Steam(), TasteMeter(), INGREDIENTS

### Community 142 - "login/page.tsx"
Cohesion: 0.50
Nodes (4): dynamic, LoginPage(), metadata, safeNext()

### Community 147 - "members/collections.ts"
Cohesion: 0.22
Nodes (8): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, PHOTO_MIME_TYPES

### Community 149 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 158 - "engine/sections.ts"
Cohesion: 0.14
Nodes (20): manifest(), lockAction(), SwitchResult, COUNTER_MODES, CounterMode, GUEST_MODES, GuestMode, MODE_LABEL (+12 more)

### Community 160 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 161 - "demo-voices.ts"
Cohesion: 0.18
Nodes (10): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+2 more)

### Community 166 - "boot.ts"
Cohesion: 0.26
Nodes (13): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, ensureEngine(), loadEngine() (+5 more)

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1080 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **36 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `[locale]/menu/page.tsx`, `Gramophone.tsx`, `SailNav.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `server-only`, `login/page.tsx`, `counter/actions.ts`, `TableRoom.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `tehranDate`, `[locale]/page.tsx`, `FlavorMap.tsx`, `[slug]/page/[n]/page.tsx`, `ItemSheet.tsx`, `engine/sections.ts`, `formatPrice`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `Stats.tsx`, `surveys/[slug]/page.tsx`, `payload.ts`, `views.tsx`, `apps_web_src_modules_counter_components_counter_module`, `[locale]/games/page.tsx`, `src/constants.ts`, `MenuDesk.tsx`, `tehranDate`, `DieCard.tsx`, `next`, `EngineRoom.tsx`, `security.ts`, `menu/queries.ts`, `route.tsx`, `site.ts`, `web/package.json`, `WaysTable.tsx`, `menu/route.ts`, `Shell.tsx`, `ShopWindow.tsx`, `engine/server.ts`, `passes.ts`, `Tapes.tsx`, `next.config.ts`, `(payload)/layout.tsx`, `route.tsx`, `SectionGate.tsx`, `state.ts`, `[locale]/layout.tsx`, `serverErrors.ts`, `RecordFlow.tsx`, `track`, `watch.ts`, `games/actions.ts`, `SurveyDesk.tsx`, `SeasonFeature.tsx`, `Booth`?**
  _High betweenness centrality (0.213) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `react` connect `apps_web_src_modules_counter_components_counter_module` to `[locale]/menu/page.tsx`, `Gramophone.tsx`, `Booth.tsx`, `SailNav.tsx`, `MusicRoom.tsx`, `journal/[slug]/page.tsx`, `Browse.tsx`, `games.ts`, `server-only`, `TableRoom.tsx`, `counter/actions.ts`, `PageLoading.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `tehranDate`, `[locale]/page.tsx`, `FlavorMap.tsx`, `PricesRoom.tsx`, `ItemSheet.tsx`, `formatPrice`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `Stats.tsx`, `payload.ts`, `views.tsx`, `trayStore.ts`, `src/constants.ts`, `MenuDesk.tsx`, `faNum`, `DieCard.tsx`, `next`, `EngineRoom.tsx`, `menu/queries.ts`, `route.tsx`, `web/package.json`, `WaysTable.tsx`, `Shell.tsx`, `ShopWindow.tsx`, `Tapes.tsx`, `faNum`, `Insights.tsx`, `(payload)/layout.tsx`, `route.tsx`, `Hall.ts`, `[locale]/layout.tsx`, `RecordFlow.tsx`, `track`, `watch.ts`, `SignboardRoom.tsx`, `SurveyDesk.tsx`, `SeasonFeature.tsx`?**
  _High betweenness centrality (0.158) - this node is a cross-community bridge._
- **Should `Booth.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10823311748381129 - nodes in this community are weakly interconnected._
- **Why does `@payloadcms/db-postgres` connect `@payloadcms/db-postgres` to `20261001_224607_v3_staff_keys.ts`, `TableRoom.tsx`, `20261003_204607_v5_seasonal_items.ts`, `20261004_151351_v7_voice_photos.ts`, `20261004_164725_v8_staff_photos.ts`, `20261013_041522_v17_tasks_key.ts`, `20261031_015029_v26a_cup_ingredients.ts`, `20261017_221037_v22_instagram_abicafebar.ts`, `20261003_212156_v6_home_sections.ts`, `20261013_041521_v16_staff_notes.ts`, `20261006_065057_v11_web_vitals.ts`, `20261006_192307_v12_voice_moods.ts`, `20261017_080213_v21_home_instagram.ts`, `20261013_053221_v18_engine_room.ts`, `20261029_115200_v25a_menu_emblems_tags.ts`, `20261004_191816_v9_menu_meals.ts`, `Stats.tsx`, `20261031_015100_v26_cup_layers.ts`, `web/package.json`, `Blue Card guest profile (کارت آبی)`, `Insights.tsx`, `payload.config.ts`, `realMenu.data.ts`, `migrations/index.ts`, `20260929_223055_initial.ts`, `seed.ts`, `watch.ts`, `20261006_233000_v13_game_passes.ts`, `20261002_131854_v4_counter_rooms.ts`, `20261028_010023_v24_voice_photo_shown.ts`, `20261020_225353_v23_card_skins.ts`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._