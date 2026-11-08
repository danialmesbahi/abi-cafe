# Graph Report - Abi Cafe  (2026-11-08)

## Corpus Check
- 543 files · ~327,286 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 90 file(s) not represented in the graph (top: .css 77, (none) 8, .example 2)

## Summary
- 3465 nodes · 9716 edges · 172 communities (131 shown, 41 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 110 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `096c2e7b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- site.ts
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
- [locale]/page.tsx
- Surveys.ts
- MenuExperience.tsx
- games/package.json
- persian.ts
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
- Browse.tsx
- views.tsx
- trayStore.ts
- apps_web_src_modules_counter_components_counter_module
- passes.ts
- RecordFlow.tsx
- MenuDesk.tsx
- TodayBoard.tsx
- state.ts
- DieCard.tsx
- next
- surveys/queries.ts
- contracts/package.json
- compilerOptions
- EngineRoom.tsx
- security.ts
- menu/queries.ts
- track
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- 20261031_015100_v26_cup_layers.ts
- home/data.ts
- web/package.json
- WaysTable.tsx
- tehranDate
- SurveyRunner.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Shell.tsx
- ShopWindow.tsx
- Voices.ts
- engine/sections.ts
- [locale]/menu/page.tsx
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
- menu/queries.ts
- اتاق‌ها (staff rooms, one per door)
- jalali.ts
- SailNav.tsx
- (payload)/layout.tsx
- route.tsx
- setup-password.sh
- tokens/package.json
- SailNav.tsx
- Hall.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- keys.ts
- tehran.ts
- @payloadcms/db-postgres
- [locale]/games/page.tsx
- app-icon.cjs
- find.ts
- [locale]/layout.tsx
- read.mjs
- Dooz
- footerPages.ts
- AGENTS.md
- SurveyDesk.tsx
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- watch.ts
- voice.spec.ts
- devDependencies
- SignboardRoom.tsx
- install.sh
- members/collections.ts
- @playwright/test
- Users.ts
- StaffNotes.ts
- scripts
- ItemRow.tsx
- server-only
- Booth
- instagram-avatar-genz.cjs
- ref_path
- sfx.ts
- access.ts
- install-git-hooks.sh
- inkCenter.ts
- MenuHero.tsx
- cdn-mode.sh
- engine-setup.sh
- Morning daily job (archive board, expire sold-out, roll up stats)
- tables/data.ts
- music-tags.test.ts
- migrations/index.ts
- tokens/src/index.ts
- Picture.tsx
- boot.ts
- persianText.ts
- serverErrors.ts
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

## Communities (172 total, 41 thin omitted)

### Community 0 - "site.ts"
Cohesion: 0.08
Nodes (42): GET(), revalidate, GET(), revalidate, robots(), MenuPage(), generateMetadata(), generateStaticParams() (+34 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.11
Nodes (35): formatDuration(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton() (+27 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.12
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.10
Nodes (30): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+22 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (36): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar (+28 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.09
Nodes (65): generateStaticParams(), getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story (+57 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (30): ArticlePage(), authorLd(), revalidate, formatDate(), ArticleBar(), BackIcon(), BackToJournal(), ReadSentinel() (+22 more)

### Community 8 - "realMenu.data.ts"
Cohesion: 0.11
Nodes (19): NEW, Bean(), Cube(), ING, TasteMeter(), DIET_TAGS, DietTag, EMBLEM_ART (+11 more)

### Community 9 - "tags.ts"
Cohesion: 0.20
Nodes (19): empty(), fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile(), readTags() (+11 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (39): centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door(), go() (+31 more)

### Community 12 - "server-only"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 13 - "Posts.ts"
Cohesion: 0.12
Nodes (17): formatSlug(), slugField(), readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock (+9 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.14
Nodes (26): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), CopyGlyph(), dayOf() (+18 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.14
Nodes (34): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+26 more)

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
Cohesion: 0.07
Nodes (35): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+27 more)

### Community 20 - "tasks/actions.ts"
Cohesion: 0.10
Nodes (34): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+26 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.14
Nodes (18): generateMetadata(), HomePage(), revalidate, SeasonFeature(), HarborHero(), HERO_ART, HomeFlow(), SpotlightWall() (+10 more)

### Community 22 - "Surveys.ts"
Cohesion: 0.11
Nodes (26): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), Bar(), fa(), MOOD_FA (+18 more)

### Community 23 - "MenuExperience.tsx"
Cohesion: 0.13
Nodes (31): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MenuExperience(), MoodGlyph(), reduced() (+23 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "persian.ts"
Cohesion: 0.06
Nodes (57): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), toLatinDigits(), weekday (+49 more)

### Community 26 - "[slug]/page/[n]/page.tsx"
Cohesion: 0.16
Nodes (23): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, JournalPage() (+15 more)

### Community 27 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (26): token(), until(), wait(), deviceOf(), dynamic, POST(), attribute(), states (+18 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (27): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), flagOf(), ING, ItemSheet() (+19 more)

### Community 29 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 30 - "formatPrice"
Cohesion: 0.20
Nodes (16): formatPrice(), lockScroll(), unlockScroll(), ChoiceGroupVM, ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable (+8 more)

### Community 31 - "Hall.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "demo-voices.ts"
Cohesion: 0.17
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+4 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.18
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+3 more)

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
Cohesion: 0.07
Nodes (47): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), Album() (+39 more)

### Community 38 - "toFaDigits"
Cohesion: 0.20
Nodes (17): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+9 more)

### Community 39 - "FlavorMap.tsx"
Cohesion: 0.10
Nodes (21): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+13 more)

### Community 40 - "Browse.tsx"
Cohesion: 0.14
Nodes (22): Browse(), Finding, START, MOOD_ORDER, MOOD_TAPE, VoiceStatus, PublicVoice, anyHeard() (+14 more)

### Community 41 - "views.tsx"
Cohesion: 0.11
Nodes (23): Desk, DeskCategory, Dropdown(), HOURS, Option, QUARTERS, TimePick(), usePhone() (+15 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.19
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "apps_web_src_modules_counter_components_counter_module"
Cohesion: 0.08
Nodes (37): dynamic, LoginPage(), metadata, safeNext(), dynamic, MePage(), metadata, LoginResult (+29 more)

### Community 44 - "passes.ts"
Cohesion: 0.18
Nodes (13): avatarOf(), Claim, claimPass(), GuestPass, nameGuest(), PASS_COOKIE, PASS_MS, PassDoc (+5 more)

### Community 45 - "RecordFlow.tsx"
Cohesion: 0.11
Nodes (20): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+12 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (51): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), DeskItem, DeskShelf, blank(), Filters (+43 more)

### Community 47 - "TodayBoard.tsx"
Cohesion: 0.12
Nodes (26): tehranDate(), Sheet(), SignView(), setAnnouncementAction(), setOptionOutAction(), setOutAction(), setSpecialAction(), Board (+18 more)

### Community 48 - "state.ts"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 49 - "DieCard.tsx"
Cohesion: 0.26
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 50 - "next"
Cohesion: 0.07
Nodes (50): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+42 more)

### Community 51 - "surveys/queries.ts"
Cohesion: 0.26
Nodes (10): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), SurveyRunner(), getOpenSurveys(), getSurveyBySlug(), isSurveyOpen() (+2 more)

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
Cohesion: 0.10
Nodes (52): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), dynamic (+44 more)

### Community 56 - "menu/queries.ts"
Cohesion: 0.14
Nodes (18): SkinPicker(), MenuCategories, EMBLEMS, INKS, MEALS, categorySkin(), FOLLOW_CATEGORY, FOLLOW_INK (+10 more)

### Community 57 - "track"
Cohesion: 0.16
Nodes (17): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), getSource(), optedOut() (+9 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.18
Nodes (17): Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+9 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "home/data.ts"
Cohesion: 0.13
Nodes (26): daysBetween(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), toJalali(), getShelf(), idOf(), SeasonSheet (+18 more)

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.17
Nodes (18): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+10 more)

### Community 63 - "tehranDate"
Cohesion: 0.11
Nodes (27): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+19 more)

### Community 64 - "SurveyRunner.tsx"
Cohesion: 0.13
Nodes (21): FirstAsk(), Answers, Final(), Stage, ASKABLE, handOffFirstAnswer(), SavedSurvey, surveyDoneKey() (+13 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Shell.tsx"
Cohesion: 0.10
Nodes (36): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+28 more)

### Community 67 - "ShopWindow.tsx"
Cohesion: 0.15
Nodes (20): Pick, Shelf, Window, glide(), PageMap(), Part, sectionLabel(), Status (+12 more)

### Community 68 - "Voices.ts"
Cohesion: 0.12
Nodes (15): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+7 more)

### Community 69 - "engine/sections.ts"
Cohesion: 0.13
Nodes (21): manifest(), lockAction(), SwitchResult, COUNTER_MODES, CounterMode, GUEST_MODES, GuestMode, MODE_LABEL (+13 more)

### Community 70 - "[locale]/menu/page.tsx"
Cohesion: 0.10
Nodes (23): AboutPage(), generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL, revalidate (+15 more)

### Community 71 - "Tapes.tsx"
Cohesion: 0.16
Nodes (21): formatDayMonth(), RowFace(), PhotoView(), seekVoice, setVoiceSteps(), toggleVoice(), Stage(), DECK_LIGHT (+13 more)

### Community 72 - "pwa.ts"
Cohesion: 0.31
Nodes (9): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+1 more)

### Community 73 - "tasks/actions.ts"
Cohesion: 0.11
Nodes (17): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333) (+9 more)

### Community 74 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "faNum"
Cohesion: 0.13
Nodes (24): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove(), save() (+16 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.07
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "payload.config.ts"
Cohesion: 0.11
Nodes (16): Item, MEALS, AnalyticsEvents, closed, EngineLog, EngineRoom, MEDIA_KEYS, notifyVoiceTask (+8 more)

### Community 80 - "Tapes.tsx"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "menu/queries.ts"
Cohesion: 0.19
Nodes (15): asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN, relativeUrl(), thumb(), getPriceBook(), isSoldOut() (+7 more)

### Community 83 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.13
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 84 - "jalali.ts"
Cohesion: 0.18
Nodes (21): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+13 more)

### Community 85 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "route.tsx"
Cohesion: 0.15
Nodes (16): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+8 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SailNav.tsx"
Cohesion: 0.24
Nodes (13): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+5 more)

### Community 91 - "Hall.ts"
Cohesion: 0.14
Nodes (11): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, Invite (+3 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "keys.ts"
Cohesion: 0.10
Nodes (31): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, dynamic, metadata, PersonVM, Door (+23 more)

### Community 96 - "tehran.ts"
Cohesion: 0.16
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 98 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 99 - "app-icon.cjs"
Cohesion: 0.10
Nodes (14): DRAWN, brand, fs, out, path, sharp, waves, fs (+6 more)

### Community 100 - "find.ts"
Cohesion: 0.22
Nodes (10): Findable, findVoices(), hayOf(), hays, onShelf(), Shelf, shelfCounts(), SHELVES (+2 more)

### Community 101 - "[locale]/layout.tsx"
Cohesion: 0.08
Nodes (40): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+32 more)

### Community 102 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 104 - "footerPages.ts"
Cohesion: 0.53
Nodes (4): FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized()

### Community 107 - "SurveyDesk.tsx"
Cohesion: 0.22
Nodes (14): faNum(), TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass() (+6 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.14
Nodes (19): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+11 more)

### Community 110 - "watch.ts"
Cohesion: 0.11
Nodes (25): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+17 more)

### Community 111 - "voice.spec.ts"
Cohesion: 0.40
Nodes (4): call(), created, photoFile, speak()

### Community 112 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 116 - "members/collections.ts"
Cohesion: 0.18
Nodes (9): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+1 more)

### Community 117 - "@playwright/test"
Cohesion: 0.08
Nodes (13): pages, stamp, OWNED, codes, tag, adminApi(), BASE, isOn() (+5 more)

### Community 118 - "Users.ts"
Cohesion: 0.16
Nodes (13): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+5 more)

### Community 119 - "StaffNotes.ts"
Cohesion: 0.24
Nodes (7): isStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes

### Community 121 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 122 - "ItemRow.tsx"
Cohesion: 0.15
Nodes (23): needsChoice(), Pick, beans(), ItemCard, beans(), ItemRow, Card(), houseCardClass (+15 more)

### Community 124 - "server-only"
Cohesion: 0.23
Nodes (14): getWritingDesk(), idOf(), Sheet, DeskImage, getDesk(), toDeskImage(), CrateRecord, getCrate() (+6 more)

### Community 125 - "Booth"
Cohesion: 0.22
Nodes (8): Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo(), byDay()

### Community 126 - "instagram-avatar-genz.cjs"
Cohesion: 0.20
Nodes (7): { chromium }, designs, fluke(), flukeMark(), fs, subs, T

### Community 127 - "ref_path"
Cohesion: 0.09
Nodes (16): vite-tsconfig-paths, args, { chromium }, dir, path, repo, startLandscape, startModel (+8 more)

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "access.ts"
Cohesion: 0.14
Nodes (20): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+12 more)

### Community 132 - "inkCenter.ts"
Cohesion: 0.23
Nodes (12): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+4 more)

### Community 133 - "MenuHero.tsx"
Cohesion: 0.19
Nodes (7): HourGlyph(), HourPicks(), Daypart, LAYERS, TABLE_CUP, ChalkNote(), react-dom

### Community 137 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 138 - "tables/data.ts"
Cohesion: 0.16
Nodes (17): Drizzle, getTables(), qrSvg(), Row, Table, TablesBoard, tableUrl(), cachedStates() (+9 more)

### Community 140 - "music-tags.test.ts"
Cohesion: 0.42
Nodes (8): ascii(), be32(), cat(), enc, frame(), id3(), jpeg, safe()

### Community 144 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 155 - "Picture.tsx"
Cohesion: 0.33
Nodes (5): sendCover(), fromFile(), PicturePicker(), send(), shrink()

### Community 158 - "boot.ts"
Cohesion: 0.20
Nodes (18): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, device(), ensureEngine() (+10 more)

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1097 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **41 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `site.ts`, `Gramophone.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `MenuHero.tsx`, `server-only`, `TableRoom.tsx`, `counter/actions.ts`, `WritingDesk.tsx`, `MyCard.tsx`, `tasks/actions.ts`, `[locale]/page.tsx`, `MenuExperience.tsx`, `[slug]/page/[n]/page.tsx`, `ItemSheet.tsx`, `boot.ts`, `formatPrice`, `PhoneCorner.tsx`, `Stats.tsx`, `serverErrors.ts`, `instagramFeed.ts`, `FlavorMap.tsx`, `toFaDigits`, `views.tsx`, `apps_web_src_modules_counter_components_counter_module`, `passes.ts`, `RecordFlow.tsx`, `MenuDesk.tsx`, `TodayBoard.tsx`, `state.ts`, `DieCard.tsx`, `surveys/queries.ts`, `EngineRoom.tsx`, `security.ts`, `track`, `web/package.json`, `WaysTable.tsx`, `tehranDate`, `SurveyRunner.tsx`, `Shell.tsx`, `ShopWindow.tsx`, `engine/sections.ts`, `[locale]/menu/page.tsx`, `Tapes.tsx`, `next.config.ts`, `menu/queries.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `route.tsx`, `SailNav.tsx`, `SectionGate.tsx`, `keys.ts`, `[locale]/games/page.tsx`, `[locale]/layout.tsx`, `footerPages.ts`, `SurveyDesk.tsx`, `watch.ts`, `ItemRow.tsx`, `server-only`?**
  _High betweenness centrality (0.209) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `site.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.0841799709724238 - nodes in this community are weakly interconnected._
- **Why does `react` connect `apps_web_src_modules_counter_components_counter_module` to `site.ts`, `Gramophone.tsx`, `Booth.tsx`, `MusicRoom.tsx`, `MenuHero.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `games.ts`, `server-only`, `TableRoom.tsx`, `counter/actions.ts`, `PageLoading.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `tasks/actions.ts`, `[locale]/page.tsx`, `Surveys.ts`, `MenuExperience.tsx`, `persian.ts`, `Picture.tsx`, `ItemSheet.tsx`, `formatPrice`, `PhoneCorner.tsx`, `Stats.tsx`, `toFaDigits`, `FlavorMap.tsx`, `Browse.tsx`, `views.tsx`, `trayStore.ts`, `RecordFlow.tsx`, `MenuDesk.tsx`, `TodayBoard.tsx`, `DieCard.tsx`, `EngineRoom.tsx`, `track`, `home/data.ts`, `web/package.json`, `WaysTable.tsx`, `SurveyRunner.tsx`, `Shell.tsx`, `ShopWindow.tsx`, `Tapes.tsx`, `faNum`, `Insights.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `SailNav.tsx`, `tehran.ts`, `[locale]/layout.tsx`, `SurveyDesk.tsx`, `watch.ts`, `SignboardRoom.tsx`, `ItemRow.tsx`, `server-only`?**
  _High betweenness centrality (0.149) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `toFaDigits()` connect `[slug]/page/[n]/page.tsx` to `site.ts`, `Gramophone.tsx`, `Booth.tsx`, `journal/[slug]/page.tsx`, `realMenu.data.ts`, `games.ts`, `server-only`, `MyCard.tsx`, `[locale]/page.tsx`, `MenuExperience.tsx`, `persian.ts`, `ItemSheet.tsx`, `PhoneCorner.tsx`, `Stats.tsx`, `instagramFeed.ts`, `toFaDigits`, `FlavorMap.tsx`, `Browse.tsx`, `views.tsx`, `trayStore.ts`, `apps_web_src_modules_counter_components_counter_module`, `RecordFlow.tsx`, `MenuDesk.tsx`, `surveys/queries.ts`, `home/data.ts`, `WaysTable.tsx`, `SurveyRunner.tsx`, `Shell.tsx`, `[locale]/menu/page.tsx`, `Tapes.tsx`, `faNum`, `route.tsx`, `SailNav.tsx`, `keys.ts`, `watch.ts`, `SignboardRoom.tsx`, `ItemRow.tsx`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._