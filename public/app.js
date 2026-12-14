(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const WA = '966570271160';
const SITE = 'https://noore-abaya.com';

const PRODUCTS = [
  { id: 6, name: 'Nooré 6', cat: 'color', catName: 'عبايات ملونة', title: 'عباية كحلي نص بشت', price: 198, old: 220, img: 'assets/p6.jpg', url: '/عبايه-كحلي/p1621533136',
    desc: 'عباية كحلي بقصة نص بشت ونسيج كريب بارد، تمنحك راحة تامة وإطلالة صيفية منعشة طوال اليوم.',
    spec: [['القماش', 'كريب مفسول خفيف وبارد'], ['القصة', 'نص بشت عملية'], ['الملحقات', 'طرحة متناسقة'], ['مدة التنفيذ', '3 إلى 10 أيام عمل'], ['مدة الشحن', '2 إلى 5 أيام عمل']] },
  { id: 5, name: 'Nooré 5', cat: 'formal', catName: 'عبايات رسمية', title: 'عباية سوداء سادة بكلفة يدوية', price: 335, old: 372, img: 'assets/p5.jpg', url: '/عبايه-سوداء-ساده/p1326840200',
    desc: 'عباية سوداء من الكريب الإندونيسي اللامع، تزداد جمالًا بتفاصيل الكلفة اليدوية الناعمة على الأكمام والأمام.',
    spec: [['القماش', 'كريب إندونيسي لامع فاخر'], ['التفاصيل', 'كلفة صنع يدوي على الأكمام والأمام'], ['الملحقات', 'طرحة'], ['مدة التنفيذ', '2 إلى 5 أيام عمل'], ['مدة الشحن', '2 إلى 5 أيام عمل']] },
  { id: 4, name: 'Nooré 4', cat: 'color', catName: 'عبايات ملونة', title: 'عباية عنابي نص بشت', price: 198, old: 220, img: 'assets/p4.jpg', url: '/عبايات-نسائيه/p2096821331',
    desc: 'لون عنابي فاخر بقماش الكريب البارد وقصة نص بشت واسعة، إطلالة ساحرة تجمع الراحة والجمال.',
    spec: [['القماش', 'كريب مفسول خفيف وبارد'], ['القصة', 'نص بشت عملية'], ['الملحقات', 'طرحة متناسقة'], ['مدة التنفيذ', '3 إلى 10 أيام عمل'], ['مدة الشحن', '2 إلى 5 أيام عمل']] },
  { id: 3, name: 'Nooré 3', cat: 'formal', catName: 'عبايات رسمية', title: 'عباية سوداء جاكار منقوش', price: 235, old: 261, img: 'assets/p3.jpg', url: '/عبايات-سوداء-نسائي/p23715259',
    desc: 'عباية سوداء من قماش الجاكار المنقوش بقصة ربع كلوش مريحة، تمنحك إطلالة عملية ومريحة لكل يوم.',
    spec: [['القماش', 'جاكار منقوش أسود بارد وخفيف'], ['القصة', 'ربع كلوش مريحة'], ['الملحقات', 'طرحة متناسقة'], ['مدة التنفيذ', '2 إلى 5 أيام عمل'], ['مدة الشحن', '2 إلى 5 أيام عمل']] },
  { id: 2, name: 'Nooré 2', cat: 'color', catName: 'عبايات ملونة', title: 'عباية حرير كحلي نص كلوش', price: 235, old: 261, img: 'assets/p2.jpg', url: '/عبايه-حرير/p2018906276',
    desc: 'حرير أرمي ناعم بلون كحلي هادئ وقصة نص كلوش انسيابية، تنسق بسهولة مع مختلف الإكسسوارات والحقائب.',
    spec: [['القماش', 'حرير أرمي'], ['اللون', 'كحلي'], ['القصة', 'نص كلوش صيفية'], ['الملحقات', 'طرحة متناسقة'], ['مدة الشحن', '2 إلى 5 أيام عمل']] },
  { id: 1, name: 'Nooré 1', cat: 'color', catName: 'عبايات ملونة', title: 'عباية بني حرير نص كلوش', price: 235, old: 261, img: 'assets/p1.jpg', url: '/عبايه-بني/p458228584',
    desc: 'عباية بنية من الحرير الأرمي الفاخر بقصة نص كلوش خفيفة وأكمام مصممة بعناية تناسب الأجواء الحارة.',
    spec: [['القماش', 'حرير أرمي فاخر'], ['اللون', 'بني'], ['القصة', 'نص كلوش عملية'], ['الملحقات', 'طرحة متناسقة'], ['مدة الشحن', '2 إلى 5 أيام عمل']] },
];
const REVIEWS = [
  { t: 'فوق الرائع، خامة رائعة', p: 'جميلة جدًا على الطبيعة، والخامة فخمة والتفاصيل تجنن.', n: 'ريم الشمري' },
  { t: 'خامة وشياكة فوق الوصف', p: 'العباية تحفة بجد، خامة وشياكة فوق الوصف.', n: 'سارة الحربي' },
  { t: 'بساطة تلتقي بالفخامة', p: 'عبايات أنيقة بلمسات أنثوية لتتألقي بحضور راقٍ لا يُنسى.', n: 'نورة العتيبي' },
];

const fmt = n => n.toLocaleString('en-US') + ' ر.س';
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
let cart = load('noore.cart', {});   // id -> qty
let wish = load('noore.wish', []);
let filter = 'all', sortBy = 'rec';
const save = () => { localStorage.setItem('noore.cart', JSON.stringify(cart)); localStorage.setItem('noore.wish', JSON.stringify(wish)); };
const byId = id => PRODUCTS.find(p => p.id === +id);
const off = p => Math.round((1 - p.price / p.old) * 100);

/* toast */
let tt; const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2200); };

