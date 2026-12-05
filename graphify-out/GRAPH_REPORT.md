# Graph Report - Abi Cafe - Shifts  (2026-12-05)

## Corpus Check
- 602 files · ~356,138 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 93 file(s) not represented in the graph (top: .css 80, (none) 9, .example 2)

## Summary
- 3815 nodes · 11229 edges · 179 communities (139 shown, 40 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 135 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `c0d1c0ad`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Stats.tsx
- Gramophone.tsx
- Booth.tsx
- preview-main.mjs
- MusicRoom.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- attendanceActions.ts
- security.ts
- dependencies
- games.ts
- TicketBooth.tsx
- home/data.ts
- TableRoom.tsx
- payload
- compilerOptions
- PageLoading
- WritingDesk.tsx
- FlavorMap.tsx
- TodayBoard.tsx
- [locale]/page.tsx
- SurveyRunner.tsx
- shifts/actions.ts
- games/package.json
- PricesRoom.tsx
- apps_web_src_payload_types
- toFaDigits
- ItemSheet.tsx
- MenuExperience.tsx
- ItemRow.tsx
- Dooz.ts
- next
- CLAUDE.md (project instructions for Claude)
- scripts
- src/constants.ts
- keys/page.tsx
- instagramFeed.ts
- counter/layout.tsx
- Shell.tsx
- Voices.ts
- contracts/src/index.ts
- trayStore.ts
- holds
- reports/data.ts
- track
- MenuDesk.tsx
- Voices.ts
- proxy.ts
- views.tsx
- next
- ShopWindow.tsx
- contracts/package.json
- compilerOptions
- ShiftRoom.tsx
- menu/queries.ts
- site.ts
- counter/actions.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- games/actions.ts
- time.ts
- web/package.json
- state.ts
- menu/route.ts
- revalidate.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- browser.sh
- jalali.ts
- devDependencies
- skins.ts
- menu/actions.ts
- passes.ts
- SurveyResults.tsx
- کار تیمی (Team workflow guide)
- qr.ts
- update.sh
- faNum
- طرح پروفایل مهمان‌ها («کارت آبی»)
- Insights.tsx
- Dooz
- menu/[slug]/page.tsx
- next.config.ts
- Tapes.tsx
- surveys/data.ts
- seo-round2.test.ts
- SailNav.tsx
- (payload)/layout.tsx
- run.sh
- setup-password.sh
- tokens/package.json
- SiteFooter.tsx
- Hall
- backup.sh
- SectionGate
- ping/route.ts
- @payloadcms/db-postgres
- about/page.tsx
- inkCenter.ts
- [locale]/games/page.tsx
- read.mjs
- EngineRoom.tsx
- engine.test.ts
- MyCard.tsx
- pwa.ts
- season.spec.ts
- demo-voices.ts
- persian.ts
- سرور آنلاین سایت (در حال ساخت)
- helpers.ts
- SeasonLayer.tsx
- dependencies
- tables/data.ts
- SignboardRoom.tsx
- counter/page.tsx
- install.sh
- engine.test.ts
- SeasonFeature.tsx
- engine/page.tsx
- Architecture doc
- devDependencies
- voices/queries.ts
- keys.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- دفتر شیفت و حضور کافه
- ipad.cjs
- migrations/index.ts
- seed.ts
- phone.cjs
- session.ts
- Morning daily job (archive board, expire sold-out, roll up stats)
- install-git-hooks.sh
- room.spec.ts
- tokens/src/index.ts
- cdn-mode.sh
- engine-setup.sh
- Hall.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- اتاق‌ها (staff rooms, one per door)
- 20261031_015100_v26_cup_layers.ts
- counter-music.spec.ts
- normalizeMobile
- voice.spec.ts
- config.ts
- addMonths
- LiveRefresh.tsx
- scripts
- @playwright/test
- Never invent café facts (prices, address, hours)
- payload.config.ts
- notes.ts
- serverErrors.ts
- scripts
- engine.spec.ts
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 179 edges
2. `toFaDigits()` - 148 edges
3. `next` - 143 edges
4. `react` - 119 edges
5. `actor()` - 89 edges
6. `faNum()` - 74 edges
7. `say()` - 68 edges
8. `payload` - 56 edges
9. `@payloadcms/db-postgres` - 51 edges
10. `holds()` - 49 edges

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

## Communities (179 total, 40 thin omitted)

### Community 0 - "Stats.tsx"
Cohesion: 0.18
Nodes (25): Bars(), Card(), dayFmt, Delta(), Empty(), fa(), fa1(), Funnel() (+17 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.07
Nodes (55): formatDuration(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton() (+47 more)

### Community 3 - "preview-main.mjs"
Cohesion: 0.13
Nodes (28): acquireLock(), alive(), cwdOf(), die(), force, gamesLog, gamesUp(), git() (+20 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.06
Nodes (62): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+54 more)

### Community 5 - "members/server.ts"
Cohesion: 0.07
Nodes (44): DELETE(), dynamic, codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deleteMember(), deviceOf() (+36 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.11
Nodes (51): getPayloadClient, logoutAction(), saveWindowAction(), deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story (+43 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (37): ArticlePage(), authorLd(), generateMetadata(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike (+29 more)

### Community 8 - "attendanceActions.ts"
Cohesion: 0.09
Nodes (55): tehranDate(), down(), up(), readAttendanceMonthAction(), readAttendanceQueueAction(), readCashierCodeAction(), readDutyPlansAction(), respond() (+47 more)

### Community 9 - "security.ts"
Cohesion: 0.08
Nodes (58): dynamic, MISSES, POST(), dynamic, POST(), dynamic, GET(), dynamic (+50 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (39): centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door(), go() (+31 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.10
Nodes (26): ExitIcon(), Leave(), LogoutKey(), NameEditor(), PenIcon(), at(), Batch, clock (+18 more)

### Community 13 - "home/data.ts"
Cohesion: 0.15
Nodes (26): daysBetween(), JALALI_MONTHS, jalaliDayMonth(), toJalali(), toVM(), fa(), LENGTHS, SeasonDraft (+18 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.09
Nodes (36): blockTableAction(), createTableAction(), nameOf(), nameTaken(), pauseTableAction(), renameTableAction(), CopyGlyph(), dayOf() (+28 more)

### Community 15 - "payload"
Cohesion: 0.10
Nodes (28): guardFields(), GamePasses, allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf() (+20 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.10
Nodes (20): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+12 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (29): Block, blockNode(), el(), FigureImage, imageOf(), Lex, lexText(), newKey() (+21 more)

### Community 19 - "FlavorMap.tsx"
Cohesion: 0.08
Nodes (27): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, Answer (+19 more)

### Community 20 - "TodayBoard.tsx"
Cohesion: 0.10
Nodes (31): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Sheet() (+23 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.15
Nodes (17): generateMetadata(), HomePage(), revalidate, HarborHero(), HERO_ART, HomeFlow(), SpotlightWall(), Daypart (+9 more)

### Community 22 - "SurveyRunner.tsx"
Cohesion: 0.07
Nodes (45): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), FirstAsk() (+37 more)

### Community 23 - "shifts/actions.ts"
Cohesion: 0.07
Nodes (54): down(), up(), acceptCoverageAction(), change(), coverageNeedAction(), deleteAbsenceAction(), deleteShiftAction(), saveAbsenceAction() (+46 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (36): PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing(), parseThousands() (+28 more)

### Community 26 - "apps_web_src_payload_types"
Cohesion: 0.16
Nodes (25): CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate (+17 more)

### Community 27 - "toFaDigits"
Cohesion: 0.17
Nodes (29): toFaDigits(), Dropdown(), readClockAction(), stampAttendanceAction(), AttendanceClock(), submit(), tick(), AttendanceEntry() (+21 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.14
Nodes (22): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+14 more)

### Community 29 - "MenuExperience.tsx"
Cohesion: 0.10
Nodes (32): DISC_ART, ITEM_ART, DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MenuExperience() (+24 more)

### Community 30 - "ItemRow.tsx"
Cohesion: 0.14
Nodes (28): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+20 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.20
Nodes (11): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+3 more)

### Community 32 - "next"
Cohesion: 0.14
Nodes (18): dynamic, LoginPage(), metadata, safeNext(), useBadges(), Now, nowInTehran(), onHover (+10 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.18
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Pattern family (دریای آبی، دفترچه‌ی کافه، لنج) in design/patterns (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "src/constants.ts"
Cohesion: 0.07
Nodes (47): metadata, RecordPage(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport (+39 more)

### Community 36 - "keys/page.tsx"
Cohesion: 0.48
Nodes (6): dynamic, KeysPage(), metadata, onThisSite(), offKeys(), keysOf()

### Community 37 - "instagramFeed.ts"
Cohesion: 0.07
Nodes (47): GET(), revalidate, GET(), Init, kept, outboundFetch(), proxyAgent(), Album() (+39 more)

### Community 38 - "counter/layout.tsx"
Cohesion: 0.10
Nodes (31): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+23 more)

### Community 39 - "Shell.tsx"
Cohesion: 0.10
Nodes (29): ClosedRoom(), dynamic, metadata, dynamic, MePage(), metadata, badgesAction(), BadgeContext (+21 more)

### Community 40 - "Voices.ts"
Cohesion: 0.16
Nodes (12): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+4 more)

### Community 41 - "contracts/src/index.ts"
Cohesion: 0.10
Nodes (21): deviceOf(), dynamic, POST(), dynamic, POST(), attribute(), ANALYTICS_EVENTS, QuestionShape (+13 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.21
Nodes (18): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+10 more)

### Community 43 - "holds"
Cohesion: 0.11
Nodes (26): isStaff(), ownerOrKeeper(), StaffPhotos, holds(), canManageShifts(), createAbsence(), editOwnAbsence(), manageSchedule() (+18 more)

### Community 44 - "reports/data.ts"
Cohesion: 0.12
Nodes (23): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+15 more)

### Community 45 - "track"
Cohesion: 0.15
Nodes (18): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), getSource(), optedOut() (+10 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.06
Nodes (45): roomScrollBack(), roomScrollTo(), roomScrollY(), faMoney(), DeskShelf, blank(), Filters, GAPS (+37 more)

### Community 47 - "Voices.ts"
Cohesion: 0.14
Nodes (14): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+6 more)

### Community 48 - "proxy.ts"
Cohesion: 0.19
Nodes (13): sectionOfPath(), guestMode(), guestModeNow(), modesNow(), config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS (+5 more)

### Community 49 - "views.tsx"
Cohesion: 0.11
Nodes (23): Desk, DeskCategory, DeskItem, HOURS, Option, QUARTERS, TimePick(), usePhone() (+15 more)

### Community 50 - "next"
Cohesion: 0.08
Nodes (40): dynamic, GamesRoom(), metadata, dynamic, MenuRoom(), metadata, dynamic, metadata (+32 more)

### Community 51 - "ShopWindow.tsx"
Cohesion: 0.12
Nodes (27): dynamic, HomeRoom(), metadata, getShelf(), idOf(), Pick, SeasonSheet, Shelf (+19 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "ShiftRoom.tsx"
Cohesion: 0.07
Nodes (65): CalendarColumn(), hourText(), Props, calendarDay(), add(), CalendarEntry, Change, newPart() (+57 more)

### Community 55 - "menu/queries.ts"
Cohesion: 0.08
Nodes (27): NEW, ChoiceGroupVM, Bean(), Cube(), CupDiagram(), ING, TasteMeter(), Menu (+19 more)

### Community 56 - "site.ts"
Cohesion: 0.09
Nodes (30): GET(), revalidate, GET(), revalidate, robots(), everything(), globalChange(), lastChange() (+22 more)

### Community 57 - "counter/actions.ts"
Cohesion: 0.08
Nodes (52): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+44 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.18
Nodes (17): Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops) (+9 more)

### Community 59 - "games/actions.ts"
Cohesion: 0.23
Nodes (15): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+7 more)

### Community 60 - "time.ts"
Cohesion: 0.14
Nodes (21): dynamic, metadata, ShiftPage(), KeyGlyph(), save(), CashierDisplay(), tick(), DutyPlan (+13 more)

### Community 61 - "web/package.json"
Cohesion: 0.09
Nodes (22): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+14 more)

### Community 62 - "state.ts"
Cohesion: 0.14
Nodes (20): manifest(), bootEngine(), forcedOff(), storedModes(), withCeiling(), closed, EngineLog, EngineRoom (+12 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.08
Nodes (29): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+21 more)

### Community 64 - "revalidate.ts"
Cohesion: 0.11
Nodes (19): href(), formatSlug(), slugField(), JOURNAL_LISTS, revalidateSite(), warmPage(), Authors, group (+11 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "browser.sh"
Cohesion: 0.14
Nodes (13): ABI_SHIFT_EPOCH, ABI_SHIFT_SUITE, ABI_SHIFT_TEST_CONTAINER, ABI_SHIFT_TEST_PASSWORD, DATABASE_URL, NEXT_PUBLIC_SITE_URL, NEXT_TELEMETRY_DISABLED, PAYLOAD_MIGRATING (+5 more)

### Community 67 - "jalali.ts"
Cohesion: 0.35
Nodes (13): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+5 more)

### Community 68 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 69 - "skins.ts"
Cohesion: 0.21
Nodes (13): SkinPicker(), categorySkin(), INK_SKIN, isSkin(), itemSkin(), Skin, SKIN_VALUES, SkinDef (+5 more)

### Community 70 - "menu/actions.ts"
Cohesion: 0.09
Nodes (28): CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction(), first(), Flags, ItemDraft (+20 more)

### Community 71 - "passes.ts"
Cohesion: 0.24
Nodes (8): token(), until(), wait(), sign(), signGuestToken(), verifyGuestToken(), guestNameSchema, passClaimSchema

### Community 72 - "SurveyResults.tsx"
Cohesion: 0.27
Nodes (7): Bar(), fa(), MOOD_FA, SurveyResults(), ACTIONS, VoiceDoc, @payloadcms/ui

### Community 73 - "کار تیمی (Team workflow guide)"
Cohesion: 0.18
Nodes (10): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), S3-compatible object storage for images/audio (access-checked voice file route) (+2 more)

### Community 74 - "qr.ts"
Cohesion: 0.20
Nodes (12): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+4 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "faNum"
Cohesion: 0.09
Nodes (37): faNum(), Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove() (+29 more)

### Community 77 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.11
Nodes (13): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, member-sessions (abi_member cookie, 180 days) (+5 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 80 - "menu/[slug]/page.tsx"
Cohesion: 0.17
Nodes (19): generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, ItemPage(), TAG_LABEL, DIET_TAGS, findItem() (+11 more)

### Community 81 - "next.config.ts"
Cohesion: 0.18
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "Tapes.tsx"
Cohesion: 0.06
Nodes (63): formatDayMonth(), Browse(), Finding, RowFace(), START, BODY, cord(), CORD_DOWN (+55 more)

### Community 83 - "surveys/data.ts"
Cohesion: 0.18
Nodes (17): DraftQuestion, getNotebook(), NoteSurvey, QType, toDraft(), aggregateSurvey(), answersOf(), csvCell() (+9 more)

### Community 84 - "seo-round2.test.ts"
Cohesion: 0.10
Nodes (29): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+21 more)

### Community 85 - "SailNav.tsx"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "run.sh"
Cohesion: 0.25
Nodes (7): ABI_SHIFT_TEST_CONTAINER, DATABASE_URL, PAYLOAD_SECRET, POSTGRES_PASSWORD, S3_BUCKET, run.sh script, SKIP_DB_MIGRATIONS

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SiteFooter.tsx"
Cohesion: 0.25
Nodes (13): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+5 more)

### Community 91 - "Hall"
Cohesion: 0.21
Nodes (5): clear(), Guest, Hall, isReadyGame(), GuestClaims

### Community 93 - "SectionGate"
Cohesion: 0.19
Nodes (10): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+2 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 96 - "about/page.tsx"
Cohesion: 0.27
Nodes (6): AboutPage(), generateMetadata(), revalidate, DAY_FA, OpeningHours(), getSiteSettings

### Community 97 - "inkCenter.ts"
Cohesion: 0.24
Nodes (13): Fit, inkOf(), boxOf(), centerInk(), inkBox(), inkWorker(), inWorker(), keep() (+5 more)

### Community 98 - "[locale]/games/page.tsx"
Cohesion: 0.23
Nodes (10): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+2 more)

### Community 99 - "read.mjs"
Cohesion: 0.21
Nodes (11): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+3 more)

### Community 100 - "EngineRoom.tsx"
Cohesion: 0.14
Nodes (22): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+14 more)

### Community 101 - "engine.test.ts"
Cohesion: 0.24
Nodes (19): currentSessionId(), device(), engineConfigured(), engineOwner(), engineSession(), ensureEngine(), loadEngine(), lockEngine() (+11 more)

### Community 102 - "MyCard.tsx"
Cohesion: 0.10
Nodes (26): dynamic, MePage(), metadata, avatarOf(), announceCard(), CARD_EVENT, CardHint, readCardHint() (+18 more)

### Community 103 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 104 - "season.spec.ts"
Cohesion: 0.20
Nodes (7): MONTH_THEMES, adminApi(), MORE, now, OFF, setSeason(), thisMonth

### Community 105 - "demo-voices.ts"
Cohesion: 0.13
Nodes (14): Item, MEALS, Demo, DEMOS, dirname, hum(), ref(), run() (+6 more)

### Community 107 - "persian.ts"
Cohesion: 0.24
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, toLatinDigits(), weekday, slugify()

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "helpers.ts"
Cohesion: 0.24
Nodes (3): pages, isOn(), settled()

### Community 111 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 112 - "tables/data.ts"
Cohesion: 0.23
Nodes (10): dynamic, metadata, TablesRoom(), Drizzle, getTables(), qrSvg(), Row, Table (+2 more)

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.10
Nodes (37): Signboard, faShort(), openState, shiftEnd(), tehranNow(), toClock(), toMin(), weekLines() (+29 more)

### Community 114 - "counter/page.tsx"
Cohesion: 0.22
Nodes (12): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+4 more)

### Community 116 - "engine.test.ts"
Cohesion: 0.20
Nodes (7): base32(), totpAt(), RFC-6238, RFC-6238, qrcode, bytes, require

### Community 117 - "SeasonFeature.tsx"
Cohesion: 0.23
Nodes (13): Card(), houseCardClass, seasonCardClass, SeasonFeature(), SeasonLeft(), SeasonPick, seasonRowClass, SeasonTile() (+5 more)

### Community 118 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 119 - "Architecture doc"
Cohesion: 0.24
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 120 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 121 - "voices/queries.ts"
Cohesion: 0.29
Nodes (7): metadata, revalidate, VoicesPage(), ORG_ID, getPublicVoices(), photoOf(), playCounts()

### Community 122 - "keys.ts"
Cohesion: 0.12
Nodes (19): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), SECURE_COOKIES, audit, guardDelete(), guardKeepers(), keepersAfter(), Person, selfOrKeeper() (+11 more)

