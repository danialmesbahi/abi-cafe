# Graph Report - Abi Cafe  (2026-10-18)

## Corpus Check
- 487 files · ~281,208 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 80 file(s) not represented in the graph (top: .css 68, (none) 7, .example 2)

## Summary
- 3087 nodes · 8620 edges · 147 communities (115 shown, 32 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 104 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f824ec1a`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- passes.ts
- Gramophone.tsx
- instagramFeed.ts
- WaysTable.tsx
- Voices.ts
- members/server.ts
- actor
- journal/[slug]/page.tsx
- toFaDigits
- Stats.tsx
- dependencies
- HallView.tsx
- MusicRoom.tsx
- toFaDigits
- Tapes.tsx
- llms.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- MyCard.tsx
- کار تیمی (Team workflow guide)
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- PricesRoom.tsx
- Shell.tsx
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
- counter/page.tsx
- keys.ts
- Users.ts
- seed.ts
- views.tsx
- trayStore.ts
- [locale]/layout.tsx
- views.tsx
- GamesApp.tsx
- MenuDesk.tsx
- Booth.tsx
- demo-voices.ts
- ShopWindow.tsx
- requireStaff
- useToast
- contracts/package.json
- compilerOptions
- Posts.ts
- security.ts
- src/constants.ts
- SailNav.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- engine.spec.ts
- web/package.json
- SurveyRunner.tsx
- menu/route.ts
- counter/actions.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- Notebook.tsx
- session.ts
- RecordFlow.tsx
- CupArt.tsx
- access.ts
- menu/queries.ts
- SignboardRoom.tsx
- faNum
- update.sh
- engine/sections.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- StaffNotes.ts
- next.config.ts
- gameToken.ts
- pwa.ts
- toFaDigits
- contracts/src/index.ts
- (payload)/layout.tsx
- setup-password.sh
- tokens/package.json
- payload.config.ts
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- dotenv
- shot.mjs
- react
- ref_vitest
- voice.spec.ts
- ref_vitest
- devDependencies
- EngineRoom.tsx
- Dooz
- qr.ts
- devDependencies
- سرور آنلاین سایت (در حال ساخت)
- persianText.ts
- Morning daily job (archive board, expire sold-out, roll up stats)
- migrations/index.ts
- @payloadcms/db-postgres
- طرح پروفایل مهمان‌ها («کارت آبی»)
- install.sh
- dependencies
- @playwright/test
- VoiceRecorder.tsx
- payload
- route.tsx
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- serverErrors.ts
- tokens/src/index.ts
- install-git-hooks.sh
- AGENTS.md
- cdn-mode.sh
- engine-setup.sh
- boot.ts
- counter-music.spec.ts
- Never invent café facts (prices, address, hours)
- Three-stamp login sheet (phone, code, name/face)
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 163 edges
2. `next` - 127 edges
3. `toFaDigits()` - 110 edges
4. `react` - 98 edges
5. `actor()` - 63 edges
6. `say()` - 58 edges
7. `faNum()` - 56 edges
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

## Communities (147 total, 32 thin omitted)

### Community 0 - "passes.ts"
Cohesion: 0.19
Nodes (13): dynamic, GET(), avatarOf(), Claim, claimPass(), currentPass(), GuestPass, guestTicket() (+5 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "instagramFeed.ts"
Cohesion: 0.07
Nodes (48): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), Album() (+40 more)

### Community 3 - "WaysTable.tsx"
Cohesion: 0.17
Nodes (18): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+10 more)

### Community 4 - "Voices.ts"
Cohesion: 0.14
Nodes (13): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+5 more)

### Community 5 - "members/server.ts"
Cohesion: 0.08
Nodes (37): codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar, MEMBER_COOKIE, MemberDoc (+29 more)

### Community 6 - "actor"
Cohesion: 0.11
Nodes (44): revokePassAction(), saveWindowAction(), deleteStoryAction(), openStoryAction(), saveStoryAction(), deleteCategoryAction(), first(), saveCategoryAction() (+36 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (30): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar() (+22 more)

### Community 8 - "toFaDigits"
Cohesion: 0.08
Nodes (32): metadata, revalidate, SurveysPage(), ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt (+24 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.05
Nodes (69): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+61 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.10
Nodes (31): Invite, centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO() (+23 more)

### Community 12 - "MusicRoom.tsx"
Cohesion: 0.06
Nodes (59): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+51 more)

### Community 13 - "toFaDigits"
Cohesion: 0.11
Nodes (38): AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+30 more)

### Community 14 - "Tapes.tsx"
Cohesion: 0.10
Nodes (40): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+32 more)

### Community 15 - "llms.ts"
Cohesion: 0.24
Nodes (9): GET(), revalidate, GET(), revalidate, hoursLine(), llmsText(), MEAL_EN, TAG_EN (+1 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.12
Nodes (28): blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey(), Run (+20 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.08
Nodes (31): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+23 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.12
Nodes (21): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, HarborHero(), HERO_ART, SpotlightWall(), Daypart (+13 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.14
Nodes (30): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+22 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.14
Nodes (26): acquireLock(), alive(), die(), force, gamesLog, gamesUp(), git(), lanUrls() (+18 more)

### Community 24 - "games/package.json"
Cohesion: 0.11
Nodes (18): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+10 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.11
Nodes (31): PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices, roundTo() (+23 more)

### Community 26 - "Shell.tsx"
Cohesion: 0.11
Nodes (30): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges (+22 more)

### Community 27 - "useToast"
Cohesion: 0.12
Nodes (23): dynamic, MePage(), metadata, LoginResult, PasswordResult, Eye(), JsFlag(), ExitIcon() (+15 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.12
Nodes (25): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+17 more)

### Community 29 - "faNum"
Cohesion: 0.09
Nodes (36): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), revoke(), faNum() (+28 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.11
Nodes (25): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+17 more)

### Community 31 - "Hall.ts"
Cohesion: 0.15
Nodes (16): port, server, DoozState, PlayerT, Seat, isFull(), LINES, Mark (+8 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.11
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

### Community 36 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 37 - "counter/page.tsx"
Cohesion: 0.11
Nodes (22): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+14 more)

### Community 38 - "keys.ts"
Cohesion: 0.09
Nodes (40): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, guardFields(), KeyChip() (+32 more)

### Community 39 - "Users.ts"
Cohesion: 0.18
Nodes (12): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+4 more)

### Community 40 - "seed.ts"
Cohesion: 0.16
Nodes (18): brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image(), itemArt() (+10 more)

### Community 41 - "views.tsx"
Cohesion: 0.11
Nodes (23): Desk, DeskCategory, Dropdown(), Option, QUARTERS, TimePick(), usePhone(), Pick() (+15 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.26
Nodes (13): addToTray(), clearTray(), empty, lines, listeners, load(), save(), subscribe() (+5 more)

### Community 43 - "[locale]/layout.tsx"
Cohesion: 0.08
Nodes (34): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+26 more)

### Community 44 - "views.tsx"
Cohesion: 0.08
Nodes (52): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+44 more)

### Community 45 - "GamesApp.tsx"
Cohesion: 0.14
Nodes (18): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+10 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.05
Nodes (63): faMoney(), CategoryDraft, CategoryDraftInput, deleteItemAction(), deleteShelfAction(), Flags, ItemDraft, ItemDraftInput (+55 more)

### Community 47 - "Booth.tsx"
Cohesion: 0.08
Nodes (37): dropVoicePhotoAction(), voiceWordsAction(), ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf() (+29 more)

### Community 48 - "demo-voices.ts"
Cohesion: 0.18
Nodes (11): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+3 more)

### Community 49 - "ShopWindow.tsx"
Cohesion: 0.17
Nodes (12): Pick, Shelf, glide(), HOLDS, label(), SectionOrder(), Picker(), ShopWindow() (+4 more)

### Community 50 - "requireStaff"
Cohesion: 0.09
Nodes (42): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+34 more)

### Community 51 - "useToast"
Cohesion: 0.10
Nodes (28): Body(), ForYou(), mark(), Toast, useToast(), createNoteAction(), fresh(), mark() (+20 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Posts.ts"
Cohesion: 0.20
Nodes (10): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+2 more)

### Community 55 - "security.ts"
Cohesion: 0.08
Nodes (57): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+49 more)

### Community 56 - "src/constants.ts"
Cohesion: 0.11
Nodes (22): metadata, NotFound(), defaultLocale, Locale, localeMeta, useSitePath(), AnalyticsTracker(), flush() (+14 more)

### Community 57 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (16): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "engine.spec.ts"
Cohesion: 0.14
Nodes (7): OWNED, codes, tag, BASE, KEEPER, ROOMS, @axe-core/playwright

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (21): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+13 more)

### Community 62 - "SurveyRunner.tsx"
Cohesion: 0.10
Nodes (31): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSource(), FirstAsk(), Answers, Final() (+23 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "counter/actions.ts"
Cohesion: 0.18
Nodes (29): getPayloadClient, forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction() (+21 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "Notebook.tsx"
Cohesion: 0.20
Nodes (14): saveSurveyAction(), setSurveyStatusAction(), SurveyWords, toBlocks(), TYPES, DraftQuestion, blankQ(), Builder() (+6 more)

### Community 68 - "session.ts"
Cohesion: 0.11
Nodes (33): asMedia(), MediaLike, ORIGIN, relativeUrl(), LAYOUTS, Story, Block, getStoryBody() (+25 more)

### Community 69 - "RecordFlow.tsx"
Cohesion: 0.10
Nodes (21): metadata, RecordPage(), formatDuration(), Cassette(), coil(), CORD_IN, DeskState, LIGHT (+13 more)

### Community 70 - "CupArt.tsx"
Cohesion: 0.25
Nodes (8): Bean(), Cube(), ING, TasteMeter(), clamp(), Filter, FlavorMap(), toPos()

### Community 71 - "access.ts"
Cohesion: 0.11
Nodes (22): AnalyticsEvents, pausedKeys(), GamePasses, allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody() (+14 more)

### Community 72 - "menu/queries.ts"
Cohesion: 0.14
Nodes (18): ChoiceGroupVM, Menu, DietTag, Emblem, Ingredient, Ink, Meal, MealNow (+10 more)

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.24
Nodes (13): dynamic, metadata, SettingsRoom(), getSignboard(), Signboard, fa(), SignboardRoom(), save() (+5 more)

### Community 74 - "faNum"
Cohesion: 0.09
Nodes (35): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState, at() (+27 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "engine/sections.ts"
Cohesion: 0.13
Nodes (21): manifest(), lockAction(), SwitchResult, COUNTER_MODES, CounterMode, GUEST_MODES, GuestMode, MODE_LABEL (+13 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.15
Nodes (8): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, MEMBERS_ENABLED feature flag

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "StaffNotes.ts"
Cohesion: 0.19
Nodes (10): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes (+2 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "gameToken.ts"
Cohesion: 0.19
Nodes (10): token(), until(), wait(), gamesSecret(), GuestClaims, sign(), signGuestToken(), verifyGuestToken() (+2 more)

### Community 83 - "pwa.ts"
Cohesion: 0.20
Nodes (12): dynamic, GET(), robots(), dynamic, GET(), buildId(), counterWorker(), offlinePage() (+4 more)

### Community 84 - "toFaDigits"
Cohesion: 0.17
Nodes (15): SeasonCard(), useNow(), Card(), SeasonFeature(), SeasonLeft(), SeasonPick, SeasonTile(), two() (+7 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.12
Nodes (16): QuestionShape, ratingBounds(), analyticsEventSchema, answerValueSchema, GuestNameInput, memberCodeSchema, MemberProfileInput, memberProfileSchema (+8 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "payload.config.ts"
Cohesion: 0.11
Nodes (18): Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom, notifyVoiceTask (+10 more)

### Community 91 - "Hall"
Cohesion: 0.24
Nodes (4): clear(), Guest, Hall, isReadyGame()

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "dotenv"
Cohesion: 0.38
Nodes (4): OFF_MENU, ctx(), main(), dotenv

### Community 97 - "react"
Cohesion: 0.26
Nodes (4): DieCard(), closeIcon, useFold(), react

### Community 98 - "ref_vitest"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 99 - "voice.spec.ts"
Cohesion: 0.25
Nodes (5): call(), created, photoFile, speak(), vite-tsconfig-paths

### Community 100 - "ref_vitest"
Cohesion: 0.29
Nodes (4): getMenu, fakeReq(), revalidateSite, runAfterChange()

### Community 101 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 103 - "EngineRoom.tsx"
Cohesion: 0.21
Nodes (14): setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf(), Lever() (+6 more)

### Community 104 - "Dooz"
Cohesion: 0.29
Nodes (3): Dooz, DoozPlayer, canPlay()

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

### Community 110 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 114 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 116 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 117 - "@playwright/test"
Cohesion: 0.19
Nodes (5): pages, adminApi(), isOn(), settled(), @playwright/test

### Community 119 - "VoiceRecorder.tsx"
Cohesion: 0.20
Nodes (17): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+9 more)

### Community 120 - "payload"
Cohesion: 0.10
Nodes (18): Item, MEALS, formatSlug(), slugField(), MenuCategories, DAILY, MenuItems, PriceChanges (+10 more)

### Community 124 - "route.tsx"
Cohesion: 0.09
Nodes (34): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+26 more)

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 130 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 139 - "boot.ts"
Cohesion: 0.20
Nodes (18): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, device(), ensureEngine() (+10 more)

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 963 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **32 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `requireStaff` to `passes.ts`, `serverErrors.ts`, `Gramophone.tsx`, `instagramFeed.ts`, `WaysTable.tsx`, `members/server.ts`, `actor`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `boot.ts`, `MusicRoom.tsx`, `toFaDigits`, `Tapes.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `Shell.tsx`, `useToast`, `ItemSheet.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `counter/page.tsx`, `keys.ts`, `views.tsx`, `[locale]/layout.tsx`, `GamesApp.tsx`, `MenuDesk.tsx`, `ShopWindow.tsx`, `useToast`, `security.ts`, `src/constants.ts`, `SailNav.tsx`, `web/package.json`, `SurveyRunner.tsx`, `menu/route.ts`, `counter/actions.ts`, `Notebook.tsx`, `session.ts`, `RecordFlow.tsx`, `menu/queries.ts`, `SignboardRoom.tsx`, `faNum`, `engine/sections.ts`, `next.config.ts`, `pwa.ts`, `toFaDigits`, `(payload)/layout.tsx`, `SectionGate.tsx`, `react`, `ref_vitest`, `EngineRoom.tsx`, `VoiceRecorder.tsx`, `route.tsx`?**
  _High betweenness centrality (0.211) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Gramophone.tsx`, `WaysTable.tsx`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `HallView.tsx`, `MusicRoom.tsx`, `Tapes.tsx`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `Shell.tsx`, `useToast`, `ItemSheet.tsx`, `faNum`, `engine/page.tsx`, `MenuExperience.tsx`, `PhoneCorner.tsx`, `keys.ts`, `views.tsx`, `trayStore.ts`, `[locale]/layout.tsx`, `GamesApp.tsx`, `MenuDesk.tsx`, `Booth.tsx`, `ShopWindow.tsx`, `useToast`, `src/constants.ts`, `SailNav.tsx`, `web/package.json`, `SurveyRunner.tsx`, `counter/actions.ts`, `Notebook.tsx`, `session.ts`, `RecordFlow.tsx`, `CupArt.tsx`, `menu/queries.ts`, `SignboardRoom.tsx`, `faNum`, `Insights.tsx`, `toFaDigits`, `(payload)/layout.tsx`, `EngineRoom.tsx`, `VoiceRecorder.tsx`, `route.tsx`?**
  _High betweenness centrality (0.162) - this node is a cross-community bridge._
- **Should `instagramFeed.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.06779661016949153 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `counter/actions.ts` to `passes.ts`, `members/server.ts`, `actor`, `journal/[slug]/page.tsx`, `Stats.tsx`, `boot.ts`, `toFaDigits`, `Tapes.tsx`, `llms.ts`, `[locale]/page.tsx`, `Shell.tsx`, `engine/page.tsx`, `counter/page.tsx`, `keys.ts`, `[locale]/layout.tsx`, `views.tsx`, `MenuDesk.tsx`, `Booth.tsx`, `requireStaff`, `useToast`, `security.ts`, `SurveyRunner.tsx`, `Notebook.tsx`, `session.ts`, `menu/queries.ts`, `SignboardRoom.tsx`, `faNum`, `route.tsx`?**
  _High betweenness centrality (0.073) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._