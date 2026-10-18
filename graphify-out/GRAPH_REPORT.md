# Graph Report - Abi Cafe  (2026-10-18)

## Corpus Check
- 489 files · ~283,830 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 80 file(s) not represented in the graph (top: .css 68, (none) 7, .example 2)

## Summary
- 3106 nodes · 8639 edges · 143 communities (112 shown, 31 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `9d658c98`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- passes.ts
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
- Tapes.tsx
- server-only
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
- faNum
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
- views.tsx
- trayStore.ts
- counter/layout.tsx
- views.tsx
- GamesApp.tsx
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- react
- requireStaff
- tasks/actions.ts
- contracts/package.json
- compilerOptions
- Posts.ts
- security.ts
- games/actions.ts
- SailNav.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- seo-round2.test.ts
- web/package.json
- SurveyRunner.tsx
- menu/route.ts
- counter/actions.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- Notebook.tsx
- payload.ts
- RecordFlow.tsx
- menu/constants.ts
- access.ts
- [locale]/layout.tsx
- SignboardRoom.tsx
- TicketBooth.tsx
- update.sh
- engine/sections.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- StaffNotes.ts
- next.config.ts
- gameToken.ts
- InstagramShelf.tsx
- toFaDigits
- contracts/src/index.ts
- (payload)/layout.tsx
- setup-password.sh
- tokens/package.json
- payload.config.ts
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- ForYou.tsx
- flow.test.ts
- scripts
- ref_vitest
- ipad.cjs
- ref_vitest
- devDependencies
- closed/page.tsx
- EngineRoom.tsx
- Dooz
- qr.ts
- devDependencies
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- Morning daily job (archive board, expire sold-out, roll up stats)
- migrations/index.ts
- @payloadcms/db-postgres
- طرح پروفایل مهمان‌ها («کارت آبی»)
- install.sh
- dependencies
- @playwright/test
- VoiceRecorder.tsx
- route.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- serverErrors.ts
- install-git-hooks.sh
- AGENTS.md
- cdn-mode.sh
- engine-setup.sh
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

## Communities (143 total, 31 thin omitted)

### Community 0 - "passes.ts"
Cohesion: 0.22
Nodes (12): avatarOf(), Claim, claimPass(), currentPass(), GuestPass, hashCode(), PASS_COOKIE, PASS_MS (+4 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "instagramFeed.ts"
Cohesion: 0.06
Nodes (48): GET(), revalidate, GET(), dynamic, GET(), dynamic, GET(), Init (+40 more)

### Community 3 - "WaysTable.tsx"
Cohesion: 0.17
Nodes (18): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+10 more)

### Community 4 - "Voices.ts"
Cohesion: 0.15
Nodes (13): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+5 more)

### Community 5 - "members/server.ts"
Cohesion: 0.10
Nodes (32): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac() (+24 more)

### Community 6 - "actor"
Cohesion: 0.10
Nodes (52): generateStaticParams(), getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction() (+44 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (30): ArticlePage(), authorLd(), generateMetadata(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN (+22 more)

### Community 8 - "toFaDigits"
Cohesion: 0.11
Nodes (26): metadata, revalidate, SurveysPage(), ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, toFaDigits() (+18 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.06
Nodes (62): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+54 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.10
Nodes (32): centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO(), MarkX() (+24 more)

### Community 12 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (46): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction() (+38 more)

### Community 13 - "toFaDigits"
Cohesion: 0.12
Nodes (32): AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+24 more)

### Community 14 - "Tapes.tsx"
Cohesion: 0.10
Nodes (43): formatDayMonth(), formatDuration(), len(), Browse(), Finding, RowFace(), START, PhotoView() (+35 more)

### Community 15 - "server-only"
Cohesion: 0.11
Nodes (21): GET(), revalidate, GET(), revalidate, lexicalToPlainText(), LexNode, mentions(), Named (+13 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (37): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+29 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.07
Nodes (40): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+32 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+7 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (22): generateMetadata(), HomePage(), revalidate, VoicesPage(), relativeUrl(), getRecords(), HarborHero(), HERO_ART (+14 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.13
Nodes (25): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+17 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.13
Nodes (16): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+8 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.11
Nodes (33): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+25 more)

### Community 26 - "Shell.tsx"
Cohesion: 0.15
Nodes (28): badgesAction(), BadgeContext, Badges, FrameGate(), useBadges(), Now, nowInTehran(), onHover (+20 more)

### Community 27 - "useToast"
Cohesion: 0.10
Nodes (28): dynamic, LoginPage(), metadata, safeNext(), dynamic, MePage(), metadata, LoginResult (+20 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (26): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+18 more)

### Community 29 - "faNum"
Cohesion: 0.08
Nodes (34): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Sheet() (+26 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 31 - "Hall.ts"
Cohesion: 0.20
Nodes (11): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+3 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.10
Nodes (36): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+28 more)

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
Cohesion: 0.12
Nodes (27): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+19 more)

### Community 37 - "counter/page.tsx"
Cohesion: 0.10
Nodes (26): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+18 more)

### Community 38 - "keys.ts"
Cohesion: 0.11
Nodes (20): guardFields(), audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL (+12 more)

### Community 39 - "tags.ts"
Cohesion: 0.13
Nodes (26): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), single() (+18 more)

