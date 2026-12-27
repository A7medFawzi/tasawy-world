# Founder decisions log (design phase, up to 2 December 2026)

These are decisions the founder (Ahmed Fawzy) made while the Level 1 screens were designed with Claude. CLAUDE.md already carries the rules. This log adds the "why" and the details that are easy to lose.

If a later instruction from the founder contradicts an entry here, the founder wins: update this log.

## Brand and visual language
- **Brand assets.** Colours and type come from the founder's brand kit (`public/art/brand-kit/`). Use the logo files (horizontal, vertical, logomark) unchanged.
- **Feedback colours.** Option **B** was approved (board `samples/Feedback`):
  - green #16A36F for correct;
  - soft red #E5534B for try again;
  - always paired with an icon and Sawi's face.
- **Backgrounds.** Option **D** was approved (`samples/MainD`): 3D-rendered scene images made with the same tool as the characters, blurred 0.8px. Options A, B and C were rejected.
- **No text in images.** Place names and sign text are overlaid in code.
- **Professional finish.** The founder's quality bar:
  - consistent alignment lines;
  - nothing touching or overlapping anything else (≥ 24px between blocks, ≥ 30px between a bubble and any head);
  - proportional, fixed character sizes.
- **Light tashkeel only.** Diacritics only where a word could be misread, plus new vocabulary.
- **Lesson numbers.** Always wrapped in LTR isolates so «٢-١» never flips.

## Characters and voice
- **Expressions.** The founder supplies all character art. Pick the expression per moment (CLAUDE.md §8). If a pose is missing, add it to the art request list; never reuse a wrong one.
- **Sawi on a wrong answer.** He encourages (`sawi_encourage`, smile + thumbs up). There is never an error sound.
- **Noor's lines.** The approved wording:
  - 3.1: «لا تردّي الآن. أولًا نتعلّم: ما المعلومات الخاصة؟»
  - 4.3: «ومن لا يخطئ أبدًا، لا يتعلّم أبدًا.»
  - Level 1 closing: «مبروك يا بطل! أنت الآن مستكشف رقمي حقيقي!»
- **Lesson 4.5, condition vs repetition.** The two ideas are kept visually and verbally separate:
  - **Condition** asks «هل…؟» and is orange.
  - **Repetition** asks «كم مرة؟» and is mint.
  - Story line: «روتينك ينقصه سؤال صغير يا آدم: هل الجو بارد؟».
  - Sawi: «إذا كان الجواب «نعم» نفعلها، وإذا كان «لا» نتركها.»
  - Sawi: «الشرط يسأل: هل؟ والتكرار يسأل: كم مرة؟».
- **Lesson 4.1 slide 1.** The bread and cheese stay where the founder placed them.

## Lesson flow and motion
- **Reveal sequence.** Approved after the founder tried the interactive demo (`samples/Seq-Quiz`). The full spec is in CLAUDE.md §8.
- **Read-along highlight.** Each word gets a gold highlight as it is spoken (`lesson-1-1/L11-Motion`).
- **Correct-answer celebration.** A chime plus confetti, with Sawi jumping.
- **Lesson-end celebration.** It plays automatically on lesson completion. It is not a button the kid has to find.
- **Sound effects.** Made in code (WebAudio), with a global mute (`lesson-1-1/L11-Celebrate`).
- **No autoplay.** The next lesson never starts on its own. Every lesson ends with an off-screen activity.

## Level map
- **Layout.** There is one road with 18 stations.
- **Unit signs.** Unit 1's sign reads «بوّابة الحيّ»; it replaced «شارع الأجهزة» and was chosen over «شارع الأسرار».
- **Units.** بوّابة الحيّ (4) → بيت سلمى (4) → بيت الجدّة نور (5) → الحديقة (5).

## Accounts, data and privacy
The final rules are in CLAUDE.md §3.5. How we got there:
- **Parent account.** It holds full name, email, country and optional city.
- **WhatsApp.** The number is optional, with its own opt-in. Messages carry no child data.
- **Age and grade.** Both are **required**, for safety settings and for content improvement and statistics. The founder rejected making the grade optional. Age is stored in years and never as a birth date. Age sets the band (٦–٨ / ٩–١٢).
- **School.** It is optional. It is picked from a typeahead list that parents grow, and new names go through admin review ("option 1"). It is reported in aggregate only, with "fewer than 10" for small schools.
- **Child names.** These changed over the design phase:
  - At first: a nickname only, a first name kept for parents, and the full name typed at print time and never stored.
  - **Superseded.** The founder wants the real name stored so that the verification page shows the same name as the printed certificate.
  - **Final:**
    - The parent picks the **display name**, which may be the real name or a nickname.
    - The parent may set a separate **certificate name** under «أريد اسمًا مختلفًا على الشهادة».
    - The certificate name is encrypted and printed on certificates.
    - The certificate name is shown on verification unless the parent turns that off.
    - The parent gives explicit consent at sign-up for this name being printed and shown on verification.
- **Kids' PIN.** The parent picks a type per child: pictures (3 in order) or digits.
- **Failed PIN attempts.** Back-off after 5 wrong tries: 30 s, then 1 min, then 5 min. The parent can unlock the child.
- **Parent gate.** A grown-up check (arithmetic), with an optional 4-digit parent code.
- **Institutions portal.** Schools and NGOs get a separate concept, deferred until after launch. See `docs/handoff/later-institutions-portal.md`.

## Certificate
- **Design.** Design **B** (modern, purple brand band) was chosen over A (classic). The founder's requests, all applied:
  - the Tasawy logo on the certificate for identity;
  - a fixed, well-designed QR spot;
  - prouder, consistent wording;
  - the name spaced away from the intro line;
  - a visible frame on the tag line;
  - no stray decorative line crossing the logo;
  - «الشارات الأربع» raised and styled;
  - the intro moved up;
  - a reason sentence that states the learning value.
- **Anti-forgery.** A unique random ID plus a QR to a server-signed record. The verification page also shows the certificate as issued, so a viewer can compare.
- **Sharing.** It goes through parents only: print, PDF, image, the OS share sheet and the verification link. Kids see only «اعرضها على أسرتك وأصدقائك».

## Parents' area
- **Tone.** A calmer, adult theme. It never shows anything the child typed, comparisons, streaks or rankings.
- **Weekly break reminder.** Sawi suggests a break after 20 or 30 minutes, or the parent turns it off.
- **Messages.** A weekly email summary and a level-completion notice, both switchable.
- **Account deletion.** It lives only on the privacy page.

## Process
- **Who builds.** Claude Code builds; a human developer reviews.
- **Design source.** The canvas artifact is the design source; this package is a snapshot of it on 2 December 2026. If the canvas and this package disagree on a screen, ask the founder which one is current.

## Decisions of 5 December 2026
- **Character heights.** One scale everywhere: Sawi 320, Salma and Adam 350, Grandma Noor 380. The unit-1 street scenes (L11-01, L12-01, L13-01, L14-01..03, MainD, L11-Motion) were drawn larger and are now resized to these heights.
- **Sawi on answers.** Correct: `sawi_celebrate`, full body. Wrong: `sawi_encourage` in the round plate (it is a head-and-hand portrait), as on `Seq-Quiz`. The plate is also used while the question is asked.
- **Text vs boards.** Kid-facing text comes only from the scripts doc. Boards supply layout, sizes, positions and pictures.
- **Long lines.** Voiced lines that do not fit their bubble are split in the scripts doc into consecutive lines of the same speaker, without changing words. No scrolling bubbles.
- **Screen texts.** On-screen texts from the boards (titles, labels, hints, buttons) are listed in the scripts doc under «نصوص الشاشة».
- **Wording fixes.** L14-11 summary says «يعالج», not «يفكّر» (the lesson teaches that the computer does not think). L34-05 «اضغط هنا» uses deep text on orange.
- **Bubble gap.** Measured from the bubble body to the character under it, as on the boards; the replay button may hang into the gap but never over a character.
- **Sawi's long lines in the column.** He switches to the round plate portrait while the line plays (only Sawi has head portraits).
- **Off-screen slides.** Steps are read along in the panel; the bubble holds only the reaction line.
- **Split marker.** In the scripts doc, «‖» inside a voiced line starts a new bubble for the same speaker, with its own audio file. Used for the 25 lines that did not fit their bubble (5 Dec).

