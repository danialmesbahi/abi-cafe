# Graph Report - Abi Cafe  (2026-11-08)

## Corpus Check
- 563 files · ~340,804 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 94 file(s) not represented in the graph (top: .css 81, (none) 8, .example 2)

## Summary
- 3643 nodes · 10382 edges · 189 communities (148 shown, 41 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 115 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `1e7c711b`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- site.ts
- Gramophone.tsx
- Booth.tsx
- instagramFeed.ts
- MusicRoom.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- realMenu.data.ts
- ranks.ts
- dependencies
- games.ts
- server-only
- Posts.ts
- TableRoom.tsx
- counter/actions.ts
- compilerOptions
- PageLoading.tsx
- journal/data.ts
- MyCard.tsx
- counter/page.tsx
- [locale]/page.tsx
- Surveys.ts
- MenuExperience.tsx
- games/package.json
- persian.ts
- [slug]/page/[n]/page.tsx
- contracts/src/index.ts
- ItemSheet.tsx
- points/actions.ts
- formatPrice
- Hall.ts
- ref_path
- CLAUDE.md (project instructions for Claude)
- scripts
- PhoneCorner.tsx
- Stats.tsx
- instagramFeed.ts
- [locale]/layout.tsx
- SurveyResults.tsx
- Tapes.tsx
- views.tsx
- trayStore.ts
- apps_web_src_modules_counter_components_counter_module
- passes.ts
- RecordFlow.tsx
- MenuDesk.tsx
- faNum
- state.ts
- Options.tsx
- next
- toFaDigits
- contracts/package.json
- compilerOptions
- EngineRoom.tsx
- security.ts
- menu/queries.ts
- tags.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- 20261031_015100_v26_cup_layers.ts
- home/data.ts
- web/package.json
- WaysTable.tsx
- tehranDate
- surveys/data.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Rail.tsx
- ShopWindow.tsx
- Voices.ts
- engine/sections.ts
- [locale]/menu/page.tsx
- instagram.ts
- pwa.ts
- tasks/actions.ts
- qr.ts
- update.sh
- faNum
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- payload.config.ts
- Tapes.tsx
- next.config.ts
- menu/queries.ts
- اتاق‌ها (staff rooms, one per door)
- jalali.ts
- SailNav.tsx
- (payload)/layout.tsx
- route.tsx
- setup-password.sh
- tokens/package.json
- SailNav.tsx
- Hall.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- keys.ts
- tehran.ts
- GamesApp.tsx
- instagram-avatar.cjs
- find.ts
- [locale]/layout.tsx
- read.mjs
- Dooz
- config.ts
- AGENTS.md
- menu/[slug]/page.tsx
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- watch.ts
- og
- devDependencies
- SignboardRoom.tsx
- install.sh
- InstagramShelf.tsx
- @playwright/test
- Users.ts
- Architecture doc
- scripts
- reports/data.ts
- react
- card.ts
- CardHome.tsx
- instagram-avatar-genz.cjs
- KeyBoard.tsx
- sfx.ts
- access.ts
- WritingDesk.tsx
- install-git-hooks.sh
- inkCenter.ts
- games/actions.ts
- cdn-mode.sh
- engine-setup.sh
- Morning daily job (archive board, expire sold-out, roll up stats)
- holds
- scripts
- Never invent café facts (prices, address, hours)
- tokens/src/index.ts
- migrations/index.ts
- @payloadcms/db-postgres
- import-music.ts
- persian.ts
- members/collections.ts
- SurveyDesk.tsx
- site.ts
- boot.ts
- persianText.ts
- RichText.tsx
- serverErrors.ts
- StaffNotes.ts
- HourPicks.tsx
- sitemap.ts
- tasks/actions.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- dependencies
- PhoneDesk.tsx
- phone.cjs
- demo-voices.ts
- SeasonLayer.tsx
- SheetSwipe.tsx
- demo-meals.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 189 edges
2. `next` - 141 edges
3. `toFaDigits()` - 127 edges
4. `react` - 113 edges
5. `faNum()` - 77 edges
6. `actor()` - 74 edges
7. `say()` - 69 edges
8. `payload` - 46 edges
9. `logRoom()` - 46 edges
10. `@payloadcms/db-postgres` - 44 edges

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

## Communities (189 total, 41 thin omitted)

### Community 0 - "site.ts"
Cohesion: 0.15
Nodes (15): GET(), revalidate, GET(), revalidate, CITY_NAMES, DAY_MAP, NOT_TO_CONFUSE, SITE_ID (+7 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.07
Nodes (55): formatDuration(), decideVoiceAction(), STATUSES, voiceDetailsAction(), voicePhotoShownAction(), voiceWordsAction(), RATES, useAudio() (+47 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.12
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.09
Nodes (40): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction() (+32 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (31): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar (+23 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.09
Nodes (68): getPayloadClient, revokePassAction(), deleteStoryAction(), saveStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+60 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.15
Nodes (19): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar() (+11 more)

### Community 8 - "realMenu.data.ts"
Cohesion: 0.09
Nodes (24): NEW, Bean(), Cube(), CupDiagram(), ING, TasteMeter(), DietTag, Emblem (+16 more)

### Community 9 - "ranks.ts"
Cohesion: 0.22
Nodes (19): daysBetween(), fromJalali(), passFor(), passCode(), passMatches(), passSecondsLeft(), passWindow(), addDays() (+11 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+17 more)

### Community 11 - "games.ts"
Cohesion: 0.09
Nodes (37): GuestT, HALL_CHANNEL, HallNotice, HallState, Invite, centre(), DoozState, DoozTable() (+29 more)

### Community 12 - "server-only"
Cohesion: 0.17
Nodes (17): at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip(), QrGlyph(), Showcase() (+9 more)

### Community 13 - "Posts.ts"
Cohesion: 0.20
Nodes (9): articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit, Posts (+1 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.15
Nodes (19): CopyGlyph(), dayOf(), Dossier(), block(), rename(), Filter, FILTERS, icon (+11 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.16
Nodes (27): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+19 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 18 - "journal/data.ts"
Cohesion: 0.15
Nodes (20): LAYOUTS, openStoryAction(), Story, Block, blockNode(), el(), FigureImage, imageOf() (+12 more)

### Community 19 - "MyCard.tsx"
Cohesion: 0.08
Nodes (34): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+26 more)

### Community 20 - "counter/page.tsx"
Cohesion: 0.10
Nodes (27): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+19 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (19): HomePage(), revalidate, SeasonFeature(), EMBLEM_ART, HarborHero(), HERO_ART, HomeFlow(), Slotted (+11 more)

### Community 22 - "Surveys.ts"
Cohesion: 0.16
Nodes (11): formatSlug(), slugField(), MenuCategories, EMBLEMS, MEALS, FOLLOW_INK, common, options (+3 more)

### Community 23 - "MenuExperience.tsx"
Cohesion: 0.07
Nodes (48): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+40 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "persian.ts"
Cohesion: 0.10
Nodes (34): PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices, roundTo() (+26 more)

### Community 26 - "[slug]/page/[n]/page.tsx"
Cohesion: 0.19
Nodes (20): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, JournalPage() (+12 more)

### Community 27 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (27): token(), until(), wait(), deviceOf(), dynamic, POST(), attribute(), states (+19 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (34): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), flagOf(), ING, ItemSheet() (+26 more)

### Community 29 - "points/actions.ts"
Cohesion: 0.19
Nodes (18): cardOf(), findCardAction(), FoundCard, MemberDoc, RULE_LIMITS, slotClash(), stampAction(), PointsBoard (+10 more)

### Community 30 - "formatPrice"
Cohesion: 0.17
Nodes (26): formatPrice(), lockScroll(), unlockScroll(), ChoiceGroupVM, ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable (+18 more)

### Community 31 - "Hall.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "ref_path"
Cohesion: 0.07
Nodes (17): DRAWN, vite-tsconfig-paths, brand, fs, out, path, sharp, waves (+9 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.15
Nodes (14): CLAUDE.md (project instructions for Claude), docker-compose.yml (local infra), SeaweedFS S3 gateway service (:8333), S3-compatible object storage for images/audio (access-checked voice file route), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+6 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (28): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+20 more)

### Community 36 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "[locale]/layout.tsx"
Cohesion: 0.16
Nodes (15): generateMetadata(), SiteLayout(), viewport, isLocale(), cafeJsonLd(), websiteJsonLd(), ErrorWatch(), KEPT (+7 more)

### Community 39 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 40 - "Tapes.tsx"
Cohesion: 0.11
Nodes (35): Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, Stage(), nameOf() (+27 more)

### Community 41 - "views.tsx"
Cohesion: 0.16
Nodes (18): Desk, DeskCategory, DeskItem, TimePick(), BadgesView(), clamp(), Drag, FlavorView() (+10 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.13
Nodes (25): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, closeIcon (+17 more)

### Community 43 - "apps_web_src_modules_counter_components_counter_module"
Cohesion: 0.19
Nodes (13): Eye(), JsFlag(), PenIcon(), LockIcon(), NewLockIcon(), NightField(), PasswordInput(), PersonIcon() (+5 more)

### Community 44 - "passes.ts"
Cohesion: 0.15
Nodes (20): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+12 more)

### Community 45 - "RecordFlow.tsx"
Cohesion: 0.07
Nodes (45): metadata, NotFound(), metadata, RecordPage(), flush(), flushTrack(), getSource(), optedOut() (+37 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (46): roomScrollBack(), roomScrollTo(), roomScrollY(), DeskShelf, Dropdown(), Option, usePhone(), blank() (+38 more)

### Community 47 - "faNum"
Cohesion: 0.10
Nodes (28): Body(), ForYou(), faNum(), useToast(), remove(), Kind, NoteIcon(), TaskIcon() (+20 more)

### Community 48 - "state.ts"
Cohesion: 0.23
Nodes (12): sectionOfPath(), guestMode(), guestModeNow(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders() (+4 more)

### Community 49 - "Options.tsx"
Cohesion: 0.12
Nodes (48): dynamic, metadata, ProfileLabPage(), OptionA(), OptionB(), OptionC(), OptionD(), Pass (+40 more)

### Community 50 - "next"
Cohesion: 0.09
Nodes (50): dynamic, GamesRoom(), metadata, dynamic, JournalRoom(), metadata, dynamic, MenuRoom() (+42 more)

### Community 51 - "toFaDigits"
Cohesion: 0.11
Nodes (28): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), toFaDigits() (+20 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (20): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+12 more)

### Community 55 - "security.ts"
Cohesion: 0.11
Nodes (47): dynamic, MISSES, POST(), dynamic, POST(), DELETE(), dynamic, GET() (+39 more)

### Community 56 - "menu/queries.ts"
Cohesion: 0.18
Nodes (14): SkinPicker(), INKS, categorySkin(), FOLLOW_CATEGORY, INK_SKIN, isSkin(), itemSkin(), Skin (+6 more)

### Community 57 - "tags.ts"
Cohesion: 0.13
Nodes (28): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), readFile() (+20 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "home/data.ts"
Cohesion: 0.14
Nodes (28): addMonths(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), monthsRange(), toJalali(), fa(), LENGTHS (+20 more)

### Community 61 - "web/package.json"
Cohesion: 0.08
Nodes (23): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+15 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.15
Nodes (20): FirstAsk(), HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS (+12 more)

### Community 63 - "tehranDate"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "surveys/data.ts"
Cohesion: 0.17
Nodes (18): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+10 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Rail.tsx"
Cohesion: 0.14
Nodes (22): dynamic, LoginPage(), metadata, safeNext(), badgesAction(), BadgeContext, Badges, FrameGate() (+14 more)

### Community 67 - "ShopWindow.tsx"
Cohesion: 0.14
Nodes (26): dynamic, HomeRoom(), metadata, saveWindowAction(), getShelf(), idOf(), Pick, SeasonSheet (+18 more)

### Community 68 - "Voices.ts"
Cohesion: 0.12
Nodes (16): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+8 more)

### Community 69 - "engine/sections.ts"
Cohesion: 0.19
Nodes (19): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), CounterMode, DEFAULT_MODES, GUEST_MODES (+11 more)

### Community 70 - "[locale]/menu/page.tsx"
Cohesion: 0.26
Nodes (10): MEAL_LABEL, MenuPage(), revalidate, itemsInText(), mentions(), Named, storiesForItems(), StoryLink (+2 more)

### Community 71 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 72 - "pwa.ts"
Cohesion: 0.28
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 73 - "tasks/actions.ts"
Cohesion: 0.18
Nodes (11): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod), کار تیمی (Team workflow guide) (+3 more)

### Community 74 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "faNum"
Cohesion: 0.14
Nodes (22): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), save(), dayOf() (+14 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.10
Nodes (15): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+7 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "payload.config.ts"
Cohesion: 0.11
Nodes (18): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+10 more)

### Community 80 - "Tapes.tsx"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "menu/queries.ts"
Cohesion: 0.12
Nodes (26): asMedia(), MediaLike, ORIGIN, relativeUrl(), DeskImage, getDesk(), toDeskImage(), CrateRecord (+18 more)

### Community 83 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.17
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 84 - "jalali.ts"
Cohesion: 0.39
Nodes (11): BREAKS, d2g(), d2j(), div(), g2d(), isLeapJalali(), j2d(), jalCal() (+3 more)

### Community 85 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "route.tsx"
Cohesion: 0.16
Nodes (16): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+8 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SailNav.tsx"
Cohesion: 0.23
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 91 - "Hall.ts"
Cohesion: 0.23
Nodes (4): clear(), Guest, Hall, GuestClaims

### Community 93 - "SectionGate.tsx"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "keys.ts"
Cohesion: 0.11
Nodes (25): ClosedRoom(), dynamic, metadata, dynamic, MePage(), metadata, NameEditor(), Door (+17 more)

### Community 96 - "tehran.ts"
Cohesion: 0.18
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 98 - "GamesApp.tsx"
Cohesion: 0.15
Nodes (16): JoinPage(), metadata, dynamic, GamesPage(), metadata, gamesUrl(), claim(), Door() (+8 more)

### Community 99 - "instagram-avatar.cjs"
Cohesion: 0.29
Nodes (7): fs, out(), reach(), sharp, svg(), T, whale()

### Community 100 - "find.ts"
Cohesion: 0.13
Nodes (21): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Findable, findVoices() (+13 more)

### Community 101 - "[locale]/layout.tsx"
Cohesion: 0.13
Nodes (17): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+9 more)

### Community 102 - "read.mjs"
Cohesion: 0.19
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 104 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 107 - "menu/[slug]/page.tsx"
Cohesion: 0.18
Nodes (18): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, ItemPage(), TAG_LABEL, findItem(), itemPath() (+10 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.14
Nodes (19): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+11 more)

### Community 110 - "watch.ts"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 111 - "og"
Cohesion: 0.13
Nodes (18): AboutPage(), generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), metadata (+10 more)

### Community 112 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 116 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 117 - "@playwright/test"
Cohesion: 0.07
Nodes (17): [path = '/', name = 'page'], pages, stamp, OWNED, codes, tag, adminApi(), BASE (+9 more)

### Community 118 - "Users.ts"
Cohesion: 0.18
Nodes (12): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+4 more)

