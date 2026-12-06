# CLAUDE.md — Tasawy World (عالم تساوي)

> ملخص بالعربي: هذا ملف التعريف بالمشروع لـ Claude Code. يشرح ما نبنيه، وقواعد الأمان التي لا تُكسر، والتقنيات، وطريقة تنظيم المحتوى والكود، وترتيب البناء. اقرأه كاملاً قبل أي مهمة.

This file is the briefing for every Claude Code session in this repository. Read it fully before starting any task. When something here conflicts with a request, stop and ask the founder.

---

## 1. What we are building

**Tasawy (تَسَاوِي)** is an Arab non-profit for digital empowerment. Tagline: **«الفرص تتساوى.. والأحلام تكبر»**. Domain: `tasawy.org`.

**Tasawy World (عالم تَسَاوِي)** is its free learning platform for children aged **6–12**, in **Modern Standard Arabic (فصحى مبسطة)**, right-to-left. Children learn computer basics, programming, web, data, AI and prompting through short story-driven interactive lessons they can complete on their own, with full voice narration.

| Part | Name | Notes |
|---|---|---|
| Organization | تَسَاوِي | Umbrella brand |
| Kids platform | عالم تَسَاوِي | This repo |
| Projects area inside platform | ورشة تَسَاوِي | Unit projects |
| Parents area inside platform | تَسَاوِي للأسرة | Guide, unit cards, family plan, progress |
| Teachers | أكاديمية تَسَاوِي | v1: downloadable PDFs only; teacher accounts later |
| Annual campaign | ساعة تَسَاوِي | After launch |
| Characters | سَاوِي (robot mascot), سَلْمَى, آدَم, الجدة نُور | See Character Bible |

**Team:** the founder plus Claude Code. There are no other developers. Specialists (security reviewer, lawyer, pedagogy reviewer) are brought in for specific checks. **The founder designs the character art.**

Old names `ورشة روبي` / `روبي` are retired. Never use them in code or copy.

---

## 2. Sources of truth (content lives in docs, not in your head)

All kid-facing text, questions and parent copy come from these documents. **Never invent kid-facing Arabic text.** If text is missing, leave a clear `TODO(content)` and tell the founder.

| Document | Use it for |
|---|---|
| الوثيقة الشاملة لمشروع تساوي | Vision, decisions (sections 17–23) |
| منهج عالم تساوي | Curriculum map: 3 levels, 14 units, 68 lessons |
| نصوص دروس عالم تساوي: المستوى الأول / الثاني / الثالث | Slide-by-slide scripts → lesson JSON |
| بنك أسئلة عالم تساوي: المستوى الأول / الثاني / الثالث | Extra questions, pre/post tests, project rubric |
| بطاقات تساوي للأسرة: المستوى الأول / الثاني / الثالث + دليل الأهل | Parent area content |
| دليل المعلم من أكاديمية تساوي: المستوى الأول | Teacher PDFs |
| دليل شخصيات عالم تساوي | Character rules, voices, visual rules |
| مستند المنصة والتصميم | Design system, UX, activity types |
| المواصفات الفنية لبناء منصة عالم تساوي | Earlier tech spec (this file supersedes its team and stack sections) |
| مسودة سياسة الخصوصية وشروط الاستخدام | Must match actual system behaviour |

The founder exports these into `/docs` (Markdown) when needed. Treat `/docs` as read-only reference.

**Design handoff (2 Dec 2026).** These came with the handoff package and live in the repo as read-only references:

| Path | What |
|---|---|
| `/docs/handoff/README.md` | Read-me for the package and the order to read it in |
| `/docs/handoff/screens.md` | Every design board, its status (approved, reference or rejected) and the founder's notes |
| `/docs/handoff/activities.md` | Behaviour of every slide template and Level 1 activity, the certificate, accounts and parents' area |
| `/docs/handoff/decisions-log.md` | Founder decisions and their reasons |
| `/docs/handoff/build-plan.md` | Level 1 build steps and open items |
| `/docs/handoff/lesson-scripts-L1.md` | Export of «نصوص دروس عالم تساوي: المستوى الأول», the source of truth for Level 1 text |
| `/design/screens/<page>/<id>.webp` | Rendered design boards (final state) |
| `/design/source/<id>.dc.html` | Design source per board: exact sizes, colours and copy. A reference, not code to ship |

