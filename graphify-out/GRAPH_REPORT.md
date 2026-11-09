# Graph Report - Abi Cafe  (2026-11-09)

## Corpus Check
- 593 files · ~358,757 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 96 file(s) not represented in the graph (top: .css 83, (none) 8, .example 2)

## Summary
- 3824 nodes · 11095 edges · 188 communities (140 shown, 48 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 118 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `6494bdab`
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
- TabSettings.tsx
- TabPoints.tsx
- dependencies
- games.ts
- server-only
- Posts.ts
- TableRoom.tsx
- counter/actions.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- VoiceRecorder.tsx
- counter/page.tsx
- [locale]/page.tsx
- Surveys.ts
- MenuExperience.tsx
- games/package.json
- persian.ts
- [slug]/page/[n]/page.tsx
- tables/limits.ts
- ItemSheet.tsx
- FlavorMap.tsx
- formatPrice
- Hall.ts
- ref_path
- CLAUDE.md (project instructions for Claude)
- scripts
- PhoneCorner.tsx
- reports/data.ts
- instagramFeed.ts
- [locale]/layout.tsx
- json
- Tapes.tsx
- security.ts
- trayStore.ts
- react
- apiGate
- player.ts
- MenuDesk.tsx
- faNum
- state.ts
- payload.ts
- next
- SeasonFeature.tsx
- contracts/package.json
- compilerOptions
- HomeInstall.tsx
- ranks.ts
- menu/constants.ts
- keys.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- 20261031_015100_v26_cup_layers.ts
- home/data.ts
- web/package.json
- WaysTable.tsx
- tehranDate
- jsonld.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Rail.tsx
- ShopWindow.tsx
- read.mjs
- skins.ts
- calls.ts
- instagram.ts
- pwa.ts
- tasks/actions.ts
- qr.ts
- update.sh
- Composer.tsx
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- call-voices.mjs
- Tapes.tsx
- next.config.ts
- surveys/queries.ts
- اتاق‌ها (staff rooms, one per door)
- engine/server.ts
- SailNav.tsx
- (payload)/layout.tsx
- [locale]/menu/page.tsx
- setup-password.sh
- tokens/package.json
- SiteFooter.tsx
- Hall.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- ForYou.tsx
- FrameGate.tsx
- [locale]/games/page.tsx
- views.tsx
- ref_vitest
- SheetSwipe.tsx
- ProfileHome.tsx
- TableBell.tsx
- track
- AGENTS.md
- site.ts
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- SurveyResults.tsx
- counter/page.tsx
- devDependencies
- SignboardRoom.tsx
- install.sh
- InstagramShelf.tsx
- @playwright/test
- tasks/actions.ts
- Architecture doc
- games/actions.ts
- Voices.ts
- HourPicks.tsx
- card.ts
- games.ts
- instagram-avatar-genz.cjs
- counter-music.spec.ts
- sfx.ts
- payload.config.ts
- config.ts
- install-git-hooks.sh
- inkCenter.ts
- ranges.ts
- cdn-mode.sh
- engine-setup.sh
- Morning daily job (archive board, expire sold-out, roll up stats)
- DoozTable.tsx
- scripts
- ref_node_crypto
- LiveRefresh.tsx
- @payloadcms/db-postgres
- migrations/index.ts
- voice.spec.ts
- toFaDigits
- persian.ts
- instagram-avatar.cjs
- members/collections.ts
- ipad.cjs
- privacy/page.tsx
- persianText.ts
- shot.mjs
- serverErrors.ts
- RecordFlow.tsx
- dependencies
- tokens/src/index.ts
- members.spec.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 207 edges
2. `toFaDigits()` - 151 edges
3. `next` - 142 edges
4. `react` - 123 edges
5. `faNum()` - 77 edges
6. `actor()` - 77 edges
7. `say()` - 72 edges
8. `@payloadcms/db-postgres` - 48 edges
9. `logRoom()` - 48 edges
10. `payload` - 47 edges

## Surprising Connections (you probably didn't know these)
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md

## Import Cycles
- None detected.

## Communities (188 total, 48 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.15
Nodes (28): ItemRow, Ranked, Rate, Bars(), Card(), dayFmt, Delta(), Empty() (+20 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.12
Nodes (30): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+22 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.09
Nodes (41): formatDuration(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton() (+33 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.06
Nodes (62): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+54 more)

### Community 5 - "members/server.ts"
Cohesion: 0.06
Nodes (51): dynamic, MISSES, POST(), overLimit(), ErrorLine(), SignIn(), send(), verify() (+43 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.07
Nodes (89): getPayloadClient, formatNumber(), saveWindowAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+81 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (26): ArticlePage(), authorLd(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar(), BackIcon() (+18 more)

### Community 8 - "TabSettings.tsx"
Cohesion: 0.15
Nodes (16): openPhoto(), PhotoCrop(), Source, FaceGrid(), ProfileForm(), save(), sendProfile(), NameRow() (+8 more)

### Community 9 - "TabPoints.tsx"
Cohesion: 0.19
Nodes (24): ActivityLine, clock, dayOf(), fa(), onDay(), relDay(), weeksOf(), Count() (+16 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+17 more)

### Community 11 - "games.ts"
Cohesion: 0.14
Nodes (21): Invite, GameGlyph(), clock, CLOSED, Countdown(), dayKey, HallView(), LineDot() (+13 more)

### Community 12 - "server-only"
Cohesion: 0.13
Nodes (23): ExitIcon(), Leave(), LogoutKey(), at(), Batch, clock, dayKey, PrintGlyph() (+15 more)

### Community 13 - "Posts.ts"
Cohesion: 0.16
Nodes (13): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+5 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.14
Nodes (20): CallDutySheet(), CopyGlyph(), dayOf(), Dossier(), block(), rename(), Filter, FILTERS (+12 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.11
Nodes (42): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+34 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.09
Nodes (25): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+17 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (38): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+30 more)

### Community 19 - "VoiceRecorder.tsx"
Cohesion: 0.09
Nodes (40): getSource(), Answers, Final(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer(), SavedSurvey (+32 more)

### Community 20 - "counter/page.tsx"
Cohesion: 0.14
Nodes (19): Kind, NoteIcon(), TaskIcon(), TasksRoom(), remove(), send(), NOTE_DETAIL_MAX, NOTE_TEXT_MAX (+11 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.14
Nodes (18): generateMetadata(), HomePage(), revalidate, HarborHero(), HERO_ART, HomeFlow(), SpotlightWall(), Daypart (+10 more)

### Community 22 - "Surveys.ts"
Cohesion: 0.18
Nodes (10): formatSlug(), slugField(), MenuCategories, EMBLEMS, FOLLOW_INK, common, options, questionBlocks (+2 more)

### Community 23 - "MenuExperience.tsx"
Cohesion: 0.14
Nodes (27): MealGlyph(), DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MenuExperience(), MoodGlyph() (+19 more)

### Community 24 - "games/package.json"
Cohesion: 0.09
Nodes (22): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+14 more)

### Community 25 - "persian.ts"
Cohesion: 0.10
Nodes (34): PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices, roundTo() (+26 more)

### Community 26 - "[slug]/page/[n]/page.tsx"
Cohesion: 0.16
Nodes (27): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+19 more)

### Community 27 - "tables/limits.ts"
Cohesion: 0.16
Nodes (16): Table, cachedStates(), forgetTableCodes(), keepStates(), tableStates(), CafeTables, CALL_REASONS, CallState (+8 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (32): Steam(), useDragRail(), DISC_ART, ITEM_ART, ItemPage(), TAG_LABEL, ArrowIcon(), CheckIcon() (+24 more)

### Community 29 - "FlavorMap.tsx"
Cohesion: 0.11
Nodes (18): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+10 more)

### Community 30 - "formatPrice"
Cohesion: 0.19
Nodes (22): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+14 more)

### Community 31 - "Hall.ts"
Cohesion: 0.15
Nodes (12): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+4 more)

### Community 32 - "ref_path"
Cohesion: 0.06
Nodes (25): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+17 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.18
Nodes (9): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+1 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "PhoneCorner.tsx"
Cohesion: 0.09
Nodes (31): Cassette(), BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE (+23 more)

### Community 36 - "reports/data.ts"
Cohesion: 0.10
Nodes (32): DEVICES, Drizzle, getStats(), HOSTS, MENU_EVENTS, n(), pageLabel(), PAGES (+24 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.15
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "[locale]/layout.tsx"
Cohesion: 0.11
Nodes (25): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+17 more)

### Community 39 - "json"
Cohesion: 0.11
Nodes (47): deviceOf(), dynamic, POST(), dynamic, GET(), dynamic, POST(), DELETE() (+39 more)

### Community 40 - "Tapes.tsx"
Cohesion: 0.10
Nodes (39): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, Stage() (+31 more)

### Community 41 - "security.ts"
Cohesion: 0.07
Nodes (39): dynamic, POST(), dynamic, POST(), dynamic, POST(), dynamic, GET() (+31 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.25
Nodes (16): Tray(), addToTray(), clearTray(), empty, lines, listeners, load(), save() (+8 more)

### Community 43 - "react"
Cohesion: 0.11
Nodes (18): Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon(), NewLockIcon(), NightField(), PasswordInput() (+10 more)

### Community 44 - "apiGate"
Cohesion: 0.09
Nodes (30): token(), until(), wait(), dynamic, MISSES, POST(), dynamic, POST() (+22 more)

### Community 45 - "player.ts"
Cohesion: 0.19
Nodes (18): AudioKind, el(), idle(), initial, listeners, nextTrack(), Playable, prevTrack() (+10 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.04
Nodes (68): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), Toast, DeskItem, DeskShelf, Dropdown() (+60 more)

### Community 47 - "faNum"
Cohesion: 0.08
Nodes (33): Sheet(), FoundCard, Stamp, clock, PointsRoom(), look(), reset(), stamp() (+25 more)

### Community 48 - "state.ts"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 49 - "payload.ts"
Cohesion: 0.09
Nodes (38): asMedia(), MediaLike, ORIGIN, relativeUrl(), tehranDate(), DeskImage, getDesk(), toDeskImage() (+30 more)

### Community 50 - "next"
Cohesion: 0.08
Nodes (51): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+43 more)

### Community 51 - "SeasonFeature.tsx"
Cohesion: 0.18
Nodes (16): SeasonCard(), useNow(), Card(), houseCardClass, seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick (+8 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "HomeInstall.tsx"
Cohesion: 0.18
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 55 - "ranks.ts"
Cohesion: 0.18
Nodes (26): fromJalali(), pad(), seatsNow(), addDays(), cleanRules(), dealSeats(), DEFAULT_RULES, earnedTier() (+18 more)

### Community 56 - "menu/constants.ts"
Cohesion: 0.13
Nodes (19): NEW, ChoiceGroupVM, DietTag, Emblem, EMBLEM_ART, HOUR_RE, Ingredient, Ink (+11 more)

### Community 57 - "keys.ts"
Cohesion: 0.11
Nodes (25): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, Door (+17 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "home/data.ts"
Cohesion: 0.10
Nodes (45): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), g2d(), isLeapJalali() (+37 more)

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (26): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+18 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.15
Nodes (20): FirstAsk(), HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS (+12 more)

### Community 63 - "tehranDate"
Cohesion: 0.11
Nodes (25): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+17 more)

### Community 64 - "jsonld.tsx"
Cohesion: 0.14
Nodes (12): AboutPage(), revalidate, metadata, revalidate, CITY_NAMES, DAY_MAP, NOT_TO_CONFUSE, ORG_ID (+4 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Rail.tsx"
Cohesion: 0.14
Nodes (23): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+15 more)

### Community 67 - "ShopWindow.tsx"
Cohesion: 0.13
Nodes (19): Window, glide(), PageMap(), Part, sectionLabel(), Status, FIELDS, Picker() (+11 more)

### Community 68 - "read.mjs"
Cohesion: 0.19
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 69 - "skins.ts"
Cohesion: 0.26
Nodes (10): INKS, categorySkin(), FOLLOW_CATEGORY, INK_SKIN, isSkin(), itemSkin(), SKIN_VALUES, SkinDef (+2 more)

### Community 70 - "calls.ts"
Cohesion: 0.10
Nodes (33): dynamic, GET(), dynamic, POST(), dynamic, POST(), dynamic, GET() (+25 more)

### Community 71 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 72 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 73 - "tasks/actions.ts"
Cohesion: 0.17
Nodes (11): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod), کار تیمی (Team workflow guide) (+3 more)

### Community 74 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "Composer.tsx"
Cohesion: 0.09
Nodes (38): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+30 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.07
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "call-voices.mjs"
Cohesion: 0.18
Nodes (10): envFile, [model = 'gemini-3.8-flash-tts', voice = 'Zephyr'], ones, out, root, tables(), takes, tens (+2 more)

### Community 80 - "Tapes.tsx"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "surveys/queries.ts"
Cohesion: 0.22
Nodes (11): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+3 more)

### Community 83 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.14
Nodes (13): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room) (+5 more)

