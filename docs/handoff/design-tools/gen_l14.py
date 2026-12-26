import sys
exec(open('/home/claude/tools/gen_lib.py', encoding='utf-8').read())

N14 = {'p_storage': ('86da673ae93635c82cf9110c098ce0ad', 'props/prop_storage'), 'salma_worried': ('c516ee75f2d1481a8d66825e88fec574', 'characters/salma_worried'),
       'sawi_oops': ('18cb8781f5a6653b1f38710169716d89', 'characters/sawi_oops'), 'badge_explorer': ('631be1795da60beac477e231d6e0ab79', 'props/badge_explorer'),
       'p_album': ('2390f2dc79b012deda0d003e714f72d6', 'props/prop_photo_album'), 'sawi_rose': ('62e26a39cf76b504a79b4bc9d1ff489e', 'characters/sawi_rose'),
       'noor_explain': ('d470b99be886b4d58d5ec69b8b23787a', 'characters/noor_explain'), 'noor_reading': ('d09eec6da100f38a0f960684d7ef43fc', 'characters/noor_reading'),
       'noor_welcome': ('e8c2aa824af768f72f9f11ee04aac5d2', 'characters/noor_welcome'), 'noor_celebrate': ('ac400a6c7998f929b2cb8135b171f468', 'characters/noor_celebrate'),
       'salma_celebrate': ('70655f66aa3cedc32713636ce623e0aa', 'characters/salma_celebrate'), 'adam_celebrate': ('9f366659e291be44b3fb6315b8b8a3cb', 'characters/adam_celebrate'),
       'bg_noor': ('330d55472cb3270f4ddc126a5d9af39a', 'backgrounds/bg_noor_day'), 'sawi_off': ('8d7f0b9c8b0b23f0f1615cf996baee28', 'characters/sawi_off')}
for k, (b, p) in N14.items():
    B[k] = b; L[k] = '/home/claude/tasawy-assets/%s.webp' % p
ASPECT.update({'sawi_oops': 492 / 1000, 'noor_reading': 241 / 493, 'noor_welcome': 369 / 492, 'noor_celebrate': 298 / 498, 'noor_explain': 300 / 505})
H_NOOR = 380

def ICON(name, color=PUR, size=30):
    p = {'play': '<path d="M8 5v14l11-7z"></path>', 'calc': '<rect x="5" y="3" width="14" height="18" rx="2"></rect><path d="M8 7h8M8 12h2M12 12h2M16 12h0M8 16h2M12 16h2"></path>',
         'cmd': '<path d="M9 6l6 6-6 6"></path>', 'photo': '<rect x="3" y="5" width="18" height="14" rx="2"></rect><circle cx="9" cy="10" r="2"></circle><path d="M21 16l-5-5-8 8"></path>',
         'brush': '<path d="M14 4l6 6-9 9H5v-6z"></path>', 'game': '<rect x="2" y="7" width="20" height="10" rx="5"></rect><path d="M7 10v4M5 12h4M15.5 11h.01M18 13h.01"></path>',
         'idea': '<path d="M9 18h6M10 21h4"></path><path d="M12 3a6 6 0 00-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0012 3z"></path>', 'save': '<path d="M5 3h11l3 3v15H5z"></path><path d="M8 3v6h8V3M8 21v-7h8v7"></path>', 'print': '<path d="M7 9V3h10v6"></path><rect x="3" y="9" width="18" height="8" rx="2"></rect><path d="M7 14h10v7H7z"></path>'}[name]
    return '<svg width="%d" height="%d" viewBox="0 0 24 24" fill="none" stroke="%s" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">%s</svg>' % (size, size, color, p)

def actcard(ic, label, state=None):
    bd, bg = BORDER, '#fff'
    if state == 'ok': bd, bg = '#16A36F', '#E6F7EF'
    return ('<div style="width:116px;box-sizing:border-box;background:%s;border:3px solid %s;border-radius:20px;padding:10px 6px;display:flex;flex-direction:column;align-items:center;gap:6px;box-shadow:0 5px 0 %s">'
            '<span style="width:52px;height:52px;border-radius:16px;background:#EDE6F9;display:grid;place-items:center">%s</span>'
            '<span style="font:700 15px/1.5 Alexandria,sans-serif;color:%s;text-align:center">%s</span></div>') % (bg, bd, bd, ICON(ic), INK, label)

