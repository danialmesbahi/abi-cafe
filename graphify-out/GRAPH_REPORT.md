# Graph Report - Abi Cafe  (2026-10-17)

## Corpus Check
- 481 files · ~271,765 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 80 file(s) not represented in the graph (top: .css 68, (none) 7, .example 2)

## Summary
- 3001 nodes · 8388 edges · 149 communities (119 shown, 30 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 103 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `55a83081`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- passes.ts
- Gramophone.tsx
- jalali.ts
- WaysTable.tsx
- VoiceRecorder.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SailNav.tsx
- payload
- dependencies
- games.ts
- Crate.tsx
- toFaDigits
- src/constants.ts
- ShopWindow.tsx
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- voices/data.ts
- [locale]/page.tsx
- ItemCard.tsx
- instagramFeed.ts
- games/package.json
- PricesRoom.tsx
- Shell.tsx
- useToast
- ItemSheet.tsx
- faNum
- members/collections.ts
- Hall.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- اتاق‌ها (staff rooms, one per door)
- Tapes.tsx
- views.tsx
- keys.ts
- SailNav.tsx
- seed.ts
- payload.ts
- trayStore.ts
- ErrorWatch.tsx
- toFaDigits
- Voices.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- KeyBoard.tsx
- requireStaff
- persian.ts
- contracts/package.json
- compilerOptions
- Users.ts
- security.ts
- src/constants.ts
- scripts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- [locale]/layout.tsx
- web/package.json
- react
- menu/route.ts
- session.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- reports/page.tsx
- revalidate.ts
- pwa.ts
- PhoneCorner.tsx
- کار تیمی (Team workflow guide)
- menu/queries.ts
- SignboardRoom.tsx
- faNum
- update.sh
- EngineRoom.tsx
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- surveys/queries.ts
- next.config.ts
- tags.ts
- EngineRoom.tsx
- SeasonFeature.tsx
- contracts/src/index.ts
- (payload)/layout.tsx
- setup-password.sh
- tokens/package.json
- access.ts
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- dotenv
- shot.mjs
- notes.ts
- ref_vitest
- dependencies
- llms.ts
- devDependencies
- engine/page.tsx
- counter/page.tsx
- qr.ts
- devDependencies
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- Morning daily job (archive board, expire sold-out, roll up stats)
- migrations/index.ts
- migrations/index.ts
- MenuHero.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- install.sh
- matchScore
- @playwright/test
- RecordFlow.tsx
- demo-meals.ts
- config.ts
- route.tsx
- Hall.ts
- tokens/src/index.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- payload.config.ts
- install-git-hooks.sh
- AGENTS.md
- cdn-mode.sh
- engine-setup.sh
- site.ts
- boot.ts
- serverErrors.ts
- Dooz
- Three-stamp login sheet (phone, code, name/face)
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 161 edges
2. `next` - 127 edges
3. `toFaDigits()` - 107 edges
4. `react` - 97 edges
5. `actor()` - 61 edges
6. `say()` - 56 edges
7. `faNum()` - 54 edges
8. `payload` - 44 edges
9. `MenuDesk()` - 40 edges
10. `holds()` - 38 edges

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

## Communities (149 total, 30 thin omitted)

### Community 0 - "passes.ts"
Cohesion: 0.12
Nodes (24): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+16 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "jalali.ts"
Cohesion: 0.18
Nodes (21): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+13 more)

### Community 3 - "WaysTable.tsx"
Cohesion: 0.15
Nodes (20): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+12 more)

### Community 4 - "VoiceRecorder.tsx"
Cohesion: 0.11
Nodes (33): flush(), flushTrack(), getSource(), optedOut(), queue, sessionId(), track(), Answers (+25 more)

### Community 5 - "members/server.ts"
Cohesion: 0.07
Nodes (49): DELETE(), dynamic, GET(), POST(), dynamic, MePage(), metadata, cleanFa() (+41 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.13
Nodes (45): getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+37 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (29): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar() (+21 more)

### Community 8 - "SailNav.tsx"
Cohesion: 0.19
Nodes (16): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+8 more)

### Community 9 - "payload"
Cohesion: 0.18
Nodes (10): guardFields(), MenuChoices, DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), ITEM_STATUS (+2 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (42): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+34 more)

### Community 12 - "Crate.tsx"
Cohesion: 0.16
Nodes (19): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+11 more)

