# Graph Report - Abi Cafe  (2026-10-28)

## Corpus Check
- 506 files · ~301,611 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 88 file(s) not represented in the graph (top: .css 75, (none) 8, .example 2)

## Summary
- 3242 nodes · 9026 edges · 160 communities (131 shown, 29 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 106 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `a69c587c`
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
- [locale]/menu/page.tsx
- SurveyDesk.tsx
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
- reports/data.ts
- ItemSheet.tsx
- faNum
- engine/page.tsx
- Dooz.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- اتاق‌ها (staff rooms, one per door)
- Tapes.tsx
- tokens/src/index.ts
- [locale]/menu/page.tsx
- kit.tsx
- seed.ts
- payload.config.ts
- trayStore.ts
- VoiceRecorder.tsx
- MenuDesk
- surveys/data.ts
- MenuDesk.tsx
- config.ts
- demo-voices.ts
- payload
- next
- SeasonFeature.tsx
- contracts/package.json
- compilerOptions
- [locale]/layout.tsx
- security.ts
- import-music.ts
- HourPicks.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- ref_path
- web/package.json
- WaysTable.tsx
- menu/route.ts
- Shell.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- ref_vitest
- home/data.ts
- devDependencies
- HomeInstall.tsx
- DieCard.tsx
- passes.ts
- payload
- engine/sections.ts
- TicketBooth.tsx
- update.sh
- SailNav.tsx
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- counter/actions.ts
- EngineRoom.tsx
- next.config.ts
- instagram.ts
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
- holds
- [locale]/page.tsx
- RecordFlow.tsx
- llms.ts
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
- RichText.tsx
- surveys/queries.ts
- skins.ts
- SurveyResults.tsx
- Surveys.ts
- engine/server.ts
- persianText.ts
- CardStamp.tsx
- SheetSwipe.tsx
- MyCard.tsx
- install-git-hooks.sh
- AGENTS.md
- Morning daily job (archive board, expire sold-out, roll up stats)
- cdn-mode.sh
- engine-setup.sh
- [locale]/games/page.tsx
- fonts.ts
- InstagramShelf.tsx
- LiveRefresh.tsx
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 163 edges
2. `next` - 128 edges
3. `toFaDigits()` - 108 edges
4. `react` - 105 edges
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
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md

## Import Cycles
- None detected.

## Communities (160 total, 29 thin omitted)

### Community 0 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.06
Nodes (63): formatDuration(), searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons() (+55 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (23): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPost (+15 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.06
Nodes (59): Cover(), Deck(), Dots(), Incoming, inView(), measure(), moveTo(), MusicRoom() (+51 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (37): SECURE_COOKIES, codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar (+29 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.09
Nodes (63): getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+55 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (29): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+21 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.24
Nodes (13): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+5 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.07
Nodes (43): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+35 more)

### Community 12 - "faNum"
Cohesion: 0.12
Nodes (26): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+18 more)

### Community 13 - "home/data.ts"
Cohesion: 0.11
Nodes (26): daysBetween(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), getShelf(), idOf(), Pick, SeasonSheet (+18 more)

### Community 14 - "[locale]/menu/page.tsx"
Cohesion: 0.16
Nodes (19): robots(), AboutPage(), revalidate, MEAL_LABEL, MenuPage(), revalidate, metadata, revalidate (+11 more)

### Community 15 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (13): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+5 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (18): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+10 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (42): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+34 more)

### Community 19 - "SurveyRunner.tsx"
Cohesion: 0.15
Nodes (20): getSource(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer() (+12 more)

### Community 20 - "Architecture doc"
Cohesion: 0.14
Nodes (13): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks) (+5 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.23
Nodes (10): HarborHero(), HERO_ART, Daypart, daypartNow(), DAYPARTS, cx(), Key(), MenuKey() (+2 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.13
Nodes (31): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+23 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.08
Nodes (37): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+29 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (36): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+28 more)

### Community 26 - "jsonld.tsx"
Cohesion: 0.13
Nodes (27): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+19 more)

### Community 27 - "reports/data.ts"
Cohesion: 0.12
Nodes (22): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+14 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.12
Nodes (25): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+17 more)

### Community 29 - "faNum"
Cohesion: 0.10
Nodes (28): Picker(), Sheet(), CategoryEditor(), SignView(), setAnnouncementAction(), setOptionOutAction(), setOutAction(), setSpecialAction() (+20 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.17
Nodes (13): DoozState, PlayerT, Seat, isFull(), LINES, Mark, winningLine(), GuestT (+5 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.13
Nodes (31): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+23 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (13): CLAUDE.md (project instructions for Claude), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), packages/contracts (zod schemas + zod-free constants), packages/tokens (colour/type/space/motion tokens), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+5 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.13
Nodes (13): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room) (+5 more)

### Community 36 - "Tapes.tsx"
Cohesion: 0.10
Nodes (40): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+32 more)

### Community 37 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 38 - "[locale]/menu/page.tsx"
Cohesion: 0.13
Nodes (21): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+13 more)

