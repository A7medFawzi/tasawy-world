# Build status (22 Dec 2026)

> Read this first in a new session, then CLAUDE.md. Short and current; update it at the end of each work session.

## Where we are
- Branch: `claude/tender-knuth-0zkpo2` (no PR open for the latest work). Step 3 of the build order (rest of Level 1) is code-complete: all 18 Level 1 lessons exist (`content/lessons/L1/U1..U4`).
- Unit 4 (4.1–4.5) was added with the `grid`, `debug` and `routine` activities.
- Lesson 4.5 closes the unit (badge card, slide 8) and the level (certificate preview, slide 9). Unit badge sheet (A4 portrait) and certificate (A4 landscape) print from `components/lesson/awards.tsx`. No share button for kids.
- Checks at the last run (12 Dec): `tsc`, `npm test` (61), `validate-content` pass. Full e2e: 224 pass.

## Open: needs the founder
1. **Guest-mode printing (confirm).** The certificate and the badge sheets print with an empty name line (written by hand) and no certificate ID or QR until accounts and server-signed records exist (build step 5). Is this acceptable for the closed pilot?
2. **Success line for sunny weather** in 4.5 s4: the script only has «لبست المعطف لأن الجو بارد». With sunny weather the run is accepted and nobody speaks. Need a line from the founder (do not invent it).
3. **4.4 s7 (off-screen)** has no «الشاشة» title in the scripts doc. The board prints «طاولة العشاء» under the lesson title; tell us the exact title wanted.
4. **Printable badges for Units 1–3** are wired (same component, colours in `content/units/*.json`) but only the 4.5 badge slide was checked by eye. Try «اطبع شارتك» on 1.4, 2.4, 3.5 too.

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
