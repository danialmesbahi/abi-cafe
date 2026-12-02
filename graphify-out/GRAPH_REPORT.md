# Graph Report - Abi Cafe - Counter Tasks  (2026-12-02)

## Corpus Check
- 560 files · ~338,191 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 92 file(s) not represented in the graph (top: .css 79, (none) 9, .example 2)

## Summary
- 3579 nodes · 10196 edges · 182 communities (139 shown, 43 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 118 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `424ed978`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Stats.tsx
- Gramophone.tsx
- Booth.tsx
- preview-main.mjs
- MusicRoom.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- MyCard.tsx
- security.ts
- dependencies
- games.ts
- kit.tsx
- menu/actions.ts
- TableRoom.tsx
- payload.config.ts
- compilerOptions
- PageLoading
- WritingDesk.tsx
- RecordFlow.tsx
- notes.ts
- [locale]/page.tsx
- Posts.ts
- server-only
- games/package.json
- PricesRoom.tsx
- [locale]/menu/page.tsx
- TasksRoom.tsx
- ItemSheet.tsx
- MenuExperience.tsx
- ItemRow.tsx
- Dooz.ts
- ref_path
- CLAUDE.md (project instructions for Claude)
- scripts
- VoiceRecorder.tsx
- tags.ts
- instagramFeed.ts
- counter/layout.tsx
- counter/page.tsx
- Voices.ts
- contracts/src/index.ts
- trayStore.ts
- react
- SeasonFeature.tsx
- views.tsx
- MenuDesk.tsx
- TodayBoard.tsx
- proxy.ts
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
- StaffTaskShifts.tsx
- web/package.json
- engine/sections.ts
- revalidate.ts
- Browse.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Tapes.tsx
- season.ts
- reports/data.ts
- ForYou.tsx
- player.ts
- site.ts
- SurveyRunner.tsx
- کار تیمی (Team workflow guide)
- qr.ts
- update.sh
- faNum
- طرح پروفایل مهمان‌ها («کارت آبی»)
- Insights.tsx
- TasksRoom
- devDependencies
- next.config.ts
- surveys/queries.ts
- اتاق‌ها (staff rooms, one per door)
- surveys/data.ts
- track
- (payload)/layout.tsx
- engine/server.ts
- setup-password.sh
- tokens/package.json
- SiteFooter.tsx
- Hall.ts
- backup.sh
- SectionGate
- ping/route.ts
- games/actions.ts
- route.tsx
- say
- passes.ts
- EngineRoom.tsx
- Users.ts
- Shelves.tsx
- StaffNotes.ts
- find.ts
- src/constants.ts
- HourPicks.tsx
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- Booth
- members/collections.ts
- journal/blocks.ts
- SignboardRoom.tsx
- MonthlyRanking.tsx
- install.sh
- WaysTable.tsx
- @playwright/test
- engine/page.tsx
- Architecture doc
- SurveyResults.tsx
- run.sh
- music-tags.test.ts
- tables/data.ts
- Dooz
- ipad.cjs
- Picture.tsx
- [locale]/layout.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- dependencies
- devDependencies
- install-git-hooks.sh
- inkCenter.ts
- import-music.ts
- cdn-mode.sh
- engine-setup.sh
- SeasonLayer.tsx
- toFaDigits
- CafeTables.ts
- payload
- when.ts
- jalali.ts
- demo-meals.ts
- 20261102_233200_v28_new_drinks.ts
- shot.mjs
- scripts
- migrations/index.ts
- Morning daily job (archive board, expire sold-out, roll up stats)
- persianText.ts
- ErrorWatch.tsx
- @payloadcms/db-postgres
- serverErrors.ts
- scripts
- demo-voices.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 179 edges
2. `next` - 136 edges
3. `toFaDigits()` - 127 edges
4. `react` - 110 edges
5. `faNum()` - 82 edges
6. `actor()` - 72 edges
7. `say()` - 65 edges
8. `payload` - 50 edges
9. `@payloadcms/db-postgres` - 46 edges
10. `MenuDesk()` - 43 edges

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

## Communities (182 total, 43 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.12
Nodes (30): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+22 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.10
Nodes (37): formatDuration(), eraseVoiceAction(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details (+29 more)

### Community 3 - "preview-main.mjs"
Cohesion: 0.05
Nodes (51): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+43 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.10
Nodes (29): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+21 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (38): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+30 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.12
Nodes (39): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, getStoryBody() (+31 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.08
Nodes (39): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+31 more)

### Community 8 - "MyCard.tsx"
Cohesion: 0.08
Nodes (32): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+24 more)

### Community 9 - "security.ts"
Cohesion: 0.10
Nodes (51): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), dynamic (+43 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (41): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+33 more)