### Community 39 - "kit.tsx"
Cohesion: 0.10
Nodes (26): dynamic, MePage(), metadata, LoginResult, PasswordResult, Eye(), JsFlag(), ExitIcon() (+18 more)

### Community 40 - "seed.ts"
Cohesion: 0.12
Nodes (22): OFF_MENU, ctx(), main(), brand(), ctx(), dirname, Doc, ensureBucket() (+14 more)

### Community 41 - "payload.config.ts"
Cohesion: 0.12
Nodes (18): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+10 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.20
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "VoiceRecorder.tsx"
Cohesion: 0.22
Nodes (16): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+8 more)

### Community 44 - "MenuDesk"
Cohesion: 0.14
Nodes (13): blank(), hourFa(), mealHours(), MenuDesk(), categoryShown(), flag(), moveCat(), moveItem() (+5 more)

### Community 45 - "surveys/data.ts"
Cohesion: 0.20
Nodes (16): getNotebook(), NoteSurvey, toDraft(), aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow (+8 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (42): faMoney(), Desk, DeskCategory, DeskItem, DeskShelf, Filters, GAPS, Has() (+34 more)

### Community 47 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.12
Nodes (13): Demo, DEMOS, dirname, hum(), ref(), run(), sharp, brand (+5 more)

### Community 49 - "payload"
Cohesion: 0.14
Nodes (16): pausedKeys(), allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField(), userOf() (+8 more)

### Community 50 - "next"
Cohesion: 0.07
Nodes (47): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+39 more)

### Community 51 - "SeasonFeature.tsx"
Cohesion: 0.23
Nodes (14): SeasonCard(), useNow(), Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, SeasonTile() (+6 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "[locale]/layout.tsx"
Cohesion: 0.13
Nodes (21): CounterLayout(), metadata, viewport, generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd() (+13 more)

### Community 55 - "security.ts"
Cohesion: 0.11
Nodes (46): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), DELETE() (+38 more)

### Community 56 - "import-music.ts"
Cohesion: 0.20
Nodes (9): ctx(), dirname, run(), sleeveImage(), MUSIC, call(), created, photoFile (+1 more)

### Community 57 - "HourPicks.tsx"
Cohesion: 0.18
Nodes (8): Pick, HourGlyph(), HourPicks(), Daypart, LAYERS, TABLE_CUP, ChalkNote(), react-dom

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
Cohesion: 0.14
Nodes (21): FirstAsk(), HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS (+13 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "Shell.tsx"
Cohesion: 0.08
Nodes (47): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+39 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "ref_vitest"
Cohesion: 0.20
Nodes (9): token(), until(), wait(), fakeReq(), revalidateSite, runAfterChange(), sign(), signGuestToken() (+1 more)

### Community 67 - "home/data.ts"
Cohesion: 0.24
Nodes (9): Window, glide(), HOLDS, label(), SectionOrder(), HOME_SECTION_LABELS, HOME_SECTIONS, homeOrder() (+1 more)

### Community 68 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 69 - "HomeInstall.tsx"
Cohesion: 0.18
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 70 - "DieCard.tsx"
Cohesion: 0.29
Nodes (7): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS

### Community 71 - "passes.ts"
Cohesion: 0.18
Nodes (18): dynamic, POST(), dynamic, GET(), cleanFa(), Claim, claimPass(), currentPass() (+10 more)

### Community 72 - "payload"
Cohesion: 0.09
Nodes (16): Item, MEALS, onRequestError(), G, GamePasses, group, hidden(), MemberCodes (+8 more)

### Community 73 - "engine/sections.ts"
Cohesion: 0.19
Nodes (19): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), CounterMode, DEFAULT_MODES, GUEST_MODES (+11 more)

### Community 74 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.11
Nodes (13): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, member-sessions (abi_member cookie, 180 days) (+5 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "counter/actions.ts"
Cohesion: 0.13
Nodes (36): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), normUsername() (+28 more)

### Community 80 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

### Community 81 - "next.config.ts"
Cohesion: 0.18
Nodes (9): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms (+1 more)

