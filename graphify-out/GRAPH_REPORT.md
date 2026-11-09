# Graph Report - Abi Cafe  (2026-11-09)

## Corpus Check
- 595 files · ~360,342 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 96 file(s) not represented in the graph (top: .css 83, (none) 8, .example 2)

## Summary
- 3842 nodes · 11170 edges · 197 communities (147 shown, 50 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 121 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `53ab279f`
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
- TabPoints.tsx
- dependencies
- HallView.tsx
- server-only
- Posts.ts
- TableRoom.tsx
- menu/actions.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- VoiceRecorder.tsx
- counter/page.tsx
- [locale]/page.tsx
- Surveys.ts
- [locale]/menu/page.tsx
- games/package.json
- persian.ts
- [slug]/page/[n]/page.tsx
- player.ts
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
- state/route.ts
- Browse.tsx
- contracts/src/index.ts
- trayStore.ts
- counter/actions.ts
- apiGate
- StaffNotes.ts
- MenuDesk.tsx
- faNum
- getMenu
- session.ts
- next
- SeasonFeature.tsx
- contracts/package.json
- compilerOptions
- HomeInstall.tsx
- card.ts
- menu/constants.ts
- keys.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- 20261031_015100_v26_cup_layers.ts
- games.ts
- web/package.json
- WaysTable.tsx
- tehranDate
- Tapes.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Rail.tsx
- ShopWindow.tsx
- read.mjs
- instagram.ts
- calls.ts
- tags.ts
- games/actions.ts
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
- engine/server.ts
- SailNav.tsx
- (payload)/layout.tsx
- [locale]/menu/page.tsx
- setup-password.sh
- tokens/package.json
- SiteFooter.tsx
- Hall.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- security.ts
- scripts
- [locale]/games/page.tsx
- Shelves.tsx
- voices/data.ts
- members/collections.ts
- ProfileHome.tsx
- config.ts
- track
- AGENTS.md
- llms.ts
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- SurveyResults.tsx
- InstagramShelf.tsx
- devDependencies
- SignboardRoom.tsx
- install.sh
- seo-round2.test.ts
- @playwright/test
- engine/page.tsx
- Architecture doc
- menu/[slug]/page.tsx
- Voices.ts
- HourPicks.tsx
- points/actions.ts
- call-voices.mjs
- instagram-avatar-genz.cjs
- SurveyRunner.tsx
- sfx.ts
- payload.config.ts
- [locale]/layout.tsx
- install-git-hooks.sh
- inkCenter.ts
- import-music.ts
- cdn-mode.sh
- engine-setup.sh
- Morning daily job (archive board, expire sold-out, roll up stats)
- SurveyDesk.tsx
- ref_vitest
- engine.spec.ts
- cardCode.ts
- @payloadcms/db-postgres
- migrations/index.ts
- voice.spec.ts
- toFaDigits
- RichText.tsx
- DoozTable.tsx
- sfx.ts
- ipad.cjs
- client.ts
- Booth
- tokens/src/index.ts
- engine/sections.ts
- persianText.ts
- shot.mjs
- serverErrors.ts
- SheetSwipe.tsx
- counter-music.spec.ts
- Postmark.tsx
- RecordFlow.tsx
- Never invent café facts (prices, address, hours)
- engine-setup.mjs
- members.spec.ts
- fonts.ts
- games.spec.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 209 edges
2. `toFaDigits()` - 151 edges
3. `next` - 142 edges
4. `react` - 124 edges
5. `actor()` - 78 edges
6. `faNum()` - 77 edges
7. `say()` - 73 edges
8. `@payloadcms/db-postgres` - 49 edges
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

## Communities (197 total, 50 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.08
Nodes (47): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+39 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.12
Nodes (30): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+22 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.10
Nodes (30): formatDuration(), Back(), Bars(), Details, EraseButton(), Tab, TABS, Deck() (+22 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.07
Nodes (49): Sheet, DeskImage, addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction() (+41 more)

### Community 5 - "members/server.ts"
Cohesion: 0.07
Nodes (39): dynamic, POST(), dynamic, metadata, TAB_IDS, isTaken(), renewCode(), withCardCode() (+31 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.11
Nodes (55): getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), deleteCategoryAction(), deleteItemAction(), first(), saveCategoryAction() (+47 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.16
Nodes (18): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar() (+10 more)

### Community 8 - "react"
Cohesion: 0.07
Nodes (38): CARD_EVENT, CardHint, readCardHint(), CardStamp(), CharacterFace(), openPhoto(), PhotoCrop(), Source (+30 more)

### Community 9 - "TabPoints.tsx"
Cohesion: 0.19
Nodes (24): ActivityLine, clock, dayOf(), fa(), onDay(), relDay(), weeksOf(), calm() (+16 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.14
Nodes (21): Invite, GameGlyph(), clock, CLOSED, Countdown(), dayKey, HallView(), LineDot() (+13 more)

### Community 12 - "server-only"
Cohesion: 0.13
Nodes (24): Ticket, at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip(), QrGlyph() (+16 more)

### Community 13 - "Posts.ts"
Cohesion: 0.10
Nodes (22): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+14 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.15
Nodes (19): CopyGlyph(), dayOf(), Dossier(), block(), rename(), Filter, FILTERS, icon (+11 more)

### Community 15 - "menu/actions.ts"
Cohesion: 0.07
Nodes (32): roomScrollBack(), roomScrollTo(), roomScrollY(), CategoryDraft, CategoryDraftInput, Flags, ItemDraft, ItemDraftInput (+24 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (19): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+11 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (34): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+26 more)

### Community 19 - "VoiceRecorder.tsx"
Cohesion: 0.22
Nodes (16): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+8 more)

### Community 20 - "counter/page.tsx"
Cohesion: 0.11
Nodes (26): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+18 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (20): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, getRecords(), HarborHero(), HERO_ART, HomeFlow() (+12 more)

### Community 22 - "Surveys.ts"
Cohesion: 0.18
Nodes (11): formatSlug(), slugField(), normalizeFa(), slugify(), MenuCategories, SKINS, common, options (+3 more)

### Community 23 - "[locale]/menu/page.tsx"
Cohesion: 0.13
Nodes (22): robots(), AboutPage(), revalidate, JournalPage(), MEAL_LABEL, MenuPage(), revalidate, metadata (+14 more)

### Community 24 - "games/package.json"
Cohesion: 0.07
Nodes (28): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, @colyseus/sdk (+20 more)

### Community 25 - "persian.ts"
Cohesion: 0.09
Nodes (37): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing() (+29 more)

### Community 26 - "[slug]/page/[n]/page.tsx"
Cohesion: 0.13
Nodes (26): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+18 more)

### Community 27 - "player.ts"
Cohesion: 0.18
Nodes (18): AudioKind, el(), idle(), initial, listeners, Playable, prevTrack(), queue (+10 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (32): Steam(), useDragRail(), DISC_ART, ITEM_ART, TAG_LABEL, ArrowIcon(), CheckIcon(), CupTile() (+24 more)

### Community 29 - "MenuExperience.tsx"
Cohesion: 0.06
Nodes (52): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, Answer (+44 more)

### Community 30 - "formatPrice"
Cohesion: 0.18
Nodes (25): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+17 more)

### Community 31 - "Hall.ts"
Cohesion: 0.15
Nodes (12): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+4 more)

### Community 32 - "ref_path"
Cohesion: 0.06
Nodes (27): Demo, DEMOS, dirname, hum(), ref(), run(), DRAWN, vite-tsconfig-paths (+19 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (12): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+4 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "PhoneCorner.tsx"
Cohesion: 0.15
Nodes (20): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+12 more)

### Community 36 - "reports/data.ts"
Cohesion: 0.13
Nodes (23): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+15 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "counter/layout.tsx"
Cohesion: 0.13
Nodes (20): CounterLayout(), metadata, viewport, dynamic, GET(), dynamic, GET(), buildId() (+12 more)

### Community 39 - "state/route.ts"
Cohesion: 0.29
Nodes (8): dynamic, POST(), dynamic, GET(), callsVersion(), tableCooldowns(), currentSitting(), tableCallCancelSchema

### Community 40 - "Browse.tsx"
Cohesion: 0.18
Nodes (17): Browse(), Finding, RowFace(), START, anyHeard(), CALM, inSection(), lineUp() (+9 more)

### Community 41 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (23): deviceOf(), dynamic, POST(), dynamic, attribute(), ANALYTICS_EVENTS, VOICE_MOODS, analyticsBatchSchema (+15 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.13
Nodes (25): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+17 more)

