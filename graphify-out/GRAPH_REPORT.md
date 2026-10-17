# Graph Report - Abi Cafe  (2026-10-17)

## Corpus Check
- 479 files · ~269,502 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 80 file(s) not represented in the graph (top: .css 68, (none) 7, .example 2)

## Summary
- 2975 nodes · 8338 edges · 149 communities (119 shown, 30 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3e5f419f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- passes.ts
- Gramophone.tsx
- ref_vitest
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
- payload.ts
- [locale]/page.tsx
- ItemCard.tsx
- instagramFeed.ts
- games/package.json
- PricesRoom.tsx
- counter/page.tsx
- useToast
- ItemSheet.tsx
- faNum
- holds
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
- server-only
- trayStore.ts
- track
- home/data.ts
- Voices.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- menu/queries.ts
- requireStaff
- persian.ts
- contracts/package.json
- compilerOptions
- Posts.ts
- security.ts
- src/constants.ts
- scripts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- [locale]/layout.tsx
- web/package.json
- LiveRefresh.tsx
- menu/route.ts
- session.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- reports/page.tsx
- menu/constants.ts
- pwa.ts
- PhoneCorner.tsx
- کار تیمی (Team workflow guide)
- toFaDigits
- SignboardRoom.tsx
- faNum
- update.sh
- EngineRoom.tsx
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- surveys/queries.ts
- next.config.ts
- games/actions.ts
- EngineRoom.tsx
- SeasonFeature.tsx
- contracts/src/index.ts
- (payload)/layout.tsx
- setup-password.sh
- tokens/package.json
- StaffNotes.ts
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
- FlavorMap.tsx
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
- normalizeMobile
- @playwright/test
- PhoneDesk.tsx
- demo-meals.ts
- config.ts
- route.tsx
- Never invent café facts (prices, address, hours)
- tokens/src/index.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- payload.config.ts
- install-git-hooks.sh
- AGENTS.md
- cdn-mode.sh
- engine-setup.sh
- [locale]/voices/page.tsx
- boot.ts
- serverErrors.ts
- Dooz
- Three-stamp login sheet (phone, code, name/face)
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 161 edges
2. `next` - 127 edges
3. `toFaDigits()` - 106 edges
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

## Communities (149 total, 30 thin omitted)

### Community 0 - "passes.ts"
Cohesion: 0.11
Nodes (24): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, gamesUrl() (+16 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (46): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+38 more)

### Community 2 - "ref_vitest"
Cohesion: 0.20
Nodes (9): token(), until(), wait(), fakeReq(), revalidateSite, runAfterChange(), sign(), signGuestToken() (+1 more)

### Community 3 - "WaysTable.tsx"
Cohesion: 0.15
Nodes (20): FirstAsk(), HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS (+12 more)

### Community 4 - "VoiceRecorder.tsx"
Cohesion: 0.11
Nodes (29): metadata, RecordPage(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport (+21 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (39): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac() (+31 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.12
Nodes (50): getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+42 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.12
Nodes (26): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar() (+18 more)

### Community 8 - "SailNav.tsx"
Cohesion: 0.18
Nodes (16): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+8 more)

### Community 9 - "payload"
Cohesion: 0.21
Nodes (13): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+5 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.10
Nodes (30): Invite, centre(), DoozState, DoozTable(), Player, Tag(), GuestPass, GameGlyph() (+22 more)

### Community 12 - "Crate.tsx"
Cohesion: 0.16
Nodes (20): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+12 more)

### Community 13 - "toFaDigits"
Cohesion: 0.16
Nodes (25): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+17 more)

### Community 14 - "src/constants.ts"
Cohesion: 0.10
Nodes (30): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), blankQ(), Builder(), dayOf() (+22 more)

### Community 15 - "ShopWindow.tsx"
Cohesion: 0.16
Nodes (14): Pick, Shelf, Window, glide(), HOLDS, label(), SectionOrder(), Picker() (+6 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (32): openStoryAction(), saveStoryAction(), Block, blockNode(), el(), FigureImage, imageOf(), Lex (+24 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.07
Nodes (36): dynamic, MePage(), metadata, claim(), Door(), go(), ERRORS, Naming() (+28 more)

### Community 20 - "payload.ts"
Cohesion: 0.25
Nodes (8): LAYOUTS, Story, Done, mark(), NoteInput, seenNotesAction(), STATUSES, dayFor()

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (20): generateMetadata(), HomePage(), revalidate, HarborHero(), HERO_ART, HomeFlow(), SpotlightWall(), Daypart (+12 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.16
Nodes (27): formatPrice(), lockScroll(), unlockScroll(), ChoiceGroupVM, ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable (+19 more)

### Community 23 - "instagramFeed.ts"
Cohesion: 0.05
Nodes (63): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), cleanHandle() (+55 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (16): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+8 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.11
Nodes (32): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+24 more)

### Community 26 - "counter/page.tsx"
Cohesion: 0.10
Nodes (36): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+28 more)

### Community 27 - "useToast"
Cohesion: 0.13
Nodes (17): setNameAction(), Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon(), NewLockIcon(), NightField() (+9 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.10
Nodes (31): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+23 more)

### Community 29 - "faNum"
Cohesion: 0.10
Nodes (30): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Sheet() (+22 more)

### Community 30 - "holds"
Cohesion: 0.08
Nodes (26): SECURE_COOKIES, GamePasses, ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+18 more)

