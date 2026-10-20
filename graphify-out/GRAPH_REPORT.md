# Graph Report - Abi Cafe  (2026-10-21)

## Corpus Check
- 493 files · ~286,575 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 82 file(s) not represented in the graph (top: .css 69, (none) 8, .example 2)

## Summary
- 3138 nodes · 8716 edges · 163 communities (127 shown, 36 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `801f95a6`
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
- voices/queries.ts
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
- react
- season.ts
- [locale]/games/page.tsx
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- react
- requireStaff
- PhoneCorner.tsx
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
- payload.ts
- RecordFlow.tsx
- menu/constants.ts
- access.ts
- player.ts
- instagram.ts
- TicketBooth.tsx
- update.sh
- passes.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- holds
- next.config.ts
- views.tsx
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
- tehranDate
- pwa.ts
- scripts
- ref_vitest
- ipad.cjs
- games/actions.ts
- devDependencies
- matchScore
- EngineRoom.tsx
- Dooz
- qr.ts
- devDependencies
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- Morning daily job (archive board, expire sold-out, roll up stats)
- migrations/index.ts
- @payloadcms/db-postgres
- SignboardRoom.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- install.sh
- dependencies
- @playwright/test
- ForYou.tsx
- jalali.ts
- menu/queries.ts
- route.tsx
- Shelves.tsx
- engine/server.ts
- tokens/src/index.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- serverErrors.ts
- SeasonLayer.tsx
- install-git-hooks.sh
- AGENTS.md
- Three-stamp login sheet (phone, code, name/face)
- cdn-mode.sh
- engine-setup.sh
- CardStamp.tsx
- engine/server.ts
- Hall.ts
- FlavorMap.tsx
- counter-music.spec.ts
- fonts.ts
- persian.test.ts
- ErrorWatch.tsx
- InstallApp.tsx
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

## Communities (163 total, 36 thin omitted)

### Community 0 - "site.ts"
Cohesion: 0.18
Nodes (12): robots(), metadata, revalidate, VoicesPage(), cafeJsonLd(), DAY_MAP, ORG_ID, SITE_ID (+4 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.13
Nodes (28): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+20 more)

### Community 2 - "instagramFeed.ts"
Cohesion: 0.15
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 3 - "WaysTable.tsx"
Cohesion: 0.15
Nodes (20): FirstAsk(), HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS (+12 more)

### Community 4 - "Voices.ts"
Cohesion: 0.15
Nodes (12): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+4 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (38): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+30 more)

### Community 6 - "actor"
Cohesion: 0.10
Nodes (59): generateStaticParams(), getPayloadClient, revokePassAction(), saveWindowAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+51 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (27): ArticlePage(), authorLd(), generateMetadata(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar(), BackIcon() (+19 more)

### Community 8 - "toFaDigits"
Cohesion: 0.11
Nodes (24): metadata, revalidate, SurveysPage(), ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, readingMinutes() (+16 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.05
Nodes (69): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+61 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.09
Nodes (35): Invite, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+27 more)

### Community 12 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (43): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction(), TONES (+35 more)

### Community 13 - "toFaDigits"
Cohesion: 0.16
Nodes (25): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+17 more)

### Community 14 - "voices/queries.ts"
Cohesion: 0.24
Nodes (10): ALL_SPARKS, THEME_WORDS, ThemeWords, getPublicVoices(), photoOf(), playCounts(), PublicVoice, TapeLike (+2 more)

