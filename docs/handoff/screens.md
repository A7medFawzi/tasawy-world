# Screens map

Every design board, grouped by canvas page, in canvas order. For each board:
- **Image:** `design/screens/<page>/<id>.webp` (rendered final state).
- **Source:** `design/source/<id>.dc.html` — the design file (HTML + inline styles). Use it for exact sizes, colours, spacing and copy. It is a design reference, **not** production code: rebuild with the real components and lesson JSON.
- Text on a board is the approved copy at the time of export, but `docs/handoff/lesson-scripts-L1.md` is the source of truth for lesson text. If they differ, flag it to the founder.
- Founder notes on the canvas are quoted in Arabic. Where a note is out of date, the correction is given right under it.

## خريطة المستوى الأول — `map-l1`
_خريطة المستوى الأول: حيّ المستكشفين_

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `Map-L1` | خريطة المستوى الأول (الوحدة ١ مكتملة، الدرس ٢-١ هو الحالي) | APPROVED |
| 2 | `Off-1` | أوفلاين ١ — الخريطة: زر «العب بدون إنترنت» | DRAFT |
| 3 | `Off-2` | أوفلاين ٢ — نافذة تحميل الوحدات | DRAFT |
| 4 | `Off-3` | أوفلاين ٣ — انقطع الإنترنت داخل درس غير محمّل | DRAFT |

> **Founder note (mapNote):** المحطات ١٨ على طريق واحد بأربع حارات: بوّابة الحيّ (٤) ← بيت سلمى (٤) ← بيت الجدّة نور (٥) ← الحديقة (٥). نجمة دهبي = درس خلص، دايرة بنفسجي برقم = الدرس الحالي وساوي واقف جنبه، قفل = لسه. الدرع عند كل لفّة = شارة الوحدة. أسماء الوحدات مكتوبة بالكود على اللافتات الخشب. صورة الطفل في الشريط اللي فوق مؤقتة لحد ما نعمل صور الأفاتار.

## التسجيل — `signup`
_التسجيل: حساب العائلة في ٤ خطوات_

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `Signup-1-Account` | ١ — حساب العائلة | APPROVED |
| 2 | `Signup-2-Consent` | ٢ — موافقة وليّ الأمر | APPROVED |
| 3 | `Signup-3-Child` | ٣ — إضافة طفل | APPROVED |
| 4 | `Signup-4-PIN` | ٤ — الرمز السرّي معًا | APPROVED |

> **Founder note (signupNote):** ولي الأمر بس هو اللي بيسجّل. الحقول ماشية على القاعدة ٥ في ملف المشروع: الاسم والإيميل والبلد إلزامي، والمدينة والواتساب اختياري (الواتساب بموافقة منفصلة). للطفل: اللقب والأفاتار والصف إلزامي، والاسم الأول والمدرسة اختياري. المدرسة بتتكتب وتطلع اقتراحات من المدارس اللي اتضافت قبل كده، والجديدة بتروح لمراجعة الإدارة. الفئة العمرية بتتحسب من الصف، ونوع الرمز السري بيتقترح منها.
>
> ⚠️ SUPERSEDED in part: age (years) and grade are both required; the age band comes from age, not grade; the optional "first name" field was replaced by the optional "certificate name" field. Follow CLAUDE.md §3.5 and the Signup-3-Child screen.

## الدخول — `login`
_الدخول: اختيار الطفل والرقم السرّي_

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `Login-1-Who` | مَن سيتعلّم اليوم؟ (اختيار الطفل) | APPROVED |
| 2 | `Login-2-PicPIN` | الرقم السرّي بالصور (٦–٨) | APPROVED |
| 3 | `Login-3-NumPIN` | الرقم السرّي بالأرقام (٩–١٢) | APPROVED |
| 4 | `Login-4-Wait` | استراحة قصيرة بعد ٥ محاولات غلط | APPROVED |
| 5 | `Login-5-NoParent` | الدخول ٥ — لا يوجد حساب أهل على هذا الجهاز | DRAFT |

> **Founder note (loginNote):** الشاشة دي بتظهر بس على جهاز ولي الأمر مسجّل دخوله فيه. الأسماء ألقاب بيختارها الأهل (مش الاسم الحقيقي). ولي الأمر بيختار طريقة الرقم السرّي لكل طفل: صور (مقترحة لـ٦–٨) أو أرقام (مقترحة لـ٩–١٢). بعد كذا محاولة غلط الطفل يستنى شوية ويظهر له «اطلب المساعدة من أهلك». «ضيف» بيدخل من غير حساب والتقدّم بيتحفظ على الجهاز بس.
>
> ⚠️ SUPERSEDED in part: display names may now be the real name or a nickname (CLAUDE.md §3.5).

> **Founder note (waitNote):** أول ٤ محاولات غلط عادي. بعد الخامسة: انتظار ٣٠ ثانية، ولو كمّل غلط: دقيقة ثم ٥ دقايق. ولي الأمر يقدر يفتح على طول أو يغيّر الرقم السرّي من ركن الأهل. مفيش أي صوت غلط ولا لون أحمر في الشاشة دي.

## ركن الأهل — `parents`
_ركن الأهل_

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `Parents-1-Gate` | تأكيد الكبار قبل الدخول | APPROVED |
| 2 | `Parents-2-Home` | أطفالي (الصفحة الرئيسية) | APPROVED |
| 3 | `Parents-3-Child` | إعدادات طفل واحد | APPROVED |
| 4 | `Parents-4-Privacy` | الخصوصية والبيانات | APPROVED |
| 5 | `Parents-5-Certificates` | ركن الأهل: شهادات الطفل | APPROVED |
| 6 | `Parents-6-Offline` | ركن الأهل: أنشطة بلا شاشة | APPROVED |
| 7 | `Parents-7-Account` | ركن الأهل: إعدادات الحساب | APPROVED |
| 8 | `Inst-1` | تثبيت ١ — ركن الأهل: بطاقة «ثبّت عالم تساوي» | DRAFT |
| 9 | `Inst-2` | تثبيت ٢ — خطوات الآيفون والآيباد | DRAFT |
| 10 | `Icon-1` | أيقونة التطبيق | DRAFT |

> **Founder note (parentsNote):** ركن الأهل بتصميم أهدى ومخصّص للكبار. لا يظهر فيه أي شيء كتبه الطفل في التأمل أو الكتابة، ولا مقارنة بين الإخوة، ولا سلاسل أيام أو ترتيب. الصفحات الجاية: أنشطة بلا شاشة، والخصوصية (سجل الموافقة، تنزيل البيانات، حذف الحساب)، وإعدادات الحساب.
>
> ⚠️ The "coming pages" listed here now exist (Parents-4 … Parents-7).

## التسجيل على الموبايل — `signup-m`
_Phone layout (390 px wide, portrait) of the four sign-up steps. Same texts as `signup`._

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `M-Signup-1-Account` | ١ — حساب العائلة (موبايل) | DRAFT |
| 2 | `M-Signup-2-Consent` | ٢ — موافقة وليّ الأمر (موبايل) | DRAFT |
| 3 | `M-Signup-3-Child` | ٣ — إضافة طفل (موبايل) | DRAFT |
| 4 | `M-Signup-4-PIN` | ٤ — الرمز السرّي معًا (موبايل) | DRAFT |
| 5 | `M-Signup-1-Errors` | ١ — حساب العائلة: رسائل الخطأ (موبايل) | DRAFT |

## ركن الأهل على الموبايل — `parents-m`
_Phone layout (390 px wide, portrait) of the parents' area. Same texts as `parents`._

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `M-Parents-1-Gate` | تأكيد الكبار قبل الدخول (موبايل) | DRAFT |
| 2 | `M-Parents-2-Home` | أطفالي (موبايل) | DRAFT |
| 3 | `M-Parents-3-Child` | إعدادات طفل واحد (موبايل) | DRAFT |
| 4 | `M-Parents-4-Privacy` | الخصوصية والبيانات (موبايل) | DRAFT |
| 5 | `M-Parents-5-Certificates` | شهادات الطفل (موبايل) | DRAFT |
| 6 | `M-Parents-6-Offline` | أنشطة بلا شاشة (موبايل) | DRAFT |
| 7 | `M-Parents-7-Account` | إعدادات الحساب (موبايل) | DRAFT |
| 8 | `M-Parents-3-Locked` | إعدادات الطفل: طفل في استراحة (موبايل) | DRAFT |

