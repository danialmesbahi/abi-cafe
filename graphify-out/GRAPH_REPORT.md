# Graph Report - Abi Cafe  (2026-11-09)

## Corpus Check
- 597 files · ~363,007 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 96 file(s) not represented in the graph (top: .css 83, (none) 8, .example 2)

## Summary
- 3871 nodes · 11228 edges · 207 communities (158 shown, 49 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 122 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6ad8945b`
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
- VoiceRecorder.tsx
- notes.ts
- HarborHero.tsx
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
- session.ts
- StaffNotes.ts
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
- Browse.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- counter/page.tsx
- home/data.ts
- read.mjs
- jalali.ts
- calls.ts
- FlavorMap.tsx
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
- site.ts
- setup-password.sh
- tokens/package.json
- SiteFooter.tsx
- Hall.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- security.ts
- route.tsx
- keys.ts
- passes.ts
- views.tsx
- CallAlerts.tsx
- toFaDigits
- ProfileHome.tsx
- pwa.ts
- find.ts
- AGENTS.md
- persian.ts
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- SurveyResults.tsx
- payload.config.ts
- Shelves.tsx
- SignboardRoom.tsx
- install.sh
- WaysTable.tsx
- @playwright/test
- engine/page.tsx
- Architecture doc
- llms.ts
- Voices.ts
- player.ts
- points/actions.ts
- SheetSwipe.tsx
- instagram-avatar-genz.cjs
- [locale]/layout.tsx
- sfx.ts
- payload
- [locale]/layout.tsx
- install-git-hooks.sh
- inkCenter.ts
- import-music.ts
- cdn-mode.sh
- engine-setup.sh
- Morning daily job (archive board, expire sold-out, roll up stats)
- games.ts
- ref_vitest
- Tapes.tsx
- cardCode.ts
- migrations/index.ts
- @payloadcms/db-postgres
- demo-voices.ts
- MyCard.tsx
- Never invent café facts (prices, address, hours)
- DoozTable.tsx
- members.ts
- instagram.ts
- toFaDigits
- tokens/src/index.ts
- engine/server.ts
- persianText.ts
- shot.mjs
- SurveyRunner.tsx
- serverErrors.ts
- scripts
- points/data.ts
- [locale]/page.tsx
- track
- Users.ts
- RecordFlow.tsx
- [locale]/games/page.tsx
- members/collections.ts
- codes.ts
- members.spec.ts
- Booth
- instagram-avatar.cjs
- react
- phone.cjs
- devDependencies
- SeasonLayer.tsx
- scripts
- demo-meals.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 211 edges
2. `toFaDigits()` - 148 edges
3. `next` - 141 edges
4. `react` - 122 edges
5. `actor()` - 78 edges
6. `faNum()` - 77 edges
7. `say()` - 73 edges
8. `@payloadcms/db-postgres` - 51 edges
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

## Communities (207 total, 49 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.08
Nodes (47): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+39 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.13
Nodes (28): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+20 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.09
Nodes (43): formatDuration(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton() (+35 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.08
Nodes (38): envFile, [model = 'gemini-3.8-flash-tts', voice = 'Zephyr'], ones, out, root, tables(), takes, tens (+30 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.09
Nodes (39): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction(), TONES (+31 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (30): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar (+22 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (63): getPayloadClient, revokePassAction(), saveWindowAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+55 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (29): ArticlePage(), authorLd(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN (+21 more)

### Community 8 - "react"
Cohesion: 0.10
Nodes (23): CharacterFace(), openPhoto(), PhotoCrop(), Source, FaceGrid(), save(), sendProfile(), calm() (+15 more)

### Community 9 - "Ceremony.tsx"
Cohesion: 0.22
Nodes (9): story(), load(), saveStory(), storyBlob(), CodeSheet(), Digits(), Moment, useWake() (+1 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.14
Nodes (21): Invite, GameGlyph(), clock, CLOSED, Countdown(), dayKey, HallView(), LineDot() (+13 more)

### Community 12 - "server-only"
Cohesion: 0.17
Nodes (17): at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip(), QrGlyph(), Showcase() (+9 more)

### Community 13 - "Posts.ts"
Cohesion: 0.20
Nodes (10): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+2 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.13
Nodes (24): Sheet(), Toast, useDialog(), useToast(), CallDutySheet(), CopyGlyph(), dayOf(), Dossier() (+16 more)

### Community 15 - "tags.ts"
Cohesion: 0.13
Nodes (28): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile() (+20 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (19): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+11 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (35): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+27 more)

### Community 19 - "VoiceRecorder.tsx"
Cohesion: 0.22
Nodes (16): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+8 more)

### Community 20 - "notes.ts"
Cohesion: 0.10
Nodes (34): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+26 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.23
Nodes (10): HarborHero(), HERO_ART, Daypart, daypartNow(), DAYPARTS, cx(), Key(), MenuKey() (+2 more)

### Community 22 - "Surveys.ts"
Cohesion: 0.16
Nodes (12): formatSlug(), slugField(), normalizeFa(), slugify(), MenuCategories, EMBLEMS, FOLLOW_INK, common (+4 more)

### Community 23 - "site.ts"
Cohesion: 0.12
Nodes (17): GET(), revalidate, GET(), revalidate, CITY_NAMES, DAY_MAP, NOT_TO_CONFUSE, SITE_ID (+9 more)

### Community 24 - "games/package.json"
Cohesion: 0.09
Nodes (23): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, @colyseus/sdk (+15 more)

### Community 25 - "persian.ts"
Cohesion: 0.09
Nodes (37): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing() (+29 more)

### Community 26 - "[slug]/page/[n]/page.tsx"
Cohesion: 0.11
Nodes (35): AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+27 more)

### Community 27 - "ranks.ts"
Cohesion: 0.11
Nodes (40): fromJalali(), pad(), stampRules(), addDays(), blockingMissions(), cleanRules(), counted(), DEFAULT_MISSIONS (+32 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (32): Bean(), Cube(), CupDiagram(), ING, Steam(), TasteMeter(), useDragRail(), ArrowIcon() (+24 more)

### Community 29 - "MenuExperience.tsx"
Cohesion: 0.10
Nodes (35): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MenuExperience(), MoodGlyph(), reduced() (+27 more)

### Community 30 - "formatPrice"
Cohesion: 0.13
Nodes (29): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+21 more)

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

### Community 36 - "reports/data.ts"
Cohesion: 0.13
Nodes (24): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+16 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "counter/layout.tsx"
Cohesion: 0.13
Nodes (17): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+9 more)

### Community 39 - "Rail.tsx"
Cohesion: 0.19
Nodes (18): badgesAction(), BadgeContext, Badges, FrameGate(), useBadges(), Now, nowInTehran(), onHover (+10 more)

### Community 40 - "menu/queries.ts"
Cohesion: 0.07
Nodes (34): NEW, SkinPicker(), ChoiceGroupVM, DietTag, Emblem, HOUR_RE, Ingredient, Ink (+26 more)

### Community 41 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (20): dynamic, dynamic, POST(), currentSitting(), ANALYTICS_EVENTS, analyticsEventSchema, answerValueSchema, GuestNameInput (+12 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.14
Nodes (25): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+17 more)

### Community 43 - "counter/actions.ts"
Cohesion: 0.15
Nodes (17): MePage(), LoginResult, PasswordResult, Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon() (+9 more)

### Community 44 - "session.ts"
Cohesion: 0.22
Nodes (12): dynamic, KeysPage(), metadata, dynamic, LoginPage(), metadata, safeNext(), getStaff (+4 more)

### Community 45 - "StaffNotes.ts"
Cohesion: 0.22
Nodes (8): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (51): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), Dropdown(), HOURS, Option, QUARTERS (+43 more)

### Community 47 - "faNum"
Cohesion: 0.14
Nodes (19): faNum(), Board, BoardItem, AnnounceSheet(), Entry, Group, IDEAS, initial() (+11 more)

### Community 48 - "getMenu"
Cohesion: 0.26
Nodes (11): sectionOfPath(), snapshot, config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL (+3 more)

### Community 49 - "payload.ts"
Cohesion: 0.20
Nodes (16): relativeUrl(), getStoryBody(), getWritingDesk(), idOf(), Sheet, DeskImage, toDeskImage(), CrateRecord (+8 more)

### Community 50 - "next"
Cohesion: 0.06
Nodes (57): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+49 more)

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
Cohesion: 0.18
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 55 - "card.ts"
Cohesion: 0.11
Nodes (31): formatNumber(), activityOf(), Drizzle, faceDay(), factsOf(), isLive(), ladderOf(), LEDGER_PAGE (+23 more)

### Community 56 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (13): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+5 more)

### Community 57 - "counter/actions.ts"
Cohesion: 0.19
Nodes (24): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+16 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (16): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "SeasonFeature.tsx"
Cohesion: 0.21
Nodes (14): SeasonCard(), useNow(), Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, SeasonTile() (+6 more)

### Community 61 - "web/package.json"
Cohesion: 0.08
Nodes (23): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+15 more)

### Community 62 - "state.ts"
Cohesion: 0.16
Nodes (22): manifest(), bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), CounterMode, DEFAULT_MODES (+14 more)

### Community 63 - "tehranDate"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "Browse.tsx"
Cohesion: 0.15
Nodes (22): Browse(), Finding, RowFace(), START, getPublicVoices(), photoOf(), playCounts(), PublicVoice (+14 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "counter/page.tsx"
Cohesion: 0.11
Nodes (23): dynamic, metadata, art(), dayLine(), dynamic, HELLO, hourNow(), LINE (+15 more)

### Community 67 - "home/data.ts"
Cohesion: 0.14
Nodes (29): daysBetween(), JALALI_MONTHS, jalaliDayMonth(), toJalali(), tehranDate(), getShelf(), idOf(), SeasonSheet (+21 more)

### Community 68 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 69 - "jalali.ts"
Cohesion: 0.20
Nodes (19): addMonths(), BREAKS, d2g(), d2j(), div(), g2d(), isLeapJalali(), j2d() (+11 more)

### Community 70 - "calls.ts"
Cohesion: 0.08
Nodes (43): dynamic, GET(), dynamic, GET(), Drizzle, getTables(), qrSvg(), Row (+35 more)

### Community 71 - "FlavorMap.tsx"
Cohesion: 0.08
Nodes (27): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, Answer (+19 more)

### Community 72 - "tables/data.ts"
Cohesion: 0.27
Nodes (13): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, joinBase() (+5 more)

### Community 73 - "tasks/actions.ts"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 74 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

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
Cohesion: 0.13
Nodes (46): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), DELETE() (+38 more)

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
Cohesion: 0.13
Nodes (21): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+13 more)

### Community 85 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "site.ts"
Cohesion: 0.12
Nodes (19): robots(), MEAL_LABEL, MenuPage(), revalidate, INDEXNOW_KEY, pending, pingIndexNow(), send() (+11 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SiteFooter.tsx"
Cohesion: 0.24
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 91 - "Hall.ts"
Cohesion: 0.16
Nodes (9): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, GuestClaims (+1 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.17
Nodes (12): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+4 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "security.ts"
Cohesion: 0.10
Nodes (29): dynamic, dynamic, POST(), dynamic, GET(), PURPOSES, downsample(), dynamic (+21 more)

### Community 96 - "route.tsx"
Cohesion: 0.18
Nodes (16): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+8 more)

### Community 97 - "keys.ts"
Cohesion: 0.10
Nodes (36): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), Face(), KeyBoard(), label(), NewPersonSheet(), ordered(), PersonSheet(), PersonVM (+28 more)

### Community 98 - "passes.ts"
Cohesion: 0.18
Nodes (18): dynamic, POST(), dynamic, GET(), cleanFa(), Claim, claimPass(), currentPass() (+10 more)

### Community 99 - "views.tsx"
Cohesion: 0.18
Nodes (16): Desk, DeskCategory, BadgesView(), clamp(), Drag, FlavorView(), at(), Hours() (+8 more)

### Community 100 - "CallAlerts.tsx"
Cohesion: 0.23
Nodes (7): ago(), CallAlerts(), sleep(), Voice, CALL_REASON, StaffCall, StaffCalls

### Community 101 - "toFaDigits"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 102 - "ProfileHome.tsx"
Cohesion: 0.14
Nodes (22): Loading(), Ceremony(), Hero(), pointsShare(), sentence(), fa(), isTab(), Last (+14 more)

### Community 103 - "pwa.ts"
Cohesion: 0.28
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 104 - "find.ts"
Cohesion: 0.13
Nodes (22): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Findable (+14 more)

### Community 107 - "persian.ts"
Cohesion: 0.25
Nodes (6): ARABIC_TO_PERSIAN, formatDayMonth(), jalaliLong, jalaliShort, numberFmt, weekday

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.14
Nodes (19): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+11 more)

### Community 110 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 111 - "payload.config.ts"
Cohesion: 0.10
Nodes (21): Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom, GamePasses (+13 more)

### Community 112 - "Shelves.tsx"
Cohesion: 0.27
Nodes (8): DeskItem, DeskShelf, fresh(), newOption(), ShelvesView(), pick(), remove(), save()

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 116 - "WaysTable.tsx"
Cohesion: 0.14
Nodes (21): FirstAsk(), HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS (+13 more)

### Community 117 - "@playwright/test"
Cohesion: 0.07
Nodes (15): pages, stamp, OWNED, codes, phone(), tag, adminApi(), BASE (+7 more)

### Community 118 - "engine/page.tsx"
Cohesion: 0.15
Nodes (16): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+8 more)

### Community 119 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 121 - "llms.ts"
Cohesion: 0.18
Nodes (20): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, everything(), globalChange(), lastChange(), newest() (+12 more)

### Community 122 - "Voices.ts"
Cohesion: 0.15
Nodes (12): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+4 more)

### Community 123 - "player.ts"
Cohesion: 0.17
Nodes (20): AudioKind, el(), getAnalyser(), idle(), initial, listeners, nextTrack(), prevTrack() (+12 more)

### Community 124 - "points/actions.ts"
Cohesion: 0.13
Nodes (32): cardOf(), findCardAction(), FoundCard, MemberDoc, printDoneAction(), renewCardAction(), RULE_LIMITS, saveRulesAction() (+24 more)

### Community 125 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 126 - "instagram-avatar-genz.cjs"
Cohesion: 0.20
Nodes (7): { chromium }, designs, fluke(), flukeMark(), fs, subs, T

### Community 127 - "[locale]/layout.tsx"
Cohesion: 0.16
Nodes (15): generateMetadata(), SiteLayout(), viewport, isLocale(), websiteJsonLd(), OG_IMAGE, ErrorWatch(), KEPT (+7 more)

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "payload"
Cohesion: 0.11
Nodes (24): guardFields(), AnalyticsEvents, pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField() (+16 more)

### Community 130 - "[locale]/layout.tsx"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 132 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 133 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 137 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 138 - "games.ts"
Cohesion: 0.13
Nodes (18): claim(), Door(), go(), ERRORS, GuestPass, Naming(), avatarOf(), AVATARS (+10 more)

### Community 139 - "ref_vitest"
Cohesion: 0.12
Nodes (14): token(), until(), wait(), load(), prod, states, fakeReq(), revalidateSite (+6 more)

### Community 140 - "Tapes.tsx"
Cohesion: 0.19
Nodes (17): PhotoView(), seekVoice, setVoiceSteps(), toggleVoice(), nameOf(), NowPlaying(), Recorder(), Shared (+9 more)

### Community 144 - "cardCode.ts"
Cohesion: 0.25
Nodes (13): up(), CardFields, isTaken(), withCardCode(), withNumber(), cardCodeKey(), issueCardCode(), newCardCode() (+5 more)

### Community 149 - "demo-voices.ts"
Cohesion: 0.18
Nodes (10): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+2 more)

### Community 151 - "MyCard.tsx"
Cohesion: 0.19
Nodes (16): CardFront(), announceCard(), ErrorLine(), ERRORS, MyCard(), SignIn(), send(), verify() (+8 more)

### Community 153 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 155 - "members.ts"
Cohesion: 0.13
Nodes (15): CARD_EVENT, CardHint, readCardHint(), CardStamp(), CHARACTERS, characterSrc(), DEFAULT_CHARACTER, faceOf() (+7 more)

### Community 156 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 157 - "toFaDigits"
Cohesion: 0.24
Nodes (15): toFaDigits(), onDay(), relDay(), Section(), Track(), G, TabActivity(), LEVEL (+7 more)

### Community 158 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 159 - "engine/server.ts"
Cohesion: 0.18
Nodes (21): logoutAction(), cookieName(), currentSessionId(), device(), engineConfigured(), engineOwner(), engineSession(), lockEngine() (+13 more)

### Community 160 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 164 - "SurveyRunner.tsx"
Cohesion: 0.22
Nodes (14): Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer(), SavedSurvey (+6 more)

### Community 166 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 167 - "points/data.ts"
Cohesion: 0.17
Nodes (15): Doc, getPointsBoard(), PointsBoard, Stamp, Gate, loadMissions(), loadRules(), Pass (+7 more)

### Community 168 - "[locale]/page.tsx"
Cohesion: 0.20
Nodes (10): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, getRecords(), HomeFlow(), Slotted, SpotlightWall() (+2 more)

### Community 170 - "track"
Cohesion: 0.22
Nodes (12): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+4 more)

### Community 172 - "Users.ts"
Cohesion: 0.18
Nodes (12): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+4 more)

### Community 173 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (20): metadata, RecordPage(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+12 more)

### Community 176 - "[locale]/games/page.tsx"
Cohesion: 0.27
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 178 - "members/collections.ts"
Cohesion: 0.15
Nodes (11): CardRulesGlobal, group, hidden(), MemberCodes, memberCollections, MemberPhotos, MemberPoints, MemberPrintRequests (+3 more)

### Community 179 - "codes.ts"
Cohesion: 0.35
Nodes (8): deviceOf(), dynamic, POST(), cachedStates(), keepStates(), attribute(), tableStates(), analyticsBatchSchema

### Community 182 - "members.spec.ts"
Cohesion: 0.32
Nodes (3): axe(), getCard(), latin()

### Community 186 - "Booth"
Cohesion: 0.22
Nodes (8): Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo(), byDay()

### Community 187 - "instagram-avatar.cjs"
Cohesion: 0.29
Nodes (7): fs, out(), reach(), sharp, svg(), T, whale()

### Community 188 - "react"
Cohesion: 0.20
Nodes (3): fmt, yearFmt, react

### Community 189 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1192 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **49 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Stats.tsx`, `Gramophone.tsx`, `[locale]/layout.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `react`, `Ceremony.tsx`, `server-only`, `Tapes.tsx`, `TableRoom.tsx`, `WritingDesk.tsx`, `VoiceRecorder.tsx`, `notes.ts`, `HarborHero.tsx`, `MyCard.tsx`, `[slug]/page/[n]/page.tsx`, `members.ts`, `ItemSheet.tsx`, `toFaDigits`, `formatPrice`, `engine/server.ts`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `SurveyRunner.tsx`, `serverErrors.ts`, `counter/layout.tsx`, `Rail.tsx`, `[locale]/page.tsx`, `track`, `counter/actions.ts`, `session.ts`, `RecordFlow.tsx`, `MenuDesk.tsx`, `[locale]/games/page.tsx`, `getMenu`, `ShopWindow.tsx`, `SurveyDesk.tsx`, `counter/actions.ts`, `react`, `web/package.json`, `state.ts`, `tehranDate`, `SeasonFeature.tsx`, `counter/page.tsx`, `FlavorMap.tsx`, `tables/data.ts`, `json`, `next.config.ts`, `surveys/queries.ts`, `EngineRoom.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `site.ts`, `SiteFooter.tsx`, `SectionGate.tsx`, `security.ts`, `route.tsx`, `keys.ts`, `passes.ts`, `views.tsx`, `toFaDigits`, `ProfileHome.tsx`, `WaysTable.tsx`, `engine/page.tsx`, `llms.ts`, `points/actions.ts`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.211) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Stats.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08470588235294117 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Stats.tsx`, `Gramophone.tsx`, `[locale]/layout.tsx`, `Booth.tsx`, `MusicRoom.tsx`, `journal/[slug]/page.tsx`, `react`, `Ceremony.tsx`, `games.ts`, `HallView.tsx`, `server-only`, `Tapes.tsx`, `TableRoom.tsx`, `WritingDesk.tsx`, `VoiceRecorder.tsx`, `notes.ts`, `HarborHero.tsx`, `MyCard.tsx`, `persian.ts`, `DoozTable.tsx`, `members.ts`, `ItemSheet.tsx`, `MenuExperience.tsx`, `formatPrice`, `PhoneCorner.tsx`, `SurveyRunner.tsx`, `counter/layout.tsx`, `Rail.tsx`, `[locale]/page.tsx`, `track`, `counter/actions.ts`, `session.ts`, `trayStore.ts`, `MenuDesk.tsx`, `faNum`, `RecordFlow.tsx`, `payload.ts`, `ShopWindow.tsx`, `HomeInstall.tsx`, `SurveyDesk.tsx`, `counter/actions.ts`, `SeasonFeature.tsx`, `web/package.json`, `SeasonLayer.tsx`, `Browse.tsx`, `counter/page.tsx`, `FlavorMap.tsx`, `Composer.tsx`, `Insights.tsx`, `EngineRoom.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `site.ts`, `SiteFooter.tsx`, `keys.ts`, `views.tsx`, `CallAlerts.tsx`, `ProfileHome.tsx`, `SurveyResults.tsx`, `Shelves.tsx`, `SignboardRoom.tsx`, `WaysTable.tsx`, `engine/page.tsx`, `llms.ts`, `player.ts`, `points/actions.ts`, `SheetSwipe.tsx`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.145) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13068181818181818 - nodes in this community are weakly interconnected._
- **Why does `@payloadcms/db-postgres` connect `@payloadcms/db-postgres` to `Stats.tsx`, `20261001_224607_v3_staff_keys.ts`, `20261004_164725_v8_staff_photos.ts`, `cardCode.ts`, `migrations/index.ts`, `20261003_212156_v6_home_sections.ts`, `20260930_022547_v2_menu_taste.ts`, `20261006_192307_v12_voice_moods.ts`, `20261108_142917_v30a_points_key.ts`, `ref_path`, `20261003_204607_v5_seasonal_items.ts`, `20261101_002201_v27a_tables_key.ts`, `menu/queries.ts`, `20261007_004153_v14_menu_choices.ts`, `20261013_041522_v17_tasks_key.ts`, `20261013_041521_v16_staff_notes.ts`, `20261016_150125_v20_voice_listens.ts`, `20261017_080213_v21_home_instagram.ts`, `20260929_223055_initial.ts`, `20261017_221037_v22_instagram_abicafebar.ts`, `20261031_015029_v26a_cup_ingredients.ts`, `20261006_065057_v11_web_vitals.ts`, `20261101_002200_v27_cafe_tables.ts`, `card.ts`, `20261031_015100_v26_cup_layers.ts`, `web/package.json`, `20261020_225353_v23_card_skins.ts`, `20261028_010023_v24_voice_photo_shown.ts`, `20261029_115200_v25a_menu_emblems_tags.ts`, `20261108_170451_v33_table_calls.ts`, `20261108_173557_v34_urgent_call.ts`, `20261004_151351_v7_voice_photos.ts`, `20261013_053221_v18_engine_room.ts`, `20261013_055625_v19_watch_events.ts`, `20261017_162618_v22_track_duration.ts`, `20261108_142916_v30_member_points.ts`, `20261108_151803_v31_member_links.ts`, `20261109_174616_v37_unlocked_tier.ts`, `Insights.tsx`, `calls.ts`, `seed.ts`, `payload.config.ts`, `engine/page.tsx`, `20261002_131854_v4_counter_rooms.ts`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._