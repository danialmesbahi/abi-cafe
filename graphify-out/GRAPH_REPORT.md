# Graph Report - Abi Cafe  (2026-10-25)

## Corpus Check
- 495 files · ~290,312 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 84 file(s) not represented in the graph (top: .css 71, (none) 8, .example 2)

## Summary
- 3154 nodes · 8772 edges · 141 communities (124 shown, 17 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f9ab1bd0`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- RecordFlow.tsx
- Gramophone.tsx
- counter/me/page.tsx
- instagramFeed.ts
- Voices.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- toFaDigits
- Stats.tsx
- dependencies
- HallView.tsx
- MusicRoom.tsx
- apps_web_src_payload_types
- useToast
- tokens/src/index.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- src/constants.ts
- کار تیمی (Team workflow guide)
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- PricesRoom.tsx
- site.ts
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
- Shell.tsx
- [locale]/menu/page.tsx
- engine.spec.ts
- seed.ts
- Posts.ts
- trayStore.ts
- payload
- home/data.ts
- Booth.tsx
- MenuDesk.tsx
- Booth
- demo-voices.ts
- instagram.ts
- requireStaff
- VoiceRecorder.tsx
- contracts/package.json
- compilerOptions
- SeasonFeature.tsx
- security.ts
- counter-music.spec.ts
- SailNav.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- ref_path
- web/package.json
- WaysTable.tsx
- menu/route.ts
- counter/actions.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- surveys/queries.ts
- session.ts
- ipad.cjs
- Dooz
- CardStamp.tsx
- PhoneCorner.tsx
- Hall.ts
- faNum
- update.sh
- passes.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- persian.ts
- import-music.ts
- next.config.ts
- voice.spec.ts
- read.mjs
- config.ts
- contracts/src/index.ts
- (payload)/layout.tsx
- InstagramShelf.tsx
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
- Users.ts
- EngineRoom.tsx
- site.ts
- qr.ts
- track
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- FlavorMap.tsx
- @payloadcms/db-postgres
- notes.ts
- SignboardRoom.tsx
- StaffNotes.ts
- install.sh
- dependencies
- @playwright/test
- Tray.tsx
- MenuHero.tsx
- closed/page.tsx
- shortCaption
- LiveRefresh.tsx
- skins.ts
- matchScore
- engine/server.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- serverErrors.ts
- MyCard.tsx
- install-git-hooks.sh
- AGENTS.md
- Morning daily job (archive board, expire sold-out, roll up stats)
- cdn-mode.sh
- engine-setup.sh
- boot.ts
- react
- shot.mjs
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 163 edges
2. `next` - 128 edges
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
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `Adding a staff area: key -> door -> room -> collection access` --semantically_similar_to--> `Adding future modules (store, artists, events, membership)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/architecture.md

## Import Cycles
- None detected.

## Communities (141 total, 17 thin omitted)

### Community 0 - "RecordFlow.tsx"
Cohesion: 0.11
Nodes (20): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+12 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "counter/me/page.tsx"
Cohesion: 0.22
Nodes (13): dynamic, MePage(), metadata, ExitIcon(), Leave(), LogoutKey(), rank(), RING_ORDER (+5 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.17
Nodes (18): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramPostKind, isPostId() (+10 more)

### Community 4 - "Voices.ts"
Cohesion: 0.15
Nodes (12): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+4 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (38): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+30 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.12
Nodes (50): generateStaticParams(), getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story (+42 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (27): ArticlePage(), authorLd(), generateMetadata(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar(), BackIcon() (+19 more)

### Community 8 - "toFaDigits"
Cohesion: 0.17
Nodes (16): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+8 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.05
Nodes (71): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+63 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.07
Nodes (42): Invite, GamePasses, centre(), DoozState, DoozTable(), Player, Tag(), claim() (+34 more)

### Community 12 - "MusicRoom.tsx"
Cohesion: 0.06
Nodes (60): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+52 more)

### Community 13 - "apps_web_src_payload_types"
Cohesion: 0.13
Nodes (25): generateMetadata(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+17 more)

### Community 14 - "useToast"
Cohesion: 0.17
Nodes (14): Pick, Shelf, Window, glide(), HOLDS, label(), SectionOrder(), Picker() (+6 more)

### Community 15 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (32): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+24 more)

### Community 19 - "src/constants.ts"
Cohesion: 0.11
Nodes (28): getSource(), FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE (+20 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+7 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (19): generateMetadata(), HomePage(), revalidate, HarborHero(), HERO_ART, HomeFlow(), Slotted, SpotlightWall() (+11 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.18
Nodes (21): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+13 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.11
Nodes (32): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices (+24 more)

### Community 26 - "site.ts"
Cohesion: 0.16
Nodes (19): robots(), AboutPage(), revalidate, CategoryPage(), JournalPage(), MenuPage(), metadata, revalidate (+11 more)

### Community 27 - "useToast"
Cohesion: 0.12
Nodes (21): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, Eye(), JsFlag() (+13 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (27): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+19 more)

### Community 29 - "TodayBoard.tsx"
Cohesion: 0.09
Nodes (32): PhotoPicker(), square(), Sheet(), useToast(), DraftQuestion, QType, blankQ(), Builder() (+24 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.16
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 31 - "Hall.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.15
Nodes (27): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+19 more)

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
Nodes (40): formatDayMonth(), formatDuration(), toFaDigits(), Browse(), Finding, RowFace(), START, PhotoView() (+32 more)

### Community 37 - "Shell.tsx"
Cohesion: 0.10
Nodes (34): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+26 more)

### Community 38 - "[locale]/menu/page.tsx"
Cohesion: 0.13
Nodes (19): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+11 more)

### Community 39 - "engine.spec.ts"
Cohesion: 0.14
Nodes (7): OWNED, codes, tag, BASE, KEEPER, ROOMS, @axe-core/playwright

### Community 40 - "seed.ts"
Cohesion: 0.15
Nodes (19): OFF_MENU, brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+11 more)

### Community 41 - "Posts.ts"
Cohesion: 0.09
Nodes (24): formatSlug(), slugField(), normalizeFa(), readingMinutes(), slugify(), articleBlocks, EmbedBlock, FigureBlock (+16 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.17
Nodes (20): beans(), ItemRow(), SeasonRibbon(), Tray(), addToTray(), clearTray(), empty, lines (+12 more)

### Community 43 - "payload"
Cohesion: 0.10
Nodes (26): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+18 more)

### Community 44 - "home/data.ts"
Cohesion: 0.06
Nodes (60): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+52 more)

### Community 45 - "Booth.tsx"
Cohesion: 0.14
Nodes (19): ago(), Bars(), day, Detail(), EraseButton(), fullDay(), hour, inkOf() (+11 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.04
Nodes (75): faMoney(), Toast, CategoryDraft, CategoryDraftInput, deleteItemAction(), deleteShelfAction(), first(), Flags (+67 more)

### Community 47 - "Booth"
Cohesion: 0.13
Nodes (18): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay(), useAudio(), BoothVoice (+10 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.19
Nodes (9): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), main() (+1 more)

### Community 49 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 50 - "requireStaff"
Cohesion: 0.07
Nodes (48): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+40 more)

### Community 51 - "VoiceRecorder.tsx"
Cohesion: 0.20
Nodes (17): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+9 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "SeasonFeature.tsx"
Cohesion: 0.20
Nodes (15): Card(), houseCardClass, seasonCardClass, SeasonDress(), SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass (+7 more)

### Community 55 - "security.ts"
Cohesion: 0.10
Nodes (51): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+43 more)