## الدرس 1.1 كامل — `lesson-1-1`
_الدرس 1.1: ما هو الكمبيوتر؟ — 10 شرائح_

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L11-01` | 1 — قصة الافتتاح | APPROVED |
| 2 | `L11-02` | 2 — سؤال استكشافي | APPROVED |
| 3 | `L11-03` | 3 — الشرح | APPROVED |
| 4 | `L11-04` | 4 — مثال من البيت | APPROVED |
| 5 | `L11-05` | 5 — نشاط التصنيف | APPROVED |
| 6 | `L11-06` | 6 — اختبار سريع (إجابة صحيحة) | APPROVED |
| 7 | `L11-07` | 7 — اختبار سريع (حاول مرة أخرى) | APPROVED |
| 8 | `L11-08` | 8 — تأمل | APPROVED |
| 9 | `L11-09` | 9 — نشاط بلا شاشة | APPROVED |
| 10 | `L11-10` | 10 — الختام | APPROVED |
| 11 | `L11-Motion` | تجربة: الحركة الخفيفة والكلمة المنوّرة | APPROVED interactive reference: read-along highlight + talking bounce |
| 12 | `L11-Celebrate` | تجربة: الصوت والاحتفال | APPROVED interactive reference: answer sounds + celebration |

> **Founder note (celebNote):** اضغط Play واتعامل معاها كأنك طفل: اختار «مُخرَج» (غلط): الكارت يهتز من غير أي صوت غلط وساوي يشجّع. اختار «مُدخَل» (صح): رنّة قصيرة وقصاصات من الكارت وساوي ينطّ فرحان. زرار «احتفال آخر الدرس» بيوري احتفال نهاية الدرس، و«الصوت» بيكتم الأصوات. الزراير الصغيرة اللي تحت للتجربة بس. كل الأصوات معمولة بالكود في المتصفح.

> **Founder note (motionNote):** اضغط Play على اللوحة اللي فوق: الكلمة بتنوّر واحدة واحدة (توقيت تقريبي من غير صوت)، وساوي بيتحرك وهو بيتكلم، وسلمى وآدم بيتنفسوا حركة خفيفة جدًا. زرار «اسمع مرة أخرى» بيعيد. لو الجهاز مظبوط على «تقليل الحركة» كل الحركة بتقف.

## الدرس 1.2 كامل — `lesson-1-2`
_الدرس 1.2: أجزاء الكمبيوتر — 10 شرائح_

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L12-01` | 1 — قصة الافتتاح | APPROVED |
| 2 | `L12-02` | 2 — سؤال استكشافي | APPROVED |
| 3 | `L12-03` | 3 — المدخلات | APPROVED |
| 4 | `L12-04` | 4 — المخرجات | APPROVED |
| 5 | `L12-05` | 5 — تشبيه بالجسم | APPROVED |
| 6 | `L12-06` | 6 — نشاط التصنيف | APPROVED |
| 7 | `L12-07` | 7 — اختبار (إجابة صحيحة) | APPROVED |
| 8 | `L12-08` | 8 — اختبار | APPROVED |
| 9 | `L12-09` | 9 — نشاط بلا شاشة | APPROVED |
| 10 | `L12-10` | 10 — الختام | APPROVED |

## الدرس 1.3 كامل — `lesson-1-3`
_الدرس 1.3: لغة الصفر والواحد — 10 شرائح_

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L13-01` | 1 — قصة الافتتاح | APPROVED |
| 2 | `L13-02` | 2 — سؤال استكشافي | APPROVED |
| 3 | `L13-03` | 3 — وجه ساوي عن قرب | APPROVED |
| 4 | `L13-04` | 4 — وجوه ساوي | APPROVED |
| 5 | `L13-05` | 5 — نشاط الرسم: ابتسامة لساوي | APPROVED |
| 6 | `L13-06` | 6 — اقرأ الرمز: أي وجه هو؟ | APPROVED |
| 7 | `L13-07` | 7 — اختبار (حاول مرة أخرى) | APPROVED |
| 8 | `L13-08` | 8 — تأمل | APPROVED |
| 9 | `L13-09` | 9 — نشاط بلا شاشة | APPROVED |
| 10 | `L13-10` | 10 — الختام | APPROVED |

## الدرس 1.4 كامل — `lesson-1-4`
_الدرس 1.4: العقل والتخزين — 10 شرائح (+1ب)_

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L14-01` | 1 — قصة الافتتاح (الوردة) | APPROVED |
| 2 | `L14-02` | 1ب — قصة الافتتاح (اختفت!) | APPROVED |
| 3 | `L14-03` | 2 — خطأ ساوي | APPROVED |
| 4 | `L14-04` | 3 — سؤال استكشافي | APPROVED |
| 5 | `L14-05` | 4 — المعالج | APPROVED |
| 6 | `L14-06` | 5 — التخزين | APPROVED |
| 7 | `L14-07` | 6 — نشاط التصنيف | APPROVED |
| 8 | `L14-08` | 7 — اختبار (حاول مرة أخرى) | APPROVED |
| 9 | `L14-09` | 8 — اختبار (إجابة صحيحة) | APPROVED |
| 10 | `L14-10` | 9 — مشروع الوحدة | APPROVED |
| 11 | `L14-11` | 10 — ختام الوحدة والشارة | APPROVED |

## الدرس 2.1 كامل — `lesson-2-1`
_الدرس 2.1: الماوس ولوحة المفاتيح — 10 شرائح_

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L21-01` | 1 — قصة الافتتاح | APPROVED |
| 2 | `L21-02` | 2 — الشرح: الماوس | APPROVED |
| 3 | `L21-03` | 3 — لعبة صيد الفقاعات | APPROVED |
| 4 | `L21-04` | 4 — لعبة اسحب الشكل | APPROVED |
| 5 | `L21-05` | 5 — الشرح: لوحة المفاتيح | APPROVED |
| 6 | `L21-06` | 6 — لعبة: ما وظيفة هذا المفتاح؟ | APPROVED |
| 7 | `L21-07` | 7 — اختبار (إجابة صحيحة) | APPROVED |
| 8 | `L21-08` | 8 — اختبار (حاول مرة أخرى) | APPROVED |
| 9 | `L21-09` | 9 — نشاط بلا شاشة | APPROVED |
| 10 | `L21-10` | 10 — الختام | APPROVED |

## الدرس 2.2 كامل — `lesson-2-2`
_الدرس 2.2: أكتب أول جملة — 10 شرائح_

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L22-01` | 1 — قصة الافتتاح | APPROVED |
| 2 | `L22-02` | 2 — الشرح | APPROVED |
| 3 | `L22-03` | 3 — نشاط الكتابة الأولى | APPROVED |
| 4 | `L22-04` | 4 — نشاط كتابة الجملة | APPROVED |
| 5 | `L22-05` | 5 — تبديل اللغة | APPROVED |
| 6 | `L22-06` | 6 — درس أمان | APPROVED |
| 7 | `L22-07` | 7 — اختبار (إجابة صحيحة) | APPROVED |
| 8 | `L22-08` | 8 — اختبار (حاول مرة أخرى) | APPROVED |
| 9 | `L22-09` | 9 — نشاط بلا شاشة | APPROVED |
| 10 | `L22-10` | 10 — الختام | APPROVED |

## الدرس 2.3 كامل — `lesson-2-3`
_الدرس 2.3: الملفات والمجلدات — 10 شرائح_

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L23-01` | 1 — قصة الافتتاح | APPROVED |
| 2 | `L23-02` | 2 — الشرح: الملف والمجلد | APPROVED |
| 3 | `L23-03` | 3 — الشرح: سلة المحذوفات | APPROVED |
| 4 | `L23-04` | 4 — نشاط ترتيب الملفات | APPROVED |
| 5 | `L23-05` | 5 — نشاط إنشاء مجلد | APPROVED |
| 6 | `L23-06` | 6 — نشاط سلة المحذوفات | APPROVED |
| 7 | `L23-07` | 7 — اختبار (إجابة صحيحة) | APPROVED |
| 8 | `L23-08` | 8 — اختبار (حاول مرة أخرى) | APPROVED |
| 9 | `L23-09` | 9 — نشاط بلا شاشة | APPROVED |
| 10 | `L23-10` | 10 — الختام | APPROVED |

## الدرس 2.4 كامل — `lesson-2-4`
_الدرس 2.4: أرسم بالكمبيوتر — 10 شرائح (ختام الوحدة 2)_

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L24-01` | 1 — قصة الافتتاح | APPROVED |
| 2 | `L24-02` | 2 — الشرح: أدوات الرسم | APPROVED |
| 3 | `L24-03` | 3 — تجربة التراجع | APPROVED |
| 4 | `L24-04` | 4 — تمرين الأدوات | APPROVED |
| 5 | `L24-05` | 5 — مشروع الوحدة: بطاقة الترحيب | APPROVED |
| 6 | `L24-06` | 6 — حفظ العمل | APPROVED |
| 7 | `L24-07` | 7 — اختبار (حاول مرة أخرى) | APPROVED |
| 8 | `L24-08` | 8 — اختبار (إجابة صحيحة) | APPROVED |
| 9 | `L24-09` | 9 — نشاط بلا شاشة | APPROVED |
| 10 | `L24-10` | 10 — ختام الوحدة والشارة | APPROVED |
| — | `Print-Card` | ورقة طباعة بطاقة الترحيب (A4 طولي) | APPROVED |