### Community 15 - "llms.ts"
Cohesion: 0.14
Nodes (16): GET(), revalidate, GET(), revalidate, AboutPage(), generateMetadata(), revalidate, DAY_FA (+8 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (34): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+26 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.10
Nodes (26): dynamic, MePage(), metadata, announceCard(), CardFace(), ERRORS, MyCard(), Profile() (+18 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.15
Nodes (16): generateMetadata(), HomePage(), revalidate, HarborHero(), HERO_ART, SpotlightWall(), Daypart, daypartNow() (+8 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.14
Nodes (30): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+22 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.14
Nodes (27): isMissing(), parseThousands(), Prices, roundTo(), showThousands(), Bulk, dayOf(), Extras (+19 more)

### Community 26 - "Shell.tsx"
Cohesion: 0.14
Nodes (28): badgesAction(), BadgeContext, Badges, FrameGate(), useBadges(), Now, nowInTehran(), onHover (+20 more)

### Community 27 - "useToast"
Cohesion: 0.09
Nodes (31): dynamic, LoginPage(), metadata, safeNext(), dynamic, MePage(), metadata, LoginResult (+23 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.08
Nodes (39): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+31 more)

### Community 29 - "TodayBoard.tsx"
Cohesion: 0.14
Nodes (21): faNum(), Sheet(), Board, BoardItem, AnnounceSheet(), Entry, Group, IDEAS (+13 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 31 - "Hall.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.10
Nodes (35): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+27 more)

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
Cohesion: 0.10
Nodes (36): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+28 more)

### Community 37 - "counter/page.tsx"
Cohesion: 0.14
Nodes (18): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+10 more)

### Community 38 - "keys.ts"
Cohesion: 0.18
Nodes (11): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), guardFields(), grantedKeys(), KEY_NAMES, keysOf(), LEGACY_ROLE_KEYS, PresetName, PRESETS (+3 more)

### Community 39 - "tags.ts"
Cohesion: 0.13
Nodes (28): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile() (+20 more)

### Community 40 - "seed.ts"
Cohesion: 0.12
Nodes (22): OFF_MENU, ctx(), main(), brand(), ctx(), dirname, Doc, ensureBucket() (+14 more)

### Community 41 - "payload"
Cohesion: 0.11
Nodes (15): Item, MEALS, formatSlug(), slugField(), DAILY, MenuItems, PriceChanges, Priced (+7 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (19): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+11 more)

### Community 43 - "react"
Cohesion: 0.11
Nodes (25): CounterLayout(), metadata, viewport, fontVariables, generateMetadata(), SiteLayout(), viewport, isLocale() (+17 more)

### Community 44 - "season.ts"
Cohesion: 0.12
Nodes (31): addMonths(), daysBetween(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), monthsRange(), getShelf(), idOf() (+23 more)

### Community 45 - "[locale]/games/page.tsx"
Cohesion: 0.16
Nodes (16): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+8 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (45): faMoney(), Dropdown(), HOURS, Option, QUARTERS, TimePick(), usePhone(), blank() (+37 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.07
Nodes (41): ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay() (+33 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.13
Nodes (15): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+7 more)

### Community 49 - "react"
Cohesion: 0.16
Nodes (13): Pick, Shelf, Window, glide(), HOLDS, label(), SectionOrder(), HomeFlow() (+5 more)

### Community 50 - "requireStaff"
Cohesion: 0.07
Nodes (47): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+39 more)

### Community 51 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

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
Cohesion: 0.09
Nodes (48): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+40 more)

### Community 56 - "track"
Cohesion: 0.26
Nodes (10): flush(), flushTrack(), getSource(), optedOut(), queue, sessionId(), track(), KEPT (+2 more)

### Community 57 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (16): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "SurveyRunner.tsx"
Cohesion: 0.09
Nodes (34): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), Answers, Final(), Question(), Stage (+26 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.16
Nodes (21): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+13 more)

