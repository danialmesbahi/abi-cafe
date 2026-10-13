# Graph Report - abi-cafe  (2026-10-13)

## Corpus Check
- 385 files · ~204,469 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 62 file(s) not represented in the graph (top: .css 54, (none) 6, .example 2)

## Summary
- 2369 nodes · 6560 edges · 109 communities (93 shown, 16 thin omitted)
- Extraction: 98% EXTRACTED · 2% INFERRED · 0% AMBIGUOUS · INFERRED: 100 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `3cc9a09e`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- home/data.ts
- Gramophone.tsx
- next
- surveys/data.ts
- security.ts
- toFaDigits
- MenuDesk.tsx
- MyCard.tsx
- [locale]/page.tsx
- seo.ts
- dependencies
- Browse.tsx
- TicketBooth.tsx
- counter/layout.tsx
- PricesRoom.tsx
- counter/actions.ts
- compilerOptions
- PageLoading
- WritingDesk.tsx
- payload
- [locale]/menu/page.tsx
- HarborHero.tsx
- RecordFlow.tsx
- preview-main.mjs
- passes.ts
- getPayloadClient
- payload.config.ts
- faNum
- members/server.ts
- Voices.ts
- llms.ts
- Tapes.tsx
- MenuExperience.tsx
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- Hall.ts
- Shell.tsx
- src/constants.ts
- access.ts
- keys.ts
- ItemCard.tsx
- actor
- games.ts
- trayStore.ts
- @playwright/test
- journal/[slug]/page.tsx
- PasswordForm.tsx
- SailNav.tsx
- seed.ts
- contracts/src/index.ts
- MenuHero.tsx
- persian.ts
- contracts/package.json
- compilerOptions
- Booth.tsx
- devDependencies
- Dooz.ts
- Notebook.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- Architecture doc
- SurveyRunner.tsx
- KeyBoard.tsx
- کار تیمی (Team workflow guide)
- Logbook.tsx
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- اتاق‌ها (staff rooms, one per door)
- gameToken.ts
- menu/queries.ts
- useHall.ts
- FlavorMap.tsx
- proxy.ts
- سرور آنلاین سایت (در حال ساخت)
- SignboardRoom.tsx
- games/package.json
- main
- @payloadcms/db-postgres
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- scripts
- SeasonFeature.tsx
- route.tsx
- HallView.tsx
- logout/route.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- Never invent café facts (prices, address, hours)
- [locale]/layout.tsx
- setup-password.sh
- tokens/package.json
- next.config.ts
- demo-voices.ts
- (payload)/layout.tsx
- web/package.json
- persianText.ts
- tokens/src/index.ts
- manifest.webmanifest/route.ts
- [locale]/not-found.tsx
- react
- install-git-hooks.sh

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 139 edges
2. `next` - 108 edges
3. `react` - 82 edges
4. `toFaDigits()` - 77 edges
5. `actor()` - 52 edges
6. `say()` - 47 edges
7. `payload` - 40 edges
8. `faNum()` - 36 edges
9. `holds()` - 36 edges
10. `logRoom()` - 33 edges

## Surprising Connections (you probably didn't know these)
- `Access always checked on the server, not by hiding buttons` --references--> `actor()`  [INFERRED]
  docs/phase2-design-fa.md → apps/web/src/modules/counter/rooms/server.ts
- `Three-stamp login sheet (phone, code, name/face)` --conceptually_related_to--> `normalizeMobile()`  [INFERRED]
  docs/profiles-plan-fa.md → packages/contracts/src/members.ts
- `Privacy and consent (masked phone, audit-log, account delete)` --conceptually_related_to--> `maskMobile()`  [INFERRED]
  docs/profiles-plan-fa.md → packages/contracts/src/members.ts
- `Never-rules (no secrets in git, no direct push to main, no fake café facts, no default pages)` --semantically_similar_to--> `Never invent café facts (prices, address, hours)`  [INFERRED] [semantically similar]
  docs/team-workflow-fa.md → CLAUDE.md