### Community 82 - "instagram.ts"
Cohesion: 0.23
Nodes (13): Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count(), counts(), decode() (+5 more)

### Community 83 - "Voices.ts"
Cohesion: 0.15
Nodes (12): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+4 more)

### Community 84 - "jalali.ts"
Cohesion: 0.19
Nodes (21): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+13 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (21): deviceOf(), dynamic, POST(), ANALYTICS_EVENTS, QuestionShape, analyticsBatchSchema, analyticsEventSchema, answerValueSchema (+13 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "views.tsx"
Cohesion: 0.12
Nodes (22): Dropdown(), HOURS, Option, QUARTERS, TimePick(), usePhone(), Pick(), BadgesView() (+14 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "session.ts"
Cohesion: 0.19
Nodes (15): dynamic, KeysPage(), metadata, dynamic, LoginPage(), metadata, safeNext(), logoutAction() (+7 more)

### Community 91 - "Hall"
Cohesion: 0.21
Nodes (5): clear(), Guest, Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.18
Nodes (11): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+3 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "tehranDate"
Cohesion: 0.09
Nodes (31): dynamic, metadata, TasksPage(), Body(), ForYou(), mark(), markNoteAction(), Kind (+23 more)

### Community 96 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 98 - "proxy.ts"
Cohesion: 0.13
Nodes (22): manifest(), everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap() (+14 more)

### Community 99 - "Dooz"
Cohesion: 0.29
Nodes (3): Dooz, DoozPlayer, canPlay()

### Community 100 - "keys.ts"
Cohesion: 0.21
Nodes (8): guardFields(), grantedKeys(), KEY_NAMES, LEGACY_ROLE_KEYS, PresetName, PRESETS, RINGS, TagInk

### Community 101 - "holds"
Cohesion: 0.13
Nodes (20): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+12 more)

### Community 102 - "[locale]/page.tsx"
Cohesion: 0.22
Nodes (9): HomePage(), revalidate, EMBLEM_ART, getRecords(), HomeFlow(), Slotted, SpotlightWall(), getHomePage (+1 more)

### Community 103 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (21): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+13 more)

### Community 104 - "llms.ts"
Cohesion: 0.18
Nodes (13): GET(), revalidate, GET(), revalidate, GET(), revalidate, hoursLine(), llmsText() (+5 more)

### Community 105 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 107 - "track"
Cohesion: 0.16
Nodes (15): metadata, NotFound(), flush(), flushTrack(), optedOut(), queue, sessionId(), track() (+7 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 110 - "persian.ts"
Cohesion: 0.18
Nodes (11): FlavorMap(), FRESH, Marks(), Pen(), Props, Step, still(), STRONG (+3 more)

### Community 112 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 114 - "Posts.ts"
Cohesion: 0.13
Nodes (15): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+7 more)

### Community 116 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 117 - "@playwright/test"
Cohesion: 0.07
Nodes (15): [path = '/', name = 'page'], pages, stamp, OWNED, codes, tag, adminApi(), BASE (+7 more)

### Community 118 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, toLatinDigits(), weekday, slugify()

### Community 119 - "کار تیمی (Team workflow guide)"
Cohesion: 0.24
Nodes (7): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), کار تیمی (Team workflow guide), graphify setup (uv tool install graphifyy, graphify hook install merge driver), Shared hot-spot files (coordinate before editing)

### Community 120 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 121 - "RichText.tsx"
Cohesion: 0.24
Nodes (9): Embed(), parseEmbed(), Provider, BlockNode, converters(), FigureFields, GalleryFields, QAFields (+1 more)

### Community 122 - "surveys/queries.ts"
Cohesion: 0.20
Nodes (12): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+4 more)

### Community 123 - "skins.ts"
Cohesion: 0.11
Nodes (25): SkinPicker(), ChoiceGroupVM, DietTag, EMBLEMS, HOUR_RE, Ingredient, INKS, MEALS (+17 more)

### Community 124 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 125 - "Surveys.ts"
Cohesion: 0.24
Nodes (7): formatSlug(), slugField(), common, options, questionBlocks, surveyResultsAccess, Surveys

### Community 126 - "engine/server.ts"
Cohesion: 0.20
Nodes (19): device(), engineConfigured(), engineOwner(), engineSession(), loadEngine(), lockEngine(), log(), OWNER() (+11 more)

### Community 127 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 128 - "CardStamp.tsx"
Cohesion: 0.39
Nodes (5): CARD_EVENT, CardHint, readCardHint(), CardStamp(), MEMBER_HINT_COOKIE

