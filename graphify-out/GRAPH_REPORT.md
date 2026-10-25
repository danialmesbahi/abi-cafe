# Graph Report - Abi Cafe  (2026-10-25)

## Corpus Check
- 495 files · ~290,293 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 84 file(s) not represented in the graph (top: .css 71, (none) 8, .example 2)

## Summary
- 3153 nodes · 8770 edges · 135 communities (117 shown, 18 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3c9a767e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- PhoneDesk.tsx
- Gramophone.tsx
- LogoutKey.tsx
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
- Notebook.tsx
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
- [locale]/menu/page.tsx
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
- revalidate.ts
- trayStore.ts
- payload
- season.ts
- Booth.tsx
- MenuDesk.tsx
- Booth
- demo-voices.ts
- jalali.ts
- requireStaff
- VoiceRecorder.tsx
- contracts/package.json
- compilerOptions
- KeyBoard.tsx
- security.ts
- counter-music.spec.ts
- SailNav.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- ref_path
- web/package.json
- WaysTable.tsx
- menu/route.ts
- session.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- surveys/queries.ts
- payload.ts
- ipad.cjs
- Dooz
- [locale]/games/page.tsx
- PhoneCorner.tsx
- Hall.ts
- faNum
- update.sh
- passes.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- dotenv
- import-music.ts
- next.config.ts
- voice.spec.ts
- SeasonLayer.tsx
- [locale]/layout.tsx
- contracts/src/index.ts
- (payload)/layout.tsx
- tehranDate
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
- keys.ts
- EngineRoom.tsx
- site.ts
- qr.ts
- track
- سرور آنلاین سایت (در حال ساخت)
- login/page.tsx
- persian.ts
- @payloadcms/db-postgres
- Never invent café facts (prices, address, hours)
- SignboardRoom.tsx
- Posts.ts
- install.sh
- dependencies
- @playwright/test
- counter/page.tsx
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
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Communities (135 total, 18 thin omitted)

### Community 0 - "PhoneDesk.tsx"
Cohesion: 0.29
Nodes (6): coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "LogoutKey.tsx"
Cohesion: 0.80
Nodes (4): ExitIcon(), Leave(), LogoutKey(), useDialog()

### Community 3 - "instagramFeed.ts"
Cohesion: 0.08
Nodes (39): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), cleanHandle() (+31 more)

### Community 4 - "Voices.ts"
Cohesion: 0.13
Nodes (14): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+6 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (35): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+27 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.07
Nodes (60): getPayloadClient, saveWindowAction(), CategoryDraft, CategoryDraftInput, deleteItemAction(), deleteShelfAction(), first(), Flags (+52 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (28): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), formatDate() (+20 more)

### Community 8 - "toFaDigits"
Cohesion: 0.17
Nodes (16): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+8 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.05
Nodes (70): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+62 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.07
Nodes (43): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+35 more)

### Community 12 - "MusicRoom.tsx"
Cohesion: 0.06
Nodes (59): formatDuration(), Cover(), Deck(), Dots(), Incoming, inView(), len(), measure() (+51 more)

### Community 13 - "apps_web_src_payload_types"
Cohesion: 0.14
Nodes (28): AboutPage(), CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+20 more)

### Community 14 - "useToast"
Cohesion: 0.11
Nodes (24): dynamic, HomeRoom(), metadata, daysBetween(), normalizeFa(), slugify(), getShelf(), idOf() (+16 more)

### Community 15 - "Notebook.tsx"
Cohesion: 0.13
Nodes (20): dynamic, metadata, SITE, SurveysRoom(), deleteSurveyAction(), saveSurveyAction(), setSurveyStatusAction(), SurveyWords (+12 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (36): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+28 more)