- `CLAUDE.md (project instructions for Claude)` --references--> `actor()`  [EXTRACTED]
  CLAUDE.md → apps/web/src/modules/counter/rooms/server.ts

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Shared hot-spot files requiring coordination** — apps_web_src_payload_config, apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_proxy, apps_web_next_config, docs_architecture_packages_tokens [EXTRACTED 1.00]
- **Blue Card login flow** — docs_profiles_plan_fa_three_stamp_login, docs_profiles_plan_fa_public_member_routes, docs_profiles_plan_fa_otp_requests, docs_profiles_plan_fa_member_sessions, docs_profiles_plan_fa_sms_otp_service [EXTRACTED 1.00]
- **Adding a staff area: key, door, room, actor guard** — apps_web_src_modules_identity_keys, apps_web_src_modules_counter_doors, apps_web_src_modules_counter_rooms_server_actor, claude_adding_area_procedure, docs_architecture_adding_future_modules, docs_phase2_design_fa_access_keys [INFERRED 0.85]
- **Today-only state that expires by Tehran date** — docs_phase2_design_fa_today_expiry_principle, docs_phase2_design_fa_menuitems_soldout, docs_phase2_design_fa_todayboard, docs_staff_guide_fa_chalkboard_room, apps_web_src_lib_tehran [INFERRED 0.85]

## Communities (109 total, 16 thin omitted)

### Community 0 - "home/data.ts"
Cohesion: 0.08
Nodes (55): addMonths(), BREAKS, d2g(), d2j(), daysBetween(), div(), fromJalali(), g2d() (+47 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "next"
Cohesion: 0.07
Nodes (41): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+33 more)

### Community 3 - "surveys/data.ts"
Cohesion: 0.07
Nodes (37): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getNotebook() (+29 more)

### Community 4 - "security.ts"
Cohesion: 0.11
Nodes (39): dynamic, MISSES, POST(), dynamic, POST(), POST(), dynamic, MISSES (+31 more)

### Community 5 - "toFaDigits"
Cohesion: 0.21
Nodes (18): formatDuration(), toFaDigits(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport (+10 more)

### Community 6 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (48): CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction(), first(), ItemDraft, ItemDraftInput (+40 more)

### Community 7 - "MyCard.tsx"
Cohesion: 0.10
Nodes (24): dynamic, MePage(), metadata, announceCard(), CardFace(), ERRORS, MyCard(), Profile() (+16 more)

### Community 8 - "[locale]/page.tsx"
Cohesion: 0.15
Nodes (18): HomePage(), revalidate, asMedia(), relativeUrl(), getPriceBook(), Drizzle, getLogbook(), Row (+10 more)

### Community 9 - "seo.ts"
Cohesion: 0.11
Nodes (36): robots(), AboutPage(), generateMetadata(), revalidate, CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN() (+28 more)

### Community 10 - "dependencies"
Cohesion: 0.09
Nodes (23): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+15 more)

### Community 11 - "Browse.tsx"
Cohesion: 0.20
Nodes (15): Browse(), Finding, START, anyHeard(), CALM, inSection(), lineUp(), matches() (+7 more)

### Community 12 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (33): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+25 more)

### Community 13 - "counter/layout.tsx"
Cohesion: 0.11
Nodes (17): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+9 more)

### Community 14 - "PricesRoom.tsx"
Cohesion: 0.12
Nodes (30): normalizeFa(), toLatinDigits(), slugify(), faMoney(), Sheet(), setShelfPricesAction(), PriceBook, PriceLine (+22 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.13
Nodes (22): dynamic, LoginPage(), metadata, safeNext(), forgetRate(), ActionResult, audit(), badgesAction() (+14 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading"
Cohesion: 0.13
Nodes (16): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+8 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.11
Nodes (32): deleteStoryAction(), openStoryAction(), saveStoryAction(), blockNode(), el(), FigureImage, imageOf(), Lex (+24 more)

### Community 19 - "payload"
Cohesion: 0.09
Nodes (26): href(), formatSlug(), slugField(), readingMinutes(), JOURNAL_LISTS, revalidateSite(), articleBlocks, EmbedBlock (+18 more)

### Community 20 - "[locale]/menu/page.tsx"
Cohesion: 0.16
Nodes (14): generateMetadata(), MEAL_LABEL, revalidate, lexicalToPlainText(), LexNode, itemsInText(), mentions(), Named (+6 more)

### Community 21 - "HarborHero.tsx"
Cohesion: 0.23
Nodes (10): Daypart, daypartNow(), GREETING, HarborHero(), HERO_ART, cx(), Key(), MenuKey() (+2 more)

### Community 22 - "RecordFlow.tsx"
Cohesion: 0.09
Nodes (28): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+20 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.09
Nodes (35): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+27 more)

### Community 24 - "passes.ts"
Cohesion: 0.14
Nodes (21): dynamic, POST(), dynamic, GET(), dynamic, GamesPage(), metadata, cleanFa() (+13 more)

### Community 25 - "getPayloadClient"
Cohesion: 0.16
Nodes (22): getPayloadClient, LAYOUTS, Story, Block, getStoryBody(), getWritingDesk(), idOf(), Sheet (+14 more)

### Community 26 - "payload.config.ts"
Cohesion: 0.08
Nodes (25): PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), AnalyticsEvents, Authors, group, JournalCategories, Tags, GamePasses, notifyVoiceTask (+17 more)

