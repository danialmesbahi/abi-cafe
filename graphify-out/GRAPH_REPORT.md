# Graph Report - Abi Cafe  (2026-10-25)

## Corpus Check
- 495 files · ~289,439 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 84 file(s) not represented in the graph (top: .css 71, (none) 8, .example 2)

## Summary
- 3152 nodes · 8764 edges · 154 communities (117 shown, 37 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6eca9f77`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- RecordFlow.tsx
- Gramophone.tsx
- keys.ts
- instagramFeed.ts
- Voices.ts
- members/server.ts
- actor
- journal/[slug]/page.tsx
- toFaDigits
- Stats.tsx
- dependencies
- HallView.tsx
- MusicRoom.tsx
- next
- home/data.ts
- TicketBooth.tsx
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- views.tsx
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
- Users.ts
- seed.ts
- Surveys.ts
- trayStore.ts
- payload
- season.ts
- tags.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- RichText.tsx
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
- persian.ts
- menu/route.ts
- counter/actions.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- surveys/data.ts
- server-only
- Cassette
- Dooz
- [locale]/page.tsx
- PhoneCorner.tsx
- Hall.ts
- TicketBooth.tsx
- update.sh
- passes.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- SeasonLayer.tsx
- next.config.ts
- voice.spec.ts
- InstagramShelf.tsx
- LiveRefresh.tsx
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
- [locale]/layout.tsx
- scripts
- devDependencies
- StaffNotes.ts
- EngineRoom.tsx
- demo-meals.ts
- qr.ts
- track
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- InstallApp.tsx
- migrations/index.ts
- @payloadcms/db-postgres
- SignboardRoom.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- install.sh
- dependencies
- @playwright/test
- Never invent café facts (prices, address, hours)
- Notebook.tsx
- menu/queries.ts
- SurveyResults.tsx
- engine/server.ts
- fonts.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- serverErrors.ts
- MyCard.tsx
- install-git-hooks.sh
- AGENTS.md
- Morning daily job (archive board, expire sold-out, roll up stats)
- cdn-mode.sh
- engine-setup.sh
- tokens/src/index.ts
- state.ts
- Three-stamp login sheet (phone, code, name/face)
- shot.mjs
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 163 edges
2. `next` - 127 edges
3. `toFaDigits()` - 108 edges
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
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Communities (154 total, 37 thin omitted)

### Community 0 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (37): metadata, RecordPage(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport (+29 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "keys.ts"
Cohesion: 0.12
Nodes (26): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), dynamic, KeysPage(), metadata, PersonVM, Door, doorsFor(), fa() (+18 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.05
Nodes (59): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), cleanHandle() (+51 more)

### Community 4 - "Voices.ts"
Cohesion: 0.08
Nodes (25): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, SLEEVE_TONES (+17 more)

### Community 5 - "members/server.ts"
Cohesion: 0.10
Nodes (32): dynamic, MePage(), metadata, MyCard(), codeHashOf(), CodeResult, CONSENT_VERSION, currentMember() (+24 more)

### Community 6 - "actor"
Cohesion: 0.09
Nodes (60): generateStaticParams(), getPayloadClient, saveWindowAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+52 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.12
Nodes (26): ArticlePage(), authorLd(), generateMetadata(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar(), BackIcon() (+18 more)

### Community 8 - "toFaDigits"
Cohesion: 0.24
Nodes (13): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+5 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.08
Nodes (42): Invite, GamePasses, centre(), DoozState, DoozTable(), Player, Tag(), claim() (+34 more)

### Community 12 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (43): formatDuration(), addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction() (+35 more)

### Community 13 - "next"
Cohesion: 0.06
Nodes (67): asset(), Card, cardFor(), drawable(), GET(), Words(), GET(), revalidate (+59 more)

### Community 14 - "home/data.ts"
Cohesion: 0.17
Nodes (16): daysBetween(), getShelf(), idOf(), Pick, Shelf, thumb(), Window, glide() (+8 more)

### Community 15 - "TicketBooth.tsx"
Cohesion: 0.20
Nodes (16): revokePassAction(), at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip(), QrGlyph() (+8 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (39): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+31 more)

### Community 19 - "views.tsx"
Cohesion: 0.17
Nodes (17): Desk, DeskCategory, TimePick(), BadgesView(), clamp(), Drag, FlavorView(), at() (+9 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.23
Nodes (10): HarborHero(), HERO_ART, Daypart, daypartNow(), DAYPARTS, cx(), Key(), MenuKey() (+2 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.08
Nodes (44): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+36 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.08
Nodes (37): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+29 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.11
Nodes (32): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices (+24 more)

### Community 26 - "react"
Cohesion: 0.21
Nodes (11): CounterLayout(), metadata, viewport, swUrl(), AppFeel(), isWords(), KeyMagnet(), busy() (+3 more)

### Community 27 - "useToast"
Cohesion: 0.11
Nodes (27): dynamic, MePage(), metadata, LoginResult, PasswordResult, Eye(), JsFlag(), ExitIcon() (+19 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.08
Nodes (42): toFaDigits(), Bean(), Cube(), CupDiagram(), ING, Steam(), TasteMeter(), useDragRail() (+34 more)

### Community 29 - "TodayBoard.tsx"
Cohesion: 0.09
Nodes (32): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Sheet() (+24 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.16
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 31 - "Hall.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.10
Nodes (36): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+28 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (12): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+4 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 36 - "PhoneCorner.tsx"
Cohesion: 0.09
Nodes (43): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+35 more)

### Community 37 - "counter/page.tsx"
Cohesion: 0.08
Nodes (42): dynamic, LoginPage(), metadata, safeNext(), art(), dayLine(), dynamic, HELLO (+34 more)

### Community 38 - "seo-round2.test.ts"
Cohesion: 0.26
Nodes (8): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord()

### Community 39 - "Users.ts"
Cohesion: 0.18
Nodes (12): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+4 more)

### Community 40 - "seed.ts"
Cohesion: 0.12
Nodes (22): OFF_MENU, ctx(), main(), brand(), ctx(), dirname, Doc, ensureBucket() (+14 more)

### Community 41 - "Surveys.ts"
Cohesion: 0.14
Nodes (14): formatSlug(), slugField(), normalizeFa(), slugify(), Picker(), MenuCategories, EMBLEMS, HOUR_RE (+6 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.12
Nodes (23): Die(), DieCard(), face(), PIPS, closeIcon, useFold(), Tray(), addToTray() (+15 more)

### Community 43 - "payload"
Cohesion: 0.18
Nodes (16): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+8 more)

### Community 44 - "season.ts"
Cohesion: 0.12
Nodes (37): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+29 more)

### Community 45 - "tags.ts"
Cohesion: 0.13
Nodes (27): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readTags() (+19 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (54): faMoney(), faNum(), DeskItem, DeskShelf, Dropdown(), HOURS, Option, QUARTERS (+46 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.08
Nodes (38): ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay() (+30 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.18
Nodes (11): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+3 more)

### Community 49 - "RichText.tsx"
Cohesion: 0.21
Nodes (9): Embed(), parseEmbed(), Provider, BlockNode, converters(), FigureFields, GalleryFields, QAFields (+1 more)

### Community 50 - "requireStaff"
Cohesion: 0.08
Nodes (43): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+35 more)

### Community 51 - "reports/data.ts"
Cohesion: 0.12
Nodes (22): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+14 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Posts.ts"
Cohesion: 0.18
Nodes (11): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+3 more)

### Community 55 - "security.ts"
Cohesion: 0.10
Nodes (48): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+40 more)

### Community 57 - "SailNav.tsx"
Cohesion: 0.17
Nodes (12): useSitePath(), AnalyticsTracker(), setSource(), HeaderShell(), NAV, NavKey, Move, MOVES (+4 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (16): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "persian.ts"
Cohesion: 0.08
Nodes (33): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), ARABIC_TO_PERSIAN (+25 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "counter/actions.ts"
Cohesion: 0.13
Nodes (38): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+30 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "surveys/data.ts"
Cohesion: 0.22
Nodes (13): aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow, responsesToCsv(), StoredQuestion, toQuestionShapes() (+5 more)

### Community 68 - "server-only"
Cohesion: 0.15
Nodes (26): asMedia(), MediaLike, ORIGIN, relativeUrl(), Sheet, DeskImage, getDesk(), toDeskImage() (+18 more)

### Community 69 - "Cassette"
Cohesion: 0.24
Nodes (7): Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW

### Community 71 - "[locale]/page.tsx"
Cohesion: 0.21
Nodes (9): generateMetadata(), HomePage(), revalidate, SeasonPick, HomeFlow(), Slotted, SpotlightWall(), getHomePage (+1 more)

### Community 72 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 73 - "Hall.ts"
Cohesion: 0.29
Nodes (6): Guest, GuestT, HALL_CHANNEL, HallState, GAMES, @colyseus/schema

### Community 74 - "TicketBooth.tsx"
Cohesion: 0.17
Nodes (19): SECURE_COOKIES, issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+11 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "passes.ts"
Cohesion: 0.10
Nodes (28): dynamic, POST(), dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage() (+20 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "voice.spec.ts"
Cohesion: 0.14
Nodes (10): call(), created, photoFile, speak(), { chromium }, dir, path, repo (+2 more)

### Community 83 - "InstagramShelf.tsx"
Cohesion: 0.16
Nodes (14): tehranDate(), MONTH_THEMES, Album(), count(), Glyph(), InstagramShelf(), KIND, Out() (+6 more)

### Community 84 - "LiveRefresh.tsx"
Cohesion: 0.50
Nodes (4): firstAnswer, heard(), LIVE_EVENT, LiveRefresh()

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (24): token(), until(), wait(), ANALYTICS_EVENTS, sign(), signGuestToken(), verifyGuestToken(), analyticsBatchSchema (+16 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "payload.config.ts"
Cohesion: 0.10
Nodes (20): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+12 more)

### Community 91 - "Hall"
Cohesion: 0.23
Nodes (4): clear(), Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.18
Nodes (11): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+3 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "tehranDate"
Cohesion: 0.10
Nodes (28): dynamic, metadata, TasksPage(), Body(), ForYou(), mark(), markNoteAction(), Kind (+20 more)

### Community 96 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 97 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 98 - "state.ts"
Cohesion: 0.16
Nodes (17): everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap(), sectionOfPath() (+9 more)

### Community 99 - "[locale]/layout.tsx"
Cohesion: 0.12
Nodes (20): generateMetadata(), SiteLayout(), viewport, defaultLocale, isLocale(), Locale, localeMeta, locales (+12 more)

### Community 100 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 102 - "StaffNotes.ts"
Cohesion: 0.21
Nodes (9): isStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes, NOTE_DETAIL_MAX (+1 more)

### Community 103 - "EngineRoom.tsx"
Cohesion: 0.12
Nodes (27): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+19 more)

### Community 105 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 107 - "track"
Cohesion: 0.23
Nodes (11): metadata, NotFound(), flush(), flushTrack(), optedOut(), queue, sessionId(), track() (+3 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 114 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 116 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 117 - "@playwright/test"
Cohesion: 0.09
Nodes (14): pages, OWNED, codes, phone(), tag, adminApi(), BASE, isOn() (+6 more)

### Community 120 - "Notebook.tsx"
Cohesion: 0.15
Nodes (18): dynamic, metadata, SITE, SurveysRoom(), DraftQuestion, getNotebook(), NoteSurvey, QType (+10 more)

### Community 123 - "menu/queries.ts"
Cohesion: 0.13
Nodes (20): SkinPicker(), ChoiceGroupVM, DIET_TAGS, DietTag, EMBLEM_ART, Ingredient, INKS, MenuItemVM (+12 more)

### Community 124 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 126 - "engine/server.ts"
Cohesion: 0.23
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 127 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "MyCard.tsx"
Cohesion: 0.07
Nodes (37): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, Profile() (+29 more)

### Community 133 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 137 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 139 - "state.ts"
Cohesion: 0.17
Nodes (18): bootEngine(), forcedOff(), storedModes(), withCeiling(), CounterMode, DEFAULT_MODES, GuestMode, ensureEngine() (+10 more)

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 995 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **37 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `RecordFlow.tsx`, `serverErrors.ts`, `keys.ts`, `MyCard.tsx`, `Gramophone.tsx`, `members/server.ts`, `actor`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `instagramFeed.ts`, `MusicRoom.tsx`, `home/data.ts`, `TicketBooth.tsx`, `WritingDesk.tsx`, `views.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `react`, `useToast`, `ItemSheet.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `counter/page.tsx`, `trayStore.ts`, `MenuDesk.tsx`, `requireStaff`, `security.ts`, `SailNav.tsx`, `web/package.json`, `persian.ts`, `menu/route.ts`, `counter/actions.ts`, `server-only`, `[locale]/page.tsx`, `PhoneCorner.tsx`, `TicketBooth.tsx`, `passes.ts`, `next.config.ts`, `InstagramShelf.tsx`, `LiveRefresh.tsx`, `(payload)/layout.tsx`, `SectionGate.tsx`, `tehranDate`, `state.ts`, `[locale]/layout.tsx`, `EngineRoom.tsx`, `track`, `SignboardRoom.tsx`, `Notebook.tsx`, `engine/server.ts`, `fonts.ts`?**
  _High betweenness centrality (0.217) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `RecordFlow.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08333333333333333 - nodes in this community are weakly interconnected._
- **Why does `react` connect `trayStore.ts` to `RecordFlow.tsx`, `Gramophone.tsx`, `MyCard.tsx`, `instagramFeed.ts`, `actor`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `HallView.tsx`, `MusicRoom.tsx`, `next`, `home/data.ts`, `TicketBooth.tsx`, `WritingDesk.tsx`, `views.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `react`, `useToast`, `ItemSheet.tsx`, `TodayBoard.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `counter/page.tsx`, `MenuDesk.tsx`, `Booth.tsx`, `RichText.tsx`, `SailNav.tsx`, `web/package.json`, `persian.ts`, `counter/actions.ts`, `server-only`, `Cassette`, `[locale]/page.tsx`, `PhoneCorner.tsx`, `Insights.tsx`, `SeasonLayer.tsx`, `LiveRefresh.tsx`, `(payload)/layout.tsx`, `tehranDate`, `[locale]/layout.tsx`, `EngineRoom.tsx`, `track`, `InstallApp.tsx`, `SignboardRoom.tsx`, `Notebook.tsx`, `SurveyResults.tsx`?**
  _High betweenness centrality (0.104) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `actor` to `keys.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `state.ts`, `MusicRoom.tsx`, `next`, `home/data.ts`, `TicketBooth.tsx`, `WritingDesk.tsx`, `useToast`, `engine/page.tsx`, `PhoneCorner.tsx`, `counter/page.tsx`, `requireStaff`, `reports/data.ts`, `security.ts`, `persian.ts`, `counter/actions.ts`, `server-only`, `[locale]/page.tsx`, `TicketBooth.tsx`, `passes.ts`, `tehranDate`, `state.ts`, `EngineRoom.tsx`, `SignboardRoom.tsx`, `Notebook.tsx`, `menu/queries.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.075) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._