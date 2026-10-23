# Graph Report - Abi Cafe  (2026-10-23)

## Corpus Check
- 495 files · ~288,692 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 83 file(s) not represented in the graph (top: .css 70, (none) 8, .example 2)

## Summary
- 3142 nodes · 8746 edges · 160 communities (126 shown, 34 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `faa15da3`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- toFaDigits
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
- [locale]/games/page.tsx
- llms.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- route.tsx
- کار تیمی (Team workflow guide)
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- PricesRoom.tsx
- react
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
- seo-round2.test.ts
- SeasonFeature.tsx
- seed.ts
- Surveys.ts
- trayStore.ts
- payload
- season.ts
- tags.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- menu/actions.ts
- requireStaff
- reports/data.ts
- contracts/package.json
- compilerOptions
- Posts.ts
- security.ts
- counter-music.spec.ts
- SailNav.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- ipad.cjs
- web/package.json
- surveys/queries.ts
- menu/route.ts
- counter/actions.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- surveys/data.ts
- server-only
- RecordFlow.tsx
- Dooz
- [locale]/page.tsx
- PhoneCorner.tsx
- instagram.ts
- TicketBooth.tsx
- update.sh
- passes.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- about/page.tsx
- next.config.ts
- voice.spec.ts
- InstagramShelf.tsx
- site.ts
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
- devDependencies
- state.ts
- config.ts
- scripts
- devDependencies
- keys.ts
- EngineRoom.tsx
- src/constants.ts
- qr.ts
- track
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- members/collections.ts
- migrations/index.ts
- @payloadcms/db-postgres
- SignboardRoom.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- install.sh
- dependencies
- @playwright/test
- engine.spec.ts
- Notebook.tsx
- menu/queries.ts
- SurveyResults.tsx
- import-music.ts
- engine/server.ts
- [locale]/layout.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- serverErrors.ts
- MyCard.tsx
- install-git-hooks.sh
- AGENTS.md
- Morning daily job (archive board, expire sold-out, roll up stats)
- cdn-mode.sh
- engine-setup.sh
- tokens/src/index.ts
- voice.spec.ts
- boot.ts
- FlavorMap.tsx
- engine/collections.ts
- Three-stamp login sheet (phone, code, name/face)
- shortCaption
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

## Communities (160 total, 34 thin omitted)

### Community 0 - "toFaDigits"
Cohesion: 0.11
Nodes (32): toFaDigits(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer() (+24 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (47): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+39 more)

### Community 2 - "instagramFeed.ts"
Cohesion: 0.18
Nodes (18): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramPostKind, isPostId() (+10 more)

### Community 3 - "WaysTable.tsx"
Cohesion: 0.13
Nodes (22): FirstAsk(), HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS (+14 more)

### Community 4 - "Voices.ts"
Cohesion: 0.12
Nodes (16): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+8 more)

### Community 5 - "members/server.ts"
Cohesion: 0.07
Nodes (46): DELETE(), dynamic, GET(), dynamic, MePage(), metadata, MyCard(), codeHashOf() (+38 more)

### Community 6 - "actor"
Cohesion: 0.11
Nodes (52): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, getStoryBody() (+44 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (29): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+21 more)

### Community 8 - "toFaDigits"
Cohesion: 0.17
Nodes (16): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+8 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.08
Nodes (42): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+34 more)

### Community 12 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (39): setLiveAction(), Cover(), Deck(), Dots(), Incoming, inView(), len(), measure() (+31 more)

### Community 13 - "[locale]/menu/page.tsx"
Cohesion: 0.14
Nodes (27): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+19 more)

### Community 14 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 15 - "llms.ts"
Cohesion: 0.15
Nodes (15): GET(), revalidate, GET(), revalidate, lexicalToPlainText(), LexNode, Named, StoryLink (+7 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (29): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+21 more)

