# Graph Report - Abi Cafe  (2026-10-31)

## Corpus Check
- 524 files · ~316,968 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 89 file(s) not represented in the graph (top: .css 76, (none) 8, .example 2)

## Summary
- 3353 nodes · 9426 edges · 161 communities (127 shown, 34 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 108 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8095cee5`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [locale]/menu/page.tsx
- Gramophone.tsx
- Booth.tsx
- instagramFeed.ts
- MusicRoom.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SiteFooter.tsx
- tags.ts
- dependencies
- HallView.tsx
- server-only
- season.ts
- react
- counter/actions.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- tehranDate
- [locale]/page.tsx
- keys.ts
- home/data.ts
- games/package.json
- PricesRoom.tsx
- [slug]/page/[n]/page.tsx
- [locale]/layout.tsx
- ItemSheet.tsx
- scripts
- formatPrice
- Hall.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- PhoneCorner.tsx
- Stats.tsx
- instagramFeed.ts
- surveys/queries.ts
- tehran.ts
- relativeUrl
- doors.ts
- trayStore.ts
- SeasonFeature.tsx
- gameToken.ts
- src/constants.ts
- MenuDesk.tsx
- faNum
- toFaDigits
- DoozTable.tsx
- next
- SeasonPicker.tsx
- contracts/package.json
- compilerOptions
- EngineRoom.tsx
- security.ts
- seed.ts
- seo-round2.test.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- ref_vitest
- ipad.cjs
- web/package.json
- WaysTable.tsx
- menu/route.ts
- counter/page.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Posts.ts
- ShopWindow.tsx
- Voices.ts
- access.ts
- site.ts
- Tapes.tsx
- pwa.ts
- tasks/actions.ts
- qr.ts
- update.sh
- faNum
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- payload.config.ts
- Tapes.tsx
- next.config.ts
- devDependencies
- Morning daily job (archive board, expire sold-out, roll up stats)
- jalali.ts
- contracts/src/index.ts
- (payload)/layout.tsx
- views.tsx
- setup-password.sh
- tokens/package.json
- realMenu.data.ts
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- counter/page.tsx
- menu/queries.ts
- @payloadcms/db-postgres
- state.ts
- phone.cjs
- logout/route.ts
- [locale]/layout.tsx
- serverErrors.ts
- RecordFlow.tsx
- AGENTS.md
- ErrorWatch.tsx
- سرور آنلاین سایت (در حال ساخت)
- demo-voices.ts
- watch.ts
- members/me/route.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- SignboardRoom.tsx
- install.sh
- @playwright/test
- counter/layout.tsx
- کار تیمی (Team workflow guide)
- SeasonLayer.tsx
- [locale]/games/page.tsx
- read.mjs
- کار تیمی (Team workflow guide)
- sfx.ts
- holds
- SailNav.tsx
- install-git-hooks.sh
- inkCenter.ts
- cdn-mode.sh
- engine-setup.sh
- verify/route.ts
- engine.test.ts
- migrations/index.ts
- loadEngine
- persianText.ts
- voice.spec.ts
- engine/server.ts
- tokens/src/index.ts
- shot.mjs
- SheetSwipe.tsx
- dependencies
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 164 edges
2. `next` - 130 edges
3. `toFaDigits()` - 117 edges
4. `react` - 107 edges
5. `faNum()` - 71 edges
6. `actor()` - 64 edges
7. `say()` - 59 edges
8. `payload` - 45 edges
9. `MenuDesk()` - 43 edges
10. `server-only` - 38 edges

## Surprising Connections (you probably didn't know these)
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Communities (161 total, 34 thin omitted)

### Community 0 - "[locale]/menu/page.tsx"
Cohesion: 0.11
Nodes (37): asset(), Card, cardFor(), drawable(), GET(), Words(), generateMetadata(), MEAL_LABEL (+29 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.05
Nodes (63): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), RATES (+55 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.12
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.09
Nodes (32): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+24 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (37): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+29 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (63): generateStaticParams(), getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+55 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (31): ArticlePage(), authorLd(), generateMetadata(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN (+23 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.24
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 9 - "tags.ts"
Cohesion: 0.12
Nodes (29): fromFile(), empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4() (+21 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.14
Nodes (21): Invite, GameGlyph(), clock, CLOSED, Countdown(), dayKey, HallView(), LineDot() (+13 more)

### Community 12 - "server-only"
Cohesion: 0.08
Nodes (50): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+42 more)

### Community 13 - "season.ts"
Cohesion: 0.26
Nodes (10): JALALI_MONTHS, SeasonSheet, offSeason(), quarter(), SEASON_THEMES, seasonClosesAt(), SeasonFields, SEASONS (+2 more)

### Community 14 - "react"
Cohesion: 0.10
Nodes (25): MePage(), LoginResult, PasswordResult, setNameAction(), Eye(), JsFlag(), ExitIcon(), Leave() (+17 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.13
Nodes (36): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+28 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (18): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+10 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.07
Nodes (51): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+43 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.10
Nodes (22): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, Profile() (+14 more)

### Community 20 - "tehranDate"
Cohesion: 0.10
Nodes (31): tehranDate(), createNoteAction(), fresh(), mark(), NoteInput, seenNotesAction(), setNoteActiveAction(), Kind (+23 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.11
Nodes (22): generateMetadata(), HomePage(), revalidate, SeasonFeature(), ON_GRAMOPHONE, getRecords(), RecordVM, HarborHero() (+14 more)

### Community 22 - "keys.ts"
Cohesion: 0.19
Nodes (10): guardFields(), grantedKeys(), KEY_NAMES, keysOf(), LEGACY_ROLE_KEYS, PresetName, PRESETS, RINGS (+2 more)

### Community 23 - "home/data.ts"
Cohesion: 0.25
Nodes (11): daysBetween(), getShelf(), idOf(), Pick, Shelf, thumb(), Window, seasonPhase (+3 more)

### Community 24 - "games/package.json"
Cohesion: 0.09
Nodes (22): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+14 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (37): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing() (+29 more)

### Community 26 - "[slug]/page/[n]/page.tsx"
Cohesion: 0.15
Nodes (26): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+18 more)

### Community 27 - "[locale]/layout.tsx"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (24): useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING, ItemSheet() (+16 more)

### Community 29 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 30 - "formatPrice"
Cohesion: 0.14
Nodes (29): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+21 more)

### Community 31 - "Hall.ts"
Cohesion: 0.17
Nodes (10): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.06
Nodes (52): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+44 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off) (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "PhoneCorner.tsx"
Cohesion: 0.15
Nodes (18): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+10 more)

### Community 36 - "Stats.tsx"
Cohesion: 0.06
Nodes (68): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+60 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.08
Nodes (37): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), cleanHandle() (+29 more)

### Community 38 - "surveys/queries.ts"
Cohesion: 0.24
Nodes (9): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSurveyBySlug(), isSurveyOpen(), PublicQuestion, PublicSurvey (+1 more)

### Community 39 - "tehran.ts"
Cohesion: 0.16
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 40 - "relativeUrl"
Cohesion: 0.18
Nodes (12): metadata, revalidate, VoicesPage(), ORG_ID, relativeUrl(), getPriceBook(), getBoard(), isSoldOut() (+4 more)

### Community 41 - "doors.ts"
Cohesion: 0.15
Nodes (15): ClosedRoom(), dynamic, metadata, PersonVM, Door, doorsFor(), fa(), rank() (+7 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.13
Nodes (25): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, closeIcon (+17 more)

### Community 43 - "SeasonFeature.tsx"
Cohesion: 0.23
Nodes (13): SeasonCard(), useNow(), Card(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two() (+5 more)

### Community 44 - "gameToken.ts"
Cohesion: 0.24
Nodes (8): token(), until(), wait(), sign(), signGuestToken(), verifyGuestToken(), guestNameSchema, passClaimSchema

### Community 45 - "src/constants.ts"
Cohesion: 0.09
Nodes (46): flush(), flushTrack(), getSource(), optedOut(), queue, sessionId(), track(), FirstAsk() (+38 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (52): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), blank(), Filters, GAPS, Has() (+44 more)

### Community 47 - "faNum"
Cohesion: 0.12
Nodes (22): Sheet(), Board, BoardCategory, BoardItem, BoardShelf, AnnounceSheet(), Entry, Group (+14 more)

### Community 48 - "toFaDigits"
Cohesion: 0.12
Nodes (20): metadata, revalidate, SurveysPage(), ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, toFaDigits() (+12 more)

### Community 49 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 50 - "next"
Cohesion: 0.08
Nodes (50): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+42 more)

### Community 51 - "SeasonPicker.tsx"
Cohesion: 0.28
Nodes (5): fa(), LENGTHS, SeasonDraft, SeasonPicker(), seasonThemeName()

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "EngineRoom.tsx"
Cohesion: 0.12
Nodes (27): manifest(), lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT (+19 more)

### Community 55 - "security.ts"
Cohesion: 0.13
Nodes (37): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), dynamic (+29 more)

### Community 56 - "seed.ts"
Cohesion: 0.25
Nodes (13): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), run() (+5 more)

### Community 57 - "seo-round2.test.ts"
Cohesion: 0.13
Nodes (15): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+7 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "ref_vitest"
Cohesion: 0.29
Nodes (4): getMenu, fakeReq(), revalidateSite, runAfterChange()

### Community 60 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.16
Nodes (21): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+13 more)

### Community 64 - "counter/page.tsx"
Cohesion: 0.14
Nodes (24): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+16 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Posts.ts"
Cohesion: 0.09
Nodes (24): formatSlug(), slugField(), normalizeFa(), readingMinutes(), slugify(), articleBlocks, EmbedBlock, FigureBlock (+16 more)

### Community 67 - "ShopWindow.tsx"
Cohesion: 0.26
Nodes (13): glide(), PageMap(), Part, sectionLabel(), Status, FIELDS, Picker(), put() (+5 more)

### Community 68 - "Voices.ts"
Cohesion: 0.12
Nodes (15): auditHooks(), AuditLog, AuditOptions, SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf() (+7 more)

### Community 69 - "access.ts"
Cohesion: 0.13
Nodes (17): allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField(), userOf(), Media (+9 more)

### Community 70 - "site.ts"
Cohesion: 0.10
Nodes (25): GET(), revalidate, GET(), revalidate, robots(), AboutPage(), revalidate, INDEXNOW_KEY (+17 more)

### Community 71 - "Tapes.tsx"
Cohesion: 0.09
Nodes (43): formatDayMonth(), formatDuration(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice (+35 more)

### Community 72 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 73 - "tasks/actions.ts"
Cohesion: 0.16
Nodes (13): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+5 more)

### Community 74 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "faNum"
Cohesion: 0.07
Nodes (45): faNum(), Dropdown(), HOURS, Option, QUARTERS, usePhone(), CategoryEditor(), Arrow() (+37 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.11
Nodes (13): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, member-sessions (abi_member cookie, 180 days) (+5 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "payload.config.ts"
Cohesion: 0.08
Nodes (28): Item, MEALS, AnalyticsEvents, Authors, group, JournalCategories, Tags, GamePasses (+20 more)

### Community 80 - "Tapes.tsx"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 83 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 84 - "jalali.ts"
Cohesion: 0.18
Nodes (22): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+14 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.12
Nodes (17): deviceOf(), dynamic, POST(), ANALYTICS_EVENTS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput (+9 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "views.tsx"
Cohesion: 0.18
Nodes (19): jalaliDayMonth(), toJalali(), TimePick(), BadgesView(), clamp(), Drag, FlavorView(), at() (+11 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "realMenu.data.ts"
Cohesion: 0.20
Nodes (9): main(), up(), REAL_MENU, SYRUP, TASTE, importRealMenu(), Row, ShelfDoc (+1 more)

### Community 91 - "Hall"
Cohesion: 0.14
Nodes (11): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, GAMES (+3 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "counter/page.tsx"
Cohesion: 0.11
Nodes (23): dynamic, metadata, art(), dayLine(), dynamic, HELLO, hourNow(), LINE (+15 more)

### Community 96 - "menu/queries.ts"
Cohesion: 0.09
Nodes (30): SkinPicker(), ChoiceGroupVM, Menu, DietTag, Emblem, EMBLEM_ART, Ingredient, Ink (+22 more)

### Community 98 - "state.ts"
Cohesion: 0.15
Nodes (19): Modes, sectionOfPath(), counterModeNow(), G, guestModeNow(), keysIn(), modesNow(), offKeys() (+11 more)

### Community 99 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 100 - "logout/route.ts"
Cohesion: 0.67
Nodes (3): dynamic, POST(), signOut()

### Community 101 - "[locale]/layout.tsx"
Cohesion: 0.15
Nodes (15): generateMetadata(), SiteLayout(), viewport, isLocale(), websiteJsonLd(), OG_IMAGE, ErrorWatch(), KEPT (+7 more)

### Community 103 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (31): metadata, RecordPage(), TapeCard(), uploadWithProgress(), Cassette(), coil(), CORD_IN, DeskState (+23 more)

### Community 107 - "ErrorWatch.tsx"
Cohesion: 0.60
Nodes (3): metadata, NotFound(), TrackNotFound()

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "demo-voices.ts"
Cohesion: 0.09
Nodes (19): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+11 more)

### Community 110 - "watch.ts"
Cohesion: 0.16
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 111 - "members/me/route.ts"
Cohesion: 0.23
Nodes (15): DELETE(), dynamic, GET(), POST(), dynamic, MePage(), metadata, cleanFa() (+7 more)

### Community 112 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 117 - "@playwright/test"
Cohesion: 0.08
Nodes (13): pages, stamp, OWNED, codes, tag, adminApi(), BASE, isOn() (+5 more)

### Community 118 - "counter/layout.tsx"
Cohesion: 0.13
Nodes (17): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+9 more)

### Community 119 - "کار تیمی (Team workflow guide)"
Cohesion: 0.22
Nodes (8): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), کار تیمی (Team workflow guide), graphify setup (uv tool install graphifyy, graphify hook install merge driver), Shared hot-spot files (coordinate before editing), allowedDevOrigins for phone testing on LAN

### Community 124 - "[locale]/games/page.tsx"
Cohesion: 0.15
Nodes (17): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+9 more)

### Community 125 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 127 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "holds"
Cohesion: 0.15
Nodes (17): SECURE_COOKIES, isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+9 more)

### Community 130 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 132 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 137 - "verify/route.ts"
Cohesion: 0.22
Nodes (11): dynamic, MISSES, SignIn(), send(), verify(), phone(), memberProfileSchema, memberVerifySchema (+3 more)

### Community 138 - "engine.test.ts"
Cohesion: 0.13
Nodes (11): closed, EngineLog, EngineRoom, DEFAULT_MODES, base32(), totpAt(), RFC-6238, RFC-6238 (+3 more)

### Community 158 - "loadEngine"
Cohesion: 0.40
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 160 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 161 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 166 - "engine/server.ts"
Cohesion: 0.23
Nodes (19): logoutAction(), cookieName(), currentSessionId(), getStaff, device(), engineConfigured(), engineOwner(), engineSession() (+11 more)

### Community 167 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 170 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 171 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1052 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **34 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `[locale]/menu/page.tsx`, `Gramophone.tsx`, `SailNav.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `server-only`, `react`, `counter/actions.ts`, `WritingDesk.tsx`, `MyCard.tsx`, `tehranDate`, `[locale]/page.tsx`, `[slug]/page/[n]/page.tsx`, `[locale]/layout.tsx`, `ItemSheet.tsx`, `formatPrice`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `Stats.tsx`, `surveys/queries.ts`, `engine/server.ts`, `relativeUrl`, `doors.ts`, `trayStore.ts`, `SeasonFeature.tsx`, `src/constants.ts`, `MenuDesk.tsx`, `toFaDigits`, `EngineRoom.tsx`, `security.ts`, `web/package.json`, `WaysTable.tsx`, `menu/route.ts`, `counter/page.tsx`, `ShopWindow.tsx`, `site.ts`, `Tapes.tsx`, `faNum`, `next.config.ts`, `(payload)/layout.tsx`, `views.tsx`, `SectionGate.tsx`, `counter/page.tsx`, `state.ts`, `[locale]/layout.tsx`, `serverErrors.ts`, `RecordFlow.tsx`, `ErrorWatch.tsx`, `watch.ts`, `members/me/route.ts`, `counter/layout.tsx`, `[locale]/games/page.tsx`?**
  _High betweenness centrality (0.233) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `[locale]/menu/page.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10707070707070707 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `[locale]/menu/page.tsx`, `Gramophone.tsx`, `Booth.tsx`, `SailNav.tsx`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `HallView.tsx`, `server-only`, `counter/actions.ts`, `PageLoading.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `tehranDate`, `[locale]/page.tsx`, `PricesRoom.tsx`, `[locale]/layout.tsx`, `ItemSheet.tsx`, `formatPrice`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `Stats.tsx`, `tehran.ts`, `trayStore.ts`, `SeasonFeature.tsx`, `SheetSwipe.tsx`, `src/constants.ts`, `MenuDesk.tsx`, `faNum`, `DoozTable.tsx`, `next`, `EngineRoom.tsx`, `seo-round2.test.ts`, `web/package.json`, `WaysTable.tsx`, `counter/page.tsx`, `ShopWindow.tsx`, `Tapes.tsx`, `faNum`, `Insights.tsx`, `(payload)/layout.tsx`, `views.tsx`, `counter/page.tsx`, `menu/queries.ts`, `[locale]/layout.tsx`, `RecordFlow.tsx`, `ErrorWatch.tsx`, `watch.ts`, `SignboardRoom.tsx`, `counter/layout.tsx`, `SeasonLayer.tsx`, `[locale]/games/page.tsx`?**
  _High betweenness centrality (0.159) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08961038961038961 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `[locale]/menu/page.tsx`, `Booth.tsx`, `MusicRoom.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `server-only`, `react`, `counter/actions.ts`, `WritingDesk.tsx`, `tehranDate`, `[locale]/page.tsx`, `home/data.ts`, `PricesRoom.tsx`, `[slug]/page/[n]/page.tsx`, `loadEngine`, `Stats.tsx`, `surveys/queries.ts`, `engine/server.ts`, `relativeUrl`, `doors.ts`, `faNum`, `toFaDigits`, `next`, `security.ts`, `seo-round2.test.ts`, `counter/page.tsx`, `site.ts`, `Tapes.tsx`, `contracts/src/index.ts`, `menu/queries.ts`, `logout/route.ts`, `[locale]/layout.tsx`, `watch.ts`, `members/me/route.ts`, `SignboardRoom.tsx`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._