### Community 57 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "ref_path"
Cohesion: 0.18
Nodes (7): vite-tsconfig-paths, { chromium }, dir, path, repo, test, url

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.16
Nodes (21): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+13 more)

### Community 64 - "counter/actions.ts"
Cohesion: 0.09
Nodes (50): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction() (+42 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "surveys/queries.ts"
Cohesion: 0.22
Nodes (11): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+3 more)

### Community 68 - "session.ts"
Cohesion: 0.10
Nodes (38): daysBetween(), asMedia(), MediaLike, ORIGIN, relativeUrl(), tehranDate(), Door, doorsFor() (+30 more)

### Community 69 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 71 - "CardStamp.tsx"
Cohesion: 0.39
Nodes (5): CARD_EVENT, CardHint, readCardHint(), CardStamp(), MEMBER_HINT_COOKIE

### Community 72 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 73 - "Hall.ts"
Cohesion: 0.29
Nodes (6): Guest, GuestT, HALL_CHANNEL, HallState, GAMES, @colyseus/schema

### Community 74 - "faNum"
Cohesion: 0.11
Nodes (35): SECURE_COOKIES, issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf() (+27 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "passes.ts"
Cohesion: 0.11
Nodes (25): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+17 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.06
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "persian.ts"
Cohesion: 0.14
Nodes (11): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, Bean(), Cube(), CupDiagram() (+3 more)

### Community 80 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 83 - "read.mjs"
Cohesion: 0.19
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 84 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.07
Nodes (27): token(), until(), wait(), getMenu, fakeReq(), revalidateSite, runAfterChange(), ANALYTICS_EVENTS (+19 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "payload.config.ts"
Cohesion: 0.08
Nodes (23): Item, MEALS, AnalyticsEvents, Authors, group, JournalCategories, Tags, closed (+15 more)

### Community 91 - "Hall"
Cohesion: 0.23
Nodes (4): clear(), Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "tehranDate"
Cohesion: 0.12
Nodes (24): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+16 more)

### Community 96 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 97 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 98 - "state.ts"
Cohesion: 0.19
Nodes (15): sectionOfPath(), counterModeNow(), G, guestModeNow(), keysIn(), modesNow(), config, EDGE_HEADERS (+7 more)

### Community 99 - "[locale]/layout.tsx"
Cohesion: 0.11
Nodes (26): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+18 more)