### Community 19 - "route.tsx"
Cohesion: 0.15
Nodes (23): asset(), Card, cardFor(), drawable(), GET(), Words(), manifest(), generateMetadata() (+15 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+7 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.23
Nodes (10): HarborHero(), HERO_ART, Daypart, daypartNow(), DAYPARTS, cx(), Key(), MenuKey() (+2 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.13
Nodes (31): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+23 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.08
Nodes (37): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+29 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.06
Nodes (57): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), searchKey(), toLatinDigits() (+49 more)

### Community 26 - "react"
Cohesion: 0.15
Nodes (16): CounterLayout(), metadata, viewport, swUrl(), badgesAction(), BadgeContext, Badges, FrameGate() (+8 more)

### Community 27 - "useToast"
Cohesion: 0.11
Nodes (26): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, Eye(), JsFlag() (+18 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (27): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+19 more)

### Community 29 - "TodayBoard.tsx"
Cohesion: 0.16
Nodes (18): Sheet(), setAnnouncementAction(), AnnounceSheet(), Entry, Group, IDEAS, initial(), Mark() (+10 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 31 - "Hall.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.10
Nodes (31): HourGlyph(), HourPicks(), DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph() (+23 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 36 - "PhoneCorner.tsx"
Cohesion: 0.10
Nodes (37): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+29 more)

### Community 37 - "counter/page.tsx"
Cohesion: 0.09
Nodes (44): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+36 more)

### Community 38 - "seo-round2.test.ts"
Cohesion: 0.22
Nodes (10): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+2 more)

### Community 39 - "SeasonFeature.tsx"
Cohesion: 0.25
Nodes (13): Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two() (+5 more)

### Community 40 - "seed.ts"
Cohesion: 0.15
Nodes (19): OFF_MENU, brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+11 more)

### Community 41 - "Surveys.ts"
Cohesion: 0.15
Nodes (12): formatSlug(), slugField(), MenuCategories, EMBLEMS, HOUR_RE, INKS, FOLLOW_INK, common (+4 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (19): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+11 more)

### Community 43 - "payload"
Cohesion: 0.13
Nodes (21): guardFields(), AnalyticsEvents, allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+13 more)

### Community 44 - "season.ts"
Cohesion: 0.06
Nodes (60): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+52 more)

### Community 45 - "tags.ts"
Cohesion: 0.13
Nodes (26): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), single() (+18 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (75): faMoney(), faNum(), deleteItemAction(), reorderCategoriesAction(), reorderItemsAction(), saveCategoryAction(), setCategoryVisibleAction(), setTasteAction() (+67 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.08
Nodes (41): formatDuration(), ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords() (+33 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.19
Nodes (9): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), main() (+1 more)

### Community 49 - "menu/actions.ts"
Cohesion: 0.12
Nodes (22): CategoryDraft, CategoryDraftInput, deleteShelfAction(), first(), Flags, ItemDraft, ItemDraftInput, money (+14 more)

### Community 50 - "requireStaff"
Cohesion: 0.07
Nodes (45): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+37 more)

### Community 51 - "reports/data.ts"
Cohesion: 0.12
Nodes (23): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+15 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Posts.ts"
Cohesion: 0.14
Nodes (13): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit, Posts (+5 more)

### Community 55 - "security.ts"
Cohesion: 0.11
Nodes (44): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+36 more)

### Community 57 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "surveys/queries.ts"
Cohesion: 0.22
Nodes (11): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+3 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "counter/actions.ts"
Cohesion: 0.12
Nodes (38): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+30 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "surveys/data.ts"
Cohesion: 0.19
Nodes (17): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+9 more)

### Community 68 - "server-only"
Cohesion: 0.12
Nodes (25): dynamic, JournalRoom(), metadata, dynamic, metadata, VoicesRoom(), relativeUrl(), getWritingDesk() (+17 more)

### Community 69 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (27): metadata, RecordPage(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+19 more)

### Community 71 - "[locale]/page.tsx"
Cohesion: 0.18
Nodes (12): HomePage(), revalidate, EMBLEM_ART, getRecords(), HomeFlow(), Slotted, SpotlightWall(), getHomePage (+4 more)