LESSON.update(num='٤', title='العقل والتخزين')
T = 'الدرس 1.4 — '
S = []
# 1a: rose on Sawi's screen
S.append(('1 — قصة الافتتاح (الوردة)', T + 'الشريحة 1: قصة الافتتاح', stage(
    shadow(1110, 668, 100) + shadow(690, 674, 110) + shadow(330, 674, 90) +
    char('sawi_rose', 'ساوي وعلى شاشته وردة', 50, 50, 330) + char('salma_celebrate', 'سلمى فرحانة', 500, 48, 380) + char('noor_welcome', 'الجدة نور', 840, 48, 370) +
    topbar(1) + scene_bubble('سلمى', 'انتهيت! انظروا إلى وردتي على شاشة ساوي.', 470, 420, 180, '١ من ٣', 96, 24) + nextbtn(), 'bg_noor', 1.5)))
# 1b: Sawi switched off, rose gone
S.append(('1ب — قصة الافتتاح (اختفت!)', T + 'الشريحة 1: اختفت الوردة', stage(
    shadow(1110, 668, 100) + shadow(690, 674, 90) + shadow(330, 674, 90) +
    char('sawi_off', 'ساوي مطفأ', 40, 50, 330) + char('salma_worried', 'سلمى قلقة', 530, 48, 380) + char('noor_explain', 'الجدة نور', 840, 48, 370) +
    topbar(1) + scene_bubble('سلمى', 'أين وردتي؟ لقد اختفت!', 470, 400, 160, '٣ من ٣', 96, 26) + nextbtn(), 'bg_noor', 1.5)))
# 2: Sawi's mistake, corrected
S.append(('2 — خطأ ساوي', T + 'الشريحة 2: خطأ ساوي', stage(
    shadow(1110, 668, 90) + shadow(690, 674, 80) + shadow(330, 674, 90) +
    char('sawi_oops', 'ساوي يعترف بخطئه', 60, 50, 330) + char('adam_idle', 'آدم', 600, 48, 380) + char('noor_explain', 'الجدة نور', 840, 48, 370) +
    topbar(2) + scene_bubble('ساوي', 'أوه! يبدو أنني أخطأت. الشاشة تعرض فقط، ولا تحفظ.', 24, 480, 130, '٤ من ٤', 96, 24) + nextbtn(), 'bg_noor', 1.5)))
S.append(('3 — سؤال استكشافي', T + 'الشريحة 3: سؤال استكشافي', stage(
    topbar(3) +
    cpanel(qtitle('إذن، أين تذهب الأشياء عندما نطفئ الجهاز؟') + option('تختفي', letter='١') + option('تبقى في مكان ما', letter='٢') + option('لا أعرف', letter='٣'), height=400) +
    plate('sawi_curious', 'ساوي فضولي') + colbubble('ساوي', 'هيا نكتشف معًا أين أحفظ أشيائي.') + nextbtn(), 'bg_noor', 7, True)))
def bullet(ic, t):
    return '<div style="display:flex;align-items:center;gap:12px"><span style="width:46px;height:46px;border-radius:14px;background:#DDF0FB;display:grid;place-items:center;flex:none">%s</span><p style="margin:0;font:700 22px Alexandria,sans-serif;color:%s">%s</p></div>' % (ICON(ic, INK, 26), INK, t)
S.append(('4 — المعالج', T + 'الشريحة 4: المعالج', stage(
    topbar(4) +
    cpanel(qtitle('المُعالِج: العقل الذي يفكّر') +
           '<div style="display:flex;gap:24px;align-items:center"><div style="flex:1;background:#DDF0FB;border:3px solid #7CC3EA;border-radius:28px;padding:16px;display:grid;place-items:center"><img src="%s" alt="شريحة المعالج" style="height:200px"></div>' % u('p_process') +
           '<div style="flex:1;display:flex;flex-direction:column;gap:14px">' + bullet('idea', 'يفكّر') + bullet('cmd', 'ينفّذ التعليمات') + bullet('calc', 'يحسب بسرعة كبيرة جدًا') + '</div></div>', height=400) +
    colchar('sawi_point', 'ساوي يشرح', H_SAWI) + colbubble('ساوي', 'في داخلي جزء صغير اسمه المُعالِج. هو عقلي.', '١ من ١') + nextbtn(), 'bg_noor', 7, True)))
