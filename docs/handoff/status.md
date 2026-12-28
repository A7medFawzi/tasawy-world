# Build status (26 Dec 2026)

> Read this first in a new session, then CLAUDE.md. Short and current; update it at the end of each work session.
> Then read `docs/handoff/master-reference.md`: the consolidated vision, decisions, open questions and working rules (snapshot of the Docs doc «الوثيقة المرجعية الموحّدة لعالم تساوي»; nothing in it is built yet).

## Where we are
- Branch: `claude/tender-knuth-0zkpo2` (no PR open for the latest work). Step 3 of the build order (rest of Level 1) is code-complete: all 18 Level 1 lessons exist (`content/lessons/L1/U1..U4`).
- Unit 4 (4.1–4.5) was added with the `grid`, `debug` and `routine` activities.
- Lesson 4.5 closes the unit (badge card, slide 8) and the level (certificate preview, slide 9). Unit badge sheet (A4 portrait) and certificate (A4 landscape) print from `components/lesson/awards.tsx`. No share button for kids.
- Checks at the last run (12 Dec): `tsc`, `npm test` (61), `validate-content` pass. Full e2e: 224 pass.

## Content rewrite, 26 Dec 2026 (Level 1 scripts)
- Lessons **1.1 to 1.5, 2.1 to 2.4 and 3.1 to 3.7 and 4.1 are rewritten to the seven-station template and approved** by the founder (see `decisions-log.md`). They are in `lesson-scripts-L1.md` and in the live scripts doc, on branch `claude/lesson-1-1-new-opening` (PR 40, open). The built lesson JSON, boards and audio are NOT rebuilt yet: do not build these lessons from the old content files.
- **Story thread (founder's rule: keep it connected):** 1.4 hook (who gave the CPU its orders?) → 1.5 opening; 1.5 introduces the library keeper, who asks for a welcome card → 2.1 opening at Salma's house; 2.1 hook (stuck words «أهلابكياساوي») → 2.2 teaches space, full stop and language switch; 2.2 hook (where do we keep the sentence?) → 2.3 files and folders; 2.3 hook (the card is blank) → 2.4 drawing; **2.4 closing now has Salma's device vibrating with a message from someone she does not know** (added 26 Dec ~04:55, from the story plan «من 2 إلى 3») → 3.1 opens at Grandma Noor's house. The message shows as a notification only; its text appears in 3.2.
- **Lesson 3.1 is approved** (13 slides). **Lesson 3.2 «معلوماتي الخاصة» is approved** (13 slides). **Lesson 3.3 «أبحث وأتحقق» is approved.** **Lesson 3.4 «كلمة السر القوية» is approved.** **Lesson 3.5 «الغرباء والرسائل الغريبة» is approved.** **Lesson 3.6 «وقتي أمام الشاشة» is approved.** **Lesson 3.7 «أكون لطيفًا» is approved.** Unit 3 is complete (3.7 carries the unit badge slide and summary). **Lesson 4.1 «التعليمات الدقيقة» is approved.** **Lesson 4.2 «الترتيب مهم» is approved.** **Lesson 4.3 «الأخطاء ليست نهاية العالم» is approved.** **Lesson 4.4 «أقسّم المشكلة الكبيرة» is approved.** **Lesson 4.5 «روتيني خوارزمية» is approved. All 21 Level 1 lesson scripts are now approved.** (Old-script wording below is historical.) each lesson must be rewritten in order, one approval at a time, and each opening must continue the previous lesson's hook.

## Open content list (saved 26 Dec 2026, to close later)
1. **Question banks: DONE 26 Dec 2026** (live doc «بنك أسئلة عالم تساوي: المستوى الأول»). Added one question each to 2.3 (file vs folder) and 2.4 (save), fixed Unit 3 lesson numbering (3.4 كلمة السر، 3.5 الغرباء، 3.6 وقتي أمام الشاشة), added new sections for 3.3 «أبحث وأتحقق» and 3.7 «أكون لطيفاً» (5 questions each), and updated the summary table (109 lesson questions). New questions are kid-facing text written by Claude; the founder has not read them line by line.
2. **Family cards: DONE 26 Dec 2026** (live doc «بطاقات تساوي للأسرة: المستوى الأول»). Unit 1: new bullet for 1.5 (programs, operating system). Unit 2: emptied-trash warning, cut-up sentence and hang-the-card activities. Unit 3: 7 lessons, bullets for 3.3 and 3.7, new words, activities for 3.2/3.3/3.5/3.7, secret-phrase tip. Unit 4: «ابحث عن الغلطة» and «طاولة العشاء». The text is Claude's wording of the off-screen slides, not read by the founder line by line.
3. **Teacher guide (level 1): DONE 26 Dec 2026** (live doc «دليل المعلم من أكاديمية تساوي: المستوى الأول»). Sessions 1.5, 3.3, 3.7 added; Unit 3 renumbered; projects and badges moved; story rows, 3.2 message line, 4.5 train line and the 1.3 rose task updated; 1.1–1.3 read and found consistent. The guide deliberately does not mirror the on-screen worked examples, «سؤال المحقق» and independent-task slides (it is the paper-lesson guide); say if you want them added.
4. **Level plan table «مخطط المستوى الأول»: DONE 26 Dec 2026.** Unit 3 rows renumbered to the final order (3.2 معلوماتي الخاصة، 3.3 أبحث وأتحقق، … 3.7 أكون لطيفاً), Unit 3 and 4 hooks and independent tasks updated to match the approved scripts, counts fixed. The Unit 3 note in the 3.7 writer note is now marked as done.
5. **Reference docs: DONE 26 Dec 2026.** The live reference doc and `master-reference.md` now say: 21 approved Level 1 scripts, lesson 3.3 (not 3.2) is «أبحث وأتحقق», writing is finished, and the next step is the rest of the teacher guide, JSON rebuild, certificate condition, art and audio.
6. **Founder (art and voice):** the library keeper (العم فهيم, name approved 26 Dec; first speaks in 1.5 slide 14; art prompts sent, needs art and a voice), a new board for the stuck-sentence scene (2.1 slide 14 and 2.2 slide 1), boards for each new opening, the worked-example slides, and the emptied-trash board (2.3 slide 4). New slide layouts: «سؤال المحقق» (face with magnifier), worked-example card sequence.
7. **Build (after approval of all of Level 1):** rebuild lesson JSON for 1.1 to 2.4 from the new scripts, regenerate audio manifests, add the new activity states (hint button with 3 hints, «سؤال المحقق» slide, «حللناه معًا» link).
8. **Decisions still to confirm:** the badge name stays «مستخدم ماهر» (2.4); the 2.4 card drops «في حي المستكشفين!» and keeps the child's own sentence.

## Open: needs the founder
Cleaned 26 Dec 2026 after checking the approved scripts:
- **Guest-mode printing: APPROVED (founder, 26 Dec).** The certificate and the badge sheets print with an empty name line (written by hand) and no certificate ID or QR until accounts and server-signed records exist.
- **Sunny-weather success line (4.5): closed.** The approved script has it: «روتين رائع! وانظر: الجو مشمس، فلم ألبس المعطف.»
- **4.4 off-screen title: closed.** The off-screen slide is now slide 12 with the title «طاولة العشاء» in the approved script (slide 7 is «سؤال المحقق»).
- **Badge name «مستخدم ماهر» (2.4): closed.** It is in the approved script.
- **The keeper (العم فهيم): art is in `public/art/characters/keeper_*.webp`.** Still needs a voice (see `audio` work).
- **Homework stickers: DONE 26 Dec.** The table was approved, written and tested (`supabase/migrations/20261226000000_homework_stickers.sql`); six stickers drawn (`public/art/stickers/`, list in `content/stickers/stickers.json`); `T6` updated. Their Arabic labels are new text for the founder to read.
- **Still open:** try «اطبع شارتك» by eye on the badge slides of 1.5, 2.4, 3.7 and 4.5 (only 4.5 was checked). The unit-final lessons are 1.5, 2.4, 3.7, 4.5.

Done on 12 Dec: Unit 4 «نصوص الشاشة» rows and the missing «‖» splits were added to `lesson-scripts-L1.md`; 4.5 slide 9 now splits Noor's line into three bubbles. Layout tests for Unit 4 pass, except a timing flake on 4.4 s6 («bubble touches a card», appears now and then).

## Founder phone test, 18 Dec (iPhone Safari)
- Badge/card PDF split over two pages: sheets shrunk to 184 mm wide (commit 6bf54f1). **Not yet confirmed on the phone**; the PDF in the report was made from the older build. The level certificate (A4 landscape, 297 × 209 mm) has the same risk and was not changed.
- Print button gave a screenshot of the slide on the second tap: the sheet is now kept in the page (not removed on «afterprint», which iOS fires too early or never).
- 4.2 s3 explainer: arrows and «شغّل» now work (not scored, Next never waits for them).

## Known / not done
- No audio files exist for any lesson (text only; the play button is there).
- Art requests: Sawi acting out the sandwich (4.1 s3) has no pose; the 4.1 s3 retry line is Salma's but Sawi is shown.
- `layout.spec.ts` for 4.4 s6 is timing-flaky (see above). `founder-u2` 2.4 s5 is a known flaky test.
- The "lesson not ready" map demo in `lesson.spec.ts` is skipped with a TODO: every Level 1 lesson has content now. Restore it with a Level 2 lesson.
- Not started: build step 4 (PWA/offline + accessibility pass), step 5 (accounts), Levels 2 and 3. axe tests cover lesson 1.1 only.

## Next up (plan for the following sessions, one per session)
1. **Closing Level 1:** after the founder merges and answers the open items: restore the "not ready" map demo once Level 2 exists; add a Level 1 completion check (certificate appears only when all 18 lessons are done on this device).
2. **Build step 4, PWA/offline:** installable, lessons and art cached after download, audio cached per lesson. Hand-written service worker unless the founder approves Workbox (ask before adding any dependency).
3. **Build step 4, accessibility pass:** axe on every Level 1 lesson and activity, keyboard/tap-tap alternatives, 200% zoom, reduced motion. Then the closed pilot (guest mode) can start.
4. **Build step 5, accounts:** needs the founder's go-ahead (touches auth, privacy and the data model: ask first).

## How to work (cost)
- One task per session. Start a new session after each merge; the new session learns the state from this file, CLAUDE.md and `docs/handoff`.
- Decisions made in chat are lost unless written in `decisions-log.md`.
- Per CLAUDE.md §13: only related tests while working, full e2e once before "ready to merge", no board-comparison pages unless asked.

## Level 1 review, 22 Dec 2026
- **Checks:** `tsc`, 61 unit tests, `validate-content`, full e2e (226) pass. axe (WCAG 2.2 AA, 4 tags) was run on **every slide of all 18 lessons** in its opening state: no violations after fixing 5 colour-contrast cases (green «شغّل» buttons, language chip, kind chips, round strip). States after an answer (feedback cards, success screens) were not swept.
- **Privacy:** opened all 18 lessons, the home page and the map: no request leaves our own origin, no cookies, local storage holds only `tasawy.guest.progress` and `tasawy.sound`. No retired names, no external links, no remote fonts, no camera/mic calls in the code.
- **Content:** every lesson has an off-screen slide and a parent note; every image used exists in `/public/art`; every character asset used is in `map.json`. The importer reports no TODO(content). Two rows of «نصوص الشاشة» are not shown anywhere (3.3: «ضعيف / قوي جدًا» and the builder row names).
- **Printing (iPhone):** badge sheet, 2.4 card and the level certificate are sized from the page width, which Chrome prints on one page even when scaled 1.4×. **Still to be confirmed on a real iPhone** (certificate and badge).
- **Open for the founder:** (1) no audio files at all; (2) a lesson preloads all its images (about 1.6 MB for 1.1) against the CLAUDE.md §11 target of 300 KB for the first page: decide whether to load only the next two slides; (3) Arabic review of the lines and tips written in Dec (4.2 s3, L42-04, L43-04, L45-04 tips, 4.5 order-mistake lines); (4) the certificate preview shows on 4.5 s9 even if the 18 lessons are not all done on this device.
- **Flaky tests (not caused by app code):** layout 4.4 s6, progress dots (phone-landscape), founder-u2 2.4 s5.

## Build step 4 (23 Dec 2026): PWA, offline play, install card, accessibility
- **PWA:** `public/manifest.webmanifest` (icons from `public/art/brand/app-icon/`, maskable included, name «عالم تساوي», start `/map/1`), apple-touch-icon, and a hand-written service worker `public/sw.js` (no Workbox, no new dependency). It keeps the shell (map, `/offline`, `/parents`, `/parents/account`) and every unit the child downloads; a lesson works offline only when its unit was downloaded. `scripts/build-offline-manifest.mjs` runs before `next build` and writes `public/offline/manifest.json` (gitignored): lesson pages, art and audio per unit.
- **Offline play (Off-1/2/3):** «العب بدون إنترنت» pill on the map, download dialog per unit (ready / bar / «حمّل», no sizes), calm panel `/offline` and inside a lesson that was not downloaded when the connection drops (a downloaded unit shows nothing). Downloaded units are remembered in `tasawy.offline.units` (localStorage). Audio: the download stores the audio files listed in `content/audio/manifest.json`; missing files are skipped and fetched when online (`topUpAudio`, on map open) once they exist.
- **Texts:** UI texts outside lessons come from the doc's «نصوص الشاشة» table through the importer into `content/ui/texts.json` (read by `lib/ui-texts.ts`). 4.5 s3 chips and the L45-09b texts are generated from the table.
- **Level closing (4.5 s9):** the certificate shows only when all 18 Level 1 lessons are complete on this device (the current lesson counts); otherwise L45-09b «شهادتك تنتظرك» (badges: earned in colour, others grey).
- **Page weight:** art re-encoded (`scripts/optimize-art.py`, 11.3 MB to 6.8 MB, same pixel sizes, alpha kept). A lesson now loads only the first two slides' images before «ابدأ» and fetches the next slide in the background; the whole lesson is stored by the unit download. Measured for 1.1 with compression: HTML 7 KB, JS 198 KB, CSS 26 KB, fonts 107 KB, art 365 KB = about 700 KB (was about 2 MB). Code + styles + HTML is 231 KB, under the 300 KB target; the fonts and the first two slides' art are on top of that.
- **Install card:** `/parents` is a **minimal shell** (title and the card only; accounts and the real parents' area are build step 5) and `/parents/account` has only the «تثبيت التطبيق» pointer. «تثبيت» appears where `beforeinstallprompt` fires, «كيف أثبّت؟» only on iPhone/iPad, hidden elsewhere and when installed; «لاحقًا» is remembered on the device only.
- **Accessibility:** axe on after-answer states (monkey clicks through wrong and right answers) for every Level 1 activity type, plus Tab stops, 200 % zoom (no sideways scroll) and reduced motion (no infinite animation): the only finding was low contrast on dimmed builder cards (fixed). The new screens (map with dialog, `/offline`, `/parents`, iOS steps dialog, account page) have no axe violations and the dialogs trap focus and close with Escape.
- **Map:** the pill moved Sawi's spot at lesson 4.1 below the road; the map's pixel test now compares with board Off-1 (Map-L1 plus the pill).
- **Not done / to check on devices:** install and offline were tested with Playwright (Chromium) only, not on a real iPhone or Android; the board pixel check of the new screens was not run (boards are DRAFT).

## Build step 5, part 1 (21 Dec 2026): accounts schema and sign-up
- **Done:** Supabase migration with RLS on every table (`supabase/migrations/`), checked locally against Postgres 16 with `supabase/tests/rls.sql` (44 checks, fake data). Sign-up in 4 steps at `/signup` (desktop and phone), consent recording, child with hashed PIN (pictures or digits), school typeahead with review queue, trusted-device registration. Texts come from «نصوص الشاشة» (Signup-* rows). Env switch `NEXT_PUBLIC_SIGNUP_ENABLED` (closed by default). Setup: `accounts-setup.md`. Review list: `security-review-points.md`.
- **Not done (waiting for boards):** error and validation states, e-mail-sent, forgot-password, parent sign-in (`/login` is a TODO(content) page), delete and sign-out-everywhere. **Not built yet:** child PIN login screens, progress sync and moving guest progress, data export/delete, the parents' area pages, consent receipt email.
- **TODO(content):** «التسجيل مقفول»; the e-mail-sent and error texts; instruction line for digit PINs; country list (only «مصر» is on the board); governorate list (city is a free text field); privacy policy page (the name is plain text, not a link); age and grade labels follow the board's pattern (primary 1–6) and need confirmation.
- **Guest mode:** unchanged. With the switch off, `/signup` shows only a back button and the Supabase library is never requested.

## Build step 5, part 2 (21 Dec 2026): account states
- **Done from the new boards:** parent sign-in (`/login`, with the «هذا جهاز العائلة» checkbox that registers the trusted device), wrong-credentials message, forgot password and «تحقّق من بريدك» (always the same answer), reset page (`/login/reset`, mismatch error, saved message), the «التسجيل مقفول حاليًا» page for `/signup`, `/login` and `/login/reset` when the switch is off, and the sign-up field errors (name, e-mail, e-mail already registered, password, country, WhatsApp). Checked with a mocked Supabase (desktop and phone); not yet against a real project.
- **Still TODO(content):** sign-up «email sent» state (no row yet) and generic server errors.
- **Not built yet:** child PIN login screens (`Login-1..5`), progress sync and the transfer sheets (`D-Transfer*`), the parents' area pages and the delete / sign-out-everywhere sheets, data export, consent receipt email.
- **Checked against the real dev project (21 Dec 2026):** 23 checks through the public API with two fake confirmed users (sign-in, wrong password, family and consent creation, device, school suggestion, child with PIN, isolation between families, no read of `pin_hash` / `cert_name_enc`, anon refused, PIN lock after 5 wrong tries, certificate name round trip, progress write). All passed; the fake users, family, child and school were deleted afterwards (all counts back to 0). The browser screens themselves were checked only against a mocked backend.

## Build step 5, part 3 (21 Dec 2026): child login
- **Done:** `/who` (boards Login-1..5): pick the child or «ضيف», picture PIN (3 of 9, auto-checks on the third) or number PIN (4 digits, auto-checks on the fourth), the waiting screen with the ring countdown, and «هذا الجهاز يحتاج إلى أهلك» when no parent is signed in on this device (or the device is not trusted). The PIN is checked only by `verify_child_pin`; a child who is locked goes straight to the waiting screen. A right PIN sets the active child for the tab (`sessionStorage` `tasawy.activeChild`: id, display name, avatar) and opens `/map/1`. With the switch off `/who` sends to guest play.
- **Checked against the real dev project** with a real browser: no parent on the device, parent sign-in with «جهاز العائلة», wrong picture PIN x5 shows the waiting screen (30 s), a locked child opens on the waiting screen, number PIN accepted, active child stored. The fake user, family and children were deleted afterwards.
- **Texts:** Login-1/2/3/4 child-facing texts were not in the table, so I copied them from the approved boards into «نصوص الشاشة» (marked in the table). **Please confirm them.**
- **TODO(content) (no text on the boards):** wrong PIN (the choice just clears, no red, no sound), Sawi's bubble with 0 or 1 pictures chosen, the waiting screen's help line for number PINs, and the «اسمع مرة أخرى» replay (no audio exists, so no button).
- **Not connected yet:** the map and lessons do not use the active child (progress sync is the next part); the «ركن الأهل» button goes to `/parents`, which still has no gate.

## Build step 5, part 4 (21 Dec 2026): progress sync and moving guest progress
- **How it works:** a child who signed in with a PIN gets a device copy of their progress (`tasawy.child.<id>.progress`, same shape as the guest one) that the lessons and the map read and write exactly like guest progress. `lib/sync.ts` merges it with the server's `progress` rows (best result per lesson: completed beats started, then stars, then newer) when the child signs in, when the connection comes back, and pushes each save about 0.8 s later. The map re-reads when a sync lands. Guest mode is unchanged (own key, no listener, nothing loaded); with the switch off nothing of this runs.
- **Guest progress into an account:** the transfer sheet (boards D-Transfer and D-Transfer-Done: bottom sheet on the phone, centred dialog on desktop) appears (1) at the end of sign-up when the device holds guest progress, and (2) after a parent signs in on such a device. It merges the best results into the chosen child and **keeps the guest copy until the parent taps «امسحه من هذا الجهاز»**. The entry from child settings («انقل تقدّم الجهاز») comes with that page.
- **Checked against the real dev project** (real browser): sheet after sign-in, move, copy kept until the parent decides, copy removed on «امسحه»; the child's login pulls the moved lessons to the map; playing lesson 1.3 as the child wrote its row on the server; a second browser profile (another device) received all three lessons after sign-in and PIN. Test data deleted afterwards.
- **Not synced (needs your OK):** the list of finished slides (`doneSlides`). The §10 `progress` table has no column for it, so on another device a lesson resumes at the saved slide but earlier slides count as not done. Proposed fix: one column `done_slides text[]` (slide ids only, no privacy impact). I did **not** change the data model.
- **Not synced either:** badges (they are derived from completed lessons, as in guest mode) and attempts.
- **Open:** a child's device copy stays on the device after the child switches (it is only progress and slide ids); the parents' area should offer «مسح بيانات هذا الجهاز» later.

## Build step 5, part 5 (21 Dec 2026): done_slides and the parents' area
- **Approved and added:** `progress.done_slides` (slide ids only); sync now carries it.
- **Parents' area** (`/parents`, switch on only; desktop sidebar, phone bottom tab bar): gate with the account password (board Parents-1), أطفالي, child settings (certificate name, age, grade, school, PIN type and new code, name on verification, locked notice with «فكّ القفل», move guest progress, delete child with password), certificates page (progress, four badges, name, show/hide name), off-screen activities with «جرّبناه؟», privacy (lists, consent log, download of family data, delete account with password), account (data, password reset link, sign out everywhere, weekly email / level notice switches, break reminder, install card). «إضافة طفل» opens sign-up at step 3.
- **Database:** `export_family`, `delete_child`, `delete_my_account`, `revoke_all_devices`; deleting needs a password sign-in within 5 minutes (checked in the database). Applied to the dev project.
- **Checked against the real dev project** (real browser): gate wrong/right password, settings changes reach the database, new code, unlock, «جرّبناه؟», export (no pin hashes), delete child (wrong password refused), add child, phone layout without sideways scroll, sign out everywhere, delete account leaves 0 rows. Full e2e (235) passes with the switch off.
- **Needs the founder:**
  1. **Gate:** board Parents-1 asks for the account password; `activities.md` and the decisions log say an arithmetic question or a 4-digit code. I built the password (the approved board, and stronger). The «سؤال الكبار» and «رمز ركن الأهل» rows of account settings are not shown.
  2. **Child settings on the board but not built:** «القراءة بصوت عالٍ» and «المؤثرات الصوتية» (no columns in §10, and §3.12 says audio never autoplays); the age-band switch (the band comes from the age); «تعديل البيانات» and the «تعديل» buttons of account data (no edit boards).
  3. **Certificates:** no certificate, QR, verification page, print or share yet. They need server signing and a QR library (ask before adding it).
  4. **Texts:** copied from boards Parents-1..7 into «نصوص الشاشة»; «٣ شارات» / «منذ ٣ أيام» forms follow the board's pattern. The off-screen activities and the home page's weekly card stay TODO(content).
  5. «جرّبناه؟» is recorded for all children of the family (the board has no child picker).
- **Not built:** consent receipt and weekly / level emails (production email provider waits for the legal review), break reminder behaviour in lessons, admin queue for new schools, inactive-account deletion job.

## Founder decisions, 22 Dec 2026
- The parents' gate keeps the account password (board Parents-1); the arithmetic question and parent code are not built. The designer will update `activities.md` and `decisions-log.md`.
- Left out for now: read-aloud and sound-effects switches, age-band switch, edit buttons (no boards yet). «جرّبناه؟» per family is fine.
- The data download now asks for the password too (same 5-minute window as deletion).
- **Next, after the parents' area is merged:** the certificate. QR library approved (pinned version, generated on the server, no network calls), record signed on the server with HMAC; list the library and its licence in that PR.

## Level 1 certificate with QR (22 Dec 2026)
- **Done:** `issue_certificate` (only when all 18 lessons are complete on the server; one per child and level; id `TSW-L1-XXXX-XXXX`; signed with HMAC-SHA256; printed name encrypted) and `verify_certificate` (public). QR drawn on our server with `qrcode-generator` 2.0.4 (MIT, no dependencies). Parents' certificates page: preview, print, «تنزيل PDF» (the print dialog), share the link, copy the link. Verification pages `/verify/<id>` and `/verify` (boards Verify-1..3).
- **Not built:** «تنزيل صورة» (needs an image-rendering library: ask first) and «تعديل» of the certificate name (no board). The kid's screen is unchanged (memento with a blank name line; no share button).
- **Note:** a certificate keeps the name as printed when it was issued.
- **Checked against the dev project** (real browser): issue, one-page PDF, public verification, unknown id, hidden name (name not in the page), no third-party requests. `rls.sql` now has 54 checks. Scanning the QR with a real phone and printing from an iPhone are **not** tested.

## Preview testing of accounts (22 Dec 2026)
- Vercel: `NEXT_PUBLIC_SIGNUP_ENABLED`, `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` (the publishable key) are set for **Preview only**. The sign-up switch must **never** be set for Production before the security and legal reviews.
- Dev Supabase project: **«Confirm email» is switched off** for preview testing with fake addresses. **Switch it back on before launch.**
- The Supabase integration in Vercel also added `POSTGRES_*` (and possibly secret keys) for Production. The app needs none of them: remove them before launch.
- «تعديل الاسم على الشهادة» stays on the not-built list: the designer will draw its board.

## Founder feedback on the preview, 22 Dec 2026 (sign-up step 1)
- New platform description (sign-up welcome panel, verification page, page description).
- Second password field («أعد كتابة كلمة المرور»).
- All 22 Arab countries, and a country-code list beside the WhatsApp number (follows the chosen country; saved as «+code number»).
- **For the designer:** the boards `Signup-1-Account` / `M-Signup-1-Account` do not show the second password field or the country code yet.

## Home button and trusted devices, 23 Dec 2026
- The home page's start button opens `/who` on a family device (accounts open), otherwise the map as a guest. Temporary until the home page is designed with its own sign-in.
- Account settings list the trusted devices (kind «موبايل أو تابلت / كمبيوتر», last used) with «إزالة». A removed device shows no children until a parent signs in on it again. No IP or browser string is kept by the app. **Not on any board: the designer should draw it; its texts are proposed (table rows marked).** Removing a device stops children's login there; it does not sign the parent's session out (use «خروج من الكلّ»).
- Privacy policy: Supabase Auth itself records IP and browser with each sign-in session.

## Account screens matched to the boards, 23 Dec 2026
Sign-up, child login, auth, dialogs and the parents' area were compared with their boards (desktop and phone) and brought to match.
Deliberately still different:
- **On the boards, not built:** read-aloud and sound toggles, age-band switch, «تعديل» / «تعديل البيانات», «تنزيل صورة», «قراءة سياسة الخصوصية» (no page yet), «سؤال الكبار» and «رمز ركن الأهل», the masked WhatsApp number and its toggle, the school/city dropdown (city is free text).
- **TODO(content):** off-screen activities and the weekly-activity card.
- **Built, not on the boards:** second password field, country codes, new platform description, trusted-device list with «إزالة», password prompt for export, the certificates button on the child page.
- «العودة للأطفال» uses deep text on orange, not white (CLAUDE.md §8).

## Founder feedback on the preview, 23 Dec 2026
- Activities page on the phone: the unit filter now sits under the title.
- The iPhone install steps window no longer runs off a narrow screen (all parents).
- Sign-up step 4 note no longer assumes a girl, and has its own line for a digit PIN (texts proposed).
- Parent password: after 5 wrong tries, wait 30 s, then 1 min, then 5 min (gate, sign-in, confirm dialogs). The words are the child waiting screen's. Browser-side only (security review list).
- Parent gate: tapping «الحساب» opens an email field, to enter with another account. **Not on a board.**

## Login cycle, 26 Dec 2026 (founder approved)
- Sign-up ends at «مَن سيتعلّم اليوم؟» (it went to the map as a guest).
- Signing in opens the parents' area without asking for the password again.
- On a family device with no child chosen, the map (where the installed app opens) goes to «مَن سيتعلّم»; «ضيف» keeps the map until the tab closes. Offline the map opens as before.
- Without «هذا جهاز العائلة», the session is kept in sessionStorage and ends when the tab is closed.
- Account settings: «اجعل هذا جهاز العائلة» (when the device is not registered) and «تسجيل الخروج من هذا الجهاز». **Not on a board; texts proposed.**

## Founder notes, 26 Dec 2026
- «العودة للأطفال» in the parents' area has white text, as on the boards (founder's call; contrast 2.8:1, an exception to CLAUDE.md §8).
- Verification page on desktop: two columns (result and details; the certificate picture). A hidden name stays one column. **No desktop board yet.**
## Design handoff (26 Dec 2026)
- Slide templates `T1`..`T6` approved (see `screens.md`). Art for Level 1 is complete in `/public/art`.
- **Next:** Claude Code rebuilds the 21 lesson files from the scripts, starting with 1.2 for the founder's check. Certificate condition changes from 18 to 21 lessons.
- New template lines listed in `screens.md` approved by the founder (26 Dec 2026).
- **Open for the founder:** the keeper's voice; reading the six sticker labels; trying the printable badges by eye (see «Open: needs the founder»).

## Lesson 1.2 rebuilt on templates T1..T5, 26 Dec 2026 (waiting for the founder's check)
- `scripts/import-lessons.mjs` reads the seven-station scripts. It rewrites and checks **only the lessons listed in `REBUILT`** (now `1.2`); the other 17 lesson files are the old ones, unchanged. Add a lesson there when its staging is written. The parser does not yet read every new form of the other lessons (e.g. 1.1 s7's nested success lines); voiced lines it cannot read stop the import for a rebuilt lesson.
- New: worked example (T1), detective question (T2), «مهمتك وحدك» (T3), hook closing (T4), three hints (T5, `sort.hints` in the JSON).
- «نصوص الشاشة» rows added for 1.2 from the approved boards (`L12-s06`..`L12-s14`).
- The doc needs «‖» in three 1.2 lines (s4, s6, s14); staging splits them meanwhile.
- `node scripts/audio-manifest.mjs` writes `content/audio/lines.json` (no audio generated).
- **Not done:** T6 «حللناه معًا» (parents' area; needs a place to store the sticker: data model). The 1.2 parent note already mentions it. **Certificate condition 21 lessons:** waits until 1.5, 3.6 and 3.7 exist (also needs a database function change).
- Supabase dev project: the six migrations are now recorded as applied (checked object by object first).

## Lesson 1.2: two closing slides, «فكّرتُ!», homework stickers, 26 Dec 2026 (waiting for the founder's check)
- 1.2 has 15 slides: the closing is `T4-Hook` (s14) then `T4b-Next` (s15). The importer splits the closing lines (`closing2.nextFrom` in staging) and picks `T4c-Badge` by itself in a unit's last lesson; **no rebuilt lesson uses T4c yet** (checked on a temporary page).
- Detective question: «فكّرتُ!» then Sawi's answer (`panel.answer`), then Next.
- Homework stickers: the child's page in the parents' area lists finished lessons whose parent note mentions «حللناه معًا» (rebuilt lessons only, `content/ui/homework.json`); `T6` saves to `homework_stickers` (checked on the dev project with a fake account, then deleted). **Not on a board:** that list on the child's page and the «رجوع» button on T6. The T6 checklist has no script text, so it is not shown.
- `TODO(content)`: the badge linking line and the six sticker labels.
- **Not done:** printing a sticker in guest mode (no board for where a guest picks one).

## Lesson 1.1 rebuilt, 26 Dec 2026 (second of 21)
- `REBUILT` = 1.1, 1.2. 1.1 has 15 slides: s7 (three bins) and its detective question are two slides; the closing is two.
- A child's or Noor's three-line column bubble uses tighter line spacing instead of being split.
- **Left:** 1.3, 1.4, 1.5, 2.1–2.4, 3.1–3.7, 4.1–4.5. 1.4 and 1.5 go together (the Unit 1 badge moves to 1.5).
- **Needs the founder before 1.5, 3.6, 3.7:** where their three stations go on the map (18 are drawn). They also move the certificate to 21 lessons (text on the certificate and one database function).

## Props for lesson 1.1 slide 11 (27 Dec 2026)
Delivered by the founder and added: `prop_cup`, `prop_console`, `prop_vacuum_smart`, `prop_scissors`, `prop_notebook` (the generated files had a checkerboard painted in, so the backgrounds were removed to real transparency; 700 px wide WebP).
Rule for the next lessons: a card that stands for a physical object needs its picture in `public/art/props` before the lesson is built. If it is missing, show the name only, mark `TODO(art)` and report it. Cards that are sentences (most sorting activities) need none.

## After the 1.1 / 1.2 preview, 27 Dec 2026
- 1.1 worked example has pictures (board T1-WorkedExample-L11). Detective, solo sort and falling paper were already in.
- Parent notes: the part from «بعد …:» that points to the family board and «حللناه معًا» is shown only to a child signed in to a family account (`offscreen.accountNote`).
- **iPhone landscape (cut side, page pushed down):** not reproducible in Chromium emulation. Founder asked to turn off double-tap zoom (`touch-action: manipulation` on the stage, 27 Dec); **to be confirmed on the iPhone.**
- Art for the remaining lessons: no sorting card needs a picture (all sentences or actions); explain-slide cards are checked lesson by lesson.
- Lessons not rebuilt yet: 1.3–1.5, 2.x, 3.x, 4.x.

## Lesson 1.3 rebuilt, 27 Dec 2026 (third of 21; waiting for the founder's check)
- `REBUILT` = 1.1, 1.2, 1.3. 1.3 has 15 slides (14 in the scripts; the closing is two).
- New: light switch beside the lamp (s3), row of five lamps (s4), phone to «بكسل» (s5), «+» lit row by row (s6, grid checked against the spoken rows), requested hints with a faint-smile third hint (s7), «انسخ الوردة» as «مهمتك وحدك» (s12).
- s7: «التالي» only on success (script). s12: also after 3 tries (founder's 4 Dec rule; the script does not say).
- Guests do not see the «بعد اللعب … حللناه معًا» part of the parent note.
- `TODO(art)`: a room light switch picture (drawn in code meanwhile). No card is missing a picture.
- Not in the doc, so not shown: «المربع المضيء هو الواحد.» (old s5 board line).
- The old 1.3 tests (faces quiz, row lights, reflection) went with those slides; the code for them is still there, unused.
- **Next:** 1.4 (and 1.5 with it: the Unit 1 badge moves there; 1.5 needs a place on the map). In 3.4: split the s6 question into two bubbles and remove Noor's exception in `lib/characters.ts`.


## Founder updates from main, 27 Dec 2026
- 1.3: slide 7 draws a house (shown in the character column); slide 8 is board T2-Detective-L13; symbols in Arabic text are isolated with `<bdi dir="ltr">` (`components/lesson/ltr.tsx`).
- Closing slides: title «مهمتك يا مستكشف» and Sawi's mission line. In the lessons not rebuilt yet they are added by `applyMissions` in the importer (old 3.3, 3.4, 3.5 take the lines of 3.4, 3.5, 3.6).
- Detective pictures: 1.1 and 1.3 done; 1.2 lights `prop_mic`. TODO(art): the picture «الميكروفون على الجهاز» with its sound coming out (1.2 s8). The other lessons get theirs when rebuilt; all their props exist.

## Founder updates, round 2 (PR 52 content), 27 Dec 2026
- PR 52 was still open: its branch was merged into claude/lesson-1-3 (not into main).
- Closing slides follow T4b-Next-Mission: teaser strip, then the mission card that appears with Sawi's line and lights word by word; the mission is the last line, or right after «مبروك…» on badge slides. Lessons not rebuilt yet show their «أحسنت» or badge card first.
- 1.3 s7 draws an arrow. 1.2 «جسمنا يشبه الكمبيوتر» uses adam_show_hands with moved points.
- TODO(art), still open: «الميكروفون على الجهاز» (1.2 s8).

## Badge slides, 27 Dec 2026
- Built unit-end lessons (1.4 standing for 1.5, 2.4, 3.5 standing for 3.7, 4.5): badge slide is T4c-Badge, the mission has its own slide (T4b-Next-Mission, no teaser).
- 2.4 now closes in three slides (PR 53): the card on the library door (scene), the badge, the mission.

## Lesson 1.4 rebuilt, 28 Dec 2026
- 1.4 is on the seven-station script (15 slides on screen: the closing is celebrate + mission). Waiting for the founder on the preview.
- It no longer carries the Unit 1 badge: the scripts move the badge and project to 1.5, which is not built yet.
- 1.2 s8 uses the mic-on-device pictures (PR 54).