### Community 19 - "src/constants.ts"
Cohesion: 0.11
Nodes (26): Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer(), SavedSurvey (+18 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.15
Nodes (17): HomePage(), revalidate, SeasonPick, EMBLEM_ART, HarborHero(), HERO_ART, SpotlightWall(), Daypart (+9 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.11
Nodes (37): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+29 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.08
Nodes (37): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+29 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (34): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing() (+26 more)

### Community 26 - "[locale]/menu/page.tsx"
Cohesion: 0.12
Nodes (21): generateMetadata(), revalidate, generateMetadata(), generateMetadata(), MEAL_LABEL, revalidate, generateMetadata(), metadata (+13 more)

### Community 27 - "useToast"
Cohesion: 0.12
Nodes (19): LoginResult, PasswordResult, Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon(), NewLockIcon() (+11 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (29): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+21 more)

### Community 29 - "TodayBoard.tsx"
Cohesion: 0.14
Nodes (25): Sheet(), deleteCategoryAction(), CategoryEditor(), logRoom(), setAnnouncementAction(), setOptionOutAction(), setOutAction(), setSpecialAction() (+17 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 31 - "Hall.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.10
Nodes (34): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+26 more)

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
Cohesion: 0.08
Nodes (44): formatDayMonth(), Browse(), Finding, RowFace(), START, Cassette(), PhotoView(), seekVoice (+36 more)

### Community 37 - "Shell.tsx"
Cohesion: 0.15
Nodes (25): dynamic, MePage(), metadata, badgesAction(), BadgeContext, Badges, FrameGate(), useBadges() (+17 more)

### Community 38 - "[locale]/menu/page.tsx"
Cohesion: 0.16
Nodes (16): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+8 more)

### Community 39 - "engine.spec.ts"
Cohesion: 0.13
Nodes (8): OWNED, codes, phone(), tag, BASE, KEEPER, ROOMS, @axe-core/playwright

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "revalidate.ts"
Cohesion: 0.11
Nodes (20): href(), formatSlug(), slugField(), JOURNAL_LISTS, revalidateSite(), warmPage(), Authors, group (+12 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.16
Nodes (22): Die(), DieCard(), face(), PIPS, closeIcon, useFold(), Tray(), addToTray() (+14 more)

### Community 43 - "payload"
Cohesion: 0.11
Nodes (24): guardFields(), pausedKeys(), GamePasses, allow(), allowField(), holdsWorking(), nobody(), staffField() (+16 more)

### Community 44 - "season.ts"
Cohesion: 0.18
Nodes (22): JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), toJalali(), SeasonSheet, fa(), LENGTHS, SeasonDraft (+14 more)

### Community 45 - "Booth.tsx"
Cohesion: 0.11
Nodes (24): ago(), Bars(), Booth(), dropPhoto(), saveWords(), byDay(), day, Detail() (+16 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (63): faMoney(), Desk, DeskCategory, DeskItem, DeskShelf, Dropdown(), HOURS, Option (+55 more)

### Community 47 - "Booth"
Cohesion: 0.13
Nodes (18): decide(), pickShelf(), BoothVoice, NO_STATS, tehranDay, VoiceStats, VoiceStatus, Findable (+10 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.32
Nodes (6): Demo, DEMOS, dirname, hum(), ref(), run()

### Community 49 - "jalali.ts"
Cohesion: 0.18
Nodes (21): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+13 more)

### Community 50 - "requireStaff"
Cohesion: 0.11
Nodes (33): dynamic, GamesRoom(), metadata, dynamic, MenuRoom(), metadata, dynamic, metadata (+25 more)

### Community 51 - "VoiceRecorder.tsx"
Cohesion: 0.11
Nodes (29): metadata, RecordPage(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport (+21 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "KeyBoard.tsx"
Cohesion: 0.19
Nodes (19): dynamic, KeysPage(), metadata, Face(), KeyBoard(), label(), NewPersonSheet(), ordered() (+11 more)

### Community 55 - "security.ts"
Cohesion: 0.10
Nodes (50): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+42 more)

### Community 57 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (16): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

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
Cohesion: 0.15
Nodes (20): FirstAsk(), HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS (+12 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.15
Nodes (18): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+10 more)

### Community 64 - "session.ts"
Cohesion: 0.15
Nodes (29): forgetRate(), SECURE_COOKIES, ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction() (+21 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "surveys/queries.ts"
Cohesion: 0.18
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 68 - "payload.ts"
Cohesion: 0.15
Nodes (21): dynamic, JournalRoom(), metadata, MediaLike, ORIGIN, relativeUrl(), getWritingDesk(), idOf() (+13 more)

### Community 69 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 71 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 72 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 73 - "Hall.ts"
Cohesion: 0.29
Nodes (6): Guest, GuestT, HALL_CHANNEL, HallState, GAMES, @colyseus/schema

### Community 74 - "faNum"
Cohesion: 0.11
Nodes (33): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+25 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "passes.ts"
Cohesion: 0.16
Nodes (19): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+11 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.06
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 80 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 84 - "[locale]/layout.tsx"
Cohesion: 0.09
Nodes (28): generateMetadata(), SiteLayout(), viewport, defaultLocale, isLocale(), Locale, localeMeta, locales (+20 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (23): token(), until(), wait(), ask(), sign(), signGuestToken(), verifyGuestToken(), analyticsBatchSchema (+15 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "tehranDate"
Cohesion: 0.14
Nodes (18): dynamic, metadata, TodayRoom(), tehranDate(), tehranDayLine(), Board, BoardCategory, BoardItem (+10 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "payload.config.ts"
Cohesion: 0.08
Nodes (26): Item, MEALS, clean(), KEEP, onCollection(), onGlobal(), persianText(), AnalyticsEvents (+18 more)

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
Cohesion: 0.10
Nodes (34): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+26 more)

### Community 96 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 97 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 98 - "state.ts"
Cohesion: 0.19
Nodes (14): sectionOfPath(), guestMode(), counterModeNow(), guestModeNow(), keysIn(), modesNow(), config, EDGE_HEADERS (+6 more)

### Community 99 - "[locale]/layout.tsx"
Cohesion: 0.10
Nodes (19): CounterLayout(), metadata, viewport, dynamic, displayFa, displayLatin, fontVariables, serifFa (+11 more)

### Community 100 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 102 - "keys.ts"
Cohesion: 0.09
Nodes (35): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), Door, doorsFor(), fa(), rank(), Room, ROOMS, isStaff() (+27 more)

### Community 103 - "EngineRoom.tsx"
Cohesion: 0.11
Nodes (35): lockAction(), setModeAction(), SwitchResult, bootEngine(), forcedOff(), storedModes(), withCeiling(), clock (+27 more)

### Community 104 - "site.ts"
Cohesion: 0.13
Nodes (22): GET(), revalidate, GET(), revalidate, manifest(), robots(), MenuPage(), everything() (+14 more)

### Community 105 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 107 - "track"
Cohesion: 0.22
Nodes (13): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), getSource(), optedOut() (+5 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "login/page.tsx"
Cohesion: 0.50
Nodes (4): dynamic, LoginPage(), metadata, safeNext()

### Community 110 - "persian.ts"
Cohesion: 0.10
Nodes (16): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, FlavorMap(), FRESH, Marks() (+8 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 114 - "Posts.ts"
Cohesion: 0.12
Nodes (17): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+9 more)

### Community 116 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 117 - "@playwright/test"
Cohesion: 0.19
Nodes (5): pages, adminApi(), isOn(), settled(), @playwright/test

### Community 120 - "counter/page.tsx"
Cohesion: 0.11
Nodes (20): ClosedRoom(), dynamic, metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+12 more)

### Community 123 - "skins.ts"
Cohesion: 0.10
Nodes (28): SkinPicker(), ChoiceGroupVM, HourGlyph(), HourPicks(), DietTag, Emblem, Ingredient, Ink (+20 more)

### Community 124 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 126 - "engine/server.ts"
Cohesion: 0.17
Nodes (23): clientIp(), device(), engineConfigured(), engineOwner(), engineSession(), ensureEngine(), loadEngine(), lockEngine() (+15 more)

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "MyCard.tsx"
Cohesion: 0.09
Nodes (30): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+22 more)

### Community 133 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 996 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **18 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `faNum` to `serverErrors.ts`, `MyCard.tsx`, `Gramophone.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `MusicRoom.tsx`, `apps_web_src_payload_types`, `useToast`, `Notebook.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `[locale]/menu/page.tsx`, `useToast`, `ItemSheet.tsx`, `TodayBoard.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `Shell.tsx`, `[locale]/menu/page.tsx`, `revalidate.ts`, `trayStore.ts`, `MenuDesk.tsx`, `requireStaff`, `VoiceRecorder.tsx`, `KeyBoard.tsx`, `security.ts`, `SailNav.tsx`, `web/package.json`, `WaysTable.tsx`, `session.ts`, `surveys/queries.ts`, `payload.ts`, `[locale]/games/page.tsx`, `PhoneCorner.tsx`, `passes.ts`, `next.config.ts`, `[locale]/layout.tsx`, `contracts/src/index.ts`, `(payload)/layout.tsx`, `tehranDate`, `SectionGate.tsx`, `tehranDate`, `state.ts`, `[locale]/layout.tsx`, `EngineRoom.tsx`, `site.ts`, `track`, `login/page.tsx`, `persian.ts`, `SignboardRoom.tsx`, `counter/page.tsx`, `engine/server.ts`?**
  _High betweenness centrality (0.215) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08961038961038961 - nodes in this community are weakly interconnected._
- **Why does `react` connect `useToast` to `PhoneDesk.tsx`, `Gramophone.tsx`, `LogoutKey.tsx`, `MyCard.tsx`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `HallView.tsx`, `MusicRoom.tsx`, `useToast`, `Notebook.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `[locale]/menu/page.tsx`, `ItemSheet.tsx`, `TodayBoard.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `Shell.tsx`, `trayStore.ts`, `Booth.tsx`, `MenuDesk.tsx`, `VoiceRecorder.tsx`, `KeyBoard.tsx`, `SailNav.tsx`, `web/package.json`, `WaysTable.tsx`, `session.ts`, `payload.ts`, `PhoneCorner.tsx`, `faNum`, `Insights.tsx`, `SeasonLayer.tsx`, `[locale]/layout.tsx`, `(payload)/layout.tsx`, `tehranDate`, `[locale]/layout.tsx`, `EngineRoom.tsx`, `track`, `persian.ts`, `SignboardRoom.tsx`?**
  _High betweenness centrality (0.105) - this node is a cross-community bridge._
- **Should `instagramFeed.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07908163265306123 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `members/server.ts`, `journal/[slug]/page.tsx`, `Stats.tsx`, `apps_web_src_payload_types`, `useToast`, `Notebook.tsx`, `WritingDesk.tsx`, `[locale]/page.tsx`, `PricesRoom.tsx`, `[locale]/menu/page.tsx`, `TodayBoard.tsx`, `engine/page.tsx`, `PhoneCorner.tsx`, `Shell.tsx`, `Booth`, `requireStaff`, `KeyBoard.tsx`, `security.ts`, `session.ts`, `surveys/queries.ts`, `payload.ts`, `faNum`, `passes.ts`, `[locale]/layout.tsx`, `tehranDate`, `tehranDate`, `keys.ts`, `site.ts`, `SignboardRoom.tsx`, `skins.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._