### Community 129 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 130 - "MyCard.tsx"
Cohesion: 0.08
Nodes (30): dynamic, MePage(), metadata, announceCard(), CardFace(), ERRORS, MyCard(), Profile() (+22 more)

### Community 133 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 137 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 138 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 152 - "InstagramShelf.tsx"
Cohesion: 0.18
Nodes (15): toFaDigits(), tehranDate(), BoardCategory, BoardShelf, getBoard(), offSeason(), Album(), count() (+7 more)

### Community 158 - "LiveRefresh.tsx"
Cohesion: 0.50
Nodes (4): firstAnswer, heard(), LIVE_EVENT, LiveRefresh()

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1020 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **29 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `CardStamp.tsx`, `Gramophone.tsx`, `MyCard.tsx`, `PhoneCorner.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `[locale]/games/page.tsx`, `fonts.ts`, `Stats.tsx`, `home/data.ts`, `[locale]/menu/page.tsx`, `SurveyDesk.tsx`, `WritingDesk.tsx`, `SurveyRunner.tsx`, `HarborHero.tsx`, `ItemCard.tsx`, `InstagramShelf.tsx`, `jsonld.tsx`, `ItemSheet.tsx`, `faNum`, `engine/page.tsx`, `LiveRefresh.tsx`, `MenuExperience.tsx`, `Tapes.tsx`, `[locale]/menu/page.tsx`, `kit.tsx`, `VoiceRecorder.tsx`, `MenuDesk.tsx`, `config.ts`, `SeasonFeature.tsx`, `[locale]/layout.tsx`, `security.ts`, `HourPicks.tsx`, `web/package.json`, `WaysTable.tsx`, `menu/route.ts`, `Shell.tsx`, `DieCard.tsx`, `passes.ts`, `payload`, `TicketBooth.tsx`, `SailNav.tsx`, `counter/actions.ts`, `EngineRoom.tsx`, `next.config.ts`, `(payload)/layout.tsx`, `views.tsx`, `session.ts`, `SectionGate.tsx`, `tehranDate`, `proxy.ts`, `[locale]/page.tsx`, `RecordFlow.tsx`, `track`, `persian.ts`, `SignboardRoom.tsx`, `surveys/queries.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.230) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `PhoneCorner.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12315270935960591 - nodes in this community are weakly interconnected._
- **Why does `react` connect `kit.tsx` to `CardStamp.tsx`, `Gramophone.tsx`, `Booth.tsx`, `MyCard.tsx`, `MusicRoom.tsx`, `PhoneCorner.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `Stats.tsx`, `SheetSwipe.tsx`, `games.ts`, `faNum`, `home/data.ts`, `SurveyDesk.tsx`, `PageLoading.tsx`, `WritingDesk.tsx`, `SurveyRunner.tsx`, `HarborHero.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `ItemSheet.tsx`, `faNum`, `engine/page.tsx`, `LiveRefresh.tsx`, `MenuExperience.tsx`, `Tapes.tsx`, `[locale]/menu/page.tsx`, `trayStore.ts`, `VoiceRecorder.tsx`, `MenuDesk.tsx`, `config.ts`, `SeasonFeature.tsx`, `[locale]/layout.tsx`, `HourPicks.tsx`, `web/package.json`, `WaysTable.tsx`, `Shell.tsx`, `home/data.ts`, `HomeInstall.tsx`, `DieCard.tsx`, `TicketBooth.tsx`, `SailNav.tsx`, `Insights.tsx`, `counter/actions.ts`, `EngineRoom.tsx`, `(payload)/layout.tsx`, `views.tsx`, `session.ts`, `tehranDate`, `[locale]/page.tsx`, `RecordFlow.tsx`, `llms.ts`, `track`, `persian.ts`, `SignboardRoom.tsx`, `RichText.tsx`, `SurveyResults.tsx`?**
  _High betweenness centrality (0.164) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08961038961038961 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `Booth.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `home/data.ts`, `[locale]/menu/page.tsx`, `WritingDesk.tsx`, `InstagramShelf.tsx`, `PricesRoom.tsx`, `jsonld.tsx`, `reports/data.ts`, `faNum`, `engine/page.tsx`, `Tapes.tsx`, `[locale]/menu/page.tsx`, `surveys/data.ts`, `MenuDesk.tsx`, `next`, `security.ts`, `Shell.tsx`, `passes.ts`, `TicketBooth.tsx`, `counter/actions.ts`, `contracts/src/index.ts`, `session.ts`, `tehranDate`, `proxy.ts`, `[locale]/page.tsx`, `llms.ts`, `SignboardRoom.tsx`, `surveys/queries.ts`, `skins.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._