### Community 64 - "counter/actions.ts"
Cohesion: 0.10
Nodes (46): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction() (+38 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "Notebook.tsx"
Cohesion: 0.25
Nodes (9): QType, blankQ(), Builder(), dayOf(), Notebook(), setStatus(), pct(), STATUS (+1 more)

### Community 68 - "payload.ts"
Cohesion: 0.12
Nodes (29): asMedia(), MediaLike, ORIGIN, relativeUrl(), thumb(), getStoryBody(), getWritingDesk(), idOf() (+21 more)

### Community 69 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (34): metadata, RecordPage(), formatDuration(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES (+26 more)

### Community 70 - "menu/constants.ts"
Cohesion: 0.16
Nodes (15): MenuCategories, Bean(), Cube(), CupDiagram(), ING, TasteMeter(), DIET_TAGS, EMBLEM_ART (+7 more)

### Community 71 - "access.ts"
Cohesion: 0.11
Nodes (21): GamePasses, allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField(), userOf() (+13 more)

### Community 72 - "player.ts"
Cohesion: 0.16
Nodes (22): AudioKind, el(), getAnalyser(), idle(), initial, listeners, nextTrack(), Playable (+14 more)

### Community 73 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 74 - "TicketBooth.tsx"
Cohesion: 0.16
Nodes (18): Ticket, at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip(), QrGlyph() (+10 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "passes.ts"
Cohesion: 0.17
Nodes (18): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+10 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "holds"
Cohesion: 0.13
Nodes (20): SECURE_COOKIES, isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+12 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "views.tsx"
Cohesion: 0.18
Nodes (16): Desk, DeskCategory, BadgesView(), clamp(), Drag, FlavorView(), at(), Hours() (+8 more)

### Community 83 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 84 - "read.mjs"
Cohesion: 0.19
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.07
Nodes (26): token(), until(), wait(), getMenu, ANALYTICS_EVENTS, QuestionShape, VOICE_MOODS, sign() (+18 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "payload.config.ts"
Cohesion: 0.13
Nodes (16): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+8 more)

### Community 91 - "Hall"
Cohesion: 0.23
Nodes (4): clear(), Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "tehranDate"
Cohesion: 0.12
Nodes (24): dynamic, metadata, TasksPage(), tehranDate(), Kind, NoteIcon(), TaskIcon(), TasksRoom() (+16 more)

### Community 96 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 97 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 98 - "ref_vitest"
Cohesion: 0.18
Nodes (16): sectionOfPath(), counterModeNow(), G, guestModeNow(), keysIn(), modesNow(), pausedKeys(), config (+8 more)

### Community 99 - "ipad.cjs"
Cohesion: 0.09
Nodes (16): vite-tsconfig-paths, args, { chromium }, dir, path, repo, startLandscape, startModel (+8 more)

### Community 100 - "games/actions.ts"
Cohesion: 0.27
Nodes (13): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, ticketOf(), TicketState, joinBase(), joinUrl() (+5 more)

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 102 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 103 - "EngineRoom.tsx"
Cohesion: 0.11
Nodes (29): manifest(), lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT (+21 more)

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
Cohesion: 0.10
Nodes (13): pages, OWNED, codes, phone(), tag, adminApi(), BASE, isOn() (+5 more)

### Community 119 - "ForYou.tsx"
Cohesion: 0.27
Nodes (8): Body(), ForYou(), mark(), markNoteAction(), clock, date, dayKey, whenFa()

### Community 120 - "jalali.ts"
Cohesion: 0.36
Nodes (13): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+5 more)

### Community 123 - "menu/queries.ts"
Cohesion: 0.13
Nodes (18): SkinPicker(), ChoiceGroupVM, DietTag, isSoldOut(), MenuItemVM, toChoicesVM(), toItemVM(), categorySkin() (+10 more)

### Community 124 - "route.tsx"
Cohesion: 0.09
Nodes (36): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+28 more)

### Community 125 - "Shelves.tsx"
Cohesion: 0.24
Nodes (8): DeskItem, DeskShelf, fresh(), newOption(), ShelvesView(), pick(), remove(), save()

### Community 126 - "engine/server.ts"
Cohesion: 0.23
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 127 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "SeasonLayer.tsx"
Cohesion: 0.33
Nodes (3): SeasonMini(), SeasonPiece, SEASON_LAYERS

### Community 133 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 137 - "CardStamp.tsx"
Cohesion: 0.39
Nodes (5): CARD_EVENT, CardHint, readCardHint(), CardStamp(), MEMBER_HINT_COOKIE

### Community 139 - "engine/server.ts"
Cohesion: 0.26
Nodes (13): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, ensureEngine(), loadEngine() (+5 more)

### Community 140 - "Hall.ts"
Cohesion: 0.29
Nodes (6): Guest, GuestT, HALL_CHANNEL, HallState, GAMES, @colyseus/schema