### Community 123 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 124 - "دفتر شیفت و حضور کافه"
Cohesion: 0.40
Nodes (4): آزمون محلی, برنامه کار, ثبت حضور و کارکرد, دفتر شیفت و حضور کافه

### Community 125 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 127 - "seed.ts"
Cohesion: 0.07
Nodes (26): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+18 more)

### Community 128 - "phone.cjs"
Cohesion: 0.25
Nodes (6): { chromium }, dir, path, repo, test, url

### Community 129 - "session.ts"
Cohesion: 0.20
Nodes (15): dynamic, JournalRoom(), metadata, dynamic, metadata, MusicPage(), getWritingDesk(), idOf() (+7 more)

### Community 130 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.31
Nodes (8): First-party analytics (no cookies, GPC/DNT respected, retention purge), Payload DB-backed job queue (notifyVoice, purgeAnalytics), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 133 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 137 - "Hall.ts"
Cohesion: 0.33
Nodes (5): GuestT, HallState, Invite, GAMES, @colyseus/schema

### Community 138 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 139 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.18
Nodes (10): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door), ویترین (homepage shop-window room «صفحهٔ اول») (+2 more)

### Community 140 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 143 - "normalizeMobile"
Cohesion: 0.33
Nodes (8): SignIn(), send(), verify(), phone(), memberProfileSchema, latinDigits(), normalizeMobile(), normalizeOtp()

