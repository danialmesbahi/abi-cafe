# Graph Report - Abi Cafe  (2026-10-26)

## Corpus Check
- 499 files · ~293,444 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 85 file(s) not represented in the graph (top: .css 72, (none) 8, .example 2)

## Summary
- 3180 nodes · 8822 edges · 158 communities (123 shown, 35 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `eebfccfe`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- RecordFlow.tsx
- Gramophone.tsx
- tags.ts
- instagramFeed.ts
- seo.ts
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
- jsonld.tsx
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
- server-only
- seed.ts
- payload.config.ts
- trayStore.ts
- Browse.tsx
- Shell.tsx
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
- surveys/queries.ts
- devDependencies
- track
- useInstall.ts
- GamesApp.tsx
- session.ts
- boot.ts
- TicketBooth.tsx
- update.sh
- passes.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- Dooz
- EngineRoom.tsx
- next.config.ts
- persian.ts
- Voices.ts
- config.ts
- contracts/src/index.ts
- (payload)/layout.tsx
- import-music.ts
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
- fonts.ts
- tokens/src/index.ts
- demo-meals.ts
- shot.mjs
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
- skins.ts
- phone.cjs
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
- dotenv
- Three-stamp login sheet (phone, code, name/face)
- ErrorWatch.tsx
- engine.spec.ts
- Never invent café facts (prices, address, hours)
- react
- counter-music.spec.ts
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
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md

## Import Cycles
- None detected.

## Communities (158 total, 35 thin omitted)

### Community 0 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (27): metadata, RecordPage(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+19 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (47): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+39 more)

### Community 2 - "tags.ts"
Cohesion: 0.13
Nodes (28): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile() (+20 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.07
Nodes (47): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), Album() (+39 more)

### Community 4 - "seo.ts"
Cohesion: 0.12
Nodes (20): AboutPage(), generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata() (+12 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (38): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+30 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (56): generateStaticParams(), getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story (+48 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.12
Nodes (25): ArticlePage(), authorLd(), revalidate, asMedia(), mediaAbsoluteUrl(), formatDate(), ArticleBar(), BackIcon() (+17 more)

### Community 8 - "toFaDigits"
Cohesion: 0.24
Nodes (13): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+5 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.05
Nodes (70): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+62 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.09
Nodes (37): GuestT, HALL_CHANNEL, HallNotice, HallState, Invite, centre(), DoozState, DoozTable() (+29 more)

### Community 12 - "MusicRoom.tsx"
Cohesion: 0.10
Nodes (34): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+26 more)

### Community 13 - "views.tsx"
Cohesion: 0.05
Nodes (73): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+65 more)

### Community 14 - "KeyBoard.tsx"
Cohesion: 0.10
Nodes (35): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, Face(), KeyBoard() (+27 more)

### Community 15 - "Notebook.tsx"
Cohesion: 0.16
Nodes (14): Picker(), ShopWindow(), useToast(), DraftQuestion, QType, blankQ(), Builder(), dayOf() (+6 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (29): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+21 more)

### Community 19 - "src/constants.ts"
Cohesion: 0.13
Nodes (24): getSource(), FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE (+16 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (21): HomePage(), revalidate, formatPrice(), getRecords(), HarborHero(), HERO_ART, HomeFlow(), Slotted (+13 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.14
Nodes (29): lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks(), needsChoice() (+21 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.08
Nodes (37): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+29 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (35): getPriceBook(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing() (+27 more)

### Community 26 - "jsonld.tsx"
Cohesion: 0.18
Nodes (21): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, JournalPage() (+13 more)

### Community 27 - "useToast"
Cohesion: 0.12
Nodes (17): LoginResult, PasswordResult, Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon(), NewLockIcon() (+9 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.12
Nodes (25): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+17 more)

### Community 29 - "faNum"
Cohesion: 0.14
Nodes (25): matchScore(), tehranDate(), Sheet(), setAnnouncementAction(), setOptionOutAction(), setOutAction(), setSpecialAction(), AnnounceSheet() (+17 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 31 - "Hall.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.14
Nodes (29): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+21 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (12): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+4 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 36 - "Tapes.tsx"
Cohesion: 0.08
Nodes (45): formatDayMonth(), formatDuration(), Browse(), RowFace(), Cassette(), BODY, cord(), CORD_DOWN (+37 more)

### Community 37 - "Shell.tsx"
Cohesion: 0.16
Nodes (16): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+8 more)

### Community 38 - "[locale]/menu/page.tsx"
Cohesion: 0.14
Nodes (18): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+10 more)

### Community 39 - "server-only"
Cohesion: 0.14
Nodes (23): MediaLike, ORIGIN, relativeUrl(), getStoryBody(), getWritingDesk(), idOf(), Sheet, DeskImage (+15 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "payload.config.ts"
Cohesion: 0.08
Nodes (27): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+19 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.16
Nodes (22): Die(), DieCard(), face(), PIPS, closeIcon, useFold(), Tray(), addToTray() (+14 more)

### Community 43 - "Browse.tsx"
Cohesion: 0.16
Nodes (19): Finding, START, playCounts(), PublicVoice, anyHeard(), CALM, inSection(), lineUp() (+11 more)

### Community 44 - "Shell.tsx"
Cohesion: 0.10
Nodes (34): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), dynamic, MePage(), metadata, badgesAction(), BadgeContext, Badges, FrameGate() (+26 more)

### Community 45 - "Booth.tsx"
Cohesion: 0.06
Nodes (51): FA, faWord(), haystack, latinWord(), skeletons(), ago(), Bars(), Booth() (+43 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (62): faMoney(), faNum(), Toast, deleteItemAction(), reorderCategoriesAction(), reorderItemsAction(), setCategoryVisibleAction(), setTasteAction() (+54 more)

### Community 47 - "VoiceRecorder.tsx"
Cohesion: 0.22
Nodes (16): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+8 more)

### Community 48 - "app-icon.cjs"
Cohesion: 0.22
Nodes (6): brand, fs, out, path, sharp, waves

### Community 49 - "access.ts"
Cohesion: 0.15
Nodes (17): guardFields(), allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField(), userOf() (+9 more)

### Community 50 - "next"
Cohesion: 0.08
Nodes (46): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+38 more)

### Community 51 - "SeasonFeature.tsx"
Cohesion: 0.15
Nodes (20): toFaDigits(), Bean(), Cube(), CupDiagram(), ING, TasteMeter(), SeasonCard(), useNow() (+12 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "[locale]/layout.tsx"
Cohesion: 0.17
Nodes (13): generateMetadata(), SiteLayout(), viewport, isLocale(), websiteJsonLd(), OG_IMAGE, BackToTop(), firstAnswer (+5 more)

### Community 55 - "security.ts"
Cohesion: 0.10
Nodes (51): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+43 more)

### Community 56 - "demo-voices.ts"
Cohesion: 0.18
Nodes (10): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+2 more)

### Community 57 - "MenuItems.ts"
Cohesion: 0.14
Nodes (12): formatSlug(), slugField(), MenuCategories, DAILY, MenuItems, recordPriceChanges(), SKINS, common (+4 more)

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

### Community 62 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.16
Nodes (21): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+13 more)

### Community 64 - "counter/actions.ts"
Cohesion: 0.19
Nodes (24): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+16 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.18
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "surveys/queries.ts"
Cohesion: 0.18
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 68 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 69 - "track"
Cohesion: 0.26
Nodes (10): flush(), flushTrack(), optedOut(), queue, sessionId(), track(), KEPT, WebVitals() (+2 more)

### Community 70 - "useInstall.ts"
Cohesion: 0.16
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 71 - "GamesApp.tsx"
Cohesion: 0.14
Nodes (18): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+10 more)

