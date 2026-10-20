# Graph Report - Abi Cafe  (2026-10-21)

## Corpus Check
- 491 files · ~285,607 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 81 file(s) not represented in the graph (top: .css 68, (none) 8, .example 2)

## Summary
- 3132 nodes · 8672 edges · 152 communities (122 shown, 30 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0532eb64`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- site.ts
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
- toFaDigits
- Browse.tsx
- llms.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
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
- keys.ts
- tags.ts
- seed.ts
- payload
- trayStore.ts
- counter/layout.tsx
- season.ts
- [locale]/games/page.tsx
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- react
- requireStaff
- menu/queries.ts
- contracts/package.json
- compilerOptions
- Posts.ts
- security.ts
- track
- SailNav.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- config.ts
- web/package.json
- SurveyRunner.tsx
- menu/route.ts
- counter/actions.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- Notebook.tsx
- session.ts
- RecordFlow.tsx
- persian.ts
- access.ts
- [locale]/layout.tsx
- instagram.ts
- TicketBooth.tsx
- update.sh
- state.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- holds
- next.config.ts
- gameToken.ts
- InstagramShelf.tsx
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
- TasksRoom.tsx
- pwa.ts
- scripts
- ref_vitest
- ipad.cjs
- ref_vitest
- devDependencies
- members/collections.ts
- EngineRoom.tsx
- Dooz
- qr.ts
- devDependencies
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- Morning daily job (archive board, expire sold-out, roll up stats)
- migrations/index.ts
- @payloadcms/db-postgres
- today/data.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- install.sh
- dependencies
- @playwright/test
- VoiceRecorder.tsx
- jalali.ts
- skins.ts
- route.tsx
- season.spec.ts
- unlockEngine
- tokens/src/index.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- serverErrors.ts
- SeasonLayer.tsx
- install-git-hooks.sh
- AGENTS.md
- Three-stamp login sheet (phone, code, name/face)
- cdn-mode.sh
- engine-setup.sh
- logout/route.ts
- engine/server.ts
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
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Nothing fabricated is published`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Communities (152 total, 30 thin omitted)

### Community 0 - "site.ts"
Cohesion: 0.14
Nodes (22): robots(), AboutPage(), generateMetadata(), revalidate, JournalPage(), metadata, revalidate, MenuPage() (+14 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 3 - "WaysTable.tsx"
Cohesion: 0.14
Nodes (21): FirstAsk(), HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS (+13 more)

### Community 4 - "Voices.ts"
Cohesion: 0.20
Nodes (9): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+1 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (39): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+31 more)

### Community 6 - "actor"
Cohesion: 0.09
Nodes (56): getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+48 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (31): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+23 more)

### Community 8 - "toFaDigits"
Cohesion: 0.17
Nodes (16): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+8 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.05
Nodes (72): dynamic, metadata, ReportsRoom(), DEVICES, Drizzle, getStats(), HOSTS, ItemRow (+64 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.06
Nodes (49): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+41 more)

### Community 12 - "MusicRoom.tsx"
Cohesion: 0.10
Nodes (34): Cover(), Deck(), Dots(), Incoming, inView(), measure(), moveTo(), MusicRoom() (+26 more)

### Community 13 - "toFaDigits"
Cohesion: 0.15
Nodes (21): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+13 more)

### Community 14 - "Browse.tsx"
Cohesion: 0.15
Nodes (22): Browse(), Finding, RowFace(), START, getPublicVoices(), photoOf(), playCounts(), PublicVoice (+14 more)