### Community 43 - "counter/actions.ts"
Cohesion: 0.07
Nodes (53): dynamic, LoginPage(), metadata, safeNext(), dynamic, MePage(), metadata, forgetRate() (+45 more)

### Community 44 - "apiGate"
Cohesion: 0.21
Nodes (14): dynamic, dynamic, GET(), Claim, claimPass(), currentPass(), GuestPass, guestTicket() (+6 more)

### Community 45 - "StaffNotes.ts"
Cohesion: 0.29
Nodes (8): isStaff(), publishedOrStaff(), ownMarks(), readMine(), StaffNoteMarks, StaffNotes, NOTE_DETAIL_MAX, NOTE_TEXT_MAX

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (61): faMoney(), Desk, DeskCategory, Dropdown(), HOURS, Option, QUARTERS, TimePick() (+53 more)

### Community 47 - "faNum"
Cohesion: 0.13
Nodes (21): faNum(), CategoryEditor(), Board, BoardItem, AnnounceSheet(), Entry, Group, IDEAS (+13 more)

### Community 48 - "getMenu"
Cohesion: 0.14
Nodes (21): manifest(), everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap() (+13 more)

### Community 49 - "session.ts"
Cohesion: 0.08
Nodes (42): dynamic, metadata, dynamic, metadata, TodayRoom(), asMedia(), MediaLike, ORIGIN (+34 more)

