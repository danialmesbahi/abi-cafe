# Graph Report - Abi Cafe  (2026-11-08)

## Corpus Check
- 590 files · ~356,345 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 96 file(s) not represented in the graph (top: .css 83, (none) 8, .example 2)

## Summary
- 3810 nodes · 11064 edges · 189 communities (148 shown, 41 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 118 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1b9a4e32`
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
- react
- TabPoints.tsx
- dependencies
- games.ts
- server-only
- Posts.ts
- TableRoom.tsx
- counter/actions.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- ProfileHome.tsx
- counter/page.tsx
- [locale]/page.tsx
- Surveys.ts
- MenuExperience.tsx
- games/package.json
- persian.ts
- [slug]/page/[n]/page.tsx
- contracts/src/index.ts
- ItemSheet.tsx
- points/actions.ts
- formatPrice
- Hall.ts
- app-icon.cjs
- CLAUDE.md (project instructions for Claude)
- scripts
- PhoneCorner.tsx
- Stats.tsx
- instagramFeed.ts
- [locale]/layout.tsx
- apiGate
- Tapes.tsx
- codes.ts
- trayStore.ts
- react
- apiGate
- members/me/route.ts
- MenuDesk.tsx
- faNum
- state.ts
- session.ts
- next
- SurveyRunner.tsx
- contracts/package.json
- compilerOptions
- EngineRoom.tsx
- security.ts
- menu/queries.ts
- SeasonFeature.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- 20261031_015100_v26_cup_layers.ts
- home/data.ts
- web/package.json
- WaysTable.tsx
- tehranDate
- surveys/data.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Rail.tsx
- ShopWindow.tsx
- Voices.ts
- state.ts
- calls.ts
- instagram.ts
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
- tables/limits.ts
- اتاق‌ها (staff rooms, one per door)
- reports/data.ts
- SailNav.tsx
- (payload)/layout.tsx
- [locale]/menu/page.tsx
- setup-password.sh
- tokens/package.json
- SailNav.tsx
- Hall.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- keys.ts
- ref_path
- [locale]/games/page.tsx
- site.ts
- find.ts
- counter/layout.tsx
- read.mjs
- DieCard.tsx
- track
- AGENTS.md
- menu/[slug]/page.tsx
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- watch.ts
- counter/page.tsx
- devDependencies
- SignboardRoom.tsx
- install.sh
- InstagramShelf.tsx
- @playwright/test
- verify/route.ts
- Architecture doc
- tags.ts
- payload.ts
- views.tsx
- card.ts
- CardStamp.tsx
- instagram-avatar-genz.cjs
- HomeInstall.tsx
- sfx.ts
- access.ts
- config.ts
- install-git-hooks.sh
- inkCenter.ts
- games/actions.ts
- cdn-mode.sh
- engine-setup.sh
- Morning daily job (archive board, expire sold-out, roll up stats)
- tehranDate
- scripts
- Never invent café facts (prices, address, hours)
- migrations/index.ts
- call-voices.mjs
- @payloadcms/db-postgres
- demo-voices.ts
- toFaDigits
- SurveyResults.tsx
- members/collections.ts
- SurveyDesk.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- boot.ts
- persianText.ts
- music-tags.test.ts
- Dooz
- serverErrors.ts
- holds
- AnalyticsTracker.tsx
- tasks/actions.ts
- import-music.ts
- tokens/src/index.ts
- src/constants.ts
- dependencies
- Hall.ts
- counter-music.spec.ts
- scripts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 207 edges
2. `toFaDigits()` - 148 edges
3. `next` - 142 edges
4. `react` - 123 edges
5. `faNum()` - 77 edges
6. `actor()` - 77 edges
7. `say()` - 72 edges
8. `logRoom()` - 48 edges
9. `payload` - 47 edges
10. `@payloadcms/db-postgres` - 46 edges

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

## Communities (189 total, 41 thin omitted)

### Community 0 - "site.ts"
Cohesion: 0.16
Nodes (14): GET(), revalidate, GET(), revalidate, CITY_NAMES, DAY_MAP, NOT_TO_CONFUSE, SITE_ID (+6 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (51): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+43 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.06
Nodes (57): formatDuration(), len(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details (+49 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.10
Nodes (30): Cover(), Deck(), Dots(), Incoming, inView(), measure(), moveTo(), MusicRoom() (+22 more)

### Community 5 - "members/server.ts"
Cohesion: 0.11
Nodes (27): CardFields, newCodeSecret(), withNumber(), codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac() (+19 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (56): getPayloadClient, saveWindowAction(), deleteStoryAction(), openStoryAction(), saveStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction() (+48 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (31): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+23 more)

### Community 8 - "react"
Cohesion: 0.09
Nodes (23): openPhoto(), PhotoCrop(), Source, FaceGrid(), ProfileForm(), save(), sendProfile(), Face() (+15 more)

### Community 9 - "TabPoints.tsx"
Cohesion: 0.19
Nodes (25): clock, dayOf(), fa(), onDay(), relDay(), weeksOf(), calm(), Count() (+17 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+17 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (38): centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door(), go() (+30 more)

### Community 12 - "server-only"
Cohesion: 0.18
Nodes (18): replacePassAction(), revokePassAction(), at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip() (+10 more)

### Community 13 - "Posts.ts"
Cohesion: 0.15
Nodes (13): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+5 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.10
Nodes (34): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), setCallDutyAction(), CallDutySheet() (+26 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.11
Nodes (40): [path = '/', name = 'page'], forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction() (+32 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (19): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+11 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (31): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+23 more)

### Community 19 - "ProfileHome.tsx"
Cohesion: 0.11
Nodes (23): Loading(), Digits(), Moment, PassPanel(), QR(), Ring(), usePass(), useWake() (+15 more)

### Community 20 - "counter/page.tsx"
Cohesion: 0.10
Nodes (29): dynamic, metadata, TasksPage(), Body(), ForYou(), mark(), markNoteAction(), Kind (+21 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (19): HomePage(), revalidate, EMBLEM_ART, getRecords(), HarborHero(), HERO_ART, HomeFlow(), Slotted (+11 more)

### Community 22 - "Surveys.ts"
Cohesion: 0.19
Nodes (9): formatSlug(), slugField(), MenuCategories, SKINS, common, options, questionBlocks, surveyResultsAccess (+1 more)

### Community 23 - "MenuExperience.tsx"
Cohesion: 0.06
Nodes (51): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+43 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "persian.ts"
Cohesion: 0.09
Nodes (36): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+28 more)

### Community 26 - "[slug]/page/[n]/page.tsx"
Cohesion: 0.14
Nodes (28): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+20 more)

### Community 27 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (24): token(), until(), wait(), dynamic, POST(), states, sign(), signGuestToken() (+16 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (26): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), flagOf(), ING, ItemSheet() (+18 more)

### Community 29 - "points/actions.ts"
Cohesion: 0.11
Nodes (34): cardOf(), findCardAction(), FoundCard, MemberDoc, RULE_LIMITS, saveRulesAction(), slotClash(), stampAction() (+26 more)

### Community 30 - "formatPrice"
Cohesion: 0.17
Nodes (25): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+17 more)

### Community 31 - "Hall.ts"
Cohesion: 0.20
Nodes (11): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+3 more)

### Community 32 - "app-icon.cjs"
Cohesion: 0.10
Nodes (14): DRAWN, brand, fs, out, path, sharp, waves, fs (+6 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (12): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+4 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 36 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "[locale]/layout.tsx"
Cohesion: 0.11
Nodes (22): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), OG_IMAGE, ErrorWatch() (+14 more)

### Community 39 - "apiGate"
Cohesion: 0.15
Nodes (23): dynamic, GET(), PATCH(), dynamic, GET(), dynamic, POST(), dynamic (+15 more)

### Community 40 - "Tapes.tsx"
Cohesion: 0.09
Nodes (41): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+33 more)

### Community 41 - "codes.ts"
Cohesion: 0.27
Nodes (9): deviceOf(), dynamic, POST(), cachedStates(), forgetTableCodes(), keepStates(), attribute(), tableStates() (+1 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.14
Nodes (23): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+15 more)

### Community 43 - "react"
Cohesion: 0.12
Nodes (24): dynamic, MePage(), metadata, LoginResult, PasswordResult, Eye(), JsFlag(), ExitIcon() (+16 more)

### Community 44 - "apiGate"
Cohesion: 0.12
Nodes (26): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), cleanFa() (+18 more)

### Community 45 - "members/me/route.ts"
Cohesion: 0.15
Nodes (18): DELETE(), dynamic, GET(), POST(), downsample(), dynamic, maxDuration, POST() (+10 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.04
Nodes (64): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), DeskItem, DeskShelf, Dropdown(), HOURS (+56 more)

### Community 47 - "faNum"
Cohesion: 0.14
Nodes (22): faNum(), Sheet(), CategoryEditor(), Board, BoardItem, AnnounceSheet(), Entry, Group (+14 more)

### Community 48 - "state.ts"
Cohesion: 0.24
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 49 - "session.ts"
Cohesion: 0.16
Nodes (20): dynamic, metadata, VoicesRoom(), relativeUrl(), getStoryBody(), getWritingDesk(), idOf(), Sheet (+12 more)

### Community 50 - "next"
Cohesion: 0.07
Nodes (50): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+42 more)

### Community 51 - "SurveyRunner.tsx"
Cohesion: 0.12
Nodes (25): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), Answers (+17 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "EngineRoom.tsx"
Cohesion: 0.12
Nodes (28): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+20 more)

### Community 55 - "security.ts"
Cohesion: 0.12
Nodes (33): dynamic, POST(), dynamic, POST(), dynamic, POST(), dynamic, POST() (+25 more)

### Community 56 - "menu/queries.ts"
Cohesion: 0.07
Nodes (40): NEW, ChoiceGroupVM, HourGlyph(), HourPicks(), TAG_LABEL, Menu, DIET_TAGS, DietTag (+32 more)

### Community 57 - "SeasonFeature.tsx"
Cohesion: 0.21
Nodes (15): SeasonCard(), useNow(), Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass (+7 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (16): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "home/data.ts"
Cohesion: 0.13
Nodes (40): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), g2d(), isLeapJalali() (+32 more)

### Community 61 - "web/package.json"
Cohesion: 0.08
Nodes (23): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+15 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.14
Nodes (21): FirstAsk(), HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS (+13 more)

### Community 63 - "tehranDate"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "surveys/data.ts"
Cohesion: 0.21
Nodes (16): getNotebook(), NoteSurvey, toDraft(), aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow (+8 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Rail.tsx"
Cohesion: 0.13
Nodes (26): CounterLayout(), dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges (+18 more)

### Community 67 - "ShopWindow.tsx"
Cohesion: 0.13
Nodes (19): Window, glide(), PageMap(), Part, sectionLabel(), Status, FIELDS, Picker() (+11 more)

### Community 68 - "Voices.ts"
Cohesion: 0.15
Nodes (12): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+4 more)

### Community 69 - "state.ts"
Cohesion: 0.26
Nodes (11): manifest(), SectionId, offSections(), cardsShut(), counterModeNow(), G, guestModeNow(), keysIn() (+3 more)

### Community 70 - "calls.ts"
Cohesion: 0.16
Nodes (24): dynamic, GET(), dynamic, GET(), acceptCall(), AcceptResult, alone(), bump() (+16 more)

### Community 71 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 72 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 73 - "tasks/actions.ts"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 74 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "faNum"
Cohesion: 0.12
Nodes (25): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove(), save() (+17 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.10
Nodes (15): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+7 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "payload.config.ts"
Cohesion: 0.08
Nodes (23): Item, MEALS, AnalyticsEvents, Authors, group, JournalCategories, Tags, closed (+15 more)

### Community 80 - "Tapes.tsx"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "tables/limits.ts"
Cohesion: 0.12
Nodes (16): ago(), CallAlerts(), Voice, CallDuties, TableCalls, CALL_REASON, CALL_REASON_KEYS, CALL_REASONS (+8 more)

### Community 83 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 84 - "reports/data.ts"
Cohesion: 0.12
Nodes (22): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+14 more)

### Community 85 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "[locale]/menu/page.tsx"
Cohesion: 0.10
Nodes (27): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+19 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SailNav.tsx"
Cohesion: 0.20
Nodes (15): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+7 more)

### Community 91 - "Hall.ts"
Cohesion: 0.21
Nodes (5): clear(), Guest, Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "keys.ts"
Cohesion: 0.11
Nodes (28): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), dynamic, KeysPage(), metadata, PersonVM, Door, doorsFor(), fa() (+20 more)

### Community 96 - "ref_path"
Cohesion: 0.09
Nodes (16): vite-tsconfig-paths, args, { chromium }, dir, path, repo, startLandscape, startModel (+8 more)

### Community 98 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 99 - "site.ts"
Cohesion: 0.17
Nodes (15): robots(), AboutPage(), revalidate, MenuPage(), metadata, revalidate, VoicesPage(), pending (+7 more)

### Community 100 - "find.ts"
Cohesion: 0.17
Nodes (16): normalizeFa(), searchKey(), toLatinDigits(), slugify(), FA, faWord(), haystack, latinWord() (+8 more)

### Community 101 - "counter/layout.tsx"
Cohesion: 0.14
Nodes (17): metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin (+9 more)

### Community 102 - "read.mjs"
Cohesion: 0.19
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 103 - "DieCard.tsx"
Cohesion: 0.29
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 104 - "track"
Cohesion: 0.22
Nodes (12): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+4 more)

### Community 107 - "menu/[slug]/page.tsx"
Cohesion: 0.20
Nodes (19): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, everything(), globalChange(), lastChange(), newest() (+11 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.14
Nodes (19): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+11 more)

### Community 110 - "watch.ts"
Cohesion: 0.15
Nodes (17): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+9 more)

### Community 111 - "counter/page.tsx"
Cohesion: 0.14
Nodes (17): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+9 more)

### Community 112 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 116 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 117 - "@playwright/test"
Cohesion: 0.07
Nodes (22): MONTH_THEMES, pages, OWNED, codes, phone(), tag, adminApi(), BASE (+14 more)

### Community 118 - "verify/route.ts"
Cohesion: 0.40
Nodes (5): dynamic, MISSES, POST(), overLimit(), memberVerifySchema

### Community 119 - "Architecture doc"
Cohesion: 0.24
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 121 - "tags.ts"
Cohesion: 0.19
Nodes (20): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile() (+12 more)

### Community 122 - "payload.ts"
Cohesion: 0.20
Nodes (11): LAYOUTS, Story, adjust(), bulkPriceAction(), clean(), setPriceAction(), Done, saveSurveyAction() (+3 more)

### Community 123 - "views.tsx"
Cohesion: 0.17
Nodes (17): Desk, DeskCategory, TimePick(), BadgesView(), clamp(), Drag, FlavorView(), at() (+9 more)

### Community 124 - "card.ts"
Cohesion: 0.08
Nodes (58): fromJalali(), pad(), formatNumber(), ActivityLine, activityOf(), Drizzle, Found, isLive() (+50 more)

### Community 125 - "CardStamp.tsx"
Cohesion: 0.39
Nodes (5): CARD_EVENT, CardHint, readCardHint(), CardStamp(), MEMBER_HINT_COOKIE

### Community 126 - "instagram-avatar-genz.cjs"
Cohesion: 0.20
Nodes (7): { chromium }, designs, fluke(), flukeMark(), fs, subs, T

### Community 127 - "HomeInstall.tsx"
Cohesion: 0.18
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "access.ts"
Cohesion: 0.18
Nodes (15): guardFields(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf(), DAILY (+7 more)

### Community 130 - "config.ts"
Cohesion: 0.22
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 132 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 133 - "games/actions.ts"
Cohesion: 0.22
Nodes (15): issuePassesAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, issue(), oneMore() (+7 more)

### Community 137 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 138 - "tehranDate"
Cohesion: 0.22
Nodes (11): tehranDate(), Drizzle, getTables(), qrSvg(), Row, Table, tableUrl(), setOptionOutAction() (+3 more)

### Community 139 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 144 - "call-voices.mjs"
Cohesion: 0.18
Nodes (10): envFile, [model = 'gemini-3.8-flash-tts', voice = 'Zephyr'], ones, out, root, tables(), takes, tens (+2 more)

### Community 149 - "demo-voices.ts"
Cohesion: 0.18
Nodes (10): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+2 more)

### Community 151 - "toFaDigits"
Cohesion: 0.09
Nodes (34): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, toFaDigits(), weekday, CardFront(), announceCard() (+26 more)

### Community 152 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 153 - "members/collections.ts"
Cohesion: 0.13
Nodes (12): CardRulesGlobal, group, hidden(), MemberCodes, memberCollections, MemberPhotos, MemberPoints, MemberPrintRequests (+4 more)

### Community 156 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (13): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+5 more)

### Community 157 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 158 - "boot.ts"
Cohesion: 0.15
Nodes (26): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, device(), engineConfigured() (+18 more)

### Community 160 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 161 - "music-tags.test.ts"
Cohesion: 0.42
Nodes (8): ascii(), be32(), cat(), enc, frame(), id3(), jpeg, safe()

### Community 166 - "holds"
Cohesion: 0.13
Nodes (19): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+11 more)

### Community 167 - "AnalyticsTracker.tsx"
Cohesion: 0.43
Nodes (6): useSitePath(), AnalyticsTracker(), setSource(), noteSitting(), openTableSitting(), SITTING_EVENT

### Community 169 - "tasks/actions.ts"
Cohesion: 0.39
Nodes (7): createNoteAction(), fresh(), mark(), NoteInput, seenNotesAction(), setNoteActiveAction(), dayFor()

### Community 170 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 171 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 173 - "src/constants.ts"
Cohesion: 0.07
Nodes (43): metadata, RecordPage(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport (+35 more)

### Community 176 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 177 - "Hall.ts"
Cohesion: 0.33
Nodes (5): GuestT, HallState, Invite, GAMES, @colyseus/schema

### Community 179 - "scripts"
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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1175 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **41 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `Rail.tsx` to `Gramophone.tsx`, `config.ts`, `MusicRoom.tsx`, `games/actions.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `react`, `TabPoints.tsx`, `tehranDate`, `members/server.ts`, `server-only`, `TableRoom.tsx`, `counter/actions.ts`, `WritingDesk.tsx`, `counter/page.tsx`, `[locale]/page.tsx`, `toFaDigits`, `MenuExperience.tsx`, `[slug]/page/[n]/page.tsx`, `contracts/src/index.ts`, `SurveyDesk.tsx`, `points/actions.ts`, `boot.ts`, `formatPrice`, `ItemSheet.tsx`, `PhoneCorner.tsx`, `Stats.tsx`, `serverErrors.ts`, `[locale]/layout.tsx`, `apiGate`, `Tapes.tsx`, `tasks/actions.ts`, `react`, `apiGate`, `src/constants.ts`, `MenuDesk.tsx`, `state.ts`, `session.ts`, `next`, `SurveyRunner.tsx`, `EngineRoom.tsx`, `security.ts`, `menu/queries.ts`, `SeasonFeature.tsx`, `web/package.json`, `WaysTable.tsx`, `tehranDate`, `ShopWindow.tsx`, `state.ts`, `next.config.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `[locale]/menu/page.tsx`, `SailNav.tsx`, `SectionGate.tsx`, `keys.ts`, `[locale]/games/page.tsx`, `site.ts`, `counter/layout.tsx`, `DieCard.tsx`, `track`, `menu/[slug]/page.tsx`, `watch.ts`, `counter/page.tsx`, `InstagramShelf.tsx`, `payload.ts`, `views.tsx`, `CardStamp.tsx`?**
  _High betweenness centrality (0.226) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07978142076502732 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Gramophone.tsx`, `Booth.tsx`, `MusicRoom.tsx`, `journal/[slug]/page.tsx`, `TabPoints.tsx`, `games.ts`, `server-only`, `TableRoom.tsx`, `counter/actions.ts`, `WritingDesk.tsx`, `ProfileHome.tsx`, `counter/page.tsx`, `[locale]/page.tsx`, `toFaDigits`, `MenuExperience.tsx`, `persian.ts`, `SurveyResults.tsx`, `SurveyDesk.tsx`, `points/actions.ts`, `formatPrice`, `ItemSheet.tsx`, `PhoneCorner.tsx`, `Stats.tsx`, `[locale]/layout.tsx`, `AnalyticsTracker.tsx`, `Tapes.tsx`, `trayStore.ts`, `react`, `src/constants.ts`, `MenuDesk.tsx`, `faNum`, `session.ts`, `SurveyRunner.tsx`, `EngineRoom.tsx`, `menu/queries.ts`, `SeasonFeature.tsx`, `web/package.json`, `WaysTable.tsx`, `Rail.tsx`, `ShopWindow.tsx`, `faNum`, `Insights.tsx`, `tables/limits.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `[locale]/menu/page.tsx`, `SailNav.tsx`, `counter/layout.tsx`, `DieCard.tsx`, `track`, `menu/[slug]/page.tsx`, `watch.ts`, `SignboardRoom.tsx`, `payload.ts`, `views.tsx`, `CardStamp.tsx`, `HomeInstall.tsx`?**
  _High betweenness centrality (0.136) - this node is a cross-community bridge._
- **Should `Booth.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0627027027027027 - nodes in this community are weakly interconnected._
- **Why does `@payloadcms/db-postgres` connect `@payloadcms/db-postgres` to `tehranDate`, `20261001_224607_v3_staff_keys.ts`, `migrations/index.ts`, `20260930_015645_v2_music.ts`, `20261007_015741_v15_members.ts`, `20261013_055625_v19_watch_events.ts`, `20261006_192307_v12_voice_moods.ts`, `20261013_053221_v18_engine_room.ts`, `20261108_142917_v30a_points_key.ts`, `20261028_010023_v24_voice_photo_shown.ts`, `app-icon.cjs`, `20261101_002201_v27a_tables_key.ts`, `20261102_233138_v28a_drink_ingredients.ts`, `20261108_142916_v30_member_points.ts`, `20261005_022113_v10_about_faq.ts`, `20261013_041521_v16_staff_notes.ts`, `20261016_150125_v20_voice_listens.ts`, `20260929_223055_initial.ts`, `20261017_221037_v22_instagram_abicafebar.ts`, `20261003_212156_v6_home_sections.ts`, `20261004_191816_v9_menu_meals.ts`, `20261006_065057_v11_web_vitals.ts`, `20261029_115200_v25a_menu_emblems_tags.ts`, `20261020_225353_v23_card_skins.ts`, `20261031_015100_v26_cup_layers.ts`, `menu/queries.ts`, `web/package.json`, `20261108_151803_v31_member_links.ts`, `Blue Card guest profile (کارت آبی)`, `Insights.tsx`, `payload.config.ts`, `reports/data.ts`, `20261004_151351_v7_voice_photos.ts`, `seed.ts`, `watch.ts`, `20261002_131854_v4_counter_rooms.ts`, `card.ts`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._