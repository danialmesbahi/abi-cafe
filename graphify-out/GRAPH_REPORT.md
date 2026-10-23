# Graph Report - Abi Cafe  (2026-10-23)

## Corpus Check
- 495 files · ~288,223 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 83 file(s) not represented in the graph (top: .css 70, (none) 8, .example 2)

## Summary
- 3140 nodes · 8740 edges · 150 communities (115 shown, 35 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6ac4006c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- RecordFlow.tsx
- Gramophone.tsx
- instagramFeed.ts
- WaysTable.tsx
- Voices.ts
- members/server.ts
- actor
- journal/[slug]/page.tsx
- toFaDigits
- Stats.tsx
- dependencies
- HallView.tsx
- MusicRoom.tsx
- [locale]/menu/page.tsx
- games.ts
- llms.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- journal/blocks.ts
- کار تیمی (Team workflow guide)
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- PricesRoom.tsx
- Shell.tsx
- useToast
- ItemSheet.tsx
- TodayBoard.tsx
- engine/page.tsx
- Hall.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- اتاق‌ها (staff rooms, one per door)
- PhoneCorner.tsx
- counter/page.tsx
- route.tsx
- SeasonFeature.tsx
- seed.ts
- Surveys.ts
- trayStore.ts
- globals.ts
- season.ts
- tags.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- prices/data.ts
- requireStaff
- music-tags.test.ts
- contracts/package.json
- compilerOptions
- Posts.ts
- security.ts
- counter-music.spec.ts
- track
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- footerPages.ts
- web/package.json
- SurveyRunner.tsx
- menu/route.ts
- counter/actions.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- qrcode
- server-only
- PhoneDesk.tsx
- music/queries.ts
- payload
- PhoneCorner.tsx
- instagram.ts
- TicketBooth.tsx
- update.sh
- passes.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- keys.ts
- next.config.ts
- voice.spec.ts
- toFaDigits
- read.mjs
- contracts/src/index.ts
- (payload)/layout.tsx
- setup-password.sh
- tokens/package.json
- payload.config.ts
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- tehranDate
- pwa.ts
- scripts
- state.ts
- ipad.cjs
- devDependencies
- holds
- EngineRoom.tsx
- Dooz
- qr.ts
- devDependencies
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- migrations/index.ts
- @payloadcms/db-postgres
- useToast
- طرح پروفایل مهمان‌ها («کارت آبی»)
- install.sh
- dependencies
- @playwright/test
- menu/queries.ts
- engine/server.ts
- [locale]/layout.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- serverErrors.ts
- CardStamp.tsx
- install-git-hooks.sh
- AGENTS.md
- Morning daily job (archive board, expire sold-out, roll up stats)
- cdn-mode.sh
- engine-setup.sh
- dotenv
- engine/sections.ts
- Three-stamp login sheet (phone, code, name/face)
- Never invent café facts (prices, address, hours)
- shot.mjs
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 163 edges
2. `next` - 127 edges
3. `toFaDigits()` - 110 edges
4. `react` - 98 edges
5. `actor()` - 63 edges
6. `say()` - 58 edges
7. `faNum()` - 56 edges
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

## Communities (150 total, 35 thin omitted)

### Community 0 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (41): metadata, RecordPage(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport (+33 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (47): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+39 more)

### Community 2 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 3 - "WaysTable.tsx"
Cohesion: 0.17
Nodes (18): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+10 more)

### Community 4 - "Voices.ts"
Cohesion: 0.12
Nodes (16): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+8 more)

### Community 5 - "members/server.ts"
Cohesion: 0.05
Nodes (72): DELETE(), dynamic, GET(), POST(), dynamic, MePage(), metadata, cleanFa() (+64 more)

### Community 6 - "actor"
Cohesion: 0.14
Nodes (45): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, deleteCategoryAction() (+37 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (29): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), formatDate() (+21 more)