### Community 13 - "toFaDigits"
Cohesion: 0.16
Nodes (25): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+17 more)

### Community 14 - "src/constants.ts"
Cohesion: 0.08
Nodes (34): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), blankQ(), Builder(), dayOf() (+26 more)

### Community 15 - "ShopWindow.tsx"
Cohesion: 0.10
Nodes (26): dynamic, HomeRoom(), metadata, daysBetween(), getShelf(), idOf(), Pick, SeasonSheet (+18 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (35): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+27 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.11
Nodes (24): announceCard(), CardFace(), ERRORS, MyCard(), Profile(), pick(), SignIn(), send() (+16 more)

### Community 20 - "voices/data.ts"
Cohesion: 0.14
Nodes (16): STATUSES, pickShelf(), BoothVoice, NO_STATS, tehranDay, VoiceStats, VoiceStatus, Findable (+8 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.15
Nodes (17): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, HarborHero(), HERO_ART, SpotlightWall(), Daypart (+9 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.15
Nodes (25): lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks(), needsChoice() (+17 more)

### Community 23 - "instagramFeed.ts"
Cohesion: 0.05
Nodes (65): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), cleanHandle() (+57 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.14
Nodes (26): isMissing(), parseThousands(), Prices, roundTo(), showThousands(), Bulk, dayOf(), Extras (+18 more)

### Community 26 - "Shell.tsx"
Cohesion: 0.16
Nodes (24): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+16 more)

### Community 27 - "useToast"
Cohesion: 0.12
Nodes (25): dynamic, MePage(), metadata, LoginResult, PasswordResult, Eye(), JsFlag(), ExitIcon() (+17 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (30): formatPrice(), signedPrice(), Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon() (+22 more)

### Community 29 - "faNum"
Cohesion: 0.14
Nodes (19): Sheet(), Board, BoardItem, AnnounceSheet(), Entry, Group, IDEAS, initial() (+11 more)

### Community 30 - "members/collections.ts"
Cohesion: 0.14
Nodes (11): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+3 more)

### Community 31 - "Hall.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.13
Nodes (30): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+22 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.18
Nodes (9): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+1 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.14
Nodes (13): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room) (+5 more)

### Community 36 - "Tapes.tsx"
Cohesion: 0.10
Nodes (39): formatDayMonth(), formatDuration(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice (+31 more)

### Community 37 - "views.tsx"
Cohesion: 0.12
Nodes (25): faNum(), Dropdown(), HOURS, Option, QUARTERS, TimePick(), usePhone(), CategoryEditor() (+17 more)

### Community 38 - "keys.ts"
Cohesion: 0.14
Nodes (24): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, Door, doorsFor(), fa(), rank() (+16 more)

### Community 39 - "SailNav.tsx"
Cohesion: 0.18
Nodes (11): CARD_EVENT, CardHint, readCardHint(), CardStamp(), HeaderShell(), Move, MOVES, SailNav() (+3 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "payload.ts"
Cohesion: 0.11
Nodes (34): asMedia(), MediaLike, ORIGIN, relativeUrl(), getWritingDesk(), idOf(), Sheet, DeskImage (+26 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (19): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+11 more)

### Community 43 - "ErrorWatch.tsx"
Cohesion: 0.47
Nodes (4): metadata, NotFound(), ErrorWatch(), TrackNotFound()

### Community 44 - "toFaDigits"
Cohesion: 0.16
Nodes (26): JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), toJalali(), toFaDigits(), fa(), LENGTHS, SeasonDraft (+18 more)

### Community 45 - "Voices.ts"
Cohesion: 0.16
Nodes (12): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, PUBLIC_STATUSES, VOICE_STATUS (+4 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (51): faMoney(), Toast, Desk, DeskCategory, DeskItem, DeskShelf, blank(), Filters (+43 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.11
Nodes (29): decideVoiceAction(), dropVoicePhotoAction(), eraseVoiceAction(), voiceWordsAction(), ago(), Bars(), Booth(), decide() (+21 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.11
Nodes (16): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+8 more)

### Community 49 - "KeyBoard.tsx"
Cohesion: 0.19
Nodes (19): dynamic, KeysPage(), metadata, Face(), KeyBoard(), label(), NewPersonSheet(), ordered() (+11 more)

### Community 50 - "requireStaff"
Cohesion: 0.08
Nodes (43): dynamic, GamesRoom(), metadata, dynamic, JournalRoom(), metadata, dynamic, MenuRoom() (+35 more)

### Community 51 - "persian.ts"
Cohesion: 0.11
Nodes (20): formatSlug(), slugField(), ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes() (+12 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Users.ts"
Cohesion: 0.16
Nodes (13): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+5 more)

### Community 55 - "security.ts"
Cohesion: 0.09
Nodes (45): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+37 more)

### Community 56 - "src/constants.ts"
Cohesion: 0.16
Nodes (18): FirstAsk(), ASKABLE, handOffFirstAnswer(), SavedSurvey, surveyDoneKey(), surveyStoreKey(), MOOD_INK, MOOD_LABELS (+10 more)

### Community 57 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "[locale]/layout.tsx"
Cohesion: 0.10
Nodes (26): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+18 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "react"
Cohesion: 0.14
Nodes (7): InstallPrompt, LABEL, firstAnswer, heard(), LIVE_EVENT, LiveRefresh(), react

### Community 63 - "menu/route.ts"
Cohesion: 0.11
Nodes (26): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+18 more)

### Community 64 - "session.ts"
Cohesion: 0.16
Nodes (28): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+20 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.16
Nodes (10): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, i18n / RTL (Persian default locale, clean URLs, logical properties), S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants) (+2 more)

### Community 67 - "reports/page.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 68 - "revalidate.ts"
Cohesion: 0.12
Nodes (17): href(), bumpLive(), markChanged(), JOURNAL_LISTS, revalidateSite(), warmPage(), MenuCategories, EMBLEMS (+9 more)

### Community 69 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 70 - "PhoneCorner.tsx"
Cohesion: 0.15
Nodes (18): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+10 more)

