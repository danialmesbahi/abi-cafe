# Graph Report - Abi Cafe  (2026-11-08)

## Corpus Check
- 559 files · ~337,683 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 93 file(s) not represented in the graph (top: .css 80, (none) 8, .example 2)

## Summary
- 3590 nodes · 10191 edges · 176 communities (130 shown, 46 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 115 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `2aac151f`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- site.ts
- Gramophone.tsx
- Booth.tsx
- instagramFeed.ts
- MusicRoom.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- realMenu.data.ts
- card.ts
- dependencies
- games.ts
- server-only
- Posts.ts
- TableRoom.tsx
- counter/actions.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- tasks/actions.ts
- [locale]/page.tsx
- Surveys.ts
- MenuExperience.tsx
- games/package.json
- persian.ts
- [slug]/page/[n]/page.tsx
- contracts/src/index.ts
- ItemSheet.tsx
- points/actions.ts
- formatPrice
- Hall.ts
- ref_path
- CLAUDE.md (project instructions for Claude)
- scripts
- PhoneCorner.tsx
- Stats.tsx
- instagramFeed.ts
- [locale]/layout.tsx
- react
- Tapes.tsx
- views.tsx
- trayStore.ts
- apps_web_src_modules_counter_components_counter_module
- passes.ts
- RecordFlow.tsx
- MenuDesk.tsx
- TodayBoard.tsx
- state.ts
- DieCard.tsx
- next
- surveys/queries.ts
- contracts/package.json
- compilerOptions
- EngineRoom.tsx
- security.ts
- menu/queries.ts
- ErrorWatch.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- 20261031_015100_v26_cup_layers.ts
- home/data.ts
- web/package.json
- WaysTable.tsx
- tehranDate
- src/constants.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Shell.tsx
- ShopWindow.tsx
- ref_vitest
- engine/sections.ts
- [locale]/menu/page.tsx
- instagram.ts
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
- menu/queries.ts
- اتاق‌ها (staff rooms, one per door)
- jalali.ts
- SailNav.tsx
- (payload)/layout.tsx
- route.tsx
- setup-password.sh
- tokens/package.json
- SailNav.tsx
- Hall.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- keys.ts
- tehran.ts
- migrations/index.ts
- GamesApp.tsx
- instagram-avatar.cjs
- find.ts
- [locale]/layout.tsx
- read.mjs
- Dooz
- config.ts
- AGENTS.md
- menu/[slug]/page.tsx
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- watch.ts
- [locale]/page.tsx
- devDependencies
- SignboardRoom.tsx
- install.sh
- InstagramShelf.tsx
- @playwright/test
- Users.ts
- Architecture doc
- scripts
- SeasonFeature.tsx
- toFaDigits
- session.ts
- Booth
- instagram-avatar-genz.cjs
- ipad.cjs
- sfx.ts
- access.ts
- counter-music.spec.ts
- install-git-hooks.sh
- inkCenter.ts
- members.spec.ts
- cdn-mode.sh
- engine-setup.sh
- Morning daily job (archive board, expire sold-out, roll up stats)
- tables/data.ts
- games.spec.ts
- Never invent café facts (prices, address, hours)
- @payloadcms/db-postgres
- tokens/src/index.ts
- boot.ts
- persianText.ts
- serverErrors.ts
- shot.mjs
- dependencies
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 189 edges
2. `next` - 138 edges
3. `toFaDigits()` - 126 edges
4. `react` - 111 edges
5. `faNum()` - 77 edges
6. `actor()` - 74 edges
7. `say()` - 69 edges
8. `payload` - 46 edges
9. `logRoom()` - 46 edges
10. `@payloadcms/db-postgres` - 44 edges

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

## Communities (176 total, 46 thin omitted)

### Community 0 - "site.ts"
Cohesion: 0.10
Nodes (25): GET(), revalidate, GET(), revalidate, robots(), metadata, revalidate, VoicesPage() (+17 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.13
Nodes (30): RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton(), Tab (+22 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.12
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.06
Nodes (60): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+52 more)

### Community 5 - "members/server.ts"
Cohesion: 0.07
Nodes (48): DELETE(), dynamic, GET(), dynamic, MePage(), metadata, memberCard, Standing (+40 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.11
Nodes (53): getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+45 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (34): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+26 more)

### Community 8 - "realMenu.data.ts"
Cohesion: 0.09
Nodes (21): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, NEW, CupDiagram(), ING (+13 more)

### Community 9 - "card.ts"
Cohesion: 0.07
Nodes (49): getPointsBoard(), CardFields, Drizzle, Found, grantSig(), isLive(), isTaken(), LedgerDoc (+41 more)

### Community 10 - "dependencies"
Cohesion: 0.05
Nodes (41): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+33 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (38): GuestT, HALL_CHANNEL, HallNotice, HallState, Invite, GamePasses, centre(), DoozState (+30 more)

### Community 12 - "server-only"
Cohesion: 0.11
Nodes (33): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+25 more)

### Community 13 - "Posts.ts"
Cohesion: 0.18
Nodes (11): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+3 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.13
Nodes (27): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), TablesBoard, CopyGlyph() (+19 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.11
Nodes (45): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction() (+37 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (19): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+11 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (36): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+28 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.12
Nodes (21): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), ERRORS, MyCard(), Profile() (+13 more)

### Community 20 - "tasks/actions.ts"
Cohesion: 0.10
Nodes (34): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+26 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.23
Nodes (10): HarborHero(), HERO_ART, Daypart, daypartNow(), DAYPARTS, cx(), Key(), MenuKey() (+2 more)

### Community 22 - "Surveys.ts"
Cohesion: 0.15
Nodes (13): formatSlug(), slugField(), normalizeFa(), slugify(), MenuCategories, EMBLEMS, MEALS, FOLLOW_INK (+5 more)

### Community 23 - "MenuExperience.tsx"
Cohesion: 0.06
Nodes (56): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+48 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "persian.ts"
Cohesion: 0.10
Nodes (35): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices (+27 more)

### Community 26 - "[slug]/page/[n]/page.tsx"
Cohesion: 0.12
Nodes (33): AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+25 more)

