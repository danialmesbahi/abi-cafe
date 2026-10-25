# Graph Report - Abi Cafe  (2026-10-25)

## Corpus Check
- 496 files · ~291,149 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 84 file(s) not represented in the graph (top: .css 71, (none) 8, .example 2)

## Summary
- 3160 nodes · 8790 edges · 159 communities (128 shown, 31 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8befbdd1`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- RecordFlow.tsx
- Gramophone.tsx
- counter/me/page.tsx
- instagramFeed.ts
- menu/queries.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- toFaDigits
- Stats.tsx
- dependencies
- HallView.tsx
- MusicRoom.tsx
- apps_web_src_payload_types
- persian.ts
- Notebook.tsx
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
- [locale]/menu/page.tsx
- useToast
- ItemSheet.tsx
- faNum
- engine/page.tsx
- Hall.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- اتاق‌ها (staff rooms, one per door)
- PhoneCorner.tsx
- Shell.tsx
- [locale]/menu/page.tsx
- engine.spec.ts
- seed.ts
- MenuItems.ts
- trayStore.ts
- payload
- home/data.ts
- Booth.tsx
- MenuDesk.tsx
- Booth
- demo-voices.ts
- access.ts
- requireStaff
- VoiceRecorder.tsx
- contracts/package.json
- compilerOptions
- surveys/data.ts
- security.ts
- reports/data.ts
- instagram.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- ref_path
- web/package.json
- WaysTable.tsx
- menu/route.ts
- session.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- surveys/queries.ts
- holds
- ipad.cjs
- members.ts
- games.ts
- PhoneCorner.tsx
- ref_vitest
- TicketBooth.tsx
- update.sh
- passes.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- dotenv
- EngineRoom.tsx
- next.config.ts
- read.mjs
- toFaDigits
- config.ts
- contracts/src/index.ts
- (payload)/layout.tsx
- InstagramShelf.tsx
- setup-password.sh
- tokens/package.json
- payload.config.ts
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- tehranDate
- pwa.ts
- @payloadcms/db-postgres
- state.ts
- [locale]/layout.tsx
- Users.ts
- games/data.ts
- keys.ts
- engine/sections.ts
- server-only
- qr.ts
- track
- سرور آنلاین سایت (در حال ساخت)
- session.ts
- persian.ts
- migrations/index.ts
- useHall.ts
- SignboardRoom.tsx
- Posts.ts
- install.sh
- dependencies
- @playwright/test
- reports/page.tsx
- SurveyResults.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- MenuHero.tsx
- globals.ts
- skins.ts
- matchScore
- prices/data.ts
- engine/server.ts
- persianText.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- serverErrors.ts
- MyCard.tsx
- install-git-hooks.sh
- AGENTS.md
- Morning daily job (archive board, expire sold-out, roll up stats)
- cdn-mode.sh
- engine-setup.sh
- CupArt.tsx
- Three-stamp login sheet (phone, code, name/face)
- shot.mjs
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 163 edges
2. `next` - 128 edges
3. `toFaDigits()` - 108 edges
4. `react` - 99 edges
5. `actor()` - 63 edges
6. `say()` - 58 edges
7. `faNum()` - 56 edges
8. `payload` - 44 edges
9. `MenuDesk()` - 40 edges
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

## Communities (159 total, 31 thin omitted)

### Community 0 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (28): metadata, RecordPage(), uploadWithProgress(), Cassette(), coil(), CORD_IN, DeskState, LIGHT (+20 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (50): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+42 more)

### Community 2 - "counter/me/page.tsx"
Cohesion: 0.36
Nodes (8): dynamic, MePage(), metadata, ExitIcon(), Leave(), LogoutKey(), useDialog(), photoOf()

### Community 3 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 4 - "menu/queries.ts"
Cohesion: 0.14
Nodes (19): asset(), Card, cardFor(), drawable(), GET(), Words(), everything(), globalChange() (+11 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (32): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar (+24 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.11
Nodes (58): getPayloadClient, issuePassesAction(), replacePassAction(), revokePassAction(), saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction() (+50 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (31): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+23 more)

### Community 8 - "toFaDigits"
Cohesion: 0.15
Nodes (18): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+10 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.17
Nodes (19): centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO(), MarkX() (+11 more)

### Community 12 - "MusicRoom.tsx"
Cohesion: 0.06
Nodes (61): formatDuration(), Cover(), Deck(), Dots(), Incoming, inView(), len(), measure() (+53 more)

### Community 13 - "apps_web_src_payload_types"
Cohesion: 0.12
Nodes (26): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+18 more)

### Community 14 - "persian.ts"
Cohesion: 0.19
Nodes (11): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), toLatinDigits(), weekday (+3 more)

### Community 15 - "Notebook.tsx"
Cohesion: 0.12
Nodes (16): dynamic, metadata, SITE, DraftQuestion, QType, blankQ(), Builder(), dayOf() (+8 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (36): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+28 more)

### Community 19 - "src/constants.ts"
Cohesion: 0.08
Nodes (32): FirstAsk(), ASKABLE, handOffFirstAnswer(), SavedSurvey, surveyDoneKey(), surveyStoreKey(), audit, dropPhoto() (+24 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.15
Nodes (14): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+6 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.11
Nodes (24): generateMetadata(), HomePage(), revalidate, relativeUrl(), getPriceBook(), getRecords(), HarborHero(), HERO_ART (+16 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.11
Nodes (31): lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks(), needsChoice() (+23 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.07
Nodes (28): description, devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest, @colyseus/sdk (+20 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.14
Nodes (26): isMissing(), parseThousands(), Prices, roundTo(), showThousands(), Bulk, dayOf(), Extras (+18 more)

### Community 26 - "[locale]/menu/page.tsx"
Cohesion: 0.14
Nodes (21): robots(), AboutPage(), revalidate, JournalPage(), MEAL_LABEL, MenuPage(), revalidate, metadata (+13 more)

### Community 27 - "useToast"
Cohesion: 0.13
Nodes (18): changePasswordAction(), setNameAction(), Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon(), NewLockIcon() (+10 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (26): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+18 more)

### Community 29 - "faNum"
Cohesion: 0.08
Nodes (35): dynamic, metadata, TodayRoom(), tehranDayLine(), revoke(), glide(), HOLDS, label() (+27 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.11
Nodes (25): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+17 more)

### Community 31 - "Hall.ts"
Cohesion: 0.15
Nodes (12): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+4 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.13
Nodes (30): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+22 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off) (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.14
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 36 - "PhoneCorner.tsx"
Cohesion: 0.10
Nodes (40): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+32 more)

### Community 37 - "Shell.tsx"
Cohesion: 0.10
Nodes (35): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+27 more)

### Community 38 - "[locale]/menu/page.tsx"
Cohesion: 0.15
Nodes (15): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+7 more)

### Community 39 - "engine.spec.ts"
Cohesion: 0.14
Nodes (7): OWNED, codes, tag, BASE, KEEPER, ROOMS, @axe-core/playwright

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "MenuItems.ts"
Cohesion: 0.13
Nodes (13): formatSlug(), slugField(), DAILY, MenuItems, PriceChanges, Priced, recordPriceChanges(), ITEM_STATUS (+5 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.16
Nodes (22): Die(), DieCard(), face(), PIPS, closeIcon, useFold(), Tray(), addToTray() (+14 more)

### Community 43 - "payload"
Cohesion: 0.12
Nodes (14): Item, MEALS, GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos (+6 more)

### Community 44 - "home/data.ts"
Cohesion: 0.08
Nodes (55): dynamic, HomeRoom(), metadata, addMonths(), BREAKS, d2g(), d2j(), daysBetween() (+47 more)

### Community 45 - "Booth.tsx"
Cohesion: 0.11
Nodes (25): ago(), Bars(), Booth(), decide(), dropPhoto(), saveWords(), byDay(), day (+17 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.04
Nodes (78): faMoney(), CategoryDraft, CategoryDraftInput, Flags, ItemDraft, ItemDraftInput, money, reorderCategoriesAction() (+70 more)

### Community 47 - "Booth"
Cohesion: 0.15
Nodes (16): pickShelf(), BoothVoice, NO_STATS, tehranDay, VoiceStats, VoiceStatus, Findable, findVoices() (+8 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.18
Nodes (11): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+3 more)

### Community 49 - "access.ts"
Cohesion: 0.15
Nodes (17): guardFields(), AnalyticsEvents, pausedKeys(), allow(), allowField(), holdsWorking(), isStaff(), nobody() (+9 more)

### Community 50 - "requireStaff"
Cohesion: 0.14
Nodes (24): dynamic, GamesRoom(), metadata, dynamic, JournalRoom(), metadata, dynamic, metadata (+16 more)

### Community 51 - "VoiceRecorder.tsx"
Cohesion: 0.14
Nodes (23): getSource(), Answers, Final(), Question(), Stage, SurveyRunner(), analyse(), fetchToken() (+15 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "surveys/data.ts"
Cohesion: 0.19
Nodes (17): SurveysRoom(), getNotebook(), NoteSurvey, toDraft(), aggregateSurvey(), answersOf(), csvCell(), QuestionResult (+9 more)

### Community 55 - "security.ts"
Cohesion: 0.12
Nodes (43): dynamic, MISSES, POST(), dynamic, POST(), DELETE(), dynamic, GET() (+35 more)

### Community 56 - "reports/data.ts"
Cohesion: 0.14
Nodes (19): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+11 more)

### Community 57 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.07
Nodes (27): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+19 more)

### Community 60 - "ref_path"
Cohesion: 0.12
Nodes (11): call(), created, photoFile, speak(), vite-tsconfig-paths, { chromium }, dir, path (+3 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.15
Nodes (20): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+12 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.14
Nodes (23): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+15 more)

### Community 64 - "session.ts"
Cohesion: 0.12
Nodes (36): forgetRate(), ActionResult, audit(), createPersonAction(), keeper(), loginAction(), LoginResult, normUsername() (+28 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.18
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "surveys/queries.ts"
Cohesion: 0.20
Nodes (12): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+4 more)

### Community 68 - "holds"
Cohesion: 0.14
Nodes (20): dynamic, MenuRoom(), metadata, deleteShelfAction(), saveShelfAction(), Desk, DeskCategory, DeskItem (+12 more)

### Community 69 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 70 - "members.ts"
Cohesion: 0.17
Nodes (15): SignIn(), send(), verify(), phone(), memberProfileSchema, latinDigits(), maskMobile(), MEMBER_PHOTO (+7 more)

### Community 71 - "games.ts"
Cohesion: 0.12
Nodes (21): JoinPage(), metadata, dynamic, GamesPage(), metadata, gamesUrl(), twinAddress(), claim() (+13 more)

### Community 72 - "PhoneCorner.tsx"
Cohesion: 0.15
Nodes (18): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+10 more)

### Community 73 - "ref_vitest"
Cohesion: 0.18
Nodes (9): token(), until(), wait(), getMenu, sign(), signGuestToken(), verifyGuestToken(), guestNameSchema (+1 more)

### Community 74 - "TicketBooth.tsx"
Cohesion: 0.17
Nodes (17): at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip(), QrGlyph(), Showcase() (+9 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "passes.ts"
Cohesion: 0.16
Nodes (19): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+11 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 80 - "EngineRoom.tsx"
Cohesion: 0.21
Nodes (14): setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf(), Lever() (+6 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "read.mjs"
Cohesion: 0.19
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 83 - "toFaDigits"
Cohesion: 0.16
Nodes (18): toFaDigits(), HOURS, SeasonCard(), useNow(), Card(), SeasonFeature(), SeasonLeft(), SeasonPick (+10 more)

### Community 84 - "config.ts"
Cohesion: 0.22
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.13
Nodes (16): deviceOf(), dynamic, POST(), analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, memberCodeSchema (+8 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "payload.config.ts"
Cohesion: 0.11
Nodes (18): Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom, MEDIA_KEYS (+10 more)

### Community 91 - "Hall"
Cohesion: 0.15
Nodes (10): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallState, Invite, GAMES (+2 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "tehranDate"
Cohesion: 0.09
Nodes (32): tehranDate(), Body(), ForYou(), mark(), mark(), markNoteAction(), NoteInput, seenNotesAction() (+24 more)

### Community 96 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 98 - "state.ts"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 99 - "[locale]/layout.tsx"
Cohesion: 0.07
Nodes (40): CounterLayout(), metadata, viewport, dynamic, displayFa, displayLatin, fontVariables, serifFa (+32 more)

### Community 100 - "Users.ts"
Cohesion: 0.20
Nodes (11): SECURE_COOKIES, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL (+3 more)

### Community 101 - "games/data.ts"
Cohesion: 0.33
Nodes (9): getTickets(), PassDoc, Ticket, ticketOf(), TicketState, joinBase(), joinUrl(), qrSvg() (+1 more)

### Community 102 - "keys.ts"
Cohesion: 0.11
Nodes (27): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, PersonVM, Door (+19 more)

### Community 103 - "engine/sections.ts"
Cohesion: 0.13
Nodes (21): manifest(), lockAction(), SwitchResult, COUNTER_MODES, CounterMode, GUEST_MODES, GuestMode, MODE_LABEL (+13 more)

### Community 104 - "server-only"
Cohesion: 0.21
Nodes (13): GET(), revalidate, GET(), revalidate, formatPrice(), hoursLine(), llmsText(), MEAL_EN (+5 more)

### Community 105 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 107 - "track"
Cohesion: 0.13
Nodes (20): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), optedOut(), queue (+12 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "session.ts"
Cohesion: 0.27
Nodes (9): dynamic, LoginPage(), metadata, safeNext(), logoutAction(), cookieName(), currentSessionId(), getStaff (+1 more)

### Community 110 - "persian.ts"
Cohesion: 0.18
Nodes (12): Pick, FlavorMap(), FRESH, Marks(), Pen(), Props, still(), STRONG (+4 more)

### Community 112 - "useHall.ts"
Cohesion: 0.25
Nodes (8): Closed, Invite, Line, Outgoing, Table, toList(), connect(), GameName

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.24
Nodes (13): dynamic, metadata, SettingsRoom(), getSignboard(), Signboard, fa(), SignboardRoom(), save() (+5 more)

### Community 114 - "Posts.ts"
Cohesion: 0.15
Nodes (12): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit, Posts (+4 more)

### Community 116 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 117 - "@playwright/test"
Cohesion: 0.14
Nodes (6): pages, stamp, adminApi(), isOn(), settled(), @playwright/test

### Community 118 - "reports/page.tsx"
Cohesion: 0.29
Nodes (8): dynamic, metadata, ReportsRoom(), rangeOf(), RANGES, ViewKey, viewOf(), VIEWS

### Community 119 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 120 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 121 - "MenuHero.tsx"
Cohesion: 0.28
Nodes (5): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote()

### Community 122 - "globals.ts"
Cohesion: 0.33
Nodes (6): group, HomePage, SiteSettings, HOME_SECTION_LABELS, HOME_SECTIONS, homeOrder()

### Community 123 - "skins.ts"
Cohesion: 0.12
Nodes (22): ChoiceGroupVM, MenuCategories, DietTag, EMBLEM_ART, EMBLEMS, HOUR_RE, Ingredient, MEALS (+14 more)

### Community 124 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 125 - "prices/data.ts"
Cohesion: 0.29
Nodes (6): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant

### Community 126 - "engine/server.ts"
Cohesion: 0.20
Nodes (18): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, device(), ensureEngine() (+10 more)

### Community 127 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "MyCard.tsx"
Cohesion: 0.09
Nodes (26): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+18 more)

### Community 133 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 137 - "CupArt.tsx"
Cohesion: 0.47
Nodes (4): Bean(), Cube(), ING, TasteMeter()

### Community 138 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 997 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **31 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `apps_web_src_payload_types` to `RecordFlow.tsx`, `serverErrors.ts`, `counter/me/page.tsx`, `MyCard.tsx`, `menu/queries.ts`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `Gramophone.tsx`, `Stats.tsx`, `toFaDigits`, `MusicRoom.tsx`, `Notebook.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `[locale]/menu/page.tsx`, `useToast`, `ItemSheet.tsx`, `faNum`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `Shell.tsx`, `trayStore.ts`, `home/data.ts`, `MenuDesk.tsx`, `requireStaff`, `VoiceRecorder.tsx`, `security.ts`, `web/package.json`, `WaysTable.tsx`, `menu/route.ts`, `session.ts`, `surveys/queries.ts`, `holds`, `games.ts`, `PhoneCorner.tsx`, `TicketBooth.tsx`, `passes.ts`, `EngineRoom.tsx`, `next.config.ts`, `toFaDigits`, `config.ts`, `(payload)/layout.tsx`, `InstagramShelf.tsx`, `SectionGate.tsx`, `tehranDate`, `state.ts`, `[locale]/layout.tsx`, `games/data.ts`, `keys.ts`, `engine/sections.ts`, `track`, `session.ts`, `persian.ts`, `SignboardRoom.tsx`, `reports/page.tsx`, `MenuHero.tsx`, `engine/server.ts`?**
  _High betweenness centrality (0.214) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `RecordFlow.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.09246088193456614 - nodes in this community are weakly interconnected._
- **Why does `react` connect `useToast` to `RecordFlow.tsx`, `Gramophone.tsx`, `counter/me/page.tsx`, `MyCard.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `HallView.tsx`, `MusicRoom.tsx`, `Notebook.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `ItemSheet.tsx`, `faNum`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `Shell.tsx`, `[locale]/menu/page.tsx`, `trayStore.ts`, `home/data.ts`, `Booth.tsx`, `MenuDesk.tsx`, `VoiceRecorder.tsx`, `web/package.json`, `WaysTable.tsx`, `session.ts`, `holds`, `games.ts`, `PhoneCorner.tsx`, `TicketBooth.tsx`, `Insights.tsx`, `EngineRoom.tsx`, `toFaDigits`, `(payload)/layout.tsx`, `tehranDate`, `[locale]/layout.tsx`, `server-only`, `track`, `session.ts`, `persian.ts`, `useHall.ts`, `SignboardRoom.tsx`, `SurveyResults.tsx`, `MenuHero.tsx`?**
  _High betweenness centrality (0.120) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0852994555353902 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `counter/me/page.tsx`, `MyCard.tsx`, `menu/queries.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `apps_web_src_payload_types`, `WritingDesk.tsx`, `[locale]/page.tsx`, `[locale]/menu/page.tsx`, `useToast`, `faNum`, `engine/page.tsx`, `Shell.tsx`, `[locale]/menu/page.tsx`, `home/data.ts`, `MenuDesk.tsx`, `Booth`, `requireStaff`, `surveys/data.ts`, `security.ts`, `reports/data.ts`, `session.ts`, `surveys/queries.ts`, `holds`, `passes.ts`, `contracts/src/index.ts`, `tehranDate`, `games/data.ts`, `keys.ts`, `server-only`, `session.ts`, `SignboardRoom.tsx`, `prices/data.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._