### Community 40 - "seed.ts"
Cohesion: 0.12
Nodes (22): OFF_MENU, ctx(), main(), brand(), ctx(), dirname, Doc, ensureBucket() (+14 more)

### Community 41 - "views.tsx"
Cohesion: 0.19
Nodes (14): Desk, DeskCategory, BadgesView(), clamp(), Drag, FlavorView(), at(), ink() (+6 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (19): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+11 more)

### Community 43 - "counter/layout.tsx"
Cohesion: 0.08
Nodes (23): CounterLayout(), metadata, viewport, dynamic, displayFa, displayLatin, fontVariables, serifFa (+15 more)

### Community 44 - "views.tsx"
Cohesion: 0.11
Nodes (43): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+35 more)

### Community 45 - "GamesApp.tsx"
Cohesion: 0.14
Nodes (18): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+10 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (57): faMoney(), faNum(), DeskItem, DeskShelf, Dropdown(), HOURS, Option, QUARTERS (+49 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.08
Nodes (37): ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay() (+29 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.13
Nodes (15): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+7 more)

### Community 49 - "react"
Cohesion: 0.08
Nodes (25): getShelf(), idOf(), Pick, SeasonSheet, Shelf, thumb(), Window, glide() (+17 more)

### Community 50 - "requireStaff"
Cohesion: 0.08
Nodes (45): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+37 more)

### Community 51 - "tasks/actions.ts"
Cohesion: 0.26
Nodes (11): createNoteAction(), fresh(), mark(), NoteInput, seenNotesAction(), setNoteActiveAction(), NoteIcon(), TaskIcon() (+3 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Posts.ts"
Cohesion: 0.10
Nodes (21): formatSlug(), slugField(), normalizeFa(), readingMinutes(), toLatinDigits(), slugify(), articleBlocks, EmbedBlock (+13 more)

### Community 55 - "security.ts"
Cohesion: 0.09
Nodes (51): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), dynamic (+43 more)

### Community 56 - "games/actions.ts"
Cohesion: 0.27
Nodes (13): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, joinBase() (+5 more)

### Community 57 - "SailNav.tsx"
Cohesion: 0.11
Nodes (18): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+10 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "seo-round2.test.ts"
Cohesion: 0.26
Nodes (8): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord()

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "SurveyRunner.tsx"
Cohesion: 0.08
Nodes (35): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSource(), FirstAsk(), Answers, Final() (+27 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.13
Nodes (24): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+16 more)