### Community 31 - "Hall.ts"
Cohesion: 0.16
Nodes (15): DoozState, PlayerT, Seat, isFull(), LINES, Mark, winningLine(), Guest (+7 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.14
Nodes (29): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+21 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (12): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+4 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 36 - "Tapes.tsx"
Cohesion: 0.09
Nodes (44): formatDayMonth(), formatDuration(), Browse(), Finding, RowFace(), START, Cassette(), PhotoView() (+36 more)

### Community 37 - "views.tsx"
Cohesion: 0.18
Nodes (16): Desk, DeskCategory, BadgesView(), clamp(), Drag, FlavorView(), at(), Hours() (+8 more)

### Community 38 - "keys.ts"
Cohesion: 0.09
Nodes (34): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, dynamic (+26 more)

### Community 39 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "server-only"
Cohesion: 0.12
Nodes (22): asMedia(), MediaLike, ORIGIN, relativeUrl(), Embed(), parseEmbed(), Provider, BlockNode (+14 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (19): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+11 more)

### Community 43 - "track"
Cohesion: 0.22
Nodes (12): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+4 more)

### Community 44 - "home/data.ts"
Cohesion: 0.12
Nodes (44): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+36 more)

### Community 45 - "Voices.ts"
Cohesion: 0.18
Nodes (10): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), syncPhoto(), Voices, AUDIO_MIME_TYPES (+2 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (56): faMoney(), faNum(), Toast, DeskItem, DeskShelf, Dropdown(), HOURS, Option (+48 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.07
Nodes (46): decideVoiceAction(), dropVoicePhotoAction(), voiceWordsAction(), ago(), Bars(), Booth(), decide(), dropPhoto() (+38 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.11
Nodes (17): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+9 more)

### Community 49 - "menu/queries.ts"
Cohesion: 0.12
Nodes (18): tehranDate(), Board, BoardCategory, BoardItem, BoardShelf, getBoard(), isSoldOut(), toChoicesVM() (+10 more)

### Community 50 - "requireStaff"
Cohesion: 0.07
Nodes (53): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+45 more)

### Community 51 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, toLatinDigits(), weekday, slugify()

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Posts.ts"
Cohesion: 0.15
Nodes (13): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+5 more)

### Community 55 - "security.ts"
Cohesion: 0.10
Nodes (49): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), DELETE() (+41 more)

### Community 56 - "src/constants.ts"
Cohesion: 0.11
Nodes (26): Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer(), SavedSurvey (+18 more)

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
Cohesion: 0.11
Nodes (25): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+17 more)

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 62 - "LiveRefresh.tsx"
Cohesion: 0.50
Nodes (4): firstAnswer, heard(), LIVE_EVENT, LiveRefresh()

### Community 63 - "menu/route.ts"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "session.ts"
Cohesion: 0.12
Nodes (40): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+32 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.18
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "reports/page.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 68 - "menu/constants.ts"
Cohesion: 0.11
Nodes (19): formatSlug(), slugField(), MenuCategories, DAILY, MenuItems, DIET_TAGS, DietTag, EMBLEM_ART (+11 more)

### Community 69 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 70 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 71 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 72 - "toFaDigits"
Cohesion: 0.24
Nodes (13): toFaDigits(), Bean(), Cube(), CupDiagram(), ING, TasteMeter(), Card(), SeasonFeature() (+5 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "faNum"
Cohesion: 0.14
Nodes (21): ExitIcon(), Leave(), LogoutKey(), at(), Batch, clock, dayKey, PrintGlyph() (+13 more)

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
Cohesion: 0.18
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "games/actions.ts"
Cohesion: 0.25
Nodes (14): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, joinBase() (+6 more)

### Community 83 - "EngineRoom.tsx"
Cohesion: 0.21
Nodes (14): setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf(), Lever() (+6 more)

### Community 84 - "SeasonFeature.tsx"
Cohesion: 0.16
Nodes (8): seasonCardClass, SeasonPick, seasonRowClass, SeasonTile(), useDepth(), SeasonPiece, SeasonVM, SEASON_LAYERS

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (17): deviceOf(), dynamic, POST(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, guestNameSchema (+9 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "StaffNotes.ts"
Cohesion: 0.29
Nodes (8): isStaff(), publishedOrStaff(), ownMarks(), readMine(), StaffNoteMarks, StaffNotes, NOTE_DETAIL_MAX, NOTE_TEXT_MAX

### Community 91 - "Hall"
Cohesion: 0.25
Nodes (3): clear(), Hall, GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "dotenv"
Cohesion: 0.60
Nodes (3): OFF_MENU, ctx(), main()

### Community 97 - "notes.ts"
Cohesion: 0.10
Nodes (28): dynamic, metadata, TasksPage(), Body(), ForYou(), mark(), markNoteAction(), Kind (+20 more)

### Community 98 - "ref_vitest"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 99 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 100 - "llms.ts"
Cohesion: 0.14
Nodes (21): GET(), revalidate, GET(), revalidate, robots(), MenuPage(), everything(), globalChange() (+13 more)

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 103 - "engine/page.tsx"
Cohesion: 0.11
Nodes (25): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+17 more)

### Community 104 - "FlavorMap.tsx"
Cohesion: 0.38
Nodes (5): clamp(), Filter, FlavorMap(), toPos(), FlavorMap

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
Cohesion: 0.24
Nodes (6): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote(), react-dom

### Community 114 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 116 - "normalizeMobile"
Cohesion: 0.36
Nodes (8): SignIn(), send(), verify(), phone(), latinDigits(), maskMobile(), normalizeMobile(), normalizeOtp()

### Community 117 - "@playwright/test"
Cohesion: 0.10
Nodes (13): pages, OWNED, codes, tag, adminApi(), BASE, isOn(), KEEPER (+5 more)

### Community 119 - "PhoneDesk.tsx"
Cohesion: 0.29
Nodes (6): coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW

### Community 123 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 124 - "route.tsx"
Cohesion: 0.08
Nodes (30): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+22 more)

### Community 126 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "payload.config.ts"
Cohesion: 0.10
Nodes (20): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+12 more)

