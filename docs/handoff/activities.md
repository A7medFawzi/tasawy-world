# Activities and slide behaviour — Level 1

How each slide type and activity must behave. Read this together with CLAUDE.md §7 (content model), §8 (design system and the reveal sequence) and the reference boards listed for each type (`design/screens/<page>/<id>.webp`, source in `design/source/<id>.dc.html`).

Lesson text, options, feedback and parent notes come from `docs/handoff/lesson-scripts-L1.md`. Never take kid-facing text from this file or from the designs when the scripts say something different; flag the difference to the founder.

---

## 0. Rules that apply to every slide

**Layout.** Stage is 1280×720, scaled to fit. Fixed zones:
- top bar y 22–78;
- content panel x 40–876, y 110–590;
- character column x 900–1256;
- footer y 628–690, with the Next button bottom-left.

Character feet sit on y 690. Sawi is 320px tall, kids 350px. Expression portraits use the round 260px plate. Full rules: CLAUDE.md §8.

**Top bar.** It holds:
- the exit (×) button;
- a pill with «الدرس» plus the lesson number, then the lesson title;
- the progress dots, where the current slide is a long pill.

Wrap the lesson number in LTR isolates (`⁦٢-١⁩`) so it never flips.

**Bubble.**
- **Header:** the speaker's coloured dot and name, plus a sentence counter («١ من ٣») *inside the header*.
- **Replay:** the orange «اسمع مرة أخرى» button hangs from the bubble's bottom edge.
- **Tail:** points to the speaker.
- **Clearance:** stay ≥ 30px from any character's head.

**Reveal sequence.** CLAUDE.md §8, «Reveal sequence», founder approved. Reference board: `samples/Seq-Quiz` (interactive). In short:
1. Background.
2. Character enters.
3. The bubble is read with the word highlight.
4. The panel appears and its items stagger in.
5. Input opens.
6. Next enables only when the completion rule is met.

**Sound and celebration.** Reference board: `lesson-1-1/L11-Celebrate` (interactive).
- **Correct answer:** short chime and confetti from the chosen card; Sawi jumps.
- **Wrong answer:** the card shakes, with **no** error sound. Sawi switches to `sawi_encourage`.
- **Lesson end:** a bigger celebration plays automatically on the closing slide.
- **Global sound toggle:** mutes all effects. Effects are generated in the browser (WebAudio), with no audio files.
- **Reduced motion:** turns off all movement and confetti.

**Feedback colours.** Option B was approved; tokens are in CLAUDE.md §8.
- Correct = green #16A36F on #E6F7EF with a ✓ icon.
- Try again = soft red #E5534B on #FDECEC with a ↻ icon.
- Colour is never the only signal.

**Next button.** Purple pill, bottom-left. Disabled (grey) until the slide's completion rule is met; see the table below.

---

## 1. Slide templates

| Template | What it shows | Completion rule | Reference |
|---|---|---|---|
| `scene` (info with characters) | Background + characters + bubble(s) | Last line finished (or replay skipped by tapping Next after the line) | L11-01, L14-01, L31-01 |
| `explain` (info with panel) | Panel with diagram/cards + character column + bubble | Last line finished; panel parts appear one per narrated sentence | L11-03, L12-03, L31-02, L45-02 |
| `question` (quiz) | Panel with question + options; feedback card replaces the bubble | Correct option chosen (or any option when `explore: true`) | L11-06 (correct state), L11-07 (try-again state) |
| `reflection` | Question panel + character, no input stored | Line finished | L11-08, L31-07 |
| `offscreen` | Numbered steps + «ملاحظة للأهل» strip | Line finished | L11-09, L21-09 |
| `closing` | Star card «أحسنت يا مستكشف!» + star earned chip + «العودة إلى الخريطة» / «الدرس التالي» | Always | L11-10, L21-10 |
| `unit-closing` | Badge card «حصلت على شارة …» + «اطبع شارتك» + «الوحدة التالية» | Always | L14-11, L24-10, L35-09 |
| `level-closing` | Certificate preview (design B scaled) + Noor + print + share hint | Always | L45-09 |

**Quiz states.** Every quiz has both a correct state and a try-again state. The designs show one quiz in each state: odd/even pairs such as L31-05 and L31-06. Build both states for every quiz.