### Community 27 - "faNum"
Cohesion: 0.20
Nodes (19): faNum(), Toast, useToast(), logRoom(), setAnnouncementAction(), setOptionOutAction(), setOutAction(), setSpecialAction() (+11 more)

### Community 28 - "members/server.ts"
Cohesion: 0.07
Nodes (43): DELETE(), dynamic, GET(), codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deleteMember() (+35 more)

### Community 29 - "Voices.ts"
Cohesion: 0.18
Nodes (11): auditHooks(), AuditLog, AuditOptions, audit, dropPhoto(), idOf(), privateField(), syncPhoto() (+3 more)

### Community 30 - "llms.ts"
Cohesion: 0.15
Nodes (16): GET(), revalidate, GET(), revalidate, globalChange(), lastChange(), newest(), Payload (+8 more)

### Community 31 - "Tapes.tsx"
Cohesion: 0.15
Nodes (23): formatDayMonth(), RowFace(), PhotoView(), seekVoice, setVoiceSteps(), toggleVoice(), Stage(), DECK_LIGHT (+15 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.16
Nodes (25): DAYPART, daypartNow(), Group, MEAL_ART, MealGlyph(), MenuExperience(), MoodGlyph(), reduced() (+17 more)

### Community 33 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.16
Nodes (17): First-party analytics (no cookies, GPC/DNT respected, retention purge), فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, DailyStats (nightly rollup of raw events), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys), MenuItems visibility + soldOutOn (Tehran date) (+9 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "Hall.ts"
Cohesion: 0.15
Nodes (10): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, Invite (+2 more)

### Community 36 - "Shell.tsx"
Cohesion: 0.09
Nodes (42): dynamic, metadata, art(), dayLine(), dynamic, HELLO, hourNow(), LINE (+34 more)

### Community 37 - "src/constants.ts"
Cohesion: 0.17
Nodes (14): playCounts(), PublicVoice, TapeLike, AnalyticsEventInput, AnalyticsEventName, AnswerValue, baseMime(), Mood (+6 more)

### Community 38 - "access.ts"
Cohesion: 0.13
Nodes (18): guardFields(), allow(), allowField(), isStaff(), MEDIA_KEYS, nobody(), publishedOrStaff(), staffField() (+10 more)

### Community 39 - "keys.ts"
Cohesion: 0.13
Nodes (19): SECURE_COOKIES, ownerOrKeeper(), StaffPhotos, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+11 more)

### Community 40 - "ItemCard.tsx"
Cohesion: 0.20
Nodes (21): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+13 more)

### Community 41 - "actor"
Cohesion: 0.18
Nodes (22): addRecordAction(), clean(), removeRecordAction(), reorderRecordsAction(), saveRecordAction(), TONES, Words, AddSheet() (+14 more)

### Community 42 - "games.ts"
Cohesion: 0.12
Nodes (19): JoinPage(), metadata, claim(), Door(), go(), ERRORS, GamesApp(), GuestPass (+11 more)

### Community 43 - "trayStore.ts"
Cohesion: 0.26
Nodes (13): Tray(), addToTray(), clearTray(), empty, lines, listeners, load(), save() (+5 more)

### Community 44 - "@playwright/test"
Cohesion: 0.05
Nodes (28): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+20 more)

### Community 45 - "journal/[slug]/page.tsx"
Cohesion: 0.10
Nodes (26): ArticlePage(), authorLd(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), MediaLike, ORIGIN, formatDate() (+18 more)

### Community 46 - "PasswordForm.tsx"
Cohesion: 0.15
Nodes (18): MePage(), changePasswordAction(), PasswordResult, setNameAction(), Eye(), JsFlag(), NameEditor(), PenIcon() (+10 more)

### Community 47 - "SailNav.tsx"
Cohesion: 0.16
Nodes (13): CARD_EVENT, CardHint, readCardHint(), CardStamp(), HeaderShell(), NAV, NavKey, Move (+5 more)

### Community 48 - "seed.ts"
Cohesion: 0.10
Nodes (23): Item, MEALS, OFF_MENU, ctx(), main(), brand(), ctx(), dirname (+15 more)

