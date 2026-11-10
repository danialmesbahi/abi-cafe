# Graph Report - Abi Cafe  (2026-11-10)

## Corpus Check
- 607 files · ~366,625 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 96 file(s) not represented in the graph (top: .css 83, (none) 8, .example 2)

## Summary
- 3912 nodes · 11349 edges · 193 communities (146 shown, 47 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 122 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `0a8af6f2`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Stats.tsx
- Gramophone.tsx
- Booth.tsx
- instagramFeed.ts
- MusicRoom.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- members.ts
- security.ts
- dependencies
- HallView.tsx
- server-only
- Hall.ts
- TableRoom.tsx
- payload.config.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- RecordFlow.tsx
- notes.ts
- [locale]/page.tsx
- content/blocks.ts
- server-only
- games/package.json
- PricesRoom.tsx
- apps_web_src_payload_types
- card.ts
- ItemSheet.tsx
- MenuExperience.tsx
- formatPrice
- Hall.ts
- ref_path
- CLAUDE.md (project instructions for Claude)
- scripts
- src/constants.ts
- reports/data.ts
- instagramFeed.ts
- counter/layout.tsx
- Shell.tsx
- skins.ts
- contracts/src/index.ts
- trayStore.ts
- counter/actions.ts
- FlavorMap.tsx
- views.tsx
- MenuDesk.tsx
- faNum
- getMenu
- keys.ts
- next
- ShopWindow.tsx
- contracts/package.json
- compilerOptions
- HomeInstall.tsx
- menu/queries.ts
- PhoneCorner.tsx
- counter/actions.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- 20261031_015100_v26_cup_layers.ts
- sms.ts
- web/package.json
- EngineRoom.tsx
- tehranDate
- PhoneCorner.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- CallAlerts.tsx
- home/data.ts
- read.mjs
- TabSettings.tsx
- calls.ts
- menu/[slug]/page.tsx
- TableBell.tsx
- README.md
- qr.ts
- update.sh
- Composer.tsx
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- rateLimit
- Tapes.tsx
- next.config.ts
- surveys/queries.ts
- اتاق‌ها (staff rooms, one per door)
- jsonld.tsx
- track
- (payload)/layout.tsx
- boot.ts
- setup-password.sh
- tokens/package.json
- SiteFooter.tsx
- Hall.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- DieCard.tsx
- seo-round2.test.ts
- games.ts
- passes.ts
- @payloadcms/db-postgres
- instagram.ts
- engine/server.ts
- ProfileParts.tsx
- pwa.ts
- find.ts
- AGENTS.md
- ProfileHome.tsx
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- toFaDigits
- members/collections.ts
- [locale]/games/page.tsx
- SignboardRoom.tsx
- install.sh
- WaysTable.tsx
- @playwright/test
- engine/page.tsx
- Architecture doc
- persian.ts
- [locale]/menu/page.tsx
- fonts.ts
- tables/data.ts
- points/actions.ts
- ipad.cjs
- instagram-avatar-genz.cjs
- [locale]/layout.tsx
- sfx.ts
- cardCode.ts
- [locale]/layout.tsx
- install-git-hooks.sh
- inkCenter.ts
- demo-voices.ts
- cdn-mode.sh
- engine-setup.sh
- SurveyDesk.tsx
- InstagramShelf.tsx
- tables/limits.ts
- tables/actions.ts
- instagram-avatar.cjs
- ranks.ts
- useHall.ts
- SurveyResults.tsx
- engine.test.ts
- CupArt.tsx
- Morning daily job (archive board, expire sold-out, roll up stats)
- SheetSwipe.tsx
- persianText.ts
- LogoutKey.tsx
- react
- tokens/src/index.ts
- migrations/index.ts
- serverErrors.ts
- scripts
- voice.spec.ts
- members.spec.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 212 edges
2. `toFaDigits()` - 147 edges
3. `next` - 141 edges
4. `react` - 123 edges
5. `actor()` - 78 edges
6. `faNum()` - 77 edges
7. `say()` - 73 edges
8. `@payloadcms/db-postgres` - 53 edges
9. `logRoom()` - 49 edges
10. `payload` - 47 edges

## Surprising Connections (you probably didn't know these)
- `maskMobile()` --conceptually_related_to--> `Privacy and consent (masked phone, audit-log, account delete)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `actor()` --references--> `Access always checked on the server, not by hiding buttons`  [INFERRED]
  apps/web/src/modules/counter/rooms/server.ts → docs/phase2-design-fa.md
- `normalizeMobile()` --conceptually_related_to--> `Three-stamp login sheet (phone, code, name/face)`  [INFERRED]
  packages/contracts/src/members.ts → docs/profiles-plan-fa.md
- `actor()` --references--> `CLAUDE.md (project instructions for Claude)`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → CLAUDE.md
- `actor()` --references--> `Room actions re-check keys server-side and write via Local API with overrideAccess:false`  [EXTRACTED]
  apps/web/src/modules/counter/rooms/server.ts → docs/architecture.md

## Import Cycles
- None detected.

## Communities (193 total, 47 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.08
Nodes (52): dynamic, metadata, ReportsRoom(), DEVICES, Drizzle, getStats(), HOSTS, ItemRow (+44 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.07
Nodes (51): formatDuration(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton() (+43 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.08
Nodes (38): envFile, [model = 'gemini-3.8-flash-tts', voice = 'Zephyr'], ones, out, root, tables(), takes, tens (+30 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.06
Nodes (63): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+55 more)

### Community 5 - "members/server.ts"
Cohesion: 0.12
Nodes (30): dynamic, PATCH(), codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deleteMember(), deviceOf() (+22 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.10
Nodes (64): generateStaticParams(), getPayloadClient, saveWindowAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+56 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (29): ArticlePage(), authorLd(), generateMetadata(), revalidate, mediaAbsoluteUrl(), MediaLike, formatDate(), ArticleBar() (+21 more)

### Community 8 - "members.ts"
Cohesion: 0.07
Nodes (43): dynamic, MISSES, POST(), announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+35 more)

### Community 9 - "security.ts"
Cohesion: 0.10
Nodes (43): dynamic, POST(), dynamic, POST(), DELETE(), GET(), POST(), POST() (+35 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.17
Nodes (19): centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO(), MarkX() (+11 more)

### Community 12 - "server-only"
Cohesion: 0.11
Nodes (33): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+25 more)

### Community 13 - "Hall.ts"
Cohesion: 0.11
Nodes (22): port, server, DoozState, PlayerT, Seat, GuestT, HALL_CHANNEL, HallNotice (+14 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.14
Nodes (21): useToast(), CallDutySheet(), CopyGlyph(), dayOf(), Dossier(), block(), rename(), Filter (+13 more)

### Community 15 - "payload.config.ts"
Cohesion: 0.04
Nodes (82): guardFields(), formatSlug(), slugField(), AnalyticsEvents, audit, Posts, Authors, group (+74 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (19): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+11 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (35): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+27 more)

### Community 19 - "RecordFlow.tsx"
Cohesion: 0.11
Nodes (20): RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+12 more)

### Community 20 - "notes.ts"
Cohesion: 0.10
Nodes (33): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+25 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.14
Nodes (18): generateMetadata(), HomePage(), revalidate, HarborHero(), HERO_ART, HomeFlow(), Slotted, SpotlightWall() (+10 more)

### Community 22 - "content/blocks.ts"
Cohesion: 0.29
Nodes (6): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock

### Community 23 - "server-only"
Cohesion: 0.16
Nodes (24): asMedia(), ORIGIN, relativeUrl(), getWritingDesk(), idOf(), Sheet, DeskImage, toDeskImage() (+16 more)

### Community 24 - "games/package.json"
Cohesion: 0.07
Nodes (27): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+19 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.10
Nodes (34): PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices, roundTo() (+26 more)

### Community 26 - "apps_web_src_payload_types"
Cohesion: 0.20
Nodes (19): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, JournalPage() (+11 more)

### Community 27 - "card.ts"
Cohesion: 0.09
Nodes (42): dynamic, MePage(), metadata, TAB_IDS, tehranDate(), Doc, getPointsBoard(), PointsBoard (+34 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (34): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), flagOf(), ING, ItemSheet() (+26 more)

### Community 29 - "MenuExperience.tsx"
Cohesion: 0.08
Nodes (41): HourGlyph(), HourPicks(), DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MenuExperience() (+33 more)

### Community 30 - "formatPrice"
Cohesion: 0.14
Nodes (30): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+22 more)

### Community 31 - "Hall.ts"
Cohesion: 0.19
Nodes (7): Dooz, DoozPlayer, canPlay(), isFull(), LINES, Mark, winningLine()

### Community 32 - "ref_path"
Cohesion: 0.08
Nodes (14): DRAWN, vite-tsconfig-paths, brand, fs, out, path, sharp, waves (+6 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.15
Nodes (12): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off) (+4 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "src/constants.ts"
Cohesion: 0.09
Nodes (39): getSource(), Answers, Final(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer(), SavedSurvey (+31 more)

### Community 36 - "reports/data.ts"
Cohesion: 0.22
Nodes (13): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+5 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "counter/layout.tsx"
Cohesion: 0.20
Nodes (12): CounterLayout(), metadata, viewport, swUrl(), FrameGate(), AppFeel(), isWords(), KeyMagnet() (+4 more)

### Community 39 - "Shell.tsx"
Cohesion: 0.09
Nodes (34): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+26 more)

### Community 40 - "skins.ts"
Cohesion: 0.09
Nodes (24): SkinPicker(), Ink, INKS, toChoicesVM(), categorySkin(), FOLLOW_CATEGORY, FOLLOW_INK, INK_SKIN (+16 more)

### Community 41 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (23): dynamic, LIMIT_SCALE, SECURE_COOKIES, StoredQuestion, toQuestionShapes(), QuestionShape, analyticsBatchSchema, analyticsEventSchema (+15 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "counter/actions.ts"
Cohesion: 0.12
Nodes (21): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, Eye(), JsFlag() (+13 more)

### Community 44 - "FlavorMap.tsx"
Cohesion: 0.10
Nodes (21): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+13 more)

### Community 45 - "views.tsx"
Cohesion: 0.12
Nodes (22): Desk, DeskCategory, Dropdown(), HOURS, QUARTERS, TimePick(), usePhone(), Pick() (+14 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (52): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), Toast, DeskItem, DeskShelf, Option (+44 more)

### Community 47 - "faNum"
Cohesion: 0.14
Nodes (22): faNum(), Sheet(), CategoryEditor(), Board, BoardItem, AnnounceSheet(), Entry, Group (+14 more)

### Community 48 - "getMenu"
Cohesion: 0.23
Nodes (11): sectionOfPath(), guestModeNow(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL (+3 more)

### Community 49 - "keys.ts"
Cohesion: 0.09
Nodes (34): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, PersonVM, Door, doorsFor(), fa() (+26 more)

### Community 50 - "next"
Cohesion: 0.07
Nodes (57): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+49 more)

### Community 51 - "ShopWindow.tsx"
Cohesion: 0.13
Nodes (21): Pick, Shelf, Window, glide(), PageMap(), Part, sectionLabel(), Status (+13 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "HomeInstall.tsx"
Cohesion: 0.18
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 55 - "menu/queries.ts"
Cohesion: 0.10
Nodes (20): NEW, ChoiceGroupVM, TAG_LABEL, DIET_TAGS, DietTag, Emblem, EMBLEM_ART, HOUR_RE (+12 more)

### Community 56 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 57 - "counter/actions.ts"
Cohesion: 0.12
Nodes (39): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+31 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "sms.ts"
Cohesion: 0.28
Nodes (6): SITE_URL, dev, localPreview(), smsDriver, load(), prod

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (22): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+14 more)

### Community 62 - "EngineRoom.tsx"
Cohesion: 0.11
Nodes (30): manifest(), lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT (+22 more)

### Community 63 - "tehranDate"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "PhoneCorner.tsx"
Cohesion: 0.10
Nodes (40): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+32 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "CallAlerts.tsx"
Cohesion: 0.27
Nodes (5): ago(), CallAlerts(), sleep(), Voice, StaffCall

### Community 67 - "home/data.ts"
Cohesion: 0.10
Nodes (44): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), g2d(), isLeapJalali() (+36 more)

### Community 68 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 69 - "TabSettings.tsx"
Cohesion: 0.13
Nodes (17): setChoice(), openPhoto(), PhotoCrop(), Source, save(), sendProfile(), ModeRow(), pick() (+9 more)

### Community 70 - "calls.ts"
Cohesion: 0.15
Nodes (25): dynamic, GET(), dynamic, GET(), acceptCall(), AcceptResult, alone(), bump() (+17 more)

### Community 71 - "menu/[slug]/page.tsx"
Cohesion: 0.20
Nodes (19): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, everything(), globalChange(), lastChange(), newest() (+11 more)

### Community 72 - "TableBell.tsx"
Cohesion: 0.12
Nodes (20): noteSitting(), SITTING_EVENT, sittingUntil(), CALL_REASON, CALL_REASON_KEYS, CALL_REASONS, CallState, CODE_RE (+12 more)

### Community 73 - "README.md"
Cohesion: 0.17
Nodes (11): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod), کار تیمی (Team workflow guide) (+3 more)

### Community 74 - "qr.ts"
Cohesion: 0.12
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "Composer.tsx"
Cohesion: 0.12
Nodes (25): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove(), save() (+17 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.07
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "rateLimit"
Cohesion: 0.17
Nodes (21): deviceOf(), dynamic, POST(), dynamic, GET(), dynamic, POST(), dynamic (+13 more)

### Community 80 - "Tapes.tsx"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "surveys/queries.ts"
Cohesion: 0.18
Nodes (13): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+5 more)

### Community 83 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 84 - "jsonld.tsx"
Cohesion: 0.07
Nodes (34): GET(), revalidate, GET(), revalidate, robots(), AboutPage(), revalidate, metadata (+26 more)

### Community 85 - "track"
Cohesion: 0.11
Nodes (24): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), optedOut(), queue (+16 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "boot.ts"
Cohesion: 0.40
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SiteFooter.tsx"
Cohesion: 0.20
Nodes (15): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+7 more)

### Community 91 - "Hall.ts"
Cohesion: 0.24
Nodes (4): clear(), Guest, Hall, isReadyGame()

### Community 93 - "SectionGate.tsx"
Cohesion: 0.21
Nodes (9): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+1 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "DieCard.tsx"
Cohesion: 0.26
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 96 - "seo-round2.test.ts"
Cohesion: 0.16
Nodes (16): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+8 more)

### Community 97 - "games.ts"
Cohesion: 0.17
Nodes (14): claim(), Door(), go(), ERRORS, GuestPass, AVATARS, AvatarSlug, GAMES (+6 more)

### Community 98 - "passes.ts"
Cohesion: 0.14
Nodes (22): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), cleanFa() (+14 more)

### Community 100 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 101 - "engine/server.ts"
Cohesion: 0.43
Nodes (6): clientIp(), device(), ensureEngine(), guestMode(), log(), SESSION_MINUTES

### Community 102 - "ProfileParts.tsx"
Cohesion: 0.13
Nodes (27): LedgerLine, AboutTarget, CardAbout(), Glyph, GlyphName, dayOf(), fa(), onDay() (+19 more)

### Community 103 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 104 - "find.ts"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 107 - "ProfileHome.tsx"
Cohesion: 0.16
Nodes (13): Loading(), Moment, isTab(), Last, ProfileHome(), go(), keys(), recall() (+5 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.14
Nodes (19): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+11 more)

### Community 110 - "toFaDigits"
Cohesion: 0.26
Nodes (14): toFaDigits(), CardFront(), Ceremony(), story(), load(), saveStory(), storyBlob(), CodeSheet() (+6 more)

### Community 111 - "members/collections.ts"
Cohesion: 0.14
Nodes (14): CardRulesGlobal, group, hidden(), MemberCodes, memberCollections, MemberPhotos, MemberPoints, MemberPrintRequests (+6 more)

### Community 112 - "[locale]/games/page.tsx"
Cohesion: 0.23
Nodes (10): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+2 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 116 - "WaysTable.tsx"
Cohesion: 0.15
Nodes (20): FirstAsk(), HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS (+12 more)

### Community 117 - "@playwright/test"
Cohesion: 0.07
Nodes (15): [path = '/', name = 'page'], pages, stamp, codes, phone(), tag, adminApi(), BASE (+7 more)

### Community 118 - "engine/page.tsx"
Cohesion: 0.11
Nodes (24): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+16 more)

### Community 119 - "Architecture doc"
Cohesion: 0.16
Nodes (9): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+1 more)

### Community 120 - "persian.ts"
Cohesion: 0.23
Nodes (10): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), toLatinDigits(), weekday (+2 more)

### Community 121 - "[locale]/menu/page.tsx"
Cohesion: 0.13
Nodes (19): generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), MEAL_LABEL, MenuPage(), revalidate, metadata (+11 more)

### Community 122 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 123 - "tables/data.ts"
Cohesion: 0.24
Nodes (10): Drizzle, getTables(), qrSvg(), Row, Table, TablesBoard, tableUrl(), Hub (+2 more)

### Community 124 - "points/actions.ts"
Cohesion: 0.11
Nodes (36): formatNumber(), cardOf(), findCardAction(), FoundCard, MemberDoc, renewCardAction(), RULE_LIMITS, saveRulesAction() (+28 more)

### Community 125 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 126 - "instagram-avatar-genz.cjs"
Cohesion: 0.20
Nodes (7): { chromium }, designs, fluke(), flukeMark(), fs, subs, T

### Community 127 - "[locale]/layout.tsx"
Cohesion: 0.12
Nodes (20): generateMetadata(), SiteLayout(), viewport, isLocale(), websiteJsonLd(), OG_IMAGE, applyMode(), MODE_BAR (+12 more)

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "cardCode.ts"
Cohesion: 0.28
Nodes (12): up(), CardFields, isTaken(), withCardCode(), withNumber(), cardCodeKey(), issueCardCode(), newCardCode() (+4 more)

### Community 130 - "[locale]/layout.tsx"
Cohesion: 0.22
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 132 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 133 - "demo-voices.ts"
Cohesion: 0.13
Nodes (14): Item, MEALS, Demo, DEMOS, dirname, hum(), ref(), run() (+6 more)

### Community 137 - "SurveyDesk.tsx"
Cohesion: 0.23
Nodes (12): avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf(), pct() (+4 more)

### Community 138 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 139 - "tables/limits.ts"
Cohesion: 0.36
Nodes (6): cachedStates(), forgetTableCodes(), keepStates(), tableStates(), TableState, states

### Community 140 - "tables/actions.ts"
Cohesion: 0.31
Nodes (10): acceptCallAction(), blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), setCallDutyAction() (+2 more)

### Community 142 - "instagram-avatar.cjs"
Cohesion: 0.29
Nodes (7): fs, out(), reach(), sharp, svg(), T, whale()

### Community 143 - "ranks.ts"
Cohesion: 0.11
Nodes (39): fromJalali(), seatsNow(), addDays(), blockingMissions(), counted(), dealSeats(), DEFAULT_MISSIONS, DEFAULT_RULES (+31 more)

### Community 144 - "useHall.ts"
Cohesion: 0.21
Nodes (10): Invite, Closed, Invite, Line, Outgoing, Table, toList(), connect() (+2 more)

### Community 146 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 147 - "engine.test.ts"
Cohesion: 0.16
Nodes (10): closed, EngineLog, EngineRoom, DEFAULT_MODES, snapshot, base32(), totpAt(), RFC-6238 (+2 more)

### Community 148 - "CupArt.tsx"
Cohesion: 0.32
Nodes (6): Bean(), Cube(), CupDiagram(), ING, TasteMeter(), INGREDIENTS

### Community 150 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 151 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 152 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 153 - "LogoutKey.tsx"
Cohesion: 0.80
Nodes (4): ExitIcon(), Leave(), LogoutKey(), useDialog()

### Community 154 - "react"
Cohesion: 0.20
Nodes (3): fmt, yearFmt, react

### Community 158 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 166 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 173 - "voice.spec.ts"
Cohesion: 0.40
Nodes (4): call(), created, photoFile, speak()

### Community 182 - "members.spec.ts"
Cohesion: 0.32
Nodes (3): axe(), getCard(), latin()

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1203 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **47 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Stats.tsx`, `Gramophone.tsx`, `[locale]/layout.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `members.ts`, `SurveyDesk.tsx`, `InstagramShelf.tsx`, `security.ts`, `server-only`, `tables/actions.ts`, `TableRoom.tsx`, `WritingDesk.tsx`, `RecordFlow.tsx`, `notes.ts`, `[locale]/page.tsx`, `apps_web_src_payload_types`, `react`, `card.ts`, `ItemSheet.tsx`, `formatPrice`, `MenuExperience.tsx`, `src/constants.ts`, `serverErrors.ts`, `counter/layout.tsx`, `Shell.tsx`, `contracts/src/index.ts`, `counter/actions.ts`, `FlavorMap.tsx`, `views.tsx`, `MenuDesk.tsx`, `getMenu`, `keys.ts`, `ShopWindow.tsx`, `menu/queries.ts`, `PhoneCorner.tsx`, `counter/actions.ts`, `web/package.json`, `EngineRoom.tsx`, `tehranDate`, `PhoneCorner.tsx`, `TabSettings.tsx`, `menu/[slug]/page.tsx`, `next.config.ts`, `surveys/queries.ts`, `jsonld.tsx`, `track`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `SectionGate.tsx`, `DieCard.tsx`, `seo-round2.test.ts`, `passes.ts`, `engine/server.ts`, `ProfileParts.tsx`, `[locale]/games/page.tsx`, `WaysTable.tsx`, `engine/page.tsx`, `[locale]/menu/page.tsx`, `fonts.ts`, `points/actions.ts`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.230) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Stats.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.07769423558897243 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Stats.tsx`, `Gramophone.tsx`, `Booth.tsx`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `members.ts`, `SurveyDesk.tsx`, `HallView.tsx`, `server-only`, `TableRoom.tsx`, `useHall.ts`, `WritingDesk.tsx`, `SurveyResults.tsx`, `notes.ts`, `[locale]/page.tsx`, `RecordFlow.tsx`, `SheetSwipe.tsx`, `LogoutKey.tsx`, `PricesRoom.tsx`, `ItemSheet.tsx`, `MenuExperience.tsx`, `formatPrice`, `src/constants.ts`, `counter/layout.tsx`, `Shell.tsx`, `trayStore.ts`, `counter/actions.ts`, `FlavorMap.tsx`, `views.tsx`, `MenuDesk.tsx`, `faNum`, `next`, `ShopWindow.tsx`, `HomeInstall.tsx`, `PhoneCorner.tsx`, `counter/actions.ts`, `web/package.json`, `EngineRoom.tsx`, `PhoneCorner.tsx`, `CallAlerts.tsx`, `TabSettings.tsx`, `menu/[slug]/page.tsx`, `TableBell.tsx`, `Composer.tsx`, `Insights.tsx`, `jsonld.tsx`, `track`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `DieCard.tsx`, `games.ts`, `ProfileParts.tsx`, `ProfileHome.tsx`, `toFaDigits`, `SignboardRoom.tsx`, `WaysTable.tsx`, `engine/page.tsx`, `[locale]/menu/page.tsx`, `points/actions.ts`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.152) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `@payloadcms/db-postgres` connect `@payloadcms/db-postgres` to `Stats.tsx`, `cardCode.ts`, `payload.config.ts`, `20261006_192307_v12_voice_moods.ts`, `20260929_223055_initial.ts`, `20261006_233000_v13_game_passes.ts`, `20261007_015741_v15_members.ts`, `20260930_015645_v2_music.ts`, `card.ts`, `20261001_224607_v3_staff_keys.ts`, `20261101_002201_v27a_tables_key.ts`, `migrations/index.ts`, `20261003_212156_v6_home_sections.ts`, `20261004_151351_v7_voice_photos.ts`, `20261004_164725_v8_staff_photos.ts`, `ref_path`, `20261004_191816_v9_menu_meals.ts`, `20261005_022113_v10_about_faq.ts`, `20261006_065057_v11_web_vitals.ts`, `20261108_164101_v32_seen_tier.ts`, `20261013_041521_v16_staff_notes.ts`, `20261013_041522_v17_tasks_key.ts`, `20261013_055625_v19_watch_events.ts`, `20261016_150125_v20_voice_listens.ts`, `20261017_080213_v21_home_instagram.ts`, `20261017_221037_v22_instagram_abicafebar.ts`, `20261031_015029_v26a_cup_ingredients.ts`, `20261101_002200_v27_cafe_tables.ts`, `20261102_233138_v28a_drink_ingredients.ts`, `20261108_142916_v30_member_points.ts`, `menu/queries.ts`, `20261109_174616_v37_unlocked_tier.ts`, `20261013_053221_v18_engine_room.ts`, `20261110_105248_v38_tax_percent.ts`, `20261031_015100_v26_cup_layers.ts`, `20261108_173557_v34_urgent_call.ts`, `web/package.json`, `20261020_225353_v23_card_skins.ts`, `20261028_010023_v24_voice_photo_shown.ts`, `20261029_115200_v25a_menu_emblems_tags.ts`, `20261109_172630_v36_card_missions.ts`, `20261109_175952_member_theme.ts`, `Insights.tsx`, `seed.ts`, `engine/page.tsx`, `tables/data.ts`?**
  _High betweenness centrality (0.103) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._