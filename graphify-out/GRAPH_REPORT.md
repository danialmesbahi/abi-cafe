# Graph Report - Abi Cafe  (2026-11-10)

## Corpus Check
- 602 files · ~365,429 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 96 file(s) not represented in the graph (top: .css 83, (none) 8, .example 2)

## Summary
- 3899 nodes · 11304 edges · 196 communities (146 shown, 50 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 122 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `15f0618a`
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
- DoozTable.tsx
- server-only
- about/page.tsx
- TableRoom.tsx
- payload
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- src/constants.ts
- notes.ts
- [locale]/page.tsx
- Posts.ts
- server-only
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
- src/constants.ts
- reports/data.ts
- instagramFeed.ts
- counter/layout.tsx
- Shell.tsx
- skins.ts
- contracts/src/index.ts
- trayStore.ts
- counter/actions.ts
- tags.ts
- views.tsx
- MenuDesk.tsx
- faNum
- getMenu
- doors.ts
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
- sms.ts
- web/package.json
- EngineRoom.tsx
- tehranDate
- PhoneCorner.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- CallAlerts.tsx
- home/data.ts
- read.mjs
- MyCard.tsx
- calls.ts
- menu/[slug]/page.tsx
- TableBell.tsx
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
- DieCard.tsx
- seo-round2.test.ts
- games.ts
- passes.ts
- @payloadcms/db-postgres
- rateLimit
- engine/server.ts
- ProfileHome.tsx
- pwa.ts
- find.ts
- AGENTS.md
- engine.spec.ts
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- HourPicks.tsx
- members/collections.ts
- [locale]/games/page.tsx
- SignboardRoom.tsx
- install.sh
- WaysTable.tsx
- @playwright/test
- engine/page.tsx
- Architecture doc
- persian.ts
- [locale]/menu/page.tsx
- fonts.ts
- tables/data.ts
- points/actions.ts
- ipad.cjs
- instagram-avatar-genz.cjs
- [locale]/layout.tsx
- sfx.ts
- payload.config.ts
- [locale]/layout.tsx
- install-git-hooks.sh
- inkCenter.ts
- demo-voices.ts
- cdn-mode.sh
- engine-setup.sh
- jalali.ts
- season.spec.ts
- tables/limits.ts
- Voices.ts
- games/data.ts
- ranks.ts
- HallView.tsx
- games.spec.ts
- engine.test.ts
- shot.mjs
- Morning daily job (archive board, expire sold-out, roll up stats)
- dependencies
- persianText.ts
- SeasonLayer.tsx
- react
- Never invent café facts (prices, address, hours)
- counter-music.spec.ts
- migrations/index.ts
- tokens/src/index.ts
- serverErrors.ts
- scripts
- voice.spec.ts
- members.spec.ts
- qrcode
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

## Communities (196 total, 50 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.08
Nodes (47): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+39 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.08
Nodes (44): formatDuration(), Sheet(), Toast, useDialog(), RATES, useAudio(), VoiceAudio, Back() (+36 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.08
Nodes (38): envFile, [model = 'gemini-3.8-flash-tts', voice = 'Zephyr'], ones, out, root, tables(), takes, tens (+30 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.10
Nodes (36): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+28 more)

### Community 5 - "members/server.ts"
Cohesion: 0.10
Nodes (30): CardFields, isTaken(), withCardCode(), withNumber(), codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf() (+22 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.12
Nodes (54): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, deleteCategoryAction() (+46 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (31): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), MediaLike, formatDate() (+23 more)

### Community 8 - "react"
Cohesion: 0.07
Nodes (41): setChoice(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CharacterFace(), openPhoto(), PhotoCrop() (+33 more)

### Community 9 - "security.ts"
Cohesion: 0.11
Nodes (33): dynamic, POST(), POST(), dynamic, POST(), dynamic, GET(), PURPOSES (+25 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+17 more)

### Community 11 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 12 - "server-only"
Cohesion: 0.15
Nodes (23): issuePassesAction(), replacePassAction(), revokePassAction(), Ticket, at(), Batch, clock, dayKey (+15 more)

### Community 13 - "about/page.tsx"
Cohesion: 0.24
Nodes (8): AboutPage(), generateMetadata(), revalidate, clip(), DAY_FA, OpeningHours(), getPriceRange, getSiteSettings

### Community 14 - "TableRoom.tsx"
Cohesion: 0.14
Nodes (21): useToast(), CallDutySheet(), CopyGlyph(), dayOf(), Dossier(), block(), rename(), Filter (+13 more)

### Community 15 - "payload"
Cohesion: 0.08
Nodes (39): guardFields(), allow(), allowField(), holdsWorking(), isStaff(), nobody(), publishedOrStaff(), staffField() (+31 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (19): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+11 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (29): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+21 more)

### Community 19 - "src/constants.ts"
Cohesion: 0.07
Nodes (45): metadata, RecordPage(), flush(), flushTrack(), optedOut(), queue, sessionId(), track() (+37 more)

### Community 20 - "notes.ts"
Cohesion: 0.10
Nodes (33): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+25 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (19): generateMetadata(), HomePage(), revalidate, SeasonPick, EMBLEM_ART, HarborHero(), HERO_ART, HomeFlow() (+11 more)

### Community 22 - "Posts.ts"
Cohesion: 0.10
Nodes (19): formatSlug(), slugField(), readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock (+11 more)

### Community 23 - "server-only"
Cohesion: 0.14
Nodes (26): asMedia(), ORIGIN, relativeUrl(), getStoryBody(), getWritingDesk(), idOf(), Sheet, DeskImage (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.07
Nodes (29): description, devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest, @colyseus/sdk (+21 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (35): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices (+27 more)

### Community 26 - "apps_web_src_payload_types"
Cohesion: 0.16
Nodes (25): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+17 more)

### Community 27 - "card.ts"
Cohesion: 0.07
Nodes (53): dynamic, metadata, PointsPage(), formatNumber(), tehranDate(), Doc, getPointsBoard(), PointsBoard (+45 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (29): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), flagOf(), ING, ItemSheet() (+21 more)

### Community 29 - "MenuExperience.tsx"
Cohesion: 0.07
Nodes (48): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+40 more)

### Community 30 - "formatPrice"
Cohesion: 0.12
Nodes (36): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+28 more)

### Community 31 - "Hall.ts"
Cohesion: 0.15
Nodes (12): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+4 more)

### Community 32 - "ref_path"
Cohesion: 0.07
Nodes (21): DRAWN, vite-tsconfig-paths, brand, fs, out, path, sharp, waves (+13 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.25
Nodes (9): CLAUDE.md (project instructions for Claude), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+1 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "src/constants.ts"
Cohesion: 0.12
Nodes (26): getSource(), FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE (+18 more)

### Community 36 - "reports/data.ts"
Cohesion: 0.18
Nodes (17): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+9 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.07
Nodes (47): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), Album() (+39 more)

### Community 38 - "counter/layout.tsx"
Cohesion: 0.16
Nodes (17): CounterLayout(), metadata, viewport, swUrl(), AppFeel(), isWords(), KeyMagnet(), busy() (+9 more)

### Community 39 - "Shell.tsx"
Cohesion: 0.10
Nodes (36): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+28 more)

### Community 40 - "skins.ts"
Cohesion: 0.17
Nodes (15): SkinPicker(), INKS, categorySkin(), FOLLOW_CATEGORY, FOLLOW_INK, INK_SKIN, isSkin(), itemSkin() (+7 more)

### Community 41 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (18): dynamic, POST(), LIMIT_SCALE, ANALYTICS_EVENTS, VOICE_MOODS, analyticsEventSchema, answerValueSchema, GuestNameInput (+10 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.19
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "counter/actions.ts"
Cohesion: 0.11
Nodes (26): dynamic, LoginPage(), metadata, safeNext(), dynamic, MePage(), metadata, setNameAction() (+18 more)

### Community 44 - "tags.ts"
Cohesion: 0.13
Nodes (26): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), single() (+18 more)

