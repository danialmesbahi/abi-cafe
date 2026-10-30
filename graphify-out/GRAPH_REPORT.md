# Graph Report - abi-cafe  (2026-10-30)

## Corpus Check
- 515 files · ~313,526 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 87 file(s) not represented in the graph (top: .css 75, (none) 8, .example 2)

## Summary
- 3317 nodes · 9274 edges · 159 communities (128 shown, 31 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 107 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `13c13d84`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- today/page.tsx
- Gramophone.tsx
- Booth.tsx
- preview-main.mjs
- MusicRoom.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- toFaDigits
- Stats.tsx
- dependencies
- games.ts
- server-only
- season.ts
- passes.ts
- tags.ts
- compilerOptions
- PageLoading
- WritingDesk.tsx
- find.ts
- PhoneCorner.tsx
- [locale]/page.tsx
- ItemRow.tsx
- session.ts
- games/package.json
- PricesRoom.tsx
- seo.ts
- [locale]/layout.tsx
- ItemSheet.tsx
- ref_vitest
- surveys/data.ts
- Dooz.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- SurveyRunner.tsx
- react
- instagramFeed.ts
- instagram.ts
- apps_web_src_modules_counter_components_counter_module
- menu/queries.ts
- holds
- trayStore.ts
- surveys-and-seo.test.ts
- Browse.tsx
- scripts
- MenuDesk.tsx
- TodayBoard.tsx
- InstagramShelf.tsx
- VoiceRecorder.tsx
- next
- payload.config.ts
- contracts/package.json
- compilerOptions
- menu/data.ts
- security.ts
- seed.ts
- route.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- read.mjs
- ref_path
- web/package.json
- HomeAsk.tsx
- menu/route.ts
- Shell.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- surveys/queries.ts
- ShopWindow.tsx
- Voices.ts
- devDependencies
- اتاق‌ها (staff rooms, one per door)
- counter/page.tsx
- pwa.ts
- config.ts
- qr.ts
- update.sh
- faNum
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- [locale]/games/page.tsx
- watch.ts
- next.config.ts
- devDependencies
- Booth
- WaysTable.tsx
- contracts/src/index.ts
- (payload)/layout.tsx
- views.tsx
- setup-password.sh
- tokens/package.json
- demo-voices.ts
- Hall
- backup.sh
- SectionGate
- ping/route.ts
- notes.ts
- ipad.cjs
- @payloadcms/db-postgres
- state.ts
- src/constants.ts
- Dooz
- scripts
- track
- RecordFlow.tsx
- llms.ts
- Hall.ts
- SailNav.tsx
- سرور آنلاین سایت (در حال ساخت)
- engine/server.ts
- FlavorMap.tsx
- DieCard.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- SignboardRoom.tsx
- tokens/src/index.ts
- install.sh
- dependencies
- @playwright/test
- fonts.ts
- Architecture doc
- games.spec.ts
- SheetSwipe.tsx
- kit.tsx
- ErrorWatch.tsx
- voice.spec.ts
- persian.ts
- voices/constants.ts
- کار تیمی (Team workflow guide)
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- SeasonLayer.tsx
- MyCard.tsx
- install-git-hooks.sh
- cdn-mode.sh
- engine-setup.sh
- [locale]/menu/page.tsx
- migrations/index.ts
- Morning daily job (archive board, expire sold-out, roll up stats)
- realMenu.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 164 edges
2. `next` - 128 edges
3. `toFaDigits()` - 115 edges
4. `react` - 106 edges
5. `faNum()` - 71 edges
6. `actor()` - 64 edges
7. `say()` - 59 edges
8. `payload` - 45 edges
9. `MenuDesk()` - 43 edges
10. `holds()` - 38 edges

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

## Communities (159 total, 31 thin omitted)

### Community 0 - "today/page.tsx"
Cohesion: 0.14
Nodes (15): dynamic, metadata, TodayRoom(), tehranDayLine(), clock(), HomeInstall(), INSIDE, InstallApp() (+7 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.10
Nodes (36): formatDuration(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton() (+28 more)

### Community 3 - "preview-main.mjs"
Cohesion: 0.12
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (41): clean(), reorderRecordsAction(), saveRecordAction(), setLiveAction(), Cover(), Deck(), Dots(), Incoming (+33 more)

### Community 5 - "members/server.ts"
Cohesion: 0.07
Nodes (43): dynamic, MePage(), metadata, codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf() (+35 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.09
Nodes (63): generateStaticParams(), getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+55 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.12
Nodes (24): ArticlePage(), authorLd(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN, relativeUrl() (+16 more)

### Community 8 - "toFaDigits"
Cohesion: 0.15
Nodes (20): metadata, revalidate, SurveysPage(), toFaDigits(), clockFa(), DAY_FA, hoursRows(), FooterRoom() (+12 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.08
Nodes (48): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+40 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (42): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+34 more)

### Community 12 - "server-only"
Cohesion: 0.11
Nodes (33): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+25 more)

### Community 13 - "season.ts"
Cohesion: 0.10
Nodes (42): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+34 more)

### Community 14 - "passes.ts"
Cohesion: 0.11
Nodes (26): dynamic, MISSES, dynamic, POST(), dynamic, GET(), cleanFa(), clean() (+18 more)

### Community 15 - "tags.ts"
Cohesion: 0.13
Nodes (26): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), single() (+18 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.11
Nodes (18): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+10 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.08
Nodes (44): dynamic, JournalRoom(), metadata, LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block (+36 more)

### Community 19 - "find.ts"
Cohesion: 0.12
Nodes (23): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Findable (+15 more)

### Community 20 - "PhoneCorner.tsx"
Cohesion: 0.09
Nodes (41): formatDayMonth(), RowFace(), BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt() (+33 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (20): generateMetadata(), HomePage(), revalidate, SeasonFeature(), HarborHero(), HERO_ART, HomeFlow(), Slotted (+12 more)

### Community 22 - "ItemRow.tsx"
Cohesion: 0.12
Nodes (30): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, Choosable, defaultPicks(), needsChoice() (+22 more)

### Community 23 - "session.ts"
Cohesion: 0.06
Nodes (69): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), dynamic, metadata, dynamic, KeysPage(), metadata, forgetRate(), ActionResult (+61 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (38): getPriceBook(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing() (+30 more)

### Community 26 - "seo.ts"
Cohesion: 0.15
Nodes (22): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+14 more)

### Community 27 - "[locale]/layout.tsx"
Cohesion: 0.15
Nodes (13): generateMetadata(), SiteLayout(), viewport, isLocale(), websiteJsonLd(), OG_IMAGE, KEPT, WebVitals() (+5 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.10
Nodes (32): choiceRows(), pickOf(), Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon() (+24 more)

### Community 29 - "ref_vitest"
Cohesion: 0.15
Nodes (11): token(), until(), wait(), getMenu, fakeReq(), revalidateSite, runAfterChange(), sign() (+3 more)

### Community 30 - "surveys/data.ts"
Cohesion: 0.17
Nodes (17): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), Bar(), fa(), MOOD_FA (+9 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.09
Nodes (35): HourGlyph(), HourPicks(), DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MenuExperience() (+27 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.18
Nodes (9): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+1 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "SurveyRunner.tsx"
Cohesion: 0.22
Nodes (12): FirstAsk(), Answers, Final(), Stage, ASKABLE, handOffFirstAnswer(), SavedSurvey, surveyDoneKey() (+4 more)

### Community 36 - "react"
Cohesion: 0.16
Nodes (12): CounterLayout(), metadata, viewport, swUrl(), AppFeel(), isWords(), KeyMagnet(), busy() (+4 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 39 - "apps_web_src_modules_counter_components_counter_module"
Cohesion: 0.14
Nodes (18): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, Eye(), JsFlag() (+10 more)

### Community 40 - "menu/queries.ts"
Cohesion: 0.07
Nodes (38): SkinPicker(), ChoiceGroupVM, SeasonPick, Menu, DietTag, Emblem, EMBLEM_ART, HOUR_RE (+30 more)

### Community 41 - "holds"
Cohesion: 0.09
Nodes (26): SECURE_COOKIES, isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+18 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.19
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "surveys-and-seo.test.ts"
Cohesion: 0.17
Nodes (11): Embed(), parseEmbed(), Provider, BlockNode, converters(), FigureFields, GalleryFields, QAFields (+3 more)

### Community 44 - "Browse.tsx"
Cohesion: 0.17
Nodes (19): Browse(), Finding, START, playCounts(), PublicVoice, anyHeard(), CALM, inSection() (+11 more)

### Community 45 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (49): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), blank(), CategoryEditor(), Filters, GAPS (+41 more)

### Community 47 - "TodayBoard.tsx"
Cohesion: 0.12
Nodes (20): Sheet(), Board, BoardCategory, BoardItem, BoardShelf, getBoard(), AnnounceSheet(), Entry (+12 more)

### Community 48 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 49 - "VoiceRecorder.tsx"
Cohesion: 0.22
Nodes (16): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+8 more)

### Community 50 - "next"
Cohesion: 0.08
Nodes (42): ClosedRoom(), dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic (+34 more)

### Community 51 - "payload.config.ts"
Cohesion: 0.05
Nodes (68): Item, MEALS, href(), onRequestError(), guardFields(), formatSlug(), slugField(), bumpLive() (+60 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "menu/data.ts"
Cohesion: 0.20
Nodes (11): Desk, DeskCategory, DeskItem, DeskShelf, fresh(), newOption(), ShelvesView(), pick() (+3 more)

### Community 55 - "security.ts"
Cohesion: 0.10
Nodes (46): deviceOf(), dynamic, POST(), POST(), dynamic, POST(), dynamic, POST() (+38 more)

### Community 56 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), run() (+5 more)

### Community 57 - "route.tsx"
Cohesion: 0.11
Nodes (27): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+19 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "read.mjs"
Cohesion: 0.19
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 60 - "ref_path"
Cohesion: 0.10
Nodes (13): vite-tsconfig-paths, brand, fs, out, path, sharp, waves, { chromium } (+5 more)

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 62 - "HomeAsk.tsx"
Cohesion: 0.25
Nodes (10): HomeAsk(), instaWay(), Way, isAskable(), googleMapsReview(), instagramDm(), MAP_HOSTS, MapPlace (+2 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.20
Nodes (15): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+7 more)

### Community 64 - "Shell.tsx"
Cohesion: 0.20
Nodes (17): BadgeContext, Badges, FrameGate(), useBadges(), Now, nowInTehran(), onHover, SLIM_COOKIE (+9 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "surveys/queries.ts"
Cohesion: 0.22
Nodes (11): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), SurveyRunner(), getSurveyBySlug(), isSurveyOpen(), PublicQuestion (+3 more)

### Community 67 - "ShopWindow.tsx"
Cohesion: 0.14
Nodes (22): tehranDate(), getShelf(), idOf(), Pick, Shelf, thumb(), Window, glide() (+14 more)

### Community 68 - "Voices.ts"
Cohesion: 0.20
Nodes (10): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, PUBLIC_STATUSES, VOICE_STATUS (+2 more)

### Community 69 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 70 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.14
Nodes (13): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room) (+5 more)

### Community 71 - "counter/page.tsx"
Cohesion: 0.23
Nodes (11): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+3 more)

### Community 72 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 73 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 74 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "faNum"
Cohesion: 0.09
Nodes (38): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+30 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.11
Nodes (13): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, member-sessions (abi_member cookie, 180 days) (+5 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 80 - "watch.ts"
Cohesion: 0.21
Nodes (9): fa(), Grade, WatchDeck(), when, Drizzle, getWatch(), num(), Row (+1 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 83 - "Booth"
Cohesion: 0.22
Nodes (8): Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo(), byDay()

### Community 84 - "WaysTable.tsx"
Cohesion: 0.35
Nodes (9): art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone(), Tile(), WaysTable() (+1 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.12
Nodes (15): ANALYTICS_EVENTS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, memberCodeSchema, MemberProfileInput, memberVerifySchema (+7 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "views.tsx"
Cohesion: 0.12
Nodes (21): Dropdown(), HOURS, Option, QUARTERS, TimePick(), usePhone(), Pick(), BadgesView() (+13 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "demo-voices.ts"
Cohesion: 0.17
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+4 more)

### Community 91 - "Hall"
Cohesion: 0.23
Nodes (4): clear(), Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate"
Cohesion: 0.18
Nodes (11): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+3 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "notes.ts"
Cohesion: 0.10
Nodes (34): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+26 more)

### Community 96 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 98 - "state.ts"
Cohesion: 0.18
Nodes (17): sectionOfPath(), counterModeNow(), G, guestModeNow(), keysIn(), modesNow(), pausedKeys(), snapshot (+9 more)

### Community 99 - "src/constants.ts"
Cohesion: 0.24
Nodes (8): AnalyticsEventInput, AnalyticsEventName, baseMime(), Mood, QUESTION_TYPES, QuestionShape, QuestionType, VOICE_PHOTO_LIMITS

### Community 101 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 102 - "track"
Cohesion: 0.43
Nodes (7): flush(), flushTrack(), getSource(), optedOut(), queue, sessionId(), track()

### Community 103 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (27): metadata, RecordPage(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+19 more)

### Community 104 - "llms.ts"
Cohesion: 0.13
Nodes (18): GET(), revalidate, GET(), revalidate, lexicalToPlainText(), LexNode, itemsInText(), mentions() (+10 more)

### Community 105 - "Hall.ts"
Cohesion: 0.29
Nodes (6): Guest, GuestT, HALL_CHANNEL, HallState, GAMES, @colyseus/schema

### Community 107 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "engine/server.ts"
Cohesion: 0.07
Nodes (64): dynamic, EnginePage(), metadata, manifest(), currentSessionId(), lockAction(), setModeAction(), SwitchResult (+56 more)

### Community 110 - "FlavorMap.tsx"
Cohesion: 0.11
Nodes (21): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+13 more)

### Community 111 - "DieCard.tsx"
Cohesion: 0.26
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 112 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 114 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 116 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 117 - "@playwright/test"
Cohesion: 0.09
Nodes (13): [path = '/', name = 'page'], pages, stamp, OWNED, adminApi(), BASE, isOn(), KEEPER (+5 more)

### Community 118 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 119 - "Architecture doc"
Cohesion: 0.18
Nodes (9): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+1 more)

### Community 120 - "games.spec.ts"
Cohesion: 0.29
Nodes (4): send(), codes, phone(), tag

### Community 121 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 122 - "kit.tsx"
Cohesion: 0.13
Nodes (22): dynamic, MePage(), metadata, photoIdOf(), removePhotoAction(), setPhotoAction(), GLYPH, INK_HEX (+14 more)

### Community 123 - "ErrorWatch.tsx"
Cohesion: 0.47
Nodes (4): metadata, NotFound(), ErrorWatch(), TrackNotFound()

### Community 124 - "voice.spec.ts"
Cohesion: 0.40
Nodes (4): call(), created, photoFile, speak()

### Community 125 - "persian.ts"
Cohesion: 0.21
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), toLatinDigits(), weekday (+2 more)

### Community 126 - "voices/constants.ts"
Cohesion: 0.40
Nodes (4): MOOD_LABELS, MOOD_ORDER, MOOD_TAPE, VoiceStatus

### Community 127 - "کار تیمی (Team workflow guide)"
Cohesion: 0.17
Nodes (11): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod), کار تیمی (Team workflow guide) (+3 more)

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "MyCard.tsx"
Cohesion: 0.09
Nodes (27): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, MyCard() (+19 more)

### Community 137 - "[locale]/menu/page.tsx"
Cohesion: 0.16
Nodes (21): robots(), AboutPage(), revalidate, JournalPage(), metadata, revalidate, MEAL_LABEL, MenuPage() (+13 more)

### Community 162 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 164 - "realMenu.ts"
Cohesion: 0.29
Nodes (5): main(), up(), importRealMenu(), Row, ShelfDoc

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1046 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **31 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `today/page.tsx`, `Gramophone.tsx`, `MyCard.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `toFaDigits`, `[locale]/menu/page.tsx`, `Stats.tsx`, `server-only`, `passes.ts`, `WritingDesk.tsx`, `PhoneCorner.tsx`, `[locale]/page.tsx`, `ItemRow.tsx`, `session.ts`, `seo.ts`, `[locale]/layout.tsx`, `ItemSheet.tsx`, `MenuExperience.tsx`, `SurveyRunner.tsx`, `react`, `apps_web_src_modules_counter_components_counter_module`, `MenuDesk.tsx`, `InstagramShelf.tsx`, `VoiceRecorder.tsx`, `payload.config.ts`, `security.ts`, `route.tsx`, `web/package.json`, `Shell.tsx`, `surveys/queries.ts`, `ShopWindow.tsx`, `counter/page.tsx`, `config.ts`, `faNum`, `[locale]/games/page.tsx`, `next.config.ts`, `WaysTable.tsx`, `(payload)/layout.tsx`, `views.tsx`, `SectionGate`, `notes.ts`, `state.ts`, `RecordFlow.tsx`, `SailNav.tsx`, `engine/server.ts`, `FlavorMap.tsx`, `DieCard.tsx`, `fonts.ts`, `kit.tsx`, `ErrorWatch.tsx`?**
  _High betweenness centrality (0.217) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `today/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1380952380952381 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `today/page.tsx`, `SeasonLayer.tsx`, `Booth.tsx`, `MyCard.tsx`, `MusicRoom.tsx`, `Gramophone.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `games.ts`, `server-only`, `PageLoading`, `WritingDesk.tsx`, `PhoneCorner.tsx`, `[locale]/page.tsx`, `ItemRow.tsx`, `session.ts`, `PricesRoom.tsx`, `[locale]/layout.tsx`, `ItemSheet.tsx`, `surveys/data.ts`, `MenuExperience.tsx`, `SurveyRunner.tsx`, `apps_web_src_modules_counter_components_counter_module`, `menu/queries.ts`, `trayStore.ts`, `surveys-and-seo.test.ts`, `Browse.tsx`, `MenuDesk.tsx`, `TodayBoard.tsx`, `VoiceRecorder.tsx`, `menu/data.ts`, `web/package.json`, `Shell.tsx`, `ShopWindow.tsx`, `config.ts`, `faNum`, `Insights.tsx`, `WaysTable.tsx`, `(payload)/layout.tsx`, `views.tsx`, `notes.ts`, `RecordFlow.tsx`, `llms.ts`, `SailNav.tsx`, `engine/server.ts`, `FlavorMap.tsx`, `DieCard.tsx`, `SignboardRoom.tsx`, `SheetSwipe.tsx`, `kit.tsx`, `ErrorWatch.tsx`?**
  _High betweenness centrality (0.157) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08636363636363636 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `Booth.tsx`, `MusicRoom.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `toFaDigits`, `[locale]/menu/page.tsx`, `Stats.tsx`, `server-only`, `passes.ts`, `WritingDesk.tsx`, `[locale]/page.tsx`, `session.ts`, `PricesRoom.tsx`, `seo.ts`, `surveys/data.ts`, `menu/queries.ts`, `Browse.tsx`, `TodayBoard.tsx`, `next`, `menu/data.ts`, `security.ts`, `route.tsx`, `surveys/queries.ts`, `ShopWindow.tsx`, `watch.ts`, `notes.ts`, `llms.ts`, `engine/server.ts`, `SignboardRoom.tsx`, `kit.tsx`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._