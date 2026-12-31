/* ============================================================
   عيادتي بلس — Clinico direction, clickable prototype
   Two roles, one set of parts: the receptionist's product and the doctor's
   product share rows, rules and type, and differ in what each one is for.
   Demo data is the clinic system's own seed (Nour Clinic / عيادة النور,
   د. سارة أحمد cardiology 350, د. عمر خالد dermatology 250, follow-up 175,
   INV-2026-xxxx numbering, the same patients and their allergies).
   ============================================================ */

const money = n => n.toLocaleString('en-US');

const D = {
  clinic: { name: 'عيادة النور', code: 'NOUR-1001' },
  doctors: {
    sara: { name: 'د. سارة أحمد', spec: 'قلب' },
    omar: { name: 'د. عمر خالد', spec: 'جلدية' }
  },
  patients: {
    p1: { name: 'أحمد مصطفى', sex: 'ذكر', age: 46, file: '0001', phone: '0101 234 5678', doc: 'sara',
          blood: 'A+', nid: '28003140101234', addr: 'شبرا الخيمة — شارع النيل',
          allergies: 'بنسلين', chronic: 'ارتفاع ضغط الدم', last: '6 ديسمبر', vit: '130/85 · 82 كجم' },
    p2: { name: 'فاطمة إبراهيم', sex: 'أنثى', age: 34, file: '0002', phone: '0102 345 6789', doc: 'omar',
          blood: 'O+', nid: '29207210101235', addr: 'القاهرة — مدينة نصر',
          allergies: 'لا يوجد', chronic: 'أنيميا نقص حديد', last: '6 ديسمبر', vit: '—' },
    p3: { name: 'محمود علي', sex: 'ذكر', age: 51, file: '0003', phone: '0103 456 7890', doc: 'sara',
          blood: 'B+', nid: '—', addr: 'الجيزة — الدقي',
          allergies: 'أسبرين وNSAIDs', chronic: 'ارتفاع ضغط الدم', last: '18 نوفمبر', vit: '145/95 · 88 كجم' },
    p4: { name: 'نورهان سمير', sex: 'أنثى', age: 28, file: '0004', phone: '0104 567 8901', doc: 'omar',
          blood: 'AB+', nid: '—', addr: 'القاهرة — المعادي', allergies: 'لا يوجد', chronic: 'لا يوجد', last: '20 أكتوبر', vit: '—' },
    p5: { name: 'خالد يوسف', sex: 'ذكر', age: 41, file: '0005', phone: '0105 678 9012', doc: 'sara',
          blood: 'A+', nid: '—', addr: 'القاهرة — مصر الجديدة', allergies: 'لا يوجد', chronic: 'لا يوجد', last: '2 نوفمبر', vit: '120/80 · 79 كجم' },
    p6: { name: 'سلمى عبد الله', sex: 'أنثى', age: 39, file: '0006', phone: '0106 789 0123', doc: 'sara',
          blood: 'O−', nid: '—', addr: 'القاهرة — الزمالك', allergies: 'لا يوجد', chronic: 'لا يوجد', last: 'أول زيارة', vit: '—' },
    p7: { name: 'يوسف الشريف', sex: 'ذكر', age: 23, file: '0007', phone: '0107 890 1234', doc: 'omar',
          blood: 'A+', nid: '—', addr: 'شبرا الخيمة', allergies: 'لا يوجد', chronic: 'لا يوجد', last: 'أول زيارة', vit: '—' },
    p8: { name: 'هدى فتحي', sex: 'أنثى', age: 57, file: '0008', phone: '0108 901 2345', doc: 'omar',
          blood: 'B+', nid: '—', addr: 'القاهرة — شبرا', allergies: 'سلفا', chronic: 'سكري نوع 2', last: '9 نوفمبر', vit: '—' },
    p9: { name: 'منى رشدي', sex: 'أنثى', age: 31, file: '0009', phone: '0109 012 3456', doc: 'sara',
          blood: 'A+', nid: '—', addr: 'القاهرة — حلوان', allergies: 'لا يوجد', chronic: 'لا يوجد', last: '12 سبتمبر', vit: '—' }
  },
  appts: [
    { t: '09:00', p: 'p1', type: 'كشف قلب', doc: 'sara', st: 'خلص', amt: 350, inv: 'INV-2026-0012', paid: true, dx: 'ضغط مستقر — نفس الجرعة' },
    { t: '09:30', p: 'p2', type: 'متابعة', doc: 'omar', st: 'خلص', amt: 175, inv: 'INV-2026-0013', paid: true, dx: 'أنيميا نقص حديد — مطلوب تحليل' },
    { t: '10:15', p: 'p3', type: 'كشف قلب', doc: 'sara', st: 'عند الدكتور', amt: 350, inv: 'INV-2026-0014', paid: false },
    { t: '11:00', p: 'p4', type: 'كشف جلدية', doc: 'omar', st: 'وصل', amt: 250, inv: 'INV-2026-0015', paid: false },
    { t: '11:30', p: 'p5', type: 'متابعة', doc: 'sara', st: 'وصل', amt: 175, inv: 'INV-2026-0016', paid: false },
    { t: '12:00', p: 'p6', type: 'كشف قلب', doc: 'sara', st: 'محجوز', amt: 350, inv: 'INV-2026-0017', paid: false },
    { t: '12:30', p: 'p7', type: 'كشف جلدية', doc: 'omar', st: 'محجوز', amt: 250, inv: 'INV-2026-0018', paid: false },
    { t: '13:00', p: 'p8', type: 'متابعة', doc: 'omar', st: 'محجوز', amt: 175, inv: 'INV-2026-0019', paid: false },
    { t: '16:30', p: 'p9', type: 'كشف قلب', doc: 'sara', st: 'ملغي', amt: 350, inv: '—', paid: false }
  ],
  visits: {
    p1: [
      { d: '31/12', doc: 'د. سارة أحمد', dx: 'متابعة ضغط — القراءة منتظمة', amt: 350, open: true },
      { d: '6/12', doc: 'د. سارة أحمد', dx: 'ارتفاع ضغط الدم، منتظم', amt: 350 },
      { d: '2/10', doc: 'د. سارة أحمد', dx: 'ارتفاع ضغط الدم', amt: 350 },
      { d: '14/7', doc: 'د. سارة أحمد', dx: 'أول زيارة — تشخيص مبدئي', amt: 350 }
    ],
    p2: [
      { d: '31/12', doc: 'د. عمر خالد', dx: 'متابعة أنيميا — نتيجة HbA1c', amt: 175, open: true },
      { d: '6/12', doc: 'د. عمر خالد', dx: 'اشتباه أنيميا نقص حديد', amt: 175 }
    ],
    p3: [
      { d: '31/12', doc: 'د. سارة أحمد', dx: 'زيارة جارية — لم تُحفظ', amt: 350, open: true },
      { d: '18/11', doc: 'د. سارة أحمد', dx: 'ضغط غير منتظم', amt: 350 },
      { d: '30/9', doc: 'د. سارة أحمد', dx: 'ضغط مرتفع', amt: 350 }
    ]
  },
  labs: {
    p1: [
      { n: 'HbA1c', v: '6.1', u: '%', ref: '4.0 – 5.6', flag: 'عالي', d: '6/12' },
      { n: 'Fasting glucose', v: '96', u: 'mg/dL', ref: '70 – 100', flag: 'طبيعي', d: '6/12' }
    ],
    p2: [
      { n: 'Hemoglobin', v: '10.4', u: 'g/dL', ref: '12 – 16', flag: 'منخفض', d: '31/12' },
      { n: 'Ferritin', v: '11', u: 'ng/mL', ref: '15 – 150', flag: 'منخفض', d: '31/12' }
    ]
  },
  invoices: {
    p1: [{ no: 'INV-2026-0012', amt: 350, st: 'مدفوعة', d: '31/12' }, { no: 'INV-2026-0001', amt: 350, st: 'مدفوعة', d: '6/12' }],
    p2: [{ no: 'INV-2026-0013', amt: 175, st: 'مدفوعة', d: '31/12' }],
    p3: [{ no: 'INV-2026-0014', amt: 350, st: 'مفتوحة', d: '31/12' }]
  },
  rx: [
    { d: 'Norvasc 5 mg', ing: 'أملوديبين', dose: 'قرص', freq: 'مرة يومياً', days: 30 },
    { d: 'Aspocid 75 mg', ing: 'أسبرين', dose: 'قرص', freq: 'مرة يومياً', days: 30 }
  ],
  consult: {
    p1: { note: 'متابعة', complaint: 'بيتابع الضغط. قياس البيت آخر أسبوع 140/90 تقريباً، ومفيش دوخة ولا صداع.',
          bp: '130/85', pulse: '88', temp: '37.0', w: '82', h: '174', bmi: '27.1',
          dx: 'ارتفاع ضغط الدم — مستقر على نفس الجرعة', dxNote: 'ضغط مستقر', followNote: 'بعد 3 أسابيع',
          follow: 'متابعة 21 يناير · قياس الضغط في البيت وتسجيله' },
    p3: { note: 'كشف', complaint: 'صداع من يومين، وقراءة الضغط في البيت 150/95. بياكل مالح كتير وبيبطل الدوا لما يبقى كويس.',
          bp: '145/95', pulse: '92', temp: '36.8', w: '88', h: '172', bmi: '29.7',
          dx: 'ارتفاع ضغط الدم — غير منتظم، محتاج تعديل الجرعة', dxNote: 'ضغط غير منتظم', followNote: 'بعد أسبوعين',
          follow: 'متابعة بعد أسبوعين · تسجيل الضغط مرتين في اليوم' }
  },
  share: [
    { d: '31/12', p: 'p1', type: 'كشف قلب', base: 350, amt: 140 },
    { d: '29/12', p: 'p5', type: 'متابعة', base: 175, amt: 70 },
    { d: '28/12', p: 'p6', type: 'كشف قلب', base: 350, amt: 140 },
    { d: '24/12', p: 'p3', type: 'كشف قلب', base: 350, amt: 140 }
  ]
};

