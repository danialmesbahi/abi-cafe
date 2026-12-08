# Graph Report - series-round.uImill  (2026-12-08)

## Corpus Check
- 649 files · ~396,301 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 98 file(s) not represented in the graph (top: .css 86, (none) 8, .example 2)

## Summary
- 4297 nodes · 12954 edges · 197 communities (149 shown, 48 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 182 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- ShiftRoom.tsx
- shifts/actions.ts
- toFaDigits
- MenuDesk.tsx
- attendanceActions.ts
- next
- TasksRoom.tsx
- payload.config.ts
- getPayloadClient
- security.ts
- faNum
- MenuExperience.tsx
- instagramFeed.ts
- Booth.tsx
- jsonld.tsx
- Gramophone.tsx
- keys.ts
- src/constants.ts
- Shell.tsx
- time.ts
- Tapes.tsx
- [locale]/layout.tsx
- session.ts
- games.ts
- PricesRoom.tsx
- MusicRoom.tsx
- SignboardRoom.tsx
- journal/[slug]/page.tsx
- MyCard.tsx
- WritingDesk.tsx
- revalidate.ts
- [locale]/menu/page.tsx
- ref_path
- ForYou.tsx
- members/server.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- react
- [locale]/page.tsx
- games/package.json
- ItemRow.tsx
- Hall.ts
- llms.ts
- holds
- CLAUDE.md (project instructions for Claude)
- ItemSheet.tsx
- preview-main.mjs
- SailNav.tsx
- tehranDate
- TableRoom.tsx
- Voices.ts
- tags.ts
- PhoneCorner.tsx
- web/package.json
- Composer.tsx
- Design language v2 doc
- menu/constants.ts
- Stats.tsx
- WaysTable.tsx
- season.ts
- seed.ts
- برنامه شیفت‌ها
- dependencies
- ShopWindow.tsx
- reports/data.ts
- Dooz.ts
- (payload)/layout.tsx
- engine/server.ts
- trayStore.ts
- compilerOptions
- scripts
- voices/constants.ts
- @playwright/test
- codes.ts
- engine/page.tsx
- state.ts
- SiteFooter.tsx
- راهنمای کارکنان (Staff guide)
- contracts/src/index.ts
- SectionGate
- jalali.ts
- SurveyRunner.tsx
- surveys/data.ts
- contracts/package.json
- site.ts
- persian.ts
- TasksRoom
- proxy.ts
- اعلام عدم حضور و حل تعارض
- Blue Card guest profile (کارت آبی)
- ref_vitest
- EngineRoom.tsx
- deadline.ts
- scripts
- SurveyDesk.tsx
- SeasonFeature.tsx
- کارکرد از نوبت‌های بسته و تأییدشده
- surveys/queries.ts
- menu/queries.ts
- tasks/actions.ts
- HomeInstall.tsx
- engine.spec.ts
- compilerOptions
- qr.ts
- pwa.ts
- passes.ts
- migrations/index.ts
- StaffTaskShifts.tsx
- HourPicks.tsx
- browser.sh
- read.mjs
- update.sh
- next.config.ts
- tables/data.ts
- inkCenter.ts
- [locale]/games/page.tsx
- DieCard.tsx
- سرور آنلاین سایت (در حال ساخت)
- devDependencies
- Insights.tsx
- CashierDisplay.tsx
- StaffNotes.ts
- ipad.cjs
- RequestsDesk.tsx
- SurveyResults.tsx
- tasks/run.sh
- راهنمای کارها و یادداشت‌ها
- منوی کوچک نوار شیفت و ساعت دقیق
- طرح پروفایل مهمان‌ها («کارت آبی»)
- MeTaskScore.tsx
- boot.ts
- mobile.spec.ts
- پنل پیشنهاد چیدمان
- shot.mjs
- PhoneDesk.tsx
- shifts/run.sh
- موتورخانه: پنل خصوصی توسعه‌دهنده
- tokens/package.json
- tokens/src/index.ts
- home/data.ts
- season.spec.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- closed/page.tsx
- persianText.ts
- 20261031_015100_v26_cup_layers.ts
- engine.test.ts
- SeasonLayer.tsx
- counter-music.spec.ts
- voice.spec.ts
- ping/route.ts
- serverErrors.ts
- LogoutKey.tsx
- today/data.ts
- games.spec.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- کارت جزئیات کنار نوار شیفت
- Three-stamp login sheet (phone, code, name/face)
- cdn-mode.sh
- AGENTS.md
- backup.sh
- install.sh
- engine-setup.sh
- setup-password.sh
- install-git-hooks.sh
- آزمون محلی دفتر شیفت و حضور
- مقایسه حضور تأییدشده با بازه‌های شیفت

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 184 edges
2. `toFaDigits()` - 176 edges
3. `next` - 146 edges
4. `react` - 133 edges
5. `actor()` - 103 edges
6. `faNum()` - 84 edges
7. `say()` - 78 edges
8. `ShiftRoom()` - 66 edges
9. `tehranDate()` - 64 edges
10. `@payloadcms/db-postgres` - 61 edges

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

## Communities (197 total, 48 thin omitted)

### Community 0 - "ShiftRoom.tsx"
Cohesion: 0.05
Nodes (103): applySeriesChangeAction(), change(), createTeamShiftsAction(), deleteAbsenceAction(), deleteShiftAction(), previewSeriesChangeAction(), restoreShiftAction(), saveAbsenceAction() (+95 more)

### Community 1 - "shifts/actions.ts"
Cohesion: 0.08
Nodes (71): down(), up(), down(), up(), coverageNeedAction(), Staff, canManageShifts(), AbsenceInput (+63 more)

### Community 2 - "toFaDigits"
Cohesion: 0.07
Nodes (65): toFaDigits(), toLatinDigits(), Dropdown(), HOURS, QUARTERS, usePhone(), acceptCoverageAction(), readCoverageAction() (+57 more)

### Community 3 - "MenuDesk.tsx"
Cohesion: 0.04
Nodes (75): roomScrollBack(), roomScrollTo(), roomScrollY(), reorderCategoriesAction(), reorderItemsAction(), setCategoryVisibleAction(), setTasteAction(), Desk (+67 more)

### Community 4 - "attendanceActions.ts"
Cohesion: 0.07
Nodes (55): down(), up(), AttendanceDesk(), Params, MonthSection, cashierCode(), verifyCashierCode(), AttendanceResult (+47 more)

### Community 5 - "next"
Cohesion: 0.06
Nodes (58): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+50 more)