### Community 84 - "engine/server.ts"
Cohesion: 0.05
Nodes (84): dynamic, EnginePage(), metadata, manifest(), clientIp(), lockAction(), setModeAction(), SwitchResult (+76 more)

### Community 85 - "SailNav.tsx"
Cohesion: 0.28
Nodes (7): HeaderShell(), Move, MOVES, SailNav(), SiteHeader(), Logo(), Whale()

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "[locale]/menu/page.tsx"
Cohesion: 0.17
Nodes (18): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+10 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SiteFooter.tsx"
Cohesion: 0.15
Nodes (17): INDEXNOW_KEY, clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant() (+9 more)

### Community 91 - "Hall.ts"
Cohesion: 0.16
Nodes (9): clear(), Guest, GuestT, Hall, HallState, GAMES, isReadyGame(), GuestClaims (+1 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "ForYou.tsx"
Cohesion: 0.27
Nodes (8): Body(), ForYou(), mark(), markNoteAction(), clock, date, dayKey, whenFa()

### Community 96 - "FrameGate.tsx"
Cohesion: 0.23
Nodes (7): ago(), CallAlerts(), sleep(), Voice, CALL_REASON, StaffCall, StaffCalls

### Community 98 - "[locale]/games/page.tsx"
Cohesion: 0.16
Nodes (16): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+8 more)