### Community 45 - "views.tsx"
Cohesion: 0.19
Nodes (17): jalaliDayMonth(), toJalali(), BadgesView(), clamp(), Drag, FlavorView(), at(), Hours() (+9 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.04
Nodes (87): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), CategoryDraft, CategoryDraftInput, deleteItemAction(), deleteShelfAction() (+79 more)

### Community 47 - "faNum"
Cohesion: 0.09
Nodes (35): faNum(), setSurveyStatusAction(), remove(), TYPE, avgOf(), dayOf(), Dossier(), Filter (+27 more)

### Community 48 - "getMenu"
Cohesion: 0.23
Nodes (11): sectionOfPath(), snapshot, config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL (+3 more)

### Community 49 - "doors.ts"
Cohesion: 0.18
Nodes (14): ClosedRoom(), dynamic, metadata, Door, doorsFor(), fa(), tableScansSince(), rank() (+6 more)

### Community 50 - "next"
Cohesion: 0.08
Nodes (49): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+41 more)

### Community 51 - "ShopWindow.tsx"
Cohesion: 0.15
Nodes (22): getShelf(), idOf(), Pick, Shelf, thumb(), Window, glide(), PageMap() (+14 more)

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
Nodes (28): NEW, ChoiceGroupVM, Menu, DIET_TAGS, DietTag, Emblem, HOUR_RE, Ingredient (+20 more)