**Option feedback.** Wrong-option feedback is per option (lesson JSON `options[i].feedback`). The kid can try again. Once the answer is correct, earlier wrong options fade to 50%.

**Explore questions.** `explore: true` has no wrong answer (e.g. L11-02 «لا توجد إجابة خاطئة!»). Any choice gets Sawi's acknowledgement, and the answer is not scored.

---

## 2. Activity types used in Level 1

For each type: what the kid does, what counts as done, how errors behave, and where it appears. Lines marked **(proposed)** are design-time proposals not written in the scripts: implement them, but list them for the founder to confirm.

### `sort` — drag cards into buckets
- **Interaction:**
  - Cards sit in a tray under 2–3 dashed drop zones, each with a title and a colour.
  - Drag the cards, or tap a card then tap a zone (required for touch and keyboard).
  - Placed cards snap into the zone with a ✓.
- **Wrong drop (proposed):** the card shakes and returns to the tray, Sawi gives the per-card hint, and there is no error sound.
- **Done (proposed):** all cards placed correctly.
- **Appears in:**
  - L11-05 devices with or without a computer;
  - L12-06 inputs/outputs;
  - L14-07 processor/storage;
  - L21-04 drag the shape to its shadow;
  - L21-06 key → job;
  - L32-04 private/public;
  - L33-04 strong lock;
  - L35-04 balanced day (with live donut chart);
  - L44-03 task tree.
- **Special cases:**
  - L35-04's donut must not be clipped; it updates as cards are placed.
  - L44-03 places sub-tasks under parent tasks in a tree; node labels are block-level.

### `order` — arrange cards in sequence
- **Interaction:** numbered empty slots plus shuffled cards. Drag, or tap then tap a slot. When the script asks for it, Sawi acts the order out step by step after the kid confirms (scripts appendix: «تنفيذ ساوي للترتيب في رسوم متحركة عند الحاجة»).
- **Wrong order (proposed):** the run stops at the first wrong step, that card is highlighted and Sawi explains.
- **Done:** correct order run once.
- **Appears in:** L31-04 message journey, L41-03 sandwich robot, L42-05 hand washing.
- **L41 props:** the bread and cheese in L41-01 are placed exactly as the founder positioned them (see the source file).

### `bits` — 5×5 drawing with 0/1
- **Interaction:** tapping a cell toggles 0↔1 (gold = 1). A legend shows 0 and 1.
- **Done (proposed):** at least one cell set, then Next. No right answer.
- **Appears in:** L13-05. The related read-the-code quiz is L13-06.

### `click` — bubble popping
- **Interaction:** bubbles appear one at a time. A single click/tap pops one, and the progress dots fill. **No timer**, and nothing moves away from the cursor.
- **Done:** all bubbles popped.
- **Appears in:** L21-03.

### `typing` — on-screen keyboard that highlights the next key
- **Interaction:**
  - Show the target word or sentence and the letter slots.
  - The next key glows gold on the on-screen keyboard.
  - The physical keyboard also works.
  - A wrong key gives a gentle shake of the slot, with no sound.
- **Language switch:** L22-05 teaches the language key (ع ↔ EN) and switches the keyboard layout.
- **Privacy:** nothing typed is stored or sent (CLAUDE.md §3.6).
- **Done:** target typed.
- **Appears in:** L22-03 name, L22-04 sentence, L22-05 language switch.

### `files` — mini desktop
- **Interaction:** folders with names and colours, files with icons. Drag a file into a folder. «+ مجلد جديد» creates a folder, which the kid names with the on-screen keyboard. A recycle bin has «استرجاع» (restore).
- **Done (per task):**
  - L23-04: all files in the right folders.
  - L23-05: folder created and the file moved in.
  - L23-06: the file restored from the bin.
  - L24-06: the drawing saved with a clear name into a folder.
- **Appears in:** L23-04, L23-05, L23-06, L24-06.