### Community 64 - "counter/actions.ts"
Cohesion: 0.10
Nodes (45): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction() (+37 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "Notebook.tsx"
Cohesion: 0.23
Nodes (10): QType, blankQ(), Builder(), dayOf(), Notebook(), setStatus(), pct(), STATUS (+2 more)

### Community 68 - "payload.ts"
Cohesion: 0.21
Nodes (13): DeskImage, getDesk(), toDeskImage(), CrateRecord, getCrate(), Done, getBooth(), NO_STATS (+5 more)

### Community 69 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (22): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+14 more)

### Community 70 - "menu/constants.ts"
Cohesion: 0.12
Nodes (19): ChoiceGroupVM, MenuCategories, Bean(), Cube(), CupDiagram(), ING, TasteMeter(), clamp() (+11 more)

### Community 71 - "access.ts"
Cohesion: 0.11
Nodes (20): pausedKeys(), allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField(), userOf() (+12 more)

### Community 72 - "[locale]/layout.tsx"
Cohesion: 0.13
Nodes (19): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), DAY_MAP, SITE_ID, websiteJsonLd() (+11 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "TicketBooth.tsx"
Cohesion: 0.16
Nodes (18): at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip(), QrGlyph(), Showcase() (+10 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "engine/sections.ts"
Cohesion: 0.18
Nodes (18): manifest(), bootEngine(), forcedOff(), withCeiling(), CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode (+10 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.10
Nodes (15): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+7 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "StaffNotes.ts"
Cohesion: 0.19
Nodes (11): Kind, isStaff(), ownMarks(), readMine(), StaffNoteMarks, StaffNotes, NOTE_DETAIL_MAX, NOTE_TEXT_MAX (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "gameToken.ts"
Cohesion: 0.15
Nodes (13): Guest, GuestT, HallNotice, HallState, Invite, GAMES, isReadyGame(), gamesSecret() (+5 more)

### Community 83 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 84 - "toFaDigits"
Cohesion: 0.19
Nodes (17): beans(), ItemRow(), Card(), houseCardClass, SeasonDress(), SeasonFeature(), SeasonLeft(), SeasonPick (+9 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (17): deviceOf(), dynamic, POST(), ANALYTICS_EVENTS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput (+9 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "payload.config.ts"
Cohesion: 0.07
Nodes (31): Item, MEALS, AnalyticsEvents, Authors, group, JournalCategories, Tags, closed (+23 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "ForYou.tsx"
Cohesion: 0.27
Nodes (8): Body(), ForYou(), mark(), markNoteAction(), clock, date, dayKey, whenFa()

### Community 96 - "flow.test.ts"
Cohesion: 0.38
Nodes (4): token(), until(), wait(), signGuestToken()

### Community 97 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 98 - "ref_vitest"
Cohesion: 0.20
Nodes (15): sectionOfPath(), ensureEngine(), guestMode(), loadEngine(), guestModeNow(), snapshot, config, EDGE_HEADERS (+7 more)

### Community 99 - "ipad.cjs"
Cohesion: 0.09
Nodes (16): vite-tsconfig-paths, args, { chromium }, dir, path, repo, startLandscape, startModel (+8 more)

### Community 100 - "ref_vitest"
Cohesion: 0.29
Nodes (4): getMenu, fakeReq(), revalidateSite, runAfterChange()

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 102 - "closed/page.tsx"
Cohesion: 0.40
Nodes (4): ClosedRoom(), dynamic, metadata, KEY_BY_NAME

### Community 103 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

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

### Community 114 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 116 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 117 - "@playwright/test"
Cohesion: 0.07
Nodes (15): [path = '/', name = 'page'], pages, stamp, OWNED, codes, phone(), tag, adminApi() (+7 more)

### Community 119 - "VoiceRecorder.tsx"
Cohesion: 0.10
Nodes (33): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), optedOut(), queue (+25 more)

### Community 124 - "route.tsx"
Cohesion: 0.11
Nodes (26): asset(), Card, cardFor(), drawable(), GET(), Words(), robots(), generateMetadata() (+18 more)

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 139 - "engine/server.ts"
Cohesion: 0.18
Nodes (21): getStaff, storedModes(), cleanModes(), device(), engineConfigured(), engineOwner(), engineSession(), lockEngine() (+13 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 980 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **31 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `requireStaff` to `passes.ts`, `serverErrors.ts`, `Gramophone.tsx`, `WaysTable.tsx`, `members/server.ts`, `actor`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `engine/server.ts`, `MusicRoom.tsx`, `toFaDigits`, `Tapes.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `Shell.tsx`, `useToast`, `ItemSheet.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `counter/page.tsx`, `views.tsx`, `trayStore.ts`, `counter/layout.tsx`, `GamesApp.tsx`, `MenuDesk.tsx`, `react`, `tasks/actions.ts`, `security.ts`, `games/actions.ts`, `SailNav.tsx`, `web/package.json`, `SurveyRunner.tsx`, `menu/route.ts`, `counter/actions.ts`, `Notebook.tsx`, `payload.ts`, `RecordFlow.tsx`, `[locale]/layout.tsx`, `SignboardRoom.tsx`, `TicketBooth.tsx`, `engine/sections.ts`, `next.config.ts`, `InstagramShelf.tsx`, `toFaDigits`, `(payload)/layout.tsx`, `SectionGate.tsx`, `ref_vitest`, `closed/page.tsx`, `EngineRoom.tsx`, `VoiceRecorder.tsx`, `route.tsx`?**
  _High betweenness centrality (0.216) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08636363636363636 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Gramophone.tsx`, `WaysTable.tsx`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `HallView.tsx`, `MusicRoom.tsx`, `Tapes.tsx`, `server-only`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `Shell.tsx`, `useToast`, `ItemSheet.tsx`, `faNum`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `views.tsx`, `trayStore.ts`, `counter/layout.tsx`, `GamesApp.tsx`, `MenuDesk.tsx`, `Booth.tsx`, `requireStaff`, `SailNav.tsx`, `web/package.json`, `SurveyRunner.tsx`, `counter/actions.ts`, `Notebook.tsx`, `payload.ts`, `RecordFlow.tsx`, `menu/constants.ts`, `[locale]/layout.tsx`, `SignboardRoom.tsx`, `TicketBooth.tsx`, `Insights.tsx`, `StaffNotes.ts`, `toFaDigits`, `(payload)/layout.tsx`, `ForYou.tsx`, `EngineRoom.tsx`, `VoiceRecorder.tsx`?**
  _High betweenness centrality (0.153) - this node is a cross-community bridge._
- **Should `instagramFeed.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06398730830248546 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `actor` to `passes.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `engine/server.ts`, `MusicRoom.tsx`, `toFaDigits`, `Tapes.tsx`, `server-only`, `WritingDesk.tsx`, `[locale]/page.tsx`, `PricesRoom.tsx`, `Shell.tsx`, `useToast`, `faNum`, `engine/page.tsx`, `counter/page.tsx`, `views.tsx`, `react`, `requireStaff`, `tasks/actions.ts`, `security.ts`, `games/actions.ts`, `SurveyRunner.tsx`, `counter/actions.ts`, `payload.ts`, `[locale]/layout.tsx`, `SignboardRoom.tsx`, `contracts/src/index.ts`, `route.tsx`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._