const NAV = {
  reception: [['home', 'الاستقبال'], ['file', 'الملف'], ['money', 'الفلوس']],
  doctor: [['home', 'النهاردة'], ['file', 'الملف'], ['visit', 'الزيارة'], ['share', 'نصيبي']]
};

const S = {
  role: 'reception',
  screen: 'home',
  patient: 'p1',
  open: { c: 1, v: 1, x: 0, dx: 1, rx: 1 },
  saved: false, closed: false, added: 0
};

const P = () => D.patients[S.patient];
const myAppts = () => D.appts.filter(a => a.doc === 'sara');

/* ---------- patient strip: identical position and geometry on every screen ---------- */
function strip() {
  if (S.screen === 'home' && S.role === 'reception') {
    return `<div class="ps-name">قائمة النهاردة</div>
      <div class="ps-meta">9 مواعيد · د. سارة أحمد و د. عمر خالد · من <b>9:00</b> لـ <b>17:00</b> · استقبال: منى حسن</div>`;
  }
  if (S.screen === 'home') {
    const m = myAppts();
    return `<div class="ps-name">النهاردة · د. سارة أحمد</div>
      <div class="ps-meta">${m.length} مواعيد ليك · <b>1 عندك</b> · 1 مستني · 2 جايين · 1 ملغي · قلب</div>`;
  }
  if (S.screen === 'money') {
    return `<div class="ps-name">الفلوس · النهاردة</div>
      <div class="ps-meta">9 فواتير · <b>2 مدفوعة</b> · 7 مفتوحة · الخزنة مفتوحة · استقبال: منى حسن</div>`;
  }
  if (S.screen === 'share') {
    return `<div class="ps-name">نصيبي · د. سارة أحمد</div>
      <div class="ps-meta">40% من الكشف والمتابعة · بيتحسب بعد تحصيل الفاتورة</div>`;
  }
  const p = P();
  return `<div class="ps-name">${p.name}</div>
    <div class="ps-meta">${p.sex} · ${p.age} سنة · ملف <b>${p.file}</b> · ${D.doctors[p.doc].name} · آخر زيارة ${p.last}</div>`;
}

