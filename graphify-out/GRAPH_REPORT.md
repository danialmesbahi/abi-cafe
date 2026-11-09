# Graph Report - Abi Cafe  (2026-11-09)

## Corpus Check
- 596 files · ~361,641 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 96 file(s) not represented in the graph (top: .css 83, (none) 8, .example 2)

## Summary
- 3858 nodes · 11189 edges · 188 communities (139 shown, 49 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 122 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2f8811a7`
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
- Ceremony.tsx
- dependencies
- HallView.tsx
- server-only
- Posts.ts
- TableRoom.tsx
- tags.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- src/constants.ts
- notes.ts
- [locale]/page.tsx
- Surveys.ts
- site.ts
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
- Rail.tsx
- menu/queries.ts
- contracts/src/index.ts
- trayStore.ts
- counter/actions.ts
- KeyBoard.tsx
- keys.ts
- MenuDesk.tsx
- faNum
- getMenu
- payload.ts
- next
- ShopWindow.tsx
- contracts/package.json
- compilerOptions
- HomeInstall.tsx
- card.ts
- SurveyDesk.tsx
- counter/actions.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- 20261031_015100_v26_cup_layers.ts
- SeasonFeature.tsx
- web/package.json
- state.ts
- tehranDate
- Tapes.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- counter/page.tsx
- home/data.ts
- read.mjs
- jalali.ts
- calls.ts
- DieCard.tsx
- tables/data.ts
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
- seo-round2.test.ts
- keys.ts
- passes.ts
- views.tsx
- tables/limits.ts
- toFaDigits
- ProfileHome.tsx
- pwa.ts
- call-voices.mjs
- AGENTS.md
- persian.ts
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- SurveyResults.tsx
- ForYou.tsx
- Shelves.tsx
- SignboardRoom.tsx
- install.sh
- sms.ts
- @playwright/test
- engine/page.tsx
- Architecture doc
- llms.ts
- Voices.ts
- HourPicks.tsx
- points/actions.ts
- SheetSwipe.tsx
- instagram-avatar-genz.cjs
- counter-music.spec.ts
- sfx.ts
- payload.config.ts
- [locale]/layout.tsx
- install-git-hooks.sh
- inkCenter.ts
- import-music.ts
- cdn-mode.sh
- engine-setup.sh
- Morning daily job (archive board, expire sold-out, roll up stats)
- dependencies
- ref_vitest
- games.spec.ts
- cardCode.ts
- @payloadcms/db-postgres
- @payloadcms/db-postgres
- voice.spec.ts
- members.ts
- Never invent café facts (prices, address, hours)
- DoozTable.tsx
- ipad.cjs
- tokens/src/index.ts
- engine/server.ts
- persianText.ts
- shot.mjs
- serverErrors.ts
- RecordFlow.tsx
- engine-setup.mjs
- members.spec.ts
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
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Communities (188 total, 49 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.08
Nodes (48): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+40 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.07
Nodes (57): formatDuration(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton() (+49 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (45): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction() (+37 more)

### Community 5 - "members/server.ts"
Cohesion: 0.10
Nodes (31): dynamic, POST(), CardFields, isTaken(), renewCode(), withCardCode(), withNumber(), codeHashOf() (+23 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (60): getPayloadClient, saveWindowAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction(), first() (+52 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.08
Nodes (35): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), MediaLike, formatDate() (+27 more)

### Community 8 - "react"
Cohesion: 0.10
Nodes (29): CharacterFace(), CodeSheet(), Digits(), Hero(), pointsShare(), sentence(), useWake(), openPhoto() (+21 more)

### Community 9 - "Ceremony.tsx"
Cohesion: 0.35
Nodes (8): CardFront(), Ceremony(), story(), load(), saveStory(), storyBlob(), memberNoLabel(), RANKS

### Community 10 - "dependencies"
Cohesion: 0.05
Nodes (41): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+33 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.09
Nodes (35): Invite, claim(), Door(), go(), ERRORS, GamesApp(), GuestPass, Naming() (+27 more)

### Community 12 - "server-only"
Cohesion: 0.14
Nodes (25): issuePassesAction(), replacePassAction(), revokePassAction(), Ticket, at(), Batch, clock, dayKey (+17 more)

### Community 13 - "Posts.ts"
Cohesion: 0.14
Nodes (14): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+6 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.11
Nodes (31): acceptCallAction(), blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), setCallDutyAction() (+23 more)

### Community 15 - "tags.ts"
Cohesion: 0.14
Nodes (27): empty(), fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile(), readTags() (+19 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (19): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+11 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (35): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+27 more)

### Community 19 - "src/constants.ts"
Cohesion: 0.08
Nodes (48): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+40 more)

### Community 20 - "notes.ts"
Cohesion: 0.16
Nodes (17): Kind, NoteIcon(), TaskIcon(), TasksRoom(), remove(), send(), ForMeItem, getTasksBoard() (+9 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (21): generateMetadata(), HomePage(), revalidate, getRecords(), HarborHero(), HERO_ART, HomeFlow(), Slotted (+13 more)

### Community 22 - "Surveys.ts"
Cohesion: 0.15
Nodes (13): formatSlug(), slugField(), normalizeFa(), slugify(), MenuCategories, EMBLEMS, INKS, FOLLOW_INK (+5 more)

### Community 23 - "site.ts"
Cohesion: 0.13
Nodes (20): GET(), revalidate, GET(), revalidate, robots(), pending, pingIndexNow(), send() (+12 more)

### Community 24 - "games/package.json"
Cohesion: 0.08
Nodes (27): description, devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest, @colyseus/sdk (+19 more)

### Community 25 - "persian.ts"
Cohesion: 0.10
Nodes (35): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices (+27 more)

### Community 26 - "[slug]/page/[n]/page.tsx"
Cohesion: 0.12
Nodes (31): AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+23 more)

### Community 27 - "ranks.ts"
Cohesion: 0.15
Nodes (29): seatsNow(), stampRules(), addDays(), cleanRules(), dealSeats(), DEFAULT_MISSIONS, earnedTier(), fallsOn() (+21 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (25): CupDiagram(), ING, Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), flagOf() (+17 more)

### Community 29 - "MenuExperience.tsx"
Cohesion: 0.07
Nodes (51): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+43 more)

### Community 30 - "formatPrice"
Cohesion: 0.15
Nodes (27): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+19 more)

### Community 31 - "Hall.ts"
Cohesion: 0.15
Nodes (12): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+4 more)

### Community 32 - "ref_path"
Cohesion: 0.05
Nodes (28): Demo, DEMOS, dirname, hum(), ref(), run(), DRAWN, states (+20 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (12): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+4 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 36 - "reports/data.ts"
Cohesion: 0.19
Nodes (17): cafeJsonLd(), getNotebook(), NoteSurvey, toDraft(), PublicQuestion, aggregateSurvey(), answersOf(), csvCell() (+9 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.05
Nodes (57): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), cleanHandle() (+49 more)

### Community 38 - "counter/layout.tsx"
Cohesion: 0.13
Nodes (17): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+9 more)

### Community 39 - "Rail.tsx"
Cohesion: 0.15
Nodes (21): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+13 more)

### Community 40 - "menu/queries.ts"
Cohesion: 0.08
Nodes (30): NEW, SkinPicker(), ChoiceGroupVM, DIET_TAGS, DietTag, EMBLEM_ART, HOUR_RE, Ingredient (+22 more)

### Community 41 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (20): deviceOf(), dynamic, POST(), attribute(), ANALYTICS_EVENTS, MOODS, analyticsBatchSchema, analyticsEventSchema (+12 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.12
Nodes (28): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+20 more)

### Community 43 - "counter/actions.ts"
Cohesion: 0.09
Nodes (29): LoginResult, PasswordResult, Eye(), JsFlag(), ExitIcon(), Leave(), LogoutKey(), NameEditor() (+21 more)

### Community 44 - "KeyBoard.tsx"
Cohesion: 0.19
Nodes (20): dynamic, KeysPage(), metadata, Face(), KeyBoard(), label(), NewPersonSheet(), ordered() (+12 more)

### Community 45 - "keys.ts"
Cohesion: 0.11
Nodes (23): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+15 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (51): roomScrollBack(), roomScrollTo(), roomScrollY(), Dropdown(), HOURS, Option, QUARTERS, TimePick() (+43 more)

### Community 47 - "faNum"
Cohesion: 0.09
Nodes (33): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), faMoney() (+25 more)

### Community 48 - "getMenu"
Cohesion: 0.27
Nodes (9): config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy(), withSessionHeaders() (+1 more)

### Community 49 - "payload.ts"
Cohesion: 0.11
Nodes (32): metadata, revalidate, VoicesPage(), asMedia(), ORIGIN, relativeUrl(), getWritingDesk(), idOf() (+24 more)

### Community 50 - "next"
Cohesion: 0.08
Nodes (52): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+44 more)

### Community 51 - "ShopWindow.tsx"
Cohesion: 0.13
Nodes (19): Window, glide(), PageMap(), Part, sectionLabel(), Status, FIELDS, Picker() (+11 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "HomeInstall.tsx"
Cohesion: 0.18
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 55 - "card.ts"
Cohesion: 0.11
Nodes (35): formatNumber(), tehranDate(), getPointsBoard(), activityOf(), Drizzle, faceDay(), isLive(), ladderOf() (+27 more)

### Community 56 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (13): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+5 more)

### Community 57 - "counter/actions.ts"
Cohesion: 0.18
Nodes (25): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+17 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (16): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "SeasonFeature.tsx"
Cohesion: 0.23
Nodes (13): Card(), houseCardClass, seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile() (+5 more)

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (26): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+18 more)

### Community 62 - "state.ts"
Cohesion: 0.24
Nodes (12): bootEngine(), forcedOff(), withCeiling(), DEFAULT_MODES, Modes, cardsShut(), counterModeNow(), G (+4 more)

### Community 63 - "tehranDate"
Cohesion: 0.12
Nodes (24): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+16 more)

### Community 64 - "Tapes.tsx"
Cohesion: 0.10
Nodes (39): Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps(), toggleVoice() (+31 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "counter/page.tsx"
Cohesion: 0.11
Nodes (24): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+16 more)

### Community 67 - "home/data.ts"
Cohesion: 0.11
Nodes (35): addMonths(), daysBetween(), jalaliDayMonth(), jalaliMonthLength(), monthsRange(), toJalali(), getShelf(), idOf() (+27 more)

### Community 68 - "read.mjs"
Cohesion: 0.19
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 69 - "jalali.ts"
Cohesion: 0.34
Nodes (13): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+5 more)

### Community 70 - "calls.ts"
Cohesion: 0.10
Nodes (34): dynamic, GET(), dynamic, dynamic, POST(), dynamic, GET(), openSeal() (+26 more)

### Community 71 - "DieCard.tsx"
Cohesion: 0.26
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 72 - "tables/data.ts"
Cohesion: 0.18
Nodes (15): getTickets(), PassDoc, ticketOf(), TicketState, joinBase(), joinUrl(), qrSvg(), Drizzle (+7 more)

### Community 73 - "tasks/actions.ts"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 74 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "Composer.tsx"
Cohesion: 0.12
Nodes (25): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove(), save() (+17 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.07
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "json"
Cohesion: 0.15
Nodes (41): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), POST() (+33 more)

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

### Community 84 - "EngineRoom.tsx"
Cohesion: 0.11
Nodes (28): manifest(), lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT (+20 more)

### Community 85 - "SailNav.tsx"
Cohesion: 0.14
Nodes (14): CARD_EVENT, CardHint, readCardHint(), CardStamp(), HeaderShell(), NAV, NavKey, Move (+6 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "[locale]/menu/page.tsx"
Cohesion: 0.15
Nodes (23): asset(), Card, cardFor(), drawable(), GET(), Words(), generateMetadata(), MEAL_LABEL (+15 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SiteFooter.tsx"
Cohesion: 0.24
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 91 - "Hall.ts"
Cohesion: 0.16
Nodes (9): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallState, GAMES, isReadyGame() (+1 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "security.ts"
Cohesion: 0.10
Nodes (28): dynamic, dynamic, dynamic, POST(), dynamic, GET(), PURPOSES, downsample() (+20 more)

### Community 96 - "seo-round2.test.ts"
Cohesion: 0.23
Nodes (9): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+1 more)

### Community 97 - "keys.ts"
Cohesion: 0.14
Nodes (20): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, Door, doorsFor(), fa(), rank() (+12 more)

### Community 98 - "passes.ts"
Cohesion: 0.11
Nodes (22): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+14 more)

### Community 99 - "views.tsx"
Cohesion: 0.16
Nodes (17): JALALI_MONTHS, Desk, DeskCategory, BadgesView(), clamp(), Drag, FlavorView(), at() (+9 more)

### Community 100 - "tables/limits.ts"
Cohesion: 0.11
Nodes (21): ago(), CallAlerts(), sleep(), Voice, tableScansSince(), Table, cachedStates(), forgetTableCodes() (+13 more)

### Community 101 - "toFaDigits"
Cohesion: 0.30
Nodes (10): toFaDigits(), Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play() (+2 more)

### Community 102 - "ProfileHome.tsx"
Cohesion: 0.09
Nodes (35): Loading(), LedgerLine, TimelineItem, Moment, fa(), isTab(), Last, ProfileHome() (+27 more)

### Community 103 - "pwa.ts"
Cohesion: 0.28
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 104 - "call-voices.mjs"
Cohesion: 0.18
Nodes (10): envFile, [model = 'gemini-3.8-flash-tts', voice = 'Zephyr'], ones, out, root, tables(), takes, tens (+2 more)

### Community 107 - "persian.ts"
Cohesion: 0.25
Nodes (6): ARABIC_TO_PERSIAN, formatDayMonth(), jalaliLong, jalaliShort, numberFmt, weekday

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.15
Nodes (18): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+10 more)

### Community 110 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 111 - "ForYou.tsx"
Cohesion: 0.27
Nodes (8): Body(), ForYou(), mark(), markNoteAction(), clock, date, dayKey, whenFa()

### Community 112 - "Shelves.tsx"
Cohesion: 0.24
Nodes (8): DeskItem, DeskShelf, fresh(), newOption(), ShelvesView(), pick(), remove(), save()

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 116 - "sms.ts"
Cohesion: 0.32
Nodes (5): dev, localPreview(), smsDriver, load(), prod

### Community 117 - "@playwright/test"
Cohesion: 0.10
Nodes (11): pages, OWNED, adminApi(), BASE, isOn(), KEEPER, settled(), ROOMS (+3 more)

### Community 118 - "engine/page.tsx"
Cohesion: 0.16
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 119 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 121 - "llms.ts"
Cohesion: 0.15
Nodes (21): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, ItemPage(), TAG_LABEL, findItem(), itemPath() (+13 more)

### Community 122 - "Voices.ts"
Cohesion: 0.15
Nodes (13): audit, dropPhoto(), idOf(), syncPhoto(), Voices, PUBLIC_STATUSES, VOICE_STATUS, fakeReq() (+5 more)

### Community 123 - "HourPicks.tsx"
Cohesion: 0.24
Nodes (6): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote(), react-dom

### Community 124 - "points/actions.ts"
Cohesion: 0.10
Nodes (40): cardOf(), findCardAction(), FoundCard, MemberDoc, renewCardAction(), RULE_LIMITS, saveRulesAction(), slotClash() (+32 more)

### Community 125 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 126 - "instagram-avatar-genz.cjs"
Cohesion: 0.20
Nodes (7): { chromium }, designs, fluke(), flukeMark(), fs, subs, T

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "payload.config.ts"
Cohesion: 0.06
Nodes (51): guardFields(), AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog (+43 more)

### Community 130 - "[locale]/layout.tsx"
Cohesion: 0.11
Nodes (23): generateMetadata(), SiteLayout(), viewport, defaultLocale, isLocale(), Locale, localeMeta, locales (+15 more)

### Community 132 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 133 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 137 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 138 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 139 - "ref_vitest"
Cohesion: 0.22
Nodes (9): token(), until(), wait(), gamesSecret(), sign(), signGuestToken(), verifyGuestToken(), guestNameSchema (+1 more)

### Community 144 - "cardCode.ts"
Cohesion: 0.42
Nodes (8): up(), cardCodeKey(), issueCardCode(), newCardCode(), openCardCode(), sealCardCode(), sealKey(), secret()

### Community 149 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 151 - "members.ts"
Cohesion: 0.08
Nodes (32): dynamic, MISSES, dynamic, MePage(), metadata, TAB_IDS, announceCard(), ErrorLine() (+24 more)

### Community 153 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 155 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 158 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 159 - "engine/server.ts"
Cohesion: 0.17
Nodes (23): currentSessionId(), storedModes(), cleanModes(), device(), engineConfigured(), ensureEngine(), guestMode(), loadEngine() (+15 more)

### Community 160 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 173 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (21): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+13 more)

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1190 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **49 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Stats.tsx`, `Gramophone.tsx`, `[locale]/layout.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `react`, `Ceremony.tsx`, `server-only`, `TableRoom.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `[locale]/page.tsx`, `site.ts`, `members.ts`, `[slug]/page/[n]/page.tsx`, `ItemSheet.tsx`, `MenuExperience.tsx`, `formatPrice`, `engine/server.ts`, `PhoneCorner.tsx`, `serverErrors.ts`, `counter/layout.tsx`, `Rail.tsx`, `instagramFeed.ts`, `counter/actions.ts`, `KeyBoard.tsx`, `RecordFlow.tsx`, `MenuDesk.tsx`, `getMenu`, `payload.ts`, `ShopWindow.tsx`, `SurveyDesk.tsx`, `counter/actions.ts`, `SeasonFeature.tsx`, `web/package.json`, `tehranDate`, `Tapes.tsx`, `counter/page.tsx`, `calls.ts`, `DieCard.tsx`, `tables/data.ts`, `next.config.ts`, `surveys/queries.ts`, `EngineRoom.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `[locale]/menu/page.tsx`, `SiteFooter.tsx`, `SectionGate.tsx`, `security.ts`, `keys.ts`, `passes.ts`, `views.tsx`, `toFaDigits`, `ProfileHome.tsx`, `engine/page.tsx`, `llms.ts`, `HourPicks.tsx`, `points/actions.ts`?**
  _High betweenness centrality (0.210) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Stats.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08295625942684766 - nodes in this community are weakly interconnected._
- **Why does `react` connect `counter/actions.ts` to `Stats.tsx`, `Gramophone.tsx`, `[locale]/layout.tsx`, `Booth.tsx`, `MusicRoom.tsx`, `journal/[slug]/page.tsx`, `react`, `Ceremony.tsx`, `HallView.tsx`, `server-only`, `TableRoom.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `notes.ts`, `[locale]/page.tsx`, `members.ts`, `persian.ts`, `DoozTable.tsx`, `ItemSheet.tsx`, `MenuExperience.tsx`, `formatPrice`, `PhoneCorner.tsx`, `instagramFeed.ts`, `counter/layout.tsx`, `Rail.tsx`, `trayStore.ts`, `KeyBoard.tsx`, `RecordFlow.tsx`, `MenuDesk.tsx`, `faNum`, `payload.ts`, `next`, `ShopWindow.tsx`, `HomeInstall.tsx`, `SurveyDesk.tsx`, `SeasonFeature.tsx`, `web/package.json`, `Tapes.tsx`, `DieCard.tsx`, `Composer.tsx`, `Insights.tsx`, `EngineRoom.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `views.tsx`, `tables/limits.ts`, `ProfileHome.tsx`, `SurveyResults.tsx`, `ForYou.tsx`, `Shelves.tsx`, `SignboardRoom.tsx`, `engine/page.tsx`, `llms.ts`, `HourPicks.tsx`, `points/actions.ts`, `SheetSwipe.tsx`?**
  _High betweenness centrality (0.179) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `@payloadcms/db-postgres` connect `@payloadcms/db-postgres` to `Stats.tsx`, `payload.config.ts`, `20261001_224607_v3_staff_keys.ts`, `20261004_164725_v8_staff_photos.ts`, `cardCode.ts`, `20260930_015645_v2_music.ts`, `@payloadcms/db-postgres`, `20260930_022547_v2_menu_taste.ts`, `20261006_192307_v12_voice_moods.ts`, `20261108_142917_v30a_points_key.ts`, `20261109_172630_v36_card_missions.ts`, `ref_path`, `20261003_204607_v5_seasonal_items.ts`, `20261101_002201_v27a_tables_key.ts`, `20261102_233138_v28a_drink_ingredients.ts`, `20261006_233000_v13_game_passes.ts`, `menu/queries.ts`, `20261007_004153_v14_menu_choices.ts`, `20261013_041522_v17_tasks_key.ts`, `20261005_022113_v10_about_faq.ts`, `20261013_041521_v16_staff_notes.ts`, `20261016_150125_v20_voice_listens.ts`, `20261017_080213_v21_home_instagram.ts`, `payload.ts`, `20260929_223055_initial.ts`, `20261017_221037_v22_instagram_abicafebar.ts`, `20261031_015029_v26a_cup_ingredients.ts`, `20261006_065057_v11_web_vitals.ts`, `20261101_002200_v27_cafe_tables.ts`, `20261108_164101_v32_seen_tier.ts`, `20261031_015100_v26_cup_layers.ts`, `card.ts`, `web/package.json`, `20261007_015741_v15_members.ts`, `20261020_225353_v23_card_skins.ts`, `20261028_010023_v24_voice_photo_shown.ts`, `20261029_115200_v25a_menu_emblems_tags.ts`, `20261108_170451_v33_table_calls.ts`, `20261108_173557_v34_urgent_call.ts`, `tables/data.ts`, `Insights.tsx`, `seed.ts`, `20261002_131854_v4_counter_rooms.ts`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._