## الدرس 3.1 كامل — `lesson-3-1`
_الدرس 3.1: ما هو الإنترنت؟ — 9 شرائح_

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L31-01` | 1 — قصة الافتتاح | APPROVED |
| 2 | `L31-02` | 2 — الشرح: الإنترنت شبكة | APPROVED |
| 3 | `L31-03` | 3 — الشرح: الرسالة لا تعود | APPROVED |
| 4 | `L31-04` | 4 — نشاط رحلة الرسالة | APPROVED |
| 5 | `L31-05` | 5 — اختبار (إجابة صحيحة) | APPROVED |
| 6 | `L31-06` | 6 — اختبار (حاول مرة أخرى) | APPROVED |
| 7 | `L31-07` | 7 — تأمل | APPROVED |
| 8 | `L31-08` | 8 — نشاط بلا شاشة | APPROVED |
| 9 | `L31-09` | 9 — الختام | APPROVED |

## الدرس 3.2 كامل — `lesson-3-2`
_الدرس 3.2: معلوماتي الخاصة — 9 شرائح_

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L32-01` | 1 — قصة الافتتاح | APPROVED |
| 2 | `L32-02` | 2 — الشرح: صندوقان | APPROVED |
| 3 | `L32-03` | 3 — الشرح: القاعدة | APPROVED |
| 4 | `L32-04` | 4 — نشاط التصنيف | APPROVED |
| 5 | `L32-05` | 5 — اختبار (إجابة صحيحة) | APPROVED |
| 6 | `L32-06` | 6 — اختبار (حاول مرة أخرى) | APPROVED |
| 7 | `L32-07` | 7 — تأمل | APPROVED |
| 8 | `L32-08` | 8 — نشاط بلا شاشة | APPROVED |
| 9 | `L32-09` | 9 — الختام | APPROVED |

## الدرس 3.3 كامل — `lesson-3-3`
_الدرس 3.3: كلمة السرّ القوية — 10 شرائح (أُعيدت صياغته في 6 ديسمبر 2026)_

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L33-01` | 1 — قصة الافتتاح | APPROVED |
| 2 | `L33-02` | 2 — الشرح: مثل مفتاح البيت | APPROVED |
| 3 | `L33-03` | 3 — الشرح: كلمات سر يسهل تخمينها | APPROVED |
| 4 | `L33-04` | 4 — الشرح: اخلط لتقوّي القفل | APPROVED |
| 5 | `L33-05` | 5 — نشاط ابنِ جملة سر (builder، نوع نشاط جديد) | APPROVED |
| 6 | `L33-06` | 6 — نشاط قفل قوي أم ضعيف | APPROVED |
| 7 | `L33-07` | 7 — اختبار (إجابة صحيحة) | APPROVED |
| 8 | `L33-08` | 8 — اختبار موقف (حاول مرة أخرى) | APPROVED |
| 9 | `L33-09` | 9 — نشاط بلا شاشة | APPROVED |
| 10 | `L33-10` | 10 — الختام | APPROVED |

## الدرس 3.4 كامل — `lesson-3-4`
_الدرس 3.4: الغرباء والرسائل الغريبة — 9 شرائح_

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L34-01` | 1 — قصة الافتتاح | APPROVED |
| 2 | `L34-02` | 2 — الشرح: الخطوات الثلاث | APPROVED |
| 3 | `L34-03` | 3 — الشرح: لن تُلام | APPROVED |
| 4 | `L34-04` | 4 — موقف ١ (إجابة صحيحة) | APPROVED |
| 5 | `L34-05` | 5 — موقف ٢ (حاول مرة أخرى) | APPROVED |
| 6 | `L34-06` | 6 — موقف ٣ (إجابة صحيحة) | APPROVED |
| 7 | `L34-07` | 7 — ختام القصة | APPROVED |
| 8 | `L34-08` | 8 — نشاط بلا شاشة | APPROVED |
| 9 | `L34-09` | 9 — الختام | APPROVED |

## الدرس 3.5 كامل — `lesson-3-5`
_الدرس 3.5: وقتي أمام الشاشة — 9 شرائح (ختام الوحدة 3)_

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L35-01` | 1 — قصة الافتتاح | APPROVED |
| 2 | `L35-02` | 2 — الشرح: الشاشة صديق بحدود | APPROVED |
| 3 | `L35-03` | 3 — الشرح: اليوم المتوازن | APPROVED |
| 4 | `L35-04` | 4 — نشاط يومي المتوازن | APPROVED |
| 5 | `L35-05` | 5 — الشرح: اتفاق الأسرة | APPROVED |
| 6 | `L35-06` | 6 — اختبار (إجابة صحيحة) | APPROVED |
| 7 | `L35-07` | 7 — اختبار (حاول مرة أخرى) | APPROVED |
| 8 | `L35-08` | 8 — مشروع الوحدة: قواعد بيتنا | APPROVED |
| 9 | `L35-09` | 9 — ختام الوحدة والشارة | APPROVED |

## الدرس 4.1 كامل — `lesson-4-1`
_الدرس 4.1: التعليمات الدقيقة — 8 شرائح_

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L41-01` | 1 — قصة الافتتاح | APPROVED |
| 2 | `L41-02` | 2 — الشرح: الخوارزمية | APPROVED |
| 3 | `L41-03` | 3 — نشاط روبوت الشطيرة | APPROVED |
| 4 | `L41-04` | 4 — اختبار (إجابة صحيحة) | APPROVED |
| 5 | `L41-05` | 5 — اختبار (حاول مرة أخرى) | APPROVED |
| 6 | `L41-06` | 6 — تأمل | APPROVED |
| 7 | `L41-07` | 7 — نشاط بلا شاشة | APPROVED |
| 8 | `L41-08` | 8 — الختام | APPROVED |

## الدرس 4.2 كامل — `lesson-4-2`
_الدرس 4.2: الترتيب مهم — 8 شرائح_

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L42-01` | 1 — قصة الافتتاح | APPROVED |
| 2 | `L42-02` | 2 — الشرح: التتابع | APPROVED |
| 3 | `L42-03` | 3 — الشرح: كيف نوجّه ساوي | APPROVED |
| 4 | `L42-04` | 4 — نشاط خريطة ساوي | APPROVED |
| 5 | `L42-05` | 5 — نشاط ترتيب غسل اليدين | APPROVED |
| 6 | `L42-06` | 6 — اختبار (إجابة صحيحة) | APPROVED |
| 7 | `L42-07` | 7 — نشاط بلا شاشة | APPROVED |
| 8 | `L42-08` | 8 — الختام | APPROVED |

## الدرس 4.3 كامل — `lesson-4-3`
_الدرس 4.3: الأخطاء ليست نهاية العالم — 9 شرائح_

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L43-01` | 1 — قصة الافتتاح | APPROVED |
| 2 | `L43-02` | 2 — الشرح: الخطأ البرمجي | APPROVED |
| 3 | `L43-03` | 3 — نشاط اكتشاف خطأ الزينة | APPROVED |
| 4 | `L43-04` | 4 — نشاط أصلح خطة ساوي | APPROVED |
| 5 | `L43-05` | 5 — اختبار (إجابة صحيحة) | APPROVED |
| 6 | `L43-06` | 6 — اختبار (حاول مرة أخرى) | APPROVED |
| 7 | `L43-07` | 7 — رسالة الدرس | APPROVED |
| 8 | `L43-08` | 8 — نشاط بلا شاشة | APPROVED |
| 9 | `L43-09` | 9 — الختام | APPROVED |

