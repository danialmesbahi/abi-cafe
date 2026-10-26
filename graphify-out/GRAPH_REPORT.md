# Graph Report - Abi Cafe  (2026-10-26)

## Corpus Check
- 499 files · ~294,090 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 86 file(s) not represented in the graph (top: .css 73, (none) 8, .example 2)

## Summary
- 3184 nodes · 8826 edges · 160 communities (129 shown, 31 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `dd59ac4d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- RecordFlow.tsx
- Gramophone.tsx
- tags.ts
- instagramFeed.ts
- surveys-and-seo.test.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- toFaDigits
- Stats.tsx
- dependencies
- games.ts
- MusicRoom.tsx
- views.tsx
- KeyBoard.tsx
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
- site.ts
- useToast
- ItemSheet.tsx
- faNum
- engine/page.tsx
- Hall.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- اتاق‌ها (staff rooms, one per door)
- Tapes.tsx
- Shell.tsx
- [locale]/menu/page.tsx
- tehranDate
- seed.ts
- payload.config.ts
- trayStore.ts
- Browse.tsx
- Rail.tsx
- Booth.tsx
- MenuDesk.tsx
- VoiceRecorder.tsx
- app-icon.cjs
- access.ts
- next
- SeasonFeature.tsx
- contracts/package.json
- compilerOptions
- [locale]/layout.tsx
- security.ts
- demo-voices.ts
- MenuItems.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- ipad.cjs
- web/package.json
- WaysTable.tsx
- menu/route.ts
- counter/actions.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- home/data.ts
- devDependencies
- src/constants.ts
- useInstall.ts
- [locale]/games/page.tsx
- session.ts
- engine/sections.ts
- TicketBooth.tsx
- update.sh
- passes.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- keys.ts
- EngineRoom.tsx
- next.config.ts
- persian.ts
- Voices.ts
- config.ts
- contracts/src/index.ts
- (payload)/layout.tsx
- views.tsx
- setup-password.sh
- tokens/package.json
- holds
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- tehranDate
- pwa.ts
- @payloadcms/db-postgres
- state.ts
- games.ts
- tokens/src/index.ts
- gameToken.ts
- shot.mjs
- engine.test.ts
- site.ts
- qr.ts
- track
- سرور آنلاین سایت (در حال ساخت)
- DoozTable.tsx
- persian.ts
- migrations/index.ts
- MenuItems.ts
- SignboardRoom.tsx
- Posts.ts
- install.sh
- dependencies
- @playwright/test
- DieCard.tsx
- SurveyResults.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- MenuHero.tsx
- counter/me/page.tsx
- skins.ts
- phone.cjs
- token/route.ts
- engine/server.ts
- persianText.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- SheetSwipe.tsx
- MyCard.tsx
- install-git-hooks.sh
- AGENTS.md
- Morning daily job (archive board, expire sold-out, roll up stats)
- cdn-mode.sh
- engine-setup.sh
- Three-stamp login sheet (phone, code, name/face)
- games.spec.ts
- react
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 163 edges
2. `next` - 128 edges
3. `toFaDigits()` - 108 edges
4. `react` - 100 edges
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
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Room actions re-check keys server-side and write via Local API with overrideAccess:false`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → docs/architecture.md

## Import Cycles
- None detected.

## Communities (160 total, 31 thin omitted)

### Community 0 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (28): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+20 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "tags.ts"
Cohesion: 0.13
Nodes (28): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile() (+20 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.08
Nodes (39): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), cleanHandle() (+31 more)

### Community 4 - "surveys-and-seo.test.ts"
Cohesion: 0.15
Nodes (10): cafeJsonLd(), Embed(), parseEmbed(), Provider, converters(), LexNode, DAY_FA, OpeningHours() (+2 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (33): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac() (+25 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.12
Nodes (51): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, CategoryDraft (+43 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (28): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+20 more)

### Community 8 - "toFaDigits"
Cohesion: 0.20
Nodes (15): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+7 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.08
Nodes (47): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+39 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.13
Nodes (22): Invite, GuestPass, GameGlyph(), clock, CLOSED, Countdown(), dayKey, HallView() (+14 more)

### Community 12 - "MusicRoom.tsx"
Cohesion: 0.09
Nodes (40): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction() (+32 more)

### Community 13 - "views.tsx"
Cohesion: 0.09
Nodes (43): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+35 more)

### Community 14 - "KeyBoard.tsx"
Cohesion: 0.20
Nodes (22): createPersonAction(), keeper(), resetPasswordAction(), say(), setActiveAction(), setKeysAction(), tempPassword(), updateTagAction() (+14 more)

### Community 15 - "Notebook.tsx"
Cohesion: 0.15
Nodes (21): deleteSurveyAction(), saveSurveyAction(), setSurveyStatusAction(), SurveyWords, toBlocks(), TYPES, DraftQuestion, getNotebook() (+13 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.07
Nodes (49): relativeUrl(), Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText() (+41 more)

### Community 19 - "src/constants.ts"
Cohesion: 0.11
Nodes (30): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), toFaDigits() (+22 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.17
Nodes (11): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod), کار تیمی (Team workflow guide) (+3 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (18): HomePage(), revalidate, ON_GRAMOPHONE, getRecords(), HarborHero(), HERO_ART, SpotlightWall(), Daypart (+10 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.14
Nodes (29): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+21 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.08
Nodes (37): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+29 more)

### Community 24 - "games/package.json"
Cohesion: 0.07
Nodes (27): description, devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest, @colyseus/sdk (+19 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (34): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing() (+26 more)

### Community 26 - "site.ts"
Cohesion: 0.11
Nodes (39): robots(), AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN() (+31 more)

### Community 27 - "useToast"
Cohesion: 0.16
Nodes (18): MePage(), LoginResult, setNameAction(), Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon() (+10 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.10
Nodes (29): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+21 more)

### Community 29 - "faNum"
Cohesion: 0.09
Nodes (35): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), faNum(), Sheet() (+27 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.21
Nodes (9): fa(), Grade, WatchDeck(), when, Drizzle, getWatch(), num(), Row (+1 more)

### Community 31 - "Hall.ts"
Cohesion: 0.12
Nodes (16): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+8 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.13
Nodes (30): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+22 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (10): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off) (+2 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.15
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 36 - "Tapes.tsx"
Cohesion: 0.10
Nodes (41): formatDayMonth(), formatDuration(), Browse(), RowFace(), BODY, cord(), CORD_DOWN, CORD_FROM (+33 more)

### Community 37 - "Shell.tsx"
Cohesion: 0.13
Nodes (19): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+11 more)

### Community 38 - "[locale]/menu/page.tsx"
Cohesion: 0.12
Nodes (20): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+12 more)

### Community 39 - "tehranDate"
Cohesion: 0.14
Nodes (18): dynamic, metadata, TodayRoom(), tehranDate(), tehranDayLine(), Board, BoardCategory, BoardItem (+10 more)

### Community 40 - "seed.ts"
Cohesion: 0.12
Nodes (22): OFF_MENU, ctx(), main(), brand(), ctx(), dirname, Doc, ensureBucket() (+14 more)

### Community 41 - "payload.config.ts"
Cohesion: 0.07
Nodes (24): Item, MEALS, onRequestError(), AnalyticsEvents, Authors, group, JournalCategories, Tags (+16 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "Browse.tsx"
Cohesion: 0.11
Nodes (26): Finding, START, MOOD_ORDER, MOOD_TAPE, PUBLIC_STATUSES, VOICE_STATUS, VoiceStatus, photoOf() (+18 more)

### Community 44 - "Rail.tsx"
Cohesion: 0.26
Nodes (12): useBadges(), Now, onHover, SLIM_COOKIE, Avatar(), Brand(), here(), Me (+4 more)

### Community 45 - "Booth.tsx"
Cohesion: 0.08
Nodes (37): ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay() (+29 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (52): faMoney(), DeskItem, DeskShelf, Dropdown(), HOURS, Option, QUARTERS, usePhone() (+44 more)

### Community 47 - "VoiceRecorder.tsx"
Cohesion: 0.15
Nodes (24): flush(), flushTrack(), getSource(), optedOut(), queue, sessionId(), track(), analyse() (+16 more)

### Community 48 - "app-icon.cjs"
Cohesion: 0.20
Nodes (7): sharp, brand, fs, out, path, sharp, waves

### Community 49 - "access.ts"
Cohesion: 0.13
Nodes (20): allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField(), userOf(), AuditOptions (+12 more)

### Community 50 - "next"
Cohesion: 0.08
Nodes (48): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+40 more)

### Community 51 - "SeasonFeature.tsx"
Cohesion: 0.25
Nodes (13): Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two() (+5 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "[locale]/layout.tsx"
Cohesion: 0.09
Nodes (23): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin, generateMetadata(), SiteLayout() (+15 more)

### Community 55 - "security.ts"
Cohesion: 0.14
Nodes (37): POST(), dynamic, POST(), DELETE(), dynamic, GET(), POST(), dynamic (+29 more)

### Community 56 - "demo-voices.ts"
Cohesion: 0.18
Nodes (11): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+3 more)

### Community 57 - "MenuItems.ts"
Cohesion: 0.16
Nodes (11): formatSlug(), slugField(), MenuCategories, EMBLEMS, HOUR_RE, FOLLOW_INK, common, options (+3 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.12
Nodes (23): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+15 more)

### Community 64 - "counter/actions.ts"
Cohesion: 0.16
Nodes (19): forgetRate(), ActionResult, audit(), changePasswordAction(), loginAction(), normUsername(), PasswordResult, PHOTO_TYPES (+11 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.15
Nodes (9): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+1 more)

### Community 67 - "home/data.ts"
Cohesion: 0.13
Nodes (20): daysBetween(), getShelf(), idOf(), Pick, SeasonSheet, Shelf, thumb(), Window (+12 more)

### Community 68 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 69 - "src/constants.ts"
Cohesion: 0.18
Nodes (14): aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow, responsesToCsv(), AnalyticsEventInput, AnalyticsEventName (+6 more)

### Community 70 - "useInstall.ts"
Cohesion: 0.19
Nodes (10): clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs, subscribe() (+2 more)

### Community 71 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 72 - "session.ts"
Cohesion: 0.31
Nodes (8): dynamic, LoginPage(), metadata, safeNext(), logoutAction(), nowInTehran(), cookieName(), getStaff

### Community 73 - "engine/sections.ts"
Cohesion: 0.19
Nodes (18): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), CounterMode, DEFAULT_MODES, GUEST_MODES (+10 more)

### Community 74 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (33): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+25 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "passes.ts"
Cohesion: 0.14
Nodes (21): dynamic, MISSES, dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf() (+13 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "keys.ts"
Cohesion: 0.14
Nodes (19): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, guardFields(), Door, rank(), Room (+11 more)

### Community 80 - "EngineRoom.tsx"
Cohesion: 0.19
Nodes (15): setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf(), Lever() (+7 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), weekday, slugify()

### Community 83 - "Voices.ts"
Cohesion: 0.18
Nodes (11): auditHooks(), audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, fakeReq() (+3 more)

### Community 84 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.12
Nodes (17): deviceOf(), dynamic, POST(), ANALYTICS_EVENTS, VOICE_MOODS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema (+9 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "views.tsx"
Cohesion: 0.16
Nodes (18): JALALI_MONTHS, Desk, DeskCategory, TimePick(), BadgesView(), clamp(), Drag, FlavorView() (+10 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "holds"
Cohesion: 0.14
Nodes (18): isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+10 more)

### Community 91 - "Hall"
Cohesion: 0.27
Nodes (3): clear(), Guest, Hall

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "tehranDate"
Cohesion: 0.09
Nodes (32): Body(), ForYou(), mark(), mark(), markNoteAction(), NoteInput, seenNotesAction(), Kind (+24 more)

### Community 96 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 98 - "state.ts"
Cohesion: 0.21
Nodes (14): sectionOfPath(), ensureEngine(), guestMode(), guestModeNow(), snapshot, config, EDGE_HEADERS, isEngineOwner() (+6 more)

### Community 99 - "games.ts"
Cohesion: 0.18
Nodes (14): claim(), Door(), go(), ERRORS, Naming(), AVATARS, AvatarSlug, avatarSrc() (+6 more)

### Community 100 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 101 - "gameToken.ts"
Cohesion: 0.21
Nodes (9): token(), until(), wait(), GuestClaims, sign(), signGuestToken(), verifyGuestToken(), guestNameSchema (+1 more)

### Community 103 - "engine.test.ts"
Cohesion: 0.22
Nodes (6): base32(), totpAt(), RFC-6238, RFC-6238, bytes, require

### Community 104 - "site.ts"
Cohesion: 0.11
Nodes (27): asset(), Card, cardFor(), drawable(), GET(), Words(), GET(), revalidate (+19 more)

### Community 105 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 107 - "track"
Cohesion: 0.28
Nodes (7): HeaderShell(), Move, MOVES, SailNav(), SiteHeader(), Logo(), Whale()

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 110 - "persian.ts"
Cohesion: 0.18
Nodes (12): FlavorMap(), FRESH, Marks(), Pen(), Props, Step, still(), STRONG (+4 more)

### Community 112 - "MenuItems.ts"
Cohesion: 0.22
Nodes (7): DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), DIET_TAGS, ITEM_STATUS

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.34
Nodes (9): Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA, Shift (+1 more)

### Community 114 - "Posts.ts"
Cohesion: 0.18
Nodes (11): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+3 more)

### Community 116 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 117 - "@playwright/test"
Cohesion: 0.09
Nodes (11): pages, stamp, OWNED, adminApi(), BASE, isOn(), KEEPER, settled() (+3 more)

### Community 118 - "DieCard.tsx"
Cohesion: 0.29
Nodes (7): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS

### Community 119 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 120 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 121 - "MenuHero.tsx"
Cohesion: 0.21
Nodes (7): HourGlyph(), HourPicks(), Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote()

### Community 122 - "counter/me/page.tsx"
Cohesion: 0.36
Nodes (7): dynamic, metadata, ExitIcon(), Leave(), LogoutKey(), RING_ORDER, useDialog()

### Community 123 - "skins.ts"
Cohesion: 0.09
Nodes (27): SkinPicker(), ChoiceGroupVM, Bean(), Cube(), CupDiagram(), ING, TasteMeter(), DietTag (+19 more)

### Community 124 - "phone.cjs"
Cohesion: 0.12
Nodes (11): call(), created, photoFile, speak(), vite-tsconfig-paths, { chromium }, dir, path (+3 more)

### Community 125 - "token/route.ts"
Cohesion: 0.33
Nodes (6): dynamic, GET(), PURPOSES, b64(), issueFormToken(), sign()

### Community 126 - "engine/server.ts"
Cohesion: 0.15
Nodes (28): dynamic, EnginePage(), metadata, currentSessionId(), lockAction(), SwitchResult, unlockAction(), EngineDoor() (+20 more)

### Community 127 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 130 - "MyCard.tsx"
Cohesion: 0.07
Nodes (38): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+30 more)

### Community 133 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 138 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 161 - "games.spec.ts"
Cohesion: 0.29
Nodes (4): send(), codes, phone(), tag

### Community 163 - "react"
Cohesion: 0.14
Nodes (18): CounterLayout(), metadata, viewport, swUrl(), badgesAction(), BadgeContext, Badges, FrameGate() (+10 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1011 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **31 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `RecordFlow.tsx`, `Gramophone.tsx`, `MyCard.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `MusicRoom.tsx`, `KeyBoard.tsx`, `Notebook.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `site.ts`, `useToast`, `ItemSheet.tsx`, `MenuExperience.tsx`, `react`, `Tapes.tsx`, `Shell.tsx`, `[locale]/menu/page.tsx`, `tehranDate`, `payload.config.ts`, `Rail.tsx`, `MenuDesk.tsx`, `VoiceRecorder.tsx`, `SeasonFeature.tsx`, `[locale]/layout.tsx`, `security.ts`, `web/package.json`, `WaysTable.tsx`, `menu/route.ts`, `counter/actions.ts`, `home/data.ts`, `[locale]/games/page.tsx`, `session.ts`, `engine/sections.ts`, `TicketBooth.tsx`, `passes.ts`, `keys.ts`, `EngineRoom.tsx`, `next.config.ts`, `config.ts`, `(payload)/layout.tsx`, `views.tsx`, `SectionGate.tsx`, `tehranDate`, `state.ts`, `site.ts`, `track`, `persian.ts`, `SignboardRoom.tsx`, `DieCard.tsx`, `MenuHero.tsx`, `counter/me/page.tsx`, `engine/server.ts`?**
  _High betweenness centrality (0.215) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `RecordFlow.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09103840682788052 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `RecordFlow.tsx`, `Gramophone.tsx`, `MyCard.tsx`, `SheetSwipe.tsx`, `surveys-and-seo.test.ts`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `Brand.tsx`, `games.ts`, `MusicRoom.tsx`, `views.tsx`, `KeyBoard.tsx`, `Notebook.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `useToast`, `ItemSheet.tsx`, `faNum`, `MenuExperience.tsx`, `Tapes.tsx`, `[locale]/menu/page.tsx`, `trayStore.ts`, `Browse.tsx`, `Rail.tsx`, `Booth.tsx`, `MenuDesk.tsx`, `VoiceRecorder.tsx`, `next`, `SeasonFeature.tsx`, `[locale]/layout.tsx`, `web/package.json`, `WaysTable.tsx`, `counter/actions.ts`, `home/data.ts`, `useInstall.ts`, `TicketBooth.tsx`, `Insights.tsx`, `EngineRoom.tsx`, `config.ts`, `(payload)/layout.tsx`, `views.tsx`, `tehranDate`, `games.ts`, `site.ts`, `track`, `DoozTable.tsx`, `persian.ts`, `SignboardRoom.tsx`, `DieCard.tsx`, `SurveyResults.tsx`, `MenuHero.tsx`, `counter/me/page.tsx`, `engine/server.ts`?**
  _High betweenness centrality (0.122) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08395989974937343 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `members/server.ts`, `journal/[slug]/page.tsx`, `Stats.tsx`, `MusicRoom.tsx`, `KeyBoard.tsx`, `Notebook.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `[locale]/page.tsx`, `PricesRoom.tsx`, `site.ts`, `useToast`, `faNum`, `engine/page.tsx`, `react`, `Shell.tsx`, `[locale]/menu/page.tsx`, `tehranDate`, `Browse.tsx`, `next`, `security.ts`, `counter/actions.ts`, `home/data.ts`, `session.ts`, `TicketBooth.tsx`, `passes.ts`, `keys.ts`, `contracts/src/index.ts`, `tehranDate`, `site.ts`, `SignboardRoom.tsx`, `skins.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.076) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._