### `canvas` — drawing
- **Tools:** brush, eraser, bucket fill, shapes and undo, in a vertical toolbar at the panel's edge. The undo icon is the circular-arrow design in L24-02/03.
- **Undo:** steps back one action at a time.
- **Card templates:** L24-05 is the unit project «بطاقة الترحيب»: a framed card with «أهلًا بك يا ساوي في حيّ المستكشفين!» and «من: <display name>».
- **Saving:** saved creations go to the family account only (rule 13).
- **Done:**
  - L24-03: undo used.
  - L24-04: the three mini tasks ticked.
  - L24-05: «انتهيت».
- **Appears in:** L24-03, L24-04, L24-05.

### `grid` — arrow program on a 5×5 grid
- **Interaction:**
  - The grid is LTR: Sawi's avatar is on one cell, the star on the target cell, and tree obstacles are drawn with an SVG.
  - The kid adds arrow cards (↑ ↓ ← →) to a program bar, then taps «تشغيل».
  - Sawi moves cell by cell.
  - If Sawi hits an obstacle or leaves the grid, he stops on the bad cell, which is marked, and Sawi says what went wrong.
- **Done:** reaches the star. The scripts also mention stages, obstacles and keys («بمراحل وعقبات ومفاتيح»); the designs show one stage with tree obstacles. The 6 stages of 4.2 and the 3 plans of 4.3 are laid out in `docs/handoff/grid-stages.md`.
- **Appears in:** L42-04. The direction explainer is L42-03.

### `debug` — find and fix the wrong step
- **Interaction:** steps run one by one with a highlight. The kid taps the step that caused the problem, then picks the fix.
- **Done (proposed):** bug fixed and a re-run succeeds.
- **Appears in:** L43-03 decoration mistake, L43-04 fix Sawi's plan.
- **Tone:** L43-07 carries the lesson message, Noor's quote «ومن لا يخطئ أبدًا، لا يتعلّم أبدًا.».

### `routine` — routine from step / condition / repeat cards
- **Card kinds:**
  - **Step cards:** blue (as in L45-04), with a «شغّل» run button under the routine.
  - **Condition cards:** orange chip, «يسأل: هل…؟», e.g. «هل الجو بارد؟ ألبس معطفي».
  - **Repeat cards:** mint #E3F6F2 / #2BB3A3, «يسأل: كم مرة؟», e.g. «أفرّش أسناني ٣ مرات».