## الدرس 4.4 كامل — `lesson-4-4`
_الدرس 4.4: أقسّم المشكلة الكبيرة — 8 شرائح_

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L44-01` | 1 — قصة الافتتاح | APPROVED |
| 2 | `L44-02` | 2 — الشرح: التقسيم | APPROVED |
| 3 | `L44-03` | 3 — نشاط تقسيم المهام | APPROVED |
| 4 | `L44-04` | 4 — اختبار (إجابة صحيحة) | APPROVED |
| 5 | `L44-05` | 5 — اختبار (حاول مرة أخرى) | APPROVED |
| 6 | `L44-06` | 6 — تأمل | APPROVED |
| 7 | `L44-07` | 7 — نشاط بلا شاشة | APPROVED |
| 8 | `L44-08` | 8 — الختام | APPROVED |

## الدرس 4.5 كامل — `lesson-4-5`
_الدرس 4.5: روتيني خوارزمية — 9 شرائح (ختام الوحدة 4 وشهادة المستوى)_

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L45-01` | 1 — قصة الافتتاح | APPROVED |
| 2 | `L45-02` | 2 — الشرح: الشرط | APPROVED |
| 3 | `L45-03` | 3 — الشرح: التكرار | APPROVED |
| 4 | `L45-04` | 4 — نشاط أبني روتيني: الجولة ١ (الخطوات) | APPROVED |
| 4a | `L45-04a` | 4أ — الجولة ٢ (الشرط) بعد التشغيل: جو بارد | APPROVED |
| 4b | `L45-04b` | 4ب — الجولة ٣ (التكرار) بعد التشغيل: جو بارد | APPROVED |
| 4c | `L45-04c` | 4ج — الجولة ٣ (التكرار) بعد التشغيل: جو مشمس | APPROVED |
| 4d | `L45-04d` | 4د — الجولة ٣ (التكرار) أثناء التشغيل: ساوي يتمطّى | APPROVED |
| 5 | `L45-05` | 5 — اختبار (إجابة صحيحة) | APPROVED |
| 6 | `L45-06` | 6 — اختبار (حاول مرة أخرى) | APPROVED |
| 7 | `L45-07` | 7 — مشروع الوحدة | APPROVED |
| 8 | `L45-08` | 8 — ختام الوحدة والشارة | APPROVED |
| 9 | `L45-09` | 9 — ختام المستوى والشهادة | APPROVED |
| 9b | `L45-09b` | 9ب — ختام المستوى من غير شهادة (لم تكتمل الدروس) | DRAFT |

## الشهادة وصفحة التحقق — `certificate`

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `Cert-A` | التصميم أ — رسمي كلاسيكي (غير معتمد) | REJECTED (kept for history) |
| 2 | `Cert-B` | التصميم ب — المعتمد | APPROVED certificate |
| 2b | `Cert-Guest` | التصميم ب: نسخة الضيف (تذكارية) | APPROVED (guest mode) |
| 3 | `Verify-1-Valid` | التحقق: شهادة صحيحة | APPROVED |
| 4 | `Verify-2-Hidden` | التحقق: صحيحة والاسم مخفي | APPROVED |
| 5 | `Verify-3-NotFound` | التحقق: غير موجودة | APPROVED |

## العينات والاختيارات — `samples`

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `Main` | أ — خلفية مسطحة ناعمة | REJECTED sample |
| 2 | `Main3D` | ب — خلفية بعمق (شبه 3D) | REJECTED sample |
| 3 | `Feedback` | ألوان الإجابة: اختيار A و B | Decision record: option B approved |
| 4 | `MainC` | ج — خلفية 3D حقيقية (من أداة الشخصيات) | REJECTED sample |
| 5 | `MainD` | د — الخلفية الجديدة (المعتمدة مبدئيًا) | APPROVED reference scene (background option D) |
| 6 | `Seq-Quiz` | تسلسل الظهور (تفاعلي): سؤال الغسّالة | APPROVED interactive reference for the reveal sequence |

## أوراق الشارات للطباعة — `badges` (added 4 Dec 2026)

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `Badge-U1` | ورقة شارة الوحدة 1 (A4 طولي) | APPROVED design |
| 2 | `Badge-U2` | ورقة شارة الوحدة 2 (A4 طولي) | APPROVED design |
| 3 | `Badge-U3` | ورقة شارة الوحدة 3 (A4 طولي) | APPROVED design |
| 4 | `Badge-U4` | ورقة شارة الوحدة 4 (A4 طولي) | APPROVED design |

Behaviour: see `activities.md` §3 «Printable badge sheet».

## الدخول والحالات والتأكيدات على الموبايل — `auth-m`
_Parent sign-in, forgot / reset password, the «signup closed» page, and the confirmation sheets. Phone layout; on desktop the same card is centered on the page and the sheets become centered dialogs. Texts are in the screen-texts table._

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `A-Signin` | تسجيل دخول الأهل (موبايل) | DRAFT |
| 2 | `A-Signin-Error` | تسجيل دخول الأهل: بيانات غير صحيحة (موبايل) | DRAFT |
| 3 | `A-Forgot` | نسيت كلمة المرور (موبايل) | DRAFT |
| 4 | `A-Forgot-Sent` | تحقّق من بريدك (موبايل) | DRAFT |
| 5 | `A-Reset` | كلمة مرور جديدة (موبايل) | DRAFT |
| 6 | `A-Reset-Error` | كلمة مرور جديدة: غير متطابقتين (موبايل) | DRAFT |
| 7 | `A-Closed` | التسجيل مقفول حاليًا (موبايل) | DRAFT |
| 8 | `D-DeleteChild` | تأكيد حذف ملف الطفل (موبايل) | DRAFT |
| 9 | `D-DeleteAccount` | تأكيد حذف الحساب (موبايل) | DRAFT |
| 10 | `D-SignOutAll` | تأكيد الخروج من كل الأجهزة (موبايل) | DRAFT |
| 11 | `D-Transfer` | نقل تقدّم الجهاز إلى طفل (موبايل) | DRAFT |
| 12 | `D-Transfer-Done` | تم نقل التقدّم (موبايل) | DRAFT |

## خريطة المستوى الثاني — `map-l2` (added 22 Dec 2026)
_مدينة البلوكات: أربع حارات وأربع ساحات، حارة وساحة لكل وحدة. Behaviour: see `decisions-log.md`, 22 Dec 2026._

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `Map-L2` | خريطة المستوى الثاني (الوحدة ٥ مكتملة، الدرس ٦-١ هو الحالي) | APPROVED design |

## الدرس ٥.١: أول برنامج — `lesson-5-1` (added 22 Dec 2026)
_Block-editor direction for Level 2, draft: waiting for the founder's reaction before lessons 5.2–5.8 and Units 6–8 are drawn in the same template._

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L51-04` | نشاط أول برنامج: المهمة (مساحة بناء فارغة) | DRAFT |
| 2 | `L51-04b` | البرنامج جاهز قبل التشغيل | DRAFT |
| 3 | `L51-04c` | تشغيل البرنامج | DRAFT |
| 4 | `L51-05` | بعد التشغيل | DRAFT |
| 5 | `L51-05b` | بعد التشغيل: المحاولة الثانية | DRAFT |
| 6 | `L51-05c` | بعد التشغيل: الخاتمة | DRAFT |
| 7 | `L51-S01` | 1 — قصة الافتتاح: المدينة مظلمة عند البوّابة | DRAFT |
| 8 | `L51-S02` | 2 — الشرح: ما هو البرنامج؟ (ساوي يحمل بلوكاً) | DRAFT |
| 9 | `L51-S03` | 2ب — الشرح: نبدأ ببلوك أصفر | DRAFT |
| 10 | `L51-S04` | 3 — الشرح: كيف نستخدم المحرر | DRAFT |
| 11 | `L51-S05` | 6 — تجربة حرة (التالي متاح دائماً) | DRAFT |
| 12 | `L51-S06` | 7 — اختبار سريع: السؤال | DRAFT |
| 13 | `L51-S07` | 7ب — اختبار: حاول مرة أخرى | DRAFT |
| 14 | `L51-S08` | 7ج — اختبار: إجابة صحيحة | DRAFT |
| 15 | `L51-S09` | 8 — نشاط بلا شاشة | DRAFT |
| 16 | `L51-S10` | 9 — الختام: تضيء المدينة | DRAFT |

Notes (22 Dec): `L51-S01`…`S10` complete the lesson. Slides 4–5 are `L51-04`…`05c`. Backgrounds: `bg_l2_soft` for explain, question, off-screen and editor slides; `bg_l2_gate_dark` for slide 1; `bg_l2_celebrate` for the closing. The closing card text is taken from Sawi's script line (title and subtitle), with the same star chip and buttons as L11-10.


## الدرس ٥.٢: التتابع — `lesson-5-2` (added 22 Dec 2026)
_Draft. Same template as 5.1. Backgrounds: `bg_l2_stage2_lit` (fountain scene), `bg_l2_soft`, `bg_l2_celebrate`._

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L52-01` | 1 — قصة الافتتاح: النافورة تقول «انتهى العرض!» | DRAFT |
| 2 | `L52-02` | 2 — الشرح: برنامجان بترتيبين مختلفين | DRAFT |
| 3 | `L52-03` | 3 — أصلح النافورة: ترتيب خاطئ | DRAFT |
| 4 | `L52-04` | 3ب — أصلح النافورة: النجاح | DRAFT |
| 5–7 | `L52-05`…`07` | 5 — اختبار: السؤال / حاول مرة أخرى / صحيح | DRAFT |
| 8–10 | `L52-08`…`10` | 6 — اختبار: السؤال / حاول مرة أخرى / صحيح | DRAFT |
| 11 | `L52-11` | 7 — نشاط بلا شاشة (متاهة وأسهم) | DRAFT |
| 12 | `L52-12` | 8 — الختام | DRAFT |
| 13 | `L52-M1` | شريحة ٤، متاهة ١: خط مستقيم | DRAFT |
| 14 | `L52-M2` | متاهة ٣: برنامج جزئي | DRAFT |
| 15 | `L52-M3` | النجاح: يضيء المصباح، عدد البلوكات، «هل تستطيع حلها ببلوكات أقل؟» | DRAFT |
| 16 | `L52-M4` | تلميح بعد محاولتين | DRAFT |

