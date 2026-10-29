# Graph Report - Abi Cafe  (2026-10-29)

## Corpus Check
- 511 files · ~308,700 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 88 file(s) not represented in the graph (top: .css 75, (none) 8, .example 2)

## Summary
- 3293 nodes · 9201 edges · 163 communities (131 shown, 32 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 107 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `49a52649`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- menu/constants.ts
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
- TicketBooth.tsx
- home/data.ts
- [locale]/games/page.tsx
- DoozTable.tsx
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- src/constants.ts
- PhoneCorner.tsx
- HarborHero.tsx
- ItemCard.tsx
- counter/layout.tsx
- games/package.json
- PricesRoom.tsx
- jsonld.tsx
- [locale]/menu/page.tsx
- ItemSheet.tsx
- TodayBoard.tsx
- engine/page.tsx
- Dooz.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- اتاق‌ها (staff rooms, one per door)
- Surveys.ts
- instagramFeed.ts
- tokens/src/index.ts
- counter/actions.ts
- seed.ts
- payload.config.ts
- trayStore.ts
- ErrorWatch.tsx
- find.ts
- menu/queries.ts
- MenuDesk.tsx
- config.ts
- surveys-and-seo.test.ts
- MenuItems.ts
- next
- contracts/package.json
- compilerOptions
- security.ts
- route.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- SailNav.tsx
- demo-voices.ts
- web/package.json
- WaysTable.tsx
- menu/route.ts
- counter/page.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Tapes.tsx
- ShopWindow.tsx
- devDependencies
- HomeInstall.tsx
- DieCard.tsx
- members.ts
- ref_vitest
- sitemap.ts
- MenuHero.tsx
- update.sh
- Composer.tsx
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- getStaff
- EngineRoom.tsx
- next.config.ts
- react
- passes.ts
- jalali.ts
- contracts/src/index.ts
- (payload)/layout.tsx
- views.tsx
- setup-password.sh
- tokens/package.json
- reports/data.ts
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- notes.ts
- @payloadcms/db-postgres
- state.ts
- Posts.ts
- holds
- serverErrors.ts
- RecordFlow.tsx
- site.ts
- qr.ts
- VoiceRecorder.tsx
- سرور آنلاین سایت (در حال ساخت)
- engine/sections.ts
- persian.ts
- fonts.ts
- SignboardRoom.tsx
- Voices.ts
- install.sh
- dependencies
- @playwright/test
- scripts
- Architecture doc
- طرح پروفایل مهمان‌ها («کارت آبی»)
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- keys.ts
- surveys/data.ts
- persian.ts
- engine/server.ts
- کار تیمی (Team workflow guide)
- Three-stamp login sheet (phone, code, name/face)
- SeasonFeature.tsx
- MyCard.tsx
- install-git-hooks.sh
- AGENTS.md
- Morning daily job (archive board, expire sold-out, roll up stats)
- cdn-mode.sh
- engine-setup.sh
- server-only
- games.ts
- migrations/index.ts
- ipad.cjs
- persianText.ts
- SheetSwipe.tsx
- tehranDate
- Never invent café facts (prices, address, hours)
- Booth
- reports/page.tsx
- SurveyResults.tsx
- menu/constants.ts
- logout/route.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 164 edges
2. `next` - 128 edges
3. `toFaDigits()` - 115 edges
4. `react` - 106 edges
5. `faNum()` - 71 edges
6. `actor()` - 64 edges
7. `say()` - 59 edges
8. `payload` - 44 edges
9. `MenuDesk()` - 43 edges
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

## Communities (163 total, 32 thin omitted)

### Community 0 - "menu/constants.ts"
Cohesion: 0.20
Nodes (12): SkinPicker(), FOLLOW_CATEGORY, FOLLOW_INK, INK_SKIN, Skin, SKIN_VALUES, SkinDef, skinOf() (+4 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (50): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+42 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.11
Nodes (35): formatDuration(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton() (+27 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.12
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.06
Nodes (63): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+55 more)

### Community 5 - "members/server.ts"
Cohesion: 0.10
Nodes (33): DELETE(), dynamic, codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deleteMember(), deviceOf() (+25 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.11
Nodes (57): getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+49 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (26): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar() (+18 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.20
Nodes (15): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+7 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.14
Nodes (21): Invite, GameGlyph(), clock, CLOSED, Countdown(), dayKey, HallView(), LineDot() (+13 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.12
Nodes (31): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+23 more)

### Community 13 - "home/data.ts"
Cohesion: 0.11
Nodes (39): addMonths(), daysBetween(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), monthsRange(), toJalali(), getShelf() (+31 more)

### Community 14 - "[locale]/games/page.tsx"
Cohesion: 0.23
Nodes (10): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+2 more)

### Community 15 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (18): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+10 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (34): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+26 more)

### Community 19 - "src/constants.ts"
Cohesion: 0.11
Nodes (28): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), FirstAsk() (+20 more)

### Community 20 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (28): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+20 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.12
Nodes (21): generateMetadata(), HomePage(), revalidate, HarborHero(), HERO_ART, HomeFlow(), Slotted, SpotlightWall() (+13 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.14
Nodes (29): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+21 more)

### Community 23 - "counter/layout.tsx"
Cohesion: 0.14
Nodes (20): CounterLayout(), metadata, viewport, dynamic, GET(), dynamic, GET(), buildId() (+12 more)

### Community 24 - "games/package.json"
Cohesion: 0.07
Nodes (28): description, devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest, @colyseus/sdk (+20 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (35): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices (+27 more)

### Community 26 - "jsonld.tsx"
Cohesion: 0.13
Nodes (29): robots(), AboutPage(), CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+21 more)

### Community 27 - "[locale]/menu/page.tsx"
Cohesion: 0.15
Nodes (17): generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL, revalidate, metadata (+9 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.12
Nodes (25): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+17 more)

### Community 29 - "TodayBoard.tsx"
Cohesion: 0.13
Nodes (19): ExitIcon(), Leave(), LogoutKey(), Sheet(), Toast, useDialog(), AnnounceSheet(), Entry (+11 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.15
Nodes (12): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+4 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.13
Nodes (30): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+22 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (12): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+4 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 36 - "Surveys.ts"
Cohesion: 0.24
Nodes (7): formatSlug(), slugField(), common, options, questionBlocks, surveyResultsAccess, Surveys

### Community 37 - "instagramFeed.ts"
Cohesion: 0.05
Nodes (55): GET(), Init, kept, outboundFetch(), proxyAgent(), Album(), count(), Glyph() (+47 more)

### Community 38 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 39 - "counter/actions.ts"
Cohesion: 0.09
Nodes (45): MePage(), forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction() (+37 more)

### Community 40 - "seed.ts"
Cohesion: 0.10
Nodes (24): Item, MEALS, OFF_MENU, ctx(), main(), brand(), ctx(), dirname (+16 more)

### Community 41 - "payload.config.ts"
Cohesion: 0.11
Nodes (18): Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom, MEDIA_KEYS (+10 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "ErrorWatch.tsx"
Cohesion: 0.47
Nodes (4): metadata, NotFound(), ErrorWatch(), TrackNotFound()

### Community 44 - "find.ts"
Cohesion: 0.12
Nodes (22): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), VoiceStatus, Findable (+14 more)

### Community 45 - "menu/queries.ts"
Cohesion: 0.18
Nodes (16): asMedia(), MediaLike, ORIGIN, relativeUrl(), getPriceBook(), PriceSection, PriceVariant, getMenu() (+8 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (58): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), DeskItem, DeskShelf, Dropdown(), HOURS (+50 more)

### Community 47 - "config.ts"
Cohesion: 0.12
Nodes (20): generateMetadata(), SiteLayout(), viewport, defaultLocale, isLocale(), Locale, localeMeta, locales (+12 more)

### Community 48 - "surveys-and-seo.test.ts"
Cohesion: 0.24
Nodes (8): Embed(), parseEmbed(), Provider, BlockNode, converters(), FigureFields, GalleryFields, QAFields

### Community 49 - "MenuItems.ts"
Cohesion: 0.10
Nodes (27): guardFields(), AnalyticsEvents, GamePasses, allow(), allowField(), holdsWorking(), nobody(), staffField() (+19 more)

### Community 50 - "next"
Cohesion: 0.09
Nodes (47): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+39 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 55 - "security.ts"
Cohesion: 0.12
Nodes (40): dynamic, MISSES, POST(), dynamic, POST(), GET(), POST(), dynamic (+32 more)

### Community 57 - "route.tsx"
Cohesion: 0.17
Nodes (15): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+7 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 60 - "demo-voices.ts"
Cohesion: 0.07
Nodes (23): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+15 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.17
Nodes (18): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+10 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.12
Nodes (25): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+17 more)

### Community 64 - "counter/page.tsx"
Cohesion: 0.10
Nodes (30): dynamic, metadata, art(), dayLine(), dynamic, HELLO, hourNow(), LINE (+22 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Tapes.tsx"
Cohesion: 0.10
Nodes (38): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, Stage() (+30 more)

### Community 67 - "ShopWindow.tsx"
Cohesion: 0.13
Nodes (21): Pick, Shelf, Window, glide(), PageMap(), Part, sectionLabel(), Status (+13 more)

### Community 68 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 69 - "HomeInstall.tsx"
Cohesion: 0.16
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 70 - "DieCard.tsx"
Cohesion: 0.29
Nodes (7): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS

### Community 71 - "members.ts"
Cohesion: 0.18
Nodes (14): SignIn(), send(), verify(), memberProfileSchema, latinDigits(), maskMobile(), MEMBER_PHOTO, MEMBER_SESSION_DAYS (+6 more)

### Community 72 - "ref_vitest"
Cohesion: 0.15
Nodes (12): token(), until(), wait(), fakeReq(), revalidateSite, runAfterChange(), sign(), signGuestToken() (+4 more)

### Community 73 - "sitemap.ts"
Cohesion: 0.29
Nodes (9): manifest(), everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap() (+1 more)

### Community 74 - "MenuHero.tsx"
Cohesion: 0.19
Nodes (8): HourGlyph(), HourPicks(), Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote(), react-dom

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "Composer.tsx"
Cohesion: 0.09
Nodes (37): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+29 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "getStaff"
Cohesion: 0.21
Nodes (10): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, nowInTehran() (+2 more)

### Community 80 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "react"
Cohesion: 0.16
Nodes (7): firstAnswer, heard(), LIVE_EVENT, LiveRefresh(), busy(), ServiceWorker(), react

### Community 83 - "passes.ts"
Cohesion: 0.18
Nodes (18): dynamic, POST(), dynamic, GET(), cleanFa(), Claim, claimPass(), currentPass() (+10 more)

### Community 84 - "jalali.ts"
Cohesion: 0.38
Nodes (12): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+4 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (20): deviceOf(), dynamic, POST(), ANALYTICS_EVENTS, QuestionShape, VOICE_MOODS, VOICE_THEMES, analyticsBatchSchema (+12 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "views.tsx"
Cohesion: 0.18
Nodes (16): Desk, DeskCategory, BadgesView(), clamp(), Drag, FlavorView(), at(), Hours() (+8 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "reports/data.ts"
Cohesion: 0.14
Nodes (19): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+11 more)

### Community 91 - "Hall"
Cohesion: 0.17
Nodes (8): clear(), Guest, GuestT, Hall, HallNotice, HallState, isReadyGame(), GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "notes.ts"
Cohesion: 0.10
Nodes (33): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+25 more)

### Community 98 - "state.ts"
Cohesion: 0.21
Nodes (14): sectionOfPath(), ensureEngine(), guestMode(), guestModeNow(), snapshot, config, EDGE_HEADERS, isEngineOwner() (+6 more)

### Community 99 - "Posts.ts"
Cohesion: 0.13
Nodes (15): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+7 more)

### Community 100 - "holds"
Cohesion: 0.15
Nodes (17): SECURE_COOKIES, isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+9 more)

### Community 103 - "RecordFlow.tsx"
Cohesion: 0.11
Nodes (20): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+12 more)

### Community 104 - "site.ts"
Cohesion: 0.17
Nodes (14): GET(), revalidate, GET(), revalidate, GET(), revalidate, getInstagramAvatar(), hoursLine() (+6 more)

### Community 105 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 107 - "VoiceRecorder.tsx"
Cohesion: 0.12
Nodes (30): flush(), flushTrack(), getSource(), optedOut(), queue, sessionId(), track(), analyse() (+22 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "engine/sections.ts"
Cohesion: 0.18
Nodes (20): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), CounterMode, DEFAULT_MODES, GUEST_MODES (+12 more)

### Community 110 - "persian.ts"
Cohesion: 0.18
Nodes (11): FlavorMap(), FRESH, Marks(), Pen(), Props, Step, still(), STRONG (+3 more)

### Community 112 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 114 - "Voices.ts"
Cohesion: 0.19
Nodes (12): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, MOOD_LABELS, MOOD_ORDER (+4 more)

### Community 116 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 117 - "@playwright/test"
Cohesion: 0.06
Nodes (19): [path = '/', name = 'page'], pages, stamp, OWNED, codes, phone(), tag, adminApi() (+11 more)

### Community 118 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 119 - "Architecture doc"
Cohesion: 0.18
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 120 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 121 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 122 - "keys.ts"
Cohesion: 0.09
Nodes (40): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, setKeysAction(), Face(), KeyBoard(), label() (+32 more)

### Community 124 - "surveys/data.ts"
Cohesion: 0.17
Nodes (18): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+10 more)