- **Legend:** «شرط: هل؟» and «تكرار: كم مرة؟». Keep condition and repetition visually distinct everywhere (L45-02, L45-03 and the CONTRAST strip in L45-03).
- **Three rounds (founder decision, 21 Dec 2026).** One activity, three short rounds on the same screen. Each round adds one kind of card; what the child built stays in place.
  - **Round strip** under the panel title: «١ · الخطوات», «٢ · الشرط», «٣ · التكرار». Current = purple; finished = green with ✓; later = lilac.
  - **Round 1 (L45-04):** step cards only, no weather toggle. Done: a run without errors (Wake first, Exit last).
  - **Round 2 (L45-04a):** the condition card appears; the weather toggle appears. The condition goes before «أخرج إلى النزهة». Done: the child has run the routine in both weathers. «الجولة التالية» opens then.
  - **Round 3 (L45-04b cold, L45-04c sunny):** the repeat card appears (between waking and leaving). Done: a run without errors; the main Next opens.
  - **During the run of round 3 (L45-04d):** Sawi shows `sawi_stretch` (founder's image, arms up) once per repetition, three times; the repeat card gets a teal halo and a counter badge «٢ من ٣». After the run he returns to `sawi_coat` or `sawi_light` according to the weather.
  - Between rounds the activity button «الجولة التالية» replaces Next; the main Next stays disabled until round 3 is done.
- **Weather toggle:** it shows that the condition card runs only when its answer is «نعم». After a run Sawi stands full-body in the column in place of the plate portrait and changes with the weather:
  - **Cold:** `sawi_coat`; the condition card gets a green check and an orange halo.
  - **Sunny:** `sawi_light`; the condition card is dimmed to 42% and struck through.
  - Toggling the weather after a run updates Sawi, the card state and the line.
- **Guidance tips** (the «إرشاد» rows in «نصوص الشاشة») keep working in every round.
- **Done:** round 3 finished.
- **Appears in:** L45-04, L45-04a, L45-04b, L45-04c.

### `builder` — build a funny pass-sentence (new, lesson 3.3)
- **Layout (L33-05):** panel with the title, a sentence strip on top (dashed gold) that fills as words are picked, five rows of four cards (animal, verb, thing, place, number or symbol; row label on the inline-start side), and a lock meter column at the inline-end of the panel: a lock icon over five segments that fill green from the bottom, one per row, with «٤/٥» under them. The number or symbol is added at the end of the sentence.
- **Interaction:** one pick per row; tapping another card in the same row swaps the pick. Picked card: purple with white text; the other cards in that row dim to 60%. Any order of rows is accepted.
- **Done:** all five rows picked; then Sawi's completion line plays. There is no wrong answer.
- **Privacy:** the built sentence is not saved or sent (CLAUDE.md §3 rule 6).
- **Appears in:** L33-05.

### `info` with a mini chat (safety lessons)
- **Interaction:** L34-04 to L34-06 (and L33-08) are scenario quizzes over a chat-message card. The card sits inside the panel and never overlaps a character.
- **Reassurance:** after the scenarios, L34-03 «لن تُلام» states that the child will not be blamed for telling a parent.

---

## 3. Map, badges, stars, certificate

**Level map (`map-l1/Map-L1`).**
- **Layout:** 18 stations on one winding road with four lanes. Units, in order:
  - Unit 1, «بوّابة الحيّ» (4 lessons);
  - Unit 2, «بيت سلمى» (4);
  - Unit 3, «بيت الجدّة نور» (5);
  - Unit 4, «الحديقة» (5).
- **Station states:**
  - done = gold star;
  - current = purple circle with the number, with Sawi standing beside it;
  - locked = lock.
- **Unit badges:** a shield at each bend is the unit badge.
- **Signs:** unit names are written in code on the wooden signs; they are not part of the image.
- **Avatar:** the top bar shows the child's avatar.

**Offline play (build step 4; boards `Off-1`, `Off-2`, `Off-3`, status DRAFT until the founder approves).**
- **Entry (`Off-1`):** a pill «العب بدون إنترنت» with a cloud-download icon, in the map's top bar beside «ركن الأهل». It opens the dialog.
- **Dialog (`Off-2`):** one row per unit, in map order. Row states:
  - ready = green check and «جاهزة بدون إنترنت»;
  - downloading = «جارٍ التحميل…» with a progress bar;
  - not downloaded = purple button «حمّل».
  Close with the round «إغلاق» button. No sizes or percentages are shown until we measure real sizes.
- **Lost connection inside a lesson that is not downloaded (`Off-3`):** a calm panel with a cloud-off icon, title «لا يوجد إنترنت الآن», one line and the button «العودة إلى الخريطة». Sawi's round plate (`sawi_think`) with a short reassuring bubble. Never shows an error code or a warning colour.
- **Downloaded lessons:** when the connection drops inside a downloaded lesson, show nothing; the lesson simply continues. Guest progress keeps saving on the device.
- **Nothing here sends child data.** Download only stores lesson files on the device.
- **Install card, parents' area only (`Inst-1`, `Inst-2`, DRAFT):**
  - Never shown to children; it sits under the weekly activity card on «أطفالي».
  - **Android / Chrome:** a white card with the app icon, a title and one line. Buttons: «تثبيت» (calls the browser's install prompt) and «لاحقًا» (hides the card; remember the choice on the device only).
  - **iPhone / iPad (no install prompt):** the same card, but the main button reads «كيف أثبّت؟» and opens a dialog (`Inst-2`) with three steps and a «فهمت» button.
  - Hide the card when the app already runs installed (display-mode standalone).
  - **Where the card shows:** «تثبيت» where the browser fires `beforeinstallprompt` (Chrome, Edge, Samsung Internet, Opera; Android and desktop); «كيف أثبّت؟» only on iPhone and iPad; hidden everywhere else (Safari on Mac, Firefox) with no notice.
  - **Permanent pointer:** a small card «تثبيت التطبيق» at the bottom of the account settings page (`Parents-7-Account`): «للتثبيت، افتح عالم تساوي من Chrome أو Edge، أو من الآيفون والآيباد.» Shown to everyone, so a parent can find it without the banner.
- **App icon (`Icon-1`, DRAFT):** the logomark unchanged on a soft cream-to-lilac square. The mark is 56% of the width so it stays inside the maskable safe zone. Files, ready to use, in `public/art/brand/app-icon/`: `icon-512.png`, `icon-192.png`, `maskable-512.png` (same artwork, for the manifest's `purpose: "maskable"`), `apple-touch-icon.png` (180). The home-screen name is «عالم تساوي».

**Level closing without a certificate (`L45-09b`, DRAFT; founder decision, 21 Dec).** In guest mode, 4.5 slide 9 shows the certificate (`L45-09`) only when all 18 Level 1 lessons are completed on this device. Otherwise it shows `L45-09b`: a panel «شهادتك تنتظرك» with one line and the four unit badges (earned ones in colour, unearned greyed with «لم تُكتسب بعد» in the alt text), Noor's short line, and only «العودة إلى الخريطة». No print or share buttons.

**Stars and badges.**
- **Stars:** one star per lesson.
- **Badges:** one badge per unit:
  - Unit 1: «مستكشف الكمبيوتر» (`badge_explorer`);
  - Unit 2: «مستخدم ماهر» (`badge_skilled_user`);
  - Unit 3: «حارس الأمان الرقمي» (`badge_guardian`);
  - Unit 4: «مفكّر الخطوات» (`badge_steps`).
- **No engagement mechanics:** no streaks, leaderboards or comparisons.
- **Printable badge sheet (added 4 Dec 2026, founder request).** «اطبع شارتك» must print a dedicated A4 portrait sheet, never the slide itself. Design: `badges/Badge-U1` … `Badge-U4` (905×1280 design size = A4 portrait). The sheet has:
  - the horizontal logo;
  - a unit pill «المستوى الأول · الوحدة ١ · بوّابة الحيّ», in the unit's colour;
  - the badge large, over sun rays;
  - «حصلت على شارة» and the badge name in the unit's colour;
  - «بطل هذه الشارة» and the child's **display name** (the certificate name is only for certificates);
  - the unit's description sentence;
  - a row of the four Level 1 badges, with those not yet earned greyed;
  - the date earned, and «الشارة ١ من ٤ في رحلة «حيّ المستكشفين»».
- **Badge sheet styling.** Unit colours: U1 #C45700 on #FFF1E6, U2 #1D5FB4 on #E9F3FF, U3 #0E7A55 on #E6F7EF, U4 #6D2EC1 on #EDE6F9. Print with `@page { size: A4 portrait; margin: 0 }`, and render the sheet in a print-only container so that nothing from the lesson UI prints.
- **Unit 4 description (founder approved 4 Dec 2026):** «تكتب الخطوات بالترتيب، وتجد الأخطاء وتصلحها، وتستخدم الشرط والتكرار.» Units 1–3 use the sentence already on their unit-closing slide.

**Level certificate.**
- **Design:** B, approved (`certificate/Cert-B`), A4 landscape at a 1280×905 design size.
- **Fixed text:**
  - Pill: «المستوى الأول · حيّ المستكشفين».
  - Title: «شهادة إتمام».
  - Intro: «تفخر منصّة عالم تساوي بأن تمنح هذه الشهادة إلى».
  - Below that: the printed name.
  - Reason: «تقديرًا لإتمام رحلة «حيّ المستكشفين» بنجاح، وإتقان ١٨ درسًا في فهم مكوّنات الكمبيوتر وطريقة عمله، وحماية المعلومات الخاصة على الإنترنت، وحلّ المشكلات بالتفكير المنطقي خطوةً بخطوة.»
  - Gold-framed tag: «مستكشف رقمي صغير… وخطوة كبيرة نحو المستقبل».
- **Footer, right to left:**
  1. QR, plus «رقم الشهادة», the ID in monospace, and «امسح الرمز للتحقّق من أصالة الشهادة».
  2. Date line «تاريخ الإتمام».
  3. Seal.
- **Side band:**
  - the vertical logo on a white card, unchanged;
  - «الشارات الأربع» in a gold pill, with the four badges in a 2×2 grid;
  - «عالم تساوي · تعلّم رقمي آمن للأطفال».
  - A grey logomark watermark at 4.5% opacity.
- **Guest-mode certificate (`Cert-Guest`).** Guests have no child profile and no server record, so the verified certificate is not issued.
  - Same design as B, but: no printed name (a blank line with «اكتب اسم الطفل هنا» for the parent to write by hand); no QR and no «رقم الشهادة»; in their place a note «شهادة تذكارية» with «للحصول على شهادة موثّقة برمز تحقّق، أنشئوا حسابًا عائليًا.» (parent-facing wording, to be reviewed).
  - Nothing is collected or stored to print it. The completion date comes from the device.
  - When an account is created the child can get the verified certificate (design B).
- **Kid screen (L45-09):**
  - The same certificate, scaled.
  - Noor says «مبروك يا بطل! أنت الآن مستكشف رقمي حقيقي!».
  - Buttons: «اطبع شهادتك» and «العودة إلى الخريطة».
  - The hint «★ اعرضها على أسرتك وأصدقائك».
  - **No share button for kids.**

**Parents' certificate page (`parents/Parents-5-Certificates`).**
- **Level tabs:** levels not yet completed are locked.
- **Actions:**
  - print;
  - download PDF;
  - download image;
  - share, via the OS share sheet from the parent's own device («المشاركة تتمّ من جهازك أنت، ولا ننشر شيئًا نيابةً عنك»);
  - copy the verification link.
- **Name controls:** edit the certificate name, and toggle «إظهار الاسم عند التحقّق».

**Verification page (`certificate/Verify-1/2/3`, mobile 390×844).**
- **Public, no login.** It shows:
  - valid (name, level, date, ID, a scaled image of the certificate as issued);
  - valid with the name hidden (no image, plus a note);
  - not found (an ID input, «تحقّق», and «لماذا قد يحدث هذا؟»).
- **Never shown:** school, age, grade or avatar.
- **Records:** server-signed, so a copied or AI-generated image fails. Data model: CLAUDE.md §10 `certificates`.

---

## 4. Accounts, login, parents

**Sign-up, 4 steps (`signup/*`).**
1. **Family account:**
   - required: full name, email, password, country;
   - optional: city, and WhatsApp with its own opt-in.
2. **Guardian consent:**
   - «ما نحفظه» vs «ما لا نجمعه أبدًا»;
   - three required checks: guardian 18+; the privacy policy; the certificate name is printed and visible on verification, plus export/delete rights.
   - Record the consent type, policy version and timestamp.
3. **Add a child:**
   - display name (real name or nickname);
   - age in years, required;
   - grade, required (for content improvement and statistics);
   - school, optional typeahead with admin review of new names;
   - «أريد اسمًا مختلفًا على الشهادة», which reveals «الاسم على الشهادة»;
   - an avatar picker in the side panel: 6 avatars «للصغار» / 6 «للأكبر سنًّا».
   - The age band (٦–٨ / ٩–١٢) comes from the age.
4. **Choose the secret code together:**
   - type: pictures (3 pictures in order, suggested for 6–8) or digits (suggested for 9–12).

**Child login (`login/*`).**
- **Where:** only on a device where a parent is signed in.
- **Screens:** pick the child (avatar plus display name), then the picture PIN or number PIN. «ضيف» = guest mode, with progress on the device only.
- **Failed attempts:** after the 5th wrong attempt, wait 30 s, then 1 min, then 5 min (`Login-4-Wait`).
  - The screen shows «اطلب المساعدة من أهلك».
  - No error sound and no red on this screen.
  - The parent can unlock the child or reset the code from the parents' area.

**Parents' area (`parents/*`).** Calmer theme, deep-purple primary.
- **Gate:** a grown-up check (simple arithmetic) or the optional 4-digit parent code.
- **Pages:**
  - أطفالي (home);
  - child settings;
  - privacy and data: consent log, export, delete account;
  - certificates;
  - أنشطة بلا شاشة: a weekly suggested activity based on the last finished lesson, plus one card per unit, with «جرّبناه؟»;
  - account settings.
- **Account settings:**
  - account data;
  - security: grown-up check, parent code, signed-in devices / «خروج من الكلّ»;
  - contact: weekly email summary, level-completion notice, WhatsApp;
  - learning time: break reminder «بعد ٢٠ دقيقة / بعد ٣٠ دقيقة / إيقاف».
- **Never shown:** anything the child typed, sibling comparisons, streaks or rankings.

**Phone layout of sign-up and the parents' area (`signup-m/*`, `parents-m/*`, 390 px wide, portrait; DRAFT).**
- **Texts:** exactly those of the desktop boards. No new copy. Boards taller than 844 px are a scrolling page: the header sits at the top and the bottom bar (tab bar or footer) at the end of the board, and both stay fixed on a real phone.
- **Sign-up:** one column. A stepper under the header: finished steps are green checks, the current step shows its number and name, the next ones show numbers only. The primary button and «رجوع» (step 1: «لديك حساب؟ سجّل الدخول») live in a fixed footer. The welcome line with Sawi (step 1) and the «أمان أطفالك أولًا» card (step 2) sit at the top of the page instead of in a side panel. Step 3 shows the avatar preview and picker first; the school field stays closed as on desktop. Step 4 uses a 3×3 picture grid and shows the three chosen pictures below it.
- **Parents' area:** the sidebar becomes a bottom tab bar with four tabs: أطفالي، أنشطة بلا شاشة، الخصوصية، إعدادات الحساب. The «العودة للأطفال» button is dropped because the first tab does that. Child pages (settings, certificates) show a back arrow and the breadcrumb in the top bar, with «أطفالي» still active. The gate has no tab bar.
- **One addition to flag:** child settings (`M-Parents-3-Child`) has a row «الشهادات» that opens the certificates page. The desktop board has no visible entry to it; the word is the page title.
- **Not designed:** tablet widths and the child login on phones (those boards use the lesson stage and scale like lessons).

**Account states and confirmations (`auth-m/*`, `M-Signup-1-Errors`, `M-Parents-3-Locked`, `Login-5-NoParent`; phone layout, DRAFT).**
- **Parent sign-in (`A-Signin`):** email and password. The checkbox «هذا جهاز العائلة، ويمكن لأطفالي الدخول منه.» marks the device as trusted (CLAUDE.md §3.8); unchecked, the parent is signed in but child login is not offered on this device. A wrong email or password shows one generic message and never says which of the two was wrong.
- **Forgot password:** `A-Forgot` asks for the email; `A-Forgot-Sent` is shown for any email, registered or not, so it never reveals who has an account. `A-Reset` and `A-Reset-Error` set the new password; after saving, show «تم تغيير كلمة المرور.» and return to sign-in.
- **Sign-up errors (`M-Signup-1-Errors`):** the message sits under its field with a red border and an icon; fields are checked when the parent leaves them and again on «التالي». The «email already registered» message points to sign-in.
- **Signup closed (`A-Closed`):** shown on `/signup`, `/login` and `/parents` while `NEXT_PUBLIC_SIGNUP_ENABLED` is false (CLAUDE.md §3.11). The install card keeps working.
- **Confirmations (bottom sheets on a phone, centered dialogs on desktop):** deleting a child and deleting the account both ask for the parent's password; sign-out-everywhere asks once. **Decision to confirm:** deleting the account also deletes the certificates' records, so a certificate checked afterwards shows as not found; the account-deletion sheet says so.
- **Guest progress transfer (`D-Transfer`, `D-Transfer-Done`):** offered once after the parent signs in on a device that holds guest progress, and from child settings through «انقل تقدّم الجهاز». The parent picks the child; the best result per lesson is kept; the device copy is erased only when the parent chooses «امسحه من هذا الجهاز».
- **Locked child (`M-Parents-3-Locked`):** after five wrong PIN attempts the child's settings show the break notice and «فكّ القفل», which clears the lock.
- **Child screen without a parent account on the device (`Login-5-NoParent`):** one panel and Sawi, one button «العب كضيف» that opens guest mode. No error colour.
- **Texts:** all in the screen-texts table. Rows marked «لم تُرسم» are texts for states that were not drawn.

**Off-screen activities content.** The four unit activities and the weekly «روتين الصباح بالبطاقات» on `Parents-6-Offline` were proposed during design and **are not yet in the lesson scripts**. Treat their text as `TODO(content)` until the founder adds them to the scripts doc.