/* overlays */
const veil = $('#veil');
const openers = { drawer: $('#drawer'), menu: $('#menu'), qv: $('#qv'), search: $('#search') };
function open(k) { closeAll(); const el = openers[k]; el.classList.add('on'); el.setAttribute('aria-hidden', 'false'); if (k !== 'qv' && k !== 'search') veil.classList.add('on'); if (k === 'qv') veil.classList.add('on'); document.body.style.overflow = 'hidden'; if (k === 'search') setTimeout(() => $('#searchIn').focus(), 100); }
function closeAll() { Object.values(openers).forEach(e => { e.classList.remove('on'); e.setAttribute('aria-hidden', 'true'); }); veil.classList.remove('on'); document.body.style.overflow = ''; }
veil.addEventListener('click', closeAll);
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeAll(); });
$$('[data-close]').forEach(b => b.addEventListener('click', closeAll));
$('#qv').addEventListener('click', e => { if (e.target.id === 'qv') closeAll(); });
$('#search').addEventListener('click', e => { if (e.target.id === 'search') closeAll(); });

/* products */
const heart = '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>';
const eye = '<svg viewBox="0 0 24 24"><path d="M2 12s3.5-6.500 10-6.500S22 12 22 12s-3.500 6.500-10 6.500S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
function render() {
  let list = PRODUCTS.filter(p => filter === 'all' || p.cat === filter);
  if (sortBy === 'lo') list = [...list].sort((a, b) => a.price - b.price);
  if (sortBy === 'hi') list = [...list].sort((a, b) => b.price - a.price);
  $('#grid').innerHTML = list.map(p => `
    <article class="card">
      <div class="card__m" data-qv="${p.id}">
        <img src="${p.img}" alt="${p.title}" loading="lazy">
        <span class="badge">خصم ${off(p)}%</span>
        <div class="card__a">
          <button class="fav ${wish.includes(p.id) ? 'on' : ''}" data-fav="${p.id}" aria-label="المفضلة">${heart}</button>
          <button data-qv="${p.id}" aria-label="عرض سريع">${eye}</button>
        </div>
      </div>
      <div class="card__b">
        <span class="card__c">${p.name} • ${p.catName}</span>
        <h3 class="card__t"><a href="#" data-qv="${p.id}">${p.title}</a></h3>
        <div class="card__f">
          <div class="price"><b>${fmt(p.price)}</b><s>${p.old}</s></div>
          <button class="add" data-add="${p.id}">أضف للسلة</button>
        </div>
      </div>
    </article>`).join('');
  $('#empty').hidden = list.length > 0;
  $$('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.filter === filter));
}
function setFilter(f, scroll) { filter = f; render(); if (scroll) $('#shop').scrollIntoView({ behavior: 'smooth' }); }
$('#tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setFilter(b.dataset.filter); });
$('#sort').addEventListener('change', e => { sortBy = e.target.value; render(); });
$$('.cat,.pcard [data-filter]').forEach(b => b.addEventListener('click', () => setFilter(b.dataset.filter, true)));

document.addEventListener('click', e => {
  const add = e.target.closest('[data-add]'); if (add) { addToCart(+add.dataset.add, +(add.dataset.q || 1)); return; }
  const fav = e.target.closest('[data-fav]'); if (fav) { toggleWish(+fav.dataset.fav); return; }
  const qv = e.target.closest('[data-qv]'); if (qv) { e.preventDefault(); quick(+qv.dataset.qv); }
});

/* wishlist */
function toggleWish(id) {
  const i = wish.indexOf(id);
  if (i > -1) { wish.splice(i, 1); toast('أُزيلت من المفضلة'); } else { wish.push(id); toast('أُضيفت إلى المفضلة ♥'); }
  save(); render(); updateBadges(); if ($('#qv').classList.contains('on')) quick(id, true);
}
$('#wishBtn').addEventListener('click', () => {
  if (!wish.length) return toast('المفضلة فاضية، اضغطي ♥ على أي عباية');
  open('search'); $('#searchIn').value = ''; showResults(PRODUCTS.filter(p => wish.includes(p.id)), 'مفضلتك');
});

/* cart */
function addToCart(id, q = 1) { cart[id] = (cart[id] || 0) + q; save(); updateBadges(); renderCart(); open('drawer'); }
function setQty(id, q) { if (q <= 0) delete cart[id]; else cart[id] = q; save(); updateBadges(); renderCart(); }
function renderCart() {
  const ids = Object.keys(cart);
  const body = $('#cartBody'), foot = $('#cartFoot');
  if (!ids.length) {
    body.innerHTML = `<div class="cart-empty"><svg viewBox="0 0 24 24"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg><p>سلتك فاضية حاليًا</p><button class="btn btn--plum btn--sm" data-go>تصفحي العبايات</button></div>`;
    foot.innerHTML = ''; foot.hidden = true; return;
  }
  foot.hidden = false;
  body.innerHTML = ids.map(id => { const p = byId(id), q = cart[id]; return `
    <div class="ci"><img src="${p.img}" alt="">
      <div class="ci__i"><b>${p.name}</b><span>${p.title}</span><span class="price"><b>${fmt(p.price * q)}</b></span>
        <div class="ci__r"><div class="qty"><button data-q="${p.id}" data-d="1" aria-label="زيادة">+</button><span>${q}</span><button data-q="${p.id}" data-d="-1" aria-label="نقصان">−</button></div>
        <button class="ci__x" data-rm="${p.id}">حذف</button></div></div></div>`; }).join('');
  const total = ids.reduce((s, id) => s + byId(id).price * cart[id], 0);
  foot.innerHTML = `<div class="sum"><span>المجموع</span><b>${fmt(total)}</b></div><p class="note">يُحسب الشحن عند تأكيد الطلب. مدة الشحن من 2 إلى 5 أيام عمل.</p>
    <a class="btn btn--plum" id="checkout" target="_blank" rel="noopener" href="${waLink()}">أكدي الطلب عبر واتساب</a>
    <button class="btn btn--ghost mt" data-go>متابعة التسوق</button>`;
}
function waLink() {
  const lines = Object.keys(cart).map(id => `• ${byId(id).name} (${byId(id).title}) × ${cart[id]} = ${byId(id).price * cart[id]} ر.س`);
  const total = Object.keys(cart).reduce((s, id) => s + byId(id).price * cart[id], 0);
  return `https://wa.me/${WA}?text=${encodeURIComponent('السلام عليكم، أرغب بطلب:\n' + lines.join('\n') + '\nالمجموع: ' + total + ' ر.س\nالمقاس المطلوب: ')}`;
}
$('#drawer').addEventListener('click', e => {
  const q = e.target.closest('[data-q]'); if (q) setQty(+q.dataset.q, cart[q.dataset.q] + +q.dataset.d);
  const rm = e.target.closest('[data-rm]'); if (rm) setQty(+rm.dataset.rm, 0);
  if (e.target.closest('[data-go]')) { closeAll(); $('#shop').scrollIntoView({ behavior: 'smooth' }); }
});
const openCart = () => { renderCart(); open('drawer'); };
$('#cartBtn').addEventListener('click', openCart);
$$('[data-open-cart]').forEach(b => b.addEventListener('click', openCart));
function updateBadges() {
  const c = Object.values(cart).reduce((a, b) => a + b, 0);
  const cc = $('#cartCount'), wc = $('#wishCount');
  cc.hidden = !c; cc.textContent = c; const bc = $('#barCount'); bc.hidden = !c; bc.textContent = c; wc.hidden = !wish.length; wc.textContent = wish.length;
}

/* quick view */
function quick(id, keep) {
  const p = byId(id);
  $('#qv').innerHTML = `<div class="modal__in">
    <button class="icon-btn modal__x" data-close aria-label="إغلاق"><svg viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18"/></svg></button>
    <div class="modal__img"><img src="${p.img}" alt="${p.title}"></div>
    <div class="modal__t">
      <span class="chip chip--gold" style="align-self:flex-start">${p.catName}</span>
      <h3>${p.name}</h3><p style="font-weight:500">${p.title}</p>
      <div class="price"><b>${fmt(p.price)}</b><s>${p.old}</s><small>خصم ${off(p)}%</small></div>
      <p class="desc">${p.desc}</p>
      <dl class="spec">${p.spec.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('')}</dl>
      <div class="modal__act">
        <button class="btn btn--plum" data-add="${p.id}">أضف للسلة</button>
        <button class="btn btn--ghost" data-fav="${p.id}">${wish.includes(p.id) ? '♥ في المفضلة' : '♡ أضف للمفضلة'}</button>
      </div>
      <a class="modal__link" href="${SITE}${p.url}" target="_blank" rel="noopener">عرض المنتج في المتجر الأصلي ↗</a>
    </div></div>`;
  $$('[data-close]', $('#qv')).forEach(b => b.addEventListener('click', closeAll));
  if (!keep) open('qv');
}

/* search */
function showResults(list, label) {
  $('#searchRes').innerHTML = list.length ? list.map(p => `<button class="sr" data-qv="${p.id}"><img src="${p.img}" alt=""><span><b>${p.name}</b><small>${p.title} • ${fmt(p.price)}</small></span></button>`).join('') : '<p>ما لقينا نتائج، جربي كلمة ثانية.</p>';
  if (label) $('#searchRes').insertAdjacentHTML('afterbegin', `<p style="padding:10px 6px 0;text-align:start;font-weight:500">${label}</p>`);
}
const openSearch = () => { open('search'); showResults(PRODUCTS); };
$('#searchBtn').addEventListener('click', openSearch);
$$('[data-open-search]').forEach(b => b.addEventListener('click', openSearch));
$$('[data-filter-link]').forEach(a => a.addEventListener('click', () => setFilter(a.dataset.filterLink)));
$('#searchIn').addEventListener('input', e => {
  const q = e.target.value.trim().toLowerCase();
  showResults(PRODUCTS.filter(p => (p.name + p.title + p.catName + p.desc).toLowerCase().includes(q)));
});
$('#search').addEventListener('click', e => { if (e.target.closest('[data-qv]')) { const id = +e.target.closest('[data-qv]').dataset.qv; closeAll(); quick(id); } });

/* menu */
$('#menuNav').innerHTML = $$('#nav a').map(a => `<a href="${a.getAttribute('href')}">${a.textContent}</a>`).join('');
$('#menuBtn').addEventListener('click', () => open('menu'));
$('#menuNav').addEventListener('click', e => { if (e.target.closest('a')) closeAll(); });

/* reviews */
(() => {
  const s = $('#revSlides'), d = $('#revDots'); let i = 0, timer;
  s.innerHTML = REVIEWS.map(r => `<blockquote class="quote"><div class="stars" aria-label="5 نجوم">★★★★★</div><h3>${r.t}</h3><p>${r.p}</p><footer>${r.n}<small>عميلة نوري</small></footer></blockquote>`).join('');
  d.innerHTML = REVIEWS.map((_, k) => `<button aria-label="${k + 1}"></button>`).join('');
  const go = n => { i = (n + REVIEWS.length) % REVIEWS.length; $$('.quote').forEach((q, k) => q.classList.toggle('on', k === i)); $$('button', d).forEach((b, k) => b.classList.toggle('on', k === i)); };
  const auto = () => { clearInterval(timer); timer = setInterval(() => go(i + 1), 6000); };
  $('#revNext').onclick = () => { go(i + 1); auto(); }; $('#revPrev').onclick = () => { go(i - 1); auto(); };
  $$('button', d).forEach((b, k) => b.onclick = () => { go(k); auto(); });
  go(0); auto();
})();

/* marquee */
(() => {
  const w = ['عبايات رسمية', 'عبايات ملونة', 'طرحة متناسقة مع كل عباية', 'شحن خلال 2–5 أيام', 'خامات فاخرة', 'تفاصيل يدوية'];
  const row = w.map(x => `<span>${x}</span>`).join('');
  $('.marq__t').innerHTML = row.repeat(3) + row.repeat(3);
})();

/* count-up (ideeps behaviors) */
$$('.hero-tiles b,.stats b').forEach(el => {
  const n = parseInt(el.textContent, 10);
  if (!/^\d+$/.test(el.textContent.trim()) || !n) return;
  let t0; const step = t => { t0 ??= t; const k = Math.min((t - t0) / 900, 1); el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
  el.textContent = '0';
  const o = new IntersectionObserver(e => { if (e[0].isIntersecting) { requestAnimationFrame(step); o.disconnect(); } }); o.observe(el);
});

/* newsletter (demo) */
$('#newsForm').addEventListener('submit', e => {
  e.preventDefault(); const m = $('#newsMail').value.trim(), out = $('#newsMsg');
  if (!/^\S+@\S+\.\S+$/.test(m)) { out.textContent = 'تأكدي من كتابة البريد بشكل صحيح.'; return; }
  out.textContent = 'تم الاشتراك، شكرًا لك! ✓'; e.target.reset();
});

/* header + reveal + active nav */
const head = $('#head');
addEventListener('scroll', () => head.classList.toggle('stuck', scrollY > 10), { passive: true });
const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: .12 });
$$('.reveal').forEach(el => io.observe(el));
const links = $$('#nav a');
const so = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) links.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + x.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
links.forEach(a => { const t = $(a.getAttribute('href')); if (t) so.observe(t); });

render(); renderCart(); updateBadges();
})();