### Community 12 - "kit.tsx"
Cohesion: 0.14
Nodes (20): at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip(), QrGlyph(), Showcase() (+12 more)

### Community 13 - "menu/actions.ts"
Cohesion: 0.07
Nodes (36): roomScrollBack(), roomScrollTo(), roomScrollY(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), first() (+28 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.14
Nodes (26): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), CopyGlyph(), dayOf() (+18 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.09
Nodes (21): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+13 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.11
Nodes (19): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+11 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.18
Nodes (18): newKey(), Desk, blank(), BlockView(), dayOf(), domToRuns(), Editable(), Editor() (+10 more)

### Community 19 - "RecordFlow.tsx"
Cohesion: 0.11
Nodes (19): metadata, RecordPage(), uploadWithProgress(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+11 more)

### Community 20 - "notes.ts"
Cohesion: 0.15
Nodes (22): dynamic, MePage(), metadata, ExitIcon(), Leave(), LogoutKey(), MeTaskScore(), NameEditor() (+14 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.10
Nodes (26): generateMetadata(), HomePage(), revalidate, relativeUrl(), thumb(), getPriceBook(), isSoldOut(), toChoicesVM() (+18 more)

### Community 22 - "Posts.ts"
Cohesion: 0.11
Nodes (20): formatSlug(), slugField(), normalizeFa(), readingMinutes(), searchKey(), slugify(), articleBlocks, EmbedBlock (+12 more)

### Community 23 - "server-only"
Cohesion: 0.33
Nodes (10): getWritingDesk(), idOf(), Sheet, DeskImage, getDesk(), toDeskImage(), CrateRecord, getCrate() (+2 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (37): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing() (+29 more)

### Community 26 - "[locale]/menu/page.tsx"
Cohesion: 0.09
Nodes (42): AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+34 more)

### Community 27 - "TasksRoom.tsx"
Cohesion: 0.15
Nodes (28): ALL_SHIFTS, AudienceSelection, BoardFilters, BoardStatusFilter, boardStatusOf(), BoardTypeFilter, buildMonthlyRanking(), DEFAULT_TASK_POINTS (+20 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (35): Steam(), useDragRail(), DISC_ART, ITEM_ART, ItemPage(), TAG_LABEL, ArrowIcon(), CheckIcon() (+27 more)

### Community 29 - "MenuExperience.tsx"
Cohesion: 0.06
Nodes (52): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, Answer (+44 more)

### Community 30 - "ItemRow.tsx"
Cohesion: 0.17
Nodes (26): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+18 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "ref_path"
Cohesion: 0.08
Nodes (14): DRAWN, vite-tsconfig-paths, brand, fs, out, path, sharp, waves (+6 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.18
Nodes (9): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+1 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "VoiceRecorder.tsx"
Cohesion: 0.20
Nodes (17): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, RotaryDial(), MAX_MS (+9 more)

### Community 36 - "tags.ts"
Cohesion: 0.17
Nodes (21): fromFile(), empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4() (+13 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.08
Nodes (37): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), cleanHandle() (+29 more)

### Community 38 - "counter/layout.tsx"
Cohesion: 0.13
Nodes (20): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+12 more)

### Community 39 - "counter/page.tsx"
Cohesion: 0.14
Nodes (26): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+18 more)

### Community 40 - "Voices.ts"
Cohesion: 0.12
Nodes (16): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+8 more)

### Community 41 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (19): deviceOf(), dynamic, POST(), attribute(), ANALYTICS_EVENTS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema (+11 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.20
Nodes (19): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+11 more)

### Community 43 - "react"
Cohesion: 0.11
Nodes (20): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, Eye(), JsFlag() (+12 more)

### Community 44 - "SeasonFeature.tsx"
Cohesion: 0.23
Nodes (13): Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two() (+5 more)

### Community 45 - "views.tsx"
Cohesion: 0.21
Nodes (14): BadgesView(), clamp(), Drag, FlavorView(), at(), Hours(), ink(), INK_HEX (+6 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (44): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, Desk, DeskCategory, Dropdown() (+36 more)

### Community 47 - "TodayBoard.tsx"
Cohesion: 0.13
Nodes (21): faMoney(), Sheet(), Board, BoardItem, AnnounceSheet(), Entry, Group, IDEAS (+13 more)

### Community 48 - "proxy.ts"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 49 - "keys.ts"
Cohesion: 0.09
Nodes (35): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, PersonVM (+27 more)

### Community 50 - "next"
Cohesion: 0.10
Nodes (41): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+33 more)

