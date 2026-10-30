# Graph Report - Abi Cafe  (2026-10-30)

## Corpus Check
- 517 files · ~313,643 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 88 file(s) not represented in the graph (top: .css 75, (none) 8, .example 2)

## Summary
- 3315 nodes · 9269 edges · 170 communities (136 shown, 34 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 107 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `efe3d790`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- reports/data.ts
- Gramophone.tsx
- Booth.tsx
- instagramFeed.ts
- MusicRoom.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SailNav.tsx
- Stats.tsx
- dependencies
- HallView.tsx
- TicketBooth.tsx
- home/data.ts
- passes.ts
- tags.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- useToast
- PhoneCorner.tsx
- HarborHero.tsx
- ItemCard.tsx
- counter/actions.ts
- games/package.json
- PricesRoom.tsx
- seo.ts
- [locale]/layout.tsx
- ItemSheet.tsx
- react
- menu/queries.ts
- Dooz.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- player.ts
- counter/layout.tsx
- instagramFeed.ts
- instagram.ts
- counter/actions.ts
- menu/constants.ts
- keys.ts
- trayStore.ts
- surveys-and-seo.test.ts
- Browse.tsx
- scripts
- MenuDesk.tsx
- TodayBoard.tsx
- InstagramShelf.tsx
- VoiceRecorder.tsx
- next
- payload.config.ts
- contracts/package.json
- compilerOptions
- kit.tsx
- security.ts
- seed.ts
- server-only
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- read.mjs
- ipad.cjs
- web/package.json
- WaysTable.tsx
- menu/route.ts
- counter/page.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Surveys.ts
- ShopWindow.tsx
- src/constants.ts
- surveys/queries.ts
- games.ts
- counter/page.tsx
- pwa.ts
- tasks/actions.ts
- qr.ts
- update.sh
- faNum
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- access.ts
- Tapes.tsx
- next.config.ts
- devDependencies
- SurveyRunner.tsx
- jalali.ts
- contracts/src/index.ts
- (payload)/layout.tsx
- views.tsx
- setup-password.sh
- tokens/package.json
- import-music.ts
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- notes.ts
- toFaDigits
- @payloadcms/db-postgres
- state.ts
- Posts.ts
- surveys/data.ts
- scripts
- serverErrors.ts
- RecordFlow.tsx
- server-only
- [locale]/games/page.tsx
- track
- سرور آنلاین سایت (در حال ساخت)
- engine/server.ts
- watch.ts
- DieCard.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- SignboardRoom.tsx
- HourPicks.tsx
- install.sh
- realMenu.ts
- @playwright/test
- useHall.ts
- Architecture doc
- SeasonFeature.tsx
- counter/me/page.tsx
- reports/page.tsx
- StaffNotes.ts
- persian.ts
- SurveyResults.tsx
- کار تیمی (Team workflow guide)
- sfx.ts
- ref_vitest
- SailNav.tsx
- install-git-hooks.sh
- AGENTS.md
- Three-stamp login sheet (phone, code, name/face)
- cdn-mode.sh
- engine-setup.sh
- phone.cjs
- migrations/index.ts
- fonts.ts
- SheetSwipe.tsx
- persianText.ts
- voice.spec.ts
- Morning daily job (archive board, expire sold-out, roll up stats)
- counter-music.spec.ts
- demo-voices.ts
- games.spec.ts
- ref_node_crypto
- engine/collections.ts
- shot.mjs
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 164 edges
2. `next` - 128 edges
3. `toFaDigits()` - 115 edges
4. `react` - 106 edges
5. `faNum()` - 71 edges
6. `actor()` - 64 edges
7. `say()` - 59 edges
8. `payload` - 45 edges
9. `MenuDesk()` - 43 edges
10. `holds()` - 38 edges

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

## Communities (170 total, 34 thin omitted)

### Community 0 - "reports/data.ts"
Cohesion: 0.14
Nodes (20): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+12 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.12
Nodes (31): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+23 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.06
Nodes (60): formatDuration(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton() (+52 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.12
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (46): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction() (+38 more)

### Community 5 - "members/server.ts"
Cohesion: 0.05
Nodes (66): dynamic, MePage(), metadata, SECURE_COOKIES, announceCard(), CardFace(), ERRORS, MyCard() (+58 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (59): generateStaticParams(), getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, Story, CategoryDraft, CategoryDraftInput (+51 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.17
Nodes (15): ArticlePage(), authorLd(), revalidate, formatDate(), ArticleBar(), BackIcon(), BackToJournal(), ReadSentinel() (+7 more)

### Community 8 - "SailNav.tsx"
Cohesion: 0.20
Nodes (15): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+7 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.16
Nodes (20): centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO(), MarkX() (+12 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 13 - "home/data.ts"
Cohesion: 0.14
Nodes (24): JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), toJalali(), fa(), LENGTHS, SeasonDraft, SeasonPicker() (+16 more)

### Community 14 - "passes.ts"
Cohesion: 0.11
Nodes (26): token(), until(), wait(), dynamic, POST(), dynamic, GET(), cleanFa() (+18 more)

### Community 15 - "tags.ts"
Cohesion: 0.13
Nodes (27): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readTags() (+19 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (18): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+10 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (32): openStoryAction(), saveStoryAction(), Block, blockNode(), el(), FigureImage, imageOf(), Lex (+24 more)

### Community 19 - "useToast"
Cohesion: 0.17
Nodes (16): NameEditor(), PenIcon(), useToast(), TYPE, avgOf(), dayOf(), Dossier(), Filter (+8 more)

### Community 20 - "PhoneCorner.tsx"
Cohesion: 0.15
Nodes (18): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+10 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.12
Nodes (21): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, HarborHero(), HERO_ART, HomeFlow(), Slotted (+13 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.15
Nodes (29): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+21 more)

### Community 23 - "counter/actions.ts"
Cohesion: 0.10
Nodes (48): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction() (+40 more)

### Community 24 - "games/package.json"
Cohesion: 0.09
Nodes (23): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, @colyseus/sdk (+15 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (37): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing() (+29 more)

### Community 26 - "seo.ts"
Cohesion: 0.10
Nodes (38): AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+30 more)

### Community 27 - "[locale]/layout.tsx"
Cohesion: 0.12
Nodes (20): generateMetadata(), SiteLayout(), viewport, defaultLocale, isLocale(), Locale, localeMeta, locales (+12 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (27): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+19 more)

### Community 29 - "react"
Cohesion: 0.15
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, InstallPrompt, InstallState, subs, subscribe() (+3 more)

### Community 30 - "menu/queries.ts"
Cohesion: 0.20
Nodes (14): asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN, relativeUrl(), getPriceBook(), isSoldOut(), toChoicesVM() (+6 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.17
Nodes (10): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.07
Nodes (50): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+42 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.11
Nodes (18): CLAUDE.md (project instructions for Claude), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), packages/contracts (zod schemas + zod-free constants), packages/tokens (colour/type/space/motion tokens), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+10 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "player.ts"
Cohesion: 0.19
Nodes (18): AudioKind, el(), idle(), initial, listeners, nextTrack(), Playable, prevTrack() (+10 more)

### Community 36 - "counter/layout.tsx"
Cohesion: 0.13
Nodes (15): CounterLayout(), metadata, viewport, dynamic, swUrl(), AppFeel(), isWords(), KeyMagnet() (+7 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 39 - "counter/actions.ts"
Cohesion: 0.18
Nodes (14): LoginResult, PasswordResult, Eye(), JsFlag(), LockIcon(), NewLockIcon(), NightField(), PasswordInput() (+6 more)

### Community 40 - "menu/constants.ts"
Cohesion: 0.08
Nodes (28): SkinPicker(), ChoiceGroupVM, CupDiagram(), ING, DietTag, Emblem, HOUR_RE, Ingredient (+20 more)

### Community 41 - "keys.ts"
Cohesion: 0.09
Nodes (26): ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper() (+18 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "surveys-and-seo.test.ts"
Cohesion: 0.16
Nodes (12): cafeJsonLd(), Embed(), parseEmbed(), Provider, BlockNode, converters(), FigureFields, GalleryFields (+4 more)

### Community 44 - "Browse.tsx"
Cohesion: 0.14
Nodes (23): Browse(), Finding, RowFace(), START, getPublicVoices(), photoOf(), playCounts(), PublicVoice (+15 more)

### Community 45 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (44): roomScrollBack(), roomScrollTo(), roomScrollY(), DeskShelf, blank(), Filters, GAPS, Has() (+36 more)

### Community 47 - "TodayBoard.tsx"
Cohesion: 0.10
Nodes (30): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Sheet(), CategoryEditor() (+22 more)

### Community 48 - "InstagramShelf.tsx"
Cohesion: 0.15
Nodes (15): tehranDate(), Board, BoardCategory, BoardItem, BoardShelf, Album(), count(), Glyph() (+7 more)

### Community 49 - "VoiceRecorder.tsx"
Cohesion: 0.22
Nodes (16): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+8 more)

### Community 50 - "next"
Cohesion: 0.07
Nodes (50): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+42 more)

### Community 51 - "payload.config.ts"
Cohesion: 0.09
Nodes (19): Item, MEALS, AnalyticsEvents, Authors, group, JournalCategories, Tags, GamePasses (+11 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "kit.tsx"
Cohesion: 0.21
Nodes (10): faMoney(), Toast, useDialog(), fresh(), newOption(), ShelvesView(), pick(), remove() (+2 more)

### Community 55 - "security.ts"
Cohesion: 0.10
Nodes (49): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+41 more)

### Community 56 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), run() (+5 more)

### Community 57 - "server-only"
Cohesion: 0.13
Nodes (21): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+13 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.13
Nodes (23): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), SiteSettings hoursExceptions (closures, special hours) (+15 more)

### Community 59 - "read.mjs"
Cohesion: 0.19
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 60 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 61 - "web/package.json"
Cohesion: 0.06
Nodes (32): description, devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react (+24 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.16
Nodes (21): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+13 more)

### Community 64 - "counter/page.tsx"
Cohesion: 0.15
Nodes (24): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+16 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Surveys.ts"
Cohesion: 0.18
Nodes (10): formatSlug(), slugField(), MenuCategories, EMBLEMS, FOLLOW_INK, common, options, questionBlocks (+2 more)

### Community 67 - "ShopWindow.tsx"
Cohesion: 0.15
Nodes (23): daysBetween(), getShelf(), idOf(), Pick, SeasonSheet, Shelf, thumb(), Window (+15 more)

### Community 68 - "src/constants.ts"
Cohesion: 0.11
Nodes (19): SLEEVE_TONES, Tracks, VoicePhotos, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+11 more)

### Community 69 - "surveys/queries.ts"
Cohesion: 0.18
Nodes (14): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), Final() (+6 more)

### Community 70 - "games.ts"
Cohesion: 0.17
Nodes (14): claim(), Door(), go(), ERRORS, GuestPass, AVATARS, AvatarSlug, GAMES (+6 more)

### Community 71 - "counter/page.tsx"
Cohesion: 0.18
Nodes (13): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+5 more)

### Community 72 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 73 - "tasks/actions.ts"
Cohesion: 0.22
Nodes (12): Body(), ForYou(), mark(), mark(), markNoteAction(), NoteInput, seenNotesAction(), dayFor() (+4 more)

### Community 74 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "faNum"
Cohesion: 0.14
Nodes (25): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+17 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "access.ts"
Cohesion: 0.16
Nodes (17): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+9 more)

### Community 80 - "Tapes.tsx"
Cohesion: 0.19
Nodes (17): formatDayMonth(), PhotoView(), seekVoice, setVoiceSteps(), toggleVoice(), nameOf(), NowPlaying(), Recorder() (+9 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 83 - "SurveyRunner.tsx"
Cohesion: 0.23
Nodes (11): FirstAsk(), Answers, Stage, ASKABLE, handOffFirstAnswer(), SavedSurvey, surveyDoneKey(), surveyStoreKey() (+3 more)

### Community 84 - "jalali.ts"
Cohesion: 0.19
Nodes (20): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+12 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (17): StoredQuestion, ANALYTICS_EVENTS, QuestionShape, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, memberCodeSchema (+9 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "views.tsx"
Cohesion: 0.16
Nodes (17): Desk, DeskCategory, DeskItem, BadgesView(), clamp(), Drag, FlavorView(), at() (+9 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "import-music.ts"
Cohesion: 0.33
Nodes (6): ctx(), dirname, run(), sleeveImage(), MUSIC, dotenv

### Community 91 - "Hall"
Cohesion: 0.14
Nodes (11): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, Invite (+3 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "notes.ts"
Cohesion: 0.14
Nodes (21): dynamic, metadata, TasksPage(), Kind, NoteIcon(), TaskIcon(), TasksRoom(), remove() (+13 more)

### Community 96 - "toFaDigits"
Cohesion: 0.20
Nodes (12): toFaDigits(), Dropdown(), HOURS, Option, QUARTERS, TimePick(), usePhone(), Pick() (+4 more)

### Community 98 - "state.ts"
Cohesion: 0.24
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 99 - "Posts.ts"
Cohesion: 0.15
Nodes (13): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+5 more)

### Community 100 - "surveys/data.ts"
Cohesion: 0.21
Nodes (13): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+5 more)

### Community 101 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 103 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (21): metadata, RecordPage(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+13 more)

### Community 104 - "server-only"
Cohesion: 0.10
Nodes (29): GET(), revalidate, GET(), revalidate, robots(), MEAL_LABEL, MenuPage(), revalidate (+21 more)

### Community 105 - "[locale]/games/page.tsx"
Cohesion: 0.23
Nodes (10): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+2 more)

### Community 107 - "track"
Cohesion: 0.15
Nodes (18): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), getSource(), optedOut() (+10 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "engine/server.ts"
Cohesion: 0.07
Nodes (69): dynamic, EnginePage(), metadata, manifest(), lockAction(), setModeAction(), SwitchResult, unlockAction() (+61 more)

### Community 110 - "watch.ts"
Cohesion: 0.21
Nodes (9): fa(), Grade, WatchDeck(), when, Drizzle, getWatch(), num(), Row (+1 more)

### Community 111 - "DieCard.tsx"
Cohesion: 0.29
Nodes (7): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS

### Community 112 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 114 - "HourPicks.tsx"
Cohesion: 0.21
Nodes (6): HourGlyph(), HourPicks(), Daypart, LAYERS, TABLE_CUP, ChalkNote()

### Community 116 - "realMenu.ts"
Cohesion: 0.25
Nodes (7): main(), up(), SYRUP, TASTE, importRealMenu(), Row, ShelfDoc

### Community 117 - "@playwright/test"
Cohesion: 0.11
Nodes (11): pages, OWNED, adminApi(), BASE, isOn(), KEEPER, settled(), ROOMS (+3 more)

### Community 118 - "useHall.ts"
Cohesion: 0.25
Nodes (8): Closed, Invite, Line, Outgoing, Table, toList(), connect(), GameName

### Community 119 - "Architecture doc"
Cohesion: 0.13
Nodes (14): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks) (+6 more)

### Community 121 - "SeasonFeature.tsx"
Cohesion: 0.24
Nodes (8): seasonCardClass, SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), useDepth(), useNow(), SeasonVM

