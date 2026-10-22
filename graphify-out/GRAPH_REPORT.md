# Graph Report - Abi Cafe  (2026-10-22)

## Corpus Check
- 494 files · ~287,392 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 82 file(s) not represented in the graph (top: .css 69, (none) 8, .example 2)

## Summary
- 3136 nodes · 8722 edges · 160 communities (126 shown, 34 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `76f0bd0f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- VoiceRecorder.tsx
- Gramophone.tsx
- instagramFeed.ts
- WaysTable.tsx
- src/constants.ts
- members/server.ts
- actor
- journal/[slug]/page.tsx
- toFaDigits
- Stats.tsx
- dependencies
- HallView.tsx
- MusicRoom.tsx
- toFaDigits
- [locale]/menu/page.tsx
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
- next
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
- route.tsx
- surveys/queries.ts
- seed.ts
- Surveys.ts
- trayStore.ts
- react
- season.ts
- tags.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- react
- requireStaff
- persian.ts
- contracts/package.json
- compilerOptions
- Posts.ts
- security.ts
- voices/data.ts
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
- matchScore
- relativeUrl
- RecordFlow.tsx
- menu/actions.ts
- access.ts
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
- state.ts
- ipad.cjs
- [locale]/page.tsx
- devDependencies
- members/collections.ts
- EngineRoom.tsx
- Dooz
- qr.ts
- devDependencies
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- StaffNotes.ts
- migrations/index.ts
- @payloadcms/db-postgres
- SignboardRoom.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- install.sh
- dependencies
- @playwright/test
- RichText.tsx
- sitemap.ts
- menu/queries.ts
- mentions.ts
- Shelves.tsx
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
- tokens/src/index.ts
- boot.ts
- Hall.ts
- ref_vitest
- Three-stamp login sheet (phone, code, name/face)
- demo-meals.ts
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

## Communities (160 total, 34 thin omitted)

### Community 0 - "VoiceRecorder.tsx"
Cohesion: 0.20
Nodes (17): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+9 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 3 - "WaysTable.tsx"
Cohesion: 0.17
Nodes (18): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+10 more)

### Community 4 - "src/constants.ts"
Cohesion: 0.12
Nodes (20): auditHooks(), audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, MOOD_LABELS (+12 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (38): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+30 more)

### Community 6 - "actor"
Cohesion: 0.10
Nodes (56): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, Story, CategoryDraft, CategoryDraftInput, deleteCategoryAction() (+48 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.16
Nodes (16): ArticlePage(), authorLd(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar(), BackIcon() (+8 more)

### Community 8 - "toFaDigits"
Cohesion: 0.15
Nodes (17): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+9 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.05
Nodes (71): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+63 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.08
Nodes (42): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+34 more)

### Community 12 - "MusicRoom.tsx"
Cohesion: 0.09
Nodes (39): setLiveAction(), Cover(), Deck(), Dots(), Incoming, inView(), len(), measure() (+31 more)

### Community 13 - "toFaDigits"
Cohesion: 0.14
Nodes (26): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+18 more)

### Community 14 - "[locale]/menu/page.tsx"
Cohesion: 0.15
Nodes (22): robots(), AboutPage(), revalidate, JournalPage(), metadata, revalidate, MEAL_LABEL, MenuPage() (+14 more)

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
Cohesion: 0.09
Nodes (42): openStoryAction(), saveStoryAction(), Block, blockNode(), el(), FigureImage, imageOf(), Lex (+34 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.10
Nodes (27): dynamic, MePage(), metadata, announceCard(), CardFace(), ERRORS, MyCard(), Profile() (+19 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.23
Nodes (10): HarborHero(), HERO_ART, Daypart, daypartNow(), DAYPARTS, cx(), Key(), MenuKey() (+2 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.14
Nodes (28): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+20 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.11
Nodes (29): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, showThousands(), Bulk (+21 more)

### Community 26 - "next"
Cohesion: 0.14
Nodes (24): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+16 more)

### Community 27 - "useToast"
Cohesion: 0.16
Nodes (17): LoginResult, PasswordResult, Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon(), NewLockIcon() (+9 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (41): toFaDigits(), Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf() (+33 more)

### Community 29 - "faNum"
Cohesion: 0.08
Nodes (37): ExitIcon(), Leave(), LogoutKey(), Picker(), faNum(), Sheet(), Toast, useDialog() (+29 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 31 - "Hall.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.08
Nodes (39): clamp(), Filter, FlavorMap(), toPos(), DAYPART, daypartNow(), FlavorMap, Group (+31 more)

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
Nodes (40): formatDayMonth(), formatDuration(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice (+32 more)

### Community 37 - "counter/page.tsx"
Cohesion: 0.12
Nodes (21): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+13 more)

### Community 38 - "route.tsx"
Cohesion: 0.18
Nodes (17): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+9 more)

### Community 39 - "surveys/queries.ts"
Cohesion: 0.18
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "Surveys.ts"
Cohesion: 0.16
Nodes (11): formatSlug(), slugField(), MenuCategories, EMBLEMS, HOUR_RE, FOLLOW_INK, common, options (+3 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (19): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+11 more)

### Community 43 - "react"
Cohesion: 0.15
Nodes (8): metadata, NotFound(), TrackNotFound(), firstAnswer, heard(), LIVE_EVENT, LiveRefresh(), react

### Community 44 - "season.ts"
Cohesion: 0.08
Nodes (56): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+48 more)

### Community 45 - "tags.ts"
Cohesion: 0.13
Nodes (26): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), single() (+18 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (38): faMoney(), Desk, DeskCategory, Dropdown(), HOURS, Option, QUARTERS, usePhone() (+30 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.10
Nodes (27): ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay() (+19 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.18
Nodes (11): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+3 more)

### Community 49 - "react"
Cohesion: 0.12
Nodes (17): daysBetween(), getShelf(), idOf(), Pick, Shelf, Window, glide(), HOLDS (+9 more)

### Community 50 - "requireStaff"
Cohesion: 0.06
Nodes (54): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+46 more)

### Community 51 - "persian.ts"
Cohesion: 0.18
Nodes (12): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, toLatinDigits(), weekday, slugify() (+4 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Posts.ts"
Cohesion: 0.16
Nodes (13): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+5 more)

### Community 55 - "security.ts"
Cohesion: 0.10
Nodes (50): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), dynamic (+42 more)

### Community 56 - "voices/data.ts"
Cohesion: 0.18
Nodes (13): BoothVoice, NO_STATS, tehranDay, VoiceStats, VoiceStatus, Findable, findVoices(), hayOf() (+5 more)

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
Cohesion: 0.13
Nodes (24): flush(), flushTrack(), getSource(), optedOut(), queue, sessionId(), track(), FirstAsk() (+16 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.11
Nodes (25): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+17 more)

### Community 64 - "counter/actions.ts"
Cohesion: 0.19
Nodes (24): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+16 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 68 - "relativeUrl"
Cohesion: 0.20
Nodes (15): asMedia(), MediaLike, ORIGIN, relativeUrl(), thumb(), getPriceBook(), BoardCategory, BoardShelf (+7 more)

### Community 69 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (29): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+21 more)

### Community 70 - "menu/actions.ts"
Cohesion: 0.12
Nodes (18): reorderCategoriesAction(), reorderItemsAction(), setCategoryVisibleAction(), setTasteAction(), blank(), hourFa(), mealHours(), MenuDesk() (+10 more)

### Community 71 - "access.ts"
Cohesion: 0.16
Nodes (18): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+10 more)

### Community 72 - "PhoneCorner.tsx"
Cohesion: 0.15
Nodes (18): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+10 more)

### Community 73 - "instagram.ts"
Cohesion: 0.24
Nodes (12): Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count(), counts(), decode() (+4 more)

### Community 74 - "TicketBooth.tsx"
Cohesion: 0.12
Nodes (31): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+23 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "passes.ts"
Cohesion: 0.12
Nodes (24): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+16 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "keys.ts"
Cohesion: 0.08
Nodes (49): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), dynamic, KeysPage(), metadata, Face(), KeyBoard(), label(), NewPersonSheet() (+41 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "voice.spec.ts"
Cohesion: 0.14
Nodes (10): call(), created, photoFile, speak(), { chromium }, dir, path, repo (+2 more)

### Community 83 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 84 - "read.mjs"
Cohesion: 0.19
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (25): token(), until(), wait(), deviceOf(), dynamic, POST(), ANALYTICS_EVENTS, sign() (+17 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "payload.config.ts"
Cohesion: 0.10
Nodes (21): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+13 more)

### Community 91 - "Hall"
Cohesion: 0.23
Nodes (4): clear(), Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.17
Nodes (12): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+4 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "tehranDate"
Cohesion: 0.09
Nodes (33): tehranDate(), Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction() (+25 more)

### Community 96 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 97 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 98 - "state.ts"
Cohesion: 0.14
Nodes (20): CounterMode, DEFAULT_MODES, GuestMode, sectionOfPath(), counterModeNow(), G, guestModeNow(), keysIn() (+12 more)

### Community 99 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 100 - "[locale]/page.tsx"
Cohesion: 0.22
Nodes (9): HomePage(), revalidate, EMBLEM_ART, getRecords(), HomeFlow(), Slotted, SpotlightWall(), getHomePage (+1 more)

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 102 - "members/collections.ts"
Cohesion: 0.14
Nodes (11): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+3 more)

### Community 103 - "EngineRoom.tsx"
Cohesion: 0.13
Nodes (25): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+17 more)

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

### Community 110 - "StaffNotes.ts"
Cohesion: 0.21
Nodes (9): isStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes, NOTE_DETAIL_MAX (+1 more)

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
Cohesion: 0.08
Nodes (14): pages, stamp, OWNED, codes, tag, adminApi(), BASE, isOn() (+6 more)

### Community 119 - "RichText.tsx"
Cohesion: 0.21
Nodes (9): Embed(), parseEmbed(), Provider, BlockNode, converters(), FigureFields, GalleryFields, QAFields (+1 more)

### Community 120 - "sitemap.ts"
Cohesion: 0.29
Nodes (9): manifest(), everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap() (+1 more)

### Community 123 - "menu/queries.ts"
Cohesion: 0.11
Nodes (21): SkinPicker(), ChoiceGroupVM, DietTag, Ingredient, Ink, INKS, MEALS, MenuItemVM (+13 more)

### Community 124 - "mentions.ts"
Cohesion: 0.38
Nodes (6): itemsInText(), mentions(), Named, storiesForItems(), StoryLink, StoryText

### Community 125 - "Shelves.tsx"
Cohesion: 0.27
Nodes (9): deleteShelfAction(), DeskItem, DeskShelf, fresh(), newOption(), ShelvesView(), pick(), remove() (+1 more)

### Community 126 - "engine/server.ts"
Cohesion: 0.23
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 127 - "[locale]/layout.tsx"
Cohesion: 0.09
Nodes (31): GET(), revalidate, CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables (+23 more)

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "CardStamp.tsx"
Cohesion: 0.39
Nodes (5): CARD_EVENT, CardHint, readCardHint(), CardStamp(), MEMBER_HINT_COOKIE

### Community 133 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 137 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 138 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 139 - "boot.ts"
Cohesion: 0.40
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 140 - "Hall.ts"
Cohesion: 0.29
Nodes (6): Guest, GuestT, HALL_CHANNEL, HallState, GAMES, @colyseus/schema

### Community 143 - "ref_vitest"
Cohesion: 0.33
Nodes (4): fakeReq(), revalidateSite, runAfterChange(), vite-tsconfig-paths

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 987 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **34 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `VoiceRecorder.tsx`, `serverErrors.ts`, `CardStamp.tsx`, `Gramophone.tsx`, `WaysTable.tsx`, `members/server.ts`, `actor`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `MusicRoom.tsx`, `toFaDigits`, `[locale]/menu/page.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `useToast`, `ItemSheet.tsx`, `faNum`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `counter/page.tsx`, `route.tsx`, `surveys/queries.ts`, `trayStore.ts`, `react`, `season.ts`, `MenuDesk.tsx`, `react`, `requireStaff`, `security.ts`, `SailNav.tsx`, `config.ts`, `web/package.json`, `SurveyRunner.tsx`, `menu/route.ts`, `counter/actions.ts`, `relativeUrl`, `RecordFlow.tsx`, `PhoneCorner.tsx`, `TicketBooth.tsx`, `passes.ts`, `keys.ts`, `next.config.ts`, `InstagramShelf.tsx`, `(payload)/layout.tsx`, `SectionGate.tsx`, `tehranDate`, `state.ts`, `[locale]/page.tsx`, `EngineRoom.tsx`, `SignboardRoom.tsx`, `sitemap.ts`, `engine/server.ts`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.227) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08961038961038961 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `VoiceRecorder.tsx`, `Gramophone.tsx`, `CardStamp.tsx`, `WaysTable.tsx`, `actor`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `HallView.tsx`, `MusicRoom.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `next`, `useToast`, `ItemSheet.tsx`, `faNum`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `trayStore.ts`, `season.ts`, `MenuDesk.tsx`, `Booth.tsx`, `react`, `requireStaff`, `SailNav.tsx`, `config.ts`, `web/package.json`, `SurveyRunner.tsx`, `counter/actions.ts`, `RecordFlow.tsx`, `PhoneCorner.tsx`, `TicketBooth.tsx`, `Insights.tsx`, `keys.ts`, `(payload)/layout.tsx`, `tehranDate`, `[locale]/page.tsx`, `EngineRoom.tsx`, `SignboardRoom.tsx`, `RichText.tsx`, `mentions.ts`, `Shelves.tsx`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.122) - this node is a cross-community bridge._
- **Should `instagramFeed.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14039408866995073 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `actor` to `members/server.ts`, `journal/[slug]/page.tsx`, `Stats.tsx`, `boot.ts`, `MusicRoom.tsx`, `toFaDigits`, `[locale]/menu/page.tsx`, `llms.ts`, `WritingDesk.tsx`, `PricesRoom.tsx`, `next`, `engine/page.tsx`, `PhoneCorner.tsx`, `counter/page.tsx`, `route.tsx`, `surveys/queries.ts`, `react`, `requireStaff`, `security.ts`, `voices/data.ts`, `counter/actions.ts`, `relativeUrl`, `menu/actions.ts`, `TicketBooth.tsx`, `passes.ts`, `keys.ts`, `contracts/src/index.ts`, `tehranDate`, `[locale]/page.tsx`, `SignboardRoom.tsx`, `sitemap.ts`, `menu/queries.ts`, `mentions.ts`, `Shelves.tsx`, `engine/server.ts`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._