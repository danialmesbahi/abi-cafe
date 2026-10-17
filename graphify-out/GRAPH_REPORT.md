# Graph Report - Abi Cafe  (2026-10-17)

## Corpus Check
- 478 files · ~267,089 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 80 file(s) not represented in the graph (top: .css 68, (none) 7, .example 2)

## Summary
- 2966 nodes · 8308 edges · 160 communities (129 shown, 31 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `74a36f36`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- passes.ts
- Gramophone.tsx
- PhoneCorner.tsx
- WaysTable.tsx
- VoiceRecorder.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SailNav.tsx
- payload
- dependencies
- games.ts
- Crate.tsx
- toFaDigits
- src/constants.ts
- instagramFeed.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- menu/queries.ts
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- PricesRoom.tsx
- counter/page.tsx
- useToast
- ItemSheet.tsx
- faNum
- StaffNotes.ts
- Hall.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- اتاق‌ها (staff rooms, one per door)
- Tapes.tsx
- react
- Users.ts
- SailNav.tsx
- seed.ts
- surveys-and-seo.test.ts
- trayStore.ts
- react
- home/data.ts
- Voices.ts
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- counter/actions.ts
- requireStaff
- persian.ts
- contracts/package.json
- compilerOptions
- Posts.ts
- security.ts
- src/constants.ts
- scripts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- counter/layout.tsx
- web/package.json
- [locale]/layout.tsx
- menu/route.ts
- session.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- reports/page.tsx
- Surveys.ts
- pwa.ts
- RecordFlow.tsx
- کار تیمی (Team workflow guide)
- toFaDigits
- SignboardRoom.tsx
- faNum
- update.sh
- EngineRoom.tsx
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- Notebook.tsx
- next.config.ts
- jalali.ts
- route.tsx
- home/data.ts
- contracts/src/index.ts
- (payload)/layout.tsx
- setup-password.sh
- tokens/package.json
- instagram.ts
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- dotenv
- shot.mjs
- notes.ts
- ref_vitest
- dependencies
- llms.ts
- devDependencies
- engine/page.tsx
- menu/queries.ts
- qr.ts
- devDependencies
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- matchScore
- migrations/index.ts
- migrations/index.ts
- InstagramShelf.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- install.sh
- ForYou.tsx
- @playwright/test
- engine.spec.ts
- Shelves.tsx
- footerPages.ts
- route.tsx
- engine/actions.ts
- tokens/src/index.ts
- views.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- Hall.ts
- payload.config.ts
- install-git-hooks.sh
- AGENTS.md
- import-music.ts
- cdn-mode.sh
- engine-setup.sh
- site.ts
- fonts.ts
- engine/sections.ts
- serverErrors.ts
- Dooz
- members/collections.ts
- FlavorMap.tsx
- ErrorWatch.tsx
- games.spec.ts
- outbound.ts
- demo-meals.ts
- Never invent café facts (prices, address, hours)
- Three-stamp login sheet (phone, code, name/face)
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 161 edges
2. `next` - 127 edges
3. `toFaDigits()` - 104 edges
4. `react` - 96 edges
5. `actor()` - 61 edges
6. `say()` - 56 edges
7. `faNum()` - 52 edges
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

## Communities (160 total, 31 thin omitted)

### Community 0 - "passes.ts"
Cohesion: 0.11
Nodes (25): dynamic, GET(), JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS (+17 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "PhoneCorner.tsx"
Cohesion: 0.11
Nodes (30): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+22 more)

### Community 3 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 4 - "VoiceRecorder.tsx"
Cohesion: 0.13
Nodes (26): flush(), flushTrack(), optedOut(), queue, sessionId(), track(), KEPT, WebVitals() (+18 more)

### Community 5 - "members/server.ts"
Cohesion: 0.07
Nodes (44): dynamic, POST(), dynamic, MePage(), metadata, codeHashOf(), CodeResult, CONSENT_VERSION (+36 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.11
Nodes (54): getPayloadClient, deleteStoryAction(), LAYOUTS, Story, CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+46 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (27): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar() (+19 more)

### Community 8 - "SailNav.tsx"
Cohesion: 0.14
Nodes (21): metadata, revalidate, SurveysPage(), toFaDigits(), clockFa(), DAY_FA, hoursRows(), FooterRoom() (+13 more)

### Community 9 - "payload"
Cohesion: 0.15
Nodes (18): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+10 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (41): centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door(), go() (+33 more)

### Community 12 - "Crate.tsx"
Cohesion: 0.16
Nodes (19): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet(), Crate() (+11 more)

### Community 13 - "toFaDigits"
Cohesion: 0.15
Nodes (23): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+15 more)

### Community 14 - "src/constants.ts"
Cohesion: 0.14
Nodes (22): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), PublicQuestion, aggregateSurvey(), answersOf() (+14 more)

