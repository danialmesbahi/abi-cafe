# Graph Report - Abi Cafe  (2026-10-30)

## Corpus Check
- 516 files · ~313,339 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 88 file(s) not represented in the graph (top: .css 75, (none) 8, .example 2)

## Summary
- 3313 nodes · 9259 edges · 154 communities (122 shown, 32 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 107 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c1a7fe46`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- skins.ts
- Gramophone.tsx
- Booth.tsx
- instagramFeed.ts
- MusicRoom.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- SailNav.tsx
- Stats.tsx
- dependencies
- games.ts
- TicketBooth.tsx
- home/data.ts
- passes.ts
- tags.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- find.ts
- PhoneCorner.tsx
- HarborHero.tsx
- ItemCard.tsx
- counter/actions.ts
- games/package.json
- PricesRoom.tsx
- seo.ts
- [locale]/layout.tsx
- ItemSheet.tsx
- keys.ts
- menu/queries.ts
- Dooz.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- player.ts
- counter/layout.tsx
- instagramFeed.ts
- instagram.ts
- counter/actions.ts
- menu/constants.ts
- holds
- trayStore.ts
- surveys-and-seo.test.ts
- Browse.tsx
- scripts
- MenuDesk.tsx
- react
- InstagramShelf.tsx
- src/constants.ts
- next
- payload.config.ts
- contracts/package.json
- compilerOptions
- Shelves.tsx
- security.ts
- seed.ts
- server-only
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- read.mjs
- ref_path
- web/package.json
- WaysTable.tsx
- menu/route.ts
- counter/page.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Surveys.ts
- ShopWindow.tsx
- Voices.ts
- devDependencies
- menu/data.ts
- DoozTable.tsx
- pwa.ts
- config.ts
- qr.ts
- update.sh
- faNum
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- access.ts
- Tapes.tsx
- next.config.ts
- devDependencies
- members/collections.ts
- jalali.ts
- contracts/src/index.ts
- (payload)/layout.tsx
- views.tsx
- setup-password.sh
- tokens/package.json
- import-music.ts
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- notes.ts
- shortCaption
- @payloadcms/db-postgres
- state.ts
- Posts.ts
- Tracks.ts
- scripts
- serverErrors.ts
- RecordFlow.tsx
- llms.ts
- track
- سرور آنلاین سایت (در حال ساخت)
- engine/server.ts
- persian.ts
- DieCard.tsx
- طرح پروفایل مهمان‌ها («کارت آبی»)
- SignboardRoom.tsx
- install.sh
- dependencies
- @playwright/test
- Architecture doc
- counter/me/page.tsx
- persian.ts
- کار تیمی (Team workflow guide)
- SeasonLayer.tsx
- MyCard.tsx
- install-git-hooks.sh
- AGENTS.md
- Three-stamp login sheet (phone, code, name/face)
- cdn-mode.sh
- engine-setup.sh
- site.ts
- migrations/index.ts
- persianText.ts
- Morning daily job (archive board, expire sold-out, roll up stats)
- demo-voices.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 164 edges
2. `next` - 128 edges
3. `toFaDigits()` - 115 edges
4. `react` - 106 edges
5. `faNum()` - 71 edges
6. `actor()` - 64 edges
7. `say()` - 59 edges
8. `payload` - 45 edges
9. `MenuDesk()` - 43 edges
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

## Communities (154 total, 32 thin omitted)

### Community 0 - "skins.ts"
Cohesion: 0.23
Nodes (9): SkinPicker(), INKS, INK_SKIN, SKIN_VALUES, SkinDef, skinOf(), SKINS, contrast() (+1 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.12
Nodes (30): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+22 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.09
Nodes (41): formatDuration(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton() (+33 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.12
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.08
Nodes (46): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction(), TONES (+38 more)

### Community 5 - "members/server.ts"
Cohesion: 0.07
Nodes (44): SECURE_COOKIES, SignIn(), send(), verify(), codeHashOf(), CodeResult, CONSENT_VERSION, currentMember() (+36 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.09
Nodes (62): generateStaticParams(), getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction() (+54 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.18
Nodes (16): ArticlePage(), authorLd(), generateMetadata(), revalidate, mediaAbsoluteUrl(), formatDate(), ArticleBar(), BackIcon() (+8 more)

### Community 8 - "SailNav.tsx"
Cohesion: 0.10
Nodes (27): tehranDayLine(), clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant() (+19 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.08
Nodes (47): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+39 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.14
Nodes (21): GuestPass, GameGlyph(), clock, CLOSED, Countdown(), dayKey, HallView(), LineDot() (+13 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 13 - "home/data.ts"
Cohesion: 0.15
Nodes (25): JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), toJalali(), fa(), LENGTHS, SeasonDraft, SeasonPicker() (+17 more)

### Community 14 - "passes.ts"
Cohesion: 0.06
Nodes (46): token(), until(), wait(), dynamic, MISSES, JoinPage(), metadata, dynamic (+38 more)

### Community 15 - "tags.ts"
Cohesion: 0.13
Nodes (26): empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4(), single() (+18 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (18): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+10 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (34): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+26 more)

### Community 19 - "find.ts"
Cohesion: 0.13
Nodes (21): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), VoiceStatus, Findable (+13 more)

### Community 20 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (28): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+20 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.14
Nodes (17): HomePage(), revalidate, HarborHero(), HERO_ART, HomeFlow(), Slotted, SpotlightWall(), Daypart (+9 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.13
Nodes (32): formatPrice(), lockScroll(), unlockScroll(), ChoiceGroupVM, ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable (+24 more)

### Community 23 - "counter/actions.ts"
Cohesion: 0.09
Nodes (48): [path = '/', name = 'page'], dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), badgesAction() (+40 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (37): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing() (+29 more)

### Community 26 - "seo.ts"
Cohesion: 0.14
Nodes (27): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+19 more)

### Community 27 - "[locale]/layout.tsx"
Cohesion: 0.11
Nodes (26): generateMetadata(), SiteLayout(), viewport, isLocale(), websiteJsonLd(), OG_IMAGE, ErrorWatch(), KEPT (+18 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.09
Nodes (32): CupDiagram(), ING, Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon() (+24 more)

### Community 29 - "keys.ts"
Cohesion: 0.23
Nodes (9): guardFields(), grantedKeys(), KEY_NAMES, LEGACY_ROLE_KEYS, PresetName, presetOf(), PRESETS, RINGS (+1 more)

### Community 30 - "menu/queries.ts"
Cohesion: 0.17
Nodes (16): asMedia(), MediaLike, ORIGIN, relativeUrl(), getPriceBook(), isSoldOut(), toChoicesVM(), toItemVM() (+8 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.14
Nodes (13): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+5 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.10
Nodes (29): HourGlyph(), HourPicks(), MealGlyph(), DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART (+21 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.11
Nodes (18): CLAUDE.md (project instructions for Claude), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), packages/contracts (zod schemas + zod-free constants), packages/tokens (colour/type/space/motion tokens), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar) (+10 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "player.ts"
Cohesion: 0.18
Nodes (19): AudioKind, el(), idle(), initial, listeners, nextTrack(), Playable, prevTrack() (+11 more)

### Community 36 - "counter/layout.tsx"
Cohesion: 0.11
Nodes (17): CounterLayout(), metadata, viewport, dynamic, displayFa, displayLatin, fontVariables, serifFa (+9 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.17
Nodes (18): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramPostKind, isPostId() (+10 more)

### Community 38 - "instagram.ts"
Cohesion: 0.21
Nodes (14): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+6 more)

### Community 39 - "counter/actions.ts"
Cohesion: 0.14
Nodes (18): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, Eye(), JsFlag() (+10 more)

### Community 40 - "menu/constants.ts"
Cohesion: 0.10
Nodes (27): DietTag, Emblem, EMBLEM_ART, HOUR_RE, Ingredient, Ink, Meal, inHours() (+19 more)

### Community 41 - "holds"
Cohesion: 0.13
Nodes (19): isStaff(), ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+11 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "surveys-and-seo.test.ts"
Cohesion: 0.17
Nodes (11): Embed(), parseEmbed(), Provider, BlockNode, converters(), FigureFields, GalleryFields, QAFields (+3 more)

### Community 44 - "Browse.tsx"
Cohesion: 0.18
Nodes (17): Browse(), Finding, RowFace(), START, anyHeard(), CALM, inSection(), lineUp() (+9 more)

### Community 45 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (45): roomScrollBack(), roomScrollTo(), roomScrollY(), DeskShelf, blank(), Filters, GAPS, Has() (+37 more)

### Community 47 - "react"
Cohesion: 0.08
Nodes (30): NameEditor(), PenIcon(), faMoney(), Sheet(), Toast, useDialog(), useToast(), AnnounceSheet() (+22 more)

### Community 48 - "InstagramShelf.tsx"
Cohesion: 0.16
Nodes (18): toFaDigits(), tehranDate(), Card(), SeasonFeature(), SeasonLeft(), two(), useNow(), timeLeft() (+10 more)

### Community 49 - "src/constants.ts"
Cohesion: 0.10
Nodes (40): FirstAsk(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer() (+32 more)

### Community 50 - "next"
Cohesion: 0.08
Nodes (47): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+39 more)

### Community 51 - "payload.config.ts"
Cohesion: 0.09
Nodes (23): Item, MEALS, AnalyticsEvents, Authors, JournalCategories, Tags, GamePasses, MEDIA_KEYS (+15 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Shelves.tsx"
Cohesion: 0.33
Nodes (6): fresh(), newOption(), ShelvesView(), pick(), remove(), save()

### Community 55 - "security.ts"
Cohesion: 0.09
Nodes (55): deviceOf(), dynamic, POST(), POST(), dynamic, POST(), dynamic, GET() (+47 more)

### Community 56 - "seed.ts"
Cohesion: 0.14
Nodes (19): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+11 more)

### Community 57 - "server-only"
Cohesion: 0.10
Nodes (31): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+23 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.13
Nodes (23): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), SiteSettings hoursExceptions (closures, special hours) (+15 more)

### Community 59 - "read.mjs"
Cohesion: 0.19
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 60 - "ref_path"
Cohesion: 0.09
Nodes (16): vite-tsconfig-paths, args, { chromium }, dir, path, repo, startLandscape, startModel (+8 more)

### Community 61 - "web/package.json"
Cohesion: 0.08
Nodes (23): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+15 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.09
Nodes (30): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), HomeAsk() (+22 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.11
Nodes (26): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+18 more)

### Community 64 - "counter/page.tsx"
Cohesion: 0.10
Nodes (33): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+25 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Surveys.ts"
Cohesion: 0.29
Nodes (5): common, options, questionBlocks, surveyResultsAccess, Surveys

### Community 67 - "ShopWindow.tsx"
Cohesion: 0.14
Nodes (23): daysBetween(), getShelf(), idOf(), Pick, SeasonSheet, Shelf, thumb(), Window (+15 more)

### Community 68 - "Voices.ts"
Cohesion: 0.14
Nodes (14): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), syncPhoto(), Voices (+6 more)

### Community 69 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 70 - "menu/data.ts"
Cohesion: 0.35
Nodes (9): getWritingDesk(), idOf(), Sheet, DeskImage, getDesk(), toDeskImage(), CrateRecord, getCrate() (+1 more)

### Community 71 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 72 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 73 - "config.ts"
Cohesion: 0.22
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 74 - "qr.ts"
Cohesion: 0.12
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "faNum"
Cohesion: 0.07
Nodes (50): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+42 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "access.ts"
Cohesion: 0.18
Nodes (14): pausedKeys(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf(), DAILY (+6 more)

### Community 80 - "Tapes.tsx"
Cohesion: 0.22
Nodes (13): PhotoView(), seekVoice, setVoiceSteps(), toggleVoice(), Stage(), nameOf(), NowPlaying(), Recorder() (+5 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 83 - "members/collections.ts"
Cohesion: 0.25
Nodes (7): group, hidden(), MemberCodes, memberCollections, MemberPhotos, Members, MemberSessions

### Community 84 - "jalali.ts"
Cohesion: 0.19
Nodes (20): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+12 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.11
Nodes (17): StoredQuestion, ANALYTICS_EVENTS, QuestionShape, QuestionType, analyticsEventSchema, answerValueSchema, GuestNameInput, guestNameSchema (+9 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "views.tsx"
Cohesion: 0.11
Nodes (24): Desk, DeskCategory, DeskItem, Dropdown(), HOURS, Option, QUARTERS, TimePick() (+16 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "import-music.ts"
Cohesion: 0.20
Nodes (9): ctx(), dirname, run(), sleeveImage(), MUSIC, call(), created, photoFile (+1 more)

### Community 91 - "Hall"
Cohesion: 0.16
Nodes (9): clear(), Guest, GuestT, Hall, HallState, Invite, GAMES, isReadyGame() (+1 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.18
Nodes (11): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+3 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "notes.ts"
Cohesion: 0.10
Nodes (33): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+25 more)

### Community 96 - "shortCaption"
Cohesion: 0.50
Nodes (4): InstagramFeed, shortCaption(), INSTAGRAM_SAMPLE, post()

### Community 98 - "state.ts"
Cohesion: 0.24
Nodes (10): sectionOfPath(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS, pageHeaders(), PERSONAL, proxy() (+2 more)

### Community 99 - "Posts.ts"
Cohesion: 0.18
Nodes (11): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+3 more)

### Community 100 - "Tracks.ts"
Cohesion: 0.50
Nodes (3): SLEEVE_TONES, Tracks, AUDIO_MIME_TYPES

### Community 101 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 103 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (25): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+17 more)

### Community 104 - "llms.ts"
Cohesion: 0.20
Nodes (11): GET(), revalidate, GET(), revalidate, lexicalToPlainText(), LexNode, hoursLine(), llmsText() (+3 more)

### Community 107 - "track"
Cohesion: 0.11
Nodes (24): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), getSource(), optedOut() (+16 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "engine/server.ts"
Cohesion: 0.05
Nodes (80): dynamic, EnginePage(), metadata, manifest(), lockAction(), setModeAction(), SwitchResult, unlockAction() (+72 more)

### Community 110 - "persian.ts"
Cohesion: 0.11
Nodes (18): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+10 more)

### Community 111 - "DieCard.tsx"
Cohesion: 0.29
Nodes (7): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS

### Community 112 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.12
Nodes (33): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+25 more)

### Community 116 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 117 - "@playwright/test"
Cohesion: 0.08
Nodes (15): pages, stamp, OWNED, codes, phone(), tag, adminApi(), BASE (+7 more)

### Community 119 - "Architecture doc"
Cohesion: 0.13
Nodes (14): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Architecture doc, Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks) (+6 more)

### Community 122 - "counter/me/page.tsx"
Cohesion: 0.12
Nodes (22): ClosedRoom(), dynamic, metadata, dynamic, MePage(), metadata, PersonVM, ExitIcon() (+14 more)

### Community 125 - "persian.ts"
Cohesion: 0.22
Nodes (9): ARABIC_TO_PERSIAN, formatDayMonth(), jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), weekday (+1 more)

### Community 127 - "کار تیمی (Team workflow guide)"
Cohesion: 0.24
Nodes (7): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), کار تیمی (Team workflow guide), graphify setup (uv tool install graphifyy, graphify hook install merge driver), Shared hot-spot files (coordinate before editing)

### Community 129 - "SeasonLayer.tsx"
Cohesion: 0.33
Nodes (3): SeasonMini(), SeasonPiece, SEASON_LAYERS

### Community 130 - "MyCard.tsx"
Cohesion: 0.09
Nodes (25): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+17 more)

### Community 133 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 137 - "site.ts"
Cohesion: 0.11
Nodes (21): robots(), AboutPage(), revalidate, metadata, revalidate, VoicesPage(), everything(), globalChange() (+13 more)

### Community 160 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 162 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 164 - "demo-voices.ts"
Cohesion: 0.13
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), brand, fs (+4 more)

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1045 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **32 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Gramophone.tsx`, `MyCard.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `site.ts`, `Stats.tsx`, `TicketBooth.tsx`, `passes.ts`, `WritingDesk.tsx`, `PhoneCorner.tsx`, `HarborHero.tsx`, `ItemCard.tsx`, `counter/actions.ts`, `seo.ts`, `[locale]/layout.tsx`, `ItemSheet.tsx`, `menu/queries.ts`, `MenuExperience.tsx`, `counter/layout.tsx`, `counter/actions.ts`, `MenuDesk.tsx`, `react`, `InstagramShelf.tsx`, `src/constants.ts`, `security.ts`, `server-only`, `web/package.json`, `WaysTable.tsx`, `menu/route.ts`, `counter/page.tsx`, `ShopWindow.tsx`, `config.ts`, `faNum`, `Tapes.tsx`, `next.config.ts`, `(payload)/layout.tsx`, `views.tsx`, `SectionGate.tsx`, `notes.ts`, `state.ts`, `serverErrors.ts`, `RecordFlow.tsx`, `track`, `engine/server.ts`, `persian.ts`, `DieCard.tsx`, `counter/me/page.tsx`?**
  _High betweenness centrality (0.213) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.1226890756302521 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `SeasonLayer.tsx`, `Booth.tsx`, `MyCard.tsx`, `MusicRoom.tsx`, `Gramophone.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `SailNav.tsx`, `Stats.tsx`, `games.ts`, `TicketBooth.tsx`, `passes.ts`, `PageLoading.tsx`, `WritingDesk.tsx`, `PhoneCorner.tsx`, `HarborHero.tsx`, `ItemCard.tsx`, `counter/actions.ts`, `PricesRoom.tsx`, `[locale]/layout.tsx`, `ItemSheet.tsx`, `MenuExperience.tsx`, `player.ts`, `counter/layout.tsx`, `counter/actions.ts`, `trayStore.ts`, `surveys-and-seo.test.ts`, `Browse.tsx`, `MenuDesk.tsx`, `src/constants.ts`, `next`, `server-only`, `web/package.json`, `WaysTable.tsx`, `counter/page.tsx`, `ShopWindow.tsx`, `DoozTable.tsx`, `faNum`, `Insights.tsx`, `Tapes.tsx`, `(payload)/layout.tsx`, `views.tsx`, `notes.ts`, `RecordFlow.tsx`, `track`, `engine/server.ts`, `persian.ts`, `DieCard.tsx`, `SignboardRoom.tsx`, `counter/me/page.tsx`?**
  _High betweenness centrality (0.143) - this node is a cross-community bridge._
- **Should `Booth.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0880503144654088 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `Booth.tsx`, `MusicRoom.tsx`, `members/server.ts`, `journal/[slug]/page.tsx`, `site.ts`, `Stats.tsx`, `TicketBooth.tsx`, `home/data.ts`, `passes.ts`, `WritingDesk.tsx`, `HarborHero.tsx`, `counter/actions.ts`, `PricesRoom.tsx`, `seo.ts`, `[locale]/layout.tsx`, `menu/queries.ts`, `next`, `security.ts`, `server-only`, `WaysTable.tsx`, `ShopWindow.tsx`, `menu/data.ts`, `faNum`, `notes.ts`, `llms.ts`, `engine/server.ts`, `SignboardRoom.tsx`, `counter/me/page.tsx`?**
  _High betweenness centrality (0.063) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._