### Community 143 - "FlavorMap.tsx"
Cohesion: 0.38
Nodes (5): clamp(), Filter, FlavorMap(), toPos(), FlavorMap

### Community 145 - "fonts.ts"
Cohesion: 0.33
Nodes (5): displayFa, displayLatin, serifFa, textFa, textLatin

### Community 146 - "persian.test.ts"
Cohesion: 0.60
Nodes (4): normalizeFa(), toLatinDigits(), slugify(), Picker()

### Community 148 - "ErrorWatch.tsx"
Cohesion: 0.60
Nodes (3): metadata, NotFound(), TrackNotFound()

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 991 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **36 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `requireStaff` to `site.ts`, `serverErrors.ts`, `Gramophone.tsx`, `WaysTable.tsx`, `members/server.ts`, `actor`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `CardStamp.tsx`, `MusicRoom.tsx`, `toFaDigits`, `llms.ts`, `fonts.ts`, `WritingDesk.tsx`, `MyCard.tsx`, `ErrorWatch.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `Shell.tsx`, `useToast`, `ItemSheet.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `counter/page.tsx`, `trayStore.ts`, `react`, `[locale]/games/page.tsx`, `MenuDesk.tsx`, `react`, `PhoneCorner.tsx`, `security.ts`, `track`, `SailNav.tsx`, `config.ts`, `web/package.json`, `SurveyRunner.tsx`, `menu/route.ts`, `counter/actions.ts`, `Notebook.tsx`, `payload.ts`, `RecordFlow.tsx`, `TicketBooth.tsx`, `passes.ts`, `next.config.ts`, `views.tsx`, `InstagramShelf.tsx`, `(payload)/layout.tsx`, `SectionGate.tsx`, `tehranDate`, `ref_vitest`, `games/actions.ts`, `EngineRoom.tsx`, `SignboardRoom.tsx`, `route.tsx`, `engine/server.ts`?**
  _High betweenness centrality (0.233) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.13068181818181818 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Gramophone.tsx`, `SeasonLayer.tsx`, `WaysTable.tsx`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `CardStamp.tsx`, `HallView.tsx`, `MusicRoom.tsx`, `FlavorMap.tsx`, `llms.ts`, `WritingDesk.tsx`, `MyCard.tsx`, `ErrorWatch.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `InstallApp.tsx`, `PricesRoom.tsx`, `Shell.tsx`, `useToast`, `ItemSheet.tsx`, `TodayBoard.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `Brand.tsx`, `PhoneCorner.tsx`, `trayStore.ts`, `[locale]/games/page.tsx`, `MenuDesk.tsx`, `Booth.tsx`, `react`, `PhoneCorner.tsx`, `SailNav.tsx`, `config.ts`, `web/package.json`, `SurveyRunner.tsx`, `counter/actions.ts`, `Notebook.tsx`, `payload.ts`, `RecordFlow.tsx`, `player.ts`, `TicketBooth.tsx`, `Insights.tsx`, `views.tsx`, `(payload)/layout.tsx`, `tehranDate`, `EngineRoom.tsx`, `SignboardRoom.tsx`, `ForYou.tsx`, `route.tsx`, `Shelves.tsx`?**
  _High betweenness centrality (0.111) - this node is a cross-community bridge._
- **Should `instagramFeed.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1455026455026455 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `actor` to `members/server.ts`, `journal/[slug]/page.tsx`, `Stats.tsx`, `engine/server.ts`, `MusicRoom.tsx`, `toFaDigits`, `voices/queries.ts`, `llms.ts`, `WritingDesk.tsx`, `[locale]/page.tsx`, `Shell.tsx`, `useToast`, `engine/page.tsx`, `season.ts`, `Booth.tsx`, `requireStaff`, `security.ts`, `SurveyRunner.tsx`, `counter/actions.ts`, `payload.ts`, `passes.ts`, `tehranDate`, `games/actions.ts`, `SignboardRoom.tsx`, `menu/queries.ts`, `route.tsx`, `engine/server.ts`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._