### Community 99 - "views.tsx"
Cohesion: 0.18
Nodes (16): Desk, DeskCategory, BadgesView(), clamp(), Drag, FlavorView(), at(), Hours() (+8 more)

### Community 100 - "ref_vitest"
Cohesion: 0.13
Nodes (22): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Findable (+14 more)

### Community 101 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 102 - "ProfileHome.tsx"
Cohesion: 0.10
Nodes (23): announceCard(), ERRORS, MyCard(), STEPS, Moment, isTab(), Last, ProfileHome() (+15 more)

### Community 103 - "TableBell.tsx"
Cohesion: 0.14
Nodes (17): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, closeIcon (+9 more)

### Community 104 - "track"
Cohesion: 0.16
Nodes (17): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), optedOut(), queue (+9 more)

### Community 107 - "site.ts"
Cohesion: 0.08
Nodes (46): GET(), revalidate, GET(), revalidate, robots(), MEAL_LABEL, MenuPage(), revalidate (+38 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.15
Nodes (18): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+10 more)

### Community 110 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 111 - "counter/page.tsx"
Cohesion: 0.12
Nodes (21): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+13 more)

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
Cohesion: 0.09
Nodes (12): pages, OWNED, codes, tag, adminApi(), BASE, isOn(), KEEPER (+4 more)

