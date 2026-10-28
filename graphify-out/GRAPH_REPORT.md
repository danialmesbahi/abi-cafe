# Graph Report - Abi Cafe  (2026-10-28)

## Corpus Check
- 508 files · ~303,302 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 89 file(s) not represented in the graph (top: .css 76, (none) 8, .example 2)

## Summary
- 3254 nodes · 9077 edges · 167 communities (132 shown, 35 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 106 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2182a9ec`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- menu/constants.ts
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
- faNum
- home/data.ts
- passes.ts
- tags.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- toFaDigits
- PhoneCorner.tsx
- HarborHero.tsx
- ItemCard.tsx
- counter/layout.tsx
- games/package.json
- PricesRoom.tsx
- jsonld.tsx
- site.ts
- ItemSheet.tsx
- TodayBoard.tsx
- engine/page.tsx
- Dooz.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- اتاق‌ها (staff rooms, one per door)
- Tapes.tsx
- instagramFeed.ts
- [locale]/menu/page.tsx
- kit.tsx
- seed.ts
- payload.config.ts
- trayStore.ts
- CupArt.tsx
- persian.ts
- menu/queries.ts
- MenuDesk.tsx
- config.ts
- src/constants.ts
- MenuItems.ts
- next
- gameToken.ts
- contracts/package.json
- compilerOptions
- LiveRefresh.tsx
- security.ts
- voice.spec.ts
- route.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- SailNav.tsx
- demo-voices.ts
- web/package.json
- WaysTable.tsx
- menu/route.ts
- Shell.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- qrcode
- home/data.ts
- devDependencies
- HomeInstall.tsx
- DieCard.tsx
- games/actions.ts
- members/collections.ts
- engine/sections.ts
- MenuHero.tsx
- update.sh
- Composer.tsx
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- counter/actions.ts
- EngineRoom.tsx
- next.config.ts
- react
- find.ts
- jalali.ts
- contracts/src/index.ts
- (payload)/layout.tsx
- views.tsx
- setup-password.sh
- tokens/package.json
- ItemPanel
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- tehranDate
- pwa.ts
- @payloadcms/db-postgres
- proxy.ts
- Dooz
- keys.ts
- tokens/src/index.ts
- serverErrors.ts
- RecordFlow.tsx
- site.ts
- qr.ts
- track
- سرور آنلاین سایت (در حال ساخت)
- devDependencies
- persian.ts
- fonts.ts
- SignboardRoom.tsx
- Voices.ts
- install.sh
- dependencies
- @playwright/test
- scripts
- Architecture doc
- طرح پروفایل مهمان‌ها («کارت آبی»)
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- doors.ts
- shot.mjs
- SurveyDesk.tsx
- payload
- engine/server.ts
- کار تیمی (Team workflow guide)
- Three-stamp login sheet (phone, code, name/face)
- SeasonFeature.tsx
- MyCard.tsx
- install-git-hooks.sh
- AGENTS.md
- Morning daily job (archive board, expire sold-out, roll up stats)
- cdn-mode.sh
- engine-setup.sh
- read.mjs
- engine.spec.ts
- migrations/index.ts
- sitemap.ts
- Booth
- games.spec.ts
- SheetSwipe.tsx
- counter-music.spec.ts
- scripts
- surveys/data.ts
- Never invent café facts (prices, address, hours)
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 164 edges
2. `next` - 128 edges
3. `toFaDigits()` - 108 edges
4. `react` - 105 edges
5. `faNum()` - 68 edges
6. `actor()` - 64 edges
7. `say()` - 59 edges
8. `payload` - 44 edges
9. `MenuDesk()` - 43 edges
10. `holds()` - 38 edges

## Surprising Connections (you probably didn't know these)
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md

## Import Cycles
- None detected.

## Communities (167 total, 35 thin omitted)

### Community 0 - "menu/constants.ts"
Cohesion: 0.15
Nodes (17): SkinPicker(), MenuCategories, EMBLEM_ART, EMBLEMS, HOUR_RE, INKS, MEALS, FOLLOW_CATEGORY (+9 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.10
Nodes (36): RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton(), Tab (+28 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (46): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction(), TONES (+38 more)

### Community 5 - "members/server.ts"
Cohesion: 0.07
Nodes (46): DELETE(), dynamic, GET(), dynamic, MePage(), metadata, MyCard(), codeHashOf() (+38 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.09
Nodes (61): generateStaticParams(), getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), LAYOUTS, Story, CategoryDraft (+53 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.13
Nodes (21): ArticlePage(), authorLd(), generateMetadata(), revalidate, mediaAbsoluteUrl(), ArticleBar(), BackIcon(), BackToJournal() (+13 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.23
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.08
Nodes (47): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+39 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.11
Nodes (29): Invite, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+21 more)

### Community 12 - "faNum"
Cohesion: 0.15
Nodes (19): Ticket, at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip(), QrGlyph() (+11 more)

### Community 13 - "home/data.ts"
Cohesion: 0.14
Nodes (20): JALALI_MONTHS, jalaliDayMonth(), toJalali(), SeasonSheet, fa(), LENGTHS, SeasonDraft, SeasonPicker() (+12 more)

### Community 14 - "passes.ts"
Cohesion: 0.07
Nodes (38): dynamic, MISSES, POST(), JoinPage(), metadata, dynamic, GamesPage(), metadata (+30 more)

### Community 15 - "tags.ts"
Cohesion: 0.13
Nodes (26): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), single() (+18 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (18): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+10 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (40): dynamic, JournalRoom(), metadata, openStoryAction(), saveStoryAction(), Block, blockNode(), el() (+32 more)

### Community 19 - "toFaDigits"
Cohesion: 0.12
Nodes (27): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), toFaDigits() (+19 more)

### Community 20 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.14
Nodes (18): generateMetadata(), HomePage(), revalidate, HarborHero(), HERO_ART, HomeFlow(), Slotted, SpotlightWall() (+10 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.12
Nodes (33): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+25 more)

### Community 23 - "counter/layout.tsx"
Cohesion: 0.20
Nodes (13): CounterLayout(), metadata, viewport, SiteLayout(), websiteJsonLd(), swUrl(), AppFeel(), isWords() (+5 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (35): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices (+27 more)

### Community 26 - "jsonld.tsx"
Cohesion: 0.16
Nodes (21): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, JournalPage() (+13 more)

### Community 27 - "site.ts"
Cohesion: 0.13
Nodes (17): robots(), AboutPage(), revalidate, metadata, revalidate, VoicesPage(), cafeJsonLd(), DAY_MAP (+9 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (27): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+19 more)

### Community 29 - "TodayBoard.tsx"
Cohesion: 0.13
Nodes (17): Sheet(), CategoryEditor(), Board, BoardItem, AnnounceSheet(), Entry, Group, IDEAS (+9 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.13
Nodes (18): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+10 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.14
Nodes (29): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+21 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.15
Nodes (14): CLAUDE.md (project instructions for Claude), docker-compose.yml (local infra), SeaweedFS S3 gateway service (:8333), S3-compatible object storage for images/audio (access-checked voice file route), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+6 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 36 - "Tapes.tsx"
Cohesion: 0.10
Nodes (42): formatDayMonth(), formatDuration(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice (+34 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.07
Nodes (45): GET(), Init, kept, outboundFetch(), proxyAgent(), Album(), count(), Glyph() (+37 more)

### Community 38 - "[locale]/menu/page.tsx"
Cohesion: 0.13
Nodes (21): generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL, MenuPage(), revalidate, metadata (+13 more)

### Community 39 - "kit.tsx"
Cohesion: 0.13
Nodes (21): MePage(), LoginResult, PasswordResult, Eye(), JsFlag(), ExitIcon(), Leave(), LogoutKey() (+13 more)

### Community 40 - "seed.ts"
Cohesion: 0.14
Nodes (20): OFF_MENU, ctx(), main(), brand(), ctx(), dirname, Doc, ensureBucket() (+12 more)

### Community 41 - "payload.config.ts"
Cohesion: 0.09
Nodes (24): clean(), KEEP, onCollection(), onGlobal(), persianText(), AnalyticsEvents, Authors, group (+16 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "CupArt.tsx"
Cohesion: 0.38
Nodes (5): Bean(), Cube(), CupDiagram(), ING, TasteMeter()

### Community 44 - "persian.ts"
Cohesion: 0.21
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), searchKey(), weekday (+2 more)

### Community 45 - "menu/queries.ts"
Cohesion: 0.09
Nodes (39): daysBetween(), asMedia(), MediaLike, ORIGIN, relativeUrl(), tehranDate(), getShelf(), idOf() (+31 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.08
Nodes (31): roomScrollBack(), roomScrollTo(), roomScrollY(), blank(), Filters, GAPS, Has(), HasIcon (+23 more)

### Community 47 - "config.ts"
Cohesion: 0.17
Nodes (12): generateMetadata(), viewport, isLocale(), Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES (+4 more)

### Community 48 - "src/constants.ts"
Cohesion: 0.14
Nodes (19): parseEmbed(), Provider, aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow, responsesToCsv() (+11 more)

### Community 49 - "MenuItems.ts"
Cohesion: 0.10
Nodes (24): guardFields(), allow(), allowField(), holdsWorking(), isStaff(), publishedOrStaff(), staffField(), userOf() (+16 more)

### Community 50 - "next"
Cohesion: 0.08
Nodes (52): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+44 more)

### Community 51 - "gameToken.ts"
Cohesion: 0.15
Nodes (11): token(), until(), wait(), getMenu, fakeReq(), revalidateSite, runAfterChange(), sign() (+3 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "LiveRefresh.tsx"
Cohesion: 0.50
Nodes (4): firstAnswer, heard(), LIVE_EVENT, LiveRefresh()

### Community 55 - "security.ts"
Cohesion: 0.09
Nodes (49): deviceOf(), dynamic, POST(), dynamic, POST(), dynamic, GET(), dynamic (+41 more)

### Community 56 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 57 - "route.tsx"
Cohesion: 0.21
Nodes (14): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+6 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "SailNav.tsx"
Cohesion: 0.16
Nodes (13): defaultLocale, useSitePath(), AnalyticsTracker(), setSource(), HeaderShell(), NAV, NavKey, Move (+5 more)

### Community 60 - "demo-voices.ts"
Cohesion: 0.05
Nodes (33): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+25 more)

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.13
Nodes (24): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+16 more)

### Community 64 - "Shell.tsx"
Cohesion: 0.08
Nodes (37): dynamic, LoginPage(), metadata, safeNext(), dynamic, metadata, art(), dayLine() (+29 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "qrcode"
Cohesion: 0.40
Nodes (3): qrcode, bytes, require

### Community 67 - "home/data.ts"
Cohesion: 0.19
Nodes (10): Pick, Shelf, glide(), HOLDS, label(), SectionOrder(), Picker(), ShopWindow() (+2 more)

### Community 68 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 69 - "HomeInstall.tsx"
Cohesion: 0.19
Nodes (10): clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs, subscribe() (+2 more)

### Community 70 - "DieCard.tsx"
Cohesion: 0.19
Nodes (11): ChoiceGroupVM, between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS (+3 more)

### Community 71 - "games/actions.ts"
Cohesion: 0.29
Nodes (12): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, ticketOf(), TicketState, joinBase(), joinUrl() (+4 more)

### Community 72 - "members/collections.ts"
Cohesion: 0.14
Nodes (11): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+3 more)

### Community 73 - "engine/sections.ts"
Cohesion: 0.15
Nodes (23): bootEngine(), forcedOff(), storedModes(), withCeiling(), closed, EngineLog, EngineRoom, cleanModes() (+15 more)

### Community 74 - "MenuHero.tsx"
Cohesion: 0.24
Nodes (6): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote(), react-dom

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "Composer.tsx"
Cohesion: 0.12
Nodes (26): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+18 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "counter/actions.ts"
Cohesion: 0.12
Nodes (40): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+32 more)

### Community 80 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "react"
Cohesion: 0.12
Nodes (12): metadata, NotFound(), ErrorWatch(), TrackNotFound(), Bar(), fa(), MOOD_FA, SurveyResults() (+4 more)

### Community 83 - "find.ts"
Cohesion: 0.13
Nodes (21): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Findable, findVoices() (+13 more)

### Community 84 - "jalali.ts"
Cohesion: 0.18
Nodes (22): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+14 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (23): dynamic, MISSES, POST(), overLimit(), SignIn(), send(), verify(), phone() (+15 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "views.tsx"
Cohesion: 0.11
Nodes (23): Desk, DeskCategory, Dropdown(), HOURS, Option, QUARTERS, TimePick(), usePhone() (+15 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "ItemPanel"
Cohesion: 0.12
Nodes (19): faMoney(), DeskItem, DeskShelf, ItemPanel(), remove(), LayerDesigner(), MoneyInput(), priceText() (+11 more)

### Community 91 - "Hall"
Cohesion: 0.15
Nodes (10): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, GAMES (+2 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "tehranDate"
Cohesion: 0.10
Nodes (33): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+25 more)

### Community 96 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 98 - "proxy.ts"
Cohesion: 0.21
Nodes (14): sectionOfPath(), ensureEngine(), guestMode(), guestModeNow(), snapshot, config, EDGE_HEADERS, isEngineOwner() (+6 more)

### Community 100 - "keys.ts"
Cohesion: 0.14
Nodes (18): audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL, Users (+10 more)

### Community 101 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 103 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (37): metadata, RecordPage(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport (+29 more)

### Community 104 - "site.ts"
Cohesion: 0.15
Nodes (15): GET(), revalidate, GET(), revalidate, GET(), revalidate, lexicalToPlainText(), LexNode (+7 more)

### Community 105 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 107 - "track"
Cohesion: 0.26
Nodes (10): flush(), flushTrack(), getSource(), optedOut(), queue, sessionId(), track(), KEPT (+2 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 110 - "persian.ts"
Cohesion: 0.16
Nodes (12): FlavorMap(), FRESH, Marks(), Pen(), Props, Step, still(), STRONG (+4 more)

### Community 112 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 114 - "Voices.ts"
Cohesion: 0.15
Nodes (13): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+5 more)

### Community 116 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 117 - "@playwright/test"
Cohesion: 0.21
Nodes (4): adminApi(), isOn(), settled(), @playwright/test

### Community 118 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 119 - "Architecture doc"
Cohesion: 0.18
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 120 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 121 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 122 - "doors.ts"
Cohesion: 0.18
Nodes (16): badgesAction(), BadgeContext, Badges, FrameGate(), PersonVM, Frame(), Door, doorsFor() (+8 more)

### Community 124 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (13): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+5 more)

### Community 125 - "payload"
Cohesion: 0.11
Nodes (17): VISIT_FACTS, formatSlug(), slugField(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock (+9 more)

### Community 126 - "engine/server.ts"
Cohesion: 0.23
Nodes (17): currentSessionId(), device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER() (+9 more)

### Community 127 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (11): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod), کار تیمی (Team workflow guide) (+3 more)

### Community 128 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 129 - "SeasonFeature.tsx"
Cohesion: 0.25
Nodes (13): Card(), houseCardClass, seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, SeasonTile(), two() (+5 more)

### Community 130 - "MyCard.tsx"
Cohesion: 0.11
Nodes (20): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, Profile() (+12 more)

### Community 133 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 137 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 138 - "engine.spec.ts"
Cohesion: 0.20
Nodes (4): OWNED, BASE, KEEPER, ROOMS

### Community 158 - "sitemap.ts"
Cohesion: 0.29
Nodes (9): manifest(), everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap() (+1 more)

### Community 159 - "Booth"
Cohesion: 0.22
Nodes (8): Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo(), byDay()

### Community 160 - "games.spec.ts"
Cohesion: 0.25
Nodes (4): pages, codes, tag, @axe-core/playwright

### Community 161 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 163 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 164 - "surveys/data.ts"
Cohesion: 0.60
Nodes (4): getNotebook(), NoteSurvey, toDraft(), SurveyResults

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1022 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **35 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `SeasonFeature.tsx`, `MyCard.tsx`, `Gramophone.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `Stats.tsx`, `faNum`, `passes.ts`, `WritingDesk.tsx`, `toFaDigits`, `PhoneCorner.tsx`, `HarborHero.tsx`, `ItemCard.tsx`, `counter/layout.tsx`, `jsonld.tsx`, `site.ts`, `ItemSheet.tsx`, `sitemap.ts`, `engine/page.tsx`, `MenuExperience.tsx`, `Tapes.tsx`, `instagramFeed.ts`, `[locale]/menu/page.tsx`, `kit.tsx`, `menu/queries.ts`, `MenuDesk.tsx`, `config.ts`, `LiveRefresh.tsx`, `security.ts`, `route.tsx`, `SailNav.tsx`, `web/package.json`, `WaysTable.tsx`, `menu/route.ts`, `Shell.tsx`, `home/data.ts`, `DieCard.tsx`, `games/actions.ts`, `MenuHero.tsx`, `counter/actions.ts`, `EngineRoom.tsx`, `next.config.ts`, `react`, `(payload)/layout.tsx`, `views.tsx`, `SectionGate.tsx`, `tehranDate`, `proxy.ts`, `serverErrors.ts`, `RecordFlow.tsx`, `track`, `persian.ts`, `fonts.ts`, `SignboardRoom.tsx`, `doors.ts`, `SurveyDesk.tsx`, `engine/server.ts`?**
  _High betweenness centrality (0.238) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08636363636363636 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `SeasonFeature.tsx`, `Booth.tsx`, `MyCard.tsx`, `MusicRoom.tsx`, `Gramophone.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `Stats.tsx`, `games.ts`, `faNum`, `home/data.ts`, `passes.ts`, `PageLoading.tsx`, `WritingDesk.tsx`, `toFaDigits`, `PhoneCorner.tsx`, `HarborHero.tsx`, `ItemCard.tsx`, `counter/layout.tsx`, `PricesRoom.tsx`, `ItemSheet.tsx`, `TodayBoard.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `SheetSwipe.tsx`, `Tapes.tsx`, `[locale]/menu/page.tsx`, `kit.tsx`, `trayStore.ts`, `MenuDesk.tsx`, `config.ts`, `src/constants.ts`, `next`, `LiveRefresh.tsx`, `SailNav.tsx`, `web/package.json`, `WaysTable.tsx`, `Shell.tsx`, `home/data.ts`, `HomeInstall.tsx`, `DieCard.tsx`, `MenuHero.tsx`, `Composer.tsx`, `Insights.tsx`, `counter/actions.ts`, `EngineRoom.tsx`, `(payload)/layout.tsx`, `views.tsx`, `ItemPanel`, `tehranDate`, `RecordFlow.tsx`, `site.ts`, `persian.ts`, `SignboardRoom.tsx`, `doors.ts`, `SurveyDesk.tsx`?**
  _High betweenness centrality (0.182) - this node is a cross-community bridge._
- **Should `Booth.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10283687943262411 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `MusicRoom.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `Stats.tsx`, `passes.ts`, `WritingDesk.tsx`, `toFaDigits`, `HarborHero.tsx`, `jsonld.tsx`, `site.ts`, `engine/page.tsx`, `sitemap.ts`, `surveys/data.ts`, `Tapes.tsx`, `[locale]/menu/page.tsx`, `menu/queries.ts`, `next`, `security.ts`, `games/actions.ts`, `counter/actions.ts`, `tehranDate`, `site.ts`, `SignboardRoom.tsx`, `doors.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.065) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._