### Community 100 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 102 - "Users.ts"
Cohesion: 0.18
Nodes (12): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+4 more)

### Community 103 - "EngineRoom.tsx"
Cohesion: 0.12
Nodes (27): manifest(), lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT (+19 more)

### Community 104 - "site.ts"
Cohesion: 0.12
Nodes (26): asset(), Card, cardFor(), drawable(), GET(), Words(), GET(), revalidate (+18 more)

### Community 105 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 107 - "track"
Cohesion: 0.20
Nodes (12): metadata, NotFound(), flush(), flushTrack(), optedOut(), queue, sessionId(), track() (+4 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 110 - "FlavorMap.tsx"
Cohesion: 0.10
Nodes (24): ChoiceGroupVM, Ask(), FlavorMap(), FRESH, Marks(), Pen(), Props, still() (+16 more)

### Community 112 - "notes.ts"
Cohesion: 0.31
Nodes (9): TAG_FACE, ForMeItem, getTasksBoard(), idOf(), namesOf(), NoteKind, notesForMe(), NoteVM (+1 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 114 - "StaffNotes.ts"
Cohesion: 0.29
Nodes (8): isStaff(), publishedOrStaff(), ownMarks(), readMine(), StaffNoteMarks, StaffNotes, NOTE_DETAIL_MAX, NOTE_TEXT_MAX

### Community 116 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 117 - "@playwright/test"
Cohesion: 0.19
Nodes (5): pages, adminApi(), isOn(), settled(), @playwright/test

### Community 118 - "Tray.tsx"
Cohesion: 0.38
Nodes (6): Die(), DieCard(), face(), PIPS, closeIcon, useFold()

### Community 119 - "MenuHero.tsx"
Cohesion: 0.28
Nodes (5): LAYERS, MenuHero(), TABLE_CUP, ChalkNote(), react-dom

### Community 120 - "closed/page.tsx"
Cohesion: 0.33
Nodes (4): ClosedRoom(), dynamic, metadata, KEY_BY_NAME

### Community 121 - "shortCaption"
Cohesion: 0.50
Nodes (4): InstagramFeed, shortCaption(), INSTAGRAM_SAMPLE, post()

### Community 122 - "LiveRefresh.tsx"
Cohesion: 0.50
Nodes (4): firstAnswer, heard(), LIVE_EVENT, LiveRefresh()

### Community 123 - "skins.ts"
Cohesion: 0.15
Nodes (16): SkinPicker(), Menu, Ink, INKS, MenuCategoryVM, MenuSettingsVM, categorySkin(), INK_SKIN (+8 more)

### Community 124 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 126 - "engine/server.ts"
Cohesion: 0.20
Nodes (18): DEFAULT_MODES, device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER() (+10 more)

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "MyCard.tsx"
Cohesion: 0.10
Nodes (27): dynamic, MePage(), metadata, announceCard(), CardFace(), ERRORS, MyCard(), Profile() (+19 more)

### Community 133 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 139 - "boot.ts"
Cohesion: 0.25
Nodes (13): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), Modes, ensureEngine(), guestMode() (+5 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 996 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **17 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `apps_web_src_payload_types` to `RecordFlow.tsx`, `serverErrors.ts`, `counter/me/page.tsx`, `MyCard.tsx`, `Gramophone.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `MusicRoom.tsx`, `useToast`, `react`, `WritingDesk.tsx`, `src/constants.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `site.ts`, `useToast`, `ItemSheet.tsx`, `TodayBoard.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `Shell.tsx`, `[locale]/menu/page.tsx`, `trayStore.ts`, `home/data.ts`, `MenuDesk.tsx`, `requireStaff`, `VoiceRecorder.tsx`, `SeasonFeature.tsx`, `security.ts`, `SailNav.tsx`, `web/package.json`, `WaysTable.tsx`, `menu/route.ts`, `counter/actions.ts`, `surveys/queries.ts`, `session.ts`, `CardStamp.tsx`, `PhoneCorner.tsx`, `faNum`, `passes.ts`, `next.config.ts`, `config.ts`, `(payload)/layout.tsx`, `InstagramShelf.tsx`, `SectionGate.tsx`, `tehranDate`, `state.ts`, `[locale]/layout.tsx`, `EngineRoom.tsx`, `site.ts`, `track`, `FlavorMap.tsx`, `SignboardRoom.tsx`, `Tray.tsx`, `MenuHero.tsx`, `closed/page.tsx`, `LiveRefresh.tsx`, `engine/server.ts`?**
  _High betweenness centrality (0.222) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `RecordFlow.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10591133004926108 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `RecordFlow.tsx`, `Gramophone.tsx`, `counter/me/page.tsx`, `MyCard.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `HallView.tsx`, `MusicRoom.tsx`, `useToast`, `WritingDesk.tsx`, `src/constants.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `useToast`, `ItemSheet.tsx`, `TodayBoard.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `Shell.tsx`, `[locale]/menu/page.tsx`, `trayStore.ts`, `home/data.ts`, `Booth.tsx`, `MenuDesk.tsx`, `VoiceRecorder.tsx`, `SeasonFeature.tsx`, `SailNav.tsx`, `web/package.json`, `WaysTable.tsx`, `counter/actions.ts`, `session.ts`, `CardStamp.tsx`, `PhoneCorner.tsx`, `faNum`, `Insights.tsx`, `config.ts`, `(payload)/layout.tsx`, `tehranDate`, `[locale]/layout.tsx`, `EngineRoom.tsx`, `site.ts`, `track`, `FlavorMap.tsx`, `SignboardRoom.tsx`, `Tray.tsx`, `MenuHero.tsx`, `LiveRefresh.tsx`, `skins.ts`?**
  _High betweenness centrality (0.113) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `counter/me/page.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `Stats.tsx`, `boot.ts`, `apps_web_src_payload_types`, `WritingDesk.tsx`, `[locale]/page.tsx`, `useToast`, `engine/page.tsx`, `PhoneCorner.tsx`, `Shell.tsx`, `[locale]/menu/page.tsx`, `MenuDesk.tsx`, `requireStaff`, `security.ts`, `counter/actions.ts`, `surveys/queries.ts`, `session.ts`, `faNum`, `passes.ts`, `tehranDate`, `site.ts`, `notes.ts`, `SignboardRoom.tsx`, `skins.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._