/* ---------- reception home: the queue ---------- */
function receptionHome() {
  const done = D.appts.filter(a => a.st === 'خلص').length;
  const wait = D.appts.filter(a => a.st === 'وصل' || a.st === 'عند الدكتور').length;
  const collected = D.appts.filter(a => a.paid).reduce((s, a) => s + a.amt, 0);
  const rows = D.appts.map(a => {
    const p = D.patients[a.p];
    const cls = a.st === 'عند الدكتور' ? 'row r-day now' : 'row r-day';
    const stc = a.st === 'خلص' ? 'st-done' : a.st === 'ملغي' ? 'st-void' : a.st === 'محجوز' ? 'st-booked' : a.st === 'عند الدكتور' ? 'st-in' : 'st-wait';
    return `<button class="${cls}" data-patient="${a.p}">
      <span class="c-time">${a.t}</span>
      <span class="c-name">${p.name}</span>
      <span class="c-type">${a.type}</span>
      <span class="c-state ${stc}">${a.st}</span>
      <span class="c-amt">${money(a.amt)}</span>
      <span class="c-chev">‹</span>
    </button>`;
  }).join('');

  return `
  <div class="kpis">
    <div class="kpi"><div class="k-l">مواعيد</div><div class="k-v">${9 + S.added}</div></div>
    <div class="kpi"><div class="k-l">خلص</div><div class="k-v">${done}</div></div>
    <div class="kpi"><div class="k-l">مستني</div><div class="k-v">${wait}</div></div>
    <div class="kpi"><div class="k-l">محصّل · ج.م</div><div class="k-v">${money(collected)}</div></div>
  </div>

  <div class="actions">
    <button class="act primary" id="add">حجز جديد</button>
    <span class="spacer"></span>
    <button class="act quiet" data-go="money">الفلوس</button>
  </div>

  <div class="sec">
    <div class="sec-h"><h2>الطابور</h2><span class="sec-meta">9 مواعيد</span></div>
    <div class="thead r-day"><span>الوقت</span><span>المريض</span><span>النوع</span><span>الحالة</span><span class="c-amt">المبلغ</span><span></span></div>
    ${rows}
    ${S.added ? `<div class="row r-day"><span class="c-time">14:00</span><span class="c-name">سارة منير</span><span class="c-type">كشف قلب</span><span class="c-state st-booked">محجوز</span><span class="c-amt">350</span><span class="c-chev">‹</span></div>` : ''}
  </div>

  <div class="foot">
    تحليلين مستنيين نتيجة لفاطمة إبراهيم · فاتورة قديمة مفتوحة بـ 225 ج.م ·
    <a href="#" data-go="money">افتح الفلوس</a>
  </div>`;
}

