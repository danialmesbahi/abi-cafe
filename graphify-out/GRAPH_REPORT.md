# Graph Report - Abi Cafe  (2026-11-08)

## Corpus Check
- 592 files · ~358,310 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 96 file(s) not represented in the graph (top: .css 83, (none) 8, .example 2)

## Summary
- 3820 nodes · 11083 edges · 200 communities (152 shown, 48 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 118 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `f0834b6c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- llms.ts
- Gramophone.tsx
- Booth.tsx
- instagramFeed.ts
- MusicRoom.tsx
- members/server.ts
- getPayloadClient
- journal/[slug]/page.tsx
- TabSettings.tsx
- TabPoints.tsx
- dependencies
- games.ts
- server-only
- Posts.ts
- TableRoom.tsx
- counter/actions.ts
- compilerOptions
- PageLoading.tsx
- WritingDesk.tsx
- VoiceRecorder.tsx
- counter/page.tsx
- [locale]/page.tsx
- Surveys.ts
- MenuExperience.tsx
- games/package.json
- persian.ts
- [slug]/page/[n]/page.tsx
- tehranDate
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
- json
- Tapes.tsx
- contracts/src/index.ts
- trayStore.ts
- react
- apiGate
- security.ts
- MenuDesk.tsx
- faNum
- state.ts
- payload.ts
- next
- SurveyRunner.tsx
- contracts/package.json
- compilerOptions
- EngineRoom.tsx
- ranks.ts
- menu/queries.ts
- keys.ts
- فاز ۲: داده، منطق و پنل کافه (Phase 2 design)
- 20261031_015100_v26_cup_layers.ts
- home/data.ts
- web/package.json
- WaysTable.tsx
- tehranDate
- og
- یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)
- Rail.tsx
- ShopWindow.tsx
- Voices.ts
- MenuDesk
- calls.ts
- instagram.ts
- pwa.ts
- tasks/actions.ts
- qr.ts
- update.sh
- Composer.tsx
- Blue Card guest profile (کارت آبی)
- Insights.tsx
- payload.config.ts
- Tapes.tsx
- next.config.ts
- surveys/queries.ts
- اتاق‌ها (staff rooms, one per door)
- engine/sections.ts
- SailNav.tsx
- (payload)/layout.tsx
- [locale]/menu/page.tsx
- setup-password.sh
- tokens/package.json
- SiteFooter.tsx
- Hall.ts
- backup.sh
- SectionGate.tsx
- ping/route.ts
- KeyBoard.tsx
- FrameGate.tsx
- [locale]/games/page.tsx
- views.tsx
- ref_vitest
- SheetSwipe.tsx
- ProfileHome.tsx
- DieCard.tsx
- track
- AGENTS.md
- site.ts
- سرور آنلاین سایت (در حال ساخت)
- seed.ts
- watch.ts
- counter/page.tsx
- devDependencies
- SignboardRoom.tsx
- install.sh
- InstagramShelf.tsx
- @playwright/test
- MyCard.tsx
- Architecture doc
- games/actions.ts
- Users.ts
- HourPicks.tsx
- card.ts
- games.ts
- instagram-avatar-genz.cjs
- SurveyDesk.tsx
- sfx.ts
- access.ts
- config.ts
- install-git-hooks.sh
- inkCenter.ts
- Booth
- cdn-mode.sh
- engine-setup.sh
- Morning daily job (archive board, expire sold-out, roll up stats)
- DoozTable.tsx
- scripts
- ref_vitest
- jalali.ts
- @payloadcms/db-postgres
- migrations/index.ts
- import-music.ts
- toFaDigits
- persian.ts
- instagram-avatar.cjs
- members/collections.ts
- ipad.cjs
- kit.tsx
- Shelves.tsx
- boot.ts
- demo-meals.ts
- persianText.ts
- shot.mjs
- serverErrors.ts
- StaffNotes.ts
- sitemap.ts
- demo-voices.ts
- RecordFlow.tsx
- dependencies
- tokens/src/index.ts
- SeasonLayer.tsx
- members.spec.ts
- surveys/[slug]/page.tsx
- [locale]/me/page.tsx
- logout/route.ts
- Postmark.tsx
- offSections
- موتورخانه: پنل خصوصی توسعه‌دهنده

## God Nodes (most connected - your core abstractions)
1. `getPayloadClient` - 207 edges
2. `toFaDigits()` - 151 edges
3. `next` - 142 edges
4. `react` - 123 edges
5. `faNum()` - 77 edges
6. `actor()` - 77 edges
7. `say()` - 72 edges
8. `@payloadcms/db-postgres` - 48 edges
9. `logRoom()` - 48 edges
10. `payload` - 47 edges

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

## Communities (200 total, 48 thin omitted)

### Community 0 - "llms.ts"
Cohesion: 0.20
Nodes (11): GET(), revalidate, GET(), revalidate, NOT_TO_CONFUSE, TYPED_NAMES, hoursLine(), llmsText() (+3 more)

### Community 1 - "Gramophone.tsx"
Cohesion: 0.09
Nodes (50): ARM, breathes(), Crate, Gramophone(), HORN, Key(), PLATTER, reduced() (+42 more)

### Community 2 - "Booth.tsx"
Cohesion: 0.11
Nodes (37): formatDuration(), RATES, useAudio(), VoiceAudio, Back(), Bars(), Details, EraseButton() (+29 more)

### Community 3 - "instagramFeed.ts"
Cohesion: 0.06
Nodes (49): captionOf(), count(), dayOf(), decode(), EVERY_H, HANDLE, main(), MONTHS (+41 more)

### Community 4 - "MusicRoom.tsx"
Cohesion: 0.06
Nodes (62): Cover(), Deck(), Dots(), Incoming, inView(), len(), measure(), moveTo() (+54 more)

### Community 5 - "members/server.ts"
Cohesion: 0.07
Nodes (43): dynamic, codeHashOf(), CodeResult, CONSENT_VERSION, deleteMember(), deviceOf(), hmac(), Jar (+35 more)

### Community 6 - "getPayloadClient"
Cohesion: 0.08
Nodes (80): getPayloadClient, revokePassAction(), saveWindowAction(), CategoryDraft, CategoryDraftInput, deleteCategoryAction(), deleteItemAction(), deleteShelfAction() (+72 more)

### Community 7 - "journal/[slug]/page.tsx"
Cohesion: 0.11
Nodes (26): ArticlePage(), authorLd(), generateStaticParams(), revalidate, mediaAbsoluteUrl(), MediaLike, formatDate(), ArticleBar() (+18 more)

### Community 8 - "TabSettings.tsx"
Cohesion: 0.15
Nodes (16): openPhoto(), PhotoCrop(), Source, FaceGrid(), ProfileForm(), save(), sendProfile(), NameRow() (+8 more)

### Community 9 - "TabPoints.tsx"
Cohesion: 0.16
Nodes (29): ActivityLine, LedgerLine, clock, dayOf(), fa(), onDay(), relDay(), weeksOf() (+21 more)

### Community 10 - "dependencies"
Cohesion: 0.08
Nodes (25): dependencies, @abi/contracts, @abi/tokens, @aws-sdk/client-s3, @colyseus/sdk, cross-env, dotenv, graphql (+17 more)

### Community 11 - "games.ts"
Cohesion: 0.14
Nodes (21): Invite, GameGlyph(), clock, CLOSED, Countdown(), dayKey, HallView(), LineDot() (+13 more)

### Community 12 - "server-only"
Cohesion: 0.15
Nodes (19): Ticket, at(), Batch, clock, dayKey, PrintGlyph(), PrintStrip(), QrGlyph() (+11 more)

### Community 13 - "Posts.ts"
Cohesion: 0.16
Nodes (13): readingMinutes(), articleBlocks, EmbedBlock, FigureBlock, GalleryBlock, PullQuoteBlock, QABlock, audit (+5 more)

### Community 14 - "TableRoom.tsx"
Cohesion: 0.14
Nodes (20): CallDutySheet(), CopyGlyph(), dayOf(), Dossier(), block(), rename(), Filter, FILTERS (+12 more)

### Community 15 - "counter/actions.ts"
Cohesion: 0.18
Nodes (24): forgetRate(), ActionResult, audit(), changePasswordAction(), createPersonAction(), keeper(), loginAction(), LoginResult (+16 more)

### Community 16 - "compilerOptions"
Cohesion: 0.09
Nodes (21): compilerOptions, allowJs, baseUrl, esModuleInterop, incremental, isolatedModules, jsx, lib (+13 more)

### Community 17 - "PageLoading.tsx"
Cohesion: 0.11
Nodes (19): Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading(), Loading() (+11 more)

### Community 18 - "WritingDesk.tsx"
Cohesion: 0.10
Nodes (34): deleteStoryAction(), LAYOUTS, openStoryAction(), saveStoryAction(), Story, Block, blockNode(), el() (+26 more)

### Community 19 - "VoiceRecorder.tsx"
Cohesion: 0.14
Nodes (24): analyse(), fetchToken(), peaksFromLevels(), pickRecorderType(), RECORDER_TYPES, recordSupport, uploadWithProgress(), RotaryDial() (+16 more)

### Community 20 - "counter/page.tsx"
Cohesion: 0.11
Nodes (21): Body(), ForYou(), mark(), markNoteAction(), Kind, NoteIcon(), TaskIcon(), TasksRoom() (+13 more)

### Community 21 - "[locale]/page.tsx"
Cohesion: 0.13
Nodes (19): generateMetadata(), HomePage(), revalidate, EMBLEM_ART, HarborHero(), HERO_ART, HomeFlow(), Slotted (+11 more)

### Community 22 - "Surveys.ts"
Cohesion: 0.16
Nodes (11): formatSlug(), slugField(), MenuCategories, EMBLEMS, INKS, FOLLOW_INK, common, options (+3 more)

### Community 23 - "MenuExperience.tsx"
Cohesion: 0.07
Nodes (48): Answer, Course, FILL, FlavorMap(), FRESH, Mark, Marks(), MEAT (+40 more)

### Community 24 - "games/package.json"
Cohesion: 0.09
Nodes (22): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, name, private (+14 more)

### Community 25 - "persian.ts"
Cohesion: 0.10
Nodes (35): toLatinDigits(), PriceBook, PriceLine, PriceLog, PriceShelf, isMissing(), parseThousands(), Prices (+27 more)

### Community 26 - "[slug]/page/[n]/page.tsx"
Cohesion: 0.20
Nodes (19): CategoryPage(), generateStaticParams(), CategoryPageN(), generateMetadata(), pageOf(), revalidate, revalidate, JournalPage() (+11 more)

### Community 27 - "tehranDate"
Cohesion: 0.13
Nodes (21): tehranDate(), TAG_FACE, Drizzle, getTables(), qrSvg(), Row, Table, tableUrl() (+13 more)

### Community 28 - "ItemSheet.tsx"
Cohesion: 0.08
Nodes (36): Steam(), useDragRail(), DISC_ART, ITEM_ART, ItemPage(), TAG_LABEL, ArrowIcon(), CheckIcon() (+28 more)

### Community 29 - "points/actions.ts"
Cohesion: 0.12
Nodes (35): formatNumber(), cardOf(), findCardAction(), FoundCard, MemberDoc, printDoneAction(), RULE_LIMITS, saveRulesAction() (+27 more)

### Community 30 - "formatPrice"
Cohesion: 0.12
Nodes (35): formatPrice(), lockScroll(), unlockScroll(), ChoiceOptionVM, ChoiceRow, choiceRows(), Choosable, defaultPicks() (+27 more)

### Community 31 - "Hall.ts"
Cohesion: 0.15
Nodes (12): Dooz, DoozPlayer, DoozState, PlayerT, Seat, canPlay(), isFull(), LINES (+4 more)

### Community 32 - "ref_path"
Cohesion: 0.08
Nodes (14): DRAWN, vite-tsconfig-paths, brand, fs, out, path, sharp, waves (+6 more)

### Community 33 - "CLAUDE.md (project instructions for Claude)"
Cohesion: 0.17
Nodes (11): CLAUDE.md (project instructions for Claude), packages/tokens (colour/type/space/motion tokens), Design language v2 doc, Codex CLI art pipeline (design/generated/v2/prompt-*.txt -> WebP in public/brand), Floating navy header capsule (single nav, no bottom bar), Journal reading page (reading bar, share box, read next), «منوی آبی» menu (coasters, tray, flavour map, die), Motion rules (transform/opacity only, stamp/slide, prefers-reduced-motion off) (+3 more)

### Community 34 - "scripts"
Cohesion: 0.09
Nodes (21): description, engines, node, name, private, scripts, build, dev (+13 more)

### Community 35 - "PhoneCorner.tsx"
Cohesion: 0.12
Nodes (26): BODY, cord(), CORD_DOWN, CORD_FROM, CORD_TO, cordAt(), EARPIECE, easeInOut() (+18 more)

### Community 36 - "Stats.tsx"
Cohesion: 0.05
Nodes (73): dynamic, metadata, ReportsRoom(), DEVICES, Drizzle, getStats(), HOSTS, ItemRow (+65 more)

### Community 37 - "instagramFeed.ts"
Cohesion: 0.14
Nodes (22): GET(), count(), feedFile(), fromReader(), getInstagramFeed(), InstagramAccount, InstagramFeed, InstagramPostKind (+14 more)

### Community 38 - "[locale]/layout.tsx"
Cohesion: 0.09
Nodes (32): CounterLayout(), metadata, viewport, displayFa, displayLatin, fontVariables, serifFa, textFa (+24 more)

### Community 39 - "json"
Cohesion: 0.18
Nodes (36): POST(), dynamic, POST(), dynamic, GET(), DELETE(), GET(), PATCH() (+28 more)

### Community 40 - "Tapes.tsx"
Cohesion: 0.09
Nodes (39): formatDayMonth(), Browse(), Finding, RowFace(), START, PhotoView(), seekVoice, setVoiceSteps() (+31 more)

### Community 41 - "contracts/src/index.ts"
Cohesion: 0.08
Nodes (25): deviceOf(), dynamic, POST(), dynamic, MISSES, dynamic, MISSES, overLimit() (+17 more)

### Community 42 - "trayStore.ts"
Cohesion: 0.13
Nodes (25): closeIcon, useFold(), Tray(), addToTray(), clearTray(), empty, lines, listeners (+17 more)

### Community 43 - "react"
Cohesion: 0.12
Nodes (21): dynamic, MePage(), metadata, Eye(), JsFlag(), NameEditor(), PenIcon(), LockIcon() (+13 more)

### Community 44 - "apiGate"
Cohesion: 0.11
Nodes (26): token(), until(), wait(), dynamic, POST(), dynamic, GET(), cleanFa() (+18 more)

### Community 45 - "security.ts"
Cohesion: 0.14
Nodes (18): dynamic, GET(), PURPOSES, downsample(), dynamic, maxDuration, AudioContainer, b64() (+10 more)

### Community 46 - "MenuDesk.tsx"
Cohesion: 0.08
Nodes (36): faMoney(), Dropdown(), HOURS, Option, QUARTERS, TimePick(), usePhone(), CategoryEditor() (+28 more)

### Community 47 - "faNum"
Cohesion: 0.14
Nodes (21): faNum(), Sheet(), Board, BoardItem, AnnounceSheet(), Entry, Group, IDEAS (+13 more)

### Community 48 - "state.ts"
Cohesion: 0.22
Nodes (13): sectionOfPath(), guestModeNow(), modesNow(), snapshot, config, EDGE_HEADERS, isEngineOwner(), PAGE_HEADERS (+5 more)

### Community 49 - "payload.ts"
Cohesion: 0.11
Nodes (33): asMedia(), ORIGIN, relativeUrl(), Named, StoryLink, StoryText, getShelf(), idOf() (+25 more)

### Community 50 - "next"
Cohesion: 0.07
Nodes (66): dynamic, GamesRoom(), metadata, dynamic, HomeRoom(), metadata, dynamic, JournalRoom() (+58 more)

### Community 51 - "SurveyRunner.tsx"
Cohesion: 0.19
Nodes (15): getSource(), FirstAsk(), Answers, Final(), Stage, SurveyRunner(), ASKABLE, handOffFirstAnswer() (+7 more)

### Community 52 - "contracts/package.json"
Cohesion: 0.11
Nodes (18): dependencies, zod, description, devDependencies, vitest, exports, ./constants, ./game-token (+10 more)

### Community 53 - "compilerOptions"
Cohesion: 0.14
Nodes (13): compilerOptions, allowImportingTsExtensions, esModuleInterop, isolatedModules, lib, module, moduleResolution, noEmit (+5 more)

### Community 54 - "EngineRoom.tsx"
Cohesion: 0.19
Nodes (15): setModeAction(), clock, COUNTER_HINT, EngineRoom(), EVENT, labelOf(), lampOf(), Lever() (+7 more)

### Community 55 - "ranks.ts"
Cohesion: 0.21
Nodes (23): daysBetween(), fromJalali(), addDays(), DEFAULT_RULES, earnedTier(), fallsOn(), firstOfNextMonth(), keepOf() (+15 more)

### Community 56 - "menu/queries.ts"
Cohesion: 0.06
Nodes (42): MEAL_LABEL, MenuPage(), revalidate, NEW, storiesForItems(), storyTexts, SkinPicker(), ChoiceGroupVM (+34 more)

### Community 57 - "keys.ts"
Cohesion: 0.12
Nodes (18): ClosedRoom(), dynamic, metadata, PersonVM, Door, rank(), RING_ORDER, Room (+10 more)

### Community 58 - "فاز ۲: داده، منطق و پنل کافه (Phase 2 design)"
Cohesion: 0.21
Nodes (15): فاز ۲: داده، منطق و پنل کافه (Phase 2 design), Access keys (امروز، قیمت‌ها، منو، مجله، هنر، رویدادها، گرامافون، صفحه‌ی اول، صداها، نظرسنجی‌ها، آمار، تنظیمات کافه، کارکنان), Artists and Exhibitions collections, پشت پیشخوان (staff space /counter), در آبی (blue door login), امروز (staff home: greeting + doors for held keys), Events collection (music nights, workshops), تابلوی کلیدها (key board: per-person access keys) (+7 more)

### Community 59 - "20261031_015100_v26_cup_layers.ts"
Cohesion: 0.40
Nodes (4): FIX, key(), Layers, up()

### Community 60 - "home/data.ts"
Cohesion: 0.13
Nodes (29): addMonths(), JALALI_MONTHS, jalaliDayMonth(), jalaliMonthLength(), monthsRange(), toJalali(), SeasonSheet, fa() (+21 more)

### Community 61 - "web/package.json"
Cohesion: 0.07
Nodes (25): description, @colyseus/sdk, tsx, @types/node, typescript, vitest, zod, name (+17 more)

### Community 62 - "WaysTable.tsx"
Cohesion: 0.16
Nodes (19): HomeAsk(), instaWay(), art(), Facts(), MapBand(), MiniTape(), PEAKS, Phone() (+11 more)

### Community 63 - "tehranDate"
Cohesion: 0.14
Nodes (22): dynamic, GET(), dynamic, g, GET(), KEY, Menu, NO_STORE (+14 more)

### Community 64 - "og"
Cohesion: 0.17
Nodes (14): AboutPage(), generateMetadata(), revalidate, generateMetadata(), generateMetadata(), generateMetadata(), generateMetadata(), metadata (+6 more)

### Community 65 - "یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)"
Cohesion: 0.29
Nodes (6): اطلاعاتی که فقط Dani یا مدیر کافه دارد, منتظر تأیید Dani, نکته‌های فنی, کارهای امروز, کارهای باز برای بعد, یادداشت تحویل، ۱۸ مهر ۱۴۰۵ (۱۰ اکتبر ۲۰۲۶)

### Community 66 - "Rail.tsx"
Cohesion: 0.20
Nodes (18): dynamic, LoginPage(), metadata, safeNext(), useBadges(), Now, nowInTehran(), onHover (+10 more)

### Community 67 - "ShopWindow.tsx"
Cohesion: 0.19
Nodes (17): Pick, Shelf, Window, glide(), PageMap(), Part, sectionLabel(), Status (+9 more)

### Community 68 - "Voices.ts"
Cohesion: 0.15
Nodes (12): SLEEVE_TONES, Tracks, audit, dropPhoto(), idOf(), privateField(), syncPhoto(), Voices (+4 more)

### Community 69 - "MenuDesk"
Cohesion: 0.11
Nodes (20): roomScrollBack(), roomScrollTo(), roomScrollY(), blank(), Has(), hourFa(), mealHours(), MenuDesk() (+12 more)

### Community 70 - "calls.ts"
Cohesion: 0.08
Nodes (45): dynamic, GET(), dynamic, dynamic, POST(), dynamic, GET(), openSeal() (+37 more)

### Community 71 - "instagram.ts"
Cohesion: 0.19
Nodes (15): GET(), revalidate, Init, kept, outboundFetch(), proxyAgent(), cleanHandle(), count() (+7 more)

### Community 72 - "pwa.ts"
Cohesion: 0.27
Nodes (10): dynamic, GET(), dynamic, GET(), buildId(), counterWorker(), offlinePage(), siteWorker() (+2 more)

### Community 73 - "tasks/actions.ts"
Cohesion: 0.15
Nodes (14): PR template (pull_request_template.md), PR checklist (typecheck, tests, e2e, migration, shared files, graphify update), CI workflow (ci.yml), CI check job (npm ci, typecheck, unit tests), docker-compose.yml (local infra), Postgres 17 service (:5433), SeaweedFS S3 gateway service (:8333), Deployment (Docker image, Postgres, S3 bucket, TLS proxy, migrations on boot) (+6 more)

### Community 74 - "qr.ts"
Cohesion: 0.13
Nodes (15): args, bareSvg(), codes, dirname, font(), logoInk, main(), out (+7 more)

### Community 75 - "update.sh"
Cohesion: 0.22
Nodes (9): setvar(), one-door.sh script, main(), setup.sh script, deploy(), main(), retry(), update.sh script (+1 more)

### Community 76 - "Composer.tsx"
Cohesion: 0.12
Nodes (26): Arrow(), blankQ(), Card(), CLOSES, Composer(), add(), remove(), save() (+18 more)

### Community 77 - "Blue Card guest profile (کارت آبی)"
Cohesion: 0.07
Nodes (25): Handoff 2026-10-07: work awaiting Dani's approval, سؤال‌هایی که فقط Dani می‌تواند جواب بدهد, نکته‌های فنی برای فردا, وضعیت هر بخش, یادداشت تحویل، ۱۵ مهر ۱۴۰۵ (۷ اکتبر ۲۰۲۶), Blue Card guest profile (کارت آبی), Guests room (guests key, wooden card catalogue), /me «کارت من» page (+17 more)

### Community 78 - "Insights.tsx"
Cohesion: 0.29
Nodes (9): box, fa(), Insights(), List(), Drizzle, getInsights(), Insights, Row (+1 more)

### Community 79 - "payload.config.ts"
Cohesion: 0.12
Nodes (17): AnalyticsEvents, Authors, group, JournalCategories, Tags, GamePasses, MEDIA_KEYS, notifyVoiceTask (+9 more)

### Community 80 - "Tapes.tsx"
Cohesion: 0.18
Nodes (11): devDependencies, @axe-core/playwright, @playwright/test, tsx, @types/node, @types/qrcode, @types/react, @types/react-dom (+3 more)

### Community 81 - "next.config.ts"
Cohesion: 0.20
Nodes (8): csp, dirname, headers(), httpsSite, nextConfig, payloadHint(), securityHeaders, withCms

### Community 82 - "surveys/queries.ts"
Cohesion: 0.36
Nodes (6): metadata, revalidate, SurveysPage(), getOpenSurveys(), isSurveyOpen(), toPublicSurvey()

### Community 83 - "اتاق‌ها (staff rooms, one per door)"
Cohesion: 0.14
Nodes (12): Gramophone (record crate, persistent mini player), Hero «بندر آبی» (Bushehr seafront, sky follows the hour), SiteSettings hoursExceptions (closures, special hours), QrCodes collection (table/poster codes for analytics), میز کار منو (menu workbench: category stamps, item cards, guest preview), دفتر نظرها (surveys room: results, QR, Excel export), جعبه‌ی صفحه‌ها (gramophone record crate room), اتاق‌ها (staff rooms, one per door) (+4 more)

### Community 84 - "engine/sections.ts"
Cohesion: 0.15
Nodes (22): bootEngine(), forcedOff(), storedModes(), withCeiling(), closed, EngineLog, EngineRoom, cleanModes() (+14 more)

### Community 85 - "SailNav.tsx"
Cohesion: 0.28
Nodes (7): HeaderShell(), Move, MOVES, SailNav(), SiteHeader(), Logo(), Whale()

### Community 86 - "(payload)/layout.tsx"
Cohesion: 0.10
Nodes (10): Args, Args, DELETE, GET, OPTIONS, PATCH, POST, PUT (+2 more)

### Community 87 - "[locale]/menu/page.tsx"
Cohesion: 0.14
Nodes (19): asset(), Card, cardFor(), drawable(), GET(), Words(), dual(), FORMS (+11 more)

### Community 89 - "tokens/package.json"
Cohesion: 0.25
Nodes (7): description, exports, ./tokens.css, name, private, type, version

### Community 90 - "SiteFooter.tsx"
Cohesion: 0.10
Nodes (26): clockFa(), DAY_FA, hoursRows(), FooterRoom(), Hours, OpenNow(), Pendant(), statusLine() (+18 more)

### Community 91 - "Hall.ts"
Cohesion: 0.16
Nodes (9): clear(), Guest, GuestT, Hall, HallState, GAMES, isReadyGame(), GuestClaims (+1 more)

### Community 93 - "SectionGate.tsx"
Cohesion: 0.18
Nodes (11): Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), Layout(), SectionGate() (+3 more)

### Community 94 - "ping/route.ts"
Cohesion: 0.40
Nodes (3): dynamic, HEAD, headers

### Community 95 - "KeyBoard.tsx"
Cohesion: 0.31
Nodes (13): Face(), KeyBoard(), label(), NewPersonSheet(), ordered(), PersonSheet(), roleOf(), Swatches() (+5 more)

### Community 96 - "FrameGate.tsx"
Cohesion: 0.17
Nodes (11): badgesAction(), ago(), CallAlerts(), sleep(), Voice, BadgeContext, Badges, FrameGate() (+3 more)

### Community 98 - "[locale]/games/page.tsx"
Cohesion: 0.16
Nodes (16): JoinPage(), metadata, dynamic, GamesPage(), metadata, ALT_URLS, gamesUrl(), twinAddress() (+8 more)

### Community 99 - "views.tsx"
Cohesion: 0.18
Nodes (16): Desk, DeskCategory, BadgesView(), clamp(), Drag, FlavorView(), at(), Hours() (+8 more)

### Community 100 - "ref_vitest"
Cohesion: 0.13
Nodes (21): FA, faWord(), haystack, latinWord(), matchScore(), skeletons(), Findable, findVoices() (+13 more)

### Community 101 - "SheetSwipe.tsx"
Cohesion: 0.62
Nodes (6): clear(), dismiss(), Pull, reduced(), settle(), SheetSwipe()

### Community 102 - "ProfileHome.tsx"
Cohesion: 0.16
Nodes (13): Moment, isTab(), Last, ProfileHome(), go(), keys(), recall(), since() (+5 more)

### Community 103 - "DieCard.tsx"
Cohesion: 0.29
Nodes (8): between(), Die(), DieCard(), face(), Lie, lieStyle(), PIPS, pushPopupStep()

### Community 104 - "track"
Cohesion: 0.19
Nodes (15): metadata, NotFound(), useSitePath(), AnalyticsTracker(), flush(), flushTrack(), optedOut(), queue (+7 more)

### Community 107 - "site.ts"
Cohesion: 0.13
Nodes (21): robots(), generateMetadata(), generateStaticParams(), MenuItemPage(), revalidate, metadata, revalidate, VoicesPage() (+13 more)

### Community 108 - "سرور آنلاین سایت (در حال ساخت)"
Cohesion: 0.17
Nodes (11): آپدیت, جای دیسک, راه‌اندازی بار اول, رمز ساده (اختیاری، فعلاً خاموش), سرور آنلاین سایت (در حال ساخت), سرور لازم, موتورخانه (پنل توسعه‌دهنده), نکته‌ها (+3 more)

### Community 109 - "seed.ts"
Cohesion: 0.14
Nodes (19): main(), brand(), ctx(), dirname, Doc, ensureBucket(), fileReachable(), image() (+11 more)

### Community 110 - "watch.ts"
Cohesion: 0.15
Nodes (15): dynamic, EnginePage(), metadata, unlockAction(), EngineDoor(), fa(), Grade, WatchDeck() (+7 more)

### Community 111 - "counter/page.tsx"
Cohesion: 0.14
Nodes (15): art(), dayLine(), dynamic, HELLO, hourNow(), LINE, metadata, Part (+7 more)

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
Cohesion: 0.08
Nodes (13): pages, stamp, OWNED, codes, tag, adminApi(), BASE, isOn() (+5 more)

### Community 118 - "MyCard.tsx"
Cohesion: 0.22
Nodes (11): announceCard(), ErrorLine(), ERRORS, MyCard(), SignIn(), send(), verify(), STEPS (+3 more)

### Community 119 - "Architecture doc"
Cohesion: 0.18
Nodes (7): Monorepo layout (apps/web, packages/contracts, packages/tokens, design), Next.js and Payload gotchas (use client split, zod-free client, push vs migrations), Architecture doc, Static HTML with on-demand revalidation (revalidatePath from CMS hooks), packages/contracts (zod schemas + zod-free constants), Field-level read access for private fields (IP hashes, moderator notes), Public write endpoints (app/api/public: contract validation, origin check, signed form token, rate limit)

### Community 121 - "games/actions.ts"
Cohesion: 0.29
Nodes (12): issuePassesAction(), replacePassAction(), getTickets(), PassDoc, ticketOf(), TicketState, joinBase(), joinUrl() (+4 more)

### Community 122 - "Users.ts"
Cohesion: 0.16
Nodes (13): auditHooks(), AuditLog, AuditOptions, audit, guardDelete(), guardKeepers(), keepersAfter(), Person (+5 more)

### Community 123 - "HourPicks.tsx"
Cohesion: 0.19
Nodes (8): HourGlyph(), HourPicks(), Daypart, LAYERS, MenuHero(), TABLE_CUP, ChalkNote(), react-dom

### Community 124 - "card.ts"
Cohesion: 0.10
Nodes (35): activityOf(), CardFields, Drizzle, Found, isLive(), isTaken(), ladderOf(), LEDGER_PAGE (+27 more)

### Community 125 - "games.ts"
Cohesion: 0.20
Nodes (11): avatarOf(), CARD_EVENT, CardHint, readCardHint(), CardStamp(), AVATARS, avatarSrc(), isAvatar() (+3 more)

### Community 126 - "instagram-avatar-genz.cjs"
Cohesion: 0.20
Nodes (7): { chromium }, designs, fluke(), flukeMark(), fs, subs, T

### Community 127 - "SurveyDesk.tsx"
Cohesion: 0.23
Nodes (12): avgOf(), dayOf(), Dossier(), Filter, FILTERS, Glass(), metaOf(), pct() (+4 more)

### Community 128 - "sfx.ts"
Cohesion: 0.40
Nodes (3): Security summary (CSP, lockout, per-person keys, CSRF, signed tokens, audio sniffing, IP hashes, audit log), اتاقک شنیدن (listening booth: voice moderation stamps), Test suite (vitest unit + Playwright e2e incl. iPhone WebKit)

### Community 129 - "access.ts"
Cohesion: 0.11
Nodes (24): guardFields(), allow(), allowField(), holdsWorking(), nobody(), staffField(), userOf(), MenuChoices (+16 more)

### Community 130 - "config.ts"
Cohesion: 0.22
Nodes (9): defaultLocale, Locale, localeMeta, locales, FooterGate(), FOOTER_PAGES, hasFooter(), unlocalized() (+1 more)

### Community 132 - "inkCenter.ts"
Cohesion: 0.26
Nodes (11): Fit, inkOf(), boxOf(), inkBox(), inkWorker(), inWorker(), keep(), keptBoxes() (+3 more)

### Community 133 - "Booth"
Cohesion: 0.22
Nodes (8): Booth(), decide(), moveOn(), saveDetails(), saveWords(), showPhoto(), undo(), byDay()

### Community 137 - "Morning daily job (archive board, expire sold-out, roll up stats)"
Cohesion: 0.36
Nodes (7): First-party analytics (no cookies, GPC/DNT respected, retention purge), DailyStats (nightly rollup of raw events), MenuItems visibility + soldOutOn (Tehran date), Morning daily job (archive board, expire sold-out, roll up stats), TodayBoard global (specials, cake of the day, announcement), تخته‌ی گچی (chalkboard: sold out, specials, announcement), دفتر آمار (analytics room)

### Community 138 - "DoozTable.tsx"
Cohesion: 0.33
Nodes (7): centre(), DoozState, DoozTable(), Player, Tag(), MarkO(), MarkX()

### Community 139 - "scripts"
Cohesion: 0.12
Nodes (16): scripts, build, dev, generate:importmap, generate:types, migrate, migrate:create, music:import (+8 more)

### Community 140 - "ref_vitest"
Cohesion: 0.18
Nodes (8): base32(), totpAt(), RFC-6238, RFC-6238, states, fakeReq(), revalidateSite, runAfterChange()

### Community 144 - "jalali.ts"
Cohesion: 0.39
Nodes (11): BREAKS, d2g(), d2j(), div(), g2d(), isLeapJalali(), j2d(), jalCal() (+3 more)

### Community 149 - "import-music.ts"
Cohesion: 0.17
Nodes (10): ctx(), dirname, run(), sleeveImage(), MUSIC, call(), created, photoFile (+2 more)

### Community 151 - "toFaDigits"
Cohesion: 0.15
Nodes (20): Loading(), toFaDigits(), Pass, CardFront(), Ceremony(), story(), load(), saveStory() (+12 more)

### Community 152 - "persian.ts"
Cohesion: 0.27
Nodes (8): ARABIC_TO_PERSIAN, jalaliLong, jalaliShort, normalizeFa(), numberFmt, searchKey(), weekday, slugify()

### Community 153 - "instagram-avatar.cjs"
Cohesion: 0.29
Nodes (7): fs, out(), reach(), sharp, svg(), T, whale()

### Community 154 - "members/collections.ts"
Cohesion: 0.17
Nodes (10): CardRulesGlobal, group, hidden(), MemberCodes, memberCollections, MemberPhotos, MemberPoints, MemberPrintRequests (+2 more)

### Community 155 - "ipad.cjs"
Cohesion: 0.18
Nodes (9): args, { chromium }, dir, path, repo, startLandscape, startModel, test (+1 more)

### Community 156 - "kit.tsx"
Cohesion: 0.31
Nodes (5): ExitIcon(), Leave(), LogoutKey(), Toast, useDialog()

### Community 157 - "Shelves.tsx"
Cohesion: 0.27
Nodes (8): DeskItem, DeskShelf, fresh(), newOption(), ShelvesView(), pick(), remove(), save()

### Community 158 - "boot.ts"
Cohesion: 0.19
Nodes (22): currentSessionId(), lockAction(), SwitchResult, COUNTER_MODES, device(), ENGINE_PATH, engineConfigured(), engineOwner() (+14 more)

### Community 160 - "persianText.ts"
Cohesion: 0.60
Nodes (5): clean(), KEEP, onCollection(), onGlobal(), persianText()

### Community 166 - "StaffNotes.ts"
Cohesion: 0.24
Nodes (7): isStaff(), ownerOrKeeper(), StaffPhotos, ownMarks(), readMine(), StaffNoteMarks, StaffNotes

### Community 168 - "sitemap.ts"
Cohesion: 0.39
Nodes (7): everything(), globalChange(), lastChange(), newest(), Payload, revalidate, sitemap()

### Community 170 - "demo-voices.ts"
Cohesion: 0.38
Nodes (6): Demo, DEMOS, dirname, hum(), ref(), run()

### Community 173 - "RecordFlow.tsx"
Cohesion: 0.11
Nodes (20): metadata, RecordPage(), Cassette(), coil(), CORD_IN, DeskState, LIGHT, PhoneDesk() (+12 more)

### Community 176 - "dependencies"
Cohesion: 0.33
Nodes (6): dependencies, @colyseus/core, @colyseus/redis-driver, @colyseus/redis-presence, @colyseus/schema, @colyseus/ws-transport

### Community 178 - "tokens/src/index.ts"
Cohesion: 0.33
Nodes (4): dynamic, color, ColorToken, motion

### Community 179 - "SeasonLayer.tsx"
Cohesion: 0.33
Nodes (3): SeasonMini(), SeasonPiece, SEASON_LAYERS

### Community 182 - "members.spec.ts"
Cohesion: 0.38
Nodes (3): axe(), getCard(), latin()

### Community 188 - "surveys/[slug]/page.tsx"
Cohesion: 0.47
Nodes (5): generateMetadata(), generateStaticParams(), revalidate, SurveyPage(), getSurveyBySlug()

### Community 189 - "[locale]/me/page.tsx"
Cohesion: 0.40
Nodes (4): dynamic, MePage(), metadata, TAB_IDS

### Community 190 - "logout/route.ts"
Cohesion: 0.67
Nodes (3): dynamic, POST(), signOut()

### Community 573 - "موتورخانه: پنل خصوصی توسعه‌دهنده"
Cohesion: 0.29
Nodes (6): امنیت، به زبان ساده, ترمز اضطراری, حالت‌ها, دیدبانی, راه‌اندازی (یک بار برای هر سرور), موتورخانه: پنل خصوصی توسعه‌دهنده

## Ambiguous Edges - Review These
- `Morning daily job (archive board, expire sold-out, roll up stats)` → `Today-only things expire by date (no cron)`  [AMBIGUOUS]
  docs/phase2-design-fa.md · relation: conceptually_related_to

## Knowledge Gaps
- **34 isolated node(s):** `@colyseus/sdk`, `@types/node`, `tsx`, `typescript`, `vitest` (+29 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 1180 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **48 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `next` connect `next` to `Gramophone.tsx`, `config.ts`, `MusicRoom.tsx`, `members/server.ts`, `getPayloadClient`, `journal/[slug]/page.tsx`, `TabSettings.tsx`, `TabPoints.tsx`, `server-only`, `TableRoom.tsx`, `counter/actions.ts`, `WritingDesk.tsx`, `VoiceRecorder.tsx`, `[locale]/page.tsx`, `toFaDigits`, `MenuExperience.tsx`, `[slug]/page/[n]/page.tsx`, `ItemSheet.tsx`, `points/actions.ts`, `boot.ts`, `formatPrice`, `PhoneCorner.tsx`, `Stats.tsx`, `serverErrors.ts`, `[locale]/layout.tsx`, `json`, `sitemap.ts`, `Tapes.tsx`, `react`, `apiGate`, `RecordFlow.tsx`, `MenuDesk.tsx`, `state.ts`, `SurveyRunner.tsx`, `EngineRoom.tsx`, `menu/queries.ts`, `keys.ts`, `surveys/[slug]/page.tsx`, `[locale]/me/page.tsx`, `web/package.json`, `tehranDate`, `offSections`, `og`, `Rail.tsx`, `ShopWindow.tsx`, `WaysTable.tsx`, `calls.ts`, `next.config.ts`, `surveys/queries.ts`, `SailNav.tsx`, `(payload)/layout.tsx`, `[locale]/menu/page.tsx`, `SiteFooter.tsx`, `SectionGate.tsx`, `KeyBoard.tsx`, `FrameGate.tsx`, `[locale]/games/page.tsx`, `views.tsx`, `DieCard.tsx`, `track`, `site.ts`, `watch.ts`, `counter/page.tsx`, `InstagramShelf.tsx`, `MyCard.tsx`, `games/actions.ts`, `HourPicks.tsx`, `games.ts`, `SurveyDesk.tsx`?**
  _High betweenness centrality (0.215) - this node is a cross-community bridge._
- **What connects `@colyseus/sdk`, `@types/node`, `tsx` to the rest of the system?**
  _34 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Gramophone.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.0852994555353902 - nodes in this community are weakly interconnected._
- **Why does `react` connect `react` to `Gramophone.tsx`, `Booth.tsx`, `MusicRoom.tsx`, `journal/[slug]/page.tsx`, `TabSettings.tsx`, `TabPoints.tsx`, `DoozTable.tsx`, `games.ts`, `server-only`, `TableRoom.tsx`, `WritingDesk.tsx`, `VoiceRecorder.tsx`, `counter/page.tsx`, `[locale]/page.tsx`, `toFaDigits`, `MenuExperience.tsx`, `persian.ts`, `kit.tsx`, `points/actions.ts`, `Shelves.tsx`, `formatPrice`, `ItemSheet.tsx`, `PhoneCorner.tsx`, `Stats.tsx`, `[locale]/layout.tsx`, `Tapes.tsx`, `trayStore.ts`, `RecordFlow.tsx`, `MenuDesk.tsx`, `faNum`, `payload.ts`, `next`, `SeasonLayer.tsx`, `SurveyRunner.tsx`, `EngineRoom.tsx`, `menu/queries.ts`, `web/package.json`, `WaysTable.tsx`, `Postmark.tsx`, `Rail.tsx`, `ShopWindow.tsx`, `Composer.tsx`, `Insights.tsx`, `SailNav.tsx`, `(payload)/layout.tsx`, `SiteFooter.tsx`, `KeyBoard.tsx`, `FrameGate.tsx`, `[locale]/games/page.tsx`, `views.tsx`, `SheetSwipe.tsx`, `ProfileHome.tsx`, `DieCard.tsx`, `track`, `watch.ts`, `SignboardRoom.tsx`, `MyCard.tsx`, `HourPicks.tsx`, `games.ts`, `SurveyDesk.tsx`?**
  _High betweenness centrality (0.140) - this node is a cross-community bridge._
- **Should `Booth.tsx` be split into smaller, more focused modules?**
  _Cohesion score 0.10823311748381129 - nodes in this community are weakly interconnected._
- **Why does `@payloadcms/db-postgres` connect `@payloadcms/db-postgres` to `20261001_224607_v3_staff_keys.ts`, `20261004_164725_v8_staff_photos.ts`, `20260930_015645_v2_music.ts`, `migrations/index.ts`, `20260930_022547_v2_menu_taste.ts`, `20261006_192307_v12_voice_moods.ts`, `tehranDate`, `ref_path`, `20261003_204607_v5_seasonal_items.ts`, `20261101_002201_v27a_tables_key.ts`, `20261102_233138_v28a_drink_ingredients.ts`, `Stats.tsx`, `20261006_233000_v13_game_passes.ts`, `20261007_004153_v14_menu_choices.ts`, `20261013_041522_v17_tasks_key.ts`, `20261005_022113_v10_about_faq.ts`, `20261013_041521_v16_staff_notes.ts`, `20261016_150125_v20_voice_listens.ts`, `20261017_080213_v21_home_instagram.ts`, `20260929_223055_initial.ts`, `20261017_221037_v22_instagram_abicafebar.ts`, `20261031_015029_v26a_cup_ingredients.ts`, `20261006_065057_v11_web_vitals.ts`, `20261101_002200_v27_cafe_tables.ts`, `menu/queries.ts`, `20261031_015100_v26_cup_layers.ts`, `20261108_151803_v31_member_links.ts`, `web/package.json`, `20261108_164101_v32_seen_tier.ts`, `20261007_015741_v15_members.ts`, `20261020_225353_v23_card_skins.ts`, `20261028_010023_v24_voice_photo_shown.ts`, `20261029_115200_v25a_menu_emblems_tags.ts`, `20261108_170451_v33_table_calls.ts`, `20261108_173557_v34_urgent_call.ts`, `Insights.tsx`, `payload.config.ts`, `20261004_151351_v7_voice_photos.ts`, `seed.ts`, `watch.ts`, `20261002_131854_v4_counter_rooms.ts`, `card.ts`?**
  _High betweenness centrality (0.083) - this node is a cross-community bridge._

### Low-confidence Hints
_AMBIGUOUS edges — the extractor was unsure. Verify before acting on these._

- **What is the exact relationship between `Morning daily job (archive board, expire sold-out, roll up stats)` and `Today-only things expire by date (no cron)`?**
  _Edge tagged AMBIGUOUS (relation: conceptually_related_to) - confidence is low._