### Community 15 - "instagramFeed.ts"
Cohesion: 0.16
Nodes (22): GET(), outboundFetch(), ApiMedia, currentToken(), feedFile(), getInstagramFeed(), httpsUrl(), InstagramAccount (+14 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (37): openStoryAction(), saveStoryAction(), Block, blockNode(), el(), FigureImage, imageOf(), Lex (+29 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.12
Nodes (23): announceCard(), CardFace(), ERRORS, MyCard(), Profile(), pick(), SignIn(), send() (+15 more)

### Community 20 - "menu/queries.ts"
Cohesion: 0.09
Nodes (36): dynamic, metadata, MusicRoom(), asMedia(), MediaLike, ORIGIN, relativeUrl(), thumb() (+28 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.15
Nodes (16): generateMetadata(), HomePage(), revalidate, HarborHero(), HERO_ART, SpotlightWall(), Daypart, daypartNow() (+8 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.17
Nodes (25): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+17 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.14
Nodes (26): isMissing(), parseThousands(), Prices, roundTo(), showThousands(), Bulk, dayOf(), Extras (+18 more)

### Community 26 - "counter/page.tsx"
Cohesion: 0.10
Nodes (39): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+31 more)

### Community 27 - "useToast"
Cohesion: 0.12
Nodes (22): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, setNameAction(), Eye() (+14 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (28): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+20 more)

### Community 29 - "faNum"
Cohesion: 0.11
Nodes (26): ExitIcon(), Leave(), LogoutKey(), faNum(), Sheet(), Toast, useDialog(), CategoryEditor() (+18 more)

### Community 30 - "StaffNotes.ts"
Cohesion: 0.19
Nodes (10): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes (+2 more)

### Community 31 - "Hall.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.11
Nodes (29): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+21 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off) (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.15
Nodes (13): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), DailyStats (nightly rollup of raw events), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room) (+5 more)

### Community 36 - "Tapes.tsx"
Cohesion: 0.09
Nodes (42): formatDayMonth(), formatDuration(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice (+34 more)

### Community 37 - "react"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 38 - "Users.ts"
Cohesion: 0.20
Nodes (11): audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL, Users (+3 more)

### Community 39 - "SailNav.tsx"
Cohesion: 0.14
Nodes (15): defaultLocale, useSitePath(), AnalyticsTracker(), setSource(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+7 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "surveys-and-seo.test.ts"
Cohesion: 0.17
Nodes (11): Embed(), parseEmbed(), Provider, BlockNode, converters(), FigureFields, GalleryFields, QAFields (+3 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (19): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+11 more)

### Community 43 - "react"
Cohesion: 0.18
Nodes (5): InstallPrompt, LABEL, busy(), ServiceWorker(), react

### Community 44 - "home/data.ts"
Cohesion: 0.12
Nodes (24): daysBetween(), jalaliDayMonth(), toJalali(), getShelf(), idOf(), SeasonSheet, fa(), LENGTHS (+16 more)

### Community 45 - "Voices.ts"
Cohesion: 0.12
Nodes (17): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, MOOD_INK, MOOD_ORDER (+9 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (45): faMoney(), blank(), Filters, GAPS, Has(), HasIcon, hourFa(), ING (+37 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.08
Nodes (38): ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay() (+30 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.16
Nodes (10): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+2 more)

### Community 49 - "counter/actions.ts"
Cohesion: 0.17
Nodes (25): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+17 more)

### Community 50 - "requireStaff"
Cohesion: 0.07
Nodes (43): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+35 more)

### Community 51 - "persian.ts"
Cohesion: 0.21
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), toLatinDigits(), weekday (+2 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Posts.ts"
Cohesion: 0.16
Nodes (11): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit, Posts (+3 more)

### Community 55 - "security.ts"
Cohesion: 0.08
Nodes (56): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+48 more)

### Community 56 - "src/constants.ts"
Cohesion: 0.14
Nodes (21): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSource(), FirstAsk(), Answers, Final() (+13 more)

### Community 57 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.17
Nodes (19): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+11 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "counter/layout.tsx"
Cohesion: 0.19
Nodes (14): CounterLayout(), metadata, viewport, swUrl(), badgesAction(), BadgeContext, Badges, FrameGate() (+6 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "[locale]/layout.tsx"
Cohesion: 0.17
Nodes (13): generateMetadata(), SiteLayout(), viewport, isLocale(), websiteJsonLd(), OG_IMAGE, getPriceRange, getSiteSettings (+5 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.12
Nodes (25): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+17 more)

### Community 64 - "session.ts"
Cohesion: 0.11
Nodes (35): dynamic, KeysPage(), metadata, Face(), KeyBoard(), label(), NewPersonSheet(), ordered() (+27 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.16
Nodes (10): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, i18n / RTL (Persian default locale, clean URLs, logical properties), S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants) (+2 more)

### Community 67 - "reports/page.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 68 - "Surveys.ts"
Cohesion: 0.18
Nodes (10): formatSlug(), slugField(), MenuCategories, HOUR_RE, INKS, common, options, questionBlocks (+2 more)

### Community 69 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.11
Nodes (20): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+12 more)

### Community 71 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (12): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod) (+4 more)

### Community 72 - "toFaDigits"
Cohesion: 0.17
Nodes (14): Card(), SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two(), useDepth() (+6 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "faNum"
Cohesion: 0.12
Nodes (31): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+23 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "EngineRoom.tsx"
Cohesion: 0.19
Nodes (15): setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf(), Lever() (+7 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "Notebook.tsx"
Cohesion: 0.21
Nodes (13): saveSurveyAction(), setSurveyStatusAction(), SurveyWords, toBlocks(), TYPES, blankQ(), Builder(), dayOf() (+5 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "jalali.ts"
Cohesion: 0.29
Nodes (16): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+8 more)

### Community 83 - "route.tsx"
Cohesion: 0.26
Nodes (8): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord()

### Community 84 - "home/data.ts"
Cohesion: 0.16
Nodes (17): saveWindowAction(), Pick, Shelf, Window, glide(), HOLDS, label(), SectionOrder() (+9 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (24): token(), until(), wait(), ANALYTICS_EVENTS, sign(), signGuestToken(), verifyGuestToken(), analyticsBatchSchema (+16 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "instagram.ts"
Cohesion: 0.29
Nodes (10): GET(), revalidate, cleanHandle(), count(), counts(), decode(), getInstagramAvatar(), getInstagramProfile() (+2 more)

### Community 91 - "Hall"
Cohesion: 0.23
Nodes (4): clear(), Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 97 - "notes.ts"
Cohesion: 0.13
Nodes (22): dynamic, metadata, TasksPage(), tehranDate(), Kind, NoteIcon(), TaskIcon(), TasksRoom() (+14 more)

### Community 98 - "ref_vitest"
Cohesion: 0.24
Nodes (12): sectionOfPath(), guestModeNow(), snapshot, config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders() (+4 more)

### Community 99 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 100 - "llms.ts"
Cohesion: 0.24
Nodes (9): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+1 more)

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 103 - "engine/page.tsx"
Cohesion: 0.11
Nodes (24): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+16 more)

### Community 104 - "menu/queries.ts"
Cohesion: 0.14
Nodes (17): ChoiceGroupVM, Menu, useFreshMenu(), DIET_TAGS, DietTag, Emblem, EMBLEM_ART, EMBLEMS (+9 more)

### Community 105 - "qr.ts"
Cohesion: 0.18
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 107 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 110 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 113 - "InstagramShelf.tsx"
Cohesion: 0.24
Nodes (10): Album(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post(), InstagramProfile (+2 more)

### Community 114 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 116 - "ForYou.tsx"
Cohesion: 0.27
Nodes (8): Body(), ForYou(), mark(), markNoteAction(), clock, date, dayKey, whenFa()

### Community 117 - "@playwright/test"
Cohesion: 0.14
Nodes (8): pages, adminApi(), isOn(), KEEPER, settled(), ROOMS, @axe-core/playwright, @playwright/test

### Community 119 - "engine.spec.ts"
Cohesion: 0.15
Nodes (8): base32(), totpAt(), RFC-6238, OWNED, BASE, qrcode, bytes, require

### Community 120 - "Shelves.tsx"
Cohesion: 0.24
Nodes (8): DeskItem, DeskShelf, fresh(), newOption(), ShelvesView(), pick(), remove(), save()

### Community 123 - "footerPages.ts"
Cohesion: 0.53
Nodes (4): FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized()

### Community 124 - "route.tsx"
Cohesion: 0.15
Nodes (20): asset(), Card, cardFor(), drawable(), GET(), Words(), manifest(), MEAL_LABEL (+12 more)

### Community 125 - "engine/actions.ts"
Cohesion: 0.24
Nodes (9): lockAction(), SwitchResult, COUNTER_MODES, ENGINE_PATH, loadEngine(), lockEngine(), readStoredModes(), Unlock (+1 more)

### Community 126 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 127 - "views.tsx"
Cohesion: 0.20
Nodes (16): JALALI_MONTHS, Desk, DeskCategory, BadgesView(), clamp(), FlavorView(), at(), Hours() (+8 more)

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "Hall.ts"
Cohesion: 0.29
Nodes (6): Guest, GuestT, HALL_CHANNEL, HallState, Invite, @colyseus/schema

### Community 130 - "payload.config.ts"
Cohesion: 0.10
Nodes (21): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+13 more)

### Community 133 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 137 - "site.ts"
Cohesion: 0.18
Nodes (18): robots(), AboutPage(), revalidate, JournalPage(), metadata, revalidate, MenuPage(), metadata (+10 more)

### Community 138 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 139 - "engine/sections.ts"
Cohesion: 0.19
Nodes (19): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), CounterMode, DEFAULT_MODES, GUEST_MODES (+11 more)

### Community 144 - "members/collections.ts"
Cohesion: 0.17
Nodes (10): GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions (+2 more)

### Community 145 - "FlavorMap.tsx"
Cohesion: 0.38
Nodes (5): clamp(), Filter, FlavorMap(), toPos(), FlavorMap

### Community 146 - "ErrorWatch.tsx"
Cohesion: 0.47
Nodes (4): metadata, NotFound(), ErrorWatch(), TrackNotFound()

### Community 147 - "games.spec.ts"
Cohesion: 0.33
Nodes (3): codes, phone(), tag

### Community 148 - "outbound.ts"
Cohesion: 0.40
Nodes (4): Init, kept, proxyAgent(), undici

### Community 152 - "Three-stamp login sheet (phone, code, name/face)"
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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 932 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **31 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `requireStaff` to `passes.ts`, `Gramophone.tsx`, `PhoneCorner.tsx`, `WaysTable.tsx`, `VoiceRecorder.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `site.ts`, `fonts.ts`, `serverErrors.ts`, `toFaDigits`, `Crate.tsx`, `ErrorWatch.tsx`, `WritingDesk.tsx`, `menu/queries.ts`, `[locale]/page.tsx`, `MyCard.tsx`, `ItemCard.tsx`, `counter/page.tsx`, `useToast`, `ItemSheet.tsx`, `MenuExperience.tsx`, `Tapes.tsx`, `SailNav.tsx`, `trayStore.ts`, `react`, `MenuDesk.tsx`, `counter/actions.ts`, `security.ts`, `src/constants.ts`, `counter/layout.tsx`, `web/package.json`, `[locale]/layout.tsx`, `menu/route.ts`, `session.ts`, `reports/page.tsx`, `RecordFlow.tsx`, `toFaDigits`, `SignboardRoom.tsx`, `faNum`, `EngineRoom.tsx`, `Notebook.tsx`, `next.config.ts`, `home/data.ts`, `(payload)/layout.tsx`, `SectionGate.tsx`, `notes.ts`, `ref_vitest`, `engine/page.tsx`, `menu/queries.ts`, `InstagramShelf.tsx`, `footerPages.ts`, `route.tsx`, `engine/actions.ts`, `views.tsx`?**
  _High betweenness centrality (0.244) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `passes.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.1103448275862069 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Gramophone.tsx`, `PhoneCorner.tsx`, `WaysTable.tsx`, `VoiceRecorder.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `games.ts`, `Crate.tsx`, `FlavorMap.tsx`, `ErrorWatch.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `counter/page.tsx`, `useToast`, `ItemSheet.tsx`, `faNum`, `MenuExperience.tsx`, `Tapes.tsx`, `react`, `SailNav.tsx`, `surveys-and-seo.test.ts`, `trayStore.ts`, `MenuDesk.tsx`, `Booth.tsx`, `counter/actions.ts`, `src/constants.ts`, `counter/layout.tsx`, `web/package.json`, `[locale]/layout.tsx`, `session.ts`, `RecordFlow.tsx`, `toFaDigits`, `SignboardRoom.tsx`, `faNum`, `EngineRoom.tsx`, `Insights.tsx`, `Notebook.tsx`, `home/data.ts`, `(payload)/layout.tsx`, `notes.ts`, `engine/page.tsx`, `menu/queries.ts`, `ForYou.tsx`, `Shelves.tsx`, `views.tsx`?**
  _High betweenness centrality (0.141) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08771929824561403 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `passes.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `Crate.tsx`, `toFaDigits`, `src/constants.ts`, `WritingDesk.tsx`, `menu/queries.ts`, `[locale]/page.tsx`, `counter/page.tsx`, `useToast`, `Tapes.tsx`, `home/data.ts`, `counter/actions.ts`, `requireStaff`, `security.ts`, `src/constants.ts`, `counter/layout.tsx`, `[locale]/layout.tsx`, `session.ts`, `SignboardRoom.tsx`, `faNum`, `Notebook.tsx`, `home/data.ts`, `notes.ts`, `llms.ts`, `engine/page.tsx`, `menu/queries.ts`, `route.tsx`, `engine/actions.ts`?**
  _High betweenness centrality (0.088) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._