### Community 119 - "Architecture doc"
Cohesion: 0.18
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 121 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 122 - "reports/data.ts"
Cohesion: 0.12
Nodes (22): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+14 more)

### Community 123 - "react"
Cohesion: 0.10
Nodes (19): ExitIcon(), Leave(), LogoutKey(), faMoney(), Sheet(), Toast, useDialog(), QUARTERS (+11 more)

### Community 124 - "card.ts"
Cohesion: 0.15
Nodes (22): CardFields, Drizzle, Found, grantSig(), isLive(), isTaken(), LedgerDoc, ledgerOf() (+14 more)

### Community 125 - "CardHome.tsx"
Cohesion: 0.12
Nodes (14): LedgerLine, Pass, CardFront(), CardHome(), fa(), lineDay, REASON, sinceMonth (+6 more)

### Community 126 - "instagram-avatar-genz.cjs"
Cohesion: 0.20
Nodes (7): { chromium }, designs, fluke(), flukeMark(), fs, subs, T

### Community 127 - "KeyBoard.tsx"
Cohesion: 0.20
Nodes (18): dynamic, KeysPage(), metadata, Face(), KeyBoard(), label(), NewPersonSheet(), ordered() (+10 more)

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "access.ts"
Cohesion: 0.11
Nodes (24): guardFields(), pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+16 more)