Notes: the maze task text «المدينة مظلمة! وصّل ساوي إلى المصباح وأشعل النور.» was added to the Level 2 scripts doc (founder chose it, 22 Dec). The lamp stands beside the last tile on the same ground line, so Sawi never hides it. The block «رشّ الماء» is a purple (looks) block specific to this activity.

## الدرس ٥.٣: التكرار — `lesson-5-3` (added 22 Dec 2026)
_Draft. Same template as 5.1 and 5.2. The glowing shapes on the floor are drawn in code over `bg_l2_stage2_lit`; no new art._

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L53-01` | 1 — قصة الافتتاح: مربع باهت وبرنامج طويل | DRAFT |
| 2 | `L53-02` | 2 — الشرح: برنامج طويل وبرنامج قصير بنفس النتيجة | DRAFT |
| 3 | `L53-03` | 3 — الشرح: بلوكات القلم | DRAFT |
| 4–6 | `L53-04`…`06` | 4 — المربع المضيء: المهمة / تلميح / النجاح | DRAFT |
| 7, 18 | `L53-07`, `L53-18` | 5 — مثلث / تلميح | DRAFT |
| 8, 19 | `L53-08`, `L53-19` | 5 — نجمة / تلميح | DRAFT |
| 9, 20 | `L53-09`, `L53-20` | 5 — زهرة (تكرار داخل تكرار) / تلميح | DRAFT |
| 10–12 | `L53-10`…`12` | 6 — اختبار: السؤال / حاول مرة أخرى / صحيح | DRAFT |
| 13, 14, 21, 15 | `L53-13`, `14`, `21`, `15` | 7 — اختبار: السؤال / «لا ينتهي أبداً» / «أسرع دائماً» / صحيح | DRAFT |
| 16 | `L53-16` | 8 — نشاط بلا شاشة | DRAFT |
| 17 | `L53-17` | 9 — الختام | DRAFT |

Notes: the «كرّر» block is a C-shaped orange control block (nestable). Pen blocks (ضع القلم، ارفع القلم، امسح الرسم) are light green. The three challenge hints and the quiz-7 «أسرع دائماً» feedback were missing from the script; the founder approved wording written by Claude, and it was added to the Level 2 scripts doc.

## الدرس ٥.٤: الشروط — `lesson-5-4` (added 22 Dec 2026)
_Draft. Same template as 5.1–5.3. New founder art: fruit tree, wicker basket, apple, orange, pear, two stones. The tree glow and sparkles are drawn in code over `bg_l2_stage2_lit`._

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L54-01` | 1 — قصة الافتتاح: لعبة قطف الفاكهة | DRAFT |
| 2 | `L54-02` | 2 — الشرح: «إذا» والمساران (نعم / لا) | DRAFT |
| 3 | `L54-03` | 3 — الشرح: بلوكات الاستشعار | DRAFT |
| 4–6 | `L54-04`…`06` | 4 — الارتداد عن الحافة: المهمة / تلميح / النجاح | DRAFT |
| 7–9 | `L54-07`…`09` | 5 — لعبة القطف: المهمة / تلميح / النجاح (تضيء الشجرة) | DRAFT |
| 10–12 | `L54-10`…`12` | 6 — اختبار: السؤال / حاول مرة أخرى / صحيح | DRAFT |
| 13–15 | `L54-13`…`15` | 7 — اختبار: السؤال / حاول مرة أخرى / صحيح | DRAFT |
| 16 | `L54-16` | 8 — نشاط بلا شاشة | DRAFT |
| 17 | `L54-17` | 9 — الختام | DRAFT |

Notes: the «إذا» block is a nestable C-shaped orange block with a sky-blue hexagonal condition slot and a «وإلا» arm. The «هل تلمس [الحجر]؟» block and the slide-5 hint were added by Claude with the founder's approval and written into the Level 2 scripts doc.

## الدرس ٥.٥: المتغيرات — `lesson-5-5` (added 22 Dec 2026)
_Draft. Same template as 5.1–5.4. New founder art: empty wooden box (the variable) and cloth bag (screen-free activity). Score and lives monitors are drawn in code over the fruit-game stage._

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L55-01` | 1 — قصة الافتتاح: آدم ينسى العدد | DRAFT |
| 2 | `L55-02` | 2 — الشرح: المتغير صندوق له اسم (0 ← 1 ← 2 ← 3) | DRAFT |
| 3–6 | `L55-03`…`06` | 3 — عدّاد النقاط: المهمة / تلميح ١ / تلميح ٢ / النجاح | DRAFT |
| 7–8 | `L55-07`, `08` | 4 — تحدٍّ إضافي: متغير الحياة / الحل | DRAFT |
| 9–11 | `L55-09`…`11` | 5 — اختبار: السؤال / حاول مرة أخرى / صحيح | DRAFT |
| 12–14 | `L55-12`…`14` | 6 — اختبار: السؤال / حاول مرة أخرى / صحيح | DRAFT |
| 15 | `L55-15` | 7 — نشاط بلا شاشة: كيس النقاط | DRAFT |
| 16 | `L55-16` | 8 — الختام | DRAFT |

Notes: variable blocks are dark orange (`#D9480F`). The script has no success text for the lives challenge, and «التالي» is enabled from the start (the challenge is optional). Numbers in the game and the box use Western digits as written in the script.


