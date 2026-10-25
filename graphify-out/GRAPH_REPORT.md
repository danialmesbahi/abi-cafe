# Graph Report - Abi Cafe  (2026-10-26)

## Corpus Check
- 499 files · ~293,001 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 85 file(s) not represented in the graph (top: .css 72, (none) 8, .example 2)

## Summary
- 3181 nodes · 8828 edges · 166 communities (130 shown, 36 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `7a126f17`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- RecordFlow.tsx
- Gramophone.tsx
- counter/me/page.tsx
- instagramFeed.ts
- PhoneCorner.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- toFaDigits
- Stats.tsx
- dependencies
- games.ts
- MusicRoom.tsx
- apps_web_src_payload_types
- KeyBoard.tsx
- kit.tsx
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
- Tapes.tsx
- Shell.tsx
- [locale]/menu/page.tsx
- relativeUrl
- seed.ts
- payload.config.ts
- trayStore.ts
- payload
- Shell.tsx
- Booth.tsx
- MenuDesk.tsx
- payload.ts
- demo-voices.ts
- access.ts
- next
- VoiceRecorder.tsx
- contracts/package.json
- compilerOptions
- react
- security.ts
- import-music.ts
- reports/data.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- ipad.cjs
- web/package.json
- WaysTable.tsx
- menu/route.ts
- counter/actions.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- surveys/queries.ts
- surveys/data.ts
- track
- useInstall.ts
- [locale]/games/page.tsx
- games/data.ts
- boot.ts
- TicketBooth.tsx
- update.sh
- passes.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- Dooz
- EngineRoom.tsx
- next.config.ts
- persian.ts
- Voices.ts
- config.ts
- contracts/src/index.ts
- (payload)/layout.tsx
- reports/page.tsx
- setup-password.sh
- tokens/package.json
- holds
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- tehranDate
- pwa.ts
- @payloadcms/db-postgres
- state.ts
- fonts.ts
- SurveyResults.tsx
- tokens/src/index.ts
- keys.ts
- SheetSwipe.tsx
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
- voices/data.ts
- CupArt.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- MenuHero.tsx
- home/data.ts
- skins.ts
- phone.cjs
- Hall.ts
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
- dotenv
- Three-stamp login sheet (phone, code, name/face)
- shot.mjs
- voice.spec.ts
- getStaff
- ErrorWatch.tsx
- games.spec.ts
- Never invent café facts (prices, address, hours)
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 163 edges
2. `next` - 128 edges
3. `toFaDigits()` - 108 edges
4. `react` - 100 edges
5. `actor()` - 63 edges
6. `say()` - 58 edges
7. `faNum()` - 56 edges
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

## Communities (166 total, 36 thin omitted)

### Community 0 - "RecordFlow.tsx"
Cohesion: 0.11
Nodes (20): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+12 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "counter/me/page.tsx"
Cohesion: 0.17
Nodes (18): dynamic, MePage(), metadata, photoIdOf(), removePhotoAction(), setNameAction(), setPhotoAction(), ExitIcon() (+10 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.07
Nodes (47): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), Album() (+39 more)

### Community 4 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (28): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+20 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (40): dynamic, MePage(), metadata, MyCard(), codeHashOf(), CodeResult, CONSENT_VERSION, currentMember() (+32 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (56): getPayloadClient, deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction(), first() (+48 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (27): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar() (+19 more)

### Community 8 - "toFaDigits"
Cohesion: 0.23
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (42): Invite, centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door() (+34 more)

### Community 12 - "MusicRoom.tsx"
Cohesion: 0.06
Nodes (59): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+51 more)

### Community 13 - "apps_web_src_payload_types"
Cohesion: 0.18
Nodes (22): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+14 more)

### Community 14 - "KeyBoard.tsx"
Cohesion: 0.16
Nodes (27): dynamic, KeysPage(), metadata, createPersonAction(), keeper(), resetPasswordAction(), say(), setActiveAction() (+19 more)

### Community 15 - "kit.tsx"
Cohesion: 0.11
Nodes (19): Toast, DeskItem, DeskShelf, fresh(), newOption(), ShelvesView(), pick(), remove() (+11 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (34): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+26 more)