### Community 125 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), weekday, slugify()

### Community 126 - "engine/server.ts"
Cohesion: 0.20
Nodes (19): device(), engineConfigured(), engineOwner(), engineSession(), loadEngine(), lockEngine(), log(), OWNER() (+11 more)

### Community 127 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 128 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 129 - "SeasonFeature.tsx"
Cohesion: 0.21
Nodes (16): toFaDigits(), SeasonCard(), useNow(), Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick (+8 more)

### Community 130 - "MyCard.tsx"
Cohesion: 0.09
Nodes (27): dynamic, MePage(), metadata, avatarOf(), announceCard(), CARD_EVENT, CardHint, readCardHint() (+19 more)

### Community 133 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 137 - "server-only"
Cohesion: 0.33
Nodes (10): getWritingDesk(), idOf(), Sheet, DeskImage, getDesk(), toDeskImage(), CrateRecord, getCrate() (+2 more)

### Community 138 - "games.ts"
Cohesion: 0.17
Nodes (13): claim(), Door(), go(), ERRORS, GuestPass, AVATARS, AvatarSlug, GAMES (+5 more)

### Community 158 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 160 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 161 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 164 - "tehranDate"
Cohesion: 0.27
Nodes (9): SignView(), setAnnouncementAction(), setOptionOutAction(), setOutAction(), setSpecialAction(), TodayBoard(), announce(), setSpecial() (+1 more)