### Community 56 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 57 - "counter/actions.ts"
Cohesion: 0.09
Nodes (53): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction() (+45 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "sms.ts"
Cohesion: 0.12
Nodes (16): dynamic, MISSES, POST(), dynamic, MISSES, POST(), overLimit(), dev (+8 more)

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (25): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+17 more)

### Community 62 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

### Community 63 - "tehranDate"
Cohesion: 0.12
Nodes (24): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+16 more)

### Community 64 - "PhoneCorner.tsx"
Cohesion: 0.09
Nodes (42): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+34 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "CallAlerts.tsx"
Cohesion: 0.23
Nodes (7): ago(), CallAlerts(), sleep(), Voice, CALL_REASON, StaffCall, StaffCalls

### Community 67 - "home/data.ts"
Cohesion: 0.18
Nodes (19): JALALI_MONTHS, jalaliMonthLength(), SeasonSheet, fa(), LENGTHS, SeasonDraft, SeasonPicker(), SeasonMini() (+11 more)

### Community 68 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 69 - "MyCard.tsx"
Cohesion: 0.18
Nodes (14): announceCard(), ErrorLine(), ERRORS, MyCard(), SignIn(), send(), verify(), Step() (+6 more)

### Community 70 - "calls.ts"
Cohesion: 0.17
Nodes (21): dynamic, GET(), acceptCall(), AcceptResult, alone(), bump(), callsVersion(), cancelCall() (+13 more)

### Community 71 - "menu/[slug]/page.tsx"
Cohesion: 0.31
Nodes (12): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, ItemPage(), TAG_LABEL, findItem(), itemPath() (+4 more)

### Community 72 - "TableBell.tsx"
Cohesion: 0.19
Nodes (12): noteSitting(), openTableSitting(), SITTING_EVENT, sittingUntil(), CALL_REASONS, GuestCall, GuestTable, Line() (+4 more)

### Community 73 - "README.md"
Cohesion: 0.14
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+7 more)