### Community 51 - "ShopWindow.tsx"
Cohesion: 0.15
Nodes (22): daysBetween(), getShelf(), idOf(), Pick, Shelf, Window, glide(), PageMap() (+14 more)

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
Cohesion: 0.07
Nodes (39): SkinPicker(), ChoiceGroupVM, Menu, DIET_TAGS, DietTag, Emblem, EMBLEM_ART, EMBLEMS (+31 more)

### Community 56 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (28): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+20 more)

### Community 57 - "counter/actions.ts"
Cohesion: 0.12
Nodes (39): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+31 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "StaffTaskShifts.tsx"
Cohesion: 0.13
Nodes (18): dynamic, GLYPH, INK_HEX, INK_LIGHT, TAG_FACE, formatStaffShiftsSummary(), normalizeStaffShifts(), PersonFace() (+10 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (22): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+14 more)

### Community 62 - "engine/sections.ts"
Cohesion: 0.13
Nodes (21): manifest(), lockAction(), SwitchResult, COUNTER_MODES, CounterMode, GUEST_MODES, GuestMode, MODE_LABEL (+13 more)

### Community 63 - "revalidate.ts"
Cohesion: 0.12
Nodes (25): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+17 more)

### Community 64 - "Browse.tsx"
Cohesion: 0.14
Nodes (22): Browse(), Finding, START, playCounts(), PublicVoice, seen, seeVoice(), anyHeard() (+14 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Tapes.tsx"
Cohesion: 0.18
Nodes (18): formatDayMonth(), RowFace(), PhotoView(), seekVoice, setVoiceSteps(), toggleVoice(), Stage(), DECK_LIGHT (+10 more)

### Community 67 - "season.ts"
Cohesion: 0.15
Nodes (29): addMonths(), jalaliDayMonth(), jalaliMonthLength(), monthsRange(), toJalali(), SeasonSheet, fa(), LENGTHS (+21 more)

### Community 68 - "reports/data.ts"
Cohesion: 0.12
Nodes (22): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+14 more)

### Community 69 - "ForYou.tsx"
Cohesion: 0.24
Nodes (17): Body(), ForYou(), lockItem(), mark(), unlockItem(), LockMark(), TrophyMark(), isActionableForMe() (+9 more)

### Community 70 - "player.ts"
Cohesion: 0.18
Nodes (19): AudioKind, el(), idle(), initial, listeners, nextTrack(), Playable, prevTrack() (+11 more)

### Community 71 - "site.ts"
Cohesion: 0.09
Nodes (35): GET(), revalidate, GET(), revalidate, robots(), MenuPage(), generateMetadata(), generateStaticParams() (+27 more)

### Community 72 - "SurveyRunner.tsx"
Cohesion: 0.21
Nodes (15): getSource(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer() (+7 more)

### Community 73 - "کار تیمی (Team workflow guide)"
Cohesion: 0.17
Nodes (11): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod), کار تیمی (Team workflow guide) (+3 more)

### Community 74 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "faNum"
Cohesion: 0.09
Nodes (37): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+29 more)

### Community 77 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.07
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "TasksRoom"
Cohesion: 0.12
Nodes (12): clampPoints(), noteKindLabel(), RaceIcon(), SearchIcon(), ShiftIcon(), TaskIcon(), TasksRoom(), audienceSummaryLabel() (+4 more)

### Community 80 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "surveys/queries.ts"
Cohesion: 0.22
Nodes (11): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+3 more)

### Community 83 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.14
Nodes (13): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room) (+5 more)

### Community 84 - "surveys/data.ts"
Cohesion: 0.17
Nodes (19): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+11 more)

### Community 85 - "track"
Cohesion: 0.19
Nodes (12): defaultLocale, useSitePath(), AnalyticsTracker(), setSource(), track(), HeaderShell(), Move, MOVES (+4 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "engine/server.ts"
Cohesion: 0.20
Nodes (18): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, device(), ensureEngine() (+10 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SiteFooter.tsx"
Cohesion: 0.20
Nodes (15): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+7 more)

### Community 91 - "Hall.ts"
Cohesion: 0.10
Nodes (18): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, token() (+10 more)

### Community 93 - "SectionGate"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "games/actions.ts"
Cohesion: 0.23
Nodes (15): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+7 more)

### Community 96 - "route.tsx"
Cohesion: 0.17
Nodes (15): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+7 more)

### Community 97 - "say"
Cohesion: 0.26
Nodes (13): down(), up(), say(), createNoteAction(), fresh(), markNoteAction(), NoteInput, seenNotesAction() (+5 more)

