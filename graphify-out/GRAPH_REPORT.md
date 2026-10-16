# Graph Report - Abi Cafe  (2026-10-17)

## Corpus Check
- 476 files · ~265,128 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 79 file(s) not represented in the graph (top: .css 67, (none) 7, .example 2)

## Summary
- 2950 nodes · 8249 edges · 146 communities (117 shown, 29 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2a605e5f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- passes.ts
- Gramophone.tsx
- PhoneCorner.tsx
- WaysTable.tsx
- VoiceRecorder.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SailNav.tsx
- state.ts
- dependencies
- games.ts
- TicketBooth.tsx
- toFaDigits
- track
- ref_node_crypto
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- session.ts
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- PricesRoom.tsx
- counter/page.tsx
- session.ts
- ItemSheet.tsx
- faNum
- payload
- counter/me/page.tsx
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- اتاق‌ها (staff rooms, one per door)
- toFaDigits
- react
- notes.ts
- SailNav.tsx
- seed.ts
- Morning daily job (archive board, expire sold-out, roll up stats)
- trayStore.ts
- [locale]/menu/page.tsx
- toFaDigits
- Voices.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- Posts.ts
- requireStaff
- PasswordForm.tsx
- contracts/package.json
- compilerOptions
- holds
- json
- surveys/queries.ts
- security.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- counter/layout.tsx
- web/package.json
- ref_vitest
- revalidate.ts
- keys.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- reports/page.tsx
- persian.ts
- pwa.ts
- RecordFlow.tsx
- کار تیمی (Team workflow guide)
- toFaDigits
- SignboardRoom.tsx
- useToast
- update.sh
- EngineRoom.tsx
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- site.ts
- next.config.ts
- demo-meals.ts
- route.tsx
- Users.ts
- contracts/src/index.ts
- (payload)/layout.tsx
- setup-password.sh
- tokens/package.json
- DoozTable.tsx
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- dotenv
- useHall.ts
- TasksRoom.tsx
- ref_vitest
- dependencies
- menu/queries.ts
- devDependencies
- engine/page.tsx
- shot.mjs
- qr.ts
- devDependencies
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- gameToken.ts
- migrations/index.ts
- @payloadcms/db-postgres
- react
- طرح پروفایل مهمان‌ها («کارت آبی»)
- install.sh
- @playwright/test
- engine/server.ts
- config.ts
- menu/constants.ts
- boot.ts
- tokens/src/index.ts
- Never invent café facts (prices, address, hours)
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- payload.config.ts
- install-git-hooks.sh
- AGENTS.md
- cdn-mode.sh
- engine-setup.sh
- SurveyRunner.tsx
- serverErrors.ts
- Dooz
- Three-stamp login sheet (phone, code, name/face)
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 160 edges
2. `next` - 126 edges
3. `toFaDigits()` - 101 edges
4. `react` - 96 edges
5. `actor()` - 60 edges
6. `say()` - 55 edges
7. `faNum()` - 51 edges
8. `payload` - 44 edges
9. `MenuDesk()` - 40 edges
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

## Communities (146 total, 29 thin omitted)

### Community 0 - "passes.ts"
Cohesion: 0.13
Nodes (19): dynamic, MISSES, dynamic, GET(), avatarOf(), Claim, claimPass(), currentPass() (+11 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 3 - "WaysTable.tsx"
Cohesion: 0.15
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), InstaGlyph(), MapBand(), Phone(), Tile() (+11 more)

### Community 4 - "VoiceRecorder.tsx"
Cohesion: 0.16
Nodes (21): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+13 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (41): DELETE(), dynamic, codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deleteMember(), deviceOf() (+33 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (54): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, CategoryDraft (+46 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (28): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar() (+20 more)

### Community 8 - "SailNav.tsx"
Cohesion: 0.15
Nodes (18): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+10 more)

### Community 9 - "state.ts"
Cohesion: 0.22
Nodes (13): manifest(), SectionId, ensureEngine(), guestMode(), offSections(), counterModeNow(), G, guestModeNow() (+5 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.14
Nodes (22): claim(), Door(), go(), ERRORS, GuestPass, Naming(), GameGlyph(), clock (+14 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (33): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+25 more)

### Community 13 - "toFaDigits"
Cohesion: 0.13
Nodes (28): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+20 more)

### Community 14 - "track"
Cohesion: 0.21
Nodes (12): flush(), flushTrack(), getSource(), optedOut(), queue, sessionId(), track(), KEPT (+4 more)

### Community 15 - "ref_node_crypto"
Cohesion: 0.33
Nodes (3): qrcode, bytes, require

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (33): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+25 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.09
Nodes (29): dynamic, MePage(), metadata, announceCard(), CardFace(), ERRORS, MyCard(), Profile() (+21 more)

### Community 20 - "session.ts"
Cohesion: 0.10
Nodes (37): asMedia(), MediaLike, ORIGIN, relativeUrl(), thumb(), Window, getStoryBody(), getWritingDesk() (+29 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.08
Nodes (29): HomePage(), revalidate, normalizeFa(), slugify(), Pick, Shelf, glide(), HOLDS (+21 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.15
Nodes (27): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+19 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.05
Nodes (63): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), cleanHandle() (+55 more)

### Community 24 - "games/package.json"
Cohesion: 0.09
Nodes (22): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+14 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.11
Nodes (31): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices (+23 more)

### Community 26 - "counter/page.tsx"
Cohesion: 0.10
Nodes (33): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+25 more)

### Community 27 - "session.ts"
Cohesion: 0.15
Nodes (29): forgetRate(), ActionResult, audit(), badgesAction(), changePasswordAction(), createPersonAction(), keeper(), loginAction() (+21 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (29): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), Dots(), DownIcon(), flagOf() (+21 more)

### Community 29 - "faNum"
Cohesion: 0.09
Nodes (33): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), faNum() (+25 more)

### Community 30 - "payload"
Cohesion: 0.15
Nodes (17): guardFields(), allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField(), userOf() (+9 more)

### Community 31 - "counter/me/page.tsx"
Cohesion: 0.18
Nodes (12): ClosedRoom(), dynamic, metadata, dynamic, MePage(), metadata, ExitIcon(), Leave() (+4 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.08
Nodes (40): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+32 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (12): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+4 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 36 - "toFaDigits"
Cohesion: 0.09
Nodes (44): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+36 more)

### Community 37 - "react"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 38 - "notes.ts"
Cohesion: 0.26
Nodes (10): tehranDate(), dayFor(), ForMeItem, getTasksBoard(), idOf(), namesOf(), NoteKind, notesForMe() (+2 more)

### Community 39 - "SailNav.tsx"
Cohesion: 0.18
Nodes (11): CARD_EVENT, CardHint, readCardHint(), CardStamp(), HeaderShell(), Move, MOVES, SailNav() (+3 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (18): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+10 more)

### Community 43 - "[locale]/menu/page.tsx"
Cohesion: 0.15
Nodes (20): robots(), AboutPage(), revalidate, MEAL_LABEL, MenuPage(), revalidate, metadata, revalidate (+12 more)

### Community 44 - "toFaDigits"
Cohesion: 0.09
Nodes (47): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+39 more)