### Community 19 - "src/constants.ts"
Cohesion: 0.10
Nodes (28): Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer(), SavedSurvey (+20 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.15
Nodes (17): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, HarborHero(), HERO_ART, SpotlightWall(), Daypart (+9 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.14
Nodes (31): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+23 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.08
Nodes (37): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+29 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.11
Nodes (32): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices (+24 more)

### Community 26 - "[locale]/menu/page.tsx"
Cohesion: 0.13
Nodes (23): robots(), AboutPage(), generateMetadata(), revalidate, generateMetadata(), MEAL_LABEL, MenuPage(), revalidate (+15 more)

### Community 27 - "useToast"
Cohesion: 0.20
Nodes (12): Eye(), JsFlag(), LockIcon(), NewLockIcon(), NightField(), PasswordInput(), PersonIcon(), Field (+4 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.08
Nodes (40): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+32 more)

### Community 29 - "faNum"
Cohesion: 0.09
Nodes (36): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), tehranDate(), Sheet() (+28 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 31 - "Hall.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.14
Nodes (29): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph() (+21 more)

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
Nodes (39): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+31 more)

### Community 37 - "Shell.tsx"
Cohesion: 0.13
Nodes (18): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+10 more)

### Community 38 - "[locale]/menu/page.tsx"
Cohesion: 0.12
Nodes (22): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+14 more)