## Decisions of 6 December 2026
- **Lesson 1.3 reworked around Sawi's face.** His face screen is made of tiny lamps. The child taps one lamp (0 → 1), sees his faces change (happy, surprised, sad), draws a smile for him (his real face then shows the child's smile) and reads a face from its digits by lighting each row. The «row of lamps says more» step is gone, and the reflection no longer asks the child to look closely at a screen.
- **Printable welcome card (2.4).** The child's saved card prints on A4 portrait (board `Print-Card`): the card as the child saw it, a first-person pride line, «الرسّام» + display name as a signature, the print date, a small logo and a footer with the lesson name. White background to save ink. Printing is local (browser print), nothing is sent.
- **Lesson 3.3 reworked (10 slides).** Opens with Salma guessing Adam's password on the first try; then the key analogy (also called «كلمة المرور»); easy-to-guess passwords in two groups (about you: name, birth date; sequential or repeated: 123456, أ ب ت ث, abcd, 0000); a «mix to strengthen» slide (letters, numbers, symbols; a lock grows stronger from «قمر» to «قمر7!يطير»; length stays the main thing); a new `builder` activity (funny sentence + a number or symbol, lock meter fills); the strong/weak sort; «who may know it» quiz; a new scenario quiz (someone in a game offers a prize for the password); off-screen; closing. The old «which is stronger» quiz is dropped. Activity instructions in 3.3 are spoken by Sawi.
- **Disabled Next on try-again boards.** Every «حاول مرة أخرى» board (L11-07, L13-07, L14-08, L21-08, L22-08, L23-08, L24-07, L31-06, L32-06, L33-08, L34-05, L35-07, L41-05, L43-06, L44-05, L45-06) and the in-progress activity boards L33-05 and L33-06 now show the Next button disabled (#D9D3E4, `aria-disabled="true"`), as the reveal-sequence rule already says. Code follows the rule; the boards now match it.
- **Companion docs updated for 1.3 and 3.3.** Family cards L1 (unit 1 question now about Sawi's smile; unit 3 «what your child learns» covers sequences and mixing), teacher guide L1 (lessons 1.3 and 3.3 rewritten to match the new lessons) and question bank L1 (new 3.3 question on sequences vs mixing; unit 3 count 26, total 91).
- **Sunny-weather success line (4.5 routine).** When the weather toggle is on «مشمس» the success line is «روتين رائع! وانظر: الجو مشمس، فلم ألبس المعطف.» (the cold-weather line is unchanged).
- **L44-07 panel title.** «طاولة العشاء» is now a row in «نصوص الشاشة», so the app can show it from the document.

## Decisions of 13 December 2026
- **Guest-mode certificate.** In guest mode the certificate prints as a memento (board `Cert-Guest`): a blank line for the parent to write the child's name by hand, no QR and no certificate number, and a note that the verified certificate needs a family account. Reason: guests have no profile and no server record, so a QR could not verify, and a blank name line alone would look like a broken certificate. No data is collected to print it.

- **Grid and arrows: every arrow is carried out (21 Dec 2026).** In 4.2 s3, s4 and 4.3 s4 Sawi no longer stops the first time he reaches the star. He follows all the arrows, and the child succeeds only if he finishes on the star. Reason: a program is a list of exact instructions; stopping early taught the opposite. A mistake sends Sawi back to the start; in s3 the arrows also go back to the board's one arrow.
- **4.2 s3 is a small task (20–21 Dec 2026).** One arrow is on the board, the child adds the second and presses «شغّل». Next opens only after a success. Sawi's lines for success, finishing short and passing the star were written by Claude at the founder's request and need an Arabic review.

## Decisions of 21 December 2026
- **Sawi wears the coat in the routine activity (4.5).** The founder supplied two new Sawi images: `sawi_coat` (cold) and `sawi_light` (sunny, no coat). After a run, Sawi shows full-body in the column and changes with the weather toggle, so the child sees the condition at work. Boards L45-04b and L45-04c. The in-progress board L45-04 now shows Next disabled.
- **Routine activity (4.5) in three rounds.** Founder chose the stronger teaching option: round 1 steps only, round 2 adds the condition and the weather toggle (done after a run in both weathers), round 3 adds the repeat. Numbered slots were not chosen. Boards L45-04, L45-04a, L45-04b, L45-04c; new Sawi lines and the new «الجولة التالية» button are in the scripts doc.
- **Wording simplified (21 Dec).** Sunny-weather success line now «روتين رائع! وانظر: الجو مشمس، فلم ألبس المعطف.» (simpler for young readers and parallel to the cold line). Guest certificate note now «شهادة تذكارية» + «للحصول على شهادة موثّقة برمز تحقّق، أنشئوا حسابًا عائليًا.»
- **Stretch image (21 Dec).** The founder supplied `sawi_stretch` (arms up, happy). It plays three times during the repeat card's run in round 3 (board L45-04d), with a counter badge on the card.
- **Offline play design (21 Dec).** Three draft boards (Off-1, Off-2, Off-3) for build step 4: a «العب بدون إنترنت» pill on the map, a per-unit download dialog, and a calm no-connection panel for lessons that were not downloaded. Downloaded lessons show nothing when the connection drops. Texts are in the screen-texts table.
- **Install card and app icon (21 Dec).** Draft boards Inst-1, Inst-2 and Icon-1 for build step 4. The install card lives only in the parents' area; iPhone gets a three-step dialog because it has no install prompt. The icon is the unchanged logomark on a soft light square (founder-approved brand mark, new background), with the PNG sizes in `public/art/brand/app-icon/`.
- **Guest certificate needs all 18 lessons (21 Dec).** The founder chose: show the certificate on 4.5 slide 9 only when all 18 Level 1 lessons are completed on the device; otherwise show L45-09b (no certificate, unearned badges greyed).
- **4.5 slide 3 comparison chips (21 Dec).** The founder asked for a clearer line under the repeat explanation. Each chip now repeats its question and states the kind of answer: the condition answers yes or no («هل؟ الجواب: نعم أو لا.»), the repeat answers with a number of times («كم مرة؟ الجواب: عدد المرات.»). Replaces «نفعلها أو لا نفعلها» and «نفعلها أكثر من مرة».
- **Phone layout for sign-up and the parents' area (21 Dec).** Founder asked to start build step 5 with the phone design. Eleven draft boards at 390 px: four sign-up steps and the seven parents pages, with the desktop texts unchanged. Sidebar becomes a bottom tab bar; sign-up buttons go in a fixed footer. Added a «الشهادات» row in child settings so the certificates page is reachable on a phone.

## Accounts: decisions of 21 Dec 2026
- **Approved additions to §10:** `child_profiles` gets `pin_type`, `school_id`, `pin_failed_count`, `pin_lockout_level`, `pin_locked_until`; new tables `schools`, `parent_settings`, `offscreen_tries`, `trusted_devices`; `consents.parent_id`. Also added by the build (please confirm): `parents` holds `full_name`, `country`, `city` (the account fields of §3.5, e-mail lives in Supabase Auth); `parent_settings` holds the parent-code hash and its lock counters.
- **Slow hash and encryption:** PINs and the parent code use bcrypt via pgcrypto. The certificate name and the WhatsApp number are encrypted at rest (key in Supabase Vault).
- **Email:** in development Supabase's built-in email with fake addresses; the Resend connected to the agent environment is not used. The production provider is chosen after the legal review.
- **Closed by default:** `NEXT_PUBLIC_SIGNUP_ENABLED` (see `accounts-setup.md`). The «التسجيل مقفول» text is TODO(content), to be added to the scripts doc by the founder.
- **Order:** schema + RLS and sign-up first. Error and validation states, forgot-password, email-sent, delete and sign-out-everywhere confirmations wait for the founder's boards; the rest of the parents' area and child login are built after they are in `main`.
- **Missing account states (21 Dec).** Step 5 needs screens the first boards did not have: parent sign-in with a «this is the family device» checkbox, forgot and reset password, sign-up error messages, the «signup closed» page, delete-child, delete-account and sign-out-everywhere confirmations, guest-progress transfer, the locked-child notice, and the child screen shown when no parent is signed in on the device. Drafted at phone size with all texts in the screen-texts table. One product consequence to confirm: deleting an account makes its certificates verify as not found.

## Decisions of 22 December 2026 (Level 2 art and map)
- **Level 2 art set added to `public/art`.** Founder generated it from the Level 2 prompts doc; cut out and converted by the design side. Backgrounds (dark and lit pairs with identical layouts, so the lit version can be revealed over the dark one): `bg_l2_gate_*`, `bg_l2_plaza_*` (ساحة الألعاب), `bg_l2_clock_*` (the clock square), `bg_l2_library_*`, `bg_l2_market_*`, plus `bg_l2_map2_dark` / `bg_l2_map2_lit` and `bg_l2_city_aerial`. Props: fruits, tree, basket, board off/on, star, bell, stall, four fruit crates, swing frame and seat, fountain dry/on, top-down and front car, library and clock tower lit/dark. Characters: the cover-ears, squint, dance and count-fingers poses, the city kids (build, wait, at the screen) and the adult shopkeeper (neutral, sad, happy). Two old map backgrounds and the old tower with hands were discarded.
- **Which square is which (22 Dec).** The symmetrical square is ساحة الألعاب and the open square is the clock square. This is the design side's assumption from the images; the founder can swap it.
- **Clock tower and swing are layered (22 Dec).** The tower has no hands in either image: the hands are drawn in code so they can spin backward and then run correctly in Unit 6. The swing is the frame (`prop_swing_frame`) plus a separate seat-and-ropes layer (`prop_swing_seat`) that rotates about the bar; pivot and offsets are in `prop_swing_parts.json`.
- **Shopkeeper is an adult (22 Dec).** Short mustache, taller than the children: 400 px on the 720 px stage.
- **Level 2 map: one lane and one plaza per unit (22 Dec).** The first map (four circles on an S-road) did not match the units, since the unit sizes are 8, 4, 6 and 4 lessons. The founder regenerated it as four lanes ending in four empty plazas (`bg_l2_map2_*`). Stations sit on the lane of their unit, evenly spaced from the lane's start; each plaza holds its unit's landmark added in code (swing and fountain, clock tower, library, stall) with the unit sign board and badge next to it. A finished unit's lane and plaza are lit by a soft mask over the lit map; the other units stay dark. Header shows «n من ٢٢» stars. Board `Map-L2`.
- **Lesson 5.1 block editor redesigned (22 Dec).** The founder asked for a more modern look, buttons that match the text, and a clearer world. Changes on boards L51-04…L51-05c: a large stage (500×300) with the real swing (frame plus tilting seat layer) and Sawi on a tiled floor; the run buttons are now labelled «تشغيل» and «إيقاف» in the same pressable style as «التالي»; blocks have a category icon, snap tabs and one size in the palette and the workspace (hat block wraps to two lines); the page background is a plain soft gradient so the stage stands out. All texts are unchanged from the scripts doc.
- **Stage scene for the block editor (22 Dec).** The plaza background was too similar in colour to the swing, so the founder generated a dedicated pair, `bg_l2_stage_dark` (stormy) and `bg_l2_stage_lit` (sunny), with identical layouts: an empty tiled ground strip a child can count steps on, and a calm pale backdrop. A successful run switches dark to lit and the swing glows. Intended for the Unit 5 lessons that happen in the plaza.


### Lesson 5.1 completed, new backgrounds and Sawi poses (22 Dec 2026, evening)
- Lesson 5.1 now has all 9 slides (boards `L51-04`…`05c` and `L51-S01`…`S10`). All kid-facing text comes from the Level 2 scripts doc; the invented slide-5 hint and the invented slide-4 success text were removed.
- Block labels follow the dictionary: «تحرّك [10] خطوات», «انتظر [1] ثانية».
- Founder-made backgrounds: `bg_l2_celebrate` (closing), `bg_l2_soft` (all explain, question, off-screen and editor slides), `bg_l2_stage2_lit/dark` (neutral block-editor stage for lessons 5.2 onward; 5.1 keeps the swing stage).
- New Sawi poses: `sawi_hold_block` (explain), `sawi_point_editor` (points to the panel side), `sawi_think_screen` (ready for Unit 6).
- Slide 3 shows a miniature of the real editor scaled to fill the panel.

### Lesson 5.2 boards (22 Dec 2026)
- 16 boards (`L52-01`…`12`, `L52-M1`…`M4`). New founder art: `prop_lamp_off` / `prop_lamp_on` (shared silhouette; the glow is drawn in code).
- Maze task text chosen by the founder: «المدينة مظلمة! وصّل ساوي إلى المصباح وأشعل النور.» (added to the scripts doc).

### Lesson 5.3 boards (22 Dec 2026)
- 21 boards (`L53-01`…`21`). Floor shapes (square, triangle, star, flower) and the glowing pen line are drawn in code; no new art.
- Text added to the scripts doc with the founder's approval: challenge hints (triangle: «كم ضلعاً للمثلث؟ كرّر بعددها، واستدر 120 درجة.»; star: «عدّ رؤوس النجمة، وكرّر بعددها، واستدر 144 درجة.»; flower: «ضع «كرّر» داخل «كرّر»: مربع صغير، ثم استدر 60 درجة. وكرّر ذلك 6 مرات.») and the quiz-7 feedback for «يجعل الكمبيوتر أسرع دائماً» («كرّر» يختصر كتابة البرنامج، لكنه لا يغيّر سرعة الكمبيوتر.).

### Lesson 5.4 boards (22 Dec 2026)
- 17 boards (`L54-01`…`17`). New founder art in `public/art/props/`: `prop_tree_fruit`, `prop_basket_wicker`, `prop_fruit_apple`, `prop_fruit_orange`, `prop_fruit_pear`, `prop_stone_round`, `prop_stone_flat` (baked ground shadows removed when cutting).
- Added to the scripts doc with the founder's approval: slide-5 hint «ضع «إذا» داخل «كرّر دائماً»: اسأل عن الفاكهة، وفي «وإلا» عن الحجر.» (shortened to two lines so the card stays inside the panel) and the sensing block «هل تلمس [الحجر]؟».

### Lesson 5.5 boards (22 Dec 2026)
- 16 boards (`L55-01`…`16`). New founder art in `public/art/props/`: `prop_box_empty`, `prop_bag_cloth` (baked ground shadows removed). The box label and number, and the bag label, are drawn in code. `adam_count_fingers` is used in the opening scene.
- No text was added: the script for 5.5 was complete.

## Layout audit of Level 2 boards 5.1–5.5 (22 Dec 2026)
Every board was checked with an automated DOM audit (elements outside their panel, overlaps, wrapped labels) and then by eye. 26 boards changed:
- Block labels never wrap: «اجعل [الحياة ▾] = 3» and «درجة يميناً» stay on one line; palette blocks are wider and scaled so every palette fits inside its panel (5.2 mazes, 5.5).
- Hint and result cards are anchored to the bottom of the workspace column, so a two-line card no longer pokes out of the panel.
- Long task bars use 20px (two lines allowed) instead of 17px. The «تحدٍّ إضافي» pill now sits inside the task bar instead of straddling the panel edge.
- Programs in the workspace are scaled to fit above the result card (5.4 slide 5, 5.5 slides 3–4).
- Opening scenes: the tree (5.4, 5.5) and Sawi (5.2) no longer overlap the «التالي» button.
- 5.4 slide 3: the sensing blocks are larger so the panel is not empty.
- Second pass (23 Dec): speech bubbles in opening scenes start at y 96 so they never touch the lesson-title pill. In 5.2 the fountain is centred in the stage with Sawi beside it (no overlap), and the «انتهى العرض!» sign has a clear gap from the fountain and from Salma's bubble. Opening scenes of 5.4 and 5.5 spread the three characters apart.
- Quiz question state: Sawi now stands full-body pointing at the question with the «اسمع مرة أخرى» pill above him, instead of a lone half-cut portrait in the round plate. The plate stays for the try-again and answered states.
- Screen-free slides: Adam (`adam_point`) is mirrored so he points toward the content, not away from it.
- 5.5 stage: the score and lives monitors sit in a free strip at the top of the stage; the props are scaled to 84% from the ground line so nothing sits under them.

- 23 Dec: زر «اسمع مرة أخرى» في سلايدات الأسئلة (5.1–5.5) صار معلّقاً على حافة لوحة السؤال (السفلية اليسرى) كما في الوحدة الأولى، وساوي واقف بجسمه كاملاً بدون الزر فوق رأسه.
- 23 Dec: درس 5.6 (الأحداث): 16 لوحة. خلفيتا الحلبة bg_l2_track_dark/lit من أحمد؛ العربية prop_car_front للافتتاح وprop_car_top للقيادة؛ أسهم الموبايل بالكود على المسرح. نشاط الجرس بدون شاشة بجرس prop_bell.
- 23 Dec: 5.6: العربية الجديدة prop_car_track (زاوية 3/4) للافتتاح؛ مسرح القيادة والقفز صار من فوق: bg_l2_track_top_dark/lit + prop_car_topview، وأسهم الموبايل في وسط الحلبة.
- 23 Dec: 5.6: مسرح القيادة والقفز صار على حلبة مستطيلة بزوايا حادة (bg_l2_track_rect_dark/lit) لأن الأسهم والدوران 90°؛ المسار أعرض ليتسع للعربية. الحلبة البيضاوية تبقى للافتتاح.

- 23 Dec: درس 5.7 (الدوال): 15 لوحة. فئة جديدة وردية «بلوكاتي» (#E8559A): زر «أنشئ بلوكاً خاصاً»، رأس التعريف «عرّف احتفل»، وبلوك الاستدعاء «احتفل». الافتتاح بـ sawi_dance. لا خلفيات أو عناصر جديدة. النصوص من سكربت الدرس كما هي؛ الاستثناء الوحيد تسمية الواجهة «عرّف» على رأس التعريف.

- 23 Dec: درس 5.8 (لعبة قطف النجوم، مشروع الوحدة 5): 12 لوحة. شارة جديدة badge_blocks_coder («مبرمج البلوكات») من أحمد. مسرح اللعبة: ساوي ونجوم prop_star تتساقط. لوحة «لعبة الساحة الكبرى» = prop_board_off/on مع النص مكتوب بالكود فوق وجه اللوحة. الاحتفال والشارة في لوحتين (الساحة المضيئة bg_l2_celebrate ثم كشف الشارة). لا اختبارات في هذا الدرس (السكربت بلا أسئلة). الشريحة 2 تعرض أول جملة من كلام ساوي فقط في الفقاعة، والبقية تظهر مع تمييز المربعات الستة.

- 23 Dec: 5.8، تعديل الافتتاح والختام: الافتتاح والختام في نفس الساحة (bg_l2_plaza_dark ثم bg_l2_plaza_lit) واللوحة في نفس المكان بظل تحتها (وتوهج عند الإضاءة). ختام الوحدة بنفس تخطيط ختام الوحدة 4 (كارت «حصلت على شارة» + «اطبع شارتك»، سلمى وآدم يحتفلان، ساوي بالبالونات). الجدة نور لا تظهر هنا: مكانها شهادة نهاية المستوى (بعد الوحدة 8).

- 23 Dec: 5.8، آخر لوحة (L58-12) فيها أزرار ختام الوحدة حسب `activities.md` (unit-closing): «العودة إلى الخريطة» و«الوحدة التالية» بدل «التالي». سلمى وآدم نُقلا يميناً حتى لا تغطيهما الأزرار.

## 23 Dec 2026 — Unit 5 review before closing
- Checked all 8 lessons against the scripts: titles, task and hint texts, closing buttons, board/source/screenshot counts (5.1–5.8 = 16/16/21/17/16/16/15/12).
- Fixed 5.7 slides 2–3 to the exact script wording («مجموعة من البلوكات», «رقصة من اختيارك»); 5.7 slide 5 success line simplified to «يا هوو! كتبتُ الرقصة مرة واحدة، واستخدمتها ثلاث مرات!» (founder choice, also updated in the scripts doc).
- Added to the Level 2 scripts doc the lines that boards already used: 5.6 hints (slides 3 and 4) and 5.8 success texts (slides 3–5). 5.8 slide 5 success now reads «ساوي يحتفل ويقول «فزت!»».

## 23 Dec 2026 — 5.7 hint and success glow (founder approved)
- New first hint on slide 3 (`L57-03b`): «ابدأ بإنشاء البلوك فقط، ثم فكّر أين تستخدمه.» The existing hint (`L57-04`) is now the second one. Both are in the Level 2 scripts doc.
- Success board `L57-05`: the three «احتفل» blocks in the program have a gold halo. Build note for the live activity: after a successful run, each «احتفل» block glows in turn (about 0.6 s apart, in step with the dance) so the child sees the same block run the same dance three times. Respect `prefers-reduced-motion` (all three glow together, no movement).

## 23 Dec 2026 — Founder decisions on platform shape (not built yet)
- **Gender field:** a required «ولد/بنت» field on the child profile, filled by the parent, used only for aggregate statistics (never shown next to a child). This changes CLAUDE.md §3.5 and the §10 data model, so it needs legal review per launch country before Claude Code builds it.
- **World journey:** one connected world, not three separate maps. Entry: landing page → «ادخل عالم تساوي» → world gate → who → world map (one road: حي المستكشفين → مدينة البلوكات → برج الأفكار; بيت الجدة نور is the return point). Each level map gets a «خريطة العالم» button. A short travel scene (a small train on the same road, started by the child, never automatic) follows each level certificate. Badges collect with Sawi and stamps in a «جواز الرحلة». No free roam. Boards and texts not designed yet.
- **Text review:** a full review of Level 1 and Level 2 texts happens after Level 2 is finished and before both are closed.
- Full plan: «خريطة طريق منصة تساوي» (Docs).
- **Teacher guide PDFs (23 Dec 2026):** moved out of the first release; they ship with the schools launch (after the first release). This changes CLAUDE.md §4 (v1 scope) and §12 step 9, so Claude Code should not build them until asked.

## Unit 6 «المبرمج المحقق» (23 Dec 2026, draft)
- Boards drawn for 6.1–6.4 (`lesson-6-1` … `lesson-6-4`), same Level 2 template. New art: `badge_detective_coder`, `sawi_magnifier`, plus `bg_l2_clock_dark/lit`, `sawi/salma/adam_cover_ears`, `sawi_oops`, `city_child_screen`, `prop_bug`.
- The clock tower art has no hands: the hands are drawn in code (so they can turn backwards in the live opening and the 6.2 task).
- The 6.3 city child is a **boy** («طفل») to match `city_child_screen`; script wording changed in the Level 2 scripts doc.
- Missing script texts were written by the doc maintainer: wrong-option feedback (6.1 s4, 6.2 s6, 6.4 s3) and staged hints (6.2 s4, s5; 6.4 s4). Founder delegated the wording.
- 6.3 s3 checklist results stay on the child's device only; 6.3 s4 and 6.4 s5 have no success condition (Next is enabled).
- Unit closing (6.4 s7) uses the unit-closing buttons: «العودة إلى الخريطة» + «الوحدة التالية».
- **Unit 6 review fixes (23 Dec 2026):** 6.3 opening shows the star-game screen (Sawi gone) instead of the seated child; 6.4 opening/closing and 6.4 quiz/task layouts de-overlapped (no clipped or overflowing block stacks); lit tower art (`prop_tower_lit`) now used after each fix and in the unit closing, with a soft golden glow.
- **Canvas page limit:** the design canvas holds 40 pages. 6.4 boards live on the page `lesson-6-3` (under the 6.3 boards, y ≥ 2520). Unit 7 onward goes on a new canvas.
- **Unit 6 second review (23 Dec 2026):** palette hat blocks no longer stick out of the palette; hat blocks in programs no longer wrap; the 6.4 task program is drawn as two repeats plus «⋮ وتتكرر مرتين أخريين» so it fits the workspace (the live activity scrolls); 6.4 closing characters no longer overlap.

## Unit 7 «أولى على الويب» (24 Dec 2026, draft)
- Boards drawn for 7.1–7.6 (`lesson-7-1` … `lesson-7-6`) on a **new canvas** «المستوى الثاني — الوحدات 7 و8», same Level 2 template. New art: `badge_web_designer`, `badge_data_researcher`, plus library/web props.
- **Code editor pattern (7.2 onward):** tabs «الكود» / «النتيجة», live preview, «نزّل صفحتي» (7.3: «نزّل صفحاتي»). Long code scrolls inside the code pane; the pane never grows.
- **Images in kids' pages (7.3, 7.5):** only from the ready «مكتبة صور تساوي» (three ready images). Children cannot upload photos (founder decision). Links only between the child's own pages; no external links.
- **7.5 «اسأل ساوي»:** shows pre-written explanations per tag/property and common mistakes. It is not a free AI and nothing typed is sent anywhere.
- **7.5 planning slide:** one activity with two states (empty paper wireframe, then designed).
- **7.6:** device preview (desktop / tablet / phone) and family feedback. Publishing is «محفوظة في عالم تساوي، ويراها أهلي»; putting it on the internet is the family's decision only.
- Extra on-screen labels and hints written by the doc maintainer were added to the Level 2 scripts doc («نصوص الشاشة الإضافية للوحدة 7»); founder delegated the wording. One Sawi sentence added to 7.3 slide 2 about alt text.
- Unit closing (7.6 s14) uses the unit-closing buttons and the badge «مصمم الويب الصغير».

## 25–26 Dec 2026 — Founder decisions on platform shape, story and Level 1 (no code yet)
Source of truth for these: the Docs doc «الوثيقة المرجعية الموحّدة لعالم تساوي». Nothing here is built; Claude Code should not build any of it until asked.
- **Age boundary is 13.** عالم تساوي is 6–12 (3 levels, same worlds, no new expansions). «تساوي للشباب» (provisional name, 13–18, new characters, built after the 6–12 launch) is the full deeper platform. No separate «ملحق». Under-13 finishers stay in «ورشة تساوي المفتوحة». New registration in عالم تساوي is for 6–12 only. A child who turns 13 mid-level may continue if the family wants.
- **Story:** one connected journey the child lives in, with cause and effect between lessons. Sawi's puzzle per level: L1 «هل أنا كمبيوتر؟», L2 «ماذا أستطيع أن أصنع؟», L3 «كيف أتعلم أنا؟». Work is level by level; a level is closed before the next starts. Founder is open to changing worlds, stories and adding lessons if quality improves.
- **Lesson 1.1 opening (approved 26 Dec):** Sawi arrives not knowing what he is; Salma and Adam ask «هل أنت كمبيوتر؟» and search with him; at the end he learns he is a computer (receives, processes, outputs, like the washing machine). The hook to 1.2 stays. Only 3–4 opening lines change; new text goes into the scripts doc first.
- **Seven-station lesson template** (story from the previous lesson, explanation with example, worked example, guided practice with 3 hints, quiz of 3, task + homework, offline activity with family + «why it matters» + hook). 12–14 slides, max 20 minutes.
- **«سؤال المحقق»:** one short question per lesson (what is the evidence? is this true? what if?) that closes the guided-practice station. Not an eighth station.
- **Tests (pre-test at level start, unit review, post-test) and homework** delivered to the parent's dashboard: parent sees per-concept «يعرفه جيدًا / يحتاج مراجعة», pre→post of their own child, homework with «حللناه معًا» and a sticker. No ranking, no percentage scores. Storing results and homework **needs a data-model change: ask the founder again before building.**
- **Level 1 blueprint (approved 26 Dec):** 3 new lessons (1.5 البرامج, 3.2 أبحث وأتحقق, 3.7 أكون لطيفًا) → 21 lessons; link hooks 1.4→1.5, 1.5→U2, 2.4→U3, U3 chain, U4 split into «يوم التجهيز» (4.1–4.4) and «صباح النزهة» (4.5), 4.4 opening edited, 4.5 ends with the train message from the blocks city. Boards stay where text is unchanged; new lessons and added slides get new boards.
- **Level 2 frame (PROPOSED, not yet approved):** «ليلة الأنوار»; Unit 8 becomes 5 lessons with a fruit data table. Level 3 to be rebuilt on the same chain. Waiting for the founder.
- **Offline activities** must be useful, creative and exciting (make something real, involve a family member, home materials, tie to real life). Review all Level 1 offline activities against this; missing in 1.4, 3.5, 4.5.
- **Teacher sees children's display names for their own group** (not the certificate name). Not built: needs legal review, parent consent to link a child to a group, a data-model change and a CLAUDE.md change. Postponed with the schools launch.
- **Launch-readiness checklist** (funding, closed trial, support, emergency, accessibility, content updates): postponed until the last level is done.
- **Interaction sounds** and the rest of the roadmap: see «خريطة طريق منصة تساوي» (age updated to 13–18).

## 26 Dec 2026 — Lesson 1.1 final text approved
- **Lesson 1.1 (13 slides) approved by the founder** after two edits: Adam's line after «سؤال المحقق» was removed so the question stays open for the child; مُدخَل / مُعالَجة / مُخرَج carry light tashkeel in every place they appear in the lesson (slides 3, 5, 7, 9, 10, 12), not only slides 8–10.
- **«سؤال المحقق» in 1.1:** end of slide 7, asked by Sawi («ما الدليل على أنني كمبيوتر؟ فكّر قليلاً.»), answered by nobody on screen.
- **«يفكر»:** slide 3 explains that we say a computer «يفكر» because it processes information in steps, and that it does not feel or understand like us. The wrong quiz option on slide 8 is now «آلة تشعر وتفهم مثل الإنسان تماماً» so it no longer clashes.
- **Lesson-writing checklist** (12 items, in the reference doc) applies to every lesson text before it is shown to the founder.
- Updated in the same turn: question bank 1.1 (tashkeel; no scientific change), teacher guide 1.1 page, level plan row 1.1, family unit card 1 (vocabulary tashkeel + the «سؤال المحقق» note).
- Not done (needs the founder or Claude Code later): new boards for slides 1, 3, 4, 5, 7, 11; audio regeneration; rebuilding `content/lessons/L1/U1/1.1.json`; storing homework delivery status and sticker needs a data-model approval.

## 26 Dec 2026 — Worked example in 1.1 changed; family card form; 1.3 simplified (draft)
- **1.1 worked example:** the washing machine is replaced by a smart TV with its remote (press channel 5 → the TV finds it → channel shown). The washing machine stays as a sort card (slide 6). Changed: slide 5 (screen and lines), slide 9 question and feedback, slide 13 Salma's line, teacher guide 1.1, level-plan row 1.1. Board `Seq-Quiz` («سؤال الغسّالة») stays only as the reveal-sequence motion reference. The slide-5 and slide-9 boards were not drawn yet.
- **Family cards:** one printable card per unit (as now) plus a per-lesson micro-card generated in the parents' area from the lesson's off-screen parent note and one «اسأل طفلك» question. No 21 separate printed cards.
- **1.3 draft (not approved):** progression bulb → row of 5 → 3×3 «+» worked example → 5×5 smile with 3 hints → «سؤال المحقق» → 3 questions → independent «انسخ الوردة» → homework → hook (will the flower stay if Sawi turns off?). No 25-number grid is shown. `bits` activity needs a size parameter (1×1, 1×5, 3×3, 5×5).

## 26 Dec 2026 — Lessons 1.2 and 1.3 approved (seven-station template)

- 1.2 (parts of the computer) and the simplified 1.3 (zero and one) replace the old scripts in `lesson-scripts-L1.md` and in the live scripts doc. 14 slides each.
- 1.2: worked example is a parent's phone; investigator question about removing Sawi's microphone; hook to 1.3 is that the microphone does not send words as they are.
- 1.3: progression is switch bulb, row of 5 bulbs, "+" on a 3x3 grid, 5x5 smile with 3 hints, three quizzes, independent "copy the rose"; only new word is pixel (بكسل). Hook to 1.4: will the rose stay if Sawi is switched off.
- Claude Code follow-up (not done here): `bits` activity needs a size parameter (1x1, 1x5, 3x3, 5x5); parent micro-card and investigator-question rendering.
- Updated in the same turn: question bank 1.2 (tashkeel), teacher guide 1.2 and 1.3, level plan rows 1.2 and 1.3. Still to do: bank 1.3 extra question for the "+" grid, family card 1.2/1.3 notes.

## 26 Dec 2026 — Lesson 1.4 approved (seven-station template)
- **1.4 «العقل والتخزين» (14 slides)** replaces the old script in `lesson-scripts-L1.md` and in the live scripts doc. The founder approved the draft with five edits:
  1. **The rose** is the one the child drew in 1.3, not «وردة سلمى»: puzzle line, slide 1 image and Salma's line, slide 2 audio, slide 10 feedback.
  2. **Sort cards:** slide 7 hint 3 no longer says to look for the word «يحفظ»; it asks «هل سيبقى هذا غداً بعد إطفاء الجهاز؟». Slide 12 cards are situations, not verbs (processor: جمع نقاط اللعبة بسرعة / معرفة ماذا يفعل زر «العب» / حل مسألة داخل اللعبة; storage: صورة العيد بعد إطفاء الجهاز / قصة آدم صباح الغد / رسمة سلمى بعد انقطاع الكهرباء).
  3. **«سؤال المحقق»** (slide 8) is one question: «ماذا لو ضغطت سلمى «احفظ» قبل أن أنطفئ؟ فكّر قليلاً.»
  4. **Off-screen activity** is the game «انقطاع الكهرباء» (a shoebox is the storage, drawings are saved into it, a parent plays the blackout and clears the table, then gives the drawings back) instead of «دفتر ذاكرتي».
  5. **Slide 14:** «لا يضيع عمله بسهولة» instead of «أبداً».
- **Unit project** («كمبيوتر من خيالي») and the **badge slide** move to the end of lesson 1.5.
- **Simplification on purpose:** two parts only (the processor thinks, storage keeps). Temporary memory is not mentioned; add a line in teacher guide 1.4.
- **Still to do for 1.4:** question bank 1.4, family card note, teacher guide 1.4 page, level-plan row 1.4; new boards for most slides (the old lesson had 10 slides and boards `L14-*`); audio; rebuild `content/lessons/L1/U1/1.4.json`.

## 26 Dec 2026 — Lesson 1.5 «البَرامِج» approved
- **Approved by the founder (chat, 26 Dec, ~04:10: «تمام توكل على الله»; he asked to keep the story thread).** Approval was a go-ahead on the draft as written, including the new library keeper. 14 slides in `lesson-scripts-L1.md` and the live scripts doc, seven-station template. Concept: a program is written orders the processor runs; the operating system is the program manager; programs live in storage.
- Worked example: one tablet becomes a drawing machine, then a music player, because the program changed. Guided sort: «نظام التشغيل» vs «بَرْنامَج» with 3 hints. Investigator question: «لو لم يكن في الجهاز أي بَرْنامَج، ماذا يفعل المُعالِج؟». Independent task: match 6 jobs to drawing, music or games programs.
- Unit project «كمبيوتر من خيالي» (slide 12) and badge «مستكشف الكمبيوتر» (slide 14) are here. Off-screen activity/homework: «مفتّش البَرامِج» on a parent's device, beside the parent, no private messages or photos.
- **Hook to Unit 2:** the library keeper arrives with the neighbours and asks for a welcome card for the library door. **New character: العم فهيم (the library keeper), name approved by the founder 26 Dec 2026; art prompts sent, voice still to choose.**
- New wording to confirm: «البَرْنامَج» and «نظام التشغيل» with light tashkeel; analogies «وصفة الكعك» (Nour) and «مدير الملعب» (Adam).
- Simplification on purpose: no mention of RAM or of apps vs system software.
- Still to do after approval: question bank 1.5, family card note, teacher guide 1.5, level-plan row 1.5, new boards, audio, `1.5.json`, and rewrite the opening of 2.1 so it starts from the librarian's request.
- Done in the same turn: question bank 1.5 (5 questions) and the family card (vocabulary line, «اسأل طفلك» item, activity «مفتّش البَرامِج»). Still to do: teacher guide 1.4 and 1.5, level-plan rows 1.4 and 1.5, boards, audio, `1.5.json`, opening of 2.1.

## 26 Dec 2026 — Lesson 2.1 draft (awaiting approval)
- Draft is in the live scripts doc only (section «مسودة الدرس 2.1 الجديدة», above the old 2.1). The old 2.1 stays in the repo until approval. 14 slides, seven-station template.
- Opening starts from the library keeper's request (end of 1.5) and moves to Salma's house. Worked example: opening the drawing program (move, one click, two clicks, blank sheet). Guided practice: drag-the-shape with 3 hints. Independent tasks: key matching and the bubble game. Off-screen: cardboard keyboard (with «مسح» and «إدخال» pieces), homework through the family board.
- **Deliberate change:** the **space key and the language key move to 2.2**, so the hook (Adam's welcome sentence comes out as «أهلابكياساوي») follows naturally. 2.1 teaches three keys only: letter, delete, enter.
- Still to do after approval: replace the old 2.1 in the repo, bank 2.1, family card 2.1, teacher guide, level-plan row; boards (new slides 1, 5 and 14 at least); `2.1.json`.

## 26 Dec 2026 — Lesson 2.1 approved
- Approved by the founder (chat, 26 Dec, ~04:21: «اعتمد»). The old 2.1 is replaced in the live scripts doc and in `lesson-scripts-L1.md` by the new 14-slide text.
- Still open: 2.2 must now teach the space key, the full stop and the language switch, and open from the stuck sentence «أهلابكياساوي» (separate approval cycle). Also: bank 2.1, family card 2.1, teacher guide, level-plan row, boards, audio, `2.1.json`.

## 26 Dec 2026 — Lesson 2.2 draft (awaiting approval)
- Draft is in the live scripts doc only (section «مسودة الدرس 2.2 الجديدة», above the old 2.2). The old 2.2 stays in the repo until approval. Source copy of the draft: not committed. 14 slides, seven-station template.
- Opens from the stuck sentence «أهلابكياساوي» (end of 2.1). Teaches the **space key, the full stop and the language switch** (moved from 2.1). Safety scene with Grandma Noor kept (now about the library-door card).
- Worked example: writing «أنا أحب الكتب.» in four steps. Guided: typing «ساوي صديقي.» with 3 hints. Detective question: «لو لم تكن هناك نقطة في نهاية الجملة…». Independent: the greeting sentence, then Hello after the language switch. Off-screen: cut-up sentence game with a parent (parent does the cutting).
- Hook to 2.3: the sentence is ready, but where do we keep it so it is not lost?

## 26 Dec 2026 — Lesson 2.2 approved
- Approved by the founder (chat, 26 Dec, ~04:37: «تمام اعتمد»). The old 2.2 is replaced in the live scripts doc and in `lesson-scripts-L1.md` by the new 14-slide text. Bank 2.2 q2 now points to Adam's stuck sentence (it said Salma's).
- Still open: family card 2.1 and 2.2, teacher guide (1.4, 1.5, 2.1, 2.2), level-plan rows, boards, audio, `2.1.json` and `2.2.json`. Next lesson to review: 2.3 (opens from «أين نحفظها؟»).

## 26 Dec 2026 — Lesson 2.3 draft (awaiting approval)
- Draft is in the live scripts doc only (section «مسودة الدرس 2.3 الجديدة», above the old 2.3). The old 2.3 stays in the repo until approval. 14 slides, seven-station template.
- Opens from 2.2's hook (where did we save the greeting sentence?). The file «بطاقة ساوي» carries the greeting and is the file 2.4 will decorate. Old games kept (sorting files, creating a folder, rescuing the rose). Spoken text says «الشاشة الرئيسية» instead of «سطح المكتب».
- New: worked example «أحفظ عملي في مكانه» (4 steps), guided sort with 3 hints, detective question about naming everything «جديد», a quiz on file vs folder, per-option feedback, a warning that emptying the trash may not be reversible, and an off-screen game with labelled drawers where a parent asks for an item.
- Hook to 2.4: the card is in its folder, but it is blank and needs decoration.

## 26 Dec 2026 — Lesson 2.3 approved
- Approved by the founder (chat, 26 Dec, ~04:41: «تمام»). The old 2.3 is replaced in the live scripts doc and in `lesson-scripts-L1.md` by the new 14-slide text.
- Still open: bank 2.3 (new quiz: file vs folder; the trash question now has an emptied-trash warning), family card 2.1–2.3, teacher guide (1.4, 1.5, 2.1–2.3), level-plan rows, boards, audio, `2.1.json`–`2.3.json`. Next lesson to review: 2.4 (opens from the blank card in its folder).

## 26 Dec 2026 — Lesson 2.4 draft (awaiting approval)
- Draft is in the live scripts doc only (section «مسودة الدرس 2.4 الجديدة», above the old 2.4). The old 2.4 stays in the repo until approval. 14 slides, seven-station template. This is the Unit 2 project lesson (badge «مستخدم ماهر»).
- Opens from 2.3's hook: the blank card inside its folder. The card sentence is «أهلاً بك يا ساوي.» (typed by the child in 2.2); the old «في حي المستكشفين!» line is dropped so the card matches what the child wrote.
- Old tool tasks became the guided practice (3 hints); the card project and the save step became two independent tasks with no hints. New: save explanation, worked example (fix a mistake with undo), detective question about closing without saving, quizzes on where saving goes and on the bucket tool.
- **New character line:** the library keeper speaks two lines in the closing slide (needs art and voice from the founder; no name yet).

## 26 Dec 2026 — Lesson 2.4 approved
- Approved by the founder (chat, 26 Dec, ~04:47: «تمام اعتمد»). The old 2.4 is replaced in the live scripts doc and in `lesson-scripts-L1.md` by the new 14-slide text. Unit 2 scripts (2.1–2.4) are now all rewritten and approved.
- Still open: the library keeper's art and voice (no name yet); banks 2.3 and 2.4; family cards 2.1–2.4; teacher guide (1.4, 1.5, 2.1–2.4); level-plan rows; boards; audio; lesson JSON for 1.4–2.4. Next: Unit 3 (3.1 «ما هو الإنترنت؟»), which must open from the closing line of 2.4.

## 26 Dec 2026 — Story link 2.4 → 3.1 and lesson 3.1 draft (awaiting approval)
- **Changed an approved lesson (2.4 slide 14)** on the founder's instruction «ترابط القصة زي ما حددنا», following the story plan note «من 2 إلى 3»: the closing no longer ends with Sawi's generic hook. Now: Narrator «وفي تلك اللحظة اهتزّ جهاز سلمى برسالة.» · Salma «رسالة من شخص لا أعرفه! هل رأى بطاقتنا؟» · Sawi «لا نفتحها الآن. هيا نسأل الجدة نور!». The hook line in the lesson summary was updated to match. Live doc and `lesson-scripts-L1.md` both changed.
- Lesson 3.1 draft is in the live scripts doc only (section «مسودة الدرس 3.1 الجديدة», above the old 3.1); the old 3.1 stays in the repo until approval. 13 slides. Opens at Grandma Noor's house with Salma holding her device; Noor says the child will never be blamed for telling. New: fishing-net image for «شبكة», «ينسخ» explained, worked example (a message's journey), guided order with 3 hints (a drawing to Grandma), detective question (can a friend forward my drawing?), quiz «ما الإنترنت؟», independent task (thank-you message to the library keeper), family whisper game.
- The strange message appears only as a notification in 3.1; its text stays in 3.2 as already written.

## 26 Dec 2026 — Lesson 3.1 approved
- Founder approved the 3.1 draft as written («اعتمد», ~04:55). Replaced the old 3.1 in the live scripts doc and in `lesson-scripts-L1.md`; heading is now «الدرس 3.1: ما هو الإنترنت؟». 13 slides.
- Next: 3.2 must open from 3.1's closing (Noor: «لا تردّي الآن. أولاً نتعلّم: ما المعلومات الخاصة؟») and show the stranger's message text.

## 26 Dec 2026 — Unit 3 order and lesson 3.2 draft (awaiting approval)
- **Founder decision (~05:00):** Unit 3 order is 3.2 «معلوماتي الخاصة» (rewritten from the old 3.2), then **3.3 «أبحث وأتحقق»** (the new lesson from the 25–26 Dec blueprint), then the old 3.3 (strong password), 3.4, 3.5 move down one number each, and 3.7 «أكون لطيفًا» comes last. The 3.1 closing stays as approved.
- Lesson 3.2 draft is in the live scripts doc only (section «مسودة الدرس 3.2 الجديدة», above the old 3.2). 13 slides. Opens with Noor and Salma reading the stranger's message together (text shown as in the old script); «غريب» is defined; new: worked example «كيف أقرّر؟», 3-hint sorting, «سؤال المحقق», quiz «اللعبة الجديدة»، independent sort with 6 new cards, real treasure-box game with family, hook to 3.3 (what if he says he is an old friend?).

## 26 Dec 2026 — Lesson 3.2 approved
- Founder approved the 3.2 draft as written («اعتمد», ~05:04). Replaced the old 3.2 in the live scripts doc and in `lesson-scripts-L1.md`; 13 slides.
- Next: the new lesson 3.3 «أبحث وأتحقق» must open from 3.2's closing hook (what if the stranger says he is an old friend? how do we check?). The old 3.3 (strong password) becomes 3.4 after it; headings in the scripts doc still carry the old numbers until each is rewritten.

## 26 Dec 2026 — Lesson 3.3 «أبحث وأتحقق» draft (awaiting approval)
- New lesson from the 25–26 Dec blueprint, written from scratch. In the live scripts doc only (section «مسودة الدرس 3.3 الجديدة», above the old 3.3 «كلمة السر القوية», which becomes 3.4 after approval). 13 slides.
- Opens from the 3.2 hook: a second message from the stranger. **New kid-facing text needing the founder's yes:** «أنا صديقك القديم! أنا أعرفك جيداً.»
- Teaches «دليل» and «نتحقق», the three detective questions (من قال؟ كيف عرف؟ هل أجده عند من أثق به؟), a library-closing worked example, a guided order with 3 hints, «سؤال المحقق», three quizzes, an independent order task (old-friend message), and a family «محقق العائلة» activity (parent note suggests a family secret word). Hook to the password lesson (Adam: what if someone enters my account?).

## 26 Dec 2026 — Lesson 3.3 approved, Unit 3 renumbered
- Founder approved the 3.3 draft «أبحث وأتحقق» as written, including the new second stranger message «أنا صديقك القديم! أنا أعرفك جيداً.» (~05:08). 13 slides.
- **Renumbered in the scripts** (headings only; text still the OLD scripts, to be rewritten in order): old 3.3 كلمة السر القوية → **3.4**, old 3.4 الغرباء والرسائل الغريبة → **3.5**, old 3.5 وقتي أمام الشاشة → **3.6**; **3.7 أكون لطيفًا** is still to be written. Board ids in `screens.md` (e.g. `lesson-3-2`) keep the old numbers until the boards are redesigned.

## 26 Dec 2026 — Lesson 3.4 «كلمة السر القوية» draft (awaiting approval)
- Rewrite of the old 3.3 (now numbered 3.4). In the live scripts doc only (section «مسودة الدرس 3.4 الجديدة», above the old 3.4 heading). 14 slides (builder and sort both kept).
- Opens from the 3.3 hook (Adam: what if someone enters my account?). Old content kept: key analogy, easy-to-guess words, mixing letters/numbers/symbols, builder, strong/weak sort, prize quiz. New: explore question, «رموز» definition, worked example, 3 builder hints, «سؤال المحقق», quiz «عرف صديقك كلمة سر لعبتك», independent sort with new cards, «تحدّي التخمين» family game (no real passwords), parent warning. Hook (new line, needs yes): Salma «والغريب ما زال يكتب لي. ماذا أفعل؟» → Noor: next lesson.

## 26 Dec 2026 — Lesson 3.4 approved
- Founder answered «توكل على الله» to the approval question (~05:14); taken as approval of the 3.4 draft as written, including the new Salma line «والغريب ما زال يكتب لي. ماذا أفعل؟». Replaced the old password lesson in the live scripts doc and in `lesson-scripts-L1.md`; 14 slides.
- Next: 3.5 «الغرباء والرسائل الغريبة» (old text still in place) must open from that hook.

## 26 Dec 2026 — Lesson 3.5 approved
- Founder answered «اعتمد وابدا اللى بعده» (~05:20). Replaced the old strangers lesson in the live scripts doc and in `lesson-scripts-L1.md`; 13 slides. It opens from the 3.4 hook (Salma: three new messages from the stranger, not opened, not answered) and resolves the unit's message puzzle: Noor and Salma block and report the sender.
- New kid-facing lines approved with it: opening dialogue, explore question «هل تظن أنه صعب أن نخبر شخصاً بالغاً؟», definitions of «رابط / نحظر / نبلّغ», worked example, 3-hint order activity, detective question «لماذا نخبر شخصاً بالغاً بدل أن نحل الأمر وحدنا؟», the «أخبر أم لا بأس؟» sort task, family cards with the agreed phrase «أحتاج أن أخبرك شيئاً», and the hook to 3.6 (Sawi: «وآدم ما زال يلعب منذ الظهر!» / Adam: «لحظة واحدة فقط!»).
- Stranger messages appear only as a notification, never as written text.
- Next: 3.6 «وقتي أمام الشاشة» (old text) must open from Adam still playing; then 3.7 «أكون لطيفًا» (new).

## 26 Dec 2026 — Lesson 3.6 approved
- Founder answered «اعتمد وتوكل على الله» (~05:24) to the 3.6 draft and to the question about moving the badge. Replaced the old screen-time lesson in the live scripts doc and in `lesson-scripts-L1.md`; 14 slides. It opens from the 3.5 hook (Adam still playing).
- Decision: the Unit 3 badge slide «حارس الأمان الرقمي» with «اطبع شارتك» and the unit summary **move to lesson 3.7** (last lesson of the unit). The project «قواعد بيتنا الرقمية» stays in 3.6 as the family activity and homework.
- New kid-facing lines approved: explore question, «متوازن» definition, worked example (Adam's evening), sort hints, detective question «لماذا نتفق على الوقت قبل أن نبدأ، وليس بعد أن نبدأ؟», third quiz (tired eyes), the «اختر ثلاث بطاقات» task, and the hook (Adam: «لكن لاعباً في اللعبة كتب لي كلمة جارحة. ماذا أفعل؟»; Noor: «هذا ما نتعلمه في الدرس القادم: كيف نكون لطفاء.»). The hurtful word is never written; only a notification «رسالة جديدة في اللعبة».
- Next: 3.7 «أكون لطيفًا» (new), must open from Adam's question and end with the badge, unit summary and a hook to Unit 4.

## 26 Dec 2026 — Lesson 3.7 approved
- Founder answered «اعتمد وابدأ» (~05:27). Added the new lesson 3.7 «أكون لطيفًا» (14 slides) to the live scripts doc and to `lesson-scripts-L1.md`, after 3.6 and before Unit 4. It carries the unit badge slide «حارس الأمان الرقمي», «اطبع شارتك» and the unit summary.
- New kid-facing lines approved: opening dialogue, explore question, «جارحة» definition, the three questions before sending («هل هي لطيفة؟ / هل أقولها له وجهاً لوجه؟ / هل أرضى أن تُكتب لي؟»), what to do on a hurtful word, worked example (Salma's note on a drawing), sort cards, detective question «لماذا نكتب أحياناً على الشاشة كلاماً لا نقوله وجهاً لوجه؟», three quizzes, the «حوّلها إلى كلمة لطيفة» task, the kind-word cards activity, and the Unit 4 hook (Noor: «وغداً نزهة في حديقة الحي. اذهبوا وساعدوا الجيران.» / Sawi: «أنا سأتطوع! سأفعل كل ما يُقال لي بالضبط!»).
- The hurtful word in Adam's game is never written, only a notification.
- Unit 3 intro now says seven lessons. Level-plan row for 3.7 and the Unit 3 rows still to update in the level-plan doc.
- Next: Unit 4 rewrite, starting with the unit intro and 4.1, opening from the Sawi hook.

## 26 Dec 2026 — Lesson 4.1 approved
- Founder answered «اعتمد» (~05:38). Replaced the old lesson in the live scripts doc and in `lesson-scripts-L1.md`; 13 slides. It opens from the 3.7 hook (Sawi volunteers for the picnic) and is the first lesson of «يوم التجهيز».
- New kid-facing lines approved: narrator line moving to the park («في اليوم التالي، اجتمع أهل الحي في الحديقة لتجهيز النزهة.»), explore question, «بالحرف» definition, worked example (washing hands), sandwich hints, detective question «لماذا لا يستطيع الكمبيوتر أن يخمّن ما نقصده؟», third quiz, the water-cup task, and the hook to 4.2 (Adam: «سأجهز نفسي للنزهة بسرعة!» / Sawi: «وانتبه لترتيب خطواتك يا آدم!»).
- Next: 4.2 «الترتيب مهم» (old text, opens with Adam wearing the shoe before the sock).

## 26 Dec 2026 — Lesson 4.2 approved
- Founder answered «اعتمد» (~05:53). Replaced the old lesson in the live scripts doc and in `lesson-scripts-L1.md`; 13 slides. It opens from the 4.1 hook (Adam hurrying, shoe before sock).
- New kid-facing lines approved: explore question «هل فعلت شيئاً بترتيب خاطئ من قبل؟», worked example (up, up, right), detective question «لماذا أصل إلى مكان مختلف إذا غيّرنا ترتيب الأسهم؟», seed-planting quiz, arrow-reading quiz, per-option feedback lines, and the hook to 4.3 (Salma: «سأكتب لساوي قائمة خطوات لتزيين الشجرة بالبالونات.» / Sawi: «حاضر! سأنفذها بالحرف!»).
- The old hand-washing order activity was removed (used in 4.1); the old fading-arrow hint is now hint 3 of 3; grid stage 6 became the independent task.
- Next: 4.3 «الأخطاء ليست نهاية العالم» (old text, opens with Sawi hanging the balloons on the ground).

## 26 Dec 2026 — Lesson 4.3 approved
- Founder answered «توكل على الله» (~05:56). Replaced the old lesson in the live scripts doc and in `lesson-scripts-L1.md`; 13 slides. It opens from the 4.2 hook: Sawi followed Salma's list literally, and Salma admits she wrote the wrong step (the bug is in the list, not in Sawi).
- New kid-facing lines approved: explore question «ماذا تفعل حين تخطئ في رسمة؟», Bug definition line, worked example (fixing an arrow plan), detective question «لماذا نبحث عن الخطوة الخاطئة ولا نمسح كل شيء؟», third quiz, the milk-cup independent task, per-option feedback lines, and the hook to 4.4 (Adam: «بقي الطعام والألعاب ودعوة الجيران.» / Salma: «كل هذا في يوم واحد؟ لا أعرف من أين نبدأ.» / Sawi: «لا تقلقا! عندي فكرة لتقسيم المهمة الكبيرة.»).
- Noor's line «الخطأ ليس فشلاً…» moved from slide 7 to the closing.
- Next: 4.4 «أقسّم المشكلة الكبيرة» (opening edited to continue the 4.3 hook).

## 26 Dec 2026 — Lesson 4.4 approved
- Founder answered «اعتمد» (~05:59). Replaced the old lesson in the live scripts doc and in `lesson-scripts-L1.md`; 13 slides. It opens from the 4.3 hook (Sawi: «عندي فكرة لتقسيم المهمة الكبيرة») with a narrator line and the «تنظيم النزهة» board (opening edit from the blueprint). Last lesson of «يوم التجهيز».
- New kid-facing lines approved: explore question «هل شعرت مرة أن المهمة كبيرة جداً؟», definition «التقسيم: نجعل المهمة الكبيرة أجزاءً صغيرة.», worked example (splitting «الألعاب»), three sort hints, «أكمل شجرة الطعام» task, detective question «لماذا يصبح الحل أسهل حين نقسّم المهمة الكبيرة؟», third quiz, independent sort (حفلة عيد ميلاد / كتابة قصة), per-option feedback lines, and the hook to 4.5 (Salma: «كل شيء جاهز للنزهة غداً صباحاً!» / Adam: «وأنا سأكون أول الواصلين. روتيني جاهز في رأسي!» / Sawi: «سنرى غداً يا آدم!»).
- The old reflection slide moved into the off-screen activity. Off-screen screen title stays «طاولة العشاء» (as on the board).
- Next: 4.5 «روتيني خوارزمية» (opens on the morning of the picnic; ends Unit 4 and Level 1; add the train message from the blocks city).

## 26 Dec 2026 — Lesson 4.5 approved (Unit 4 and Level 1 scripts complete)
- Founder answered «اعتمد» (~06:03). Replaced the old lesson in the live scripts doc and in `lesson-scripts-L1.md`; 14 slides. It opens from the 4.4 hook (Adam: «روتيني جاهز في رأسي!» / Sawi: «سنرى غداً يا آدم!») and is the only lesson of «صباح النزهة».
- Kept as approved on 22 Dec: the three-round «ابنِ روتين صباح ساوي» activity with all its messages (including the sunny-weather success line), both old quizzes, the «خوارزمية يومي» project, the badge slide and the certificate slide.
- New kid-facing lines approved: explore question «هل تلبس شيئاً مختلفاً حين يتغير الجو؟», definitions of «الشرط» and «التكرار», worked example (Salma's night routine), three hints for the routine activity, detective question «لماذا يتغير روتيني حين يتغير الطقس؟», third quiz «أي جملة فيها تكرار؟», independent sort (خطوة عادية / شرط / تكرار), Adam's «ولبست معطفي هذه المرة!», Noor's unit summary, and the train scene (narrator line + a letter with no sender: «ننتظر المستكشفين في مدينة البلوكات. هنا نبني البرامج قطعة قطعة، مثل البلوكات!»). The letter opens only by the child's tap («اقرأ الرسالة»).
- Open: the full train journey after the certificate (decision «World journey») is a separate scene, not designed yet. Level 1 now has 21 lessons, so the code's certificate condition (was 18 lessons) must be reviewed.
- All 21 Level 1 lessons now have approved scripts. Remaining work is on the open list in `status.md`.


## Slide templates and build handoff (26 Dec 2026)
- Founder approved six boards (`T1`..`T6`) as the design of the new slide templates. No per-lesson boards are drawn: Claude Code builds every lesson from its JSON using these templates, starting with lesson 1.2 only, then the founder tries it on the preview before the rest.
- Old boards (`L11-*` etc.) stay as references for the shapes that did not change; they are not updated.
- New props added: `prop_headphones`, `prop_elevator_button`.

## Detective question gets an answer (26 Dec 2026)
- Founder approved a «فكّرتُ!» button on every «سؤال المحقق» slide: after the child presses it Sawi answers in one or two short sentences (21 answers, approved by the founder), then Next enables. Replaces the earlier rule «no answer on screen». Closing slide gets back «أحسنت يا مستكشف!», the star-earned chip, confetti and the two buttons (`T4-Hook`).

## The closing is two slides (26 Dec 2026)
- Founder asked for the purpose of «لماذا يهمني هذا؟» and «في الدرس القادم»: the first ties the lesson to the child's life (why it matters), the second leaves one open question to keep the story connected and curious. No timer, no autoplay.
- Decision: the closing slide is split in two. First `T4-Hook` (celebration: star, praise, star chip), then `T4b-Next` (why card, teaser, the two buttons). In the last lesson of a unit the first one is `T4c-Badge` (badge, «اطبع شارتك»).
- Script rule for Claude Code: the closing lines of each lesson are spread over the two slides. Celebration and story lines (including the badge story in 1.5, 2.4, 3.5, 4.5) go on the first; the «ومن يعرف…» line, the teaser line and the goodbye line go on the second. No new kid-facing text except where noted in the report. Every lesson gets one more slide (the counts in the scripts «خريطة المحطات» lines stay as written until the build updates them).

## Stickers, guest printing and closing-slide wording (26 Dec 2026)
- **Homework stickers table approved and written.** `public.homework_stickers (profile_id, lesson_id, sticker_id, created_at)`, primary key (profile_id, lesson_id): one sticker per child per lesson; picking again replaces it. RLS through `private.owns_profile`; explicit grants (select, insert, update of `sticker_id` only; no delete, rows go with the child or the account); the family export includes it. No text, score or streak is stored. The app, not the database, decides which sticker ids exist (`content/stickers/stickers.json`). The parent presses «حللناه معًا» in the parents' area; the same session serves the child on a trusted device, so that gate is an app rule (parent area), not a database rule.
- **Six stickers drawn** (flat vector, brand colours, white die-cut outline): `star_gold`, `rocket`, `idea_bulb`, `magnifier`, `heart`, `flower`. `T6` shows six in a 3 × 2 grid. Labels (alt text) are new text: نجمة ذهبية، صاروخ، مصباح فكرة، عدسة مكبّرة، قلب، زهرة.
- **Guest-mode printing approved:** empty name line, no certificate ID or QR until accounts exist.
- **Badge slide wording:** «جمعت نجوم الوحدة كلها، وهذه شارتك» (two lines) sits between the star row and the badge name. Not a number, because the stars per unit are 5, 4, 7, 5.
- **Splits in 1.2 approved:** three «‖» splits (Sawi's recall of inputs, Sawi's reply to Adam, Salma's game) are part of the approved text.

## Guest mode, final (26 Dec 2026)
- A guest plays the lessons, keeps progress and stars on the device, and prints the badge and certificate from the device (empty name line, as above).
- A guest never sees the parents' area, the progress dashboard, «حللناه معًا», the homework card or the stickers. Homework, stickers and the dashboard are for family accounts only.
- Founder asked for the homework card on the child's page and a «رجوع» button on the sticker page, built from existing components (no board); to be reviewed on the preview.