## الدرس ٥.٦: الأحداث — `lesson-5-6` (added 23 Dec 2026)
_Draft. Racing track: oval track for the story, rectangular top-down track for driving and jumping. Event blocks are yellow; on-screen arrows replace the keyboard on phones. The hint texts on slides 3 and 4 were added to the scripts doc (not in the original script)._

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L56-01` | 1 — قصة الافتتاح: السيارة لا تتحرك | DRAFT |
| 2 | `L56-02` | 2 — الشرح: بلوكات الأحداث | DRAFT |
| 3 | `L56-03` | 3 — قيادة السيارة: المهمة | DRAFT |
| 4 | `L56-04` | 3ب — تلميح | DRAFT |
| 5 | `L56-05` | 3ج — النجاح: آدم يقود | DRAFT |
| 6 | `L56-06` | 4 — القفز بالمسافة: المهمة | DRAFT |
| 7 | `L56-07` | 4ب — تلميح | DRAFT |
| 8 | `L56-08` | 4ج — النجاح: تضيء الحلبة | DRAFT |
| 9 | `L56-09` | 5 — اختبار: السؤال | DRAFT |
| 10 | `L56-10` | 5ب — حاول مرة أخرى | DRAFT |
| 11 | `L56-11` | 5ج — إجابة صحيحة | DRAFT |
| 12 | `L56-12` | 6 — اختبار: السؤال | DRAFT |
| 13 | `L56-13` | 6ب — حاول مرة أخرى | DRAFT |
| 14 | `L56-14` | 6ج — إجابة صحيحة | DRAFT |
| 15 | `L56-15` | 7 — نشاط بلا شاشة: لعبة الجرس | DRAFT |
| 16 | `L56-16` | 8 — الختام | DRAFT |


## الدرس ٥.٧: الدوال — `lesson-5-7` (added 23 Dec 2026)
_Draft. New pink «بلوكاتي» (my blocks) category: «أنشئ بلوكاً خاصاً», the definition hat «عرّف», and the call block «احتفل». Opening uses `sawi_dance`. No new backgrounds._

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L57-01` | 1 — قصة الافتتاح: الرقصة مكررة في كل مكان | DRAFT |
| 2 | `L57-02` | 2 — الشرح: الدالة | DRAFT |
| 3 | `L57-03` | 3 — اصنع بلوك «احتفل»: المهمة | DRAFT |
| 3b | `L57-03b` | 3ب — تلميح أول | DRAFT |
| 4 | `L57-04` | 3ب — تلميح (الثاني) | DRAFT |
| 5 | `L57-05` | 3ج — النجاح | DRAFT |
| 6 | `L57-06` | 4 — عدّل مرة واحدة: المهمة | DRAFT |
| 7 | `L57-07` | 4ب — النجاح | DRAFT |
| 8 | `L57-08` | 5 — اختبار: السؤال | DRAFT |
| 9 | `L57-09` | 5ب — حاول مرة أخرى | DRAFT |
| 10 | `L57-10` | 5ج — إجابة صحيحة | DRAFT |
| 11 | `L57-11` | 6 — اختبار: السؤال | DRAFT |
| 12 | `L57-12` | 6ب — حاول مرة أخرى | DRAFT |
| 13 | `L57-13` | 6ج — إجابة صحيحة | DRAFT |
| 14 | `L57-14` | 7 — نشاط بلا شاشة: تحية الأبطال | DRAFT |
| 15 | `L57-15` | 8 — الختام | DRAFT |


## الدرس ٥.٨: لعبة قطف النجوم (مشروع الوحدة) — `lesson-5-8` (added 23 Dec 2026)
_Draft. Unit 5 project. New art: `badge_blocks_coder`. The big sign is `prop_board_off/on` with the title drawn in code. Opening and closing use the same plaza (`bg_l2_plaza_dark` then `_lit`). The last board uses the unit-closing buttons. Success texts for slides 3–5 were added to the scripts doc._

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L58-01` | 1 — قصة الافتتاح: لوحة الساحة مطفأة | DRAFT |
| 2 | `L58-02` | 2 — خطة اللعبة | DRAFT |
| 3 | `L58-03` | 3 — البناء 1: الحركة | DRAFT |
| 4 | `L58-04` | 3ب — النجاح | DRAFT |
| 5 | `L58-05` | 4 — البناء 2: النجوم والنقاط | DRAFT |
| 6 | `L58-06` | 4ب — النجاح | DRAFT |
| 7 | `L58-07` | 5 — البناء 3: الاحتفال والفوز | DRAFT |
| 8 | `L58-08` | 5ب — النجاح | DRAFT |
| 9 | `L58-09` | 6 — قائمة التحقق | DRAFT |
| 10 | `L58-10` | 7 — اجعلها لعبتك | DRAFT |
| 11 | `L58-11` | 8 — ختام الوحدة: الساحة مضيئة | DRAFT |
| 12 | `L58-12` | 8ب — الشارة | DRAFT |

## الدرس ٦.١: ما هو الخطأ البرمجي؟ — `lesson-6-1` (added 23 Dec 2026)

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L61-01` | 1 — قصة الافتتاح: الجرس لا يتوقف | DRAFT |
| 2 | `L61-02` | 2 — خطأ ساوي | DRAFT |
| 3 | `L61-03` | 3 — الشرح: أنواع الأخطاء | DRAFT |
| 4 | `L61-04` | 4 — اختبار: ماذا توقعت وماذا حدث؟ | DRAFT |
| 5 | `L61-05` | 4ب — حاول مرة أخرى | DRAFT |
| 6 | `L61-06` | 4ج — إجابة صحيحة | DRAFT |
| 7 | `L61-07` | 5 — اختبار سريع | DRAFT |
| 8 | `L61-08` | 5ب — حاول مرة أخرى | DRAFT |
| 9 | `L61-09` | 5ج — إجابة صحيحة | DRAFT |
| 10 | `L61-10` | 6 — الختام | DRAFT |

## الدرس ٦.٢: أبحث عن الخطأ خطوة خطوة — `lesson-6-2` (added 23 Dec 2026)

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L62-01` | 1 — قصة الافتتاح: المحقق لا يخمّن | DRAFT |
| 2 | `L62-02` | 2 — الشرح: طريقة المحقق | DRAFT |
| 3 | `L62-03` | 3 — أصلح الجرس: المهمة | DRAFT |
| 4 | `L62-04` | 3ب — خطوة خطوة وتلميح أول | DRAFT |
| 5 | `L62-05` | 3ج — تلميح ثانٍ | DRAFT |
| 6 | `L62-06` | 3د — النجاح: يرن 3 مرات ويسكت | DRAFT |
| 7 | `L62-07` | 4 — أصلح العقارب: المهمة | DRAFT |
| 8 | `L62-08` | 4ب — تلميحات | DRAFT |
| 9 | `L62-09` | 4ج — النجاح: العقارب في الاتجاه الصحيح | DRAFT |
| 10 | `L62-10` | 5 — أصلح الأضواء: المهمة | DRAFT |
| 11 | `L62-11` | 5ب — تلميحات | DRAFT |
| 12 | `L62-12` | 5ج — النجاح: يضيء البرج | DRAFT |
| 13 | `L62-13` | 6 — اختبار سريع | DRAFT |
| 14 | `L62-14` | 6ب — حاول مرة أخرى | DRAFT |
| 15 | `L62-15` | 6ج — إجابة صحيحة | DRAFT |
| 16 | `L62-16` | 7 — نشاط بلا شاشة: خطأ مخفي في الخطوات | DRAFT |
| 17 | `L62-17` | 8 — الختام | DRAFT |

## الدرس ٦.٣: أختبر برنامجي قبل أن أعرضه — `lesson-6-3` (added 23 Dec 2026)

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L63-01` | 1 — قصة الافتتاح: ساوي يختفي | DRAFT |
| 2 | `L63-02` | 2 — الشرح: الحالات العادية والغريبة | DRAFT |
| 3 | `L63-03` | 3 — قائمة الاختبار: المهمة | DRAFT |
| 4 | `L63-04` | 3ب — بعض الحالات اختُبرت | DRAFT |
| 5 | `L63-05` | 3ج — بعد الانتهاء | DRAFT |
| 6 | `L63-06` | 4 — أصلح ما وجدته | DRAFT |
| 7 | `L63-07` | 5 — اختبار سريع | DRAFT |
| 8 | `L63-08` | 5ب — حاول مرة أخرى | DRAFT |
| 9 | `L63-09` | 5ج — إجابة صحيحة | DRAFT |
| 10 | `L63-10` | 6 — نشاط بلا شاشة: صديق يجرّب لعبتك | DRAFT |
| 11 | `L63-11` | 7 — الختام | DRAFT |