### Community 6 - "TasksRoom.tsx"
Cohesion: 0.07
Nodes (61): tehranDayLine(), Avatar(), ChevronIcon(), MonthlyRanking(), TrophyIcon(), ALL_SHIFTS, AudienceSelection, BoardFilters (+53 more)

### Community 7 - "payload.config.ts"
Cohesion: 0.07
Nodes (45): guardFields(), AnalyticsEvents, Authors, group, JournalCategories, Tags, GamePasses, allow() (+37 more)

### Community 8 - "getPayloadClient"
Cohesion: 0.10
Nodes (55): getPayloadClient, saveWindowAction(), deleteStoryAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+47 more)

### Community 9 - "security.ts"
Cohesion: 0.10
Nodes (53): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), dynamic (+45 more)

### Community 10 - "faNum"
Cohesion: 0.07
Nodes (55): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+47 more)

### Community 11 - "MenuExperience.tsx"
Cohesion: 0.07
Nodes (52): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+44 more)

### Community 12 - "instagramFeed.ts"
Cohesion: 0.07
Nodes (47): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), Album() (+39 more)

### Community 13 - "Booth.tsx"
Cohesion: 0.08
Nodes (45): formatDuration(), len(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details (+37 more)

### Community 14 - "jsonld.tsx"
Cohesion: 0.10
Nodes (37): AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata() (+29 more)

### Community 15 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (50): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+42 more)

### Community 16 - "keys.ts"
Cohesion: 0.07
Nodes (32): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+24 more)

### Community 17 - "src/constants.ts"
Cohesion: 0.08
Nodes (43): metadata, NotFound(), metadata, RecordPage(), flush(), flushTrack(), optedOut(), queue (+35 more)

