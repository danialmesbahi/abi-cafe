# Graph Report - Abi Cafe  (2026-10-28)

## Corpus Check
- 507 files · ~302,097 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 88 file(s) not represented in the graph (top: .css 75, (none) 8, .example 2)

## Summary
- 3244 nodes · 9031 edges · 155 communities (121 shown, 34 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 106 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0bb34d29`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- PhoneCorner.tsx
- Gramophone.tsx
- Booth.tsx
- instagramFeed.ts
- MusicRoom.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SiteFooter.tsx
- Stats.tsx
- dependencies
- games.ts
- faNum
- home/data.ts
- voices/data.ts
- tags.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- SurveyRunner.tsx
- Architecture doc
- HarborHero.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- PricesRoom.tsx
- jsonld.tsx
- read.mjs
- ItemSheet.tsx
- faNum
- engine/page.tsx
- Dooz.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- اتاق‌ها (staff rooms, one per door)
- Tapes.tsx
- counter/page.tsx
- [locale]/menu/page.tsx
- kit.tsx
- seed.ts
- payload.config.ts
- trayStore.ts
- VoiceRecorder.tsx
- menu/actions.ts
- src/constants.ts
- MenuDesk.tsx
- config.ts
- demo-voices.ts
- MenuItems.ts
- next
- season.spec.ts
- contracts/package.json
- compilerOptions
- [locale]/layout.tsx
- security.ts
- import-music.ts
- Booth
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- ref_path
- web/package.json
- WaysTable.tsx
- menu/route.ts
- Rail.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- boot.ts
- home/data.ts
- devDependencies
- HomeInstall.tsx
- DieCard.tsx
- games/actions.ts
- holds
- engine/sections.ts
- TicketBooth.tsx
- update.sh
- counter-music.spec.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- counter/actions.ts
- EngineRoom.tsx
- next.config.ts
- SeasonLayer.tsx
- Voices.ts
- jalali.ts
- contracts/src/index.ts
- (payload)/layout.tsx
- views.tsx
- setup-password.sh
- tokens/package.json
- session.ts
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- tehranDate
- pwa.ts
- @payloadcms/db-postgres
- proxy.ts
- Dooz
- keys.ts
- Users.ts
- serverErrors.ts
- RecordFlow.tsx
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
- persian.ts
- کار تیمی (Team workflow guide)
- طرح پروفایل مهمان‌ها («کارت آبی»)
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- surveys/queries.ts
- shot.mjs
- SurveyResults.tsx
- payload
- engine/server.ts
- persianText.ts
- MyCard.tsx
- install-git-hooks.sh
- AGENTS.md
- Morning daily job (archive board, expire sold-out, roll up stats)
- cdn-mode.sh
- engine-setup.sh
- passes.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 163 edges
2. `next` - 128 edges
3. `toFaDigits()` - 108 edges
4. `react` - 106 edges
5. `faNum()` - 68 edges
6. `actor()` - 63 edges
7. `say()` - 58 edges
8. `payload` - 44 edges
9. `MenuDesk()` - 40 edges
10. `holds()` - 38 edges

## Surprising Connections (you probably didn't know these)
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `Adding a staff area: key -> door -> room -> collection access` --semantically_similar_to--> `Adding future modules (store, artists, events, membership)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/architecture.md

## Import Cycles
- None detected.

## Communities (155 total, 34 thin omitted)

### Community 0 - "PhoneCorner.tsx"
Cohesion: 0.15
Nodes (18): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+10 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.11
Nodes (33): formatDuration(), Toast, useDialog(), RATES, useAudio(), VoiceAudio, Back(), Bars() (+25 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.07
Nodes (47): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), Album() (+39 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (43): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction(), TONES (+35 more)

### Community 5 - "members/server.ts"
Cohesion: 0.07
Nodes (42): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac() (+34 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.13
Nodes (43): generateStaticParams(), getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), deleteCategoryAction(), deleteItemAction(), first() (+35 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.07
Nodes (42): ArticlePage(), authorLd(), generateMetadata(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN (+34 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.12
Nodes (22): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+14 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.08
Nodes (52): dynamic, metadata, ReportsRoom(), DEVICES, Drizzle, getStats(), HOSTS, ItemRow (+44 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.11
Nodes (29): Invite, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+21 more)

### Community 12 - "faNum"
Cohesion: 0.08
Nodes (42): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+34 more)

### Community 13 - "home/data.ts"
Cohesion: 0.21
Nodes (18): jalaliDayMonth(), toJalali(), fa(), LENGTHS, SeasonDraft, SeasonPicker(), SeasonsView(), SeasonMini() (+10 more)

### Community 14 - "voices/data.ts"
Cohesion: 0.11
Nodes (26): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), NO_STATS (+18 more)

### Community 15 - "tags.ts"
Cohesion: 0.12
Nodes (29): fromFile(), empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4() (+21 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (18): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+10 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.08
Nodes (43): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+35 more)

### Community 19 - "SurveyRunner.tsx"
Cohesion: 0.16
Nodes (19): getSource(), FirstAsk(), Answers, Final(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer() (+11 more)

### Community 20 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.14
Nodes (17): HomePage(), revalidate, HarborHero(), HERO_ART, HomeFlow(), Slotted, SpotlightWall(), Daypart (+9 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.15
Nodes (27): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+19 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (37): useHeldFrame(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing() (+29 more)

### Community 26 - "jsonld.tsx"
Cohesion: 0.11
Nodes (38): AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+30 more)

### Community 27 - "read.mjs"
Cohesion: 0.19
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (41): toFaDigits(), Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf() (+33 more)

### Community 29 - "faNum"
Cohesion: 0.15
Nodes (15): Picker(), Sheet(), AnnounceSheet(), Entry, Group, IDEAS, initial(), Mark() (+7 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.09
Nodes (39): HourGlyph(), HourPicks(), DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph() (+31 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 36 - "Tapes.tsx"
Cohesion: 0.09
Nodes (41): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+33 more)

### Community 37 - "counter/page.tsx"
Cohesion: 0.11
Nodes (21): dynamic, art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata (+13 more)

### Community 38 - "[locale]/menu/page.tsx"
Cohesion: 0.11
Nodes (28): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+20 more)

### Community 39 - "kit.tsx"
Cohesion: 0.11
Nodes (25): dynamic, MePage(), metadata, LoginResult, PasswordResult, Eye(), JsFlag(), ExitIcon() (+17 more)

### Community 40 - "seed.ts"
Cohesion: 0.12
Nodes (22): OFF_MENU, ctx(), main(), brand(), ctx(), dirname, Doc, ensureBucket() (+14 more)

### Community 41 - "payload.config.ts"
Cohesion: 0.11
Nodes (17): AnalyticsEvents, Authors, group, JournalCategories, Tags, MEDIA_KEYS, notifyVoiceTask, purgeAnalyticsTask (+9 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "VoiceRecorder.tsx"
Cohesion: 0.20
Nodes (17): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+9 more)

### Community 44 - "menu/actions.ts"
Cohesion: 0.08
Nodes (31): CategoryDraft, CategoryDraftInput, deleteShelfAction(), Flags, ItemDraft, ItemDraftInput, money, reorderCategoriesAction() (+23 more)

### Community 45 - "src/constants.ts"
Cohesion: 0.22
Nodes (12): aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow, responsesToCsv(), baseMime(), QUESTION_TYPES (+4 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (52): faMoney(), Filters, GAPS, Has(), HasIcon, hourFa(), ING, INK_HEX (+44 more)

### Community 47 - "config.ts"
Cohesion: 0.12
Nodes (11): metadata, defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter() (+3 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.13
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), brand, fs (+4 more)

### Community 49 - "MenuItems.ts"
Cohesion: 0.16
Nodes (10): guardFields(), allowField(), MenuChoices, DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges() (+2 more)

### Community 50 - "next"
Cohesion: 0.09
Nodes (43): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+35 more)

### Community 51 - "season.spec.ts"
Cohesion: 0.27
Nodes (9): addMonths(), monthsRange(), MONTH_THEMES, lastYear, MORE, now, OFF, setSeason() (+1 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "[locale]/layout.tsx"
Cohesion: 0.08
Nodes (39): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+31 more)

### Community 55 - "security.ts"
Cohesion: 0.09
Nodes (59): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+51 more)

### Community 56 - "import-music.ts"
Cohesion: 0.20
Nodes (9): ctx(), dirname, run(), sleeveImage(), MUSIC, call(), created, photoFile (+1 more)

### Community 57 - "Booth"
Cohesion: 0.24
Nodes (7): Booth(), decide(), dropPhoto(), moveOn(), saveWords(), undo(), byDay()

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "ref_path"
Cohesion: 0.09
Nodes (16): vite-tsconfig-paths, args, { chromium }, dir, path, repo, startLandscape, startModel (+8 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.13
Nodes (24): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+16 more)

### Community 64 - "Rail.tsx"
Cohesion: 0.17
Nodes (19): badgesAction(), BadgeContext, Badges, FrameGate(), useBadges(), Now, nowInTehran(), onHover (+11 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "boot.ts"
Cohesion: 0.40
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 67 - "home/data.ts"
Cohesion: 0.16
Nodes (16): daysBetween(), getShelf(), idOf(), Pick, SeasonSheet, Shelf, thumb(), Window (+8 more)

### Community 68 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 69 - "HomeInstall.tsx"
Cohesion: 0.10
Nodes (20): dynamic, metadata, TodayRoom(), tehranDayLine(), Board, BoardCategory, BoardItem, BoardShelf (+12 more)

### Community 70 - "DieCard.tsx"
Cohesion: 0.15
Nodes (12): ChoiceGroupVM, between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS (+4 more)

### Community 71 - "games/actions.ts"
Cohesion: 0.27
Nodes (13): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, ticketOf(), TicketState, joinBase(), joinUrl() (+5 more)

### Community 72 - "holds"
Cohesion: 0.13
Nodes (22): GamePasses, allow(), holdsWorking(), isStaff(), nobody(), publishedOrStaff(), staffField(), userOf() (+14 more)

### Community 73 - "engine/sections.ts"
Cohesion: 0.15
Nodes (16): manifest(), closed, EngineLog, EngineRoom, CounterMode, DEFAULT_MODES, GUEST_MODES, GuestMode (+8 more)

### Community 74 - "TicketBooth.tsx"
Cohesion: 0.16
Nodes (18): Ticket, at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip(), QrGlyph() (+10 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.11
Nodes (13): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, member-sessions (abi_member cookie, 180 days) (+5 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "counter/actions.ts"
Cohesion: 0.17
Nodes (27): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+19 more)

### Community 80 - "EngineRoom.tsx"
Cohesion: 0.13
Nodes (23): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+15 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 83 - "Voices.ts"
Cohesion: 0.15
Nodes (12): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+4 more)

### Community 84 - "jalali.ts"
Cohesion: 0.35
Nodes (13): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+5 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.07
Nodes (26): token(), until(), wait(), getMenu, fakeReq(), revalidateSite, runAfterChange(), ANALYTICS_EVENTS (+18 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "views.tsx"
Cohesion: 0.12
Nodes (22): JALALI_MONTHS, Dropdown(), HOURS, Option, QUARTERS, TimePick(), usePhone(), Pick() (+14 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "session.ts"
Cohesion: 0.22
Nodes (12): dynamic, KeysPage(), metadata, dynamic, LoginPage(), metadata, safeNext(), getStaff (+4 more)

### Community 91 - "Hall"
Cohesion: 0.15
Nodes (10): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, GAMES (+2 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "tehranDate"
Cohesion: 0.10
Nodes (35): tehranDate(), Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction() (+27 more)

### Community 96 - "pwa.ts"
Cohesion: 0.31
Nodes (9): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+1 more)

### Community 98 - "proxy.ts"
Cohesion: 0.26
Nodes (11): sectionOfPath(), snapshot, config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL (+3 more)

### Community 100 - "keys.ts"
Cohesion: 0.09
Nodes (36): ClosedRoom(), dynamic, metadata, Face(), KeyBoard(), label(), NewPersonSheet(), ordered() (+28 more)

### Community 101 - "Users.ts"
Cohesion: 0.28
Nodes (8): audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL, Users

### Community 103 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (28): metadata, RecordPage(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+20 more)

### Community 104 - "site.ts"
Cohesion: 0.13
Nodes (21): GET(), revalidate, GET(), revalidate, robots(), everything(), globalChange(), lastChange() (+13 more)

### Community 105 - "qr.ts"
Cohesion: 0.12
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 107 - "track"
Cohesion: 0.20
Nodes (14): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), optedOut(), queue (+6 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 110 - "persian.ts"
Cohesion: 0.19
Nodes (11): FlavorMap(), FRESH, Marks(), Pen(), Props, Step, still(), STRONG (+3 more)

### Community 112 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 114 - "Posts.ts"
Cohesion: 0.16
Nodes (11): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit, Posts (+3 more)

### Community 116 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 117 - "@playwright/test"
Cohesion: 0.10
Nodes (12): pages, OWNED, codes, tag, adminApi(), BASE, isOn(), KEEPER (+4 more)

### Community 118 - "persian.ts"
Cohesion: 0.21
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), toLatinDigits(), weekday (+2 more)

### Community 119 - "کار تیمی (Team workflow guide)"
Cohesion: 0.14
Nodes (15): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+7 more)

### Community 120 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 121 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 122 - "surveys/queries.ts"
Cohesion: 0.19
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 124 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 125 - "payload"
Cohesion: 0.13
Nodes (14): Item, MEALS, formatSlug(), slugField(), MenuCategories, EMBLEMS, HOUR_RE, FOLLOW_INK (+6 more)

### Community 126 - "engine/server.ts"
Cohesion: 0.22
Nodes (17): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+9 more)

### Community 127 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 130 - "MyCard.tsx"
Cohesion: 0.08
Nodes (33): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+25 more)

### Community 133 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 137 - "passes.ts"
Cohesion: 0.09
Nodes (29): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+21 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1020 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **34 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `config.ts` to `PhoneCorner.tsx`, `Gramophone.tsx`, `MyCard.tsx`, `instagramFeed.ts`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `Stats.tsx`, `passes.ts`, `faNum`, `WritingDesk.tsx`, `SurveyRunner.tsx`, `HarborHero.tsx`, `ItemCard.tsx`, `jsonld.tsx`, `ItemSheet.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `Tapes.tsx`, `counter/page.tsx`, `[locale]/menu/page.tsx`, `kit.tsx`, `VoiceRecorder.tsx`, `menu/actions.ts`, `MenuDesk.tsx`, `next`, `[locale]/layout.tsx`, `security.ts`, `web/package.json`, `WaysTable.tsx`, `menu/route.ts`, `Rail.tsx`, `home/data.ts`, `HomeInstall.tsx`, `DieCard.tsx`, `games/actions.ts`, `engine/sections.ts`, `TicketBooth.tsx`, `counter/actions.ts`, `EngineRoom.tsx`, `next.config.ts`, `(payload)/layout.tsx`, `views.tsx`, `session.ts`, `SectionGate.tsx`, `tehranDate`, `proxy.ts`, `keys.ts`, `serverErrors.ts`, `RecordFlow.tsx`, `site.ts`, `track`, `persian.ts`, `SignboardRoom.tsx`, `surveys/queries.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.219) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `react` connect `kit.tsx` to `PhoneCorner.tsx`, `Gramophone.tsx`, `Booth.tsx`, `MyCard.tsx`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `Stats.tsx`, `passes.ts`, `games.ts`, `faNum`, `PageLoading.tsx`, `WritingDesk.tsx`, `SurveyRunner.tsx`, `HarborHero.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `ItemSheet.tsx`, `faNum`, `engine/page.tsx`, `MenuExperience.tsx`, `Tapes.tsx`, `[locale]/menu/page.tsx`, `trayStore.ts`, `VoiceRecorder.tsx`, `menu/actions.ts`, `MenuDesk.tsx`, `config.ts`, `[locale]/layout.tsx`, `web/package.json`, `WaysTable.tsx`, `Rail.tsx`, `home/data.ts`, `HomeInstall.tsx`, `DieCard.tsx`, `TicketBooth.tsx`, `Insights.tsx`, `counter/actions.ts`, `EngineRoom.tsx`, `SeasonLayer.tsx`, `(payload)/layout.tsx`, `views.tsx`, `session.ts`, `tehranDate`, `keys.ts`, `RecordFlow.tsx`, `track`, `persian.ts`, `SignboardRoom.tsx`, `SurveyResults.tsx`?**
  _High betweenness centrality (0.154) - this node is a cross-community bridge._
- **Should `Booth.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1101010101010101 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `MusicRoom.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `Stats.tsx`, `passes.ts`, `faNum`, `voices/data.ts`, `WritingDesk.tsx`, `HarborHero.tsx`, `PricesRoom.tsx`, `jsonld.tsx`, `engine/page.tsx`, `[locale]/menu/page.tsx`, `kit.tsx`, `menu/actions.ts`, `next`, `[locale]/layout.tsx`, `security.ts`, `Rail.tsx`, `boot.ts`, `home/data.ts`, `HomeInstall.tsx`, `DieCard.tsx`, `games/actions.ts`, `counter/actions.ts`, `session.ts`, `tehranDate`, `keys.ts`, `site.ts`, `SignboardRoom.tsx`, `surveys/queries.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.061) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._