### Community 74 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "Composer.tsx"
Cohesion: 0.13
Nodes (24): saveSurveyAction(), toBlocks(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add() (+16 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.07
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "json"
Cohesion: 0.12
Nodes (35): dynamic, GET(), dynamic, POST(), DELETE(), dynamic, GET(), PATCH() (+27 more)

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
Cohesion: 0.17
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 84 - "jsonld.tsx"
Cohesion: 0.09
Nodes (28): GET(), revalidate, GET(), revalidate, robots(), metadata, revalidate, VoicesPage() (+20 more)

### Community 85 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "engine/sections.ts"
Cohesion: 0.16
Nodes (21): manifest(), bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), CounterMode, DEFAULT_MODES (+13 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SiteFooter.tsx"
Cohesion: 0.25
Nodes (13): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+5 more)

### Community 91 - "Hall.ts"
Cohesion: 0.19
Nodes (7): clear(), Guest, GuestT, Hall, HallState, isReadyGame(), GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "DieCard.tsx"
Cohesion: 0.33
Nodes (7): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS

### Community 96 - "seo-round2.test.ts"
Cohesion: 0.13
Nodes (15): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+7 more)

### Community 97 - "games.ts"
Cohesion: 0.17
Nodes (15): claim(), Door(), go(), ERRORS, Naming(), avatarOf(), AVATARS, AvatarSlug (+7 more)

### Community 98 - "passes.ts"
Cohesion: 0.11
Nodes (26): token(), until(), wait(), dynamic, POST(), dynamic, GET(), cleanFa() (+18 more)

### Community 100 - "rateLimit"
Cohesion: 0.22
Nodes (12): deviceOf(), dynamic, POST(), dynamic, POST(), dynamic, GET(), rateLimit() (+4 more)

### Community 101 - "engine/server.ts"
Cohesion: 0.20
Nodes (22): logoutAction(), cookieName(), currentSessionId(), getStaff, device(), engineConfigured(), engineOwner(), engineSession() (+14 more)

### Community 102 - "ProfileHome.tsx"
Cohesion: 0.08
Nodes (50): Loading(), toFaDigits(), TimelineItem, CardFront(), Ceremony(), story(), load(), saveStory() (+42 more)

### Community 103 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 104 - "find.ts"
Cohesion: 0.13
Nodes (21): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Findable, findVoices() (+13 more)

### Community 107 - "engine.spec.ts"
Cohesion: 0.16
Nodes (4): OWNED, BASE, KEEPER, ROOMS

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.14
Nodes (19): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+11 more)

### Community 110 - "HourPicks.tsx"
Cohesion: 0.19
Nodes (7): HourGlyph(), HourPicks(), Daypart, LAYERS, TABLE_CUP, ChalkNote(), react-dom

### Community 111 - "members/collections.ts"
Cohesion: 0.15
Nodes (11): CardRulesGlobal, group, hidden(), MemberCodes, memberCollections, MemberPhotos, MemberPoints, MemberPrintRequests (+3 more)

### Community 112 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 116 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 117 - "@playwright/test"
Cohesion: 0.21
Nodes (5): pages, adminApi(), isOn(), settled(), @playwright/test

### Community 118 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 119 - "Architecture doc"
Cohesion: 0.20
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 120 - "persian.ts"
Cohesion: 0.27
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), weekday, slugify()

### Community 121 - "[locale]/menu/page.tsx"
Cohesion: 0.16
Nodes (21): asset(), Card, cardFor(), drawable(), GET(), Words(), generateMetadata(), MEAL_LABEL (+13 more)

### Community 122 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 123 - "tables/data.ts"
Cohesion: 0.23
Nodes (11): Drizzle, getTables(), qrSvg(), Row, Table, TablesBoard, tableUrl(), callDuties() (+3 more)

### Community 124 - "points/actions.ts"
Cohesion: 0.13
Nodes (33): cardOf(), findCardAction(), FoundCard, MemberDoc, renewCardAction(), RULE_LIMITS, saveRulesAction(), slotClash() (+25 more)

### Community 125 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 126 - "instagram-avatar-genz.cjs"
Cohesion: 0.20
Nodes (7): { chromium }, designs, fluke(), flukeMark(), fs, subs, T

### Community 127 - "[locale]/layout.tsx"
Cohesion: 0.12
Nodes (20): generateMetadata(), SiteLayout(), viewport, metadata, NotFound(), isLocale(), websiteJsonLd(), OG_IMAGE (+12 more)

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "payload.config.ts"
Cohesion: 0.09
Nodes (22): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+14 more)