### Community 71 - "کار تیمی (Team workflow guide)"
Cohesion: 0.17
Nodes (11): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod), کار تیمی (Team workflow guide) (+3 more)

### Community 72 - "menu/queries.ts"
Cohesion: 0.14
Nodes (15): ChoiceGroupVM, Bean(), Cube(), ING, TasteMeter(), clamp(), Filter, FlavorMap() (+7 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "faNum"
Cohesion: 0.12
Nodes (31): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+23 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "EngineRoom.tsx"
Cohesion: 0.13
Nodes (21): manifest(), lockAction(), SwitchResult, COUNTER_MODES, CounterMode, GUEST_MODES, GuestMode, MODE_LABEL (+13 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "surveys/queries.ts"
Cohesion: 0.20
Nodes (12): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+4 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "tags.ts"
Cohesion: 0.19
Nodes (20): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile() (+12 more)

### Community 83 - "EngineRoom.tsx"
Cohesion: 0.21
Nodes (14): setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf(), Lever() (+6 more)

### Community 84 - "SeasonFeature.tsx"
Cohesion: 0.24
Nodes (7): houseCardClass, seasonCardClass, SeasonPick, seasonRowClass, SeasonTile(), useDepth(), SeasonVM

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (24): token(), until(), wait(), getMenu, ANALYTICS_EVENTS, sign(), signGuestToken(), verifyGuestToken() (+16 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "access.ts"
Cohesion: 0.16
Nodes (17): AnalyticsEvents, pausedKeys(), allow(), allowField(), holdsWorking(), isStaff(), nobody(), publishedOrStaff() (+9 more)

### Community 91 - "Hall"
Cohesion: 0.23
Nodes (4): clear(), Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 97 - "notes.ts"
Cohesion: 0.10
Nodes (33): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+25 more)

### Community 98 - "ref_vitest"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 99 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 100 - "llms.ts"
Cohesion: 0.13
Nodes (16): GET(), revalidate, GET(), revalidate, AboutPage(), generateMetadata(), revalidate, DAY_FA (+8 more)

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 103 - "engine/page.tsx"
Cohesion: 0.11
Nodes (25): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+17 more)

### Community 104 - "counter/page.tsx"
Cohesion: 0.15
Nodes (16): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+8 more)

### Community 105 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 107 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 110 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 113 - "MenuHero.tsx"
Cohesion: 0.28
Nodes (5): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote()

