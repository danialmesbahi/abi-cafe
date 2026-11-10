# Graph Report - Abi Cafe  (2026-11-10)

## Corpus Check
- 603 files · ~365,487 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 96 file(s) not represented in the graph (top: .css 83, (none) 8, .example 2)

## Summary
- 3901 nodes · 11306 edges · 194 communities (145 shown, 49 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 122 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `8aa816d4`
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
- react
- security.ts
- dependencies
- HallView.tsx
- server-only
- about/page.tsx
- TableRoom.tsx
- payload
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- src/constants.ts
- notes.ts
- [locale]/page.tsx
- Surveys.ts
- [locale]/page.tsx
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
- phone.cjs
- reports/data.ts
- instagramFeed.ts
- counter/layout.tsx
- Shell.tsx
- menu/queries.ts
- contracts/src/index.ts
- trayStore.ts
- counter/actions.ts
- tags.ts
- FlavorMap.tsx
- MenuDesk.tsx
- faNum
- getMenu
- session.ts
- next
- ShopWindow.tsx
- contracts/package.json
- compilerOptions
- HomeInstall.tsx
- menu/constants.ts
- PhoneCorner.tsx
- counter/actions.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- 20261031_015100_v26_cup_layers.ts
- sameOrigin
- web/package.json
- EngineRoom.tsx
- tehranDate
- PhoneCorner.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Users.ts
- home/data.ts
- read.mjs
- TabSettings
- calls.ts
- menu/[slug]/page.tsx
- members/me/route.ts
- README.md
- qr.ts
- update.sh
- Composer.tsx
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- json
- Tapes.tsx
- next.config.ts
- surveys/queries.ts
- اتاق‌ها (staff rooms, one per door)
- jsonld.tsx
- SailNav.tsx
- (payload)/layout.tsx
- engine/sections.ts
- setup-password.sh
- tokens/package.json
- SiteFooter.tsx
- Hall.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- DieCard.tsx
- [locale]/menu/page.tsx
- games.ts
- passes.ts
- @payloadcms/db-postgres
- instagram-avatar.cjs
- boot.ts
- ProfileHome.tsx
- pwa.ts
- find.ts
- AGENTS.md
- SeasonFeature.tsx
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- demo-voices.ts
- members/collections.ts
- [locale]/games/page.tsx
- SignboardRoom.tsx
- install.sh
- WaysTable.tsx
- @playwright/test
- engine/page.tsx
- Architecture doc
- Hall.ts
- site.ts
- fonts.ts
- ShelvesView
- points/actions.ts
- getStaff
- instagram-avatar-genz.cjs
- [locale]/layout.tsx
- sfx.ts
- payload.config.ts
- [locale]/layout.tsx
- install-git-hooks.sh
- inkCenter.ts
- import-music.ts
- cdn-mode.sh
- engine-setup.sh
- jalali.ts
- HomeInstall.tsx
- codes.ts
- Voices.ts
- theme.ts
- cardCode.ts
- useHall.ts
- holds
- demo-meals.ts
- shot.mjs
- Morning daily job (archive board, expire sold-out, roll up stats)
- InstagramShelf.tsx
- persianText.ts
- MenuDesk
- react
- Never invent café facts (prices, address, hours)
- instagram.ts
- migrations/index.ts
- tokens/src/index.ts
- serverErrors.ts
- scripts
- RecordFlow.tsx
- members.spec.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 212 edges
2. `toFaDigits()` - 148 edges
3. `next` - 141 edges
4. `react` - 123 edges
5. `actor()` - 78 edges
6. `faNum()` - 77 edges
7. `say()` - 73 edges
8. `@payloadcms/db-postgres` - 52 edges
9. `logRoom()` - 49 edges
10. `payload` - 47 edges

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

## Communities (194 total, 49 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.08
Nodes (47): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+39 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (47): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+39 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.07
Nodes (54): formatDuration(), len(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details (+46 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.08
Nodes (38): envFile, [model = 'gemini-3.8-flash-tts', voice = 'Zephyr'], ones, out, root, tables(), takes, tens (+30 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (44): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction(), TONES (+36 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (33): dynamic, POST(), isTaken(), renewCode(), withCardCode(), withNumber(), codeHashOf(), CodeResult (+25 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.11
Nodes (55): getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+47 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (28): ArticlePage(), authorLd(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN (+20 more)

### Community 8 - "react"
Cohesion: 0.07
Nodes (44): announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CharacterFace(), ErrorLine(), ERRORS (+36 more)

### Community 9 - "security.ts"
Cohesion: 0.13
Nodes (25): dynamic, POST(), dynamic, POST(), dynamic, GET(), PURPOSES, AudioContainer (+17 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+17 more)

### Community 11 - "HallView.tsx"
Cohesion: 0.16
Nodes (20): centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO(), MarkX() (+12 more)

### Community 12 - "server-only"
Cohesion: 0.12
Nodes (31): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+23 more)

### Community 13 - "about/page.tsx"
Cohesion: 0.33
Nodes (6): AboutPage(), generateMetadata(), revalidate, DAY_FA, OpeningHours(), getSiteSettings

### Community 14 - "TableRoom.tsx"
Cohesion: 0.13
Nodes (30): useToast(), blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), setCallDutyAction() (+22 more)

### Community 15 - "payload"
Cohesion: 0.16
Nodes (16): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+8 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (19): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+11 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.07
Nodes (47): dynamic, metadata, MusicPage(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block (+39 more)

### Community 19 - "src/constants.ts"
Cohesion: 0.09
Nodes (39): metadata, NotFound(), flush(), flushTrack(), getSource(), optedOut(), queue, sessionId() (+31 more)

### Community 20 - "notes.ts"
Cohesion: 0.10
Nodes (33): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+25 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.23
Nodes (10): HarborHero(), HERO_ART, Daypart, daypartNow(), DAYPARTS, cx(), Key(), MenuKey() (+2 more)

### Community 22 - "Surveys.ts"
Cohesion: 0.18
Nodes (10): formatSlug(), slugField(), MenuCategories, EMBLEMS, FOLLOW_INK, common, options, questionBlocks (+2 more)

### Community 23 - "[locale]/page.tsx"
Cohesion: 0.19
Nodes (10): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, getRecords(), HomeFlow(), Slotted, SpotlightWall() (+2 more)

### Community 24 - "games/package.json"
Cohesion: 0.07
Nodes (27): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+19 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (37): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing() (+29 more)

### Community 26 - "apps_web_src_payload_types"
Cohesion: 0.15
Nodes (27): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+19 more)

### Community 27 - "card.ts"
Cohesion: 0.07
Nodes (74): daysBetween(), tehranDate(), Doc, getPointsBoard(), PointsBoard, activityOf(), Drizzle, faceDay() (+66 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (33): Steam(), useDragRail(), DISC_ART, ITEM_ART, TAG_LABEL, ArrowIcon(), CheckIcon(), CupTile() (+25 more)

### Community 29 - "MenuExperience.tsx"
Cohesion: 0.10
Nodes (31): DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MenuExperience(), MoodGlyph(), reduced() (+23 more)

### Community 30 - "formatPrice"
Cohesion: 0.16
Nodes (27): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+19 more)

### Community 31 - "Hall.ts"
Cohesion: 0.19
Nodes (7): Dooz, DoozPlayer, canPlay(), isFull(), LINES, Mark, winningLine()

### Community 32 - "ref_path"
Cohesion: 0.07
Nodes (17): DRAWN, vite-tsconfig-paths, brand, fs, out, path, sharp, waves (+9 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (12): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+4 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 36 - "reports/data.ts"
Cohesion: 0.14
Nodes (21): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), Bar(), fa(), MOOD_FA (+13 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "counter/layout.tsx"
Cohesion: 0.18
Nodes (15): CounterLayout(), metadata, viewport, swUrl(), AppFeel(), isWords(), KeyMagnet(), busy() (+7 more)

### Community 39 - "Shell.tsx"
Cohesion: 0.10
Nodes (35): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+27 more)

### Community 40 - "menu/queries.ts"
Cohesion: 0.12
Nodes (23): ChoiceGroupVM, Menu, DietTag, Ink, Meal, MealNow, isSoldOut(), MenuCategoryVM (+15 more)

### Community 41 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (19): dynamic, POST(), LIMIT_SCALE, ANALYTICS_EVENTS, QuestionShape, analyticsEventSchema, answerValueSchema, GuestNameInput (+11 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.19
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "counter/actions.ts"
Cohesion: 0.10
Nodes (29): dynamic, MePage(), metadata, LoginResult, PasswordResult, photoIdOf(), removePhotoAction(), setPhotoAction() (+21 more)

### Community 44 - "tags.ts"
Cohesion: 0.13
Nodes (26): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), single() (+18 more)

### Community 45 - "FlavorMap.tsx"
Cohesion: 0.11
Nodes (19): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+11 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (54): faMoney(), Toast, Desk, DeskCategory, DeskItem, DeskShelf, Dropdown(), Option (+46 more)

### Community 47 - "faNum"
Cohesion: 0.12
Nodes (20): Board, BoardCategory, BoardItem, BoardShelf, AnnounceSheet(), Entry, Group, IDEAS (+12 more)

### Community 48 - "getMenu"
Cohesion: 0.27
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 49 - "session.ts"
Cohesion: 0.10
Nodes (29): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, PersonVM (+21 more)

### Community 50 - "next"
Cohesion: 0.07
Nodes (52): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+44 more)

### Community 51 - "ShopWindow.tsx"
Cohesion: 0.13
Nodes (19): Window, glide(), PageMap(), Part, sectionLabel(), Status, FIELDS, Picker() (+11 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "HomeInstall.tsx"
Cohesion: 0.27
Nodes (7): LABEL, InstallPrompt, InstallState, subs, subscribe(), tell(), useInstall()

### Community 55 - "menu/constants.ts"
Cohesion: 0.13
Nodes (15): NEW, Bean(), Cube(), ING, TasteMeter(), DIET_TAGS, HOUR_RE, Ingredient (+7 more)

### Community 56 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 57 - "counter/actions.ts"
Cohesion: 0.13
Nodes (37): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), logoutAction() (+29 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.20
Nodes (16): «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+8 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "sameOrigin"
Cohesion: 0.20
Nodes (12): dynamic, MISSES, POST(), dynamic, POST(), dynamic, MISSES, POST() (+4 more)

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (25): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+17 more)

### Community 62 - "EngineRoom.tsx"
Cohesion: 0.15
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

### Community 63 - "tehranDate"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "PhoneCorner.tsx"
Cohesion: 0.08
Nodes (48): relativeUrl(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+40 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Users.ts"
Cohesion: 0.16
Nodes (11): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit, Posts (+3 more)

### Community 67 - "home/data.ts"
Cohesion: 0.12
Nodes (36): addMonths(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), monthsRange(), toJalali(), getShelf(), idOf() (+28 more)

### Community 68 - "read.mjs"
Cohesion: 0.17
Nodes (12): { chromium, devices }, captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main() (+4 more)

### Community 69 - "TabSettings"
Cohesion: 0.18
Nodes (12): setChoice(), save(), sendProfile(), ModeRow(), pick(), NameRow(), close(), keep() (+4 more)

### Community 70 - "calls.ts"
Cohesion: 0.05
Nodes (59): dynamic, GET(), ago(), CallAlerts(), sleep(), Voice, Drizzle, getTables() (+51 more)

### Community 71 - "menu/[slug]/page.tsx"
Cohesion: 0.37
Nodes (11): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, ItemPage(), findItem(), itemPath(), MEAL_LABEL (+3 more)

### Community 72 - "members/me/route.ts"
Cohesion: 0.15
Nodes (23): DELETE(), dynamic, GET(), PATCH(), POST(), downsample(), dynamic, maxDuration (+15 more)

### Community 73 - "README.md"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 74 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "Composer.tsx"
Cohesion: 0.09
Nodes (37): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+29 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.07
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "json"
Cohesion: 0.16
Nodes (23): dynamic, GET(), dynamic, POST(), dynamic, GET(), dynamic, POST() (+15 more)

### Community 80 - "Tapes.tsx"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "surveys/queries.ts"
Cohesion: 0.20
Nodes (12): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+4 more)

### Community 83 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 84 - "jsonld.tsx"
Cohesion: 0.09
Nodes (23): GET(), revalidate, GET(), revalidate, metadata, revalidate, cafeJsonLd(), CITY_NAMES (+15 more)

### Community 85 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "engine/sections.ts"
Cohesion: 0.17
Nodes (16): manifest(), CounterMode, GUEST_MODES, GuestMode, MODE_LABEL, Modes, SECTION_BY_ID, SectionId (+8 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SiteFooter.tsx"
Cohesion: 0.24
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 91 - "Hall.ts"
Cohesion: 0.27
Nodes (3): clear(), Guest, Hall

### Community 93 - "SectionGate.tsx"
Cohesion: 0.20
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "DieCard.tsx"
Cohesion: 0.26
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 96 - "[locale]/menu/page.tsx"
Cohesion: 0.10
Nodes (31): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+23 more)

### Community 97 - "games.ts"
Cohesion: 0.15
Nodes (15): claim(), Door(), go(), ERRORS, GuestPass, AVATARS, AvatarSlug, GAMES (+7 more)

### Community 98 - "passes.ts"
Cohesion: 0.18
Nodes (18): dynamic, POST(), dynamic, GET(), cleanFa(), Claim, claimPass(), currentPass() (+10 more)

### Community 100 - "instagram-avatar.cjs"
Cohesion: 0.29
Nodes (7): fs, out(), reach(), sharp, svg(), T, whale()

### Community 101 - "boot.ts"
Cohesion: 0.19
Nodes (20): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), DEFAULT_MODES, Section, device() (+12 more)

### Community 102 - "ProfileHome.tsx"
Cohesion: 0.07
Nodes (56): Loading(), toFaDigits(), HOURS, LedgerLine, TimelineItem, CardFront(), Ceremony(), story() (+48 more)

### Community 103 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 104 - "find.ts"
Cohesion: 0.11
Nodes (23): ARABIC_TO_PERSIAN, formatDayMonth(), jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), searchKey() (+15 more)

### Community 107 - "SeasonFeature.tsx"
Cohesion: 0.25
Nodes (13): Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two() (+5 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.14
Nodes (19): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+11 more)

### Community 110 - "demo-voices.ts"
Cohesion: 0.38
Nodes (6): Demo, DEMOS, dirname, hum(), ref(), run()

### Community 111 - "members/collections.ts"
Cohesion: 0.17
Nodes (10): CardRulesGlobal, group, MemberCodes, memberCollections, MemberPhotos, MemberPoints, MemberPrintRequests, Members (+2 more)

### Community 112 - "[locale]/games/page.tsx"
Cohesion: 0.23
Nodes (10): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+2 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 116 - "WaysTable.tsx"
Cohesion: 0.11
Nodes (27): FirstAsk(), HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS (+19 more)

### Community 117 - "@playwright/test"
Cohesion: 0.07
Nodes (14): pages, stamp, OWNED, codes, phone(), tag, adminApi(), BASE (+6 more)

### Community 118 - "engine/page.tsx"
Cohesion: 0.11
Nodes (24): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+16 more)