### Community 18 - "Shell.tsx"
Cohesion: 0.08
Nodes (43): dynamic, MePage(), metadata, art(), dayLine(), dynamic, HELLO, hourNow() (+35 more)

### Community 19 - "time.ts"
Cohesion: 0.08
Nodes (43): AbsenceEditor(), changeStartDay(), mode(), pick(), Props, previewSeriesAction(), saveSeriesAction(), patternOptions (+35 more)

### Community 20 - "Tapes.tsx"
Cohesion: 0.09
Nodes (41): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+33 more)

### Community 21 - "[locale]/layout.tsx"
Cohesion: 0.08
Nodes (39): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+31 more)

### Community 22 - "session.ts"
Cohesion: 0.10
Nodes (47): dynamic, KeysPage(), metadata, forgetRate(), ActionResult, audit(), badgesAction(), changePasswordAction() (+39 more)

### Community 23 - "games.ts"
Cohesion: 0.08
Nodes (40): centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door(), go() (+32 more)

### Community 24 - "PricesRoom.tsx"
Cohesion: 0.08
Nodes (43): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), isMissing() (+35 more)

### Community 25 - "MusicRoom.tsx"
Cohesion: 0.09
Nodes (44): addRecordAction(), clean(), reorderRecordsAction(), saveRecordAction(), seconds(), setLengthAction(), setLiveAction(), TONES (+36 more)

### Community 26 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+29 more)

### Community 27 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (34): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, cafeJsonLd(), asMedia(), mediaAbsoluteUrl() (+26 more)

### Community 28 - "MyCard.tsx"
Cohesion: 0.08
Nodes (34): dynamic, metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), CardFace() (+26 more)

### Community 29 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (41): LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el(), FigureImage (+33 more)

### Community 30 - "revalidate.ts"
Cohesion: 0.08
Nodes (32): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+24 more)

### Community 31 - "[locale]/menu/page.tsx"
Cohesion: 0.10
Nodes (32): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+24 more)

### Community 32 - "ref_path"
Cohesion: 0.06
Nodes (25): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+17 more)

### Community 33 - "ForYou.tsx"
Cohesion: 0.14
Nodes (33): FocusRequest, ForYou(), change(), Mark(), TaskGroup(), TaskRow(), useDeadlineClock(), ConfirmedMark (+25 more)

### Community 34 - "members/server.ts"
Cohesion: 0.08
Nodes (35): dynamic, POST(), codeHashOf(), CodeResult, CONSENT_VERSION, deviceOf(), hmac(), Jar (+27 more)

### Community 35 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.08
Nodes (34): First-party analytics (no cookies, GPC/DNT respected, retention purge), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), «منوی آبی» menu (coasters, tray, flavour map, die), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter) (+26 more)

### Community 36 - "react"
Cohesion: 0.10
Nodes (21): dynamic, LoginPage(), metadata, safeNext(), LoginResult, PasswordResult, Eye(), JsFlag() (+13 more)

### Community 37 - "[locale]/page.tsx"
Cohesion: 0.11
Nodes (24): generateMetadata(), HomePage(), revalidate, relativeUrl(), ON_GRAMOPHONE, getRecords(), HarborHero(), HERO_ART (+16 more)

### Community 38 - "games/package.json"
Cohesion: 0.06
Nodes (34): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+26 more)

### Community 39 - "ItemRow.tsx"
Cohesion: 0.17
Nodes (26): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+18 more)

### Community 40 - "Hall.ts"
Cohesion: 0.10
Nodes (17): clear(), Guest, GuestT, Hall, HallState, Invite, token(), until() (+9 more)

### Community 41 - "llms.ts"
Cohesion: 0.12
Nodes (26): GET(), revalidate, GET(), revalidate, generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate (+18 more)

### Community 42 - "holds"
Cohesion: 0.10
Nodes (27): audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper(), TAG_LABEL, Users (+19 more)

### Community 43 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.11
Nodes (22): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), CLAUDE.md (project instructions for Claude), Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), docker-compose.yml (local infra) (+14 more)

### Community 44 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (27): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+19 more)

### Community 45 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 46 - "SailNav.tsx"
Cohesion: 0.11
Nodes (19): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+11 more)

