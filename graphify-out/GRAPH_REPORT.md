# Graph Report - Abi Cafe  (2026-10-17)

## Corpus Check
- 482 files · ~272,387 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 80 file(s) not represented in the graph (top: .css 68, (none) 7, .example 2)

## Summary
- 3010 nodes · 8407 edges · 143 communities (116 shown, 27 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 103 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fc5bbdd5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- passes.ts
- Gramophone.tsx
- instagramFeed.ts
- WaysTable.tsx
- track
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SailNav.tsx
- Browse.tsx
- dependencies
- HallView.tsx
- Crate.tsx
- toFaDigits
- SurveyResults.tsx
- llms.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- voices/data.ts
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- PricesRoom.tsx
- Shell.tsx
- useToast
- ItemSheet.tsx
- TodayBoard.tsx
- games.ts
- Hall.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- اتاق‌ها (staff rooms, one per door)
- Tapes.tsx
- games/data.ts
- Shell.tsx
- SailNav.tsx
- seed.ts
- payload.ts
- trayStore.ts
- [locale]/layout.tsx
- views.tsx
- gameToken.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- InstagramShelf.tsx
- requireStaff
- persian.ts
- contracts/package.json
- compilerOptions
- Users.ts
- security.ts
- src/constants.ts
- instagram.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- counter/layout.tsx
- web/package.json
- [locale]/games/page.tsx
- menu/route.ts
- counter/actions.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- reports/page.tsx
- menu/constants.ts
- pwa.ts
- DoozTable.tsx
- notes.ts
- menu/queries.ts
- SignboardRoom.tsx
- faNum
- update.sh
- sfx.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- fonts.ts
- next.config.ts
- tags.ts
- [...slug]/route.ts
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
- outbound.ts
- toFaDigits
- devDependencies
- EngineRoom.tsx
- logout/route.ts
- qr.ts
- devDependencies
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- migrations/index.ts
- migrations/index.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- install.sh
- matchScore
- @playwright/test
- RecordFlow.tsx
- config.ts
- route.tsx
- tokens/src/index.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- payload.config.ts
- install-git-hooks.sh
- AGENTS.md
- cdn-mode.sh
- engine-setup.sh
- site.ts
- engine/server.ts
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

## Communities (143 total, 27 thin omitted)

### Community 0 - "passes.ts"
Cohesion: 0.15
Nodes (20): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+12 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "instagramFeed.ts"
Cohesion: 0.16
Nodes (21): GET(), outboundFetch(), ApiMedia, currentToken(), feedFile(), httpsUrl(), InstagramAccount, InstagramPostKind (+13 more)

### Community 3 - "WaysTable.tsx"
Cohesion: 0.10
Nodes (30): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), FirstAsk(), HomeAsk(), instaWay(), art() (+22 more)

### Community 4 - "track"
Cohesion: 0.26
Nodes (10): flush(), flushTrack(), optedOut(), queue, sessionId(), track(), KEPT, WebVitals() (+2 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (43): DELETE(), dynamic, GET(), codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deleteMember() (+35 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (53): getPayloadClient, tehranDate(), saveWindowAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), first() (+45 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (32): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), MediaLike, formatDate() (+24 more)

### Community 8 - "SailNav.tsx"
Cohesion: 0.19
Nodes (16): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+8 more)

### Community 9 - "Browse.tsx"
Cohesion: 0.15
Nodes (21): Browse(), Finding, RowFace(), START, photoOf(), playCounts(), PublicVoice, anyHeard() (+13 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.12
Nodes (23): Invite, GuestPass, GameGlyph(), clock, CLOSED, Countdown(), dayKey, HallView() (+15 more)

### Community 12 - "Crate.tsx"
Cohesion: 0.19
Nodes (15): reorderRecordsAction(), AddSheet(), Crate(), move(), RecordSheet(), toneOf(), TONES, Turntable() (+7 more)

### Community 13 - "toFaDigits"
Cohesion: 0.15
Nodes (24): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+16 more)

### Community 14 - "SurveyResults.tsx"
Cohesion: 0.21
Nodes (9): NoteSurvey, Bar(), fa(), MOOD_FA, SurveyResults(), SurveyResults, ACTIONS, VoiceDoc (+1 more)

