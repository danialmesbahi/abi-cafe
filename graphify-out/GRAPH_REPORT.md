# Graph Report - Abi Cafe  (2026-10-28)

## Corpus Check
- 505 files · ~299,122 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 87 file(s) not represented in the graph (top: .css 74, (none) 8, .example 2)

## Summary
- 3221 nodes · 8957 edges · 159 communities (125 shown, 34 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `edd81c38`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- PhoneCorner.tsx
- Gramophone.tsx
- Booth.tsx
- instagramFeed.ts
- tags.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SiteFooter.tsx
- Stats.tsx
- dependencies
- games.ts
- MusicRoom.tsx
- toFaDigits
- reports/data.ts
- SurveyDesk.tsx
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- src/constants.ts
- کار تیمی (Team workflow guide)
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- PricesRoom.tsx
- jsonld.tsx
- useToast
- ItemSheet.tsx
- faNum
- engine/page.tsx
- Dooz.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- اتاق‌ها (staff rooms, one per door)
- Tapes.tsx
- Shell.tsx
- [locale]/menu/page.tsx
- kit.tsx
- seed.ts
- payload.config.ts
- trayStore.ts
- KeyBoard.tsx
- engine/sections.ts
- surveys/data.ts
- MenuDesk.tsx
- engine.spec.ts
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
- Rail.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- home/data.ts
- devDependencies
- ipad.cjs
- DieCard.tsx
- passes.ts
- holds
- boot.ts
- TicketBooth.tsx
- update.sh
- SurveyResults.tsx
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- keys.ts
- EngineRoom.tsx
- next.config.ts
- instagram.ts
- Voices.ts
- next
- contracts/src/index.ts
- (payload)/layout.tsx
- views.tsx
- setup-password.sh
- tokens/package.json
- WaysTable.tsx
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- tehranDate
- pwa.ts
- @payloadcms/db-postgres
- proxy.ts
- Dooz
- counter-music.spec.ts
- voice.spec.ts
- shot.mjs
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
- Never invent café facts (prices, address, hours)
- serverErrors.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- SailNav.tsx
- surveys/queries.ts
- skins.ts
- toFaDigits
- engine/server.ts
- persianText.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- MyCard.tsx
- install-git-hooks.sh
- AGENTS.md
- Morning daily job (archive board, expire sold-out, roll up stats)
- cdn-mode.sh
- engine-setup.sh
- [locale]/games/page.tsx
- Three-stamp login sheet (phone, code, name/face)
- InstagramShelf.tsx
- ref_vitest
- SeasonLayer.tsx
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 163 edges
2. `next` - 128 edges
3. `toFaDigits()` - 108 edges
4. `react` - 104 edges
5. `faNum()` - 63 edges
6. `actor()` - 63 edges
7. `say()` - 58 edges
8. `payload` - 44 edges
9. `MenuDesk()` - 40 edges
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

## Communities (159 total, 34 thin omitted)

### Community 0 - "PhoneCorner.tsx"
Cohesion: 0.14
Nodes (19): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+11 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (50): formatDuration(), ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER (+42 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.07
Nodes (49): RATES, useAudio(), VoiceAudio, Back(), Bars(), EraseButton(), Tab, TABS (+41 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (23): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPost (+15 more)

### Community 4 - "tags.ts"
Cohesion: 0.13
Nodes (28): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile() (+20 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (31): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar (+23 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (59): getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+51 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (36): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+28 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.11
Nodes (25): tehranDayLine(), clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant() (+17 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.16
Nodes (27): Ranked, Rate, Bars(), Card(), dayFmt, Delta(), Empty(), fa() (+19 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (42): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+34 more)

### Community 12 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (44): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction() (+36 more)

### Community 13 - "toFaDigits"
Cohesion: 0.11
Nodes (40): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+32 more)

### Community 14 - "reports/data.ts"
Cohesion: 0.11
Nodes (26): dynamic, metadata, ReportsRoom(), DEVICES, Drizzle, getStats(), HOSTS, ItemRow (+18 more)

### Community 15 - "SurveyDesk.tsx"
Cohesion: 0.11
Nodes (24): dynamic, metadata, SITE, SurveysRoom(), QType, avgOf(), blankQ(), Builder() (+16 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (18): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+10 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (38): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+30 more)

### Community 19 - "src/constants.ts"
Cohesion: 0.10
Nodes (39): getSource(), FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE (+31 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.14
Nodes (18): generateMetadata(), HomePage(), revalidate, HarborHero(), HERO_ART, HomeFlow(), Slotted, SpotlightWall() (+10 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.15
Nodes (27): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+19 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.08
Nodes (37): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+29 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (37): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing() (+29 more)

### Community 26 - "jsonld.tsx"
Cohesion: 0.09
Nodes (43): robots(), AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN() (+35 more)

### Community 27 - "useToast"
Cohesion: 0.13
Nodes (16): LoginResult, PasswordResult, Eye(), JsFlag(), PenIcon(), LockIcon(), NewLockIcon(), NightField() (+8 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (26): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+18 more)

### Community 29 - "faNum"
Cohesion: 0.09
Nodes (33): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), faNum() (+25 more)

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
Cohesion: 0.17
Nodes (12): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+4 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 36 - "Tapes.tsx"
Cohesion: 0.10
Nodes (40): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+32 more)

### Community 37 - "Shell.tsx"
Cohesion: 0.11
Nodes (20): dynamic, art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata (+12 more)

### Community 38 - "[locale]/menu/page.tsx"
Cohesion: 0.09
Nodes (34): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+26 more)

### Community 39 - "kit.tsx"
Cohesion: 0.12
Nodes (34): dynamic, MePage(), metadata, forgetRate(), ActionResult, audit(), changePasswordAction(), keeper() (+26 more)

### Community 40 - "seed.ts"
Cohesion: 0.15
Nodes (19): OFF_MENU, brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+11 more)

### Community 41 - "payload.config.ts"
Cohesion: 0.10
Nodes (20): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+12 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.20
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "KeyBoard.tsx"
Cohesion: 0.23
Nodes (17): createPersonAction(), resetPasswordAction(), tempPassword(), Face(), KeyBoard(), label(), NewPersonSheet(), ordered() (+9 more)

### Community 44 - "engine/sections.ts"
Cohesion: 0.18
Nodes (15): manifest(), CounterMode, GUEST_MODES, GuestMode, MODE_LABEL, Section, SECTION_BY_ID, SectionId (+7 more)

### Community 45 - "surveys/data.ts"
Cohesion: 0.20
Nodes (16): DraftQuestion, getNotebook(), NoteSurvey, toDraft(), aggregateSurvey(), answersOf(), csvCell(), QuestionResult (+8 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (48): faMoney(), Desk, DeskCategory, DeskItem, DeskShelf, blank(), Filters, GAPS (+40 more)

### Community 47 - "engine.spec.ts"
Cohesion: 0.14
Nodes (7): OWNED, codes, tag, BASE, KEEPER, ROOMS, @axe-core/playwright

### Community 48 - "demo-voices.ts"
Cohesion: 0.19
Nodes (9): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), main() (+1 more)

### Community 49 - "payload"
Cohesion: 0.11
Nodes (15): Item, MEALS, guardFields(), MenuChoices, DAILY, MenuItems, PriceChanges, Priced (+7 more)

### Community 50 - "next"
Cohesion: 0.09
Nodes (45): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+37 more)

### Community 51 - "SeasonFeature.tsx"
Cohesion: 0.23
Nodes (14): SeasonCard(), useNow(), Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass (+6 more)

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
Cohesion: 0.10
Nodes (47): dynamic, MISSES, POST(), dynamic, POST(), DELETE(), dynamic, GET() (+39 more)

### Community 56 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 57 - "HourPicks.tsx"
Cohesion: 0.19
Nodes (7): HourGlyph(), HourPicks(), Daypart, LAYERS, TABLE_CUP, ChalkNote(), react-dom

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (16): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "ref_path"
Cohesion: 0.10
Nodes (13): vite-tsconfig-paths, brand, fs, out, path, sharp, waves, { chromium } (+5 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.25
Nodes (10): HomeAsk(), instaWay(), Way, isAskable(), googleMapsReview(), instagramDm(), MAP_HOSTS, MapPlace (+2 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "Rail.tsx"
Cohesion: 0.13
Nodes (24): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+16 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "home/data.ts"
Cohesion: 0.17
Nodes (15): daysBetween(), getShelf(), idOf(), Pick, Shelf, Window, glide(), HOLDS (+7 more)

### Community 68 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 69 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 70 - "DieCard.tsx"
Cohesion: 0.29
Nodes (7): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS

### Community 71 - "passes.ts"
Cohesion: 0.16
Nodes (19): dynamic, POST(), dynamic, GET(), cleanFa(), SECURE_COOKIES, avatarOf(), Claim (+11 more)

### Community 72 - "holds"
Cohesion: 0.09
Nodes (36): pausedKeys(), GamePasses, allow(), allowField(), holdsWorking(), isStaff(), nobody(), publishedOrStaff() (+28 more)

### Community 73 - "boot.ts"
Cohesion: 0.26
Nodes (13): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, ensureEngine(), loadEngine() (+5 more)

### Community 74 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (33): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+25 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "keys.ts"
Cohesion: 0.11
Nodes (25): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, Door, doorsFor(), fa(), rank() (+17 more)

### Community 80 - "EngineRoom.tsx"
Cohesion: 0.15
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 83 - "Voices.ts"
Cohesion: 0.14
Nodes (13): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+5 more)

### Community 84 - "next"
Cohesion: 0.14
Nodes (11): metadata, defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter() (+3 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (20): deviceOf(), dynamic, POST(), ANALYTICS_EVENTS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput (+12 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "views.tsx"
Cohesion: 0.21
Nodes (14): BadgesView(), clamp(), Drag, FlavorView(), at(), Hours(), ink(), INK_HEX (+6 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "WaysTable.tsx"
Cohesion: 0.42
Nodes (8): art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone(), Tile(), WaysTable()

### Community 91 - "Hall"
Cohesion: 0.21
Nodes (5): clear(), Guest, Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "tehranDate"
Cohesion: 0.10
Nodes (28): Body(), ForYou(), mark(), markNoteAction(), Kind, NoteIcon(), TaskIcon(), TasksRoom() (+20 more)

### Community 96 - "pwa.ts"
Cohesion: 0.31
Nodes (9): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+1 more)

### Community 98 - "proxy.ts"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 99 - "Dooz"
Cohesion: 0.29
Nodes (3): Dooz, DoozPlayer, canPlay()

### Community 101 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 103 - "RecordFlow.tsx"
Cohesion: 0.08
Nodes (30): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+22 more)

### Community 104 - "llms.ts"
Cohesion: 0.24
Nodes (9): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+1 more)

### Community 105 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 107 - "track"
Cohesion: 0.19
Nodes (15): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), optedOut(), queue (+7 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 110 - "persian.ts"
Cohesion: 0.14
Nodes (14): FlavorMap(), FRESH, Marks(), Pen(), Props, Step, still(), STRONG (+6 more)

### Community 112 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 114 - "Posts.ts"
Cohesion: 0.10
Nodes (19): formatSlug(), slugField(), readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock (+11 more)

### Community 116 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 117 - "@playwright/test"
Cohesion: 0.17
Nodes (6): pages, adminApi(), isOn(), settled(), setSeason(), @playwright/test

### Community 120 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 121 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 122 - "surveys/queries.ts"
Cohesion: 0.20
Nodes (12): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+4 more)

### Community 123 - "skins.ts"
Cohesion: 0.10
Nodes (28): SkinPicker(), ChoiceGroupVM, MenuCategories, DietTag, EMBLEM_ART, EMBLEMS, HOUR_RE, Ingredient (+20 more)

### Community 125 - "toFaDigits"
Cohesion: 0.10
Nodes (22): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, toFaDigits(), weekday, slugify() (+14 more)

### Community 126 - "engine/server.ts"
Cohesion: 0.23
Nodes (16): device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log(), OWNER(), same() (+8 more)

### Community 127 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "MyCard.tsx"
Cohesion: 0.07
Nodes (37): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, MyCard() (+29 more)

### Community 133 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 137 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 138 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 152 - "InstagramShelf.tsx"
Cohesion: 0.18
Nodes (14): tehranDate(), BoardCategory, BoardShelf, getBoard(), offSeason(), Album(), count(), Glyph() (+6 more)

### Community 160 - "ref_vitest"
Cohesion: 0.20
Nodes (9): token(), until(), wait(), fakeReq(), revalidateSite, runAfterChange(), sign(), signGuestToken() (+1 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1017 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **34 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `PhoneCorner.tsx`, `Gramophone.tsx`, `MyCard.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `[locale]/games/page.tsx`, `Stats.tsx`, `MusicRoom.tsx`, `reports/data.ts`, `SurveyDesk.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `InstagramShelf.tsx`, `jsonld.tsx`, `useToast`, `ItemSheet.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `Tapes.tsx`, `Shell.tsx`, `[locale]/menu/page.tsx`, `kit.tsx`, `KeyBoard.tsx`, `engine/sections.ts`, `MenuDesk.tsx`, `next`, `SeasonFeature.tsx`, `[locale]/layout.tsx`, `security.ts`, `HourPicks.tsx`, `web/package.json`, `menu/route.ts`, `Rail.tsx`, `home/data.ts`, `DieCard.tsx`, `passes.ts`, `TicketBooth.tsx`, `keys.ts`, `EngineRoom.tsx`, `next.config.ts`, `(payload)/layout.tsx`, `views.tsx`, `WaysTable.tsx`, `SectionGate.tsx`, `proxy.ts`, `RecordFlow.tsx`, `track`, `persian.ts`, `SignboardRoom.tsx`, `serverErrors.ts`, `SailNav.tsx`, `surveys/queries.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.224) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `PhoneCorner.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._
- **Why does `react` connect `useToast` to `PhoneCorner.tsx`, `Gramophone.tsx`, `Booth.tsx`, `MyCard.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `Stats.tsx`, `games.ts`, `MusicRoom.tsx`, `SurveyDesk.tsx`, `PageLoading.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `ItemSheet.tsx`, `faNum`, `engine/page.tsx`, `MenuExperience.tsx`, `SeasonLayer.tsx`, `Tapes.tsx`, `[locale]/menu/page.tsx`, `kit.tsx`, `trayStore.ts`, `KeyBoard.tsx`, `MenuDesk.tsx`, `next`, `SeasonFeature.tsx`, `[locale]/layout.tsx`, `HourPicks.tsx`, `web/package.json`, `Rail.tsx`, `home/data.ts`, `DieCard.tsx`, `TicketBooth.tsx`, `SurveyResults.tsx`, `Insights.tsx`, `EngineRoom.tsx`, `(payload)/layout.tsx`, `views.tsx`, `WaysTable.tsx`, `tehranDate`, `RecordFlow.tsx`, `track`, `persian.ts`, `SignboardRoom.tsx`, `SailNav.tsx`, `toFaDigits`?**
  _High betweenness centrality (0.145) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08590441621294616 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `Booth.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `MusicRoom.tsx`, `reports/data.ts`, `WritingDesk.tsx`, `[locale]/page.tsx`, `InstagramShelf.tsx`, `PricesRoom.tsx`, `jsonld.tsx`, `engine/page.tsx`, `Tapes.tsx`, `[locale]/menu/page.tsx`, `kit.tsx`, `KeyBoard.tsx`, `surveys/data.ts`, `MenuDesk.tsx`, `next`, `[locale]/layout.tsx`, `security.ts`, `Rail.tsx`, `home/data.ts`, `passes.ts`, `boot.ts`, `TicketBooth.tsx`, `keys.ts`, `contracts/src/index.ts`, `tehranDate`, `llms.ts`, `SignboardRoom.tsx`, `surveys/queries.ts`, `skins.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.058) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._