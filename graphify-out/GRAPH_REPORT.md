# Graph Report - Abi Cafe  (2026-10-31)

## Corpus Check
- 524 files · ~316,793 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 89 file(s) not represented in the graph (top: .css 76, (none) 8, .example 2)

## Summary
- 3352 nodes · 9424 edges · 171 communities (134 shown, 37 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 108 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `78561103`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- menu/[slug]/page.tsx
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
- HallView.tsx
- TicketBooth.tsx
- home/data.ts
- FlavorMap.tsx
- counter/actions.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- find.ts
- HarborHero.tsx
- player.ts
- [locale]/page.tsx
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
- menu/queries.ts
- keys.ts
- trayStore.ts
- DieCard.tsx
- Tapes.tsx
- VoiceRecorder.tsx
- MenuDesk.tsx
- faNum
- InstagramShelf.tsx
- HourPicks.tsx
- next
- server-only
- contracts/package.json
- compilerOptions
- EngineRoom.tsx
- security.ts
- seed.ts
- route.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- src/constants.ts
- ipad.cjs
- web/package.json
- WaysTable.tsx
- menu/route.ts
- counter/page.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Posts.ts
- ShopWindow.tsx
- Voices.ts
- persian.ts
- site.ts
- Browse.tsx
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
- instagram.ts
- jalali.ts
- contracts/src/index.ts
- (payload)/layout.tsx
- views.tsx
- setup-password.sh
- tokens/package.json
- realMenu.data.ts
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- counter/page.tsx
- skins.ts
- @payloadcms/db-postgres
- state.ts
- SurveyDesk.tsx
- engine.spec.ts
- LiveRefresh.tsx
- serverErrors.ts
- RecordFlow.tsx
- llms.ts
- AGENTS.md
- track
- سرور آنلاین سایت (در حال ساخت)
- demo-voices.ts
- watch.ts
- passes.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- SignboardRoom.tsx
- install.sh
- voices/queries.ts
- @playwright/test
- counter/layout.tsx
- کار تیمی (Team workflow guide)
- Hall.ts
- SeasonLayer.tsx
- Booth
- [locale]/games/page.tsx
- read.mjs
- SurveyResults.tsx
- کار تیمی (Team workflow guide)
- sfx.ts
- StaffNotes.ts
- SailNav.tsx
- install-git-hooks.sh
- inkCenter.ts
- Three-stamp login sheet (phone, code, name/face)
- cdn-mode.sh
- engine-setup.sh
- games.spec.ts
- qrcode
- migrations/index.ts
- 20261029_120000_v25_real_menu.ts
- loadEngine
- counter-music.spec.ts
- persianText.ts
- voice.spec.ts
- Dooz
- engine/server.ts
- tokens/src/index.ts
- shot.mjs
- SheetSwipe.tsx
- dependencies
- scripts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 164 edges
2. `next` - 130 edges
3. `toFaDigits()` - 117 edges
4. `react` - 107 edges
5. `faNum()` - 71 edges
6. `actor()` - 64 edges
7. `say()` - 59 edges
8. `payload` - 45 edges
9. `MenuDesk()` - 43 edges
10. `server-only` - 38 edges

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

## Communities (171 total, 37 thin omitted)

### Community 0 - "menu/[slug]/page.tsx"
Cohesion: 0.29
Nodes (13): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, ItemPage(), TAG_LABEL, findItem(), itemPath() (+5 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.12
Nodes (31): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+23 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.10
Nodes (38): formatDuration(), len(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details (+30 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.12
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (45): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction() (+37 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (35): DELETE(), dynamic, dynamic, MePage(), metadata, codeHashOf(), CodeResult, CONSENT_VERSION (+27 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (58): getPayloadClient, revokePassAction(), saveWindowAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+50 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (31): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+23 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.23
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 9 - "tags.ts"
Cohesion: 0.13
Nodes (28): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile() (+20 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.08
Nodes (42): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+34 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.16
Nodes (18): at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip(), QrGlyph(), Showcase() (+10 more)

### Community 13 - "home/data.ts"
Cohesion: 0.16
Nodes (24): daysBetween(), jalaliDayMonth(), toJalali(), getShelf(), idOf(), SeasonSheet, thumb(), toVM() (+16 more)

### Community 14 - "FlavorMap.tsx"
Cohesion: 0.11
Nodes (20): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+12 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.07
Nodes (58): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+50 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (18): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+10 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (45): relativeUrl(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode() (+37 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.09
Nodes (31): CardFace(), ERRORS, MyCard(), Profile(), pick(), SignIn(), send(), verify() (+23 more)

### Community 20 - "find.ts"
Cohesion: 0.13
Nodes (22): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Findable (+14 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.23
Nodes (10): HarborHero(), HERO_ART, Daypart, daypartNow(), DAYPARTS, cx(), Key(), MenuKey() (+2 more)

### Community 22 - "player.ts"
Cohesion: 0.19
Nodes (18): AudioKind, el(), idle(), initial, listeners, nextTrack(), Playable, prevTrack() (+10 more)

### Community 23 - "[locale]/page.tsx"
Cohesion: 0.18
Nodes (11): generateMetadata(), HomePage(), revalidate, HomeFlow(), Slotted, SpotlightWall(), getHomePage, HOME_SECTION_LABELS (+3 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (37): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing() (+29 more)

### Community 26 - "[slug]/page/[n]/page.tsx"
Cohesion: 0.14
Nodes (26): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+18 more)

### Community 27 - "[locale]/layout.tsx"
Cohesion: 0.11
Nodes (23): generateMetadata(), SiteLayout(), viewport, defaultLocale, isLocale(), Locale, localeMeta, locales (+15 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.08
Nodes (41): toFaDigits(), Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf() (+33 more)

### Community 29 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 30 - "formatPrice"
Cohesion: 0.13
Nodes (29): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+21 more)

### Community 31 - "Hall.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.14
Nodes (27): MealGlyph(), DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MenuExperience(), MoodGlyph() (+19 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.20
Nodes (8): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns, Local setup on a new machine (npm install, docker compose, .env, seed, dev)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "PhoneCorner.tsx"
Cohesion: 0.15
Nodes (20): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+12 more)

### Community 36 - "Stats.tsx"
Cohesion: 0.06
Nodes (63): dynamic, metadata, ReportsRoom(), DEVICES, Drizzle, getStats(), HOSTS, ItemRow (+55 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.15
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "SurveyRunner.tsx"
Cohesion: 0.11
Nodes (28): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), FirstAsk() (+20 more)

### Community 39 - "tehran.ts"
Cohesion: 0.16
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 40 - "menu/queries.ts"
Cohesion: 0.12
Nodes (18): itemsInText(), mentions(), Named, storiesForItems(), StoryLink, StoryText, ChoiceGroupVM, Menu (+10 more)

### Community 41 - "keys.ts"
Cohesion: 0.07
Nodes (38): ClosedRoom(), dynamic, metadata, PersonVM, Door, rank(), RING_ORDER, Room (+30 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.19
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "DieCard.tsx"
Cohesion: 0.29
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 44 - "Tapes.tsx"
Cohesion: 0.20
Nodes (16): formatDayMonth(), PhotoView(), seekVoice, setVoiceSteps(), toggleVoice(), Stage(), DECK_LIGHT, DECK_WINDOW (+8 more)

### Community 45 - "VoiceRecorder.tsx"
Cohesion: 0.20
Nodes (17): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+9 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (48): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), DeskItem, DeskShelf, blank(), Filters (+40 more)

### Community 47 - "faNum"
Cohesion: 0.13
Nodes (21): Sheet(), CategoryEditor(), Board, BoardItem, AnnounceSheet(), Entry, Group, IDEAS (+13 more)

### Community 48 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 49 - "HourPicks.tsx"
Cohesion: 0.24
Nodes (6): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote(), react-dom

### Community 50 - "next"
Cohesion: 0.08
Nodes (48): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+40 more)

### Community 51 - "server-only"
Cohesion: 0.24
Nodes (15): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, joinBase() (+7 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "EngineRoom.tsx"
Cohesion: 0.12
Nodes (28): manifest(), lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT (+20 more)

### Community 55 - "security.ts"
Cohesion: 0.11
Nodes (45): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+37 more)

### Community 56 - "seed.ts"
Cohesion: 0.22
Nodes (14): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+6 more)

### Community 57 - "route.tsx"
Cohesion: 0.13
Nodes (19): GET(), revalidate, asset(), Card, cardFor(), drawable(), GET(), Words() (+11 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.14
Nodes (23): «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), DailyStats (nightly rollup of raw events), در آبی (blue door login) (+15 more)

### Community 59 - "src/constants.ts"
Cohesion: 0.29
Nodes (6): ANALYTICS_EVENTS, baseMime(), Mood, QUESTION_TYPES, QuestionType, VOICE_PHOTO_LIMITS

### Community 60 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (25): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+17 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.17
Nodes (18): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+10 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.13
Nodes (24): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+16 more)

### Community 64 - "counter/page.tsx"
Cohesion: 0.15
Nodes (24): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+16 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Posts.ts"
Cohesion: 0.11
Nodes (20): formatSlug(), slugField(), normalizeFa(), readingMinutes(), slugify(), articleBlocks, EmbedBlock, FigureBlock (+12 more)

### Community 67 - "ShopWindow.tsx"
Cohesion: 0.12
Nodes (21): NameEditor(), PenIcon(), Pick, Shelf, Window, glide(), PageMap(), Part (+13 more)

### Community 68 - "Voices.ts"
Cohesion: 0.09
Nodes (24): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+16 more)

### Community 69 - "persian.ts"
Cohesion: 0.14
Nodes (11): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, Bean(), Cube(), CupDiagram() (+3 more)

### Community 70 - "site.ts"
Cohesion: 0.12
Nodes (24): robots(), AboutPage(), revalidate, MEAL_LABEL, MenuPage(), revalidate, metadata, revalidate (+16 more)

### Community 71 - "Browse.tsx"
Cohesion: 0.16
Nodes (18): Browse(), Finding, RowFace(), START, seen, seeVoice(), anyHeard(), CALM (+10 more)

### Community 72 - "pwa.ts"
Cohesion: 0.28
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 73 - "tasks/actions.ts"
Cohesion: 0.16
Nodes (13): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+5 more)

### Community 74 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "faNum"
Cohesion: 0.13
Nodes (25): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+17 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "payload.config.ts"
Cohesion: 0.06
Nodes (47): guardFields(), AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog (+39 more)

### Community 80 - "Tapes.tsx"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 83 - "instagram.ts"
Cohesion: 0.23
Nodes (13): Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count(), counts(), decode() (+5 more)

### Community 84 - "jalali.ts"
Cohesion: 0.18
Nodes (22): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+14 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.07
Nodes (27): token(), until(), wait(), getMenu, fakeReq(), revalidateSite, runAfterChange(), QuestionShape (+19 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "views.tsx"
Cohesion: 0.11
Nodes (24): JALALI_MONTHS, Desk, DeskCategory, Dropdown(), HOURS, Option, QUARTERS, TimePick() (+16 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "realMenu.data.ts"
Cohesion: 0.22
Nodes (9): DINNER, REAL_MENU, RealCategory, RealItem, SYRUP, TASTE, Row, ShelfDoc (+1 more)

### Community 91 - "Hall"
Cohesion: 0.23
Nodes (4): clear(), Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "counter/page.tsx"
Cohesion: 0.06
Nodes (50): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+42 more)

### Community 96 - "skins.ts"
Cohesion: 0.13
Nodes (21): SkinPicker(), MenuCategories, DIET_TAGS, EMBLEM_ART, EMBLEMS, HOUR_RE, INKS, ITEM_STATUS (+13 more)

### Community 98 - "state.ts"
Cohesion: 0.20
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 99 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (13): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+5 more)

### Community 100 - "engine.spec.ts"
Cohesion: 0.18
Nodes (5): OWNED, BASE, KEEPER, ROOMS, @axe-core/playwright

### Community 101 - "LiveRefresh.tsx"
Cohesion: 0.50
Nodes (4): firstAnswer, heard(), LIVE_EVENT, LiveRefresh()

### Community 103 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (28): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+20 more)

### Community 104 - "llms.ts"
Cohesion: 0.14
Nodes (19): GET(), revalidate, GET(), revalidate, everything(), globalChange(), lastChange(), newest() (+11 more)

### Community 107 - "track"
Cohesion: 0.22
Nodes (12): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+4 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "demo-voices.ts"
Cohesion: 0.07
Nodes (24): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+16 more)

### Community 110 - "watch.ts"
Cohesion: 0.16
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 111 - "passes.ts"
Cohesion: 0.17
Nodes (18): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+10 more)

### Community 112 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 116 - "voices/queries.ts"
Cohesion: 0.43
Nodes (7): getPublicVoices(), photoOf(), playCounts(), PublicVoice, TapeLike, VoiceMood, VoiceTheme

### Community 117 - "@playwright/test"
Cohesion: 0.21
Nodes (5): pages, adminApi(), isOn(), settled(), @playwright/test

### Community 118 - "counter/layout.tsx"
Cohesion: 0.13
Nodes (17): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+9 more)

### Community 119 - "کار تیمی (Team workflow guide)"
Cohesion: 0.22
Nodes (8): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), کار تیمی (Team workflow guide), graphify setup (uv tool install graphifyy, graphify hook install merge driver), Shared hot-spot files (coordinate before editing), allowedDevOrigins for phone testing on LAN

### Community 121 - "Hall.ts"
Cohesion: 0.29
Nodes (6): Guest, GuestT, HALL_CHANNEL, HallState, GAMES, @colyseus/schema

### Community 123 - "Booth"
Cohesion: 0.23
Nodes (9): decideVoiceAction(), Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo() (+1 more)

### Community 124 - "[locale]/games/page.tsx"
Cohesion: 0.27
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 125 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 126 - "SurveyResults.tsx"
Cohesion: 0.21
Nodes (9): NoteSurvey, Bar(), fa(), MOOD_FA, SurveyResults(), SurveyResults, ACTIONS, VoiceDoc (+1 more)

### Community 127 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (14): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room) (+6 more)

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "StaffNotes.ts"
Cohesion: 0.29
Nodes (8): isStaff(), publishedOrStaff(), ownMarks(), readMine(), StaffNoteMarks, StaffNotes, NOTE_DETAIL_MAX, NOTE_TEXT_MAX

### Community 130 - "SailNav.tsx"
Cohesion: 0.14
Nodes (15): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), HeaderShell(), NAV, NavKey (+7 more)

