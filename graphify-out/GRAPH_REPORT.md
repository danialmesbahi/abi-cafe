# Graph Report - Abi Cafe  (2026-10-31)

## Corpus Check
- 523 files · ~316,626 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 89 file(s) not represented in the graph (top: .css 76, (none) 8, .example 2)

## Summary
- 3351 nodes · 9419 edges · 175 communities (138 shown, 37 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 108 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e809f2d8`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- menu/[slug]/page.tsx
- Gramophone.tsx
- Booth.tsx
- instagramFeed.ts
- MusicRoom.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SiteFooter.tsx
- useToast
- dependencies
- HallView.tsx
- TicketBooth.tsx
- home/data.ts
- ref_vitest
- counter/actions.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- useToast
- find.ts
- HarborHero.tsx
- ItemCard.tsx
- KeyBoard.tsx
- games/package.json
- PricesRoom.tsx
- [slug]/page/[n]/page.tsx
- config.ts
- ItemSheet.tsx
- scripts
- formatPrice
- Hall.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- PhoneCorner.tsx
- Stats.tsx
- instagramFeed.ts
- surveys/queries.ts
- counter/actions.ts
- menu/queries.ts
- keys.ts
- trayStore.ts
- DieCard.tsx
- Tapes.tsx
- VoiceRecorder.tsx
- MenuDesk.tsx
- faNum
- InstagramShelf.tsx
- HourPicks.tsx
- next
- session.ts
- contracts/package.json
- compilerOptions
- EngineRoom.tsx
- security.ts
- seed.ts
- route.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- src/constants.ts
- ipad.cjs
- web/package.json
- WaysTable.tsx
- menu/route.ts
- counter/page.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Posts.ts
- ShopWindow.tsx
- Voices.ts
- SurveyRunner.tsx
- site.ts
- Browse.tsx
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
- devDependencies
- instagram.ts
- jalali.ts
- contracts/src/index.ts
- (payload)/layout.tsx
- views.tsx
- setup-password.sh
- tokens/package.json
- realMenu.ts
- Hall.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- notes.ts
- skins.ts
- @payloadcms/db-postgres
- state.ts
- payload
- surveys/data.ts
- [locale]/layout.tsx
- serverErrors.ts
- RecordFlow.tsx
- llms.ts
- AGENTS.md
- track
- سرور آنلاین سایت (در حال ساخت)
- demo-voices.ts
- watch.ts
- passes.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- SignboardRoom.tsx
- install.sh
- tasks/actions.ts
- @playwright/test
- counter/layout.tsx
- Architecture doc
- payload.ts
- counter/me/page.tsx
- Booth
- [locale]/games/page.tsx
- read.mjs
- SurveyResults.tsx
- کار تیمی (Team workflow guide)
- sfx.ts
- holds
- SailNav.tsx
- install-git-hooks.sh
- inkCenter.ts
- Three-stamp login sheet (phone, code, name/face)
- cdn-mode.sh
- engine-setup.sh
- fonts.ts
- migrations/index.ts
- keys/page.tsx
- state.ts
- counter-music.spec.ts
- persianText.ts
- voice.spec.ts
- Morning daily job (archive board, expire sold-out, roll up stats)
- app-icon.cjs
- Dooz
- phone.cjs
- engine/server.ts
- tokens/src/index.ts
- shot.mjs
- Never invent café facts (prices, address, hours)
- SheetSwipe.tsx
- dependencies
- scripts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 164 edges
2. `next` - 130 edges
3. `toFaDigits()` - 117 edges
4. `react` - 107 edges
5. `faNum()` - 71 edges
6. `actor()` - 64 edges
7. `say()` - 59 edges
8. `payload` - 45 edges
9. `MenuDesk()` - 43 edges
10. `server-only` - 38 edges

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

## Communities (175 total, 37 thin omitted)

### Community 0 - "menu/[slug]/page.tsx"
Cohesion: 0.15
Nodes (23): generateMetadata(), generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate (+15 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.11
Nodes (34): RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton(), Tab (+26 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.12
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.06
Nodes (62): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+54 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (38): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+30 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.11
Nodes (52): generateStaticParams(), getPayloadClient, logoutAction(), saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction() (+44 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.08
Nodes (37): ArticlePage(), authorLd(), generateMetadata(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN (+29 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.10
Nodes (27): tehranDayLine(), clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant() (+19 more)

### Community 9 - "useToast"
Cohesion: 0.22
Nodes (13): dynamic, MePage(), metadata, ExitIcon(), Leave(), LogoutKey(), NameEditor(), PenIcon() (+5 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.11
Nodes (29): centre(), DoozState, DoozTable(), Player, Tag(), GuestPass, GameGlyph(), MarkO() (+21 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (33): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+25 more)

### Community 13 - "home/data.ts"
Cohesion: 0.11
Nodes (37): addMonths(), daysBetween(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), monthsRange(), toJalali(), tehranDate() (+29 more)

### Community 14 - "ref_vitest"
Cohesion: 0.29
Nodes (4): getMenu, fakeReq(), revalidateSite, runAfterChange()

### Community 15 - "counter/actions.ts"
Cohesion: 0.18
Nodes (24): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+16 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (18): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+10 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (34): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+26 more)

### Community 19 - "useToast"
Cohesion: 0.08
Nodes (32): dynamic, MePage(), metadata, claim(), Door(), go(), ERRORS, announceCard() (+24 more)

### Community 20 - "find.ts"
Cohesion: 0.24
Nodes (9): Findable, findVoices(), hayOf(), hays, onShelf(), Shelf, shelfCounts(), SHELVES (+1 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.10
Nodes (22): generateMetadata(), HomePage(), revalidate, formatDate(), PostCard(), EMBLEM_ART, getRecords(), HarborHero() (+14 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.15
Nodes (20): beans(), ItemCard, Card(), houseCardClass, seasonCardClass, SeasonDress(), SeasonFeature(), SeasonLeft() (+12 more)

### Community 23 - "KeyBoard.tsx"
Cohesion: 0.23
Nodes (16): Face(), KeyBoard(), label(), NewPersonSheet(), ordered(), PersonSheet(), PersonVM, roleOf() (+8 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.05
Nodes (61): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), searchKey(), toLatinDigits() (+53 more)

### Community 26 - "[slug]/page/[n]/page.tsx"
Cohesion: 0.19
Nodes (16): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, JournalPage(), metadata (+8 more)

### Community 27 - "config.ts"
Cohesion: 0.22
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (25): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+17 more)

### Community 29 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 30 - "formatPrice"
Cohesion: 0.20
Nodes (16): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+8 more)

### Community 31 - "Hall.ts"
Cohesion: 0.29
Nodes (8): DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark, winningLine()

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.07
Nodes (48): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+40 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (12): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+4 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "PhoneCorner.tsx"
Cohesion: 0.11
Nodes (30): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+22 more)

### Community 36 - "Stats.tsx"
Cohesion: 0.08
Nodes (48): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+40 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "surveys/queries.ts"
Cohesion: 0.18
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 39 - "counter/actions.ts"
Cohesion: 0.13
Nodes (15): LoginResult, PasswordResult, Eye(), JsFlag(), LockIcon(), NewLockIcon(), NightField(), PasswordInput() (+7 more)

### Community 40 - "menu/queries.ts"
Cohesion: 0.12
Nodes (20): ChoiceGroupVM, SeasonPick, Menu, DietTag, HOUR_RE, Ingredient, Ink, Meal (+12 more)

### Community 41 - "keys.ts"
Cohesion: 0.17
Nodes (18): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), guardFields(), Door, waitingVoices(), rank(), Room, ROOMS, roomsOf() (+10 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.19
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "DieCard.tsx"
Cohesion: 0.29
Nodes (7): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS

### Community 44 - "Tapes.tsx"
Cohesion: 0.11
Nodes (28): formatDayMonth(), START, PhotoView(), seekVoice, setVoiceSteps(), Stage(), DECK_LIGHT, DECK_WINDOW (+20 more)

### Community 45 - "VoiceRecorder.tsx"
Cohesion: 0.19
Nodes (17): analyse(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial(), Take (+9 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (63): toFaDigits(), roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), DeskItem, DeskShelf, Dropdown() (+55 more)

### Community 47 - "faNum"
Cohesion: 0.11
Nodes (25): SignView(), setAnnouncementAction(), setOptionOutAction(), setOutAction(), setSpecialAction(), Board, BoardItem, AnnounceSheet() (+17 more)

### Community 48 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 49 - "HourPicks.tsx"
Cohesion: 0.17
Nodes (9): HourGlyph(), HourPicks(), beans(), ItemRow, Daypart, LAYERS, TABLE_CUP, ChalkNote() (+1 more)

### Community 50 - "next"
Cohesion: 0.08
Nodes (41): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+33 more)

### Community 51 - "session.ts"
Cohesion: 0.19
Nodes (15): dynamic, JournalRoom(), metadata, dynamic, metadata, MusicPage(), getWritingDesk(), idOf() (+7 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "EngineRoom.tsx"
Cohesion: 0.11
Nodes (29): manifest(), lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT (+21 more)

### Community 55 - "security.ts"
Cohesion: 0.10
Nodes (49): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+41 more)

### Community 56 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), run() (+5 more)

### Community 57 - "route.tsx"
Cohesion: 0.11
Nodes (24): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+16 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (16): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

### Community 59 - "src/constants.ts"
Cohesion: 0.11
Nodes (17): AnalyticsEvents, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+9 more)

### Community 60 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.15
Nodes (20): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+12 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.18
Nodes (17): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+9 more)

### Community 64 - "counter/page.tsx"
Cohesion: 0.15
Nodes (23): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+15 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Posts.ts"
Cohesion: 0.18
Nodes (10): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit, Posts (+2 more)

### Community 67 - "ShopWindow.tsx"
Cohesion: 0.13
Nodes (21): Pick, Shelf, Window, glide(), PageMap(), Part, sectionLabel(), Status (+13 more)

### Community 68 - "Voices.ts"
Cohesion: 0.21
Nodes (9): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+1 more)

### Community 69 - "SurveyRunner.tsx"
Cohesion: 0.23
Nodes (14): getSource(), FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE (+6 more)

### Community 70 - "site.ts"
Cohesion: 0.10
Nodes (29): robots(), AboutPage(), revalidate, MEAL_LABEL, MenuPage(), revalidate, metadata, revalidate (+21 more)

### Community 71 - "Browse.tsx"
Cohesion: 0.21
Nodes (15): Browse(), Finding, RowFace(), nameOf(), anyHeard(), CALM, inSection(), matches() (+7 more)

### Community 72 - "pwa.ts"
Cohesion: 0.28
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 73 - "tasks/actions.ts"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 74 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "faNum"
Cohesion: 0.09
Nodes (37): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+29 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "payload.config.ts"
Cohesion: 0.13
Nodes (15): closed, EngineLog, EngineRoom, GamePasses, MEDIA_KEYS, notifyVoiceTask, purgeAnalyticsTask, Media (+7 more)

### Community 80 - "Tapes.tsx"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 83 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 84 - "jalali.ts"
Cohesion: 0.38
Nodes (12): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+4 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (22): SignIn(), send(), verify(), phone(), QuestionShape, analyticsBatchSchema, analyticsEventSchema, answerValueSchema (+14 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "views.tsx"
Cohesion: 0.17
Nodes (17): Desk, DeskCategory, TimePick(), BadgesView(), clamp(), Drag, FlavorView(), at() (+9 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "realMenu.ts"
Cohesion: 0.25
Nodes (6): main(), up(), SYRUP, importRealMenu(), Row, ShelfDoc

### Community 91 - "Hall.ts"
Cohesion: 0.09
Nodes (20): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, Invite (+12 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "notes.ts"
Cohesion: 0.09
Nodes (29): dynamic, metadata, TasksPage(), Body(), ForYou(), mark(), Kind, NoteIcon() (+21 more)

### Community 96 - "skins.ts"
Cohesion: 0.17
Nodes (15): SkinPicker(), INKS, categorySkin(), FOLLOW_CATEGORY, FOLLOW_INK, INK_SKIN, isSkin(), itemSkin() (+7 more)

### Community 98 - "state.ts"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 99 - "payload"
Cohesion: 0.08
Nodes (26): Item, MEALS, href(), formatSlug(), slugField(), JOURNAL_LISTS, revalidateSite(), warmPage() (+18 more)

### Community 100 - "surveys/data.ts"
Cohesion: 0.18
Nodes (16): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+8 more)

### Community 101 - "[locale]/layout.tsx"
Cohesion: 0.17
Nodes (12): generateMetadata(), SiteLayout(), viewport, isLocale(), websiteJsonLd(), OG_IMAGE, ErrorWatch(), BackToTop() (+4 more)

### Community 103 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (23): metadata, RecordPage(), formatDuration(), Cassette(), coil(), CORD_IN, DeskState, LIGHT (+15 more)

### Community 104 - "llms.ts"
Cohesion: 0.17
Nodes (15): GET(), revalidate, GET(), revalidate, everything(), globalChange(), lastChange(), newest() (+7 more)

### Community 107 - "track"
Cohesion: 0.17
Nodes (16): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), optedOut(), queue (+8 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "demo-voices.ts"
Cohesion: 0.17
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+4 more)

### Community 110 - "watch.ts"
Cohesion: 0.16
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 111 - "passes.ts"
Cohesion: 0.15
Nodes (20): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+12 more)

### Community 112 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 116 - "tasks/actions.ts"
Cohesion: 0.36
Nodes (8): createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput, seenNotesAction(), setNoteActiveAction(), dayFor()

### Community 117 - "@playwright/test"
Cohesion: 0.10
Nodes (13): pages, OWNED, codes, tag, adminApi(), BASE, isOn(), KEEPER (+5 more)

### Community 118 - "counter/layout.tsx"
Cohesion: 0.23
Nodes (11): CounterLayout(), metadata, viewport, swUrl(), AppFeel(), isWords(), KeyMagnet(), busy() (+3 more)

### Community 119 - "Architecture doc"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 121 - "payload.ts"
Cohesion: 0.24
Nodes (9): adjust(), bulkPriceAction(), clean(), setPriceAction(), Done, saveSurveyAction(), SurveyWords, toBlocks() (+1 more)

### Community 122 - "counter/me/page.tsx"
Cohesion: 0.13
Nodes (19): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+11 more)

### Community 123 - "Booth"
Cohesion: 0.22
Nodes (8): Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo(), byDay()

### Community 124 - "[locale]/games/page.tsx"
Cohesion: 0.22
Nodes (10): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+2 more)

### Community 125 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 126 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 127 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "holds"
Cohesion: 0.13
Nodes (24): SECURE_COOKIES, allow(), allowField(), holdsWorking(), isStaff(), nobody(), staffField(), userOf() (+16 more)

### Community 130 - "SailNav.tsx"
Cohesion: 0.26
Nodes (8): CardStamp(), HeaderShell(), Move, MOVES, SailNav(), SiteHeader(), Logo(), Whale()

### Community 132 - "inkCenter.ts"
Cohesion: 0.24
Nodes (13): Fit, inkOf(), boxOf(), centerInk(), inkBox(), inkWorker(), inWorker(), keep() (+5 more)

### Community 133 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 137 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 150 - "keys/page.tsx"
Cohesion: 0.40
Nodes (5): dynamic, KeysPage(), metadata, onThisSite(), photoOf()

### Community 158 - "state.ts"
Cohesion: 0.18
Nodes (18): bootEngine(), forcedOff(), storedModes(), withCeiling(), Modes, Section, ensureEngine(), loadEngine() (+10 more)

### Community 160 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 161 - "voice.spec.ts"
Cohesion: 0.40
Nodes (4): call(), created, photoFile, speak()

### Community 162 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 163 - "app-icon.cjs"
Cohesion: 0.22
Nodes (6): brand, fs, out, path, sharp, waves

### Community 165 - "phone.cjs"
Cohesion: 0.18
Nodes (7): vite-tsconfig-paths, { chromium }, dir, path, repo, test, url

### Community 166 - "engine/server.ts"
Cohesion: 0.19
Nodes (19): currentSessionId(), DEFAULT_MODES, device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log() (+11 more)

### Community 167 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 170 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 171 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 172 - "scripts"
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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1052 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **37 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `menu/[slug]/page.tsx`, `Gramophone.tsx`, `SailNav.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `useToast`, `fonts.ts`, `TicketBooth.tsx`, `counter/actions.ts`, `WritingDesk.tsx`, `useToast`, `HarborHero.tsx`, `keys/page.tsx`, `KeyBoard.tsx`, `ItemCard.tsx`, `[slug]/page/[n]/page.tsx`, `config.ts`, `ItemSheet.tsx`, `formatPrice`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `Stats.tsx`, `surveys/queries.ts`, `counter/actions.ts`, `engine/server.ts`, `DieCard.tsx`, `Tapes.tsx`, `VoiceRecorder.tsx`, `MenuDesk.tsx`, `faNum`, `InstagramShelf.tsx`, `HourPicks.tsx`, `session.ts`, `EngineRoom.tsx`, `security.ts`, `route.tsx`, `web/package.json`, `WaysTable.tsx`, `counter/page.tsx`, `ShopWindow.tsx`, `SurveyRunner.tsx`, `site.ts`, `faNum`, `next.config.ts`, `(payload)/layout.tsx`, `views.tsx`, `SectionGate.tsx`, `notes.ts`, `state.ts`, `payload`, `[locale]/layout.tsx`, `serverErrors.ts`, `RecordFlow.tsx`, `llms.ts`, `track`, `watch.ts`, `passes.ts`, `tasks/actions.ts`, `counter/layout.tsx`, `payload.ts`, `counter/me/page.tsx`, `[locale]/games/page.tsx`?**
  _High betweenness centrality (0.231) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `menu/[slug]/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14838709677419354 - nodes in this community are weakly interconnected._
- **Why does `react` connect `counter/actions.ts` to `menu/[slug]/page.tsx`, `Gramophone.tsx`, `Booth.tsx`, `SailNav.tsx`, `MusicRoom.tsx`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `useToast`, `HallView.tsx`, `TicketBooth.tsx`, `counter/actions.ts`, `PageLoading.tsx`, `WritingDesk.tsx`, `useToast`, `HarborHero.tsx`, `ItemCard.tsx`, `KeyBoard.tsx`, `PricesRoom.tsx`, `ItemSheet.tsx`, `formatPrice`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `Stats.tsx`, `menu/queries.ts`, `trayStore.ts`, `DieCard.tsx`, `Tapes.tsx`, `VoiceRecorder.tsx`, `MenuDesk.tsx`, `faNum`, `SheetSwipe.tsx`, `HourPicks.tsx`, `session.ts`, `EngineRoom.tsx`, `route.tsx`, `web/package.json`, `WaysTable.tsx`, `counter/page.tsx`, `ShopWindow.tsx`, `SurveyRunner.tsx`, `Browse.tsx`, `faNum`, `Insights.tsx`, `(payload)/layout.tsx`, `views.tsx`, `notes.ts`, `[locale]/layout.tsx`, `RecordFlow.tsx`, `track`, `watch.ts`, `SignboardRoom.tsx`, `counter/layout.tsx`, `payload.ts`, `SurveyResults.tsx`?**
  _High betweenness centrality (0.155) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08961038961038961 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `Booth.tsx`, `MusicRoom.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `TicketBooth.tsx`, `home/data.ts`, `counter/actions.ts`, `WritingDesk.tsx`, `HarborHero.tsx`, `keys/page.tsx`, `PricesRoom.tsx`, `[slug]/page/[n]/page.tsx`, `state.ts`, `Stats.tsx`, `surveys/queries.ts`, `engine/server.ts`, `menu/queries.ts`, `keys.ts`, `Tapes.tsx`, `faNum`, `next`, `session.ts`, `EngineRoom.tsx`, `security.ts`, `route.tsx`, `counter/page.tsx`, `site.ts`, `notes.ts`, `surveys/data.ts`, `llms.ts`, `watch.ts`, `passes.ts`, `SignboardRoom.tsx`, `tasks/actions.ts`, `payload.ts`, `counter/me/page.tsx`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._