/* ---------- doctor home: a worklist, not a queue ---------- */
function doctorHome() {
  const m = myAppts();
  const inRoom = m.find(a => a.st === 'عند الدكتور');
  const next = m.filter(a => a.st === 'وصل' || a.st === 'محجوز');
  const done = m.filter(a => a.st === 'خلص');

  const nowBlock = inRoom ? `
    <div class="nowblock">
      <div class="nb-l">عندك في الأوضة</div>
      <button class="nb-name" data-patient="${inRoom.p}">${D.patients[inRoom.p].name}</button>
      <div class="nb-meta">${inRoom.t} · ${inRoom.type} · ملف ${D.patients[inRoom.p].file} · ${D.patients[inRoom.p].age} سنة · ${D.patients[inRoom.p].sex}</div>
      <div class="nb-alert">حساسية ${D.patients[inRoom.p].allergies} · ضغط آخر زيارة ${D.patients[inRoom.p].vit}</div>
      <div class="nb-act"><button class="act primary" data-openvisit="${inRoom.p}">افتح الزيارة</button></div>
    </div>` : '';

  const nextRows = next.map(a => `
    <button class="row r-visit" data-patient="${a.p}">
      <span class="c-time">${a.t}</span>
      <span class="c-stack"><span class="c-name">${D.patients[a.p].name}</span><span class="c-sub">${a.type}</span></span>
      <span class="c-state ${a.st === 'وصل' ? 'st-wait' : 'st-booked'}">${a.st}</span>
      <span class="c-amt"></span>
      <span class="c-chev">‹</span>
    </button>`).join('');

  const doneRows = done.map(a => `
    <button class="row r-visit" data-patient="${a.p}">
      <span class="c-time">${a.t}</span>
      <span class="c-stack"><span class="c-name">${D.patients[a.p].name}</span><span class="c-sub">${a.dx}</span></span>
      <span class="c-state st-done">خلص</span>
      <span class="c-amt"></span>
      <span class="c-chev">‹</span>
    </button>`).join('');

  return `
  ${nowBlock}

  <div class="sec">
    <div class="sec-h"><h2>بعد كده</h2><span class="sec-meta">${next.length}</span></div>
    ${nextRows}
  </div>

  <div class="sec">
    <div class="sec-h"><h2>خلصوا النهاردة</h2><span class="sec-meta">${done.length}</span></div>
    ${doneRows}
  </div>

  <div class="sec">
    <div class="sec-h"><h2>محتاج مراجعة</h2></div>
    <button class="row r-visit" data-patient="p2">
      <span class="c-time">31/12</span>
      <span class="c-stack"><span class="c-name">فاطمة إبراهيم — HbA1c 6.1</span><span class="c-sub">أعلى من الطبيعي · نتيجة من د. عمر خالد</span></span>
      <span class="c-state st-in">راجعها</span>
      <span class="c-amt"></span>
      <span class="c-chev">‹</span>
    </button>
  </div>

  <div class="foot">شاشتك فيها مرضاك وملفاتهم بس. الفلوس والمواعيد الجديدة على شاشة الاستقبال.</div>`;
}