### Community 122 - "counter/me/page.tsx"
Cohesion: 0.12
Nodes (22): dynamic, MePage(), metadata, GLYPH, INK_HEX, INK_LIGHT, TAG_FACE, PersonVM (+14 more)

### Community 123 - "reports/page.tsx"
Cohesion: 0.29
Nodes (8): dynamic, metadata, ReportsRoom(), rangeOf(), RANGES, ViewKey, viewOf(), VIEWS

### Community 124 - "StaffNotes.ts"
Cohesion: 0.29
Nodes (8): isStaff(), publishedOrStaff(), ownMarks(), readMine(), StaffNoteMarks, StaffNotes, NOTE_DETAIL_MAX, NOTE_TEXT_MAX

### Community 125 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), weekday, slugify()

### Community 126 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 127 - "کار تیمی (Team workflow guide)"
Cohesion: 0.24
Nodes (7): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), کار تیمی (Team workflow guide), graphify setup (uv tool install graphifyy, graphify hook install merge driver), Shared hot-spot files (coordinate before editing)

### Community 128 - "sfx.ts"
Cohesion: 0.44
Nodes (8): audio(), beep(), clack(), click(), dialPulses(), dialTone(), lift(), tone()

### Community 129 - "ref_vitest"
Cohesion: 0.29
Nodes (4): getMenu, fakeReq(), revalidateSite, runAfterChange()