### Community 49 - "contracts/src/index.ts"
Cohesion: 0.09
Nodes (21): deviceOf(), dynamic, POST(), ANALYTICS_EVENTS, VOICE_MOODS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema (+13 more)

### Community 50 - "MenuHero.tsx"
Cohesion: 0.28
Nodes (5): Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote()

### Community 51 - "persian.ts"
Cohesion: 0.22
Nodes (6): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, numberFmt, searchKey(), weekday

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "Booth.tsx"
Cohesion: 0.15
Nodes (18): decideVoiceAction(), dropVoicePhotoAction(), voiceWordsAction(), Booth(), decide(), dropPhoto(), saveWords(), EraseButton() (+10 more)

### Community 55 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 56 - "Dooz.ts"
Cohesion: 0.17
Nodes (10): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+2 more)

### Community 57 - "Notebook.tsx"
Cohesion: 0.17
Nodes (17): deleteSurveyAction(), saveSurveyAction(), setSurveyStatusAction(), SurveyWords, toBlocks(), TYPES, DraftQuestion, QType (+9 more)

### Community 58 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.14
Nodes (13): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), Journal reading page (reading bar, share box, read next) (+5 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "Architecture doc"
Cohesion: 0.20
Nodes (9): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), SeaweedFS S3 gateway service (:8333), Architecture doc, S3-compatible object storage for images/audio (access-checked voice file route), Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes) (+1 more)

### Community 61 - "SurveyRunner.tsx"
Cohesion: 0.16
Nodes (17): useSitePath(), AnalyticsTracker(), flush(), getSource(), optedOut(), queue, sessionId(), setSource() (+9 more)

### Community 62 - "KeyBoard.tsx"
Cohesion: 0.11
Nodes (35): dynamic, KeysPage(), metadata, createPersonAction(), keeper(), normUsername(), photoIdOf(), removePhotoAction() (+27 more)

### Community 63 - "کار تیمی (Team workflow guide)"
Cohesion: 0.16
Nodes (11): PR template (pull_request_template.md), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot), Postgres via Payload Drizzle adapter (push in dev, migrations in prod), کار تیمی (Team workflow guide) (+3 more)

### Community 64 - "Logbook.tsx"
Cohesion: 0.24
Nodes (10): Logbook, dayLabel(), DEVICE, fa(), faD(), Logbook(), smooth(), VERDICT (+2 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.16
Nodes (15): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off), پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), QrCodes collection (table/poster codes for analytics), راهنمای کارکنان (Staff guide), اتاقک شنیدن (listening booth: voice moderation stamps) (+7 more)

### Community 67 - "gameToken.ts"
Cohesion: 0.25
Nodes (6): token(), until(), wait(), gamesSecret(), sign(), signGuestToken()

### Community 68 - "menu/queries.ts"
Cohesion: 0.10
Nodes (23): ChoiceGroupVM, Bean(), Cube(), ING, TasteMeter(), DieCard(), TAG_LABEL, closeIcon (+15 more)

### Community 69 - "useHall.ts"
Cohesion: 0.25
Nodes (8): Closed, Invite, Line, Outgoing, Table, toList(), connect(), GameName

### Community 70 - "FlavorMap.tsx"
Cohesion: 0.38
Nodes (5): clamp(), Filter, FlavorMap(), toPos(), FlavorMap

### Community 71 - "proxy.ts"
Cohesion: 0.19
Nodes (8): defaultLocale, Locale, localeMeta, locales, config, proxy(), withSessionHeaders(), i18n / RTL (Persian default locale, clean URLs, logical properties)

### Community 72 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.29
Nodes (6): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, نکته‌ها

### Community 73 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 74 - "games/package.json"
Cohesion: 0.07
Nodes (29): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport, description, devDependencies (+21 more)

### Community 75 - "main"
Cohesion: 0.38
Nodes (4): main(), setup.sh script, main(), update.sh script

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.11
Nodes (13): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), /me «کارت من» page, member-sessions (abi_member cookie, 180 days) (+5 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 80 - "SeasonFeature.tsx"
Cohesion: 0.23
Nodes (13): Card(), seasonCardClass, SeasonDress(), SeasonFeature(), SeasonLeft(), SeasonPick, SeasonTile(), two() (+5 more)

### Community 81 - "route.tsx"
Cohesion: 0.20
Nodes (15): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+7 more)

### Community 82 - "HallView.tsx"
Cohesion: 0.17
Nodes (19): centre(), DoozState, DoozTable(), Player, Tag(), GameGlyph(), MarkO(), MarkX() (+11 more)