### Community 15 - "llms.ts"
Cohesion: 0.15
Nodes (18): GET(), revalidate, GET(), revalidate, everything(), globalChange(), lastChange(), newest() (+10 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (38): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+30 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.09
Nodes (28): dynamic, MePage(), metadata, announceCard(), CardFace(), ERRORS, MyCard(), Profile() (+20 more)

### Community 20 - "voices/data.ts"
Cohesion: 0.16
Nodes (14): decide(), pickShelf(), BoothVoice, VoiceStatus, Findable, findVoices(), hayOf(), hays (+6 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.14
Nodes (18): generateMetadata(), HomePage(), revalidate, HarborHero(), HERO_ART, SpotlightWall(), Daypart, daypartNow() (+10 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.15
Nodes (27): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+19 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.07
Nodes (27): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, @colyseus/sdk (+19 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.12
Nodes (30): PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices, roundTo() (+22 more)

### Community 26 - "Shell.tsx"
Cohesion: 0.11
Nodes (31): dynamic, LoginPage(), metadata, safeNext(), art(), dayLine(), dynamic, HELLO (+23 more)

### Community 27 - "useToast"
Cohesion: 0.13
Nodes (17): changePasswordAction(), setNameAction(), Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon(), NewLockIcon() (+9 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.12
Nodes (25): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+17 more)

### Community 29 - "TodayBoard.tsx"
Cohesion: 0.07
Nodes (40): glide(), HOLDS, label(), SectionOrder(), Picker(), ShopWindow(), Sheet(), Toast (+32 more)

### Community 30 - "games.ts"
Cohesion: 0.22
Nodes (12): claim(), Door(), go(), ERRORS, Naming(), AVATARS, AvatarSlug, avatarSrc() (+4 more)

### Community 31 - "Hall.ts"
Cohesion: 0.12
Nodes (16): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+8 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.10
Nodes (36): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+28 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.12
Nodes (17): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand) (+9 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.12
Nodes (15): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), DailyStats (nightly rollup of raw events), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export) (+7 more)

### Community 36 - "Tapes.tsx"
Cohesion: 0.09
Nodes (40): formatDayMonth(), Cassette(), BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt() (+32 more)

### Community 37 - "games/data.ts"
Cohesion: 0.16
Nodes (16): dynamic, metadata, SITE, SurveysRoom(), SECURE_COOKIES, getTickets(), PassDoc, ticketOf() (+8 more)

### Community 38 - "Shell.tsx"
Cohesion: 0.10
Nodes (27): dynamic, MePage(), metadata, badgesAction(), BadgeContext, Badges, FrameGate(), GLYPH (+19 more)

### Community 39 - "SailNav.tsx"
Cohesion: 0.15
Nodes (13): CARD_EVENT, CardHint, readCardHint(), CardStamp(), HeaderShell(), NAV, NavKey, Move (+5 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "payload.ts"
Cohesion: 0.15
Nodes (25): asMedia(), ORIGIN, relativeUrl(), thumb(), getDesk(), toDeskImage(), getCrate(), getPriceBook() (+17 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (19): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+11 more)

### Community 43 - "[locale]/layout.tsx"
Cohesion: 0.14
Nodes (15): generateMetadata(), SiteLayout(), viewport, metadata, NotFound(), isLocale(), websiteJsonLd(), OG_IMAGE (+7 more)

### Community 44 - "views.tsx"
Cohesion: 0.06
Nodes (67): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+59 more)

### Community 45 - "gameToken.ts"
Cohesion: 0.21
Nodes (9): token(), until(), wait(), GuestClaims, sign(), signGuestToken(), verifyGuestToken(), guestNameSchema (+1 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (65): faMoney(), faNum(), deleteShelfAction(), reorderCategoriesAction(), reorderItemsAction(), saveShelfAction(), setCategoryVisibleAction(), setTasteAction() (+57 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.11
Nodes (25): formatDuration(), ago(), Bars(), Booth(), dropPhoto(), saveWords(), byDay(), day (+17 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.11
Nodes (16): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+8 more)

### Community 49 - "InstagramShelf.tsx"
Cohesion: 0.18
Nodes (11): Album(), Glyph(), KIND, Out(), Play(), Post(), InstagramProfile, InstagramFeed (+3 more)

### Community 50 - "requireStaff"
Cohesion: 0.07
Nodes (43): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+35 more)

### Community 51 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, toLatinDigits(), weekday, slugify()

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Users.ts"
Cohesion: 0.10
Nodes (21): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+13 more)

### Community 55 - "security.ts"
Cohesion: 0.11
Nodes (40): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+32 more)

### Community 56 - "src/constants.ts"
Cohesion: 0.08
Nodes (35): getSource(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer() (+27 more)

### Community 57 - "instagram.ts"
Cohesion: 0.29
Nodes (10): GET(), revalidate, cleanHandle(), count(), counts(), decode(), getInstagramAvatar(), getInstagramProfile() (+2 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.16
Nodes (20): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+12 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "counter/layout.tsx"
Cohesion: 0.19
Nodes (11): CounterLayout(), metadata, viewport, swUrl(), AppFeel(), isWords(), KeyMagnet(), busy() (+3 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "counter/actions.ts"
Cohesion: 0.09
Nodes (53): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), createPersonAction(), keeper() (+45 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.14
Nodes (14): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), i18n / RTL (Persian default locale, clean URLs, logical properties) (+6 more)

### Community 67 - "reports/page.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 68 - "menu/constants.ts"
Cohesion: 0.22
Nodes (10): MenuCategories, Emblem, EMBLEM_ART, EMBLEMS, HOUR_RE, INKS, ITEM_STATUS, MEALS (+2 more)

### Community 69 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 70 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 71 - "notes.ts"
Cohesion: 0.36
Nodes (8): ForMeItem, getTasksBoard(), idOf(), namesOf(), NoteKind, notesForMe(), NoteVM, toVM()

### Community 72 - "menu/queries.ts"
Cohesion: 0.13
Nodes (15): ChoiceGroupVM, Bean(), Cube(), ING, TasteMeter(), clamp(), Filter, FlavorMap() (+7 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "faNum"
Cohesion: 0.14
Nodes (25): issuePassesAction(), replacePassAction(), revokePassAction(), Ticket, at(), Batch, clock, dayKey (+17 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "sfx.ts"
Cohesion: 0.44
Nodes (8): audio(), beep(), clack(), click(), dialPulses(), dialTone(), lift(), tone()

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 81 - "next.config.ts"
Cohesion: 0.18
Nodes (9): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms (+1 more)

### Community 82 - "tags.ts"
Cohesion: 0.13
Nodes (28): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile() (+20 more)

### Community 83 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 84 - "SeasonFeature.tsx"
Cohesion: 0.27
Nodes (11): SeasonCard(), useNow(), Card(), SeasonFeature(), SeasonLeft(), SeasonTile(), two(), useDepth() (+3 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (27): dynamic, MISSES, aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow, responsesToCsv() (+19 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.16
Nodes (4): Args, Args, Args, @payloadcms/next

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "StaffNotes.ts"
Cohesion: 0.29
Nodes (8): isStaff(), publishedOrStaff(), ownMarks(), readMine(), StaffNoteMarks, StaffNotes, NOTE_DETAIL_MAX, NOTE_TEXT_MAX

### Community 91 - "Hall"
Cohesion: 0.24
Nodes (4): clear(), Guest, Hall, isReadyGame()

### Community 93 - "SectionGate.tsx"
Cohesion: 0.12
Nodes (17): manifest(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout() (+9 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 97 - "notes.ts"
Cohesion: 0.12
Nodes (24): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+16 more)

### Community 98 - "ref_vitest"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 99 - "outbound.ts"
Cohesion: 0.40
Nodes (4): Init, kept, proxyAgent(), undici

### Community 100 - "toFaDigits"
Cohesion: 0.12
Nodes (22): asset(), Card, cardFor(), drawable(), GET(), Words(), AboutPage(), generateMetadata() (+14 more)

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 103 - "EngineRoom.tsx"
Cohesion: 0.08
Nodes (38): dynamic, EnginePage(), metadata, lockAction(), setModeAction(), SwitchResult, unlockAction(), EngineDoor() (+30 more)

### Community 104 - "logout/route.ts"
Cohesion: 0.67
Nodes (3): dynamic, POST(), signOut()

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

### Community 114 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 116 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 117 - "@playwright/test"
Cohesion: 0.10
Nodes (13): pages, OWNED, codes, tag, adminApi(), BASE, isOn(), KEEPER (+5 more)

### Community 119 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (35): metadata, RecordPage(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport (+27 more)

### Community 123 - "config.ts"
Cohesion: 0.19
Nodes (11): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+3 more)

### Community 124 - "route.tsx"
Cohesion: 0.16
Nodes (14): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+6 more)

### Community 126 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "payload.config.ts"
Cohesion: 0.05
Nodes (58): Item, MEALS, onRequestError(), guardFields(), formatSlug(), slugField(), AnalyticsEvents, Authors (+50 more)

### Community 137 - "site.ts"
Cohesion: 0.19
Nodes (15): robots(), MEAL_LABEL, MenuPage(), revalidate, metadata, revalidate, VoicesPage(), breadcrumbJsonLd() (+7 more)

### Community 139 - "engine/server.ts"
Cohesion: 0.09
Nodes (40): currentSessionId(), bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), CounterMode, GuestMode (+32 more)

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 943 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **27 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `requireStaff` to `passes.ts`, `Gramophone.tsx`, `payload.config.ts`, `WaysTable.tsx`, `track`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `site.ts`, `engine/server.ts`, `Crate.tsx`, `toFaDigits`, `llms.ts`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `Shell.tsx`, `useToast`, `ItemSheet.tsx`, `TodayBoard.tsx`, `MenuExperience.tsx`, `Tapes.tsx`, `games/data.ts`, `Shell.tsx`, `SailNav.tsx`, `payload.ts`, `trayStore.ts`, `[locale]/layout.tsx`, `views.tsx`, `MenuDesk.tsx`, `InstagramShelf.tsx`, `security.ts`, `src/constants.ts`, `counter/layout.tsx`, `web/package.json`, `[locale]/games/page.tsx`, `menu/route.ts`, `counter/actions.ts`, `reports/page.tsx`, `SignboardRoom.tsx`, `faNum`, `fonts.ts`, `next.config.ts`, `SeasonFeature.tsx`, `(payload)/layout.tsx`, `SectionGate.tsx`, `notes.ts`, `ref_vitest`, `toFaDigits`, `EngineRoom.tsx`, `RecordFlow.tsx`, `config.ts`?**
  _High betweenness centrality (0.247) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08636363636363636 - nodes in this community are weakly interconnected._
- **Why does `react` connect `useToast` to `Gramophone.tsx`, `WaysTable.tsx`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `Browse.tsx`, `HallView.tsx`, `Crate.tsx`, `SurveyResults.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `Shell.tsx`, `ItemSheet.tsx`, `TodayBoard.tsx`, `games.ts`, `MenuExperience.tsx`, `Tapes.tsx`, `Shell.tsx`, `SailNav.tsx`, `payload.ts`, `trayStore.ts`, `[locale]/layout.tsx`, `views.tsx`, `MenuDesk.tsx`, `Booth.tsx`, `src/constants.ts`, `counter/layout.tsx`, `web/package.json`, `counter/actions.ts`, `DoozTable.tsx`, `menu/queries.ts`, `SignboardRoom.tsx`, `faNum`, `Insights.tsx`, `SeasonFeature.tsx`, `(payload)/layout.tsx`, `notes.ts`, `toFaDigits`, `EngineRoom.tsx`, `RecordFlow.tsx`, `config.ts`, `route.tsx`?**
  _High betweenness centrality (0.128) - this node is a cross-community bridge._
- **Should `WaysTable.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09716599190283401 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `passes.ts`, `WaysTable.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `site.ts`, `Browse.tsx`, `engine/server.ts`, `Crate.tsx`, `toFaDigits`, `llms.ts`, `WritingDesk.tsx`, `[locale]/page.tsx`, `Shell.tsx`, `useToast`, `games/data.ts`, `Shell.tsx`, `payload.ts`, `views.tsx`, `MenuDesk.tsx`, `requireStaff`, `security.ts`, `counter/actions.ts`, `notes.ts`, `menu/queries.ts`, `SignboardRoom.tsx`, `faNum`, `notes.ts`, `toFaDigits`, `EngineRoom.tsx`, `logout/route.ts`, `route.tsx`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._