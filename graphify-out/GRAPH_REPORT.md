# Graph Report - Abi Cafe  (2026-11-01)

## Corpus Check
- 538 files · ~322,579 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 90 file(s) not represented in the graph (top: .css 77, (none) 8, .example 2)

## Summary
- 3421 nodes · 9639 edges · 169 communities (130 shown, 39 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 109 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b7beaf52`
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
- SiteFooter.tsx
- tags.ts
- dependencies
- games.ts
- server-only
- Posts.ts
- react
- counter/actions.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- tehranDate
- [locale]/page.tsx
- matchScore
- payload.ts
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
- server-only
- HourPicks.tsx
- trayStore.ts
- views.tsx
- passes.ts
- VoiceRecorder.tsx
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
- skins.ts
- route.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- 20261031_015100_v26_cup_layers.ts
- ref_vitest
- web/package.json
- WaysTable.tsx
- menu/route.ts
- Shell.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Surveys.ts
- ShopWindow.tsx
- voices-unpublish.test.ts
- access.ts
- SurveyDesk.tsx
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
- src/constants.ts
- (payload)/layout.tsx
- toFaDigits
- setup-password.sh
- tokens/package.json
- engine.spec.ts
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- doors.ts
- menu/queries.ts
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
- surveys/data.ts
- کار تیمی (Team workflow guide)
- engine.test.ts
- CafeTables.ts
- SurveyResults.tsx
- read.mjs
- apps_web_src_modules_counter_rooms_rooms_module
- sfx.ts
- holds
- SailNav.tsx
- install-git-hooks.sh
- inkCenter.ts
- tasks/actions.ts
- cdn-mode.sh
- engine-setup.sh
- Morning daily job (archive board, expire sold-out, roll up stats)
- tokens/src/index.ts
- season.spec.ts
- counter-music.spec.ts
- @payloadcms/db-postgres
- LiveRefresh.tsx
- games.spec.ts
- loadEngine
- persianText.ts
- voice.spec.ts
- engine/server.ts
- shot.mjs
- SheetSwipe.tsx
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
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Nothing fabricated is published`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Communities (169 total, 39 thin omitted)

### Community 0 - "[locale]/menu/page.tsx"
Cohesion: 0.08
Nodes (47): GET(), revalidate, GET(), revalidate, robots(), generateMetadata(), MEAL_LABEL, MenuPage() (+39 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.06
Nodes (57): formatDuration(), len(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details (+49 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.12
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (45): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction() (+37 more)

### Community 5 - "members/server.ts"
Cohesion: 0.10
Nodes (32): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac() (+24 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.11
Nodes (44): generateStaticParams(), getPayloadClient, CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction(), first() (+36 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (33): ArticlePage(), authorLd(), generateMetadata(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar(), BackIcon() (+25 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.24
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 9 - "tags.ts"
Cohesion: 0.13
Nodes (27): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readTags() (+19 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (41): centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door(), go() (+33 more)

### Community 12 - "server-only"
Cohesion: 0.10
Nodes (35): SECURE_COOKIES, issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf() (+27 more)

### Community 13 - "Posts.ts"
Cohesion: 0.13
Nodes (15): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+7 more)

### Community 14 - "react"
Cohesion: 0.10
Nodes (22): ExitIcon(), Leave(), LogoutKey(), PhotoPicker(), square(), Sheet(), Toast, useDialog() (+14 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.07
Nodes (58): dynamic, LoginPage(), metadata, safeNext(), clientIp(), forgetRate(), ActionResult, audit() (+50 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (19): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+11 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (35): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+27 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.06
Nodes (43): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+35 more)

### Community 20 - "tehranDate"
Cohesion: 0.14
Nodes (16): Body(), ForYou(), mark(), markNoteAction(), Kind, NoteIcon(), TaskIcon(), TasksRoom() (+8 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (20): generateMetadata(), HomePage(), revalidate, HarborHero(), HERO_ART, HomeFlow(), Slotted, SpotlightWall() (+12 more)

### Community 22 - "matchScore"
Cohesion: 0.18
Nodes (15): normalizeFa(), searchKey(), toLatinDigits(), FA, faWord(), haystack, latinWord(), matchScore() (+7 more)

### Community 23 - "payload.ts"
Cohesion: 0.16
Nodes (20): saveWindowAction(), Done, logRoom(), saveSignboardAction(), deleteSurveyAction(), saveSurveyAction(), setSurveyStatusAction(), SurveyWords (+12 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (35): faMoney(), PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices (+27 more)

### Community 26 - "[slug]/page/[n]/page.tsx"
Cohesion: 0.09
Nodes (40): AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+32 more)

### Community 27 - "[locale]/layout.tsx"
Cohesion: 0.22
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.10
Nodes (29): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+21 more)

### Community 29 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 30 - "formatPrice"
Cohesion: 0.13
Nodes (35): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+27 more)

### Community 31 - "Hall.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.07
Nodes (48): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+40 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 36 - "Stats.tsx"
Cohesion: 0.08
Nodes (53): dynamic, metadata, ReportsRoom(), DEVICES, Drizzle, getStats(), HOSTS, ItemRow (+45 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.07
Nodes (47): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), Album() (+39 more)

### Community 38 - "SurveyRunner.tsx"
Cohesion: 0.09
Nodes (29): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), ARABIC_TO_PERSIAN (+21 more)

### Community 39 - "tehran.ts"
Cohesion: 0.19
Nodes (10): clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs, subscribe() (+2 more)

### Community 40 - "server-only"
Cohesion: 0.14
Nodes (25): dynamic, metadata, MusicPage(), asMedia(), MediaLike, ORIGIN, relativeUrl(), Sheet (+17 more)

### Community 41 - "HourPicks.tsx"
Cohesion: 0.19
Nodes (7): HourGlyph(), HourPicks(), Daypart, LAYERS, TABLE_CUP, ChalkNote(), react-dom

### Community 42 - "trayStore.ts"
Cohesion: 0.19
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "views.tsx"
Cohesion: 0.15
Nodes (19): JALALI_MONTHS, Desk, DeskCategory, DeskItem, TimePick(), BadgesView(), clamp(), Drag (+11 more)

### Community 44 - "passes.ts"
Cohesion: 0.13
Nodes (22): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+14 more)

### Community 45 - "VoiceRecorder.tsx"
Cohesion: 0.22
Nodes (16): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+8 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (42): roomScrollBack(), roomScrollTo(), roomScrollY(), DeskShelf, blank(), Filters, GAPS, Has() (+34 more)

### Community 47 - "faNum"
Cohesion: 0.14
Nodes (20): faNum(), Board, BoardItem, AnnounceSheet(), Entry, Group, IDEAS, initial() (+12 more)

### Community 48 - "tehranDate"
Cohesion: 0.12
Nodes (22): dynamic, metadata, TodayRoom(), tehranDate(), tehranDayLine(), Drizzle, getTables(), qrSvg() (+14 more)

### Community 49 - "DieCard.tsx"
Cohesion: 0.29
Nodes (7): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS

### Community 50 - "next"
Cohesion: 0.08
Nodes (39): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+31 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "EngineRoom.tsx"
Cohesion: 0.12
Nodes (27): manifest(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+19 more)

### Community 55 - "security.ts"
Cohesion: 0.11
Nodes (48): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), DELETE() (+40 more)

### Community 56 - "skins.ts"
Cohesion: 0.18
Nodes (14): SkinPicker(), INKS, categorySkin(), FOLLOW_CATEGORY, FOLLOW_INK, INK_SKIN, isSkin(), itemSkin() (+6 more)

### Community 57 - "route.tsx"
Cohesion: 0.15
Nodes (16): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+8 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "ref_vitest"
Cohesion: 0.19
Nodes (9): token(), until(), wait(), states, sign(), signGuestToken(), verifyGuestToken(), guestNameSchema (+1 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (22): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+14 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.09
Nodes (30): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+22 more)

### Community 64 - "Shell.tsx"
Cohesion: 0.10
Nodes (36): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+28 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Surveys.ts"
Cohesion: 0.20
Nodes (9): formatSlug(), slugField(), slugify(), MenuCategories, common, options, questionBlocks, surveyResultsAccess (+1 more)

### Community 67 - "ShopWindow.tsx"
Cohesion: 0.14
Nodes (18): Pick, Shelf, Window, glide(), PageMap(), Part, sectionLabel(), Status (+10 more)

### Community 68 - "voices-unpublish.test.ts"
Cohesion: 0.67
Nodes (3): fakeReq(), revalidateSite, runAfterChange()

### Community 69 - "access.ts"
Cohesion: 0.14
Nodes (20): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+12 more)

### Community 70 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (13): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+5 more)

### Community 71 - "Tapes.tsx"
Cohesion: 0.10
Nodes (41): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+33 more)

### Community 72 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 73 - "tasks/actions.ts"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 74 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "faNum"
Cohesion: 0.12
Nodes (26): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove(), save() (+18 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.11
Nodes (13): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, member-sessions (abi_member cookie, 180 days) (+5 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "payload.config.ts"
Cohesion: 0.10
Nodes (20): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+12 more)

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
Cohesion: 0.16
Nodes (27): addMonths(), daysBetween(), jalaliDayMonth(), jalaliMonthLength(), monthsRange(), toJalali(), getShelf(), idOf() (+19 more)

### Community 85 - "src/constants.ts"
Cohesion: 0.07
Nodes (37): deviceOf(), dynamic, POST(), PublicQuestion, answersOf(), csvCell(), QuestionResult, ResponseRow (+29 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "toFaDigits"
Cohesion: 0.16
Nodes (13): toFaDigits(), Dropdown(), HOURS, Option, QUARTERS, usePhone(), Pick(), Bean() (+5 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "engine.spec.ts"
Cohesion: 0.18
Nodes (5): OWNED, BASE, KEEPER, ROOMS, @axe-core/playwright

### Community 91 - "Hall"
Cohesion: 0.15
Nodes (10): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, Invite (+2 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "doors.ts"
Cohesion: 0.15
Nodes (21): dynamic, KeysPage(), metadata, dynamic, MePage(), metadata, PersonVM, Door (+13 more)

### Community 96 - "menu/queries.ts"
Cohesion: 0.12
Nodes (22): ChoiceGroupVM, Menu, DietTag, Emblem, EMBLEM_ART, HOUR_RE, Ingredient, Ink (+14 more)

### Community 98 - "state.ts"
Cohesion: 0.17
Nodes (17): GuestMode, sectionOfPath(), counterModeNow(), G, guestModeNow(), keysIn(), modesNow(), snapshot (+9 more)

### Community 99 - "ref_path"
Cohesion: 0.06
Nodes (22): vite-tsconfig-paths, brand, fs, out, path, sharp, waves, args (+14 more)

### Community 100 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 101 - "[locale]/layout.tsx"
Cohesion: 0.11
Nodes (24): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+16 more)

### Community 103 - "RecordFlow.tsx"
Cohesion: 0.11
Nodes (20): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+12 more)

### Community 107 - "track"
Cohesion: 0.16
Nodes (17): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), getSource(), optedOut() (+9 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "seed.ts"
Cohesion: 0.08
Nodes (31): Item, MEALS, Demo, DEMOS, dirname, hum(), ref(), run() (+23 more)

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
Cohesion: 0.23
Nodes (5): pages, adminApi(), isOn(), settled(), @playwright/test

### Community 118 - "surveys/data.ts"
Cohesion: 0.24
Nodes (10): dynamic, metadata, SITE, SurveysRoom(), getNotebook(), NoteSurvey, toDraft(), aggregateSurvey() (+2 more)

### Community 119 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+7 more)

### Community 122 - "engine.test.ts"
Cohesion: 0.20
Nodes (7): DEFAULT_MODES, base32(), totpAt(), RFC-6238, RFC-6238, bytes, require

### Community 123 - "CafeTables.ts"
Cohesion: 0.27
Nodes (8): Table, forgetTableCodes(), CafeTables, CODE_RE, STATE_LABEL, TABLE_NAME_MAX, TABLE_STATES, TableState

### Community 124 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 125 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 127 - "apps_web_src_modules_counter_rooms_rooms_module"
Cohesion: 0.31
Nodes (6): fresh(), newOption(), ShelvesView(), pick(), remove(), save()

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "holds"
Cohesion: 0.07
Nodes (37): GamePasses, isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+29 more)

### Community 130 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 132 - "inkCenter.ts"
Cohesion: 0.23
Nodes (12): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+4 more)

### Community 133 - "tasks/actions.ts"
Cohesion: 0.39
Nodes (7): createNoteAction(), fresh(), mark(), NoteInput, seenNotesAction(), setNoteActiveAction(), dayFor()

### Community 137 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 138 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 140 - "season.spec.ts"
Cohesion: 0.29
Nodes (6): MONTH_THEMES, MORE, now, OFF, setSeason(), thisMonth

### Community 147 - "LiveRefresh.tsx"
Cohesion: 0.50
Nodes (4): firstAnswer, heard(), LIVE_EVENT, LiveRefresh()

### Community 158 - "loadEngine"
Cohesion: 0.40
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 160 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 161 - "voice.spec.ts"
Cohesion: 0.40
Nodes (4): call(), created, photoFile, speak()

### Community 166 - "engine/server.ts"
Cohesion: 0.26
Nodes (16): getStaff, lockAction(), device(), engineConfigured(), engineOwner(), engineSession(), ensureEngine(), lockEngine() (+8 more)

### Community 170 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1070 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **39 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `[slug]/page/[n]/page.tsx` to `[locale]/menu/page.tsx`, `Gramophone.tsx`, `SailNav.tsx`, `MusicRoom.tsx`, `tasks/actions.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `members/server.ts`, `SiteFooter.tsx`, `server-only`, `react`, `counter/actions.ts`, `WritingDesk.tsx`, `MyCard.tsx`, `LiveRefresh.tsx`, `[locale]/page.tsx`, `payload.ts`, `[locale]/layout.tsx`, `ItemSheet.tsx`, `formatPrice`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `Stats.tsx`, `instagramFeed.ts`, `SurveyRunner.tsx`, `engine/server.ts`, `server-only`, `HourPicks.tsx`, `views.tsx`, `passes.ts`, `VoiceRecorder.tsx`, `MenuDesk.tsx`, `tehranDate`, `DieCard.tsx`, `next`, `EngineRoom.tsx`, `security.ts`, `route.tsx`, `web/package.json`, `WaysTable.tsx`, `menu/route.ts`, `Shell.tsx`, `ShopWindow.tsx`, `SurveyDesk.tsx`, `Tapes.tsx`, `next.config.ts`, `(payload)/layout.tsx`, `SectionGate.tsx`, `doors.ts`, `menu/queries.ts`, `state.ts`, `[locale]/layout.tsx`, `serverErrors.ts`, `RecordFlow.tsx`, `track`, `watch.ts`, `surveys/data.ts`?**
  _High betweenness centrality (0.229) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `[locale]/menu/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07570621468926554 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `[locale]/menu/page.tsx`, `Gramophone.tsx`, `Booth.tsx`, `SailNav.tsx`, `MusicRoom.tsx`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `games.ts`, `server-only`, `counter/actions.ts`, `PageLoading.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `tehranDate`, `[locale]/page.tsx`, `LiveRefresh.tsx`, `payload.ts`, `PricesRoom.tsx`, `ItemSheet.tsx`, `formatPrice`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `Stats.tsx`, `SurveyRunner.tsx`, `tehran.ts`, `server-only`, `HourPicks.tsx`, `trayStore.ts`, `views.tsx`, `SheetSwipe.tsx`, `VoiceRecorder.tsx`, `MenuDesk.tsx`, `faNum`, `DieCard.tsx`, `EngineRoom.tsx`, `web/package.json`, `WaysTable.tsx`, `Shell.tsx`, `ShopWindow.tsx`, `SurveyDesk.tsx`, `Tapes.tsx`, `faNum`, `Insights.tsx`, `(payload)/layout.tsx`, `toFaDigits`, `menu/queries.ts`, `[locale]/layout.tsx`, `RecordFlow.tsx`, `track`, `watch.ts`, `SignboardRoom.tsx`, `SurveyResults.tsx`, `apps_web_src_modules_counter_rooms_rooms_module`?**
  _High betweenness centrality (0.144) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `[locale]/menu/page.tsx`, `MusicRoom.tsx`, `tasks/actions.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `server-only`, `counter/actions.ts`, `WritingDesk.tsx`, `[locale]/page.tsx`, `payload.ts`, `[slug]/page/[n]/page.tsx`, `loadEngine`, `Stats.tsx`, `SurveyRunner.tsx`, `engine/server.ts`, `server-only`, `passes.ts`, `tehranDate`, `next`, `security.ts`, `route.tsx`, `Shell.tsx`, `Tapes.tsx`, `jalali.ts`, `src/constants.ts`, `doors.ts`, `menu/queries.ts`, `watch.ts`, `SignboardRoom.tsx`, `surveys/data.ts`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._