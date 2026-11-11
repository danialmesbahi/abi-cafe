# Graph Report - Abi Cafe  (2026-11-11)

## Corpus Check
- 609 files · ~368,850 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 96 file(s) not represented in the graph (top: .css 83, (none) 8, .example 2)

## Summary
- 3921 nodes · 11371 edges · 203 communities (150 shown, 53 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 122 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8368f506`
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
- toFaDigits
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
- og
- games/package.json
- PricesRoom.tsx
- apps_web_src_payload_types
- kit.tsx
- ItemSheet.tsx
- MenuExperience.tsx
- formatPrice
- Hall.ts
- instagram-avatar.cjs
- CLAUDE.md (project instructions for Claude)
- scripts
- src/constants.ts
- config.ts
- instagramFeed.ts
- [locale]/layout.tsx
- SurveyDesk.tsx
- Voices.ts
- contracts/src/index.ts
- trayStore.ts
- counter/actions.ts
- menu/[slug]/page.tsx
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
- menu/constants.ts
- session.ts
- Surveys.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- 20261031_015100_v26_cup_layers.ts
- tables/actions.ts
- web/package.json
- state.ts
- tehranDate
- PhoneCorner.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Shell.tsx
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
- llms.ts
- SailNav.tsx
- (payload)/layout.tsx
- reports/data.ts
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
- toFaDigits
- pwa.ts
- VoiceRecorder.tsx
- AGENTS.md
- HourPicks.tsx
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- boot.ts
- members/collections.ts
- [locale]/games/page.tsx
- SignboardRoom.tsx
- install.sh
- WaysTable.tsx
- @playwright/test
- engine/page.tsx
- Architecture doc
- surveys/data.ts
- DoozTable.tsx
- games.spec.ts
- theme.ts
- points/actions.ts
- ipad.cjs
- instagram-avatar-genz.cjs
- LiveRefresh.tsx
- sfx.ts
- cardCode.ts
- Morning daily job (archive board, expire sold-out, roll up stats)
- install-git-hooks.sh
- tags.ts
- ref_path
- cdn-mode.sh
- engine-setup.sh
- skins.ts
- InstagramShelf.tsx
- read.mjs
- CardStamp.tsx
- dependencies
- card.ts
- counter-music.spec.ts
- SeasonFeature.tsx
- inkCenter.ts
- call-voices.mjs
- sitemap.ts
- DieCard.tsx
- persianText.ts
- SurveyResults.tsx
- @payloadcms/db-postgres
- migrations/index.ts
- ref_node_crypto
- voices/route.ts
- serverErrors.ts
- tokens/src/index.ts
- music-tags.test.ts
- voice.spec.ts
- Picture.tsx
- notes.ts
- members.spec.ts
- shot.mjs
- e/route.ts
- SeasonLayer.tsx
- ModerationPanel.tsx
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

## Communities (203 total, 53 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.07
Nodes (49): RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton(), Tab (+41 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.10
Nodes (31): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+23 more)

### Community 5 - "members/server.ts"
Cohesion: 0.12
Nodes (25): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar (+17 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.08
Nodes (71): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, getStoryBody() (+63 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (24): ArticlePage(), authorLd(), generateStaticParams(), revalidate, formatDate(), ArticleBar(), BackIcon(), BackToJournal() (+16 more)

### Community 8 - "toFaDigits"
Cohesion: 0.15
Nodes (21): toFaDigits(), grouped(), CardFront(), Ceremony(), story(), load(), saveStory(), storyBlob() (+13 more)

### Community 9 - "json"
Cohesion: 0.18
Nodes (37): POST(), POST(), dynamic, GET(), DELETE(), dynamic, GET(), PATCH() (+29 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.14
Nodes (21): GuestPass, GameGlyph(), clock, CLOSED, Countdown(), dayKey, HallView(), LineDot() (+13 more)

### Community 12 - "server-only"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 13 - "sms.ts"
Cohesion: 0.18
Nodes (10): dynamic, MePage(), metadata, TAB_IDS, loadRules(), dev, localPreview(), smsDriver (+2 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.14
Nodes (26): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), CopyGlyph(), dayOf() (+18 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.06
Nodes (47): guardFields(), AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog (+39 more)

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
Nodes (23): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+15 more)

### Community 20 - "notes.ts"
Cohesion: 0.11
Nodes (26): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+18 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (19): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, HarborHero(), HERO_ART, HomeFlow(), Slotted (+11 more)

### Community 22 - "Posts.ts"
Cohesion: 0.16
Nodes (13): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+5 more)

### Community 23 - "og"
Cohesion: 0.13
Nodes (19): generateMetadata(), revalidate, generateMetadata(), generateMetadata(), pageOf(), revalidate, generateMetadata(), generateMetadata() (+11 more)

### Community 24 - "games/package.json"
Cohesion: 0.07
Nodes (28): description, devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest, @colyseus/sdk (+20 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (35): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices (+27 more)

### Community 26 - "apps_web_src_payload_types"
Cohesion: 0.18
Nodes (22): robots(), AboutPage(), CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+14 more)

### Community 27 - "kit.tsx"
Cohesion: 0.11
Nodes (26): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, Eye(), JsFlag() (+18 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.10
Nodes (29): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), flagOf(), ING, ItemSheet() (+21 more)

### Community 29 - "MenuExperience.tsx"
Cohesion: 0.07
Nodes (53): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+45 more)

### Community 30 - "formatPrice"
Cohesion: 0.15
Nodes (27): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+19 more)

### Community 31 - "Hall.ts"
Cohesion: 0.15
Nodes (12): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+4 more)

### Community 32 - "instagram-avatar.cjs"
Cohesion: 0.29
Nodes (7): fs, out(), reach(), sharp, svg(), T, whale()

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "src/constants.ts"
Cohesion: 0.10
Nodes (31): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+23 more)

### Community 36 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.15
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "[locale]/layout.tsx"
Cohesion: 0.09
Nodes (33): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+25 more)

### Community 39 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (13): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+5 more)

### Community 40 - "Voices.ts"
Cohesion: 0.08
Nodes (25): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+17 more)

### Community 41 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (24): dynamic, MISSES, dynamic, dynamic, MISSES, overLimit(), ANALYTICS_EVENTS, QuestionShape (+16 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.16
Nodes (21): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+13 more)

### Community 43 - "counter/actions.ts"
Cohesion: 0.13
Nodes (36): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+28 more)

### Community 44 - "menu/[slug]/page.tsx"
Cohesion: 0.29
Nodes (13): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, ItemPage(), TAG_LABEL, findItem(), itemPath() (+5 more)

### Community 45 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (52): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), Desk, DeskCategory, DeskItem, DeskShelf (+44 more)

### Community 47 - "TodayBoard.tsx"
Cohesion: 0.13
Nodes (21): faNum(), remove(), Board, BoardItem, AnnounceSheet(), Entry, Group, IDEAS (+13 more)

### Community 48 - "getMenu"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 49 - "keys.ts"
Cohesion: 0.11
Nodes (23): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, PersonVM, rank() (+15 more)

### Community 50 - "next"
Cohesion: 0.08
Nodes (47): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+39 more)

### Community 51 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "HomeInstall.tsx"
Cohesion: 0.21
Nodes (9): clock(), HomeInstall(), LABEL, InstallPrompt, InstallState, subs, subscribe(), tell() (+1 more)

### Community 55 - "menu/constants.ts"
Cohesion: 0.10
Nodes (20): NEW, ChoiceGroupVM, Bean(), Cube(), CupDiagram(), ING, TasteMeter(), DietTag (+12 more)

### Community 56 - "session.ts"
Cohesion: 0.08
Nodes (49): dynamic, metadata, TodayRoom(), asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN, relativeUrl() (+41 more)

### Community 57 - "Surveys.ts"
Cohesion: 0.14
Nodes (14): formatSlug(), slugField(), normalizeFa(), slugify(), MenuCategories, EMBLEMS, INKS, MEALS (+6 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "tables/actions.ts"
Cohesion: 0.10
Nodes (23): ago(), CallAlerts(), sleep(), Voice, tableScansSince(), acceptCallAction(), setCallDutyAction(), CallDutySheet() (+15 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (22): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+14 more)

### Community 62 - "state.ts"
Cohesion: 0.25
Nodes (10): CounterMode, GuestMode, Section, SECTIONS, counterModeNow(), G, guestModeNow(), keysIn() (+2 more)

### Community 63 - "tehranDate"
Cohesion: 0.11
Nodes (25): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+17 more)

### Community 64 - "PhoneCorner.tsx"
Cohesion: 0.09
Nodes (44): formatDayMonth(), formatDuration(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice (+36 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Shell.tsx"
Cohesion: 0.07
Nodes (46): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+38 more)

### Community 67 - "views.tsx"
Cohesion: 0.08
Nodes (54): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), g2d(), isLeapJalali() (+46 more)

### Community 68 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 69 - "TabSettings.tsx"
Cohesion: 0.08
Nodes (33): setChoice(), openPhoto(), PhotoCrop(), Source, FaceGrid(), ProfileForm(), save(), sendProfile() (+25 more)

### Community 70 - "instagram.ts"
Cohesion: 0.23
Nodes (13): Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count(), counts(), decode() (+5 more)

### Community 71 - "StaffNotes.ts"
Cohesion: 0.29
Nodes (8): isStaff(), publishedOrStaff(), ownMarks(), readMine(), StaffNoteMarks, StaffNotes, NOTE_DETAIL_MAX, NOTE_TEXT_MAX

### Community 72 - "security.ts"
Cohesion: 0.10
Nodes (30): dynamic, dynamic, POST(), dynamic, POST(), dynamic, GET(), dynamic (+22 more)

### Community 73 - "README.md"
Cohesion: 0.14
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+7 more)

### Community 74 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "Composer.tsx"
Cohesion: 0.10
Nodes (28): Dropdown(), HOURS, Option, QUARTERS, usePhone(), Pick(), Arrow(), blankQ() (+20 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.07
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "json"
Cohesion: 0.12
Nodes (28): dynamic, GET(), TablesBoard, acceptCall(), AcceptResult, alone(), bump(), callDuties() (+20 more)

### Community 80 - "Tapes.tsx"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "surveys/queries.ts"
Cohesion: 0.20
Nodes (12): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+4 more)

### Community 83 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 84 - "llms.ts"
Cohesion: 0.13
Nodes (18): GET(), revalidate, GET(), revalidate, GET(), revalidate, CITY_NAMES, DAY_MAP (+10 more)

### Community 85 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "reports/data.ts"
Cohesion: 0.12
Nodes (23): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+15 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SiteFooter.tsx"
Cohesion: 0.13
Nodes (20): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, clockFa(), DAY_FA, hoursRows() (+12 more)

### Community 91 - "Hall.ts"
Cohesion: 0.15
Nodes (10): clear(), Guest, GuestT, Hall, HallNotice, HallState, Invite, GAMES (+2 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.16
Nodes (12): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+4 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "TableBell.tsx"
Cohesion: 0.23
Nodes (11): noteSitting(), openTableSitting(), SITTING_EVENT, sittingUntil(), Line(), post(), REASON_ICON, stroke (+3 more)

### Community 96 - "[locale]/menu/page.tsx"
Cohesion: 0.10
Nodes (26): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+18 more)

### Community 97 - "games.ts"
Cohesion: 0.18
Nodes (14): claim(), Door(), go(), ERRORS, Naming(), AVATARS, AvatarSlug, avatarSrc() (+6 more)

### Community 98 - "passes.ts"
Cohesion: 0.11
Nodes (25): token(), until(), wait(), dynamic, POST(), dynamic, GET(), cleanFa() (+17 more)

### Community 99 - "ShopWindow.tsx"
Cohesion: 0.17
Nodes (19): Pick, Shelf, Window, glide(), PageMap(), Part, sectionLabel(), Status (+11 more)

### Community 100 - "EngineRoom.tsx"
Cohesion: 0.13
Nodes (23): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+15 more)

### Community 101 - "engine/server.ts"
Cohesion: 0.16
Nodes (23): logoutAction(), cookieName(), currentSessionId(), getStaff, DEFAULT_MODES, device(), engineConfigured(), engineOwner() (+15 more)

### Community 102 - "toFaDigits"
Cohesion: 0.07
Nodes (50): Loading(), AboutTarget, CardAbout(), CharacterFace(), Glyph, GlyphName, CodeSheet(), Digits() (+42 more)

### Community 103 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 104 - "VoiceRecorder.tsx"
Cohesion: 0.20
Nodes (17): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+9 more)

### Community 107 - "HourPicks.tsx"
Cohesion: 0.25
Nodes (5): Daypart, LAYERS, TABLE_CUP, ChalkNote(), react-dom

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.11
Nodes (21): Item, MEALS, main(), brand(), ctx(), dirname, Doc, ensureBucket() (+13 more)

### Community 110 - "boot.ts"
Cohesion: 0.40
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 111 - "members/collections.ts"
Cohesion: 0.13
Nodes (15): CardRulesGlobal, group, hidden(), MemberCodes, memberCollections, MemberPhotos, MemberPoints, MemberPrintRequests (+7 more)

### Community 112 - "[locale]/games/page.tsx"
Cohesion: 0.25
Nodes (10): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, SITE_URL, gamesUrl() (+2 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 116 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 117 - "@playwright/test"
Cohesion: 0.12
Nodes (9): pages, OWNED, adminApi(), BASE, isOn(), KEEPER, settled(), ROOMS (+1 more)

### Community 118 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 119 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 120 - "surveys/data.ts"
Cohesion: 0.18
Nodes (17): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+9 more)

### Community 121 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 122 - "games.spec.ts"
Cohesion: 0.18
Nodes (4): codes, phone(), tag, @axe-core/playwright

### Community 123 - "theme.ts"
Cohesion: 0.25
Nodes (8): applyMode(), MODE_BAR, MODE_CHOICES, MODE_KEY, MODE_SCRIPT, ModeChoice, resolve(), ThemeMode()

### Community 124 - "points/actions.ts"
Cohesion: 0.11
Nodes (36): Sheet(), cardOf(), findCardAction(), FoundCard, MemberDoc, renewCardAction(), RULE_LIMITS, saveRulesAction() (+28 more)

### Community 125 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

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
Cohesion: 0.36
Nodes (9): up(), cardCodeKey(), issueCardCode(), newCardCode(), openCardCode(), sealCardCode(), sealKey(), secret() (+1 more)

### Community 130 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 132 - "tags.ts"
Cohesion: 0.19
Nodes (20): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile() (+12 more)

### Community 133 - "ref_path"
Cohesion: 0.06
Nodes (29): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+21 more)

### Community 137 - "skins.ts"
Cohesion: 0.20
Nodes (14): SkinPicker(), categorySkin(), FOLLOW_CATEGORY, INK_SKIN, isSkin(), itemSkin(), Skin, SKIN_VALUES (+6 more)

### Community 138 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 139 - "read.mjs"
Cohesion: 0.16
Nodes (12): { chromium, devices }, captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main() (+4 more)

### Community 140 - "CardStamp.tsx"
Cohesion: 0.33
Nodes (6): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), MEMBER_HINT_COOKIE

### Community 142 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 143 - "card.ts"
Cohesion: 0.06
Nodes (76): fromJalali(), pad(), formatNumber(), PointsBoard, activityOf(), CardFields, Drizzle, faceDay() (+68 more)

### Community 146 - "SeasonFeature.tsx"
Cohesion: 0.25
Nodes (12): Card(), SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two(), useDepth() (+4 more)

### Community 147 - "inkCenter.ts"
Cohesion: 0.24
Nodes (13): Fit, inkOf(), boxOf(), centerInk(), inkBox(), inkWorker(), inWorker(), keep() (+5 more)

### Community 148 - "call-voices.mjs"
Cohesion: 0.18
Nodes (10): envFile, [model = 'gemini-3.8-flash-tts', voice = 'Zephyr'], ones, out, root, tables(), takes, tens (+2 more)

### Community 150 - "sitemap.ts"
Cohesion: 0.29
Nodes (9): manifest(), everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap() (+1 more)

### Community 151 - "DieCard.tsx"
Cohesion: 0.29
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 152 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 154 - "SurveyResults.tsx"
Cohesion: 0.70
Nodes (4): Bar(), fa(), MOOD_FA, SurveyResults()

### Community 161 - "voices/route.ts"
Cohesion: 0.22
Nodes (7): dynamic, downsample(), dynamic, maxDuration, CONTAINER_MIME, LIMIT_SCALE, surveyResponseSchema

### Community 167 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 169 - "music-tags.test.ts"
Cohesion: 0.42
Nodes (8): ascii(), be32(), cat(), enc, frame(), id3(), jpeg, safe()

### Community 173 - "voice.spec.ts"
Cohesion: 0.40
Nodes (4): call(), created, photoFile, speak()

### Community 176 - "Picture.tsx"
Cohesion: 0.29
Nodes (6): Sheet, DeskImage, CrateRecord, PicturePicker(), send(), shrink()

### Community 178 - "notes.ts"
Cohesion: 0.46
Nodes (6): getTasksBoard(), idOf(), namesOf(), NoteKind, notesForMe(), toVM()

### Community 182 - "members.spec.ts"
Cohesion: 0.32
Nodes (3): axe(), getCard(), latin()

### Community 184 - "e/route.ts"
Cohesion: 0.47
Nodes (5): deviceOf(), dynamic, POST(), attribute(), analyticsBatchSchema

### Community 187 - "ModerationPanel.tsx"
Cohesion: 0.40
Nodes (3): ACTIONS, VoiceDoc, @payloadcms/ui

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1205 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **53 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Stats.tsx`, `Gramophone.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `toFaDigits`, `InstagramShelf.tsx`, `server-only`, `sms.ts`, `TableRoom.tsx`, `CardStamp.tsx`, `WritingDesk.tsx`, `RecordFlow.tsx`, `notes.ts`, `[locale]/page.tsx`, `sitemap.ts`, `og`, `DieCard.tsx`, `SeasonFeature.tsx`, `apps_web_src_payload_types`, `kit.tsx`, `ItemSheet.tsx`, `MenuExperience.tsx`, `formatPrice`, `voices/route.ts`, `src/constants.ts`, `config.ts`, `serverErrors.ts`, `[locale]/layout.tsx`, `SurveyDesk.tsx`, `counter/actions.ts`, `menu/[slug]/page.tsx`, `MenuDesk.tsx`, `getMenu`, `keys.ts`, `PhoneCorner.tsx`, `session.ts`, `tables/actions.ts`, `web/package.json`, `tehranDate`, `PhoneCorner.tsx`, `Shell.tsx`, `views.tsx`, `TabSettings.tsx`, `security.ts`, `next.config.ts`, `surveys/queries.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `SectionGate.tsx`, `[locale]/menu/page.tsx`, `passes.ts`, `ShopWindow.tsx`, `EngineRoom.tsx`, `engine/server.ts`, `toFaDigits`, `VoiceRecorder.tsx`, `HourPicks.tsx`, `[locale]/games/page.tsx`, `WaysTable.tsx`, `engine/page.tsx`, `points/actions.ts`, `LiveRefresh.tsx`?**
  _High betweenness centrality (0.231) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `react` connect `toFaDigits` to `Stats.tsx`, `Gramophone.tsx`, `Booth.tsx`, `MusicRoom.tsx`, `journal/[slug]/page.tsx`, `toFaDigits`, `HallView.tsx`, `server-only`, `CardStamp.tsx`, `TableRoom.tsx`, `WritingDesk.tsx`, `SeasonFeature.tsx`, `notes.ts`, `[locale]/page.tsx`, `RecordFlow.tsx`, `DieCard.tsx`, `PricesRoom.tsx`, `SurveyResults.tsx`, `kit.tsx`, `ItemSheet.tsx`, `MenuExperience.tsx`, `formatPrice`, `src/constants.ts`, `config.ts`, `[locale]/layout.tsx`, `SurveyDesk.tsx`, `trayStore.ts`, `counter/actions.ts`, `menu/[slug]/page.tsx`, `MenuDesk.tsx`, `TodayBoard.tsx`, `Picture.tsx`, `next`, `PhoneCorner.tsx`, `HomeInstall.tsx`, `session.ts`, `SeasonLayer.tsx`, `ModerationPanel.tsx`, `tables/actions.ts`, `web/package.json`, `Postmark.tsx`, `PhoneCorner.tsx`, `Shell.tsx`, `views.tsx`, `TabSettings.tsx`, `Composer.tsx`, `Insights.tsx`, `llms.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `TableBell.tsx`, `[locale]/menu/page.tsx`, `games.ts`, `ShopWindow.tsx`, `EngineRoom.tsx`, `VoiceRecorder.tsx`, `HourPicks.tsx`, `SignboardRoom.tsx`, `WaysTable.tsx`, `engine/page.tsx`, `DoozTable.tsx`, `theme.ts`, `points/actions.ts`, `LiveRefresh.tsx`?**
  _High betweenness centrality (0.118) - this node is a cross-community bridge._
- **Should `Booth.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07019230769230769 - nodes in this community are weakly interconnected._
- **Why does `@payloadcms/db-postgres` connect `@payloadcms/db-postgres` to `cardCode.ts`, `ref_path`, `card.ts`, `payload.config.ts`, `20261006_192307_v12_voice_moods.ts`, `20260929_223055_initial.ts`, `20261006_233000_v13_game_passes.ts`, `migrations/index.ts`, `20260930_015645_v2_music.ts`, `20261001_224607_v3_staff_keys.ts`, `20261101_002201_v27a_tables_key.ts`, `20261020_225353_v23_card_skins.ts`, `20261004_151351_v7_voice_photos.ts`, `20261004_164725_v8_staff_photos.ts`, `20261031_015029_v26a_cup_ingredients.ts`, `20261005_022113_v10_about_faq.ts`, `20261108_164101_v32_seen_tier.ts`, `20261013_041521_v16_staff_notes.ts`, `20261013_041522_v17_tasks_key.ts`, `20261013_055625_v19_watch_events.ts`, `20261016_150125_v20_voice_listens.ts`, `20261017_221037_v22_instagram_abicafebar.ts`, `20261101_002200_v27_cafe_tables.ts`, `20261102_233138_v28a_drink_ingredients.ts`, `20261108_142916_v30_member_points.ts`, `menu/constants.ts`, `session.ts`, `20261013_053221_v18_engine_room.ts`, `20261031_015100_v26_cup_layers.ts`, `20261109_174616_v37_unlocked_tier.ts`, `web/package.json`, `20261028_010023_v24_voice_photo_shown.ts`, `20261109_175952_member_theme.ts`, `20261003_212156_v6_home_sections.ts`, `20261004_191816_v9_menu_meals.ts`, `20261006_065057_v11_web_vitals.ts`, `20261007_015741_v15_members.ts`, `20261017_080213_v21_home_instagram.ts`, `20261029_115200_v25a_menu_emblems_tags.ts`, `20261108_173557_v34_urgent_call.ts`, `20261109_172630_v36_card_missions.ts`, `20261110_105248_v38_tax_percent.ts`, `Insights.tsx`, `reports/data.ts`, `seed.ts`, `engine/page.tsx`?**
  _High betweenness centrality (0.101) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._