### Community 15 - "llms.ts"
Cohesion: 0.24
Nodes (9): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+1 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (31): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+23 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.09
Nodes (25): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+17 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.17
Nodes (11): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod), کار تیمی (Team workflow guide) (+3 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.14
Nodes (18): generateMetadata(), HomePage(), revalidate, HomePicks(), getRecords(), HarborHero(), HERO_ART, SpotlightWall() (+10 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.17
Nodes (23): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+15 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.13
Nodes (16): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+8 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.07
Nodes (49): normalizeFa(), searchKey(), toLatinDigits(), slugify(), FA, faWord(), haystack, latinWord() (+41 more)

### Community 26 - "Shell.tsx"
Cohesion: 0.14
Nodes (24): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+16 more)

### Community 27 - "useToast"
Cohesion: 0.09
Nodes (30): dynamic, MePage(), metadata, LoginResult, removePhotoAction(), setNameAction(), Eye(), JsFlag() (+22 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (41): toFaDigits(), Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf() (+33 more)

### Community 29 - "TodayBoard.tsx"
Cohesion: 0.16
Nodes (18): setAnnouncementAction(), setOptionOutAction(), setOutAction(), setSpecialAction(), Entry, Group, IDEAS, initial() (+10 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 31 - "Hall.ts"
Cohesion: 0.15
Nodes (15): DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark, Guest (+7 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.11
Nodes (31): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+23 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.18
Nodes (9): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+1 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.14
Nodes (13): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room) (+5 more)

### Community 36 - "PhoneCorner.tsx"
Cohesion: 0.10
Nodes (39): formatDuration(), len(), BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt() (+31 more)

### Community 37 - "counter/page.tsx"
Cohesion: 0.11
Nodes (26): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+18 more)

### Community 38 - "keys.ts"
Cohesion: 0.17
Nodes (18): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), Door, doorsFor(), fa(), rank(), Room, ROOMS, grantedKeys() (+10 more)

### Community 39 - "tags.ts"
Cohesion: 0.13
Nodes (26): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), single() (+18 more)

### Community 40 - "seed.ts"
Cohesion: 0.12
Nodes (22): OFF_MENU, ctx(), main(), brand(), ctx(), dirname, Doc, ensureBucket() (+14 more)

### Community 41 - "payload"
Cohesion: 0.12
Nodes (20): href(), guardFields(), formatSlug(), slugField(), JOURNAL_LISTS, revalidateSite(), warmPage(), MenuCategories (+12 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (19): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+11 more)

### Community 43 - "counter/layout.tsx"
Cohesion: 0.13
Nodes (17): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+9 more)

### Community 44 - "season.ts"
Cohesion: 0.20
Nodes (20): JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), toJalali(), fa(), LENGTHS, SeasonDraft, SeasonPicker() (+12 more)

### Community 45 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (81): faMoney(), faNum(), Sheet(), reorderCategoriesAction(), reorderItemsAction(), setCategoryVisibleAction(), setTasteAction(), Desk (+73 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.07
Nodes (42): ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay() (+34 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.13
Nodes (15): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+7 more)

### Community 49 - "react"
Cohesion: 0.13
Nodes (21): daysBetween(), getShelf(), idOf(), Pick, SeasonSheet, Shelf, thumb(), Window (+13 more)

### Community 50 - "requireStaff"
Cohesion: 0.08
Nodes (40): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+32 more)

### Community 51 - "menu/queries.ts"
Cohesion: 0.14
Nodes (19): ChoiceGroupVM, Menu, DietTag, Emblem, EMBLEM_ART, HOUR_RE, Ingredient, Ink (+11 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Posts.ts"
Cohesion: 0.13
Nodes (15): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+7 more)

### Community 55 - "security.ts"
Cohesion: 0.09
Nodes (54): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+46 more)

### Community 56 - "track"
Cohesion: 0.19
Nodes (13): metadata, NotFound(), flush(), flushTrack(), optedOut(), queue, sessionId(), track() (+5 more)

### Community 57 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 62 - "SurveyRunner.tsx"
Cohesion: 0.11
Nodes (26): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSource() (+18 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.18
Nodes (17): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+9 more)

### Community 64 - "counter/actions.ts"
Cohesion: 0.11
Nodes (40): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction() (+32 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.18
Nodes (9): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+1 more)

### Community 67 - "Notebook.tsx"
Cohesion: 0.23
Nodes (10): SurveysRoom(), QType, blankQ(), Builder(), dayOf(), Notebook(), setStatus(), pct() (+2 more)