### Community 27 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (21): deviceOf(), dynamic, POST(), attribute(), QuestionShape, ratingBounds(), analyticsBatchSchema, analyticsEventSchema (+13 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.12
Nodes (24): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), flagOf(), ING, ItemSheet() (+16 more)

### Community 29 - "points/actions.ts"
Cohesion: 0.11
Nodes (34): formatNumber(), cardOf(), findCardAction(), FoundCard, MemberDoc, RULE_LIMITS, saveRulesAction(), slotClash() (+26 more)

### Community 30 - "formatPrice"
Cohesion: 0.15
Nodes (28): formatPrice(), lockScroll(), unlockScroll(), ChoiceGroupVM, ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable (+20 more)

### Community 31 - "Hall.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "ref_path"
Cohesion: 0.06
Nodes (25): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+17 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (12): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+4 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 36 - "Stats.tsx"
Cohesion: 0.08
Nodes (48): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+40 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.15
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "[locale]/layout.tsx"
Cohesion: 0.16
Nodes (16): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), OG_IMAGE, getPriceRange (+8 more)

### Community 39 - "react"
Cohesion: 0.12
Nodes (10): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, fmt, yearFmt (+2 more)

### Community 40 - "Tapes.tsx"
Cohesion: 0.08
Nodes (46): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+38 more)