### Community 45 - "Voices.ts"
Cohesion: 0.14
Nodes (13): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+5 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (68): faMoney(), deleteShelfAction(), reorderCategoriesAction(), reorderItemsAction(), setCategoryVisibleAction(), setTasteAction(), Desk, DeskCategory (+60 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.08
Nodes (36): ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay() (+28 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.18
Nodes (11): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+3 more)

### Community 49 - "Posts.ts"
Cohesion: 0.18
Nodes (11): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+3 more)

### Community 50 - "requireStaff"
Cohesion: 0.08
Nodes (45): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+37 more)

### Community 51 - "PasswordForm.tsx"
Cohesion: 0.14
Nodes (18): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, Eye(), JsFlag() (+10 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "holds"
Cohesion: 0.11
Nodes (19): GamePasses, isStaff(), ownerOrKeeper(), StaffPhotos, holds(), group, hidden(), MemberCodes (+11 more)

### Community 55 - "json"
Cohesion: 0.19
Nodes (25): POST(), dynamic, POST(), dynamic, POST(), dynamic, POST(), GET() (+17 more)

### Community 56 - "surveys/queries.ts"
Cohesion: 0.12
Nodes (24): metadata, revalidate, SurveysPage(), getNotebook(), NoteSurvey, toDraft(), getOpenSurveys(), isSurveyOpen() (+16 more)

### Community 57 - "security.ts"
Cohesion: 0.11
Nodes (21): dynamic, dynamic, GET(), PURPOSES, downsample(), dynamic, maxDuration, POST() (+13 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (16): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "counter/layout.tsx"
Cohesion: 0.11
Nodes (26): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+18 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "ref_vitest"
Cohesion: 0.16
Nodes (8): call(), created, photoFile, speak(), fakeReq(), revalidateSite, runAfterChange(), vite-tsconfig-paths

### Community 63 - "revalidate.ts"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "keys.ts"
Cohesion: 0.11
Nodes (35): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), Face(), KeyBoard(), label(), NewPersonSheet(), ordered(), PersonSheet(), PersonVM (+27 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "reports/page.tsx"
Cohesion: 0.18
Nodes (13): dynamic, metadata, ReportsRoom(), Logbook, dayLabel(), DEVICE, fa(), faD() (+5 more)

### Community 68 - "persian.ts"
Cohesion: 0.16
Nodes (9): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, clamp(), Filter, FlavorMap() (+1 more)

### Community 69 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (23): metadata, RecordPage(), formatDuration(), TapeCard(), coil(), CORD_IN, DeskState, LIGHT (+15 more)

### Community 71 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 72 - "toFaDigits"
Cohesion: 0.31
Nodes (11): Card(), SeasonFeature(), SeasonLeft(), SeasonPick, SeasonTile(), two(), useDepth(), useNow() (+3 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "useToast"
Cohesion: 0.12
Nodes (25): NameEditor(), PenIcon(), Sheet(), Toast, useToast(), reorderRecordsAction(), AddSheet(), Crate() (+17 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "EngineRoom.tsx"
Cohesion: 0.13
Nodes (26): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+18 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "site.ts"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 83 - "route.tsx"
Cohesion: 0.11
Nodes (23): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+15 more)

### Community 84 - "Users.ts"
Cohesion: 0.18
Nodes (12): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+4 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (18): deviceOf(), dynamic, POST(), ANALYTICS_EVENTS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput (+10 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 91 - "Hall"
Cohesion: 0.14
Nodes (11): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, Invite (+3 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 96 - "useHall.ts"
Cohesion: 0.25
Nodes (8): Closed, Invite, Line, Outgoing, Table, toList(), connect(), GameName

### Community 97 - "TasksRoom.tsx"
Cohesion: 0.12
Nodes (25): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+17 more)

### Community 98 - "ref_vitest"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 99 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 100 - "menu/queries.ts"
Cohesion: 0.12
Nodes (19): GET(), revalidate, GET(), revalidate, everything(), globalChange(), lastChange(), newest() (+11 more)

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 103 - "engine/page.tsx"
Cohesion: 0.16
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 105 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 107 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 110 - "gameToken.ts"
Cohesion: 0.31
Nodes (6): token(), until(), wait(), sign(), signGuestToken(), verifyGuestToken()

### Community 113 - "react"
Cohesion: 0.15
Nodes (8): metadata, NotFound(), TrackNotFound(), firstAnswer, heard(), LIVE_EVENT, LiveRefresh(), react

### Community 114 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 117 - "@playwright/test"
Cohesion: 0.10
Nodes (13): pages, OWNED, codes, phone(), tag, adminApi(), BASE, isOn() (+5 more)

### Community 119 - "engine/server.ts"
Cohesion: 0.21
Nodes (18): DEFAULT_MODES, device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER() (+10 more)

### Community 123 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 124 - "menu/constants.ts"
Cohesion: 0.14
Nodes (16): ChoiceGroupVM, Bean(), Cube(), CupDiagram(), ING, TasteMeter(), DIET_TAGS, DietTag (+8 more)

### Community 125 - "boot.ts"
Cohesion: 0.40
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 126 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "payload.config.ts"
Cohesion: 0.09
Nodes (25): formatSlug(), slugField(), AnalyticsEvents, Authors, group, JournalCategories, Tags, closed (+17 more)

### Community 138 - "SurveyRunner.tsx"
Cohesion: 0.16
Nodes (19): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), toFaDigits(), FirstAsk(), Answers, Final() (+11 more)

### Community 143 - "Dooz"
Cohesion: 0.17
Nodes (10): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+2 more)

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 928 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **29 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `requireStaff` to `passes.ts`, `Gramophone.tsx`, `PhoneCorner.tsx`, `WaysTable.tsx`, `VoiceRecorder.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `state.ts`, `SurveyRunner.tsx`, `serverErrors.ts`, `toFaDigits`, `track`, `TicketBooth.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `counter/page.tsx`, `session.ts`, `ItemSheet.tsx`, `counter/me/page.tsx`, `MenuExperience.tsx`, `toFaDigits`, `SailNav.tsx`, `trayStore.ts`, `[locale]/menu/page.tsx`, `MenuDesk.tsx`, `PasswordForm.tsx`, `surveys/queries.ts`, `security.ts`, `counter/layout.tsx`, `web/package.json`, `revalidate.ts`, `keys.ts`, `reports/page.tsx`, `RecordFlow.tsx`, `toFaDigits`, `SignboardRoom.tsx`, `useToast`, `EngineRoom.tsx`, `site.ts`, `next.config.ts`, `route.tsx`, `(payload)/layout.tsx`, `SectionGate.tsx`, `TasksRoom.tsx`, `ref_vitest`, `menu/queries.ts`, `engine/page.tsx`, `react`, `engine/server.ts`, `config.ts`?**
  _High betweenness centrality (0.270) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `passes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1341991341991342 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Gramophone.tsx`, `PhoneCorner.tsx`, `WaysTable.tsx`, `VoiceRecorder.tsx`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `SurveyRunner.tsx`, `games.ts`, `TicketBooth.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `session.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `counter/page.tsx`, `session.ts`, `ItemSheet.tsx`, `faNum`, `counter/me/page.tsx`, `MenuExperience.tsx`, `toFaDigits`, `react`, `SailNav.tsx`, `trayStore.ts`, `toFaDigits`, `MenuDesk.tsx`, `Booth.tsx`, `PasswordForm.tsx`, `counter/layout.tsx`, `web/package.json`, `keys.ts`, `persian.ts`, `RecordFlow.tsx`, `toFaDigits`, `SignboardRoom.tsx`, `useToast`, `EngineRoom.tsx`, `Insights.tsx`, `route.tsx`, `(payload)/layout.tsx`, `DoozTable.tsx`, `useHall.ts`, `TasksRoom.tsx`, `engine/page.tsx`, `config.ts`?**
  _High betweenness centrality (0.145) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08636363636363636 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `passes.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `SurveyRunner.tsx`, `TicketBooth.tsx`, `toFaDigits`, `WritingDesk.tsx`, `session.ts`, `[locale]/page.tsx`, `session.ts`, `counter/me/page.tsx`, `toFaDigits`, `notes.ts`, `[locale]/menu/page.tsx`, `toFaDigits`, `MenuDesk.tsx`, `requireStaff`, `json`, `surveys/queries.ts`, `security.ts`, `counter/layout.tsx`, `keys.ts`, `SignboardRoom.tsx`, `useToast`, `route.tsx`, `contracts/src/index.ts`, `TasksRoom.tsx`, `menu/queries.ts`, `engine/page.tsx`, `engine/server.ts`, `boot.ts`?**
  _High betweenness centrality (0.055) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._