## الدرس ٦.٤: أحسّن برنامجي (ختام الوحدة والشارة) — `lesson-6-4` (added 23 Dec 2026)

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L64-01` | 1 — قصة الافتتاح: برنامجان بنفس النتيجة | DRAFT |
| 2 | `L64-02` | 2 — الشرح: ثلاث نصائح | DRAFT |
| 3 | `L64-03` | 3 — اختبار: أيهما أوضح؟ | DRAFT |
| 4 | `L64-04` | 3ب — حاول مرة أخرى | DRAFT |
| 5 | `L64-05` | 3ج — إجابة صحيحة | DRAFT |
| 6 | `L64-06` | 4 — نظّف برنامج البرج: المهمة | DRAFT |
| 7 | `L64-07` | 4ب — تلميحات | DRAFT |
| 8 | `L64-08` | 4ج — النجاح: البرنامج نفسه وأجمل | DRAFT |
| 9 | `L64-09` | 5 — مشروع الوحدة: أنظّف برنامجي | DRAFT |
| 10 | `L64-10` | 6 — اختبار سريع | DRAFT |
| 11 | `L64-11` | 6ب — حاول مرة أخرى | DRAFT |
| 12 | `L64-12` | 6ج — إجابة صحيحة | DRAFT |
| 13 | `L64-13` | 7 — ختام الوحدة: البرج مضيء | DRAFT |
| 14 | `L64-14` | 7ب — الشارة | DRAFT |

## الدرس ٧.١: كيف تعمل صفحات الويب؟ — `lesson-7-1` (added 24 Dec 2026)

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L71-01` | 1 — قصة الافتتاح: الشاشات فارغة | DRAFT |
| 2 | `L71-02` | 2أ — الشرح: رحلة الصفحة (1) | DRAFT |
| 3 | `L71-03` | 2ب — الشرح: رحلة الصفحة (2) | DRAFT |
| 4 | `L71-04` | 2ج — الشرح: رحلة الصفحة (3) | DRAFT |
| 5 | `L71-05` | 3أ — الشرح: اللغات الثلاث (1) | DRAFT |
| 6 | `L71-06` | 3ب — الشرح: اللغات الثلاث (2) | DRAFT |
| 7 | `L71-07` | 3ج — الشرح: اللغات الثلاث (3) | DRAFT |
| 8 | `L71-08` | 4 — نشاط ترتيب رحلة الصفحة | DRAFT |
| 9 | `L71-09` | 4ب — تم الترتيب الصحيح | DRAFT |
| 10 | `L71-10` | 5 — نشاط: هيكل أم شكل أم حركة؟ | DRAFT |
| 11 | `L71-11` | 5ب — تم الفرز | DRAFT |
| 12 | `L71-12` | 6 — اختبار سريع | DRAFT |
| 13 | `L71-13` | 6ب — حاول مرة أخرى | DRAFT |
| 14 | `L71-14` | 6ج — إجابة صحيحة | DRAFT |
| 15 | `L71-15` | 7 — نشاط بلا شاشة: ارسم صفحة حقيقية | DRAFT |
| 16 | `L71-16` | 8 — الختام | DRAFT |

## الدرس ٧.٢: العناوين والفقرات (HTML) — `lesson-7-2` (added 24 Dec 2026)

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L72-01` | 1 — قصة الافتتاح: أول شاشة | DRAFT |
| 2 | `L72-02` | 2 — الشرح: الوسوم (البداية والنهاية) | DRAFT |
| 3 | `L72-03` | 2ب — الشرح: h1 وp | DRAFT |
| 4 | `L72-04` | 2ج — الشرح: الوسوم لا تظهر | DRAFT |
| 5 | `L72-05` | 3 — نشاط: العنوان والفقرة (الكود الابتدائي) | DRAFT |
| 6 | `L72-06` | 3ب — العنوان تغيّر والفقرة ناقصة (تلميح) | DRAFT |
| 7 | `L72-07` | 3ج — نجاح: h1 وp | DRAFT |
| 8 | `L72-08` | 3د — نجاح: تضيء أول شاشة في المكتبة | DRAFT |
| 9 | `L72-09` | 4 — الشرح: القوائم | DRAFT |
| 10 | `L72-10` | 5 — نشاط: قائمة الأقسام (البداية) | DRAFT |
| 11 | `L72-11` | 5ب — وسم ينقصه الإغلاق (تنبيه لطيف) | DRAFT |
| 12 | `L72-12` | 5ج — نجاح: ثلاثة أقسام | DRAFT |
| 13 | `L72-13` | 6 — اختبار سريع | DRAFT |
| 14 | `L72-14` | 6ب — حاول مرة أخرى | DRAFT |
| 15 | `L72-15` | 6ج — إجابة صحيحة | DRAFT |
| 16 | `L72-16` | 7 — اختبار سريع | DRAFT |
| 17 | `L72-17` | 7ب — حاول مرة أخرى | DRAFT |
| 18 | `L72-18` | 7ج — إجابة صحيحة | DRAFT |
| 19 | `L72-19` | 8 — الختام | DRAFT |

## الدرس ٧.٣: الصور والروابط — `lesson-7-3` (added 24 Dec 2026)

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L73-01` | 1 — قصة الافتتاح: مكان فارغ لصورة | DRAFT |
| 2 | `L73-02` | 1ب — قصة الافتتاح: ساوي يشرح الفكرة | DRAFT |
| 3 | `L73-03` | 2 — الشرح: وسم الصورة | DRAFT |
| 4 | `L73-04` | 2ب — الشرح: لماذا alt؟ | DRAFT |
| 5 | `L73-05` | 3 — نشاط: أضف صورة (البداية) | DRAFT |
| 6 | `L73-06` | 3ب — alt قصير (تلميح) | DRAFT |
| 7 | `L73-07` | 3ج — نجاح: وصف رائع | DRAFT |
| 8 | `L73-08` | 4 — الشرح: الروابط | DRAFT |
| 9 | `L73-09` | 4ب — الشرح: روابط داخل عالم تساوي فقط | DRAFT |
| 10 | `L73-10` | 5 — نشاط: صفحتان مترابطتان (البداية) | DRAFT |
| 11 | `L73-11` | 5ب — الرابط الأول فقط (تلميح) | DRAFT |
| 12 | `L73-12` | 5ج — نجاح: رابطان بين الصفحتين | DRAFT |
| 13 | `L73-13` | 6 — اختبار سريع | DRAFT |
| 14 | `L73-14` | 6ب — حاول مرة أخرى | DRAFT |
| 15 | `L73-15` | 6ج — إجابة صحيحة | DRAFT |
| 16 | `L73-16` | 7 — نشاط بلا شاشة: صف الصورة | DRAFT |
| 17 | `L73-17` | 8 — الختام | DRAFT |

## الدرس ٧.٤: الألوان والخطوط (CSS) — `lesson-7-4` (added 24 Dec 2026)

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L74-01` | 1 — قصة الافتتاح: أصفر فاتح على أبيض | DRAFT |
| 2 | `L74-02` | 1ب — قصة الافتتاح: ساوي يشرح | DRAFT |
| 3 | `L74-03` | 2 — الشرح: قاعدة CSS (من نغيّر؟) | DRAFT |
| 4 | `L74-04` | 2ب — الشرح: الخاصية والقيمة | DRAFT |
| 5 | `L74-05` | 3 — الشرح: خصائص مفيدة | DRAFT |
| 6 | `L74-06` | 4 — نشاط: لوّن المكتبة (البداية) | DRAFT |
| 7 | `L74-07` | 4ب — قاعدتان فقط (تلميح) | DRAFT |
| 8 | `L74-08` | 4ج — نجاح: ثلاث قواعد | DRAFT |
| 9 | `L74-09` | 5 — الشرح: التباين | DRAFT |
| 10 | `L74-10` | 5ب — الشرح: يقرأ الجميع | DRAFT |
| 11 | `L74-11` | 6 — نشاط: أنقذ صفحة سلمى (صعبة القراءة) | DRAFT |
| 12 | `L74-12` | 6ب — ما زالت صعبة (تلميح) | DRAFT |
| 13 | `L74-13` | 6ج — نجاح: مقروءة وفيها أصفر | DRAFT |
| 14 | `L74-14` | 7 — اختبار سريع | DRAFT |
| 15 | `L74-15` | 7ب — حاول مرة أخرى | DRAFT |
| 16 | `L74-16` | 7ج — إجابة صحيحة | DRAFT |
| 17 | `L74-17` | 8 — الختام | DRAFT |

## الدرس ٧.٥: أصمم صفحة عن نفسي — `lesson-7-5` (added 24 Dec 2026)

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L75-01` | 1 — قصة الافتتاح: ركن مبدعو المدينة | DRAFT |
| 2 | `L75-02` | 1ب — سلمى تسأل | DRAFT |
| 3 | `L75-03` | 1ج — ساوي: لا معلومات خاصة | DRAFT |
| 4 | `L75-04` | 2 — الشرح: الخطة أولاً | DRAFT |
| 5 | `L75-05` | 3 — نشاط: ارسم تخطيط صفحتك | DRAFT |
| 6 | `L75-06` | 3ب — التخطيط جاهز | DRAFT |
| 7 | `L75-07` | 4 — نشاط: ابنِ صفحتك (البداية) | DRAFT |
| 8 | `L75-08` | 4ب — تنبيه لطيف: معلومة خاصة؟ | DRAFT |
| 9 | `L75-09` | 4ج — نجاح: صفحتي جاهزة | DRAFT |
| 10 | `L75-10` | 5 — الشرح: اسأل ساوي | DRAFT |
| 11 | `L75-11` | 6 — اختبار سريع | DRAFT |
| 12 | `L75-12` | 6ب — حاول مرة أخرى | DRAFT |
| 13 | `L75-13` | 6ج — إجابة صحيحة | DRAFT |
| 14 | `L75-14` | 7 — الختام | DRAFT |