### Community 119 - "Architecture doc"
Cohesion: 0.22
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 120 - "Hall.ts"
Cohesion: 0.11
Nodes (22): port, server, DoozState, PlayerT, Seat, GuestT, HALL_CHANNEL, HallNotice (+14 more)

### Community 121 - "site.ts"
Cohesion: 0.21
Nodes (13): robots(), everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap() (+5 more)

### Community 122 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 123 - "ShelvesView"
Cohesion: 0.33
Nodes (6): fresh(), newOption(), ShelvesView(), pick(), remove(), save()

### Community 124 - "points/actions.ts"
Cohesion: 0.10
Nodes (40): formatNumber(), Sheet(), cardOf(), findCardAction(), FoundCard, MemberDoc, renewCardAction(), RULE_LIMITS (+32 more)

### Community 125 - "getStaff"
Cohesion: 0.47
Nodes (5): dynamic, LoginPage(), metadata, safeNext(), getStaff

### Community 126 - "instagram-avatar-genz.cjs"
Cohesion: 0.20
Nodes (7): { chromium }, designs, fluke(), flukeMark(), fs, subs, T

### Community 127 - "[locale]/layout.tsx"
Cohesion: 0.14
Nodes (16): generateMetadata(), SiteLayout(), viewport, isLocale(), websiteJsonLd(), OG_IMAGE, ErrorWatch(), KEPT (+8 more)

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "payload.config.ts"
Cohesion: 0.08
Nodes (25): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+17 more)

