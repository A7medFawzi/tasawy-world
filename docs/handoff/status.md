# Build status (12 Dec 2026)

> Read this first in a new session, then CLAUDE.md. Short and current; update it at the end of each work session.

## Where we are
- Branch: `claude/tender-knuth-0zkpo2` (no PR open for the latest work). Step 3 of the build order (rest of Level 1) is code-complete: all 18 Level 1 lessons exist (`content/lessons/L1/U1..U4`).
- Unit 4 (4.1–4.5) was added with the `grid`, `debug` and `routine` activities.
- Lesson 4.5 closes the unit (badge card, slide 8) and the level (certificate preview, slide 9). Unit badge sheet (A4 portrait) and certificate (A4 landscape) print from `components/lesson/awards.tsx`. No share button for kids.
- Checks at the last run: `tsc`, `npm test` (61), `validate-content` pass. Full e2e: 222 pass, 2 fail (see below).

## Open: needs the founder
1. **4.5 slide 9 layout fails.** Noor's first line is too long for her bubble (no round plate portrait exists for her). Fix by splitting that line in the scripts doc with «‖» (e.g. after «وكيف تستخدمه،»), or draw a Noor head portrait. Until then `layout.spec.ts -g L1-U4-4.5` fails on slide 9.
2. **Guest-mode printing (confirm).** The certificate and the badge sheets print with an empty name line (written by hand) and no certificate ID or QR until accounts and server-signed records exist (build step 5). Is this acceptable for the closed pilot?
3. **Success line for sunny weather** in 4.5 s4: the script only has «لبست المعطف لأن الجو بارد». With sunny weather the run is accepted but Sawi says nothing. Need a line.
4. **Printable badges for Units 1–3** are wired (same component, colours in `content/units/*.json`) but only 4.5's badge slide was checked by eye. Try «اطبع شارتك» on 1.4, 2.4, 3.5 too.

## Open: scripts doc (`lesson-scripts-L1.md`)
Run `node scripts/import-lessons.mjs` to list the current lines. Board texts missing from «نصوص الشاشة» (dropped, TODO(content)):
- 4.1 s2: «كلمة جديدة»، «خطوات واضحة ومرتّبة، مثل وصفة الطعام.»، «وصفة الشطيرة»؛ s6: «لحظة تفكير» + hint.
- 4.2 s2: «نفس الخطوات… بترتيب مختلف».
- 4.3 s2: «كلمة جديدة».
- 4.4 s1: «مهمة كبيرة جدًا!»؛ s2: «مهمة كبيرة… مهام صغيرة»؛ s6: «لحظة تفكير» + hint؛ s7: no «الشاشة» title؛ s8 summary: «تقسّم المهمة الكبيرة إلى خطوات صغيرة.»
- 4.5 s2: «الشرط: خطوة تسأل سؤالًا»؛ s3: «التكرار: نفس الخطوة عدّة مرات»، «نفعلها أو لا نفعلها.»

Board line splits that need «‖» added in the doc: L41-02, L41-08, L42-02, L42-08, L43-02 (two), L43-09, L44-02 (two), L45-02 (two), L45-03 (two), L45-04.

## Known / not done
- No audio files exist for any lesson (text only; the play button is there).
- Art requests: Sawi acting out the sandwich (4.1 s3) has no pose; the 4.1 s3 retry line is Salma's but Sawi is shown.
- `layout.spec.ts` for 4.4 failed once in the full run and passed on re-run (likely flaky). `founder-u2` 2.4 s5 is a known flaky test.
- The "lesson not ready" map demo in `lesson.spec.ts` is skipped with a TODO: every Level 1 lesson has content now. Restore it with a Level 2 lesson.
- Not started: build step 4 (PWA/offline + accessibility pass), step 5 (accounts), Levels 2 and 3. axe tests cover lesson 1.1 only.

## How to work (cost)
- One task per session. Start a new session after each merge; the new session learns the state from this file, CLAUDE.md and `docs/handoff`.
- Decisions made in chat are lost unless written in `decisions-log.md`.
- Per CLAUDE.md §13: only related tests while working, full e2e once before "ready to merge", no board-comparison pages unless asked.