### Community 130 - "SailNav.tsx"
Cohesion: 0.18
Nodes (11): CARD_EVENT, CardHint, readCardHint(), CardStamp(), HeaderShell(), Move, MOVES, SailNav() (+3 more)

### Community 133 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 137 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 158 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 159 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 160 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 161 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 162 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 164 - "demo-voices.ts"
Cohesion: 0.12
Nodes (13): Demo, DEMOS, dirname, hum(), ref(), run(), vite-tsconfig-paths, brand (+5 more)

### Community 165 - "games.spec.ts"
Cohesion: 0.33
Nodes (3): codes, phone(), tag

### Community 166 - "ref_node_crypto"
Cohesion: 0.33
Nodes (3): qrcode, bytes, require

### Community 167 - "engine/collections.ts"
Cohesion: 0.50
Nodes (3): closed, EngineLog, EngineRoom

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1045 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **34 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Gramophone.tsx`, `SailNav.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `Stats.tsx`, `TicketBooth.tsx`, `passes.ts`, `WritingDesk.tsx`, `useToast`, `PhoneCorner.tsx`, `HarborHero.tsx`, `ItemCard.tsx`, `counter/actions.ts`, `seo.ts`, `[locale]/layout.tsx`, `ItemSheet.tsx`, `react`, `fonts.ts`, `menu/queries.ts`, `MenuExperience.tsx`, `counter/layout.tsx`, `counter/actions.ts`, `menu/constants.ts`, `MenuDesk.tsx`, `InstagramShelf.tsx`, `VoiceRecorder.tsx`, `security.ts`, `server-only`, `web/package.json`, `WaysTable.tsx`, `menu/route.ts`, `counter/page.tsx`, `ShopWindow.tsx`, `surveys/queries.ts`, `counter/page.tsx`, `tasks/actions.ts`, `Tapes.tsx`, `next.config.ts`, `SurveyRunner.tsx`, `(payload)/layout.tsx`, `views.tsx`, `SectionGate.tsx`, `notes.ts`, `state.ts`, `serverErrors.ts`, `RecordFlow.tsx`, `server-only`, `[locale]/games/page.tsx`, `track`, `engine/server.ts`, `DieCard.tsx`, `HourPicks.tsx`, `SeasonFeature.tsx`, `counter/me/page.tsx`, `reports/page.tsx`?**
  _High betweenness centrality (0.219) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `reports/data.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1380952380952381 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Gramophone.tsx`, `Booth.tsx`, `SailNav.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `Stats.tsx`, `HallView.tsx`, `TicketBooth.tsx`, `home/data.ts`, `PageLoading.tsx`, `WritingDesk.tsx`, `useToast`, `PhoneCorner.tsx`, `HarborHero.tsx`, `ItemCard.tsx`, `counter/actions.ts`, `PricesRoom.tsx`, `[locale]/layout.tsx`, `ItemSheet.tsx`, `SheetSwipe.tsx`, `MenuExperience.tsx`, `player.ts`, `counter/layout.tsx`, `counter/actions.ts`, `menu/constants.ts`, `trayStore.ts`, `surveys-and-seo.test.ts`, `Browse.tsx`, `MenuDesk.tsx`, `TodayBoard.tsx`, `VoiceRecorder.tsx`, `next`, `kit.tsx`, `web/package.json`, `WaysTable.tsx`, `counter/page.tsx`, `ShopWindow.tsx`, `games.ts`, `tasks/actions.ts`, `faNum`, `Insights.tsx`, `Tapes.tsx`, `SurveyRunner.tsx`, `(payload)/layout.tsx`, `views.tsx`, `notes.ts`, `toFaDigits`, `RecordFlow.tsx`, `server-only`, `track`, `engine/server.ts`, `DieCard.tsx`, `SignboardRoom.tsx`, `HourPicks.tsx`, `useHall.ts`, `SeasonFeature.tsx`, `counter/me/page.tsx`, `SurveyResults.tsx`?**
  _High betweenness centrality (0.158) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12222222222222222 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `reports/data.ts`, `Booth.tsx`, `MusicRoom.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `TicketBooth.tsx`, `home/data.ts`, `passes.ts`, `WritingDesk.tsx`, `HarborHero.tsx`, `counter/actions.ts`, `PricesRoom.tsx`, `seo.ts`, `menu/queries.ts`, `Browse.tsx`, `InstagramShelf.tsx`, `next`, `security.ts`, `server-only`, `counter/page.tsx`, `ShopWindow.tsx`, `surveys/queries.ts`, `tasks/actions.ts`, `notes.ts`, `surveys/data.ts`, `server-only`, `engine/server.ts`, `watch.ts`, `SignboardRoom.tsx`, `counter/me/page.tsx`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._