### Community 41 - "views.tsx"
Cohesion: 0.16
Nodes (17): JALALI_MONTHS, Desk, DeskCategory, BadgesView(), clamp(), Drag, FlavorView(), at() (+9 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "apps_web_src_modules_counter_components_counter_module"
Cohesion: 0.10
Nodes (28): dynamic, LoginPage(), metadata, safeNext(), dynamic, MePage(), metadata, LoginResult (+20 more)

### Community 44 - "passes.ts"
Cohesion: 0.16
Nodes (16): dynamic, GET(), avatarOf(), Claim, claimPass(), currentPass(), GuestPass, guestTicket() (+8 more)

### Community 45 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (38): metadata, RecordPage(), formatDuration(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES (+30 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (52): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), DeskItem, DeskShelf, blank(), Filters (+44 more)

### Community 47 - "TodayBoard.tsx"
Cohesion: 0.10
Nodes (32): tehranDate(), PhotoPicker(), square(), Sheet(), Toast, useToast(), CategoryEditor(), SignView() (+24 more)

### Community 48 - "state.ts"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 49 - "DieCard.tsx"
Cohesion: 0.26
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 50 - "next"
Cohesion: 0.07
Nodes (51): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+43 more)

### Community 51 - "surveys/queries.ts"
Cohesion: 0.19
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "EngineRoom.tsx"
Cohesion: 0.21
Nodes (14): setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf(), Lever() (+6 more)

### Community 55 - "security.ts"
Cohesion: 0.10
Nodes (48): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), dynamic (+40 more)

### Community 56 - "menu/queries.ts"
Cohesion: 0.18
Nodes (12): SkinPicker(), Ink, INKS, FOLLOW_CATEGORY, INK_SKIN, Skin, SKIN_VALUES, SkinDef (+4 more)

### Community 57 - "ErrorWatch.tsx"
Cohesion: 0.47
Nodes (4): metadata, NotFound(), ErrorWatch(), TrackNotFound()

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (16): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "home/data.ts"
Cohesion: 0.13
Nodes (26): daysBetween(), jalaliDayMonth(), toJalali(), getShelf(), idOf(), Pick, SeasonSheet, Shelf (+18 more)

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (26): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+18 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.15
Nodes (20): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+12 more)

### Community 63 - "tehranDate"
Cohesion: 0.11
Nodes (25): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+17 more)

### Community 64 - "src/constants.ts"
Cohesion: 0.09
Nodes (35): flush(), flushTrack(), getSource(), optedOut(), queue, sessionId(), track(), KEPT (+27 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Shell.tsx"
Cohesion: 0.10
Nodes (36): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+28 more)

### Community 67 - "ShopWindow.tsx"
Cohesion: 0.22
Nodes (15): Window, glide(), PageMap(), Part, sectionLabel(), Status, FIELDS, Picker() (+7 more)

### Community 68 - "ref_vitest"
Cohesion: 0.15
Nodes (12): token(), until(), wait(), states, fakeReq(), revalidateSite, runAfterChange(), sign() (+4 more)

### Community 69 - "engine/sections.ts"
Cohesion: 0.13
Nodes (23): manifest(), lockAction(), SwitchResult, COUNTER_MODES, CounterMode, GUEST_MODES, GuestMode, MODE_LABEL (+15 more)

### Community 70 - "[locale]/menu/page.tsx"
Cohesion: 0.24
Nodes (9): MEAL_LABEL, revalidate, ORG_ID, mentions(), Named, storiesForItems(), StoryLink, StoryText (+1 more)

### Community 71 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 72 - "pwa.ts"
Cohesion: 0.28
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 73 - "tasks/actions.ts"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 74 - "qr.ts"
Cohesion: 0.11
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "faNum"
Cohesion: 0.08
Nodes (41): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+33 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.07
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "payload.config.ts"
Cohesion: 0.07
Nodes (29): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+21 more)

### Community 80 - "Tapes.tsx"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "menu/queries.ts"
Cohesion: 0.11
Nodes (23): everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap(), relativeUrl() (+15 more)

### Community 83 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 84 - "jalali.ts"
Cohesion: 0.19
Nodes (21): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+13 more)

