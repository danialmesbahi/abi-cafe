# Graph Report - abi-cafe  (2026-10-13)

## Corpus Check
- 431 files · ~224,597 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 68 file(s) not represented in the graph (top: .css 60, (none) 6, .example 2)

## Summary
- 2625 nodes · 7347 edges · 139 communities (115 shown, 24 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 103 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c2c9e7cf`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- keys.ts
- Gramophone.tsx
- EngineRoom.tsx
- src/constants.ts
- security.ts
- members/server.ts
- getPayloadClient
- MenuDesk.tsx
- requireStaff
- seo.ts
- session.ts
- HallView.tsx
- TicketBooth.tsx
- games.ts
- track
- counter/actions.ts
- compilerOptions
- PageLoading
- WritingDesk.tsx
- journal/[slug]/page.tsx
- SeasonFeature.tsx
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- [locale]/menu/page.tsx
- qr.ts
- react
- PricesRoom.tsx
- SurveyRunner.tsx
- passes.ts
- llms.ts
- games/actions.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- contracts/src/index.ts
- payload.ts
- menu/actions.ts
- toFaDigits
- engine.spec.ts
- engine/server.ts
- [locale]/layout.tsx
- trayStore.ts
- Tapes.tsx
- season.ts
- Posts.ts
- payload.config.ts
- menu/queries.ts
- seed.ts
- Surveys.ts
- Booth.tsx
- games/package.json
- contracts/package.json
- compilerOptions
- next
- devDependencies
- Crate.tsx
- persian.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- dependencies
- Hall.ts
- (payload)/layout.tsx
- next.config.ts
- TasksRoom.tsx
- Voices.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- کار تیمی (Team workflow guide)
- gameToken.ts
- sitemap.ts
- state.ts
- RecordFlow.tsx
- Architecture doc
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- reports/page.tsx
- main
- useHall.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- notes.ts
- route.tsx
- MyCard.tsx
- SailNav.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- اتاق‌ها (staff rooms, one per door)
- Dooz.ts
- setup-password.sh
- tokens/package.json
- Notebook.tsx
- demo-voices.ts
- backup.sh
- SectionGate
- soundsLike.ts
- games.spec.ts
- TasksRoom
- web/package.json
- sfx.ts
- payload
- faNum
- Morning daily job (archive board, expire sold-out, roll up stats)
- Three-stamp login sheet (phone, code, name/face)
- engine/page.tsx
- persianText.ts
- tokens/src/index.ts
- dependencies
- devDependencies
- token/route.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- migrations/index.ts
- MenuHero.tsx
- ShopWindow.tsx
- shot.mjs
- manifest.webmanifest/route.ts
- voices/constants.ts
- qrcode
- voice.spec.ts
- serverErrors.ts
- kit.tsx
- ForYou.tsx
- install-git-hooks.sh
- @payloadcms/db-postgres
- موتورخانه: پنل خصوصی توسعه‌دهنده
- SurveyResults.tsx
- @playwright/test

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 155 edges
2. `next` - 118 edges
3. `react` - 88 edges
4. `toFaDigits()` - 83 edges
5. `actor()` - 57 edges
6. `say()` - 52 edges
7. `payload` - 44 edges
8. `faNum()` - 40 edges
9. `holds()` - 39 edges
10. `logRoom()` - 36 edges

## Surprising Connections (you probably didn't know these)
- `Privacy and consent (masked phone, audit-log, account delete)` --conceptually_related_to--> `maskMobile()`  [INFERRED]
  docs/profiles-plan-fa.md → packages/contracts/src/members.ts
- `Access always checked on the server, not by hiding buttons` --references--> `actor()`  [INFERRED]
  docs/phase2-design-fa.md → apps/web/src/modules/counter/rooms/server.ts
- `Three-stamp login sheet (phone, code, name/face)` --conceptually_related_to--> `normalizeMobile()`  [INFERRED]
  docs/profiles-plan-fa.md → packages/contracts/src/members.ts
- `CLAUDE.md (project instructions for Claude)` --references--> `actor()`  [EXTRACTED]
  CLAUDE.md → apps/web/src/modules/counter/rooms/server.ts
- `Room actions re-check keys server-side and write via Local API with overrideAccess:false` --references--> `actor()`  [EXTRACTED]
  docs/architecture.md → apps/web/src/modules/counter/rooms/server.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Shared hot-spot files requiring coordination** — apps_web_src_payload_config, apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_proxy, apps_web_next_config, docs_architecture_packages_tokens [EXTRACTED 1.00]
- **Blue Card login flow** — docs_profiles_plan_fa_three_stamp_login, docs_profiles_plan_fa_public_member_routes, docs_profiles_plan_fa_otp_requests, docs_profiles_plan_fa_member_sessions, docs_profiles_plan_fa_sms_otp_service [EXTRACTED 1.00]
- **Adding a staff area: key, door, room, actor guard** — apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_modules_counter_rooms_server_actor, claude_adding_area_procedure, docs_architecture_adding_future_modules, docs_phase2_design_fa_access_keys [INFERRED 0.85]
- **Today-only state that expires by Tehran date** — docs_phase2_design_fa_today_expiry_principle, docs_phase2_design_fa_menuitems_soldout, docs_phase2_design_fa_todayboard, docs_staff_guide_fa_chalkboard_room, apps_web_src_lib_tehran [INFERRED 0.85]

## Communities (139 total, 24 thin omitted)

### Community 0 - "keys.ts"
Cohesion: 0.11
Nodes (24): dynamic, MePage(), metadata, GLYPH, INK_HEX, INK_LIGHT, Door, doorsFor() (+16 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.08
Nodes (50): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+42 more)

### Community 2 - "EngineRoom.tsx"
Cohesion: 0.13
Nodes (24): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+16 more)

### Community 3 - "src/constants.ts"
Cohesion: 0.15
Nodes (21): getNotebook(), NoteSurvey, toDraft(), aggregateSurvey(), answersOf(), csvCell(), QuestionResult, ResponseRow (+13 more)

### Community 4 - "security.ts"
Cohesion: 0.12
Nodes (38): dynamic, MISSES, POST(), dynamic, POST(), DELETE(), dynamic, GET() (+30 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (40): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac() (+32 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.19
Nodes (33): getPayloadClient, revokePassAction(), saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story (+25 more)

### Community 7 - "MenuDesk.tsx"
Cohesion: 0.09
Nodes (35): Desk, DeskCategory, DeskItem, ING, INK_HEX, ItemEditor(), remove(), save() (+27 more)

### Community 8 - "requireStaff"
Cohesion: 0.08
Nodes (40): ClosedRoom(), dynamic, metadata, dynamic, GamesRoom(), metadata, dynamic, HomeRoom() (+32 more)

### Community 9 - "seo.ts"
Cohesion: 0.14
Nodes (22): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+14 more)

### Community 10 - "session.ts"
Cohesion: 0.12
Nodes (29): dynamic, metadata, MusicRoom(), dynamic, metadata, PricesPage(), asMedia(), ORIGIN (+21 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.17
Nodes (19): centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO(), MarkX() (+11 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.16
Nodes (18): Ticket, at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip(), QrGlyph() (+10 more)

### Community 13 - "games.ts"
Cohesion: 0.11
Nodes (20): JoinPage(), metadata, dynamic, GamesPage(), metadata, claim(), Door(), go() (+12 more)

### Community 14 - "track"
Cohesion: 0.24
Nodes (10): metadata, NotFound(), flush(), optedOut(), queue, sessionId(), track(), TrackNotFound() (+2 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.10
Nodes (48): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction() (+40 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (29): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+21 more)

### Community 19 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (28): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), MediaLike, formatDate() (+20 more)

### Community 20 - "SeasonFeature.tsx"
Cohesion: 0.23
Nodes (14): Card(), houseCardClass, seasonCardClass, SeasonDress(), SeasonFeature(), SeasonLeft(), SeasonPick, SeasonTile() (+6 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.10
Nodes (23): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, Daypart, daypartNow(), GREETING, HarborHero() (+15 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.20
Nodes (20): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+12 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.09
Nodes (35): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+27 more)

### Community 24 - "[locale]/menu/page.tsx"
Cohesion: 0.14
Nodes (22): robots(), AboutPage(), revalidate, JournalPage(), metadata, revalidate, MEAL_LABEL, MenuPage() (+14 more)

### Community 25 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 26 - "react"
Cohesion: 0.13
Nodes (17): LoginResult, Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon(), NewLockIcon(), NightField() (+9 more)

### Community 27 - "PricesRoom.tsx"
Cohesion: 0.13
Nodes (26): normalizeFa(), toLatinDigits(), slugify(), faMoney(), PriceBook, PriceLine, PriceLog, PriceShelf (+18 more)

### Community 28 - "SurveyRunner.tsx"
Cohesion: 0.13
Nodes (20): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSource() (+12 more)

### Community 29 - "passes.ts"
Cohesion: 0.16
Nodes (19): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+11 more)

### Community 30 - "llms.ts"
Cohesion: 0.13
Nodes (18): GET(), revalidate, GET(), revalidate, lexicalToPlainText(), LexNode, itemsInText(), mentions() (+10 more)

### Community 31 - "games/actions.ts"
Cohesion: 0.29
Nodes (12): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, ticketOf(), TicketState, joinBase(), joinUrl() (+4 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.16
Nodes (25): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+17 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (10): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+2 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (18): deviceOf(), dynamic, POST(), ANALYTICS_EVENTS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput (+10 more)

### Community 36 - "payload.ts"
Cohesion: 0.25
Nodes (8): Done, SurveyWords, toBlocks(), TYPES, mark(), NoteInput, seenNotesAction(), dayFor()

### Community 37 - "menu/actions.ts"
Cohesion: 0.18
Nodes (13): CategoryDraft, CategoryDraftInput, ItemDraft, ItemDraftInput, money, reorderCategoriesAction(), reorderItemsAction(), ShelfDraft (+5 more)

### Community 38 - "toFaDigits"
Cohesion: 0.16
Nodes (22): metadata, RecordPage(), formatDuration(), toFaDigits(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType() (+14 more)

### Community 39 - "engine.spec.ts"
Cohesion: 0.20
Nodes (4): OWNED, BASE, KEEPER, ROOMS

### Community 40 - "engine/server.ts"
Cohesion: 0.19
Nodes (19): currentSessionId(), DEFAULT_MODES, device(), engineConfigured(), engineOwner(), engineSession(), lockEngine(), log() (+11 more)

### Community 41 - "[locale]/layout.tsx"
Cohesion: 0.13
Nodes (17): generateMetadata(), SiteLayout(), viewport, isLocale(), Locale, localeMeta, locales, websiteJsonLd() (+9 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.19
Nodes (16): DieCard(), closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines (+8 more)

### Community 43 - "Tapes.tsx"
Cohesion: 0.10
Nodes (38): Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps(), Stage() (+30 more)

### Community 44 - "season.ts"
Cohesion: 0.10
Nodes (44): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+36 more)

### Community 45 - "Posts.ts"
Cohesion: 0.20
Nodes (10): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+2 more)

### Community 46 - "payload.config.ts"
Cohesion: 0.11
Nodes (17): Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom, MEDIA_KEYS (+9 more)

### Community 47 - "menu/queries.ts"
Cohesion: 0.17
Nodes (11): ChoiceGroupVM, clamp(), Filter, FlavorMap(), toPos(), FlavorMap, DietTag, Ingredient (+3 more)

### Community 48 - "seed.ts"
Cohesion: 0.13
Nodes (21): OFF_MENU, ctx(), main(), brand(), ctx(), dirname, Doc, ensureBucket() (+13 more)

### Community 49 - "Surveys.ts"
Cohesion: 0.11
Nodes (18): href(), formatSlug(), slugField(), JOURNAL_LISTS, revalidateSite(), MenuCategories, DAILY, MenuItems (+10 more)

### Community 50 - "Booth.tsx"
Cohesion: 0.15
Nodes (20): decideVoiceAction(), dropVoicePhotoAction(), eraseVoiceAction(), STATUSES, voiceWordsAction(), Booth(), decide(), dropPhoto() (+12 more)

### Community 51 - "games/package.json"
Cohesion: 0.09
Nodes (22): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+14 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "next"
Cohesion: 0.08
Nodes (46): CounterLayout(), metadata, viewport, dynamic, LoginPage(), metadata, safeNext(), art() (+38 more)

### Community 55 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 56 - "Crate.tsx"
Cohesion: 0.17
Nodes (20): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+12 more)

### Community 57 - "persian.ts"
Cohesion: 0.22
Nodes (6): ARABIC_TO_PERSIAN, formatDayMonth(), jalaliLong, jalaliShort, numberFmt, weekday

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (16): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

### Community 59 - "dependencies"
Cohesion: 0.05
Nodes (39): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+31 more)

### Community 60 - "Hall.ts"
Cohesion: 0.15
Nodes (10): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, isReadyGame() (+2 more)

### Community 61 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 62 - "next.config.ts"
Cohesion: 0.29
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 63 - "TasksRoom.tsx"
Cohesion: 0.17
Nodes (12): Kind, isStaff(), publishedOrStaff(), ownMarks(), readMine(), StaffNoteMarks, StaffNotes, NOTE_DETAIL_MAX (+4 more)

### Community 64 - "Voices.ts"
Cohesion: 0.10
Nodes (22): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+14 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "کار تیمی (Team workflow guide)"
Cohesion: 0.15
Nodes (14): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+6 more)

### Community 67 - "gameToken.ts"
Cohesion: 0.24
Nodes (8): token(), until(), wait(), sign(), signGuestToken(), verifyGuestToken(), guestNameSchema, passClaimSchema

### Community 68 - "sitemap.ts"
Cohesion: 0.18
Nodes (16): manifest(), everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap() (+8 more)

### Community 69 - "state.ts"
Cohesion: 0.19
Nodes (18): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), Modes, Section, SECTIONS (+10 more)

### Community 70 - "RecordFlow.tsx"
Cohesion: 0.12
Nodes (17): Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW, LABEL_STEPS (+9 more)

### Community 71 - "Architecture doc"
Cohesion: 0.16
Nodes (8): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, i18n / RTL (Persian default locale, clean URLs, logical properties), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.25
Nodes (7): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, نکته‌ها, پشتیبان

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "reports/page.tsx"
Cohesion: 0.16
Nodes (16): dynamic, metadata, ReportsRoom(), Drizzle, getLogbook(), Logbook, Row, dayLabel() (+8 more)

### Community 75 - "main"
Cohesion: 0.38
Nodes (4): main(), setup.sh script, main(), update.sh script

### Community 76 - "useHall.ts"
Cohesion: 0.21
Nodes (10): Invite, Closed, Invite, Line, Outgoing, Table, toList(), connect() (+2 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "notes.ts"
Cohesion: 0.28
Nodes (9): tehranDate(), ForMeItem, getTasksBoard(), idOf(), namesOf(), NoteKind, notesForMe(), NoteVM (+1 more)

### Community 81 - "route.tsx"
Cohesion: 0.16
Nodes (18): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+10 more)

### Community 82 - "MyCard.tsx"
Cohesion: 0.08
Nodes (31): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+23 more)

### Community 83 - "SailNav.tsx"
Cohesion: 0.08
Nodes (29): defaultLocale, useSitePath(), AnalyticsTracker(), setSource(), clockFa(), DAY_FA, hoursRows(), FooterRoom() (+21 more)

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 85 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 86 - "Dooz.ts"
Cohesion: 0.17
Nodes (10): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "Notebook.tsx"
Cohesion: 0.21
Nodes (11): DraftQuestion, QType, blankQ(), Builder(), dayOf(), MOOD_HEX, Notebook(), setStatus() (+3 more)

### Community 91 - "demo-voices.ts"
Cohesion: 0.11
Nodes (15): Item, MEALS, Demo, DEMOS, dirname, hum(), ref(), run() (+7 more)

### Community 93 - "SectionGate"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "soundsLike.ts"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 95 - "games.spec.ts"
Cohesion: 0.22
Nodes (5): pages, codes, phone(), tag, @axe-core/playwright

### Community 96 - "TasksRoom"
Cohesion: 0.36
Nodes (8): createNoteAction(), fresh(), setNoteActiveAction(), NoteIcon(), TaskIcon(), TasksRoom(), remove(), send()

### Community 97 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 98 - "sfx.ts"
Cohesion: 0.46
Nodes (7): audio(), beep(), clack(), click(), dialPulses(), dialTone(), tone()

### Community 99 - "payload"
Cohesion: 0.09
Nodes (29): guardFields(), AnalyticsEvents, pausedKeys(), GamePasses, allow(), allowField(), holdsWorking(), nobody() (+21 more)

### Community 100 - "faNum"
Cohesion: 0.17
Nodes (18): faNum(), Sheet(), Board, BoardItem, AnnounceSheet(), Entry, Group, IDEAS (+10 more)

### Community 101 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 102 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 103 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 104 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 107 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 108 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 109 - "token/route.ts"
Cohesion: 0.40
Nodes (5): dynamic, GET(), PURPOSES, b64(), issueFormToken()

### Community 110 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 112 - "MenuHero.tsx"
Cohesion: 0.28
Nodes (5): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote()

### Community 113 - "ShopWindow.tsx"
Cohesion: 0.16
Nodes (14): Pick, Shelf, Window, glide(), HOLDS, label(), SectionOrder(), Picker() (+6 more)

### Community 117 - "voices/constants.ts"
Cohesion: 0.25
Nodes (7): MOOD_INK, MOOD_LABELS, MOOD_ORDER, PUBLIC_STATUSES, VOICE_STATUS, VoiceStatus, Mood

### Community 119 - "qrcode"
Cohesion: 0.40
Nodes (3): qrcode, bytes, require

### Community 126 - "kit.tsx"
Cohesion: 0.18
Nodes (12): ExitIcon(), Leave(), LogoutKey(), Toast, useDialog(), DeskShelf, fresh(), newOption() (+4 more)

### Community 130 - "ForYou.tsx"
Cohesion: 0.27
Nodes (8): Body(), ForYou(), mark(), markNoteAction(), clock, date, dayKey, whenFa()

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

### Community 632 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 827 - "@playwright/test"
Cohesion: 0.24
Nodes (3): adminApi(), isOn(), @playwright/test

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 827 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **24 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `keys.ts`, `Gramophone.tsx`, `EngineRoom.tsx`, `security.ts`, `members/server.ts`, `getPayloadClient`, `MenuDesk.tsx`, `requireStaff`, `seo.ts`, `session.ts`, `TicketBooth.tsx`, `games.ts`, `track`, `counter/actions.ts`, `WritingDesk.tsx`, `journal/[slug]/page.tsx`, `SeasonFeature.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `[locale]/menu/page.tsx`, `react`, `PricesRoom.tsx`, `SurveyRunner.tsx`, `passes.ts`, `games/actions.ts`, `MenuExperience.tsx`, `payload.ts`, `menu/actions.ts`, `toFaDigits`, `engine/server.ts`, `[locale]/layout.tsx`, `trayStore.ts`, `Tapes.tsx`, `Surveys.ts`, `Booth.tsx`, `Crate.tsx`, `(payload)/layout.tsx`, `next.config.ts`, `sitemap.ts`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `reports/page.tsx`, `route.tsx`, `MyCard.tsx`, `SailNav.tsx`, `Notebook.tsx`, `SectionGate`, `web/package.json`, `engine/page.tsx`, `MenuHero.tsx`, `ShopWindow.tsx`, `serverErrors.ts`?**
  _High betweenness centrality (0.242) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `keys.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10795454545454546 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Gramophone.tsx`, `ForYou.tsx`, `EngineRoom.tsx`, `MenuDesk.tsx`, `session.ts`, `HallView.tsx`, `TicketBooth.tsx`, `games.ts`, `track`, `counter/actions.ts`, `WritingDesk.tsx`, `journal/[slug]/page.tsx`, `SeasonFeature.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `SurveyRunner.tsx`, `llms.ts`, `MenuExperience.tsx`, `payload.ts`, `toFaDigits`, `[locale]/layout.tsx`, `trayStore.ts`, `Tapes.tsx`, `season.ts`, `menu/queries.ts`, `Booth.tsx`, `next`, `Crate.tsx`, `(payload)/layout.tsx`, `TasksRoom.tsx`, `RecordFlow.tsx`, `SignboardRoom.tsx`, `useHall.ts`, `Insights.tsx`, `MyCard.tsx`, `SailNav.tsx`, `Notebook.tsx`, `web/package.json`, `faNum`, `engine/page.tsx`, `MenuHero.tsx`, `ShopWindow.tsx`, `SurveyResults.tsx`, `kit.tsx`?**
  _High betweenness centrality (0.139) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08408953418027829 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `keys.ts`, `src/constants.ts`, `security.ts`, `members/server.ts`, `requireStaff`, `seo.ts`, `session.ts`, `counter/actions.ts`, `journal/[slug]/page.tsx`, `[locale]/page.tsx`, `SurveyRunner.tsx`, `passes.ts`, `llms.ts`, `games/actions.ts`, `contracts/src/index.ts`, `payload.ts`, `menu/actions.ts`, `engine/server.ts`, `Tapes.tsx`, `menu/queries.ts`, `Booth.tsx`, `next`, `Crate.tsx`, `sitemap.ts`, `state.ts`, `SignboardRoom.tsx`, `reports/page.tsx`, `notes.ts`, `route.tsx`, `TasksRoom`, `engine/page.tsx`?**
  _High betweenness centrality (0.064) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._