### Community 47 - "tehranDate"
Cohesion: 0.14
Nodes (18): tehranDate(), down(), up(), down(), up(), NoteInput, markStaffNote(), dayFor() (+10 more)

### Community 48 - "TableRoom.tsx"
Cohesion: 0.14
Nodes (25): blockTableAction(), createTableAction(), nameOf(), nameTaken(), renameTableAction(), CopyGlyph(), dayOf(), Dossier() (+17 more)

### Community 49 - "Voices.ts"
Cohesion: 0.09
Nodes (23): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+15 more)

### Community 50 - "tags.ts"
Cohesion: 0.12
Nodes (27): submit(), empty(), FileTags, fromFileName(), id3v1(), id3v2(), latin1, mp4() (+19 more)

### Community 51 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 52 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 53 - "Composer.tsx"
Cohesion: 0.13
Nodes (23): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove(), save() (+15 more)

### Community 54 - "Design language v2 doc"
Cohesion: 0.09
Nodes (24): packages/tokens (colour/type/space/motion tokens), Task board and employee task interactions, Design language v2 doc, نمایش نتیجه رد عدم حضور در تقویم شخصی, رسید با نمایش ساعت ورود و خروج کنار هم, کارت حضور با یک اقدام متناسب با آخرین ثبت, نمایشگر صندوق با کد و زمان باقی‌مانده, زمان باقی‌مانده کد صندوق بر اساس ساعت سرور (+16 more)

### Community 55 - "menu/constants.ts"
Cohesion: 0.12
Nodes (17): NEW, ChoiceGroupVM, DietTag, Emblem, EMBLEM_ART, HOUR_RE, Ingredient, ITEM_STATUS (+9 more)

### Community 56 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 57 - "WaysTable.tsx"
Cohesion: 0.14
Nodes (21): FirstAsk(), HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS (+13 more)

### Community 58 - "season.ts"
Cohesion: 0.18
Nodes (21): jalaliDayMonth(), jalaliMonthLength(), toJalali(), SeasonSheet, fa(), LENGTHS, SeasonDraft, SeasonPicker() (+13 more)

### Community 59 - "seed.ts"
Cohesion: 0.14
Nodes (19): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+11 more)

### Community 60 - "برنامه شیفت‌ها"
Cohesion: 0.10
Nodes (25): تکرار روزهای انتخابی در هفته‌های یکی‌درمیان, ثبت گروهی تاریخ‌های تیک‌خورده پس از بررسی دوباره هم‌زمانی, ویرایش هر نوبت تکراری مانند شیفت عادی, برگرداندن کل ثبت گروهی شیفت‌های تکراری, پیش‌نمایش روزهای قابل ثبت و دارای تداخل, الگوی روزانه یا هفتگی، روزهای هفته و تاریخ پایان تکرار, محدوده نوبت‌های آینده از روز نوار برای همین همکار یا همه همکارهای برنامه, حفظ نوبت‌های شروع‌شده و جداگانه ویرایش‌شده در مدیریت تکرار (+17 more)

### Community 61 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 62 - "ShopWindow.tsx"
Cohesion: 0.17
Nodes (18): Window, glide(), PageMap(), Part, sectionLabel(), Status, FIELDS, Picker() (+10 more)

### Community 63 - "reports/data.ts"
Cohesion: 0.12
Nodes (22): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+14 more)

### Community 64 - "Dooz.ts"
Cohesion: 0.15
Nodes (12): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+4 more)

### Community 65 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 66 - "engine/server.ts"
Cohesion: 0.21
Nodes (20): currentSessionId(), lockAction(), SwitchResult, Modes, SECTIONS, device(), ENGINE_PATH, engineConfigured() (+12 more)

### Community 67 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 68 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 69 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 70 - "voices/constants.ts"
Cohesion: 0.13
Nodes (16): Findable, findVoices(), hayOf(), hays, onShelf(), Shelf, shelfCounts(), SHELVES (+8 more)

### Community 71 - "@playwright/test"
Cohesion: 0.19
Nodes (5): pages, adminApi(), isOn(), settled(), @playwright/test

