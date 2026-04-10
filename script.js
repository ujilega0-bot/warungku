/* ===================================================
   WarungKu E-Commerce – script.js
   =================================================== */

'use strict';

/* ============================================================
   DATA PRODUK
   ============================================================ */
const products = [
  /* ── MINUMAN ── */
  {
    id: 1, cat: 'minuman', emoji: '🧋', name: 'Brown Sugar Boba',
    desc: 'Minuman boba premium dengan gula aren asli dan susu segar berkualitas tinggi.',
    rating: 4.9, reviews: 1234,
    origPrice: 28000, discPercent: 20, popular: true
  },
  {
    id: 2, cat: 'minuman', emoji: '🍵', name: 'Matcha Latte',
    desc: 'Matcha Jepang grade premium dengan susu oat yang creamy dan menyegarkan.',
    rating: 4.8, reviews: 876,
    origPrice: 32000, discPercent: 15, popular: false
  },
  {
    id: 3, cat: 'minuman', emoji: '🍓', name: 'Strawberry Smoothie',
    desc: 'Smoothie segar dari stroberi segar pilihan tanpa tambahan gula.',
    rating: 4.7, reviews: 654,
    origPrice: 25000, discPercent: 10, popular: false
  },
  {
    id: 4, cat: 'minuman', emoji: '☕', name: 'Kopi Susu Kekinian',
    desc: 'Kopi arabika spesial dipadukan susu segar dengan sedikit gula aren.',
    rating: 4.9, reviews: 2100,
    origPrice: 22000, discPercent: 25, popular: true
  },
  {
    id: 5, cat: 'minuman', emoji: '🍹', name: 'Jus Alpukat Krim',
    desc: 'Alpukat Wonosobo premium diblender lembut dengan susu kental manis.',
    rating: 4.6, reviews: 431,
    origPrice: 27000, discPercent: 5, popular: false
  },
  {
    id: 6, cat: 'minuman', emoji: '🧃', name: 'Es Teh Leci Soda',
    desc: 'Teh premium dengan topping buah leci dan soda water yang menyegarkan.',
    rating: 4.5, reviews: 312,
    origPrice: 20000, discPercent: 30, popular: true
  },

  /* ── MAKANAN ── */
  {
    id: 7, cat: 'makanan', emoji: '🍜', name: 'Mie Ayam Spesial',
    desc: 'Mie kenyal dengan ayam cincang berbumbu khas, lengkap dengan pangsit.',
    rating: 4.9, reviews: 3456,
    origPrice: 35000, discPercent: 15, popular: true
  },
  {
    id: 8, cat: 'makanan', emoji: '🍛', name: 'Nasi Goreng Kampung',
    desc: 'Nasi goreng tradisional dengan cita rasa autentik, telur mata sapi, dan kerupuk.',
    rating: 4.8, reviews: 2876,
    origPrice: 30000, discPercent: 20, popular: true
  },
  {
    id: 9, cat: 'makanan', emoji: '🥘', name: 'Soto Ayam Lamongan',
    desc: 'Soto kuning khas Lamongan dengan kunyit, soun, dan telur rebus bumbu koya.',
    rating: 4.7, reviews: 1543,
    origPrice: 28000, discPercent: 10, popular: false
  },
  {
    id: 10, cat: 'makanan', emoji: '🍱', name: 'Nasi Box Komplit',
    desc: 'Nasi putih dengan ayam goreng, tempe, sambal, dan sayur lalapan segar.',
    rating: 4.8, reviews: 987,
    origPrice: 42000, discPercent: 25, popular: true
  },
  {
    id: 11, cat: 'makanan', emoji: '🍖', name: 'Ayam Bakar Taliwang',
    desc: 'Ayam bakar bumbu Taliwang khas Lombok, pedas gurih dan menggugah selera.',
    rating: 4.9, reviews: 765,
    origPrice: 48000, discPercent: 12, popular: false
  },
  {
    id: 12, cat: 'makanan', emoji: '🫕', name: 'Gado-Gado Jakarta',
    desc: 'Sayuran segar dengan bumbu kacang kental spesial dan kerupuk udang.',
    rating: 4.6, reviews: 432,
    origPrice: 25000, discPercent: 8, popular: false
  },

  /* ── CEMILAN ── */
  {
    id: 13, cat: 'cemilan', emoji: '🍟', name: 'Kentang Goreng Crispy',
    desc: 'Kentang goreng triple crispy dengan berbagai pilihan saus dip spesial.',
    rating: 4.8, reviews: 2134,
    origPrice: 20000, discPercent: 30, popular: true
  },
  {
    id: 14, cat: 'cemilan', emoji: '🥚', name: 'Telur Gulung Mozarella',
    desc: 'Telur gulung isi keju mozarella leleh, garing di luar lembut di dalam.',
    rating: 4.7, reviews: 1543,
    origPrice: 15000, discPercent: 20, popular: false
  },
  {
    id: 15, cat: 'cemilan', emoji: '🧆', name: 'Cireng Bumbu Rujak',
    desc: 'Cireng kenyal dengan bumbu rujak pedas manis yang bikin ketagihan.',
    rating: 4.6, reviews: 876,
    origPrice: 12000, discPercent: 17, popular: true
  },
  {
    id: 16, cat: 'cemilan', emoji: '🫔', name: 'Martabak Mini Coklat',
    desc: 'Martabak tipis crispy isi coklat Toblerone dan keju edam, per 5 pcs.',
    rating: 4.9, reviews: 1234,
    origPrice: 25000, discPercent: 40, popular: true
  },
  {
    id: 17, cat: 'cemilan', emoji: '🍢', name: 'Seblak Kuah Pedas',
    desc: 'Seblak khas Bandung dengan kerupuk basah, bakso, dan bumbu pedas level.',
    rating: 4.8, reviews: 654,
    origPrice: 18000, discPercent: 22, popular: false
  },
  {
    id: 18, cat: 'cemilan', emoji: '🥜', name: 'Kacang Mete Balado',
    desc: 'Kacang mete premium goreng kering dengan bumbu balado pedas meresap.',
    rating: 4.5, reviews: 342,
    origPrice: 22000, discPercent: 15, popular: false
  }
];

