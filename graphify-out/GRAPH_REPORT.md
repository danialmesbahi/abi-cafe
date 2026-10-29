# Graph Report - Abi Cafe  (2026-10-29)

## Corpus Check
- 515 files · ~311,452 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 88 file(s) not represented in the graph (top: .css 75, (none) 8, .example 2)

## Summary
- 3304 nodes · 9234 edges · 170 communities (135 shown, 35 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 107 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `bcc447a2`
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
- next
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
- faNum
- InstagramShelf.tsx
- VoiceRecorder.tsx
- next
- payload.config.ts
- contracts/package.json
- compilerOptions
- Shelves.tsx
- security.ts
- SailNav.tsx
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
- Voices.ts
- HomeInstall.tsx
- payload.ts
- Dooz
- pwa.ts
- config.ts
- qr.ts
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
- surveys/queries.ts
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- notes.ts
- engine.spec.ts
- @payloadcms/db-postgres
- state.ts
- Posts.ts
- Users.ts
- scripts
- serverErrors.ts
- RecordFlow.tsx
- [locale]/menu/page.tsx
- engine-setup.mjs
- track
- سرور آنلاین سایت (در حال ساخت)
- engine/sections.ts
- persian.ts
- DieCard.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- SignboardRoom.tsx
- kit.tsx
- install.sh
- dependencies
- @playwright/test
- tokens/src/index.ts
- Architecture doc
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- keys.ts
- Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)
- src/constants.ts
- persian.ts
- engine/server.ts
- کار تیمی (Team workflow guide)
- StaffNotes.ts
- SeasonFeature.tsx
- MyCard.tsx
- install-git-hooks.sh
- AGENTS.md
- Three-stamp login sheet (phone, code, name/face)
- cdn-mode.sh
- engine-setup.sh
- [locale]/voices/page.tsx
- migrations/index.ts
- ipad.cjs
- games.spec.ts
- persianText.ts
- SheetSwipe.tsx
- Morning daily job (archive board, expire sold-out, roll up stats)
- season.spec.ts
- voice.spec.ts
- counter-music.spec.ts
- shot.mjs
- Booth
- SurveyResults.tsx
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

## Communities (170 total, 35 thin omitted)