savebtn = '<div style="display:inline-flex;align-items:center;gap:8px;background:%s;color:#fff;border-radius:999px;padding:8px 18px;font:800 19px Alexandria,sans-serif;box-shadow:0 4px 0 %s">%sاحفظ</div>' % (PUR, INK, ICON('save', '#fff', 22))
S.append(('5 — التخزين', T + 'الشريحة 5: التخزين', stage(
    topbar(5) +
    cpanel(qtitle('التخزين: الخزانة التي تحفظ') +
           '<div style="display:flex;gap:16px;align-items:stretch">'
           '<div style="flex:1;background:#FFF3CF;border:3px solid %s;border-radius:26px;padding:12px;display:flex;flex-direction:column;align-items:center;gap:8px"><img src="%s" alt="خزانة التخزين" style="height:190px"><b style="font:800 20px %s;color:%s">التخزين في الكمبيوتر</b>%s</div>' % (GOLD, u('p_storage'), HEAD, INK, savebtn) +
           '<div style="flex:1;background:#F8F6FC;border:3px solid %s;border-radius:26px;padding:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px"><img src="%s" alt="ألبوم صور" style="height:150px;max-width:100%%"><b style="font:800 20px %s;color:%s">ألبوم الجدة نور</b></div></div>' % (BORDER, u('p_album'), HEAD, INK)) +
    colchar('noor_reading', 'الجدة نور', H_NOOR) + colbubble('الجدة نور', 'مثل ألبوم الصور عندي! أضع فيه صوري، فتبقى سنوات.', '٢ من ٤', 21) + nextbtn(), 'bg_noor', 7, True)))
def drop3(title, img, cards, color):
    return ('<div style="flex:1;border:3px dashed %s;border-radius:26px;background:#F8F6FC;padding:12px 14px;display:flex;flex-direction:column;gap:8px;min-height:170px">'
            '<div style="display:flex;align-items:center;gap:10px"><img src="%s" alt="" style="height:42px"><h3 style="margin:0;font:800 22px/1.5 %s;color:%s">%s</h3></div><div style="display:flex;flex-wrap:wrap;gap:10px">%s</div></div>') % (color, u(img), HEAD, INK, title, cards)
S.append(('6 — نشاط التصنيف', T + 'الشريحة 6: نشاط التصنيف', stage(
    topbar(6) +
    cpanel(qtitle('من يفعل ماذا؟', 28) +
           '<div style="display:flex;gap:16px">' + drop3('المُعالِج يفكّر', 'p_process', actcard('cmd', 'ينفّذ الأوامر', 'ok'), '#7CC3EA') + drop3('التخزين يحفظ', 'p_storage', actcard('photo', 'يحفظ الصور', 'ok'), GOLD) + '</div>' +
           '<div style="display:flex;gap:10px;justify-content:center">' + actcard('calc', 'يحسب الأرقام') + actcard('brush', 'يحفظ الرسومات') + actcard('play', 'يشغّل اللعبة') + actcard('game', 'يحفظ الألعاب') + '</div>') +
    colchar('sawi_point', 'ساوي', H_SAWI) + colbubble('ساوي', 'هل هذا تفكير وعمل، أم حفظ للأشياء؟') + nextbtn(), 'bg_noor', 7, True)))
def imgopt_no(key, label):
    return ('<button style="flex:1;box-sizing:border-box;background:#FDECEC;border:3px solid #E5534B;border-radius:24px;padding:12px 10px;display:flex;flex-direction:column;align-items:center;gap:6px;box-shadow:0 5px 0 #E5534B;font:800 22px/1.5 Alexandria,sans-serif;color:#B3261E">'
            '<span style="width:36px;height:36px;border-radius:50%%;background:#E5534B;display:grid;place-items:center">%s</span><img src="%s" alt="" style="height:110px;max-width:100%%;object-fit:contain">%s</button>') % (icon('retry', '#fff', 22), u(key), label)
S.append(('7 — اختبار (حاول مرة أخرى)', T + 'الشريحة 7: اختبار سريع', stage(
    topbar(7) +
    cpanel(qtitle('أيّ جزء ينفّذ التعليمات ويفكّر؟') + '<div style="display:flex;gap:16px">' + imgoption('p_process', 'المُعالِج', letter='١') + imgopt_no('p_monitor', 'الشاشة') + imgoption('p_mouse', 'الماوس', letter='٣') + '</div>', height=400) +
    colchar('sawi_oops', 'ساوي يتذكر خطأه', H_SAWI) + feedcard('no', 'جرّب مرة أخرى', 'الشاشة تعرض النتيجة فقط. تذكّر خطأ ساوي!') + nextbtn(), 'bg_noor', 7, True)))