### Community 167 - "Booth"
Cohesion: 0.22
Nodes (8): Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo(), byDay()

### Community 169 - "reports/page.tsx"
Cohesion: 0.29
Nodes (8): dynamic, metadata, ReportsRoom(), rangeOf(), RANGES, ViewKey, viewOf(), VIEWS

### Community 170 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 171 - "menu/constants.ts"
Cohesion: 0.13
Nodes (18): ChoiceGroupVM, MenuCategories, Bean(), Cube(), CupDiagram(), ING, TasteMeter(), DIET_TAGS (+10 more)

### Community 172 - "logout/route.ts"
Cohesion: 0.67
Nodes (3): dynamic, POST(), signOut()

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1033 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **32 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `SeasonFeature.tsx`, `MyCard.tsx`, `Gramophone.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `Stats.tsx`, `TicketBooth.tsx`, `[locale]/games/page.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `PhoneCorner.tsx`, `HarborHero.tsx`, `ItemCard.tsx`, `counter/layout.tsx`, `jsonld.tsx`, `[locale]/menu/page.tsx`, `ItemSheet.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `tehranDate`, `instagramFeed.ts`, `counter/actions.ts`, `reports/page.tsx`, `ErrorWatch.tsx`, `menu/queries.ts`, `MenuDesk.tsx`, `config.ts`, `security.ts`, `route.tsx`, `SailNav.tsx`, `web/package.json`, `WaysTable.tsx`, `menu/route.ts`, `counter/page.tsx`, `Tapes.tsx`, `ShopWindow.tsx`, `DieCard.tsx`, `sitemap.ts`, `MenuHero.tsx`, `Composer.tsx`, `getStaff`, `EngineRoom.tsx`, `next.config.ts`, `react`, `passes.ts`, `(payload)/layout.tsx`, `views.tsx`, `SectionGate.tsx`, `notes.ts`, `state.ts`, `serverErrors.ts`, `RecordFlow.tsx`, `VoiceRecorder.tsx`, `persian.ts`, `fonts.ts`, `keys.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.241) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0852994555353902 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `SeasonFeature.tsx`, `Booth.tsx`, `MyCard.tsx`, `MusicRoom.tsx`, `Gramophone.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `Stats.tsx`, `games.ts`, `games.ts`, `TicketBooth.tsx`, `DoozTable.tsx`, `PageLoading.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `PhoneCorner.tsx`, `HarborHero.tsx`, `ItemCard.tsx`, `counter/layout.tsx`, `PricesRoom.tsx`, `ItemSheet.tsx`, `TodayBoard.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `SheetSwipe.tsx`, `counter/actions.ts`, `trayStore.ts`, `ErrorWatch.tsx`, `SurveyResults.tsx`, `MenuDesk.tsx`, `config.ts`, `surveys-and-seo.test.ts`, `next`, `SailNav.tsx`, `web/package.json`, `WaysTable.tsx`, `counter/page.tsx`, `Tapes.tsx`, `ShopWindow.tsx`, `HomeInstall.tsx`, `DieCard.tsx`, `MenuHero.tsx`, `Composer.tsx`, `Insights.tsx`, `getStaff`, `EngineRoom.tsx`, `(payload)/layout.tsx`, `views.tsx`, `notes.ts`, `RecordFlow.tsx`, `site.ts`, `VoiceRecorder.tsx`, `persian.ts`, `SignboardRoom.tsx`, `keys.ts`?**
  _High betweenness centrality (0.144) - this node is a cross-community bridge._
- **Should `Booth.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10628019323671498 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `Booth.tsx`, `MusicRoom.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `server-only`, `TicketBooth.tsx`, `home/data.ts`, `WritingDesk.tsx`, `src/constants.ts`, `HarborHero.tsx`, `jsonld.tsx`, `engine/page.tsx`, `tehranDate`, `counter/actions.ts`, `logout/route.ts`, `menu/queries.ts`, `next`, `security.ts`, `Tapes.tsx`, `sitemap.ts`, `getStaff`, `passes.ts`, `contracts/src/index.ts`, `reports/data.ts`, `notes.ts`, `site.ts`, `SignboardRoom.tsx`, `keys.ts`, `surveys/data.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._