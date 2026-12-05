# Bubble fit: voiced lines that still do not fit their bubble

Regenerated on 5 Dec 2026 on branch `claude/tender-knuth-0zkpo2` (rebased on main after PR #8), from the
overlap test (`tests/e2e/layout.spec.ts`) and a measurement of each failing bubble in the built app
(desktop, 1280×720 stage). Doc: scripts export rev 50.

**The rule** (CLAUDE.md §8, updated 5 Dec): the bubble **body** ends at least 30 px above the top of any
character under it. The hanging «اسمع مرة أخرى» button may sit in that gap but stays at least 8 px clear of
every character's box. (Every button problem the test finds is on a line listed here; none is a problem on its own.)

**Already applied:** off-screen instructions are read along in the panel (no bubble), and Sawi talks from his
260 px plate portrait when his line does not fit above his full-body pose. The lines below still overflow.

## Measured capacity

Bubble chrome (speaker name, padding, tail space) is 83 px. Text never goes below the boards' sizes.

**Column bubble** (explain, question, activity, offscreen, closing slides): fixed at x 900–1256, width 356, top y 110,
text 22 px, line height 40.7 px. About 3.7 words per line on average in the lines below.

| Character in the column | Picture top (y) | Lines that fit |
|---|---|---|
| ساوي, full body (320 px) | 370 | **3** |
| ساوي talking from his plate (260 px), used when his line is longer | 430 | **5** |
| سلمى / آدم (350 px) | 340 | **2** |
| الجدة نور (380 px) | 310 | **2** |

**Scene bubble** (scene and reflection slides): placed in the sky over the speaker, top y 96, text 24 px,
line height 44.4 px, width 360–620 px (the widest that clears the other heads is chosen). About 6.1 words per line in the lines below.

| Speaker's picture top (y) | Typical character | Lines that fit |
|---|---|---|
| 330 | سلمى / آدم standing (350 px) | **2** |
| 296 | الجدة نور standing (380 px) | **1** |

So a Sawi line in the column may run to 5 lines; سلمى / آدم to 2; الجدة نور to 2.
A line must fit in that many lines **as rendered**; word counts are only a guide (long words wrap sooner).
When a line is split into consecutive lines of the same speaker, each part gets its own bubble and must fit on its own.

## Lines that overflow (29)

"Lines now" is the number of text lines the bubble has today; "fit" is the capacity for that character and template.
"Overflow" is how many px the bubble body passes the 30 px clearance line (0 would pass).

| # | Lesson | Slide | Template | Speaker | Words | Lines now / fit | Overflow (px) | Character it reaches | Full line |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 1.1 | s3 | column (explain) | ساوي | 24 | 7 / 5 | 77 | ساوي سعيد | الكمبيوتر آلة تعمل في ثلاث خطوات. أولًا: يستقبل معلومات، وهذه اسمها مُدخَلات. ثانيًا: يفكّر فيها، وهذه اسمها مُعالَجة. ثالثًا: يعطينا النتيجة، وهذه اسمها مُخرَجات. |
| 2 | 1.2 | s3 | column (explain) | ساوي | 23 | 8 / 5 | 118 | ساوي سعيد | المُدخَلات أجزاء تُدخل المعلومات إلى الكمبيوتر. لوحة المفاتيح نكتب بها. الماوس نختار به. الميكروفون يسمع صوتنا. والكاميرا ترى الصور. وشاشة اللمس نلمسها بأصابعنا. |
| 3 | 1.2 | s5 | column (explain) | ساوي | 19 | 6 / 5 | 38 | ساوي سعيد | فكرة ذكية يا آدم! العين والأذن تُدخلان المعلومات، مثل الكاميرا والميكروفون. والفم واليدان تُخرجان الكلام والأفعال، مثل السمّاعة والطابعة. |
| 4 | 1.3 | s8 | scene (reflection) | سلمى | 18 | 3 / 2 | 12 | سلمى تفكّر | انظر إلى أيّ شاشة في بيتك عن قرب، دون أن تلمسها. هل ترى أنها مصنوعة من نقاط صغيرة؟ |
| 5 | 1.4 | s10 | column (unit-closing) | الجدة نور | 11 | 3 / 2 | 36 | الجدة نور فخورة | والآن استرح قليلًا. اخرج والعب، ثم عُد إلينا في الوحدة القادمة. |
| 6 | 2.1 | s2 | column (explain) | ساوي | 26 | 7 / 5 | 77 | ساوي سعيد | عندما تحرّك الماوس، يتحرّك السهم على الشاشة. نقرة واحدة تختار الشيء. نقرتان سريعتان تفتحانه. واضغط واسحب تنقله من مكان إلى مكان. وعلى الهاتف، إصبعك هو الماوس! |
| 7 | 2.1 | s5 | column (explain) | ساوي | 27 | 8 / 5 | 118 | ساوي سعيد | هذه لوحة المفاتيح. المسافة تترك فراغًا بين الكلمات. مفتاح الإدخال ينقلك إلى سطر جديد. مفتاح المسح يمسح الحرف الذي قبل المؤشر. ومفتاح اللغة يبدّل بين العربية والإنجليزية. |
| 8 | 2.2 | s5 | column (activity) | آدم | 10 | 3 / 2 | 5 | آدم يشير | ساوي يحبّ اللغتين! اضغط مفتاح اللغة، ثم اكتب كلمة Hello. |
| 9 | 2.2 | s6 | scene (scene) | الجدة نور | 22 | 3 / 1 | 47 | الجدة نور تشرح | لا يا آدم. العنوان ورقم الهاتف واسم المدرسة معلومات خاصة. لا نكتبها في أيّ مكان على الكمبيوتر أو الإنترنت إلّا مع والدينا. |
| 10 | 2.3 | s2 | column (explain) | ساوي | 27 | 7 / 5 | 77 | ساوي سعيد | كلّ رسمة أو صورة أو كتابة اسمها ملف، مثل الورقة. والمجلد مثل الدرج، نضع فيه الملفات المتشابهة. ونعطي كلّ ملف اسمًا واضحًا، مثل «بطاقة ساوي»، لا «123». |
| 11 | 2.3 | s6 | column (activity) | سلمى | 10 | 3 / 2 | 6 | سلمى قلقة | يا إلهي! حذفت رسمة الوردة بالخطأ. هل تساعدني في استرجاعها؟ |
| 12 | 2.4 | s2 | column (explain) | ساوي | 27 | 7 / 5 | 77 | ساوي سعيد | الفرشاة نرسم بها. الممحاة نمسح بها جزءًا صغيرًا. دلو التلوين يملأ مساحة كاملة بلون. والأشكال ترسم دائرة أو مربعًا بسهولة. أمّا زرّ التراجع فيلغي آخر خطوة فعلناها. |
| 13 | 2.4 | s6 | column (activity) | ساوي | 11 | 3 / 2 | 5 | سلمى فرحانة | اضغط «احفظ». سمِّ بطاقتك اسمًا واضحًا، وضعها في مجلد «بطاقة الترحيب». |
| 14 | 3.1 | s1 | scene (scene) | الجدة نور | 16 | 2 / 1 | 2 | الجدة نور ترحّب | أحسنتِ أنكِ جئتِ إليّ يا سلمى. قبل أن نعرف ماذا نفعل، دعونا نفهم كيف تسافر الرسائل. |
| 15 | 3.1 | s2 | column (explain) | ساوي | 23 | 6 / 5 | 37 | ساوي سعيد | الإنترنت شبكة كبيرة جدًا، تربط ملايين الأجهزة في العالم. عندما ترسل رسالة أو صورة، تسافر عبر هذه الشبكة حتى تصل إلى جهاز آخر. |
| 16 | 3.1 | s3 | column (explain) | الجدة نور | 20 | 5 / 2 | 116 | الجدة نور تشرح | وهنا السرّ المهم: الرسالة بعد أن تسافر، قد ينسخها الآخرون ويرسلونها لغيرهم. لذلك نفكّر جيدًا قبل أن نرسل أيّ شيء. |
| 17 | 3.1 | s9 | column (closing) | سلمى | 8 | 3 / 2 | 6 | سلمى تفكّر | فهمت كيف وصلتني الرسالة. لكن ماذا أفعل الآن؟ |
| 18 | 3.2 | s1 | scene (scene) | الجدة نور | 8 | 2 / 1 | 2 | الجدة نور تشرح | توقّفا لحظة. هذه معلومات خاصة. تعالا أشرح لكما. |
| 19 | 3.2 | s2 | column (explain) | الجدة نور | 34 | 10 / 2 | 319 | الجدة نور تشرح | بعض المعلومات مثل كنز في صندوق مقفل. لا نعطيها لأحد على الإنترنت إلّا بإذن والدينا: الاسم الكامل، والعنوان، والمدرسة، ورقم الهاتف، والصور، والمكان الذي نحن فيه. أمّا لوننا المفضّل ولعبتنا المفضّلة، فلا بأس بمشاركتها. |
| 20 | 3.2 | s7 | scene (reflection) | سلمى | 18 | 3 / 2 | 12 | سلمى تفكّر | فكّر: هل شاركت يومًا معلومة خاصة دون أن تنتبه؟ إن حدث، أخبر أهلك. لن يلومك أحد، بل سيساعدونك. |
| 21 | 3.2 | s9 | column (closing) | الجدة نور | 11 | 3 / 2 | 36 | الجدة نور ترحّب | قرار حكيم. وفي الدرس القادم نتعلّم كيف نصنع قفلًا قويًا لحساباتنا. |
| 22 | 3.3 | s1 | scene (scene) | الجدة نور | 10 | 2 / 1 | 2 | الجدة نور تشرح | وسهلة أيضًا على أيّ شخص يريد أن يخمّنها يا آدم. |
| 23 | 3.3 | s3 | column (explain) | الجدة نور | 30 | 8 / 2 | 238 | الجدة نور تشرح | كلمة السرّ القوية طويلة، وليست اسمك ولا تاريخ ميلادك. وفكرة جميلة: جملة من كلمات عشوائية مضحكة، مثل: قطّة تأكل موزًا تحت المطر. يسهل تذكّرها ويصعب تخمينها. اختاروها دائمًا مع والديكم. |
| 24 | 3.4 | s2 | column (explain) | الجدة نور | 40 | 8 / 2 | 238 | الجدة نور تشرح | إذا وصلتك رسالة من شخص لا تعرفه، أو طلب صداقة غريب، أو رابط يقول لك اضغط هنا، أو رأيت شيئًا أخافك: أولًا، أتوقّف. ثانيًا، لا أردّ ولا أضغط على شيء. ثالثًا، أخبر شخصًا بالغًا أثق به، مثل أمّي أو أبي. |
| 25 | 3.5 | s1 | scene (scene) | آدم | 11 | 2 / 1 | 2 | الجدة نور | لا أعرف... منذ الظهر تقريبًا. عيناي متعبتان، ولم ألعب الكرة اليوم. |
| 26 | 3.5 | s2 | column (explain) | الجدة نور | 21 | 5 / 2 | 116 | الجدة نور تشرح | الشاشة ليست شيئًا سيئًا. نتعلّم بها، ونصنع بها أشياء جميلة، ونكلم من نحب. لكن مثل الحلوى: القليل منها جميل، والكثير يتعبنا. |
| 27 | 3.5 | s3 | column (explain) | ساوي | 21 | 6 / 5 | 37 | ساوي سعيد | جسمك وعقلك يحتاجان أشياء كثيرة: نومًا كافيًا، وحركة ولعبًا، ووقتًا مع أسرتك وأصدقائك. والشاشة جزء من يومك، لكنها ليست كلّ يومك. |
| 28 | 3.5 | s5 | column (explain) | الجدة نور | 25 | 6 / 2 | 157 | الجدة نور تشرح | أفضل طريقة هي أن تتّفق الأسرة كلّها على قواعد، الكبار والصغار معًا. ومن أهمها: نتّفق على وقت الشاشة قبل أن نبدأ، لا بعد أن نبدأ. |
| 29 | 3.5 | s9 | column (unit-closing) | الجدة نور | 18 | 5 / 2 | 117 | الجدة نور فخورة | أنت الآن تعرف كيف تسافر الرسائل، وكيف تحمي معلوماتك وكلمات سرّك، وماذا تفعل مع الغرباء، وكيف توازن يومك. |

## Notes

- Four scene bubbles over الجدة نور (3.1 s1, 3.2 s1, 3.3 s1 are hers; 3.5 s1 is آدم's line passing over her) wrap to 2 lines and miss by only 2 px: two lines need
  298 px of the 296 px above her head (1.96 lines fit). Splitting them is one fix; they are listed so you can decide.
- Sawi rows (character «ساوي سعيد», top 430) are already in his plate; they still need more than 5 lines.
- Nothing was changed to make lines fit: no smaller text, no scrolling, no splitting or shortening of any line.
