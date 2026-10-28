# Graph Report - Abi Cafe  (2026-10-28)

## Corpus Check
- 508 files · ~303,251 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 88 file(s) not represented in the graph (top: .css 75, (none) 8, .example 2)

## Summary
- 3250 nodes · 9063 edges · 159 communities (126 shown, 33 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 106 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c2c38d9c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- menu/queries.ts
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
- passes.ts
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
- Hall.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- اتاق‌ها (staff rooms, one per door)
- Tapes.tsx
- instagramFeed.ts
- [locale]/menu/page.tsx
- kit.tsx
- seed.ts
- payload.config.ts
- trayStore.ts
- toFaDigits
- persian.ts
- server-only
- MenuDesk.tsx
- config.ts
- demo-voices.ts
- MenuItems.ts
- next
- gameToken.ts
- contracts/package.json
- compilerOptions
- [locale]/layout.tsx
- security.ts
- import-music.ts
- route.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- SailNav.tsx
- ref_path
- web/package.json
- WaysTable.tsx
- menu/route.ts
- Shell.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- engine.test.ts
- home/data.ts
- devDependencies
- HomeInstall.tsx
- DieCard.tsx
- games/actions.ts
- holds
- engine/sections.ts
- MenuHero.tsx
- update.sh
- Composer.tsx
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- counter/actions.ts
- EngineRoom.tsx
- next.config.ts
- ref_vitest
- Booth
- jalali.ts
- contracts/src/index.ts
- (payload)/layout.tsx
- views.tsx
- setup-password.sh
- tokens/package.json
- instagram.ts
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
- tokens/src/index.ts
- serverErrors.ts
- RecordFlow.tsx
- site.ts
- qr.ts
- track
- سرور آنلاین سایت (در حال ساخت)
- devDependencies
- persian.ts
- fonts.ts
- SignboardRoom.tsx
- Posts.ts
- install.sh
- dependencies
- @playwright/test
- scripts
- کار تیمی (Team workflow guide)
- طرح پروفایل مهمان‌ها («کارت آبی»)
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- surveys/queries.ts
- shot.mjs
- SurveyDesk.tsx
- payload
- engine/server.ts
- persianText.ts
- Three-stamp login sheet (phone, code, name/face)
- demo-meals.ts
- MyCard.tsx
- install-git-hooks.sh
- AGENTS.md
- Morning daily job (archive board, expire sold-out, roll up stats)
- cdn-mode.sh
- engine-setup.sh
- [locale]/games/page.tsx
- mentions.ts
- migrations/index.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 164 edges
2. `next` - 128 edges
3. `toFaDigits()` - 108 edges
4. `react` - 106 edges
5. `faNum()` - 68 edges
6. `actor()` - 64 edges
7. `say()` - 59 edges
8. `payload` - 44 edges
9. `MenuDesk()` - 41 edges
10. `holds()` - 38 edges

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

## Communities (159 total, 33 thin omitted)

### Community 0 - "menu/queries.ts"
Cohesion: 0.10
Nodes (27): SkinPicker(), ChoiceGroupVM, HourGlyph(), HourPicks(), SeasonPick, DietTag, Emblem, Ingredient (+19 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (48): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+40 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.10
Nodes (37): formatDuration(), len(), RATES, useAudio(), VoiceAudio, Back(), Details, EraseButton() (+29 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.08
Nodes (37): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+29 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.09
Nodes (44): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction(), TONES (+36 more)

### Community 5 - "members/server.ts"
Cohesion: 0.10
Nodes (30): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar (+22 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (55): getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+47 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (26): ArticlePage(), authorLd(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN (+18 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.24
Nodes (13): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+5 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.06
Nodes (68): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+60 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (42): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+34 more)

### Community 12 - "faNum"
Cohesion: 0.12
Nodes (28): ExitIcon(), Leave(), LogoutKey(), at(), Batch, clock, dayKey, PrintGlyph() (+20 more)

### Community 13 - "home/data.ts"
Cohesion: 0.12
Nodes (27): daysBetween(), JALALI_MONTHS, jalaliDayMonth(), toJalali(), getShelf(), idOf(), SeasonSheet, thumb() (+19 more)

### Community 14 - "passes.ts"
Cohesion: 0.15
Nodes (20): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+12 more)

### Community 15 - "tags.ts"
Cohesion: 0.13
Nodes (26): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), single() (+18 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (18): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+10 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (33): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+25 more)

### Community 19 - "src/constants.ts"
Cohesion: 0.09
Nodes (35): FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer() (+27 more)

### Community 20 - "PhoneCorner.tsx"
Cohesion: 0.11
Nodes (34): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+26 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.13
Nodes (20): HomePage(), revalidate, SeasonFeature(), EMBLEM_ART, getRecords(), HarborHero(), HERO_ART, HomeFlow() (+12 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.11
Nodes (37): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+29 more)

### Community 23 - "counter/layout.tsx"
Cohesion: 0.18
Nodes (15): CounterLayout(), metadata, viewport, swUrl(), AppFeel(), isWords(), KeyMagnet(), busy() (+7 more)

### Community 24 - "games/package.json"
Cohesion: 0.11
Nodes (18): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+10 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (38): toLatinDigits(), useHeldFrame(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant (+30 more)

### Community 26 - "jsonld.tsx"
Cohesion: 0.16
Nodes (21): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, JournalPage() (+13 more)

### Community 27 - "site.ts"
Cohesion: 0.24
Nodes (8): robots(), metadata, revalidate, VoicesPage(), DAY_MAP, SITE_ID, absolute(), SITE_URL

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (28): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+20 more)

### Community 29 - "TodayBoard.tsx"
Cohesion: 0.13
Nodes (17): Board, BoardCategory, BoardItem, BoardShelf, Entry, Group, IDEAS, initial() (+9 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 31 - "Hall.ts"
Cohesion: 0.15
Nodes (16): port, server, DoozState, PlayerT, Seat, isFull(), LINES, Mark (+8 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.14
Nodes (29): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+21 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.18
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.13
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 36 - "Tapes.tsx"
Cohesion: 0.11
Nodes (33): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), DECK_LIGHT, DECK_WINDOW (+25 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.13
Nodes (23): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPost (+15 more)

### Community 38 - "[locale]/menu/page.tsx"
Cohesion: 0.14
Nodes (19): AboutPage(), generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL (+11 more)

### Community 39 - "kit.tsx"
Cohesion: 0.12
Nodes (19): dynamic, MePage(), metadata, Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon() (+11 more)

### Community 40 - "seed.ts"
Cohesion: 0.12
Nodes (22): OFF_MENU, ctx(), main(), brand(), ctx(), dirname, Doc, ensureBucket() (+14 more)

### Community 41 - "payload.config.ts"
Cohesion: 0.14
Nodes (14): Authors, group, JournalCategories, Tags, MEDIA_KEYS, notifyVoiceTask, purgeAnalyticsTask, Media (+6 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "toFaDigits"
Cohesion: 0.18
Nodes (15): toFaDigits(), Bean(), Cube(), CupDiagram(), ING, TasteMeter(), INGREDIENTS, Album() (+7 more)

### Community 44 - "persian.ts"
Cohesion: 0.11
Nodes (23): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), searchKey(), weekday (+15 more)

### Community 45 - "server-only"
Cohesion: 0.23
Nodes (14): relativeUrl(), getStoryBody(), getWritingDesk(), idOf(), Sheet, DeskImage, getDesk(), toDeskImage() (+6 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (49): faMoney(), Desk, DeskCategory, DeskItem, DeskShelf, blank(), Filters, GAPS (+41 more)

### Community 47 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.13
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), brand, fs (+4 more)

### Community 49 - "MenuItems.ts"
Cohesion: 0.13
Nodes (20): guardFields(), AnalyticsEvents, pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField() (+12 more)

### Community 50 - "next"
Cohesion: 0.07
Nodes (56): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+48 more)

### Community 51 - "gameToken.ts"
Cohesion: 0.19
Nodes (10): token(), until(), wait(), gamesSecret(), GuestClaims, sign(), signGuestToken(), verifyGuestToken() (+2 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "[locale]/layout.tsx"
Cohesion: 0.16
Nodes (16): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), ErrorWatch(), getPriceRange (+8 more)

### Community 55 - "security.ts"
Cohesion: 0.10
Nodes (48): dynamic, MISSES, POST(), dynamic, POST(), DELETE(), dynamic, GET() (+40 more)

### Community 56 - "import-music.ts"
Cohesion: 0.20
Nodes (9): ctx(), dirname, run(), sleeveImage(), MUSIC, call(), created, photoFile (+1 more)

### Community 57 - "route.tsx"
Cohesion: 0.16
Nodes (16): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+8 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.18
Nodes (17): Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+9 more)

### Community 59 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 60 - "ref_path"
Cohesion: 0.09
Nodes (16): vite-tsconfig-paths, args, { chromium }, dir, path, repo, startLandscape, startModel (+8 more)

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.17
Nodes (18): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+10 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.18
Nodes (17): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+9 more)

### Community 64 - "Shell.tsx"
Cohesion: 0.08
Nodes (44): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata (+36 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "engine.test.ts"
Cohesion: 0.20
Nodes (7): base32(), totpAt(), RFC-6238, RFC-6238, qrcode, bytes, require

### Community 67 - "home/data.ts"
Cohesion: 0.18
Nodes (11): Pick, Shelf, Window, glide(), HOLDS, label(), SectionOrder(), HOME_SECTION_LABELS (+3 more)

### Community 68 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 69 - "HomeInstall.tsx"
Cohesion: 0.16
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 70 - "DieCard.tsx"
Cohesion: 0.29
Nodes (7): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS

### Community 71 - "games/actions.ts"
Cohesion: 0.25
Nodes (14): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, joinBase() (+6 more)

### Community 72 - "holds"
Cohesion: 0.08
Nodes (29): SECURE_COOKIES, GamePasses, isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete() (+21 more)

### Community 73 - "engine/sections.ts"
Cohesion: 0.16
Nodes (21): bootEngine(), forcedOff(), storedModes(), withCeiling(), closed, EngineLog, EngineRoom, cleanModes() (+13 more)

### Community 74 - "MenuHero.tsx"
Cohesion: 0.24
Nodes (6): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote(), react-dom

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "Composer.tsx"
Cohesion: 0.12
Nodes (25): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove(), save() (+17 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "counter/actions.ts"
Cohesion: 0.12
Nodes (33): dynamic, LoginPage(), metadata, safeNext(), forgetRate(), ActionResult, audit(), changePasswordAction() (+25 more)

### Community 80 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "ref_vitest"
Cohesion: 0.29
Nodes (4): getMenu, fakeReq(), revalidateSite, runAfterChange()

### Community 83 - "Booth"
Cohesion: 0.11
Nodes (18): Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo(), byDay() (+10 more)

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
Cohesion: 0.13
Nodes (21): Dropdown(), HOURS, Option, QUARTERS, TimePick(), usePhone(), Pick(), BadgesView() (+13 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "instagram.ts"
Cohesion: 0.18
Nodes (16): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+8 more)

### Community 91 - "Hall"
Cohesion: 0.24
Nodes (4): clear(), Guest, Hall, isReadyGame()

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "tehranDate"
Cohesion: 0.10
Nodes (35): tehranDate(), Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction() (+27 more)

### Community 96 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 98 - "proxy.ts"
Cohesion: 0.18
Nodes (16): manifest(), sectionOfPath(), ensureEngine(), guestMode(), offSections(), guestModeNow(), snapshot, config (+8 more)

### Community 99 - "Dooz"
Cohesion: 0.29
Nodes (3): Dooz, DoozPlayer, canPlay()

### Community 100 - "keys.ts"
Cohesion: 0.11
Nodes (29): ClosedRoom(), dynamic, metadata, Face(), KeyBoard(), label(), NewPersonSheet(), ordered() (+21 more)

### Community 101 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 103 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (37): metadata, RecordPage(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport (+29 more)

### Community 104 - "site.ts"
Cohesion: 0.15
Nodes (17): GET(), revalidate, GET(), revalidate, everything(), globalChange(), lastChange(), newest() (+9 more)

### Community 105 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 107 - "track"
Cohesion: 0.19
Nodes (13): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+5 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 110 - "persian.ts"
Cohesion: 0.16
Nodes (12): FlavorMap(), FRESH, Marks(), Pen(), Props, Step, still(), STRONG (+4 more)

### Community 112 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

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
Cohesion: 0.08
Nodes (13): pages, stamp, OWNED, codes, tag, adminApi(), BASE, isOn() (+5 more)

### Community 118 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 119 - "کار تیمی (Team workflow guide)"
Cohesion: 0.11
Nodes (17): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333) (+9 more)

### Community 120 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 121 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 122 - "surveys/queries.ts"
Cohesion: 0.20
Nodes (12): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+4 more)

### Community 124 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (13): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+5 more)

### Community 125 - "payload"
Cohesion: 0.12
Nodes (18): href(), formatSlug(), slugField(), JOURNAL_LISTS, revalidateSite(), warmPage(), MenuCategories, EMBLEMS (+10 more)

### Community 126 - "engine/server.ts"
Cohesion: 0.26
Nodes (17): currentSessionId(), device(), engineConfigured(), engineOwner(), engineSession(), loadEngine(), lockEngine(), log() (+9 more)

### Community 127 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 128 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 130 - "MyCard.tsx"
Cohesion: 0.07
Nodes (37): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, MyCard() (+29 more)

### Community 133 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 137 - "[locale]/games/page.tsx"
Cohesion: 0.27
Nodes (8): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress()

### Community 138 - "mentions.ts"
Cohesion: 0.24
Nodes (10): MenuPage(), lexicalToPlainText(), LexNode, itemsInText(), mentions(), Named, storiesForItems(), StoryLink (+2 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1022 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **33 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Gramophone.tsx`, `MyCard.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `[locale]/games/page.tsx`, `Stats.tsx`, `faNum`, `passes.ts`, `WritingDesk.tsx`, `src/constants.ts`, `PhoneCorner.tsx`, `HarborHero.tsx`, `ItemCard.tsx`, `counter/layout.tsx`, `jsonld.tsx`, `site.ts`, `ItemSheet.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `Tapes.tsx`, `[locale]/menu/page.tsx`, `kit.tsx`, `toFaDigits`, `MenuDesk.tsx`, `config.ts`, `[locale]/layout.tsx`, `security.ts`, `route.tsx`, `SailNav.tsx`, `web/package.json`, `WaysTable.tsx`, `Shell.tsx`, `home/data.ts`, `DieCard.tsx`, `games/actions.ts`, `MenuHero.tsx`, `counter/actions.ts`, `EngineRoom.tsx`, `next.config.ts`, `(payload)/layout.tsx`, `views.tsx`, `SectionGate.tsx`, `tehranDate`, `proxy.ts`, `keys.ts`, `serverErrors.ts`, `RecordFlow.tsx`, `site.ts`, `track`, `persian.ts`, `fonts.ts`, `SignboardRoom.tsx`, `surveys/queries.ts`, `SurveyDesk.tsx`, `payload`, `engine/server.ts`?**
  _High betweenness centrality (0.240) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `menu/queries.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.09581646423751687 - nodes in this community are weakly interconnected._
- **Why does `react` connect `kit.tsx` to `Gramophone.tsx`, `Booth.tsx`, `MyCard.tsx`, `MusicRoom.tsx`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `Stats.tsx`, `mentions.ts`, `games.ts`, `faNum`, `home/data.ts`, `PageLoading.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `PhoneCorner.tsx`, `HarborHero.tsx`, `ItemCard.tsx`, `counter/layout.tsx`, `PricesRoom.tsx`, `ItemSheet.tsx`, `TodayBoard.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `Tapes.tsx`, `trayStore.ts`, `server-only`, `MenuDesk.tsx`, `config.ts`, `next`, `[locale]/layout.tsx`, `SailNav.tsx`, `web/package.json`, `WaysTable.tsx`, `Shell.tsx`, `home/data.ts`, `HomeInstall.tsx`, `DieCard.tsx`, `MenuHero.tsx`, `Composer.tsx`, `Insights.tsx`, `counter/actions.ts`, `EngineRoom.tsx`, `(payload)/layout.tsx`, `views.tsx`, `tehranDate`, `keys.ts`, `RecordFlow.tsx`, `track`, `persian.ts`, `SignboardRoom.tsx`, `SurveyDesk.tsx`?**
  _High betweenness centrality (0.156) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08636363636363636 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `menu/queries.ts`, `Booth.tsx`, `MusicRoom.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `Stats.tsx`, `mentions.ts`, `home/data.ts`, `passes.ts`, `WritingDesk.tsx`, `HarborHero.tsx`, `PricesRoom.tsx`, `jsonld.tsx`, `TodayBoard.tsx`, `engine/page.tsx`, `Tapes.tsx`, `server-only`, `next`, `[locale]/layout.tsx`, `security.ts`, `route.tsx`, `Shell.tsx`, `games/actions.ts`, `counter/actions.ts`, `contracts/src/index.ts`, `tehranDate`, `site.ts`, `SignboardRoom.tsx`, `surveys/queries.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.069) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._