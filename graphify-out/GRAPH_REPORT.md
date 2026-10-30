# Graph Report - abi-cafe  (2026-10-30)

## Corpus Check
- 516 files · ~314,331 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 87 file(s) not represented in the graph (top: .css 75, (none) 8, .example 2)

## Summary
- 3327 nodes · 9295 edges · 164 communities (130 shown, 34 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 107 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `b2c46551`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- HomeInstall.tsx
- Gramophone.tsx
- Booth.tsx
- preview-main.mjs
- MusicRoom.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SiteFooter.tsx
- Stats.tsx
- dependencies
- games.ts
- TicketBooth.tsx
- toFaDigits
- passes.ts
- tags.ts
- compilerOptions
- PageLoading
- WritingDesk.tsx
- MyCard.tsx
- Tapes.tsx
- [locale]/page.tsx
- ItemRow.tsx
- keys.ts
- games/package.json
- PricesRoom.tsx
- next
- [locale]/layout.tsx
- ItemSheet.tsx
- counter/actions.ts
- [locale]/menu/page.tsx
- Dooz.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- src/constants.ts
- react
- instagramFeed.ts
- instagram.ts
- useToast
- menu/queries.ts
- keys.ts
- trayStore.ts
- FlavorMap.tsx
- voices/queries.ts
- scripts
- MenuDesk.tsx
- TodayBoard.tsx
- InstagramShelf.tsx
- VoiceRecorder.tsx
- session.ts
- today/data.ts
- contracts/package.json
- compilerOptions
- inkCenter.ts
- security.ts
- seed.ts
- route.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- read.mjs
- ref_path
- web/package.json
- WaysTable.tsx
- revalidate.ts
- counter/page.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Posts.ts
- ShopWindow.tsx
- Voices.ts
- src/constants.ts
- Hall.ts
- config.ts
- pwa.ts
- Architecture doc
- qr.ts
- update.sh
- faNum
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- payload.config.ts
- devDependencies
- next.config.ts
- devDependencies
- Booth
- jalali.ts
- contracts/src/index.ts
- (payload)/layout.tsx
- views.tsx
- setup-password.sh
- tokens/package.json
- demo-voices.ts
- Hall
- backup.sh
- SectionGate
- ping/route.ts
- tehranDate
- mentions.ts
- @payloadcms/db-postgres
- ref_vitest
- voices/queries.ts
- Dooz
- scripts
- track
- persian.ts
- site.ts
- Dooz
- SailNav.tsx
- سرور آنلاین سایت (در حال ساخت)
- engine/server.ts
- FlavorMap.tsx
- DieCard.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- SignboardRoom.tsx
- CupArt.tsx
- install.sh
- dependencies
- @playwright/test
- dependencies
- README.md
- SeasonLayer.tsx
- counter/me/page.tsx
- persianText.ts
- shortCaption
- find.ts
- serverErrors.ts
- اتاق‌ها (staff rooms, one per door)
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- logout/route.ts
- MyCard.tsx
- install-git-hooks.sh
- Never invent café facts (prices, address, hours)
- Three-stamp login sheet (phone, code, name/face)
- cdn-mode.sh
- engine-setup.sh
- migrations/index.ts
- 20261002_131854_v4_counter_rooms.ts
- 20261003_212156_v6_home_sections.ts
- voice.spec.ts
- Morning daily job (archive board, expire sold-out, roll up stats)
- app-icon.cjs
- games/data.ts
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

## Communities (164 total, 34 thin omitted)

### Community 0 - "HomeInstall.tsx"
Cohesion: 0.14
Nodes (19): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+11 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.13
Nodes (28): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+20 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.10
Nodes (36): Toast, useDialog(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details (+28 more)

### Community 3 - "preview-main.mjs"
Cohesion: 0.12
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.09
Nodes (43): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction(), Cover() (+35 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (39): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+31 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (60): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, getStoryBody() (+52 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (33): ArticlePage(), authorLd(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN (+25 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.23
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (40): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+32 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.14
Nodes (25): issuePassesAction(), replacePassAction(), revokePassAction(), Ticket, at(), Batch, clock, dayKey (+17 more)

### Community 13 - "toFaDigits"
Cohesion: 0.15
Nodes (31): addMonths(), daysBetween(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), monthsRange(), toJalali(), toFaDigits() (+23 more)

### Community 14 - "passes.ts"
Cohesion: 0.11
Nodes (26): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+18 more)

### Community 15 - "tags.ts"
Cohesion: 0.13
Nodes (26): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), single() (+18 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.11
Nodes (18): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+10 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.08
Nodes (42): dynamic, JournalRoom(), metadata, Block, blockNode(), el(), FigureImage, imageOf() (+34 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.09
Nodes (30): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+22 more)

### Community 20 - "Tapes.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (20): generateMetadata(), HomePage(), revalidate, SeasonFeature(), EMBLEM_ART, HarborHero(), HERO_ART, HomeFlow() (+12 more)

### Community 22 - "ItemRow.tsx"
Cohesion: 0.15
Nodes (27): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+19 more)

### Community 23 - "keys.ts"
Cohesion: 0.12
Nodes (39): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+31 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (37): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing() (+29 more)

### Community 26 - "next"
Cohesion: 0.13
Nodes (26): AboutPage(), CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+18 more)

### Community 27 - "[locale]/layout.tsx"
Cohesion: 0.12
Nodes (20): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin, generateMetadata(), SiteLayout() (+12 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (35): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+27 more)

### Community 29 - "counter/actions.ts"
Cohesion: 0.19
Nodes (10): clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs, subscribe() (+2 more)

### Community 30 - "[locale]/menu/page.tsx"
Cohesion: 0.14
Nodes (16): generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL, revalidate, metadata (+8 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.10
Nodes (31): Pick, HourGlyph(), HourPicks(), DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART (+23 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (12): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+4 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "src/constants.ts"
Cohesion: 0.17
Nodes (21): AudioKind, el(), getAnalyser(), idle(), initial, listeners, nextTrack(), prevTrack() (+13 more)

### Community 36 - "react"
Cohesion: 0.15
Nodes (12): CounterLayout(), metadata, viewport, swUrl(), AppFeel(), isWords(), KeyMagnet(), busy() (+4 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.17
Nodes (18): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramPostKind, isPostId() (+10 more)

### Community 38 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 39 - "useToast"
Cohesion: 0.14
Nodes (20): dynamic, LoginPage(), metadata, safeNext(), setNameAction(), Eye(), JsFlag(), NameEditor() (+12 more)

### Community 40 - "menu/queries.ts"
Cohesion: 0.07
Nodes (40): SkinPicker(), ChoiceGroupVM, SeasonPick, Menu, useFreshMenu(), DietTag, Emblem, HOUR_RE (+32 more)

### Community 41 - "keys.ts"
Cohesion: 0.11
Nodes (27): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, PersonVM (+19 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.19
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "FlavorMap.tsx"
Cohesion: 0.11
Nodes (20): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+12 more)

### Community 44 - "voices/queries.ts"
Cohesion: 0.10
Nodes (36): Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps(), Stage() (+28 more)

### Community 45 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (52): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), DeskItem, DeskShelf, blank(), Filters (+44 more)

### Community 47 - "TodayBoard.tsx"
Cohesion: 0.17
Nodes (14): Sheet(), AnnounceSheet(), Entry, Group, IDEAS, initial(), Mark(), NoteSheet() (+6 more)

### Community 48 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 49 - "VoiceRecorder.tsx"
Cohesion: 0.15
Nodes (21): metadata, RecordPage(), formatDuration(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES (+13 more)

### Community 50 - "session.ts"
Cohesion: 0.11
Nodes (35): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, MenuRoom() (+27 more)

### Community 51 - "today/data.ts"
Cohesion: 0.15
Nodes (13): dynamic, metadata, TodayRoom(), tehranDayLine(), Board, BoardCategory, BoardItem, BoardShelf (+5 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "inkCenter.ts"
Cohesion: 0.24
Nodes (13): Fit, inkOf(), boxOf(), centerInk(), inkBox(), inkWorker(), inWorker(), keep() (+5 more)

### Community 55 - "security.ts"
Cohesion: 0.09
Nodes (50): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+42 more)

### Community 56 - "seed.ts"
Cohesion: 0.27
Nodes (12): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), run() (+4 more)

### Community 57 - "route.tsx"
Cohesion: 0.20
Nodes (15): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+7 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "read.mjs"
Cohesion: 0.19
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 60 - "ref_path"
Cohesion: 0.09
Nodes (16): vite-tsconfig-paths, args, { chromium }, dir, path, repo, startLandscape, startModel (+8 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (22): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+14 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 63 - "revalidate.ts"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "counter/page.tsx"
Cohesion: 0.10
Nodes (33): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+25 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Posts.ts"
Cohesion: 0.08
Nodes (26): formatSlug(), slugField(), normalizeFa(), readingMinutes(), slugify(), articleBlocks, EmbedBlock, FigureBlock (+18 more)

### Community 67 - "ShopWindow.tsx"
Cohesion: 0.15
Nodes (21): idOf(), Pick, SeasonSheet, Shelf, Window, glide(), PageMap(), Part (+13 more)

### Community 68 - "Voices.ts"
Cohesion: 0.09
Nodes (23): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+15 more)

### Community 69 - "src/constants.ts"
Cohesion: 0.09
Nodes (32): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), FirstAsk() (+24 more)

### Community 70 - "Hall.ts"
Cohesion: 0.29
Nodes (6): Guest, GuestT, HALL_CHANNEL, HallState, GAMES, @colyseus/schema

### Community 71 - "config.ts"
Cohesion: 0.22
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 72 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 73 - "Architecture doc"
Cohesion: 0.18
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 74 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "faNum"
Cohesion: 0.08
Nodes (40): faNum(), Dropdown(), CategoryEditor(), Arrow(), blankQ(), Card(), CLOSES, Composer() (+32 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "payload.config.ts"
Cohesion: 0.06
Nodes (52): Item, MEALS, guardFields(), AnalyticsEvents, GamePasses, allow(), allowField(), holdsWorking() (+44 more)

### Community 80 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 83 - "Booth"
Cohesion: 0.22
Nodes (8): Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo(), byDay()

### Community 84 - "jalali.ts"
Cohesion: 0.38
Nodes (12): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+4 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (21): token(), until(), wait(), ANALYTICS_EVENTS, sign(), signGuestToken(), verifyGuestToken(), analyticsEventSchema (+13 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "views.tsx"
Cohesion: 0.12
Nodes (21): Desk, DeskCategory, HOURS, Option, QUARTERS, TimePick(), usePhone(), BadgesView() (+13 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "demo-voices.ts"
Cohesion: 0.17
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+4 more)

### Community 91 - "Hall"
Cohesion: 0.23
Nodes (4): clear(), Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "tehranDate"
Cohesion: 0.10
Nodes (35): tehranDate(), Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction() (+27 more)

### Community 96 - "mentions.ts"
Cohesion: 0.27
Nodes (8): lexicalToPlainText(), LexNode, mentions(), Named, storiesForItems(), StoryLink, StoryText, storyTexts

### Community 98 - "ref_vitest"
Cohesion: 0.18
Nodes (13): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+5 more)

### Community 99 - "voices/queries.ts"
Cohesion: 0.33
Nodes (6): metadata, revalidate, VoicesPage(), getPublicVoices(), photoOf(), playCounts()

### Community 100 - "Dooz"
Cohesion: 0.18
Nodes (18): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+10 more)

### Community 101 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 103 - "persian.ts"
Cohesion: 0.07
Nodes (29): ARABIC_TO_PERSIAN, formatDayMonth(), jalaliLong, jalaliShort, numberFmt, weekday, coil(), CORD_IN (+21 more)

### Community 104 - "site.ts"
Cohesion: 0.13
Nodes (22): GET(), revalidate, GET(), revalidate, manifest(), robots(), MenuPage(), everything() (+14 more)

### Community 107 - "SailNav.tsx"
Cohesion: 0.18
Nodes (16): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), getSource(), optedOut() (+8 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "engine/server.ts"
Cohesion: 0.06
Nodes (75): dynamic, EnginePage(), metadata, logoutAction(), cookieName(), currentSessionId(), getStaff, lockAction() (+67 more)

### Community 110 - "FlavorMap.tsx"
Cohesion: 0.21
Nodes (9): fa(), Grade, WatchDeck(), when, Drizzle, getWatch(), num(), Row (+1 more)

### Community 111 - "DieCard.tsx"
Cohesion: 0.26
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 112 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 114 - "CupArt.tsx"
Cohesion: 0.38
Nodes (6): Bean(), Cube(), CupDiagram(), ING, TasteMeter(), INGREDIENTS

### Community 116 - "dependencies"
Cohesion: 0.29
Nodes (5): main(), up(), importRealMenu(), Row, ShelfDoc

### Community 117 - "@playwright/test"
Cohesion: 0.08
Nodes (15): pages, stamp, OWNED, codes, phone(), tag, adminApi(), BASE (+7 more)

### Community 118 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 119 - "README.md"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 122 - "counter/me/page.tsx"
Cohesion: 0.12
Nodes (16): dynamic, dynamic, MePage(), metadata, GLYPH, INK_HEX, INK_LIGHT, TAG_FACE (+8 more)

### Community 123 - "persianText.ts"
Cohesion: 0.29
Nodes (8): dynamic, metadata, ReportsRoom(), rangeOf(), RANGES, ViewKey, viewOf(), VIEWS

### Community 124 - "shortCaption"
Cohesion: 0.50
Nodes (4): InstagramFeed, shortCaption(), INSTAGRAM_SAMPLE, post()

### Community 125 - "find.ts"
Cohesion: 0.12
Nodes (23): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), VoiceStatus (+15 more)

### Community 126 - "serverErrors.ts"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 127 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "logout/route.ts"
Cohesion: 0.67
Nodes (3): dynamic, POST(), signOut()

### Community 130 - "MyCard.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 133 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 159 - "20261002_131854_v4_counter_rooms.ts"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 160 - "20261003_212156_v6_home_sections.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 161 - "voice.spec.ts"
Cohesion: 0.40
Nodes (4): call(), created, photoFile, speak()

### Community 162 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 164 - "app-icon.cjs"
Cohesion: 0.22
Nodes (6): brand, fs, out, path, sharp, waves

### Community 166 - "games/data.ts"
Cohesion: 0.21
Nodes (11): getTickets(), PassDoc, ticketOf(), TicketState, joinBase(), joinUrl(), qrSvg(), unsealCode() (+3 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1047 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **34 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Gramophone.tsx`, `MyCard.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `Stats.tsx`, `TicketBooth.tsx`, `passes.ts`, `WritingDesk.tsx`, `MyCard.tsx`, `Tapes.tsx`, `[locale]/page.tsx`, `ItemRow.tsx`, `keys.ts`, `[locale]/layout.tsx`, `ItemSheet.tsx`, `[locale]/menu/page.tsx`, `MenuExperience.tsx`, `react`, `games/data.ts`, `useToast`, `keys.ts`, `FlavorMap.tsx`, `voices/queries.ts`, `MenuDesk.tsx`, `InstagramShelf.tsx`, `VoiceRecorder.tsx`, `session.ts`, `today/data.ts`, `security.ts`, `route.tsx`, `web/package.json`, `WaysTable.tsx`, `revalidate.ts`, `counter/page.tsx`, `ShopWindow.tsx`, `src/constants.ts`, `config.ts`, `faNum`, `next.config.ts`, `(payload)/layout.tsx`, `views.tsx`, `SectionGate`, `tehranDate`, `ref_vitest`, `voices/queries.ts`, `track`, `persian.ts`, `site.ts`, `SailNav.tsx`, `engine/server.ts`, `DieCard.tsx`, `counter/me/page.tsx`, `persianText.ts`?**
  _High betweenness centrality (0.218) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `HomeInstall.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14210526315789473 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Gramophone.tsx`, `Booth.tsx`, `MyCard.tsx`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `Stats.tsx`, `games.ts`, `TicketBooth.tsx`, `PageLoading`, `WritingDesk.tsx`, `MyCard.tsx`, `Tapes.tsx`, `[locale]/page.tsx`, `ItemRow.tsx`, `keys.ts`, `PricesRoom.tsx`, `[locale]/layout.tsx`, `ItemSheet.tsx`, `counter/actions.ts`, `20261002_131854_v4_counter_rooms.ts`, `MenuExperience.tsx`, `src/constants.ts`, `useToast`, `menu/queries.ts`, `trayStore.ts`, `FlavorMap.tsx`, `voices/queries.ts`, `MenuDesk.tsx`, `TodayBoard.tsx`, `VoiceRecorder.tsx`, `session.ts`, `web/package.json`, `WaysTable.tsx`, `counter/page.tsx`, `ShopWindow.tsx`, `src/constants.ts`, `faNum`, `Insights.tsx`, `(payload)/layout.tsx`, `views.tsx`, `tehranDate`, `mentions.ts`, `persian.ts`, `SailNav.tsx`, `engine/server.ts`, `DieCard.tsx`, `SignboardRoom.tsx`, `SeasonLayer.tsx`, `counter/me/page.tsx`, `serverErrors.ts`?**
  _High betweenness centrality (0.159) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13068181818181818 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `HomeInstall.tsx`, `logout/route.ts`, `Booth.tsx`, `MusicRoom.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `TicketBooth.tsx`, `toFaDigits`, `passes.ts`, `WritingDesk.tsx`, `[locale]/page.tsx`, `keys.ts`, `PricesRoom.tsx`, `next`, `[locale]/layout.tsx`, `games/data.ts`, `useToast`, `menu/queries.ts`, `keys.ts`, `session.ts`, `today/data.ts`, `security.ts`, `route.tsx`, `counter/page.tsx`, `ShopWindow.tsx`, `src/constants.ts`, `tehranDate`, `mentions.ts`, `voices/queries.ts`, `Dooz`, `site.ts`, `engine/server.ts`, `FlavorMap.tsx`, `SignboardRoom.tsx`, `counter/me/page.tsx`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._