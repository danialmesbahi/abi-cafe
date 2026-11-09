# Graph Report - Abi Cafe  (2026-11-09)

## Corpus Check
- 596 files · ~361,471 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 96 file(s) not represented in the graph (top: .css 83, (none) 8, .example 2)

## Summary
- 3857 nodes · 11185 edges · 191 communities (142 shown, 49 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 122 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2b4228ca`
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
- toFaDigits
- dependencies
- HallView.tsx
- server-only
- Posts.ts
- TableRoom.tsx
- menu/actions.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- VoiceRecorder.tsx
- counter/page.tsx
- [locale]/page.tsx
- Surveys.ts
- [locale]/menu/page.tsx
- games/package.json
- persian.ts
- [slug]/page/[n]/page.tsx
- ranks.ts
- ItemSheet.tsx
- MenuExperience.tsx
- formatPrice
- Hall.ts
- ref_path
- CLAUDE.md (project instructions for Claude)
- scripts
- PhoneCorner.tsx
- reports/data.ts
- instagramFeed.ts
- counter/layout.tsx
- payload
- menu/queries.ts
- contracts/src/index.ts
- trayStore.ts
- counter/actions.ts
- apiGate
- keys.ts
- MenuDesk.tsx
- faNum
- getMenu
- relativeUrl
- next
- ShopWindow.tsx
- contracts/package.json
- compilerOptions
- HomeInstall.tsx
- card.ts
- menu/constants.ts
- counter/actions.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- 20261031_015100_v26_cup_layers.ts
- games.ts
- web/package.json
- WaysTable.tsx
- tehranDate
- Tapes.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Rail.tsx
- home/data.ts
- read.mjs
- jalali.ts
- calls.ts
- TableBell.tsx
- session.ts
- tasks/actions.ts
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
- EngineRoom.tsx
- SailNav.tsx
- (payload)/layout.tsx
- [locale]/menu/page.tsx
- setup-password.sh
- tokens/package.json
- SiteFooter.tsx
- Hall.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- security.ts
- scripts
- doors.ts
- [locale]/games/page.tsx
- views.tsx
- CallAlerts.tsx
- members/collections.ts
- ProfileHome.tsx
- pwa.ts
- track
- AGENTS.md
- persian.ts
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- SurveyResults.tsx
- ref_vitest
- devDependencies
- SignboardRoom.tsx
- install.sh
- instagram-avatar.cjs
- @playwright/test
- engine/page.tsx
- Architecture doc
- llms.ts
- Voices.ts
- HourPicks.tsx
- points/actions.ts
- realMenu.ts
- instagram-avatar-genz.cjs
- SurveyRunner.tsx
- sfx.ts
- payload.config.ts
- [locale]/layout.tsx
- install-git-hooks.sh
- inkCenter.ts
- demo-voices.ts
- cdn-mode.sh
- engine-setup.sh
- Morning daily job (archive board, expire sold-out, roll up stats)
- sitemap.ts
- ref_vitest
- SeasonLayer.tsx
- cardCode.ts
- @payloadcms/db-postgres
- @payloadcms/db-postgres
- voice.spec.ts
- members.ts
- demo-meals.ts
- DoozTable.tsx
- ipad.cjs
- Booth
- tokens/src/index.ts
- engine/server.ts
- persianText.ts
- shot.mjs
- serverErrors.ts
- Postmark.tsx
- RecordFlow.tsx
- engine-setup.mjs
- members.spec.ts
- fonts.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 209 edges
2. `toFaDigits()` - 148 edges
3. `next` - 141 edges
4. `react` - 122 edges
5. `actor()` - 78 edges
6. `faNum()` - 77 edges
7. `say()` - 73 edges
8. `@payloadcms/db-postgres` - 50 edges
9. `logRoom()` - 49 edges
10. `payload` - 47 edges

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

## Communities (191 total, 49 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.08
Nodes (47): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+39 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.08
Nodes (48): formatDuration(), useDialog(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details (+40 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.08
Nodes (38): envFile, [model = 'gemini-3.8-flash-tts', voice = 'Zephyr'], ones, out, root, tables(), takes, tens (+30 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.06
Nodes (61): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+53 more)

### Community 5 - "members/server.ts"
Cohesion: 0.07
Nodes (40): dynamic, POST(), dynamic, dynamic, metadata, TAB_IDS, SITE_URL, codeHashOf() (+32 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.08
Nodes (76): getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+68 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.15
Nodes (19): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar() (+11 more)

### Community 8 - "react"
Cohesion: 0.09
Nodes (22): openPhoto(), PhotoCrop(), Source, FaceGrid(), ProfileForm(), save(), sendProfile(), calm() (+14 more)

### Community 9 - "toFaDigits"
Cohesion: 0.12
Nodes (34): daysBetween(), toFaDigits(), CardFront(), Ceremony(), story(), load(), saveStory(), storyBlob() (+26 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.14
Nodes (21): Invite, GameGlyph(), clock, CLOSED, Countdown(), dayKey, HallView(), LineDot() (+13 more)

### Community 12 - "server-only"
Cohesion: 0.15
Nodes (24): issuePassesAction(), replacePassAction(), revokePassAction(), Ticket, at(), Batch, clock, dayKey (+16 more)

### Community 13 - "Posts.ts"
Cohesion: 0.14
Nodes (14): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+6 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.13
Nodes (22): Toast, useToast(), CallDutySheet(), CopyGlyph(), dayOf(), Dossier(), block(), rename() (+14 more)

### Community 15 - "menu/actions.ts"
Cohesion: 0.11
Nodes (19): roomScrollBack(), roomScrollTo(), roomScrollY(), blank(), Has(), hourFa(), mealHours(), MenuDesk() (+11 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (19): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+11 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (34): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+26 more)

### Community 19 - "VoiceRecorder.tsx"
Cohesion: 0.13
Nodes (26): analyse(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial(), MAX_MS (+18 more)

### Community 20 - "counter/page.tsx"
Cohesion: 0.10
Nodes (33): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+25 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.14
Nodes (18): generateMetadata(), HomePage(), revalidate, SeasonFeature(), HarborHero(), HERO_ART, HomeFlow(), SpotlightWall() (+10 more)

### Community 22 - "Surveys.ts"
Cohesion: 0.21
Nodes (8): formatSlug(), slugField(), MenuCategories, common, options, questionBlocks, surveyResultsAccess, Surveys

### Community 23 - "[locale]/menu/page.tsx"
Cohesion: 0.10
Nodes (23): robots(), AboutPage(), generateMetadata(), revalidate, metadata, revalidate, VoicesPage(), INDEXNOW_KEY (+15 more)

### Community 24 - "games/package.json"
Cohesion: 0.07
Nodes (28): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, @colyseus/sdk (+20 more)

### Community 25 - "persian.ts"
Cohesion: 0.09
Nodes (37): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing() (+29 more)

### Community 26 - "[slug]/page/[n]/page.tsx"
Cohesion: 0.16
Nodes (25): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+17 more)

### Community 27 - "ranks.ts"
Cohesion: 0.12
Nodes (37): fromJalali(), seatsNow(), stampRules(), addDays(), cleanRules(), dealSeats(), DEFAULT_MISSIONS, DEFAULT_RULES (+29 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.08
Nodes (37): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), flagOf(), ING, ItemSheet() (+29 more)

### Community 29 - "MenuExperience.tsx"
Cohesion: 0.07
Nodes (52): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+44 more)

### Community 30 - "formatPrice"
Cohesion: 0.15
Nodes (27): lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks(), needsChoice() (+19 more)

### Community 31 - "Hall.ts"
Cohesion: 0.15
Nodes (12): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+4 more)

### Community 32 - "ref_path"
Cohesion: 0.08
Nodes (14): DRAWN, vite-tsconfig-paths, brand, fs, out, path, sharp, waves (+6 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "PhoneCorner.tsx"
Cohesion: 0.15
Nodes (20): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+12 more)

### Community 36 - "reports/data.ts"
Cohesion: 0.14
Nodes (21): dynamic, metadata, SITE, SurveysRoom(), getNotebook(), NoteSurvey, toDraft(), aggregateSurvey() (+13 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.07
Nodes (47): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), Album() (+39 more)

### Community 38 - "counter/layout.tsx"
Cohesion: 0.16
Nodes (17): CounterLayout(), metadata, viewport, swUrl(), AppFeel(), isWords(), KeyMagnet(), busy() (+9 more)

### Community 39 - "payload"
Cohesion: 0.18
Nodes (15): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+7 more)

### Community 40 - "menu/queries.ts"
Cohesion: 0.13
Nodes (18): SkinPicker(), ChoiceGroupVM, DietTag, INKS, MenuItemVM, categorySkin(), FOLLOW_CATEGORY, FOLLOW_INK (+10 more)

### Community 41 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (27): dynamic, POST(), dynamic, dynamic, POST(), SECURE_COOKIES, TABLE_SESSION_MS, activeTable() (+19 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.25
Nodes (16): Tray(), addToTray(), clearTray(), empty, lines, listeners, load(), save() (+8 more)

### Community 43 - "counter/actions.ts"
Cohesion: 0.10
Nodes (28): dynamic, LoginPage(), metadata, safeNext(), dynamic, MePage(), metadata, LoginResult (+20 more)

### Community 44 - "apiGate"
Cohesion: 0.18
Nodes (17): dynamic, POST(), dynamic, GET(), cleanFa(), Claim, claimPass(), currentPass() (+9 more)

### Community 45 - "keys.ts"
Cohesion: 0.11
Nodes (25): isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+17 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (39): faMoney(), Desk, DeskItem, DeskShelf, Dropdown(), HOURS, Option, QUARTERS (+31 more)

### Community 47 - "faNum"
Cohesion: 0.09
Nodes (33): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Sheet() (+25 more)

### Community 48 - "getMenu"
Cohesion: 0.16
Nodes (17): DEFAULT_MODES, sectionOfPath(), cardsShut(), counterModeNow(), G, guestModeNow(), keysIn(), modesNow() (+9 more)

### Community 49 - "relativeUrl"
Cohesion: 0.11
Nodes (24): asMedia(), MediaLike, ORIGIN, relativeUrl(), Embed(), parseEmbed(), Provider, BlockNode (+16 more)

### Community 50 - "next"
Cohesion: 0.07
Nodes (50): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+42 more)

### Community 51 - "ShopWindow.tsx"
Cohesion: 0.17
Nodes (18): Window, glide(), PageMap(), Part, sectionLabel(), Status, FIELDS, Picker() (+10 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "HomeInstall.tsx"
Cohesion: 0.16
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 55 - "card.ts"
Cohesion: 0.09
Nodes (42): formatNumber(), tehranDate(), Doc, getPointsBoard(), PointsBoard, Stamp, activityOf(), CardFields (+34 more)

### Community 56 - "menu/constants.ts"
Cohesion: 0.10
Nodes (20): NEW, Bean(), Cube(), CupDiagram(), ING, TasteMeter(), DIET_TAGS, EMBLEM_ART (+12 more)

### Community 57 - "counter/actions.ts"
Cohesion: 0.10
Nodes (48): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction() (+40 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "games.ts"
Cohesion: 0.14
Nodes (17): claim(), Door(), go(), ERRORS, GuestPass, Naming(), avatarOf(), AVATARS (+9 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (22): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+14 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.17
Nodes (18): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+10 more)

### Community 63 - "tehranDate"
Cohesion: 0.11
Nodes (25): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+17 more)

### Community 64 - "Tapes.tsx"
Cohesion: 0.08
Nodes (45): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+37 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Rail.tsx"
Cohesion: 0.09
Nodes (37): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+29 more)

### Community 67 - "home/data.ts"
Cohesion: 0.15
Nodes (25): JALALI_MONTHS, jalaliDayMonth(), toJalali(), getShelf(), idOf(), Pick, SeasonSheet, Shelf (+17 more)

### Community 68 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 69 - "jalali.ts"
Cohesion: 0.17
Nodes (21): addMonths(), BREAKS, d2g(), d2j(), div(), g2d(), isLeapJalali(), j2d() (+13 more)

### Community 70 - "calls.ts"
Cohesion: 0.08
Nodes (43): dynamic, GET(), dynamic, GET(), Drizzle, getTables(), qrSvg(), Row (+35 more)

### Community 71 - "TableBell.tsx"
Cohesion: 0.15
Nodes (16): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, closeIcon (+8 more)

### Community 72 - "session.ts"
Cohesion: 0.16
Nodes (19): dynamic, JournalRoom(), metadata, getTickets(), PassDoc, ticketOf(), TicketState, joinBase() (+11 more)

### Community 73 - "tasks/actions.ts"
Cohesion: 0.14
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+7 more)

### Community 74 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "Composer.tsx"
Cohesion: 0.08
Nodes (39): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+31 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.07
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "json"
Cohesion: 0.16
Nodes (38): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), DELETE() (+30 more)

### Community 80 - "Tapes.tsx"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "surveys/queries.ts"
Cohesion: 0.24
Nodes (9): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSurveyBySlug(), isSurveyOpen(), PublicQuestion, PublicSurvey (+1 more)

### Community 83 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 84 - "EngineRoom.tsx"
Cohesion: 0.11
Nodes (29): manifest(), lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT (+21 more)

### Community 85 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "[locale]/menu/page.tsx"
Cohesion: 0.10
Nodes (29): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+21 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SiteFooter.tsx"
Cohesion: 0.24
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 91 - "Hall.ts"
Cohesion: 0.17
Nodes (8): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallState, GAMES, GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "security.ts"
Cohesion: 0.13
Nodes (23): dynamic, dynamic, GET(), PURPOSES, downsample(), dynamic, maxDuration, POST() (+15 more)

### Community 96 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 97 - "doors.ts"
Cohesion: 0.19
Nodes (16): deviceOf(), dynamic, POST(), Door, doorsFor(), fa(), tableScansSince(), rank() (+8 more)

### Community 98 - "[locale]/games/page.tsx"
Cohesion: 0.27
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 99 - "views.tsx"
Cohesion: 0.19
Nodes (15): DeskCategory, BadgesView(), clamp(), Drag, FlavorView(), at(), Hours(), ink() (+7 more)

### Community 100 - "CallAlerts.tsx"
Cohesion: 0.23
Nodes (7): ago(), CallAlerts(), sleep(), Voice, CALL_REASON, StaffCall, StaffCalls

### Community 101 - "members/collections.ts"
Cohesion: 0.13
Nodes (12): CardRulesGlobal, group, hidden(), MemberCodes, memberCollections, MemberPhotos, MemberPoints, MemberPrintRequests (+4 more)

### Community 102 - "ProfileHome.tsx"
Cohesion: 0.13
Nodes (16): Loading(), TimelineItem, Moment, isTab(), Last, ProfileHome(), go(), keys() (+8 more)

### Community 103 - "pwa.ts"
Cohesion: 0.28
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 104 - "track"
Cohesion: 0.16
Nodes (17): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), optedOut(), queue (+9 more)

### Community 107 - "persian.ts"
Cohesion: 0.18
Nodes (9): metadata, revalidate, SurveysPage(), ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday (+1 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), run() (+5 more)

### Community 110 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 111 - "ref_vitest"
Cohesion: 0.25
Nodes (6): normalizeFa(), slugify(), states, fakeReq(), revalidateSite, runAfterChange()

### Community 112 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 116 - "instagram-avatar.cjs"
Cohesion: 0.29
Nodes (7): fs, out(), reach(), sharp, svg(), T, whale()

### Community 117 - "@playwright/test"
Cohesion: 0.07
Nodes (14): pages, stamp, OWNED, codes, phone(), tag, adminApi(), BASE (+6 more)

### Community 118 - "engine/page.tsx"
Cohesion: 0.15
Nodes (17): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+9 more)

### Community 119 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 121 - "llms.ts"
Cohesion: 0.12
Nodes (27): GET(), revalidate, GET(), revalidate, generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate (+19 more)

### Community 122 - "Voices.ts"
Cohesion: 0.20
Nodes (9): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+1 more)

### Community 123 - "HourPicks.tsx"
Cohesion: 0.19
Nodes (8): HourGlyph(), HourPicks(), Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote(), react-dom

### Community 124 - "points/actions.ts"
Cohesion: 0.13
Nodes (32): cardOf(), findCardAction(), FoundCard, MemberDoc, printDoneAction(), renewCardAction(), RULE_LIMITS, saveRulesAction() (+24 more)

### Community 125 - "realMenu.ts"
Cohesion: 0.29
Nodes (6): main(), up(), SYRUP, importRealMenu(), Row, ShelfDoc

### Community 126 - "instagram-avatar-genz.cjs"
Cohesion: 0.20
Nodes (7): { chromium }, designs, fluke(), flukeMark(), fs, subs, T

### Community 127 - "SurveyRunner.tsx"
Cohesion: 0.22
Nodes (15): getSource(), FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE (+7 more)

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "payload.config.ts"
Cohesion: 0.09
Nodes (22): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+14 more)

### Community 130 - "[locale]/layout.tsx"
Cohesion: 0.12
Nodes (19): generateMetadata(), SiteLayout(), viewport, defaultLocale, isLocale(), Locale, localeMeta, locales (+11 more)

### Community 132 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 133 - "demo-voices.ts"
Cohesion: 0.17
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+4 more)

### Community 137 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 138 - "sitemap.ts"
Cohesion: 0.39
Nodes (7): everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap()

### Community 139 - "ref_vitest"
Cohesion: 0.24
Nodes (8): token(), until(), wait(), sign(), signGuestToken(), verifyGuestToken(), guestNameSchema, passClaimSchema

### Community 144 - "cardCode.ts"
Cohesion: 0.42
Nodes (8): up(), cardCodeKey(), issueCardCode(), newCardCode(), openCardCode(), sealCardCode(), sealKey(), secret()

### Community 149 - "voice.spec.ts"
Cohesion: 0.40
Nodes (4): call(), created, photoFile, speak()

### Community 151 - "members.ts"
Cohesion: 0.09
Nodes (32): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CharacterFace(), ErrorLine(), ERRORS (+24 more)

### Community 153 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 155 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 157 - "Booth"
Cohesion: 0.22
Nodes (8): Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo(), byDay()

### Community 158 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 159 - "engine/server.ts"
Cohesion: 0.16
Nodes (26): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), device(), engineConfigured(), ensureEngine() (+18 more)

### Community 160 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 173 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (26): metadata, RecordPage(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+18 more)

### Community 182 - "members.spec.ts"
Cohesion: 0.32
Nodes (3): axe(), getCard(), latin()

### Community 188 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1190 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **49 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Rail.tsx` to `Stats.tsx`, `Gramophone.tsx`, `[locale]/layout.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `react`, `toFaDigits`, `sitemap.ts`, `server-only`, `TableRoom.tsx`, `WritingDesk.tsx`, `VoiceRecorder.tsx`, `counter/page.tsx`, `[locale]/page.tsx`, `[locale]/menu/page.tsx`, `members.ts`, `[slug]/page/[n]/page.tsx`, `ItemSheet.tsx`, `MenuExperience.tsx`, `formatPrice`, `engine/server.ts`, `PhoneCorner.tsx`, `reports/data.ts`, `serverErrors.ts`, `counter/layout.tsx`, `instagramFeed.ts`, `contracts/src/index.ts`, `counter/actions.ts`, `apiGate`, `RecordFlow.tsx`, `MenuDesk.tsx`, `getMenu`, `relativeUrl`, `next`, `ShopWindow.tsx`, `counter/actions.ts`, `fonts.ts`, `web/package.json`, `WaysTable.tsx`, `tehranDate`, `Tapes.tsx`, `TableBell.tsx`, `session.ts`, `Composer.tsx`, `next.config.ts`, `surveys/queries.ts`, `EngineRoom.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `[locale]/menu/page.tsx`, `SiteFooter.tsx`, `SectionGate.tsx`, `security.ts`, `[locale]/games/page.tsx`, `views.tsx`, `track`, `persian.ts`, `engine/page.tsx`, `llms.ts`, `HourPicks.tsx`, `points/actions.ts`, `SurveyRunner.tsx`?**
  _High betweenness centrality (0.225) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Stats.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08470588235294117 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Stats.tsx`, `Gramophone.tsx`, `Booth.tsx`, `[locale]/layout.tsx`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `toFaDigits`, `HallView.tsx`, `server-only`, `SeasonLayer.tsx`, `TableRoom.tsx`, `WritingDesk.tsx`, `VoiceRecorder.tsx`, `counter/page.tsx`, `[locale]/page.tsx`, `members.ts`, `persian.ts`, `DoozTable.tsx`, `ItemSheet.tsx`, `MenuExperience.tsx`, `formatPrice`, `PhoneCorner.tsx`, `counter/layout.tsx`, `trayStore.ts`, `counter/actions.ts`, `Postmark.tsx`, `RecordFlow.tsx`, `MenuDesk.tsx`, `faNum`, `relativeUrl`, `ShopWindow.tsx`, `HomeInstall.tsx`, `counter/actions.ts`, `games.ts`, `web/package.json`, `WaysTable.tsx`, `Tapes.tsx`, `Rail.tsx`, `TableBell.tsx`, `session.ts`, `Composer.tsx`, `Insights.tsx`, `EngineRoom.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `[locale]/menu/page.tsx`, `SiteFooter.tsx`, `views.tsx`, `CallAlerts.tsx`, `ProfileHome.tsx`, `track`, `SurveyResults.tsx`, `SignboardRoom.tsx`, `engine/page.tsx`, `llms.ts`, `HourPicks.tsx`, `points/actions.ts`, `SurveyRunner.tsx`?**
  _High betweenness centrality (0.176) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08961038961038961 - nodes in this community are weakly interconnected._
- **Why does `@payloadcms/db-postgres` connect `@payloadcms/db-postgres` to `Stats.tsx`, `payload.config.ts`, `20261001_224607_v3_staff_keys.ts`, `20261004_164725_v8_staff_photos.ts`, `cardCode.ts`, `20260930_015645_v2_music.ts`, `@payloadcms/db-postgres`, `20260930_022547_v2_menu_taste.ts`, `20261006_192307_v12_voice_moods.ts`, `20261108_142917_v30a_points_key.ts`, `20261109_172630_v36_card_missions.ts`, `ref_path`, `20261003_204607_v5_seasonal_items.ts`, `20261101_002201_v27a_tables_key.ts`, `20261102_233138_v28a_drink_ingredients.ts`, `20261006_233000_v13_game_passes.ts`, `20261007_004153_v14_menu_choices.ts`, `20261013_041522_v17_tasks_key.ts`, `20261005_022113_v10_about_faq.ts`, `20261013_041521_v16_staff_notes.ts`, `20261016_150125_v20_voice_listens.ts`, `20261017_080213_v21_home_instagram.ts`, `20260929_223055_initial.ts`, `20261017_221037_v22_instagram_abicafebar.ts`, `20261031_015029_v26a_cup_ingredients.ts`, `20261006_065057_v11_web_vitals.ts`, `20261101_002200_v27_cafe_tables.ts`, `menu/constants.ts`, `20261031_015100_v26_cup_layers.ts`, `20261108_164101_v32_seen_tier.ts`, `web/package.json`, `card.ts`, `20261007_015741_v15_members.ts`, `20261020_225353_v23_card_skins.ts`, `20261028_010023_v24_voice_photo_shown.ts`, `20261029_115200_v25a_menu_emblems_tags.ts`, `20261108_170451_v33_table_calls.ts`, `20261108_173557_v34_urgent_call.ts`, `calls.ts`, `Insights.tsx`, `engine/page.tsx`, `20261002_131854_v4_counter_rooms.ts`, `realMenu.ts`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._