### Community 39 - "relativeUrl"
Cohesion: 0.16
Nodes (19): asMedia(), MediaLike, ORIGIN, relativeUrl(), getPriceBook(), PriceSection, PriceVariant, Board (+11 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "payload.config.ts"
Cohesion: 0.08
Nodes (28): Item, MEALS, formatSlug(), slugField(), AnalyticsEvents, Authors, group, JournalCategories (+20 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.16
Nodes (22): Die(), DieCard(), face(), PIPS, closeIcon, useFold(), Tray(), addToTray() (+14 more)

### Community 43 - "payload"
Cohesion: 0.14
Nodes (11): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+3 more)

### Community 44 - "Shell.tsx"
Cohesion: 0.22
Nodes (18): badgesAction(), BadgeContext, Badges, FrameGate(), useBadges(), Now, nowInTehran(), SLIM_COOKIE (+10 more)

### Community 45 - "Booth.tsx"
Cohesion: 0.08
Nodes (38): formatDuration(), ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords() (+30 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (69): faMoney(), faNum(), reorderCategoriesAction(), reorderItemsAction(), setCategoryVisibleAction(), setTasteAction(), Desk, DeskCategory (+61 more)

### Community 47 - "payload.ts"
Cohesion: 0.24
Nodes (14): getWritingDesk(), idOf(), Sheet, DeskImage, getDesk(), toDeskImage(), CrateRecord, getCrate() (+6 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.12
Nodes (13): Demo, DEMOS, dirname, hum(), ref(), run(), vite-tsconfig-paths, brand (+5 more)

### Community 49 - "access.ts"
Cohesion: 0.16
Nodes (14): allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField(), userOf(), Media (+6 more)

### Community 50 - "next"
Cohesion: 0.09
Nodes (36): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, JournalRoom() (+28 more)

### Community 51 - "VoiceRecorder.tsx"
Cohesion: 0.22
Nodes (16): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+8 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "react"
Cohesion: 0.10
Nodes (28): CounterLayout(), metadata, viewport, fontVariables, generateMetadata(), SiteLayout(), viewport, isLocale() (+20 more)

### Community 55 - "security.ts"
Cohesion: 0.10
Nodes (48): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+40 more)

### Community 56 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 57 - "reports/data.ts"
Cohesion: 0.14
Nodes (19): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+11 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (16): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

### Community 59 - "scripts"
Cohesion: 0.07
Nodes (27): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+19 more)

### Community 60 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.14
Nodes (21): FirstAsk(), HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS (+13 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "counter/actions.ts"
Cohesion: 0.18
Nodes (17): forgetRate(), ActionResult, audit(), changePasswordAction(), loginAction(), LoginResult, logoutAction(), normUsername() (+9 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "surveys/queries.ts"
Cohesion: 0.14
Nodes (13): metadata, metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage() (+5 more)

### Community 68 - "surveys/data.ts"
Cohesion: 0.21
Nodes (16): getNotebook(), NoteSurvey, toDraft(), aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow (+8 more)

### Community 69 - "track"
Cohesion: 0.26
Nodes (10): flush(), flushTrack(), getSource(), optedOut(), queue, sessionId(), track(), KEPT (+2 more)

### Community 70 - "useInstall.ts"
Cohesion: 0.19
Nodes (10): clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs, subscribe() (+2 more)

### Community 71 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 72 - "games/data.ts"
Cohesion: 0.21
Nodes (11): getTickets(), PassDoc, ticketOf(), TicketState, joinBase(), joinUrl(), qrSvg(), unsealCode() (+3 more)

### Community 73 - "boot.ts"
Cohesion: 0.26
Nodes (13): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, ensureEngine(), loadEngine() (+5 more)

### Community 74 - "TicketBooth.tsx"
Cohesion: 0.15
Nodes (24): issuePassesAction(), replacePassAction(), revokePassAction(), Ticket, at(), Batch, clock, dayKey (+16 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "passes.ts"
Cohesion: 0.17
Nodes (18): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+10 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "EngineRoom.tsx"
Cohesion: 0.11
Nodes (29): manifest(), lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT (+21 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), weekday, slugify()

### Community 83 - "Voices.ts"
Cohesion: 0.20
Nodes (9): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+1 more)

### Community 84 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.07
Nodes (26): token(), until(), wait(), getMenu, fakeReq(), revalidateSite, runAfterChange(), sign() (+18 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "reports/page.tsx"
Cohesion: 0.29
Nodes (8): dynamic, metadata, ReportsRoom(), rangeOf(), RANGES, ViewKey, viewOf(), VIEWS

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "holds"
Cohesion: 0.15
Nodes (17): SECURE_COOKIES, isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+9 more)

### Community 91 - "Hall"
Cohesion: 0.23
Nodes (4): clear(), Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "tehranDate"
Cohesion: 0.10
Nodes (31): Body(), ForYou(), mark(), mark(), markNoteAction(), NoteInput, seenNotesAction(), Kind (+23 more)

### Community 96 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 98 - "state.ts"
Cohesion: 0.18
Nodes (16): sectionOfPath(), counterModeNow(), G, guestModeNow(), keysIn(), modesNow(), pausedKeys(), config (+8 more)

### Community 99 - "fonts.ts"
Cohesion: 0.33
Nodes (5): displayFa, displayLatin, serifFa, textFa, textLatin

### Community 100 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 101 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 102 - "keys.ts"
Cohesion: 0.16
Nodes (19): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), guardFields(), Door, doorsFor(), fa(), rank(), Room, ROOMS (+11 more)

### Community 103 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 104 - "site.ts"
Cohesion: 0.15
Nodes (18): GET(), revalidate, GET(), revalidate, everything(), globalChange(), lastChange(), newest() (+10 more)

### Community 105 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 107 - "track"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 110 - "persian.ts"
Cohesion: 0.17
Nodes (12): Arrow(), FlavorMap(), FRESH, Marks(), Pen(), Props, still(), STRONG (+4 more)

### Community 112 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.34
Nodes (9): Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA, Shift (+1 more)

### Community 114 - "Posts.ts"
Cohesion: 0.13
Nodes (15): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+7 more)

### Community 116 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 117 - "@playwright/test"
Cohesion: 0.10
Nodes (11): pages, stamp, OWNED, adminApi(), BASE, isOn(), KEEPER, settled() (+3 more)

### Community 118 - "voices/data.ts"
Cohesion: 0.28
Nodes (7): dynamic, metadata, VoicesRoom(), getBooth(), NO_STATS, tehranDay, VoiceStats

### Community 119 - "CupArt.tsx"
Cohesion: 0.32
Nodes (6): Bean(), Cube(), CupDiagram(), ING, TasteMeter(), INGREDIENTS

### Community 120 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 121 - "MenuHero.tsx"
Cohesion: 0.19
Nodes (8): HourGlyph(), HourPicks(), Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote(), react-dom

### Community 122 - "home/data.ts"
Cohesion: 0.06
Nodes (68): dynamic, HomeRoom(), metadata, addMonths(), BREAKS, d2g(), d2j(), daysBetween() (+60 more)

### Community 123 - "skins.ts"
Cohesion: 0.11
Nodes (22): SkinPicker(), ChoiceGroupVM, DietTag, HOUR_RE, Ingredient, Ink, ITEM_STATUS, MEALS (+14 more)

### Community 124 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 125 - "Hall.ts"
Cohesion: 0.29
Nodes (6): Guest, GuestT, HALL_CHANNEL, HallState, GAMES, @colyseus/schema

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
Cohesion: 0.08
Nodes (30): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace(), ERRORS, Profile() (+22 more)

### Community 133 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 137 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 138 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 158 - "voice.spec.ts"
Cohesion: 0.33
Nodes (4): call(), created, photoFile, speak()

### Community 159 - "getStaff"
Cohesion: 0.47
Nodes (5): dynamic, LoginPage(), metadata, safeNext(), getStaff

### Community 160 - "ErrorWatch.tsx"
Cohesion: 0.60
Nodes (3): metadata, NotFound(), TrackNotFound()

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1009 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **36 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `surveys/queries.ts` to `RecordFlow.tsx`, `serverErrors.ts`, `counter/me/page.tsx`, `MyCard.tsx`, `Gramophone.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `instagramFeed.ts`, `Stats.tsx`, `toFaDigits`, `PhoneCorner.tsx`, `MusicRoom.tsx`, `apps_web_src_payload_types`, `KeyBoard.tsx`, `kit.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `[locale]/menu/page.tsx`, `useToast`, `ItemSheet.tsx`, `faNum`, `engine/page.tsx`, `getStaff`, `ErrorWatch.tsx`, `MenuExperience.tsx`, `Tapes.tsx`, `Shell.tsx`, `[locale]/menu/page.tsx`, `relativeUrl`, `trayStore.ts`, `Shell.tsx`, `MenuDesk.tsx`, `next`, `VoiceRecorder.tsx`, `react`, `security.ts`, `web/package.json`, `WaysTable.tsx`, `menu/route.ts`, `counter/actions.ts`, `track`, `[locale]/games/page.tsx`, `games/data.ts`, `TicketBooth.tsx`, `passes.ts`, `EngineRoom.tsx`, `next.config.ts`, `config.ts`, `(payload)/layout.tsx`, `reports/page.tsx`, `SectionGate.tsx`, `tehranDate`, `state.ts`, `fonts.ts`, `site.ts`, `track`, `persian.ts`, `SignboardRoom.tsx`, `voices/data.ts`, `MenuHero.tsx`, `home/data.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.220) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `RecordFlow.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10591133004926108 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `RecordFlow.tsx`, `Gramophone.tsx`, `counter/me/page.tsx`, `MyCard.tsx`, `PhoneCorner.tsx`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `games.ts`, `MusicRoom.tsx`, `KeyBoard.tsx`, `kit.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `useToast`, `ItemSheet.tsx`, `faNum`, `engine/page.tsx`, `ErrorWatch.tsx`, `MenuExperience.tsx`, `Brand.tsx`, `Tapes.tsx`, `[locale]/menu/page.tsx`, `trayStore.ts`, `Shell.tsx`, `Booth.tsx`, `MenuDesk.tsx`, `payload.ts`, `next`, `VoiceRecorder.tsx`, `web/package.json`, `WaysTable.tsx`, `useInstall.ts`, `TicketBooth.tsx`, `Insights.tsx`, `EngineRoom.tsx`, `config.ts`, `(payload)/layout.tsx`, `tehranDate`, `SurveyResults.tsx`, `SheetSwipe.tsx`, `track`, `persian.ts`, `SignboardRoom.tsx`, `MenuHero.tsx`, `home/data.ts`?**
  _High betweenness centrality (0.122) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `counter/me/page.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `apps_web_src_payload_types`, `KeyBoard.tsx`, `WritingDesk.tsx`, `[locale]/page.tsx`, `[locale]/menu/page.tsx`, `faNum`, `engine/page.tsx`, `getStaff`, `[locale]/menu/page.tsx`, `relativeUrl`, `Shell.tsx`, `MenuDesk.tsx`, `payload.ts`, `next`, `react`, `security.ts`, `reports/data.ts`, `counter/actions.ts`, `surveys/queries.ts`, `surveys/data.ts`, `games/data.ts`, `boot.ts`, `TicketBooth.tsx`, `passes.ts`, `tehranDate`, `keys.ts`, `site.ts`, `SignboardRoom.tsx`, `voices/data.ts`, `home/data.ts`, `skins.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.070) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._