### Community 0 - "menu/queries.ts"
Cohesion: 0.08
Nodes (36): SkinPicker(), ChoiceGroupVM, DIET_TAGS, DietTag, Emblem, EMBLEMS, HOUR_RE, Ingredient (+28 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.12
Nodes (31): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+23 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.11
Nodes (35): RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton(), Tab (+27 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.12
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (46): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction() (+38 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (39): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+31 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.09
Nodes (62): getPayloadClient, logoutAction(), saveWindowAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+54 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (33): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, cafeJsonLd(), mediaAbsoluteUrl(), MediaLike (+25 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.24
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.08
Nodes (47): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+39 more)

### Community 10 - "dependencies"
Cohesion: 0.05
Nodes (40): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+32 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (39): centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door(), go() (+31 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.12
Nodes (31): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+23 more)

### Community 13 - "home/data.ts"
Cohesion: 0.18
Nodes (24): daysBetween(), JALALI_MONTHS, jalaliDayMonth(), toJalali(), getShelf(), idOf(), SeasonSheet, thumb() (+16 more)

### Community 14 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 15 - "tags.ts"
Cohesion: 0.13
Nodes (27): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readTags() (+19 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (18): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+10 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (32): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+24 more)

### Community 19 - "src/constants.ts"
Cohesion: 0.23
Nodes (14): FirstAsk(), Answers, Final(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer(), SavedSurvey (+6 more)

### Community 20 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.12
Nodes (20): HomePage(), revalidate, EMBLEM_ART, HarborHero(), HERO_ART, HomeFlow(), Slotted, SpotlightWall() (+12 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.14
Nodes (27): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+19 more)

### Community 23 - "counter/actions.ts"
Cohesion: 0.15
Nodes (27): dynamic, MePage(), metadata, forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction() (+19 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (34): PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices, roundTo() (+26 more)

### Community 26 - "seo.ts"
Cohesion: 0.17
Nodes (24): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+16 more)

### Community 27 - "next"
Cohesion: 0.11
Nodes (23): asset(), Card, cardFor(), drawable(), GET(), Words(), AboutPage(), generateMetadata() (+15 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (28): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+20 more)

### Community 29 - "TodayBoard.tsx"
Cohesion: 0.13
Nodes (22): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Findable (+14 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.09
Nodes (37): HourGlyph(), HourPicks(), DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph() (+29 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.25
Nodes (9): CLAUDE.md (project instructions for Claude), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+1 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 36 - "counter/layout.tsx"
Cohesion: 0.10
Nodes (29): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+21 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 39 - "counter/actions.ts"
Cohesion: 0.14
Nodes (18): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, Eye(), JsFlag() (+10 more)

### Community 40 - "seed.ts"
Cohesion: 0.12
Nodes (20): Item, MEALS, main(), brand(), ctx(), dirname, Doc, ensureBucket() (+12 more)

### Community 41 - "payload.config.ts"
Cohesion: 0.09
Nodes (27): VISIT_FACTS, guardFields(), AnalyticsEvents, allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody() (+19 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.15
Nodes (19): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+11 more)

### Community 43 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (13): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+5 more)

### Community 44 - "Tapes.tsx"
Cohesion: 0.17
Nodes (21): formatDayMonth(), Browse(), RowFace(), PhotoView(), seekVoice, setVoiceSteps(), Stage(), DECK_LIGHT (+13 more)

### Community 45 - "player.ts"
Cohesion: 0.19
Nodes (19): AudioKind, el(), getAnalyser(), idle(), initial, listeners, nextTrack(), prevTrack() (+11 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (43): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), blank(), Filters, GAPS, Has() (+35 more)

### Community 47 - "faNum"
Cohesion: 0.14
Nodes (22): faNum(), Sheet(), CategoryEditor(), Board, BoardItem, AnnounceSheet(), Entry, Group (+14 more)

### Community 48 - "InstagramShelf.tsx"
Cohesion: 0.15
Nodes (18): toFaDigits(), tehranDate(), Bean(), Cube(), CupDiagram(), ING, TasteMeter(), INGREDIENTS (+10 more)

### Community 49 - "VoiceRecorder.tsx"
Cohesion: 0.20
Nodes (17): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+9 more)

### Community 50 - "next"
Cohesion: 0.09
Nodes (42): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+34 more)

### Community 51 - "payload.config.ts"
Cohesion: 0.08
Nodes (27): Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom, GamePasses (+19 more)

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
Nodes (49): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+41 more)

### Community 56 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 57 - "route.tsx"
Cohesion: 0.16
Nodes (14): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+6 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "read.mjs"
Cohesion: 0.19
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 60 - "demo-voices.ts"
Cohesion: 0.10
Nodes (17): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+9 more)

### Community 61 - "web/package.json"
Cohesion: 0.06
Nodes (33): description, devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react (+25 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.17
Nodes (18): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+10 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "counter/page.tsx"
Cohesion: 0.15
Nodes (16): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+8 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Browse.tsx"
Cohesion: 0.17
Nodes (18): Finding, START, PublicVoice, anyHeard(), CALM, inSection(), lineUp(), matches() (+10 more)

### Community 67 - "ShopWindow.tsx"
Cohesion: 0.15
Nodes (20): normalizeFa(), toLatinDigits(), slugify(), Pick, Shelf, Window, glide(), PageMap() (+12 more)

### Community 68 - "Voices.ts"
Cohesion: 0.15
Nodes (13): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, PUBLIC_STATUSES, VOICE_STATUS (+5 more)

### Community 69 - "HomeInstall.tsx"
Cohesion: 0.18
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 70 - "payload.ts"
Cohesion: 0.12
Nodes (32): dynamic, metadata, MusicPage(), asMedia(), ORIGIN, relativeUrl(), getStoryBody(), getWritingDesk() (+24 more)

### Community 72 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 73 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 74 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "Composer.tsx"
Cohesion: 0.12
Nodes (25): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove(), save() (+17 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "Rail.tsx"
Cohesion: 0.15
Nodes (24): badgesAction(), BadgeContext, Badges, FrameGate(), useBadges(), Now, nowInTehran(), onHover (+16 more)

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
Cohesion: 0.14
Nodes (21): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+13 more)

### Community 84 - "jalali.ts"
Cohesion: 0.29
Nodes (16): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+8 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (23): token(), until(), wait(), sign(), signGuestToken(), verifyGuestToken(), analyticsBatchSchema, analyticsEventSchema (+15 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "views.tsx"
Cohesion: 0.11
Nodes (23): Desk, DeskCategory, Dropdown(), HOURS, Option, QUARTERS, TimePick(), usePhone() (+15 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "surveys/queries.ts"
Cohesion: 0.27
Nodes (9): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys(), getSurveyBySlug(), isSurveyOpen(), PublicSurvey (+1 more)

### Community 91 - "Hall"
Cohesion: 0.14
Nodes (11): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, Invite (+3 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "notes.ts"
Cohesion: 0.10
Nodes (29): dynamic, metadata, TasksPage(), Body(), ForYou(), mark(), markNoteAction(), Kind (+21 more)

### Community 96 - "engine.spec.ts"
Cohesion: 0.20
Nodes (4): OWNED, BASE, KEEPER, ROOMS

### Community 98 - "state.ts"
Cohesion: 0.20
Nodes (15): sectionOfPath(), ensureEngine(), guestMode(), loadEngine(), guestModeNow(), snapshot, config, EDGE_HEADERS (+7 more)

### Community 99 - "Posts.ts"
Cohesion: 0.11
Nodes (17): formatSlug(), slugField(), readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock (+9 more)

### Community 100 - "Users.ts"
Cohesion: 0.15
Nodes (14): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+6 more)

### Community 101 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 103 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (22): metadata, RecordPage(), formatDuration(), Cassette(), coil(), CORD_IN, DeskState, LIGHT (+14 more)

### Community 104 - "[locale]/menu/page.tsx"
Cohesion: 0.12
Nodes (25): GET(), revalidate, GET(), revalidate, robots(), MEAL_LABEL, MenuPage(), revalidate (+17 more)

### Community 105 - "engine-setup.mjs"
Cohesion: 0.40
Nodes (3): qrcode, bytes, require

### Community 107 - "track"
Cohesion: 0.19
Nodes (13): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+5 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "engine/sections.ts"
Cohesion: 0.18
Nodes (18): manifest(), bootEngine(), forcedOff(), withCeiling(), CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode (+10 more)

### Community 110 - "persian.ts"
Cohesion: 0.19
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

### Community 114 - "kit.tsx"
Cohesion: 0.33
Nodes (8): ExitIcon(), Leave(), LogoutKey(), NameEditor(), PenIcon(), Toast, useDialog(), useToast()

### Community 116 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 117 - "@playwright/test"
Cohesion: 0.19
Nodes (4): adminApi(), isOn(), settled(), @playwright/test

### Community 118 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 119 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 121 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 122 - "keys.ts"
Cohesion: 0.11
Nodes (35): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, setKeysAction(), Face() (+27 more)

### Community 123 - "Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)"
Cohesion: 0.29
Nodes (3): packages/tokens (colour/type/space/motion tokens), SiteSettings hoursExceptions (closures, special hours), سر در (café settings room: hours on brass plate, address, map)

### Community 124 - "src/constants.ts"
Cohesion: 0.18
Nodes (15): aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow, responsesToCsv(), StoredQuestion, AnalyticsEventInput (+7 more)

### Community 125 - "persian.ts"
Cohesion: 0.18
Nodes (6): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, DAY_FA

### Community 126 - "engine/server.ts"
Cohesion: 0.19
Nodes (21): currentSessionId(), storedModes(), cleanModes(), device(), engineConfigured(), engineOwner(), engineSession(), lockEngine() (+13 more)

### Community 127 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+7 more)

### Community 128 - "StaffNotes.ts"
Cohesion: 0.29
Nodes (8): isStaff(), publishedOrStaff(), ownMarks(), readMine(), StaffNoteMarks, StaffNotes, NOTE_DETAIL_MAX, NOTE_TEXT_MAX

### Community 129 - "SeasonFeature.tsx"
Cohesion: 0.17
Nodes (14): Card(), SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two(), useDepth() (+6 more)

### Community 130 - "MyCard.tsx"
Cohesion: 0.08
Nodes (31): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+23 more)

### Community 133 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 137 - "[locale]/voices/page.tsx"
Cohesion: 0.25
Nodes (7): metadata, revalidate, VoicesPage(), ORG_ID, getPublicVoices(), photoOf(), playCounts()

### Community 158 - "ipad.cjs"
Cohesion: 0.10
Nodes (15): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+7 more)

### Community 159 - "games.spec.ts"
Cohesion: 0.25
Nodes (4): pages, codes, tag, @axe-core/playwright

### Community 160 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 161 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 162 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 163 - "season.spec.ts"
Cohesion: 0.29
Nodes (6): MONTH_THEMES, MORE, now, OFF, setSeason(), thisMonth

### Community 164 - "voice.spec.ts"
Cohesion: 0.40
Nodes (4): call(), created, photoFile, speak()

### Community 167 - "Booth"
Cohesion: 0.22
Nodes (8): Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo(), byDay()

### Community 170 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1038 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **35 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `SeasonFeature.tsx`, `MyCard.tsx`, `Gramophone.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `[locale]/voices/page.tsx`, `Stats.tsx`, `TicketBooth.tsx`, `[locale]/games/page.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `PhoneCorner.tsx`, `HarborHero.tsx`, `ItemCard.tsx`, `counter/actions.ts`, `seo.ts`, `ItemSheet.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `counter/layout.tsx`, `counter/actions.ts`, `trayStore.ts`, `SurveyDesk.tsx`, `Tapes.tsx`, `MenuDesk.tsx`, `InstagramShelf.tsx`, `VoiceRecorder.tsx`, `next`, `security.ts`, `SailNav.tsx`, `web/package.json`, `WaysTable.tsx`, `menu/route.ts`, `counter/page.tsx`, `ShopWindow.tsx`, `payload.ts`, `config.ts`, `Rail.tsx`, `EngineRoom.tsx`, `next.config.ts`, `passes.ts`, `(payload)/layout.tsx`, `views.tsx`, `surveys/queries.ts`, `SectionGate.tsx`, `notes.ts`, `state.ts`, `serverErrors.ts`, `RecordFlow.tsx`, `[locale]/menu/page.tsx`, `track`, `engine/sections.ts`, `persian.ts`, `DieCard.tsx`, `kit.tsx`, `keys.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.225) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `menu/queries.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07764705882352942 - nodes in this community are weakly interconnected._
- **Why does `react` connect `trayStore.ts` to `SeasonFeature.tsx`, `Booth.tsx`, `MyCard.tsx`, `MusicRoom.tsx`, `Gramophone.tsx`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `Stats.tsx`, `games.ts`, `TicketBooth.tsx`, `PageLoading.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `PhoneCorner.tsx`, `HarborHero.tsx`, `ItemCard.tsx`, `counter/actions.ts`, `PricesRoom.tsx`, `next`, `ItemSheet.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `SheetSwipe.tsx`, `counter/layout.tsx`, `counter/actions.ts`, `SurveyResults.tsx`, `SurveyDesk.tsx`, `Tapes.tsx`, `player.ts`, `MenuDesk.tsx`, `faNum`, `VoiceRecorder.tsx`, `Shelves.tsx`, `SailNav.tsx`, `route.tsx`, `web/package.json`, `WaysTable.tsx`, `Browse.tsx`, `ShopWindow.tsx`, `HomeInstall.tsx`, `payload.ts`, `config.ts`, `Composer.tsx`, `Insights.tsx`, `Rail.tsx`, `EngineRoom.tsx`, `(payload)/layout.tsx`, `views.tsx`, `notes.ts`, `RecordFlow.tsx`, `track`, `persian.ts`, `DieCard.tsx`, `SignboardRoom.tsx`, `kit.tsx`, `keys.ts`?**
  _High betweenness centrality (0.148) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.11904761904761904 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `menu/queries.ts`, `MusicRoom.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `Stats.tsx`, `[locale]/voices/page.tsx`, `TicketBooth.tsx`, `home/data.ts`, `WritingDesk.tsx`, `HarborHero.tsx`, `counter/actions.ts`, `seo.ts`, `next`, `engine/page.tsx`, `next`, `security.ts`, `route.tsx`, `Browse.tsx`, `payload.ts`, `Rail.tsx`, `passes.ts`, `surveys/queries.ts`, `notes.ts`, `[locale]/menu/page.tsx`, `SignboardRoom.tsx`, `keys.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._