/* ============================================================
   STATE
   ============================================================ */
let cart        = [];
let currentCat  = 'semua';
let orderCount  = parseInt(localStorage.getItem('wk_order_count') || '0');
let qrisTimer   = null;

/* ============================================================
   HELPERS
   ============================================================ */
const formatRp = (n) => 'Rp ' + n.toLocaleString('id-ID');

const discPrice = (p) => Math.round(p.origPrice * (1 - p.discPercent / 100));

const $ = (id) => document.getElementById(id);

function showToast(msg, duration = 2500) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), duration);
}

function updateOrderCount() {
  orderCount++;
  localStorage.setItem('wk_order_count', orderCount);
}

/* ============================================================
   RENDER PRODUCTS
   ============================================================ */
function renderProducts(cat = 'semua', query = '') {
  const grid = $('productsGrid');
  grid.innerHTML = '';

  let filtered = products.filter(p => {
    const matchCat   = cat === 'semua' || p.cat === cat;
    const matchQuery = !query || p.name.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQuery;
  });

  if (!filtered.length) {
    grid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:60px 20px;color:#94a3b8;">
        <div style="font-size:56px;margin-bottom:12px;">😕</div>
        <p style="font-weight:700;font-size:16px;">Produk tidak ditemukan</p>
        <p style="font-size:14px;">Coba kata kunci yang berbeda</p>
      </div>`;
    return;
  }

  filtered.forEach((p, idx) => {
    const disc  = discPrice(p);
    const stars = '⭐'.repeat(Math.floor(p.rating));
    const card  = document.createElement('div');
    card.className = 'product-card';
    card.style.animationDelay = `${idx * 0.05}s`;
    card.innerHTML = `
      <div class="product-img ${p.cat}">
        <span>${p.emoji}</span>
        <div class="badge-discount">-${p.discPercent}%</div>
        ${p.popular ? '<div class="badge-popular">🔥 Terlaris</div>' : ''}
      </div>
      <div class="product-body">
        <div class="product-cat">${p.cat}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-desc">${p.desc}</div>
        <div class="product-rating">
          ${stars} <span>${p.rating} (${p.reviews.toLocaleString('id-ID')})</span>
        </div>
        <div class="product-price">
          <span class="price-orig">${formatRp(p.origPrice)}</span>
          <span class="price-disc">${formatRp(disc)}</span>
        </div>
        <button class="add-btn" data-id="${p.id}">
          <i class="fas fa-cart-plus"></i> Tambah
        </button>
      </div>`;
    grid.appendChild(card);
  });

  // Animate cards in
  const cards = grid.querySelectorAll('.product-card');
  cards.forEach((c, i) => {
    c.style.opacity = '0';
    c.style.transform = 'translateY(24px)';
    setTimeout(() => {
      c.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      c.style.opacity    = '1';
      c.style.transform  = 'translateY(0)';
    }, i * 60);
  });
}

/* ============================================================
   ADD TO CART
   ============================================================ */
function animateFlyToCart(btn) {
  const fly    = $('flyItem');
  const btnR   = btn.closest('.product-card').querySelector('.product-img').getBoundingClientRect();
  const cartEl = $('cartBtn').getBoundingClientRect();

  fly.style.left    = (btnR.left + btnR.width / 2 - 14) + 'px';
  fly.style.top     = (btnR.top + window.scrollY + btnR.height / 2 - 14) + 'px';
  fly.style.opacity = '1';
  fly.classList.add('flying');

  // Keyframe end position via JS
  fly.style.transition = 'left 0.7s ease-in, top 0.7s ease-in, opacity 0.7s, transform 0.7s';
  setTimeout(() => {
    fly.style.left    = (cartEl.left + cartEl.width / 2 - 14) + 'px';
    fly.style.top     = (cartEl.top + window.scrollY + cartEl.height / 2 - 14) + 'px';
    fly.style.opacity = '0';
    fly.style.transform = 'scale(0.3)';
  }, 20);

  setTimeout(() => {
    fly.classList.remove('flying');
    fly.style.transition = '';
    fly.style.opacity = '';
    fly.style.transform = '';
  }, 750);
}

function addToCart(productId, btn) {
  const p    = products.find(x => x.id === productId);
  if (!p) return;
  const disc = discPrice(p);
  const idx  = cart.findIndex(x => x.id === productId);

  if (idx >= 0) {
    cart[idx].qty++;
  } else {
    cart.push({ ...p, price: disc, qty: 1});
  }

  // Button animation
  btn.classList.add('added');
  btn.innerHTML = '<i class="fas fa-check"></i> Ditambahkan!';
  setTimeout(() => {
    btn.classList.remove('added');
    btn.innerHTML = '<i class="fas fa-cart-plus"></i> Tambah';
  }, 1500);

  // Fly animation
  animateFlyToCart(btn);

  // Badge bump
  const badge = $('cartBadge');
  badge.classList.remove('bump');
  void badge.offsetWidth; // reflow
  badge.classList.add('bump');

  updateCart();
  showToast(`🛒 ${p.name} ditambahkan ke keranjang!`);
}

/* ============================================================
   UPDATE CART UI
   ============================================================ */
function updateCart() {
  const totalQty   = cart.reduce((s, x) => s + x.qty, 0);
  const subtotal   = cart.reduce((s, x) => s + x.price * x.qty, 0);
  const totalOrig  = cart.reduce((s, x) => s + x.origPrice * x.qty, 0);
  const discount   = totalOrig - subtotal;
  const total      = subtotal;

  $('cartBadge').textContent = totalQty;

  const itemsEl  = $('cartItems');
  const emptyEl  = $('cartEmpty');
  const footerEl = $('cartFooter');

  if (!cart.length) {
    itemsEl.innerHTML = '';
    itemsEl.appendChild(emptyEl);
    emptyEl.style.display = 'flex';
    footerEl.style.display = 'none';
    return;
  }

  emptyEl.style.display = 'none';
  footerEl.style.display = 'block';

  // Re-render items
  itemsEl.innerHTML = '';
  cart.forEach(item => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <div class="ci-emoji">${item.emoji}</div>
      <div class="ci-info">
        <div class="ci-name">${item.name}</div>
        <div class="ci-price">${formatRp(item.price)}</div>
        <div class="ci-controls">
          <button class="qty-btn minus" data-id="${item.id}">-</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn plus" data-id="${item.id}">+</button>
          <button class="ci-delete" data-id="${item.id}"><i class="fas fa-trash"></i></button>
        </div>
      </div>`;
    itemsEl.appendChild(div);
  });

  // Totals
  $('subtotalAmt').textContent = formatRp(totalOrig);
  $('discountAmt').textContent = '-' + formatRp(discount);
  $('totalAmt').textContent    = formatRp(total);
  $('qrisTotal').textContent   = formatRp(total);
}

