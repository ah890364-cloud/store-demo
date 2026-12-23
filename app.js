/* ==========================================================
   توتة كيدز — demo store logic
   Catalog · search · product sheet · cart · WhatsApp checkout
   ========================================================== */
(function () {
  'use strict';

  /* ---------- store settings (edit these) ---------- */
  const STORE = {
    name: 'توتة كيدز',
    // ضع رقم واتساب المتجر هنا بالصيغة الدولية بدون + (مثال: 201012345678)
    // لو فاضي، الطلب بيتجهز زي ما هو والواتساب بيسأل على الرقم.
    phone: '201021332453',
    currency: 'ج.م',
    shipping: 50,
    freeShippingFrom: 1000,
    cod: 'الدفع عند الاستلام'
  };

  const CURRENCY = STORE.currency;
  const KEY = 'tota_cart_v1';

  /* ---------- catalog ---------- */
  const CATS = [
    { id: 'all', label: 'الكل' },
    { id: 'baby', label: 'مواليد' },
    { id: 'girls', label: 'بنات' },
    { id: 'boys', label: 'أولاد' },
    { id: 'shoes', label: 'أحذية' },
    { id: 'acc', label: 'إكسسوارات' }
  ];

  const PRODUCTS = [
    {
      id: 'onesie-white', cat: 'baby', name: 'بودي سوت قطن عضوي', price: 249, old: 299,
      img: 'images/p08.webp', badge: 'الأكثر مبيعًا',
      sizes: ['0 لـ 3 شهور', '3 لـ 6 شهور', '6 لـ 9 شهور'],
      colors: [{ n: 'أوف وايت', c: '#F4EEE4' }, { n: 'بيج', c: '#DCC7AC' }],
      desc: 'قطن عضوي 100% ناعم على بشرة المولود، بأزرار تحت سهلة في التغيير، وما بيبهزش بعد الغسيل.'
    },
    {
      id: 'knit-set-3', cat: 'baby', name: 'طقم مواليد تريكو ٣ قطع', price: 549,
      img: 'images/p12.webp', badge: 'جديد',
      sizes: ['0 لـ 6 شهور', '6 لـ 12 شهر'],
      colors: [{ n: 'بيج', c: '#D9C3A5' }, { n: 'رمادي', c: '#B9B4AE' }],
      desc: 'بلوفر وبنطلون وبونيه من تريكو ناعم، دافي من غير ما يتقل على البيبي، ومعاه مريلة مطرزة.'
    },
    {
      id: 'teddy-romper', cat: 'baby', name: 'سالوبيت تيدي فرو', price: 649,
      img: 'images/life6.webp', badge: 'جديد',
      sizes: ['0 لـ 6 شهور', '6 لـ 12 شهر', '12 لـ 18 شهر'],
      colors: [{ n: 'بني فاتح', c: '#9C8A7B' }, { n: 'كريمي', c: '#E7DDCE' }],
      desc: 'فرو ناعم بسحّاب كامل، بيغطي الرجلين والكفوف، مناسب لخروج الشتاء بالليل.'
    },
    {
      id: 'linen-set', cat: 'baby', name: 'طقم كتان مع صندل جلد', price: 589,
      img: 'images/p80.webp',
      sizes: ['6 لـ 12 شهر', '12 لـ 18 شهر'],
      colors: [{ n: 'كريمي', c: '#EFE6D6' }, { n: 'بني', c: '#8A5A3B' }],
      desc: 'طقم كتان صيفي خفيف بسروال واسع، ومعاه صندل جلد طبيعي بحزام لاصق سهل على رجل البيبي.'
    },
    {
      id: 'tulle-dress', cat: 'girls', name: 'فستان تول بأكمام', price: 399, old: 470,
      img: 'images/p76.webp', badge: 'خصم',
      sizes: ['2 سنين', '4 سنين', '6 سنين', '8 سنين'],
      colors: [{ n: 'وردي', c: '#E9A7B4' }, { n: 'كحلي', c: '#2E3A59' }, { n: 'عنابي', c: '#7B2338' }, { n: 'أبيض', c: '#F7F4EF' }],
      desc: 'طبقات تول خفيفة من غير حكة، بطانة قطن من جوه، وبيتفتح من ورا بسحّاب مخفي.'
    },
    {
      id: 'summer-dress', cat: 'girls', name: 'فستان صيفي بليسيه', price: 349,
      img: 'images/p38.webp',
      sizes: ['2 سنين', '4 سنين', '6 سنين'],
      colors: [{ n: 'أصفر', c: '#EFC03F' }, { n: 'أوف وايت', c: '#F4EEE4' }],
      desc: 'فستان بليسيه بيفتح مع الحركة، قماش قطن خفيف وبطانه مريحة، مثالي للصيف والأفراح النهارية.'
    },
    {
      id: 'occasion-dress', cat: 'girls', name: 'فستان سواريه تركواز', price: 690,
      img: 'images/p40.webp', badge: 'قطعة مميزة',
      sizes: ['2 سنين', '4 سنين', '6 سنين'],
      colors: [{ n: 'تركواز', c: '#9FD3D0' }],
      desc: 'فستان مناسبات بتول وأكمام منفوشة وشريط دانتيل، بيتلبس مرة ويفضل فاكره… بيتخزن في كيس قماش.'
    },
    {
      id: 'floral-dress', cat: 'girls', name: 'فستان مشجر كلاسيك', price: 429,
      img: 'images/p73.webp',
      sizes: ['4 سنين', '6 سنين', '8 سنين'],
      colors: [{ n: 'كحلي مشجر', c: '#232B45' }],
      desc: 'قماش فيسكوز بطبعة ورد هادية، بحمالات قابلة للتعديل وقصة واسعة من تحت.'
    },
    {
      id: 'pink-cardigan', cat: 'girls', name: 'كارديجان تريكو وردي', price: 459,
      img: 'images/p63.webp',
      sizes: ['2 سنين', '4 سنين', '6 سنين'],
      colors: [{ n: 'وردي قديم', c: '#C08B84' }],
      desc: 'تريكو يدوي بنقشة فيونكات على الصدر، بأزرار خشب، دافي وخفيف ينفع على أي حاجة.'
    },
    {
      id: 'basic-tee', cat: 'boys', name: 'تيشيرت قطن أساسي', price: 179,
      img: 'images/p14.webp',
      sizes: ['2 سنين', '4 سنين', '6 سنين', '8 سنين'],
      colors: [{ n: 'أبيض', c: '#FAFAF7' }, { n: 'بيج', c: '#E3D3BC' }, { n: 'أزرق', c: '#3C5A80' }],
      desc: 'تيشيرت قطن ١٨٠ جرام، رقبة مضلعة ما بتتمطش، وأساسي في الدولاب بيلبس طول السنة.'
    },
    {
      id: 'print-tee', cat: 'boys', name: 'تيشيرت قطن بطبعة', price: 199,
      img: 'images/p78.webp',
      sizes: ['2 سنين', '4 سنين', '6 سنين'],
      colors: [{ n: 'أبيض', c: '#FAFAF7' }],
      desc: 'نفس خامة التيشيرت الأساسي بطبعة صغيرة على الصدر، بألوان ثابتة مش بتفك مع الغسيل.'
    },
    {
      id: 'caramel-sweater', cat: 'boys', name: 'سويت شيرت تريكو كراميل', price: 429,
      img: 'images/p59.webp',
      sizes: ['4 سنين', '6 سنين', '8 سنين', '10 سنين'],
      colors: [{ n: 'كراميل', c: '#8E5B45' }, { n: 'رمادي', c: '#9A9691' }],
      desc: 'تريكو سميك بحياكة واسعة ورقبة دائرية، دافي من غير خنقة، وبيتحمل لعب المدرسة.'
    },
    {
      id: 'winter-jumper', cat: 'boys', name: 'بلوفر تريكو شتوي', price: 389,
      img: 'images/p62.webp',
      sizes: ['4 سنين', '6 سنين', '8 سنين'],
      colors: [{ n: 'أزرق نقشة', c: '#3E5B63' }],
      desc: 'بلوفر بنقشة شتوية كلاسيكية، حياكة تقيلة بتسخن من غير طبقات زيادة.'
    },
    {
      id: 'baby-shoes', cat: 'shoes', name: 'بيبي شوز جلد طبيعي', price: 229,
      img: 'images/p47.webp',
      sizes: ['17', '18', '19', '20'],
      colors: [{ n: 'أزرق', c: '#6FA8CE' }, { n: 'بيج', c: '#DCC7AC' }],
      desc: 'جلد طبيعي ونعل طري بيساعد البيبي يمشي أول خطواته، بيتقفل برباط مطاطي سهل.'
    },
    {
      id: 'white-sneakers', cat: 'shoes', name: 'سنيكرز قطن أبيض', price: 299, old: 350,
      img: 'images/p57.webp', badge: 'خصم',
      sizes: ['22', '24', '26', '28'],
      colors: [{ n: 'أبيض', c: '#FAFAF7' }],
      desc: 'سنيكرز خفيف بنعل مطاطي مضاد للانزلاق، بيتغسل في الغسالة على برنامج بارد.'
    },
    {
      id: 'knit-blanket', cat: 'acc', name: 'بطانية تريكو بيبي', price: 279,
      img: 'images/p01.webp',
      sizes: ['مقاس واحد'],
      colors: [{ n: 'كريمي', c: '#EFE6D6' }, { n: 'رمادي', c: '#C6C2BC' }],
      desc: 'بطانية تريكو ٩٠×٧٠ سم، ناعمة على بشرة البيبي، وبتتلف في شنطة هدية.'
    }
  ];

  const byId = new Map(PRODUCTS.map(p => [p.id, p]));

  /* ---------- helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const money = n => n.toLocaleString('en-US') + ' ' + CURRENCY;
  const catLabel = id => (CATS.find(c => c.id === id) || {}).label || '';
  const sizesLabel = n => (n === 2 ? 'مقاسين متاحين' : n + ' مقاسات متاحة');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const state = {
    cart: [],
    cat: 'all',
    query: '',
    sheet: null,      // { id, size, color, qty }
    step: 'cart',     // cart | checkout | sent
    form: { name: '', phone: '', city: '', addr: '', notes: '' },
    lastOrder: null
  };

  /* ---------- persistence ---------- */
  function loadCart() {
    try {
      const raw = JSON.parse(localStorage.getItem(KEY) || '[]');
      if (!Array.isArray(raw)) return [];
      return raw
        .filter(l => l && byId.has(l.id))
        .map(l => {
          const p = byId.get(l.id);
          const size = p.sizes.includes(l.size) ? l.size : p.sizes[0];
          const color = (p.colors || []).some(c => c.n === l.color) ? l.color : (p.colors ? p.colors[0].n : '');
          const qty = Math.max(1, Math.min(20, parseInt(l.qty, 10) || 1));
          return { id: l.id, size, color, qty };
        });
    } catch (e) { return []; }
  }
  function saveCart() {
    try { localStorage.setItem(KEY, JSON.stringify(state.cart)); } catch (e) {}
  }

  /* ---------- cart math ---------- */
  const lineKey = l => l.id + '|' + l.size + '|' + l.color;
  const lineTotal = l => byId.get(l.id).price * l.qty;
  const subtotal = () => state.cart.reduce((s, l) => s + lineTotal(l), 0);
  const count = () => state.cart.reduce((s, l) => s + l.qty, 0);
  const shipping = () => {
    const s = subtotal();
    if (!s) return 0;
    return s >= STORE.freeShippingFrom ? 0 : STORE.shipping;
  };
  const grand = () => subtotal() + shipping();

  function addToCart(id, size, color, qty) {
    const p = byId.get(id);
    if (!p) return;
    size = size || p.sizes[0];
    color = color || (p.colors ? p.colors[0].n : '');
    qty = Math.max(1, qty || 1);
    const found = state.cart.find(l => l.id === id && l.size === size && l.color === color);
    if (found) found.qty = Math.min(20, found.qty + qty);
    else state.cart.push({ id, size, color, qty });
    saveCart();
    paintCartCount(true);
  }

  /* ---------- header badge ---------- */
  function paintCartCount(pop) {
    const el = $('#cartCount');
    const n = count();
    el.textContent = n;
    el.hidden = n === 0;
    if (pop) {
      el.classList.remove('pop');
      void el.offsetWidth;
      el.classList.add('pop');
      setTimeout(() => el.classList.remove('pop'), 220);
    }
  }

  /* ---------- catalog rendering ---------- */
  function renderChips() {
    $('#chips').innerHTML = CATS.map(c => {
      const n = c.id === 'all' ? PRODUCTS.length : PRODUCTS.filter(p => p.cat === c.id).length;
      return `<button class="chip" role="tab" data-cat="${c.id}" aria-selected="${c.id === state.cat}">
        ${c.label}<span>${n}</span>
      </button>`;
    }).join('');
  }

  function visibleProducts() {
    const q = state.query.trim().toLowerCase();
    return PRODUCTS.filter(p => {
      const okCat = state.cat === 'all' || p.cat === state.cat;
      if (!okCat) return false;
      if (!q) return true;
      const hay = (p.name + ' ' + catLabel(p.cat) + ' ' + p.desc).toLowerCase();
      return hay.includes(q);
    });
  }

  function cardHTML(p) {
    const off = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
    const badge = p.badge
      ? `<span class="card-badge ${p.badge === 'خصم' ? 'sale' : ''}">${p.badge === 'خصم' ? 'خصم <bdi>' + off + '%</bdi>' : p.badge}</span>`
      : '';
    return `<article class="card" data-id="${p.id}">
      <div class="card-media" data-action="open" data-id="${p.id}">
        ${badge}
        <img src="${p.img}" width="700" height="875" alt="${esc(p.name)}" loading="lazy" decoding="async">
      </div>
      <div class="card-body">
        <h3 class="card-name" data-action="open" data-id="${p.id}">${p.name}</h3>
        <p class="card-meta">${p.sizes.length > 1 ? sizesLabel(p.sizes.length) : p.sizes[0]}</p>
        <div class="card-foot">
          <span class="price"><b>${money(p.price)}</b>${p.old ? `<s>${p.old}</s>` : ''}</span>
          <button class="add-btn" type="button" data-action="quick-add" data-id="${p.id}" aria-label="أضف ${esc(p.name)} للسلة">أضف +</button>
        </div>
      </div>
    </article>`;
  }

  function renderGrid() {
    const list = visibleProducts();
    $('#grid').innerHTML = list.map(cardHTML).join('');
    $('#listTitle').textContent = state.cat === 'all' ? 'كل المنتجات' : catLabel(state.cat);
    $('#listCount').textContent = list.length ? list.length + ' منتج' : '';
    const empty = !list.length;
    $('#emptyState').hidden = !empty;
    $('#grid').hidden = empty;
    if (empty && state.query.trim()) {
      $('#emptyTitle').textContent = 'مفيش نتائج لـ «' + state.query.trim() + '»';
      $('#emptyText').textContent = 'جرّب كلمة تانية زي «فستان» أو «تريكو»، أو شوف كل المنتجات.';
    } else if (empty) {
      $('#emptyTitle').textContent = 'مفيش منتجات في القسم ده';
      $('#emptyText').textContent = 'شوف كل المنتجات، فيه جديد كل أسبوع.';
    }
  }

  /* ---------- product sheet ---------- */
  function openSheet(id) {
    const p = byId.get(id);
    if (!p) return;
    state.sheet = { id, size: p.sizes[0], color: p.colors ? p.colors[0].n : '', qty: 1 };
    $('#sheetCat').textContent = catLabel(p.cat);
    renderSheet();
    $('#sheet').hidden = false;
    $('#scrim').hidden = false;
    document.body.style.overflow = 'hidden';
    $('#sheet').querySelector('.sheet-bd').scrollTop = 0;
  }

  function renderSheet() {
    const s = state.sheet;
    const p = byId.get(s.id);
    if (!p) return;
    const off = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
    $('#sheetBody').innerHTML = `
      <div class="sheet-img"><img src="${p.img}" width="700" height="875" alt="${esc(p.name)}"></div>
      <div class="sheet-body">
        <h2 id="sheetTitle">${p.name}</h2>
        <div class="sheet-price">
          <b>${money(p.price)}</b>
          ${p.old ? `<s>${money(p.old)}</s><span class="save">وفّر <bdi>${off}%</bdi></span>` : ''}
        </div>
        <p class="sheet-desc">${p.desc}</p>

        <div class="opt">
          <div class="opt-hd"><span>المقاس</span><em>${p.sizes.length > 1 ? 'اختار المقاس' : 'مقاس واحد'}</em></div>
          <div class="sizes" role="group" aria-label="المقاس">
            ${p.sizes.map(sz => `<button class="size" type="button" data-size="${esc(sz)}" aria-pressed="${sz === s.size}">${sz}</button>`).join('')}
          </div>
        </div>

        ${p.colors && p.colors.length ? `<div class="opt">
          <div class="opt-hd"><span>اللون</span><em>${s.color}</em></div>
          <div class="swatches" role="group" aria-label="اللون">
            ${p.colors.map(c => `<button class="swatch" type="button" data-color="${esc(c.n)}" aria-pressed="${c.n === s.color}"><i style="background:${c.c}"></i>${c.n}</button>`).join('')}
          </div>
        </div>` : ''}

        <div class="opt">
          <div class="opt-hd"><span>الكمية</span></div>
          <div class="qty">
            <button type="button" data-qty="-1" aria-label="قلّل الكمية">−</button>
            <span>${s.qty}</span>
            <button type="button" data-qty="1" aria-label="زوّد الكمية">+</button>
          </div>
        </div>

        <div class="ship-note">
          <svg viewBox="0 0 24 24" width="17" height="17" fill="none" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7z" stroke="#6E7F6B" stroke-width="1.7" stroke-linejoin="round"/><circle cx="7" cy="18" r="1.7" stroke="#6E7F6B" stroke-width="1.7"/><circle cx="17.5" cy="18" r="1.7" stroke="#6E7F6B" stroke-width="1.7"/></svg>
          <span>الشحن ${money(STORE.shipping)} لكل المحافظات، ومجاني للطلبات فوق ${money(STORE.freeShippingFrom)}. ${STORE.cod} متاح.</span>
        </div>
      </div>`;

    $('#sheetFoot').innerHTML = `
      <button class="btn btn-accent btn-block" type="button" id="sheetAdd">
        أضف للسلة — ${money(p.price * s.qty)}
      </button>`;
  }

  /* ---------- cart drawer ---------- */
  function openCart(step) {
    state.step = step || 'cart';
    renderDrawer();
    $('#drawer').hidden = false;
    $('#scrim').hidden = false;
    document.body.style.overflow = 'hidden';
    $('#drawer').querySelector('.drawer-bd').scrollTop = 0;
  }

  function renderDrawer() {
    const t = $('#drawerTitle');
    const back = $('#drawerBack');
    const body = $('#drawerBody');
    const foot = $('#drawerFoot');

    if (state.step === 'cart') {
      t.textContent = 'السلة' + (count() ? ' (' + count() + ')' : '');
      back.hidden = true;
      body.innerHTML = state.cart.length ? state.cart.map(itemHTML).join('') : emptyCartHTML();
      foot.innerHTML = state.cart.length ? cartFootHTML() : '';
    } else if (state.step === 'checkout') {
      t.textContent = 'إتمام الطلب';
      back.hidden = false;
      body.innerHTML = checkoutHTML();
      foot.innerHTML = checkoutFootHTML();
      paintPreview();
    } else {
      t.textContent = 'تم تجهيز الطلب';
      back.hidden = true;
      body.innerHTML = sentHTML();
      foot.innerHTML = '';
    }
  }

  function itemHTML(l) {
    const p = byId.get(l.id);
    const meta = [l.size, l.color].filter(Boolean).join(' · ');
    return `<div class="cart-item">
      <img src="${p.img}" width="74" height="92" alt="${esc(p.name)}">
      <div class="ci-main">
        <span class="ci-name">${p.name}</span>
        <span class="ci-meta">${meta}</span>
        <div class="ci-row">
          <div class="qty sm">
            <button type="button" data-line="${lineKey(l)}" data-delta="-1" aria-label="قلّل">−</button>
            <span>${l.qty}</span>
            <button type="button" data-line="${lineKey(l)}" data-delta="1" aria-label="زوّد">+</button>
          </div>
          <span class="ci-price">${money(lineTotal(l))}</span>
        </div>
        <button class="ci-remove" type="button" data-remove="${lineKey(l)}">حذف من السلة</button>
      </div>
    </div>`;
  }

  function emptyCartHTML() {
    return `<div class="cart-empty">
      <svg viewBox="0 0 64 64" width="58" height="58" fill="none" aria-hidden="true">
        <path d="M18 22h28l-2.8 26a4 4 0 0 1-4 3.6H24.8a4 4 0 0 1-4-3.6L18 22Z" stroke="#C8BCAD" stroke-width="2.6" stroke-linejoin="round"/>
        <path d="M25.5 22v-3.4a6.5 6.5 0 0 1 13 0V22" stroke="#C8BCAD" stroke-width="2.6" stroke-linecap="round"/>
      </svg>
      <h3>سلتك فاضية</h3>
      <p>اختار اللي عاجبك من المجموعة، وهتلاقيه هنا جاهز للطلب.</p>
      <button class="btn btn-ink" type="button" data-action="close">ابدأ التسوق</button>
    </div>`;
  }

  function totalsHTML() {
    const sub = subtotal();
    const ship = shipping();
    const left = STORE.freeShippingFrom - sub;
    return `<div class="totals">
      <div><span>المجموع الفرعي</span><span>${money(sub)}</span></div>
      <div><span>الشحن</span><span class="${ship === 0 ? 'free' : ''}">${ship === 0 ? 'مجاني' : money(ship)}</span></div>
      <div class="grand"><span>الإجمالي</span><span>${money(grand())}</span></div>
    </div>
    ${left > 0 && sub > 0 ? `<p class="hint">زوّد بـ <b>${money(left)}</b> والشحن يبقى مجاني</p>` : ''}`;
  }

  function cartFootHTML() {
    return `${totalsHTML()}
      <button class="btn btn-accent btn-block" type="button" id="goCheckout" style="margin-top:11px">إتمام الطلب</button>
      <p class="hint">${STORE.cod} · توصيل لكل المحافظات</p>`;
  }

  /* ---------- checkout ---------- */
  function checkoutHTML() {
    return `<form class="form" id="orderForm" novalidate>
      <h4>بيانات التوصيل</h4>
      <div class="field" id="f-name">
        <label for="oName">الاسم بالكامل</label>
        <input id="oName" name="name" type="text" autocomplete="name" placeholder="مثال: أحمد هاني" value="${esc(state.form ? state.form.name : '')}">
        <span class="err">اكتب الاسم اللي هنوصّل عليه.</span>
      </div>
      <div class="row2">
        <div class="field" id="f-phone">
          <label for="oPhone">رقم الموبايل</label>
          <input id="oPhone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="01xxxxxxxxx" value="${esc(state.form ? state.form.phone : '')}">
          <span class="err">رقم مصري ١١ رقم يبدأ بـ 01.</span>
        </div>
        <div class="field" id="f-city">
          <label for="oCity">المحافظة</label>
          <input id="oCity" name="city" type="text" placeholder="القاهرة" value="${esc(state.form ? state.form.city : '')}">
          <span class="err">اكتب المحافظة.</span>
        </div>
      </div>
      <div class="field" id="f-addr">
        <label for="oAddr">العنوان بالتفصيل</label>
        <textarea id="oAddr" name="addr" placeholder="الشارع، رقم العمارة، الدور، علامة مميزة">${esc(state.form ? state.form.addr : '')}</textarea>
        <span class="err">اكتب العنوان بالتفصيل.</span>
      </div>
      <div class="field">
        <label for="oNotes">ملاحظات (اختياري)</label>
        <textarea id="oNotes" name="notes" placeholder="مثال: ياريت يتلف كهدية">${esc(state.form ? state.form.notes : '')}</textarea>
      </div>

      <h4 style="margin-top:18px">طريقة الدفع</h4>
      <div class="pay-opt">
        <span class="radio" aria-hidden="true"></span>
        <div>
          <strong>${STORE.cod}</strong>
          <span>بتدفع للمندوب لما الطلب يوصلك. الشحن ${money(STORE.shipping)}، ومجاني فوق ${money(STORE.freeShippingFrom)}.</span>
        </div>
      </div>

      ${STORE.phone ? '' : `      <div class="phone-flag" id="phoneFlag">
        <svg viewBox="0 0 24 24" width="17" height="17" fill="none" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke="#B4553A" stroke-width="1.7"/><path d="M12 8v5" stroke="#B4553A" stroke-width="1.9" stroke-linecap="round"/><circle cx="12" cy="16.4" r="1.1" fill="#B4553A"/></svg>
        <span><b>ضع رقمك هنا</b> — ده رقم واتساب المتجر في النموذج. أول ما يتحط، الطلب بيتبعت عليه على طول من غير ما العميل يختار رقم.</span>
      </div>
`}

      <button class="preview-toggle" type="button" id="previewBtn" aria-expanded="false">
        <span>معاينة رسالة الطلب</span>
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" aria-hidden="true"><path d="M6 9l6 6 6-6" stroke="#847869" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </button>
      <pre class="msg" id="msgPreview" hidden></pre>
      <button class="btn btn-ghost copy-btn" type="button" id="copyBtn" hidden>انسخ نص الطلب</button>
    </form>`;
  }

  function checkoutFootHTML() {
    const sub = subtotal(), ship = shipping();
    return `<div class="totals compact">
        <div class="note"><span>المجموع الفرعي</span><span>${money(sub)}</span></div>
        <div class="note"><span>الشحن</span><span class="${ship === 0 ? 'free' : ''}">${ship === 0 ? 'مجاني' : money(ship)}</span></div>
        <div class="grand"><span>الإجمالي</span><span>${money(grand())}</span></div>
      </div>
      <button class="btn btn-wa" type="button" id="sendWa" style="margin-top:10px">
        <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-1.7-.1a11 11 0 0 1-4.4-3 9 9 0 0 1-1.7-2.7c-.2-.6-.2-1.1 0-1.5.1-.3.5-.8.8-1 .2-.2.4-.2.6-.2h.4c.2 0 .4 0 .5.4l.7 1.6c.1.2 0 .4-.1.5l-.4.5c-.1.2-.3.3-.1.6.4.7 1 1.4 1.6 1.9.5.4 1 .7 1.5.9.2.1.4.1.6-.1l.6-.7c.2-.2.3-.2.5-.1l1.5.7c.2.1.3.2.3.3.1.3.1.6 0 1Z"/></svg>
        إرسال الطلب على واتساب
      </button>
      <p class="hint">الطلب بيتفتح في واتساب جاهز، وانت اللي بتضغط إرسال.</p>`;
  }

  /* ---------- order message ---------- */
  function orderLines() {
    return state.cart.map((l, i) => {
      const p = byId.get(l.id);
      const meta = [l.size, l.color].filter(Boolean).join(' · ');
      return `${i + 1}) ${p.name}\n   ${meta} · عدد ${l.qty} × ${money(p.price)} = ${money(lineTotal(l))}`;
    }).join('\n');
  }

  function buildOrderMessage(form) {
    const f = form || state.form || { name: '', phone: '', city: '', addr: '', notes: '' };
    const sub = subtotal(), ship = shipping();
    const lines = [
      'طلب جديد — ' + STORE.name,
      '━━━━━━━━━━━━━━',
      'الاسم: ' + (f.name || '—'),
      'الموبايل: ' + (f.phone || '—'),
      'المحافظة: ' + (f.city || '—'),
      'العنوان: ' + (f.addr || '—'),
      '━━━━━━━━━━━━━━',
      orderLines(),
      '━━━━━━━━━━━━━━',
      'المجموع الفرعي: ' + money(sub),
      'الشحن: ' + (ship === 0 ? 'مجاني' : money(ship)),
      'الإجمالي: ' + money(grand()),
      'طريقة الدفع: ' + STORE.cod,
      'ملاحظات: ' + (f.notes || 'لا يوجد')
    ];
    return lines.join('\n');
  }

  function waURL(text) {
    const base = STORE.phone ? 'https://wa.me/' + STORE.phone : 'https://wa.me/';
    return base + '?text=' + encodeURIComponent(text);
  }

  function readForm() {
    const g = id => (($(id) || {}).value || '').trim();
    return { name: g('#oName'), phone: g('#oPhone'), city: g('#oCity'), addr: g('#oAddr'), notes: g('#oNotes') };
  }

  function paintPreview() {
    const pre = $('#msgPreview');
    if (!pre) return;
    pre.textContent = buildOrderMessage(readForm());
  }

  function validate(f) {
    let ok = true;
    const set = (wrap, good) => { $(wrap).classList.toggle('bad', !good); if (!good) ok = false; };
    set('#f-name', f.name.length >= 3);
    set('#f-phone', /^01\d{9}$/.test(f.phone.replace(/[^\d]/g, '')));
    set('#f-city', f.city.length >= 2);
    set('#f-addr', f.addr.length >= 8);
    return ok;
  }

  function sentHTML() {
    const msg = state.lastOrder ? state.lastOrder.message : '';
    const hadPhone = state.lastOrder && state.lastOrder.hadPhone;
    return `<div class="sent">
      <div class="sent-ico">
        <svg viewBox="0 0 24 24" width="30" height="30" fill="none" aria-hidden="true"><path d="M4 12.5l5 5L20 6.5" stroke="#2E7D4F" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
      </div>
      <h3>طلبك جاهز على واتساب</h3>
      <p>${hadPhone
        ? 'فتحنا واتساب المتجر برسالة فيها كل تفاصيل الطلب. دوس إرسال وهنأكد الطلب معاك.'
        : 'فتحنا واتساب برسالة فيها كل تفاصيل الطلب. <b>النموذج لسه محتاج رقم المتجر</b> — مكانه في أعلى ملف <span class="ltr">app.js</span>.'}</p>
      <pre class="msg" style="text-align:start;width:100%;margin-top:14px">${esc(msg)}</pre>
      <button class="btn btn-ghost copy-btn" type="button" id="copySent">انسخ نص الطلب</button>
      <button class="btn btn-ink" type="button" id="keepShopping">رجع للمتجر</button>
    </div>`;
  }

  /* ---------- toast ---------- */
  let toastT;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastT);
    toastT = setTimeout(() => { el.hidden = true; }, 2100);
  }

  /* ---------- overlay control ---------- */
  function closeAll() {
    $('#sheet').hidden = true;
    $('#drawer').hidden = true;
    $('#scrim').hidden = true;
    document.body.style.overflow = '';
    state.sheet = null;
  }

  /* ---------- events ---------- */
  // search
  $('#q').addEventListener('input', e => {
    state.query = e.target.value;
    $('#qClear').hidden = !state.query;
    renderGrid();
  });
  $('#qClear').addEventListener('click', () => {
    state.query = '';
    $('#q').value = '';
    $('#qClear').hidden = true;
    renderGrid();
    $('#q').focus();
  });

  // category chips
  $('#chips').addEventListener('click', e => {
    const b = e.target.closest('[data-cat]');
    if (!b) return;
    state.cat = b.dataset.cat;
    renderChips();
    renderGrid();
  });

  $('#emptyReset').addEventListener('click', () => {
    state.query = ''; state.cat = 'all';
    $('#q').value = ''; $('#qClear').hidden = true;
    renderChips(); renderGrid();
  });

  // grid actions
  $('#grid').addEventListener('click', e => {
    const t = e.target.closest('[data-action]');
    if (!t) return;
    const id = t.dataset.id;
    if (t.dataset.action === 'open') return openSheet(id);
    if (t.dataset.action === 'quick-add') {
      const p = byId.get(id);
      addToCart(id, p.sizes[0], p.colors ? p.colors[0].n : '', 1);
      toast('اتضافت للسلة — ' + p.sizes[0]);
      return;
    }
  });

  // sheet
  $('#sheet').addEventListener('click', e => {
    const size = e.target.closest('[data-size]');
    if (size) { state.sheet.size = size.dataset.size; return renderSheet(); }
    const color = e.target.closest('[data-color]');
    if (color) { state.sheet.color = color.dataset.color; return renderSheet(); }
    const q = e.target.closest('[data-qty]');
    if (q) {
      state.sheet.qty = Math.max(1, Math.min(20, state.sheet.qty + Number(q.dataset.qty)));
      return renderSheet();
    }
    if (e.target.closest('#sheetAdd')) {
      const s = state.sheet;
      addToCart(s.id, s.size, s.color, s.qty);
      const p = byId.get(s.id);
      closeAll();
      toast('اتضافت للسلة — ' + p.name + ' · ' + s.size);
      return;
    }
  });
  $('#sheetClose').addEventListener('click', closeAll);
  $('#scrim').addEventListener('click', closeAll);
  $('#cartBtn').addEventListener('click', () => openCart('cart'));
  $('#drawerClose').addEventListener('click', closeAll);
  $('#drawerBack').addEventListener('click', () => { state.step = 'cart'; renderDrawer(); });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && (!$('#sheet').hidden || !$('#drawer').hidden)) closeAll();
  });

  // drawer (cart + checkout) delegated
  $('#drawer').addEventListener('click', e => {
    const q = e.target.closest('[data-line][data-delta]');
    if (q) {
      const [id, size, color] = q.dataset.line.split('|');
      const line = state.cart.find(l => l.id === id && l.size === size && l.color === color);
      if (!line) return;
      line.qty += Number(q.dataset.delta);
      if (line.qty <= 0) state.cart = state.cart.filter(l => l !== line);
      saveCart(); paintCartCount(false); renderDrawer();
      return;
    }
    const rm = e.target.closest('[data-remove]');
    if (rm) {
      const [id, size, color] = rm.dataset.remove.split('|');
      state.cart = state.cart.filter(l => !(l.id === id && l.size === size && l.color === color));
      saveCart(); paintCartCount(false); renderDrawer();
      return;
    }
    if (e.target.closest('[data-action="close"]')) return closeAll();
    if (e.target.closest('#goCheckout')) {
      if (!state.cart.length) return;
      state.step = 'checkout'; renderDrawer();
      return;
    }
    if (e.target.closest('#previewBtn')) {
      const btn = e.target.closest('#previewBtn');
      const open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      $('#msgPreview').hidden = open;
      $('#copyBtn').hidden = open;
      paintPreview();
      if (!open) {
        requestAnimationFrame(() => $('#msgPreview').scrollIntoView({ behavior: 'smooth', block: 'center' }));
      }
      return;
    }
    if (e.target.closest('#copyBtn') || e.target.closest('#copySent')) {
      const text = e.target.closest('#copySent') && state.lastOrder ? state.lastOrder.message : buildOrderMessage(readForm());
      copyText(text);
      return;
    }
    if (e.target.closest('#keepShopping')) { closeAll(); return; }
    if (e.target.closest('#sendWa')) {
      const form = readForm();
      if (!validate(form)) {
        const bad = $('#drawerBody').querySelector('.field.bad');
        if (bad) bad.scrollIntoView({ behavior: 'smooth', block: 'center' });
        toast('كمّل بيانات التوصيل الأول');
        return;
      }
      state.form = form;
      const message = buildOrderMessage(form);
      state.lastOrder = { message, hadPhone: !!STORE.phone };
      const url = waURL(message);
      state.lastWaUrl = url;
      // keep the cart so the customer can come back if they cancel
      window.open(url, '_blank', 'noopener');
      state.step = 'sent';
      renderDrawer();
      return;
    }
  });

  // live preview refresh + clear field errors while typing
  $('#drawer').addEventListener('input', e => {
    if (state.step !== 'checkout') return;
    const field = e.target.closest('.field');
    if (field) field.classList.remove('bad');
    if (e.target.closest('#orderForm')) paintPreview();
  });

  function copyText(text) {
    const done = () => toast('اتنسخ — الصقه في واتساب');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else fallback();
    function fallback() {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '-1000px';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (err) { toast('مش قادر ينسخ — علّم على النص وانسخه'); }
      document.body.removeChild(ta);
    }
  }

  /* ---------- boot ---------- */
  state.cart = loadCart();
  renderChips();
  renderGrid();
  paintCartCount(false);

  // exposed for quick checks / automated demo tests
  window.__tota = {
    store: STORE,
    state,
    products: PRODUCTS,
    addToCart,
    buildOrderMessage,
    waURL,
    subtotal, shipping, grand, count,
    openCart, openSheet, closeAll
  };
})();
