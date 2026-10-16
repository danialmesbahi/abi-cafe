# Graph Report - Abi Cafe  (2026-10-16)

## Corpus Check
- 462 files · ~245,636 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 77 file(s) not represented in the graph (top: .css 65, (none) 7, .example 2)

## Summary
- 2791 nodes · 7823 edges · 143 communities (115 shown, 28 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `65e22a2c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- notes.ts
- Gramophone.tsx
- engine/sections.ts
- security.ts
- payload.config.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SiteFooter.tsx
- apps_web_src_payload_types
- dependencies
- passes.ts
- TicketBooth.tsx
- keys.ts
- PhoneCorner.tsx
- access.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- persian.ts
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- faNum
- menu/queries.ts
- ItemRow.tsx
- track
- MenuDesk.tsx
- PasswordForm.tsx
- counter/actions.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Voices.ts
- useToast
- Crate.tsx
- VoiceRecorder.tsx
- Posts.ts
- seed.ts
- seo-round2.test.ts
- trayStore.ts
- route.tsx
- toFaDigits
- members/me/route.ts
- Users.ts
- Booth.tsx
- demo-voices.ts
- SurveyRunner.tsx
- next
- Browse.tsx
- contracts/package.json
- compilerOptions
- EngineRoom.tsx
- devDependencies
- passes.ts
- engine/server.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- members/collections.ts
- web/package.json
- Hall.ts
- StaffNotes.ts
- src/constants.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- reports/page.tsx
- player.ts
- [locale]/menu/page.tsx
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- import-music.ts
- update.sh
- ref_vitest
- 20261007_004153_v14_menu_choices.ts
- Insights.tsx
- matchScore
- next.config.ts
- qr.ts
- PricesRoom
- طرح پروفایل مهمان‌ها («کارت آبی»)
- contracts/src/index.ts
- [...slug]/route.ts
- setup-password.sh
- tokens/package.json
- اتاق‌ها (staff rooms, one per door)
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- gameToken.ts
- site.ts
- Dooz
- surveys/queries.ts
- globals.ts
- counter/page.tsx
- shot.mjs
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- cleanFa
- PricesRoom.tsx
- CardStamp.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- proxy.ts
- @payloadcms/db-postgres
- migrations/index.ts
- SurveyResults.tsx
- Shell.tsx
- install.sh
- @playwright/test
- ref_vitest
- dependencies
- devDependencies
- scripts
- serverErrors.ts
- [locale]/layout.tsx
- demo-meals.ts
- logout/route.ts
- install-git-hooks.sh
- AGENTS.md
- cdn-mode.sh
- engine-setup.sh
- off-menu-to-menu.ts
- Never invent café facts (prices, address, hours)
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 155 edges
2. `next` - 125 edges
3. `react` - 93 edges
4. `toFaDigits()` - 89 edges
5. `actor()` - 57 edges
6. `say()` - 52 edges
7. `payload` - 44 edges
8. `faNum()` - 43 edges
9. `holds()` - 38 edges
10. `logRoom()` - 36 edges

## Surprising Connections (you probably didn't know these)
- `پل آلمان: یک آدرس برای همه` --references--> `at()`  [INFERRED]
  docs/demo-server-fa.md → apps/web/src/modules/counter/rooms/games/TicketBooth.tsx
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `Never invent café facts (prices, address, hours)` --semantically_similar_to--> `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)`  [INFERRED] [semantically similar]
  CLAUDE.md → docs/team-workflow-fa.md

## Import Cycles
- None detected.

## Communities (143 total, 28 thin omitted)

### Community 0 - "notes.ts"
Cohesion: 0.16
Nodes (17): Kind, NoteIcon(), TaskIcon(), TasksRoom(), remove(), send(), ForMeItem, getTasksBoard() (+9 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.12
Nodes (31): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+23 more)

### Community 2 - "engine/sections.ts"
Cohesion: 0.19
Nodes (19): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), CounterMode, DEFAULT_MODES, GUEST_MODES (+11 more)

### Community 3 - "security.ts"
Cohesion: 0.10
Nodes (33): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+25 more)

### Community 4 - "payload.config.ts"
Cohesion: 0.11
Nodes (19): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+11 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (37): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+29 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.12
Nodes (49): getPayloadClient, saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, getStoryBody() (+41 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.08
Nodes (40): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+32 more)

### Community 8 - "SiteFooter.tsx"
Cohesion: 0.10
Nodes (25): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+17 more)

### Community 9 - "apps_web_src_payload_types"
Cohesion: 0.19
Nodes (20): AboutPage(), CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+12 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "passes.ts"
Cohesion: 0.10
Nodes (29): Invite, centre(), DoozState, DoozTable(), Player, Tag(), GuestPass, GameGlyph() (+21 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.12
Nodes (31): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+23 more)

### Community 13 - "keys.ts"
Cohesion: 0.11
Nodes (28): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, PersonVM, Door (+20 more)

### Community 14 - "PhoneCorner.tsx"
Cohesion: 0.10
Nodes (31): formatDayMonth(), Cassette(), CORD_DOWN, CORD_FROM, CORD_TO, CORD_UP, HANDSET, HANDSET_MID (+23 more)

### Community 15 - "access.ts"
Cohesion: 0.15
Nodes (16): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField() (+8 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (33): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+25 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.09
Nodes (27): dynamic, MISSES, announceCard(), CardFace(), ERRORS, MyCard(), Profile(), pick() (+19 more)

### Community 20 - "persian.ts"
Cohesion: 0.12
Nodes (15): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, weekday, Bean(), Cube(), ING (+7 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.16
Nodes (15): generateMetadata(), HomePage(), revalidate, HarborHero(), HERO_ART, SpotlightWall(), Daypart, daypartNow() (+7 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.19
Nodes (20): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+12 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.09
Nodes (36): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+28 more)

### Community 24 - "games/package.json"
Cohesion: 0.13
Nodes (16): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+8 more)

### Community 25 - "faNum"
Cohesion: 0.13
Nodes (26): tehranDate(), faNum(), Sheet(), CategoriesSheet(), setAnnouncementAction(), setOptionOutAction(), setOutAction(), setSpecialAction() (+18 more)

### Community 26 - "menu/queries.ts"
Cohesion: 0.12
Nodes (22): ChoiceGroupVM, MenuCategories, SeasonPick, Menu, useFreshMenu(), DIET_TAGS, DietTag, Emblem (+14 more)

### Community 27 - "ItemRow.tsx"
Cohesion: 0.15
Nodes (22): needsChoice(), beans(), ItemRow(), Card(), houseCardClass, seasonCardClass, SeasonDress(), SeasonFeature() (+14 more)

### Community 28 - "track"
Cohesion: 0.17
Nodes (15): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), optedOut(), queue, sessionId() (+7 more)

### Community 29 - "MenuDesk.tsx"
Cohesion: 0.08
Nodes (40): faMoney(), deleteItemAction(), deleteShelfAction(), reorderCategoriesAction(), reorderItemsAction(), Desk, DeskCategory, DeskItem (+32 more)

### Community 30 - "PasswordForm.tsx"
Cohesion: 0.10
Nodes (25): dynamic, MePage(), metadata, LoginResult, PasswordResult, Eye(), JsFlag(), ExitIcon() (+17 more)

### Community 31 - "counter/actions.ts"
Cohesion: 0.12
Nodes (39): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+31 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.11
Nodes (28): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+20 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.16
Nodes (13): CLAUDE.md (project instructions for Claude), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), packages/contracts (zod schemas + zod-free constants), packages/tokens (colour/type/space/motion tokens), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+5 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "Voices.ts"
Cohesion: 0.20
Nodes (10): audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices, PUBLIC_STATUSES, VOICE_STATUS (+2 more)

### Community 36 - "useToast"
Cohesion: 0.10
Nodes (24): Body(), ForYou(), mark(), Toast, useToast(), saveSurveyAction(), setSurveyStatusAction(), SurveyWords (+16 more)

### Community 37 - "Crate.tsx"
Cohesion: 0.32
Nodes (10): reorderRecordsAction(), AddSheet(), Crate(), move(), RecordSheet(), toneOf(), TONES, Turntable() (+2 more)

### Community 38 - "VoiceRecorder.tsx"
Cohesion: 0.21
Nodes (16): analyse(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial(), Take (+8 more)

### Community 39 - "Posts.ts"
Cohesion: 0.10
Nodes (21): formatSlug(), slugField(), normalizeFa(), readingMinutes(), slugify(), articleBlocks, EmbedBlock, FigureBlock (+13 more)

### Community 40 - "seed.ts"
Cohesion: 0.17
Nodes (17): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+9 more)

### Community 41 - "seo-round2.test.ts"
Cohesion: 0.11
Nodes (15): MenuPage(), cafeJsonLd(), DAY_MAP, SITE_ID, LexNode, mentions(), Named, storiesForItems() (+7 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.18
Nodes (19): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+11 more)

### Community 43 - "route.tsx"
Cohesion: 0.18
Nodes (16): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+8 more)

### Community 44 - "toFaDigits"
Cohesion: 0.07
Nodes (61): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+53 more)

### Community 45 - "members/me/route.ts"
Cohesion: 0.16
Nodes (24): dynamic, POST(), dynamic, GET(), DELETE(), dynamic, GET(), POST() (+16 more)

### Community 46 - "Users.ts"
Cohesion: 0.22
Nodes (10): SECURE_COOKIES, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL (+2 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.11
Nodes (29): Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), day, Detail(), EraseButton() (+21 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.16
Nodes (10): Demo, DEMOS, dirname, hum(), ref(), run(), call(), created (+2 more)

### Community 49 - "SurveyRunner.tsx"
Cohesion: 0.13
Nodes (23): metadata, revalidate, SurveysPage(), formatDuration(), toFaDigits(), getSource(), FirstAsk(), HomeAsk() (+15 more)

### Community 50 - "next"
Cohesion: 0.07
Nodes (58): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+50 more)

### Community 51 - "Browse.tsx"
Cohesion: 0.16
Nodes (19): Browse(), Finding, RowFace(), START, anyHeard(), CALM, inSection(), matches() (+11 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

### Community 55 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 56 - "passes.ts"
Cohesion: 0.08
Nodes (32): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+24 more)

### Community 57 - "engine/server.ts"
Cohesion: 0.20
Nodes (19): device(), engineConfigured(), engineOwner(), engineSession(), loadEngine(), lockEngine(), log(), OWNER() (+11 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.17
Nodes (19): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+11 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "members/collections.ts"
Cohesion: 0.20
Nodes (9): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions, PHOTO_MIME_TYPES (+1 more)

### Community 61 - "web/package.json"
Cohesion: 0.06
Nodes (27): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+19 more)

### Community 62 - "Hall.ts"
Cohesion: 0.15
Nodes (15): DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark, Guest (+7 more)

### Community 63 - "StaffNotes.ts"
Cohesion: 0.19
Nodes (10): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes (+2 more)

### Community 64 - "src/constants.ts"
Cohesion: 0.13
Nodes (23): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+15 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "کار تیمی (Team workflow guide)"
Cohesion: 0.22
Nodes (8): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), کار تیمی (Team workflow guide), graphify setup (uv tool install graphifyy, graphify hook install merge driver), Shared hot-spot files (coordinate before editing), allowedDevOrigins for phone testing on LAN

### Community 67 - "reports/page.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 68 - "player.ts"
Cohesion: 0.17
Nodes (19): AudioKind, el(), idle(), initial, listeners, nextTrack(), Playable, prevTrack() (+11 more)

### Community 69 - "[locale]/menu/page.tsx"
Cohesion: 0.20
Nodes (13): generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL, revalidate, metadata (+5 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (27): metadata, RecordPage(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+19 more)

### Community 71 - "Architecture doc"
Cohesion: 0.16
Nodes (10): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks) (+2 more)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.34
Nodes (9): Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA, Shift (+1 more)

### Community 74 - "import-music.ts"
Cohesion: 0.48
Nodes (5): ctx(), dirname, run(), sleeveImage(), MUSIC

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "ref_vitest"
Cohesion: 0.12
Nodes (24): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+16 more)

### Community 77 - "20261007_004153_v14_menu_choices.ts"
Cohesion: 0.15
Nodes (8): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 83 - "PricesRoom"
Cohesion: 0.25
Nodes (13): toLatinDigits(), isMissing(), parseThousands(), Prices, roundTo(), showThousands(), Field(), Preview() (+5 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.13
Nodes (14): analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, memberCodeSchema, MemberProfileInput, memberProfileSchema, spamGuard (+6 more)

### Community 86 - "[...slug]/route.ts"
Cohesion: 0.29
Nodes (6): DELETE, GET, OPTIONS, PATCH, POST, PUT

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.14
Nodes (14): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), DailyStats (nightly rollup of raw events), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), منوی چاپی (prices room: brass keypad, bulk change, price ledger) (+6 more)

### Community 91 - "Hall"
Cohesion: 0.25
Nodes (3): clear(), Hall, GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.18
Nodes (11): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+3 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "gameToken.ts"
Cohesion: 0.22
Nodes (9): token(), until(), wait(), gamesSecret(), sign(), signGuestToken(), verifyGuestToken(), guestNameSchema (+1 more)

### Community 96 - "site.ts"
Cohesion: 0.12
Nodes (18): GET(), revalidate, GET(), revalidate, robots(), metadata, revalidate, VoicesPage() (+10 more)

### Community 97 - "Dooz"
Cohesion: 0.29
Nodes (3): Dooz, DoozPlayer, winningLine()

### Community 98 - "surveys/queries.ts"
Cohesion: 0.27
Nodes (9): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys(), getSurveyBySlug(), isSurveyOpen(), PublicQuestion (+1 more)

### Community 99 - "globals.ts"
Cohesion: 0.33
Nodes (6): group, HomePage, SiteSettings, HOME_SECTION_LABELS, HOME_SECTIONS, homeOrder()

### Community 100 - "counter/page.tsx"
Cohesion: 0.10
Nodes (33): dynamic, LoginPage(), metadata, safeNext(), art(), dayLine(), dynamic, HELLO (+25 more)

### Community 102 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 104 - "cleanFa"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 107 - "PricesRoom.tsx"
Cohesion: 0.12
Nodes (20): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, Bulk, dayOf() (+12 more)

### Community 108 - "CardStamp.tsx"
Cohesion: 0.39
Nodes (5): CARD_EVENT, CardHint, readCardHint(), CardStamp(), MEMBER_HINT_COOKIE

### Community 109 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 110 - "proxy.ts"
Cohesion: 0.13
Nodes (22): manifest(), everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap() (+14 more)

### Community 113 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 114 - "Shell.tsx"
Cohesion: 0.10
Nodes (25): CounterLayout(), metadata, viewport, dynamic, displayFa, displayLatin, fontVariables, serifFa (+17 more)

### Community 117 - "@playwright/test"
Cohesion: 0.09
Nodes (11): pages, OWNED, codes, tag, adminApi(), BASE, isOn(), KEEPER (+3 more)

### Community 119 - "ref_vitest"
Cohesion: 0.33
Nodes (4): fakeReq(), revalidateSite, runAfterChange(), vite-tsconfig-paths

### Community 122 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 123 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 124 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 126 - "[locale]/layout.tsx"
Cohesion: 0.09
Nodes (27): generateMetadata(), SiteLayout(), viewport, defaultLocale, isLocale(), Locale, localeMeta, locales (+19 more)

### Community 128 - "logout/route.ts"
Cohesion: 0.67
Nodes (3): dynamic, POST(), signOut()

### Community 159 - "off-menu-to-menu.ts"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 885 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **28 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Gramophone.tsx`, `security.ts`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `apps_web_src_payload_types`, `TicketBooth.tsx`, `keys.ts`, `PhoneCorner.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `faNum`, `ItemRow.tsx`, `track`, `MenuDesk.tsx`, `PasswordForm.tsx`, `counter/actions.ts`, `MenuExperience.tsx`, `useToast`, `Crate.tsx`, `VoiceRecorder.tsx`, `trayStore.ts`, `route.tsx`, `toFaDigits`, `members/me/route.ts`, `SurveyRunner.tsx`, `EngineRoom.tsx`, `passes.ts`, `engine/server.ts`, `web/package.json`, `reports/page.tsx`, `[locale]/menu/page.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `ref_vitest`, `next.config.ts`, `SectionGate.tsx`, `site.ts`, `surveys/queries.ts`, `counter/page.tsx`, `engine/page.tsx`, `CardStamp.tsx`, `proxy.ts`, `Shell.tsx`, `serverErrors.ts`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.267) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12222222222222222 - nodes in this community are weakly interconnected._
- **Why does `react` connect `PasswordForm.tsx` to `notes.ts`, `Gramophone.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SiteFooter.tsx`, `passes.ts`, `TicketBooth.tsx`, `PhoneCorner.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `persian.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `faNum`, `menu/queries.ts`, `ItemRow.tsx`, `track`, `MenuDesk.tsx`, `counter/actions.ts`, `MenuExperience.tsx`, `useToast`, `Crate.tsx`, `VoiceRecorder.tsx`, `seo-round2.test.ts`, `trayStore.ts`, `toFaDigits`, `Booth.tsx`, `SurveyRunner.tsx`, `next`, `Browse.tsx`, `EngineRoom.tsx`, `passes.ts`, `web/package.json`, `player.ts`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `Insights.tsx`, `counter/page.tsx`, `engine/page.tsx`, `PricesRoom.tsx`, `CardStamp.tsx`, `SurveyResults.tsx`, `Shell.tsx`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.155) - this node is a cross-community bridge._
- **Should `security.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10434782608695652 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `logout/route.ts`, `notes.ts`, `security.ts`, `members/server.ts`, `journal/[slug]/page.tsx`, `apps_web_src_payload_types`, `TicketBooth.tsx`, `keys.ts`, `WritingDesk.tsx`, `[locale]/page.tsx`, `faNum`, `menu/queries.ts`, `MenuDesk.tsx`, `counter/actions.ts`, `useToast`, `Crate.tsx`, `seo-round2.test.ts`, `route.tsx`, `toFaDigits`, `members/me/route.ts`, `next`, `passes.ts`, `engine/server.ts`, `src/constants.ts`, `SignboardRoom.tsx`, `site.ts`, `surveys/queries.ts`, `engine/page.tsx`, `PricesRoom.tsx`, `proxy.ts`, `Shell.tsx`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._