### Community 144 - "voice.spec.ts"
Cohesion: 0.40
Nodes (4): call(), created, photoFile, speak()

### Community 145 - "config.ts"
Cohesion: 0.22
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 146 - "addMonths"
Cohesion: 0.50
Nodes (5): addMonths(), monthsRange(), href(), move(), lastYear

### Community 147 - "LiveRefresh.tsx"
Cohesion: 0.50
Nodes (4): firstAnswer, heard(), LIVE_EVENT, LiveRefresh()

### Community 148 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 152 - "payload.config.ts"
Cohesion: 0.14
Nodes (15): clean(), KEEP, onCollection(), onGlobal(), persianText(), AnalyticsEvents, MEDIA_KEYS, notifyVoiceTask (+7 more)

### Community 153 - "notes.ts"
Cohesion: 0.10
Nodes (33): Body(), ForYou(), mark(), createNoteAction(), fresh(), mark(), markNoteAction(), NoteInput (+25 more)

### Community 166 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 186 - "engine.spec.ts"
Cohesion: 0.12
Nodes (7): OWNED, codes, tag, BASE, KEEPER, ROOMS, @axe-core/playwright

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.25
Nodes (7): امنیت، به زبان ساده, برنامه شیفت‌ها, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **52 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+47 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1163 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **40 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Stats.tsx`, `session.ts`, `Gramophone.tsx`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `attendanceActions.ts`, `security.ts`, `TicketBooth.tsx`, `TableRoom.tsx`, `config.ts`, `WritingDesk.tsx`, `FlavorMap.tsx`, `LiveRefresh.tsx`, `[locale]/page.tsx`, `SurveyRunner.tsx`, `shifts/actions.ts`, `notes.ts`, `apps_web_src_payload_types`, `toFaDigits`, `ItemSheet.tsx`, `MenuExperience.tsx`, `ItemRow.tsx`, `src/constants.ts`, `keys/page.tsx`, `serverErrors.ts`, `counter/layout.tsx`, `Shell.tsx`, `instagramFeed.ts`, `contracts/src/index.ts`, `track`, `MenuDesk.tsx`, `proxy.ts`, `views.tsx`, `next`, `ShopWindow.tsx`, `ShiftRoom.tsx`, `site.ts`, `counter/actions.ts`, `games/actions.ts`, `time.ts`, `web/package.json`, `state.ts`, `revalidate.ts`, `menu/actions.ts`, `faNum`, `menu/[slug]/page.tsx`, `next.config.ts`, `Tapes.tsx`, `seo-round2.test.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `SectionGate`, `about/page.tsx`, `[locale]/games/page.tsx`, `EngineRoom.tsx`, `engine.test.ts`, `MyCard.tsx`, `tables/data.ts`, `counter/page.tsx`, `SeasonFeature.tsx`, `engine/page.tsx`, `voices/queries.ts`?**
  _High betweenness centrality (0.225) - this node is a cross-community bridge._