### Community 118 - "tasks/actions.ts"
Cohesion: 0.39
Nodes (7): createNoteAction(), fresh(), mark(), NoteInput, seenNotesAction(), setNoteActiveAction(), dayFor()

### Community 119 - "Architecture doc"
Cohesion: 0.18
Nodes (9): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+1 more)

### Community 121 - "games/actions.ts"
Cohesion: 0.22
Nodes (15): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+7 more)

### Community 122 - "Voices.ts"
Cohesion: 0.09
Nodes (24): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+16 more)

### Community 123 - "HourPicks.tsx"
Cohesion: 0.21
Nodes (7): HourGlyph(), HourPicks(), Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote()

### Community 124 - "card.ts"
Cohesion: 0.09
Nodes (36): PointsBoard, activityOf(), CardFields, Drizzle, Found, isLive(), isTaken(), ladderOf() (+28 more)

### Community 125 - "games.ts"
Cohesion: 0.20
Nodes (11): avatarOf(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), AVATARS, avatarSrc(), isAvatar() (+3 more)

### Community 126 - "instagram-avatar-genz.cjs"
Cohesion: 0.20
Nodes (7): { chromium }, designs, fluke(), flukeMark(), fs, subs, T

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "payload.config.ts"
Cohesion: 0.07
Nodes (45): guardFields(), AnalyticsEvents, Authors, group, JournalCategories, Tags, GamePasses, allow() (+37 more)

