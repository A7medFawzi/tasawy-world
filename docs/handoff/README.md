# Tasawy World — design handoff for Level 1

> **ملخص بالعربي:** هذه حزمة التسليم من مرحلة التصميم إلى مرحلة البناء. فيها:
> - ملف القواعد (CLAUDE.md).
> - كل شاشات المستوى الأول كصور، ومعها ملفات التصميم الأصلية.
> - نصوص الدروس.
> - سلوك كل نشاط.
> - سجل قرارات المؤسس.
> - خطة البناء خطوة بخطوة.
> - كل الصور والشخصيات جاهزة.
>
> ابدأ بقراءة CLAUDE.md ثم هذا الملف.

Snapshot date: **2 December 2026**. The package is laid out as the starting tree of the repository: unzip it at the repo root.

## What is inside

```
CLAUDE.md                         Project briefing and non-negotiable rules (read first, every session)
HANDOFF.md                        Copy of this file
docs/handoff/
  README.md                       This file
  screens.md                      Every design board: id, title, status, founder notes (with corrections)
  activities.md                   Behaviour spec for every template and Level 1 activity, certificate, accounts, parents' area
  decisions-log.md                Founder decisions and their reasons
  build-plan.md                   Level 1 build steps, checks, and open items for the founder
  lesson-scripts-L1.md            SOURCE OF TRUTH for all Level 1 kid-facing text (export of the scripts doc)
  later-institutions-portal.md    Deferred concept; read only to avoid blocking it
design/
  screens/<page>/<id>.webp        196 rendered boards (lesson slides 1280×720; certificate 1280×905; verification 390×844)
  sheets/<page>.webp              Contact sheet per page, for a quick overview
  source/<id>.dc.html             Design source per board (open in a browser; images resolve to public/art)
  source/canvas.json              Canvas layout: pages, board titles, founder notes
public/art/
  characters/ backgrounds/ props/ avatars/ brand/   Final WebP art
  brand-kit/                      Founder's original brand identity kit (logos, colours, type)
  manifest.json                   Design key → file → boards that use it; plus art not used yet
```

## Reading order for Claude Code
1. `CLAUDE.md`, in full.
2. `docs/handoff/decisions-log.md`.
3. `docs/handoff/build-plan.md`. Do the steps in order.
4. Per task:
   - `docs/handoff/activities.md` for behaviour;
   - `docs/handoff/screens.md` plus `design/screens/...` for the look;
   - `docs/handoff/lesson-scripts-L1.md` for text.

## How to use the design files
- **The PNG/WebP boards** show the final state of each slide. The motion and order in which things appear are specified in CLAUDE.md §8 «Reveal sequence».
- **The `.dc.html` sources** give exact positions, sizes, colours, radii, shadows and copy. They are hand-built mockups for a design tool:
  - absolute positioning;
  - inline styles;
  - a few `{{ }}` template bindings in the three interactive references.
  - **Do not ship them.** Rebuild with real, data-driven components, CSS tokens and logical properties.
- **Interactive references:**
  - `Seq-Quiz`: the reveal sequence;
  - `L11-Motion`: read-along highlight;
  - `L11-Celebrate`: sounds and celebration.
  - Their logic is in a `<script type="text/x-dc">` block at the bottom of each file. Read it to see the intended timings and states.
- **Rejected boards** stay for history only: `Cert-A`, `Main`, `Main3D`, `MainC`. `MainC` references an image that is not in the package.
- **Board ids.** Lesson boards are named `L<unit><lesson>-<slide>`; for example, `L45-09` = lesson 4.5, slide 9.

## Ground rules that are easy to miss
- **Kid-facing text.** It comes only from `lesson-scripts-L1.md`. If a design shows different text, ask the founder.
- **Lesson numbers.** In Arabic UI, wrap them in LTR isolates (`⁦٤-٥⁩`).
- **Wrong answers.** There is never an error sound. Sawi encourages, and colour is always paired with an icon.
- **No share button for kids.** Sharing a certificate happens only in the parents' area.
- **Spacing.** Nothing may touch or overlap anything else: ≥ 24px between blocks, ≥ 30px between a bubble and a head. This is the founder's top quality bar, so check every screen against its board.
- **Open items.** If something here conflicts with CLAUDE.md, or an item is listed as open in `build-plan.md`, stop and ask the founder.