### Community 98 - "passes.ts"
Cohesion: 0.12
Nodes (23): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+15 more)

### Community 100 - "EngineRoom.tsx"
Cohesion: 0.21
Nodes (14): setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf(), Lever() (+6 more)

### Community 101 - "Users.ts"
Cohesion: 0.16
Nodes (13): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+5 more)

### Community 102 - "Shelves.tsx"
Cohesion: 0.24
Nodes (10): deleteShelfAction(), saveShelfAction(), DeskItem, DeskShelf, fresh(), newOption(), ShelvesView(), pick() (+2 more)

### Community 103 - "StaffNotes.ts"
Cohesion: 0.24
Nodes (10): notePointsOf(), parsePointsInput(), NOTE_DETAIL_MAX, NOTE_TEXT_MAX, TASK_POINTS_MAX, TASK_SHIFTS, validTaskPoints(), isMarkWrite() (+2 more)

### Community 104 - "find.ts"
Cohesion: 0.12
Nodes (22): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), VoiceStatus, Findable (+14 more)

### Community 105 - "src/constants.ts"
Cohesion: 0.21
Nodes (10): flush(), flushTrack(), optedOut(), queue, sessionId(), AnalyticsEventInput, AnalyticsEventName, Mood (+2 more)

### Community 107 - "HourPicks.tsx"
Cohesion: 0.21
Nodes (7): HourGlyph(), HourPicks(), Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote()

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.14
Nodes (19): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+11 more)

### Community 110 - "Booth"
Cohesion: 0.12
Nodes (20): dynamic, metadata, VoicesRoom(), decideVoiceAction(), STATUSES, voiceDetailsAction(), voicePhotoShownAction(), voiceWordsAction() (+12 more)

### Community 111 - "members/collections.ts"
Cohesion: 0.18
Nodes (9): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, VoicePhotos (+1 more)

### Community 112 - "journal/blocks.ts"
Cohesion: 0.24
Nodes (11): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), Run (+3 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.09
Nodes (41): dynamic, metadata, SettingsRoom(), saveSignboardAction(), getSignboard(), Signboard, faShort(), openState (+33 more)

### Community 114 - "MonthlyRanking.tsx"
Cohesion: 0.29
Nodes (8): ChevronIcon(), MonthlyRanking(), TrophyIcon(), normalizeShifts(), RankedPerson, resolveAudience(), SHIFT_LABELS, isTaskShift()

### Community 116 - "WaysTable.tsx"
Cohesion: 0.14
Nodes (21): FirstAsk(), HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS (+13 more)

### Community 117 - "@playwright/test"
Cohesion: 0.07
Nodes (14): pages, stamp, OWNED, codes, tag, adminApi(), BASE, isOn() (+6 more)

### Community 118 - "engine/page.tsx"
Cohesion: 0.11
Nodes (25): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+17 more)

### Community 119 - "Architecture doc"
Cohesion: 0.16
Nodes (10): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, i18n / RTL (Persian default locale, clean URLs, logical properties), S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants) (+2 more)

### Community 120 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 121 - "run.sh"
Cohesion: 0.20
Nodes (8): ABI_TASK_QA_DIR, ABI_TASK_QA_PASSWORD, DATABASE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_SECRET, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 122 - "music-tags.test.ts"
Cohesion: 0.42
Nodes (8): ascii(), be32(), cat(), enc, frame(), id3(), jpeg, safe()

### Community 123 - "tables/data.ts"
Cohesion: 0.18
Nodes (13): tableScansSince(), Drizzle, getTables(), qrSvg(), Row, Table, TablesBoard, tableUrl() (+5 more)

### Community 125 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 126 - "Picture.tsx"
Cohesion: 0.48
Nodes (5): sendCover(), PicturePicker(), send(), shrink(), uploadPictureAction()

### Community 127 - "[locale]/layout.tsx"
Cohesion: 0.09
Nodes (30): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), swUrl(), ErrorWatch() (+22 more)

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 130 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 132 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 133 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 138 - "toFaDigits"
Cohesion: 0.15
Nodes (18): JALALI_MONTHS, toFaDigits(), tehranDate(), faInt(), formatCurrentMonthLabel(), safeInt(), StaffTaskScoreData, currentJalaliMonthLabel() (+10 more)

### Community 139 - "CafeTables.ts"
Cohesion: 0.32
Nodes (6): forgetTableCodes(), CafeTables, CODE_RE, STATE_LABEL, TABLE_NAME_MAX, TABLE_STATES