### Community 130 - "[locale]/layout.tsx"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 132 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 133 - "demo-voices.ts"
Cohesion: 0.19
Nodes (11): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+3 more)

### Community 137 - "jalali.ts"
Cohesion: 0.39
Nodes (11): BREAKS, d2g(), d2j(), div(), g2d(), isLeapJalali(), j2d(), jalCal() (+3 more)

### Community 138 - "season.spec.ts"
Cohesion: 0.27
Nodes (9): addMonths(), monthsRange(), MONTH_THEMES, lastYear, MORE, now, OFF, setSeason() (+1 more)

### Community 139 - "tables/limits.ts"
Cohesion: 0.17
Nodes (13): cachedStates(), forgetTableCodes(), keepStates(), tableStates(), CALL_REASON_KEYS, CallState, CODE_RE, STATE_LABEL (+5 more)

### Community 140 - "Voices.ts"
Cohesion: 0.19
Nodes (10): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, fakeReq(), revalidateSite (+2 more)

### Community 142 - "games/data.ts"
Cohesion: 0.38
Nodes (8): getTickets(), PassDoc, ticketOf(), TicketState, joinBase(), joinUrl(), qrSvg(), unsealCode()

### Community 143 - "ranks.ts"
Cohesion: 0.10
Nodes (42): daysBetween(), fromJalali(), up(), seatsNow(), cardCodeKey(), issueCardCode(), newCardCode(), openCardCode() (+34 more)

### Community 144 - "HallView.tsx"
Cohesion: 0.12
Nodes (23): Invite, GuestPass, GameGlyph(), clock, CLOSED, Countdown(), dayKey, HallView() (+15 more)

### Community 146 - "games.spec.ts"
Cohesion: 0.20
Nodes (3): codes, tag, @axe-core/playwright

### Community 147 - "engine.test.ts"
Cohesion: 0.38
Nodes (4): base32(), totpAt(), RFC-6238, RFC-6238

### Community 150 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 151 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 152 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 154 - "react"
Cohesion: 0.10
Nodes (14): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, firstAnswer, heard() (+6 more)

### Community 155 - "Never invent café facts (prices, address, hours)"
Cohesion: 0.29
Nodes (3): packages/tokens (colour/type/space/motion tokens), SiteSettings hoursExceptions (closures, special hours), سر در (café settings room: hours on brass plate, address, map)

### Community 158 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 166 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 173 - "voice.spec.ts"
Cohesion: 0.40
Nodes (4): call(), created, photoFile, speak()

### Community 182 - "members.spec.ts"
Cohesion: 0.32
Nodes (3): axe(), getCard(), latin()