/* ============================================================
   CART EVENTS
   ============================================================ */
$('cartItems').addEventListener('click', (e) => {
  const id = parseInt(e.target.closest('[data-id]')?.dataset.id);
  if (!id) return;
  const idx = cart.findIndex(x => x.id === id);
  if (idx < 0) return;

  if (e.target.closest('.plus')) {
    cart[idx].qty++;
  } else if (e.target.closest('.minus')) {
    cart[idx].qty--;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
  } else if (e.target.closest('.ci-delete')) {
    cart.splice(idx, 1);
    showToast('🗑️ Produk dihapus dari keranjang');
  }

  updateCart();
});

/* ============================================================
   OPEN / CLOSE CART
   ============================================================ */
function openCart() {
  $('cartSidebar').classList.add('open');
  $('cartOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  $('cartSidebar').classList.remove('open');
  $('cartOverlay').classList.remove('active');
  document.body.style.overflow = '';
}

$('cartBtn').addEventListener('click', openCart);
$('cartClose').addEventListener('click', closeCart);
$('cartOverlay').addEventListener('click', closeCart);

/* ============================================================
   CHECKOUT
   ============================================================ */
$('checkoutBtn').addEventListener('click', () => {
  if (!cart.length) { showToast('Keranjang masih kosong!'); return; }
  closeCart();
  openCheckout();
});

function openCheckout() {
  $('checkoutOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
  // Reset to step 1
  $('step1').classList.remove('hidden');
  $('step2').classList.add('hidden');
}

function closeCheckout() {
  $('checkoutOverlay').classList.remove('active');
  document.body.style.overflow = '';
  stopQrisTimer();
}

$('checkoutClose').addEventListener('click', closeCheckout);
$('checkoutOverlay').addEventListener('click', (e) => {
  if (e.target === $('checkoutOverlay')) closeCheckout();
});

/* Step 1 → Step 2 */
$('toStep2Btn').addEventListener('click', () => {
  const name    = $('custName').value.trim();
  const phone   = $('custPhone').value.trim();
  const address = $('custAddress').value.trim();

  if (!name)    { showToast('⚠️ Nama harus diisi!');    $('custName').focus();    return; }
  if (!phone)   { showToast('⚠️ WhatsApp harus diisi!'); $('custPhone').focus();  return; }
  if (!address) { showToast('⚠️ Alamat harus diisi!');   $('custAddress').focus(); return; }

  $('step1').classList.add('hidden');
  $('step2').classList.remove('hidden');

  // Set QRIS amount
  const total = cart.reduce((s, x) => s + x.price * x.qty, 0);
  $('qrisTotal').textContent = formatRp(total);

  startQrisTimer();
});

/* Back */
$('backToStep1').addEventListener('click', () => {
  $('step2').classList.add('hidden');
  $('step1').classList.remove('hidden');
  stopQrisTimer();
});

/* ============================================================
   QRIS COUNTDOWN TIMER
   ============================================================ */
function startQrisTimer() {
  let secs = 10 * 60; // 10 minutes
  stopQrisTimer();
  const el = $('qrisCountdown');

  qrisTimer = setInterval(() => {
    secs--;
    const m = String(Math.floor(secs / 60)).padStart(2, '0');
    const s = String(secs % 60).padStart(2, '0');
    el.textContent = `${m}:${s}`;
    if (secs <= 0) {
      stopQrisTimer();
      showToast('⏰ Waktu pembayaran habis! Silakan coba lagi.');
      closeCheckout();
    }
  }, 1000);
}

function stopQrisTimer() {
  if (qrisTimer) { clearInterval(qrisTimer); qrisTimer = null; }
}

/* ============================================================
   CONFIRM PAYMENT
   ============================================================ */
$('confirmPayBtn').addEventListener('click', () => {
  stopQrisTimer();
  updateOrderCount();
  closeCheckout();
  buildReceipt();
  openReceipt();
});

/* ============================================================
   BUILD RECEIPT
   ============================================================ */
function buildReceipt() {
  const now     = new Date();
  const pad     = (n) => String(n).padStart(2, '0');
  const days    = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
  const months  = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
  const dateStr = `${days[now.getDay()]}, ${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
  const timeStr = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())} WIB`;
  const orderNo = '#WK-' + String(orderCount).padStart(4, '0');
  const barcode = 'WK' + now.getFullYear() + String(orderCount).padStart(4, '0');

  const name    = $('custName').value.trim();
  const phone   = $('custPhone').value.trim();
  const address = $('custAddress').value.trim();
  const note    = $('custNote').value.trim();

  const totalOrig = cart.reduce((s, x) => s + x.origPrice * x.qty, 0);
  const subtotal  = cart.reduce((s, x) => s + x.price * x.qty, 0);
  const discount  = totalOrig - subtotal;

  // Fill receipt fields
  $('rOrderNo').textContent  = orderNo;
  $('rDate').textContent     = dateStr;
  $('rTime').textContent     = timeStr;
  $('rName').textContent     = name;
  $('rPhone').textContent    = phone;
  $('rAddress').textContent  = address;
  $('rSubtotal').textContent = formatRp(totalOrig);
  $('rDiscount').textContent = '- ' + formatRp(discount);
  $('rTotal').textContent    = formatRp(subtotal);
  $('rBarcodeNum').textContent = barcode;

  // Items
  const rItems = $('rItems');
  rItems.innerHTML = '';
  cart.forEach(item => {
    const div = document.createElement('div');
    div.className = 'r-item';
    div.innerHTML = `
      <div class="r-item-left">
        <div class="r-item-name">${item.emoji} ${item.name}</div>
        <div class="r-item-sub">${formatRp(item.price)} × ${item.qty}</div>
      </div>
      <div class="r-item-right">${formatRp(item.price * item.qty)}</div>`;
    rItems.appendChild(div);
  });

  // Note
  const noteSection = $('rNote');
  if (note) {
    noteSection.innerHTML = `<strong>📝 Catatan:</strong><br>${note}`;
    noteSection.classList.add('visible');
  } else {
    noteSection.classList.remove('visible');
  }

  // Store for WhatsApp
  window._receiptData = { name, phone, address, note, orderNo, dateStr, timeStr, subtotal, discount, total: subtotal };
}

/* ============================================================
   OPEN / CLOSE RECEIPT
   ============================================================ */
function openReceipt() {
  $('receiptOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeReceipt() {
  $('receiptOverlay').classList.remove('active');
  document.body.style.overflow = '';
  cart = [];
  updateCart();
  // Clear form
  ['custName','custPhone','custAddress','custNote'].forEach(id => { $(id).value = ''; });
}

$('receiptClose').addEventListener('click', closeReceipt);
$('receiptOverlay').addEventListener('click', (e) => {
  if (e.target === $('receiptOverlay')) closeReceipt();
});

/* ============================================================
   SEND TO WHATSAPP
   ============================================================ */
$('sendWaBtn').addEventListener('click', () => {
  const d  = window._receiptData;
  if (!d) return;

  const itemLines = cart.length
    ? cart.map(i => `  • ${i.emoji} ${i.name} (${i.qty}x) = ${formatRp(i.price * i.qty)}`).join('\n')
    : '(kosong)';

  const msg = `
🛒 *PESANAN WARUNGKU*
━━━━━━━━━━━━━━━━━━━━
📋 *No. Order:* ${d.orderNo}
📅 *Tanggal:*   ${d.dateStr}
⏰ *Waktu:*     ${d.timeStr}
━━━━━━━━━━━━━━━━━━━━
👤 *Nama:*      ${d.name}
📱 *WhatsApp:*  ${d.phone}
📍 *Alamat:*    ${d.address}
━━━━━━━━━━━━━━━━━━━━
🛍️ *DETAIL PESANAN:*
${itemLines}
━━━━━━━━━━━━━━━━━━━━
💰 Subtotal:    ${formatRp(d.subtotal + d.discount)}
🎁 Diskon:      - ${formatRp(d.discount)}
💳 *TOTAL:      ${formatRp(d.total)}*
━━━━━━━━━━━━━━━━━━━━
💳 *Pembayaran: QRIS ✅ LUNAS*
${d.note ? `📝 Catatan: ${d.note}` : ''}
━━━━━━━━━━━━━━━━━━━━
Terima kasih sudah belanja di WarungKu! 🙏
`.trim();

  const waNumber = '628294519516'; // Ganti dengan nomor WA toko
  const encoded  = encodeURIComponent(msg);
  window.open(`https://wa.me/${waNumber}?text=${encoded}`, '_blank');

  showToast('✅ Membuka WhatsApp...');
  setTimeout(closeReceipt, 800);
});

/* ============================================================
   CATEGORY FILTER
   ============================================================ */
document.querySelectorAll('.cat-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCat = btn.dataset.cat;

    const titles = { semua: 'Semua Produk', minuman: 'Minuman', makanan: 'Makanan', cemilan: 'Cemilan' };
    const subs   = { semua: 'Pilihan terbaik untuk kamu', minuman: 'Segar dan nikmat', makanan: 'Mengenyangkan & lezat', cemilan: 'Camil santai tiap saat' };
    $('sectionTitle').textContent   = titles[currentCat];
    $('sectionSubtitle').textContent = subs[currentCat];

    renderProducts(currentCat, $('searchInput').value.trim());
  });
});

/* ============================================================
   SEARCH
   ============================================================ */
let searchTimeout;
$('searchInput').addEventListener('input', (e) => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    renderProducts(currentCat, e.target.value.trim());
  }, 300);
});

/* ============================================================
   PRODUCT GRID DELEGATE CLICK (Add to cart)
   ============================================================ */
$('productsGrid').addEventListener('click', (e) => {
  const btn = e.target.closest('.add-btn');
  if (!btn) return;
  const id = parseInt(btn.dataset.id);
  addToCart(id, btn);
});

/* ============================================================
   SCROLL TO PRODUCTS
   ============================================================ */
function scrollToProducts() {
  $('productsSection').scrollIntoView({ behavior: 'smooth' });
}

/* ============================================================
   NAVBAR SCROLL EFFECT
   ============================================================ */
window.addEventListener('scroll', () => {
  const nav = $('navbar');
  if (window.scrollY > 10) {
    nav.style.boxShadow = '0 4px 30px rgba(0,0,0,0.3)';
  } else {
    nav.style.boxShadow = '0 2px 20px rgba(0,0,0,0.2)';
  }
});

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  renderProducts();
  updateCart();
});