### Community 85 - "SailNav.tsx"
Cohesion: 0.17
Nodes (12): useSitePath(), AnalyticsTracker(), setSource(), HeaderShell(), NAV, NavKey, Move, MOVES (+4 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "route.tsx"
Cohesion: 0.16
Nodes (16): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+8 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SailNav.tsx"
Cohesion: 0.24
Nodes (13): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+5 more)

### Community 91 - "Hall.ts"
Cohesion: 0.23
Nodes (4): clear(), Guest, Hall, GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "keys.ts"
Cohesion: 0.11
Nodes (26): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, PersonVM, Door, doorsFor(), fa() (+18 more)

### Community 96 - "tehran.ts"
Cohesion: 0.16
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 98 - "GamesApp.tsx"
Cohesion: 0.13
Nodes (18): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+10 more)

### Community 99 - "instagram-avatar.cjs"
Cohesion: 0.29
Nodes (7): fs, out(), reach(), sharp, svg(), T, whale()

### Community 100 - "find.ts"
Cohesion: 0.13
Nodes (22): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Findable (+14 more)

### Community 101 - "[locale]/layout.tsx"
Cohesion: 0.12
Nodes (21): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+13 more)

### Community 102 - "read.mjs"
Cohesion: 0.19
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 104 - "config.ts"
Cohesion: 0.23
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 107 - "menu/[slug]/page.tsx"
Cohesion: 0.27
Nodes (14): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, ItemPage(), TAG_LABEL, findItem(), itemPath() (+6 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.15
Nodes (18): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+10 more)

### Community 110 - "watch.ts"
Cohesion: 0.14
Nodes (17): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+9 more)

### Community 111 - "[locale]/page.tsx"
Cohesion: 0.21
Nodes (9): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, HomeFlow(), Slotted, SpotlightWall(), getHomePage (+1 more)

### Community 112 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 116 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 117 - "@playwright/test"
Cohesion: 0.10
Nodes (15): pages, OWNED, adminApi(), BASE, isOn(), KEEPER, settled(), ROOMS (+7 more)

### Community 118 - "Users.ts"
Cohesion: 0.11
Nodes (20): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+12 more)

### Community 119 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 121 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 122 - "SeasonFeature.tsx"
Cohesion: 0.18
Nodes (16): SeasonCard(), useNow(), Card(), houseCardClass, seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick (+8 more)

### Community 123 - "toFaDigits"
Cohesion: 0.29
Nodes (8): toFaDigits(), Dropdown(), HOURS, Option, QUARTERS, TimePick(), usePhone(), Pick()

### Community 124 - "session.ts"
Cohesion: 0.11
Nodes (28): getWritingDesk(), idOf(), Sheet, DeskImage, getDesk(), toDeskImage(), CrateRecord, getCrate() (+20 more)

### Community 125 - "Booth"
Cohesion: 0.18
Nodes (14): decideVoiceAction(), STATUSES, voiceDetailsAction(), voicePhotoShownAction(), voiceWordsAction(), Booth(), decide(), moveOn() (+6 more)

### Community 126 - "instagram-avatar-genz.cjs"
Cohesion: 0.20
Nodes (7): { chromium }, designs, fluke(), flukeMark(), fs, subs, T

### Community 127 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "access.ts"
Cohesion: 0.10
Nodes (29): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), isStaff(), nobody(), publishedOrStaff() (+21 more)

### Community 132 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 133 - "members.spec.ts"
Cohesion: 0.47
Nodes (3): getCard(), latin(), readCode()

### Community 137 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 138 - "tables/data.ts"
Cohesion: 0.24
Nodes (11): Table, cachedStates(), forgetTableCodes(), keepStates(), tableStates(), CafeTables, CODE_RE, STATE_LABEL (+3 more)

### Community 144 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 158 - "boot.ts"
Cohesion: 0.17
Nodes (24): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, device(), ensureEngine() (+16 more)

