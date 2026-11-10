# Graph Report - Abi Cafe  (2026-11-10)

## Corpus Check
- 608 files · ~368,184 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 96 file(s) not represented in the graph (top: .css 83, (none) 8, .example 2)

## Summary
- 3920 nodes · 11369 edges · 196 communities (147 shown, 49 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 122 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c3badcea`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Stats.tsx
- Gramophone.tsx
- Booth.tsx
- instagramFeed.ts
- MusicRoom.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- members.ts
- security.ts
- dependencies
- HallView.tsx
- server-only
- menu/actions.ts
- TableRoom.tsx
- payload.config.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- RecordFlow.tsx
- notes.ts
- [locale]/page.tsx
- Posts.ts
- site.ts
- games/package.json
- PricesRoom.tsx
- apps_web_src_payload_types
- members/me/route.ts
- ItemSheet.tsx
- MenuExperience.tsx
- formatPrice
- Hall.ts
- instagram-avatar.cjs
- CLAUDE.md (project instructions for Claude)
- scripts
- src/constants.ts
- tags.ts
- instagramFeed.ts
- counter/layout.tsx
- counter/page.tsx
- Voices.ts
- contracts/src/index.ts
- trayStore.ts
- counter/actions.ts
- SeasonFeature.tsx
- views.tsx
- MenuDesk.tsx
- TodayBoard.tsx
- getMenu
- keys.ts
- next
- ShopWindow.tsx
- contracts/package.json
- compilerOptions
- HomeInstall.tsx
- menu/queries.ts
- session.ts
- counter/actions.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- 20261031_015100_v26_cup_layers.ts
- ranks.ts
- web/package.json
- EngineRoom.tsx
- tehranDate
- PhoneCorner.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Shell.tsx
- season.ts
- read.mjs
- TabSettings.tsx
- instagram.ts
- menu/[slug]/page.tsx
- sitting.ts
- README.md
- qr.ts
- update.sh
- Composer.tsx
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- json
- Tapes.tsx
- next.config.ts
- surveys/queries.ts
- اتاق‌ها (staff rooms, one per door)
- llms.ts
- SailNav.tsx
- (payload)/layout.tsx
- jalali.ts
- setup-password.sh
- tokens/package.json
- SiteFooter.tsx
- Hall.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- call-voices.mjs
- [locale]/menu/page.tsx
- games.ts
- passes.ts
- EngineRoom.tsx
- engine/server.ts
- toFaDigits
- pwa.ts
- gameToken.ts
- AGENTS.md
- HourPicks.tsx
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- Booth
- members/collections.ts
- [locale]/games/page.tsx
- SignboardRoom.tsx
- install.sh
- WaysTable.tsx
- @playwright/test
- engine/page.tsx
- Architecture doc
- persian.ts
- DoozTable.tsx
- games.spec.ts
- theme.ts
- points/actions.ts
- ipad.cjs
- instagram-avatar-genz.cjs
- [locale]/layout.tsx
- sfx.ts
- cardCode.ts
- 20261110_140000_v39_dinner_items.ts
- install-git-hooks.sh
- inkCenter.ts
- demo-voices.ts
- cdn-mode.sh
- engine-setup.sh
- RichText.tsx
- InstagramShelf.tsx
- tables/limits.ts
- holds
- DieCard.tsx
- card.ts
- season.spec.ts
- counter-music.spec.ts
- engine.spec.ts
- Shelves.tsx
- card/shape.ts
- SheetSwipe.tsx
- persianText.ts
- kit.tsx
- Postmark.tsx
- migrations/index.ts
- qrcode
- @payloadcms/db-postgres
- app-icon.cjs
- serverErrors.ts
- scripts
- tokens/src/index.ts
- devDependencies
- voice.spec.ts
- SeasonLayer.tsx
- Never invent café facts (prices, address, hours)
- members.spec.ts
- shot.mjs
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 212 edges
2. `toFaDigits()` - 149 edges
3. `next` - 141 edges
4. `react` - 123 edges
5. `actor()` - 78 edges
6. `faNum()` - 77 edges
7. `say()` - 73 edges
8. `@payloadcms/db-postgres` - 54 edges
9. `logRoom()` - 49 edges
10. `payload` - 48 edges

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

## Communities (196 total, 49 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.05
Nodes (70): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+62 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.07
Nodes (53): formatDuration(), eraseVoiceAction(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details (+45 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (43): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction(), TONES (+35 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (30): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+22 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.14
Nodes (45): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), Story, getStoryBody(), deleteCategoryAction() (+37 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (26): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar() (+18 more)

### Community 8 - "members.ts"
Cohesion: 0.10
Nodes (27): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), ErrorLine(), ERRORS, MyCard() (+19 more)

### Community 9 - "security.ts"
Cohesion: 0.12
Nodes (34): deviceOf(), dynamic, POST(), dynamic, POST(), dynamic, POST(), dynamic (+26 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.13
Nodes (22): Invite, GuestPass, GameGlyph(), clock, CLOSED, Countdown(), dayKey, HallView() (+14 more)

### Community 12 - "server-only"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 13 - "menu/actions.ts"
Cohesion: 0.09
Nodes (31): CategoryDraft, CategoryDraftInput, first(), Flags, ItemDraft, ItemDraftInput, money, reorderCategoriesAction() (+23 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.15
Nodes (19): CopyGlyph(), dayOf(), Dossier(), block(), rename(), Filter, FILTERS, icon (+11 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.08
Nodes (40): guardFields(), AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog (+32 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (19): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+11 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (30): saveStoryAction(), Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText() (+22 more)

### Community 19 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (27): metadata, RecordPage(), uploadWithProgress(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+19 more)

### Community 20 - "notes.ts"
Cohesion: 0.12
Nodes (26): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+18 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.11
Nodes (22): generateMetadata(), HomePage(), revalidate, SeasonPick, EMBLEM_ART, HarborHero(), HERO_ART, HomeFlow() (+14 more)

### Community 22 - "Posts.ts"
Cohesion: 0.09
Nodes (23): formatSlug(), slugField(), normalizeFa(), readingMinutes(), toLatinDigits(), slugify(), articleBlocks, EmbedBlock (+15 more)

### Community 23 - "site.ts"
Cohesion: 0.10
Nodes (22): robots(), AboutPage(), revalidate, metadata, revalidate, VoicesPage(), INDEXNOW_KEY, pending (+14 more)

### Community 24 - "games/package.json"
Cohesion: 0.08
Nodes (27): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, @colyseus/sdk (+19 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.08
Nodes (38): roomScrollBack(), roomScrollTo(), roomScrollY(), pickMeal(), PriceBook, PriceLine, PriceLog, PriceShelf (+30 more)

### Community 26 - "apps_web_src_payload_types"
Cohesion: 0.14
Nodes (28): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+20 more)

### Community 27 - "members/me/route.ts"
Cohesion: 0.17
Nodes (24): POST(), dynamic, GET(), DELETE(), dynamic, GET(), PATCH(), POST() (+16 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (29): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), flagOf(), ING, ItemSheet() (+21 more)

### Community 29 - "MenuExperience.tsx"
Cohesion: 0.07
Nodes (53): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+45 more)

### Community 30 - "formatPrice"
Cohesion: 0.17
Nodes (26): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+18 more)

### Community 31 - "Hall.ts"
Cohesion: 0.15
Nodes (12): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+4 more)

### Community 32 - "instagram-avatar.cjs"
Cohesion: 0.29
Nodes (7): fs, out(), reach(), sharp, svg(), T, whale()

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.20
Nodes (10): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns, کار تیمی (Team workflow guide) (+2 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "src/constants.ts"
Cohesion: 0.07
Nodes (48): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+40 more)

### Community 36 - "tags.ts"
Cohesion: 0.13
Nodes (28): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile() (+20 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "counter/layout.tsx"
Cohesion: 0.11
Nodes (22): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+14 more)

### Community 39 - "counter/page.tsx"
Cohesion: 0.11
Nodes (25): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+17 more)

### Community 40 - "Voices.ts"
Cohesion: 0.16
Nodes (12): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+4 more)

### Community 41 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (18): dynamic, MISSES, dynamic, MISSES, POST(), overLimit(), analyticsBatchSchema, analyticsEventSchema (+10 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "counter/actions.ts"
Cohesion: 0.14
Nodes (18): dynamic, MePage(), metadata, Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon() (+10 more)

### Community 44 - "SeasonFeature.tsx"
Cohesion: 0.29
Nodes (10): Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), seasonRowClass, two(), useDepth(), useNow() (+2 more)

### Community 45 - "views.tsx"
Cohesion: 0.12
Nodes (22): Dropdown(), HOURS, Option, QUARTERS, TimePick(), usePhone(), Pick(), BadgesView() (+14 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (48): faMoney(), Desk, DeskCategory, Filters, GAPS, Has(), HasIcon, ING (+40 more)

### Community 47 - "TodayBoard.tsx"
Cohesion: 0.09
Nodes (31): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Board (+23 more)

### Community 48 - "getMenu"
Cohesion: 0.24
Nodes (9): config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy(), withSessionHeaders() (+1 more)

### Community 49 - "keys.ts"
Cohesion: 0.08
Nodes (44): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, Face() (+36 more)

### Community 50 - "next"
Cohesion: 0.07
Nodes (51): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, MenuRoom() (+43 more)

### Community 51 - "ShopWindow.tsx"
Cohesion: 0.14
Nodes (24): daysBetween(), getShelf(), idOf(), Pick, SeasonSheet, Shelf, thumb(), Window (+16 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "HomeInstall.tsx"
Cohesion: 0.18
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 55 - "menu/queries.ts"
Cohesion: 0.09
Nodes (25): NEW, ChoiceGroupVM, TAG_LABEL, DIET_TAGS, DietTag, Emblem, EMBLEMS, HOUR_RE (+17 more)

### Community 56 - "session.ts"
Cohesion: 0.14
Nodes (25): dynamic, JournalRoom(), metadata, asMedia(), MediaLike, ORIGIN, relativeUrl(), getWritingDesk() (+17 more)

### Community 57 - "counter/actions.ts"
Cohesion: 0.16
Nodes (26): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+18 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.14
Nodes (23): «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), DailyStats (nightly rollup of raw events), در آبی (blue door login) (+15 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "ranks.ts"
Cohesion: 0.13
Nodes (33): fromJalali(), addDays(), DEFAULT_MISSIONS, DEFAULT_RULES, earnedTier(), fallsOn(), firstOfNextMonth(), keepOf() (+25 more)

### Community 61 - "web/package.json"
Cohesion: 0.06
Nodes (29): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+21 more)

### Community 62 - "EngineRoom.tsx"
Cohesion: 0.17
Nodes (19): manifest(), bootEngine(), forcedOff(), withCeiling(), CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode (+11 more)

### Community 63 - "tehranDate"
Cohesion: 0.11
Nodes (25): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+17 more)

### Community 64 - "PhoneCorner.tsx"
Cohesion: 0.07
Nodes (59): formatDayMonth(), Browse(), Finding, RowFace(), START, BODY, cord(), CORD_DOWN (+51 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Shell.tsx"
Cohesion: 0.21
Nodes (18): dynamic, LoginPage(), metadata, safeNext(), useBadges(), Now, nowInTehran(), SLIM_COOKIE (+10 more)

### Community 67 - "season.ts"
Cohesion: 0.21
Nodes (20): JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), toJalali(), fa(), LENGTHS, SeasonDraft, SeasonPicker() (+12 more)

### Community 68 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 69 - "TabSettings.tsx"
Cohesion: 0.11
Nodes (24): setChoice(), Digits(), openPhoto(), PhotoCrop(), Source, FaceGrid(), ProfileForm(), save() (+16 more)

### Community 70 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 71 - "menu/[slug]/page.tsx"
Cohesion: 0.37
Nodes (11): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, ItemPage(), findItem(), itemPath(), MEAL_LABEL (+3 more)

### Community 72 - "sitting.ts"
Cohesion: 0.18
Nodes (14): dynamic, POST(), dynamic, GET(), PURPOSES, b64(), issueFormToken(), openSeal() (+6 more)

### Community 73 - "README.md"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 74 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "Composer.tsx"
Cohesion: 0.09
Nodes (39): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+31 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.07
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "json"
Cohesion: 0.12
Nodes (32): dynamic, GET(), dynamic, POST(), dynamic, POST(), dynamic, GET() (+24 more)

### Community 80 - "Tapes.tsx"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "surveys/queries.ts"
Cohesion: 0.20
Nodes (12): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+4 more)

### Community 83 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.15
Nodes (12): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 84 - "llms.ts"
Cohesion: 0.20
Nodes (11): GET(), revalidate, GET(), revalidate, NOT_TO_CONFUSE, TYPED_NAMES, hoursLine(), llmsText() (+3 more)

### Community 85 - "SailNav.tsx"
Cohesion: 0.17
Nodes (12): useSitePath(), AnalyticsTracker(), setSource(), HeaderShell(), NAV, NavKey, Move, MOVES (+4 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "jalali.ts"
Cohesion: 0.39
Nodes (11): BREAKS, d2g(), d2j(), div(), g2d(), isLeapJalali(), j2d(), jalCal() (+3 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SiteFooter.tsx"
Cohesion: 0.24
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 91 - "Hall.ts"
Cohesion: 0.16
Nodes (9): clear(), Guest, GuestT, Hall, HallState, GAMES, isReadyGame(), GuestClaims (+1 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "call-voices.mjs"
Cohesion: 0.18
Nodes (10): envFile, [model = 'gemini-3.8-flash-tts', voice = 'Zephyr'], ones, out, root, tables(), takes, tens (+2 more)

### Community 96 - "[locale]/menu/page.tsx"
Cohesion: 0.17
Nodes (20): asset(), Card, cardFor(), drawable(), GET(), Words(), MEAL_LABEL, MenuPage() (+12 more)

### Community 97 - "games.ts"
Cohesion: 0.15
Nodes (17): claim(), Door(), go(), ERRORS, Naming(), AVATARS, AvatarSlug, avatarSrc() (+9 more)

### Community 98 - "passes.ts"
Cohesion: 0.16
Nodes (18): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+10 more)

### Community 100 - "EngineRoom.tsx"
Cohesion: 0.13
Nodes (22): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+14 more)

### Community 101 - "engine/server.ts"
Cohesion: 0.16
Nodes (23): currentSessionId(), storedModes(), cleanModes(), device(), engineConfigured(), ensureEngine(), guestMode(), loadEngine() (+15 more)

### Community 102 - "toFaDigits"
Cohesion: 0.07
Nodes (55): Loading(), LedgerLine, AboutTarget, CardAbout(), CardFront(), Ceremony(), story(), load() (+47 more)

### Community 103 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 104 - "gameToken.ts"
Cohesion: 0.27
Nodes (7): token(), until(), wait(), gamesSecret(), sign(), signGuestToken(), verifyGuestToken()

### Community 107 - "HourPicks.tsx"
Cohesion: 0.21
Nodes (6): HourGlyph(), HourPicks(), Daypart, LAYERS, TABLE_CUP, ChalkNote()

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.14
Nodes (19): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+11 more)

### Community 110 - "Booth"
Cohesion: 0.16
Nodes (15): decideVoiceAction(), STATUSES, voiceDetailsAction(), voicePhotoShownAction(), voiceWordsAction(), Booth(), decide(), moveOn() (+7 more)

### Community 111 - "members/collections.ts"
Cohesion: 0.17
Nodes (10): CardRulesGlobal, group, hidden(), MemberCodes, memberCollections, MemberPhotos, MemberPoints, MemberPrintRequests (+2 more)

### Community 112 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+29 more)

### Community 116 - "WaysTable.tsx"
Cohesion: 0.14
Nodes (21): FirstAsk(), HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS (+13 more)

### Community 117 - "@playwright/test"
Cohesion: 0.22
Nodes (5): pages, adminApi(), isOn(), settled(), @playwright/test

### Community 118 - "engine/page.tsx"
Cohesion: 0.15
Nodes (17): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+9 more)

### Community 119 - "Architecture doc"
Cohesion: 0.24
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 120 - "persian.ts"
Cohesion: 0.29
Nodes (5): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday

### Community 121 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 122 - "games.spec.ts"
Cohesion: 0.18
Nodes (4): codes, phone(), tag, @axe-core/playwright

### Community 123 - "theme.ts"
Cohesion: 0.25
Nodes (8): applyMode(), MODE_BAR, MODE_CHOICES, MODE_KEY, MODE_SCRIPT, ModeChoice, resolve(), ThemeMode()

### Community 124 - "points/actions.ts"
Cohesion: 0.13
Nodes (35): formatNumber(), cardOf(), findCardAction(), FoundCard, MemberDoc, renewCardAction(), RULE_LIMITS, saveRulesAction() (+27 more)

### Community 125 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 126 - "instagram-avatar-genz.cjs"
Cohesion: 0.20
Nodes (7): { chromium }, designs, fluke(), flukeMark(), fs, subs, T

### Community 127 - "[locale]/layout.tsx"
Cohesion: 0.11
Nodes (21): generateMetadata(), SiteLayout(), viewport, defaultLocale, isLocale(), Locale, localeMeta, locales (+13 more)

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "cardCode.ts"
Cohesion: 0.28
Nodes (12): up(), CardFields, isTaken(), withCardCode(), withNumber(), cardCodeKey(), issueCardCode(), newCardCode() (+4 more)

### Community 130 - "20261110_140000_v39_dinner_items.ts"
Cohesion: 0.20
Nodes (5): DRAWN, addDinnerItems(), ITEMS, REPRICE, up()

### Community 132 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 133 - "demo-voices.ts"
Cohesion: 0.13
Nodes (14): Item, MEALS, Demo, DEMOS, dirname, hum(), ref(), run() (+6 more)

### Community 137 - "RichText.tsx"
Cohesion: 0.24
Nodes (8): Embed(), parseEmbed(), Provider, BlockNode, converters(), FigureFields, GalleryFields, QAFields

### Community 138 - "InstagramShelf.tsx"
Cohesion: 0.27
Nodes (11): toFaDigits(), Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play() (+3 more)

### Community 139 - "tables/limits.ts"
Cohesion: 0.05
Nodes (45): ago(), CallAlerts(), sleep(), Voice, Drizzle, getTables(), qrSvg(), Row (+37 more)

### Community 140 - "holds"
Cohesion: 0.14
Nodes (18): SECURE_COOKIES, isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+10 more)

### Community 142 - "DieCard.tsx"
Cohesion: 0.29
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 143 - "card.ts"
Cohesion: 0.07
Nodes (52): dynamic, MePage(), metadata, TAB_IDS, tehranDate(), Doc, getPointsBoard(), PointsBoard (+44 more)

### Community 144 - "season.spec.ts"
Cohesion: 0.27
Nodes (9): addMonths(), monthsRange(), MONTH_THEMES, lastYear, MORE, now, OFF, setSeason() (+1 more)

### Community 147 - "engine.spec.ts"
Cohesion: 0.16
Nodes (4): OWNED, BASE, KEEPER, ROOMS

### Community 148 - "Shelves.tsx"
Cohesion: 0.31
Nodes (8): deleteShelfAction(), DeskItem, DeskShelf, fresh(), newOption(), ShelvesView(), pick(), remove()

### Community 150 - "card/shape.ts"
Cohesion: 0.33
Nodes (8): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord()

### Community 151 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 152 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 153 - "kit.tsx"
Cohesion: 0.24
Nodes (10): ExitIcon(), Leave(), LogoutKey(), PhotoPicker(), square(), Sheet(), Toast, useDialog() (+2 more)

### Community 158 - "qrcode"
Cohesion: 0.40
Nodes (3): qrcode, bytes, require

### Community 162 - "app-icon.cjs"
Cohesion: 0.22
Nodes (6): brand, fs, out, path, sharp, waves

### Community 166 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 167 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 169 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 173 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 182 - "members.spec.ts"
Cohesion: 0.32
Nodes (3): axe(), getCard(), latin()

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1206 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **49 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Stats.tsx`, `Gramophone.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `members.ts`, `security.ts`, `InstagramShelf.tsx`, `server-only`, `menu/actions.ts`, `TableRoom.tsx`, `card.ts`, `DieCard.tsx`, `WritingDesk.tsx`, `RecordFlow.tsx`, `notes.ts`, `[locale]/page.tsx`, `site.ts`, `kit.tsx`, `apps_web_src_payload_types`, `ItemSheet.tsx`, `MenuExperience.tsx`, `formatPrice`, `src/constants.ts`, `serverErrors.ts`, `counter/layout.tsx`, `counter/page.tsx`, `counter/actions.ts`, `SeasonFeature.tsx`, `views.tsx`, `MenuDesk.tsx`, `getMenu`, `keys.ts`, `ShopWindow.tsx`, `menu/queries.ts`, `session.ts`, `counter/actions.ts`, `web/package.json`, `EngineRoom.tsx`, `tehranDate`, `PhoneCorner.tsx`, `Shell.tsx`, `TabSettings.tsx`, `menu/[slug]/page.tsx`, `sitting.ts`, `Composer.tsx`, `next.config.ts`, `surveys/queries.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `SectionGate.tsx`, `[locale]/menu/page.tsx`, `passes.ts`, `EngineRoom.tsx`, `engine/server.ts`, `toFaDigits`, `HourPicks.tsx`, `Booth`, `[locale]/games/page.tsx`, `WaysTable.tsx`, `engine/page.tsx`, `points/actions.ts`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.211) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Stats.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.05154320987654321 - nodes in this community are weakly interconnected._
- **Why does `react` connect `counter/actions.ts` to `Stats.tsx`, `Gramophone.tsx`, `Booth.tsx`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `members.ts`, `RichText.tsx`, `tables/limits.ts`, `server-only`, `HallView.tsx`, `TableRoom.tsx`, `DieCard.tsx`, `WritingDesk.tsx`, `RecordFlow.tsx`, `notes.ts`, `Shelves.tsx`, `[locale]/page.tsx`, `SheetSwipe.tsx`, `kit.tsx`, `PricesRoom.tsx`, `Postmark.tsx`, `ItemSheet.tsx`, `MenuExperience.tsx`, `formatPrice`, `src/constants.ts`, `counter/layout.tsx`, `trayStore.ts`, `SeasonFeature.tsx`, `views.tsx`, `MenuDesk.tsx`, `TodayBoard.tsx`, `SeasonLayer.tsx`, `keys.ts`, `ShopWindow.tsx`, `HomeInstall.tsx`, `session.ts`, `web/package.json`, `PhoneCorner.tsx`, `Shell.tsx`, `Brand.tsx`, `TabSettings.tsx`, `menu/[slug]/page.tsx`, `Composer.tsx`, `Insights.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `games.ts`, `EngineRoom.tsx`, `toFaDigits`, `HourPicks.tsx`, `SignboardRoom.tsx`, `WaysTable.tsx`, `engine/page.tsx`, `DoozTable.tsx`, `theme.ts`, `points/actions.ts`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.116) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `@payloadcms/db-postgres` connect `@payloadcms/db-postgres` to `Stats.tsx`, `cardCode.ts`, `20261110_140000_v39_dinner_items.ts`, `tables/limits.ts`, `card.ts`, `payload.config.ts`, `20261006_192307_v12_voice_moods.ts`, `20260929_223055_initial.ts`, `20261006_233000_v13_game_passes.ts`, `migrations/index.ts`, `20260930_015645_v2_music.ts`, `20261001_224607_v3_staff_keys.ts`, `20261101_002201_v27a_tables_key.ts`, `20261004_151351_v7_voice_photos.ts`, `20261004_164725_v8_staff_photos.ts`, `20261005_022113_v10_about_faq.ts`, `20261108_164101_v32_seen_tier.ts`, `20261013_041521_v16_staff_notes.ts`, `20261013_041522_v17_tasks_key.ts`, `20261013_055625_v19_watch_events.ts`, `20261017_221037_v22_instagram_abicafebar.ts`, `20261031_015029_v26a_cup_ingredients.ts`, `20261101_002200_v27_cafe_tables.ts`, `20261102_233138_v28a_drink_ingredients.ts`, `20261108_142916_v30_member_points.ts`, `menu/queries.ts`, `20261110_105248_v38_tax_percent.ts`, `20261013_053221_v18_engine_room.ts`, `20261031_015100_v26_cup_layers.ts`, `20261017_162618_v22_track_duration.ts`, `20261020_225353_v23_card_skins.ts`, `web/package.json`, `20261028_010023_v24_voice_photo_shown.ts`, `20261108_142917_v30a_points_key.ts`, `20261108_170451_v33_table_calls.ts`, `20261108_173557_v34_urgent_call.ts`, `20261109_175952_member_theme.ts`, `Insights.tsx`, `20261002_131854_v4_counter_rooms.ts`, `seed.ts`, `engine/page.tsx`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._