### Community 130 - "WritingDesk.tsx"
Cohesion: 0.19
Nodes (17): blank(), BlockView(), dayOf(), domToRuns(), Editable(), Editor(), insertAfter(), save() (+9 more)

### Community 132 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 133 - "games/actions.ts"
Cohesion: 0.24
Nodes (14): SECURE_COOKIES, issuePassesAction(), replacePassAction(), PassDoc, Ticket, ticketOf(), TicketState, joinBase() (+6 more)

### Community 137 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 138 - "holds"
Cohesion: 0.09
Nodes (33): tehranDate(), doorsFor(), fa(), tableScansSince(), waitingVoices(), Doc, getPointsBoard(), Stamp (+25 more)

### Community 139 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 144 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 149 - "import-music.ts"
Cohesion: 0.17
Nodes (10): ctx(), dirname, run(), sleeveImage(), MUSIC, call(), created, photoFile (+2 more)

### Community 151 - "persian.ts"
Cohesion: 0.21
Nodes (12): ARABIC_TO_PERSIAN, formatDayMonth(), jalaliLong, jalaliShort, normalizeFa(), numberFmt, readingMinutes(), searchKey() (+4 more)

### Community 153 - "members/collections.ts"
Cohesion: 0.15
Nodes (13): formatNumber(), CardRulesGlobal, group, hidden(), MemberCodes, memberCollections, MemberPhotos, MemberPoints (+5 more)