### Community 50 - "next"
Cohesion: 0.08
Nodes (47): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+39 more)

### Community 51 - "SeasonFeature.tsx"
Cohesion: 0.25
Nodes (13): Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two() (+5 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "HomeInstall.tsx"
Cohesion: 0.19
Nodes (10): clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs, subscribe() (+2 more)

### Community 55 - "card.ts"
Cohesion: 0.09
Nodes (55): daysBetween(), fromJalali(), formatNumber(), PointsBoard, activityOf(), CardFields, Drizzle, isLive() (+47 more)

### Community 56 - "menu/constants.ts"
Cohesion: 0.08
Nodes (31): NEW, ChoiceGroupVM, Bean(), Cube(), ING, TasteMeter(), Menu, DietTag (+23 more)

### Community 57 - "keys.ts"
Cohesion: 0.08
Nodes (46): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, Face() (+38 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (16): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "games.ts"
Cohesion: 0.15
Nodes (16): claim(), Door(), go(), ERRORS, GuestPass, Naming(), avatarOf(), AVATARS (+8 more)

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (25): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+17 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.15
Nodes (20): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+12 more)

### Community 63 - "tehranDate"
Cohesion: 0.11
Nodes (25): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+17 more)

### Community 64 - "Tapes.tsx"
Cohesion: 0.14
Nodes (23): formatDayMonth(), PhotoView(), seekVoice, setVoiceSteps(), toggleVoice(), Stage(), DECK_LIGHT, DECK_WINDOW (+15 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Rail.tsx"
Cohesion: 0.10
Nodes (36): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+28 more)

### Community 67 - "ShopWindow.tsx"
Cohesion: 0.06
Nodes (65): addMonths(), BREAKS, d2g(), d2j(), div(), g2d(), isLeapJalali(), j2d() (+57 more)

### Community 68 - "read.mjs"
Cohesion: 0.19
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 69 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 70 - "calls.ts"
Cohesion: 0.06
Nodes (49): dynamic, GET(), ago(), CallAlerts(), sleep(), Voice, Table, TablesBoard (+41 more)

### Community 71 - "tags.ts"
Cohesion: 0.13
Nodes (27): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readTags() (+19 more)