### Community 130 - "config.ts"
Cohesion: 0.22
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 132 - "inkCenter.ts"
Cohesion: 0.24
Nodes (13): Fit, inkOf(), boxOf(), centerInk(), inkBox(), inkWorker(), inWorker(), keep() (+5 more)

### Community 133 - "ranges.ts"
Cohesion: 0.33
Nodes (5): Stats, RangeKey, RANGES, ViewKey, VIEWS

### Community 137 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 138 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 139 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 144 - "LiveRefresh.tsx"
Cohesion: 0.50
Nodes (4): firstAnswer, heard(), LIVE_EVENT, LiveRefresh()

### Community 149 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 151 - "toFaDigits"
Cohesion: 0.17
Nodes (19): Loading(), toFaDigits(), CardFront(), Ceremony(), story(), load(), saveStory(), storyBlob() (+11 more)

### Community 152 - "persian.ts"
Cohesion: 0.27
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, toLatinDigits(), weekday, slugify()

### Community 153 - "instagram-avatar.cjs"
Cohesion: 0.29
Nodes (7): fs, out(), reach(), sharp, svg(), T, whale()

### Community 154 - "members/collections.ts"
Cohesion: 0.17
Nodes (10): CardRulesGlobal, group, hidden(), MemberCodes, memberCollections, MemberPhotos, MemberPoints, MemberPrintRequests (+2 more)

### Community 155 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 160 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 173 - "RecordFlow.tsx"
Cohesion: 0.12
Nodes (22): metadata, RecordPage(), LABEL_STEPS, Photo, RecordFlow(), shrinkPhoto(), Stage, STEPS (+14 more)

