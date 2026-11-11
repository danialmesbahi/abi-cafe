# Graph Report - Abi Cafe  (2026-11-11)

## Corpus Check
- 612 files · ~369,819 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 97 file(s) not represented in the graph (top: .css 84, (none) 8, .example 2)

## Summary
- 3929 nodes · 11420 edges · 192 communities (154 shown, 38 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 123 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7e3b203c`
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
- Hero.tsx
- security.ts
- dependencies
- HallView.tsx
- server-only
- FlavorMap.tsx
- TableRoom.tsx
- payload.config.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- RecordFlow.tsx
- notes.ts
- [locale]/page.tsx
- Posts.ts
- ranks.ts
- games/package.json
- PricesRoom.tsx
- og
- kit.tsx
- ItemSheet.tsx
- MenuExperience.tsx
- formatPrice
- Hall.ts
- instagram-avatar.cjs
- CLAUDE.md (project instructions for Claude)
- scripts
- SurveyRunner.tsx
- [locale]/layout.tsx
- instagramFeed.ts
- counter/layout.tsx
- SurveyDesk.tsx
- revalidate.ts
- contracts/src/index.ts
- trayStore.ts
- counter/actions.ts
- views.tsx
- scripts
- MenuDesk.tsx
- TodayBoard.tsx
- getMenu
- keys.ts
- next
- route.tsx
- contracts/package.json
- compilerOptions
- HomeInstall.tsx
- jalali.ts
- session.ts
- Surveys.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- 20261031_015100_v26_cup_layers.ts
- FrameGate.tsx
- web/package.json
- engine/sections.ts
- tehranDate
- PhoneCorner.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- counter/page.tsx
- home/data.ts
- matchScore
- TabSettings.tsx
- tags.ts
- holds
- members/me/route.ts
- README.md
- qr.ts
- update.sh
- Composer.tsx
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- json
- Tapes.tsx
- next.config.ts
- SeasonFeature.tsx
- اتاق‌ها (staff rooms, one per door)
- site.ts
- SailNav.tsx
- (payload)/layout.tsx
- Rail.tsx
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
- ShopWindow.tsx
- EngineRoom.tsx
- engine/server.ts
- ProfileHome.tsx
- pwa.ts
- VoiceRecorder.tsx
- AGENTS.md
- engine.spec.ts
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- members/collections.ts
- payload.config.ts
- [locale]/games/page.tsx
- SignboardRoom.tsx
- install.sh
- WaysTable.tsx
- @playwright/test
- engine/page.tsx
- Architecture doc
- surveys/data.ts
- DoozTable.tsx
- inkCenter.ts
- theme.ts
- points/actions.ts
- persian.ts
- instagram-avatar-genz.cjs
- LiveRefresh.tsx
- sfx.ts
- cardCode.ts
- counter/me/page.tsx
- install-git-hooks.sh
- track
- ref_path
- cdn-mode.sh
- engine-setup.sh
- menu/queries.ts
- games.spec.ts
- read.mjs
- MyCard.tsx
- ipad.cjs
- card.ts
- tables/data.ts
- realMenu.ts
- [locale]/voices/page.tsx
- Booth
- Shelves.tsx
- music-tags.test.ts
- CupArt.tsx
- phone.cjs
- Morning daily job (archive board, expire sold-out, roll up stats)
- demo-voices.ts
- SurveyResults.tsx
- @payloadcms/db-postgres
- counter-music.spec.ts
- scripts
- Picture.tsx
- SheetSwipe.tsx
- qrcode
- serverErrors.ts
- shot.mjs
- tokens/src/index.ts
- Never invent café facts (prices, address, hours)
- voice.spec.ts
- tasks/actions.ts
- members.spec.ts
- codes.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 214 edges
2. `toFaDigits()` - 155 edges
3. `next` - 142 edges
4. `react` - 125 edges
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
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Communities (192 total, 38 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.08
Nodes (47): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+39 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.10
Nodes (38): formatDuration(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton() (+30 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.08
Nodes (38): envFile, [model = 'gemini-3.8-flash-tts', voice = 'Zephyr'], ones, out, root, tables(), takes, tens (+30 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.10
Nodes (31): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+23 more)

### Community 5 - "members/server.ts"
Cohesion: 0.07
Nodes (40): dynamic, POST(), renewCode(), withCardCode(), codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf() (+32 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.09
Nodes (67): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, CategoryDraft (+59 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (33): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+25 more)

### Community 8 - "Hero.tsx"
Cohesion: 0.17
Nodes (18): CardFront(), Ceremony(), story(), load(), saveStory(), storyBlob(), CodeSheet(), Digits() (+10 more)

### Community 9 - "security.ts"
Cohesion: 0.10
Nodes (50): deviceOf(), dynamic, POST(), dynamic, POST(), dynamic, GET(), dynamic (+42 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.16
Nodes (19): GameGlyph(), clock, CLOSED, Countdown(), dayKey, HallView(), LineDot(), PickGame() (+11 more)

### Community 12 - "server-only"
Cohesion: 0.11
Nodes (33): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+25 more)

### Community 13 - "FlavorMap.tsx"
Cohesion: 0.09
Nodes (26): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, Answer (+18 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.12
Nodes (31): cleanFa(), useToast(), blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction() (+23 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.15
Nodes (17): allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField(), userOf(), Media (+9 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (19): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+11 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (29): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+21 more)

### Community 19 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (27): metadata, RecordPage(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+19 more)

### Community 20 - "notes.ts"
Cohesion: 0.14
Nodes (20): dynamic, metadata, TasksPage(), Kind, NoteIcon(), TaskIcon(), TasksRoom(), remove() (+12 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.10
Nodes (23): generateMetadata(), HomePage(), revalidate, SeasonPick, EMBLEM_ART, ON_GRAMOPHONE, getRecords(), RecordVM (+15 more)

### Community 22 - "Posts.ts"
Cohesion: 0.09
Nodes (21): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit, Posts (+13 more)

### Community 23 - "ranks.ts"
Cohesion: 0.12
Nodes (37): fromJalali(), pad(), seatsNow(), addDays(), blockingMissions(), counted(), dealSeats(), DEFAULT_MISSIONS (+29 more)

### Community 24 - "games/package.json"
Cohesion: 0.07
Nodes (30): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+22 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (36): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+28 more)

### Community 26 - "og"
Cohesion: 0.16
Nodes (25): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+17 more)

### Community 27 - "kit.tsx"
Cohesion: 0.11
Nodes (18): setNameAction(), Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon(), NewLockIcon(), NightField() (+10 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.08
Nodes (35): Steam(), useDragRail(), DISC_ART, ITEM_ART, ItemPage(), TAG_LABEL, ArrowIcon(), CheckIcon() (+27 more)

### Community 29 - "MenuExperience.tsx"
Cohesion: 0.08
Nodes (39): HourGlyph(), HourPicks(), MealGlyph(), DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART (+31 more)

### Community 30 - "formatPrice"
Cohesion: 0.16
Nodes (27): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+19 more)

### Community 31 - "Hall.ts"
Cohesion: 0.17
Nodes (10): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+2 more)

### Community 32 - "instagram-avatar.cjs"
Cohesion: 0.29
Nodes (7): fs, out(), reach(), sharp, svg(), T, whale()

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (12): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+4 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "SurveyRunner.tsx"
Cohesion: 0.09
Nodes (33): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), FirstAsk() (+25 more)

### Community 36 - "[locale]/layout.tsx"
Cohesion: 0.13
Nodes (20): generateMetadata(), SiteLayout(), viewport, defaultLocale, isLocale(), Locale, localeMeta, locales (+12 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.07
Nodes (47): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), Album() (+39 more)

### Community 38 - "counter/layout.tsx"
Cohesion: 0.13
Nodes (17): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+9 more)

### Community 39 - "SurveyDesk.tsx"
Cohesion: 0.14
Nodes (19): TYPE, DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), avgOf(), dayOf() (+11 more)

### Community 40 - "revalidate.ts"
Cohesion: 0.13
Nodes (15): href(), INDEXNOW_KEY, pending, pingIndexNow(), send(), JOURNAL_LISTS, revalidateSite(), warmPage() (+7 more)

### Community 41 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (26): dynamic, LIMIT_SCALE, SECURE_COOKIES, StoredQuestion, toQuestionShapes(), ANALYTICS_EVENTS, QuestionShape, VOICE_MOODS (+18 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.19
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "counter/actions.ts"
Cohesion: 0.09
Nodes (48): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction() (+40 more)

### Community 44 - "views.tsx"
Cohesion: 0.13
Nodes (22): toFaDigits(), Desk, DeskCategory, HOURS, Option, QUARTERS, TimePick(), usePhone() (+14 more)

### Community 45 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (46): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), blank(), Filters, GAPS, Has() (+38 more)

### Community 47 - "TodayBoard.tsx"
Cohesion: 0.12
Nodes (25): Sheet(), SignView(), setAnnouncementAction(), setOptionOutAction(), setOutAction(), setSpecialAction(), Board, BoardItem (+17 more)

### Community 48 - "getMenu"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 49 - "keys.ts"
Cohesion: 0.16
Nodes (19): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), guardFields(), Door, doorsFor(), fa(), tableScansSince(), rank(), Room (+11 more)

### Community 50 - "next"
Cohesion: 0.08
Nodes (44): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+36 more)

### Community 51 - "route.tsx"
Cohesion: 0.16
Nodes (16): asset(), Card, cardFor(), drawable(), GET(), Words(), AboutPage(), generateMetadata() (+8 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "HomeInstall.tsx"
Cohesion: 0.18
Nodes (10): tehranDayLine(), clock(), HomeInstall(), LABEL, InstallPrompt, InstallState, subs, subscribe() (+2 more)

### Community 55 - "jalali.ts"
Cohesion: 0.19
Nodes (19): addMonths(), BREAKS, d2g(), d2j(), div(), g2d(), isLeapJalali(), j2d() (+11 more)

### Community 56 - "session.ts"
Cohesion: 0.15
Nodes (22): dynamic, MenuRoom(), metadata, dynamic, metadata, PricesPage(), relativeUrl(), HeldPage() (+14 more)

### Community 57 - "Surveys.ts"
Cohesion: 0.21
Nodes (8): formatSlug(), slugField(), MenuCategories, common, options, questionBlocks, surveyResultsAccess, Surveys

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (16): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "FrameGate.tsx"
Cohesion: 0.25
Nodes (6): ago(), CallAlerts(), sleep(), Voice, StaffCall, StaffCalls

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (22): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+14 more)

### Community 62 - "engine/sections.ts"
Cohesion: 0.16
Nodes (21): manifest(), bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, GUEST_MODES (+13 more)

### Community 63 - "tehranDate"
Cohesion: 0.14
Nodes (20): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+12 more)

### Community 64 - "PhoneCorner.tsx"
Cohesion: 0.07
Nodes (58): formatDayMonth(), Browse(), Finding, RowFace(), START, BODY, cord(), CORD_DOWN (+50 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "counter/page.tsx"
Cohesion: 0.15
Nodes (16): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+8 more)

### Community 67 - "home/data.ts"
Cohesion: 0.14
Nodes (28): daysBetween(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), toJalali(), getShelf(), idOf(), Pick (+20 more)

### Community 68 - "matchScore"
Cohesion: 0.13
Nodes (21): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Findable, findVoices() (+13 more)

### Community 69 - "TabSettings.tsx"
Cohesion: 0.10
Nodes (26): setChoice(), CharacterFace(), openPhoto(), PhotoCrop(), Source, FaceGrid(), ProfileForm(), save() (+18 more)

### Community 70 - "tags.ts"
Cohesion: 0.20
Nodes (19): empty(), fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile(), readTags() (+11 more)

### Community 71 - "holds"
Cohesion: 0.11
Nodes (23): waitingVoices(), isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers() (+15 more)

### Community 72 - "members/me/route.ts"
Cohesion: 0.17
Nodes (22): DELETE(), dynamic, GET(), PATCH(), POST(), dynamic, POST(), downsample() (+14 more)

### Community 73 - "README.md"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 74 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "Composer.tsx"
Cohesion: 0.11
Nodes (29): faNum(), Toast, useDialog(), Dropdown(), CategoryEditor(), Arrow(), blankQ(), Card() (+21 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.07
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "json"
Cohesion: 0.15
Nodes (23): dynamic, GET(), acceptCall(), AcceptResult, alone(), bump(), callsVersion(), cancelCall() (+15 more)

### Community 80 - "Tapes.tsx"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "SeasonFeature.tsx"
Cohesion: 0.25
Nodes (13): SeasonCard(), useNow(), Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), seasonRowClass, SeasonTile() (+5 more)

### Community 83 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 84 - "site.ts"
Cohesion: 0.09
Nodes (37): GET(), revalidate, GET(), revalidate, robots(), MEAL_LABEL, MenuPage(), revalidate (+29 more)

### Community 85 - "SailNav.tsx"
Cohesion: 0.14
Nodes (14): CARD_EVENT, CardHint, readCardHint(), CardStamp(), HeaderShell(), NAV, NavKey, Move (+6 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "Rail.tsx"
Cohesion: 0.15
Nodes (23): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+15 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SiteFooter.tsx"
Cohesion: 0.24
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 91 - "Hall.ts"
Cohesion: 0.15
Nodes (10): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, Invite (+2 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.18
Nodes (11): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+3 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "TableBell.tsx"
Cohesion: 0.13
Nodes (20): noteSitting(), openTableSitting(), SITTING_EVENT, sittingUntil(), CALL_REASON, CALL_REASONS, CODE_RE, GuestCall (+12 more)

### Community 96 - "[locale]/menu/page.tsx"
Cohesion: 0.13
Nodes (15): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+7 more)

### Community 97 - "games.ts"
Cohesion: 0.13
Nodes (19): claim(), Door(), go(), ERRORS, GuestPass, Naming(), avatarOf(), AVATARS (+11 more)

### Community 98 - "passes.ts"
Cohesion: 0.10
Nodes (27): token(), until(), wait(), dynamic, MISSES, POST(), dynamic, POST() (+19 more)

### Community 99 - "ShopWindow.tsx"
Cohesion: 0.13
Nodes (20): Shelf, Window, glide(), PageMap(), Part, sectionLabel(), Status, FIELDS (+12 more)

### Community 100 - "EngineRoom.tsx"
Cohesion: 0.13
Nodes (21): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+13 more)

### Community 101 - "engine/server.ts"
Cohesion: 0.19
Nodes (21): device(), engineConfigured(), engineOwner(), engineSession(), ensureEngine(), loadEngine(), lockEngine(), log() (+13 more)

### Community 102 - "ProfileHome.tsx"
Cohesion: 0.09
Nodes (35): Loading(), LedgerLine, AboutTarget, CardAbout(), Glyph, GlyphName, fa(), isTab() (+27 more)

### Community 103 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 104 - "VoiceRecorder.tsx"
Cohesion: 0.20
Nodes (17): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+9 more)

### Community 107 - "engine.spec.ts"
Cohesion: 0.16
Nodes (4): OWNED, BASE, KEEPER, ROOMS

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), run() (+5 more)

### Community 110 - "members/collections.ts"
Cohesion: 0.15
Nodes (12): CardRulesGlobal, group, hidden(), MemberCodes, memberCollections, MemberPhotos, MemberPoints, MemberPrintRequests (+4 more)

### Community 111 - "payload.config.ts"
Cohesion: 0.08
Nodes (25): Item, MEALS, clean(), KEEP, onCollection(), onGlobal(), persianText(), AnalyticsEvents (+17 more)

### Community 112 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+29 more)

### Community 116 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (20): HomeAsk(), instaWay(), HomeJars(), Insta(), MapCard(), Phone(), Survey(), Way (+12 more)

### Community 117 - "@playwright/test"
Cohesion: 0.21
Nodes (5): pages, adminApi(), isOn(), settled(), @playwright/test

### Community 118 - "engine/page.tsx"
Cohesion: 0.16
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 119 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 120 - "surveys/data.ts"
Cohesion: 0.17
Nodes (14): aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow, responsesToCsv(), AnalyticsEventInput, AnalyticsEventName (+6 more)

### Community 121 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 122 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 123 - "theme.ts"
Cohesion: 0.25
Nodes (8): applyMode(), MODE_BAR, MODE_CHOICES, MODE_KEY, MODE_SCRIPT, ModeChoice, resolve(), ThemeMode()

### Community 124 - "points/actions.ts"
Cohesion: 0.11
Nodes (37): formatNumber(), cardOf(), findCardAction(), FoundCard, MemberDoc, renewCardAction(), RULE_LIMITS, saveRulesAction() (+29 more)

### Community 125 - "persian.ts"
Cohesion: 0.23
Nodes (11): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), searchKey(), toLatinDigits() (+3 more)

### Community 126 - "instagram-avatar-genz.cjs"
Cohesion: 0.20
Nodes (7): { chromium }, designs, fluke(), flukeMark(), fs, subs, T

### Community 127 - "LiveRefresh.tsx"
Cohesion: 0.50
Nodes (4): firstAnswer, heard(), LIVE_EVENT, LiveRefresh()

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "cardCode.ts"
Cohesion: 0.42
Nodes (8): up(), cardCodeKey(), issueCardCode(), newCardCode(), openCardCode(), sealCardCode(), sealKey(), secret()

### Community 130 - "counter/me/page.tsx"
Cohesion: 0.17
Nodes (12): ClosedRoom(), dynamic, metadata, dynamic, MePage(), metadata, ExitIcon(), Leave() (+4 more)

### Community 132 - "track"
Cohesion: 0.18
Nodes (14): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+6 more)

### Community 133 - "ref_path"
Cohesion: 0.10
Nodes (12): DRAWN, addDinnerItems(), ITEMS, REPRICE, up(), vite-tsconfig-paths, brand, fs (+4 more)

### Community 137 - "menu/queries.ts"
Cohesion: 0.07
Nodes (33): NEW, SkinPicker(), ChoiceGroupVM, DIET_TAGS, DietTag, HOUR_RE, Ingredient, Ink (+25 more)

### Community 138 - "games.spec.ts"
Cohesion: 0.18
Nodes (4): codes, phone(), tag, @axe-core/playwright

### Community 139 - "read.mjs"
Cohesion: 0.17
Nodes (12): { chromium, devices }, captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main() (+4 more)

### Community 140 - "MyCard.tsx"
Cohesion: 0.14
Nodes (20): dynamic, MISSES, POST(), dynamic, MePage(), metadata, TAB_IDS, loadRules() (+12 more)

### Community 142 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 143 - "card.ts"
Cohesion: 0.09
Nodes (40): Doc, PointsBoard, Stamp, activityOf(), CardFields, Drizzle, faceDay(), factsOf() (+32 more)

### Community 144 - "tables/data.ts"
Cohesion: 0.23
Nodes (11): Drizzle, getTables(), qrSvg(), Row, Table, TablesBoard, tableUrl(), callDuties() (+3 more)

### Community 145 - "realMenu.ts"
Cohesion: 0.29
Nodes (6): main(), up(), SYRUP, importRealMenu(), Row, ShelfDoc

### Community 146 - "[locale]/voices/page.tsx"
Cohesion: 0.25
Nodes (7): metadata, revalidate, VoicesPage(), ORG_ID, getPublicVoices(), photoOf(), playCounts()

### Community 147 - "Booth"
Cohesion: 0.22
Nodes (8): Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo(), byDay()

### Community 148 - "Shelves.tsx"
Cohesion: 0.24
Nodes (8): DeskItem, DeskShelf, fresh(), newOption(), ShelvesView(), pick(), remove(), save()

### Community 149 - "music-tags.test.ts"
Cohesion: 0.42
Nodes (8): ascii(), be32(), cat(), enc, frame(), id3(), jpeg, safe()

### Community 150 - "CupArt.tsx"
Cohesion: 0.32
Nodes (6): Bean(), Cube(), CupDiagram(), ING, TasteMeter(), INGREDIENTS

### Community 151 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 152 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 153 - "demo-voices.ts"
Cohesion: 0.17
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+4 more)

### Community 154 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 159 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 160 - "Picture.tsx"
Cohesion: 0.50
Nodes (3): PicturePicker(), send(), shrink()

### Community 161 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 164 - "qrcode"
Cohesion: 0.40
Nodes (3): qrcode, bytes, require

### Community 167 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 173 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 178 - "tasks/actions.ts"
Cohesion: 0.22
Nodes (12): Body(), ForYou(), mark(), mark(), markNoteAction(), NoteInput, seenNotesAction(), dayFor() (+4 more)

### Community 182 - "members.spec.ts"
Cohesion: 0.32
Nodes (3): axe(), getCard(), latin()

### Community 184 - "codes.ts"
Cohesion: 0.36
Nodes (6): cachedStates(), forgetTableCodes(), keepStates(), tableStates(), TableState, states

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1204 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **38 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Stats.tsx`, `Gramophone.tsx`, `counter/me/page.tsx`, `track`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `Hero.tsx`, `members/server.ts`, `security.ts`, `MyCard.tsx`, `server-only`, `TableRoom.tsx`, `FlavorMap.tsx`, `[locale]/voices/page.tsx`, `RecordFlow.tsx`, `notes.ts`, `[locale]/page.tsx`, `WritingDesk.tsx`, `og`, `kit.tsx`, `ItemSheet.tsx`, `MenuExperience.tsx`, `formatPrice`, `SurveyRunner.tsx`, `[locale]/layout.tsx`, `serverErrors.ts`, `counter/layout.tsx`, `SurveyDesk.tsx`, `revalidate.ts`, `contracts/src/index.ts`, `instagramFeed.ts`, `counter/actions.ts`, `views.tsx`, `MenuDesk.tsx`, `TodayBoard.tsx`, `getMenu`, `tasks/actions.ts`, `route.tsx`, `session.ts`, `web/package.json`, `engine/sections.ts`, `PhoneCorner.tsx`, `counter/page.tsx`, `TabSettings.tsx`, `next.config.ts`, `SeasonFeature.tsx`, `site.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `Rail.tsx`, `SiteFooter.tsx`, `SectionGate.tsx`, `passes.ts`, `ShopWindow.tsx`, `EngineRoom.tsx`, `engine/server.ts`, `ProfileHome.tsx`, `VoiceRecorder.tsx`, `[locale]/games/page.tsx`, `WaysTable.tsx`, `engine/page.tsx`, `points/actions.ts`, `LiveRefresh.tsx`?**
  _High betweenness centrality (0.227) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Stats.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08470588235294117 - nodes in this community are weakly interconnected._
- **Why does `react` connect `kit.tsx` to `Stats.tsx`, `Gramophone.tsx`, `counter/me/page.tsx`, `Booth.tsx`, `track`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `Hero.tsx`, `HallView.tsx`, `server-only`, `MyCard.tsx`, `TableRoom.tsx`, `FlavorMap.tsx`, `WritingDesk.tsx`, `RecordFlow.tsx`, `Shelves.tsx`, `notes.ts`, `[locale]/page.tsx`, `PricesRoom.tsx`, `SurveyResults.tsx`, `ItemSheet.tsx`, `MenuExperience.tsx`, `formatPrice`, `Picture.tsx`, `SheetSwipe.tsx`, `SurveyRunner.tsx`, `[locale]/layout.tsx`, `counter/layout.tsx`, `SurveyDesk.tsx`, `trayStore.ts`, `counter/actions.ts`, `views.tsx`, `MenuDesk.tsx`, `TodayBoard.tsx`, `tasks/actions.ts`, `route.tsx`, `HomeInstall.tsx`, `session.ts`, `FrameGate.tsx`, `web/package.json`, `PhoneCorner.tsx`, `TabSettings.tsx`, `Composer.tsx`, `Insights.tsx`, `SeasonFeature.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `Rail.tsx`, `SiteFooter.tsx`, `TableBell.tsx`, `[locale]/menu/page.tsx`, `games.ts`, `ShopWindow.tsx`, `EngineRoom.tsx`, `ProfileHome.tsx`, `VoiceRecorder.tsx`, `SignboardRoom.tsx`, `WaysTable.tsx`, `engine/page.tsx`, `DoozTable.tsx`, `theme.ts`, `points/actions.ts`, `LiveRefresh.tsx`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08961038961038961 - nodes in this community are weakly interconnected._
- **Why does `@payloadcms/db-postgres` connect `@payloadcms/db-postgres` to `Stats.tsx`, `cardCode.ts`, `ref_path`, `menu/queries.ts`, `card.ts`, `tables/data.ts`, `realMenu.ts`, `20261007_004153_v14_menu_choices.ts`, `20260930_015645_v2_music.ts`, `20261020_225353_v23_card_skins.ts`, `20261004_151351_v7_voice_photos.ts`, `20261005_022113_v10_about_faq.ts`, `20261003_204607_v5_seasonal_items.ts`, `20261013_041521_v16_staff_notes.ts`, `20261101_002200_v27_cafe_tables.ts`, `20261013_055625_v19_watch_events.ts`, `20261016_150125_v20_voice_listens.ts`, `20261108_164101_v32_seen_tier.ts`, `20261017_221037_v22_instagram_abicafebar.ts`, `20261102_233138_v28a_drink_ingredients.ts`, `20261108_142916_v30_member_points.ts`, `20261108_142917_v30a_points_key.ts`, `20261031_015100_v26_cup_layers.ts`, `web/package.json`, `20261028_010023_v24_voice_photo_shown.ts`, `20261109_175952_member_theme.ts`, `20261003_212156_v6_home_sections.ts`, `20261007_015741_v15_members.ts`, `20261109_172630_v36_card_missions.ts`, `20261110_105248_v38_tax_percent.ts`, `Insights.tsx`, `payload.config.ts`, `engine/page.tsx`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._