### Community 68 - "session.ts"
Cohesion: 0.10
Nodes (34): relativeUrl(), logoutAction(), Desk, getStoryBody(), getWritingDesk(), idOf(), Sheet, DeskImage (+26 more)

### Community 69 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (29): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+21 more)

### Community 70 - "persian.ts"
Cohesion: 0.11
Nodes (16): ARABIC_TO_PERSIAN, formatDayMonth(), jalaliLong, jalaliShort, numberFmt, weekday, Bean(), Cube() (+8 more)

### Community 71 - "access.ts"
Cohesion: 0.20
Nodes (12): allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField(), userOf(), Media (+4 more)

### Community 72 - "[locale]/layout.tsx"
Cohesion: 0.15
Nodes (16): GET(), revalidate, generateMetadata(), SiteLayout(), viewport, isLocale(), websiteJsonLd(), OG_IMAGE (+8 more)

### Community 73 - "instagram.ts"
Cohesion: 0.21
Nodes (14): Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count(), counts(), decode() (+6 more)

### Community 74 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "state.ts"
Cohesion: 0.27
Nodes (9): manifest(), CounterMode, SectionId, offSections(), counterModeNow(), G, guestModeNow(), keysIn() (+1 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.15
Nodes (8): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "holds"
Cohesion: 0.14
Nodes (18): SECURE_COOKIES, isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+10 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "gameToken.ts"
Cohesion: 0.22
Nodes (9): token(), until(), wait(), gamesSecret(), sign(), signGuestToken(), verifyGuestToken(), guestNameSchema (+1 more)

### Community 83 - "InstagramShelf.tsx"
Cohesion: 0.29
Nodes (10): tehranDate(), Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play() (+2 more)

### Community 84 - "read.mjs"
Cohesion: 0.19
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (26): dynamic, MISSES, SignIn(), send(), verify(), phone(), ANALYTICS_EVENTS, VOICE_MOODS (+18 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "payload.config.ts"
Cohesion: 0.12
Nodes (15): Item, MEALS, AnalyticsEvents, Authors, group, JournalCategories, Tags, closed (+7 more)

### Community 91 - "Hall"
Cohesion: 0.25
Nodes (3): clear(), Hall, GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "TasksRoom.tsx"
Cohesion: 0.11
Nodes (23): Body(), ForYou(), mark(), mark(), markNoteAction(), NoteInput, seenNotesAction(), Kind (+15 more)

### Community 96 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 97 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 98 - "ref_vitest"
Cohesion: 0.16
Nodes (17): everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap(), sectionOfPath() (+9 more)

### Community 99 - "ipad.cjs"
Cohesion: 0.09
Nodes (16): vite-tsconfig-paths, args, { chromium }, dir, path, repo, startLandscape, startModel (+8 more)

### Community 100 - "ref_vitest"
Cohesion: 0.29
Nodes (4): getMenu, fakeReq(), revalidateSite, runAfterChange()

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 102 - "members/collections.ts"
Cohesion: 0.14
Nodes (11): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+3 more)

### Community 103 - "EngineRoom.tsx"
Cohesion: 0.13
Nodes (25): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+17 more)

### Community 104 - "Dooz"
Cohesion: 0.29
Nodes (3): Dooz, DoozPlayer, winningLine()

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
Cohesion: 0.31
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 113 - "today/data.ts"
Cohesion: 0.22
Nodes (9): dynamic, metadata, TodayRoom(), tehranDayLine(), Board, BoardCategory, BoardItem, BoardShelf (+1 more)

### Community 114 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 116 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 117 - "@playwright/test"
Cohesion: 0.08
Nodes (14): [path = '/', name = 'page'], pages, stamp, OWNED, codes, tag, adminApi(), BASE (+6 more)

### Community 119 - "VoiceRecorder.tsx"
Cohesion: 0.14
Nodes (24): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+16 more)

### Community 120 - "jalali.ts"
Cohesion: 0.38
Nodes (12): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+4 more)

### Community 123 - "skins.ts"
Cohesion: 0.19
Nodes (12): categorySkin(), FOLLOW_CATEGORY, FOLLOW_INK, INK_SKIN, isSkin(), itemSkin(), Skin, SKIN_VALUES (+4 more)