S.append(('8 — اختبار (إجابة صحيحة)', T + 'الشريحة 8: اختبار سريع', stage(
    topbar(8) +
    cpanel(qtitle('رسمتَ رسمة جميلة. ماذا تفعل حتى لا تضيع؟') + option('أضغط «احفظ»', 'ok') + option('أطفئ الجهاز بسرعة', letter='٢') + option('أنظر إليها جيدًا', letter='٣'), height=400) +
    colchar('sawi_celebrate', 'ساوي يحتفل', H_SAWI) + feedcard('ok', 'أحسنت!', 'الحفظ يرسل الرسمة إلى التخزين، فتبقى.') + nextbtn(), 'bg_noor', 7, True)))
S.append(('9 — مشروع الوحدة', T + 'الشريحة 9: مشروع الوحدة', stage(
    topbar(9) +
    offscreen('مشروعك: كمبيوتر من خيالي', [(1, 'خذ ورقة وارسم كمبيوترًا من خيالك.'), (2, 'اكتب أسماء أجزائه: الشاشة، ولوحة المفاتيح، والمُعالِج، والتخزين.'), (3, 'قارن رسمتك بجهاز حقيقي في بيتك.')],
              'اطلبوا من طفلكم أن يشرح لكم رسمته. الشرح دليل على الفهم.') +
    colchar('adam_confident', 'آدم', H_KID) + colbubble('آدم', 'حان وقت المشروع!') + nextbtn(), 'bg_noor', 7, True)))
# 10: unit closing with badge
S.append(('10 — ختام الوحدة والشارة', T + 'الشريحة 10: ختام الوحدة', stage(
    topbar(10) +
    '<div style="position:absolute;top:%dpx;right:%dpx;left:%dpx;height:%dpx;box-sizing:border-box;background:#fff;border-radius:34px;box-shadow:0 8px 0 %s,0 24px 50px rgba(36,15,96,.14);display:flex;align-items:center;gap:26px;padding:0 40px">' % (P_TOP + 20, P_RIGHT, 120, 420, BORDER) +
    '<img src="%s" alt="شارة مستكشف الكمبيوتر" style="height:300px;flex:none">' % u('badge_explorer') +
    '<div style="display:flex;flex-direction:column;gap:12px"><span style="font:700 18px Alexandria,sans-serif;color:%s">حصلت على شارة</span>' % MUTED +
    '<h2 style="margin:0;font:800 42px/1.4 %s;color:%s">مستكشف الكمبيوتر</h2>' % (HEAD, INK) +
    '<p style="margin:0;font:700 20px/1.7 Alexandria,sans-serif;color:%s">أنت الآن تعرف كيف يعمل الكمبيوتر: يستقبل، ويفكّر، ويُخرج، ويحفظ.</p>' % INK +
    '<div style="display:inline-flex;align-self:flex-start;align-items:center;gap:8px;background:#FFF3CF;border:2px solid %s;color:%s;border-radius:999px;padding:8px 18px;font:800 18px Alexandria,sans-serif">%sاطبع شارتك</div></div></div>' % (GOLD, INK, ICON('print', INK, 22)) +
    colchar('noor_celebrate', 'الجدة نور تحتفل', H_NOOR) + colbubble('الجدة نور', 'والآن استرح قليلًا. اخرج والعب!', '٣ من ٣') +
    '<div style="position:absolute;bottom:30px;left:34px;display:flex;gap:14px">'
    '<button style="background:#fff;color:%s;border:3px solid %s;border-radius:999px;padding:13px 24px;font:800 21px Alexandria,sans-serif;box-shadow:0 6px 0 %s">العودة إلى الخريطة</button>' % (INK, BORDER, BORDER) +
    '<button style="background:%s;color:#fff;border:0;border-radius:999px;padding:16px 28px;font:800 22px Alexandria,sans-serif;box-shadow:0 6px 0 %s">الوحدة التالية</button></div>' % (PUR, INK),
    'bg_noor', 2)))

TITLES = []
for i, (bt, t, b) in enumerate(S):
    name = 'L14-%02d' % (i + 1)
    save(name, t, b); TITLES.append((name, bt))
import json
json.dump(TITLES, open('/home/claude/tools/l14_titles.json', 'w', encoding='utf-8'), ensure_ascii=False)
print('ok', len(S))
