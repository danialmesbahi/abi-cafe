# Graph Report - Abi Cafe - Counter Tasks  (2026-12-03)

## Corpus Check
- 561 files · ~339,506 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 92 file(s) not represented in the graph (top: .css 79, (none) 9, .example 2)

## Summary
- 3583 nodes · 10202 edges · 173 communities (128 shown, 45 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 119 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8746f5ee`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Stats.tsx
- Gramophone.tsx
- Booth.tsx
- preview-main.mjs
- MusicRoom.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- MyCard.tsx
- security.ts
- dependencies
- games.ts
- kit.tsx
- menu/actions.ts
- TableRoom.tsx
- payload.config.ts
- compilerOptions
- PageLoading
- WritingDesk.tsx
- RecordFlow.tsx
- notes.ts
- [locale]/page.tsx
- Posts.ts
- server-only
- games/package.json
- PricesRoom.tsx
- [locale]/menu/page.tsx
- TasksRoom.tsx
- ItemSheet.tsx
- MenuExperience.tsx
- ItemRow.tsx
- Dooz.ts
- ref_path
- CLAUDE.md (project instructions for Claude)
- scripts
- VoiceRecorder.tsx
- tags.ts
- instagramFeed.ts
- counter/layout.tsx
- counter/page.tsx
- Voices.ts
- contracts/src/index.ts
- trayStore.ts
- react
- SeasonFeature.tsx
- instagram.ts
- MenuDesk.tsx
- TodayBoard.tsx
- proxy.ts
- keys.ts
- next
- ShopWindow.tsx
- contracts/package.json
- compilerOptions
- HomeInstall.tsx
- menu/queries.ts
- PhoneCorner.tsx
- counter/actions.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- 20261031_015100_v26_cup_layers.ts
- useToast
- web/package.json
- engine/sections.ts
- revalidate.ts
- src/constants.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- SurveyDesk.tsx
- home/data.ts
- engine.spec.ts
- ForYou.tsx
- pwa.ts
- site.ts
- SurveyRunner.tsx
- کار تیمی (Team workflow guide)
- qr.ts
- update.sh
- faNum
- طرح پروفایل مهمان‌ها («کارت آبی»)
- Insights.tsx
- read.mjs
- cleanFa
- next.config.ts
- season.spec.ts
- اتاق‌ها (staff rooms, one per door)
- browser-seed.ts
- codes.ts
- (payload)/layout.tsx
- engine/server.ts
- setup-password.sh
- tokens/package.json
- SiteFooter.tsx
- Hall.ts
- backup.sh
- SectionGate
- ping/route.ts
- games/actions.ts
- route.tsx
- say
- passes.ts
- EngineRoom.tsx
- counter-music.spec.ts
- Shelves.tsx
- StaffNotes.ts
- games.spec.ts
- qrcode
- persian.ts
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- members/collections.ts
- journal/blocks.ts
- SignboardRoom.tsx
- install.sh
- WaysTable.tsx
- @playwright/test
- engine/page.tsx
- Architecture doc
- run.sh
- music-tags.test.ts
- tables/data.ts
- Dooz
- ipad.cjs
- Picture.tsx
- [locale]/layout.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- dependencies
- devDependencies
- install-git-hooks.sh
- cdn-mode.sh
- engine-setup.sh
- InstagramShelf.tsx
- CafeTables.ts
- payload
- 20261102_233200_v28_new_drinks.ts
- shot.mjs
- scripts
- migrations/index.ts
- Morning daily job (archive board, expire sold-out, roll up stats)
- persianText.ts
- @payloadcms/db-postgres
- serverErrors.ts
- voice.spec.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 179 edges
2. `next` - 136 edges
3. `toFaDigits()` - 127 edges
4. `react` - 110 edges
5. `faNum()` - 82 edges
6. `actor()` - 72 edges
7. `say()` - 65 edges
8. `payload` - 50 edges
9. `@payloadcms/db-postgres` - 47 edges
10. `MenuDesk()` - 43 edges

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

## Communities (173 total, 45 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.05
Nodes (70): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+62 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.05
Nodes (69): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), optedOut(), queue (+61 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.07
Nodes (53): RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton(), Tab (+45 more)

### Community 3 - "preview-main.mjs"
Cohesion: 0.12
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.10
Nodes (29): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+21 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (38): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+30 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.13
Nodes (47): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, getStoryBody() (+39 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (27): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, MenuPage(), mediaAbsoluteUrl(), formatDate() (+19 more)

### Community 8 - "MyCard.tsx"
Cohesion: 0.08
Nodes (31): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+23 more)

### Community 9 - "security.ts"
Cohesion: 0.10
Nodes (51): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+43 more)

### Community 10 - "dependencies"
Cohesion: 0.05
Nodes (40): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+32 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (39): centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door(), go() (+31 more)

### Community 12 - "kit.tsx"
Cohesion: 0.20
Nodes (16): revokePassAction(), at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip(), QrGlyph() (+8 more)

### Community 13 - "menu/actions.ts"
Cohesion: 0.07
Nodes (37): roomScrollBack(), roomScrollTo(), roomScrollY(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), first(), Flags (+29 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.14
Nodes (26): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), CopyGlyph(), dayOf() (+18 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.07
Nodes (27): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+19 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.11
Nodes (19): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+11 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.18
Nodes (18): newKey(), Desk, blank(), BlockView(), dayOf(), domToRuns(), Editable(), Editor() (+10 more)

### Community 19 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (22): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+14 more)

### Community 20 - "notes.ts"
Cohesion: 0.29
Nodes (13): tehranDate(), pausedKeys(), completedThisMonth(), dayFor(), getStaffTaskScore(), getTasksBoard(), idOf(), namesOf() (+5 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (21): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, HarborHero(), HERO_ART, HomeFlow(), Slotted (+13 more)

### Community 22 - "Posts.ts"
Cohesion: 0.11
Nodes (19): formatSlug(), slugField(), normalizeFa(), readingMinutes(), slugify(), articleBlocks, EmbedBlock, FigureBlock (+11 more)

### Community 23 - "server-only"
Cohesion: 0.12
Nodes (26): asMedia(), MediaLike, ORIGIN, relativeUrl(), Embed(), parseEmbed(), Provider, BlockNode (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.07
Nodes (50): searchKey(), toLatinDigits(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons() (+42 more)

### Community 26 - "[locale]/menu/page.tsx"
Cohesion: 0.09
Nodes (39): AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+31 more)

### Community 27 - "TasksRoom.tsx"
Cohesion: 0.07
Nodes (53): Avatar(), ChevronIcon(), MonthlyRanking(), TrophyIcon(), ALL_SHIFTS, AudienceSelection, BoardFilters, BoardStatusFilter (+45 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (29): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+21 more)

### Community 29 - "MenuExperience.tsx"
Cohesion: 0.06
Nodes (58): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, Answer (+50 more)

### Community 30 - "ItemRow.tsx"
Cohesion: 0.12
Nodes (37): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+29 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "ref_path"
Cohesion: 0.06
Nodes (25): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+17 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.15
Nodes (12): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off) (+4 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "VoiceRecorder.tsx"
Cohesion: 0.22
Nodes (16): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+8 more)

### Community 36 - "tags.ts"
Cohesion: 0.17
Nodes (21): fromFile(), empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4() (+13 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.20
Nodes (16): GET(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramPostKind, isPostId(), KINDS (+8 more)

### Community 38 - "counter/layout.tsx"
Cohesion: 0.10
Nodes (23): CounterLayout(), metadata, viewport, dynamic, LoginPage(), metadata, safeNext(), dynamic (+15 more)

### Community 39 - "counter/page.tsx"
Cohesion: 0.09
Nodes (36): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+28 more)

### Community 40 - "Voices.ts"
Cohesion: 0.12
Nodes (16): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+8 more)

### Community 41 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (24): token(), until(), wait(), states, ANALYTICS_EVENTS, sign(), signGuestToken(), verifyGuestToken() (+16 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.17
Nodes (19): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+11 more)

### Community 43 - "react"
Cohesion: 0.12
Nodes (23): dynamic, MePage(), metadata, LoginResult, PasswordResult, Eye(), JsFlag(), ExitIcon() (+15 more)

### Community 44 - "SeasonFeature.tsx"
Cohesion: 0.27
Nodes (11): Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, two(), useDepth() (+3 more)

### Community 45 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (58): toFaDigits(), faMoney(), Desk, DeskCategory, DeskItem, DeskShelf, Dropdown(), HOURS (+50 more)

### Community 47 - "TodayBoard.tsx"
Cohesion: 0.13
Nodes (22): faNum(), Sheet(), Toast, Board, BoardItem, AnnounceSheet(), Entry, Group (+14 more)

### Community 48 - "proxy.ts"
Cohesion: 0.20
Nodes (15): sectionOfPath(), ensureEngine(), guestMode(), loadEngine(), guestModeNow(), snapshot, config, EDGE_HEADERS (+7 more)

### Community 49 - "keys.ts"
Cohesion: 0.09
Nodes (38): dynamic, metadata, dynamic, KeysPage(), metadata, SECURE_COOKIES, PersonVM, Door (+30 more)

### Community 50 - "next"
Cohesion: 0.06
Nodes (52): ClosedRoom(), dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic (+44 more)

### Community 51 - "ShopWindow.tsx"
Cohesion: 0.18
Nodes (18): Pick, Shelf, Window, glide(), PageMap(), Part, sectionLabel(), Status (+10 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "HomeInstall.tsx"
Cohesion: 0.23
Nodes (10): tehranDayLine(), clock(), HomeInstall(), INSIDE, InstallPrompt, InstallState, subs, subscribe() (+2 more)

### Community 55 - "menu/queries.ts"
Cohesion: 0.07
Nodes (41): SkinPicker(), ChoiceGroupVM, TAG_LABEL, Menu, DIET_TAGS, DietTag, Emblem, EMBLEMS (+33 more)

### Community 56 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 57 - "counter/actions.ts"
Cohesion: 0.12
Nodes (39): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+31 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "useToast"
Cohesion: 0.33
Nodes (11): formatStaffShiftsSummary(), normalizeStaffShifts(), PersonFace(), ShiftGlyph(), STAFF_SHIFT_LABELS, StaffPersonShiftsField(), StaffShiftPerson, StaffTaskShifts() (+3 more)

### Community 61 - "web/package.json"
Cohesion: 0.06
Nodes (33): description, devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react (+25 more)

### Community 62 - "engine/sections.ts"
Cohesion: 0.18
Nodes (18): manifest(), bootEngine(), forcedOff(), withCeiling(), CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode (+10 more)

### Community 63 - "revalidate.ts"
Cohesion: 0.10
Nodes (29): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+21 more)

### Community 64 - "src/constants.ts"
Cohesion: 0.08
Nodes (49): formatDayMonth(), formatDuration(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice (+41 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "SurveyDesk.tsx"
Cohesion: 0.19
Nodes (14): SurveysRoom(), TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass() (+6 more)

### Community 67 - "home/data.ts"
Cohesion: 0.08
Nodes (47): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+39 more)

### Community 68 - "engine.spec.ts"
Cohesion: 0.14
Nodes (5): OWNED, BASE, KEEPER, ROOMS, @axe-core/playwright

### Community 69 - "ForYou.tsx"
Cohesion: 0.17
Nodes (22): Body(), ForYou(), lockItem(), mark(), unlockItem(), LockMark(), TrophyMark(), isActionableForMe() (+14 more)

### Community 70 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 71 - "site.ts"
Cohesion: 0.09
Nodes (39): GET(), revalidate, GET(), revalidate, robots(), generateMetadata(), generateStaticParams(), MenuItemPage() (+31 more)

### Community 72 - "SurveyRunner.tsx"
Cohesion: 0.11
Nodes (29): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSource() (+21 more)

### Community 73 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+7 more)

### Community 74 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "faNum"
Cohesion: 0.12
Nodes (25): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove(), save() (+17 more)

### Community 77 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.07
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 80 - "cleanFa"
Cohesion: 0.27
Nodes (7): cleanFa(), count(), InstagramFeed, parseReader(), shortCaption(), INSTAGRAM_SAMPLE, post()

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "season.spec.ts"
Cohesion: 0.29
Nodes (7): MONTH_THEMES, adminApi(), MORE, now, OFF, setSeason(), thisMonth

### Community 83 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.20
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 85 - "codes.ts"
Cohesion: 0.67
Nodes (4): cachedStates(), keepStates(), tableStates(), TableState

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "engine/server.ts"
Cohesion: 0.19
Nodes (21): currentSessionId(), storedModes(), cleanModes(), device(), engineConfigured(), engineOwner(), engineSession(), lockEngine() (+13 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SiteFooter.tsx"
Cohesion: 0.20
Nodes (15): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+7 more)

### Community 91 - "Hall.ts"
Cohesion: 0.14
Nodes (11): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, Invite (+3 more)

### Community 93 - "SectionGate"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "games/actions.ts"
Cohesion: 0.17
Nodes (19): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, issue() (+11 more)

### Community 96 - "route.tsx"
Cohesion: 0.15
Nodes (17): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+9 more)

### Community 97 - "say"
Cohesion: 0.25
Nodes (12): down(), up(), createNoteAction(), fresh(), markNoteAction(), NoteInput, seenNotesAction(), setNoteActiveAction() (+4 more)

### Community 98 - "passes.ts"
Cohesion: 0.11
Nodes (25): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+17 more)

### Community 100 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

### Community 102 - "Shelves.tsx"
Cohesion: 0.31
Nodes (8): deleteShelfAction(), saveShelfAction(), fresh(), newOption(), ShelvesView(), pick(), remove(), save()

### Community 103 - "StaffNotes.ts"
Cohesion: 0.36
Nodes (7): NOTE_DETAIL_MAX, NOTE_TEXT_MAX, TASK_POINTS_MAX, validTaskPoints(), isMarkWrite(), markContext, writeOwnMark()

### Community 104 - "games.spec.ts"
Cohesion: 0.33
Nodes (3): codes, phone(), tag

### Community 105 - "qrcode"
Cohesion: 0.40
Nodes (3): qrcode, bytes, require

### Community 107 - "persian.ts"
Cohesion: 0.13
Nodes (9): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, Daypart, LAYERS, TABLE_CUP (+1 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.11
Nodes (21): Item, MEALS, main(), brand(), ctx(), dirname, Doc, ensureBucket() (+13 more)

### Community 111 - "members/collections.ts"
Cohesion: 0.22
Nodes (8): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, PHOTO_MIME_TYPES

### Community 112 - "journal/blocks.ts"
Cohesion: 0.24
Nodes (11): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), Run (+3 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+29 more)

### Community 116 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 117 - "@playwright/test"
Cohesion: 0.20
Nodes (4): pages, isOn(), settled(), @playwright/test

### Community 118 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 119 - "Architecture doc"
Cohesion: 0.16
Nodes (8): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, i18n / RTL (Persian default locale, clean URLs, logical properties), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 121 - "run.sh"
Cohesion: 0.20
Nodes (8): ABI_TASK_QA_DIR, ABI_TASK_QA_PASSWORD, DATABASE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_SECRET, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 122 - "music-tags.test.ts"
Cohesion: 0.42
Nodes (8): ascii(), be32(), cat(), enc, frame(), id3(), jpeg, safe()

### Community 123 - "tables/data.ts"
Cohesion: 0.32
Nodes (7): Drizzle, getTables(), qrSvg(), Row, Table, TablesBoard, tableUrl()

### Community 125 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 126 - "Picture.tsx"
Cohesion: 0.48
Nodes (5): sendCover(), PicturePicker(), send(), shrink(), uploadPictureAction()

### Community 127 - "[locale]/layout.tsx"
Cohesion: 0.08
Nodes (29): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin, generateMetadata(), SiteLayout() (+21 more)

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 130 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 138 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 139 - "CafeTables.ts"
Cohesion: 0.32
Nodes (6): forgetTableCodes(), CafeTables, CODE_RE, STATE_LABEL, TABLE_NAME_MAX, TABLE_STATES

### Community 140 - "payload"
Cohesion: 0.13
Nodes (20): guardFields(), allow(), allowField(), holdsWorking(), isStaff(), nobody(), publishedOrStaff(), staffField() (+12 more)

### Community 148 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 150 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 152 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 173 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **41 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+36 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1114 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **45 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `[locale]/menu/page.tsx` to `Stats.tsx`, `Gramophone.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `MyCard.tsx`, `security.ts`, `InstagramShelf.tsx`, `kit.tsx`, `menu/actions.ts`, `TableRoom.tsx`, `WritingDesk.tsx`, `RecordFlow.tsx`, `[locale]/page.tsx`, `server-only`, `TasksRoom.tsx`, `ItemSheet.tsx`, `MenuExperience.tsx`, `ItemRow.tsx`, `VoiceRecorder.tsx`, `serverErrors.ts`, `counter/layout.tsx`, `counter/page.tsx`, `react`, `SeasonFeature.tsx`, `MenuDesk.tsx`, `proxy.ts`, `keys.ts`, `next`, `ShopWindow.tsx`, `menu/queries.ts`, `PhoneCorner.tsx`, `counter/actions.ts`, `useToast`, `web/package.json`, `engine/sections.ts`, `revalidate.ts`, `src/constants.ts`, `SurveyDesk.tsx`, `ForYou.tsx`, `site.ts`, `SurveyRunner.tsx`, `next.config.ts`, `(payload)/layout.tsx`, `engine/server.ts`, `SiteFooter.tsx`, `SectionGate`, `games/actions.ts`, `route.tsx`, `say`, `passes.ts`, `EngineRoom.tsx`, `persian.ts`, `WaysTable.tsx`, `engine/page.tsx`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.225) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _41 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Stats.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05154320987654321 - nodes in this community are weakly interconnected._
- **Why does `react` connect `trayStore.ts` to `Stats.tsx`, `Gramophone.tsx`, `Booth.tsx`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `MyCard.tsx`, `games.ts`, `kit.tsx`, `TableRoom.tsx`, `PageLoading`, `WritingDesk.tsx`, `RecordFlow.tsx`, `[locale]/page.tsx`, `server-only`, `PricesRoom.tsx`, `[locale]/menu/page.tsx`, `TasksRoom.tsx`, `ItemSheet.tsx`, `MenuExperience.tsx`, `ItemRow.tsx`, `VoiceRecorder.tsx`, `counter/layout.tsx`, `counter/page.tsx`, `react`, `SeasonFeature.tsx`, `MenuDesk.tsx`, `TodayBoard.tsx`, `keys.ts`, `ShopWindow.tsx`, `HomeInstall.tsx`, `menu/queries.ts`, `PhoneCorner.tsx`, `counter/actions.ts`, `useToast`, `web/package.json`, `src/constants.ts`, `SurveyDesk.tsx`, `home/data.ts`, `ForYou.tsx`, `site.ts`, `SurveyRunner.tsx`, `faNum`, `Insights.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `EngineRoom.tsx`, `persian.ts`, `SignboardRoom.tsx`, `WaysTable.tsx`, `engine/page.tsx`, `Picture.tsx`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.165) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05276907001044932 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `Stats.tsx`, `Booth.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `security.ts`, `kit.tsx`, `menu/actions.ts`, `TableRoom.tsx`, `notes.ts`, `[locale]/page.tsx`, `server-only`, `PricesRoom.tsx`, `[locale]/menu/page.tsx`, `counter/layout.tsx`, `counter/page.tsx`, `react`, `keys.ts`, `next`, `menu/queries.ts`, `counter/actions.ts`, `src/constants.ts`, `home/data.ts`, `site.ts`, `SurveyRunner.tsx`, `codes.ts`, `engine/server.ts`, `games/actions.ts`, `say`, `passes.ts`, `Shelves.tsx`, `SignboardRoom.tsx`, `engine/page.tsx`, `tables/data.ts`, `Picture.tsx`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._