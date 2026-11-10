# Graph Report - Abi Cafe  (2026-11-10)

## Corpus Check
- 601 files · ~364,487 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 96 file(s) not represented in the graph (top: .css 83, (none) 8, .example 2)

## Summary
- 3893 nodes · 11280 edges · 194 communities (147 shown, 47 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 122 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `275c9d59`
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
- react
- security.ts
- dependencies
- HallView.tsx
- server-only
- [locale]/menu/page.tsx
- TableRoom.tsx
- persian.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- src/constants.ts
- notes.ts
- [locale]/page.tsx
- Surveys.ts
- games.spec.ts
- games/package.json
- PricesRoom.tsx
- apps_web_src_payload_types
- card.ts
- ItemSheet.tsx
- MenuExperience.tsx
- formatPrice
- Hall.ts
- ref_path
- CLAUDE.md (project instructions for Claude)
- scripts
- ref_path
- reports/data.ts
- instagramFeed.ts
- counter/layout.tsx
- Shell.tsx
- menu/queries.ts
- contracts/src/index.ts
- trayStore.ts
- counter/actions.ts
- tags.ts
- FlavorMap.tsx
- MenuDesk.tsx
- faNum
- getMenu
- session.ts
- next
- ShopWindow.tsx
- contracts/package.json
- compilerOptions
- HomeInstall.tsx
- MenuDesk.tsx
- PhoneCorner.tsx
- counter/actions.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- 20261031_015100_v26_cup_layers.ts
- reports/data.ts
- web/package.json
- EngineRoom.tsx
- tehranDate
- PhoneCorner.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Users.ts
- home/data.ts
- read.mjs
- engine/server.ts
- calls.ts
- qrcode
- sms.ts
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
- jsonld.tsx
- SailNav.tsx
- (payload)/layout.tsx
- engine/sections.ts
- setup-password.sh
- tokens/package.json
- SiteFooter.tsx
- Hall.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- TableBell.tsx
- route.tsx
- games.ts
- passes.ts
- @payloadcms/db-postgres
- CallAlerts.tsx
- boot.ts
- ProfileHome.tsx
- pwa.ts
- find.ts
- AGENTS.md
- SeasonFeature.tsx
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- SurveyResults.tsx
- members/collections.ts
- [locale]/games/page.tsx
- SignboardRoom.tsx
- install.sh
- WaysTable.tsx
- @playwright/test
- engine/page.tsx
- Architecture doc
- gameToken.ts
- site.ts
- WeekBars
- call-voices.mjs
- points/actions.ts
- SheetSwipe.tsx
- instagram-avatar-genz.cjs
- [locale]/layout.tsx
- sfx.ts
- payload.config.ts
- [locale]/layout.tsx
- install-git-hooks.sh
- inkCenter.ts
- import-music.ts
- cdn-mode.sh
- engine-setup.sh
- jalali.ts
- RichText.tsx
- ref_vitest
- Voices.ts
- theme.ts
- cardCode.ts
- useHall.ts
- migrations/index.ts
- StaffNotes.ts
- MyCard.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- voice.spec.ts
- Morning daily job (archive board, expire sold-out, roll up stats)
- InstagramShelf.tsx
- persianText.ts
- HeldPage.tsx
- Postmark.tsx
- Never invent café facts (prices, address, hours)
- instagram.ts
- tokens/src/index.ts
- serverErrors.ts
- scripts
- RecordFlow.tsx
- members.spec.ts
- devDependencies
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 212 edges
2. `toFaDigits()` - 148 edges
3. `next` - 141 edges
4. `react` - 123 edges
5. `actor()` - 78 edges
6. `faNum()` - 77 edges
7. `say()` - 73 edges
8. `@payloadcms/db-postgres` - 52 edges
9. `logRoom()` - 49 edges
10. `payload` - 47 edges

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

## Communities (194 total, 47 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.07
Nodes (52): formatDuration(), len(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details (+44 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.09
Nodes (36): addRecordAction(), clean(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction(), Cover(), Deck() (+28 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (34): dynamic, POST(), CardFields, isTaken(), renewCode(), withCardCode(), withNumber(), codeHashOf() (+26 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.11
Nodes (52): getPayloadClient, saveWindowAction(), deleteStoryAction(), deleteCategoryAction(), deleteItemAction(), first(), saveCategoryAction(), saveItemAction() (+44 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (27): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar() (+19 more)

### Community 8 - "react"
Cohesion: 0.06
Nodes (48): setChoice(), announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CharacterFace(), CodeSheet() (+40 more)

### Community 9 - "security.ts"
Cohesion: 0.10
Nodes (31): dynamic, dynamic, POST(), dynamic, GET(), PURPOSES, downsample(), dynamic (+23 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.16
Nodes (20): centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO(), MarkX() (+12 more)

### Community 12 - "server-only"
Cohesion: 0.12
Nodes (31): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+23 more)

### Community 13 - "[locale]/menu/page.tsx"
Cohesion: 0.11
Nodes (20): AboutPage(), generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL, revalidate (+12 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.07
Nodes (40): setCallDutyAction(), CallDutySheet(), Table, TablesBoard, CopyGlyph(), dayOf(), Dossier(), block() (+32 more)

### Community 15 - "persian.ts"
Cohesion: 0.23
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), toLatinDigits(), weekday (+2 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (19): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+11 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (39): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+31 more)

### Community 19 - "src/constants.ts"
Cohesion: 0.07
Nodes (52): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+44 more)

### Community 20 - "notes.ts"
Cohesion: 0.10
Nodes (28): dynamic, metadata, TasksPage(), Body(), ForYou(), mark(), markNoteAction(), Kind (+20 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.14
Nodes (19): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, getRecords(), HarborHero(), HERO_ART, HomeFlow() (+11 more)

### Community 22 - "Surveys.ts"
Cohesion: 0.19
Nodes (9): formatSlug(), slugField(), MenuCategories, SKINS, common, options, questionBlocks, surveyResultsAccess (+1 more)

### Community 23 - "games.spec.ts"
Cohesion: 0.29
Nodes (4): send(), codes, phone(), tag

### Community 24 - "games/package.json"
Cohesion: 0.07
Nodes (28): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, @colyseus/sdk (+20 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (34): PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices, roundTo() (+26 more)

### Community 26 - "apps_web_src_payload_types"
Cohesion: 0.19
Nodes (20): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, JournalPage() (+12 more)

### Community 27 - "card.ts"
Cohesion: 0.06
Nodes (79): fromJalali(), tehranDate(), Doc, getPointsBoard(), PointsBoard, Stamp, activityOf(), Drizzle (+71 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (35): Steam(), useDragRail(), ItemPage(), TAG_LABEL, ArrowIcon(), CheckIcon(), CupTile(), flagOf() (+27 more)

### Community 29 - "MenuExperience.tsx"
Cohesion: 0.08
Nodes (39): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, DAYPART (+31 more)

### Community 30 - "formatPrice"
Cohesion: 0.15
Nodes (24): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+16 more)

### Community 31 - "Hall.ts"
Cohesion: 0.14
Nodes (13): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+5 more)

### Community 32 - "ref_path"
Cohesion: 0.10
Nodes (14): DRAWN, brand, fs, out, path, sharp, waves, fs (+6 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (12): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+4 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "ref_path"
Cohesion: 0.07
Nodes (22): Demo, DEMOS, dirname, hum(), ref(), run(), vite-tsconfig-paths, args (+14 more)

### Community 36 - "reports/data.ts"
Cohesion: 0.19
Nodes (17): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+9 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (23): GET(), cleanFa(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed (+15 more)

### Community 38 - "counter/layout.tsx"
Cohesion: 0.13
Nodes (17): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+9 more)

### Community 39 - "Shell.tsx"
Cohesion: 0.08
Nodes (51): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+43 more)

### Community 40 - "menu/queries.ts"
Cohesion: 0.08
Nodes (32): NEW, ChoiceGroupVM, Menu, DIET_TAGS, DietTag, EMBLEMS, HOUR_RE, Ingredient (+24 more)

### Community 41 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (27): deviceOf(), dynamic, POST(), dynamic, dynamic, MISSES, dynamic, overLimit() (+19 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "counter/actions.ts"
Cohesion: 0.12
Nodes (22): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, Eye(), JsFlag() (+14 more)

### Community 44 - "tags.ts"
Cohesion: 0.13
Nodes (28): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile() (+20 more)

### Community 45 - "FlavorMap.tsx"
Cohesion: 0.10
Nodes (23): Pick, Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks() (+15 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (59): CategoryDraft, CategoryDraftInput, deleteShelfAction(), Flags, ItemDraft, ItemDraftInput, money, reorderCategoriesAction() (+51 more)

### Community 47 - "faNum"
Cohesion: 0.13
Nodes (23): setAnnouncementAction(), setOptionOutAction(), setOutAction(), setSpecialAction(), Board, BoardItem, AnnounceSheet(), Entry (+15 more)

### Community 48 - "getMenu"
Cohesion: 0.26
Nodes (11): sectionOfPath(), guestModeNow(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL (+3 more)

### Community 49 - "session.ts"
Cohesion: 0.11
Nodes (28): dynamic, MenuRoom(), metadata, asMedia(), MediaLike, ORIGIN, relativeUrl(), Sheet (+20 more)

### Community 50 - "next"
Cohesion: 0.06
Nodes (57): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+49 more)

### Community 51 - "ShopWindow.tsx"
Cohesion: 0.11
Nodes (26): getShelf(), idOf(), Pick, SeasonSheet, Shelf, thumb(), Window, glide() (+18 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "HomeInstall.tsx"
Cohesion: 0.19
Nodes (10): clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs, subscribe() (+2 more)

### Community 55 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (36): faMoney(), DeskShelf, Filters, GAPS, Has(), HasIcon, ING, INK_HEX (+28 more)

### Community 56 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 57 - "counter/actions.ts"
Cohesion: 0.08
Nodes (58): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), changePasswordAction() (+50 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (16): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "reports/data.ts"
Cohesion: 0.12
Nodes (23): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+15 more)

### Community 61 - "web/package.json"
Cohesion: 0.08
Nodes (23): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+15 more)

### Community 62 - "EngineRoom.tsx"
Cohesion: 0.15
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

### Community 63 - "tehranDate"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "PhoneCorner.tsx"
Cohesion: 0.09
Nodes (44): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+36 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Users.ts"
Cohesion: 0.11
Nodes (19): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit, Posts (+11 more)

### Community 67 - "home/data.ts"
Cohesion: 0.15
Nodes (29): addMonths(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), monthsRange(), toJalali(), fa(), LENGTHS (+21 more)

### Community 68 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 69 - "engine/server.ts"
Cohesion: 0.23
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 70 - "calls.ts"
Cohesion: 0.13
Nodes (28): dynamic, GET(), dynamic, POST(), dynamic, GET(), acceptCall(), AcceptResult (+20 more)

### Community 72 - "sms.ts"
Cohesion: 0.18
Nodes (10): dynamic, MePage(), metadata, TAB_IDS, MyCard(), dev, localPreview(), smsDriver (+2 more)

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
Cohesion: 0.08
Nodes (43): ExitIcon(), Leave(), LogoutKey(), faNum(), Toast, useDialog(), setSurveyStatusAction(), Arrow() (+35 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.10
Nodes (15): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+7 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "json"
Cohesion: 0.20
Nodes (33): POST(), POST(), dynamic, GET(), DELETE(), dynamic, GET(), PATCH() (+25 more)

### Community 80 - "Tapes.tsx"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "surveys/queries.ts"
Cohesion: 0.18
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 83 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 84 - "jsonld.tsx"
Cohesion: 0.16
Nodes (14): GET(), revalidate, GET(), revalidate, CITY_NAMES, DAY_MAP, NOT_TO_CONFUSE, SITE_ID (+6 more)

### Community 85 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "engine/sections.ts"
Cohesion: 0.17
Nodes (15): manifest(), CounterMode, GUEST_MODES, GuestMode, MODE_LABEL, Modes, Section, SECTION_BY_ID (+7 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SiteFooter.tsx"
Cohesion: 0.24
Nodes (13): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+5 more)

### Community 91 - "Hall.ts"
Cohesion: 0.16
Nodes (9): clear(), Guest, GuestT, Hall, HallState, Invite, GAMES, isReadyGame() (+1 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "TableBell.tsx"
Cohesion: 0.19
Nodes (13): useSitePath(), AnalyticsTracker(), setSource(), noteSitting(), openTableSitting(), SITTING_EVENT, sittingUntil(), CALL_REASONS (+5 more)

### Community 96 - "route.tsx"
Cohesion: 0.21
Nodes (14): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+6 more)

### Community 97 - "games.ts"
Cohesion: 0.16
Nodes (14): claim(), Door(), go(), ERRORS, GuestPass, AVATARS, AvatarSlug, HallGuest (+6 more)

### Community 98 - "passes.ts"
Cohesion: 0.15
Nodes (19): dynamic, MISSES, dynamic, POST(), dynamic, GET(), Claim, claimPass() (+11 more)

### Community 100 - "CallAlerts.tsx"
Cohesion: 0.23
Nodes (7): ago(), CallAlerts(), sleep(), Voice, CALL_REASON, StaffCall, StaffCalls

### Community 101 - "boot.ts"
Cohesion: 0.26
Nodes (13): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, ensureEngine(), loadEngine() (+5 more)

### Community 102 - "ProfileHome.tsx"
Cohesion: 0.09
Nodes (39): Loading(), daysBetween(), Hero(), Moment, pointsShare(), sentence(), fa(), onDay() (+31 more)

### Community 103 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 104 - "find.ts"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 107 - "SeasonFeature.tsx"
Cohesion: 0.22
Nodes (12): Card(), houseCardClass, seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, two() (+4 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.11
Nodes (21): Item, MEALS, main(), brand(), ctx(), dirname, Doc, ensureBucket() (+13 more)

### Community 110 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 111 - "members/collections.ts"
Cohesion: 0.14
Nodes (14): CardRulesGlobal, group, hidden(), MemberCodes, memberCollections, MemberPhotos, MemberPoints, MemberPrintRequests (+6 more)

### Community 112 - "[locale]/games/page.tsx"
Cohesion: 0.23
Nodes (10): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+2 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.14
Nodes (21): Signboard, faShort(), tehranNow(), weekLines(), Box(), CardLine(), changes(), Field() (+13 more)

### Community 116 - "WaysTable.tsx"
Cohesion: 0.14
Nodes (21): FirstAsk(), HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS (+13 more)

### Community 117 - "@playwright/test"
Cohesion: 0.07
Nodes (12): [path = '/', name = 'page'], pages, stamp, OWNED, adminApi(), BASE, isOn(), KEEPER (+4 more)

### Community 118 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 119 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 120 - "gameToken.ts"
Cohesion: 0.24
Nodes (8): token(), until(), wait(), sign(), signGuestToken(), verifyGuestToken(), guestNameSchema, passClaimSchema

### Community 121 - "site.ts"
Cohesion: 0.15
Nodes (23): robots(), MenuPage(), generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, everything(), globalChange() (+15 more)

### Community 122 - "WeekBars"
Cohesion: 0.38
Nodes (12): openState, shiftEnd(), toClock(), toMin(), DayEditor(), WeekBars(), addAt(), bounds() (+4 more)

### Community 123 - "call-voices.mjs"
Cohesion: 0.17
Nodes (10): envFile, [model = 'gemini-3.8-flash-tts', voice = 'Zephyr'], ones, out, root, tables(), takes, tens (+2 more)

### Community 124 - "points/actions.ts"
Cohesion: 0.10
Nodes (45): formatNumber(), toFaDigits(), Sheet(), cardOf(), findCardAction(), FoundCard, MemberDoc, printDoneAction() (+37 more)

### Community 125 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 126 - "instagram-avatar-genz.cjs"
Cohesion: 0.20
Nodes (7): { chromium }, designs, fluke(), flukeMark(), fs, subs, T

### Community 127 - "[locale]/layout.tsx"
Cohesion: 0.16
Nodes (16): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), ErrorWatch(), KEPT (+8 more)

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "payload.config.ts"
Cohesion: 0.08
Nodes (41): guardFields(), AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog (+33 more)

### Community 130 - "[locale]/layout.tsx"
Cohesion: 0.22
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 132 - "inkCenter.ts"
Cohesion: 0.24
Nodes (13): Fit, inkOf(), boxOf(), centerInk(), inkBox(), inkWorker(), inWorker(), keep() (+5 more)

### Community 133 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 137 - "jalali.ts"
Cohesion: 0.39
Nodes (11): BREAKS, d2g(), d2j(), div(), g2d(), isLeapJalali(), j2d(), jalCal() (+3 more)

### Community 138 - "RichText.tsx"
Cohesion: 0.21
Nodes (9): Embed(), parseEmbed(), Provider, BlockNode, converters(), FigureFields, GalleryFields, QAFields (+1 more)

### Community 139 - "ref_vitest"
Cohesion: 0.33
Nodes (4): states, fakeReq(), revalidateSite, runAfterChange()

### Community 140 - "Voices.ts"
Cohesion: 0.20
Nodes (9): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+1 more)

### Community 142 - "theme.ts"
Cohesion: 0.25
Nodes (8): applyMode(), MODE_BAR, MODE_CHOICES, MODE_KEY, MODE_SCRIPT, ModeChoice, resolve(), ThemeMode()

### Community 143 - "cardCode.ts"
Cohesion: 0.42
Nodes (8): up(), cardCodeKey(), issueCardCode(), newCardCode(), openCardCode(), sealCardCode(), sealKey(), secret()

### Community 144 - "useHall.ts"
Cohesion: 0.25
Nodes (8): Closed, Invite, Line, Outgoing, Table, toList(), connect(), GameName

### Community 146 - "StaffNotes.ts"
Cohesion: 0.29
Nodes (8): isStaff(), publishedOrStaff(), ownMarks(), readMine(), StaffNoteMarks, StaffNotes, NOTE_DETAIL_MAX, NOTE_TEXT_MAX

### Community 147 - "MyCard.tsx"
Cohesion: 0.27
Nodes (8): ErrorLine(), ERRORS, SignIn(), verify(), STEPS, TabId, normalizeOtp(), OTP_LENGTH

### Community 148 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 149 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 150 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 151 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 152 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 153 - "HeldPage.tsx"
Cohesion: 0.33
Nodes (4): roomScrollBack(), roomScrollTo(), roomScrollY(), pickMeal()

### Community 156 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 158 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 166 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 173 - "RecordFlow.tsx"
Cohesion: 0.11
Nodes (20): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+12 more)

### Community 182 - "members.spec.ts"
Cohesion: 0.32
Nodes (3): axe(), getCard(), latin()

### Community 190 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1197 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **47 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Stats.tsx`, `Gramophone.tsx`, `[locale]/layout.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `react`, `security.ts`, `server-only`, `[locale]/menu/page.tsx`, `TableRoom.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `notes.ts`, `[locale]/page.tsx`, `MyCard.tsx`, `InstagramShelf.tsx`, `apps_web_src_payload_types`, `ItemSheet.tsx`, `MenuExperience.tsx`, `formatPrice`, `serverErrors.ts`, `counter/layout.tsx`, `Shell.tsx`, `counter/actions.ts`, `RecordFlow.tsx`, `MenuDesk.tsx`, `faNum`, `FlavorMap.tsx`, `session.ts`, `getMenu`, `ShopWindow.tsx`, `MenuDesk.tsx`, `PhoneCorner.tsx`, `counter/actions.ts`, `web/package.json`, `EngineRoom.tsx`, `tehranDate`, `PhoneCorner.tsx`, `engine/server.ts`, `sms.ts`, `Composer.tsx`, `next.config.ts`, `surveys/queries.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `engine/sections.ts`, `SiteFooter.tsx`, `SectionGate.tsx`, `route.tsx`, `passes.ts`, `ProfileHome.tsx`, `SeasonFeature.tsx`, `[locale]/games/page.tsx`, `WaysTable.tsx`, `engine/page.tsx`, `site.ts`, `points/actions.ts`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.230) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08961038961038961 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Stats.tsx`, `Gramophone.tsx`, `Booth.tsx`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `RichText.tsx`, `HallView.tsx`, `server-only`, `TableRoom.tsx`, `theme.ts`, `useHall.ts`, `WritingDesk.tsx`, `src/constants.ts`, `notes.ts`, `MyCard.tsx`, `[locale]/page.tsx`, `PricesRoom.tsx`, `Postmark.tsx`, `ItemSheet.tsx`, `MenuExperience.tsx`, `formatPrice`, `counter/layout.tsx`, `Shell.tsx`, `menu/queries.ts`, `trayStore.ts`, `counter/actions.ts`, `FlavorMap.tsx`, `MenuDesk.tsx`, `faNum`, `RecordFlow.tsx`, `session.ts`, `ShopWindow.tsx`, `HomeInstall.tsx`, `MenuDesk.tsx`, `PhoneCorner.tsx`, `counter/actions.ts`, `web/package.json`, `EngineRoom.tsx`, `Brand.tsx`, `PhoneCorner.tsx`, `Composer.tsx`, `Insights.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `TableBell.tsx`, `games.ts`, `CallAlerts.tsx`, `ProfileHome.tsx`, `SeasonFeature.tsx`, `SurveyResults.tsx`, `SignboardRoom.tsx`, `WaysTable.tsx`, `engine/page.tsx`, `points/actions.ts`, `SheetSwipe.tsx`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.141) - this node is a cross-community bridge._
- **Should `Booth.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06919945725915876 - nodes in this community are weakly interconnected._
- **Why does `@payloadcms/db-postgres` connect `@payloadcms/db-postgres` to `payload.config.ts`, `cardCode.ts`, `migrations/index.ts`, `card.ts`, `20260930_015645_v2_music.ts`, `20261001_224607_v3_staff_keys.ts`, `20261002_131854_v4_counter_rooms.ts`, `20261003_204607_v5_seasonal_items.ts`, `20261003_212156_v6_home_sections.ts`, `20261004_151351_v7_voice_photos.ts`, `20261004_164725_v8_staff_photos.ts`, `ref_path`, `20261004_191816_v9_menu_meals.ts`, `20261005_022113_v10_about_faq.ts`, `20261006_233000_v13_game_passes.ts`, `20261007_015741_v15_members.ts`, `20261013_041521_v16_staff_notes.ts`, `20261013_041522_v17_tasks_key.ts`, `menu/queries.ts`, `20261013_055625_v19_watch_events.ts`, `20261016_150125_v20_voice_listens.ts`, `20261017_080213_v21_home_instagram.ts`, `20261017_221037_v22_instagram_abicafebar.ts`, `20261031_015029_v26a_cup_ingredients.ts`, `20261101_002200_v27_cafe_tables.ts`, `20261102_233138_v28a_drink_ingredients.ts`, `20261108_142916_v30_member_points.ts`, `session.ts`, `20261108_142917_v30a_points_key.ts`, `20261108_151803_v31_member_links.ts`, `20261108_164101_v32_seen_tier.ts`, `20261108_170451_v33_table_calls.ts`, `20261031_015100_v26_cup_layers.ts`, `20261108_173557_v34_urgent_call.ts`, `web/package.json`, `20261109_172630_v36_card_missions.ts`, `20261109_174616_v37_unlocked_tier.ts`, `20261109_175952_member_theme.ts`, `reports/data.ts`, `Blue Card guest profile (کارت آبی)`, `Insights.tsx`, `seed.ts`, `engine/page.tsx`?**
  _High betweenness centrality (0.108) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._