/* ---------- patient file ---------- */
function file() {
  const p = P();
  const vs = D.visits[S.patient] || [];
  const inv = D.invoices[S.patient] || [];
  const labs = D.labs[S.patient] || [];
  const reception = S.role === 'reception';

  const vrows = vs.length ? vs.map(v => `
    <${reception ? 'div' : 'button'} class="row r-visit"${reception ? '' : ' data-go="visit"'}>
      <span class="c-time">${v.d}</span>
      <span class="c-stack"><span class="c-name">${v.dx}</span><span class="c-sub">${v.doc}</span></span>
      <span class="c-state ${v.open ? 'st-in' : 'st-done'}">${v.open ? 'مفتوحة' : 'مقفولة'}</span>
      <span class="c-amt">${reception ? money(v.amt) : ''}</span>
      <span class="c-chev">${reception ? '' : '‹'}</span>
    </${reception ? 'div' : 'button'}>`).join('')
    : `<div class="foot">مفيش زيارات قبل كده. دي أول زيارة للمريض.</div>`;

  const irows = inv.length ? inv.map(i => `
    <div class="row r-day">
      <span class="c-time">${i.d}</span>
      <span class="c-name"><bdi dir="ltr">${i.no}</bdi></span>
      <span class="c-type"></span>
      <span class="c-state ${i.st === 'مدفوعة' ? 'st-done' : 'st-wait'}">${i.st}</span>
      <span class="c-amt">${money(i.amt)}</span>
      <span class="c-chev"></span>
    </div>`).join('')
    : `<div class="foot">مفيش فواتير.</div>`;

  const lrows = labs.length ? labs.map(l => `
    <div class="row r-day">
      <span class="c-time">${l.d}</span>
      <span class="c-stack"><span class="c-name"><bdi dir="ltr">${l.n}</bdi></span><span class="c-sub"><bdi dir="ltr">${l.ref}</bdi> ${l.u}</span></span>
      <span class="c-type"></span>
      <span class="c-state ${l.flag === 'طبيعي' ? 'st-done' : 'st-in'}">${l.flag}</span>
      <span class="c-amt">${l.v}</span>
      <span class="c-chev"></span>
    </div>`).join('')
    : `<div class="foot">مفيش تحاليل مسجّلة.</div>`;

  return `
  <div class="actions">
    ${reception
      ? `<button class="act primary" id="book">حجز للمريض</button>
         <button class="act" data-go="money">فاتورة</button>
         <button class="act quiet">تعديل البيانات</button>
         <span class="spacer"></span><button class="act quiet">طباعة</button>`
      : `<button class="act primary" data-go="visit">زيارة جديدة</button>
         <button class="act quiet">طباعة</button>
         <span class="spacer"></span><button class="act quiet">السجل كامل</button>`}
  </div>

  <div class="sec">
    <div class="sec-h"><h2>تنبيهات</h2></div>
    <div class="sec-b">
      <div class="alert"><span class="a-k">حساسية</span><span class="a-v">${p.allergies}</span></div>
      <div class="alert"><span class="a-k">أمراض مزمنة</span><span class="a-v">${p.chronic}</span></div>
      ${reception ? '' : `<div class="alert"><span class="a-k">آخر قياس</span><span class="a-v">${p.vit}</span></div>`}
    </div>
  </div>

  <div class="sec">
    <div class="sec-h"><h2>بيانات المريض</h2><span class="sec-meta">ملف ${p.file}</span></div>
    <div class="sec-b">
      <dl class="dl">
        <dt>الموبايل</dt><dd>${p.phone}</dd>
        <dt>النوع</dt><dd>${p.sex}</dd>
        <dt>السن</dt><dd>${p.age} سنة</dd>
        <dt>فصيلة الدم</dt><dd>${p.blood}</dd>
        ${reception ? `<dt>الرقم القومي</dt><dd>${p.nid}</dd><dt>العنوان</dt><dd>${p.addr}</dd>` : ''}
        <dt>الطبيب</dt><dd>${D.doctors[p.doc].name} — ${D.doctors[p.doc].spec}</dd>
      </dl>
    </div>
  </div>

  <div class="sec">
    <div class="sec-h"><h2>الزيارات</h2><span class="sec-meta">${vs.length}</span></div>
    ${vrows}
  </div>

  ${reception ? `<div class="sec">
    <div class="sec-h"><h2>الفواتير</h2><span class="sec-meta">${inv.length}</span></div>
    ${irows}
  </div>` : ''}

  <div class="sec">
    <div class="sec-h"><h2>التحاليل</h2><span class="sec-meta">آخر نتيجة · الطبيعي</span></div>
    ${lrows}
  </div>

  <div class="foot">${reception
    ? 'الاستقبال بيشوف البيانات والفلوس والمواعيد. مفيش هنا أي حاجة تخص التشخيص.'
    : 'الدكتور بيشوف التاريخ والتشخيص والتحاليل. الفواتير على شاشة الاستقبال.'}</div>`;
}