### Community 160 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1127 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **46 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `site.ts`, `Gramophone.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `card.ts`, `server-only`, `TableRoom.tsx`, `counter/actions.ts`, `WritingDesk.tsx`, `MyCard.tsx`, `tasks/actions.ts`, `[locale]/page.tsx`, `MenuExperience.tsx`, `[slug]/page/[n]/page.tsx`, `ItemSheet.tsx`, `points/actions.ts`, `boot.ts`, `formatPrice`, `PhoneCorner.tsx`, `Stats.tsx`, `serverErrors.ts`, `[locale]/layout.tsx`, `react`, `Tapes.tsx`, `views.tsx`, `apps_web_src_modules_counter_components_counter_module`, `passes.ts`, `RecordFlow.tsx`, `MenuDesk.tsx`, `TodayBoard.tsx`, `state.ts`, `DieCard.tsx`, `surveys/queries.ts`, `EngineRoom.tsx`, `security.ts`, `ErrorWatch.tsx`, `web/package.json`, `WaysTable.tsx`, `tehranDate`, `src/constants.ts`, `Shell.tsx`, `ShopWindow.tsx`, `engine/sections.ts`, `[locale]/menu/page.tsx`, `faNum`, `next.config.ts`, `menu/queries.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `route.tsx`, `SailNav.tsx`, `SectionGate.tsx`, `keys.ts`, `GamesApp.tsx`, `[locale]/layout.tsx`, `config.ts`, `menu/[slug]/page.tsx`, `watch.ts`, `[locale]/page.tsx`, `InstagramShelf.tsx`, `SeasonFeature.tsx`, `session.ts`, `Booth`?**
  _High betweenness centrality (0.225) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `site.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09982174688057041 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Gramophone.tsx`, `Booth.tsx`, `MusicRoom.tsx`, `journal/[slug]/page.tsx`, `card.ts`, `games.ts`, `server-only`, `TableRoom.tsx`, `counter/actions.ts`, `WritingDesk.tsx`, `MyCard.tsx`, `tasks/actions.ts`, `[locale]/page.tsx`, `MenuExperience.tsx`, `persian.ts`, `ItemSheet.tsx`, `points/actions.ts`, `formatPrice`, `PhoneCorner.tsx`, `Stats.tsx`, `[locale]/layout.tsx`, `Tapes.tsx`, `views.tsx`, `trayStore.ts`, `apps_web_src_modules_counter_components_counter_module`, `RecordFlow.tsx`, `MenuDesk.tsx`, `TodayBoard.tsx`, `DieCard.tsx`, `EngineRoom.tsx`, `ErrorWatch.tsx`, `home/data.ts`, `web/package.json`, `WaysTable.tsx`, `src/constants.ts`, `Shell.tsx`, `ShopWindow.tsx`, `[locale]/menu/page.tsx`, `faNum`, `Insights.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `SailNav.tsx`, `tehran.ts`, `GamesApp.tsx`, `[locale]/layout.tsx`, `menu/[slug]/page.tsx`, `watch.ts`, `[locale]/page.tsx`, `SignboardRoom.tsx`, `SeasonFeature.tsx`, `toFaDigits`, `session.ts`?**
  _High betweenness centrality (0.146) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `site.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `card.ts`, `tables/data.ts`, `server-only`, `TableRoom.tsx`, `counter/actions.ts`, `WritingDesk.tsx`, `tasks/actions.ts`, `[slug]/page/[n]/page.tsx`, `contracts/src/index.ts`, `points/actions.ts`, `boot.ts`, `Stats.tsx`, `[locale]/layout.tsx`, `Tapes.tsx`, `apps_web_src_modules_counter_components_counter_module`, `passes.ts`, `TodayBoard.tsx`, `next`, `surveys/queries.ts`, `security.ts`, `home/data.ts`, `Shell.tsx`, `[locale]/menu/page.tsx`, `menu/queries.ts`, `keys.ts`, `watch.ts`, `[locale]/page.tsx`, `SignboardRoom.tsx`, `session.ts`, `Booth`?**
  _High betweenness centrality (0.079) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._