### Community 124 - "route.tsx"
Cohesion: 0.11
Nodes (27): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+19 more)

### Community 125 - "season.spec.ts"
Cohesion: 0.27
Nodes (9): addMonths(), monthsRange(), MONTH_THEMES, lastYear, MORE, now, OFF, setSeason() (+1 more)

### Community 126 - "unlockEngine"
Cohesion: 0.33
Nodes (10): currentSessionId(), engineConfigured(), engineOwner(), engineSession(), OWNER(), same(), sessionKey(), sign() (+2 more)

### Community 127 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 133 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 137 - "logout/route.ts"
Cohesion: 0.67
Nodes (3): dynamic, POST(), signOut()

### Community 139 - "engine/server.ts"
Cohesion: 0.18
Nodes (21): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, Modes, device() (+13 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 994 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **30 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `toFaDigits` to `site.ts`, `serverErrors.ts`, `Gramophone.tsx`, `WaysTable.tsx`, `members/server.ts`, `actor`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `engine/server.ts`, `MusicRoom.tsx`, `HallView.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `Shell.tsx`, `useToast`, `ItemSheet.tsx`, `TodayBoard.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `counter/page.tsx`, `payload`, `trayStore.ts`, `counter/layout.tsx`, `[locale]/games/page.tsx`, `MenuDesk.tsx`, `react`, `requireStaff`, `security.ts`, `track`, `SailNav.tsx`, `config.ts`, `web/package.json`, `SurveyRunner.tsx`, `counter/actions.ts`, `Notebook.tsx`, `session.ts`, `RecordFlow.tsx`, `[locale]/layout.tsx`, `TicketBooth.tsx`, `state.ts`, `next.config.ts`, `InstagramShelf.tsx`, `(payload)/layout.tsx`, `SectionGate.tsx`, `TasksRoom.tsx`, `ref_vitest`, `EngineRoom.tsx`, `today/data.ts`, `VoiceRecorder.tsx`, `route.tsx`?**
  _High betweenness centrality (0.244) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `site.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.13978494623655913 - nodes in this community are weakly interconnected._
- **Why does `react` connect `useToast` to `Gramophone.tsx`, `SeasonLayer.tsx`, `WaysTable.tsx`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `HallView.tsx`, `MusicRoom.tsx`, `Browse.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `Shell.tsx`, `ItemSheet.tsx`, `TodayBoard.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `trayStore.ts`, `counter/layout.tsx`, `MenuDesk.tsx`, `Booth.tsx`, `react`, `menu/queries.ts`, `track`, `SailNav.tsx`, `config.ts`, `web/package.json`, `SurveyRunner.tsx`, `counter/actions.ts`, `Notebook.tsx`, `session.ts`, `RecordFlow.tsx`, `persian.ts`, `[locale]/layout.tsx`, `TicketBooth.tsx`, `Insights.tsx`, `(payload)/layout.tsx`, `TasksRoom.tsx`, `EngineRoom.tsx`, `VoiceRecorder.tsx`, `route.tsx`?**
  _High betweenness centrality (0.136) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08961038961038961 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `actor` to `members/server.ts`, `journal/[slug]/page.tsx`, `Stats.tsx`, `logout/route.ts`, `engine/server.ts`, `MusicRoom.tsx`, `toFaDigits`, `HallView.tsx`, `llms.ts`, `Browse.tsx`, `WritingDesk.tsx`, `[locale]/page.tsx`, `PricesRoom.tsx`, `Shell.tsx`, `useToast`, `TodayBoard.tsx`, `engine/page.tsx`, `counter/page.tsx`, `keys.ts`, `MenuDesk.tsx`, `react`, `requireStaff`, `menu/queries.ts`, `security.ts`, `SurveyRunner.tsx`, `counter/actions.ts`, `session.ts`, `[locale]/layout.tsx`, `TicketBooth.tsx`, `TasksRoom.tsx`, `ref_vitest`, `today/data.ts`, `route.tsx`, `unlockEngine`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._