### Community 193 - "qrcode"
Cohesion: 0.40
Nodes (3): qrcode, bytes, require

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1201 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **50 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Stats.tsx`, `Gramophone.tsx`, `[locale]/layout.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `react`, `security.ts`, `server-only`, `about/page.tsx`, `games/data.ts`, `TableRoom.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `notes.ts`, `[locale]/page.tsx`, `apps_web_src_payload_types`, `react`, `card.ts`, `MenuExperience.tsx`, `formatPrice`, `ItemSheet.tsx`, `src/constants.ts`, `serverErrors.ts`, `counter/layout.tsx`, `Shell.tsx`, `instagramFeed.ts`, `contracts/src/index.ts`, `counter/actions.ts`, `views.tsx`, `MenuDesk.tsx`, `faNum`, `getMenu`, `doors.ts`, `ShopWindow.tsx`, `PhoneCorner.tsx`, `counter/actions.ts`, `web/package.json`, `EngineRoom.tsx`, `tehranDate`, `PhoneCorner.tsx`, `MyCard.tsx`, `menu/[slug]/page.tsx`, `json`, `next.config.ts`, `surveys/queries.ts`, `jsonld.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `engine/sections.ts`, `SiteFooter.tsx`, `SectionGate.tsx`, `DieCard.tsx`, `passes.ts`, `engine/server.ts`, `ProfileHome.tsx`, `HourPicks.tsx`, `[locale]/games/page.tsx`, `WaysTable.tsx`, `engine/page.tsx`, `[locale]/menu/page.tsx`, `fonts.ts`, `points/actions.ts`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.229) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Stats.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08470588235294117 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Stats.tsx`, `Gramophone.tsx`, `[locale]/layout.tsx`, `Booth.tsx`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `react`, `DoozTable.tsx`, `server-only`, `about/page.tsx`, `TableRoom.tsx`, `HallView.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `notes.ts`, `[locale]/page.tsx`, `PricesRoom.tsx`, `SeasonLayer.tsx`, `ItemSheet.tsx`, `MenuExperience.tsx`, `formatPrice`, `src/constants.ts`, `counter/layout.tsx`, `Shell.tsx`, `trayStore.ts`, `counter/actions.ts`, `views.tsx`, `MenuDesk.tsx`, `faNum`, `next`, `ShopWindow.tsx`, `HomeInstall.tsx`, `menu/queries.ts`, `PhoneCorner.tsx`, `counter/actions.ts`, `web/package.json`, `EngineRoom.tsx`, `PhoneCorner.tsx`, `CallAlerts.tsx`, `MyCard.tsx`, `menu/[slug]/page.tsx`, `TableBell.tsx`, `Composer.tsx`, `Insights.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `DieCard.tsx`, `seo-round2.test.ts`, `games.ts`, `ProfileHome.tsx`, `HourPicks.tsx`, `SignboardRoom.tsx`, `WaysTable.tsx`, `engine/page.tsx`, `points/actions.ts`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.146) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08636363636363636 - nodes in this community are weakly interconnected._
- **Why does `@payloadcms/db-postgres` connect `@payloadcms/db-postgres` to `Stats.tsx`, `payload.config.ts`, `ranks.ts`, `20261006_192307_v12_voice_moods.ts`, `20260929_223055_initial.ts`, `card.ts`, `migrations/index.ts`, `20261001_224607_v3_staff_keys.ts`, `20261002_131854_v4_counter_rooms.ts`, `20261003_204607_v5_seasonal_items.ts`, `20261003_212156_v6_home_sections.ts`, `20261004_151351_v7_voice_photos.ts`, `20261004_164725_v8_staff_photos.ts`, `ref_path`, `20261004_191816_v9_menu_meals.ts`, `20261005_022113_v10_about_faq.ts`, `20261006_065057_v11_web_vitals.ts`, `20261007_004153_v14_menu_choices.ts`, `20261013_041521_v16_staff_notes.ts`, `20261013_041522_v17_tasks_key.ts`, `20261013_055625_v19_watch_events.ts`, `20261016_150125_v20_voice_listens.ts`, `20261017_080213_v21_home_instagram.ts`, `20261017_221037_v22_instagram_abicafebar.ts`, `20261031_015029_v26a_cup_ingredients.ts`, `20261101_002200_v27_cafe_tables.ts`, `20261102_233138_v28a_drink_ingredients.ts`, `20261108_142916_v30_member_points.ts`, `menu/queries.ts`, `20261108_142917_v30a_points_key.ts`, `20261013_053221_v18_engine_room.ts`, `20261017_162618_v22_track_duration.ts`, `20261031_015100_v26_cup_layers.ts`, `20261108_151803_v31_member_links.ts`, `web/package.json`, `20261020_225353_v23_card_skins.ts`, `20261028_010023_v24_voice_photo_shown.ts`, `20261029_115200_v25a_menu_emblems_tags.ts`, `20261108_173557_v34_urgent_call.ts`, `20261109_172630_v36_card_missions.ts`, `20261109_175952_member_theme.ts`, `Insights.tsx`, `seed.ts`, `engine/page.tsx`, `tables/data.ts`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._