### Community 72 - "PhoneCorner.tsx"
Cohesion: 0.15
Nodes (18): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+10 more)

### Community 73 - "instagram.ts"
Cohesion: 0.24
Nodes (12): Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count(), counts(), decode() (+4 more)

### Community 74 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "passes.ts"
Cohesion: 0.14
Nodes (21): dynamic, POST(), dynamic, GET(), cleanFa(), SECURE_COOKIES, avatarOf(), Claim (+13 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "about/page.tsx"
Cohesion: 0.22
Nodes (10): GET(), revalidate, AboutPage(), generateMetadata(), revalidate, DAY_FA, OpeningHours(), getInstagramAvatar() (+2 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "voice.spec.ts"
Cohesion: 0.18
Nodes (7): vite-tsconfig-paths, { chromium }, dir, path, repo, test, url

### Community 83 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 84 - "site.ts"
Cohesion: 0.22
Nodes (10): robots(), metadata, revalidate, VoicesPage(), cafeJsonLd(), DAY_MAP, ORG_ID, SITE_ID (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.14
Nodes (13): analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, memberCodeSchema, MemberProfileInput, memberVerifySchema, spamGuard (+5 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "payload.config.ts"
Cohesion: 0.11
Nodes (15): Item, MEALS, Authors, group, JournalCategories, Tags, GamePasses, MEDIA_KEYS (+7 more)

### Community 91 - "Hall"
Cohesion: 0.10
Nodes (18): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, token() (+10 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.18
Nodes (11): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+3 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "tehranDate"
Cohesion: 0.10
Nodes (30): dynamic, metadata, TasksPage(), tehranDate(), Body(), ForYou(), mark(), markNoteAction() (+22 more)

### Community 96 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 97 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 98 - "state.ts"
Cohesion: 0.15
Nodes (20): sectionOfPath(), ensureEngine(), guestMode(), counterModeNow(), G, guestModeNow(), keysIn(), modesNow() (+12 more)

### Community 99 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 100 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 102 - "keys.ts"
Cohesion: 0.09
Nodes (27): isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+19 more)

### Community 103 - "EngineRoom.tsx"
Cohesion: 0.13
Nodes (26): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+18 more)

### Community 104 - "src/constants.ts"
Cohesion: 0.23
Nodes (11): MOOD_ORDER, MOOD_TAPE, VoiceStatus, PublicVoice, TapeLike, ANALYTICS_EVENTS, Mood, QUESTION_TYPES (+3 more)

### Community 105 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 107 - "track"
Cohesion: 0.24
Nodes (11): flush(), flushTrack(), getSource(), optedOut(), queue, sessionId(), track(), KEPT (+3 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 110 - "members/collections.ts"
Cohesion: 0.18
Nodes (9): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, VoicePhotos (+1 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.24
Nodes (13): dynamic, metadata, SettingsRoom(), getSignboard(), Signboard, fa(), SignboardRoom(), save() (+5 more)

### Community 114 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 116 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 117 - "@playwright/test"
Cohesion: 0.13
Nodes (8): pages, adminApi(), BASE, isOn(), settled(), ROOMS, @axe-core/playwright, @playwright/test

### Community 119 - "engine.spec.ts"
Cohesion: 0.18
Nodes (5): OWNED, codes, phone(), tag, KEEPER

### Community 120 - "Notebook.tsx"
Cohesion: 0.29
Nodes (8): blankQ(), Builder(), dayOf(), Notebook(), setStatus(), pct(), STATUS, TYPES

### Community 123 - "menu/queries.ts"
Cohesion: 0.11
Nodes (27): SkinPicker(), ChoiceGroupVM, Menu, DietTag, Ingredient, Ink, Meal, MEALS (+19 more)

### Community 124 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 125 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 126 - "engine/server.ts"
Cohesion: 0.19
Nodes (20): logoutAction(), cookieName(), currentSessionId(), getStaff, device(), engineConfigured(), engineOwner(), engineSession() (+12 more)

### Community 127 - "[locale]/layout.tsx"
Cohesion: 0.10
Nodes (20): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin, generateMetadata(), SiteLayout() (+12 more)

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "MyCard.tsx"
Cohesion: 0.09
Nodes (27): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, Profile() (+19 more)

### Community 133 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 137 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 138 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 139 - "boot.ts"
Cohesion: 0.40
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 140 - "FlavorMap.tsx"
Cohesion: 0.47
Nodes (4): clamp(), Filter, FlavorMap(), toPos()

### Community 143 - "engine/collections.ts"
Cohesion: 0.40
Nodes (4): closed, EngineLog, EngineRoom, DEFAULT_MODES

### Community 144 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 145 - "shortCaption"
Cohesion: 0.50
Nodes (4): InstagramFeed, shortCaption(), INSTAGRAM_SAMPLE, post()

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 989 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **34 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `requireStaff` to `toFaDigits`, `serverErrors.ts`, `MyCard.tsx`, `Gramophone.tsx`, `WaysTable.tsx`, `members/server.ts`, `actor`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `MusicRoom.tsx`, `[locale]/menu/page.tsx`, `[locale]/games/page.tsx`, `WritingDesk.tsx`, `route.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `react`, `useToast`, `ItemSheet.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `counter/page.tsx`, `SeasonFeature.tsx`, `trayStore.ts`, `season.ts`, `MenuDesk.tsx`, `menu/actions.ts`, `security.ts`, `SailNav.tsx`, `web/package.json`, `surveys/queries.ts`, `menu/route.ts`, `counter/actions.ts`, `server-only`, `RecordFlow.tsx`, `[locale]/page.tsx`, `PhoneCorner.tsx`, `TicketBooth.tsx`, `passes.ts`, `about/page.tsx`, `next.config.ts`, `InstagramShelf.tsx`, `site.ts`, `(payload)/layout.tsx`, `SectionGate.tsx`, `tehranDate`, `state.ts`, `config.ts`, `EngineRoom.tsx`, `track`, `SignboardRoom.tsx`, `Notebook.tsx`, `engine/server.ts`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.222) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `toFaDigits` be split into smaller, more focused modules?**
  _Cohesion score 0.11382113821138211 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `toFaDigits`, `Gramophone.tsx`, `MyCard.tsx`, `WaysTable.tsx`, `actor`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `HallView.tsx`, `MusicRoom.tsx`, `FlavorMap.tsx`, `llms.ts`, `WritingDesk.tsx`, `Brand.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `useToast`, `ItemSheet.tsx`, `TodayBoard.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `counter/page.tsx`, `SeasonFeature.tsx`, `trayStore.ts`, `season.ts`, `MenuDesk.tsx`, `Booth.tsx`, `menu/actions.ts`, `SailNav.tsx`, `web/package.json`, `counter/actions.ts`, `server-only`, `RecordFlow.tsx`, `[locale]/page.tsx`, `PhoneCorner.tsx`, `TicketBooth.tsx`, `Insights.tsx`, `about/page.tsx`, `(payload)/layout.tsx`, `tehranDate`, `config.ts`, `EngineRoom.tsx`, `SignboardRoom.tsx`, `Notebook.tsx`, `menu/queries.ts`, `SurveyResults.tsx`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08888888888888889 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `actor` to `members/server.ts`, `journal/[slug]/page.tsx`, `boot.ts`, `MusicRoom.tsx`, `[locale]/menu/page.tsx`, `llms.ts`, `route.tsx`, `PricesRoom.tsx`, `TodayBoard.tsx`, `engine/page.tsx`, `counter/page.tsx`, `season.ts`, `MenuDesk.tsx`, `menu/actions.ts`, `requireStaff`, `reports/data.ts`, `security.ts`, `surveys/queries.ts`, `counter/actions.ts`, `surveys/data.ts`, `server-only`, `[locale]/page.tsx`, `TicketBooth.tsx`, `passes.ts`, `about/page.tsx`, `tehranDate`, `src/constants.ts`, `SignboardRoom.tsx`, `menu/queries.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._