/* ---------- the visit (doctor) ---------- */
function acc(key, title, note, body) {
  const open = S.open[key] ? ' open' : '';
  return `<section class="acc${open}">
    <button class="acc-h" data-open="${key}"><span class="chev">‹</span><h3>${title}</h3><span class="acc-note">${note || ''}</span></button>
    <div class="acc-b">${body}</div>
  </section>`;
}

function visit() {
  const p = P();
  const c = D.consult[S.patient] || D.consult.p1;
  const appt = D.appts.find(a => a.p === S.patient) || { t: '10:15', type: 'كشف' };
  const rx = D.rx.map(r => `<div class="row-rx">
      <span class="d">${r.d}<br><span class="c-sub">${r.ing}</span></span>
      <span class="m">${r.dose}</span>
      <span class="m">${r.freq}</span>
      <span class="m">${r.days} يوم</span>
      <span class="x">×</span>
    </div>`).join('');

  const al = p.allergies;
  const pickRows = [
    ['Norvasc 5 mg', 'أملوديبين', ''],
    ['Concor 5 mg', 'بيسوبرولول', ''],
    ['Augmentin 1 g', 'أموكسيسيلين', al.indexOf('بنسلين') > -1 ? 'حساسية بنسلين' : ''],
    ['Aspocid 75 mg', 'أسبرين', al.indexOf('أسبرين') > -1 ? 'حساسية أسبرين' : '']
  ].map(([n, ing, warn]) => `<div class="p-row">
      <span class="p-name"${warn ? ' style="text-decoration:line-through;color:var(--ink-4)"' : ''}>${n}</span>
      <span class="p-sub">${ing}</span>${warn ? `<span class="p-warn">${warn}</span>` : ''}
    </div>`).join('');

  const hist = (D.visits[S.patient] || []).slice(0, 3).map(v => `
    <div class="h-row"><span class="h-d">${v.d}</span><span>${v.dx}</span><span class="h-a">${money(v.amt)}</span></div>`).join('');

  return `
  <div class="actions">
    <span class="act" style="color:var(--ink-3)">31 ديسمبر · ${appt.t} · ${D.doctors[p.doc].name} · ${appt.type}</span>
    <span class="spacer"></span>
    <span class="act" style="color:${S.saved ? 'var(--ink-3)' : 'var(--accent)'};font-weight:600">${S.saved ? 'اتحفظت' : 'مش محفوظة'}</span>
  </div>

  ${acc('c', 'الشكوى', c.note, `<div class="field"><div class="f-v">${c.complaint}</div></div>`)}

  ${acc('v', 'العلامات الحيوية', 'اتسجلت 10:18', `
    <div class="vitals">
      <div class="vit"><div class="v-l">ضغط</div><div class="v-v">${c.bp}</div></div>
      <div class="vit"><div class="v-l">نبض</div><div class="v-v">${c.pulse}</div></div>
      <div class="vit"><div class="v-l">حرارة</div><div class="v-v">${c.temp}</div></div>
      <div class="vit"><div class="v-l">وزن</div><div class="v-v">${c.w}<small>كجم</small></div></div>
      <div class="vit"><div class="v-l">طول</div><div class="v-v">${c.h}<small>سم</small></div></div>
      <div class="vit"><div class="v-l">BMI</div><div class="v-v">${c.bmi}</div></div>
    </div>`)}

  ${acc('x', 'الفحص', 'مفيش', `<div class="field"><div class="f-v" style="color:var(--ink-4)">اضغط عشان تكتب نتيجة الفحص</div></div>`)}

  ${acc('dx', 'التشخيص', c.dxNote, `
    <div class="field"><div class="f-l">التشخيص</div><div class="f-v">${c.dx}</div></div>
    <div class="field"><div class="f-l">إضافة دوا</div><input id="drug" placeholder="اكتب اسم الدوا أو المادة الفعالة"></div>
    <div class="pick">${pickRows}</div>`)}

  ${acc('rx', 'الروشتة', `${D.rx.length} أدوية`, `
    <div class="rx">
      <div class="rx-head"><span>الدوا</span><span class="m">الجرعة</span><span class="m">التكرار</span><span class="m">المدة</span><span></span></div>
      ${rx}
    </div>`)}

  ${acc('f', 'متابعة', c.followNote, `<div class="field"><div class="f-v">${c.follow}</div></div>`)}

  ${acc('lab', 'تحاليل مطلوبة', '2 مستنية نتيجة', `
    <div class="hist">
      <div class="h-row"><span class="h-d">مطلوب</span><span>Hemoglobin · Ferritin</span><span class="h-a">—</span></div>
      <div class="h-row"><span class="h-d">6/12</span><span>Fasting glucose · HbA1c</span><span class="h-a">96 · 6.1</span></div>
    </div>`)}

  ${acc('h', 'السجل', `آخر ${Math.min(3, (D.visits[S.patient] || []).length)} زيارات`, `<div class="hist">${hist || '<div class="foot">مفيش زيارات سابقة.</div>'}</div>`)}

  <div class="bottombar">
    <button class="act primary" id="save">${S.saved ? 'اتحفظت 10:41' : 'حفظ الزيارة'}</button>
    <span class="spacer"></span>
    <button class="act quiet">طباعة</button>
    <button class="act quiet">طلب تحليل</button>
  </div>`;
}