### Community 156 - "SurveyDesk.tsx"
Cohesion: 0.23
Nodes (12): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+4 more)

### Community 157 - "site.ts"
Cohesion: 0.28
Nodes (8): robots(), pending, pingIndexNow(), send(), absolute(), ALT_URLS, SITE_URL, twinAddress()

### Community 158 - "boot.ts"
Cohesion: 0.15
Nodes (26): logoutAction(), cookieName(), currentSessionId(), getStaff, device(), engineConfigured(), engineOwner(), engineSession() (+18 more)

### Community 160 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 161 - "RichText.tsx"
Cohesion: 0.21
Nodes (9): Embed(), parseEmbed(), Provider, BlockNode, converters(), FigureFields, GalleryFields, QAFields (+1 more)

### Community 166 - "StaffNotes.ts"
Cohesion: 0.21
Nodes (9): isStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes, NOTE_DETAIL_MAX (+1 more)

### Community 167 - "HourPicks.tsx"
Cohesion: 0.21
Nodes (7): HourGlyph(), HourPicks(), Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote()

### Community 168 - "sitemap.ts"
Cohesion: 0.29
Nodes (9): manifest(), everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap() (+1 more)

### Community 169 - "tasks/actions.ts"
Cohesion: 0.29
Nodes (9): mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput, seenNotesAction(), send() (+1 more)