### Community 132 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 133 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 137 - "games.spec.ts"
Cohesion: 0.33
Nodes (3): codes, phone(), tag

### Community 138 - "qrcode"
Cohesion: 0.40
Nodes (3): qrcode, bytes, require

### Community 158 - "loadEngine"
Cohesion: 0.33
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 160 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 161 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 166 - "engine/server.ts"
Cohesion: 0.23
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 167 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1052 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **37 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `menu/[slug]/page.tsx`, `Gramophone.tsx`, `SailNav.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `TicketBooth.tsx`, `FlavorMap.tsx`, `counter/actions.ts`, `WritingDesk.tsx`, `MyCard.tsx`, `HarborHero.tsx`, `[locale]/page.tsx`, `[slug]/page/[n]/page.tsx`, `[locale]/layout.tsx`, `ItemSheet.tsx`, `formatPrice`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `Stats.tsx`, `SurveyRunner.tsx`, `engine/server.ts`, `keys.ts`, `DieCard.tsx`, `Tapes.tsx`, `VoiceRecorder.tsx`, `MenuDesk.tsx`, `InstagramShelf.tsx`, `HourPicks.tsx`, `server-only`, `EngineRoom.tsx`, `security.ts`, `route.tsx`, `web/package.json`, `WaysTable.tsx`, `menu/route.ts`, `counter/page.tsx`, `ShopWindow.tsx`, `site.ts`, `next.config.ts`, `(payload)/layout.tsx`, `views.tsx`, `SectionGate.tsx`, `counter/page.tsx`, `state.ts`, `SurveyDesk.tsx`, `LiveRefresh.tsx`, `serverErrors.ts`, `RecordFlow.tsx`, `llms.ts`, `track`, `watch.ts`, `passes.ts`, `counter/layout.tsx`, `[locale]/games/page.tsx`?**
  _High betweenness centrality (0.231) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12222222222222222 - nodes in this community are weakly interconnected._
- **Why does `react` connect `ShopWindow.tsx` to `menu/[slug]/page.tsx`, `Gramophone.tsx`, `Booth.tsx`, `SailNav.tsx`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `HallView.tsx`, `TicketBooth.tsx`, `FlavorMap.tsx`, `counter/actions.ts`, `PageLoading.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `HarborHero.tsx`, `player.ts`, `[locale]/page.tsx`, `PricesRoom.tsx`, `[locale]/layout.tsx`, `ItemSheet.tsx`, `formatPrice`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `Stats.tsx`, `SurveyRunner.tsx`, `tehran.ts`, `menu/queries.ts`, `trayStore.ts`, `DieCard.tsx`, `Tapes.tsx`, `VoiceRecorder.tsx`, `MenuDesk.tsx`, `faNum`, `SheetSwipe.tsx`, `HourPicks.tsx`, `next`, `EngineRoom.tsx`, `route.tsx`, `web/package.json`, `WaysTable.tsx`, `counter/page.tsx`, `Browse.tsx`, `faNum`, `Insights.tsx`, `(payload)/layout.tsx`, `views.tsx`, `counter/page.tsx`, `SurveyDesk.tsx`, `LiveRefresh.tsx`, `RecordFlow.tsx`, `track`, `watch.ts`, `SignboardRoom.tsx`, `counter/layout.tsx`, `SeasonLayer.tsx`, `SurveyResults.tsx`?**
  _High betweenness centrality (0.157) - this node is a cross-community bridge._
- **Should `Booth.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10460992907801418 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `MusicRoom.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `home/data.ts`, `counter/actions.ts`, `WritingDesk.tsx`, `[locale]/page.tsx`, `PricesRoom.tsx`, `[slug]/page/[n]/page.tsx`, `loadEngine`, `Stats.tsx`, `SurveyRunner.tsx`, `engine/server.ts`, `menu/queries.ts`, `keys.ts`, `next`, `server-only`, `security.ts`, `route.tsx`, `counter/page.tsx`, `site.ts`, `counter/page.tsx`, `llms.ts`, `watch.ts`, `passes.ts`, `voices/queries.ts`, `Booth`?**
  _High betweenness centrality (0.074) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._