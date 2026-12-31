/* ============================================================
   عيادتي بلس — native app direction
   Demo data is the clinic system's own seed (Nour Clinic / عيادة النور,
   د. سارة أحمد قلب 350، د. عمر خالد جلدية 250، متابعة 175، INV-2026-xxxx).
   ============================================================ */

const fmt = n => n.toLocaleString('en-US');

/* ---------- icons ---------- */
const I = {
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3.2" y="5" width="17.6" height="15.8" rx="4"/><path d="M8 3v4M16 3v4M3.2 10.2h17.6"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="9.2" cy="8.4" r="3.3"/><path d="M3.6 19.2c.5-3.1 2.8-4.8 5.6-4.8s5.1 1.7 5.6 4.8"/><path d="M16.2 5.7a3 3 0 0 1 0 5.6M17.8 14.9c1.9.6 3 2 3.4 4.3"/></svg>',
  note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><path d="M6.5 3.2h8.2l3.8 3.9v13.7H6.5z"/><path d="M14.4 3.4v4h4"/><path d="M9.4 13h6M9.4 16.4h4.2"/></svg>',
  wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><rect x="3.2" y="6.4" width="17.6" height="13" rx="4"/><path d="M3.2 10.6h17.6"/><circle cx="16.6" cy="15" r="1.15" fill="currentColor" stroke="none"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5.5v13M5.5 12h13"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M5 12.6l4.4 4.4L19 7.6"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="6.2"/><path d="M15.6 15.6L20 20"/></svg>',
  chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><path d="M14.5 6l-6 6 6 6"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 6l6 6-6 6"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M7 7l10 10M17 7L7 17"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="8.4"/><path d="M12 7.6V12l3.2 2"/></svg>'
};