### Community 72 - "games/actions.ts"
Cohesion: 0.24
Nodes (14): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, ticketOf(), TicketState, joinBase(), joinUrl() (+6 more)

### Community 73 - "tasks/actions.ts"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 74 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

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
Cohesion: 0.15
Nodes (41): dynamic, MISSES, POST(), POST(), dynamic, POST(), dynamic, GET() (+33 more)

### Community 80 - "Tapes.tsx"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "surveys/queries.ts"
Cohesion: 0.19
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 83 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 84 - "engine/server.ts"
Cohesion: 0.08
Nodes (49): dynamic, EnginePage(), metadata, clientIp(), lockAction(), setModeAction(), SwitchResult, unlockAction() (+41 more)

### Community 85 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "[locale]/menu/page.tsx"
Cohesion: 0.20
Nodes (15): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+7 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SiteFooter.tsx"
Cohesion: 0.24
Nodes (13): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+5 more)

### Community 91 - "Hall.ts"
Cohesion: 0.17
Nodes (8): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallState, GAMES, GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "security.ts"
Cohesion: 0.11
Nodes (29): dynamic, dynamic, POST(), dynamic, GET(), PURPOSES, downsample(), dynamic (+21 more)

### Community 96 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 98 - "[locale]/games/page.tsx"
Cohesion: 0.27
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 99 - "Shelves.tsx"
Cohesion: 0.27
Nodes (9): deleteShelfAction(), DeskItem, DeskShelf, fresh(), newOption(), ShelvesView(), pick(), remove() (+1 more)

### Community 100 - "voices/data.ts"
Cohesion: 0.09
Nodes (32): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), RATES (+24 more)

### Community 101 - "members/collections.ts"
Cohesion: 0.14
Nodes (12): CardRulesGlobal, group, hidden(), MemberCodes, memberCollections, MemberPhotos, MemberPoints, MemberPrintRequests (+4 more)

### Community 102 - "ProfileHome.tsx"
Cohesion: 0.14
Nodes (16): Loading(), Moment, isTab(), Last, ProfileHome(), go(), keys(), recall() (+8 more)

### Community 103 - "config.ts"
Cohesion: 0.22
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 104 - "track"
Cohesion: 0.23
Nodes (10): metadata, NotFound(), useSitePath(), AnalyticsTracker(), setSource(), track(), ErrorWatch(), TrackNotFound() (+2 more)

### Community 107 - "llms.ts"
Cohesion: 0.20
Nodes (10): GET(), revalidate, GET(), revalidate, LexNode, hoursLine(), llmsText(), MEAL_EN (+2 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.14
Nodes (19): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+11 more)

### Community 110 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 111 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 112 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 116 - "seo-round2.test.ts"
Cohesion: 0.19
Nodes (10): INDEXNOW_KEY, pending, pingIndexNow(), send(), itemsInText(), mentions(), Named, storiesForItems() (+2 more)

### Community 117 - "@playwright/test"
Cohesion: 0.21
Nodes (5): pages, adminApi(), isOn(), settled(), @playwright/test

### Community 118 - "engine/page.tsx"
Cohesion: 0.21
Nodes (9): fa(), Grade, WatchDeck(), when, Drizzle, getWatch(), num(), Row (+1 more)

### Community 119 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 121 - "menu/[slug]/page.tsx"
Cohesion: 0.37
Nodes (11): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, ItemPage(), findItem(), itemPath(), MEAL_LABEL (+3 more)

### Community 122 - "Voices.ts"
Cohesion: 0.21
Nodes (9): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, fakeReq(), revalidateSite (+1 more)

### Community 123 - "HourPicks.tsx"
Cohesion: 0.21
Nodes (6): HourGlyph(), HourPicks(), Daypart, LAYERS, TABLE_CUP, ChalkNote()

### Community 124 - "points/actions.ts"
Cohesion: 0.13
Nodes (30): cardOf(), findCardAction(), FoundCard, MemberDoc, renewCardAction(), RULE_LIMITS, slotClash(), stampAction() (+22 more)

### Community 125 - "call-voices.mjs"
Cohesion: 0.18
Nodes (10): envFile, [model = 'gemini-3.8-flash-tts', voice = 'Zephyr'], ones, out, root, tables(), takes, tens (+2 more)