### Community 130 - "[locale]/layout.tsx"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 132 - "inkCenter.ts"
Cohesion: 0.24
Nodes (13): Fit, inkOf(), boxOf(), centerInk(), inkBox(), inkWorker(), inWorker(), keep() (+5 more)

### Community 133 - "import-music.ts"
Cohesion: 0.17
Nodes (10): ctx(), dirname, run(), sleeveImage(), MUSIC, call(), created, photoFile (+2 more)

### Community 137 - "jalali.ts"
Cohesion: 0.34
Nodes (13): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+5 more)

### Community 138 - "HomeInstall.tsx"
Cohesion: 0.47
Nodes (4): tehranDayLine(), clock(), HomeInstall(), INSIDE

### Community 139 - "codes.ts"
Cohesion: 0.24
Nodes (10): deviceOf(), dynamic, POST(), cachedStates(), forgetTableCodes(), keepStates(), attribute(), tableStates() (+2 more)

### Community 140 - "Voices.ts"
Cohesion: 0.12
Nodes (15): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), syncPhoto(), Voices, PUBLIC_STATUSES (+7 more)

### Community 142 - "theme.ts"
Cohesion: 0.25
Nodes (8): applyMode(), MODE_BAR, MODE_CHOICES, MODE_KEY, MODE_SCRIPT, ModeChoice, resolve(), ThemeMode()

