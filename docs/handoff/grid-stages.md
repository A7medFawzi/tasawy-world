# Grid layouts for lessons 4.2 and 4.3 (founder approved, 4 Dec 2026)

The scripts give the stage list and the kid-facing lines: lesson 4.2 slide 4 «خريطة ساوي» and lesson 4.3 slide 4 «أصلح خطة ساوي». This file adds only the exact layouts. Every line the kid sees or hears comes from the scripts.

**Coordinates.** `(column, row)` on the 5×5 grid. Column 1 is the **left** column and row 1 is the **top** row; the grid is drawn LTR (as in board `L42-04`). Arrows: ↑ up, ↓ down, ← left, → right, one cell per arrow.

**Tiles:**
- **Tree.** An obstacle; the drawing is the tree SVG from `L42-04`.
- **Key.** `prop_key`, picked up when Sawi steps on it.
- **Door.** Drawn in code: a wooden door tile in the brand's warm brown. Shown locked until Sawi holds the key, then shown open.
- **Star.** The goal.

**Run rules:**
- Sawi stops on the first cell that is a tree, a locked door or off the grid. That cell is marked, and the scripted line «عند الخطأ» plays.
- Sawi carries out **every** arrow, in order (founder, 21 Dec). Walking over the star does not stop him. The stage is solved only when he **finishes on the star** after the last arrow, then «عند نجاح كل مرحلة» plays and the next stage unlocks. Extra arrows after the star take him away from it: the run fails (the same «عند الخطأ» line).
- A mistake sends Sawi back to his start cell after a pause; the arrows stay, so the child can change them.

**Stage progress.** Show 6 small dots above the grid: done = gold, current = purple, next = grey. This is a progress indicator only: no stars and no timer.

## Lesson 4.2, slide 4: «خريطة ساوي», 6 stages

| # | Script stage | Sawi | Star | Other tiles | One shortest answer |
|---|---|---|---|---|---|
| 1 | خطوتان | (1,3) | (3,3) | none | → → |
| 2 | أربع خطوات | (1,3) | (5,3) | none | → → → → |
| 3 | منعطف | (2,5) | (4,3) | none | ↑ ↑ → → |
| 4 | عقبة | (1,3) | (5,3) | tree (3,3) | ↑ → → → → ↓ |
| 5 | مفتاح وباب | (1,4) | (5,2) | key (1,2); door (4,2); trees (4,1) (4,3) (4,4) (4,5) | ↑ ↑ → → → → |
| 6 | مرحلة حرة | (1,5) | (5,1) | trees (2,2) (3,3) | any path that reaches the star |

- **Any path counts.** Every path that reaches the star is accepted, not only the shortest one.
- **Hint after 2 tries.** The scripts say the first correct arrow appears faded. Use the first arrow of the shortest answer above.
- **Stage 5.**
  - **Without the key:** if Sawi reaches the door without the key, he stops at the door and the error line plays.
  - **With the key:** once he steps on the key, it moves into a small «معي المفتاح» slot under the grid (a picture of the key, no text needed), and the door opens when he arrives.

## Lesson 4.3, slide 4: «أصلح خطة ساوي», 3 plans

Each plan is shown already filled in, with exactly **one** wrong arrow. The kid runs it, taps the wrong arrow and changes only that arrow.

The scripted second hint says «الخطأ في النصف الثاني من الخطة», so every wrong arrow sits in the second half.

| # | Sawi | Star | Other tiles | Plan as given | Wrong arrow → fix |
|---|---|---|---|---|---|
| 1 | (1,3) | (4,3) | none | → → ↑ | 3rd: ↑ → → |
| 2 | (1,5) | (3,3) | none | ↑ ↑ → ↓ | 4th: ↓ → → |
| 3 | (1,3) | (5,3) | tree (3,3) | ↑ → → → → ↑ | 6th: ↑ → ↓ |

**Only one change allowed.** Changing any other arrow is refused gently: Sawi gives the first hint and the arrow returns to what it was. The lesson is «غيّر خطوة واحدة فقط».

**Hints in order** (from the scripts), one per failed attempt:
1. «راقبني جيداً، أين انحرفت؟»
2. «الخطأ في النصف الثاني من الخطة.»
3. The wrong arrow is coloured.