### Community 114 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 116 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 117 - "@playwright/test"
Cohesion: 0.10
Nodes (12): pages, OWNED, codes, tag, adminApi(), BASE, isOn(), KEEPER (+4 more)

### Community 119 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (28): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+20 more)

### Community 123 - "config.ts"
Cohesion: 0.19
Nodes (11): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+3 more)

### Community 124 - "route.tsx"
Cohesion: 0.11
Nodes (30): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+22 more)

### Community 125 - "Hall.ts"
Cohesion: 0.29
Nodes (6): Guest, GuestT, HALL_CHANNEL, HallState, GAMES, @colyseus/schema

### Community 126 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "payload.config.ts"
Cohesion: 0.12
Nodes (17): Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom, MEDIA_KEYS (+9 more)

### Community 137 - "site.ts"
Cohesion: 0.15
Nodes (16): robots(), metadata, revalidate, VoicesPage(), everything(), globalChange(), lastChange(), newest() (+8 more)

### Community 139 - "boot.ts"
Cohesion: 0.20
Nodes (18): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, device(), ensureEngine() (+10 more)

### Community 152 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 941 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **30 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `requireStaff` to `passes.ts`, `Gramophone.tsx`, `WaysTable.tsx`, `VoiceRecorder.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `site.ts`, `boot.ts`, `serverErrors.ts`, `toFaDigits`, `Crate.tsx`, `ShopWindow.tsx`, `src/constants.ts`, `WritingDesk.tsx`, `MyCard.tsx`, `voices/data.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `Shell.tsx`, `useToast`, `ItemSheet.tsx`, `MenuExperience.tsx`, `Tapes.tsx`, `views.tsx`, `keys.ts`, `SailNav.tsx`, `payload.ts`, `trayStore.ts`, `ErrorWatch.tsx`, `MenuDesk.tsx`, `KeyBoard.tsx`, `security.ts`, `src/constants.ts`, `[locale]/layout.tsx`, `web/package.json`, `react`, `menu/route.ts`, `session.ts`, `reports/page.tsx`, `revalidate.ts`, `PhoneCorner.tsx`, `SignboardRoom.tsx`, `faNum`, `EngineRoom.tsx`, `surveys/queries.ts`, `next.config.ts`, `EngineRoom.tsx`, `SeasonFeature.tsx`, `(payload)/layout.tsx`, `SectionGate.tsx`, `notes.ts`, `ref_vitest`, `llms.ts`, `engine/page.tsx`, `counter/page.tsx`, `MenuHero.tsx`, `RecordFlow.tsx`, `config.ts`, `route.tsx`?**
  _High betweenness centrality (0.254) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `passes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.11576354679802955 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Gramophone.tsx`, `WaysTable.tsx`, `VoiceRecorder.tsx`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `games.ts`, `Crate.tsx`, `src/constants.ts`, `ShopWindow.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `Shell.tsx`, `useToast`, `ItemSheet.tsx`, `faNum`, `MenuExperience.tsx`, `Tapes.tsx`, `views.tsx`, `SailNav.tsx`, `payload.ts`, `trayStore.ts`, `ErrorWatch.tsx`, `MenuDesk.tsx`, `Booth.tsx`, `KeyBoard.tsx`, `requireStaff`, `src/constants.ts`, `[locale]/layout.tsx`, `web/package.json`, `session.ts`, `PhoneCorner.tsx`, `menu/queries.ts`, `SignboardRoom.tsx`, `faNum`, `Insights.tsx`, `EngineRoom.tsx`, `SeasonFeature.tsx`, `(payload)/layout.tsx`, `notes.ts`, `llms.ts`, `engine/page.tsx`, `MenuHero.tsx`, `RecordFlow.tsx`, `config.ts`, `route.tsx`?**
  _High betweenness centrality (0.137) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `passes.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `site.ts`, `boot.ts`, `Crate.tsx`, `toFaDigits`, `src/constants.ts`, `ShopWindow.tsx`, `WritingDesk.tsx`, `voices/data.ts`, `[locale]/page.tsx`, `Shell.tsx`, `keys.ts`, `payload.ts`, `Booth.tsx`, `KeyBoard.tsx`, `requireStaff`, `security.ts`, `session.ts`, `menu/queries.ts`, `SignboardRoom.tsx`, `faNum`, `surveys/queries.ts`, `notes.ts`, `llms.ts`, `engine/page.tsx`, `route.tsx`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._