### Community 8 - "toFaDigits"
Cohesion: 0.20
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.05
Nodes (71): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+63 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.10
Nodes (29): Invite, centre(), DoozState, DoozTable(), Player, Tag(), GuestPass, GameGlyph() (+21 more)

### Community 12 - "MusicRoom.tsx"
Cohesion: 0.09
Nodes (32): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+24 more)

### Community 13 - "[locale]/menu/page.tsx"
Cohesion: 0.09
Nodes (43): robots(), AboutPage(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+35 more)

### Community 14 - "games.ts"
Cohesion: 0.14
Nodes (19): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+11 more)

### Community 15 - "llms.ts"
Cohesion: 0.15
Nodes (17): GET(), revalidate, GET(), revalidate, everything(), globalChange(), lastChange(), newest() (+9 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.19
Nodes (17): blank(), BlockView(), dayOf(), domToRuns(), Editable(), Editor(), insertAfter(), save() (+9 more)

### Community 19 - "journal/blocks.ts"
Cohesion: 0.24
Nodes (12): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+4 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (20): HomePage(), revalidate, SeasonFeature(), getRecords(), HarborHero(), HERO_ART, HomeFlow(), Slotted (+12 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.12
Nodes (33): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+25 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (39): toLatinDigits(), FA, faWord(), haystack, latinWord(), skeletons(), isMissing(), parseThousands() (+31 more)

### Community 26 - "Shell.tsx"
Cohesion: 0.09
Nodes (26): CounterLayout(), metadata, viewport, dynamic, displayFa, displayLatin, fontVariables, serifFa (+18 more)

### Community 27 - "useToast"
Cohesion: 0.11
Nodes (26): dynamic, LoginPage(), metadata, safeNext(), dynamic, MePage(), metadata, LoginResult (+18 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (33): Bean(), Cube(), ING, Steam(), TasteMeter(), useDragRail(), ArrowIcon(), CheckIcon() (+25 more)

### Community 29 - "TodayBoard.tsx"
Cohesion: 0.13
Nodes (26): matchScore(), tehranDate(), Sheet(), setAnnouncementAction(), setOptionOutAction(), setOutAction(), setSpecialAction(), AnnounceSheet() (+18 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 31 - "Hall.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.09
Nodes (33): clamp(), Filter, FlavorMap(), toPos(), DAYPART, daypartNow(), FlavorMap, Group (+25 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (12): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+4 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 36 - "PhoneCorner.tsx"
Cohesion: 0.09
Nodes (42): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+34 more)

### Community 37 - "counter/page.tsx"
Cohesion: 0.09
Nodes (32): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+24 more)

### Community 38 - "route.tsx"
Cohesion: 0.11
Nodes (25): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+17 more)

### Community 39 - "SeasonFeature.tsx"
Cohesion: 0.22
Nodes (11): Card(), houseCardClass, seasonCardClass, SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two() (+3 more)

### Community 40 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 41 - "Surveys.ts"
Cohesion: 0.29
Nodes (5): common, options, questionBlocks, surveyResultsAccess, Surveys

### Community 42 - "trayStore.ts"
Cohesion: 0.14
Nodes (20): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+12 more)

### Community 43 - "globals.ts"
Cohesion: 0.27
Nodes (6): guardFields(), allowField(), MenuChoices, group, HomePage, SiteSettings

### Community 44 - "season.ts"
Cohesion: 0.06
Nodes (58): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+50 more)

### Community 45 - "tags.ts"
Cohesion: 0.19
Nodes (20): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile() (+12 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.04
Nodes (93): faMoney(), CategoryDraft, CategoryDraftInput, deleteShelfAction(), Flags, ItemDraft, ItemDraftInput, money (+85 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.07
Nodes (42): formatDuration(), ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords() (+34 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.18
Nodes (11): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+3 more)

### Community 49 - "prices/data.ts"
Cohesion: 0.25
Nodes (8): getPriceBook(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isSoldOut()

### Community 50 - "requireStaff"
Cohesion: 0.07
Nodes (50): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+42 more)

### Community 51 - "music-tags.test.ts"
Cohesion: 0.42
Nodes (8): ascii(), be32(), cat(), enc, frame(), id3(), jpeg, safe()

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Posts.ts"
Cohesion: 0.14
Nodes (14): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+6 more)

### Community 55 - "security.ts"
Cohesion: 0.10
Nodes (45): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+37 more)