Board names quoted elsewhere in this file (e.g. «تجربة: الحركة الخفيفة والكلمة المنوّرة», artboard «د», «تسلسل الظهور») map to board ids in `screens.md`: `L11-Motion`, `MainD`, `Seq-Quiz`.

---

## 3. Non-negotiable rules (child safety and privacy)

These override any feature request. If a request would break one, stop and explain.

1. **No ads, no marketing trackers, no third-party analytics, no third-party cookies.** Only strictly necessary storage.
2. **No external links inside kids' pages.** Parent pages may link to official sources (e.g. WHO), opening in a new tab with a clear label.
3. **No camera, no microphone, ever.** Do not request these permissions.
4. **No calls to real AI services from kids' flows.** The "AI assistant" is a scripted simulator; the model trainer runs locally in the browser.
5. **Minimal data.** Collect only these fields:
   - **Parent account:** full name, email (login and main contact), country (required); city or governorate (optional); WhatsApp number (optional, only with its own separate opt-in, recorded in the consent log).
   - **Child profile:** display name and avatar id (chosen by the parent; the display name may be the child's real name or a nickname, and is the only name shown inside the platform), age in years (required; never a birth date; sets the age band), school grade (required; used for content improvement and aggregated statistics), hashed PIN, PIN type (pictures or digits), progress, badges, saved creations.
   - **Child profile, optional:**
     - **Certificate name.** A separate field, used only if the parent ticks "I want a different name on the certificate"; otherwise the display name is printed. May be a full name. Encrypted at rest, shown in the parents' area and on certificates and their verification page only; never in kids' screens, messages, analytics, exports to institutions or logs. Editable by the parent at any time.
     - **School.** Typeahead field: as the parent types, a dropdown lists approved schools (name · city) matching the text, filtered by the parent's country; the last row is always «أضف «…» كمدرسة جديدة». The dropdown overlays the fields below it and closes on selection (the static Signup-3-Child mockup shows it closed). Picked from a list grown by parents: a new name goes to an admin review queue for approval or merging. Used only in aggregated counts; never shown or exported next to a child's name or pseudonym. Schools with fewer than 10 children are reported as "fewer than 10".
   - **Never collect:** a child's identity documents or ID numbers, photo, voice, precise location, phone or email.
   - **WhatsApp messages never contain child data** (no names, no progress). They only point the parent to the parents' area.
   - **Certificates.** The printed name is the certificate name (or the display name if none was given). At sign-up the parent explicitly agrees, in its own consent line, that this name is printed on certificates and shown to anyone who verifies them; the consent is recorded with the privacy-policy version. Each certificate gets a unique random ID and a QR code that opens the platform's verification page. The server keeps: certificate ID, child profile id, level, completion date and the name as printed, and signs the record server-side so a copied or AI-generated image cannot pass verification. The verification page shows only valid/invalid, the name, level and date (never school, age, grade or avatar). The parent can turn off "name on verification" in the child's settings; the page then shows the certificate as valid without a name. Kids never get a share button: sharing goes through the parents' area.
   - Data protection law of each launch country applies. In Egypt, children's data is sensitive data under Law 151/2020, which requires explicit written guardian consent. Get legal review per country before launch.
6. **Nothing a child types in reflection, typing or assistant activities is stored or sent**, except creations the child explicitly saves (cards, drawings, projects, pages).
7. **Family accounts only:** an adult (18+) creates the account and gives explicit consent (record consent type, version, timestamp). Children never self-register.
8. **Child login only on a trusted device** where the parent is signed in (avatar + simple PIN). Rate-limit PIN attempts with backoff.
9. **Guest mode** works without an account and stores progress only on the device.
10. **No real child data in development, tests, seeds or logs.** Use obviously fake data.
11. **A professional security review must happen before any real child signs up.** Until then the deployed app runs in guest mode or closed pilot only.
12. **No engagement dark patterns:** no leaderboards, no streaks, no time-based rewards, no autoplay of the next lesson. End every lesson with an off-screen activity prompt.
13. Kids' creations are never published outside the family account.
14. Do not add any dependency that phones home. Ask before adding any new dependency.

---

## 4. Product scope

### v1 (build this)
- Lesson engine and all activity types, Level 1 first, then Levels 2 and 3.
- Level map: one illustrated **path per level** with stations (completed / current / locked). No free-roam world.
- Progress, stars, unit badges, printable level certificates.
- Voice: **pre-generated professional AI TTS audio files** per dialogue line, with on-screen text always shown. Never autoplay audio; a play button on every slide. If audio is missing, show text only.
- Family accounts, child profiles, progress sync across devices, guest mode.
- **Parent area (تساوي للأسرة):** parent guide, unit cards, family plan form (printable), child progress, account deletion and data export.
- PWA: installable; lessons and audio cached for offline use after download.
- Downloadable teacher PDFs for Level 1.
- Report-a-problem button.

### Later (do not build unless asked)
Teacher accounts and classes · app-store apps · free-roam world map · براعم تساوي (4–5) · تساوي للشباب (13–16) · English UI · campaign site for ساعة تساوي.

---

## 5. Recommended stack (confirm with the founder before scaffolding)

Simple, well-known, low-cost tools a solo founder can maintain.

| Layer | Recommendation | Why |
|---|---|---|
| App | Next.js (App Router) + TypeScript, static generation for lessons | Fast, content-driven |
| Styling | CSS with design tokens and **logical properties** (`margin-inline-start`, etc.); `dir="rtl"`, `lang="ar"` | Native RTL |
| Fonts | **Self-hosted** Alexandria (Arabic), Baloo Bhaijaan 2 (kids headings), Montserrat (Latin), all SIL OFL | No third-party font requests |
| Data/Auth | Managed Postgres + auth (e.g. Supabase) with **Row Level Security** on every table | Smaller security surface for a solo team |
| Offline | Service worker (e.g. Workbox) | PWA, weak networks |
| Blocks editor (L2) | Google **Blockly** with Arabic labels and RTL | Mature, Apache-2.0 |
| Code editor (L2) | CodeMirror 6 + sandboxed `iframe` (`sandbox` attribute, no network) for previews | Safe HTML/CSS preview |
| Model trainer (L3) | TensorFlow.js, small pretrained image model + transfer learning, **in-browser only** | No data leaves the device |
| Charts (L2) | Lightweight SVG bar chart component (own code) | No heavy dependencies |
| Testing | Vitest (unit), Playwright (e2e incl. RTL and offline), axe-core (a11y) | |
| Hosting | Static hosting + CDN for app and audio; database region chosen after legal advice | |

Pin dependency versions. Keep the bundle small.

---

## 6. Repository layout

```
/app                Next.js routes (kids, parents, about, legal)
/components         UI components (design system)
/activities         One folder per activity type (info, quiz, sort, ...)
/engine             Lesson runner, progress, scoring, audio manager
/content
  /lessons/L1/U1/1.1.json   One file per lesson (see §7)
  /units/*.json             Unit metadata (title, place, badge, project)
  /levels/*.json            Level metadata (path map, certificate)
  /questions/*.json         Question banks and pre/post tests
  /parents/*.md             Parent guide and unit cards
/public/audio/L1/U1/1.1/    Audio files (see §9)
/public/art                 Character and background art (from the founder)
/lib                Auth, data access, storage helpers
/supabase           SQL migrations and RLS policies
/scripts            Content import, validation, audio manifest
/docs               Read-only exports of the source documents
/tests              Unit, e2e, a11y
```

---

## 7. Content model

Lessons are data. The engine renders them. Never hard-code lesson text in components.

```jsonc
// content/lessons/L1/U1/1.1.json
{
  "id": "L1-U1-1.1",
  "version": 1,
  "level": 1,
  "unit": 1,
  "title": "ما هو الكمبيوتر؟",
  "goal": "...",
  "slides": [
    {
      "id": "s1",
      "type": "info",
      "screen": { "title": "ما هو الكمبيوتر؟" },
      "image": { "src": "/art/l1/u1/street.svg", "alt": "شارع ملوّن في حي المستكشفين..." },
      "lines": [
        { "speaker": "sawi", "text": "مرحباً! أنا ساوي...", "audio": "L1-U1-1.1-s1-01-sawi.mp3" },
        { "speaker": "salma", "text": "أهلاً يا ساوي! هل أنت كمبيوتر؟", "audio": "L1-U1-1.1-s1-02-salma.mp3" }
      ]
    },
    {
      "id": "s6",
      "type": "quiz",
      "prompt": "أي جملة تصف الكمبيوتر؟",
      "options": [
        { "id": "a", "text": "آلة تستقبل معلومات، وتعالجها، وتعطي نتيجة.", "correct": true, "feedback": "إجابة صحيحة! ..." },
        { "id": "b", "text": "آلة تفكر وتشعر مثل الإنسان تماماً.", "feedback": "ليس تماماً. ..." }
      ]
    }
  ],
  "offScreen": { "text": "صياد الكمبيوتر: ...", "parentNote": "..." }
}
```

Rules:
- Every slide has `id` and `type`. Every image has Arabic `alt`. Every voiced line has `speaker`, `text` and `audio`.
- Every quiz option has its own feedback. No shaming language.
- Speakers: `sawi`, `salma`, `adam`, `noor`, `narrator`, plus named extras (e.g. `shopkeeper`) declared in unit metadata.
- Lessons are versioned; saved progress must survive content edits (store slide ids, not indexes).
- `/scripts/validate-content` checks schema, missing audio, missing alt text and duplicate ids. Run it in CI.

### Activity types (by first use)

| Type | Level | Summary |
|---|---|---|
| `info` | 1 | Explanation with image, dialogue lines, optional note |
| `quiz` | 1 | Multiple choice with per-option feedback; `explore: true` = no wrong answer |
| `sort` | 1 | Drag cards into 2+ buckets (tap-tap on touch) |
| `order` | 1 | Arrange cards; optional Sawi animation that executes the order |
| `bits` | 1 | 5×5 grid of 0/1 drawing |
| `click` | 1 | Bubble clicking game, no timer |
| `typing` | 1 | On-screen keyboard highlighting the next key |
| `files` | 1 | Mini desktop: folders, drag, rename, recycle bin |
| `canvas` | 1 | Drawing tools + undo + save; also used for templates (cards, charter, plan) |
| `grid` | 1 | Arrow program on a 5×5 grid with obstacles, keys, doors |
| `debug` | 1–2 | Step-by-step execution; find and fix the wrong step or block |
| `routine` | 1 | Routine from step/condition/repeat cards; weather toggle |
| `blocks` | 2 | Blockly editor with stage, green flag, stop, step mode, progressive toolbox |
| `code` | 2 | HTML/CSS editor + sandboxed live preview, contrast checker, device preview, no external links |
| `table` | 2 | Simple data table: read and add rows |
| `survey` | 2 | Options-only survey; counts only, no names; stored for the child only |
| `chart` | 2 | Bar chart builder; axis starts at zero |
| `trainer` | 3 | In-browser image classifier: classes, train, test, confidence, accuracy table |
| `assistant` | 3 | Scripted safe assistant: request-building cards, short free text matched to a pre-written reply library, nothing stored |
| `scenario` | 3 | Branching decisions with consequences; may accept several answers |
| `spot` | 3 | Tap hotspots on an image |
| `poll` | 3 | Opinion question; shows characters' views; children's answers not collected |

Each activity component receives `{ slide, locale, a11y }` and emits `complete({ score, attempts })` and `hint()`. Every activity must be fully keyboard-operable, screen-reader friendly, touch-friendly, and respect `prefers-reduced-motion`.

---

## 8. Design system

Source of truth: the founder's brand kit (TASAWI Color System V2 + Typography Kit). Do not invent new brand colors.

```css
:root {
  /* brand */
  --tasawi-deep: #240F60;        /* headings, dark surfaces, primary button (institution/parents) */
  --tasawi-purple: #6D2EC1;      /* primary button in kids area, accents (white text OK: 7.5:1) */
  --tasawi-orange: #FE7101;      /* decoration + secondary buttons with DEEP text (5.8:1). Never text on white (2.8:1), never white text on it */
  --tasawi-gold: #FFBE21;        /* rewards, stars, highlights (deep text on gold 9.6:1) */
  --tasawi-cream: #F8F6FC;       /* page background */
  --tasawi-lilac: #EDE6F9;       /* supporting surfaces, secondary buttons */
  --tasawi-ink: #262039;         /* body text */
  --tasawi-white: #FFFFFF;
  --tasawi-border: #DCD1EE;
  --tasawi-muted: #706781;       /* secondary text (4.96:1 on cream; do not go lighter) */
  --tasawi-soft-orange: #FFF0E3;
  /* feedback — founder approved option B */
  --feedback-correct: #16A36F;      /* border, icon circle */
  --feedback-correct-bg: #E6F7EF;
  --feedback-correct-text: #0E7A55; /* 4.8:1 on its bg */
  --feedback-retry: #E5534B;        /* soft red: border, icon circle */
  --feedback-retry-bg: #FDECEC;
  --feedback-retry-text: #B3261E;   /* 5.7:1 on its bg */
  /* always pair color with an icon (check / retry arrow) and Sawi's face (happy / thinking) */
}
```

- Section themes (from the kit): `.tasawi-kids` (purple primary, orange secondary, gold reward), `.tasawi-parents` and `.tasawi-institution` (deep primary, calmer), `.tasawi-partners`.
- **Fonts (self-hosted, SIL OFL, no Google Fonts requests):** Alexandria (Arabic UI and body), Baloo Bhaijaan 2 (kids headings only), Montserrat (Latin). The kit's `@import` from Google Fonts must NOT be used in production; ship woff2 files from `/public/fonts`.
- Lesson body text ≥ 24px for Level 1, ≥ 20px for Levels 2–3; line-height ≥ 1.8 for Arabic; touch targets ≥ 44px (kids buttons ≥ 56px); WCAG 2.2 AA contrast.
- Visual style: soft rounded UI (big radii, soft drop shadows, solid "pressable" bottom shadow on buttons) around the founder's 3D-rendered characters.
- **Backgrounds (founder decision):** 3D-rendered scene images made by the founder with the same tool as the characters, delivered as 16:9 images (≥1672×941), converted to WebP. No text inside images; place names are overlaid in code (with tashkeel) on the blank signpost. Apply `filter: blur(0.8px)` to the background so characters and text stay in focus.
- **World palettes:** purple/lilac/orange belong to characters and UI only. Each place has its own dominant colors so characters stand out: حي المستكشفين = light-blue sky #BFE3F7, cream #FFF4E2 / peach #FFD8B8 / mint #CDEFD9 houses, teal #5FBFB6 and terracotta roofs, sidewalk #ECE6DA. Proposed for the rest: مدينة البلوكات = blues/teals; برج الأفكار = navy night with gold; بيت الجدة نور = warm beige and plant green.
- **Scene layout (16:9 stage, 1280×720 design size):** top bar zone y 0–90 (exit, lesson title, progress). Speaker's bubble sits in the sky above the speaking character, tail pointing at them, never overlapping another character's head. Characters stand on the sidewalk (feet ~y 660), each with a soft contact shadow. Bottom corners: "Next" button only. Fixed zones: top bar y 22–78; content y 110–590; footer y 628–690. Content panels never extend below y 590 (≥ 38px clear of the Next button). Activity slides: panel x 40–876, character column x 900–1256. Alignment lines: panel top = bubble top = y 110; character feet = Next-button bottom = y 690; character centred in its column. Fixed character heights so scale never changes: Sawi 320px, Salma/Adam 350px (about half the stage height), Grandma Noor 380px, in every scene and template, never touching the speech bubble (≥ 30px gap between the bubble body and the top of any character under it; the hanging «اسمع مرة أخرى» button may sit in that gap but must stay ≥ 8px clear of every character). Long lines in the character column: when Sawi's line does not fit above his full-body pose, he switches to his round 260px plate portrait while that line plays; for the other characters, lines are kept short enough in the scripts doc. Off-screen slides: the spoken steps are read along in the panel (the highlight runs on the step text); the bubble shows only the character's short reaction line. Thinking/feeling moments may use an expression portrait inside a round 260px plate that sits on the feet line instead of a full-body pose; never a cut-off floating bust. A character that points should point toward the content.
- **Expression per moment (not fixed per slide type):** each slide in the lesson JSON names the character state it needs; pick the asset that matches the moment. Default map: greeting → wave; exploring / "no wrong answer" question → curious; explaining → point; correct answer → celebrate or proud (full body: `sawi_celebrate`); try again → encouraging (`sawi_encourage`: smile + thumbs up, a head-and-hand portrait, so it sits in the round plate as on `Seq-Quiz`); the round plate is for head-only portraits (`sawi_happy`, `sawi_curious`, `sawi_thinking`, `sawi_encourage`), e.g. while a question is asked; surprise/discovery → surprised; safety warning → concerned (Salma) / thinking (Sawi), never scared; closing → celebrate or balloons. If a moment needs an expression or pose we don't have, add it to the art request list instead of reusing a wrong one.
- **Slide templates (v1):** every slide is one of these templates, filled from the lesson JSON: `scene` (background + characters + bubble), `question` (panel with options + character column), `explain` (panel with diagram + character column), `sort` (drop zones + card tray), `feedback` states (correct / try again, shown in the character column), `reflection`, `offscreen`, `closing`. Templates fix layout, spacing and scale; content, poses and backgrounds vary per slide. A slide may override a template only with an approved one-off layout.
- **Motion (v1):** CSS only. Bubble pops in (0.45s); the speaking character gently bounces while its line plays; other characters idle (3px breathing, 3s loop); answer cards press down on tap. All motion off under `prefers-reduced-motion`. No autoplay to the next slide.
- **Reveal sequence (v1, founder approved).** A slide never shows everything at once; it builds in this order. Reference: canvas board «تسلسل الظهور (تفاعلي): سؤال الغسّالة» (samples page).
  1. Background and top bar visible at 0 ms.
  2. Speaking character enters at 300 ms (fade + rise 60px, 0.45s; a plate portrait scales from 0.9).
  3. Speech bubble pops at 900 ms; its line plays with the read-along highlight; the character "talks" (bounce) only while audio plays.
  4. 300 ms after the line ends, the content panel slides in (0.4s); its items (options, cards, steps) then appear one by one, 160 ms apart, each fading up 14px.
  5. Input is accepted only after the last item has appeared. The Next button stays disabled (grey #D9D3E4, not-allowed cursor, `aria-disabled="true"`) until the slide's completion rule is met: a correct answer for `question`, all cards placed for `sort`, the line finished for `scene` / `explain` / `reflection`.
  6. Wrong answer: the option turns retry-red with a short shake (0.45s), Sawi switches to `sawi_encourage`, the feedback card replaces the bubble in the character column and its explanation is read with highlight. The explanation is specific to the wrong option chosen (lesson JSON: `options[i].feedback`). The child may try again; earlier wrong options fade to 50% once the correct one is chosen.
  7. Correct answer: the option turns green with a small pop and a 14-dot confetti burst (0.9s, brand colours), Sawi switches to `sawi_happy` (or `celebrate`), the "إجابة صحيحة!" card is read, then Next enables and pulses gently (scale 1→1.06, 1.4s loop) until tapped.
  - `explain` slides: bullet points or diagram parts appear one per narrated sentence, in sync with the audio. `closing` / certificate: the certificate drops in after Noor's line, then the celebration sound and confetti.
  - A "اسمع مرة أخرى" replay re-reads the line with highlight but never re-hides content already shown. Returning to a slide already completed shows its final state immediately.
  - Timings live in one constants file (`/src/lesson/timing.ts`) so they can be tuned in one place. Under `prefers-reduced-motion` every step appears instantly in the same order, without movement.
- **Read-along highlight (v1):** each spoken line is split into words; the current word gets a gold highlight (#FFBE21) driven by word timestamps from the TTS provider (choose a provider that returns word-level timings for Arabic; otherwise generate timings with forced alignment at build time and store them next to the audio). Already-read words return to ink; upcoming words are muted. Reference: canvas board «تجربة: الحركة الخفيفة والكلمة المنوّرة». Minimum 24px between any two UI blocks. Nothing (counters, labels, buttons) may overlap a character's body; the sentence counter lives inside the bubble header. Reference scene: canvas «عينة مشهد» artboard «د».
- **Characters** (founder's files, use as-is, never redraw or recolor): Sawi (robot, "=" on chest, screen-face emotions), Salma, Adam, Grandma Noor. Each has turnaround views, 6 poses and 8–9 expressions as transparent PNG/WebP + sprite atlases + `asset_manifest.json`. Pick the asset by `{character}_{expression|pose}`; map lesson-script emotions to available files in `/content/characters/map.json`.
- Logo: use the kit's horizontal/vertical/logomark files unchanged; the kit's Lottie JSON can animate the logo on the splash screen only.
- Arabic typography (founder decision, revised): **light tashkeel only** — add a diacritic only where a word could be misread or confused with another word (e.g. shadda in حيّ، الغسّالة، كلّ؛ تنوين الفتح in مرحبًا، أولًا؛ new vocabulary such as مُدخَلات / مُعالَجة / مُخرَجات). No full vowelling of sentences. UI labels without tashkeel. Proofread by an Arabic specialist.

---

## 9. Audio pipeline

1. Export all dialogue lines from lesson JSON into a manifest (`/scripts/audio-manifest`).
2. Generate audio with the chosen professional TTS service, one fixed voice per speaker. Confirm the service's terms allow use in a public platform.
3. The founder reviews pronunciation; regenerate fixes.
4. File naming: `{lessonId}-{slideId}-{lineIndex}-{speaker}.mp3` under `/public/audio/L{n}/U{n}/{lesson}/`.
5. Compressed mono, consistent loudness, cached per lesson by the service worker.

---

## 10. Data model (Postgres, RLS on every table)

| Table | Key fields | Notes |
|---|---|---|
| `families` | id, created_at, consent_version, consent_at | Root of all family data |
| `parents` | id (auth user), family_id | Credentials managed only by the auth provider |
| `child_profiles` | id, family_id, display_name, cert_name_enc, cert_name_on_verify, avatar_id, age_years, grade, age_band, pin_hash | cert_name encrypted; no birth date |
| `progress` | profile_id, lesson_id, lesson_version, last_slide_id, status, stars, attempts, updated_at | |
| `badges` | profile_id, badge_id, earned_at | |
| `creations` | id, profile_id, kind, data (json), created_at | Saved cards, drawings, games, pages, models |
| `consents` | family_id, type, version, at | Legal record |
| `certificates` | id (random, e.g. TSW-L1-7F3K-92QD), profile_id, level, issued_at, printed_name_enc, signature | Server-signed; verification page reads by id only; `printed_name` hidden when `child_profiles.cert_name_on_verify` is false |
| `aggregate_stats` | lesson_id, date, completions, pre_avg, post_avg | No identifiers |

- Cascade delete from `families`; per-family data export; inactive-account deletion job per the privacy policy.
- A family reads and writes only its own rows; admins see aggregates only.

---

## 11. Accessibility and performance

- WCAG 2.2 AA target. Test keyboard, screen reader, 200% zoom, reduced motion.
- First lesson page < 300 KB before audio; good first paint on slow 3G.
- Test on low-end Android phones and old school PCs, latest two versions of major browsers.

---

## 12. Build order

Work in small, reviewable steps. After each step: run tests, run content validation, and tell the founder how to try it.

1. **Foundation:** repo, CI, design tokens, RTL layout, self-hosted fonts, home page, static level path map.
2. **Lesson engine (guest mode):** runner, audio manager, local progress, `info`, `quiz`, `sort`, `order`, `bits`. Import Units 1 and 3.
3. **Rest of Level 1:** `click`, `typing`, `files`, `canvas`, `grid`, `debug`, `routine`; Units 2 and 4; badges; Level 1 certificate.
4. **PWA/offline and accessibility pass.** → A closed pilot with the founder's relatives can start here, in guest mode.
5. **Accounts:** parent sign-up with consent, child profiles, trusted-device PIN login, sync, export/delete. Parent area: guide, unit cards, family plan, progress.
6. **Security review by a specialist (blocking)** + legal review of the privacy policy against actual behaviour.
7. **Level 2:** `blocks`, `code`, `table`, `survey`, `chart`; Units 5–8.
8. **Level 3:** `trainer`, `assistant`, `scenario`, `spot`, `poll`; Units 9–14; project workspace.
9. Teacher PDFs, report-a-problem, aggregate impact stats, launch checklist.

---

## 13. Working agreements for Claude Code

- Ask before: adding dependencies, changing the data model, touching auth or privacy, deleting content.
- Never add analytics, trackers, external scripts or remote fonts.
- Kid-facing Arabic copy comes only from the source documents; if missing, add `TODO(content)` and report it.
- Keep components small, typed and tested. Prefer clarity over cleverness.
- Commit messages in English; UI copy in Arabic.
- When unsure about pedagogy, safety or legal questions, stop and ask the founder.

**Working mode (founder decision, 6 Dec 2026)**
- Do exactly the task asked. Don't change, refactor or "improve" anything outside it.
- The founder tests on the preview himself. Don't build comparison pages, reports or extra review tools unless asked.
- Tests:
  - While working, run only the tests related to what you changed.
  - Run the full e2e suite once, before saying the work is ready to merge. If anything unrelated fails, report it; don't fix it unasked.
  - Don't write new tests unless the founder asks, or you're fixing a bug he reported (one test for that bug).
- Report briefly: what changed, what to try on the preview, and anything you couldn't do.

## 14. Definition of done

A feature is done when it works in RTL on mobile and desktop, passes unit/e2e/a11y tests and content validation, respects every rule in §3, works offline where expected, and the founder has tried it.
