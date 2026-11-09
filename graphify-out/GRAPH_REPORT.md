# Graph Report - Abi Cafe  (2026-11-09)

## Corpus Check
- 601 files · ~364,479 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 96 file(s) not represented in the graph (top: .css 83, (none) 8, .example 2)

## Summary
- 3895 nodes · 11286 edges · 147 communities (129 shown, 18 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 122 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `05aef73f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Stats.tsx
- Gramophone.tsx
- Booth.tsx
- instagramFeed.ts
- MusicRoom.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- react
- skins.ts
- dependencies
- HallView.tsx
- server-only
- engine.spec.ts
- TableRoom.tsx
- ledger.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- VoiceRecorder.tsx
- notes.ts
- [locale]/page.tsx
- Surveys.ts
- games.spec.ts
- games/package.json
- PricesRoom.tsx
- [slug]/page/[n]/page.tsx
- card.ts
- ItemSheet.tsx
- MenuExperience.tsx
- formatPrice
- Hall.ts
- ref_path
- CLAUDE.md (project instructions for Claude)
- scripts
- ipad.cjs
- reports/data.ts
- instagramFeed.ts
- counter/layout.tsx
- Shell.tsx
- menu/queries.ts
- contracts/src/index.ts
- trayStore.ts
- counter/actions.ts
- PricesRoom
- Dooz
- MenuDesk.tsx
- faNum
- getMenu
- session.ts
- next
- ShopWindow.tsx
- contracts/package.json
- compilerOptions
- HomeInstall.tsx
- CupArt.tsx
- SurveyDesk.tsx
- counter/actions.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- 20261031_015100_v26_cup_layers.ts
- dependencies
- web/package.json
- engine/server.ts
- tehranDate
- PhoneCorner.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- counter/me/page.tsx
- home/data.ts
- read.mjs
- counter-music.spec.ts
- calls.ts
- qrcode
- member-sms.test.ts
- کار تیمی (Team workflow guide)
- qr.ts
- update.sh
- Composer.tsx
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- json
- Tapes.tsx
- next.config.ts
- surveys/queries.ts
- اتاق‌ها (staff rooms, one per door)
- SailNav.tsx
- (payload)/layout.tsx
- setup-password.sh
- tokens/package.json
- SiteFooter.tsx
- Hall.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- route.tsx
- doors.ts
- passes.ts
- tables/limits.ts
- ProfileHome.tsx
- pwa.ts
- find.ts
- AGENTS.md
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- SurveyResults.tsx
- payload.config.ts
- SignboardRoom.tsx
- install.sh
- WaysTable.tsx
- @playwright/test
- engine/page.tsx
- Architecture doc
- site.ts
- points/actions.ts
- SheetSwipe.tsx
- instagram-avatar-genz.cjs
- [locale]/layout.tsx
- sfx.ts
- keys.ts
- [locale]/layout.tsx
- install-git-hooks.sh
- inkCenter.ts
- import-music.ts
- cdn-mode.sh
- engine-setup.sh
- Hall.ts
- ref_vitest
- @payloadcms/db-postgres
- voice.spec.ts
- toFaDigits
- instagram.ts
- tokens/src/index.ts
- shot.mjs
- SurveyRunner.tsx
- serverErrors.ts
- scripts
- track
- RecordFlow.tsx
- members.spec.ts
- Booth
- devDependencies
- scripts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 212 edges
2. `toFaDigits()` - 148 edges
3. `next` - 141 edges
4. `react` - 123 edges
5. `actor()` - 78 edges
6. `faNum()` - 77 edges
7. `say()` - 73 edges
8. `@payloadcms/db-postgres` - 52 edges
9. `logRoom()` - 49 edges
10. `payload` - 47 edges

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

## Communities (147 total, 18 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.08
Nodes (47): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+39 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.07
Nodes (51): formatDuration(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton() (+43 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.08
Nodes (38): envFile, [model = 'gemini-3.8-flash-tts', voice = 'Zephyr'], ones, out, root, tables(), takes, tens (+30 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.06
Nodes (60): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+52 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (31): dynamic, POST(), dynamic, MePage(), metadata, TAB_IDS, codeHashOf(), CodeResult (+23 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (64): generateStaticParams(), getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+56 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (35): ArticlePage(), authorLd(), generateMetadata(), revalidate, cafeJsonLd(), asMedia(), mediaAbsoluteUrl(), MediaLike (+27 more)

### Community 8 - "react"
Cohesion: 0.06
Nodes (44): setChoice(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CharacterFace(), openPhoto(), PhotoCrop() (+36 more)

### Community 9 - "skins.ts"
Cohesion: 0.18
Nodes (15): SkinPicker(), categorySkin(), FOLLOW_CATEGORY, FOLLOW_INK, INK_SKIN, isSkin(), itemSkin(), Skin (+7 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.06
Nodes (46): Invite, JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl() (+38 more)

### Community 12 - "server-only"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 13 - "engine.spec.ts"
Cohesion: 0.16
Nodes (4): OWNED, BASE, KEEPER, ROOMS

### Community 14 - "TableRoom.tsx"
Cohesion: 0.13
Nodes (29): useToast(), blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), setCallDutyAction() (+21 more)

### Community 15 - "ledger.ts"
Cohesion: 0.27
Nodes (11): toLatinDigits(), isMissing(), parseThousands(), Prices, roundTo(), showThousands(), Field(), move() (+3 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (19): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+11 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (37): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+29 more)

### Community 19 - "VoiceRecorder.tsx"
Cohesion: 0.15
Nodes (23): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+15 more)

### Community 20 - "notes.ts"
Cohesion: 0.10
Nodes (34): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+26 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.11
Nodes (24): generateMetadata(), HomePage(), revalidate, HERO_NIGHT_SCRIPT, isDarkNow(), HarborHero(), HERO_ART, HomeFlow() (+16 more)

### Community 22 - "Surveys.ts"
Cohesion: 0.09
Nodes (22): formatSlug(), slugField(), normalizeFa(), readingMinutes(), slugify(), articleBlocks, EmbedBlock, FigureBlock (+14 more)

### Community 23 - "games.spec.ts"
Cohesion: 0.18
Nodes (4): codes, phone(), tag, @axe-core/playwright

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.14
Nodes (18): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, Bulk, dayOf() (+10 more)

### Community 26 - "[slug]/page/[n]/page.tsx"
Cohesion: 0.10
Nodes (41): AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+33 more)

### Community 27 - "card.ts"
Cohesion: 0.06
Nodes (79): fromJalali(), pad(), up(), activityOf(), CardFields, Drizzle, faceDay(), factsOf() (+71 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.07
Nodes (43): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), flagOf(), ING, ItemSheet() (+35 more)

### Community 29 - "MenuExperience.tsx"
Cohesion: 0.06
Nodes (57): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+49 more)

### Community 30 - "formatPrice"
Cohesion: 0.15
Nodes (27): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+19 more)

### Community 31 - "Hall.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "ref_path"
Cohesion: 0.05
Nodes (30): Demo, DEMOS, dirname, hum(), ref(), run(), DRAWN, MEDIA_KEYS (+22 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off) (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 36 - "reports/data.ts"
Cohesion: 0.19
Nodes (15): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+7 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.13
Nodes (23): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPost (+15 more)

### Community 38 - "counter/layout.tsx"
Cohesion: 0.11
Nodes (21): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+13 more)

### Community 39 - "Shell.tsx"
Cohesion: 0.11
Nodes (32): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+24 more)

### Community 40 - "menu/queries.ts"
Cohesion: 0.10
Nodes (21): NEW, ChoiceGroupVM, TAG_LABEL, DIET_TAGS, DietTag, EMBLEM_ART, EMBLEMS, HOUR_RE (+13 more)

### Community 41 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (22): deviceOf(), dynamic, POST(), attribute(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput (+14 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.09
Nodes (34): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, closeIcon (+26 more)

### Community 43 - "counter/actions.ts"
Cohesion: 0.15
Nodes (17): LoginResult, PasswordResult, setNameAction(), Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon() (+9 more)

### Community 44 - "PricesRoom"
Cohesion: 0.27
Nodes (8): pricesOf(), PricesRoom(), applyBulk(), closeBulk(), entriesFor(), saveLine(), signed(), slide()

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (77): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), faNum(), Toast, Desk, DeskCategory (+69 more)

### Community 47 - "faNum"
Cohesion: 0.12
Nodes (20): Board, BoardCategory, BoardItem, BoardShelf, AnnounceSheet(), Entry, Group, IDEAS (+12 more)

### Community 48 - "getMenu"
Cohesion: 0.26
Nodes (11): sectionOfPath(), guestModeNow(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL (+3 more)

### Community 49 - "session.ts"
Cohesion: 0.12
Nodes (23): dynamic, JournalRoom(), metadata, dynamic, LoginPage(), metadata, safeNext(), dynamic (+15 more)

### Community 50 - "next"
Cohesion: 0.07
Nodes (48): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, MenuRoom() (+40 more)

### Community 51 - "ShopWindow.tsx"
Cohesion: 0.17
Nodes (19): Pick, Shelf, Window, glide(), PageMap(), Part, sectionLabel(), Status (+11 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "HomeInstall.tsx"
Cohesion: 0.16
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 55 - "CupArt.tsx"
Cohesion: 0.32
Nodes (6): Bean(), Cube(), CupDiagram(), ING, TasteMeter(), INGREDIENTS

### Community 56 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (13): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+5 more)

### Community 57 - "counter/actions.ts"
Cohesion: 0.13
Nodes (37): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+29 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.17
Nodes (19): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+11 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (26): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+18 more)

### Community 62 - "engine/server.ts"
Cohesion: 0.06
Nodes (72): dynamic, EnginePage(), metadata, manifest(), lockAction(), setModeAction(), SwitchResult, unlockAction() (+64 more)

### Community 63 - "tehranDate"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "PhoneCorner.tsx"
Cohesion: 0.07
Nodes (60): formatDayMonth(), Browse(), Finding, RowFace(), START, BODY, cord(), CORD_DOWN (+52 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "counter/me/page.tsx"
Cohesion: 0.17
Nodes (14): ClosedRoom(), dynamic, metadata, dynamic, MePage(), metadata, ExitIcon(), Leave() (+6 more)

### Community 67 - "home/data.ts"
Cohesion: 0.08
Nodes (49): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), g2d(), isLeapJalali() (+41 more)

### Community 68 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 70 - "calls.ts"
Cohesion: 0.08
Nodes (43): dynamic, GET(), dynamic, POST(), dynamic, POST(), dynamic, GET() (+35 more)

### Community 71 - "qrcode"
Cohesion: 0.40
Nodes (3): qrcode, bytes, require

### Community 73 - "کار تیمی (Team workflow guide)"
Cohesion: 0.22
Nodes (8): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), کار تیمی (Team workflow guide), graphify setup (uv tool install graphifyy, graphify hook install merge driver), Shared hot-spot files (coordinate before editing), allowedDevOrigins for phone testing on LAN

### Community 74 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "Composer.tsx"
Cohesion: 0.13
Nodes (24): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove(), save() (+16 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.06
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "json"
Cohesion: 0.10
Nodes (63): POST(), dynamic, POST(), dynamic, GET(), DELETE(), dynamic, GET() (+55 more)

### Community 80 - "Tapes.tsx"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "surveys/queries.ts"
Cohesion: 0.16
Nodes (15): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+7 more)

### Community 83 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.12
Nodes (15): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), DailyStats (nightly rollup of raw events), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export) (+7 more)

### Community 85 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SiteFooter.tsx"
Cohesion: 0.25
Nodes (13): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+5 more)

### Community 91 - "Hall.ts"
Cohesion: 0.23
Nodes (4): clear(), Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.18
Nodes (11): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+3 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 96 - "route.tsx"
Cohesion: 0.11
Nodes (23): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+15 more)

### Community 97 - "doors.ts"
Cohesion: 0.18
Nodes (16): dynamic, KeysPage(), metadata, PersonVM, Door, doorsFor(), fa(), tableScansSince() (+8 more)

### Community 98 - "passes.ts"
Cohesion: 0.08
Nodes (35): token(), until(), wait(), dynamic, MISSES, dynamic, POST(), dynamic (+27 more)

### Community 100 - "tables/limits.ts"
Cohesion: 0.10
Nodes (21): ago(), CallAlerts(), sleep(), Voice, acceptCallAction(), Table, cachedStates(), forgetTableCodes() (+13 more)

### Community 102 - "ProfileHome.tsx"
Cohesion: 0.09
Nodes (42): Loading(), LedgerLine, CodeSheet(), Digits(), Hero(), Moment, pointsShare(), sentence() (+34 more)

### Community 103 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 104 - "find.ts"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.15
Nodes (18): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+10 more)

### Community 110 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 111 - "payload.config.ts"
Cohesion: 0.06
Nodes (35): clean(), KEEP, onCollection(), onGlobal(), persianText(), AnalyticsEvents, Authors, group (+27 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 116 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 117 - "@playwright/test"
Cohesion: 0.21
Nodes (5): pages, adminApi(), isOn(), settled(), @playwright/test

### Community 118 - "engine/page.tsx"
Cohesion: 0.21
Nodes (9): fa(), Grade, WatchDeck(), when, Drizzle, getWatch(), num(), Row (+1 more)

### Community 119 - "Architecture doc"
Cohesion: 0.13
Nodes (13): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+5 more)

### Community 121 - "site.ts"
Cohesion: 0.09
Nodes (38): GET(), revalidate, GET(), revalidate, robots(), generateMetadata(), generateStaticParams(), MenuItemPage() (+30 more)

### Community 124 - "points/actions.ts"
Cohesion: 0.08
Nodes (52): formatNumber(), tehranDate(), Sheet(), cardOf(), findCardAction(), FoundCard, MemberDoc, renewCardAction() (+44 more)

### Community 125 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 126 - "instagram-avatar-genz.cjs"
Cohesion: 0.20
Nodes (7): { chromium }, designs, fluke(), flukeMark(), fs, subs, T

### Community 127 - "[locale]/layout.tsx"
Cohesion: 0.12
Nodes (19): generateMetadata(), SiteLayout(), viewport, isLocale(), websiteJsonLd(), OG_IMAGE, applyMode(), MODE_BAR (+11 more)

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "keys.ts"
Cohesion: 0.07
Nodes (49): guardFields(), allow(), allowField(), holdsWorking(), isStaff(), nobody(), staffField(), userOf() (+41 more)

### Community 130 - "[locale]/layout.tsx"
Cohesion: 0.17
Nodes (13): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+5 more)

### Community 132 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 133 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 138 - "Hall.ts"
Cohesion: 0.29
Nodes (6): Guest, GuestT, HALL_CHANNEL, HallState, GAMES, @colyseus/schema

### Community 139 - "ref_vitest"
Cohesion: 0.33
Nodes (4): states, fakeReq(), revalidateSite, runAfterChange()

### Community 149 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 151 - "toFaDigits"
Cohesion: 0.08
Nodes (39): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, toFaDigits(), weekday, HOURS, CardFront() (+31 more)

### Community 156 - "instagram.ts"
Cohesion: 0.18
Nodes (16): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+8 more)

### Community 158 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 164 - "SurveyRunner.tsx"
Cohesion: 0.23
Nodes (14): getSource(), FirstAsk(), Answers, Final(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer() (+6 more)

### Community 166 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 170 - "track"
Cohesion: 0.19
Nodes (13): metadata, NotFound(), flush(), flushTrack(), optedOut(), queue, sessionId(), track() (+5 more)

### Community 173 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (28): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+20 more)

### Community 182 - "members.spec.ts"
Cohesion: 0.32
Nodes (3): axe(), getCard(), latin()

### Community 186 - "Booth"
Cohesion: 0.22
Nodes (8): Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo(), byDay()

### Community 190 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 192 - "scripts"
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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1197 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Stats.tsx`, `Gramophone.tsx`, `[locale]/layout.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `react`, `HallView.tsx`, `server-only`, `TableRoom.tsx`, `WritingDesk.tsx`, `VoiceRecorder.tsx`, `notes.ts`, `[locale]/page.tsx`, `toFaDigits`, `[slug]/page/[n]/page.tsx`, `ItemSheet.tsx`, `MenuExperience.tsx`, `formatPrice`, `SurveyRunner.tsx`, `serverErrors.ts`, `counter/layout.tsx`, `Shell.tsx`, `menu/queries.ts`, `track`, `counter/actions.ts`, `trayStore.ts`, `RecordFlow.tsx`, `MenuDesk.tsx`, `getMenu`, `session.ts`, `ShopWindow.tsx`, `SurveyDesk.tsx`, `counter/actions.ts`, `web/package.json`, `engine/server.ts`, `tehranDate`, `PhoneCorner.tsx`, `counter/me/page.tsx`, `calls.ts`, `json`, `next.config.ts`, `surveys/queries.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `SectionGate.tsx`, `route.tsx`, `doors.ts`, `passes.ts`, `ProfileHome.tsx`, `WaysTable.tsx`, `site.ts`, `points/actions.ts`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.218) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Stats.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08470588235294117 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Stats.tsx`, `Gramophone.tsx`, `[locale]/layout.tsx`, `Booth.tsx`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `HallView.tsx`, `server-only`, `TableRoom.tsx`, `WritingDesk.tsx`, `VoiceRecorder.tsx`, `notes.ts`, `[locale]/page.tsx`, `toFaDigits`, `PricesRoom.tsx`, `ItemSheet.tsx`, `MenuExperience.tsx`, `formatPrice`, `SurveyRunner.tsx`, `counter/layout.tsx`, `Shell.tsx`, `track`, `counter/actions.ts`, `trayStore.ts`, `RecordFlow.tsx`, `MenuDesk.tsx`, `faNum`, `session.ts`, `ShopWindow.tsx`, `HomeInstall.tsx`, `SurveyDesk.tsx`, `counter/actions.ts`, `web/package.json`, `engine/server.ts`, `PhoneCorner.tsx`, `counter/me/page.tsx`, `home/data.ts`, `Composer.tsx`, `Insights.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `route.tsx`, `tables/limits.ts`, `ProfileHome.tsx`, `SurveyResults.tsx`, `SignboardRoom.tsx`, `WaysTable.tsx`, `site.ts`, `points/actions.ts`, `SheetSwipe.tsx`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.159) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `@payloadcms/db-postgres` connect `@payloadcms/db-postgres` to `ref_path`, `Stats.tsx`, `calls.ts`, `menu/queries.ts`, `card.ts`, `seed.ts`, `Blue Card guest profile (کارت آبی)`, `Insights.tsx`, `payload.config.ts`, `engine/page.tsx`, `20261031_015100_v26_cup_layers.ts`, `web/package.json`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._