### Community 57 - "track"
Cohesion: 0.12
Nodes (21): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), optedOut(), queue (+13 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "footerPages.ts"
Cohesion: 0.53
Nodes (4): FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized()

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (22): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+14 more)

### Community 62 - "SurveyRunner.tsx"
Cohesion: 0.12
Nodes (25): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSource(), FirstAsk(), Answers, Final() (+17 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.16
Nodes (21): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+13 more)

### Community 64 - "counter/actions.ts"
Cohesion: 0.13
Nodes (36): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+28 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.18
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "qrcode"
Cohesion: 0.40
Nodes (3): qrcode, bytes, require

### Community 68 - "server-only"
Cohesion: 0.16
Nodes (21): MediaLike, ORIGIN, relativeUrl(), Desk, getStoryBody(), getWritingDesk(), idOf(), Sheet (+13 more)

### Community 69 - "PhoneDesk.tsx"
Cohesion: 0.29
Nodes (6): coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW

### Community 71 - "payload"
Cohesion: 0.14
Nodes (14): Item, MEALS, formatSlug(), slugField(), normalizeFa(), searchKey(), slugify(), MenuCategories (+6 more)

### Community 72 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 73 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 74 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (35): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+27 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "passes.ts"
Cohesion: 0.18
Nodes (15): dynamic, GET(), Claim, claimPass(), currentPass(), GuestPass, guestTicket(), PASS_COOKIE (+7 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "keys.ts"
Cohesion: 0.09
Nodes (37): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, PersonVM (+29 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "voice.spec.ts"
Cohesion: 0.12
Nodes (11): call(), created, photoFile, speak(), vite-tsconfig-paths, { chromium }, dir, path (+3 more)

### Community 83 - "toFaDigits"
Cohesion: 0.11
Nodes (21): metadata, revalidate, SurveysPage(), ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, toFaDigits() (+13 more)

### Community 84 - "read.mjs"
Cohesion: 0.19
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (22): token(), until(), wait(), getMenu, sign(), signGuestToken(), verifyGuestToken(), analyticsBatchSchema (+14 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "payload.config.ts"
Cohesion: 0.09
Nodes (22): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+14 more)

### Community 91 - "Hall"
Cohesion: 0.15
Nodes (10): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, GAMES (+2 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "tehranDate"
Cohesion: 0.10
Nodes (34): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+26 more)

### Community 96 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 97 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 98 - "state.ts"
Cohesion: 0.15
Nodes (17): defaultLocale, Locale, localeMeta, locales, sectionOfPath(), guestMode(), guestModeNow(), config (+9 more)

### Community 99 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 102 - "holds"
Cohesion: 0.10
Nodes (30): SECURE_COOKIES, allow(), holdsWorking(), isStaff(), nobody(), publishedOrStaff(), staffField(), userOf() (+22 more)

### Community 103 - "EngineRoom.tsx"
Cohesion: 0.13
Nodes (22): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+14 more)

### Community 105 - "qr.ts"
Cohesion: 0.20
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

### Community 113 - "useToast"
Cohesion: 0.11
Nodes (23): Window, Picker(), ShopWindow(), Toast, useToast(), Signboard, fa(), SignboardRoom() (+15 more)

### Community 114 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 116 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 117 - "@playwright/test"
Cohesion: 0.09
Nodes (13): pages, OWNED, codes, phone(), tag, adminApi(), BASE, isOn() (+5 more)

### Community 123 - "menu/queries.ts"
Cohesion: 0.09
Nodes (28): ChoiceGroupVM, Menu, useFreshMenu(), DietTag, Ink, Meal, MealNow, MenuCategoryVM (+20 more)

### Community 126 - "engine/server.ts"
Cohesion: 0.23
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 127 - "[locale]/layout.tsx"
Cohesion: 0.15
Nodes (16): generateMetadata(), generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), swUrl() (+8 more)

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "CardStamp.tsx"
Cohesion: 0.31
Nodes (7): avatarOf(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), avatarSrc(), MEMBER_HINT_COOKIE

