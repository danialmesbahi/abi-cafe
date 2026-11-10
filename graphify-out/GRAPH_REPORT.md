# Graph Report - Abi Cafe  (2026-11-10)

## Corpus Check
- 607 files · ~366,869 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 96 file(s) not represented in the graph (top: .css 83, (none) 8, .example 2)

## Summary
- 3914 nodes · 11358 edges · 194 communities (145 shown, 49 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 122 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1416d1eb`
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
- members.ts
- security.ts
- dependencies
- HallView.tsx
- server-only
- menu/actions.ts
- TableRoom.tsx
- payload.config.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- RecordFlow.tsx
- notes.ts
- [locale]/page.tsx
- Posts.ts
- server-only
- games/package.json
- PricesRoom.tsx
- apps_web_src_payload_types
- members/me/route.ts
- ItemSheet.tsx
- MenuExperience.tsx
- formatPrice
- Hall.ts
- ref_path
- CLAUDE.md (project instructions for Claude)
- scripts
- src/constants.ts
- tags.ts
- instagramFeed.ts
- counter/layout.tsx
- Shell.tsx
- Voices.ts
- contracts/src/index.ts
- trayStore.ts
- counter/actions.ts
- SeasonFeature.tsx
- views.tsx
- MenuDesk.tsx
- faNum
- getMenu
- keys.ts
- next
- ShopWindow.tsx
- contracts/package.json
- compilerOptions
- HomeInstall.tsx
- menu/queries.ts
- PhoneCorner.tsx
- counter/actions.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- 20261031_015100_v26_cup_layers.ts
- sms.ts
- web/package.json
- EngineRoom.tsx
- tehranDate
- PhoneCorner.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- CallAlerts.tsx
- home/data.ts
- read.mjs
- TabSettings.tsx
- calls.ts
- menu/[slug]/page.tsx
- TableBell.tsx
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
- jsonld.tsx
- SailNav.tsx
- (payload)/layout.tsx
- boot.ts
- setup-password.sh
- tokens/package.json
- SiteFooter.tsx
- Hall.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- games/actions.ts
- [locale]/menu/page.tsx
- games.ts
- passes.ts
- @payloadcms/db-postgres
- EngineRoom.tsx
- engine/server.ts
- toFaDigits
- pwa.ts
- find.ts
- AGENTS.md
- HourPicks.tsx
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- Booth
- members/collections.ts
- [locale]/games/page.tsx
- SignboardRoom.tsx
- install.sh
- WaysTable.tsx
- @playwright/test
- engine/page.tsx
- Architecture doc
- persian.ts
- DoozTable.tsx
- games.spec.ts
- tables/data.ts
- points/actions.ts
- ipad.cjs
- instagram-avatar-genz.cjs
- [locale]/layout.tsx
- sfx.ts
- cardCode.ts
- [locale]/layout.tsx
- install-git-hooks.sh
- inkCenter.ts
- import-music.ts
- cdn-mode.sh
- engine-setup.sh
- SurveyDesk.tsx
- InstagramShelf.tsx
- tables/limits.ts
- StaffNotes.ts
- keys/page.tsx
- card.ts
- phone.cjs
- counter-music.spec.ts
- engine.spec.ts
- scripts
- Morning daily job (archive board, expire sold-out, roll up stats)
- SheetSwipe.tsx
- persianText.ts
- counter/me/page.tsx
- react
- qrcode
- migrations/index.ts
- serverErrors.ts
- scripts
- voice.spec.ts
- members.spec.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 212 edges
2. `toFaDigits()` - 149 edges
3. `next` - 141 edges
4. `react` - 123 edges
5. `actor()` - 78 edges
6. `faNum()` - 77 edges
7. `say()` - 73 edges
8. `@payloadcms/db-postgres` - 53 edges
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

## Communities (194 total, 49 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.05
Nodes (70): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+62 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.10
Nodes (37): RATES, VoiceAudio, Back(), Bars(), Details, EraseButton(), Tab, TABS (+29 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.08
Nodes (38): envFile, [model = 'gemini-3.8-flash-tts', voice = 'Zephyr'], ones, out, root, tables(), takes, tens (+30 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.09
Nodes (42): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction() (+34 more)

### Community 5 - "members/server.ts"
Cohesion: 0.10
Nodes (31): dynamic, POST(), isTaken(), renewCode(), withCardCode(), withNumber(), codeHashOf(), CodeResult (+23 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.16
Nodes (38): getPayloadClient, saveWindowAction(), printDoneAction(), undoStampAction(), adjust(), bulkPriceAction(), clean(), setPriceAction() (+30 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (30): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+22 more)

### Community 8 - "members.ts"
Cohesion: 0.14
Nodes (19): dynamic, MISSES, POST(), SignIn(), send(), verify(), memberVerifySchema, CHARACTERS (+11 more)

### Community 9 - "security.ts"
Cohesion: 0.12
Nodes (22): dynamic, dynamic, GET(), PURPOSES, downsample(), dynamic, maxDuration, AudioContainer (+14 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.18
Nodes (17): GameGlyph(), clock, CLOSED, Countdown(), dayKey, HallView(), LineDot(), PickGame() (+9 more)

### Community 12 - "server-only"
Cohesion: 0.13
Nodes (24): at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip(), QrGlyph(), Showcase() (+16 more)

### Community 13 - "menu/actions.ts"
Cohesion: 0.06
Nodes (44): faMoney(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction(), first(), Flags (+36 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.12
Nodes (24): NameEditor(), PenIcon(), Toast, useToast(), CallDutySheet(), CopyGlyph(), dayOf(), Dossier() (+16 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.07
Nodes (44): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+36 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (19): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+11 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.08
Nodes (48): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+40 more)

### Community 19 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (26): RecordPage(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW, LABEL_STEPS (+18 more)

### Community 20 - "notes.ts"
Cohesion: 0.10
Nodes (32): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+24 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (19): generateMetadata(), HomePage(), revalidate, getRecords(), HarborHero(), HERO_ART, HomeFlow(), Slotted (+11 more)

### Community 22 - "Posts.ts"
Cohesion: 0.11
Nodes (17): formatSlug(), slugField(), readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock (+9 more)

### Community 23 - "server-only"
Cohesion: 0.22
Nodes (9): metadata, revalidate, ORG_ID, relativeUrl(), ON_GRAMOPHONE, getPublicVoices(), photoOf(), playCounts() (+1 more)

### Community 24 - "games/package.json"
Cohesion: 0.07
Nodes (30): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+22 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.07
Nodes (42): roomScrollBack(), roomScrollTo(), roomScrollY(), pickMeal(), getPriceBook(), PriceBook, PriceLine, PriceLog (+34 more)

### Community 26 - "apps_web_src_payload_types"
Cohesion: 0.18
Nodes (24): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+16 more)

### Community 27 - "members/me/route.ts"
Cohesion: 0.17
Nodes (23): dynamic, GET(), DELETE(), dynamic, GET(), PATCH(), POST(), dynamic (+15 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (28): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), flagOf(), ING, ItemSheet() (+20 more)

### Community 29 - "MenuExperience.tsx"
Cohesion: 0.06
Nodes (55): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, Answer (+47 more)

### Community 30 - "formatPrice"
Cohesion: 0.17
Nodes (26): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+18 more)

### Community 31 - "Hall.ts"
Cohesion: 0.17
Nodes (10): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+2 more)

### Community 32 - "ref_path"
Cohesion: 0.08
Nodes (21): Demo, DEMOS, dirname, hum(), ref(), run(), DRAWN, vite-tsconfig-paths (+13 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.15
Nodes (12): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off) (+4 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "src/constants.ts"
Cohesion: 0.09
Nodes (45): flush(), flushTrack(), getSource(), optedOut(), queue, sessionId(), track(), Answers (+37 more)

### Community 36 - "tags.ts"
Cohesion: 0.13
Nodes (26): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), single() (+18 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.08
Nodes (39): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), cleanHandle() (+31 more)

### Community 38 - "counter/layout.tsx"
Cohesion: 0.10
Nodes (19): CounterLayout(), metadata, viewport, dynamic, displayFa, displayLatin, fontVariables, serifFa (+11 more)

### Community 39 - "Shell.tsx"
Cohesion: 0.09
Nodes (35): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+27 more)

### Community 40 - "Voices.ts"
Cohesion: 0.12
Nodes (16): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+8 more)

### Community 41 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (22): deviceOf(), dynamic, POST(), dynamic, attribute(), QuestionShape, analyticsBatchSchema, analyticsEventSchema (+14 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.19
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "counter/actions.ts"
Cohesion: 0.14
Nodes (19): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, Eye(), JsFlag() (+11 more)

### Community 44 - "SeasonFeature.tsx"
Cohesion: 0.16
Nodes (15): Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two() (+7 more)

### Community 45 - "views.tsx"
Cohesion: 0.11
Nodes (23): Desk, DeskCategory, Dropdown(), HOURS, Option, QUARTERS, TimePick(), usePhone() (+15 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (47): Filters, GAPS, Has(), HasIcon, ING, INK_HEX, ItemPanel(), remove() (+39 more)

### Community 47 - "faNum"
Cohesion: 0.15
Nodes (19): setAnnouncementAction(), setOptionOutAction(), setOutAction(), setSpecialAction(), Entry, Group, IDEAS, initial() (+11 more)

### Community 48 - "getMenu"
Cohesion: 0.24
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 49 - "keys.ts"
Cohesion: 0.09
Nodes (33): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, guardFields(), Door, doorsFor(), fa() (+25 more)

### Community 50 - "next"
Cohesion: 0.08
Nodes (52): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+44 more)

### Community 51 - "ShopWindow.tsx"
Cohesion: 0.17
Nodes (18): Pick, Shelf, Window, glide(), PageMap(), Part, sectionLabel(), Status (+10 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "HomeInstall.tsx"
Cohesion: 0.18
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 55 - "menu/queries.ts"
Cohesion: 0.08
Nodes (29): NEW, ChoiceGroupVM, DAILY, TAG_LABEL, Menu, DIET_TAGS, DietTag, Emblem (+21 more)

### Community 56 - "PhoneCorner.tsx"
Cohesion: 0.15
Nodes (18): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+10 more)

### Community 57 - "counter/actions.ts"
Cohesion: 0.11
Nodes (41): [path = '/', name = 'page'], forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction() (+33 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "sms.ts"
Cohesion: 0.28
Nodes (6): SITE_URL, dev, localPreview(), smsDriver, load(), prod

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (25): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+17 more)

### Community 62 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (20): manifest(), lockAction(), SwitchResult, COUNTER_MODES, CounterMode, GUEST_MODES, GuestMode, MODE_LABEL (+12 more)

### Community 63 - "tehranDate"
Cohesion: 0.12
Nodes (24): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+16 more)

### Community 64 - "PhoneCorner.tsx"
Cohesion: 0.09
Nodes (42): formatDayMonth(), formatDuration(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice (+34 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "CallAlerts.tsx"
Cohesion: 0.23
Nodes (7): ago(), CallAlerts(), sleep(), Voice, CALL_REASON, StaffCall, StaffCalls

### Community 67 - "home/data.ts"
Cohesion: 0.09
Nodes (50): addMonths(), BREAKS, d2g(), d2j(), div(), g2d(), isLeapJalali(), j2d() (+42 more)

### Community 68 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 69 - "TabSettings.tsx"
Cohesion: 0.08
Nodes (32): applyMode(), MODE_BAR, MODE_CHOICES, MODE_KEY, MODE_SCRIPT, ModeChoice, resolve(), setChoice() (+24 more)

### Community 70 - "calls.ts"
Cohesion: 0.19
Nodes (15): dynamic, GET(), AcceptResult, deviceAsked(), g, KEY, liveCalls(), numberIn() (+7 more)

### Community 71 - "menu/[slug]/page.tsx"
Cohesion: 0.16
Nodes (23): robots(), generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, everything(), globalChange(), lastChange() (+15 more)

### Community 72 - "TableBell.tsx"
Cohesion: 0.27
Nodes (10): noteSitting(), SITTING_EVENT, sittingUntil(), Line(), post(), REASON_ICON, stroke, TableBell() (+2 more)

### Community 73 - "README.md"
Cohesion: 0.17
Nodes (11): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod), کار تیمی (Team workflow guide) (+3 more)

### Community 74 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "Composer.tsx"
Cohesion: 0.13
Nodes (23): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove(), save() (+15 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.07
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "json"
Cohesion: 0.14
Nodes (32): POST(), dynamic, POST(), dynamic, POST(), dynamic, POST(), POST() (+24 more)

### Community 80 - "Tapes.tsx"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "surveys/queries.ts"
Cohesion: 0.22
Nodes (11): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+3 more)

### Community 83 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 84 - "jsonld.tsx"
Cohesion: 0.09
Nodes (26): GET(), revalidate, GET(), revalidate, AboutPage(), generateMetadata(), revalidate, cafeJsonLd() (+18 more)

### Community 85 - "SailNav.tsx"
Cohesion: 0.17
Nodes (12): CARD_EVENT, CardHint, readCardHint(), CardStamp(), HeaderShell(), Move, MOVES, SailNav() (+4 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "boot.ts"
Cohesion: 0.26
Nodes (13): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, ensureEngine(), loadEngine() (+5 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SiteFooter.tsx"
Cohesion: 0.19
Nodes (16): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+8 more)

### Community 91 - "Hall.ts"
Cohesion: 0.21
Nodes (5): clear(), Guest, Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "games/actions.ts"
Cohesion: 0.23
Nodes (15): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+7 more)

### Community 96 - "[locale]/menu/page.tsx"
Cohesion: 0.08
Nodes (33): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+25 more)

### Community 97 - "games.ts"
Cohesion: 0.14
Nodes (15): GuestT, HALL_CHANNEL, HallNotice, HallState, Invite, Invite, Outgoing, Table (+7 more)

### Community 98 - "passes.ts"
Cohesion: 0.09
Nodes (30): token(), until(), wait(), dynamic, MISSES, POST(), dynamic, POST() (+22 more)

### Community 100 - "EngineRoom.tsx"
Cohesion: 0.21
Nodes (14): setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf(), Lever() (+6 more)

### Community 101 - "engine/server.ts"
Cohesion: 0.23
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 102 - "toFaDigits"
Cohesion: 0.06
Nodes (64): Loading(), toFaDigits(), AboutTarget, CardAbout(), CardFront(), announceCard(), Ceremony(), story() (+56 more)

### Community 103 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 104 - "find.ts"
Cohesion: 0.12
Nodes (23): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), VoiceStatus (+15 more)

### Community 107 - "HourPicks.tsx"
Cohesion: 0.19
Nodes (7): HourGlyph(), HourPicks(), Daypart, LAYERS, TABLE_CUP, ChalkNote(), react-dom

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.15
Nodes (18): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+10 more)

### Community 110 - "Booth"
Cohesion: 0.20
Nodes (9): useAudio(), Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo() (+1 more)

### Community 111 - "members/collections.ts"
Cohesion: 0.15
Nodes (11): CardRulesGlobal, group, hidden(), MemberCodes, memberCollections, MemberPhotos, MemberPoints, MemberPrintRequests (+3 more)

### Community 112 - "[locale]/games/page.tsx"
Cohesion: 0.13
Nodes (19): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+11 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+29 more)

### Community 116 - "WaysTable.tsx"
Cohesion: 0.14
Nodes (21): FirstAsk(), HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS (+13 more)

### Community 117 - "@playwright/test"
Cohesion: 0.21
Nodes (6): pages, adminApi(), isOn(), settled(), setSeason(), @playwright/test

### Community 118 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 119 - "Architecture doc"
Cohesion: 0.16
Nodes (9): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+1 more)

### Community 120 - "persian.ts"
Cohesion: 0.27
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, toLatinDigits(), weekday, slugify()

### Community 121 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 122 - "games.spec.ts"
Cohesion: 0.18
Nodes (4): codes, phone(), tag, @axe-core/playwright

### Community 123 - "tables/data.ts"
Cohesion: 0.23
Nodes (11): Drizzle, getTables(), qrSvg(), Row, Table, TablesBoard, tableUrl(), callDuties() (+3 more)

### Community 124 - "points/actions.ts"
Cohesion: 0.11
Nodes (36): formatNumber(), cardOf(), findCardAction(), FoundCard, MemberDoc, renewCardAction(), RULE_LIMITS, saveRulesAction() (+28 more)

### Community 125 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 126 - "instagram-avatar-genz.cjs"
Cohesion: 0.20
Nodes (7): { chromium }, designs, fluke(), flukeMark(), fs, subs, T

### Community 127 - "[locale]/layout.tsx"
Cohesion: 0.16
Nodes (14): generateMetadata(), SiteLayout(), viewport, isLocale(), websiteJsonLd(), OG_IMAGE, KEPT, WebVitals() (+6 more)

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "cardCode.ts"
Cohesion: 0.36
Nodes (9): up(), CardFields, cardCodeKey(), issueCardCode(), newCardCode(), openCardCode(), sealCardCode(), sealKey() (+1 more)

### Community 130 - "[locale]/layout.tsx"
Cohesion: 0.17
Nodes (13): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+5 more)

### Community 132 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 133 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 137 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (13): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+5 more)

### Community 138 - "InstagramShelf.tsx"
Cohesion: 0.33
Nodes (8): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post()

### Community 139 - "tables/limits.ts"
Cohesion: 0.16
Nodes (15): cachedStates(), forgetTableCodes(), keepStates(), tableStates(), CafeTables, CALL_REASONS, CODE_RE, GuestCall (+7 more)

### Community 140 - "StaffNotes.ts"
Cohesion: 0.29
Nodes (8): isStaff(), publishedOrStaff(), ownMarks(), readMine(), StaffNoteMarks, StaffNotes, NOTE_DETAIL_MAX, NOTE_TEXT_MAX

### Community 142 - "keys/page.tsx"
Cohesion: 0.33
Nodes (8): dynamic, KeysPage(), metadata, PersonVM, onThisSite(), cardsShut(), offKeys(), keysOf()

### Community 143 - "card.ts"
Cohesion: 0.06
Nodes (80): daysBetween(), fromJalali(), Doc, getPointsBoard(), PointsBoard, activityOf(), Drizzle, faceDay() (+72 more)

### Community 144 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 147 - "engine.spec.ts"
Cohesion: 0.16
Nodes (4): OWNED, BASE, KEEPER, ROOMS

### Community 148 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 150 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 151 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 152 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 153 - "counter/me/page.tsx"
Cohesion: 0.36
Nodes (8): dynamic, MePage(), metadata, ExitIcon(), Leave(), LogoutKey(), roomsOf(), photoOf()

### Community 154 - "react"
Cohesion: 0.14
Nodes (7): metadata, NotFound(), ErrorWatch(), TrackNotFound(), fmt, yearFmt, react

### Community 158 - "qrcode"
Cohesion: 0.40
Nodes (3): qrcode, bytes, require

### Community 166 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 173 - "voice.spec.ts"
Cohesion: 0.33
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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1203 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **49 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Stats.tsx`, `Gramophone.tsx`, `[locale]/layout.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `security.ts`, `SurveyDesk.tsx`, `InstagramShelf.tsx`, `server-only`, `menu/actions.ts`, `keys/page.tsx`, `TableRoom.tsx`, `WritingDesk.tsx`, `RecordFlow.tsx`, `notes.ts`, `[locale]/page.tsx`, `server-only`, `counter/me/page.tsx`, `apps_web_src_payload_types`, `react`, `members/me/route.ts`, `MenuExperience.tsx`, `formatPrice`, `ItemSheet.tsx`, `src/constants.ts`, `serverErrors.ts`, `counter/layout.tsx`, `Shell.tsx`, `counter/actions.ts`, `SeasonFeature.tsx`, `views.tsx`, `MenuDesk.tsx`, `getMenu`, `keys.ts`, `ShopWindow.tsx`, `menu/queries.ts`, `PhoneCorner.tsx`, `counter/actions.ts`, `web/package.json`, `EngineRoom.tsx`, `tehranDate`, `PhoneCorner.tsx`, `TabSettings.tsx`, `menu/[slug]/page.tsx`, `json`, `next.config.ts`, `surveys/queries.ts`, `jsonld.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `SectionGate.tsx`, `games/actions.ts`, `[locale]/menu/page.tsx`, `passes.ts`, `EngineRoom.tsx`, `engine/server.ts`, `toFaDigits`, `HourPicks.tsx`, `[locale]/games/page.tsx`, `WaysTable.tsx`, `engine/page.tsx`, `points/actions.ts`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.232) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Stats.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05063291139240506 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Stats.tsx`, `Gramophone.tsx`, `[locale]/layout.tsx`, `Booth.tsx`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SurveyDesk.tsx`, `HallView.tsx`, `server-only`, `menu/actions.ts`, `TableRoom.tsx`, `WritingDesk.tsx`, `RecordFlow.tsx`, `notes.ts`, `[locale]/page.tsx`, `SheetSwipe.tsx`, `counter/me/page.tsx`, `PricesRoom.tsx`, `ItemSheet.tsx`, `MenuExperience.tsx`, `formatPrice`, `src/constants.ts`, `counter/layout.tsx`, `Shell.tsx`, `trayStore.ts`, `counter/actions.ts`, `SeasonFeature.tsx`, `views.tsx`, `MenuDesk.tsx`, `faNum`, `next`, `ShopWindow.tsx`, `HomeInstall.tsx`, `menu/queries.ts`, `PhoneCorner.tsx`, `counter/actions.ts`, `web/package.json`, `PhoneCorner.tsx`, `CallAlerts.tsx`, `TabSettings.tsx`, `menu/[slug]/page.tsx`, `TableBell.tsx`, `Composer.tsx`, `Insights.tsx`, `jsonld.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `[locale]/menu/page.tsx`, `EngineRoom.tsx`, `toFaDigits`, `HourPicks.tsx`, `[locale]/games/page.tsx`, `SignboardRoom.tsx`, `WaysTable.tsx`, `engine/page.tsx`, `DoozTable.tsx`, `points/actions.ts`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.160) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08831168831168831 - nodes in this community are weakly interconnected._
- **Why does `@payloadcms/db-postgres` connect `@payloadcms/db-postgres` to `Stats.tsx`, `cardCode.ts`, `card.ts`, `payload.config.ts`, `20261006_192307_v12_voice_moods.ts`, `20260929_223055_initial.ts`, `20261006_233000_v13_game_passes.ts`, `20261007_015741_v15_members.ts`, `20260930_015645_v2_music.ts`, `20261001_224607_v3_staff_keys.ts`, `20261101_002201_v27a_tables_key.ts`, `migrations/index.ts`, `20261003_212156_v6_home_sections.ts`, `20261004_151351_v7_voice_photos.ts`, `20261004_164725_v8_staff_photos.ts`, `ref_path`, `20261004_191816_v9_menu_meals.ts`, `20261005_022113_v10_about_faq.ts`, `20261006_065057_v11_web_vitals.ts`, `20261108_164101_v32_seen_tier.ts`, `20261013_041521_v16_staff_notes.ts`, `20261013_041522_v17_tasks_key.ts`, `20261013_055625_v19_watch_events.ts`, `20261016_150125_v20_voice_listens.ts`, `20261017_080213_v21_home_instagram.ts`, `20261017_221037_v22_instagram_abicafebar.ts`, `20261031_015029_v26a_cup_ingredients.ts`, `20261101_002200_v27_cafe_tables.ts`, `20261102_233138_v28a_drink_ingredients.ts`, `20261108_142916_v30_member_points.ts`, `menu/queries.ts`, `20261109_174616_v37_unlocked_tier.ts`, `20261013_053221_v18_engine_room.ts`, `20261110_105248_v38_tax_percent.ts`, `20261031_015100_v26_cup_layers.ts`, `20261108_173557_v34_urgent_call.ts`, `web/package.json`, `20261020_225353_v23_card_skins.ts`, `20261028_010023_v24_voice_photo_shown.ts`, `20261029_115200_v25a_menu_emblems_tags.ts`, `20261109_172630_v36_card_missions.ts`, `20261109_175952_member_theme.ts`, `Insights.tsx`, `seed.ts`, `engine/page.tsx`, `tables/data.ts`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._