### Community 143 - "cardCode.ts"
Cohesion: 0.36
Nodes (9): up(), CardFields, cardCodeKey(), issueCardCode(), newCardCode(), openCardCode(), sealCardCode(), sealKey() (+1 more)

### Community 144 - "useHall.ts"
Cohesion: 0.21
Nodes (10): Invite, Closed, Invite, Line, Outgoing, Table, toList(), connect() (+2 more)

### Community 146 - "holds"
Cohesion: 0.12
Nodes (21): isStaff(), publishedOrStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter() (+13 more)

### Community 150 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 151 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 152 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 153 - "MenuDesk"
Cohesion: 0.11
Nodes (19): roomScrollBack(), roomScrollTo(), roomScrollY(), blank(), Has(), hourFa(), mealHours(), MenuDesk() (+11 more)

### Community 154 - "react"
Cohesion: 0.20
Nodes (3): fmt, yearFmt, react

### Community 156 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 158 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 166 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 173 - "RecordFlow.tsx"
Cohesion: 0.11
Nodes (19): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+11 more)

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
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1201 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **49 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Stats.tsx`, `Gramophone.tsx`, `[locale]/layout.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `react`, `security.ts`, `server-only`, `about/page.tsx`, `TableRoom.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `notes.ts`, `[locale]/page.tsx`, `[locale]/page.tsx`, `InstagramShelf.tsx`, `apps_web_src_payload_types`, `react`, `ItemSheet.tsx`, `MenuExperience.tsx`, `formatPrice`, `serverErrors.ts`, `counter/layout.tsx`, `Shell.tsx`, `contracts/src/index.ts`, `counter/actions.ts`, `RecordFlow.tsx`, `MenuDesk.tsx`, `FlavorMap.tsx`, `getMenu`, `session.ts`, `ShopWindow.tsx`, `PhoneCorner.tsx`, `counter/actions.ts`, `web/package.json`, `EngineRoom.tsx`, `tehranDate`, `PhoneCorner.tsx`, `menu/[slug]/page.tsx`, `members/me/route.ts`, `Composer.tsx`, `next.config.ts`, `surveys/queries.ts`, `jsonld.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `engine/sections.ts`, `SiteFooter.tsx`, `SectionGate.tsx`, `DieCard.tsx`, `[locale]/menu/page.tsx`, `passes.ts`, `boot.ts`, `ProfileHome.tsx`, `SeasonFeature.tsx`, `[locale]/games/page.tsx`, `WaysTable.tsx`, `engine/page.tsx`, `site.ts`, `fonts.ts`, `points/actions.ts`, `getStaff`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.229) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Stats.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08470588235294117 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Stats.tsx`, `Gramophone.tsx`, `[locale]/layout.tsx`, `Booth.tsx`, `MusicRoom.tsx`, `journal/[slug]/page.tsx`, `react`, `HomeInstall.tsx`, `HallView.tsx`, `server-only`, `TableRoom.tsx`, `theme.ts`, `useHall.ts`, `WritingDesk.tsx`, `src/constants.ts`, `notes.ts`, `[locale]/page.tsx`, `[locale]/page.tsx`, `PricesRoom.tsx`, `ItemSheet.tsx`, `MenuExperience.tsx`, `formatPrice`, `reports/data.ts`, `counter/layout.tsx`, `Shell.tsx`, `menu/queries.ts`, `trayStore.ts`, `counter/actions.ts`, `FlavorMap.tsx`, `MenuDesk.tsx`, `faNum`, `RecordFlow.tsx`, `session.ts`, `ShopWindow.tsx`, `HomeInstall.tsx`, `PhoneCorner.tsx`, `counter/actions.ts`, `web/package.json`, `EngineRoom.tsx`, `PhoneCorner.tsx`, `calls.ts`, `menu/[slug]/page.tsx`, `Composer.tsx`, `Insights.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `DieCard.tsx`, `[locale]/menu/page.tsx`, `games.ts`, `ProfileHome.tsx`, `SeasonFeature.tsx`, `SignboardRoom.tsx`, `WaysTable.tsx`, `engine/page.tsx`, `points/actions.ts`, `[locale]/layout.tsx`?**
  _High betweenness centrality (0.143) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08888888888888889 - nodes in this community are weakly interconnected._
