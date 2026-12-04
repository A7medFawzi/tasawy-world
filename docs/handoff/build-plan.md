# Build plan for Level 1 (from this handoff)

This expands CLAUDE.md §12 ("Build order"), steps 1–5, using the designs in this package. Work in small, reviewable steps. After each step:
- run the tests and the content validation;
- compare the result against the matching boards in `design/screens/` at 1280×720;
- tell the founder how to try it.

The human reviewer checks every pull request.

## Step 1 — Foundation
- **Scaffold.** Confirm the stack with the founder (CLAUDE.md §5) before scaffolding.
- **Design tokens.** Exactly as in CLAUDE.md §8. There is no other palette.
- **Fonts.** Self-host Alexandria, Baloo Bhaijaan 2 and Montserrat as woff2 (all SIL OFL). Download them once from the official font repositories and commit them. No runtime requests to Google Fonts.
- **Stage component.** Fixed 1280×720 design space, scaled to fit with `transform: scale()`, centred, letterboxed with the cream background. All lesson slides render inside it.
- **Art pipeline.** The art is already in `/public/art/` (WebP, transparent where needed). Every image needs an Arabic `alt`. `public/art/manifest.json` maps each design key to its file and lists the boards that use it. `public/art/brand-kit/` is the founder's original brand kit.
- **Level map.** A static map (`Map-L1`):
  - the background image plus unit signs and stations positioned in code;
  - station states: done, current, locked.

**Check.** A screenshot of the map matches `design/screens/map-l1/Map-L1.webp` within a few pixels.

## Step 2 — Lesson engine, guest mode
- **Content import.** Convert `docs/handoff/lesson-scripts-L1.md` into lesson JSON (CLAUDE.md §7) with a script, not by hand:
  - one file per lesson;
  - slide ids stable (`s1`…);
  - store the template and expression per slide;
  - write `TODO(content)` where something is missing.
- **Runner:**
  - the top bar;
  - the bubble with a sentence counter and replay;
  - the reveal sequence (CLAUDE.md §8, timings in one constants file);
  - the Next-button completion rules (`docs/handoff/activities.md` §1);
  - local progress.
- **Templates and first activities:**
  - templates: `scene`, `explain`, `question`, `reflection`, `offscreen`, `closing`;
  - activities: `quiz`, `sort`, `order`, `bits`.
- **Sound.** Effects plus celebration via WebAudio, with a global mute (reference: `L11-Celebrate`).
- **Audio.** Read-along highlight with word timings. Until real TTS exists, use estimated timings (≈ 430 ms per word, as in the demo) behind the same interface.
- **Scope.** Import Units 1 and 3.

**Check.** Every slide of lessons 1.1–1.4 and 3.1–3.5 matches its board, and the flow matches `Seq-Quiz` and `L11-Motion`.

## Step 3 — Rest of Level 1
- **Activities:** `click`, `typing`, `files`, `canvas`, `grid`, `debug`, `routine` (`docs/handoff/activities.md` §2). Import Units 2 and 4.
- **Unit badges.** Unit-closing slides with printable badges.
- **Level closing.** The certificate preview on the kid side (`L45-09`), with **no** share button.

**Check.** All 167 lesson boards match.

## Step 4 — PWA, offline and accessibility pass
- **Offline.** Cache lessons and art after download, with audio cached per lesson.
- **Accessibility:**
  - keyboard and tap-tap alternatives for every drag;
  - screen-reader labels;
  - 200% zoom;
  - reduced motion.

**Pilot.** A closed pilot in guest mode can start here.

## Step 5 — Accounts and parents' area
- **Sign-up and login.** Sign-up in 4 steps (`signup/*`), child login (`login/*`) with back-off, and the parent gate.
- **Data rules.** CLAUDE.md §3.5 exactly:
  - age and grade are required;
  - the certificate name is optional and encrypted;
  - school typeahead with an admin review queue;
  - the consent log.
- **Parents' area.** The 7 pages (`parents/*`).
- **Certificates:**
  - server-signed records;
  - random IDs;
  - QR code;
  - the public verification page (`certificate/Verify-*`, mobile first);
  - PDF and image export of `Cert-B` at A4 landscape.

**Blocking.** The security review and legal review (CLAUDE.md §12 step 6) come before any real child signs up.

---

## Open items the founder must close (do not guess)
1. **Off-screen activity texts** on `Parents-6-Offline` and the weekly suggestion: they are not yet in the lesson scripts.
2. **Completion rules marked "(proposed)"** in `docs/handoff/activities.md`.
3. ~~**Grid stages, obstacles and keys** for 4.2/4.3~~ **Closed 4 Dec 2026:** the exact layouts are in `docs/handoff/grid-stages.md`.
4. **TTS voices** per character. The service must return Arabic word timings, or plan forced alignment. The founder must review pronunciation.
5. **Teachers in the institutions portal:** whether they see display names (`docs/handoff/later-institutions-portal.md`).
6. **Slide numbers in lesson 1.4.** The designs have 11 boards for lesson 1.4: the opening story is split into slide 1 «الوردة» and slide «1ب» «اختفت!» (`L14-01`, `L14-02`). Board titles carry the script's slide number. Import by that number and title, not by board index, and ask the founder whether «1ب» becomes its own slide id (`s1b`).
7. **Legal review** of the privacy policy against the final data rules (certificate name, age, grade, school).