### Community 72 - "codes.ts"
Cohesion: 0.16
Nodes (15): deviceOf(), dynamic, POST(), cachedStates(), forgetTableCodes(), keepStates(), attribute(), tableStates() (+7 more)

### Community 73 - "engine/page.tsx"
Cohesion: 0.16
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 74 - "state.ts"
Cohesion: 0.15
Nodes (16): manifest(), closed, EngineLog, EngineRoom, COUNTER_MODES, CounterMode, DEFAULT_MODES, GUEST_MODES (+8 more)

### Community 75 - "SiteFooter.tsx"
Cohesion: 0.20
Nodes (15): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+7 more)

### Community 76 - "راهنمای کارکنان (Staff guide)"
Cohesion: 0.16
Nodes (20): ثبت‌های اخیر امتیاز کارهای همکار, Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), راهنمای کارکنان (Staff guide), نیازمند بررسی پس از گذشت ۱۶ ساعت یا ثبت ورود تازه پس از خروج فراموش‌شده, بازه گزارش و تنظیمات حضور, تأخیر، اضافه‌کاری و اختلاف ساعت‌ها, گرفتن کد تازه وقتی اعتبار کد صندوق رو به پایان است, ورود و خروج (+12 more)

### Community 77 - "contracts/src/index.ts"
Cohesion: 0.12
Nodes (17): ANALYTICS_EVENTS, QuestionShape, VOICE_MOODS, analyticsEventSchema, answerValueSchema, GuestNameInput, memberCodeSchema, MemberProfileInput (+9 more)

### Community 78 - "SectionGate"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 79 - "jalali.ts"
Cohesion: 0.23
Nodes (18): addMonths(), BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali() (+10 more)

### Community 80 - "SurveyRunner.tsx"
Cohesion: 0.21
Nodes (15): getSource(), Answers, Final(), Question(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer() (+7 more)

### Community 81 - "surveys/data.ts"
Cohesion: 0.19
Nodes (16): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+8 more)

### Community 82 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 83 - "site.ts"
Cohesion: 0.20
Nodes (13): robots(), everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap() (+5 more)

### Community 84 - "persian.ts"
Cohesion: 0.16
Nodes (11): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, weekday, slugify(), Bean() (+3 more)

### Community 85 - "TasksRoom"
Cohesion: 0.14
Nodes (16): setNoteActiveAction(), currentJalaliMonthLabel(), noteKindLabel(), closeMenu(), SearchIcon(), ShiftIcon(), TasksRoom(), changeActive() (+8 more)

### Community 86 - "proxy.ts"
Cohesion: 0.18
Nodes (15): sectionOfPath(), ensureEngine(), guestMode(), guestModeNow(), modesNow(), snapshot, config, EDGE_HEADERS (+7 more)

### Community 87 - "اعلام عدم حضور و حل تعارض"
Cohesion: 0.12
Nodes (18): فیلتر تداخل‌ها و باز کردن مستقیم شیفت هم‌زمان, اعلام عدم حضور برای یک یا چند روز کامل با تاریخ پایان فراگیر, اعلام عدم حضور برای بازه ساعتی, فقط درخواست‌های من برای مدیر, ویرایش یا حذف عدم حضور آینده خود, اعلام عدم حضور و حل تعارض, خلاصه تاریخ و دلیل و دکمه ثابت ثبت عدم حضور, فرم مستقل عدم حضور با حالت ساعتی و تمام‌روز (+10 more)

### Community 88 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 89 - "ref_vitest"
Cohesion: 0.19
Nodes (12): categorySkin(), FOLLOW_CATEGORY, INK_SKIN, isSkin(), itemSkin(), Skin, SKIN_VALUES, SkinDef (+4 more)

### Community 90 - "EngineRoom.tsx"
Cohesion: 0.20
Nodes (16): setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf(), Lever() (+8 more)

### Community 91 - "deadline.ts"
Cohesion: 0.26
Nodes (15): validDay(), deadlineDay, DeadlineValidation, Occurrence, oneOffCutoff(), optionalField(), parseTaskDeadline(), Repeat (+7 more)