## الدرس ٧.٦: أعرض صفحتي — `lesson-7-6` (added 24 Dec 2026)

| # | Board id | Title | Status |
|---|---|---|---|
| 1 | `L76-01` | 1 — قصة الافتتاح: صفحة آدم | DRAFT |
| 2 | `L76-02` | 1ب — ساوي: نختبر على شاشات مختلفة | DRAFT |
| 3 | `L76-03` | 2 — نشاط: المعاينة على الحاسوب (تبدو جيدة) | DRAFT |
| 4 | `L76-04` | 2ب — المعاينة على الهاتف (الصورة تخرج) | DRAFT |
| 5 | `L76-05` | 2ج — نجاح: الصورة داخل الشاشة | DRAFT |
| 6 | `L76-06` | 3 — ملاحظات الأسرة | DRAFT |
| 7 | `L76-07` | 4 — النشر قرار الأهل | DRAFT |
| 8 | `L76-08` | 4ب — الأسئلة الثلاثة | DRAFT |
| 9 | `L76-09` | 5 — مشروع الوحدة: العرض | DRAFT |
| 10 | `L76-10` | 6 — اختبار سريع | DRAFT |
| 11 | `L76-11` | 6ب — حاول مرة أخرى | DRAFT |
| 12 | `L76-12` | 6ج — إجابة صحيحة | DRAFT |
| 13 | `L76-13` | 7 — ختام الوحدة: المكتبة مضيئة | DRAFT |
| 14 | `L76-14` | 7ب — الشارة ومهمة السوق | DRAFT |

## New slide templates for the rewritten Level 1 (26 Dec 2026, APPROVED by the founder)

Rendered boards in `/design/screens/templates/<id>.webp`, source in `/design/source/<id>.dc.html`. Build from the source files: copy sizes, colours and spacing exactly. Examples use lesson 1.2 and 1.1 text.

| Id | Template | Example | Notes |
|---|---|---|---|
| `T1-WorkedExample` | مثال محلول | 1.2 slide 6 | `info` with steps; each row (مُدخَلات yellow, مُعالَجة sky blue, مُخرَجات mint) appears with the sentence that explains it |
| `T2-Detective` | سؤال المحقق | 1.2 slide 8 | `info`; Sawi asks, no options and no wrong answer; button «فكّرتُ!» under the question, Next disabled until pressed |
| `T2b-DetectiveAnswer` | سؤال المحقق، بعد الضغط | 1.2 slide 8 | the button is gone, Sawi's bubble shows the short answer (read aloud with the highlight), Next enabled |
| `T3-Solo` | مهمتك وحدك | 1.2 slide 12 | `sort`, no hints, retry allowed; Next disabled until all cards are placed; label «بلا تلميحات» |
| `T1-WorkedExample-L11` | مثال محلول في الدرس 1.1 | 1.1 slide 6 | same template as `T1-WorkedExample`; the TV-remote example with a picture in each row: `prop_remote` → `prop_process` → `prop_tv` + `prop_speakers`. Salma `salma_celebrate`. No new text: the chips are the approved script lines |
| `T2-Detective-L11` | سؤال المحقق في الدرس 1.1 | 1.1 slide 7 | same template as `T2-Detective`; the plate shows the three step pictures (`prop_input` → `prop_process` → `prop_output`) at 55% opacity, no new text. After «فكّرتُ!» they light to full opacity one by one as Sawi's answer is read |
| `T2-Detective-L13` | سؤال المحقق في الدرس 1.3 | 1.3 slide 8 | same template as `T2-Detective`; the plate shows `prop_monitor` → a magnifier circle with a small pixel grid (a heart, drawn from brand-coloured squares) at 55% opacity, no new text. After «فكّرتُ!» both light to full opacity as Sawi's answer is read |
| `T3-Solo-L11` | مهمتك وحدك في الدرس 1.1 | 1.1 slide 11 | same template as `T3-Solo`; eight cards each with a picture above the name. All eight pictures exist in `public/art/props`. If a card's art is ever missing, the app shows the name only and marks `TODO(art)`; never ship a placeholder to children |
| `T4-Hook` | الختام ١: الاحتفال | 1.1 slide 13 | golden rays turning slowly behind a large glowing star that pops, confetti and sparkles, purple ribbon banner «أحسنت يا مستكشف!», chip «حصلت على نجمة الدرس N», Sawi's praise in the bubble, one button «التالي». Nothing else on the panel |
| `T4b-Next` | الختام ٢: لماذا يهمني + الدرس القادم | 1.1 slide 14 | «لماذا يهمني هذا؟» card, «في الدرس القادم» teaser, Sawi `sawi_curious` in the round plate, buttons «العودة إلى الخريطة» and «الدرس التالي»; no autoplay |
| `T4b-Next-Mission` | الختام ٢ (الجديد): مهمتك يا مستكشف + الدرس القادم | كل دروس المستوى الأول (يحلّ محل `T4b-Next`) | PROPOSED (27 Dec 2026, awaiting founder OK). A calm light design: «في الدرس القادم» strip (lilac) on top, then the big mission card (cream-gold gradient, gold border) with a purple ribbon «مهمتك يا مستكشف» and a small flag. Voice order on the slide: the story/teaser lines first, **the mission line last** (Sawi `sawi_happy` in the round plate). Panel stays inside y 110–590. **Badge lessons (1.5, 2.4, 3.7, 4.5):** the badge slide stays `T4c-Badge` (big medal, own look, no mission card on it). The mission goes on a separate slide 15 with this template, no «في الدرس القادم» strip, buttons «العودة إلى الخريطة» + «الوحدة التالية». |
| `T4c-Badge` | الختام ١ في آخر درس بالوحدة | 1.5 slide 14 (also 2.4, 3.5, 4.5) | replaces `T4-Hook` in the last lesson of a unit. Founder-approved (26 Dec 2026) after three directions were compared. The badge hangs as a medal from a purple lanyard that drops from the top edge and sways gently (CSS `swing`, off under reduced motion); mint-sky-lavender background with white rays. Text column, in this order: heading «أحسنت يا مستكشف!», the lesson-star chip «حصلت على نجمة الدرس…», the row of five gold stars (one per lesson of the unit; the count follows the unit), «جمعت نجوم الوحدة كلها، وهذه شارتك» (two lines, break after the comma) (NEW kid-facing line, chosen by the founder 26 Dec 2026 but not yet read in full: `TODO(content)`; it links the stars to the badge without a number because the star count differs per unit: 5, 4, 7, 5; with 7 stars the row shrinks to fit), the purple plaque with the badge name, then «اطبع شارتك». The star comes before the badge because the lesson star is the smaller, every-lesson reward and the badge is the unit reward. Then «التالي» to `T4b-Next`. Plain horizontal text only: curved text (`textPath`) breaks Arabic on iOS Safari. Badge art per unit from `public/art/props/badge_*` |
| `T5-Hint` | زر التلميح | 1.2 slide 7 | hint card (yellow) replaces the speech bubble in the character column; counter «N متبقية» on the button; Sawi in the round plate |
| `T6-Together` | حللناه معًا | 1.1 parent note | parents' area: button «حللناه معًا», then a sticker choice |
| `T7-OffScreen` | نشاط بلا شاشة مع ملاحظة الأهل | 1.1 slide 12 (the same layout in every lesson) | `info`; title with house icon, up to 4 numbered steps (24 px), parent note inside the panel at the bottom (17 px). Everything stays inside the panel: bottom edge y 590, at least 38 px above Next. If the steps and the note do not fit, shorten the steps in the script, never shrink the step text below 24 px. The speaker is the character named in the script (Adam in 1.1) |

New kid- and parent-facing lines in these boards (APPROVED by the founder, 26 Dec 2026): «مثال محلول»، «سؤال المحقق»، «مهمتك وحدك»، «في الدرس القادم»، «بلا تلميحات»، «٦ من ٦»، «فكّر قليلاً» (on screen), «فكّرتُ!»، «نزعنا الميكروفون من ساوي»، «ماذا لن يستطيع أن يفعل؟»، «اختاروا ملصقًا لطفلكم»، «اضغطوا بعد المراجعة مع طفلكم»، «الملصق يظهر في سجل طفلكم، ولا يظهر لأحد غير أسرتكم». `T6` now shows six drawn stickers (`public/art/stickers/*.svg`, listed in `content/stickers/stickers.json`) in a 3 × 2 grid; their Arabic labels are new text awaiting the founder's reading.
