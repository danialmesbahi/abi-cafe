# Graph Report - Abi Cafe  (2026-10-28)

## Corpus Check
- 504 files · ~297,593 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 86 file(s) not represented in the graph (top: .css 73, (none) 8, .example 2)

## Summary
- 3215 nodes · 8898 edges · 164 communities (132 shown, 32 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 105 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `fba0176d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- PhoneCorner.tsx
- Gramophone.tsx
- Back.tsx
- instagramFeed.ts
- site.ts
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- toFaDigits
- Stats.tsx
- dependencies
- games.ts
- MusicRoom.tsx
- toFaDigits
- jalali.ts
- Notebook.tsx
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- src/constants.ts
- کار تیمی (Team workflow guide)
- [locale]/page.tsx
- ItemCard.tsx
- preview-main.mjs
- games/package.json
- PricesRoom.tsx
- site.ts
- useToast
- ItemSheet.tsx
- faNum
- engine/page.tsx
- Dooz.ts
- MenuExperience.tsx
- CLAUDE.md (project instructions for Claude)
- scripts
- اتاق‌ها (staff rooms, one per door)
- Tapes.tsx
- Shell.tsx
- [locale]/menu/page.tsx
- kit.tsx
- seed.ts
- payload.config.ts
- trayStore.ts
- KeyBoard.tsx
- sitemap.ts
- Booth.tsx
- MenuDesk.tsx
- RecordFlow.tsx
- app-icon.cjs
- payload
- next
- counter/layout.tsx
- contracts/package.json
- compilerOptions
- [locale]/layout.tsx
- security.ts
- import-music.ts
- Surveys.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- scripts
- ref_path
- web/package.json
- WaysTable.tsx
- menu/route.ts
- counter/actions.ts
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Architecture doc
- home/data.ts
- devDependencies
- MenuDesk
- useInstall.ts
- passes.ts
- members/collections.ts
- boot.ts
- TicketBooth.tsx
- update.sh
- payload.ts
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- keys.ts
- EngineRoom.tsx
- next.config.ts
- instagram.ts
- Voices.ts
- config.ts
- contracts/src/index.ts
- (payload)/layout.tsx
- views.tsx
- setup-password.sh
- tokens/package.json
- Users.ts
- Hall
- backup.sh
- SectionGate.tsx
- ping/route.ts
- tehranDate
- pwa.ts
- @payloadcms/db-postgres
- state.ts
- Dooz
- tokens/src/index.ts
- menu/constants.ts
- shot.mjs
- RecordFlow.tsx
- llms.ts
- qr.ts
- track
- سرور آنلاین سایت (در حال ساخت)
- devDependencies
- persian.ts
- migrations/index.ts
- scripts
- SignboardRoom.tsx
- Posts.ts
- install.sh
- dependencies
- @playwright/test
- HarborHero.tsx
- serverErrors.ts
- طرح پروفایل مهمان‌ها («کارت آبی»)
- route.tsx
- surveys/queries.ts
- skins.ts
- matchScore
- persian.ts
- engine/server.ts
- persianText.ts
- Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)
- SheetSwipe.tsx
- MyCard.tsx
- install-git-hooks.sh
- AGENTS.md
- Morning daily job (archive board, expire sold-out, roll up stats)
- cdn-mode.sh
- engine-setup.sh
- [locale]/games/page.tsx
- Three-stamp login sheet (phone, code, name/face)
- InstagramShelf.tsx
- ForYou.tsx
- season.spec.ts
- ref_vitest
- fonts.ts
- SeasonLayer.tsx
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 163 edges
2. `next` - 128 edges
3. `toFaDigits()` - 108 edges
4. `react` - 103 edges
5. `actor()` - 63 edges
6. `faNum()` - 60 edges
7. `say()` - 58 edges
8. `payload` - 44 edges
9. `MenuDesk()` - 40 edges
10. `holds()` - 38 edges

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

## Communities (164 total, 32 thin omitted)

### Community 0 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (49): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+41 more)

### Community 2 - "Back.tsx"
Cohesion: 0.11
Nodes (18): RATES, VoiceAudio, Back(), Bars(), EraseButton(), Tab, TABS, BoothVoice (+10 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 4 - "site.ts"
Cohesion: 0.16
Nodes (18): robots(), AboutPage(), revalidate, JournalPage(), metadata, revalidate, metadata, revalidate (+10 more)

### Community 5 - "members/server.ts"
Cohesion: 0.09
Nodes (37): codeHashOf(), CodeResult, CONSENT_VERSION, currentMember(), deviceOf(), hmac(), Jar, MEMBER_COOKIE (+29 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.11
Nodes (55): getPayloadClient, saveWindowAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction(), first() (+47 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.09
Nodes (29): ArticlePage(), authorLd(), generateStaticParams(), revalidate, asMedia(), mediaAbsoluteUrl(), MediaLike, ORIGIN (+21 more)

### Community 8 - "toFaDigits"
Cohesion: 0.23
Nodes (14): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+6 more)

### Community 9 - "Stats.tsx"
Cohesion: 0.06
Nodes (68): DEVICES, Drizzle, getStats(), HOSTS, ItemRow, MENU_EVENTS, n(), pageLabel() (+60 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (24): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+16 more)

### Community 11 - "games.ts"
Cohesion: 0.08
Nodes (41): centre(), DoozState, DoozTable(), Player, Tag(), claim(), Door(), go() (+33 more)

### Community 12 - "MusicRoom.tsx"
Cohesion: 0.06
Nodes (59): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+51 more)

### Community 13 - "toFaDigits"
Cohesion: 0.18
Nodes (19): JALALI_MONTHS, jalaliDayMonth(), toJalali(), SeasonSheet, fa(), LENGTHS, SeasonDraft, SeasonPicker() (+11 more)

### Community 14 - "jalali.ts"
Cohesion: 0.35
Nodes (13): BREAKS, d2g(), d2j(), div(), fromJalali(), g2d(), isLeapJalali(), j2d() (+5 more)

### Community 15 - "Notebook.tsx"
Cohesion: 0.18
Nodes (15): saveSurveyAction(), setSurveyStatusAction(), SurveyWords, toBlocks(), TYPES, DraftQuestion, QType, blankQ() (+7 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (18): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+10 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.09
Nodes (41): dynamic, JournalRoom(), metadata, deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story (+33 more)

### Community 19 - "src/constants.ts"
Cohesion: 0.11
Nodes (28): flush(), flushTrack(), getSource(), optedOut(), queue, sessionId(), track(), FirstAsk() (+20 more)

### Community 20 - "کار تیمی (Team workflow guide)"
Cohesion: 0.15
Nodes (14): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+6 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.15
Nodes (14): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, HomeFlow(), Slotted, SpotlightWall(), getHomePage (+6 more)

### Community 22 - "ItemCard.tsx"
Cohesion: 0.11
Nodes (38): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+30 more)

### Community 23 - "preview-main.mjs"
Cohesion: 0.08
Nodes (37): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+29 more)

### Community 24 - "games/package.json"
Cohesion: 0.12
Nodes (17): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+9 more)

### Community 25 - "PricesRoom.tsx"
Cohesion: 0.09
Nodes (37): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceSection, PriceShelf, PriceVariant, isMissing() (+29 more)

### Community 26 - "site.ts"
Cohesion: 0.16
Nodes (23): generateMetadata(), CategoryPage(), generateMetadata(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate (+15 more)

### Community 27 - "useToast"
Cohesion: 0.12
Nodes (18): dynamic, LoginPage(), metadata, safeNext(), LoginResult, Eye(), JsFlag(), LockIcon() (+10 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.11
Nodes (28): Steam(), useDragRail(), ArrowIcon(), CheckIcon(), CupTile(), DownIcon(), flagOf(), ING (+20 more)

### Community 29 - "faNum"
Cohesion: 0.14
Nodes (20): faNum(), Board, BoardItem, AnnounceSheet(), Entry, Group, IDEAS, initial() (+12 more)

### Community 30 - "engine/page.tsx"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 31 - "Dooz.ts"
Cohesion: 0.22
Nodes (10): DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES, Mark (+2 more)

### Community 32 - "MenuExperience.tsx"
Cohesion: 0.09
Nodes (37): HourGlyph(), HourPicks(), DAYPART, daypartNow(), FlavorMap, Group, MEAL_ART, MealGlyph() (+29 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off) (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.14
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 36 - "Tapes.tsx"
Cohesion: 0.09
Nodes (44): Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps(), toggleVoice() (+36 more)

### Community 37 - "Shell.tsx"
Cohesion: 0.11
Nodes (29): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+21 more)

### Community 38 - "[locale]/menu/page.tsx"
Cohesion: 0.17
Nodes (13): dual(), FORMS, joins(), LAM_ALEF, MIRROR, shapeFa(), twin(), visualWord() (+5 more)

### Community 39 - "kit.tsx"
Cohesion: 0.18
Nodes (19): dynamic, MePage(), metadata, photoIdOf(), removePhotoAction(), setNameAction(), setPhotoAction(), ExitIcon() (+11 more)

### Community 40 - "seed.ts"
Cohesion: 0.12
Nodes (22): OFF_MENU, ctx(), main(), brand(), ctx(), dirname, Doc, ensureBucket() (+14 more)

### Community 41 - "payload.config.ts"
Cohesion: 0.10
Nodes (21): AnalyticsEvents, Authors, group, JournalCategories, Tags, closed, EngineLog, EngineRoom (+13 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.13
Nodes (25): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, closeIcon (+17 more)

### Community 43 - "KeyBoard.tsx"
Cohesion: 0.22
Nodes (21): createPersonAction(), keeper(), resetPasswordAction(), say(), setActiveAction(), setKeysAction(), tempPassword(), updateTagAction() (+13 more)

### Community 44 - "sitemap.ts"
Cohesion: 0.19
Nodes (15): manifest(), MEAL_LABEL, MenuPage(), revalidate, everything(), globalChange(), lastChange(), newest() (+7 more)

### Community 45 - "Booth.tsx"
Cohesion: 0.09
Nodes (34): ago(), Bars(), Booth(), decide(), dropPhoto(), pickShelf(), saveWords(), byDay() (+26 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.07
Nodes (39): faMoney(), DeskItem, DeskShelf, Dropdown(), HOURS, Option, QUARTERS, TimePick() (+31 more)

### Community 47 - "RecordFlow.tsx"
Cohesion: 0.16
Nodes (22): metadata, RecordPage(), formatDuration(), toFaDigits(), analyse(), fetchToken(), peaksFromLevels(), pickRecorderType() (+14 more)

### Community 48 - "app-icon.cjs"
Cohesion: 0.13
Nodes (12): Demo, DEMOS, dirname, hum(), ref(), run(), brand, fs (+4 more)

### Community 49 - "payload"
Cohesion: 0.13
Nodes (19): guardFields(), allow(), allowField(), holdsWorking(), MEDIA_KEYS, nobody(), staffField(), userOf() (+11 more)

### Community 50 - "next"
Cohesion: 0.09
Nodes (44): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, MenuRoom() (+36 more)

### Community 51 - "counter/layout.tsx"
Cohesion: 0.21
Nodes (13): CounterLayout(), metadata, viewport, swUrl(), FrameGate(), Frame(), AppFeel(), isWords() (+5 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "[locale]/layout.tsx"
Cohesion: 0.12
Nodes (18): generateMetadata(), SiteLayout(), viewport, metadata, NotFound(), isLocale(), cafeJsonLd(), websiteJsonLd() (+10 more)

### Community 55 - "security.ts"
Cohesion: 0.10
Nodes (48): deviceOf(), dynamic, POST(), dynamic, MISSES, POST(), dynamic, POST() (+40 more)

### Community 56 - "import-music.ts"
Cohesion: 0.20
Nodes (9): ctx(), dirname, run(), sleeveImage(), MUSIC, call(), created, photoFile (+1 more)

### Community 57 - "Surveys.ts"
Cohesion: 0.18
Nodes (10): formatSlug(), slugField(), MenuCategories, HOUR_RE, SKINS, common, options, questionBlocks (+2 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 60 - "ref_path"
Cohesion: 0.09
Nodes (16): vite-tsconfig-paths, args, { chromium }, dir, path, repo, startLandscape, startModel (+8 more)

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (24): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+16 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.15
Nodes (20): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+12 more)

### Community 63 - "menu/route.ts"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "counter/actions.ts"
Cohesion: 0.17
Nodes (15): forgetRate(), ActionResult, audit(), badgesAction(), changePasswordAction(), loginAction(), normUsername(), PasswordResult (+7 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Architecture doc"
Cohesion: 0.18
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 67 - "home/data.ts"
Cohesion: 0.17
Nodes (14): daysBetween(), getShelf(), idOf(), Pick, Shelf, thumb(), Window, glide() (+6 more)

### Community 68 - "devDependencies"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 69 - "MenuDesk"
Cohesion: 0.13
Nodes (15): blank(), Has(), hourFa(), mealHours(), MenuDesk(), categoryShown(), flag(), moveCat() (+7 more)

### Community 70 - "useInstall.ts"
Cohesion: 0.16
Nodes (11): tehranDayLine(), clock(), HomeInstall(), INSIDE, LABEL, InstallPrompt, InstallState, subs (+3 more)

### Community 71 - "passes.ts"
Cohesion: 0.17
Nodes (18): dynamic, POST(), dynamic, GET(), cleanFa(), avatarOf(), Claim, claimPass() (+10 more)

### Community 72 - "members/collections.ts"
Cohesion: 0.12
Nodes (14): Item, MEALS, GamePasses, group, hidden(), MemberCodes, memberCollections, MemberPhotos (+6 more)

### Community 73 - "boot.ts"
Cohesion: 0.40
Nodes (9): bootEngine(), forcedOff(), storedModes(), withCeiling(), cleanModes(), loadEngine(), readStoredModes(), writeMode() (+1 more)

### Community 74 - "TicketBooth.tsx"
Cohesion: 0.11
Nodes (32): issuePassesAction(), replacePassAction(), revokePassAction(), getTickets(), PassDoc, Ticket, ticketOf(), TicketState (+24 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "payload.ts"
Cohesion: 0.14
Nodes (24): relativeUrl(), waitingVoices(), DeskImage, getDesk(), toDeskImage(), CrateRecord, getCrate(), PicturePicker() (+16 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.12
Nodes (10): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+2 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "keys.ts"
Cohesion: 0.10
Nodes (27): ClosedRoom(), dynamic, metadata, dynamic, KeysPage(), metadata, PersonVM, Door (+19 more)

### Community 80 - "EngineRoom.tsx"
Cohesion: 0.12
Nodes (27): lockAction(), setModeAction(), SwitchResult, clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf() (+19 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "instagram.ts"
Cohesion: 0.23
Nodes (13): Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count(), counts(), decode() (+5 more)

### Community 83 - "Voices.ts"
Cohesion: 0.15
Nodes (12): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+4 more)

### Community 84 - "config.ts"
Cohesion: 0.18
Nodes (12): defaultLocale, Locale, localeMeta, locales, useSitePath(), AnalyticsTracker(), setSource(), FooterGate() (+4 more)

### Community 85 - "contracts/src/index.ts"
Cohesion: 0.13
Nodes (15): ANALYTICS_EVENTS, analyticsBatchSchema, analyticsEventSchema, answerValueSchema, GuestNameInput, memberCodeSchema, MemberProfileInput, memberVerifySchema (+7 more)

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "views.tsx"
Cohesion: 0.18
Nodes (16): Desk, DeskCategory, BadgesView(), clamp(), Drag, FlavorView(), at(), Hours() (+8 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "Users.ts"
Cohesion: 0.18
Nodes (12): SECURE_COOKIES, auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter() (+4 more)

### Community 91 - "Hall"
Cohesion: 0.09
Nodes (19): clear(), Guest, GuestT, Hall, HALL_CHANNEL, HallNotice, HallState, Invite (+11 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.18
Nodes (11): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+3 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "tehranDate"
Cohesion: 0.12
Nodes (27): tehranDate(), createNoteAction(), fresh(), mark(), NoteInput, seenNotesAction(), setNoteActiveAction(), Kind (+19 more)

### Community 96 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 98 - "state.ts"
Cohesion: 0.15
Nodes (20): DEFAULT_MODES, sectionOfPath(), ensureEngine(), guestMode(), counterModeNow(), G, guestModeNow(), keysIn() (+12 more)

### Community 100 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 101 - "menu/constants.ts"
Cohesion: 0.15
Nodes (13): Bean(), Cube(), CupDiagram(), ING, TasteMeter(), DIET_TAGS, Emblem, EMBLEMS (+5 more)

### Community 103 - "RecordFlow.tsx"
Cohesion: 0.11
Nodes (18): TapeCard(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk(), WINDOW (+10 more)

### Community 104 - "llms.ts"
Cohesion: 0.20
Nodes (11): GET(), revalidate, GET(), revalidate, lexicalToPlainText(), LexNode, hoursLine(), llmsText() (+3 more)

### Community 105 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 107 - "track"
Cohesion: 0.22
Nodes (9): HeaderShell(), NAV, NavKey, Move, MOVES, SailNav(), SiteHeader(), Logo() (+1 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.18
Nodes (10): آپدیت, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها, پشت CDN ابرآروان (+2 more)

### Community 109 - "devDependencies"
Cohesion: 0.33
Nodes (6): devDependencies, @colyseus/sdk, tsx, @types/node, typescript, vitest

### Community 110 - "persian.ts"
Cohesion: 0.18
Nodes (11): FlavorMap(), FRESH, Marks(), Pen(), Props, Step, still(), STRONG (+3 more)

### Community 112 - "scripts"
Cohesion: 0.40
Nodes (5): scripts, dev, start, test, typecheck

### Community 113 - "SignboardRoom.tsx"
Cohesion: 0.33
Nodes (10): saveSignboardAction(), Signboard, fa(), SignboardRoom(), save(), weekLines(), Day, DAY_FA (+2 more)

### Community 114 - "Posts.ts"
Cohesion: 0.18
Nodes (11): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+3 more)

### Community 116 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 117 - "@playwright/test"
Cohesion: 0.08
Nodes (14): pages, stamp, OWNED, codes, phone(), tag, adminApi(), BASE (+6 more)

### Community 118 - "HarborHero.tsx"
Cohesion: 0.23
Nodes (10): HarborHero(), HERO_ART, Daypart, daypartNow(), DAYPARTS, cx(), Key(), MenuKey() (+2 more)

### Community 120 - "طرح پروفایل مهمان‌ها («کارت آبی»)"
Cohesion: 0.20
Nodes (10): حس ورود, طرح پروفایل مهمان‌ها («کارت آبی»), هدف در یک جمله, پرسش‌ها برای Dani, ۱. پروفایل کجای سایت زندگی کند (سه مسیر), ۲. سرویس پیامک, ۳. مدل داده (جدا از کارکنان), ۴. حریم خصوصی و رضایت (+2 more)

### Community 121 - "route.tsx"
Cohesion: 0.24
Nodes (12): GET(), revalidate, asset(), Card, cardFor(), drawable(), GET(), Words() (+4 more)

### Community 122 - "surveys/queries.ts"
Cohesion: 0.22
Nodes (11): metadata, revalidate, SurveysPage(), generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getOpenSurveys() (+3 more)

### Community 123 - "skins.ts"
Cohesion: 0.11
Nodes (22): SkinPicker(), ChoiceGroupVM, SeasonPick, DietTag, INKS, isSoldOut(), MenuItemVM, toChoicesVM() (+14 more)

### Community 124 - "matchScore"
Cohesion: 0.22
Nodes (13): searchKey(), FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), almond (+5 more)

### Community 125 - "persian.ts"
Cohesion: 0.20
Nodes (9): ARABIC_TO_PERSIAN, formatDayMonth(), jalaliLong, jalaliShort, normalizeFa(), numberFmt, weekday, slugify() (+1 more)

### Community 126 - "engine/server.ts"
Cohesion: 0.19
Nodes (20): logoutAction(), cookieName(), currentSessionId(), getStaff, device(), engineConfigured(), engineOwner(), engineSession() (+12 more)

### Community 127 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 128 - "Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log)"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 130 - "MyCard.tsx"
Cohesion: 0.08
Nodes (32): dynamic, MePage(), metadata, announceCard(), CARD_EVENT, CardHint, readCardHint(), CardStamp() (+24 more)

### Community 133 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 137 - "[locale]/games/page.tsx"
Cohesion: 0.29
Nodes (9): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+1 more)

### Community 138 - "Three-stamp login sheet (phone, code, name/face)"
Cohesion: 0.40
Nodes (5): member-sessions (abi_member cookie, 180 days), otp-requests (2 min expiry, 5 tries, rate limits), Public routes app/api/public/members/* (otp, verify, profile, logout, delete), SMS OTP service (sms.ir recommended, fake SMS in dev), Three-stamp login sheet (phone, code, name/face)

### Community 152 - "InstagramShelf.tsx"
Cohesion: 0.26
Nodes (10): Album(), count(), Glyph(), InstagramShelf(), KIND, Out(), Play(), Post() (+2 more)

### Community 158 - "ForYou.tsx"
Cohesion: 0.27
Nodes (8): Body(), ForYou(), mark(), markNoteAction(), clock, date, dayKey, whenFa()

### Community 159 - "season.spec.ts"
Cohesion: 0.31
Nodes (8): addMonths(), monthsRange(), lastYear, MORE, now, OFF, setSeason(), thisMonth

### Community 160 - "ref_vitest"
Cohesion: 0.29
Nodes (4): getMenu, fakeReq(), revalidateSite, runAfterChange()

### Community 161 - "fonts.ts"
Cohesion: 0.29
Nodes (6): displayFa, displayLatin, fontVariables, serifFa, textFa, textLatin

### Community 162 - "SeasonLayer.tsx"
Cohesion: 0.33
Nodes (3): SeasonMini(), SeasonPiece, SEASON_LAYERS

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1024 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **32 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `PhoneCorner.tsx`, `Gramophone.tsx`, `MyCard.tsx`, `site.ts`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `toFaDigits`, `[locale]/games/page.tsx`, `Stats.tsx`, `MusicRoom.tsx`, `Notebook.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `InstagramShelf.tsx`, `site.ts`, `useToast`, `ItemSheet.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `fonts.ts`, `Tapes.tsx`, `Shell.tsx`, `kit.tsx`, `trayStore.ts`, `KeyBoard.tsx`, `sitemap.ts`, `MenuDesk.tsx`, `RecordFlow.tsx`, `counter/layout.tsx`, `[locale]/layout.tsx`, `security.ts`, `web/package.json`, `WaysTable.tsx`, `menu/route.ts`, `counter/actions.ts`, `home/data.ts`, `passes.ts`, `TicketBooth.tsx`, `keys.ts`, `EngineRoom.tsx`, `next.config.ts`, `config.ts`, `(payload)/layout.tsx`, `views.tsx`, `SectionGate.tsx`, `tehranDate`, `state.ts`, `RecordFlow.tsx`, `track`, `persian.ts`, `SignboardRoom.tsx`, `HarborHero.tsx`, `serverErrors.ts`, `route.tsx`, `surveys/queries.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.225) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `PhoneCorner.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.12315270935960591 - nodes in this community are weakly interconnected._
- **Why does `react` connect `useToast` to `PhoneCorner.tsx`, `Gramophone.tsx`, `Back.tsx`, `MyCard.tsx`, `SheetSwipe.tsx`, `journal/[slug]/page.tsx`, `toFaDigits`, `Stats.tsx`, `games.ts`, `MusicRoom.tsx`, `Notebook.tsx`, `PageLoading.tsx`, `WritingDesk.tsx`, `src/constants.ts`, `[locale]/page.tsx`, `ItemCard.tsx`, `PricesRoom.tsx`, `ItemSheet.tsx`, `faNum`, `ForYou.tsx`, `engine/page.tsx`, `MenuExperience.tsx`, `SeasonLayer.tsx`, `Tapes.tsx`, `Shell.tsx`, `[locale]/menu/page.tsx`, `kit.tsx`, `trayStore.ts`, `KeyBoard.tsx`, `Booth.tsx`, `MenuDesk.tsx`, `RecordFlow.tsx`, `next`, `counter/layout.tsx`, `[locale]/layout.tsx`, `web/package.json`, `WaysTable.tsx`, `counter/actions.ts`, `home/data.ts`, `useInstall.ts`, `TicketBooth.tsx`, `payload.ts`, `Insights.tsx`, `EngineRoom.tsx`, `config.ts`, `(payload)/layout.tsx`, `views.tsx`, `tehranDate`, `RecordFlow.tsx`, `track`, `persian.ts`, `SignboardRoom.tsx`, `HarborHero.tsx`, `route.tsx`?**
  _High betweenness centrality (0.131) - this node is a cross-community bridge._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.08709273182957393 - nodes in this community are weakly interconnected._
- **Why does `getPayloadClient` connect `getPayloadClient` to `members/server.ts`, `journal/[slug]/page.tsx`, `Stats.tsx`, `Notebook.tsx`, `WritingDesk.tsx`, `[locale]/page.tsx`, `PricesRoom.tsx`, `site.ts`, `engine/page.tsx`, `Tapes.tsx`, `[locale]/menu/page.tsx`, `kit.tsx`, `KeyBoard.tsx`, `sitemap.ts`, `next`, `security.ts`, `counter/actions.ts`, `home/data.ts`, `passes.ts`, `boot.ts`, `TicketBooth.tsx`, `payload.ts`, `keys.ts`, `tehranDate`, `llms.ts`, `SignboardRoom.tsx`, `route.tsx`, `surveys/queries.ts`, `skins.ts`, `engine/server.ts`?**
  _High betweenness centrality (0.067) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._