### Community 92 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 93 - "SurveyDesk.tsx"
Cohesion: 0.21
Nodes (13): TYPE, avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf() (+5 more)

### Community 94 - "SeasonFeature.tsx"
Cohesion: 0.23
Nodes (13): Card(), seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile(), two() (+5 more)

### Community 95 - "کارکرد از نوبت‌های بسته و تأییدشده"
Cohesion: 0.12
Nodes (16): کارکرد از نوبت‌های بسته و تأییدشده, نیازمند بررسی برای نوبت منتظر تأیید یا خروج فراموش‌شده, کد شش‌رقمی حضور صندوق, چرخش یک‌دقیقه‌ای کد شش‌رقمی صندوق, شمارش اعتبار باقی‌مانده کد صندوق بر اساس زمان سرور, انتظار چندثانیه‌ای برای کد تازه نزدیک پایان اعتبار, ورود و خروج با کد صندوق و مکان معتبر, ساعت موظفی روزانه (+8 more)

### Community 96 - "surveys/queries.ts"
Cohesion: 0.22
Nodes (11): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+3 more)

### Community 97 - "menu/queries.ts"
Cohesion: 0.17
Nodes (10): getPriceBook(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isSoldOut() (+2 more)

### Community 98 - "tasks/actions.ts"
Cohesion: 0.26
Nodes (12): createNoteAction(), editNoteTextAction(), fresh(), noteText(), EditorProps, OpenEditor(), TaskTextEditor(), Wording (+4 more)

### Community 99 - "HomeInstall.tsx"
Cohesion: 0.19
Nodes (10): clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs, subscribe() (+2 more)

### Community 100 - "engine.spec.ts"
Cohesion: 0.16
Nodes (5): OWNED, BASE, KEEPER, ROOMS, @axe-core/playwright

### Community 101 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 102 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 103 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 104 - "passes.ts"
Cohesion: 0.16
Nodes (13): SECURE_COOKIES, avatarOf(), Claim, claimPass(), GuestPass, hashCode(), PASS_COOKIE, PASS_MS (+5 more)

### Community 106 - "StaffTaskShifts.tsx"
Cohesion: 0.33
Nodes (12): formatStaffShiftsSummary(), normalizeStaffShifts(), PersonFace(), ShiftGlyph(), STAFF_SHIFT_LABELS, StaffPersonShiftsField(), StaffShiftPerson, StaffTaskShifts() (+4 more)

### Community 107 - "HourPicks.tsx"
Cohesion: 0.19
Nodes (8): HourGlyph(), HourPicks(), Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote(), react-dom

### Community 108 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 109 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 110 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 111 - "next.config.ts"
Cohesion: 0.17
Nodes (9): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms (+1 more)

### Community 112 - "tables/data.ts"
Cohesion: 0.18
Nodes (10): Drizzle, getTables(), qrSvg(), Row, Table, TablesBoard, tableUrl(), qrcode (+2 more)

### Community 113 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 114 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 115 - "DieCard.tsx"
Cohesion: 0.26
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 116 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 117 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 118 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 119 - "CashierDisplay.tsx"
Cohesion: 0.35
Nodes (9): readCashierCodeAction(), CashierDisplay(), resetAfterHiding(), restoreFromCache(), show(), tick(), Display, CASHIER_ROLLOVER_WARNING_SECONDS (+1 more)

### Community 120 - "StaffNotes.ts"
Cohesion: 0.27
Nodes (9): isStaff(), publishedOrStaff(), ownMarks(), readMine(), StaffNoteMarks, StaffNotes, isMarkWrite(), markContext (+1 more)

### Community 121 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 122 - "RequestsDesk.tsx"
Cohesion: 0.24
Nodes (7): readAbsenceRequestsAction(), Props, queues, RequestsDesk(), load(), Response, AbsenceQueue

### Community 123 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 124 - "tasks/run.sh"
Cohesion: 0.20
Nodes (8): ABI_TASK_QA_CONTAINER, ABI_TASK_QA_DIR, ABI_TASK_QA_PASSWORD, NEXT_TELEMETRY_DISABLED, PAYLOAD_SECRET, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 125 - "راهنمای کارها و یادداشت‌ها"
Cohesion: 0.20
Nodes (10): مهلت یک‌باره یا روزانه، نزدیک‌ترین مهلت و دیرکرد, پیگیری کارها، وضعیت گیرندگان و گزارش روز, کار فردی، رقابتی و یادداشت, گیرندگان ثابت بر اساس فرد، نقش و برچسب شیفت, اصلاح متن و بازیابی کار بایگانی‌شده, راهنمای کارها و یادداشت‌ها, نوبت روزانه تهران و امتیاز کار, فعالیت امروز برای برگرداندن انجام فردی یا خواندن یادداشت (+2 more)

### Community 126 - "منوی کوچک نوار شیفت و ساعت دقیق"
Cohesion: 0.20
Nodes (10): تاریخ‌گزین کوچک روز آغاز و پایان, کپی شیفت به روز دیگر همراه پاره‌ها و فاصله‌ها, ویرایش شیفت از منوی نوار و ورود دقیقه با صفحه‌کلید, ویرایش جداگانه شیفت‌های ثبت‌شده پیش از مدیریت تکرار, حفظ نوبت‌های شروع‌شده یا جداگانه ویرایش‌شده, مدیریت تکرار برای جابه‌جایی یا لغو نوبت‌های آینده, همین شیفت برای همکار دیگر, همکار فعلی به عنوان محدوده پیش‌فرض و پیش‌نمایش نوبت‌ها پیش از تأیید (+2 more)

### Community 127 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 128 - "MeTaskScore.tsx"
Cohesion: 0.28
Nodes (7): JALALI_MONTHS, awardDate, faInt(), formatCurrentMonthLabel(), MeTaskScore(), safeInt(), StaffTaskScoreData

### Community 129 - "boot.ts"
Cohesion: 0.42
Nodes (8): bootEngine(), forcedOff(), storedModes(), withCeiling(), loadEngine(), readStoredModes(), writeMode(), setSnapshot()

### Community 131 - "پنل پیشنهاد چیدمان"
Cohesion: 0.22
Nodes (9): پیشنهاد و کمبود نیروی روز باز, پیشنهاد چیدمان, پنل پیشنهاد چیدمان, فهرست شیفت‌های پیشنهادی, تاریخ روز باز در پیشنهاد چیدمان, فهرست بازه‌های کمبود نیرو, چیدمان و کمبودهای روز انتخاب‌شده, انتخاب عنوان کاری پوشش نیرو از فهرست کارکنان (+1 more)

### Community 133 - "PhoneDesk.tsx"
Cohesion: 0.29
Nodes (6): coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW

### Community 134 - "shifts/run.sh"
Cohesion: 0.25
Nodes (7): ABI_SHIFT_TEST_CONTAINER, DATABASE_URL, PAYLOAD_SECRET, POSTGRES_PASSWORD, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 135 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.25
Nodes (7): امنیت، به زبان ساده, برنامه شیفت‌ها, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

### Community 136 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 137 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 138 - "home/data.ts"
Cohesion: 0.43
Nodes (6): daysBetween(), getShelf(), idOf(), Pick, Shelf, thumb()

### Community 139 - "season.spec.ts"
Cohesion: 0.29
Nodes (6): MONTH_THEMES, MORE, now, OFF, setSeason(), thisMonth

### Community 140 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 141 - "closed/page.tsx"
Cohesion: 0.33
Nodes (4): ClosedRoom(), dynamic, metadata, KEY_BY_NAME

### Community 142 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 143 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 144 - "engine.test.ts"
Cohesion: 0.47
Nodes (4): base32(), totpAt(), RFC-6238, RFC-6238

### Community 147 - "voice.spec.ts"
Cohesion: 0.40
Nodes (4): call(), created, photoFile, speak()

### Community 148 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 150 - "LogoutKey.tsx"
Cohesion: 0.80
Nodes (4): ExitIcon(), Leave(), LogoutKey(), useDialog()

### Community 151 - "today/data.ts"
Cohesion: 0.40
Nodes (4): Board, BoardCategory, BoardItem, BoardShelf

### Community 153 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 154 - "کارت جزئیات کنار نوار شیفت"
Cohesion: 0.40
Nodes (5): کارت جزئیات کنار نوار شیفت, ویرایش همین شیفت در کارت جزئیات نوار شیفت, مدیریت تکرار در کارت جزئیات نوار شیفت, پیش‌نمایش نوبت‌ها، محدوده همکارها و تاریخ آغاز تغییر تکرار, قرارگیری کارت بالای نوار و در صورت کمبود جا زیر آن

### Community 155 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **113 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+108 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1291 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **48 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `ShiftRoom.tsx`, `shifts/actions.ts`, `toFaDigits`, `MenuDesk.tsx`, `attendanceActions.ts`, `TasksRoom.tsx`, `getPayloadClient`, `security.ts`, `faNum`, `MenuExperience.tsx`, `instagramFeed.ts`, `closed/page.tsx`, `jsonld.tsx`, `Gramophone.tsx`, `src/constants.ts`, `Shell.tsx`, `Tapes.tsx`, `[locale]/layout.tsx`, `session.ts`, `serverErrors.ts`, `MusicRoom.tsx`, `journal/[slug]/page.tsx`, `MyCard.tsx`, `WritingDesk.tsx`, `revalidate.ts`, `[locale]/menu/page.tsx`, `ForYou.tsx`, `members/server.ts`, `react`, `[locale]/page.tsx`, `ItemRow.tsx`, `llms.ts`, `ItemSheet.tsx`, `SailNav.tsx`, `TableRoom.tsx`, `PhoneCorner.tsx`, `web/package.json`, `Stats.tsx`, `WaysTable.tsx`, `ShopWindow.tsx`, `(payload)/layout.tsx`, `engine/server.ts`, `engine/page.tsx`, `state.ts`, `SiteFooter.tsx`, `SectionGate`, `SurveyRunner.tsx`, `site.ts`, `proxy.ts`, `EngineRoom.tsx`, `SurveyDesk.tsx`, `SeasonFeature.tsx`, `surveys/queries.ts`, `tasks/actions.ts`, `passes.ts`, `StaffTaskShifts.tsx`, `HourPicks.tsx`, `next.config.ts`, `[locale]/games/page.tsx`, `DieCard.tsx`?**
  _High betweenness centrality (0.142) - this node is a cross-community bridge._
- **Are the 4 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 4 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _113 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ShiftRoom.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.047731445056386046 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `ShiftRoom.tsx`, `toFaDigits`, `MenuDesk.tsx`, `PhoneDesk.tsx`, `TasksRoom.tsx`, `getPayloadClient`, `faNum`, `MenuExperience.tsx`, `Booth.tsx`, `Gramophone.tsx`, `keys.ts`, `src/constants.ts`, `Shell.tsx`, `time.ts`, `SeasonLayer.tsx`, `Tapes.tsx`, `session.ts`, `LogoutKey.tsx`, `PricesRoom.tsx`, `MusicRoom.tsx`, `SignboardRoom.tsx`, `journal/[slug]/page.tsx`, `games.ts`, `WritingDesk.tsx`, `MyCard.tsx`, `[locale]/menu/page.tsx`, `ForYou.tsx`, `[locale]/page.tsx`, `ItemRow.tsx`, `llms.ts`, `ItemSheet.tsx`, `SailNav.tsx`, `TableRoom.tsx`, `PhoneCorner.tsx`, `web/package.json`, `Composer.tsx`, `Stats.tsx`, `WaysTable.tsx`, `ShopWindow.tsx`, `(payload)/layout.tsx`, `trayStore.ts`, `engine/page.tsx`, `SiteFooter.tsx`, `SurveyRunner.tsx`, `EngineRoom.tsx`, `SurveyDesk.tsx`, `SeasonFeature.tsx`, `tasks/actions.ts`, `HomeInstall.tsx`, `StaffTaskShifts.tsx`, `HourPicks.tsx`, `[locale]/layout.tsx`, `DieCard.tsx`, `Insights.tsx`, `CashierDisplay.tsx`, `RequestsDesk.tsx`, `SurveyResults.tsx`?**
  _High betweenness centrality (0.128) - this node is a cross-community bridge._
- **Should `shifts/actions.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.08043922369765066 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._