- **Why does `@payloadcms/db-postgres` connect `@payloadcms/db-postgres` to `Stats.tsx`, `payload.config.ts`, `cardCode.ts`, `20261006_192307_v12_voice_moods.ts`, `20260929_223055_initial.ts`, `card.ts`, `migrations/index.ts`, `20261001_224607_v3_staff_keys.ts`, `20261002_131854_v4_counter_rooms.ts`, `20261003_204607_v5_seasonal_items.ts`, `20261003_212156_v6_home_sections.ts`, `20261004_151351_v7_voice_photos.ts`, `20261004_164725_v8_staff_photos.ts`, `ref_path`, `20261004_191816_v9_menu_meals.ts`, `20261005_022113_v10_about_faq.ts`, `20261006_065057_v11_web_vitals.ts`, `20261007_004153_v14_menu_choices.ts`, `20261013_041521_v16_staff_notes.ts`, `20261013_041522_v17_tasks_key.ts`, `20261013_055625_v19_watch_events.ts`, `20261016_150125_v20_voice_listens.ts`, `20261017_080213_v21_home_instagram.ts`, `20261017_221037_v22_instagram_abicafebar.ts`, `20261031_015029_v26a_cup_ingredients.ts`, `20261101_002200_v27_cafe_tables.ts`, `20261102_233138_v28a_drink_ingredients.ts`, `20261108_142916_v30_member_points.ts`, `menu/constants.ts`, `20261108_142917_v30a_points_key.ts`, `20261013_053221_v18_engine_room.ts`, `20261017_162618_v22_track_duration.ts`, `20261031_015100_v26_cup_layers.ts`, `20261108_151803_v31_member_links.ts`, `web/package.json`, `20261020_225353_v23_card_skins.ts`, `20261028_010023_v24_voice_photo_shown.ts`, `20261029_115200_v25a_menu_emblems_tags.ts`, `20261108_173557_v34_urgent_call.ts`, `20261109_172630_v36_card_missions.ts`, `20261109_175952_member_theme.ts`, `calls.ts`, `Insights.tsx`, `seed.ts`, `engine/page.tsx`?**
  _High betweenness centrality (0.102) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._