### Community 137 - "[locale]/voices/page.tsx"
Cohesion: 0.29
Nodes (6): metadata, revalidate, VoicesPage(), getPublicVoices(), photoOf(), playCounts()

### Community 139 - "boot.ts"
Cohesion: 0.20
Nodes (18): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, device(), ensureEngine() (+10 more)

### Community 143 - "Dooz"
Cohesion: 0.29
Nodes (3): Dooz, DoozPlayer, canPlay()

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 935 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **30 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `counter/page.tsx` to `passes.ts`, `Gramophone.tsx`, `WaysTable.tsx`, `VoiceRecorder.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `[locale]/voices/page.tsx`, `boot.ts`, `serverErrors.ts`, `toFaDigits`, `Crate.tsx`, `ShopWindow.tsx`, `src/constants.ts`, `WritingDesk.tsx`, `MyCard.tsx`, `payload.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `useToast`, `ItemSheet.tsx`, `MenuExperience.tsx`, `Tapes.tsx`, `views.tsx`, `keys.ts`, `SailNav.tsx`, `server-only`, `trayStore.ts`, `track`, `MenuDesk.tsx`, `menu/queries.ts`, `requireStaff`, `security.ts`, `src/constants.ts`, `[locale]/layout.tsx`, `web/package.json`, `LiveRefresh.tsx`, `menu/route.ts`, `session.ts`, `reports/page.tsx`, `PhoneCorner.tsx`, `SignboardRoom.tsx`, `faNum`, `EngineRoom.tsx`, `surveys/queries.ts`, `next.config.ts`, `games/actions.ts`, `EngineRoom.tsx`, `SeasonFeature.tsx`, `(payload)/layout.tsx`, `SectionGate.tsx`, `notes.ts`, `ref_vitest`, `llms.ts`, `engine/page.tsx`, `MenuHero.tsx`, `config.ts`, `route.tsx`?**
  _High betweenness centrality (0.260) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `passes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1111111111111111 - nodes in this community are weakly interconnected._
- **Why does `react` connect `useToast` to `Gramophone.tsx`, `WaysTable.tsx`, `VoiceRecorder.tsx`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `games.ts`, `Crate.tsx`, `src/constants.ts`, `ShopWindow.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `payload.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `counter/page.tsx`, `ItemSheet.tsx`, `faNum`, `MenuExperience.tsx`, `Tapes.tsx`, `views.tsx`, `SailNav.tsx`, `server-only`, `trayStore.ts`, `track`, `MenuDesk.tsx`, `Booth.tsx`, `requireStaff`, `src/constants.ts`, `[locale]/layout.tsx`, `web/package.json`, `LiveRefresh.tsx`, `session.ts`, `PhoneCorner.tsx`, `SignboardRoom.tsx`, `faNum`, `Insights.tsx`, `EngineRoom.tsx`, `SeasonFeature.tsx`, `(payload)/layout.tsx`, `notes.ts`, `engine/page.tsx`, `FlavorMap.tsx`, `MenuHero.tsx`, `PhoneDesk.tsx`, `config.ts`?**
  _High betweenness centrality (0.134) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09154437456324249 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `passes.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `[locale]/voices/page.tsx`, `boot.ts`, `Crate.tsx`, `toFaDigits`, `src/constants.ts`, `WritingDesk.tsx`, `payload.ts`, `[locale]/page.tsx`, `PricesRoom.tsx`, `counter/page.tsx`, `useToast`, `Tapes.tsx`, `keys.ts`, `server-only`, `home/data.ts`, `Booth.tsx`, `menu/queries.ts`, `requireStaff`, `security.ts`, `session.ts`, `SignboardRoom.tsx`, `surveys/queries.ts`, `games/actions.ts`, `contracts/src/index.ts`, `notes.ts`, `llms.ts`, `engine/page.tsx`?**
  _High betweenness centrality (0.066) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._