- **Are the 3 inferred relationships involving `actor()` (e.g. with `Access always checked on the server, not by hiding buttons` and `shifts/attendance.test.ts`) actually correct?**
  _`actor()` has 3 INFERRED edges - model-reasoned connections that need verification._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _52 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `react` connect `TicketBooth.tsx` to `Stats.tsx`, `session.ts`, `Booth.tsx`, `Gramophone.tsx`, `MusicRoom.tsx`, `getPayloadClient`, `journal/[slug]/page.tsx`, `games.ts`, `TableRoom.tsx`, `PageLoading`, `WritingDesk.tsx`, `FlavorMap.tsx`, `TodayBoard.tsx`, `[locale]/page.tsx`, `SurveyRunner.tsx`, `shifts/actions.ts`, `LiveRefresh.tsx`, `notes.ts`, `PricesRoom.tsx`, `toFaDigits`, `ItemSheet.tsx`, `MenuExperience.tsx`, `ItemRow.tsx`, `next`, `src/constants.ts`, `counter/layout.tsx`, `Shell.tsx`, `trayStore.ts`, `track`, `MenuDesk.tsx`, `views.tsx`, `ShopWindow.tsx`, `ShiftRoom.tsx`, `menu/queries.ts`, `counter/actions.ts`, `time.ts`, `web/package.json`, `menu/route.ts`, `SurveyResults.tsx`, `faNum`, `Insights.tsx`, `menu/[slug]/page.tsx`, `Tapes.tsx`, `seo-round2.test.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `about/page.tsx`, `EngineRoom.tsx`, `MyCard.tsx`, `SeasonLayer.tsx`, `SignboardRoom.tsx`, `SeasonFeature.tsx`, `engine/page.tsx`?**
  _High betweenness centrality (0.110) - this node is a cross-community bridge._
- **Should `Booth.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.06582952815829528 - nodes in this community are weakly interconnected._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._