/* ---------- money (reception) ---------- */
function moneyScreen() {
  const rows = D.appts.filter(a => a.inv !== '—').map(a => {
    const p = D.patients[a.p];
    const paid = a.paid;
    return `<div class="row r-inv${paid ? '' : ' now'}">
      <span class="c-time">${a.inv.replace('INV-2026-', '')}</span>
      <span class="c-name">${p.name}</span>
      <span class="c-type">${paid ? (a.t === '09:30' ? 'فيزا' : 'كاش') : '—'}</span>
      <span class="c-amt">${money(a.amt)}</span>
      <span class="c-state ${paid ? 'st-done' : 'st-wait'}">${paid ? 'مدفوعة' : 'مفتوحة'}</span>
    </div>`;
  }).join('');

  return `
  <div class="kpis">
    <div class="kpi"><div class="k-l">إيراد · ج.م</div><div class="k-v">750</div></div>
    <div class="kpi"><div class="k-l">مصروف · ج.م</div><div class="k-v">150</div></div>
    <div class="kpi"><div class="k-l">الخزنة · ج.م</div><div class="k-v">600</div></div>
    <div class="kpi"><div class="k-l">أنصبة · ج.م</div><div class="k-v">210</div></div>
  </div>

  <div class="actions">
    <button class="act primary" id="close">${S.closed ? 'اليوم مقفول 5:12 م' : 'اقفل اليوم'}</button>
    <span class="spacer"></span>
    <button class="act quiet">مصروف جديد</button>
  </div>

  <div class="sec">
    <div class="sec-h"><h2>فواتير النهاردة</h2><span class="sec-meta">8 من 9</span></div>
    <div class="thead r-inv"><span>رقم</span><span>المريض</span><span>الطريقة</span><span class="c-amt">المبلغ</span><span>الحالة</span></div>
    ${rows}
  </div>

  <div class="sec">
    <div class="sec-h"><h2>مصروفات</h2><span class="sec-meta">1</span></div>
    <div class="row r-day"><span class="c-time">11:00</span><span class="c-name">جوانتي وسرنجات</span><span class="c-type">مستلزمات</span><span class="c-state st-done">—</span><span class="c-amt">150</span><span class="c-chev"></span></div>
  </div>

  <div class="sec">
    <div class="sec-h"><h2>أنصبة الدكاترة</h2><span class="sec-meta">40% من المحصّل</span></div>
    <div class="row r-day"><span class="c-time">40%</span><span class="c-name">د. سارة أحمد</span><span class="c-type">كشف واحد</span><span class="c-state st-done"></span><span class="c-amt">140</span><span class="c-chev"></span></div>
    <div class="row r-day"><span class="c-time">40%</span><span class="c-name">د. عمر خالد</span><span class="c-type">متابعة واحدة</span><span class="c-state st-done"></span><span class="c-amt">70</span><span class="c-chev"></span></div>
  </div>

  <div class="sec">
    <div class="sec-h"><h2>إقفال اليوم</h2><span class="sec-meta">منى حسن · 5:12 م</span></div>
    <div class="tot"><span class="t-k">محصّل النهاردة</span><span class="t-v">525</span></div>
    <div class="tot"><span class="t-k">فاتورة قديمة اتقفلت</span><span class="t-v">225</span></div>
    <div class="tot"><span class="t-k">مصروف</span><span class="t-v"><bdi dir="ltr">−150</bdi></span></div>
    <div class="tot grand"><span class="t-k">الصافي في الخزنة</span><span class="t-v">600</span></div>
  </div>

  <div class="foot">مفتوح على المريض: 775 ج.م في 3 فواتير (محمود علي، نورهان سمير، خالد يوسف). باقي المواعيد لسه محجوزة.</div>`;
}

