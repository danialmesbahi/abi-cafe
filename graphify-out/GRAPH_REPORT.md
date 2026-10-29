# Graph Report - Abi Cafe  (2026-10-29)

## Corpus Check
- 515 files · ~311,345 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 88 file(s) not represented in the graph (top: .css 75, (none) 8, .example 2)

## Summary
- 3303 nodes · 9233 edges · 164 communities (128 shown, 36 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 107 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3d96ac46`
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
- counter/layout.tsx
- instagramFeed.ts
- instagram.ts
- counter/actions.ts
- seed.ts
- payload.config.ts
- trayStore.ts
- SurveyDesk.tsx
- Tapes.tsx
- player.ts
- MenuDesk.tsx
- [locale]/layout.tsx
- InstagramShelf.tsx
- VoiceRecorder.tsx
- next
- members/collections.ts
- contracts/package.json
- compilerOptions
- Shelves.tsx
- security.ts
- keys.ts
- route.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- read.mjs
- demo-voices.ts
- web/package.json
- WaysTable.tsx
- menu/route.ts
- counter/page.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Browse.tsx
- ShopWindow.tsx
- devDependencies
- HomeInstall.tsx
- payload.ts
- Dooz
- pwa.ts
- config.ts
- HourPicks.tsx
- update.sh
- Composer.tsx
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- Rail.tsx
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
- sitemap.ts
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- notes.ts
- ForYou.tsx
- @payloadcms/db-postgres
- state.ts
- Posts.ts
- Voices.ts
- scripts
- serverErrors.ts
- RecordFlow.tsx
- llms.ts
- engine-setup.mjs
- track
- سرور آنلاین سایت (در حال ساخت)
- engine/sections.ts
- persian.ts
- DieCard.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- SignboardRoom.tsx
- sfx.ts
- install.sh
- dependencies
- @playwright/test
- tokens/src/index.ts
- Architecture doc
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- KeyBoard.tsx
- Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)
- src/constants.ts
- persian.ts
- engine/server.ts
- کار تیمی (Team workflow guide)
- SeasonLayer.tsx
- SeasonFeature.tsx
- MyCard.tsx
- install-git-hooks.sh
- AGENTS.md
- Three-stamp login sheet (phone, code, name/face)
- cdn-mode.sh
- engine-setup.sh
- privacy/page.tsx
- migrations/index.ts
- ipad.cjs
- persianText.ts
- SheetSwipe.tsx
- Booth
- react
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

## Communities (164 total, 36 thin omitted)

### Community 0 - "menu/queries.ts"
Cohesion: 0.08
Nodes (34): SkinPicker(), ChoiceGroupVM, DietTag, Emblem, EMBLEM_ART, EMBLEMS, HOUR_RE, Ingredient (+26 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.13
Nodes (28): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+20 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.09
Nodes (44): formatDuration(), RATES, useAudio(), VoiceAudio, Back(), Details, EraseButton(), Tab (+36 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.12
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (44): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction(), TONES (+36 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (38): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac() (+30 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (60): getPayloadClient, logoutAction(), revokePassAction(), saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction() (+52 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (29): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), MediaLike, formatDate() (+21 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.18
Nodes (17): metadata, revalidate, SurveysPage(), toFaDigits(), clockFa(), DAY_FA, hoursRows(), FooterRoom() (+9 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.08
Nodes (52): dynamic, metadata, ReportsRoom(), DEVICES, Drizzle, getStats(), HOSTS, ItemRow (+44 more)

### Community 10 - "dependencies"
Cohesion: 0.05
Nodes (40): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+32 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (42): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+34 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.12
Nodes (26): at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip(), QrGlyph(), Showcase() (+18 more)

### Community 13 - "home/data.ts"
Cohesion: 0.15
Nodes (21): daysBetween(), JALALI_MONTHS, jalaliDayMonth(), toJalali(), SeasonSheet, toVM(), fa(), LENGTHS (+13 more)

### Community 14 - "[locale]/games/page.tsx"
Cohesion: 0.23
Nodes (10): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+2 more)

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
Cohesion: 0.11
Nodes (33): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+25 more)

### Community 19 - "src/constants.ts"
Cohesion: 0.14
Nodes (21): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), FirstAsk(), Answers, Final(), Stage (+13 more)

### Community 20 - "PhoneCorner.tsx"
Cohesion: 0.14
Nodes (21): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+13 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.14
Nodes (18): generateMetadata(), HomePage(), revalidate, HarborHero(), HERO_ART, HomeFlow(), Slotted, SpotlightWall() (+10 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.14
Nodes (29): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+21 more)

### Community 23 - "counter/actions.ts"
Cohesion: 0.20
Nodes (23): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+15 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (34): PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices, roundTo() (+26 more)

### Community 26 - "seo.ts"
Cohesion: 0.18
Nodes (25): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+17 more)

### Community 27 - "site.ts"
Cohesion: 0.17
Nodes (12): robots(), AboutPage(), revalidate, metadata, revalidate, DAY_MAP, ORG_ID, SITE_ID (+4 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.12
Nodes (25): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+17 more)

### Community 29 - "TodayBoard.tsx"
Cohesion: 0.10
Nodes (25): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Board (+17 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.15
Nodes (16): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+8 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.14
Nodes (29): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+21 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.21
Nodes (11): CLAUDE.md (project instructions for Claude), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Gramophone (record crate, persistent mini player), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off) (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.15
Nodes (16): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), QrCodes collection (table/poster codes for analytics), TodayBoard global (specials, cake of the day, announcement) (+8 more)

### Community 36 - "counter/layout.tsx"
Cohesion: 0.13
Nodes (17): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+9 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 39 - "counter/actions.ts"
Cohesion: 0.12
Nodes (25): dynamic, MePage(), metadata, LoginResult, PasswordResult, Eye(), JsFlag(), ExitIcon() (+17 more)

### Community 40 - "seed.ts"
Cohesion: 0.14
Nodes (18): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+10 more)

### Community 41 - "payload.config.ts"
Cohesion: 0.06
Nodes (48): guardFields(), AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog (+40 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (13): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+5 more)

### Community 44 - "Tapes.tsx"
Cohesion: 0.19
Nodes (17): formatDayMonth(), RowFace(), PhotoView(), seekVoice, Stage(), DECK_LIGHT, DECK_WINDOW, nameOf() (+9 more)

### Community 45 - "player.ts"
Cohesion: 0.16
Nodes (21): AudioKind, el(), getAnalyser(), idle(), initial, listeners, nextTrack(), Playable (+13 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (50): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), blank(), Filters, GAPS, Has() (+42 more)

### Community 47 - "[locale]/layout.tsx"
Cohesion: 0.14
Nodes (18): generateMetadata(), SiteLayout(), viewport, metadata, NotFound(), isLocale(), cafeJsonLd(), websiteJsonLd() (+10 more)

### Community 48 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 49 - "VoiceRecorder.tsx"
Cohesion: 0.22
Nodes (16): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+8 more)

### Community 50 - "next"
Cohesion: 0.09
Nodes (47): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+39 more)

### Community 51 - "members/collections.ts"
Cohesion: 0.20
Nodes (9): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, PHOTO_MIME_TYPES (+1 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Shelves.tsx"
Cohesion: 0.33
Nodes (6): fresh(), newOption(), ShelvesView(), pick(), remove(), save()

### Community 55 - "security.ts"
Cohesion: 0.10
Nodes (52): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+44 more)

### Community 56 - "keys.ts"
Cohesion: 0.16
Nodes (13): ClosedRoom(), dynamic, metadata, offKeys(), grantedKeys(), KEY_BY_NAME, KEY_NAMES, keysOf() (+5 more)

### Community 57 - "route.tsx"
Cohesion: 0.11
Nodes (29): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+21 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "read.mjs"
Cohesion: 0.19
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 60 - "demo-voices.ts"
Cohesion: 0.06
Nodes (27): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+19 more)

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (25): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+17 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.15
Nodes (20): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+12 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "counter/page.tsx"
Cohesion: 0.16
Nodes (16): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+8 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Browse.tsx"
Cohesion: 0.15
Nodes (21): Browse(), Finding, START, getPublicVoices(), photoOf(), playCounts(), PublicVoice, anyHeard() (+13 more)

### Community 67 - "ShopWindow.tsx"
Cohesion: 0.18
Nodes (18): Pick, Shelf, Window, glide(), PageMap(), Part, sectionLabel(), Status (+10 more)

### Community 68 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 69 - "HomeInstall.tsx"
Cohesion: 0.19
Nodes (10): clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs, subscribe() (+2 more)

### Community 70 - "payload.ts"
Cohesion: 0.10
Nodes (37): asMedia(), ORIGIN, relativeUrl(), doorsFor(), fa(), waitingVoices(), getShelf(), idOf() (+29 more)

### Community 72 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 73 - "config.ts"
Cohesion: 0.22
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 74 - "HourPicks.tsx"
Cohesion: 0.19
Nodes (7): Pick, HourGlyph(), HourPicks(), Daypart, LAYERS, TABLE_CUP, ChalkNote()

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "Composer.tsx"
Cohesion: 0.13
Nodes (24): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove(), save() (+16 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "Rail.tsx"
Cohesion: 0.14
Nodes (22): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+14 more)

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
Cohesion: 0.13
Nodes (27): SECURE_COOKIES, issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+19 more)

### Community 84 - "jalali.ts"
Cohesion: 0.18
Nodes (22): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+14 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (26): token(), until(), wait(), fakeReq(), revalidateSite, runAfterChange(), sign(), signGuestToken() (+18 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "views.tsx"
Cohesion: 0.11
Nodes (23): Desk, DeskCategory, Dropdown(), HOURS, Option, QUARTERS, TimePick(), usePhone() (+15 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "sitemap.ts"
Cohesion: 0.26
Nodes (10): manifest(), everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap() (+2 more)

### Community 91 - "Hall"
Cohesion: 0.15
Nodes (10): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, GAMES (+2 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.18
Nodes (11): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+3 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "notes.ts"
Cohesion: 0.11
Nodes (28): tehranDate(), TAG_FACE, createNoteAction(), fresh(), mark(), NoteInput, seenNotesAction(), setNoteActiveAction() (+20 more)

### Community 96 - "ForYou.tsx"
Cohesion: 0.27
Nodes (8): Body(), ForYou(), mark(), markNoteAction(), clock, date, dayKey, whenFa()

### Community 98 - "state.ts"
Cohesion: 0.24
Nodes (12): sectionOfPath(), guestModeNow(), snapshot, config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders() (+4 more)

### Community 99 - "Posts.ts"
Cohesion: 0.10
Nodes (19): formatSlug(), slugField(), readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock (+11 more)

### Community 100 - "Voices.ts"
Cohesion: 0.09
Nodes (23): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+15 more)

### Community 101 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 103 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (21): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+13 more)

### Community 104 - "llms.ts"
Cohesion: 0.24
Nodes (9): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+1 more)

### Community 107 - "track"
Cohesion: 0.13
Nodes (21): useSitePath(), AnalyticsTracker(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+13 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "engine/sections.ts"
Cohesion: 0.19
Nodes (19): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), CounterMode, DEFAULT_MODES, GUEST_MODES (+11 more)

### Community 110 - "persian.ts"
Cohesion: 0.18
Nodes (11): FlavorMap(), FRESH, Marks(), Pen(), Props, Step, still(), STRONG (+3 more)

### Community 111 - "DieCard.tsx"
Cohesion: 0.29
Nodes (7): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS

### Community 112 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 114 - "sfx.ts"
Cohesion: 0.44
Nodes (8): audio(), beep(), clack(), click(), dialPulses(), dialTone(), lift(), tone()

### Community 116 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 117 - "@playwright/test"
Cohesion: 0.05
Nodes (27): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+19 more)

### Community 118 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 119 - "Architecture doc"
Cohesion: 0.18
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 121 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 122 - "KeyBoard.tsx"
Cohesion: 0.16
Nodes (22): Face(), KeyBoard(), label(), NewPersonSheet(), ordered(), PersonSheet(), PersonVM, roleOf() (+14 more)

### Community 123 - "Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)"
Cohesion: 0.29
Nodes (3): packages/tokens (colour/type/space/motion tokens), SiteSettings hoursExceptions (closures, special hours), سر در (café settings room: hours on brass plate, address, map)

### Community 124 - "src/constants.ts"
Cohesion: 0.12
Nodes (26): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+18 more)

### Community 125 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, toLatinDigits(), weekday, slugify()

### Community 126 - "engine/server.ts"
Cohesion: 0.23
Nodes (17): currentSessionId(), device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER() (+9 more)

### Community 127 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+7 more)

### Community 129 - "SeasonFeature.tsx"
Cohesion: 0.26
Nodes (13): SeasonCard(), useNow(), Card(), SeasonFeature(), SeasonLeft(), SeasonPick, SeasonTile(), two() (+5 more)

### Community 130 - "MyCard.tsx"
Cohesion: 0.08
Nodes (33): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+25 more)

### Community 133 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 158 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 160 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 161 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 167 - "Booth"
Cohesion: 0.23
Nodes (9): decideVoiceAction(), Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo() (+1 more)

### Community 170 - "react"
Cohesion: 0.13
Nodes (10): HeaderShell(), SiteHeader(), Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc (+2 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1037 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **36 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `SeasonFeature.tsx`, `MyCard.tsx`, `Gramophone.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `Stats.tsx`, `privacy/page.tsx`, `TicketBooth.tsx`, `[locale]/games/page.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `PhoneCorner.tsx`, `HarborHero.tsx`, `ItemCard.tsx`, `counter/actions.ts`, `seo.ts`, `site.ts`, `ItemSheet.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `counter/layout.tsx`, `counter/actions.ts`, `react`, `SurveyDesk.tsx`, `Tapes.tsx`, `MenuDesk.tsx`, `[locale]/layout.tsx`, `InstagramShelf.tsx`, `VoiceRecorder.tsx`, `security.ts`, `keys.ts`, `route.tsx`, `web/package.json`, `WaysTable.tsx`, `menu/route.ts`, `counter/page.tsx`, `ShopWindow.tsx`, `config.ts`, `HourPicks.tsx`, `Rail.tsx`, `EngineRoom.tsx`, `next.config.ts`, `passes.ts`, `(payload)/layout.tsx`, `views.tsx`, `sitemap.ts`, `SectionGate.tsx`, `notes.ts`, `state.ts`, `serverErrors.ts`, `RecordFlow.tsx`, `track`, `persian.ts`, `DieCard.tsx`, `KeyBoard.tsx`, `engine/server.ts`?**
  _High betweenness centrality (0.217) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `menu/queries.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08078231292517007 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `SeasonLayer.tsx`, `SeasonFeature.tsx`, `Booth.tsx`, `MyCard.tsx`, `MusicRoom.tsx`, `Gramophone.tsx`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `Stats.tsx`, `games.ts`, `TicketBooth.tsx`, `PageLoading.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `PhoneCorner.tsx`, `HarborHero.tsx`, `ItemCard.tsx`, `counter/actions.ts`, `PricesRoom.tsx`, `ItemSheet.tsx`, `TodayBoard.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `SheetSwipe.tsx`, `counter/layout.tsx`, `counter/actions.ts`, `trayStore.ts`, `SurveyDesk.tsx`, `Tapes.tsx`, `player.ts`, `MenuDesk.tsx`, `[locale]/layout.tsx`, `VoiceRecorder.tsx`, `next`, `route.tsx`, `web/package.json`, `WaysTable.tsx`, `Browse.tsx`, `ShopWindow.tsx`, `HomeInstall.tsx`, `payload.ts`, `HourPicks.tsx`, `Composer.tsx`, `Insights.tsx`, `Rail.tsx`, `EngineRoom.tsx`, `(payload)/layout.tsx`, `views.tsx`, `notes.ts`, `ForYou.tsx`, `RecordFlow.tsx`, `track`, `persian.ts`, `DieCard.tsx`, `SignboardRoom.tsx`, `KeyBoard.tsx`?**
  _High betweenness centrality (0.140) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13068181818181818 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `menu/queries.ts`, `MusicRoom.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `Stats.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `HarborHero.tsx`, `counter/actions.ts`, `seo.ts`, `engine/page.tsx`, `Booth`, `[locale]/layout.tsx`, `next`, `security.ts`, `route.tsx`, `Browse.tsx`, `payload.ts`, `passes.ts`, `sitemap.ts`, `notes.ts`, `llms.ts`, `src/constants.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._