/* ---------- data ---------- */
const D = {
  clinic: { name: 'عيادة النور', code: 'NOUR-1001', hours: '9:00 – 17:00' },
  doctors: {
    sara: { name: 'د. سارة أحمد', short: 'سارة', spec: 'قلب', fee: 350, follow: 175 },
    omar: { name: 'د. عمر خالد', short: 'عمر', spec: 'جلدية', fee: 250, follow: 175 }
  },
  patients: {
    p1: { name: 'أحمد مصطفى', sex: 'ذكر', age: 46, file: '0001', phone: '0101 234 5678', doc: 'sara', blood: 'A+', nid: '28003140101234', addr: 'شبرا الخيمة — شارع النيل', allergies: 'بنسلين', chronic: 'ارتفاع ضغط الدم', last: '6 ديسمبر', vit: '130/85' },
    p2: { name: 'فاطمة إبراهيم', sex: 'أنثى', age: 34, file: '0002', phone: '0102 345 6789', doc: 'omar', blood: 'O+', nid: '29207210101235', addr: 'القاهرة — مدينة نصر', allergies: '', chronic: 'أنيميا نقص حديد', last: '6 ديسمبر', vit: '—' },
    p3: { name: 'محمود علي', sex: 'ذكر', age: 51, file: '0003', phone: '0103 456 7890', doc: 'sara', blood: 'B+', nid: '—', addr: 'الجيزة — الدقي', allergies: 'أسبرين وNSAIDs', chronic: 'ارتفاع ضغط الدم', last: '18 نوفمبر', vit: '145/95' },
    p4: { name: 'نورهان سمير', sex: 'أنثى', age: 28, file: '0004', phone: '0104 567 8901', doc: 'omar', blood: 'AB+', nid: '—', addr: 'القاهرة — المعادي', allergies: '', chronic: '', last: '20 أكتوبر', vit: '—' },
    p5: { name: 'خالد يوسف', sex: 'ذكر', age: 41, file: '0005', phone: '0105 678 9012', doc: 'sara', blood: 'A+', nid: '—', addr: 'القاهرة — مصر الجديدة', allergies: '', chronic: '', last: '2 نوفمبر', vit: '120/80' },
    p6: { name: 'سلمى عبد الله', sex: 'أنثى', age: 39, file: '0006', phone: '0106 789 0123', doc: 'sara', blood: 'O−', nid: '—', addr: 'القاهرة — الزمالك', allergies: '', chronic: '', last: 'أول زيارة', vit: '—' },
    p7: { name: 'يوسف الشريف', sex: 'ذكر', age: 23, file: '0007', phone: '0107 890 1234', doc: 'omar', blood: 'A+', nid: '—', addr: 'شبرا الخيمة', allergies: '', chronic: '', last: 'أول زيارة', vit: '—' },
    p8: { name: 'هدى فتحي', sex: 'أنثى', age: 57, file: '0008', phone: '0108 901 2345', doc: 'omar', blood: 'B+', nid: '—', addr: 'القاهرة — شبرا', allergies: 'سلفا', chronic: 'سكري نوع 2', last: '9 نوفمبر', vit: '—' },
    p9: { name: 'منى رشدي', sex: 'أنثى', age: 31, file: '0009', phone: '0109 012 3456', doc: 'sara', blood: 'A+', nid: '—', addr: 'القاهرة — حلوان', allergies: '', chronic: '', last: '12 سبتمبر', vit: '—' }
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
  consult: {
    p1: { note: 'متابعة', complaint: 'بيتابع الضغط. قياس البيت آخر أسبوع 140/90 تقريباً، ومفيش دوخة ولا صداع.', bp: '130/85', pulse: '88', temp: '37.0', w: '82', h: '174', bmi: '27.1', dx: 'ارتفاع ضغط الدم — مستقر على نفس الجرعة', follow: '21 يناير', followNote: 'بعد 3 أسابيع' },
    p3: { note: 'كشف', complaint: 'صداع من يومين، وقراءة الضغط في البيت 150/95. بياكل مالح كتير وبيبطل الدوا لما يبقى كويس.', bp: '145/95', pulse: '92', temp: '36.8', w: '88', h: '172', bmi: '29.7', dx: 'ارتفاع ضغط الدم — غير منتظم، محتاج تعديل الجرعة', follow: '14 يناير', followNote: 'بعد أسبوعين' }
  },
  rx: [
    { d: 'Norvasc 5 mg', ing: 'أملوديبين', dose: 'قرص', freq: 'مرة يومياً', days: 30 },
    { d: 'Aspocid 75 mg', ing: 'أسبرين', dose: 'قرص', freq: 'مرة يومياً', days: 30 }
  ],
  drugs: [
    { d: 'Norvasc 5 mg', ing: 'أملوديبين' },
    { d: 'Concor 5 mg', ing: 'بيسوبرولول' },
    { d: 'Augmentin 1 g', ing: 'أموكسيسيلين', pen: true },
    { d: 'Aspocid 75 mg', ing: 'أسبرين', asp: true }
  ],
  expenses: [{ t: '11:00', d: 'جوانتي وسرنجات', k: 'مستلزمات', amt: 150 }],
  share: [
    { d: '31/12', p: 'p1', type: 'كشف قلب', amt: 140 },
    { d: '29/12', p: 'p5', type: 'متابعة', amt: 70 },
    { d: '28/12', p: 'p6', type: 'كشف قلب', amt: 140 },
    { d: '24/12', p: 'p3', type: 'كشف قلب', amt: 140 }
  ]
};

const NAV = {
  reception: [['home', 'اليوم', 'cal'], ['patients', 'المرضى', 'users'], ['money', 'الفلوس', 'wallet']],
  doctor: [['home', 'النهاردة', 'cal'], ['patients', 'المرضى', 'users'], ['visit', 'الزيارة', 'note'], ['share', 'نصيبي', 'wallet']]
};

const S = {
  role: 'reception', screen: 'home', patient: 'p1',
  booking: { doc: 'sara', day: 0, slot: null, q: '' },
  q: '', saved: false, closed: false, added: false, sheet: null, tab: 'all'
};

const P = () => D.patients[S.patient];
const initials = n => n.trim().charAt(0);
const myAppts = () => D.appts.filter(a => a.doc === 'sara');
const isReception = () => S.role === 'reception';

/* ---------- small builders ---------- */
const chev = '<span class="r-chev">' + I.chev + '</span>';

function row({ lead = '', title, sub = '', value = '', state = '', chevron = true, act = '', extra = '' }) {
  const inner = `
    ${lead ? `<span class="r-lead">${lead}</span>` : ''}
    <span class="r-main"><span class="r-title">${title}</span>${sub ? `<span class="r-sub">${sub}</span>` : ''}</span>
    ${state ? `<span class="state ${state}">${stateText(state)}</span>` : ''}
    ${value ? `<span class="r-value">${value}</span>` : ''}
    ${chevron ? chev : ''}`;
  const attrs = act ? ` ${act}` : '';
  return `<button class="row"${attrs}>${inner}</button>`;
}

function stateText(cls) {
  return { booked: 'محجوز', arrived: 'وصل', in: 'عند الدكتور', done: 'خلص', cancelled: 'ملغي' }[cls] || '';
}

function stateOf(a) {
  return { 'محجوز': 'booked', 'وصل': 'arrived', 'عند الدكتور': 'in', 'خلص': 'done', 'ملغي': 'cancelled' }[a.st];
}

function section(label, meta, body) {
  return `<section class="section"><div class="label"><h2>${label}</h2>${meta ? `<span class="l-meta">${meta}</span>` : ''}</div>${body}</section>`;
}

function heroReception() {
  const done = D.appts.filter(a => a.st === 'خلص').length;
  const wait = D.appts.filter(a => a.st === 'وصل' || a.st === 'عند الدكتور').length;
  const left = D.appts.filter(a => a.st === 'محجوز').length;
  const pct = Math.round(done / D.appts.length * 100);
  return `<div class="hero">
    <div class="h-top">
      <span class="h-clinic">${D.clinic.name}</span>
      <span class="roleswitch">${roleSwitchHTML()}</span>
    </div>
    <div class="h-big">${D.appts.length} مواعيد النهاردة</div>
    <div class="h-sub">${done} خلصوا · ${wait} مستنيين · ${left} لسه جايين</div>
    <div class="h-progress"><span style="width:${pct}%"></span></div>
    <div class="h-actions">
      <button class="pill" data-go="booking">${I.plus}حجز موعد</button>
      <button class="pill" data-act="arrive">${I.check}تسجيل وصول</button>
      <button class="pill" data-go="money">${I.wallet}تحصيل</button>
    </div>
  </div>`;
}

function heroDoctor() {
  const m = myAppts();
  const done = m.filter(a => a.st === 'خلص').length;
  const pct = Math.round(done / m.length * 100);
  return `<div class="hero">
    <div class="h-top">
      <span class="h-clinic">صباح الخير، ${D.doctors.sara.short}</span>
      <span class="roleswitch">${roleSwitchHTML()}</span>
    </div>
    <div class="h-big">${m.length} مرضى النهاردة</div>
    <div class="h-sub">${done} خلصوا · 1 عندك دلوقتي · 2 جايين</div>
    <div class="h-progress"><span style="width:${pct}%"></span></div>
  </div>`;
}

function roleSwitchHTML() {
  return `<button data-role="reception" class="${S.role === 'reception' ? 'on' : ''}">استقبال</button>
          <button data-role="doctor" class="${S.role === 'doctor' ? 'on' : ''}">دكتور</button>`;
}

function topBar(title, { back = '', sub = '', act = '', roleSwitch = false } = {}) {
  return `<div class="top">
    <div class="t-row">
      ${back ? `<button class="t-back" data-go="${back}">${I.back}${title}</button>` : `<h1>${title}</h1>`}
      ${roleSwitch ? `<span class="roleswitch">${roleSwitchHTML()}</span>` : (act || '')}
    </div>
    ${sub ? `<div class="t-sub">${sub}</div>` : ''}
  </div>`;
}

function patientBar() {
  const p = P();
  return `<div class="patientbar">
    <div class="p-avatar">${initials(p.name)}</div>
    <div class="p-main">
      <div class="p-name">${p.name}</div>
      <div class="p-meta">${p.age} سنة · ملف ${p.file} · ${D.doctors[p.doc].name}</div>
    </div>
    ${p.allergies ? `<span class="p-flag">حساسية</span>` : ''}
  </div>`;
}

/* ---------- screens ---------- */
function screenHome() {
  if (isReception()) {
    const rows = D.appts.map(a => row({
      lead: a.t,
      title: D.patients[a.p].name,
      sub: `${a.type} · ${D.doctors[a.doc].name.replace('د. ', '')} · ${fmt(a.amt)} ج.م`,
      state: stateOf(a),
      chevron: true,
      act: `data-patient="${a.p}"`
    })).join('');
    return `${heroReception()}
      ${section('الطابور', `${D.appts.length} مواعيد`, `<div class="rows">${rows}</div>`)}
      ${section('الفلوس النهاردة', '', `<div class="rows">
        <div class="stat"><span class="s-k">محصّل</span><span class="s-v">525<small>ج.م</small></span></div>
        <div class="stat"><span class="s-k">مستحق على المرضى</span><span class="s-v">775<small>ج.م</small></span></div>
      </div>`)}
      <div class="note">الخزنة مفتوحة · استقبال: منى حسن · ${D.clinic.hours}</div>`;
  }

  const m = myAppts();
  const inRoom = m.find(a => a.st === 'عند الدكتور');
  const next = m.filter(a => a.st === 'وصل' || a.st === 'محجوز');
  const done = m.filter(a => a.st === 'خلص');
  const p = D.patients[inRoom.p];

  const nowPanel = `<div class="nowcard">
    <div class="n-label">دلوقتي عندك</div>
    <div class="n-top">
      <div class="n-avatar">${initials(p.name)}</div>
      <div>
        <div class="n-name">${p.name}</div>
        <div class="n-meta">${inRoom.t} · ${inRoom.type} · ملف ${p.file} · ${p.age} سنة</div>
      </div>
    </div>
    ${p.allergies ? `<div class="n-alert">حساسية ${p.allergies}</div>` : ''}
    <div class="n-vit"><span>ضغط آخر زيارة</span><strong>${p.vit}</strong></div>
    <button class="btn primary" data-patient="${inRoom.p}" data-go="visit">افتح الزيارة</button>
  </div>`;

  return `${heroDoctor()}
    <div class="pad" style="padding-top:var(--sp5)">${nowPanel}</div>
    ${section('بعد كده', `${next.length}`, `<div class="rows">${next.map(a => row({
      lead: a.t, title: D.patients[a.p].name, sub: a.type, state: stateOf(a), act: `data-patient="${a.p}"`
    })).join('')}</div>`)}
    ${section('خلصوا النهاردة', `${done.length}`, `<div class="rows">${done.map(a => row({
      lead: a.t, title: D.patients[a.p].name, sub: a.dx, state: 'done', act: `data-patient="${a.p}"`
    })).join('')}</div>`)}
    <div class="note">شاشتك فيها مرضاك وملفاتهم بس. الفلوس والمواعيد الجديدة على شاشة الاستقبال.</div>`;
}

function screenPatients() {
  const q = S.q.trim();
  const list = Object.entries(D.patients).filter(([k, p]) =>
    (!q || p.name.includes(q) || p.phone.includes(q)) && (S.tab === 'all' || D.appts.some(a => a.p === k)));
  const rows = list.map(([k, p]) => row({
    title: p.name, sub: `${p.age} سنة · ${p.phone}`, value: p.last, chevron: true, act: `data-patient="${k}"`
  })).join('');

  return `${topBar('المرضى', { roleSwitch: true })}
    <div class="pad" style="padding-top:var(--sp3)">
      <div class="field">${I.search}<input id="q" placeholder="ابحث بالاسم أو الموبايل" value="${q}"></div>
    </div>
    <div class="pad" style="padding-top:var(--sp3)">
      <div class="segmented">
        <button data-tab="all" class="${S.tab === 'all' ? 'on' : ''}">كل المرضى</button>
        <button data-tab="today" class="${S.tab === 'today' ? 'on' : ''}">النهاردة</button>
      </div>
    </div>
    ${section(`${list.length} مريض`, '', `<div class="rows">${rows || '<div class="empty">مفيش نتايج بالاسم ده.</div>'}</div>`)}
    <div class="note">اضغط على أي مريض يفتح ملفه كامل.</div>`;
}

function screenFile() {
  const p = P();
  const vs = D.visits[S.patient] || [];
  const inv = D.invoices[S.patient] || [];
  const labs = D.labs[S.patient] || [];
  const r = isReception();

  const alerts = `<div class="rows">
      <div class="stat"><span class="s-k">حساسية</span><span class="s-v" style="font-size:var(--t-head);color:${p.allergies ? 'var(--alert)' : 'var(--ink)'}">${p.allergies || 'لا يوجد'}</span></div>
      <div class="stat"><span class="s-k">أمراض مزمنة</span><span class="s-v" style="font-size:var(--t-head)">${p.chronic || 'لا يوجد'}</span></div>
      <div class="stat"><span class="s-k">آخر قياس ضغط</span><span class="s-v" style="font-size:var(--t-head)">${p.vit}</span></div>
    </div>`;

  const data = `<div class="rows">
      <div class="stat"><span class="s-k">الموبايل</span><span class="s-v" style="font-size:var(--t-body)">${p.phone}</span></div>
      <div class="stat"><span class="s-k">النوع والسن</span><span class="s-v" style="font-size:var(--t-body)">${p.sex} · ${p.age} سنة</span></div>
      <div class="stat"><span class="s-k">فصيلة الدم</span><span class="s-v" style="font-size:var(--t-body)">${p.blood}</span></div>
      ${r ? `<div class="stat"><span class="s-k">الرقم القومي</span><span class="s-v" style="font-size:var(--t-body)">${p.nid}</span></div>
             <div class="stat"><span class="s-k">العنوان</span><span class="s-v" style="font-size:var(--t-body)">${p.addr}</span></div>` : ''}
    </div>`;

  const vrows = vs.length ? vs.map(v => row({
    lead: v.d, title: v.dx, sub: v.doc + (v.open ? ' · مفتوحة' : ''), value: r ? fmt(v.amt) : '', act: r ? '' : 'data-go="visit"'
  })).join('') : '<div class="empty">مفيش زيارات قبل كده. دي أول زيارة للمريض.</div>';

  const irows = inv.length ? inv.map(i => row({
    lead: i.d, title: `<bdi dir="ltr">${i.no}</bdi>`, sub: i.st, value: fmt(i.amt), chevron: false
  })).join('') : '<div class="empty">مفيش فواتير.</div>';

  const lrows = labs.length ? labs.map(l => row({
    lead: l.d, title: `<bdi dir="ltr">${l.n}</bdi>`, sub: `<bdi dir="ltr">${l.ref} ${l.u}</bdi>`,
    value: l.v, state: l.flag === 'طبيعي' ? 'done' : 'in', chevron: false
  })).join('') : '<div class="empty">مفيش تحاليل مسجّلة.</div>';

  return `${topBar('الملف', { back: 'المرضى' })}${patientBar()}
    ${section('تنبيهات', '', alerts)}
    ${section('بيانات المريض', '', data)}
    ${section('الزيارات', `${vs.length}`, `<div class="rows">${vrows}</div>`)}
    ${r ? section('الفواتير', `${inv.length}`, `<div class="rows">${irows}</div>`) : ''}
    ${section('التحاليل', 'آخر نتيجة', `<div class="rows">${lrows}</div>`)}
    <div class="btn-row">
      ${r ? `<button class="btn ghost" data-go="booking">حجز للمريض</button>` : `<button class="btn primary" data-go="visit">زيارة جديدة</button>`}
    </div>`;
}

function screenBooking() {
  const b = S.booking;
  const days = ['النهاردة', 'بكرة', 'السبت', 'الأحد', 'الاتنين', 'التلات', 'الأربع'];
  const slots = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00'];
  const taken = ['09:00', '10:30', '11:30'];
  const list = Object.entries(D.patients).filter(([k, p]) => !b.q || p.name.includes(b.q) || p.phone.includes(b.q)).slice(0, 4);
  const picked = b.patient ? D.patients[b.patient] : null;

  return `${topBar('حجز موعد', { back: 'اليوم' })}
    ${section('المريض', picked ? picked.name : 'اختار المريض', `<div class="rows">
      ${picked ? row({ title: picked.name, sub: `${picked.age} سنة · ${picked.phone}`, value: 'تغيير', chevron: false, act: 'data-act="unpick"' })
        : `<div class="pad" style="padding:var(--sp3) var(--sp5)"><div class="field">${I.search}<input id="bq" placeholder="ابحث بالاسم أو الموبايل" value="${b.q}"></div></div>
           ${list.map(([k, p]) => row({ title: p.name, sub: `${p.age} سنة · ${p.phone}`, act: `data-pick="${k}"` })).join('')}`}
    </div>`)}
    ${section('الطبيب', '', `<div class="pad"><div class="segmented">
      <button data-doc="sara" class="${b.doc === 'sara' ? 'on' : ''}">د. سارة · قلب</button>
      <button data-doc="omar" class="${b.doc === 'omar' ? 'on' : ''}">د. عمر · جلدية</button>
    </div></div>`)}
    ${section('اليوم', '', `<div class="chips">${days.map((d, i) =>
      `<button class="chip ${b.day === i ? 'on' : ''}" data-day="${i}">${d}</button>`).join('')}</div>`)}
    ${section('المواعيد المتاحة', `${D.doctors[b.doc].fee} ج.م`, `<div class="slotgrid">${slots.map(s =>
      `<button class="slot ${taken.includes(s) ? 'off' : ''} ${b.slot === s ? 'on' : ''}" data-slot="${s}" ${taken.includes(s) ? 'disabled' : ''}>${s}</button>`).join('')}</div>`)}
    <div class="note">الميعاد بيتمسك 10 دقايق، والاستقبال بيبعت رسالة واتساب تأكيد بعد الحجز.</div>
    <div class="actionbar no-tabs">
      <button class="btn primary" id="confirm" ${(!b.patient || !b.slot) ? 'disabled' : ''}>تأكيد الحجز${b.slot ? ' · ' + b.slot : ''}</button>
    </div>`;
}

function screenVisit() {
  const p = P();
  const c = D.consult[S.patient] || D.consult.p1;
  const appt = D.appts.find(a => a.p === S.patient) || { t: '10:15', type: 'كشف' };

  const picks = D.drugs.map(d => {
    const warn = (d.pen && p.allergies.includes('بنسلين')) ? 'حساسية بنسلين' : (d.asp && p.allergies.includes('أسبرين')) ? 'حساسية أسبرين' : '';
    return `<div class="p-row ${warn ? 'blocked' : ''}"><span class="p-name">${d.d}</span><span class="p-sub">${d.ing}</span>${warn ? `<span class="p-warn">${warn}</span>` : ''}</div>`;
  }).join('');

  const rx = D.rx.map(r => `<div class="rxrow">
      <span class="x-main"><span class="x-name">${r.d}</span><span class="x-meta">${r.ing} · ${r.dose} · ${r.freq} · ${r.days} يوم</span></span>
      <span class="x-del">${I.x}</span>
    </div>`).join('');

  return `${topBar('الزيارة', { back: 'النهاردة', act: `<span class="t-act">${appt.t} · ${appt.type}</span>` })}${patientBar()}
    ${section('الشكوى', c.note, `<div class="block"><div class="b-text">${c.complaint}</div></div>`)}
    ${section('العلامات الحيوية', 'اتسجلت 10:18', `<div class="vitals">
      <div class="vital"><div class="v-l">ضغط</div><div class="v-v">${c.bp}</div></div>
      <div class="vital"><div class="v-l">نبض</div><div class="v-v">${c.pulse}</div></div>
      <div class="vital"><div class="v-l">حرارة</div><div class="v-v">${c.temp}</div></div>
      <div class="vital"><div class="v-l">وزن</div><div class="v-v">${c.w}<small>كجم</small></div></div>
    </div>`)}
    ${section('التشخيص', '', `<div class="block">
      <div class="b-text">${c.dx}</div>
      <div class="b-label" style="margin-top:var(--sp4)">إضافة دوا</div>
      <div class="field">${I.search}<input id="drug" placeholder="اسم الدوا أو المادة الفعالة"></div>
    </div><div class="pick">${picks}</div>`)}
    ${section('الروشتة', `${D.rx.length} أدوية`, `<div class="block">${rx}</div>`)}
    ${section('متابعة', '', `<div class="block"><div class="b-text">متابعة ${c.follow} · ${c.followNote}</div></div>`)}
    <div class="actionbar">
      <button class="btn primary" id="save">${S.saved ? 'اتحفظت ✓' : 'حفظ الزيارة'}</button>
      ${S.role === 'reception' ? `<button class="btn quiet" data-go="money" style="flex:0 0 120px">فاتورة</button>` : ''}
    </div>`;
}

function screenMoney() {
  const rows = D.appts.filter(a => a.inv !== '—').map(a => row({
    lead: a.inv.replace('INV-2026-', ''),
    title: D.patients[a.p].name,
    sub: `${a.type} · ${a.paid ? 'مدفوعة' : 'مفتوحة'}`,
    value: fmt(a.amt),
    state: a.paid ? 'done' : '',
    chevron: false
  })).join('');

  return `<div class="hero">
      <div class="h-top"><span class="h-clinic">الفلوس · النهاردة</span><span class="roleswitch">${roleSwitchHTML()}</span></div>
      <div class="h-big">750 <span style="font-size:var(--t-head);font-weight:500;opacity:.8">ج.م</span></div>
      <div class="h-sub">محصّل النهاردة · الخزنة 600 · مصروف 150</div>
    </div>
    ${section('إقفال اليوم', S.closed ? 'مقفول 5:12 م' : 'مفتوح', `<div class="rows">
      <div class="stat"><span class="s-k">محصّل النهاردة</span><span class="s-v">525<small>ج.م</small></span></div>
      <div class="stat"><span class="s-k">فاتورة قديمة اتقفلت</span><span class="s-v">225<small>ج.م</small></span></div>
      <div class="stat"><span class="s-k">مصروف</span><span class="s-v"><bdi dir="ltr">−150</bdi><small>ج.م</small></span></div>
      <div class="stat"><span class="s-k">الصافي في الخزنة</span><span class="s-v">600<small>ج.م</small></span></div>
    </div>`)}
    ${section('فواتير النهاردة', '8 من 9', `<div class="rows">${rows}</div>`)}
    ${section('مصروفات', '1', `<div class="rows">${D.expenses.map(e => row({
      lead: e.t, title: e.d, sub: e.k, value: fmt(e.amt), chevron: false
    })).join('')}</div>`)}
    ${section('أنصبة الدكاترة', '40%', `<div class="rows">
      ${row({ title: 'د. سارة أحمد', sub: 'كشف واحد · 40%', value: '140', chevron: false })}
      ${row({ title: 'د. عمر خالد', sub: 'متابعة واحدة · 40%', value: '70', chevron: false })}
    </div>`)}
    <div class="btn-row"><button class="btn primary" id="close">${S.closed ? 'اليوم مقفول' : 'اقفل اليوم'}</button></div>
    <div class="note">مفتوح على المريض 775 ج.م في 3 فواتير (محمود علي، نورهان سمير، خالد يوسف).</div>`;
}

function screenShare() {
  return `<div class="hero">
      <div class="h-top"><span class="h-clinic">نصيبي · د. سارة أحمد</span><span class="roleswitch">${roleSwitchHTML()}</span></div>
      <div class="h-big">4,210 <span style="font-size:var(--t-head);font-weight:500;opacity:.8">ج.م</span></div>
      <div class="h-sub">مستحق الشهر · النهاردة 140 · آخر صرف 28/12</div>
    </div>
    ${section('الكشف اللي اتحسب', `${D.share.length}`, `<div class="rows">${D.share.map(s => row({
      lead: s.d, title: D.patients[s.p].name, sub: s.type, value: fmt(s.amt), chevron: false
    })).join('')}</div>`)}
    ${section('آخر صرف', '', `<div class="rows">
      <div class="stat"><span class="s-k">28 ديسمبر — إنستاباي</span><span class="s-v">2,100<small>ج.م</small></span></div>
      <div class="stat"><span class="s-k">الباقي مستحق</span><span class="s-v">4,210<small>ج.م</small></span></div>
    </div>`)}
    <div class="note">النصيب بيتحسب على الفواتير المدفوعة بس.</div>`;
}

/* ---------- shell ---------- */
function rail() {
  return `<aside class="rail">
    <div class="r-brand">${D.clinic.name}</div>
    <div class="r-sub">عيادتي بلس · ${D.clinic.code}</div>
    ${NAV[S.role].map(([k, label, icon]) =>
      `<button class="navitem ${S.screen === k ? 'on' : ''}" data-go="${k}">${I[icon]}${label}</button>`).join('')}
    <div class="r-foot">
      <div class="roleswitch">${roleSwitchHTML()}</div>
      <div style="margin-top:12px">${isReception() ? 'منى حسن · استقبال' : 'د. سارة أحمد · قلب'}</div>
    </div>
  </aside>`;
}

function tabbar() {
  return `<nav class="tabbar">${NAV[S.role].map(([k, label, icon]) =>
    `<button class="tab ${S.screen === k ? 'on' : ''}" data-go="${k}">${I[icon]}<span>${label}</span></button>`).join('')}</nav>`;
}

function sheet() {
  if (!S.sheet) return '';
  return `<div class="sheet-wrap" data-act="closesheet"><div class="sheet">
    <div class="grab"></div>
    <h3>${S.sheet.title}</h3>
    <p>${S.sheet.body}</p>
    ${S.sheet.code ? `<div class="code">${S.sheet.code}</div>` : ''}
    <button class="btn primary" data-act="closesheet">تمام</button>
  </div></div>`;
}

function screenBody() {
  switch (S.screen) {
    case 'home': return screenHome();
    case 'patients': return screenPatients();
    case 'file': return screenFile();
    case 'booking': return screenBooking();
    case 'visit': return screenVisit();
    case 'money': return screenMoney();
    case 'share': return screenShare();
    default: return screenHome();
  }
}

function render() {
  const el = document.getElementById('app');
  const body = screenBody();
  el.innerHTML = `<div class="shell">
    ${rail()}
    <div class="content"><div class="screen ${body.includes('class="actionbar') ? 'has-bar' : ''}" id="screen">${body}</div></div>
    ${S.screen === 'booking' ? '' : tabbar()}
  </div>${sheet()}`;
  const sc = document.getElementById('screen');
  if (sc) sc.scrollTop = 0;
}

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const role = e.target.closest('[data-role]');
  if (role) { S.role = role.dataset.role; S.screen = 'home'; render(); return; }

  const go = e.target.closest('[data-go]');
  if (go) { S.screen = go.dataset.go; if (S.screen === 'share') S.role = 'doctor'; render(); return; }

  const pat = e.target.closest('[data-patient]');
  if (pat) {
    S.patient = pat.dataset.patient;
    if (e.target.closest('[data-go]')) { S.screen = e.target.closest('[data-go]').dataset.go; render(); return; }
    S.screen = 'file'; render(); return;
  }

  const pick = e.target.closest('[data-pick]');
  if (pick) { S.booking.patient = pick.dataset.pick; render(); return; }

  const doc = e.target.closest('[data-doc]');
  if (doc) { S.booking.doc = doc.dataset.doc; S.booking.slot = null; render(); return; }

  const day = e.target.closest('[data-day]');
  if (day) { S.booking.day = +day.dataset.day; S.booking.slot = null; render(); return; }

  const slot = e.target.closest('[data-slot]');
  if (slot && !slot.disabled) { S.booking.slot = slot.dataset.slot; render(); return; }

  const tab = e.target.closest('[data-tab]');
  if (tab) { S.tab = tab.dataset.tab; render(); return; }

  const act = e.target.closest('[data-act]');
  if (act) {
    const a = act.dataset.act;
    if (a === 'closesheet') { S.sheet = null; render(); return; }
    if (a === 'unpick') { S.booking.patient = null; render(); return; }
    if (a === 'arrive') {
      S.sheet = { title: 'تسجيل وصول', body: 'اتسجل وصول نورهان سمير 11:00 وحجزت مكانها في الطابور.' };
      render(); return;
    }
  }

  if (e.target.id === 'confirm') {
    const p = D.patients[S.booking.patient];
    S.sheet = { title: 'اتحجز', body: `${p.name} · ${D.doctors[S.booking.doc].name} · ${S.booking.slot}`, code: 'N-4417' };
    render(); return;
  }
  if (e.target.id === 'save') { S.saved = true; render(); return; }
  if (e.target.id === 'close') { S.closed = true; render(); return; }
});

document.addEventListener('input', e => {
  if (e.target.id === 'q') { S.q = e.target.value; render(); const i = document.getElementById('q'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }
  if (e.target.id === 'bq') { S.booking.q = e.target.value; render(); const i = document.getElementById('bq'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }
});

function routeFromHash() {
  const h = location.hash.replace('#', '');
  if (!h) return;
  if (h === 'doctor') { S.role = 'doctor'; S.screen = 'home'; return; }
  if (h === 'share') { S.role = 'doctor'; S.screen = 'share'; return; }
  if (h === 'visit') { S.role = 'doctor'; S.screen = 'visit'; return; }
  if (['patients', 'file', 'booking', 'money'].includes(h)) { S.screen = h; }
}
routeFromHash();
window.addEventListener('hashchange', () => { routeFromHash(); render(); });
render();