/* ---------- my share (doctor) ---------- */
function shareScreen() {
  const rows = D.share.map(r => `
    <div class="row r-day">
      <span class="c-time">${r.d}</span>
      <span class="c-name">${D.patients[r.p].name}</span>
      <span class="c-type">${r.type}</span>
      <span class="c-state st-done"></span>
      <span class="c-amt">${money(r.amt)}</span>
      <span class="c-chev"></span>
    </div>`).join('');

  return `
  <div class="kpis">
    <div class="kpi wide"><div class="k-l">مستحق النهاردة · ج.م</div><div class="k-v">140</div></div>
    <div class="kpi wide"><div class="k-l">مستحق الشهر · ج.م</div><div class="k-v">4,210</div></div>
  </div>

  <div class="sec">
    <div class="sec-h"><h2>الكشف اللي اتحسب</h2><span class="sec-meta">4</span></div>
    <div class="thead r-day"><span>التاريخ</span><span>المريض</span><span>النوع</span><span></span><span class="c-amt">نصيبك</span><span></span></div>
    ${rows}
  </div>

  <div class="sec">
    <div class="sec-h"><h2>آخر صرف</h2></div>
    <div class="tot"><span class="t-k">28 ديسمبر — تحويل إنستاباي</span><span class="t-v">2,100</span></div>
    <div class="tot"><span class="t-k">الباقي مستحق</span><span class="t-v">4,210</span></div>
  </div>

  <div class="foot">النصيب بيتحسب على الفواتير المدفوعة بس. الفواتير المفتوحة بتظهرلك لما الاستقبال يحصّلها.</div>`;
}

/* ---------- render ---------- */
function renderSwitch() {
  const el = document.getElementById('roleswitch');
  el.innerHTML = `
    <button class="rs ${S.role === 'reception' ? 'on' : ''}" data-role="reception">استقبال</button>
    <span class="cb-sep"></span>
    <button class="rs ${S.role === 'doctor' ? 'on' : ''}" data-role="doctor">دكتور</button>`;
}

function renderTabs() {
  const items = NAV[S.role];
  document.getElementById('tabbar').innerHTML = items.map(([k, label]) =>
    `<a class="tab ${S.screen === k ? 'on' : ''}" data-go="${k}" href="#${k}">${label}</a>`).join('');
}

function render() {
  renderSwitch();
  document.getElementById('pstrip').innerHTML = strip();
  const body =
    S.screen === 'home' ? (S.role === 'reception' ? receptionHome() : doctorHome()) :
    S.screen === 'file' ? file() :
    S.screen === 'visit' ? visit() :
    S.screen === 'money' ? moneyScreen() : shareScreen();
  document.getElementById('screen').innerHTML = body;
  renderTabs();
  document.getElementById('screen').scrollTop = 0;
}

function go(screen) {
  const allowed = NAV[S.role].map(x => x[0]);
  S.screen = allowed.includes(screen) ? screen : 'home';
  location.hash = S.screen;
  render();
}

document.addEventListener('click', e => {
  const role = e.target.closest('[data-role]');
  if (role) { S.role = role.dataset.role; go('home'); return; }
  const ov = e.target.closest('[data-openvisit]');
  if (ov) { S.patient = ov.dataset.openvisit; S.saved = false; go('visit'); return; }
  const nav = e.target.closest('[data-go]');
  if (nav) { go(nav.dataset.go); return; }
  const pat = e.target.closest('[data-patient]');
  if (pat) { S.patient = pat.dataset.patient; S.saved = false; go('file'); return; }
  const op = e.target.closest('[data-open]');
  if (op) { const k = op.dataset.open; S.open[k] = !S.open[k]; render(); return; }
  if (e.target.id === 'save') { S.saved = true; render(); return; }
  if (e.target.id === 'add') { S.added = 1; render(); return; }
  if (e.target.id === 'close') { S.closed = true; render(); return; }
  if (e.target.id === 'book') { S.added = 1; go('home'); return; }
});

window.addEventListener('hashchange', () => {
  const h = location.hash.replace('#', '');
  if (h && h !== S.screen) { S.screen = NAV[S.role].some(x => x[0] === h) ? h : S.screen; render(); }
});

const h0 = location.hash.replace('#', '');
if (h0 === 'doctor') { S.role = 'doctor'; S.screen = 'home'; }
else if (h0 === 'share') { S.role = 'doctor'; S.screen = 'share'; }
else if (h0 === 'visit') { S.role = 'doctor'; S.screen = 'visit'; }
else if (h0 === 'money') { S.role = 'reception'; S.screen = 'money'; }
else if (h0 === 'file') { S.screen = 'file'; }
render();
