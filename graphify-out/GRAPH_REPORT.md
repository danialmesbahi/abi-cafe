# Graph Report - Abi Cafe  (2026-11-11)

## Corpus Check
- 609 files · ~369,059 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 96 file(s) not represented in the graph (top: .css 83, (none) 8, .example 2)

## Summary
- 3920 nodes · 11370 edges · 202 communities (151 shown, 51 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 122 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e568561e`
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
- json
- dependencies
- HallView.tsx
- server-only
- sms.ts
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
- [locale]/menu/page.tsx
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
- TabCard.tsx
- Voices.ts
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
- PhoneCorner.tsx
- contracts/package.json
- compilerOptions
- HomeInstall.tsx
- 20261102_233200_v28_new_drinks.ts
- session.ts
- Surveys.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- 20261031_015100_v26_cup_layers.ts
- FrameGate.tsx
- web/package.json
- state.ts
- tehranDate
- PhoneCorner.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- counter/page.tsx
- views.tsx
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
- [locale]/page.tsx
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
- KeyBoard.tsx
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- boot.ts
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
- games/actions.ts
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
- InstagramShelf.tsx
- read.mjs
- members.ts
- dependencies
- card.ts
- tables/data.ts
- tables/limits.ts
- Booth
- Shelves.tsx
- parseReader
- phone.cjs
- persianText.ts
- import-music.ts
- SurveyResults.tsx
- @payloadcms/db-postgres
- migrations/index.ts
- fonts.ts
- SheetSwipe.tsx
- serverErrors.ts
- 20261110_140000_v39_dinner_items.ts
- tokens/src/index.ts
- watch.ts
- Never invent café facts (prices, address, hours)
- demo-voices.ts
- notes.ts
- members.spec.ts
- codes.ts
- SeasonLayer.tsx
- Postmark.tsx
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
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md

## Import Cycles
- None detected.

## Communities (202 total, 51 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.08
Nodes (47): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+39 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.10
Nodes (38): formatDuration(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton() (+30 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.08
Nodes (38): envFile, [model = 'gemini-3.8-flash-tts', voice = 'Zephyr'], ones, out, root, tables(), takes, tens (+30 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.06
Nodes (62): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+54 more)

### Community 5 - "members/server.ts"
Cohesion: 0.10
Nodes (32): dynamic, POST(), renewCode(), withCardCode(), codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf() (+24 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.07
Nodes (88): getPayloadClient, logoutAction(), revokePassAction(), saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction() (+80 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (28): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), MediaLike, formatDate() (+20 more)

### Community 8 - "Hero.tsx"
Cohesion: 0.16
Nodes (22): CardFront(), Ceremony(), story(), load(), saveStory(), storyBlob(), CharacterFace(), CodeSheet() (+14 more)

### Community 9 - "json"
Cohesion: 0.17
Nodes (39): dynamic, MISSES, POST(), POST(), POST(), dynamic, GET(), DELETE() (+31 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.14
Nodes (21): Invite, GameGlyph(), clock, CLOSED, Countdown(), dayKey, HallView(), LineDot() (+13 more)

### Community 12 - "server-only"
Cohesion: 0.16
Nodes (18): at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip(), QrGlyph(), Showcase() (+10 more)

### Community 13 - "sms.ts"
Cohesion: 0.20
Nodes (8): dynamic, MISSES, dev, localPreview(), smsDriver, load(), prod, memberVerifySchema

### Community 14 - "TableRoom.tsx"
Cohesion: 0.15
Nodes (20): CallDutySheet(), CopyGlyph(), dayOf(), Dossier(), block(), rename(), Filter, FILTERS (+12 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.12
Nodes (22): guardFields(), allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField(), userOf() (+14 more)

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
Nodes (29): metadata, RecordPage(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+21 more)

### Community 20 - "notes.ts"
Cohesion: 0.11
Nodes (22): Body(), ForYou(), mark(), Avatar(), Toast, useToast(), markNoteAction(), Kind (+14 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.23
Nodes (10): HarborHero(), HERO_ART, Daypart, daypartNow(), DAYPARTS, cx(), Key(), MenuKey() (+2 more)

### Community 22 - "Posts.ts"
Cohesion: 0.13
Nodes (15): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+7 more)

### Community 23 - "ranks.ts"
Cohesion: 0.12
Nodes (35): seatsNow(), stampRules(), addDays(), blockingMissions(), cleanRules(), counted(), dealSeats(), DEFAULT_MISSIONS (+27 more)

### Community 24 - "games/package.json"
Cohesion: 0.07
Nodes (28): description, devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest, @colyseus/sdk (+20 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (34): PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices, roundTo() (+26 more)

### Community 26 - "[locale]/menu/page.tsx"
Cohesion: 0.07
Nodes (60): cardFor(), robots(), AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams() (+52 more)

### Community 27 - "kit.tsx"
Cohesion: 0.13
Nodes (15): LoginResult, PasswordResult, Eye(), JsFlag(), LockIcon(), NewLockIcon(), NightField(), PasswordInput() (+7 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.06
Nodes (53): toFaDigits(), Bean(), Cube(), CupDiagram(), ING, Steam(), TasteMeter(), useDragRail() (+45 more)

### Community 29 - "MenuExperience.tsx"
Cohesion: 0.05
Nodes (67): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, Answer (+59 more)

### Community 30 - "formatPrice"
Cohesion: 0.10
Nodes (40): formatPrice(), lockScroll(), unlockScroll(), ChoiceGroupVM, ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable (+32 more)

### Community 31 - "Hall.ts"
Cohesion: 0.15
Nodes (12): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+4 more)

### Community 32 - "instagram-avatar.cjs"
Cohesion: 0.29
Nodes (7): fs, out(), reach(), sharp, svg(), T, whale()

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (13): CLAUDE.md (project instructions for Claude), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), packages/contracts (zod schemas + zod-free constants), packages/tokens (colour/type/space/motion tokens), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+5 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "SurveyRunner.tsx"
Cohesion: 0.20
Nodes (15): FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer() (+7 more)

### Community 36 - "[locale]/layout.tsx"
Cohesion: 0.13
Nodes (19): generateMetadata(), SiteLayout(), viewport, defaultLocale, isLocale(), Locale, localeMeta, locales (+11 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.20
Nodes (16): GET(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramPostKind, isPostId(), KINDS (+8 more)

### Community 38 - "counter/layout.tsx"
Cohesion: 0.21
Nodes (11): CounterLayout(), metadata, viewport, swUrl(), AppFeel(), isWords(), KeyMagnet(), busy() (+3 more)

### Community 39 - "TabCard.tsx"
Cohesion: 0.17
Nodes (19): daysBetween(), AboutTarget, CardAbout(), Glyph, GlyphName, dayOf(), onDay(), relDay() (+11 more)

### Community 40 - "Voices.ts"
Cohesion: 0.12
Nodes (16): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+8 more)

### Community 41 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (17): dynamic, dynamic, dynamic, ANALYTICS_EVENTS, analyticsEventSchema, answerValueSchema, GuestNameInput, memberCodeSchema (+9 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "counter/actions.ts"
Cohesion: 0.20
Nodes (23): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+15 more)

### Community 44 - "views.tsx"
Cohesion: 0.14
Nodes (19): Desk, DeskCategory, HOURS, QUARTERS, TimePick(), BadgesView(), clamp(), Drag (+11 more)

### Community 45 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (45): roomScrollBack(), roomScrollTo(), roomScrollY(), Dropdown(), Option, usePhone(), blank(), CategoryEditor() (+37 more)

### Community 47 - "TodayBoard.tsx"
Cohesion: 0.12
Nodes (22): faMoney(), Sheet(), MoneyInput(), Board, BoardItem, AnnounceSheet(), Entry, Group (+14 more)

### Community 48 - "getMenu"
Cohesion: 0.19
Nodes (13): ensureEngine(), guestMode(), guestModeNow(), snapshot, config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS (+5 more)

### Community 49 - "keys.ts"
Cohesion: 0.09
Nodes (28): ClosedRoom(), dynamic, metadata, rank(), RING_ORDER, ROOMS, cardsShut(), offKeys() (+20 more)

### Community 50 - "next"
Cohesion: 0.07
Nodes (56): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+48 more)

### Community 51 - "PhoneCorner.tsx"
Cohesion: 0.13
Nodes (23): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+15 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "HomeInstall.tsx"
Cohesion: 0.20
Nodes (10): clock(), HomeInstall(), InstallApp(), LABEL, InstallPrompt, InstallState, subs, subscribe() (+2 more)

### Community 56 - "session.ts"
Cohesion: 0.09
Nodes (43): dynamic, metadata, TodayRoom(), asMedia(), ORIGIN, relativeUrl(), tehranDate(), tehranDayLine() (+35 more)

### Community 57 - "Surveys.ts"
Cohesion: 0.15
Nodes (12): formatSlug(), slugField(), slugify(), Authors, group, JournalCategories, Tags, common (+4 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.17
Nodes (19): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+11 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "FrameGate.tsx"
Cohesion: 0.17
Nodes (11): badgesAction(), ago(), CallAlerts(), sleep(), Voice, BadgeContext, Badges, FrameGate() (+3 more)

### Community 61 - "web/package.json"
Cohesion: 0.08
Nodes (23): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+15 more)

### Community 62 - "state.ts"
Cohesion: 0.27
Nodes (9): CounterMode, GuestMode, Modes, Section, counterModeNow(), G, keysIn(), modesNow() (+1 more)

### Community 63 - "tehranDate"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "PhoneCorner.tsx"
Cohesion: 0.10
Nodes (37): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, Stage() (+29 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "counter/page.tsx"
Cohesion: 0.16
Nodes (14): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+6 more)

### Community 67 - "views.tsx"
Cohesion: 0.12
Nodes (40): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+32 more)

### Community 68 - "matchScore"
Cohesion: 0.13
Nodes (21): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Findable, findVoices() (+13 more)

### Community 69 - "TabSettings.tsx"
Cohesion: 0.12
Nodes (22): setChoice(), openPhoto(), PhotoCrop(), Source, FaceGrid(), ProfileForm(), save(), sendProfile() (+14 more)

### Community 70 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 71 - "StaffNotes.ts"
Cohesion: 0.19
Nodes (10): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes (+2 more)

### Community 72 - "security.ts"
Cohesion: 0.10
Nodes (32): dynamic, dynamic, dynamic, GET(), PURPOSES, downsample(), dynamic, maxDuration (+24 more)

### Community 73 - "README.md"
Cohesion: 0.22
Nodes (8): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), کار تیمی (Team workflow guide), graphify setup (uv tool install graphifyy, graphify hook install merge driver), Shared hot-spot files (coordinate before editing), allowedDevOrigins for phone testing on LAN

### Community 74 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "Composer.tsx"
Cohesion: 0.09
Nodes (38): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+30 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.07
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "json"
Cohesion: 0.16
Nodes (24): dynamic, GET(), dynamic, GET(), acceptCall(), AcceptResult, alone(), bump() (+16 more)

### Community 80 - "Tapes.tsx"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "surveys/queries.ts"
Cohesion: 0.31
Nodes (8): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys(), getSurveyBySlug(), isSurveyOpen(), toPublicSurvey()

### Community 83 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.14
Nodes (14): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), DailyStats (nightly rollup of raw events), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger) (+6 more)

### Community 84 - "[locale]/page.tsx"
Cohesion: 0.08
Nodes (29): GET(), revalidate, GET(), revalidate, generateMetadata(), HomePage(), revalidate, everything() (+21 more)

### Community 85 - "SailNav.tsx"
Cohesion: 0.21
Nodes (10): useSitePath(), AnalyticsTracker(), setSource(), HeaderShell(), Move, MOVES, SailNav(), SiteHeader() (+2 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "Rail.tsx"
Cohesion: 0.19
Nodes (16): dynamic, LoginPage(), metadata, safeNext(), useBadges(), Now, nowInTehran(), onHover (+8 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SiteFooter.tsx"
Cohesion: 0.20
Nodes (15): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+7 more)

### Community 91 - "Hall.ts"
Cohesion: 0.16
Nodes (9): clear(), Guest, GuestT, Hall, HallState, GAMES, isReadyGame(), GuestClaims (+1 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.14
Nodes (14): manifest(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout() (+6 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "TableBell.tsx"
Cohesion: 0.21
Nodes (13): noteSitting(), openTableSitting(), SITTING_EVENT, sittingUntil(), GuestCall, GuestTable, Line(), post() (+5 more)

### Community 96 - "[locale]/menu/page.tsx"
Cohesion: 0.10
Nodes (23): asset(), Card, drawable(), GET(), Words(), dual(), FORMS, joins() (+15 more)

### Community 97 - "games.ts"
Cohesion: 0.16
Nodes (16): claim(), Door(), go(), ERRORS, GuestPass, Naming(), avatarOf(), AVATARS (+8 more)

### Community 98 - "passes.ts"
Cohesion: 0.11
Nodes (24): token(), until(), wait(), dynamic, dynamic, GET(), Claim, claimPass() (+16 more)

### Community 99 - "ShopWindow.tsx"
Cohesion: 0.18
Nodes (18): Pick, Shelf, Window, glide(), PageMap(), Part, sectionLabel(), Status (+10 more)

### Community 100 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (21): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+13 more)

### Community 101 - "engine/server.ts"
Cohesion: 0.20
Nodes (18): currentSessionId(), DEFAULT_MODES, device(), engineConfigured(), engineOwner(), engineSession(), log(), OWNER() (+10 more)

### Community 102 - "ProfileHome.tsx"
Cohesion: 0.12
Nodes (19): Loading(), LedgerLine, Moment, isTab(), Last, ProfileHome(), go(), keys() (+11 more)

### Community 103 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 104 - "VoiceRecorder.tsx"
Cohesion: 0.20
Nodes (17): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+9 more)

### Community 107 - "KeyBoard.tsx"
Cohesion: 0.27
Nodes (15): KeyChip(), Face(), KeyBoard(), label(), NewPersonSheet(), ordered(), PersonSheet(), PersonVM (+7 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.14
Nodes (19): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+11 more)

### Community 110 - "boot.ts"
Cohesion: 0.40
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 111 - "payload.config.ts"
Cohesion: 0.06
Nodes (29): Item, MEALS, AnalyticsEvents, closed, EngineLog, EngineRoom, GamePasses, notifyVoiceTask (+21 more)

### Community 112 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (36): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+28 more)

### Community 116 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 117 - "@playwright/test"
Cohesion: 0.06
Nodes (15): [path = '/', name = 'page'], pages, stamp, OWNED, codes, phone(), tag, adminApi() (+7 more)

### Community 118 - "engine/page.tsx"
Cohesion: 0.18
Nodes (11): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+3 more)

### Community 119 - "Architecture doc"
Cohesion: 0.16
Nodes (10): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks) (+2 more)

### Community 120 - "surveys/data.ts"
Cohesion: 0.16
Nodes (18): aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow, responsesToCsv(), StoredQuestion, toQuestionShapes() (+10 more)

### Community 121 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 122 - "games/actions.ts"
Cohesion: 0.27
Nodes (13): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, joinBase() (+5 more)

### Community 123 - "theme.ts"
Cohesion: 0.25
Nodes (8): applyMode(), MODE_BAR, MODE_CHOICES, MODE_KEY, MODE_SCRIPT, ModeChoice, resolve(), ThemeMode()

### Community 124 - "points/actions.ts"
Cohesion: 0.10
Nodes (43): cardOf(), findCardAction(), FoundCard, MemberDoc, printDoneAction(), renewCardAction(), RULE_LIMITS, saveRulesAction() (+35 more)

### Community 125 - "persian.ts"
Cohesion: 0.18
Nodes (11): metadata, revalidate, SurveysPage(), ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt (+3 more)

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
Cohesion: 0.25
Nodes (11): dynamic, MePage(), metadata, ExitIcon(), Leave(), LogoutKey(), NameEditor(), PenIcon() (+3 more)

### Community 132 - "track"
Cohesion: 0.25
Nodes (11): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+3 more)

### Community 133 - "ref_path"
Cohesion: 0.07
Nodes (17): DRAWN, vite-tsconfig-paths, brand, fs, out, path, sharp, waves (+9 more)

### Community 137 - "menu/queries.ts"
Cohesion: 0.08
Nodes (30): SkinPicker(), EMBLEM_ART, EMBLEMS, HOUR_RE, Ingredient, Ink, INKS, MEALS (+22 more)

### Community 138 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 139 - "read.mjs"
Cohesion: 0.17
Nodes (12): { chromium, devices }, captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main() (+4 more)

### Community 140 - "members.ts"
Cohesion: 0.08
Nodes (32): dynamic, MePage(), metadata, TAB_IDS, announceCard(), CARD_EVENT, CardHint, readCardHint() (+24 more)

### Community 142 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 143 - "card.ts"
Cohesion: 0.09
Nodes (36): formatNumber(), activityOf(), CardFields, Drizzle, faceDay(), factsOf(), Gate, isLive() (+28 more)

### Community 144 - "tables/data.ts"
Cohesion: 0.22
Nodes (12): Drizzle, getTables(), qrSvg(), Row, Table, TablesBoard, tableUrl(), callDuties() (+4 more)

### Community 146 - "tables/limits.ts"
Cohesion: 0.20
Nodes (8): CALL_REASON_KEYS, CALL_REASONS, CallState, CODE_RE, STATE_LABEL, TABLE_NAME_MAX, TABLE_SESSION_MS, TABLE_STATES

### Community 147 - "Booth"
Cohesion: 0.22
Nodes (8): Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo(), byDay()

### Community 148 - "Shelves.tsx"
Cohesion: 0.27
Nodes (8): DeskItem, DeskShelf, fresh(), newOption(), ShelvesView(), pick(), remove(), save()

### Community 150 - "parseReader"
Cohesion: 0.28
Nodes (6): count(), InstagramFeed, parseReader(), shortCaption(), INSTAGRAM_SAMPLE, post()

### Community 151 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 152 - "persianText.ts"
Cohesion: 0.52
Nodes (6): cleanFa(), clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 153 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 154 - "SurveyResults.tsx"
Cohesion: 0.21
Nodes (9): NoteSurvey, Bar(), fa(), MOOD_FA, SurveyResults(), SurveyResults, ACTIONS, VoiceDoc (+1 more)

### Community 158 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 161 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 166 - "20261110_140000_v39_dinner_items.ts"
Cohesion: 0.40
Nodes (4): addDinnerItems(), ITEMS, REPRICE, up()

### Community 167 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 169 - "watch.ts"
Cohesion: 0.50
Nodes (4): Drizzle, getWatch(), num(), Row

### Community 173 - "demo-voices.ts"
Cohesion: 0.18
Nodes (10): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+2 more)

### Community 178 - "notes.ts"
Cohesion: 0.31
Nodes (9): TAG_FACE, photoOf(), dayFor(), getTasksBoard(), idOf(), namesOf(), NoteKind, notesForMe() (+1 more)

### Community 182 - "members.spec.ts"
Cohesion: 0.32
Nodes (3): axe(), getCard(), latin()

### Community 184 - "codes.ts"
Cohesion: 0.24
Nodes (9): deviceOf(), dynamic, POST(), cachedStates(), keepStates(), attribute(), tableStates(), states (+1 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1204 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **51 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Stats.tsx`, `Gramophone.tsx`, `counter/me/page.tsx`, `track`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `Hero.tsx`, `members/server.ts`, `InstagramShelf.tsx`, `members.ts`, `server-only`, `TableRoom.tsx`, `WritingDesk.tsx`, `RecordFlow.tsx`, `[locale]/page.tsx`, `[locale]/menu/page.tsx`, `kit.tsx`, `ItemSheet.tsx`, `MenuExperience.tsx`, `fonts.ts`, `formatPrice`, `SurveyRunner.tsx`, `[locale]/layout.tsx`, `serverErrors.ts`, `counter/layout.tsx`, `TabCard.tsx`, `counter/actions.ts`, `views.tsx`, `MenuDesk.tsx`, `getMenu`, `keys.ts`, `PhoneCorner.tsx`, `session.ts`, `FrameGate.tsx`, `web/package.json`, `tehranDate`, `PhoneCorner.tsx`, `counter/page.tsx`, `TabSettings.tsx`, `security.ts`, `Composer.tsx`, `next.config.ts`, `surveys/queries.ts`, `[locale]/page.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `Rail.tsx`, `SiteFooter.tsx`, `SectionGate.tsx`, `[locale]/menu/page.tsx`, `passes.ts`, `ShopWindow.tsx`, `EngineRoom.tsx`, `engine/server.ts`, `ProfileHome.tsx`, `VoiceRecorder.tsx`, `KeyBoard.tsx`, `[locale]/games/page.tsx`, `WaysTable.tsx`, `engine/page.tsx`, `games/actions.ts`, `points/actions.ts`, `persian.ts`, `LiveRefresh.tsx`?**
  _High betweenness centrality (0.224) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Stats.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08470588235294117 - nodes in this community are weakly interconnected._
- **Why does `react` connect `kit.tsx` to `Stats.tsx`, `Gramophone.tsx`, `counter/me/page.tsx`, `Booth.tsx`, `track`, `MusicRoom.tsx`, `journal/[slug]/page.tsx`, `Hero.tsx`, `HallView.tsx`, `server-only`, `members.ts`, `TableRoom.tsx`, `WritingDesk.tsx`, `tables/limits.ts`, `notes.ts`, `Shelves.tsx`, `[locale]/page.tsx`, `RecordFlow.tsx`, `PricesRoom.tsx`, `[locale]/menu/page.tsx`, `SurveyResults.tsx`, `ItemSheet.tsx`, `MenuExperience.tsx`, `formatPrice`, `SheetSwipe.tsx`, `SurveyRunner.tsx`, `[locale]/layout.tsx`, `counter/layout.tsx`, `trayStore.ts`, `counter/actions.ts`, `views.tsx`, `MenuDesk.tsx`, `TodayBoard.tsx`, `next`, `PhoneCorner.tsx`, `HomeInstall.tsx`, `session.ts`, `SeasonLayer.tsx`, `FrameGate.tsx`, `web/package.json`, `Postmark.tsx`, `PhoneCorner.tsx`, `TabSettings.tsx`, `Composer.tsx`, `Insights.tsx`, `[locale]/page.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `Rail.tsx`, `SiteFooter.tsx`, `TableBell.tsx`, `[locale]/menu/page.tsx`, `games.ts`, `ShopWindow.tsx`, `EngineRoom.tsx`, `ProfileHome.tsx`, `VoiceRecorder.tsx`, `KeyBoard.tsx`, `SignboardRoom.tsx`, `WaysTable.tsx`, `engine/page.tsx`, `DoozTable.tsx`, `theme.ts`, `points/actions.ts`, `LiveRefresh.tsx`?**
  _High betweenness centrality (0.107) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `@payloadcms/db-postgres` connect `@payloadcms/db-postgres` to `Stats.tsx`, `cardCode.ts`, `ref_path`, `card.ts`, `tables/data.ts`, `20261006_192307_v12_voice_moods.ts`, `20260929_223055_initial.ts`, `migrations/index.ts`, `20260930_015645_v2_music.ts`, `20261001_224607_v3_staff_keys.ts`, `20261101_002201_v27a_tables_key.ts`, `20261020_225353_v23_card_skins.ts`, `20261004_151351_v7_voice_photos.ts`, `20261004_164725_v8_staff_photos.ts`, `20261110_140000_v39_dinner_items.ts`, `20261005_022113_v10_about_faq.ts`, `watch.ts`, `20261013_041521_v16_staff_notes.ts`, `20261013_041522_v17_tasks_key.ts`, `20261013_055625_v19_watch_events.ts`, `20261016_150125_v20_voice_listens.ts`, `20261002_131854_v4_counter_rooms.ts`, `20261017_221037_v22_instagram_abicafebar.ts`, `20261017_162618_v22_track_duration.ts`, `20261102_233138_v28a_drink_ingredients.ts`, `20261108_142916_v30_member_points.ts`, `20261102_233200_v28_new_drinks.ts`, `20261108_142917_v30a_points_key.ts`, `20261013_053221_v18_engine_room.ts`, `20261031_015100_v26_cup_layers.ts`, `20261108_151803_v31_member_links.ts`, `web/package.json`, `20261028_010023_v24_voice_photo_shown.ts`, `20261109_174616_v37_unlocked_tier.ts`, `20261003_212156_v6_home_sections.ts`, `20261004_191816_v9_menu_meals.ts`, `20261006_065057_v11_web_vitals.ts`, `20261007_015741_v15_members.ts`, `20261017_080213_v21_home_instagram.ts`, `20261029_115200_v25a_menu_emblems_tags.ts`, `20261108_170451_v33_table_calls.ts`, `20261109_172630_v36_card_missions.ts`, `20261109_175952_member_theme.ts`, `20261110_105248_v38_tax_percent.ts`, `Insights.tsx`, `seed.ts`, `payload.config.ts`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._