### Community 170 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 171 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 173 - "PhoneDesk.tsx"
Cohesion: 0.29
Nodes (6): coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW

### Community 177 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 178 - "demo-voices.ts"
Cohesion: 0.38
Nodes (6): Demo, DEMOS, dirname, hum(), ref(), run()

### Community 179 - "SeasonLayer.tsx"
Cohesion: 0.33
Nodes (3): SeasonMini(), SeasonPiece, SEASON_LAYERS

### Community 180 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1134 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **41 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Gramophone.tsx`, `WritingDesk.tsx`, `Booth.tsx`, `MusicRoom.tsx`, `games/actions.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `members/server.ts`, `server-only`, `TableRoom.tsx`, `counter/actions.ts`, `journal/data.ts`, `MyCard.tsx`, `counter/page.tsx`, `[locale]/page.tsx`, `MenuExperience.tsx`, `[slug]/page/[n]/page.tsx`, `SurveyDesk.tsx`, `site.ts`, `points/actions.ts`, `boot.ts`, `formatPrice`, `ItemSheet.tsx`, `PhoneCorner.tsx`, `Stats.tsx`, `serverErrors.ts`, `[locale]/layout.tsx`, `HourPicks.tsx`, `sitemap.ts`, `views.tsx`, `tasks/actions.ts`, `apps_web_src_modules_counter_components_counter_module`, `passes.ts`, `RecordFlow.tsx`, `MenuDesk.tsx`, `trayStore.ts`, `Tapes.tsx`, `Options.tsx`, `state.ts`, `toFaDigits`, `EngineRoom.tsx`, `security.ts`, `error.tsx`, `[...rest]/page.tsx`, `web/package.json`, `WaysTable.tsx`, `tehranDate`, `Rail.tsx`, `ShopWindow.tsx`, `[locale]/menu/page.tsx`, `next.config.ts`, `menu/queries.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `route.tsx`, `SailNav.tsx`, `SectionGate.tsx`, `keys.ts`, `GamesApp.tsx`, `[locale]/layout.tsx`, `config.ts`, `menu/[slug]/page.tsx`, `watch.ts`, `og`, `InstagramShelf.tsx`, `react`, `CardHome.tsx`, `KeyBoard.tsx`?**
  _High betweenness centrality (0.212) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `site.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.14736842105263157 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `site.ts`, `Gramophone.tsx`, `WritingDesk.tsx`, `Booth.tsx`, `MusicRoom.tsx`, `journal/[slug]/page.tsx`, `games.ts`, `server-only`, `TableRoom.tsx`, `counter/actions.ts`, `PageLoading.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `MenuExperience.tsx`, `persian.ts`, `SurveyDesk.tsx`, `ItemSheet.tsx`, `formatPrice`, `RichText.tsx`, `PhoneCorner.tsx`, `Stats.tsx`, `[locale]/layout.tsx`, `HourPicks.tsx`, `SurveyResults.tsx`, `views.tsx`, `trayStore.ts`, `apps_web_src_modules_counter_components_counter_module`, `Tapes.tsx`, `RecordFlow.tsx`, `MenuDesk.tsx`, `faNum`, `PhoneDesk.tsx`, `Options.tsx`, `next`, `SeasonLayer.tsx`, `toFaDigits`, `SheetSwipe.tsx`, `EngineRoom.tsx`, `error.tsx`, `web/package.json`, `WaysTable.tsx`, `Rail.tsx`, `ShopWindow.tsx`, `[locale]/menu/page.tsx`, `faNum`, `Insights.tsx`, `menu/queries.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `SailNav.tsx`, `tehran.ts`, `GamesApp.tsx`, `[locale]/layout.tsx`, `config.ts`, `menu/[slug]/page.tsx`, `watch.ts`, `SignboardRoom.tsx`, `CardHome.tsx`, `KeyBoard.tsx`?**
  _High betweenness centrality (0.150) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `@payloadcms/db-postgres` connect `@payloadcms/db-postgres` to `realMenu.data.ts`, `holds`, `20261001_224607_v3_staff_keys.ts`, `20260929_223055_initial.ts`, `20260930_015645_v2_music.ts`, `migrations/index.ts`, `20261013_055625_v19_watch_events.ts`, `20261006_192307_v12_voice_moods.ts`, `20261007_015741_v15_members.ts`, `20261013_053221_v18_engine_room.ts`, `20261108_142917_v30a_points_key.ts`, `20261028_010023_v24_voice_photo_shown.ts`, `ref_path`, `20261101_002200_v27_cafe_tables.ts`, `20261101_002201_v27a_tables_key.ts`, `20261102_233138_v28a_drink_ingredients.ts`, `20261005_022113_v10_about_faq.ts`, `20261013_041521_v16_staff_notes.ts`, `20261016_150125_v20_voice_listens.ts`, `20261017_221037_v22_instagram_abicafebar.ts`, `20261003_212156_v6_home_sections.ts`, `20261004_191816_v9_menu_meals.ts`, `20261006_065057_v11_web_vitals.ts`, `20261029_115200_v25a_menu_emblems_tags.ts`, `20261031_015100_v26_cup_layers.ts`, `web/package.json`, `Blue Card guest profile (کارت آبی)`, `Insights.tsx`, `payload.config.ts`, `20261004_151351_v7_voice_photos.ts`, `seed.ts`, `watch.ts`, `20261002_131854_v4_counter_rooms.ts`, `reports/data.ts`, `card.ts`?**
  _High betweenness centrality (0.060) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._