# Graph Report - Abi Cafe  (2026-11-08)

## Corpus Check
- 591 files · ~357,244 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 96 file(s) not represented in the graph (top: .css 83, (none) 8, .example 2)

## Summary
- 3814 nodes · 11069 edges · 189 communities (143 shown, 46 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 118 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `89aafe53`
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
- VoiceRecorder.tsx
- counter/page.tsx
- [locale]/page.tsx
- revalidate.ts
- MenuExperience.tsx
- games/package.json
- persian.ts
- [slug]/page/[n]/page.tsx
- gameToken.ts
- ItemSheet.tsx
- points/actions.ts
- formatPrice
- Hall.ts
- ref_path
- CLAUDE.md (project instructions for Claude)
- scripts
- PhoneCorner.tsx
- Stats.tsx
- instagramFeed.ts
- [locale]/layout.tsx
- apiGate
- Tapes.tsx
- contracts/src/index.ts
- trayStore.ts
- react
- apiGate
- security.ts
- MenuDesk.tsx
- faNum
- state.ts
- holds
- next
- SurveyRunner.tsx
- contracts/package.json
- compilerOptions
- EngineRoom.tsx
- apiGate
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
- Shell.tsx
- ShopWindow.tsx
- Voices.ts
- MenuDesk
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
- surveys/queries.ts
- اتاق‌ها (staff rooms, one per door)
- boot.ts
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
- phone.cjs
- [locale]/games/page.tsx
- json
- ref_vitest
- SheetSwipe.tsx
- read.mjs
- TableBell.tsx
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
- claim/route.ts
- Architecture doc
- tags.ts
- Users.ts
- HourPicks.tsx
- card.ts
- CardStamp.tsx
- instagram-avatar-genz.cjs
- HomeInstall.tsx
- sfx.ts
- access.ts
- config.ts
- install-git-hooks.sh
- inkCenter.ts
- Booth
- cdn-mode.sh
- engine-setup.sh
- Morning daily job (archive board, expire sold-out, roll up stats)
- DoozTable.tsx
- scripts
- Never invent café facts (prices, address, hours)
- call-voices.mjs
- @payloadcms/db-postgres
- demo-voices.ts
- toFaDigits
- SurveyResults.tsx
- instagram-avatar.cjs
- src/constants.ts
- LiveRefresh.tsx
- boot.ts
- demo-meals.ts
- persianText.ts
- shot.mjs
- serverErrors.ts
- StaffNotes.ts
- import-music.ts
- RecordFlow.tsx
- dependencies
- scripts
- migrations/index.ts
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
9. `@payloadcms/db-postgres` - 47 edges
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

## Communities (189 total, 46 thin omitted)

### Community 0 - "site.ts"
Cohesion: 0.09
Nodes (25): GET(), revalidate, GET(), revalidate, AboutPage(), cafeJsonLd(), CITY_NAMES, DAY_MAP (+17 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.11
Nodes (36): formatDuration(), PenIcon(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details (+28 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (45): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction() (+37 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (38): CardFields, newCodeSecret(), withNumber(), codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf() (+30 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.09
Nodes (66): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, getStoryBody() (+58 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (28): ArticlePage(), authorLd(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN (+20 more)

### Community 8 - "react"
Cohesion: 0.08
Nodes (31): claim(), Door(), go(), ERRORS, Naming(), openPhoto(), PhotoCrop(), Source (+23 more)

### Community 9 - "TabPoints.tsx"
Cohesion: 0.09
Nodes (48): Loading(), clock, dayOf(), fa(), onDay(), relDay(), weeksOf(), Digits() (+40 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+17 more)

### Community 11 - "games.ts"
Cohesion: 0.14
Nodes (21): GuestPass, GameGlyph(), clock, CLOSED, Countdown(), dayKey, HallView(), LineDot() (+13 more)

### Community 12 - "server-only"
Cohesion: 0.11
Nodes (33): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+25 more)

### Community 13 - "Posts.ts"
Cohesion: 0.18
Nodes (11): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+3 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.13
Nodes (22): Toast, useToast(), CallDutySheet(), CopyGlyph(), dayOf(), Dossier(), block(), rename() (+14 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.13
Nodes (29): forgetRate(), ActionResult, audit(), badgesAction(), changePasswordAction(), createPersonAction(), keeper(), loginAction() (+21 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (19): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+11 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (29): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+21 more)

### Community 19 - "VoiceRecorder.tsx"
Cohesion: 0.19
Nodes (17): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, RotaryDial(), MAX_MS (+9 more)

### Community 20 - "counter/page.tsx"
Cohesion: 0.12
Nodes (26): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+18 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.10
Nodes (26): generateMetadata(), HomePage(), revalidate, relativeUrl(), getPriceBook(), EMBLEM_ART, ON_GRAMOPHONE, getRecords() (+18 more)

### Community 22 - "revalidate.ts"
Cohesion: 0.12
Nodes (19): href(), formatSlug(), slugField(), JOURNAL_LISTS, revalidateSite(), warmPage(), Authors, group (+11 more)

### Community 23 - "MenuExperience.tsx"
Cohesion: 0.07
Nodes (52): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+44 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "persian.ts"
Cohesion: 0.08
Nodes (41): toLatinDigits(), roomScrollBack(), roomScrollTo(), roomScrollY(), pickMeal(), PriceBook, PriceLine, PriceLog (+33 more)

### Community 26 - "[slug]/page/[n]/page.tsx"
Cohesion: 0.12
Nodes (32): generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf() (+24 more)

### Community 27 - "gameToken.ts"
Cohesion: 0.24
Nodes (8): token(), until(), wait(), sign(), signGuestToken(), verifyGuestToken(), guestNameSchema, passClaimSchema

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (27): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), flagOf(), ING, ItemSheet() (+19 more)

### Community 29 - "points/actions.ts"
Cohesion: 0.14
Nodes (27): cardOf(), findCardAction(), FoundCard, MemberDoc, RULE_LIMITS, saveRulesAction(), slotClash(), stampAction() (+19 more)

### Community 30 - "formatPrice"
Cohesion: 0.18
Nodes (25): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+17 more)

### Community 31 - "Hall.ts"
Cohesion: 0.17
Nodes (10): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+2 more)

### Community 32 - "ref_path"
Cohesion: 0.07
Nodes (17): DRAWN, vite-tsconfig-paths, brand, fs, out, path, sharp, waves (+9 more)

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
Cohesion: 0.08
Nodes (48): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+40 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "[locale]/layout.tsx"
Cohesion: 0.09
Nodes (24): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin, generateMetadata(), SiteLayout() (+16 more)

### Community 39 - "apiGate"
Cohesion: 0.14
Nodes (20): dynamic, GET(), dynamic, GET(), dynamic, POST(), dynamic, GET() (+12 more)

### Community 40 - "Tapes.tsx"
Cohesion: 0.09
Nodes (44): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+36 more)

### Community 41 - "contracts/src/index.ts"
Cohesion: 0.13
Nodes (15): deviceOf(), dynamic, POST(), attribute(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput (+7 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.25
Nodes (16): Tray(), addToTray(), clearTray(), empty, lines, listeners, load(), save() (+8 more)

### Community 43 - "react"
Cohesion: 0.14
Nodes (18): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, Eye(), JsFlag() (+10 more)

### Community 44 - "apiGate"
Cohesion: 0.15
Nodes (20): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+12 more)

### Community 45 - "security.ts"
Cohesion: 0.13
Nodes (27): dynamic, POST(), dynamic, POST(), POST(), dynamic, POST(), downsample() (+19 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (33): Desk, DeskCategory, Filters, GAPS, Has(), HasIcon, hourFa(), ING (+25 more)

### Community 47 - "faNum"
Cohesion: 0.13
Nodes (21): faMoney(), Sheet(), Board, BoardItem, AnnounceSheet(), Entry, Group, IDEAS (+13 more)

### Community 48 - "state.ts"
Cohesion: 0.16
Nodes (17): Modes, sectionOfPath(), cardsShut(), counterModeNow(), G, guestModeNow(), keysIn(), modesNow() (+9 more)

### Community 49 - "holds"
Cohesion: 0.14
Nodes (18): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), Door, doorsFor(), fa(), tableScansSince(), waitingVoices(), Room, getWritingDesk() (+10 more)

### Community 50 - "next"
Cohesion: 0.07
Nodes (55): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+47 more)

### Community 51 - "SurveyRunner.tsx"
Cohesion: 0.19
Nodes (16): FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer() (+8 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "EngineRoom.tsx"
Cohesion: 0.11
Nodes (28): manifest(), lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT (+20 more)

### Community 55 - "apiGate"
Cohesion: 0.14
Nodes (21): dynamic, POST(), dynamic, POST(), dynamic, POST(), dynamic, GET() (+13 more)

### Community 56 - "menu/queries.ts"
Cohesion: 0.06
Nodes (37): NEW, SkinPicker(), ChoiceGroupVM, DIET_TAGS, DietTag, Emblem, EMBLEMS, HOUR_RE (+29 more)

### Community 57 - "SeasonFeature.tsx"
Cohesion: 0.25
Nodes (13): Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two() (+5 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (16): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "home/data.ts"
Cohesion: 0.08
Nodes (55): addMonths(), BREAKS, d2g(), d2j(), div(), g2d(), isLeapJalali(), j2d() (+47 more)

### Community 61 - "web/package.json"
Cohesion: 0.08
Nodes (23): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+15 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.17
Nodes (18): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+10 more)

### Community 63 - "tehranDate"
Cohesion: 0.15
Nodes (18): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+10 more)

### Community 64 - "surveys/data.ts"
Cohesion: 0.20
Nodes (15): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+7 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Shell.tsx"
Cohesion: 0.11
Nodes (33): CounterLayout(), metadata, viewport, dynamic, MePage(), metadata, FrameGate(), useBadges() (+25 more)

### Community 67 - "ShopWindow.tsx"
Cohesion: 0.11
Nodes (26): daysBetween(), getShelf(), idOf(), Pick, SeasonSheet, Shelf, thumb(), Window (+18 more)

### Community 68 - "Voices.ts"
Cohesion: 0.18
Nodes (11): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, PUBLIC_STATUSES, VOICE_STATUS (+3 more)

### Community 69 - "MenuDesk"
Cohesion: 0.10
Nodes (19): DeskItem, DeskShelf, blank(), MenuDesk(), categoryShown(), flag(), moveCat(), moveItem() (+11 more)

### Community 70 - "calls.ts"
Cohesion: 0.06
Nodes (49): dynamic, GET(), ago(), CallAlerts(), Voice, Drizzle, getTables(), qrSvg() (+41 more)

### Community 71 - "instagram.ts"
Cohesion: 0.18
Nodes (16): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+8 more)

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
Cohesion: 0.07
Nodes (47): faNum(), Dropdown(), HOURS, Option, QUARTERS, usePhone(), CategoryEditor(), Pick() (+39 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.07
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "payload.config.ts"
Cohesion: 0.10
Nodes (19): AnalyticsEvents, closed, EngineLog, EngineRoom, GamePasses, MEDIA_KEYS, notifyVoiceTask, purgeAnalyticsTask (+11 more)

### Community 80 - "Tapes.tsx"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "surveys/queries.ts"
Cohesion: 0.20
Nodes (12): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+4 more)

### Community 83 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 84 - "boot.ts"
Cohesion: 0.26
Nodes (13): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, ensureEngine(), loadEngine() (+5 more)

### Community 85 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "[locale]/menu/page.tsx"
Cohesion: 0.10
Nodes (32): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+24 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SailNav.tsx"
Cohesion: 0.24
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 91 - "Hall.ts"
Cohesion: 0.13
Nodes (12): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, Invite (+4 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "keys.ts"
Cohesion: 0.11
Nodes (34): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, setActiveAction(), setKeysAction() (+26 more)

### Community 96 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 98 - "[locale]/games/page.tsx"
Cohesion: 0.25
Nodes (10): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, SITE_URL, gamesUrl() (+2 more)

### Community 99 - "json"
Cohesion: 0.22
Nodes (12): DELETE(), dynamic, GET(), PATCH(), dynamic, GET(), PURPOSES, issueFormToken() (+4 more)

### Community 100 - "ref_vitest"
Cohesion: 0.09
Nodes (29): normalizeFa(), searchKey(), slugify(), FA, faWord(), haystack, latinWord(), matchScore() (+21 more)

### Community 101 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 102 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 103 - "TableBell.tsx"
Cohesion: 0.15
Nodes (16): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, closeIcon (+8 more)

### Community 104 - "track"
Cohesion: 0.27
Nodes (10): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+2 more)

### Community 107 - "menu/[slug]/page.tsx"
Cohesion: 0.15
Nodes (23): robots(), generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, everything(), globalChange(), lastChange() (+15 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.14
Nodes (19): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+11 more)

### Community 110 - "watch.ts"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 111 - "counter/page.tsx"
Cohesion: 0.09
Nodes (27): dynamic, art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata (+19 more)

### Community 112 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 116 - "InstagramShelf.tsx"
Cohesion: 0.17
Nodes (15): tehranDate(), Doc, getPointsBoard(), PointsBoard, loadRules(), CardRules, Album(), count() (+7 more)

### Community 117 - "@playwright/test"
Cohesion: 0.07
Nodes (17): pages, stamp, OWNED, codes, phone(), tag, adminApi(), BASE (+9 more)

### Community 118 - "claim/route.ts"
Cohesion: 0.22
Nodes (11): dynamic, MISSES, POST(), dynamic, MISSES, POST(), overLimit(), memberVerifySchema (+3 more)

### Community 119 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 121 - "tags.ts"
Cohesion: 0.13
Nodes (27): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readTags() (+19 more)

### Community 122 - "Users.ts"
Cohesion: 0.18
Nodes (12): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+4 more)

### Community 123 - "HourPicks.tsx"
Cohesion: 0.19
Nodes (7): HourGlyph(), HourPicks(), Daypart, LAYERS, TABLE_CUP, ChalkNote(), react-dom

### Community 124 - "card.ts"
Cohesion: 0.06
Nodes (70): fromJalali(), formatNumber(), ActivityLine, activityOf(), Drizzle, Found, isLive(), isTaken() (+62 more)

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
Cohesion: 0.13
Nodes (20): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+12 more)

### Community 130 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 132 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 133 - "Booth"
Cohesion: 0.22
Nodes (8): Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo(), byDay()

### Community 137 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 138 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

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
Cohesion: 0.13
Nodes (24): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, toFaDigits(), weekday, CardFront(), announceCard() (+16 more)

### Community 152 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 153 - "instagram-avatar.cjs"
Cohesion: 0.29
Nodes (7): fs, out(), reach(), sharp, svg(), T, whale()

### Community 156 - "src/constants.ts"
Cohesion: 0.22
Nodes (8): ANALYTICS_EVENTS, AnalyticsEventInput, AnalyticsEventName, baseMime(), Mood, QUESTION_TYPES, QuestionType, VOICE_PHOTO_LIMITS

### Community 157 - "LiveRefresh.tsx"
Cohesion: 0.50
Nodes (4): firstAnswer, heard(), LIVE_EVENT, LiveRefresh()

### Community 158 - "boot.ts"
Cohesion: 0.23
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 160 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 166 - "StaffNotes.ts"
Cohesion: 0.24
Nodes (7): isStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes

### Community 170 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 173 - "RecordFlow.tsx"
Cohesion: 0.11
Nodes (20): metadata, RecordPage(), uploadWithProgress(), Cassette(), coil(), CORD_IN, DeskState, LIGHT (+12 more)

### Community 176 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1178 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **46 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Gramophone.tsx`, `config.ts`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `react`, `TabPoints.tsx`, `server-only`, `TableRoom.tsx`, `counter/actions.ts`, `WritingDesk.tsx`, `VoiceRecorder.tsx`, `counter/page.tsx`, `[locale]/page.tsx`, `revalidate.ts`, `toFaDigits`, `MenuExperience.tsx`, `[slug]/page/[n]/page.tsx`, `ItemSheet.tsx`, `points/actions.ts`, `boot.ts`, `formatPrice`, `LiveRefresh.tsx`, `PhoneCorner.tsx`, `Stats.tsx`, `serverErrors.ts`, `[locale]/layout.tsx`, `apiGate`, `Tapes.tsx`, `react`, `apiGate`, `security.ts`, `RecordFlow.tsx`, `MenuDesk.tsx`, `state.ts`, `SurveyRunner.tsx`, `EngineRoom.tsx`, `apiGate`, `SeasonFeature.tsx`, `home/data.ts`, `web/package.json`, `WaysTable.tsx`, `Shell.tsx`, `ShopWindow.tsx`, `faNum`, `next.config.ts`, `surveys/queries.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `[locale]/menu/page.tsx`, `SailNav.tsx`, `SectionGate.tsx`, `keys.ts`, `[locale]/games/page.tsx`, `TableBell.tsx`, `track`, `menu/[slug]/page.tsx`, `watch.ts`, `counter/page.tsx`, `InstagramShelf.tsx`, `HourPicks.tsx`, `CardStamp.tsx`?**
  _High betweenness centrality (0.229) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `site.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09090909090909091 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `site.ts`, `Gramophone.tsx`, `config.ts`, `Booth.tsx`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `TabPoints.tsx`, `DoozTable.tsx`, `games.ts`, `server-only`, `TableRoom.tsx`, `counter/actions.ts`, `WritingDesk.tsx`, `VoiceRecorder.tsx`, `counter/page.tsx`, `[locale]/page.tsx`, `toFaDigits`, `MenuExperience.tsx`, `persian.ts`, `SurveyResults.tsx`, `ItemSheet.tsx`, `points/actions.ts`, `formatPrice`, `LiveRefresh.tsx`, `PhoneCorner.tsx`, `Stats.tsx`, `[locale]/layout.tsx`, `Tapes.tsx`, `trayStore.ts`, `react`, `RecordFlow.tsx`, `MenuDesk.tsx`, `faNum`, `SurveyRunner.tsx`, `EngineRoom.tsx`, `SeasonFeature.tsx`, `home/data.ts`, `web/package.json`, `WaysTable.tsx`, `Shell.tsx`, `ShopWindow.tsx`, `MenuDesk`, `calls.ts`, `faNum`, `Insights.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `[locale]/menu/page.tsx`, `SailNav.tsx`, `keys.ts`, `SheetSwipe.tsx`, `TableBell.tsx`, `track`, `menu/[slug]/page.tsx`, `watch.ts`, `SignboardRoom.tsx`, `HourPicks.tsx`, `CardStamp.tsx`, `HomeInstall.tsx`?**
  _High betweenness centrality (0.163) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `@payloadcms/db-postgres` connect `@payloadcms/db-postgres` to `20261001_224607_v3_staff_keys.ts`, `20261004_164725_v8_staff_photos.ts`, `20260930_015645_v2_music.ts`, `20261013_055625_v19_watch_events.ts`, `20260930_022547_v2_menu_taste.ts`, `20261006_192307_v12_voice_moods.ts`, `20261013_053221_v18_engine_room.ts`, `20261108_142917_v30a_points_key.ts`, `ref_path`, `20261003_204607_v5_seasonal_items.ts`, `20261101_002201_v27a_tables_key.ts`, `20261102_233138_v28a_drink_ingredients.ts`, `Stats.tsx`, `20261006_233000_v13_game_passes.ts`, `20261108_142916_v30_member_points.ts`, `20261007_004153_v14_menu_choices.ts`, `20261013_041522_v17_tasks_key.ts`, `20261005_022113_v10_about_faq.ts`, `20261013_041521_v16_staff_notes.ts`, `20261016_150125_v20_voice_listens.ts`, `20261017_080213_v21_home_instagram.ts`, `20261017_162618_v22_track_duration.ts`, `20260929_223055_initial.ts`, `20261017_221037_v22_instagram_abicafebar.ts`, `20261003_212156_v6_home_sections.ts`, `20261031_015029_v26a_cup_ingredients.ts`, `migrations/index.ts`, `20261101_002200_v27_cafe_tables.ts`, `menu/queries.ts`, `20261031_015100_v26_cup_layers.ts`, `20261108_151803_v31_member_links.ts`, `web/package.json`, `20261108_164101_v32_seen_tier.ts`, `calls.ts`, `Insights.tsx`, `payload.config.ts`, `20261004_151351_v7_voice_photos.ts`, `seed.ts`, `watch.ts`, `20261002_131854_v4_counter_rooms.ts`, `card.ts`?**
  _High betweenness centrality (0.081) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._