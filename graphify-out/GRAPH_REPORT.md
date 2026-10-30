# Graph Report - Abi Cafe  (2026-10-31)

## Corpus Check
- 519 files · ~314,673 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 88 file(s) not represented in the graph (top: .css 75, (none) 8, .example 2)

## Summary
- 3328 nodes · 9301 edges · 174 communities (139 shown, 35 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 107 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `806eb2ae`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Shelves.tsx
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
- HallView.tsx
- TicketBooth.tsx
- home/data.ts
- [locale]/games/page.tsx
- tags.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- useToast
- voices/data.ts
- HarborHero.tsx
- ItemCard.tsx
- counter/actions.ts
- games/package.json
- PricesRoom.tsx
- seo.ts
- [locale]/layout.tsx
- ItemSheet.tsx
- relativeUrl
- payload.ts
- Hall.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- PhoneCorner.tsx
- Stats.tsx
- instagramFeed.ts
- instagram.ts
- counter/actions.ts
- menu/constants.ts
- keys.ts
- trayStore.ts
- DieCard.tsx
- Browse.tsx
- VoiceRecorder.tsx
- MenuDesk.tsx
- faNum
- InstagramShelf.tsx
- HourPicks.tsx
- next
- Hall.ts
- contracts/package.json
- compilerOptions
- EngineRoom.tsx
- security.ts
- seed.ts
- seo-round2.test.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- read.mjs
- ipad.cjs
- web/package.json
- WaysTable.tsx
- menu/route.ts
- counter/page.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Posts.ts
- ShopWindow.tsx
- Voices.ts
- SurveyRunner.tsx
- site.ts
- counter/page.tsx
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
- MenuItems.ts
- jalali.ts
- contracts/src/index.ts
- (payload)/layout.tsx
- views.tsx
- setup-password.sh
- tokens/package.json
- demo-voices.ts
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- notes.ts
- games.spec.ts
- @payloadcms/db-postgres
- state.ts
- payload
- src/constants.ts
- counter-music.spec.ts
- serverErrors.ts
- RecordFlow.tsx
- route.tsx
- AGENTS.md
- track
- سرور آنلاین سایت (در حال ساخت)
- engine/sections.ts
- watch.ts
- passes.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- SignboardRoom.tsx
- install.sh
- tasks/actions.ts
- @playwright/test
- counter/layout.tsx
- Architecture doc
- HomeInstall.tsx
- counter/me/page.tsx
- Booth
- persian.ts
- StaffNotes.ts
- SurveyResults.tsx
- کار تیمی (Team workflow guide)
- sfx.ts
- Users.ts
- SailNav.tsx
- install-git-hooks.sh
- inkCenter.ts
- Three-stamp login sheet (phone, code, name/face)
- cdn-mode.sh
- engine-setup.sh
- llms.ts
- migrations/index.ts
- realMenu.ts
- boot.ts
- CardStamp.tsx
- persianText.ts
- voice.spec.ts
- Morning daily job (archive board, expire sold-out, roll up stats)
- app-icon.cjs
- Dooz
- phone.cjs
- engine/server.ts
- tokens/src/index.ts
- shot.mjs
- fonts.ts
- SheetSwipe.tsx
- dependencies
- scripts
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
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Nothing fabricated is published`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Communities (174 total, 35 thin omitted)

### Community 0 - "Shelves.tsx"
Cohesion: 0.24
Nodes (8): DeskItem, DeskShelf, fresh(), newOption(), ShelvesView(), pick(), remove(), save()

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.11
Nodes (37): formatDuration(), useDialog(), eraseVoiceAction(), RATES, useAudio(), VoiceAudio, Back(), Bars() (+29 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.12
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (44): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction() (+36 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (40): dynamic, MePage(), metadata, MyCard(), codeHashOf(), CodeResult, CONSENT_VERSION, currentMember() (+32 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.11
Nodes (48): getPayloadClient, saveWindowAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction(), first() (+40 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.15
Nodes (19): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar() (+11 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.24
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.11
Nodes (27): dynamic, metadata, ReportsRoom(), DEVICES, Drizzle, getStats(), HOSTS, ItemRow (+19 more)

### Community 10 - "dependencies"
Cohesion: 0.05
Nodes (40): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+32 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.10
Nodes (32): centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO(), MarkX() (+24 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 13 - "home/data.ts"
Cohesion: 0.13
Nodes (25): daysBetween(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), getShelf(), idOf(), SeasonSheet, fa() (+17 more)

### Community 14 - "[locale]/games/page.tsx"
Cohesion: 0.14
Nodes (18): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+10 more)

### Community 15 - "tags.ts"
Cohesion: 0.13
Nodes (28): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile() (+20 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (18): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+10 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (35): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+27 more)

### Community 19 - "useToast"
Cohesion: 0.11
Nodes (23): CardFace(), ERRORS, Profile(), pick(), SignIn(), send(), verify(), since() (+15 more)

### Community 20 - "voices/data.ts"
Cohesion: 0.10
Nodes (26): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), STATUSES, NO_STATS (+18 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.13
Nodes (19): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, HarborHero(), HERO_ART, HomeFlow(), Slotted (+11 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.13
Nodes (34): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+26 more)

### Community 23 - "counter/actions.ts"
Cohesion: 0.11
Nodes (41): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+33 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (37): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing() (+29 more)

### Community 26 - "seo.ts"
Cohesion: 0.15
Nodes (26): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+18 more)

### Community 27 - "[locale]/layout.tsx"
Cohesion: 0.14
Nodes (17): generateMetadata(), SiteLayout(), viewport, metadata, NotFound(), isLocale(), websiteJsonLd(), OG_IMAGE (+9 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (29): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+21 more)

### Community 29 - "relativeUrl"
Cohesion: 0.11
Nodes (25): VoicesPage(), asMedia(), MediaLike, ORIGIN, relativeUrl(), Embed(), parseEmbed(), Provider (+17 more)

### Community 30 - "payload.ts"
Cohesion: 0.35
Nodes (9): getWritingDesk(), idOf(), Sheet, DeskImage, getDesk(), toDeskImage(), CrateRecord, getCrate() (+1 more)

### Community 31 - "Hall.ts"
Cohesion: 0.20
Nodes (11): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+3 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.07
Nodes (52): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+44 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.18
Nodes (9): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+1 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (28): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+20 more)

### Community 36 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 39 - "counter/actions.ts"
Cohesion: 0.14
Nodes (21): dynamic, MePage(), metadata, setNameAction(), Eye(), JsFlag(), ExitIcon(), Leave() (+13 more)

### Community 40 - "menu/constants.ts"
Cohesion: 0.09
Nodes (31): SkinPicker(), ChoiceGroupVM, SeasonPick, DietTag, Emblem, EMBLEMS, HOUR_RE, Ingredient (+23 more)

### Community 41 - "keys.ts"
Cohesion: 0.10
Nodes (33): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, PersonVM (+25 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.19
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "DieCard.tsx"
Cohesion: 0.26
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 44 - "Browse.tsx"
Cohesion: 0.10
Nodes (38): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, Stage() (+30 more)

### Community 45 - "VoiceRecorder.tsx"
Cohesion: 0.18
Nodes (19): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+11 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (48): roomScrollBack(), roomScrollTo(), roomScrollY(), Dropdown(), HOURS, Option, QUARTERS, TimePick() (+40 more)

### Community 47 - "faNum"
Cohesion: 0.09
Nodes (35): faMoney(), faNum(), Sheet(), Toast, useToast(), CategoryEditor(), TYPE, avgOf() (+27 more)

### Community 48 - "InstagramShelf.tsx"
Cohesion: 0.11
Nodes (24): toFaDigits(), tehranDate(), Board, BoardCategory, BoardItem, BoardShelf, getBoard(), Bean() (+16 more)

### Community 49 - "HourPicks.tsx"
Cohesion: 0.19
Nodes (7): HourGlyph(), HourPicks(), Daypart, LAYERS, TABLE_CUP, ChalkNote(), react-dom

### Community 50 - "next"
Cohesion: 0.09
Nodes (41): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+33 more)

### Community 51 - "Hall.ts"
Cohesion: 0.33
Nodes (5): GuestT, HallState, Invite, GAMES, @colyseus/schema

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
Cohesion: 0.10
Nodes (52): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+44 more)

### Community 56 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), run() (+5 more)

### Community 57 - "seo-round2.test.ts"
Cohesion: 0.15
Nodes (15): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+7 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "read.mjs"
Cohesion: 0.19
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 60 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "counter/page.tsx"
Cohesion: 0.16
Nodes (23): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+15 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Posts.ts"
Cohesion: 0.16
Nodes (12): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+4 more)

### Community 67 - "ShopWindow.tsx"
Cohesion: 0.17
Nodes (18): Pick, Shelf, Window, glide(), PageMap(), Part, sectionLabel(), Status (+10 more)

### Community 68 - "Voices.ts"
Cohesion: 0.12
Nodes (16): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+8 more)

### Community 69 - "SurveyRunner.tsx"
Cohesion: 0.12
Nodes (25): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), FirstAsk() (+17 more)

### Community 70 - "site.ts"
Cohesion: 0.16
Nodes (12): robots(), AboutPage(), revalidate, metadata, revalidate, DAY_MAP, ORG_ID, SITE_ID (+4 more)

### Community 71 - "counter/page.tsx"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 72 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 73 - "tasks/actions.ts"
Cohesion: 0.18
Nodes (9): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+1 more)

### Community 74 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "faNum"
Cohesion: 0.12
Nodes (26): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove(), save() (+18 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "payload.config.ts"
Cohesion: 0.09
Nodes (20): Item, MEALS, AnalyticsEvents, Authors, group, JournalCategories, Tags, GamePasses (+12 more)

### Community 80 - "Tapes.tsx"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 83 - "MenuItems.ts"
Cohesion: 0.12
Nodes (14): formatSlug(), slugField(), DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), DIET_TAGS (+6 more)

### Community 84 - "jalali.ts"
Cohesion: 0.19
Nodes (21): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+13 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (23): token(), until(), wait(), ANALYTICS_EVENTS, sign(), signGuestToken(), verifyGuestToken(), analyticsEventSchema (+15 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "views.tsx"
Cohesion: 0.18
Nodes (16): Desk, DeskCategory, BadgesView(), clamp(), Drag, FlavorView(), at(), Hours() (+8 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "demo-voices.ts"
Cohesion: 0.16
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+4 more)

### Community 91 - "Hall"
Cohesion: 0.21
Nodes (5): clear(), Guest, Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "notes.ts"
Cohesion: 0.15
Nodes (18): Kind, NoteIcon(), TaskIcon(), TasksRoom(), remove(), send(), photoOf(), ForMeItem (+10 more)

### Community 96 - "games.spec.ts"
Cohesion: 0.33
Nodes (3): codes, phone(), tag

### Community 98 - "state.ts"
Cohesion: 0.21
Nodes (14): sectionOfPath(), ensureEngine(), guestMode(), guestModeNow(), snapshot, config, EDGE_HEADERS, isEngineOwner() (+6 more)

### Community 99 - "payload"
Cohesion: 0.14
Nodes (19): guardFields(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf(), group (+11 more)

### Community 100 - "src/constants.ts"
Cohesion: 0.16
Nodes (20): getNotebook(), NoteSurvey, toDraft(), aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow (+12 more)

### Community 103 - "RecordFlow.tsx"
Cohesion: 0.11
Nodes (19): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+11 more)

### Community 104 - "route.tsx"
Cohesion: 0.15
Nodes (23): asset(), Card, cardFor(), drawable(), GET(), Words(), generateMetadata(), MEAL_LABEL (+15 more)

### Community 107 - "track"
Cohesion: 0.21
Nodes (12): flush(), flushTrack(), getSource(), optedOut(), queue, sessionId(), track(), KEPT (+4 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "engine/sections.ts"
Cohesion: 0.14
Nodes (18): manifest(), closed, EngineLog, EngineRoom, CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode (+10 more)

### Community 110 - "watch.ts"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 111 - "passes.ts"
Cohesion: 0.16
Nodes (17): dynamic, GET(), SECURE_COOKIES, avatarOf(), Claim, claimPass(), currentPass(), GuestPass (+9 more)

### Community 112 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 116 - "tasks/actions.ts"
Cohesion: 0.18
Nodes (15): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+7 more)

### Community 117 - "@playwright/test"
Cohesion: 0.11
Nodes (11): pages, OWNED, adminApi(), BASE, isOn(), KEEPER, settled(), ROOMS (+3 more)

### Community 118 - "counter/layout.tsx"
Cohesion: 0.21
Nodes (11): CounterLayout(), metadata, viewport, swUrl(), AppFeel(), isWords(), KeyMagnet(), busy() (+3 more)

### Community 119 - "Architecture doc"
Cohesion: 0.17
Nodes (11): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod), کار تیمی (Team workflow guide) (+3 more)

### Community 121 - "HomeInstall.tsx"
Cohesion: 0.18
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 122 - "counter/me/page.tsx"
Cohesion: 0.15
Nodes (16): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+8 more)

### Community 123 - "Booth"
Cohesion: 0.20
Nodes (12): decideVoiceAction(), voiceDetailsAction(), voicePhotoShownAction(), voiceWordsAction(), Booth(), decide(), moveOn(), saveDetails() (+4 more)

### Community 124 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), weekday, slugify()

### Community 125 - "StaffNotes.ts"
Cohesion: 0.21
Nodes (9): isStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes, NOTE_DETAIL_MAX (+1 more)

### Community 126 - "SurveyResults.tsx"
Cohesion: 0.16
Nodes (8): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui, react

### Community 127 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (13): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room) (+5 more)

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "Users.ts"
Cohesion: 0.19
Nodes (11): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+3 more)

### Community 130 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 132 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 133 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 137 - "llms.ts"
Cohesion: 0.24
Nodes (9): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+1 more)

### Community 150 - "realMenu.ts"
Cohesion: 0.25
Nodes (6): main(), up(), SYRUP, importRealMenu(), Row, ShelfDoc

### Community 158 - "boot.ts"
Cohesion: 0.40
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 159 - "CardStamp.tsx"
Cohesion: 0.33
Nodes (6): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), MEMBER_HINT_COOKIE

### Community 160 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 161 - "voice.spec.ts"
Cohesion: 0.40
Nodes (4): call(), created, photoFile, speak()

### Community 162 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 163 - "app-icon.cjs"
Cohesion: 0.22
Nodes (6): brand, fs, out, path, sharp, waves

### Community 165 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 166 - "engine/server.ts"
Cohesion: 0.23
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 167 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 169 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 170 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 171 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 172 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1046 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **35 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Gramophone.tsx`, `SailNav.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `Stats.tsx`, `TicketBooth.tsx`, `[locale]/games/page.tsx`, `WritingDesk.tsx`, `useToast`, `voices/data.ts`, `HarborHero.tsx`, `ItemCard.tsx`, `counter/actions.ts`, `seo.ts`, `[locale]/layout.tsx`, `ItemSheet.tsx`, `relativeUrl`, `CardStamp.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `Stats.tsx`, `engine/server.ts`, `counter/actions.ts`, `keys.ts`, `fonts.ts`, `DieCard.tsx`, `Browse.tsx`, `VoiceRecorder.tsx`, `MenuDesk.tsx`, `faNum`, `InstagramShelf.tsx`, `HourPicks.tsx`, `EngineRoom.tsx`, `security.ts`, `web/package.json`, `WaysTable.tsx`, `menu/route.ts`, `counter/page.tsx`, `ShopWindow.tsx`, `SurveyRunner.tsx`, `site.ts`, `counter/page.tsx`, `next.config.ts`, `(payload)/layout.tsx`, `views.tsx`, `SectionGate.tsx`, `state.ts`, `serverErrors.ts`, `RecordFlow.tsx`, `route.tsx`, `track`, `engine/sections.ts`, `watch.ts`, `passes.ts`, `tasks/actions.ts`, `counter/layout.tsx`, `counter/me/page.tsx`, `SurveyResults.tsx`?**
  _High betweenness centrality (0.213) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08961038961038961 - nodes in this community are weakly interconnected._
- **Why does `react` connect `SurveyResults.tsx` to `Shelves.tsx`, `Gramophone.tsx`, `Booth.tsx`, `SailNav.tsx`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `HallView.tsx`, `TicketBooth.tsx`, `home/data.ts`, `[locale]/games/page.tsx`, `PageLoading.tsx`, `WritingDesk.tsx`, `useToast`, `HarborHero.tsx`, `ItemCard.tsx`, `counter/actions.ts`, `PricesRoom.tsx`, `[locale]/layout.tsx`, `ItemSheet.tsx`, `relativeUrl`, `CardStamp.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `Stats.tsx`, `counter/actions.ts`, `trayStore.ts`, `DieCard.tsx`, `Browse.tsx`, `VoiceRecorder.tsx`, `MenuDesk.tsx`, `faNum`, `SheetSwipe.tsx`, `HourPicks.tsx`, `next`, `EngineRoom.tsx`, `seo-round2.test.ts`, `web/package.json`, `WaysTable.tsx`, `counter/page.tsx`, `ShopWindow.tsx`, `SurveyRunner.tsx`, `counter/page.tsx`, `faNum`, `Insights.tsx`, `(payload)/layout.tsx`, `views.tsx`, `notes.ts`, `RecordFlow.tsx`, `watch.ts`, `SignboardRoom.tsx`, `tasks/actions.ts`, `counter/layout.tsx`, `HomeInstall.tsx`?**
  _High betweenness centrality (0.159) - this node is a cross-community bridge._
- **Should `Booth.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10821256038647344 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `Booth.tsx`, `MusicRoom.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `Stats.tsx`, `llms.ts`, `TicketBooth.tsx`, `home/data.ts`, `WritingDesk.tsx`, `voices/data.ts`, `HarborHero.tsx`, `counter/actions.ts`, `PricesRoom.tsx`, `seo.ts`, `[locale]/layout.tsx`, `relativeUrl`, `payload.ts`, `boot.ts`, `engine/server.ts`, `counter/actions.ts`, `menu/constants.ts`, `keys.ts`, `InstagramShelf.tsx`, `next`, `security.ts`, `seo-round2.test.ts`, `counter/page.tsx`, `SurveyRunner.tsx`, `notes.ts`, `src/constants.ts`, `route.tsx`, `watch.ts`, `passes.ts`, `SignboardRoom.tsx`, `tasks/actions.ts`, `Booth`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._