### Community 72 - "session.ts"
Cohesion: 0.29
Nodes (8): dynamic, LoginPage(), metadata, safeNext(), logoutAction(), cookieName(), currentSessionId(), getStaff

### Community 73 - "boot.ts"
Cohesion: 0.26
Nodes (13): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, ensureEngine(), loadEngine() (+5 more)

### Community 74 - "TicketBooth.tsx"
Cohesion: 0.12
Nodes (31): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+23 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "passes.ts"
Cohesion: 0.16
Nodes (17): dynamic, GET(), avatarOf(), Claim, claimPass(), currentPass(), GuestPass, guestTicket() (+9 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "EngineRoom.tsx"
Cohesion: 0.11
Nodes (29): manifest(), lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT (+21 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "persian.ts"
Cohesion: 0.21
Nodes (11): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), searchKey(), toLatinDigits() (+3 more)

### Community 83 - "Voices.ts"
Cohesion: 0.20
Nodes (10): audit, dropPhoto(), idOf(), syncPhoto(), Voices, PUBLIC_STATUSES, VOICE_STATUS, AUDIO_MIME_TYPES (+2 more)

### Community 84 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.07
Nodes (27): token(), until(), wait(), getMenu, fakeReq(), revalidateSite, runAfterChange(), ANALYTICS_EVENTS (+19 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "import-music.ts"
Cohesion: 0.39
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "holds"
Cohesion: 0.12
Nodes (21): SECURE_COOKIES, isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers() (+13 more)

### Community 91 - "Hall"
Cohesion: 0.21
Nodes (5): clear(), Guest, Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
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

### Community 98 - "state.ts"
Cohesion: 0.18
Nodes (16): sectionOfPath(), counterModeNow(), G, guestModeNow(), keysIn(), modesNow(), pausedKeys(), config (+8 more)

### Community 99 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 100 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 104 - "site.ts"
Cohesion: 0.09
Nodes (32): GET(), revalidate, GET(), revalidate, robots(), MEAL_LABEL, MenuPage(), revalidate (+24 more)

### Community 105 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 107 - "track"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 110 - "persian.ts"
Cohesion: 0.16
Nodes (12): FlavorMap(), FRESH, Marks(), Pen(), Props, Step, still(), STRONG (+4 more)

### Community 112 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.34
Nodes (9): Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA, Shift (+1 more)

### Community 114 - "Posts.ts"
Cohesion: 0.15
Nodes (12): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit, Posts (+4 more)

### Community 116 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 117 - "@playwright/test"
Cohesion: 0.19
Nodes (5): pages, adminApi(), isOn(), settled(), @playwright/test

### Community 120 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 121 - "MenuHero.tsx"
Cohesion: 0.19
Nodes (8): HourGlyph(), HourPicks(), Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote(), react-dom

### Community 123 - "skins.ts"
Cohesion: 0.09
Nodes (27): SkinPicker(), ChoiceGroupVM, SeasonPick, DIET_TAGS, DietTag, EMBLEM_ART, EMBLEMS, HOUR_RE (+19 more)

### Community 124 - "phone.cjs"
Cohesion: 0.18
Nodes (7): vite-tsconfig-paths, { chromium }, dir, path, repo, test, url

### Community 126 - "engine/server.ts"
Cohesion: 0.23
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 127 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "MyCard.tsx"
Cohesion: 0.08
Nodes (31): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+23 more)

### Community 133 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 137 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 138 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 160 - "ErrorWatch.tsx"
Cohesion: 0.47
Nodes (4): metadata, NotFound(), ErrorWatch(), TrackNotFound()

### Community 161 - "engine.spec.ts"
Cohesion: 0.13
Nodes (8): OWNED, codes, phone(), tag, BASE, KEEPER, ROOMS, @axe-core/playwright

### Community 163 - "react"
Cohesion: 0.18
Nodes (15): CounterLayout(), metadata, viewport, swUrl(), AppFeel(), isWords(), KeyMagnet(), clear() (+7 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1010 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **35 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `RecordFlow.tsx`, `serverErrors.ts`, `MyCard.tsx`, `Gramophone.tsx`, `seo.ts`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `instagramFeed.ts`, `Stats.tsx`, `toFaDigits`, `MusicRoom.tsx`, `views.tsx`, `KeyBoard.tsx`, `Notebook.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `jsonld.tsx`, `useToast`, `ItemSheet.tsx`, `faNum`, `engine/page.tsx`, `ErrorWatch.tsx`, `MenuExperience.tsx`, `react`, `Tapes.tsx`, `Shell.tsx`, `[locale]/menu/page.tsx`, `trayStore.ts`, `Shell.tsx`, `MenuDesk.tsx`, `VoiceRecorder.tsx`, `SeasonFeature.tsx`, `[locale]/layout.tsx`, `security.ts`, `web/package.json`, `WaysTable.tsx`, `menu/route.ts`, `counter/actions.ts`, `surveys/queries.ts`, `track`, `GamesApp.tsx`, `session.ts`, `TicketBooth.tsx`, `passes.ts`, `EngineRoom.tsx`, `next.config.ts`, `config.ts`, `(payload)/layout.tsx`, `SectionGate.tsx`, `tehranDate`, `state.ts`, `fonts.ts`, `site.ts`, `track`, `persian.ts`, `SignboardRoom.tsx`, `MenuHero.tsx`, `engine/server.ts`?**
  _High betweenness centrality (0.213) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `RecordFlow.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09411764705882353 - nodes in this community are weakly interconnected._
- **Why does `react` connect `useToast` to `RecordFlow.tsx`, `Gramophone.tsx`, `MyCard.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `games.ts`, `MusicRoom.tsx`, `views.tsx`, `KeyBoard.tsx`, `Notebook.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `ItemSheet.tsx`, `faNum`, `engine/page.tsx`, `ErrorWatch.tsx`, `MenuExperience.tsx`, `react`, `Tapes.tsx`, `trayStore.ts`, `Browse.tsx`, `Shell.tsx`, `Booth.tsx`, `MenuDesk.tsx`, `VoiceRecorder.tsx`, `SeasonFeature.tsx`, `[locale]/layout.tsx`, `web/package.json`, `WaysTable.tsx`, `counter/actions.ts`, `useInstall.ts`, `GamesApp.tsx`, `session.ts`, `TicketBooth.tsx`, `Insights.tsx`, `EngineRoom.tsx`, `config.ts`, `(payload)/layout.tsx`, `tehranDate`, `site.ts`, `track`, `persian.ts`, `SignboardRoom.tsx`, `MenuHero.tsx`?**
  _High betweenness centrality (0.124) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08888888888888889 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `seo.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `Stats.tsx`, `MusicRoom.tsx`, `views.tsx`, `KeyBoard.tsx`, `[locale]/page.tsx`, `PricesRoom.tsx`, `jsonld.tsx`, `faNum`, `engine/page.tsx`, `[locale]/menu/page.tsx`, `server-only`, `Browse.tsx`, `Shell.tsx`, `Booth.tsx`, `MenuDesk.tsx`, `next`, `security.ts`, `counter/actions.ts`, `surveys/queries.ts`, `session.ts`, `boot.ts`, `TicketBooth.tsx`, `passes.ts`, `tehranDate`, `site.ts`, `SignboardRoom.tsx`, `skins.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._