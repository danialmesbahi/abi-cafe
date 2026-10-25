# Graph Report - Abi Cafe  (2026-10-25)

## Corpus Check
- 499 files · ~292,550 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 85 file(s) not represented in the graph (top: .css 72, (none) 8, .example 2)

## Summary
- 3178 nodes · 8819 edges · 154 communities (122 shown, 32 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `49df387b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- RecordFlow.tsx
- Gramophone.tsx
- counter/me/page.tsx
- instagramFeed.ts
- tags.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- toFaDigits
- Stats.tsx
- dependencies
- games.ts
- MusicRoom.tsx
- apps_web_src_payload_types
- views.tsx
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
- faNum
- engine/page.tsx
- Hall.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- اتاق‌ها (staff rooms, one per door)
- PhoneCorner.tsx
- Shell.tsx
- [locale]/menu/page.tsx
- Browse.tsx
- seed.ts
- revalidate.ts
- trayStore.ts
- payload
- jalali.ts
- Booth.tsx
- MenuDesk.tsx
- season.ts
- demo-voices.ts
- payload
- next
- VoiceRecorder.tsx
- contracts/package.json
- compilerOptions
- react
- security.ts
- import-music.ts
- instagram.ts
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
- Shelves.tsx
- track
- useInstall.ts
- [locale]/games/page.tsx
- devDependencies
- boot.ts
- TicketBooth.tsx
- update.sh
- passes.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- Dooz
- EngineRoom.tsx
- next.config.ts
- read.mjs
- SeasonFeature.tsx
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
- @payloadcms/db-postgres
- state.ts
- [locale]/layout.tsx
- Users.ts
- tokens/src/index.ts
- keys.ts
- SheetSwipe.tsx
- site.ts
- qr.ts
- track
- سرور آنلاین سایت (در حال ساخت)
- devDependencies
- persian.ts
- migrations/index.ts
- scripts
- SignboardRoom.tsx
- Posts.ts
- install.sh
- dependencies
- @playwright/test
- طرح پروفایل مهمان‌ها («کارت آبی»)
- MenuHero.tsx
- home/data.ts
- skins.ts
- engine/server.ts
- persianText.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- serverErrors.ts
- MyCard.tsx
- install-git-hooks.sh
- AGENTS.md
- Morning daily job (archive board, expire sold-out, roll up stats)
- cdn-mode.sh
- engine-setup.sh
- Three-stamp login sheet (phone, code, name/face)
- shot.mjs
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 163 edges
2. `next` - 128 edges
3. `toFaDigits()` - 108 edges
4. `react` - 99 edges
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

## Communities (154 total, 32 thin omitted)

### Community 0 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (29): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+21 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "counter/me/page.tsx"
Cohesion: 0.22
Nodes (14): dynamic, MePage(), metadata, setNameAction(), ExitIcon(), Leave(), LogoutKey(), NameEditor() (+6 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 4 - "tags.ts"
Cohesion: 0.13
Nodes (27): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readTags() (+19 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (42): DELETE(), dynamic, codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deleteMember(), deviceOf() (+34 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.11
Nodes (50): getPayloadClient, doorsFor(), saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+42 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (33): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+25 more)

### Community 8 - "toFaDigits"
Cohesion: 0.20
Nodes (15): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+7 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.06
Nodes (67): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+59 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.07
Nodes (46): GuestT, HALL_CHANNEL, HallNotice, HallState, Invite, centre(), DoozState, DoozTable() (+38 more)

### Community 12 - "MusicRoom.tsx"
Cohesion: 0.09
Nodes (41): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction(), TONES (+33 more)

### Community 13 - "apps_web_src_payload_types"
Cohesion: 0.17
Nodes (22): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, JournalPage() (+14 more)

### Community 14 - "views.tsx"
Cohesion: 0.11
Nodes (23): Desk, DeskCategory, Dropdown(), HOURS, Option, QUARTERS, TimePick(), usePhone() (+15 more)

### Community 15 - "Notebook.tsx"
Cohesion: 0.18
Nodes (15): deleteSurveyAction(), saveSurveyAction(), SurveyWords, toBlocks(), TYPES, DraftQuestion, QType, blankQ() (+7 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.08
Nodes (49): relativeUrl(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+41 more)

### Community 19 - "src/constants.ts"
Cohesion: 0.08
Nodes (36): getSource(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer() (+28 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.17
Nodes (11): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod), کار تیمی (Team workflow guide) (+3 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (20): HomePage(), revalidate, ON_GRAMOPHONE, getRecords(), HarborHero(), HERO_ART, HomeFlow(), Slotted (+12 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.16
Nodes (28): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+20 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.07
Nodes (49): normalizeFa(), searchKey(), toLatinDigits(), slugify(), FA, faWord(), haystack, latinWord() (+41 more)

### Community 26 - "[locale]/menu/page.tsx"
Cohesion: 0.12
Nodes (22): generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL, MenuPage(), revalidate, generateMetadata() (+14 more)

### Community 27 - "useToast"
Cohesion: 0.13
Nodes (20): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, Eye(), JsFlag() (+12 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (29): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+21 more)

### Community 29 - "faNum"
Cohesion: 0.10
Nodes (29): tehranDate(), faNum(), Sheet(), CategoryEditor(), SignView(), setAnnouncementAction(), setOptionOutAction(), setOutAction() (+21 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 31 - "Hall.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.13
Nodes (31): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+23 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (10): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off) (+2 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.15
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 36 - "PhoneCorner.tsx"
Cohesion: 0.10
Nodes (39): formatDayMonth(), BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE (+31 more)

### Community 37 - "Shell.tsx"
Cohesion: 0.09
Nodes (35): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+27 more)

### Community 38 - "[locale]/menu/page.tsx"
Cohesion: 0.16
Nodes (16): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+8 more)

### Community 39 - "Browse.tsx"
Cohesion: 0.15
Nodes (21): Browse(), Finding, RowFace(), START, photoOf(), playCounts(), PublicVoice, anyHeard() (+13 more)

### Community 40 - "seed.ts"
Cohesion: 0.12
Nodes (22): OFF_MENU, ctx(), main(), brand(), ctx(), dirname, Doc, ensureBucket() (+14 more)

### Community 41 - "revalidate.ts"
Cohesion: 0.09
Nodes (23): href(), formatSlug(), slugField(), JOURNAL_LISTS, revalidateSite(), warmPage(), Authors, group (+15 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.16
Nodes (22): Die(), DieCard(), face(), PIPS, closeIcon, useFold(), Tray(), addToTray() (+14 more)

### Community 43 - "payload"
Cohesion: 0.14
Nodes (11): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+3 more)

### Community 44 - "jalali.ts"
Cohesion: 0.18
Nodes (22): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+14 more)

### Community 45 - "Booth.tsx"
Cohesion: 0.08
Nodes (37): formatDuration(), ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords() (+29 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (39): faMoney(), blank(), Filters, GAPS, Has(), HasIcon, hourFa(), ING (+31 more)

### Community 47 - "season.ts"
Cohesion: 0.20
Nodes (19): JALALI_MONTHS, jalaliDayMonth(), toJalali(), fa(), LENGTHS, SeasonDraft, SeasonPicker(), SeasonsView() (+11 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.13
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), brand, fs (+4 more)

### Community 49 - "payload"
Cohesion: 0.15
Nodes (18): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+10 more)

### Community 50 - "next"
Cohesion: 0.09
Nodes (46): dynamic, GamesRoom(), metadata, dynamic, JournalRoom(), metadata, dynamic, metadata (+38 more)

### Community 51 - "VoiceRecorder.tsx"
Cohesion: 0.22
Nodes (16): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+8 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "react"
Cohesion: 0.15
Nodes (12): CounterLayout(), metadata, viewport, swUrl(), AppFeel(), isWords(), KeyMagnet(), busy() (+4 more)

### Community 55 - "security.ts"
Cohesion: 0.10
Nodes (46): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+38 more)

### Community 56 - "import-music.ts"
Cohesion: 0.20
Nodes (9): ctx(), dirname, run(), sleeveImage(), MUSIC, call(), created, photoFile (+1 more)

### Community 57 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "ref_path"
Cohesion: 0.09
Nodes (16): vite-tsconfig-paths, args, { chromium }, dir, path, repo, startLandscape, startModel (+8 more)

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.15
Nodes (20): FirstAsk(), HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS (+12 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.15
Nodes (18): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+10 more)

### Community 64 - "session.ts"
Cohesion: 0.15
Nodes (29): KeysPage(), forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction() (+21 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.15
Nodes (9): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+1 more)

### Community 67 - "surveys/queries.ts"
Cohesion: 0.10
Nodes (21): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), ARABIC_TO_PERSIAN (+13 more)

### Community 68 - "Shelves.tsx"
Cohesion: 0.27
Nodes (8): DeskItem, DeskShelf, fresh(), newOption(), ShelvesView(), pick(), remove(), save()

### Community 69 - "track"
Cohesion: 0.26
Nodes (10): flush(), flushTrack(), optedOut(), queue, sessionId(), track(), KEPT, WebVitals() (+2 more)

### Community 70 - "useInstall.ts"
Cohesion: 0.22
Nodes (8): HomeInstall(), LABEL, InstallPrompt, InstallState, subs, subscribe(), tell(), useInstall()

### Community 71 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 72 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 73 - "boot.ts"
Cohesion: 0.40
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 74 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "passes.ts"
Cohesion: 0.15
Nodes (20): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+12 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "EngineRoom.tsx"
Cohesion: 0.13
Nodes (25): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+17 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "read.mjs"
Cohesion: 0.19
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 83 - "SeasonFeature.tsx"
Cohesion: 0.27
Nodes (11): Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, two(), useDepth() (+3 more)

### Community 84 - "config.ts"
Cohesion: 0.23
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (21): token(), until(), wait(), sign(), signGuestToken(), verifyGuestToken(), analyticsBatchSchema, analyticsEventSchema (+13 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "InstagramShelf.tsx"
Cohesion: 0.27
Nodes (8): Album(), Glyph(), KIND, Out(), Play(), Post(), InstagramProfile, InstagramPost

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "payload.config.ts"
Cohesion: 0.08
Nodes (22): Item, MEALS, AnalyticsEvents, closed, EngineLog, EngineRoom, isStaff(), MEDIA_KEYS (+14 more)

### Community 91 - "Hall"
Cohesion: 0.23
Nodes (4): clear(), Guest, Hall, GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.16
Nodes (13): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+5 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "tehranDate"
Cohesion: 0.10
Nodes (33): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+25 more)

### Community 96 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 98 - "state.ts"
Cohesion: 0.13
Nodes (20): CounterMode, sectionOfPath(), counterModeNow(), G, guestModeNow(), keysIn(), modesNow(), snapshot (+12 more)

### Community 99 - "[locale]/layout.tsx"
Cohesion: 0.10
Nodes (22): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin, generateMetadata(), SiteLayout() (+14 more)

### Community 100 - "Users.ts"
Cohesion: 0.15
Nodes (14): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+6 more)

### Community 101 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 102 - "keys.ts"
Cohesion: 0.10
Nodes (33): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, Face(), KeyBoard(), label(), NewPersonSheet() (+25 more)

### Community 103 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 104 - "site.ts"
Cohesion: 0.09
Nodes (28): GET(), revalidate, GET(), revalidate, manifest(), robots(), AboutPage(), revalidate (+20 more)

### Community 105 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 107 - "track"
Cohesion: 0.21
Nodes (10): useSitePath(), AnalyticsTracker(), setSource(), HeaderShell(), Move, MOVES, SailNav(), SiteHeader() (+2 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 110 - "persian.ts"
Cohesion: 0.14
Nodes (13): FlavorMap(), FRESH, Marks(), Pen(), Props, still(), STRONG, SWEET (+5 more)

### Community 112 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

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
Cohesion: 0.08
Nodes (14): pages, stamp, OWNED, codes, phone(), tag, adminApi(), BASE (+6 more)

### Community 120 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 121 - "MenuHero.tsx"
Cohesion: 0.19
Nodes (7): HourGlyph(), HourPicks(), Daypart, LAYERS, TABLE_CUP, ChalkNote(), react-dom

### Community 122 - "home/data.ts"
Cohesion: 0.10
Nodes (24): dynamic, HomeRoom(), metadata, daysBetween(), getShelf(), idOf(), Pick, SeasonSheet (+16 more)

### Community 123 - "skins.ts"
Cohesion: 0.09
Nodes (28): SkinPicker(), ChoiceGroupVM, Bean(), Cube(), CupDiagram(), ING, TasteMeter(), DietTag (+20 more)

### Community 126 - "engine/server.ts"
Cohesion: 0.19
Nodes (19): currentSessionId(), DEFAULT_MODES, device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log() (+11 more)

### Community 127 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "MyCard.tsx"
Cohesion: 0.09
Nodes (30): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+22 more)

### Community 133 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 138 - "Three-stamp login sheet (phone, code, name/face)"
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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1008 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **32 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `RecordFlow.tsx`, `serverErrors.ts`, `counter/me/page.tsx`, `MyCard.tsx`, `Gramophone.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `MusicRoom.tsx`, `apps_web_src_payload_types`, `views.tsx`, `Notebook.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `[locale]/menu/page.tsx`, `useToast`, `ItemSheet.tsx`, `faNum`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `Shell.tsx`, `[locale]/menu/page.tsx`, `revalidate.ts`, `trayStore.ts`, `MenuDesk.tsx`, `VoiceRecorder.tsx`, `react`, `security.ts`, `web/package.json`, `WaysTable.tsx`, `session.ts`, `surveys/queries.ts`, `track`, `[locale]/games/page.tsx`, `TicketBooth.tsx`, `passes.ts`, `EngineRoom.tsx`, `next.config.ts`, `SeasonFeature.tsx`, `config.ts`, `(payload)/layout.tsx`, `InstagramShelf.tsx`, `SectionGate.tsx`, `tehranDate`, `state.ts`, `[locale]/layout.tsx`, `keys.ts`, `site.ts`, `track`, `persian.ts`, `SignboardRoom.tsx`, `MenuHero.tsx`, `home/data.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.212) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `RecordFlow.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08771929824561403 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `RecordFlow.tsx`, `Gramophone.tsx`, `counter/me/page.tsx`, `MyCard.tsx`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `games.ts`, `MusicRoom.tsx`, `views.tsx`, `Notebook.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `[locale]/menu/page.tsx`, `useToast`, `ItemSheet.tsx`, `faNum`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `Shell.tsx`, `Browse.tsx`, `trayStore.ts`, `Booth.tsx`, `MenuDesk.tsx`, `next`, `VoiceRecorder.tsx`, `web/package.json`, `WaysTable.tsx`, `session.ts`, `Shelves.tsx`, `useInstall.ts`, `TicketBooth.tsx`, `Insights.tsx`, `EngineRoom.tsx`, `SeasonFeature.tsx`, `(payload)/layout.tsx`, `tehranDate`, `[locale]/layout.tsx`, `keys.ts`, `SheetSwipe.tsx`, `site.ts`, `track`, `persian.ts`, `SignboardRoom.tsx`, `MenuHero.tsx`, `home/data.ts`?**
  _High betweenness centrality (0.128) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08636363636363636 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `counter/me/page.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `Stats.tsx`, `MusicRoom.tsx`, `apps_web_src_payload_types`, `Notebook.tsx`, `WritingDesk.tsx`, `[locale]/page.tsx`, `PricesRoom.tsx`, `[locale]/menu/page.tsx`, `useToast`, `faNum`, `engine/page.tsx`, `Shell.tsx`, `Browse.tsx`, `next`, `security.ts`, `session.ts`, `surveys/queries.ts`, `boot.ts`, `TicketBooth.tsx`, `passes.ts`, `tehranDate`, `keys.ts`, `site.ts`, `SignboardRoom.tsx`, `home/data.ts`, `skins.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._