### Community 140 - "payload"
Cohesion: 0.11
Nodes (25): guardFields(), allow(), allowField(), holdsWorking(), isStaff(), nobody(), publishedOrStaff(), staffField() (+17 more)

### Community 142 - "when.ts"
Cohesion: 0.40
Nodes (4): clock, date, dayKey, whenFa()

### Community 143 - "jalali.ts"
Cohesion: 0.38
Nodes (12): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+4 more)

### Community 148 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 150 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 152 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 154 - "ErrorWatch.tsx"
Cohesion: 0.60
Nodes (3): metadata, NotFound(), TrackNotFound()

### Community 166 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 173 - "demo-voices.ts"
Cohesion: 0.18
Nodes (10): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+2 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **41 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+36 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1111 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **43 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Stats.tsx`, `Gramophone.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `MyCard.tsx`, `security.ts`, `toFaDigits`, `kit.tsx`, `menu/actions.ts`, `TableRoom.tsx`, `WritingDesk.tsx`, `RecordFlow.tsx`, `notes.ts`, `[locale]/page.tsx`, `[locale]/menu/page.tsx`, `ErrorWatch.tsx`, `TasksRoom.tsx`, `MenuExperience.tsx`, `ItemRow.tsx`, `ItemSheet.tsx`, `VoiceRecorder.tsx`, `serverErrors.ts`, `counter/layout.tsx`, `counter/page.tsx`, `react`, `SeasonFeature.tsx`, `views.tsx`, `MenuDesk.tsx`, `proxy.ts`, `keys.ts`, `ShopWindow.tsx`, `PhoneCorner.tsx`, `counter/actions.ts`, `StaffTaskShifts.tsx`, `web/package.json`, `engine/sections.ts`, `revalidate.ts`, `Tapes.tsx`, `ForYou.tsx`, `site.ts`, `SurveyRunner.tsx`, `faNum`, `next.config.ts`, `surveys/queries.ts`, `track`, `(payload)/layout.tsx`, `engine/server.ts`, `SiteFooter.tsx`, `SectionGate`, `games/actions.ts`, `route.tsx`, `say`, `passes.ts`, `EngineRoom.tsx`, `HourPicks.tsx`, `Booth`, `SignboardRoom.tsx`, `WaysTable.tsx`, `engine/page.tsx`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.219) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _41 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1226890756302521 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Stats.tsx`, `Gramophone.tsx`, `Booth.tsx`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `MyCard.tsx`, `SeasonLayer.tsx`, `games.ts`, `kit.tsx`, `TableRoom.tsx`, `PageLoading`, `WritingDesk.tsx`, `RecordFlow.tsx`, `notes.ts`, `[locale]/page.tsx`, `PricesRoom.tsx`, `ErrorWatch.tsx`, `TasksRoom.tsx`, `ItemSheet.tsx`, `MenuExperience.tsx`, `ItemRow.tsx`, `VoiceRecorder.tsx`, `counter/layout.tsx`, `counter/page.tsx`, `trayStore.ts`, `SeasonFeature.tsx`, `views.tsx`, `MenuDesk.tsx`, `TodayBoard.tsx`, `next`, `ShopWindow.tsx`, `HomeInstall.tsx`, `menu/queries.ts`, `PhoneCorner.tsx`, `counter/actions.ts`, `StaffTaskShifts.tsx`, `web/package.json`, `Browse.tsx`, `Tapes.tsx`, `ForYou.tsx`, `player.ts`, `SurveyRunner.tsx`, `faNum`, `Insights.tsx`, `track`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `EngineRoom.tsx`, `Shelves.tsx`, `HourPicks.tsx`, `SignboardRoom.tsx`, `MonthlyRanking.tsx`, `WaysTable.tsx`, `engine/page.tsx`, `SurveyResults.tsx`, `Picture.tsx`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.166) - this node is a cross-community bridge._
- **Should `Booth.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10460992907801418 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `Booth.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `security.ts`, `menu/actions.ts`, `TableRoom.tsx`, `notes.ts`, `[locale]/page.tsx`, `server-only`, `PricesRoom.tsx`, `[locale]/menu/page.tsx`, `counter/layout.tsx`, `contracts/src/index.ts`, `keys.ts`, `next`, `ShopWindow.tsx`, `menu/queries.ts`, `counter/actions.ts`, `Browse.tsx`, `reports/data.ts`, `site.ts`, `surveys/queries.ts`, `surveys/data.ts`, `engine/server.ts`, `games/actions.ts`, `say`, `passes.ts`, `Shelves.tsx`, `Booth`, `SignboardRoom.tsx`, `engine/page.tsx`, `tables/data.ts`, `Picture.tsx`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._