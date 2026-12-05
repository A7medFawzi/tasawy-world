# Bubble fit: voiced lines that still do not fit their bubble

Regenerated on 5 Dec 2026 on branch `claude/tender-knuth-0zkpo2` (rebased on main after PR #9), from the
overlap test (`tests/e2e/layout.spec.ts`) and a measurement of each failing bubble in the built app
(desktop, 1280×720 stage). Doc: scripts export rev 96, with long lines split at «‖».

**The rule** (CLAUDE.md §8, updated 5 Dec): the bubble **body** ends at least 30 px above the top of any
character under it. The hanging «اسمع مرة أخرى» button may sit in that gap but stays at least 8 px clear of
every character's box. (Every button problem the test finds is on a line listed here; none is a problem on its own.)

**Already applied:** off-screen instructions are read along in the panel (no bubble); Sawi talks from his
260 px plate portrait when his line does not fit above his full-body pose; every part of a line split at «‖»
is its own bubble with its own audio; scene bubbles have 2 px less bottom padding (28 instead of 30), so two
lines now fit over الجدة نور. The parts below still overflow on their own.

## Measured capacity

Bubble chrome (speaker name, padding, tail space) is 84 px in the column and 2 px less in scenes. Text never goes below the boards' sizes.

**Column bubble** (explain, question, activity, offscreen, closing slides): fixed at x 900–1256, width 356, top y 110,
text 22 px, line height 40.7 px. About 3.3 words per line on average in the lines below.

| Character in the column | Picture top (y) | Lines that fit |
|---|---|---|
| ساوي, full body (320 px) | 370 | **3** |
| ساوي talking from his plate (260 px), used when his line is longer | 430 | **5** |
| سلمى / آدم (350 px) | 340 | **2** |
| الجدة نور (380 px) | 310 | **2** |

**Scene bubble** (scene and reflection slides): placed in the sky over the speaker, top y 96, text 24 px,
line height 44.4 px, width 360–620 px (the widest that clears the other heads is chosen).

| Speaker's picture top (y) | Typical character | Lines that fit |
|---|---|---|
| 330 | سلمى / آدم standing (350 px) | **2** |
| 296 | الجدة نور standing (380 px) | **2** (with the 2 px gained) |

So a Sawi line in the column may run to 5 lines; سلمى / آدم to 2; الجدة نور to 2.
A line must fit in that many lines **as rendered**; word counts are only a guide (long words wrap sooner).
When a line is split into consecutive lines of the same speaker, each part gets its own bubble and must fit on its own.

## Parts that overflow (2)

"Lines now" is the number of text lines the bubble has today; "fit" is the capacity for that character and template.
"Overflow" is how many px the bubble body passes the 30 px clearance line (0 would pass).

| # | Lesson | Slide | Template | Speaker | Words | Lines now / fit | Overflow (px) | Character it reaches | Full part (as split in the doc) |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 3.2 | s2 | column (explain) | الجدة نور | 8 | 3 / 2 | 36 | الجدة نور تشرح | أمّا لوننا المفضّل ولعبتنا المفضّلة، فلا بأس بمشاركتها. |
| 2 | 3.5 | s5 | column (explain) | الجدة نور | 12 | 3 / 2 | 36 | الجدة نور تشرح | الكبار والصغار معًا. ومن أهمها: نتّفق على وقت الشاشة قبل أن نبدأ، |

## Notes

- Both rows are one part of a line already split at «‖»: 3.2 s2 is part 5 of 5, 3.5 s5 is part 2 of 3. Each
  wraps to 3 lines in the 356 px column; الجدة نور has room for 2.
- The four scene bubbles over الجدة نور that missed by 2 px (3.1 s1, 3.2 s1, 3.3 s1, and آدم's line in 3.5 s1)
  now pass, with the 2 px taken from the scene bubble's bottom padding. Text size and line height are unchanged.
- Nothing was changed to make lines fit: no smaller text, no scrolling, no splitting or shortening of any line.
