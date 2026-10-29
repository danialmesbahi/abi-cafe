# Graph Report - Abi Cafe  (2026-10-29)

## Corpus Check
- 516 files · ~312,082 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 88 file(s) not represented in the graph (top: .css 75, (none) 8, .example 2)

## Summary
- 3312 nodes · 9250 edges · 160 communities (129 shown, 31 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 107 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f0307306`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- menu/queries.ts
- Gramophone.tsx
- Booth.tsx
- instagramFeed.ts
- MusicRoom.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SiteFooter.tsx
- Stats.tsx
- dependencies
- games.ts
- TicketBooth.tsx
- home/data.ts
- [locale]/games/page.tsx
- tags.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- src/constants.ts
- PhoneCorner.tsx
- HarborHero.tsx
- ItemCard.tsx
- counter/actions.ts
- games/package.json
- PricesRoom.tsx
- seo.ts
- site.ts
- ItemSheet.tsx
- TodayBoard.tsx
- engine/page.tsx
- Dooz.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- اتاق‌ها (staff rooms, one per door)
- Surveys.ts
- instagramFeed.ts
- instagram.ts
- counter/actions.ts
- seed.ts
- payload.config.ts
- trayStore.ts
- SurveyDesk.tsx
- find.ts
- [locale]/page.tsx
- MenuDesk.tsx
- next
- InstagramShelf.tsx
- access.ts
- next
- members/collections.ts
- contracts/package.json
- compilerOptions
- Shelves.tsx
- security.ts
- MenuItems.ts
- route.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- import-music.ts
- demo-voices.ts
- web/package.json
- WaysTable.tsx
- menu/route.ts
- counter/page.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Tapes.tsx
- ShopWindow.tsx
- devDependencies
- HomeInstall.tsx
- tehranDate
- Dooz
- ref_vitest
- counter-music.spec.ts
- voice.spec.ts
- update.sh
- Composer.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- Insights.tsx
- Shell.tsx
- EngineRoom.tsx
- next.config.ts
- devDependencies
- passes.ts
- jalali.ts
- contracts/src/index.ts
- (payload)/layout.tsx
- views.tsx
- setup-password.sh
- tokens/package.json
- reports/data.ts
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- notes.ts
- importRealMenu
- state.ts
- Posts.ts
- Users.ts
- scripts
- serverErrors.ts
- RecordFlow.tsx
- route.tsx
- qr.ts
- track
- سرور آنلاین سایت (در حال ساخت)
- engine/sections.ts
- persian.ts
- off-menu-to-menu.ts
- shot.mjs
- SignboardRoom.tsx
- src/constants.ts
- install.sh
- dependencies
- @playwright/test
- scripts
- Architecture doc
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- keys.ts
- surveys/data.ts
- persian.ts
- engine/server.ts
- کار تیمی (Team workflow guide)
- SeasonFeature.tsx
- MyCard.tsx
- install-git-hooks.sh
- AGENTS.md
- cdn-mode.sh
- engine-setup.sh
- Hall.ts
- @payloadcms/db-postgres
- ref_path
- persianText.ts
- SheetSwipe.tsx
- tehranDate
- Booth
- reports/page.tsx
- SurveyResults.tsx
- menu/constants.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 164 edges
2. `next` - 128 edges
3. `toFaDigits()` - 115 edges
4. `react` - 106 edges
5. `faNum()` - 71 edges
6. `actor()` - 64 edges
7. `say()` - 59 edges
8. `payload` - 46 edges
9. `MenuDesk()` - 43 edges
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

## Communities (160 total, 31 thin omitted)

### Community 0 - "menu/queries.ts"
Cohesion: 0.12
Nodes (21): SkinPicker(), ChoiceGroupVM, DietTag, Ink, isSoldOut(), MenuItemVM, toChoicesVM(), toItemVM() (+13 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.06
Nodes (59): defaultLocale, useSitePath(), AnalyticsTracker(), setSource(), ARM, breathes(), Crate, Gramophone() (+51 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.11
Nodes (34): formatDuration(), Toast, useDialog(), RATES, useAudio(), VoiceAudio, Back(), Bars() (+26 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.06
Nodes (49): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+41 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.09
Nodes (37): clean(), reorderRecordsAction(), saveRecordAction(), setLiveAction(), Cover(), Deck(), Dots(), Incoming (+29 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (38): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+30 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.11
Nodes (54): generateStaticParams(), getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+46 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (29): ArticlePage(), authorLd(), generateMetadata(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN (+21 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.16
Nodes (17): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+9 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (41): centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door(), go() (+33 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.12
Nodes (31): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+23 more)

### Community 13 - "home/data.ts"
Cohesion: 0.13
Nodes (23): JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), toJalali(), SeasonSheet, fa(), LENGTHS, SeasonDraft (+15 more)

### Community 14 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 15 - "tags.ts"
Cohesion: 0.12
Nodes (29): fromFile(), empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4() (+21 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (18): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+10 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (33): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+25 more)

### Community 19 - "src/constants.ts"
Cohesion: 0.15
Nodes (20): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), Answers, Final(), Question(), Stage (+12 more)

### Community 20 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.23
Nodes (10): HarborHero(), HERO_ART, Daypart, daypartNow(), DAYPARTS, cx(), Key(), MenuKey() (+2 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.15
Nodes (27): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+19 more)

### Community 23 - "counter/actions.ts"
Cohesion: 0.19
Nodes (24): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+16 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (36): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+28 more)

### Community 26 - "seo.ts"
Cohesion: 0.18
Nodes (22): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+14 more)

### Community 27 - "site.ts"
Cohesion: 0.18
Nodes (17): robots(), AboutPage(), revalidate, JournalPage(), metadata, revalidate, MenuPage(), metadata (+9 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (26): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+18 more)

### Community 29 - "TodayBoard.tsx"
Cohesion: 0.14
Nodes (16): Sheet(), Board, BoardItem, AnnounceSheet(), Entry, Group, IDEAS, initial() (+8 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.16
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.20
Nodes (11): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+3 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.09
Nodes (36): HourGlyph(), HourPicks(), DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience() (+28 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.22
Nodes (7): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.13
Nodes (14): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room) (+6 more)

### Community 36 - "Surveys.ts"
Cohesion: 0.11
Nodes (16): formatSlug(), slugField(), Authors, group, JournalCategories, Tags, MenuCategories, EMBLEMS (+8 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.15
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 39 - "counter/actions.ts"
Cohesion: 0.12
Nodes (25): dynamic, MePage(), metadata, LoginResult, PasswordResult, Eye(), JsFlag(), ExitIcon() (+17 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "payload.config.ts"
Cohesion: 0.09
Nodes (23): Item, MEALS, closed, EngineLog, EngineRoom, MEDIA_KEYS, notifyVoiceTask, purgeAnalyticsTask (+15 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.11
Nodes (26): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, closeIcon (+18 more)

### Community 43 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (13): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+5 more)

### Community 44 - "find.ts"
Cohesion: 0.11
Nodes (25): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), NO_STATS, tehranDay (+17 more)

### Community 45 - "[locale]/page.tsx"
Cohesion: 0.15
Nodes (13): generateMetadata(), HomePage(), revalidate, SeasonPick, EMBLEM_ART, ON_GRAMOPHONE, getRecords(), RecordVM (+5 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (50): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), Dropdown(), HOURS, Option, QUARTERS (+42 more)

### Community 47 - "next"
Cohesion: 0.07
Nodes (29): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin, SiteLayout(), viewport (+21 more)

### Community 48 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 49 - "access.ts"
Cohesion: 0.15
Nodes (18): AnalyticsEvents, pausedKeys(), allow(), allowField(), holdsWorking(), isStaff(), nobody(), publishedOrStaff() (+10 more)

### Community 50 - "next"
Cohesion: 0.07
Nodes (52): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+44 more)

### Community 51 - "members/collections.ts"
Cohesion: 0.18
Nodes (9): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+1 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Shelves.tsx"
Cohesion: 0.27
Nodes (8): DeskItem, DeskShelf, fresh(), newOption(), ShelvesView(), pick(), remove(), save()

### Community 55 - "security.ts"
Cohesion: 0.10
Nodes (46): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+38 more)

### Community 56 - "MenuItems.ts"
Cohesion: 0.22
Nodes (7): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), DIET_TAGS, ITEM_STATUS

### Community 57 - "route.tsx"
Cohesion: 0.13
Nodes (19): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+11 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.14
Nodes (23): «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), DailyStats (nightly rollup of raw events), در آبی (blue door login) (+15 more)

### Community 59 - "import-music.ts"
Cohesion: 0.33
Nodes (6): ctx(), dirname, run(), sleeveImage(), MUSIC, dotenv

### Community 60 - "demo-voices.ts"
Cohesion: 0.13
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), brand, fs (+4 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.14
Nodes (21): FirstAsk(), HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS (+13 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.12
Nodes (26): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+18 more)

### Community 64 - "counter/page.tsx"
Cohesion: 0.10
Nodes (30): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+22 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Tapes.tsx"
Cohesion: 0.09
Nodes (43): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+35 more)

### Community 67 - "ShopWindow.tsx"
Cohesion: 0.17
Nodes (21): daysBetween(), getShelf(), idOf(), Pick, Shelf, thumb(), Window, glide() (+13 more)

### Community 68 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 69 - "HomeInstall.tsx"
Cohesion: 0.23
Nodes (10): tehranDayLine(), clock(), HomeInstall(), INSIDE, InstallPrompt, InstallState, subs, subscribe() (+2 more)

### Community 70 - "tehranDate"
Cohesion: 0.33
Nodes (6): relativeUrl(), tehranDate(), BoardCategory, BoardShelf, getBoard(), offSeason()

### Community 72 - "ref_vitest"
Cohesion: 0.24
Nodes (8): token(), until(), wait(), sign(), signGuestToken(), verifyGuestToken(), guestNameSchema, passClaimSchema

### Community 74 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "Composer.tsx"
Cohesion: 0.14
Nodes (24): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+16 more)

### Community 77 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.07
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "Shell.tsx"
Cohesion: 0.11
Nodes (22): CounterLayout(), metadata, viewport, dynamic, LoginPage(), metadata, safeNext(), dynamic (+14 more)

### Community 80 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 83 - "passes.ts"
Cohesion: 0.16
Nodes (19): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+11 more)

### Community 84 - "jalali.ts"
Cohesion: 0.19
Nodes (20): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+12 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (25): dynamic, POST(), metadata, revalidate, SurveysPage(), getOpenSurveys(), isSurveyOpen(), toPublicSurvey() (+17 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "views.tsx"
Cohesion: 0.18
Nodes (16): Desk, DeskCategory, BadgesView(), clamp(), Drag, FlavorView(), at(), Hours() (+8 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "reports/data.ts"
Cohesion: 0.14
Nodes (19): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+11 more)

### Community 91 - "Hall"
Cohesion: 0.21
Nodes (5): clear(), Guest, Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.18
Nodes (11): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+3 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "notes.ts"
Cohesion: 0.09
Nodes (35): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+27 more)

### Community 96 - "importRealMenu"
Cohesion: 0.47
Nodes (3): main(), up(), importRealMenu()

### Community 98 - "state.ts"
Cohesion: 0.23
Nodes (11): sectionOfPath(), guestModeNow(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL (+3 more)

### Community 99 - "Posts.ts"
Cohesion: 0.20
Nodes (10): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+2 more)

### Community 100 - "Users.ts"
Cohesion: 0.18
Nodes (12): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+4 more)

### Community 101 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 103 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (35): metadata, RecordPage(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport (+27 more)

### Community 104 - "route.tsx"
Cohesion: 0.10
Nodes (29): asset(), Card, cardFor(), drawable(), GET(), Words(), GET(), revalidate (+21 more)

### Community 105 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 107 - "track"
Cohesion: 0.23
Nodes (11): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+3 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "engine/sections.ts"
Cohesion: 0.17
Nodes (20): manifest(), bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), CounterMode, DEFAULT_MODES (+12 more)

### Community 110 - "persian.ts"
Cohesion: 0.18
Nodes (12): FlavorMap(), FRESH, Marks(), Pen(), Props, Step, still(), STRONG (+4 more)

### Community 111 - "off-menu-to-menu.ts"
Cohesion: 0.60
Nodes (3): OFF_MENU, ctx(), main()

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 114 - "src/constants.ts"
Cohesion: 0.09
Nodes (24): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, MOOD_ORDER, MOOD_TAPE (+16 more)

### Community 116 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 117 - "@playwright/test"
Cohesion: 0.09
Nodes (14): pages, OWNED, codes, phone(), tag, adminApi(), BASE, isOn() (+6 more)

### Community 118 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 119 - "Architecture doc"
Cohesion: 0.14
Nodes (10): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, i18n / RTL (Persian default locale, clean URLs, logical properties), S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants) (+2 more)

### Community 121 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 122 - "keys.ts"
Cohesion: 0.08
Nodes (48): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, guardFields() (+40 more)

### Community 124 - "surveys/data.ts"
Cohesion: 0.22
Nodes (13): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+5 more)

### Community 125 - "persian.ts"
Cohesion: 0.24
Nodes (9): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), toLatinDigits(), weekday (+1 more)

### Community 126 - "engine/server.ts"
Cohesion: 0.19
Nodes (21): device(), engineConfigured(), engineOwner(), engineSession(), ensureEngine(), loadEngine(), lockEngine(), log() (+13 more)

### Community 127 - "کار تیمی (Team workflow guide)"
Cohesion: 0.17
Nodes (11): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod), کار تیمی (Team workflow guide) (+3 more)

### Community 129 - "SeasonFeature.tsx"
Cohesion: 0.21
Nodes (16): toFaDigits(), SeasonCard(), useNow(), Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), seasonRowClass (+8 more)

### Community 130 - "MyCard.tsx"
Cohesion: 0.08
Nodes (31): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+23 more)

### Community 138 - "Hall.ts"
Cohesion: 0.33
Nodes (5): GuestT, HallState, Invite, GAMES, @colyseus/schema

### Community 158 - "ref_path"
Cohesion: 0.09
Nodes (16): vite-tsconfig-paths, args, { chromium }, dir, path, repo, startLandscape, startModel (+8 more)

### Community 160 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 161 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 164 - "tehranDate"
Cohesion: 0.27
Nodes (9): SignView(), setAnnouncementAction(), setOptionOutAction(), setOutAction(), setSpecialAction(), TodayBoard(), announce(), setSpecial() (+1 more)

### Community 167 - "Booth"
Cohesion: 0.22
Nodes (8): Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo(), byDay()

### Community 169 - "reports/page.tsx"
Cohesion: 0.29
Nodes (8): dynamic, metadata, ReportsRoom(), rangeOf(), RANGES, ViewKey, viewOf(), VIEWS

### Community 170 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 171 - "menu/constants.ts"
Cohesion: 0.11
Nodes (19): Bean(), Cube(), CupDiagram(), ING, TasteMeter(), Emblem, Ingredient, INGREDIENTS (+11 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1040 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **31 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Gramophone.tsx`, `MyCard.tsx`, `SeasonFeature.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `Stats.tsx`, `TicketBooth.tsx`, `[locale]/games/page.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `PhoneCorner.tsx`, `HarborHero.tsx`, `ItemCard.tsx`, `counter/actions.ts`, `seo.ts`, `site.ts`, `ItemSheet.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `tehranDate`, `counter/actions.ts`, `reports/page.tsx`, `trayStore.ts`, `SurveyDesk.tsx`, `[locale]/page.tsx`, `MenuDesk.tsx`, `InstagramShelf.tsx`, `next`, `route.tsx`, `web/package.json`, `WaysTable.tsx`, `menu/route.ts`, `counter/page.tsx`, `Tapes.tsx`, `ShopWindow.tsx`, `Shell.tsx`, `EngineRoom.tsx`, `next.config.ts`, `passes.ts`, `contracts/src/index.ts`, `(payload)/layout.tsx`, `views.tsx`, `SectionGate.tsx`, `notes.ts`, `state.ts`, `serverErrors.ts`, `RecordFlow.tsx`, `route.tsx`, `track`, `engine/sections.ts`, `persian.ts`, `keys.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.216) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `menu/queries.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12315270935960591 - nodes in this community are weakly interconnected._
- **Why does `react` connect `trayStore.ts` to `Gramophone.tsx`, `Booth.tsx`, `MyCard.tsx`, `MusicRoom.tsx`, `SeasonFeature.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `Stats.tsx`, `games.ts`, `TicketBooth.tsx`, `home/data.ts`, `PageLoading.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `PhoneCorner.tsx`, `HarborHero.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `ItemSheet.tsx`, `TodayBoard.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `SheetSwipe.tsx`, `counter/actions.ts`, `SurveyResults.tsx`, `SurveyDesk.tsx`, `[locale]/page.tsx`, `MenuDesk.tsx`, `next`, `next`, `Shelves.tsx`, `route.tsx`, `web/package.json`, `WaysTable.tsx`, `counter/page.tsx`, `Tapes.tsx`, `ShopWindow.tsx`, `HomeInstall.tsx`, `Composer.tsx`, `Insights.tsx`, `Shell.tsx`, `EngineRoom.tsx`, `(payload)/layout.tsx`, `views.tsx`, `notes.ts`, `RecordFlow.tsx`, `route.tsx`, `track`, `persian.ts`, `SignboardRoom.tsx`, `keys.ts`?**
  _High betweenness centrality (0.158) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0627027027027027 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `menu/queries.ts`, `MusicRoom.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `TicketBooth.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `counter/actions.ts`, `PricesRoom.tsx`, `seo.ts`, `engine/page.tsx`, `tehranDate`, `find.ts`, `[locale]/page.tsx`, `next`, `security.ts`, `route.tsx`, `Tapes.tsx`, `ShopWindow.tsx`, `tehranDate`, `Shell.tsx`, `passes.ts`, `contracts/src/index.ts`, `reports/data.ts`, `notes.ts`, `route.tsx`, `SignboardRoom.tsx`, `keys.ts`, `surveys/data.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.053) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._