### Community 83 - "logout/route.ts"
Cohesion: 0.67
Nodes (3): dynamic, POST(), signOut()

### Community 84 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 86 - "[locale]/layout.tsx"
Cohesion: 0.12
Nodes (17): generateMetadata(), SiteLayout(), viewport, metadata, revalidate, isLocale(), cafeJsonLd(), DAY_MAP (+9 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "next.config.ts"
Cohesion: 0.29
Nodes (5): csp, dirname, httpsSite, nextConfig, securityHeaders

### Community 91 - "demo-voices.ts"
Cohesion: 0.16
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), ctx(), dirname (+4 more)

### Community 93 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 97 - "web/package.json"
Cohesion: 0.08
Nodes (23): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+15 more)

### Community 98 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 105 - "tokens/src/index.ts"
Cohesion: 0.50
Nodes (3): color, ColorToken, motion

### Community 122 - "react"
Cohesion: 0.14
Nodes (16): saveWindowAction(), Window, glide(), HOLDS, label(), SectionOrder(), Picker(), ShopWindow() (+8 more)

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **32 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+27 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 759 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **16 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Gramophone.tsx`, `surveys/data.ts`, `security.ts`, `toFaDigits`, `MenuDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `seo.ts`, `TicketBooth.tsx`, `counter/layout.tsx`, `PricesRoom.tsx`, `counter/actions.ts`, `WritingDesk.tsx`, `payload`, `[locale]/menu/page.tsx`, `HarborHero.tsx`, `RecordFlow.tsx`, `passes.ts`, `getPayloadClient`, `faNum`, `members/server.ts`, `llms.ts`, `Tapes.tsx`, `MenuExperience.tsx`, `Shell.tsx`, `ItemCard.tsx`, `actor`, `games.ts`, `journal/[slug]/page.tsx`, `PasswordForm.tsx`, `SailNav.tsx`, `MenuHero.tsx`, `Notebook.tsx`, `SurveyRunner.tsx`, `KeyBoard.tsx`, `Logbook.tsx`, `menu/queries.ts`, `proxy.ts`, `SignboardRoom.tsx`, `SeasonFeature.tsx`, `route.tsx`, `[locale]/layout.tsx`, `next.config.ts`, `(payload)/layout.tsx`, `web/package.json`, `[locale]/not-found.tsx`, `react`?**
  _High betweenness centrality (0.250) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _32 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `home/data.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.07769973661106233 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `home/data.ts`, `Gramophone.tsx`, `next`, `surveys/data.ts`, `toFaDigits`, `MenuDesk.tsx`, `MyCard.tsx`, `[locale]/page.tsx`, `Browse.tsx`, `TicketBooth.tsx`, `counter/layout.tsx`, `PricesRoom.tsx`, `counter/actions.ts`, `WritingDesk.tsx`, `[locale]/menu/page.tsx`, `HarborHero.tsx`, `RecordFlow.tsx`, `getPayloadClient`, `faNum`, `Tapes.tsx`, `MenuExperience.tsx`, `Shell.tsx`, `ItemCard.tsx`, `actor`, `games.ts`, `trayStore.ts`, `journal/[slug]/page.tsx`, `PasswordForm.tsx`, `SailNav.tsx`, `MenuHero.tsx`, `Booth.tsx`, `Notebook.tsx`, `SurveyRunner.tsx`, `KeyBoard.tsx`, `menu/queries.ts`, `useHall.ts`, `FlavorMap.tsx`, `SignboardRoom.tsx`, `Insights.tsx`, `SeasonFeature.tsx`, `HallView.tsx`, `[locale]/layout.tsx`, `(payload)/layout.tsx`, `web/package.json`?**
  _High betweenness centrality (0.164) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08583959899749373 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `home/data.ts`, `next`, `surveys/data.ts`, `security.ts`, `MenuDesk.tsx`, `[locale]/page.tsx`, `seo.ts`, `TicketBooth.tsx`, `PricesRoom.tsx`, `counter/actions.ts`, `WritingDesk.tsx`, `[locale]/menu/page.tsx`, `passes.ts`, `faNum`, `members/server.ts`, `llms.ts`, `Shell.tsx`, `src/constants.ts`, `actor`, `journal/[slug]/page.tsx`, `PasswordForm.tsx`, `contracts/src/index.ts`, `Booth.tsx`, `Notebook.tsx`, `KeyBoard.tsx`, `menu/queries.ts`, `SignboardRoom.tsx`, `route.tsx`, `logout/route.ts`, `react`?**
  _High betweenness centrality (0.068) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._