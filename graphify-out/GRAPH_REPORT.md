# Graph Report - Abi Cafe  (2026-10-28)

## Corpus Check
- 511 files · ~308,489 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 88 file(s) not represented in the graph (top: .css 75, (none) 8, .example 2)

## Summary
- 3290 nodes · 9197 edges · 174 communities (141 shown, 33 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 107 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8f6ca419`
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
- tags.ts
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
- site.ts
- ItemSheet.tsx
- TodayBoard.tsx
- engine/page.tsx
- Dooz.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- اتاق‌ها (staff rooms, one per door)
- Browse.tsx
- instagramFeed.ts
- seo.ts
- kit.tsx
- seed.ts
- payload.config.ts
- trayStore.ts
- InstagramShelf.tsx
- find.ts
- menu/queries.ts
- MenuDesk.tsx
- config.ts
- surveys-and-seo.test.ts
- MenuItems.ts
- next
- ref_vitest
- contracts/package.json
- compilerOptions
- [locale]/layout.tsx
- security.ts
- voice.spec.ts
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
- gameToken.ts
- sitemap.ts
- MenuHero.tsx
- update.sh
- Composer.tsx
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- counter/actions.ts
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
- pwa.ts
- @payloadcms/db-postgres
- state.ts
- payload
- holds
- instagram.ts
- serverErrors.ts
- RecordFlow.tsx
- site.ts
- qr.ts
- VoiceRecorder.tsx
- سرور آنلاین سایت (در حال ساخت)
- boot.ts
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
- shot.mjs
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
- mentions.ts
- persianText.ts
- SheetSwipe.tsx
- surveys/queries.ts
- SurveyDesk.tsx
- tehranDate
- Never invent café facts (prices, address, hours)
- track
- Booth
- members/collections.ts
- reports/page.tsx
- SurveyResults.tsx
- CupArt.tsx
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

## Communities (174 total, 33 thin omitted)

### Community 0 - "menu/constants.ts"
Cohesion: 0.13
Nodes (20): SkinPicker(), MenuCategories, DIET_TAGS, DietTag, EMBLEM_ART, EMBLEMS, HOUR_RE, INKS (+12 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (50): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+42 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.10
Nodes (37): formatDuration(), Toast, RATES, useAudio(), VoiceAudio, Back(), Bars(), Details (+29 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.08
Nodes (37): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+29 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.09
Nodes (42): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction(), TONES (+34 more)

### Community 5 - "members/server.ts"
Cohesion: 0.10
Nodes (30): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+22 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.12
Nodes (49): getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+41 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.14
Nodes (19): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar() (+11 more)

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
Cohesion: 0.10
Nodes (29): Invite, centre(), DoozState, DoozTable(), Player, Tag(), GuestPass, GameGlyph() (+21 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.15
Nodes (20): ExitIcon(), Leave(), LogoutKey(), at(), Batch, clock, dayKey, PrintGlyph() (+12 more)

### Community 13 - "home/data.ts"
Cohesion: 0.21
Nodes (24): daysBetween(), jalaliDayMonth(), jalaliMonthLength(), toJalali(), toFaDigits(), getShelf(), idOf(), SeasonSheet (+16 more)

### Community 14 - "[locale]/games/page.tsx"
Cohesion: 0.23
Nodes (10): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+2 more)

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
Cohesion: 0.10
Nodes (36): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+28 more)

### Community 19 - "src/constants.ts"
Cohesion: 0.15
Nodes (19): FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer() (+11 more)

### Community 20 - "PhoneCorner.tsx"
Cohesion: 0.15
Nodes (18): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+10 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.14
Nodes (17): HomePage(), revalidate, HarborHero(), HERO_ART, HomeFlow(), Slotted, SpotlightWall(), Daypart (+9 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.12
Nodes (33): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+25 more)

### Community 23 - "counter/layout.tsx"
Cohesion: 0.13
Nodes (17): CounterLayout(), metadata, viewport, dynamic, swUrl(), FrameGate(), Frame(), AppFeel() (+9 more)

### Community 24 - "games/package.json"
Cohesion: 0.08
Nodes (27): description, devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest, @colyseus/sdk (+19 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (34): PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices, roundTo() (+26 more)

### Community 26 - "jsonld.tsx"
Cohesion: 0.17
Nodes (26): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+18 more)

### Community 27 - "site.ts"
Cohesion: 0.19
Nodes (11): robots(), AboutPage(), revalidate, metadata, revalidate, DAY_MAP, ORG_ID, SITE_ID (+3 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (26): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+18 more)

### Community 29 - "TodayBoard.tsx"
Cohesion: 0.14
Nodes (16): Sheet(), Board, BoardItem, AnnounceSheet(), Entry, Group, IDEAS, initial() (+8 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.14
Nodes (13): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+5 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.14
Nodes (29): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+21 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (12): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+4 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (11): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+3 more)

### Community 36 - "Browse.tsx"
Cohesion: 0.16
Nodes (18): Finding, START, PublicVoice, anyHeard(), CALM, inSection(), matches(), Section (+10 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "seo.ts"
Cohesion: 0.33
Nodes (3): metadata, OG_IMAGE, OpenGraph

### Community 39 - "kit.tsx"
Cohesion: 0.13
Nodes (21): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, Eye(), JsFlag() (+13 more)

### Community 40 - "seed.ts"
Cohesion: 0.12
Nodes (22): OFF_MENU, ctx(), main(), brand(), ctx(), dirname, Doc, ensureBucket() (+14 more)

### Community 41 - "payload.config.ts"
Cohesion: 0.11
Nodes (18): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+10 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 44 - "find.ts"
Cohesion: 0.13
Nodes (22): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Findable (+14 more)

### Community 45 - "menu/queries.ts"
Cohesion: 0.11
Nodes (30): asMedia(), MediaLike, ORIGIN, relativeUrl(), Sheet, DeskImage, getDesk(), toDeskImage() (+22 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (51): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), DeskItem, DeskShelf, blank(), Filters (+43 more)

### Community 47 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 48 - "surveys-and-seo.test.ts"
Cohesion: 0.16
Nodes (12): cafeJsonLd(), Embed(), parseEmbed(), Provider, BlockNode, converters(), FigureFields, GalleryFields (+4 more)

### Community 49 - "MenuItems.ts"
Cohesion: 0.16
Nodes (16): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+8 more)

### Community 50 - "next"
Cohesion: 0.10
Nodes (41): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+33 more)

### Community 51 - "ref_vitest"
Cohesion: 0.29
Nodes (4): getMenu, fakeReq(), revalidateSite, runAfterChange()

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "[locale]/layout.tsx"
Cohesion: 0.16
Nodes (15): GET(), revalidate, generateMetadata(), SiteLayout(), viewport, isLocale(), websiteJsonLd(), getInstagramAvatar() (+7 more)

### Community 55 - "security.ts"
Cohesion: 0.12
Nodes (44): dynamic, MISSES, POST(), dynamic, POST(), dynamic, POST(), DELETE() (+36 more)

### Community 56 - "voice.spec.ts"
Cohesion: 0.12
Nodes (11): call(), created, photoFile, speak(), vite-tsconfig-paths, { chromium }, dir, path (+3 more)

### Community 57 - "route.tsx"
Cohesion: 0.16
Nodes (17): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+9 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+7 more)

### Community 59 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 60 - "demo-voices.ts"
Cohesion: 0.10
Nodes (17): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+9 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.17
Nodes (18): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+10 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.12
Nodes (24): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+16 more)

### Community 64 - "counter/page.tsx"
Cohesion: 0.09
Nodes (36): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+28 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Tapes.tsx"
Cohesion: 0.17
Nodes (22): formatDayMonth(), Browse(), RowFace(), PhotoView(), seekVoice, setVoiceSteps(), Stage(), DECK_LIGHT (+14 more)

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
Cohesion: 0.23
Nodes (9): ChoiceGroupVM, between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS (+1 more)

### Community 71 - "members.ts"
Cohesion: 0.15
Nodes (17): dynamic, MISSES, SignIn(), send(), verify(), memberProfileSchema, memberVerifySchema, latinDigits() (+9 more)

### Community 72 - "gameToken.ts"
Cohesion: 0.27
Nodes (7): token(), until(), wait(), gamesSecret(), sign(), signGuestToken(), verifyGuestToken()

### Community 73 - "sitemap.ts"
Cohesion: 0.29
Nodes (9): manifest(), everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap() (+1 more)

### Community 74 - "MenuHero.tsx"
Cohesion: 0.17
Nodes (9): Pick, HourGlyph(), HourPicks(), Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote() (+1 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "Composer.tsx"
Cohesion: 0.10
Nodes (31): revoke(), faNum(), Dropdown(), HOURS, Option, QUARTERS, usePhone(), CategoryEditor() (+23 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "counter/actions.ts"
Cohesion: 0.15
Nodes (30): forgetRate(), ActionResult, audit(), badgesAction(), changePasswordAction(), createPersonAction(), keeper(), loginAction() (+22 more)

### Community 80 - "EngineRoom.tsx"
Cohesion: 0.13
Nodes (25): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+17 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "react"
Cohesion: 0.20
Nodes (5): metadata, NotFound(), ErrorWatch(), TrackNotFound(), react

### Community 83 - "passes.ts"
Cohesion: 0.18
Nodes (16): dynamic, GET(), avatarOf(), Claim, claimPass(), currentPass(), GuestPass, guestTicket() (+8 more)

### Community 84 - "jalali.ts"
Cohesion: 0.18
Nodes (21): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+13 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.12
Nodes (18): deviceOf(), dynamic, POST(), ANALYTICS_EVENTS, QuestionShape, VOICE_MOODS, analyticsBatchSchema, analyticsEventSchema (+10 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "views.tsx"
Cohesion: 0.16
Nodes (18): JALALI_MONTHS, Desk, DeskCategory, TimePick(), BadgesView(), clamp(), Drag, FlavorView() (+10 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "reports/data.ts"
Cohesion: 0.14
Nodes (19): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+11 more)

### Community 91 - "Hall"
Cohesion: 0.17
Nodes (8): clear(), Guest, GuestT, Hall, HallState, GAMES, isReadyGame(), GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.17
Nodes (12): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+4 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "notes.ts"
Cohesion: 0.10
Nodes (34): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+26 more)

### Community 96 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 98 - "state.ts"
Cohesion: 0.14
Nodes (20): CounterMode, DEFAULT_MODES, GuestMode, sectionOfPath(), counterModeNow(), G, guestModeNow(), keysIn() (+12 more)

### Community 99 - "payload"
Cohesion: 0.10
Nodes (18): Item, MEALS, formatSlug(), slugField(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock (+10 more)

### Community 100 - "holds"
Cohesion: 0.12
Nodes (21): isStaff(), publishedOrStaff(), auditHooks(), AuditLog, AuditOptions, ownerOrKeeper(), StaffPhotos, audit (+13 more)

### Community 101 - "instagram.ts"
Cohesion: 0.24
Nodes (12): Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count(), counts(), decode() (+4 more)

### Community 103 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (28): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+20 more)

### Community 104 - "site.ts"
Cohesion: 0.20
Nodes (11): GET(), revalidate, GET(), revalidate, lexicalToPlainText(), LexNode, hoursLine(), llmsText() (+3 more)

### Community 105 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 107 - "VoiceRecorder.tsx"
Cohesion: 0.22
Nodes (16): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+8 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "boot.ts"
Cohesion: 0.40
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 110 - "persian.ts"
Cohesion: 0.16
Nodes (12): FlavorMap(), FRESH, Marks(), Pen(), Props, Step, still(), STRONG (+4 more)

### Community 112 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 114 - "Voices.ts"
Cohesion: 0.15
Nodes (15): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, MOOD_INK, MOOD_LABELS (+7 more)

### Community 116 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 117 - "@playwright/test"
Cohesion: 0.08
Nodes (14): pages, stamp, OWNED, codes, phone(), tag, adminApi(), BASE (+6 more)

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
Cohesion: 0.08
Nodes (42): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, Face() (+34 more)

### Community 124 - "surveys/data.ts"
Cohesion: 0.19
Nodes (16): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+8 more)

### Community 125 - "persian.ts"
Cohesion: 0.21
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), toLatinDigits(), weekday (+2 more)

### Community 126 - "engine/server.ts"
Cohesion: 0.23
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 127 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 128 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 129 - "SeasonFeature.tsx"
Cohesion: 0.27
Nodes (11): Card(), SeasonFeature(), SeasonLeft(), SeasonPick, SeasonTile(), two(), useDepth(), useNow() (+3 more)

### Community 130 - "MyCard.tsx"
Cohesion: 0.09
Nodes (26): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+18 more)

### Community 133 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 137 - "server-only"
Cohesion: 0.23
Nodes (15): SECURE_COOKIES, issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+7 more)

### Community 138 - "games.ts"
Cohesion: 0.18
Nodes (14): claim(), Door(), go(), ERRORS, AVATARS, AvatarSlug, NAME_MAX, normalizePassCode() (+6 more)

### Community 158 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 159 - "mentions.ts"
Cohesion: 0.27
Nodes (9): MEAL_LABEL, MenuPage(), revalidate, mentions(), Named, storiesForItems(), StoryLink, StoryText (+1 more)

### Community 160 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 161 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 162 - "surveys/queries.ts"
Cohesion: 0.20
Nodes (12): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+4 more)

### Community 163 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (13): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+5 more)

### Community 164 - "tehranDate"
Cohesion: 0.27
Nodes (10): tehranDate(), SignView(), setAnnouncementAction(), setOptionOutAction(), setOutAction(), setSpecialAction(), TodayBoard(), announce() (+2 more)

### Community 166 - "track"
Cohesion: 0.26
Nodes (10): flush(), flushTrack(), getSource(), optedOut(), queue, sessionId(), track(), KEPT (+2 more)

### Community 167 - "Booth"
Cohesion: 0.22
Nodes (8): Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo(), byDay()

### Community 168 - "members/collections.ts"
Cohesion: 0.18
Nodes (9): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, VoicePhotos (+1 more)

### Community 169 - "reports/page.tsx"
Cohesion: 0.29
Nodes (8): dynamic, metadata, ReportsRoom(), rangeOf(), RANGES, ViewKey, viewOf(), VIEWS

### Community 170 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 171 - "CupArt.tsx"
Cohesion: 0.28
Nodes (7): Bean(), Cube(), CupDiagram(), ING, TasteMeter(), Ingredient, INGREDIENTS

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1031 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **33 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `SeasonFeature.tsx`, `MyCard.tsx`, `Gramophone.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `server-only`, `Stats.tsx`, `TicketBooth.tsx`, `[locale]/games/page.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `PhoneCorner.tsx`, `HarborHero.tsx`, `ItemCard.tsx`, `counter/layout.tsx`, `jsonld.tsx`, `site.ts`, `ItemSheet.tsx`, `engine/page.tsx`, `mentions.ts`, `MenuExperience.tsx`, `surveys/queries.ts`, `SurveyDesk.tsx`, `tehranDate`, `seo.ts`, `kit.tsx`, `track`, `reports/page.tsx`, `InstagramShelf.tsx`, `menu/queries.ts`, `MenuDesk.tsx`, `config.ts`, `[locale]/layout.tsx`, `security.ts`, `route.tsx`, `SailNav.tsx`, `web/package.json`, `WaysTable.tsx`, `menu/route.ts`, `counter/page.tsx`, `Tapes.tsx`, `ShopWindow.tsx`, `DieCard.tsx`, `sitemap.ts`, `MenuHero.tsx`, `counter/actions.ts`, `EngineRoom.tsx`, `next.config.ts`, `react`, `passes.ts`, `(payload)/layout.tsx`, `views.tsx`, `SectionGate.tsx`, `notes.ts`, `state.ts`, `serverErrors.ts`, `RecordFlow.tsx`, `VoiceRecorder.tsx`, `persian.ts`, `fonts.ts`, `keys.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.240) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `menu/constants.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.12615384615384614 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `SeasonFeature.tsx`, `Booth.tsx`, `MyCard.tsx`, `MusicRoom.tsx`, `Gramophone.tsx`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `Stats.tsx`, `games.ts`, `games.ts`, `TicketBooth.tsx`, `PageLoading.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `PhoneCorner.tsx`, `HarborHero.tsx`, `ItemCard.tsx`, `counter/layout.tsx`, `PricesRoom.tsx`, `ItemSheet.tsx`, `TodayBoard.tsx`, `engine/page.tsx`, `mentions.ts`, `MenuExperience.tsx`, `SheetSwipe.tsx`, `SurveyDesk.tsx`, `Browse.tsx`, `kit.tsx`, `trayStore.ts`, `SurveyResults.tsx`, `menu/queries.ts`, `MenuDesk.tsx`, `config.ts`, `surveys-and-seo.test.ts`, `next`, `[locale]/layout.tsx`, `SailNav.tsx`, `web/package.json`, `WaysTable.tsx`, `counter/page.tsx`, `Tapes.tsx`, `ShopWindow.tsx`, `HomeInstall.tsx`, `DieCard.tsx`, `MenuHero.tsx`, `Composer.tsx`, `Insights.tsx`, `counter/actions.ts`, `EngineRoom.tsx`, `(payload)/layout.tsx`, `views.tsx`, `notes.ts`, `RecordFlow.tsx`, `VoiceRecorder.tsx`, `persian.ts`, `SignboardRoom.tsx`, `keys.ts`?**
  _High betweenness centrality (0.146) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0852994555353902 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `Booth.tsx`, `MusicRoom.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `server-only`, `home/data.ts`, `WritingDesk.tsx`, `HarborHero.tsx`, `jsonld.tsx`, `engine/page.tsx`, `mentions.ts`, `surveys/queries.ts`, `tehranDate`, `logout/route.ts`, `menu/queries.ts`, `next`, `[locale]/layout.tsx`, `security.ts`, `counter/page.tsx`, `sitemap.ts`, `counter/actions.ts`, `passes.ts`, `contracts/src/index.ts`, `reports/data.ts`, `notes.ts`, `site.ts`, `boot.ts`, `SignboardRoom.tsx`, `keys.ts`, `surveys/data.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.057) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._