### Community 126 - "instagram-avatar-genz.cjs"
Cohesion: 0.20
Nodes (7): { chromium }, designs, fluke(), flukeMark(), fs, subs, T

### Community 127 - "SurveyRunner.tsx"
Cohesion: 0.23
Nodes (14): getSource(), FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE (+6 more)

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "payload.config.ts"
Cohesion: 0.07
Nodes (42): guardFields(), AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog (+34 more)

### Community 130 - "[locale]/layout.tsx"
Cohesion: 0.18
Nodes (14): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), getPriceRange, getSiteSettings (+6 more)

### Community 132 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 133 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 137 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 138 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (13): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+5 more)

### Community 139 - "ref_vitest"
Cohesion: 0.24
Nodes (8): token(), until(), wait(), sign(), signGuestToken(), verifyGuestToken(), guestNameSchema, passClaimSchema

### Community 140 - "engine.spec.ts"
Cohesion: 0.16
Nodes (4): OWNED, BASE, KEEPER, ROOMS

### Community 144 - "cardCode.ts"
Cohesion: 0.40
Nodes (8): up(), cardCodeKey(), issueCardCode(), newCardCode(), sealCardCode(), sealKey(), secret(), CARD_CODE_LENGTH

### Community 149 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 151 - "toFaDigits"
Cohesion: 0.10
Nodes (32): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, toFaDigits(), weekday, CardFront(), announceCard() (+24 more)

### Community 152 - "RichText.tsx"
Cohesion: 0.24
Nodes (8): Embed(), parseEmbed(), Provider, BlockNode, converters(), FigureFields, GalleryFields, QAFields

### Community 153 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 154 - "sfx.ts"
Cohesion: 0.44
Nodes (8): audio(), beep(), clack(), click(), dialPulses(), dialTone(), lift(), tone()

### Community 155 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 156 - "client.ts"
Cohesion: 0.29
Nodes (7): flush(), flushTrack(), optedOut(), queue, sessionId(), AnalyticsEventInput, AnalyticsEventName

### Community 157 - "Booth"
Cohesion: 0.20
Nodes (11): Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo(), byDay() (+3 more)

### Community 158 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 159 - "engine/sections.ts"
Cohesion: 0.17
Nodes (21): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), CounterMode, DEFAULT_MODES, GUEST_MODES (+13 more)

### Community 160 - "persianText.ts"
Cohesion: 0.52
Nodes (6): cleanFa(), clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 166 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 173 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (21): metadata, RecordPage(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+13 more)

### Community 182 - "members.spec.ts"
Cohesion: 0.32
Nodes (3): axe(), getCard(), latin()

