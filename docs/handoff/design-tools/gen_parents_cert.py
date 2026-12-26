import sys
_gp = open('/home/claude/tools/gen_parents.py', encoding='utf-8').read()
exec(_gp[:_gp.index("save('Parents-1-Gate'")])
BD = open('/home/claude/tools/cert_b_fragment.html', encoding='utf-8').read()
CERT_ID = 'TSW-L1-7F3K-92QD'
P = PARENT_FONT
I2 = {
 'print': '<path d="M7 9V3h10v6"></path><rect x="3" y="9" width="18" height="8" rx="2"></rect><path d="M7 14h10v7H7z"></path>',
 'pdf': '<path d="M14 3H6v18h12V7z"></path><path d="M14 3v4h4"></path><path d="M12 11v6M9 14l3 3 3-3"></path>',
 'img': '<rect x="3" y="4" width="18" height="16" rx="2"></rect><circle cx="9" cy="10" r="2"></circle><path d="M21 16l-5-5-8 8"></path>',
 'share': '<circle cx="18" cy="5" r="2.5"></circle><circle cx="6" cy="12" r="2.5"></circle><circle cx="18" cy="19" r="2.5"></circle><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"></path>',
 'link': '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1"></path><path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"></path>',
 'lock': '<rect x="5" y="11" width="14" height="10" rx="2"></rect><path d="M8 11V8a4 4 0 018 0v3"></path>',
 'check': '<path d="M5 12.5l4.5 4.5L19 7.5"></path>',
 'edit': '<path d="M4 20h4L19 9l-4-4L4 16z"></path>',
 'back': '<path d="M9 6l6 6-6 6"></path>',
}

def tab(t, on, icon):
    return ('<span style="display:inline-flex;align-items:center;gap:8px;padding:8px 14px;border-radius:12px;font:%s 14px %s;%s">%s%s</span>') % (
        800 if on else 500, P, 'background:#EDE6F9;color:%s' % PUR if on else 'color:%s' % MUTED, svg(icon, PUR if on else MUTED, 16, 2.4), t)

PW = 520
SC = PW / 1280
preview = card(
    '<div style="display:flex;align-items:center;gap:8px;margin-bottom:14px">%s%s</div>'
    '<div style="position:relative;width:%dpx;height:%dpx;border-radius:12px;overflow:hidden;box-shadow:0 0 0 1.5px %s,0 10px 24px rgba(36,15,96,.10)">'
    '<div style="position:absolute;top:0;left:0;width:1280px;height:905px;transform:scale(%.4f);transform-origin:top left">%s</div></div>'
    '<div style="display:flex;align-items:center;gap:18px;margin-top:14px;font:500 13.5px %s;color:%s">'
    '<span>رقم الشهادة <b style="direction:ltr;display:inline-block;font:700 13.5px ui-monospace,Menlo,monospace;color:%s">%s</b></span>'
    '<span>صدرت في <b style="color:%s">٢ ديسمبر ٢٠٢٦</b></span></div>' % (
        tab('المستوى الأول', True, I2['check']), tab('المستوى الثاني · بعد إتمامه', False, I2['lock']),
        PW, round(905 * SC), BORDER, SC, BD, P, MUTED, INK, CERT_ID, INK),
    'flex:none;padding:18px 20px')

def btn(t, icon, primary=False):
    if primary:
        return ('<button style="width:100%%;display:flex;align-items:center;justify-content:center;gap:10px;height:52px;background:%s;color:#fff;border:0;border-radius:16px;'
                'font:800 17px %s;box-shadow:0 4px 0 %s">%s%s</button>') % (PUR, P, DEEP if 'DEEP' in globals() else '#240F60', svg(icon, '#fff', 20, 2.2), t)
    return ('<button style="flex:1;display:flex;align-items:center;justify-content:center;gap:8px;height:46px;background:#fff;color:%s;border:2px solid %s;border-radius:14px;'
            'font:800 15px %s">%s%s</button>') % (INK, BORDER, P, svg(icon, PUR, 18, 2.2), t)

actions = card(
    '<div style="display:flex;flex-direction:column;align-items:center;text-align:center;gap:4px;margin-bottom:16px">'
    '<span style="padding:4px;border-radius:50%%;background:#fff;box-shadow:0 0 0 3px #FFBE21;display:block;margin-bottom:6px">%s</span>'
    '<h2 style="margin:0;font:800 22px/1.4 %s;color:%s">شاركوا الفرحة!</h2>'
    '<p style="margin:0;font:500 14px/1.7 %s;color:%s">أنهى طفلك المستوى الأول. اطبع شهادته أو أرسلها لأسرتك وأصدقائك.</p></div>'
    '%s'
    '<div style="display:flex;gap:10px;margin-top:10px">%s%s</div>'
    '<div style="display:flex;gap:10px;margin-top:10px">%s%s</div>'
    '<p style="margin:8px 0 0;font:500 12px/1.6 %s;color:%s;text-align:center">المشاركة تتمّ من جهازك أنت، ولا ننشر شيئًا نيابةً عنك.</p>'
    '<div style="margin-top:14px;padding-top:14px;border-top:2px solid #F3EDF9">'
    '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px">'
    '<div style="display:flex;flex-direction:column;gap:4px"><span style="font:500 13px %s;color:%s">الاسم على الشهادة</span><b style="font:800 17px/1.4 %s;color:%s">ليلى محمد أحمد</b></div>'
    '<span style="display:inline-flex;align-items:center;gap:6px;font:800 14px %s;color:%s">%sتعديل</span></div>'
    '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:12px">'
    '<span style="font:700 14px %s;color:%s">إظهار الاسم عند التحقّق</span>%s</div></div>' % (
        avatar('fennec', 64), HEAD, INK, P, MUTED,
        btn('طباعة الشهادة', I2['print'], True),
        btn('تنزيل PDF', I2['pdf']), btn('تنزيل صورة', I2['img']),
        btn('مشاركة', I2['share']), btn('رابط التحقّق', I2['link']),
        P, MUTED, P, MUTED, P, INK, P, PUR, svg(I2['edit'], PUR, 16, 2.2), P, INK, toggle(True)),
    'flex:1;padding:18px 20px')

page5 = shell('kids',
    '<div style="display:flex;align-items:center;gap:10px;margin-bottom:14px;font:700 15px %s;color:%s">%s<span>أطفالي</span><span>/</span><span>لولو</span><span>/</span><b style="color:%s">الشهادات</b></div>' % (
        P, MUTED, svg(I2['back'], MUTED, 16), INK) +
    '<div style="display:flex;gap:18px;align-items:stretch">' + preview + actions + '</div>' +
    '<div style="margin-top:16px;display:flex;align-items:center;gap:14px;background:#EDE6F9;border-radius:18px;padding:14px 18px">'
    '<span style="flex:none;width:40px;height:40px;border-radius:12px;background:#fff;display:grid;place-items:center">%s</span>'
    '<p style="margin:0;font:500 14px/1.7 %s;color:%s"><b style="color:%s">كيف يتحقّق أيّ شخص من الشهادة؟</b> يمسح الرمز المطبوع عليها، فتفتح صفحة تؤكّد أنها صادرة من عالم تساوي، '
    'وتعرض الاسم والمستوى والتاريخ فقط. يمكنك إخفاء الاسم من هنا في أي وقت.</p></div>' % (svg(IC['shield'], PUR, 22), P, INK, INK))
save('Parents-5-Certificates', 'ركن الأهل: شهادات الطفل', page5)
print('ok')
