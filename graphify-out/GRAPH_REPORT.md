# Graph Report - Abi Cafe  (2026-11-11)

## Corpus Check
- 609 files · ~368,994 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 96 file(s) not represented in the graph (top: .css 83, (none) 8, .example 2)

## Summary
- 3922 nodes · 11372 edges · 188 communities (144 shown, 44 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 122 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dd537b43`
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
- verify/route.ts
- json
- dependencies
- HallView.tsx
- server-only
- site.ts
- TableRoom.tsx
- payload.config.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- RecordFlow.tsx
- notes.ts
- [locale]/page.tsx
- Posts.ts
- og
- games/package.json
- PricesRoom.tsx
- apps_web_src_payload_types
- voices/constants.ts
- ItemSheet.tsx
- MenuExperience.tsx
- formatPrice
- Hall.ts
- instagram-avatar.cjs
- CLAUDE.md (project instructions for Claude)
- scripts
- src/constants.ts
- config.ts
- instagramFeed.ts
- counter/layout.tsx
- SurveyDesk.tsx
- Voices.ts
- contracts/src/index.ts
- trayStore.ts
- counter/actions.ts
- [locale]/menu/page.tsx
- scripts
- MenuDesk.tsx
- TodayBoard.tsx
- getMenu
- keys.ts
- next
- demo-voices.ts
- contracts/package.json
- compilerOptions
- HomeInstall.tsx
- menu/queries.ts
- session.ts
- Surveys.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- 20261031_015100_v26_cup_layers.ts
- CallAlerts.tsx
- web/package.json
- state.ts
- tehranDate
- PhoneCorner.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Shell.tsx
- season.ts
- matchScore
- TabSettings.tsx
- instagram.ts
- StaffNotes.ts
- security.ts
- README.md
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
- llms.ts
- SailNav.tsx
- (payload)/layout.tsx
- jalali.ts
- setup-password.sh
- tokens/package.json
- SiteFooter.tsx
- Hall.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- TableBell.tsx
- [locale]/menu/page.tsx
- games.ts
- passes.ts
- EngineRoom.tsx
- engine/server.ts
- toFaDigits
- pwa.ts
- tables/data.ts
- AGENTS.md
- HourPicks.tsx
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- boot.ts
- members/collections.ts
- [locale]/games/page.tsx
- SignboardRoom.tsx
- install.sh
- WaysTable.tsx
- @playwright/test
- engine/page.tsx
- Architecture doc
- route.tsx
- DoozTable.tsx
- games.spec.ts
- theme.ts
- points/actions.ts
- ipad.cjs
- instagram-avatar-genz.cjs
- [locale]/layout.tsx
- sfx.ts
- cardCode.ts
- Morning daily job (archive board, expire sold-out, roll up stats)
- install-git-hooks.sh
- Shelves.tsx
- app-icon.cjs
- cdn-mode.sh
- engine-setup.sh
- fonts.ts
- InstagramShelf.tsx
- tables/limits.ts
- CardStamp.tsx
- dependencies
- card.ts
- season.spec.ts
- watch.ts
- engine.spec.ts
- 20261102_233200_v28_new_drinks.ts
- phone.cjs
- SheetSwipe.tsx
- persianText.ts
- SurveyResults.tsx
- @payloadcms/db-postgres
- migrations/index.ts
- engine.test.ts
- serverErrors.ts
- tokens/src/index.ts
- voice.spec.ts
- members.spec.ts
- shot.mjs
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 212 edges
2. `toFaDigits()` - 149 edges
3. `next` - 141 edges
4. `react` - 124 edges
5. `actor()` - 78 edges
6. `faNum()` - 77 edges
7. `say()` - 73 edges
8. `@payloadcms/db-postgres` - 54 edges
9. `logRoom()` - 49 edges
10. `payload` - 48 edges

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

## Communities (188 total, 44 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.08
Nodes (47): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+39 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.08
Nodes (46): formatDuration(), decideVoiceAction(), eraseVoiceAction(), voiceDetailsAction(), voicePhotoShownAction(), voiceWordsAction(), RATES, useAudio() (+38 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.06
Nodes (50): { chromium, devices }, captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main() (+42 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.06
Nodes (65): reorderRecordsAction(), setLiveAction(), Cover(), Deck(), Dots(), Incoming, inView(), len() (+57 more)

### Community 5 - "members/server.ts"
Cohesion: 0.10
Nodes (30): dynamic, POST(), isTaken(), renewCode(), withCardCode(), withNumber(), codeHashOf(), CodeResult (+22 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.07
Nodes (77): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, CategoryDraft (+69 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (26): ArticlePage(), authorLd(), generateStaticParams(), revalidate, MediaLike, formatDate(), ArticleBar(), BackIcon() (+18 more)

### Community 8 - "verify/route.ts"
Cohesion: 0.14
Nodes (17): dynamic, MISSES, dynamic, MePage(), metadata, TAB_IDS, overLimit(), MyCard() (+9 more)

### Community 9 - "json"
Cohesion: 0.20
Nodes (34): POST(), POST(), dynamic, GET(), DELETE(), dynamic, GET(), PATCH() (+26 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.12
Nodes (23): Invite, GuestPass, GameGlyph(), clock, CLOSED, Countdown(), dayKey, HallView() (+15 more)

### Community 12 - "server-only"
Cohesion: 0.12
Nodes (31): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+23 more)

### Community 13 - "site.ts"
Cohesion: 0.14
Nodes (13): dynamic, SECURE_COOKIES, SITE_URL, dev, localPreview(), smsDriver, StoredQuestion, toQuestionShapes() (+5 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.16
Nodes (20): pauseTableAction(), CopyGlyph(), dayOf(), Dossier(), block(), rename(), Filter, FILTERS (+12 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.07
Nodes (44): guardFields(), AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog (+36 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (19): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+11 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.12
Nodes (27): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+19 more)

### Community 19 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (27): metadata, RecordPage(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+19 more)

### Community 20 - "notes.ts"
Cohesion: 0.09
Nodes (35): dynamic, metadata, TasksPage(), Body(), ForYou(), mark(), createNoteAction(), fresh() (+27 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (19): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, HarborHero(), HERO_ART, HomeFlow(), Slotted (+11 more)

### Community 22 - "Posts.ts"
Cohesion: 0.09
Nodes (24): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+16 more)

### Community 23 - "og"
Cohesion: 0.13
Nodes (13): AboutPage(), generateMetadata(), revalidate, generateMetadata(), metadata, metadata, revalidate, ORG_ID (+5 more)

### Community 24 - "games/package.json"
Cohesion: 0.07
Nodes (29): description, devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest, @colyseus/sdk (+21 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (37): toLatinDigits(), roomScrollTo(), pickMeal(), PriceBook, PriceLine, PriceLog, PriceShelf, isMissing() (+29 more)

### Community 26 - "apps_web_src_payload_types"
Cohesion: 0.20
Nodes (22): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+14 more)

### Community 27 - "voices/constants.ts"
Cohesion: 0.15
Nodes (14): Findable, findVoices(), hayOf(), hays, onShelf(), Shelf, shelfCounts(), SHELVES (+6 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (32): Steam(), useDragRail(), DISC_ART, ITEM_ART, TAG_LABEL, ArrowIcon(), CheckIcon(), CupTile() (+24 more)

### Community 29 - "MenuExperience.tsx"
Cohesion: 0.08
Nodes (45): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+37 more)

### Community 30 - "formatPrice"
Cohesion: 0.11
Nodes (37): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+29 more)

### Community 31 - "Hall.ts"
Cohesion: 0.15
Nodes (12): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+4 more)

### Community 32 - "instagram-avatar.cjs"
Cohesion: 0.29
Nodes (7): fs, out(), reach(), sharp, svg(), T, whale()

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "src/constants.ts"
Cohesion: 0.07
Nodes (54): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+46 more)

### Community 36 - "config.ts"
Cohesion: 0.17
Nodes (13): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+5 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (23): GET(), cleanFa(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed (+15 more)

### Community 38 - "counter/layout.tsx"
Cohesion: 0.21
Nodes (11): CounterLayout(), metadata, viewport, swUrl(), AppFeel(), isWords(), KeyMagnet(), busy() (+3 more)

### Community 39 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (13): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+5 more)

### Community 40 - "Voices.ts"
Cohesion: 0.15
Nodes (13): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, PUBLIC_STATUSES, VOICE_STATUS (+5 more)

### Community 41 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (22): deviceOf(), dynamic, POST(), dynamic, dynamic, attribute(), ANALYTICS_EVENTS, QuestionShape (+14 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.09
Nodes (28): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, closeIcon (+20 more)

### Community 43 - "counter/actions.ts"
Cohesion: 0.05
Nodes (80): dynamic, MePage(), metadata, forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction() (+72 more)

### Community 44 - "[locale]/menu/page.tsx"
Cohesion: 0.16
Nodes (23): robots(), MEAL_LABEL, MenuPage(), revalidate, generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate (+15 more)

### Community 45 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (59): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, Desk, DeskCategory, HOURS (+51 more)

### Community 47 - "TodayBoard.tsx"
Cohesion: 0.11
Nodes (24): faMoney(), faNum(), Dropdown(), CategoryEditor(), MoneyInput(), Board, BoardItem, AnnounceSheet() (+16 more)

### Community 48 - "getMenu"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 49 - "keys.ts"
Cohesion: 0.18
Nodes (12): rank(), RING_ORDER, ROOMS, grantedKeys(), KEY_NAMES, KeyHolder, KEYS, LEGACY_ROLE_KEYS (+4 more)

### Community 50 - "next"
Cohesion: 0.05
Nodes (68): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+60 more)

### Community 51 - "demo-voices.ts"
Cohesion: 0.19
Nodes (11): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+3 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "HomeInstall.tsx"
Cohesion: 0.19
Nodes (10): clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs, subscribe() (+2 more)

### Community 55 - "menu/queries.ts"
Cohesion: 0.08
Nodes (36): SkinPicker(), ChoiceGroupVM, Menu, DietTag, Emblem, EMBLEMS, HOUR_RE, Ingredient (+28 more)

### Community 56 - "session.ts"
Cohesion: 0.09
Nodes (43): dynamic, metadata, TodayRoom(), asMedia(), mediaAbsoluteUrl(), ORIGIN, relativeUrl(), tehranDate() (+35 more)

### Community 57 - "Surveys.ts"
Cohesion: 0.22
Nodes (9): formatSlug(), slugField(), normalizeFa(), slugify(), common, options, questionBlocks, surveyResultsAccess (+1 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "CallAlerts.tsx"
Cohesion: 0.26
Nodes (6): ago(), CallAlerts(), sleep(), Voice, acceptCallAction(), StaffCall

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (26): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+18 more)

### Community 62 - "state.ts"
Cohesion: 0.27
Nodes (10): manifest(), SectionId, offSections(), cardsShut(), counterModeNow(), G, guestModeNow(), keysIn() (+2 more)

### Community 63 - "tehranDate"
Cohesion: 0.11
Nodes (25): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+17 more)

### Community 64 - "PhoneCorner.tsx"
Cohesion: 0.07
Nodes (59): formatDayMonth(), STATUSES, Browse(), Finding, RowFace(), START, BODY, cord() (+51 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Shell.tsx"
Cohesion: 0.07
Nodes (49): dynamic, LoginPage(), metadata, safeNext(), art(), dayLine(), dynamic, HELLO (+41 more)

### Community 67 - "season.ts"
Cohesion: 0.09
Nodes (38): addMonths(), JALALI_MONTHS, jalaliMonthLength(), monthsRange(), toFaDigits(), SeasonSheet, fa(), LENGTHS (+30 more)

### Community 68 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 69 - "TabSettings.tsx"
Cohesion: 0.07
Nodes (38): setChoice(), ErrorLine(), ERRORS, STEPS, openPhoto(), PhotoCrop(), Source, FaceGrid() (+30 more)

### Community 70 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 71 - "StaffNotes.ts"
Cohesion: 0.19
Nodes (10): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes (+2 more)

### Community 72 - "security.ts"
Cohesion: 0.11
Nodes (30): dynamic, dynamic, POST(), dynamic, GET(), PURPOSES, downsample(), dynamic (+22 more)

### Community 73 - "README.md"
Cohesion: 0.14
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+7 more)

### Community 74 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "Composer.tsx"
Cohesion: 0.12
Nodes (26): saveSurveyAction(), toBlocks(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add() (+18 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.07
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "json"
Cohesion: 0.15
Nodes (26): dynamic, GET(), dynamic, GET(), acceptCall(), AcceptResult, alone(), bump() (+18 more)

### Community 80 - "Tapes.tsx"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "surveys/queries.ts"
Cohesion: 0.18
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 83 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 84 - "llms.ts"
Cohesion: 0.16
Nodes (14): GET(), revalidate, GET(), revalidate, CITY_NAMES, DAY_MAP, NOT_TO_CONFUSE, SITE_ID (+6 more)

### Community 85 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "jalali.ts"
Cohesion: 0.17
Nodes (21): Loading(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+13 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SiteFooter.tsx"
Cohesion: 0.24
Nodes (13): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+5 more)

### Community 91 - "Hall.ts"
Cohesion: 0.19
Nodes (7): clear(), Guest, GuestT, Hall, HallState, isReadyGame(), GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "TableBell.tsx"
Cohesion: 0.24
Nodes (10): noteSitting(), SITTING_EVENT, sittingUntil(), Line(), post(), REASON_ICON, stroke, TableBell() (+2 more)

### Community 96 - "[locale]/menu/page.tsx"
Cohesion: 0.13
Nodes (18): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+10 more)

### Community 97 - "games.ts"
Cohesion: 0.17
Nodes (15): claim(), Door(), go(), ERRORS, Naming(), avatarOf(), AVATARS, AvatarSlug (+7 more)

### Community 98 - "passes.ts"
Cohesion: 0.10
Nodes (27): token(), until(), wait(), dynamic, MISSES, dynamic, POST(), dynamic (+19 more)

### Community 100 - "EngineRoom.tsx"
Cohesion: 0.12
Nodes (27): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+19 more)

### Community 101 - "engine/server.ts"
Cohesion: 0.31
Nodes (14): currentSessionId(), device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER() (+6 more)

### Community 102 - "toFaDigits"
Cohesion: 0.08
Nodes (48): AboutTarget, CardAbout(), CardFront(), Ceremony(), story(), load(), saveStory(), storyBlob() (+40 more)

### Community 103 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 104 - "tables/data.ts"
Cohesion: 0.26
Nodes (10): Drizzle, getTables(), qrSvg(), Row, Table, tableUrl(), cachedStates(), keepStates() (+2 more)

### Community 107 - "HourPicks.tsx"
Cohesion: 0.21
Nodes (7): HourGlyph(), HourPicks(), Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote()

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.13
Nodes (19): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+11 more)

### Community 110 - "boot.ts"
Cohesion: 0.32
Nodes (11): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), ensureEngine(), loadEngine(), readStoredModes() (+3 more)

### Community 111 - "members/collections.ts"
Cohesion: 0.15
Nodes (11): CardRulesGlobal, group, hidden(), MemberCodes, memberCollections, MemberPhotos, MemberPoints, MemberPrintRequests (+3 more)

### Community 112 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+29 more)

### Community 116 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 117 - "@playwright/test"
Cohesion: 0.18
Nodes (4): pages, isOn(), settled(), @playwright/test

### Community 118 - "engine/page.tsx"
Cohesion: 0.18
Nodes (11): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+3 more)

### Community 119 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 120 - "route.tsx"
Cohesion: 0.33
Nodes (10): asset(), Card, cardFor(), drawable(), GET(), Words(), generateMetadata(), clip() (+2 more)

### Community 121 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 122 - "games.spec.ts"
Cohesion: 0.18
Nodes (4): codes, phone(), tag, @axe-core/playwright

### Community 123 - "theme.ts"
Cohesion: 0.25
Nodes (8): applyMode(), MODE_BAR, MODE_CHOICES, MODE_KEY, MODE_SCRIPT, ModeChoice, resolve(), ThemeMode()

### Community 124 - "points/actions.ts"
Cohesion: 0.09
Nodes (45): formatNumber(), Sheet(), cardOf(), findCardAction(), FoundCard, MemberDoc, printDoneAction(), renewCardAction() (+37 more)

### Community 125 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 126 - "instagram-avatar-genz.cjs"
Cohesion: 0.20
Nodes (7): { chromium }, designs, fluke(), flukeMark(), fs, subs, T

### Community 127 - "[locale]/layout.tsx"
Cohesion: 0.16
Nodes (16): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), ErrorWatch(), KEPT (+8 more)

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "cardCode.ts"
Cohesion: 0.36
Nodes (9): up(), CardFields, cardCodeKey(), issueCardCode(), newCardCode(), openCardCode(), sealCardCode(), sealKey() (+1 more)

### Community 130 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 132 - "Shelves.tsx"
Cohesion: 0.31
Nodes (7): DeskItem, DeskShelf, fresh(), newOption(), ShelvesView(), pick(), remove()

### Community 133 - "app-icon.cjs"
Cohesion: 0.11
Nodes (11): DRAWN, addDinnerItems(), ITEMS, REPRICE, up(), brand, fs, out (+3 more)

### Community 137 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 138 - "InstagramShelf.tsx"
Cohesion: 0.24
Nodes (11): jalaliDayMonth(), Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play() (+3 more)

### Community 139 - "tables/limits.ts"
Cohesion: 0.12
Nodes (15): CallDutySheet(), TablesBoard, Hub, Live, CALL_REASON, CALL_REASON_KEYS, CALL_REASONS, CallReason (+7 more)

### Community 140 - "CardStamp.tsx"
Cohesion: 0.33
Nodes (6): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), MEMBER_HINT_COOKIE

### Community 142 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 143 - "card.ts"
Cohesion: 0.07
Nodes (72): daysBetween(), PointsBoard, activityOf(), Drizzle, faceDay(), factsOf(), Gate, isLive() (+64 more)

### Community 144 - "season.spec.ts"
Cohesion: 0.15
Nodes (8): MONTH_THEMES, stamp, adminApi(), MORE, now, OFF, setSeason(), thisMonth

### Community 146 - "watch.ts"
Cohesion: 0.50
Nodes (4): Drizzle, getWatch(), num(), Row

### Community 147 - "engine.spec.ts"
Cohesion: 0.16
Nodes (4): OWNED, BASE, KEEPER, ROOMS

### Community 150 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 151 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 152 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 154 - "SurveyResults.tsx"
Cohesion: 0.21
Nodes (9): NoteSurvey, Bar(), fa(), MOOD_FA, SurveyResults(), SurveyResults, ACTIONS, VoiceDoc (+1 more)

### Community 158 - "engine.test.ts"
Cohesion: 0.20
Nodes (7): DEFAULT_MODES, base32(), totpAt(), RFC-6238, RFC-6238, bytes, require

### Community 167 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 173 - "voice.spec.ts"
Cohesion: 0.40
Nodes (4): call(), created, photoFile, speak()

### Community 182 - "members.spec.ts"
Cohesion: 0.32
Nodes (3): axe(), getCard(), latin()

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1206 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **44 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Stats.tsx`, `Gramophone.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `verify/route.ts`, `fonts.ts`, `InstagramShelf.tsx`, `server-only`, `site.ts`, `TableRoom.tsx`, `CardStamp.tsx`, `WritingDesk.tsx`, `RecordFlow.tsx`, `notes.ts`, `[locale]/page.tsx`, `og`, `apps_web_src_payload_types`, `ItemSheet.tsx`, `MenuExperience.tsx`, `formatPrice`, `src/constants.ts`, `config.ts`, `serverErrors.ts`, `counter/layout.tsx`, `SurveyDesk.tsx`, `trayStore.ts`, `counter/actions.ts`, `[locale]/menu/page.tsx`, `MenuDesk.tsx`, `getMenu`, `session.ts`, `web/package.json`, `state.ts`, `tehranDate`, `PhoneCorner.tsx`, `Shell.tsx`, `season.ts`, `TabSettings.tsx`, `security.ts`, `next.config.ts`, `surveys/queries.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `jalali.ts`, `SiteFooter.tsx`, `SectionGate.tsx`, `passes.ts`, `EngineRoom.tsx`, `engine/server.ts`, `toFaDigits`, `HourPicks.tsx`, `[locale]/games/page.tsx`, `SignboardRoom.tsx`, `WaysTable.tsx`, `engine/page.tsx`, `route.tsx`, `points/actions.ts`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.228) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Stats.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08470588235294117 - nodes in this community are weakly interconnected._
- **Why does `react` connect `trayStore.ts` to `Stats.tsx`, `Gramophone.tsx`, `Booth.tsx`, `Shelves.tsx`, `MusicRoom.tsx`, `journal/[slug]/page.tsx`, `tables/limits.ts`, `server-only`, `HallView.tsx`, `TableRoom.tsx`, `CardStamp.tsx`, `WritingDesk.tsx`, `RecordFlow.tsx`, `notes.ts`, `[locale]/page.tsx`, `SheetSwipe.tsx`, `PricesRoom.tsx`, `SurveyResults.tsx`, `ItemSheet.tsx`, `MenuExperience.tsx`, `formatPrice`, `src/constants.ts`, `config.ts`, `counter/layout.tsx`, `SurveyDesk.tsx`, `counter/actions.ts`, `MenuDesk.tsx`, `TodayBoard.tsx`, `next`, `HomeInstall.tsx`, `menu/queries.ts`, `session.ts`, `CallAlerts.tsx`, `web/package.json`, `PhoneCorner.tsx`, `Shell.tsx`, `season.ts`, `TabSettings.tsx`, `Composer.tsx`, `Insights.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `jalali.ts`, `SiteFooter.tsx`, `TableBell.tsx`, `[locale]/menu/page.tsx`, `games.ts`, `EngineRoom.tsx`, `toFaDigits`, `HourPicks.tsx`, `SignboardRoom.tsx`, `WaysTable.tsx`, `engine/page.tsx`, `DoozTable.tsx`, `theme.ts`, `points/actions.ts`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.121) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `@payloadcms/db-postgres` connect `@payloadcms/db-postgres` to `Stats.tsx`, `cardCode.ts`, `app-icon.cjs`, `card.ts`, `payload.config.ts`, `20261006_192307_v12_voice_moods.ts`, `watch.ts`, `20261102_233200_v28_new_drinks.ts`, `20260929_223055_initial.ts`, `20261006_233000_v13_game_passes.ts`, `migrations/index.ts`, `20260930_015645_v2_music.ts`, `20261001_224607_v3_staff_keys.ts`, `20261101_002201_v27a_tables_key.ts`, `20261017_162618_v22_track_duration.ts`, `20261020_225353_v23_card_skins.ts`, `20261004_151351_v7_voice_photos.ts`, `20261004_164725_v8_staff_photos.ts`, `20261031_015029_v26a_cup_ingredients.ts`, `20261005_022113_v10_about_faq.ts`, `20261108_151803_v31_member_links.ts`, `20261108_164101_v32_seen_tier.ts`, `20261013_041521_v16_staff_notes.ts`, `20261013_041522_v17_tasks_key.ts`, `20261013_055625_v19_watch_events.ts`, `20261016_150125_v20_voice_listens.ts`, `20261017_221037_v22_instagram_abicafebar.ts`, `20261101_002200_v27_cafe_tables.ts`, `20261102_233138_v28a_drink_ingredients.ts`, `20261108_142916_v30_member_points.ts`, `20261013_053221_v18_engine_room.ts`, `20261031_015100_v26_cup_layers.ts`, `20261109_174616_v37_unlocked_tier.ts`, `web/package.json`, `20261028_010023_v24_voice_photo_shown.ts`, `20261109_175952_member_theme.ts`, `20261108_170451_v33_table_calls.ts`, `Insights.tsx`, `20261002_131854_v4_counter_rooms.ts`, `tables/data.ts`, `seed.ts`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._