### Community 176 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 178 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 182 - "members.spec.ts"
Cohesion: 0.38
Nodes (3): axe(), getCard(), latin()

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1181 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **48 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Stats.tsx`, `Gramophone.tsx`, `config.ts`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `TabSettings.tsx`, `TabPoints.tsx`, `server-only`, `TableRoom.tsx`, `counter/actions.ts`, `LiveRefresh.tsx`, `WritingDesk.tsx`, `VoiceRecorder.tsx`, `[locale]/page.tsx`, `toFaDigits`, `MenuExperience.tsx`, `[slug]/page/[n]/page.tsx`, `privacy/page.tsx`, `FlavorMap.tsx`, `formatPrice`, `ItemSheet.tsx`, `PhoneCorner.tsx`, `serverErrors.ts`, `[locale]/layout.tsx`, `json`, `Tapes.tsx`, `security.ts`, `react`, `apiGate`, `RecordFlow.tsx`, `MenuDesk.tsx`, `faNum`, `state.ts`, `payload.ts`, `SeasonFeature.tsx`, `keys.ts`, `web/package.json`, `WaysTable.tsx`, `tehranDate`, `jsonld.tsx`, `Rail.tsx`, `ShopWindow.tsx`, `Composer.tsx`, `next.config.ts`, `surveys/queries.ts`, `engine/server.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `[locale]/menu/page.tsx`, `SiteFooter.tsx`, `SectionGate.tsx`, `[locale]/games/page.tsx`, `views.tsx`, `ProfileHome.tsx`, `TableBell.tsx`, `track`, `site.ts`, `counter/page.tsx`, `InstagramShelf.tsx`, `tasks/actions.ts`, `games/actions.ts`, `HourPicks.tsx`, `games.ts`?**
  _High betweenness centrality (0.212) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1226890756302521 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Stats.tsx`, `Gramophone.tsx`, `Booth.tsx`, `MusicRoom.tsx`, `journal/[slug]/page.tsx`, `TabSettings.tsx`, `TabPoints.tsx`, `DoozTable.tsx`, `games.ts`, `server-only`, `TableRoom.tsx`, `counter/actions.ts`, `LiveRefresh.tsx`, `WritingDesk.tsx`, `VoiceRecorder.tsx`, `counter/page.tsx`, `[locale]/page.tsx`, `toFaDigits`, `MenuExperience.tsx`, `persian.ts`, `ItemSheet.tsx`, `FlavorMap.tsx`, `formatPrice`, `PhoneCorner.tsx`, `[locale]/layout.tsx`, `Tapes.tsx`, `trayStore.ts`, `player.ts`, `MenuDesk.tsx`, `faNum`, `RecordFlow.tsx`, `payload.ts`, `next`, `SeasonFeature.tsx`, `HomeInstall.tsx`, `web/package.json`, `WaysTable.tsx`, `Rail.tsx`, `ShopWindow.tsx`, `Composer.tsx`, `Insights.tsx`, `engine/server.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `ForYou.tsx`, `FrameGate.tsx`, `[locale]/games/page.tsx`, `views.tsx`, `SheetSwipe.tsx`, `ProfileHome.tsx`, `TableBell.tsx`, `track`, `site.ts`, `SurveyResults.tsx`, `SignboardRoom.tsx`, `HourPicks.tsx`, `games.ts`?**
  _High betweenness centrality (0.138) - this node is a cross-community bridge._
- **Should `Booth.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08974358974358974 - nodes in this community are weakly interconnected._
- **Why does `@payloadcms/db-postgres` connect `@payloadcms/db-postgres` to `payload.config.ts`, `20261001_224607_v3_staff_keys.ts`, `20261004_164725_v8_staff_photos.ts`, `20260930_015645_v2_music.ts`, `migrations/index.ts`, `20260930_022547_v2_menu_taste.ts`, `20261006_192307_v12_voice_moods.ts`, `ref_path`, `20261003_204607_v5_seasonal_items.ts`, `20261101_002201_v27a_tables_key.ts`, `20261102_233138_v28a_drink_ingredients.ts`, `reports/data.ts`, `20261006_233000_v13_game_passes.ts`, `20261007_004153_v14_menu_choices.ts`, `20261013_041522_v17_tasks_key.ts`, `20261005_022113_v10_about_faq.ts`, `20261013_041521_v16_staff_notes.ts`, `20261016_150125_v20_voice_listens.ts`, `20261017_080213_v21_home_instagram.ts`, `payload.ts`, `20260929_223055_initial.ts`, `20261017_221037_v22_instagram_abicafebar.ts`, `20261031_015029_v26a_cup_ingredients.ts`, `20261006_065057_v11_web_vitals.ts`, `20261101_002200_v27_cafe_tables.ts`, `menu/constants.ts`, `20261031_015100_v26_cup_layers.ts`, `20261108_151803_v31_member_links.ts`, `web/package.json`, `20261108_164101_v32_seen_tier.ts`, `20261007_015741_v15_members.ts`, `20261020_225353_v23_card_skins.ts`, `20261028_010023_v24_voice_photo_shown.ts`, `20261029_115200_v25a_menu_emblems_tags.ts`, `20261108_170451_v33_table_calls.ts`, `20261108_173557_v34_urgent_call.ts`, `Insights.tsx`, `engine/server.ts`, `20261004_151351_v7_voice_photos.ts`, `seed.ts`, `20261002_131854_v4_counter_rooms.ts`, `card.ts`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._