### Community 188 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 189 - "games.spec.ts"
Cohesion: 0.25
Nodes (4): codes, phone(), tag, @axe-core/playwright

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1182 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **50 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Stats.tsx`, `Gramophone.tsx`, `[locale]/layout.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `react`, `TabPoints.tsx`, `SurveyDesk.tsx`, `server-only`, `TableRoom.tsx`, `menu/actions.ts`, `WritingDesk.tsx`, `VoiceRecorder.tsx`, `counter/page.tsx`, `[locale]/page.tsx`, `[locale]/menu/page.tsx`, `toFaDigits`, `[slug]/page/[n]/page.tsx`, `ItemSheet.tsx`, `MenuExperience.tsx`, `formatPrice`, `engine/sections.ts`, `PhoneCorner.tsx`, `serverErrors.ts`, `counter/layout.tsx`, `counter/actions.ts`, `apiGate`, `RecordFlow.tsx`, `MenuDesk.tsx`, `getMenu`, `session.ts`, `SeasonFeature.tsx`, `keys.ts`, `fonts.ts`, `web/package.json`, `WaysTable.tsx`, `tehranDate`, `Tapes.tsx`, `Rail.tsx`, `ShopWindow.tsx`, `games/actions.ts`, `next.config.ts`, `surveys/queries.ts`, `engine/server.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `[locale]/menu/page.tsx`, `SiteFooter.tsx`, `SectionGate.tsx`, `security.ts`, `[locale]/games/page.tsx`, `config.ts`, `track`, `InstagramShelf.tsx`, `menu/[slug]/page.tsx`, `HourPicks.tsx`, `points/actions.ts`, `SurveyRunner.tsx`?**
  _High betweenness centrality (0.235) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Stats.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08470588235294117 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Stats.tsx`, `Gramophone.tsx`, `Booth.tsx`, `[locale]/layout.tsx`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `TabPoints.tsx`, `SurveyDesk.tsx`, `HallView.tsx`, `server-only`, `TableRoom.tsx`, `WritingDesk.tsx`, `VoiceRecorder.tsx`, `counter/page.tsx`, `[locale]/page.tsx`, `toFaDigits`, `RichText.tsx`, `persian.ts`, `DoozTable.tsx`, `player.ts`, `ItemSheet.tsx`, `MenuExperience.tsx`, `formatPrice`, `PhoneCorner.tsx`, `counter/layout.tsx`, `SheetSwipe.tsx`, `Browse.tsx`, `trayStore.ts`, `counter/actions.ts`, `Postmark.tsx`, `RecordFlow.tsx`, `MenuDesk.tsx`, `faNum`, `session.ts`, `SeasonFeature.tsx`, `HomeInstall.tsx`, `menu/constants.ts`, `keys.ts`, `games.ts`, `web/package.json`, `WaysTable.tsx`, `Tapes.tsx`, `Rail.tsx`, `ShopWindow.tsx`, `calls.ts`, `Composer.tsx`, `Insights.tsx`, `engine/server.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `Shelves.tsx`, `voices/data.ts`, `ProfileHome.tsx`, `track`, `SurveyResults.tsx`, `SignboardRoom.tsx`, `seo-round2.test.ts`, `menu/[slug]/page.tsx`, `HourPicks.tsx`, `points/actions.ts`, `SurveyRunner.tsx`?**
  _High betweenness centrality (0.151) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12436974789915967 - nodes in this community are weakly interconnected._
- **Why does `@payloadcms/db-postgres` connect `@payloadcms/db-postgres` to `Stats.tsx`, `payload.config.ts`, `20261001_224607_v3_staff_keys.ts`, `20261004_164725_v8_staff_photos.ts`, `cardCode.ts`, `20260930_015645_v2_music.ts`, `migrations/index.ts`, `20260930_022547_v2_menu_taste.ts`, `20261006_192307_v12_voice_moods.ts`, `ref_path`, `20261003_204607_v5_seasonal_items.ts`, `20261101_002201_v27a_tables_key.ts`, `20261102_233138_v28a_drink_ingredients.ts`, `20261006_233000_v13_game_passes.ts`, `20261007_004153_v14_menu_choices.ts`, `20261013_041522_v17_tasks_key.ts`, `20261005_022113_v10_about_faq.ts`, `20261013_041521_v16_staff_notes.ts`, `20261016_150125_v20_voice_listens.ts`, `20261017_080213_v21_home_instagram.ts`, `session.ts`, `20260929_223055_initial.ts`, `20261017_221037_v22_instagram_abicafebar.ts`, `20261031_015029_v26a_cup_ingredients.ts`, `20261006_065057_v11_web_vitals.ts`, `20261101_002200_v27_cafe_tables.ts`, `menu/constants.ts`, `20261031_015100_v26_cup_layers.ts`, `20261108_151803_v31_member_links.ts`, `web/package.json`, `20261108_164101_v32_seen_tier.ts`, `card.ts`, `20261007_015741_v15_members.ts`, `20261020_225353_v23_card_skins.ts`, `20261028_010023_v24_voice_photo_shown.ts`, `20261029_115200_v25a_menu_emblems_tags.ts`, `20261108_170451_v33_table_calls.ts`, `20261108_173557_v34_urgent_call.ts`, `Insights.tsx`, `20261004_151351_v7_voice_photos.ts`, `seed.ts`, `engine/page.tsx`, `20261002_131854_v4_counter_rooms.ts`?**
  _High betweenness centrality (0.089) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._