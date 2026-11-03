# Graph Report - Abi Cafe  (2026-11-03)

## Corpus Check
- 541 files · ~324,734 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 90 file(s) not represented in the graph (top: .css 77, (none) 8, .example 2)

## Summary
- 3442 nodes · 9680 edges · 169 communities (131 shown, 38 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 109 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7ac10eb0`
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
- react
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
- site.ts
- MenuExperience.tsx
- games/package.json
- PricesRoom.tsx
- [slug]/page/[n]/page.tsx
- contracts/src/index.ts
- ItemSheet.tsx
- scripts
- formatPrice
- Hall.ts
- MenuHero.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- PhoneCorner.tsx
- Stats.tsx
- instagramFeed.ts
- SurveyRunner.tsx
- instagram.ts
- payload.ts
- views.tsx
- trayStore.ts
- apps_web_src_modules_counter_components_counter_module
- [locale]/games/page.tsx
- src/constants.ts
- MenuDesk.tsx
- TodayBoard.tsx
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
- payload
- ShopWindow.tsx
- Voices.ts
- engine/server.ts
- reports/data.ts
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
- devDependencies
- اتاق‌ها (staff rooms, one per door)
- jalali.ts
- codes.ts
- (payload)/layout.tsx
- [locale]/menu/page.tsx
- setup-password.sh
- tokens/package.json
- persian.ts
- Hall.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- keys.ts
- counter/page.tsx
- migrations/index.ts
- state.ts
- ref_path
- scripts
- [locale]/layout.tsx
- serverErrors.ts
- surveys/data.ts
- HomeInstall.tsx
- AGENTS.md
- SailNav.tsx
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- watch.ts
- config.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- SignboardRoom.tsx
- install.sh
- globals.ts
- @playwright/test
- server-only
- کار تیمی (Team workflow guide)
- SurveyResults.tsx
- fonts.ts
- SurveyDesk.tsx
- SheetSwipe.tsx
- SeasonLayer.tsx
- voice.spec.ts
- ipad.cjs
- sfx.ts
- holds
- SiteFooter.tsx
- install-git-hooks.sh
- inkCenter.ts
- watch.ts
- cdn-mode.sh
- engine-setup.sh
- Morning daily job (archive board, expire sold-out, roll up stats)
- tokens/src/index.ts
- shortCaption
- Never invent café facts (prices, address, hours)
- @payloadcms/db-postgres
- engine/sections.ts
- persianText.ts
- demo-voices.ts
- loadEngine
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

## Communities (169 total, 38 thin omitted)

### Community 0 - "[locale]/menu/page.tsx"
Cohesion: 0.31
Nodes (12): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, ItemPage(), TAG_LABEL, findItem(), itemPath() (+4 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.07
Nodes (52): formatDuration(), len(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details (+44 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.08
Nodes (39): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+31 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.09
Nodes (45): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction() (+37 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (35): dynamic, POST(), dynamic, MePage(), metadata, codeHashOf(), CodeResult, CONSENT_VERSION (+27 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (60): getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+52 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (24): ArticlePage(), authorLd(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar(), BackIcon() (+16 more)

### Community 8 - "react"
Cohesion: 0.12
Nodes (15): CounterLayout(), metadata, viewport, swUrl(), BadgeContext, Badges, FrameGate(), AppFeel() (+7 more)

### Community 9 - "tags.ts"
Cohesion: 0.13
Nodes (26): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), single() (+18 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.09
Nodes (36): Invite, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+28 more)

### Community 12 - "server-only"
Cohesion: 0.17
Nodes (17): at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip(), QrGlyph(), Showcase() (+9 more)

### Community 13 - "Posts.ts"
Cohesion: 0.14
Nodes (14): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+6 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.09
Nodes (38): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), Drizzle, getTables() (+30 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.10
Nodes (46): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), badgesAction(), createPersonAction() (+38 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (19): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+11 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (34): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+26 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.08
Nodes (35): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, MyCard() (+27 more)

### Community 20 - "tehranDate"
Cohesion: 0.09
Nodes (31): dynamic, metadata, TasksPage(), Body(), ForYou(), mark(), markNoteAction(), Kind (+23 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (20): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, HarborHero(), HERO_ART, HomeFlow(), SpotlightWall() (+12 more)

### Community 22 - "site.ts"
Cohesion: 0.14
Nodes (16): robots(), AboutPage(), revalidate, metadata, revalidate, pending, pingIndexNow(), send() (+8 more)

### Community 23 - "MenuExperience.tsx"
Cohesion: 0.07
Nodes (50): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+42 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (34): PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices, roundTo() (+26 more)

### Community 26 - "[slug]/page/[n]/page.tsx"
Cohesion: 0.14
Nodes (28): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+20 more)

### Community 27 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (24): token(), until(), wait(), states, ANALYTICS_EVENTS, VOICE_MOODS, sign(), signGuestToken() (+16 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.07
Nodes (48): toFaDigits(), Bean(), Cube(), CupDiagram(), ING, Steam(), TasteMeter(), useDragRail() (+40 more)

### Community 29 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 30 - "formatPrice"
Cohesion: 0.16
Nodes (25): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+17 more)

### Community 31 - "Hall.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "MenuHero.tsx"
Cohesion: 0.24
Nodes (6): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote(), react-dom

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (12): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+4 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "PhoneCorner.tsx"
Cohesion: 0.08
Nodes (33): Cassette(), BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE (+25 more)

### Community 36 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.17
Nodes (19): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramPost, InstagramPostKind (+11 more)

### Community 38 - "SurveyRunner.tsx"
Cohesion: 0.09
Nodes (31): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSource() (+23 more)

### Community 39 - "instagram.ts"
Cohesion: 0.18
Nodes (16): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+8 more)

### Community 40 - "payload.ts"
Cohesion: 0.11
Nodes (28): asMedia(), MediaLike, ORIGIN, relativeUrl(), Sheet, DeskImage, getDesk(), toDeskImage() (+20 more)

### Community 41 - "views.tsx"
Cohesion: 0.19
Nodes (14): Desk, DeskCategory, BadgesView(), clamp(), Drag, FlavorView(), at(), ink() (+6 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.19
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "apps_web_src_modules_counter_components_counter_module"
Cohesion: 0.10
Nodes (32): dynamic, MePage(), metadata, changePasswordAction(), LoginResult, PasswordResult, photoIdOf(), removePhotoAction() (+24 more)

### Community 44 - "[locale]/games/page.tsx"
Cohesion: 0.16
Nodes (16): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+8 more)

### Community 45 - "src/constants.ts"
Cohesion: 0.08
Nodes (45): metadata, RecordPage(), flush(), flushTrack(), optedOut(), queue, sessionId(), track() (+37 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (63): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), faNum(), DeskItem, DeskShelf, Dropdown() (+55 more)

### Community 47 - "TodayBoard.tsx"
Cohesion: 0.09
Nodes (32): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Sheet() (+24 more)

### Community 48 - "tehranDate"
Cohesion: 0.27
Nodes (9): tehranDate(), Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play() (+1 more)

### Community 49 - "DieCard.tsx"
Cohesion: 0.26
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 50 - "next"
Cohesion: 0.07
Nodes (50): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+42 more)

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
Nodes (47): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), DELETE() (+39 more)

### Community 56 - "menu/queries.ts"
Cohesion: 0.07
Nodes (33): NEW, SkinPicker(), ChoiceGroupVM, DietTag, Emblem, HOUR_RE, Ingredient, Ink (+25 more)

### Community 57 - "route.tsx"
Cohesion: 0.13
Nodes (18): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+10 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (16): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "site.ts"
Cohesion: 0.20
Nodes (11): GET(), revalidate, GET(), revalidate, NOT_TO_CONFUSE, TYPED_NAMES, hoursLine(), llmsText() (+3 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.14
Nodes (21): FirstAsk(), HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS (+13 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.15
Nodes (18): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+10 more)

### Community 64 - "Shell.tsx"
Cohesion: 0.14
Nodes (27): dynamic, LoginPage(), metadata, safeNext(), useBadges(), Now, nowInTehran(), onHover (+19 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "payload"
Cohesion: 0.11
Nodes (22): href(), formatSlug(), slugField(), JOURNAL_LISTS, revalidateSite(), warmPage(), Authors, group (+14 more)

### Community 67 - "ShopWindow.tsx"
Cohesion: 0.13
Nodes (25): daysBetween(), getShelf(), idOf(), Pick, SeasonSheet, Shelf, thumb(), Window (+17 more)

### Community 68 - "Voices.ts"
Cohesion: 0.15
Nodes (12): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+4 more)

### Community 69 - "engine/server.ts"
Cohesion: 0.23
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 70 - "reports/data.ts"
Cohesion: 0.12
Nodes (22): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+14 more)

### Community 71 - "Tapes.tsx"
Cohesion: 0.10
Nodes (39): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+31 more)

### Community 72 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 73 - "tasks/actions.ts"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 74 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "Composer.tsx"
Cohesion: 0.11
Nodes (26): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove(), save() (+18 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.10
Nodes (15): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+7 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "payload.config.ts"
Cohesion: 0.09
Nodes (20): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), Item, MEALS, AnalyticsEvents, closed, EngineLog, EngineRoom, MEDIA_KEYS (+12 more)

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
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 84 - "jalali.ts"
Cohesion: 0.12
Nodes (41): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+33 more)

### Community 85 - "codes.ts"
Cohesion: 0.30
Nodes (9): deviceOf(), dynamic, POST(), cachedStates(), forgetTableCodes(), keepStates(), attribute(), tableStates() (+1 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "[locale]/menu/page.tsx"
Cohesion: 0.15
Nodes (23): asset(), Card, cardFor(), drawable(), GET(), Words(), generateMetadata(), MEAL_LABEL (+15 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, toLatinDigits(), weekday, slugify()

### Community 91 - "Hall.ts"
Cohesion: 0.15
Nodes (10): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, GAMES (+2 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.18
Nodes (11): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+3 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "keys.ts"
Cohesion: 0.13
Nodes (18): SECURE_COOKIES, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL (+10 more)

### Community 96 - "counter/page.tsx"
Cohesion: 0.14
Nodes (17): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+9 more)

### Community 98 - "state.ts"
Cohesion: 0.21
Nodes (13): sectionOfPath(), counterModeNow(), guestModeNow(), modesNow(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS (+5 more)

### Community 99 - "ref_path"
Cohesion: 0.08
Nodes (14): DRAWN, vite-tsconfig-paths, brand, fs, out, path, sharp, waves (+6 more)

### Community 100 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 101 - "[locale]/layout.tsx"
Cohesion: 0.14
Nodes (16): generateMetadata(), SiteLayout(), viewport, metadata, NotFound(), isLocale(), cafeJsonLd(), websiteJsonLd() (+8 more)

### Community 103 - "surveys/data.ts"
Cohesion: 0.19
Nodes (16): getNotebook(), NoteSurvey, toDraft(), aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow (+8 more)

### Community 104 - "HomeInstall.tsx"
Cohesion: 0.19
Nodes (12): tehranDayLine(), clock(), HomeInstall(), INSIDE, InstallApp(), LABEL, InstallPrompt, InstallState (+4 more)

### Community 107 - "SailNav.tsx"
Cohesion: 0.17
Nodes (12): useSitePath(), AnalyticsTracker(), setSource(), HeaderShell(), NAV, NavKey, Move, MOVES (+4 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "seed.ts"
Cohesion: 0.14
Nodes (19): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+11 more)

### Community 110 - "watch.ts"
Cohesion: 0.18
Nodes (11): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+3 more)

### Community 111 - "config.ts"
Cohesion: 0.23
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 112 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (34): saveSignboardAction(), Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin() (+26 more)

### Community 116 - "globals.ts"
Cohesion: 0.27
Nodes (6): guardFields(), allowField(), MenuChoices, group, HomePage, SiteSettings

### Community 117 - "@playwright/test"
Cohesion: 0.08
Nodes (14): pages, stamp, OWNED, codes, phone(), tag, adminApi(), BASE (+6 more)

### Community 118 - "server-only"
Cohesion: 0.12
Nodes (29): dynamic, GET(), issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf() (+21 more)

### Community 119 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 121 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 122 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 123 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (13): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+5 more)

### Community 124 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 126 - "voice.spec.ts"
Cohesion: 0.40
Nodes (4): call(), created, photoFile, speak()

### Community 127 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "holds"
Cohesion: 0.12
Nodes (23): GamePasses, allow(), holdsWorking(), isStaff(), nobody(), publishedOrStaff(), staffField(), userOf() (+15 more)

### Community 130 - "SiteFooter.tsx"
Cohesion: 0.24
Nodes (13): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+5 more)

### Community 132 - "inkCenter.ts"
Cohesion: 0.24
Nodes (13): Fit, inkOf(), boxOf(), centerInk(), inkBox(), inkWorker(), inWorker(), keep() (+5 more)

### Community 133 - "watch.ts"
Cohesion: 0.50
Nodes (4): Drizzle, getWatch(), num(), Row

### Community 137 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 138 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 140 - "shortCaption"
Cohesion: 0.50
Nodes (4): InstagramFeed, shortCaption(), INSTAGRAM_SAMPLE, post()

### Community 158 - "engine/sections.ts"
Cohesion: 0.20
Nodes (17): manifest(), bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), CounterMode, DEFAULT_MODES (+9 more)

### Community 160 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 161 - "demo-voices.ts"
Cohesion: 0.17
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+4 more)

### Community 166 - "loadEngine"
Cohesion: 0.60
Nodes (5): ensureEngine(), loadEngine(), readStoredModes(), writeMode(), snapshot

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1083 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **38 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `[locale]/menu/page.tsx`, `Gramophone.tsx`, `SiteFooter.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `react`, `server-only`, `TableRoom.tsx`, `counter/actions.ts`, `WritingDesk.tsx`, `MyCard.tsx`, `tehranDate`, `[locale]/page.tsx`, `site.ts`, `MenuExperience.tsx`, `[slug]/page/[n]/page.tsx`, `ItemSheet.tsx`, `engine/sections.ts`, `formatPrice`, `MenuHero.tsx`, `PhoneCorner.tsx`, `Stats.tsx`, `SurveyRunner.tsx`, `payload.ts`, `views.tsx`, `apps_web_src_modules_counter_components_counter_module`, `[locale]/games/page.tsx`, `src/constants.ts`, `MenuDesk.tsx`, `tehranDate`, `DieCard.tsx`, `EngineRoom.tsx`, `security.ts`, `web/package.json`, `WaysTable.tsx`, `Shell.tsx`, `payload`, `ShopWindow.tsx`, `engine/server.ts`, `Tapes.tsx`, `next.config.ts`, `(payload)/layout.tsx`, `[locale]/menu/page.tsx`, `SectionGate.tsx`, `counter/page.tsx`, `state.ts`, `[locale]/layout.tsx`, `serverErrors.ts`, `SailNav.tsx`, `watch.ts`, `config.ts`, `SignboardRoom.tsx`, `server-only`, `fonts.ts`, `SurveyDesk.tsx`?**
  _High betweenness centrality (0.220) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `[locale]/menu/page.tsx`, `Gramophone.tsx`, `Booth.tsx`, `SiteFooter.tsx`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `games.ts`, `server-only`, `TableRoom.tsx`, `counter/actions.ts`, `PageLoading.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `tehranDate`, `[locale]/page.tsx`, `MenuExperience.tsx`, `PricesRoom.tsx`, `ItemSheet.tsx`, `formatPrice`, `MenuHero.tsx`, `PhoneCorner.tsx`, `Stats.tsx`, `SurveyRunner.tsx`, `views.tsx`, `trayStore.ts`, `apps_web_src_modules_counter_components_counter_module`, `[locale]/games/page.tsx`, `src/constants.ts`, `MenuDesk.tsx`, `TodayBoard.tsx`, `DieCard.tsx`, `EngineRoom.tsx`, `route.tsx`, `web/package.json`, `WaysTable.tsx`, `Shell.tsx`, `ShopWindow.tsx`, `Tapes.tsx`, `Composer.tsx`, `Insights.tsx`, `(payload)/layout.tsx`, `[locale]/layout.tsx`, `HomeInstall.tsx`, `SailNav.tsx`, `watch.ts`, `SignboardRoom.tsx`, `SurveyResults.tsx`, `SurveyDesk.tsx`, `SheetSwipe.tsx`, `SeasonLayer.tsx`?**
  _High betweenness centrality (0.150) - this node is a cross-community bridge._
- **Should `Booth.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06892010535557506 - nodes in this community are weakly interconnected._
- **Why does `toFaDigits()` connect `ItemSheet.tsx` to `[locale]/menu/page.tsx`, `Gramophone.tsx`, `Booth.tsx`, `SiteFooter.tsx`, `journal/[slug]/page.tsx`, `server-only`, `MyCard.tsx`, `site.ts`, `MenuExperience.tsx`, `[slug]/page/[n]/page.tsx`, `formatPrice`, `PhoneCorner.tsx`, `SurveyRunner.tsx`, `views.tsx`, `trayStore.ts`, `apps_web_src_modules_counter_components_counter_module`, `[locale]/games/page.tsx`, `src/constants.ts`, `MenuDesk.tsx`, `tehranDate`, `WaysTable.tsx`, `Shell.tsx`, `ShopWindow.tsx`, `reports/data.ts`, `Tapes.tsx`, `Composer.tsx`, `jalali.ts`, `[locale]/menu/page.tsx`, `persian.ts`, `watch.ts`, `SignboardRoom.tsx`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._