### Community 133 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 137 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 139 - "engine/sections.ts"
Cohesion: 0.18
Nodes (17): manifest(), bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), GUEST_MODES, Modes (+9 more)

### Community 144 - "Three-stamp login sheet (phone, code, name/face)"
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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 988 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **35 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `requireStaff` to `RecordFlow.tsx`, `serverErrors.ts`, `CardStamp.tsx`, `Gramophone.tsx`, `WaysTable.tsx`, `members/server.ts`, `actor`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `engine/sections.ts`, `MusicRoom.tsx`, `[locale]/menu/page.tsx`, `games.ts`, `llms.ts`, `WritingDesk.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `Shell.tsx`, `useToast`, `ItemSheet.tsx`, `TodayBoard.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `counter/page.tsx`, `route.tsx`, `SeasonFeature.tsx`, `trayStore.ts`, `MenuDesk.tsx`, `security.ts`, `track`, `footerPages.ts`, `web/package.json`, `SurveyRunner.tsx`, `menu/route.ts`, `counter/actions.ts`, `PhoneCorner.tsx`, `TicketBooth.tsx`, `passes.ts`, `keys.ts`, `next.config.ts`, `toFaDigits`, `(payload)/layout.tsx`, `SectionGate.tsx`, `tehranDate`, `state.ts`, `EngineRoom.tsx`, `useToast`, `menu/queries.ts`, `engine/server.ts`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.226) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `RecordFlow.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07617051013277429 - nodes in this community are weakly interconnected._
- **Why does `react` connect `trayStore.ts` to `RecordFlow.tsx`, `Gramophone.tsx`, `CardStamp.tsx`, `WaysTable.tsx`, `members/server.ts`, `actor`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `HallView.tsx`, `MusicRoom.tsx`, `games.ts`, `WritingDesk.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `Shell.tsx`, `useToast`, `ItemSheet.tsx`, `TodayBoard.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `counter/page.tsx`, `route.tsx`, `SeasonFeature.tsx`, `season.ts`, `MenuDesk.tsx`, `Booth.tsx`, `requireStaff`, `track`, `web/package.json`, `SurveyRunner.tsx`, `counter/actions.ts`, `server-only`, `PhoneDesk.tsx`, `PhoneCorner.tsx`, `TicketBooth.tsx`, `Insights.tsx`, `(payload)/layout.tsx`, `tehranDate`, `EngineRoom.tsx`, `useToast`, `menu/queries.ts`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.119) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08888888888888889 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `actor` to `members/server.ts`, `journal/[slug]/page.tsx`, `Stats.tsx`, `engine/sections.ts`, `[locale]/menu/page.tsx`, `llms.ts`, `[locale]/page.tsx`, `Shell.tsx`, `TodayBoard.tsx`, `engine/page.tsx`, `PhoneCorner.tsx`, `route.tsx`, `season.ts`, `MenuDesk.tsx`, `Booth.tsx`, `prices/data.ts`, `requireStaff`, `security.ts`, `SurveyRunner.tsx`, `counter/actions.ts`, `server-only`, `music/queries.ts`, `TicketBooth.tsx`, `passes.ts`, `keys.ts`, `toFaDigits`, `tehranDate`, `useToast`, `menu/queries.ts`, `engine/server.ts`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.072) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._