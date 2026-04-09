/* ============================================
   HomeVibe — App Logic
   ============================================ */

// ===== PRODUCT DATA =====
const categories = [
  { id: 'kitchen', name: 'Nhà Bếp', emoji: '🍳', count: 5 },
  { id: 'cleaning', name: 'Vệ Sinh', emoji: '🧹', count: 5 },
  { id: 'bathroom', name: 'Phòng Tắm', emoji: '🚿', count: 5 },
  { id: 'living', name: 'Phòng Khách', emoji: '🛋️', count: 5 },
  { id: 'bedroom', name: 'Phòng Ngủ', emoji: '🛏️', count: 5 },
  { id: 'decoration', name: 'Trang Trí', emoji: '🌿', count: 5 }
];

const products = [
  { id: 1, name: 'Bộ Nồi Inox Cao Cấp 5 Món', price: 1290000, originalPrice: 1890000, category: 'kitchen', emoji: '🍳', image: 'images/products/p1.png', rating: 4.8, reviews: 234, sold: 1520, desc: 'Bộ nồi inox 304 cao cấp gồm 5 món, chống dính, bền đẹp. Phù hợp mọi loại bếp kể cả bếp từ.', specs: 'Chất liệu: Inox 304 | Gồm: 3 nồi + 2 quánh | Bảo hành: 24 tháng', tags: ['sale', 'popular'], stock: 50 },
  { id: 2, name: 'Chảo Chống Dính Ceramic', price: 450000, originalPrice: 650000, category: 'kitchen', emoji: '🥘', image: 'images/products/p2.png', rating: 4.6, reviews: 189, sold: 980, desc: 'Chảo ceramic chống dính 3 lớp, không chứa PFOA. Tay cầm cách nhiệt.', specs: 'Đường kính: 28cm | Chất liệu: Ceramic | Bảo hành: 12 tháng', tags: ['sale'], stock: 120 },
  { id: 3, name: 'Bộ Dao Nhà Bếp 7 Món', price: 890000, originalPrice: 1200000, category: 'kitchen', emoji: '🔪', image: 'images/products/p3.png', rating: 4.7, reviews: 156, sold: 760, desc: 'Bộ dao 7 món thép không gỉ cao cấp với khối gỗ đựng sang trọng.', specs: 'Chất liệu: Thép không gỉ | Gồm: 6 dao + khối gỗ | Xuất xứ: Đức', tags: ['popular'], stock: 85 },
  { id: 4, name: 'Máy Xay Sinh Tố Đa Năng', price: 1590000, originalPrice: 2100000, category: 'kitchen', emoji: '🥤', image: 'images/products/p4.png', rating: 4.9, reviews: 312, sold: 2100, desc: 'Máy xay đa năng 1000W, 6 lưỡi dao, xay nhuyễn mọi nguyên liệu.', specs: 'Công suất: 1000W | Dung tích: 1.5L | Lưỡi: 6 lưỡi thép', tags: ['sale', 'popular', 'new'], stock: 45 },
  { id: 5, name: 'Nồi Cơm Điện Thông Minh', price: 2190000, originalPrice: 2990000, category: 'kitchen', emoji: '🍚', image: 'images/products/p5.png', rating: 4.8, reviews: 278, sold: 1800, desc: 'Nồi cơm điện tử cao cấp, 12 chế độ nấu, lòng nồi chống dính.', specs: 'Dung tích: 1.8L | Công suất: 860W | Chế độ: 12 chương trình', tags: ['new', 'popular'], stock: 60 },
  { id: 6, name: 'Robot Hút Bụi Thông Minh', price: 4590000, originalPrice: 5990000, category: 'cleaning', emoji: '🤖', image: 'images/products/p6.png', rating: 4.9, reviews: 445, sold: 3200, desc: 'Robot hút bụi lau nhà tự động, điều khiển qua app, lập bản đồ.', specs: 'Pin: 5200mAh | Lực hút: 2700Pa | Thời gian: 150 phút', tags: ['sale', 'popular', 'hot'], stock: 30 },
  { id: 7, name: 'Máy Hút Bụi Cầm Tay', price: 1290000, originalPrice: 1690000, category: 'cleaning', emoji: '💨', image: 'images/products/p7.png', rating: 4.5, reviews: 198, sold: 890, desc: 'Máy hút bụi không dây, nhẹ, hút mạnh. Pin sạc nhanh.', specs: 'Công suất: 250W | Pin: 2500mAh | Trọng lượng: 1.5kg', tags: ['sale'], stock: 75 },
  { id: 8, name: 'Bộ Dụng Cụ Vệ Sinh 10 Món', price: 350000, originalPrice: 490000, category: 'cleaning', emoji: '🧽', image: 'images/products/p8.png', rating: 4.3, reviews: 567, sold: 4500, desc: 'Bộ 10 món dụng cụ vệ sinh nhà cửa đa năng, tiện lợi.', specs: 'Gồm: chổi, cây lau, bàn chải, khăn, xô | Chất liệu nhựa PP', tags: ['popular'], stock: 200 },
  { id: 9, name: 'Máy Lau Sàn Tự Động', price: 3290000, originalPrice: 4190000, category: 'cleaning', emoji: '🧹', image: 'images/products/p9.png', rating: 4.7, reviews: 234, sold: 1200, desc: 'Máy lau sàn không dây, tự làm sạch, phun nước tự động.', specs: 'Pin: 4000mAh | Thời gian: 45 phút | Bình nước: 720ml', tags: ['new', 'sale'], stock: 40 },
  { id: 10, name: 'Thùng Rác Thông Minh Cảm Ứng', price: 890000, originalPrice: 1190000, category: 'cleaning', emoji: '🗑️', image: 'images/products/p10.png', rating: 4.4, reviews: 145, sold: 670, desc: 'Thùng rác cảm ứng tự động mở nắp, inox cao cấp.', specs: 'Dung tích: 12L | Chất liệu: Inox 304 | Pin: 4 pin AA', tags: ['new'], stock: 90 },
  { id: 11, name: 'Bộ Phụ Kiện Phòng Tắm Inox', price: 1090000, originalPrice: 1490000, category: 'bathroom', emoji: '🚿', image: 'images/products/p11.png', rating: 4.6, reviews: 178, sold: 850, desc: 'Bộ 6 phụ kiện phòng tắm inox 304, chống gỉ, sang trọng.', specs: 'Gồm: giá khăn, móc, kệ xà phòng, giá bàn chải | Inox 304', tags: ['sale', 'popular'], stock: 65 },
  { id: 12, name: 'Tủ Gương Phòng Tắm LED', price: 2490000, originalPrice: 3290000, category: 'bathroom', emoji: '🪞', image: 'images/products/p12.png', rating: 4.8, reviews: 98, sold: 420, desc: 'Tủ gương LED cảm ứng, chống sương mù, nhiều ngăn chứa.', specs: 'Kích thước: 60x80cm | LED: 6500K | Chống thấm: IP44', tags: ['new', 'sale'], stock: 25 },
  { id: 13, name: 'Kệ Góc Phòng Tắm 3 Tầng', price: 590000, originalPrice: 790000, category: 'bathroom', emoji: '🛁', image: 'images/products/p13.png', rating: 4.4, reviews: 234, sold: 1100, desc: 'Kệ góc 3 tầng nhôm mạ chrome, chống nước, dễ lắp đặt.', specs: 'Chất liệu: Nhôm mạ chrome | Kích thước: 25x25x60cm', tags: ['sale'], stock: 150 },
  { id: 14, name: 'Vòi Sen Tăng Áp Cao Cấp', price: 790000, originalPrice: 990000, category: 'bathroom', emoji: '💦', image: 'images/products/p14.png', rating: 4.5, reviews: 312, sold: 1500, desc: 'Vòi sen tăng áp 3 chế độ phun, tiết kiệm nước 50%.', specs: 'Chất liệu: ABS mạ chrome | Chế độ: 3 | Tiết kiệm: 50% nước', tags: ['popular'], stock: 180 },
  { id: 15, name: 'Máy Sấy Tóc Ion Âm', price: 690000, originalPrice: 950000, category: 'bathroom', emoji: '💇', image: 'images/products/p15.png', rating: 4.6, reviews: 267, sold: 1300, desc: 'Máy sấy tóc 2200W ion âm, bảo vệ tóc, 3 mức nhiệt.', specs: 'Công suất: 2200W | Ion âm | 3 mức nhiệt + mát', tags: ['sale', 'popular'], stock: 95 },
  { id: 16, name: 'Đèn Sàn Trang Trí Nordic', price: 1890000, originalPrice: 2490000, category: 'living', emoji: '💡', image: 'images/products/p16.png', rating: 4.7, reviews: 134, sold: 560, desc: 'Đèn sàn phong cách Bắc Âu, chụp vải linen, 3 mức sáng.', specs: 'Chiều cao: 160cm | Đui: E27 | Chất liệu: Kim loại + vải linen', tags: ['sale', 'new'], stock: 35 },
  { id: 17, name: 'Kệ Sách Gỗ 5 Tầng', price: 2290000, originalPrice: 2890000, category: 'living', emoji: '📚', image: 'images/products/p17.png', rating: 4.8, reviews: 89, sold: 340, desc: 'Kệ sách gỗ tự nhiên 5 tầng, thiết kế hiện đại, chắc chắn.', specs: 'Kích thước: 80x30x180cm | Chất liệu: Gỗ cao su | Tải: 50kg/tầng', tags: ['popular'], stock: 20 },
  { id: 18, name: 'Đèn cây cao', price: 590000, originalPrice: 790000, category: 'living', emoji: '🕐', image: 'images/products/p18.png', rating: 4.5, reviews: 245, sold: 1200, desc: 'Đồng hồ treo tường kim trôi, thiết kế minimal hiện đại.', specs: 'Đường kính: 30cm | Kim trôi êm | Chất liệu: Kim loại + kính', tags: ['sale'], stock: 110 },
  { id: 19, name: 'Bộ Khung Ảnh Treo Tường', price: 450000, originalPrice: 590000, category: 'living', emoji: '🖼️', image: 'images/products/p19.png', rating: 4.3, reviews: 178, sold: 890, desc: 'Bộ 6 khung ảnh treo tường nhiều kích cỡ, có phụ kiện đi kèm.', specs: 'Gồm: 6 khung (3 cỡ) | Chất liệu: Gỗ MDF | Kèm đinh treo', tags: ['sale'], stock: 130 },
  { id: 20, name: 'Thảm Trải Sàn Vintage', price: 1190000, originalPrice: 1590000, category: 'living', emoji: '🧶', image: 'images/products/p20.png', rating: 4.6, reviews: 156, sold: 720, desc: 'Thảm trải sàn họa tiết vintage, chất liệu mềm mại, chống trượt.', specs: 'Kích thước: 160x230cm | Chất liệu: Polyester | Chống trượt', tags: ['popular', 'new'], stock: 45 },
  { id: 21, name: 'Bộ Nồi Inox Cao Cấp 5 Món ( Xịn)', price: 1490000, originalPrice: 1990000, category: 'bedroom', emoji: '🛏️', image: 'images/products/p21.png', rating: 4.9, reviews: 389, sold: 2800, desc: 'Bộ chăn ga cotton Hàn Quốc 4 món, silk-touch, không xù lông.', specs: 'Gồm: 1 ga + 1 chăn + 2 vỏ gối | Cotton 100% | Size: Queen', tags: ['popular', 'sale'], stock: 55 },
  { id: 22, name: 'Máy sấy', price: 390000, originalPrice: 490000, category: 'bedroom', emoji: '🌙', image: 'images/products/p22.png', rating: 4.4, reviews: 234, sold: 1500, desc: 'Đèn ngủ LED cảm ứng, điều chỉnh độ sáng, sạc USB.', specs: 'Ánh sáng: Warm 3000K | Pin: 1200mAh | Sạc: USB-C', tags: ['sale'], stock: 160 },
  { id: 23, name: 'Gối Cao Su Non Massage', price: 690000, originalPrice: 890000, category: 'bedroom', emoji: '😴', image: 'images/products/p23.png', rating: 4.7, reviews: 312, sold: 1900, desc: 'Gối cao su non kiểu massage, hỗ trợ cột sống cổ, thoáng khí.', specs: 'Kích thước: 50x30x10cm | Chất liệu: Memory foam | Vỏ: Tencel', tags: ['popular'], stock: 80 },
  { id: 24, name: 'Tủ Đầu Giường Gỗ Sồi', price: 1890000, originalPrice: 2390000, category: 'bedroom', emoji: '🪵', image: 'images/products/p24.png', rating: 4.6, reviews: 87, sold: 380, desc: 'Tủ đầu giường gỗ sồi tự nhiên, 2 ngăn kéo, thiết kế Scandinavian.', specs: 'Kích thước: 45x40x55cm | Chất liệu: Gỗ sồi | 2 ngăn kéo', tags: ['new'], stock: 30 },
  { id: 25, name: 'Máy hút bụi', price: 590000, originalPrice: 790000, category: 'bedroom', emoji: '💧', image: 'images/products/p25.png', rating: 4.5, reviews: 267, sold: 1400, desc: 'Máy tạo ẩm phun sương siêu mịn 3L, LED 7 màu, siêu êm.', specs: 'Dung tích: 3L | Phun: 300ml/h | LED: 7 màu | Độ ồn: <30dB', tags: ['sale', 'popular'], stock: 100 },
  { id: 26, name: 'Bình Hoa Gốm Sứ Nghệ Thuật', price: 490000, originalPrice: 690000, category: 'decoration', emoji: '🏺', image: 'images/products/p26.png', rating: 4.5, reviews: 145, sold: 780, desc: 'Bình hoa gốm sứ thủ công, họa tiết nghệ thuật, phong cách Nhật.', specs: 'Chiều cao: 25cm | Chất liệu: Gốm sứ | Thủ công 100%', tags: ['sale'], stock: 70 },
  { id: 27, name: 'Bộ Nến Thơm Lavender 3 Món', price: 350000, originalPrice: 490000, category: 'decoration', emoji: '🕯️', image: 'images/products/p27.png', rating: 4.4, reviews: 312, sold: 2100, desc: 'Bộ 3 nến thơm lavender, sáp tự nhiên, cháy 45h mỗi nến.', specs: 'Gồm: 3 nến | Sáp: Đậu nành | Mùi: Lavender | Cháy: 45h/nến', tags: ['sale', 'popular'], stock: 140 },
  { id: 28, name: 'Kệ đỡ', price: 790000, originalPrice: 990000, category: 'decoration', emoji: '🎨', image: 'images/products/p28.png', rating: 4.6, reviews: 178, sold: 920, desc: 'Bộ 3 tranh canvas phong cách abstract, khung gỗ thông Phần Lan.', specs: 'Kích thước: 3 tấm 30x40cm | Khung: Gỗ thông | In UV cao cấp', tags: ['popular', 'new'], stock: 50 },
  { id: 29, name: 'Cây Giả Trang Trí Bonsai', price: 290000, originalPrice: 390000, category: 'decoration', emoji: '🌿', image: 'images/products/p29.png', rating: 4.3, reviews: 234, sold: 1600, desc: 'Cây bonsai giả trang trí, chậu xi măng, trông như thật.', specs: 'Chiều cao: 20cm | Chất liệu: Nhựa PE + xi măng | Không cần chăm', tags: ['sale'], stock: 200 },
  { id: 30, name: 'Bộ Hộp Đựng Trang Trí', price: 450000, originalPrice: 590000, category: 'decoration', emoji: '📦', image: 'images/products/p30.png', rating: 4.4, reviews: 123, sold: 670, desc: 'Bộ 3 hộp trang trí mây tre đan, đa năng, phong cách Boho.', specs: 'Gồm: 3 hộp (S/M/L) | Chất liệu: Mây tre | Handmade', tags: ['new'], stock: 85 }
];

const gradientMap = {
  kitchen: 'gradient-kitchen', cleaning: 'gradient-cleaning', bathroom: 'gradient-bathroom',
  living: 'gradient-living', bedroom: 'gradient-bedroom', decoration: 'gradient-decoration'
};
const categoryNames = { kitchen: 'Nhà Bếp', cleaning: 'Vệ Sinh', bathroom: 'Phòng Tắm', living: 'Phòng Khách', bedroom: 'Phòng Ngủ', decoration: 'Trang Trí' };
const coupons = { 'HOMEVIBE10': { discount: 10, type: 'percent' }, 'GIAM50K': { discount: 50000, type: 'fixed' }, 'WELCOME': { discount: 15, type: 'percent' } };

// Helper: render product image (real image with emoji fallback)
function productImg(p, cls = '') {
  if (p.image) return `<img src="${p.image}" alt="${p.name}" class="product-img ${cls}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" loading="lazy"><span class="emoji" style="display:none">${p.emoji}</span>`;
  return `<span class="emoji">${p.emoji}</span>`;
}
function productImgSmall(p) {
  if (p.image) return `<img src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;border-radius:var(--radius-sm)" onerror="this.outerHTML='<span style=font-size:2rem>${p.emoji}</span>'">`;
  return p.emoji;
}

// ===== STATE =====
let state = {
  cart: JSON.parse(localStorage.getItem('hv_cart') || '[]'),
  wishlist: JSON.parse(localStorage.getItem('hv_wishlist') || '[]'),
  user: JSON.parse(localStorage.getItem('hv_user') || 'null'),
  orders: JSON.parse(localStorage.getItem('hv_orders') || '[]'),
  users: JSON.parse(localStorage.getItem('hv_users') || '[]'),
  filters: { categories: [], maxPrice: 5000000, minRating: 0, search: '' },
  sort: 'popular',
  page: 1,
  perPage: 12,
  coupon: null,
  checkoutStep: 1,
  currentView: 'home'
};

function saveState() {
  localStorage.setItem('hv_cart', JSON.stringify(state.cart));
  localStorage.setItem('hv_wishlist', JSON.stringify(state.wishlist));
  localStorage.setItem('hv_user', JSON.stringify(state.user));
  localStorage.setItem('hv_orders', JSON.stringify(state.orders));
  localStorage.setItem('hv_users', JSON.stringify(state.users));
}

// ===== FORMATTING =====
function formatPrice(n) { return n.toLocaleString('vi-VN') + '₫'; }
function getDiscount(p) { return p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : 0; }
function getStars(r) { let s = ''; for (let i = 1; i <= 5; i++) s += i <= Math.round(r) ? '★' : '☆'; return s; }
function genOrderId() { return 'HV' + Date.now().toString(36).toUpperCase(); }

// ===== TOAST =====
function showToast(msg, type = 'success') {
  const c = document.getElementById('toastContainer');
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  const icons = { success: '✅', error: '❌', info: 'ℹ️' };
  t.innerHTML = `<span>${icons[type] || '✅'}</span><span>${msg}</span>`;
  c.appendChild(t);
  requestAnimationFrame(() => t.classList.add('show'));
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 400); }, 3000);
}

// ===== MODALS =====
function openModal(id) { document.getElementById(id).classList.add('active'); document.body.style.overflow = 'hidden'; }
function closeModal(id) { document.getElementById(id).classList.remove('active'); document.body.style.overflow = ''; }

// ===== AUTH =====
function switchAuthTab(tab) {
  document.querySelectorAll('.auth-tab').forEach((t, i) => t.classList.toggle('active', (tab === 'login' && i === 0) || (tab === 'register' && i === 1)));
  document.getElementById('loginForm').style.display = tab === 'login' ? 'block' : 'none';
  document.getElementById('registerForm').style.display = tab === 'register' ? 'block' : 'none';
  document.getElementById('forgotForm').style.display = tab === 'forgot' ? 'block' : 'none';
  document.getElementById('authTitle').textContent = tab === 'login' ? 'Đăng Nhập' : tab === 'register' ? 'Đăng Ký' : 'Quên Mật Khẩu';
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const pass = document.getElementById('loginPassword').value;
  const user = state.users.find(u => u.email === email && u.password === pass);
  if (!user) { showToast('Email hoặc mật khẩu không đúng!', 'error'); return; }
  state.user = { name: user.name, email: user.email, phone: user.phone };
  saveState();
  closeModal('authModal');
  showToast(`Xin chào, ${user.name}! 🎉`);
  updateUI();
}

function handleRegister(e) {
  e.preventDefault();
  const name = document.getElementById('regName').value;
  const email = document.getElementById('regEmail').value;
  const phone = document.getElementById('regPhone').value;
  const pass = document.getElementById('regPassword').value;
  const confirm = document.getElementById('regConfirmPassword').value;
  if (pass !== confirm) { showToast('Mật khẩu xác nhận không khớp!', 'error'); return; }
  if (state.users.find(u => u.email === email)) { showToast('Email đã được đăng ký!', 'error'); return; }
  state.users.push({ name, email, phone, password: pass });
  state.user = { name, email, phone };
  saveState();
  closeModal('authModal');
  showToast('Đăng ký thành công! Chào mừng bạn! 🎉');
  updateUI();
}

function handleForgotPassword(e) {
  e.preventDefault();
  const email = document.getElementById('forgotEmail').value;
  const user = state.users.find(u => u.email === email);
  if (!user) { showToast('Email không tồn tại trong hệ thống!', 'error'); return; }
  showToast('Hướng dẫn đặt lại mật khẩu đã được gửi đến email của bạn! 📧', 'info');
  switchAuthTab('login');
}

function handleUserClick() {
  if (!state.user) { switchAuthTab('login'); openModal('authModal'); }
  else { renderUserPanel(); openModal('userModal'); }
}

function logout() {
  state.user = null; saveState(); closeModal('userModal');
  showToast('Đã đăng xuất!', 'info'); updateUI();
}

// ===== CART =====
function addToCart(id, qty = 1) {
  const existing = state.cart.find(c => c.id === id);
  if (existing) existing.qty += qty;
  else state.cart.push({ id, qty });
  saveState(); updateCartUI();
  const p = products.find(x => x.id === id);
  showToast(`Đã thêm "${p.name}" vào giỏ hàng! 🛒`);
}

function removeFromCart(id) {
  state.cart = state.cart.filter(c => c.id !== id);
  saveState(); updateCartUI(); renderCartItems();
}

function updateQty(id, delta) {
  const item = state.cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) { removeFromCart(id); return; }
  saveState(); updateCartUI(); renderCartItems();
}

function getCartTotal() {
  let sub = state.cart.reduce((s, c) => {
    const p = products.find(x => x.id === c.id);
    return s + (p ? p.price * c.qty : 0);
  }, 0);
  let disc = 0;
  if (state.coupon) {
    if (state.coupon.type === 'percent') disc = Math.round(sub * state.coupon.discount / 100);
    else disc = state.coupon.discount;
  }
  return { subtotal: sub, discount: disc, total: sub - disc };
}

function applyCoupon() {
  const code = document.getElementById('couponInput').value.trim().toUpperCase();
  if (coupons[code]) { state.coupon = { ...coupons[code], code }; showToast(`Áp dụng mã "${code}" thành công! 🎉`); }
  else { state.coupon = null; showToast('Mã giảm giá không hợp lệ!', 'error'); }
  updateCartUI();
}

function updateCartUI() {
  const count = state.cart.reduce((s, c) => s + c.qty, 0);
  const badge = document.getElementById('cartBadge');
  badge.textContent = count; badge.style.display = count > 0 ? 'flex' : 'none';
  document.getElementById('cartCount').textContent = count;
  const totals = getCartTotal();
  document.getElementById('cartSubtotal').textContent = formatPrice(totals.subtotal);
  document.getElementById('cartDiscount').textContent = '-' + formatPrice(totals.discount);
  document.getElementById('cartTotal').textContent = formatPrice(totals.total);
  document.getElementById('cartFooter').style.display = count > 0 ? 'block' : 'none';
}

function renderCartItems() {
  const container = document.getElementById('cartItems');
  if (state.cart.length === 0) {
    container.innerHTML = '<div class="cart-empty"><div class="emoji">🛒</div><p>Giỏ hàng trống</p><p style="font-size:0.85rem">Hãy thêm sản phẩm yêu thích!</p></div>';
    return;
  }
  container.innerHTML = state.cart.map(c => {
    const p = products.find(x => x.id === c.id); if (!p) return '';
    return `<div class="cart-item">
      <div class="cart-item-image ${gradientMap[p.category]}">${productImgSmall(p)}</div>
      <div class="cart-item-info">
        <div class="cart-item-name">${p.name}</div>
        <div class="cart-item-price">${formatPrice(p.price)}</div>
        <div class="cart-item-qty">
          <button class="qty-btn" onclick="updateQty(${p.id},-1)">−</button>
          <div class="qty-value">${c.qty}</div>
          <button class="qty-btn" onclick="updateQty(${p.id},1)">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${p.id})">✕</button>
    </div>`;
  }).join('');
}

function openCart() { renderCartItems(); document.getElementById('cartOverlay').classList.add('active'); document.getElementById('cartPanel').classList.add('active'); }
function closeCart() { document.getElementById('cartOverlay').classList.remove('active'); document.getElementById('cartPanel').classList.remove('active'); }

// ===== WISHLIST =====
function toggleWishlist(id) {
  const idx = state.wishlist.indexOf(id);
  if (idx > -1) { state.wishlist.splice(idx, 1); showToast('Đã xóa khỏi yêu thích', 'info'); }
  else { state.wishlist.push(id); showToast('Đã thêm vào yêu thích! ❤️'); }
  saveState(); updateWishlistUI(); renderProducts();
}

function updateWishlistUI() {
  const badge = document.getElementById('wishlistBadge');
  badge.textContent = state.wishlist.length;
  badge.style.display = state.wishlist.length > 0 ? 'flex' : 'none';
}

function openWishlist() {
  const container = document.getElementById('wishlistContent');
  if (state.wishlist.length === 0) { container.innerHTML = '<div class="cart-empty"><div class="emoji">❤️</div><p>Chưa có sản phẩm yêu thích</p></div>'; }
  else {
    container.innerHTML = '<div class="wishlist-grid">' + state.wishlist.map(id => {
      const p = products.find(x => x.id === id); if (!p) return '';
      return `<div style="background:var(--bg);border-radius:var(--radius-md);padding:16px;text-align:center">
        <div style="width:100px;height:100px;margin:0 auto 8px;border-radius:var(--radius-sm);overflow:hidden"><img src="${p.image}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover" onerror="this.outerHTML='<span style=font-size:3rem>${p.emoji}</span>'"></div>
        <div style="font-weight:600;font-size:0.88rem;margin-bottom:4px">${p.name}</div>
        <div style="color:var(--accent);font-weight:700;margin-bottom:12px">${formatPrice(p.price)}</div>
        <button class="btn btn-sm btn-primary" onclick="addToCart(${p.id});closeModal('wishlistModal')">🛒 Thêm giỏ</button>
        <button class="btn btn-sm btn-outline-dark" onclick="toggleWishlist(${p.id});openWishlist()" style="margin-top:6px">✕ Xóa</button>
      </div>`;
    }).join('') + '</div>';
  }
  openModal('wishlistModal');
}

// ===== FILTER / SEARCH / SORT =====
function getFilteredProducts() {
  let list = [...products];
  if (state.filters.search) {
    const q = state.filters.search.toLowerCase();
    list = list.filter(p => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q) || categoryNames[p.category].toLowerCase().includes(q));
  }
  if (state.filters.categories.length > 0) list = list.filter(p => state.filters.categories.includes(p.category));
  list = list.filter(p => p.price <= state.filters.maxPrice);
  if (state.filters.minRating > 0) list = list.filter(p => p.rating >= state.filters.minRating);
  // Sort
  switch (state.sort) {
    case 'price-asc': list.sort((a, b) => a.price - b.price); break;
    case 'price-desc': list.sort((a, b) => b.price - a.price); break;
    case 'newest': list.sort((a, b) => (b.tags.includes('new') ? 1 : 0) - (a.tags.includes('new') ? 1 : 0) || b.id - a.id); break;
    case 'rating': list.sort((a, b) => b.rating - a.rating); break;
    default: list.sort((a, b) => b.sold - a.sold);
  }
  return list;
}

function handlePriceFilter(val) {
  state.filters.maxPrice = parseInt(val);
  document.getElementById('priceMax').textContent = formatPrice(parseInt(val));
  state.page = 1; renderProducts();
}

function handleSort(val) { state.sort = val; state.page = 1; renderProducts(); }

function performSearch() {
  const q = document.getElementById('searchInput').value.trim();
  state.filters.search = q; state.page = 1;
  if (q) showAllProducts(); renderProducts();
  document.getElementById('searchSuggestions').classList.remove('active');
}

function handleMobileSearch(e) { if (e.key === 'Enter') { state.filters.search = e.target.value.trim(); showAllProducts(); renderProducts(); closeMobileMenu(); } }

function resetFilters() {
  state.filters = { categories: [], maxPrice: 5000000, minRating: 0, search: '' };
  state.sort = 'popular'; state.page = 1;
  document.getElementById('priceSlider').value = 5000000;
  document.getElementById('priceMax').textContent = '5.000.000₫';
  document.getElementById('sortSelect').value = 'popular';
  document.getElementById('searchInput').value = '';
  renderFilterSidebar(); renderProducts();
}

function filterByCategory(cat) {
  state.filters.categories = [cat]; state.page = 1;
  showAllProducts(); renderFilterSidebar(); renderProducts();
  window.scrollTo({ top: document.getElementById('productsSection').offsetTop - 80, behavior: 'smooth' });
}

function toggleMobileFilters() { document.getElementById('filtersSidebar').classList.toggle('mobile-open'); }

// ===== RENDER =====
function renderProductCard(p) {
  const disc = getDiscount(p);
  const inWish = state.wishlist.includes(p.id);
  let badges = '';
  if (disc > 0) badges += `<span class="badge-tag badge-sale">-${disc}%</span>`;
  if (p.tags.includes('new')) badges += '<span class="badge-tag badge-new">Mới</span>';
  if (p.tags.includes('hot')) badges += '<span class="badge-tag badge-hot">Hot</span>';
  return `<div class="product-card animate-fade">
    <div class="product-image ${gradientMap[p.category]}">
      ${productImg(p)}
      <div class="product-badges">${badges}</div>
      <button class="wishlist-btn ${inWish ? 'active' : ''}" onclick="event.stopPropagation();toggleWishlist(${p.id})">${inWish ? '❤️' : '♡'}</button>
      <div class="product-quick-actions">
        <button class="quick-action-btn" onclick="openProductDetail(${p.id})" title="Xem nhanh">👁️</button>
        <button class="quick-action-btn" onclick="addToCart(${p.id})" title="Thêm giỏ">🛒</button>
      </div>
    </div>
    <div class="product-info">
      <div class="product-category-label">${categoryNames[p.category]}</div>
      <div class="product-name" onclick="openProductDetail(${p.id})">${p.name}</div>
      <div class="product-rating"><span class="stars">${getStars(p.rating)}</span> <span class="count">(${p.reviews})</span></div>
      <div class="product-price">
        <span class="current-price">${formatPrice(p.price)}</span>
        ${p.originalPrice ? `<span class="original-price">${formatPrice(p.originalPrice)}</span>` : ''}
        ${disc > 0 ? `<span class="discount-percent">-${disc}%</span>` : ''}
      </div>
      <button class="add-cart-btn" onclick="addToCart(${p.id})">🛒 Thêm vào giỏ</button>
    </div>
  </div>`;
}

function renderProducts() {
  const filtered = getFilteredProducts();
  const total = filtered.length;
  const start = (state.page - 1) * state.perPage;
  const paged = filtered.slice(start, start + state.perPage);
  document.getElementById('productsCount').innerHTML = `Hiển thị <strong>${paged.length}</strong> / <strong>${total}</strong> sản phẩm`;
  document.getElementById('allProductsGrid').innerHTML = paged.length ? paged.map(renderProductCard).join('') : '<div class="cart-empty"><div class="emoji">🔍</div><p>Không tìm thấy sản phẩm</p></div>';
  // Pagination
  const pages = Math.ceil(total / state.perPage);
  let pagHtml = '';
  if (pages > 1) {
    if (state.page > 1) pagHtml += `<button class="page-btn" onclick="goPage(${state.page - 1})">‹</button>`;
    for (let i = 1; i <= pages; i++) {
      if (i === 1 || i === pages || Math.abs(i - state.page) <= 1) pagHtml += `<button class="page-btn ${i === state.page ? 'active' : ''}" onclick="goPage(${i})">${i}</button>`;
      else if (Math.abs(i - state.page) === 2) pagHtml += '<span style="color:var(--text-muted)">…</span>';
    }
    if (state.page < pages) pagHtml += `<button class="page-btn" onclick="goPage(${state.page + 1})">›</button>`;
  }
  document.getElementById('pagination').innerHTML = pagHtml;
}

function goPage(p) { state.page = p; renderProducts(); window.scrollTo({ top: document.getElementById('productsSection').offsetTop - 80, behavior: 'smooth' }); }

function renderFeatured() {
  const featured = products.filter(p => p.tags.includes('popular')).slice(0, 8);
  document.getElementById('featuredGrid').innerHTML = featured.map(renderProductCard).join('');
}

function renderCategories() {
  document.getElementById('categoriesGrid').innerHTML = categories.map(c =>
    `<div class="category-card ${state.filters.categories.includes(c.id) ? 'active' : ''}" data-cat="${c.id}" onclick="filterByCategory('${c.id}')">
      <span class="emoji">${c.emoji}</span>
      <div class="name">${c.name}</div>
      <div class="count">${c.count} sản phẩm</div>
    </div>`
  ).join('');
}

function renderFilterSidebar() {
  document.getElementById('categoryFilters').innerHTML = categories.map(c =>
    `<label class="filter-checkbox"><input type="checkbox" ${state.filters.categories.includes(c.id) ? 'checked' : ''} onchange="toggleCategoryFilter('${c.id}')"> ${c.emoji} ${c.name}</label>`
  ).join('');
  document.getElementById('ratingFilters').innerHTML = [5, 4, 3, 2, 1].map(r =>
    `<label class="rating-filter" onclick="setRatingFilter(${r})"><span class="stars">${getStars(r)}</span> trở lên ${state.filters.minRating === r ? '✓' : ''}</label>`
  ).join('');
}

function toggleCategoryFilter(cat) {
  const idx = state.filters.categories.indexOf(cat);
  if (idx > -1) state.filters.categories.splice(idx, 1); else state.filters.categories.push(cat);
  state.page = 1; renderProducts(); renderCategories();
}

function setRatingFilter(r) { state.filters.minRating = state.filters.minRating === r ? 0 : r; state.page = 1; renderFilterSidebar(); renderProducts(); }

// ===== PRODUCT DETAIL =====
function openProductDetail(id) {
  const p = products.find(x => x.id === id); if (!p) return;
  const disc = getDiscount(p);
  const related = products.filter(x => x.category === p.category && x.id !== p.id).slice(0, 3);
  document.getElementById('productDetailContent').innerHTML = `
    <div class="product-detail">
      <div class="product-detail-image ${gradientMap[p.category]}">${productImg(p, 'detail-img')}</div>
      <div class="product-detail-info">
        <div class="product-category-label">${categoryNames[p.category]}</div>
        <h2>${p.name}</h2>
        <div class="product-detail-rating"><span class="stars">${getStars(p.rating)}</span> ${p.rating} (${p.reviews} đánh giá) · Đã bán ${p.sold.toLocaleString()}</div>
        <div class="product-detail-price">
          <span class="current">${formatPrice(p.price)}</span>
          ${p.originalPrice ? `<span class="original">${formatPrice(p.originalPrice)}</span>` : ''}
          ${disc ? `<span class="discount-percent">-${disc}%</span>` : ''}
        </div>
        <p class="product-detail-desc">${p.desc}</p>
        <dl class="product-specs">${p.specs.split('|').map(s => { const [k, v] = s.split(':'); return `<dt>${k.trim()}</dt><dd>${v ? v.trim() : ''}</dd>`; }).join('')}</dl>
        <div class="detail-qty">
          <label>Số lượng:</label>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="changeDetailQty(-1)">−</button>
            <div class="qty-value" id="detailQty">1</div>
            <button class="qty-btn" onclick="changeDetailQty(1)">+</button>
          </div>
          <span style="font-size:0.8rem;color:var(--text-muted)">Còn ${p.stock} sản phẩm</span>
        </div>
        <div style="display:flex;gap:12px">
          <button class="btn btn-primary btn-lg" onclick="addToCart(${p.id},getDetailQty());closeModal('productModal')" style="flex:1">🛒 Thêm Giỏ Hàng</button>
          <button class="btn btn-outline-dark btn-lg" onclick="toggleWishlist(${p.id})">${state.wishlist.includes(p.id) ? '❤️' : '♡'}</button>
        </div>
      </div>
    </div>
    ${related.length ? `<div style="margin-top:32px"><h3 style="margin-bottom:16px;font-family:var(--font-heading)">Sản phẩm liên quan</h3><div class="products-grid" style="grid-template-columns:repeat(3,1fr)">${related.map(renderProductCard).join('')}</div></div>` : ''}`;
  openModal('productModal');
}

let detailQtyVal = 1;
function changeDetailQty(d) { detailQtyVal = Math.max(1, detailQtyVal + d); document.getElementById('detailQty').textContent = detailQtyVal; }
function getDetailQty() { const v = detailQtyVal; detailQtyVal = 1; return v; }

// ===== CHECKOUT =====
function openCheckout() {
  if (state.cart.length === 0) { showToast('Giỏ hàng trống!', 'error'); return; }
  if (!state.user) { showToast('Vui lòng đăng nhập để thanh toán!', 'info'); closeCart(); switchAuthTab('login'); openModal('authModal'); return; }
  state.checkoutStep = 1; closeCart(); renderCheckout(); openModal('checkoutModal');
}

function renderCheckout() {
  const totals = getCartTotal();
  const steps = [{ n: 1, l: 'Giao hàng' }, { n: 2, l: 'Thanh toán' }, { n: 3, l: 'Xác nhận' }];
  let stepsHtml = steps.map((s, i) => `<div class="checkout-step ${s.n === state.checkoutStep ? 'active' : ''} ${s.n < state.checkoutStep ? 'done' : ''}">` +
    `<span class="step-num">${s.n < state.checkoutStep ? '✓' : s.n}</span>${s.l}</div>${i < 2 ? '<div class="checkout-step-line"></div>' : ''}`).join('');
  let bodyHtml = '';
  if (state.checkoutStep === 1) {
    bodyHtml = `<form id="shippingForm" onsubmit="toCheckoutStep(2);event.preventDefault()">
      <div class="form-group"><label>Họ và tên</label><input class="form-input" id="shipName" value="${state.user?.name || ''}" required></div>
      <div class="form-group"><label>Số điện thoại</label><input class="form-input" id="shipPhone" value="${state.user?.phone || ''}" required></div>
      <div class="form-group"><label>Email</label><input class="form-input" id="shipEmail" value="${state.user?.email || ''}" required type="email"></div>
      <div class="form-group"><label>Địa chỉ giao hàng</label><input class="form-input" id="shipAddress" placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/TP" required></div>
      <div class="form-group"><label>Ghi chú</label><textarea class="form-input" id="shipNote" rows="2" placeholder="Ghi chú cho đơn hàng (tùy chọn)"></textarea></div>
      <button type="submit" class="btn btn-primary btn-block btn-lg">Tiếp Tục →</button></form>`;
  } else if (state.checkoutStep === 2) {
    bodyHtml = `<h3 style="margin-bottom:16px;font-size:1rem">Chọn phương thức thanh toán</h3>
      <div class="payment-methods">
        <div class="payment-method selected" onclick="selectPayment(this,'cod')"><div class="emoji">💵</div><div class="name">Thanh toán khi nhận hàng (COD)</div></div>
        <div class="payment-method" onclick="selectPayment(this,'card')"><div class="emoji">💳</div><div class="name">Thẻ tín dụng / ghi nợ</div></div>
        <div class="payment-method" onclick="selectPayment(this,'bank')"><div class="emoji">🏦</div><div class="name">Chuyển khoản ngân hàng</div></div>
        <div class="payment-method" onclick="selectPayment(this,'ewallet')"><div class="emoji">📱</div><div class="name">Ví MoMo / ZaloPay</div></div>
      </div>
      <div id="qrPaymentSection" style="display:none;margin-top:20px;padding:24px;background: linear-gradient(135deg, #f0fdf4, #ecfeff);border-radius:var(--radius-lg);border:2px solid var(--primary);text-align:center">
        <h3 style="margin-bottom:12px;color:var(--primary);font-size:1.1rem">📱 Quét Mã QR Để Thanh Toán</h3>
        <div style="background:white;display:inline-block;padding:16px;border-radius:var(--radius-md);box-shadow:0 4px 20px rgba(0,0,0,0.1);margin-bottom:16px">
          <img src="images/qr_payment.png" alt="QR Payment" style="width:200px;height:200px;display:block">
        </div>
        <div style="margin-top:12px">
          <div style="font-size:0.9rem;color:var(--text-secondary);margin-bottom:8px" id="qrBankInfo">
            <strong>🏦 Ngân hàng:</strong> Vietcombank<br>
            <strong>📋 Số TK:</strong> 0123 4567 890<br>
            <strong>👤 Chủ TK:</strong> CÔNG TY HOMEVIBE
          </div>
          <div style="background:var(--accent);color:white;padding:10px 20px;border-radius:var(--radius-full);display:inline-block;font-weight:700;font-size:1.1rem;margin-top:8px">
            Số tiền: ${formatPrice(totals.total)}
          </div>
          <div style="font-size:0.8rem;color:var(--text-muted);margin-top:12px">
            📌 Nội dung chuyển khoản: <strong>HV-${Date.now().toString(36).toUpperCase()}</strong><br>
            ⏳ QR có hiệu lực trong <strong>15 phút</strong>
          </div>
        </div>
      </div>
      <div style="margin-top:24px">
        <h3 style="margin-bottom:12px;font-size:1rem">Tóm tắt đơn hàng</h3>
        ${state.cart.map(c => { const p = products.find(x => x.id === c.id); return p ? `<div class="order-summary-item"><span>${p.emoji} ${p.name} x${c.qty}</span><span>${formatPrice(p.price * c.qty)}</span></div>` : '' }).join('')}
        <div class="order-summary-item" style="font-weight:700;border:none;padding-top:12px"><span>Tổng cộng</span><span style="color:var(--accent);font-size:1.2rem">${formatPrice(totals.total)}</span></div>
      </div>
      <div style="display:flex;gap:12px;margin-top:20px">
        <button class="btn btn-outline-dark btn-lg" onclick="toCheckoutStep(1)" style="flex:1">← Quay lại</button>
        <button class="btn btn-primary btn-lg" onclick="placeOrder()" style="flex:1">Đặt Hàng</button></div>`;
  } else {
    bodyHtml = `<div class="order-success">
      <div class="icon">🎉</div><h3>Đặt Hàng Thành Công!</h3>
      <p>Mã đơn hàng: <strong>${state.orders[state.orders.length - 1]?.id || ''}</strong></p>
      <p>Cảm ơn bạn đã mua sắm tại HomeVibe!</p>
      <p style="font-size:0.85rem;color:var(--text-muted);margin-top:8px">Bạn có thể theo dõi đơn hàng trong mục Tài Khoản → Đơn hàng</p>
      <button class="btn btn-primary btn-lg" onclick="closeModal('checkoutModal');goHome()" style="margin-top:24px">🏠 Tiếp Tục Mua Sắm</button></div>`;
  }
  document.getElementById('checkoutContent').innerHTML = `<div class="checkout-steps">${stepsHtml}</div>${bodyHtml}`;
}

let selectedPayment = 'cod';
function selectPayment(el, method) {
  selectedPayment = method;
  document.querySelectorAll('.payment-method').forEach(m => m.classList.remove('selected'));
  el.classList.add('selected');
  const qrSection = document.getElementById('qrPaymentSection');
  if (qrSection) {
    if (method === 'bank' || method === 'ewallet') {
      qrSection.style.display = 'block';
      const bankInfo = document.getElementById('qrBankInfo');
      if (bankInfo) {
        if (method === 'bank') {
          bankInfo.innerHTML = '<strong>🏦 Ngân hàng:</strong> Vietcombank<br><strong>📋 Số TK:</strong> 0123 4567 890<br><strong>👤 Chủ TK:</strong> CÔNG TY HOMEVIBE';
        } else {
          bankInfo.innerHTML = '<strong>📱 Ví điện tử:</strong> MoMo / ZaloPay<br><strong>📋 SĐT:</strong> 0912 345 678<br><strong>👤 Tên:</strong> HOMEVIBE STORE';
        }
      }
    } else {
      qrSection.style.display = 'none';
    }
  }
}

function toCheckoutStep(n) { state.checkoutStep = n; renderCheckout(); }

function placeOrder() {
  const order = {
    id: genOrderId(),
    date: new Date().toLocaleDateString('vi-VN'),
    items: state.cart.map(c => ({ ...c, product: products.find(x => x.id === c.id) })),
    totals: getCartTotal(),
    shipping: {
      name: document.getElementById('shipName')?.value || state.user.name,
      phone: document.getElementById('shipPhone')?.value || '',
      address: document.getElementById('shipAddress')?.value || '',
    },
    payment: selectedPayment,
    status: 'pending',
    timeline: [{ status: 'pending', date: new Date().toLocaleString('vi-VN'), label: 'Đơn hàng đã đặt' }]
  };
  state.orders.push(order);
  state.cart = []; state.coupon = null;
  saveState(); updateCartUI();
  state.checkoutStep = 3; renderCheckout();
  // Simulate order updates
  setTimeout(() => { updateOrderStatus(order.id, 'confirmed'); }, 5000);
  setTimeout(() => { updateOrderStatus(order.id, 'shipping'); }, 15000);
  setTimeout(() => { updateOrderStatus(order.id, 'delivered'); }, 30000);
}

function updateOrderStatus(orderId, status) {
  const order = state.orders.find(o => o.id === orderId);
  if (!order) return;
  const labels = { confirmed: 'Đã xác nhận đơn hàng', shipping: 'Đang vận chuyển', delivered: 'Đã giao thành công' };
  order.status = status;
  order.timeline.push({ status, date: new Date().toLocaleString('vi-VN'), label: labels[status] });
  saveState();
  const statusVi = { confirmed: 'xác nhận', shipping: 'vận chuyển', delivered: 'giao thành công' };
  showToast(`Đơn hàng ${orderId} đã được ${statusVi[status]}! 📦`, 'info');
}

// ===== USER PANEL =====
function renderUserPanel() {
  if (!state.user) return;
  const statusLabels = { pending: 'Chờ xác nhận', confirmed: 'Đã xác nhận', shipping: 'Đang giao', delivered: 'Đã giao' };
  const statusClasses = { pending: 'status-pending', confirmed: 'status-confirmed', shipping: 'status-shipping', delivered: 'status-delivered' };
  const userOrders = [...state.orders].reverse();
  document.getElementById('userContent').innerHTML = `
    <div class="user-tabs">
      <div class="user-tab active" onclick="switchUserTab(this,'profile')">👤 Thông tin</div>
      <div class="user-tab" onclick="switchUserTab(this,'orders')">📦 Đơn hàng (${state.orders.length})</div>
    </div>
    <div id="profileTab">
      <div class="profile-avatar">${state.user.name.charAt(0).toUpperCase()}</div>
      <div class="profile-info">
        <div class="form-group"><label>Họ và tên</label><input class="form-input" value="${state.user.name}" readonly></div>
        <div class="form-group"><label>Email</label><input class="form-input" value="${state.user.email}" readonly></div>
        <div class="form-group"><label>Điện thoại</label><input class="form-input" value="${state.user.phone || 'Chưa cập nhật'}" readonly></div>
      </div>
      <button class="btn btn-accent btn-block" onclick="logout()" style="margin-top:20px">🚪 Đăng Xuất</button>
    </div>
    <div id="ordersTab" style="display:none">
      ${userOrders.length === 0 ? '<div class="cart-empty"><div class="emoji">📦</div><p>Chưa có đơn hàng nào</p></div>' :
      userOrders.map(o => `<div class="order-card">
        <div class="order-card-header">
          <div><span class="order-id">${o.id}</span><span class="order-date" style="margin-left:12px">${o.date}</span></div>
          <span class="order-status ${statusClasses[o.status]}">${statusLabels[o.status]}</span>
        </div>
        <div class="order-items-list">${o.items.map(i => `<div class="order-item-row"><span>${i.product?.emoji || ''} ${i.product?.name || 'SP'} x${i.qty}</span><span>${formatPrice((i.product?.price || 0) * i.qty)}</span></div>`).join('')}</div>
        <div class="order-total-row"><span>Tổng cộng</span><span>${formatPrice(o.totals.total)}</span></div>
        ${o.timeline ? `<div style="margin-top:12px;padding-top:12px;border-top:1px solid var(--border-light)"><div style="font-size:0.8rem;font-weight:600;margin-bottom:8px">📋 Theo dõi đơn hàng:</div>${o.timeline.map(t => `<div style="font-size:0.8rem;display:flex;gap:8px;margin-bottom:4px;color:var(--text-secondary)"><span>✓</span><span>${t.label}</span><span style="margin-left:auto">${t.date}</span></div>`).join('')}</div>` : ''}
      </div>`).join('')}
    </div>`;
}

function switchUserTab(el, tab) {
  document.querySelectorAll('.user-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('profileTab').style.display = tab === 'profile' ? 'block' : 'none';
  document.getElementById('ordersTab').style.display = tab === 'orders' ? 'block' : 'none';
}

// ===== NAVIGATION =====
function goHome() {
  state.currentView = 'home';
  document.getElementById('heroSection').style.display = '';
  document.getElementById('categories').style.display = '';
  document.getElementById('featuredSection').style.display = '';
  document.getElementById('productsSection').style.display = 'none';
  setActiveNav('home');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showAllProducts() {
  state.currentView = 'products';
  document.getElementById('heroSection').style.display = 'none';
  document.getElementById('categories').style.display = 'none';
  document.getElementById('featuredSection').style.display = 'none';
  document.getElementById('productsSection').style.display = '';
  renderFilterSidebar(); renderProducts();
  setActiveNav('products');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function setActiveNav(name) {
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.toggle('active', a.dataset.nav === name));
}

function scrollToSection(id) {
  if (state.currentView !== 'home') goHome();
  setTimeout(() => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 100);
}

function closeMobileMenu() { document.getElementById('mobileMenu').classList.remove('active'); }

// ===== SEARCH SUGGESTIONS =====
document.getElementById('searchInput')?.addEventListener('input', function () {
  const q = this.value.toLowerCase().trim();
  const box = document.getElementById('searchSuggestions');
  if (q.length < 2) { box.classList.remove('active'); return; }
  const matches = products.filter(p => p.name.toLowerCase().includes(q) || categoryNames[p.category].toLowerCase().includes(q)).slice(0, 6);
  if (matches.length === 0) { box.classList.remove('active'); return; }
  box.innerHTML = matches.map(p => `<div class="search-suggestion-item" onclick="openProductDetail(${p.id});document.getElementById('searchSuggestions').classList.remove('active')"><img src="${p.image}" alt="" style="width:40px;height:40px;object-fit:cover;border-radius:6px" onerror="this.outerHTML='<span class=emoji>${p.emoji}</span>'"><div><div style="font-weight:600;font-size:0.88rem">${p.name}</div><div style="font-size:0.8rem;color:var(--accent)">${formatPrice(p.price)}</div></div></div>`).join('');
  box.classList.add('active');
});

document.getElementById('searchInput')?.addEventListener('keyup', function (e) { if (e.key === 'Enter') performSearch(); });
document.addEventListener('click', function (e) { if (!e.target.closest('.search-bar')) document.getElementById('searchSuggestions')?.classList.remove('active'); });

// ===== HEADER SCROLL =====
window.addEventListener('scroll', function () {
  document.getElementById('header').classList.toggle('scrolled', window.scrollY > 50);
  document.getElementById('backToTop').classList.toggle('show', window.scrollY > 400);
});

// ===== HAMBURGER =====
document.getElementById('hamburgerBtn')?.addEventListener('click', function () { document.getElementById('mobileMenu').classList.toggle('active'); });

// ===== NEWSLETTER =====
function handleNewsletter(e) { e.preventDefault(); showToast('Đăng ký nhận tin thành công! 📧'); e.target.reset(); }

// ===== UPDATE UI =====
function updateUI() { updateCartUI(); updateWishlistUI(); }

// ===== SUPPORT MODAL =====
const supportContent = {
  guide: `
    <h3>📖 Hướng Dẫn Mua Hàng</h3>
    <p>Mua sắm tại HomeVibe chỉ với 4 bước đơn giản:</p>
    <div class="support-steps">
      <div class="support-step"><div class="support-step-content"><strong>Tìm kiếm sản phẩm</strong><span>Duyệt danh mục hoặc sử dụng thanh tìm kiếm để tìm sản phẩm bạn cần. Bạn có thể lọc theo giá, danh mục và đánh giá.</span></div></div>
      <div class="support-step"><div class="support-step-content"><strong>Thêm vào giỏ hàng</strong><span>Nhấn nút "🛒 Thêm vào giỏ" trên sản phẩm bạn muốn mua. Bạn có thể điều chỉnh số lượng trong giỏ hàng.</span></div></div>
      <div class="support-step"><div class="support-step-content"><strong>Điền thông tin giao hàng</strong><span>Nhập họ tên, số điện thoại, email và địa chỉ giao hàng. Thêm ghi chú nếu cần.</span></div></div>
      <div class="support-step"><div class="support-step-content"><strong>Chọn thanh toán & Đặt hàng</strong><span>Chọn phương thức thanh toán (COD, thẻ, chuyển khoản, ví điện tử) và nhấn "Đặt Hàng". Quét QR nếu chọn chuyển khoản.</span></div></div>
    </div>
    <div class="support-highlight">
      <strong>💡 Mẹo:</strong> Nhập mã giảm giá <strong>HOMEVIBE10</strong> để được giảm 10% cho đơn hàng đầu tiên! Hoặc dùng mã <strong>GIAM50K</strong> để giảm trực tiếp 50.000₫.
    </div>
    <h4>📋 Theo dõi đơn hàng</h4>
    <p>Sau khi đặt hàng, bạn có thể theo dõi trạng thái đơn hàng bằng cách:</p>
    <ol>
      <li>Nhấn vào biểu tượng 👤 trên thanh menu</li>
      <li>Chọn tab <strong>"Đơn hàng"</strong></li>
      <li>Xem trạng thái: Chờ xác nhận → Đã xác nhận → Đang vận chuyển → Đã giao</li>
    </ol>
    <div class="support-contact">
      <h4>📞 Cần hỗ trợ thêm?</h4>
      <p>Hotline: <strong>1900 1234 56</strong> (8:00 - 21:00 hàng ngày)</p>
      <p>Email: <strong>support@homevibe.vn</strong></p>
    </div>
  `,
  return: `
    <h3>🔄 Chính Sách Đổi Trả</h3>
    <p>HomeVibe cam kết mang đến trải nghiệm mua sắm tốt nhất. Nếu bạn không hài lòng, chúng tôi sẵn sàng hỗ trợ đổi trả.</p>
    
    <h4>⏰ Thời hạn đổi trả</h4>
    <table class="support-table">
      <thead><tr><th>Loại sản phẩm</th><th>Thời hạn đổi</th><th>Thời hạn trả</th></tr></thead>
      <tbody>
        <tr><td>Thiết bị điện tử</td><td>7 ngày</td><td>30 ngày</td></tr>
        <tr><td>Đồ gia dụng thường</td><td>15 ngày</td><td>30 ngày</td></tr>
        <tr><td>Nội thất, trang trí</td><td>7 ngày</td><td>15 ngày</td></tr>
        <tr><td>Phụ kiện phòng tắm</td><td>7 ngày</td><td>15 ngày</td></tr>
      </tbody>
    </table>

    <h4>✅ Điều kiện đổi trả</h4>
    <ul>
      <li>Sản phẩm còn <strong>nguyên tem, nhãn mác, bao bì</strong></li>
      <li>Chưa qua sử dụng hoặc lỗi do nhà sản xuất</li>
      <li>Có hóa đơn mua hàng hoặc mã đơn hàng</li>
      <li>Sản phẩm không nằm trong danh mục <strong>không hỗ trợ đổi trả</strong></li>
    </ul>

    <h4>❌ Không áp dụng đổi trả</h4>
    <ul>
      <li>Sản phẩm đã qua sử dụng, bị hư hỏng do người dùng</li>
      <li>Sản phẩm giảm giá trên 50%</li>
      <li>Sản phẩm vệ sinh cá nhân (bàn chải, khăn tắm đã mở seal)</li>
      <li>Quá thời hạn đổi trả quy định</li>
    </ul>

    <div class="support-highlight">
      <strong>📌 Quy trình đổi trả:</strong> Liên hệ hotline <strong>1900 1234 56</strong> → Gửi sản phẩm về kho → Kiểm tra → Đổi/hoàn tiền trong 3-5 ngày làm việc.
    </div>

    <div class="support-warning">
      <strong>⚠️ Lưu ý:</strong> Phí vận chuyển đổi trả sẽ do khách hàng chịu nếu sản phẩm không bị lỗi. Miễn phí nếu sản phẩm lỗi do nhà sản xuất.
    </div>
  `,
  payment: `
    <h3>💳 Phương Thức Thanh Toán</h3>
    <p>HomeVibe hỗ trợ đa dạng phương thức thanh toán để bạn lựa chọn:</p>

    <div class="support-info-cards">
      <div class="support-info-card">
        <span class="icon">💵</span>
        <div class="title">Thanh toán khi nhận hàng (COD)</div>
        <div class="desc">Trả tiền mặt khi nhận hàng tận nơi</div>
      </div>
      <div class="support-info-card">
        <span class="icon">💳</span>
        <div class="title">Thẻ tín dụng / Ghi nợ</div>
        <div class="desc">Visa, MasterCard, JCB</div>
      </div>
      <div class="support-info-card">
        <span class="icon">🏦</span>
        <div class="title">Chuyển khoản ngân hàng</div>
        <div class="desc">Quét mã QR để thanh toán</div>
      </div>
      <div class="support-info-card">
        <span class="icon">📱</span>
        <div class="title">Ví điện tử</div>
        <div class="desc">MoMo, ZaloPay, VNPay</div>
      </div>
    </div>

    <h4>🏦 Thông tin chuyển khoản</h4>
    <table class="support-table">
      <thead><tr><th>Thông tin</th><th>Chi tiết</th></tr></thead>
      <tbody>
        <tr><td>Ngân hàng</td><td><strong>Vietcombank</strong></td></tr>
        <tr><td>Số tài khoản</td><td><strong>0123 4567 890</strong></td></tr>
        <tr><td>Chủ tài khoản</td><td><strong>CÔNG TY TNHH HOMEVIBE</strong></td></tr>
        <tr><td>Nội dung CK</td><td><strong>[Mã đơn hàng] - [Tên bạn]</strong></td></tr>
      </tbody>
    </table>

    <div class="support-highlight">
      <strong>🔒 Bảo mật thanh toán:</strong> Tất cả giao dịch đều được mã hóa SSL 256-bit. Thông tin thẻ của bạn hoàn toàn an toàn và không được lưu trữ trên hệ thống.
    </div>

    <h4>🎫 Mã giảm giá hiện có</h4>
    <table class="support-table">
      <thead><tr><th>Mã</th><th>Ưu đãi</th><th>Điều kiện</th></tr></thead>
      <tbody>
        <tr><td><strong>HOMEVIBE10</strong></td><td>Giảm 10%</td><td>Không giới hạn</td></tr>
        <tr><td><strong>GIAM50K</strong></td><td>Giảm 50.000₫</td><td>Đơn từ 500.000₫</td></tr>
        <tr><td><strong>WELCOME</strong></td><td>Giảm 15%</td><td>Khách hàng mới</td></tr>
      </tbody>
    </table>
  `,
  shipping: `
    <h3>🚚 Vận Chuyển & Giao Hàng</h3>
    <p>HomeVibe giao hàng trên toàn quốc với nhiều tùy chọn vận chuyển linh hoạt:</p>

    <h4>📦 Phí vận chuyển</h4>
    <table class="support-table">
      <thead><tr><th>Khu vực</th><th>Phí ship</th><th>Thời gian</th></tr></thead>
      <tbody>
        <tr><td>Nội thành TP.HCM</td><td><strong>Miễn phí</strong></td><td>1-2 ngày</td></tr>
        <tr><td>Nội thành Hà Nội</td><td><strong>Miễn phí</strong></td><td>2-3 ngày</td></tr>
        <tr><td>Các tỉnh miền Nam</td><td>25.000₫</td><td>2-4 ngày</td></tr>
        <tr><td>Các tỉnh miền Trung</td><td>35.000₫</td><td>3-5 ngày</td></tr>
        <tr><td>Các tỉnh miền Bắc</td><td>30.000₫</td><td>3-5 ngày</td></tr>
        <tr><td>Vùng sâu, vùng xa</td><td>45.000₫</td><td>5-7 ngày</td></tr>
      </tbody>
    </table>

    <div class="support-highlight">
      <strong>🎁 Miễn phí vận chuyển</strong> cho tất cả đơn hàng từ <strong>500.000₫</strong> trở lên, giao đến mọi tỉnh thành!
    </div>

    <h4>📋 Quy trình giao hàng</h4>
    <div class="support-steps">
      <div class="support-step"><div class="support-step-content"><strong>Xác nhận đơn hàng</strong><span>Trong vòng 30 phút sau khi đặt, bạn sẽ nhận SMS/email xác nhận.</span></div></div>
      <div class="support-step"><div class="support-step-content"><strong>Đóng gói & Gửi hàng</strong><span>Sản phẩm được đóng gói cẩn thận trong 1-2 giờ và chuyển cho đơn vị vận chuyển.</span></div></div>
      <div class="support-step"><div class="support-step-content"><strong>Vận chuyển</strong><span>Theo dõi đơn hàng qua mã vận đơn. Shipper sẽ gọi điện trước khi giao.</span></div></div>
      <div class="support-step"><div class="support-step-content"><strong>Nhận hàng & Kiểm tra</strong><span>Kiểm tra sản phẩm trước khi nhận. Nếu có vấn đề, từ chối nhận và liên hệ ngay.</span></div></div>
    </div>

    <h4>📍 Đối tác vận chuyển</h4>
    <div class="support-info-cards">
      <div class="support-info-card"><span class="icon">🚛</span><div class="title">Giao Hàng Nhanh</div><div class="desc">GHN Express</div></div>
      <div class="support-info-card"><span class="icon">📮</span><div class="title">Giao Hàng Tiết Kiệm</div><div class="desc">GHTK</div></div>
      <div class="support-info-card"><span class="icon">🏍️</span><div class="title">Nội thành</div><div class="desc">Ahamove / Grab</div></div>
    </div>

    <div class="support-warning">
      <strong>⚠️ Lưu ý:</strong> Thời gian giao hàng có thể kéo dài hơn vào các dịp lễ, Tết, hoặc khi có sự kiện bất khả kháng (thiên tai, dịch bệnh).
    </div>
  `,
  faq: `
    <h3>💬 Câu Hỏi Thường Gặp</h3>
    <div class="faq-list">
      <div class="faq-item">
        <button class="faq-question" onclick="toggleFaq(this)"><span>Làm sao để tạo tài khoản trên HomeVibe?</span><span class="arrow">▼</span></button>
        <div class="faq-answer"><div class="faq-answer-inner">Nhấn vào biểu tượng 👤 trên thanh menu → Chọn tab "Đăng ký" → Điền đầy đủ thông tin (họ tên, email, số điện thoại, mật khẩu) → Nhấn "Đăng Ký". Tài khoản sẽ được kích hoạt ngay lập tức.</div></div>
      </div>
      <div class="faq-item">
        <button class="faq-question" onclick="toggleFaq(this)"><span>Tôi quên mật khẩu, phải làm sao?</span><span class="arrow">▼</span></button>
        <div class="faq-answer"><div class="faq-answer-inner">Nhấn vào 👤 → Chọn "Đăng nhập" → Nhấn "Quên mật khẩu?" → Nhập email đã đăng ký → Hệ thống sẽ gửi hướng dẫn đặt lại mật khẩu qua email.</div></div>
      </div>
      <div class="faq-item">
        <button class="faq-question" onclick="toggleFaq(this)"><span>Sản phẩm trên HomeVibe có phải hàng chính hãng không?</span><span class="arrow">▼</span></button>
        <div class="faq-answer"><div class="faq-answer-inner">100% sản phẩm trên HomeVibe là hàng chính hãng, có xuất xứ rõ ràng, đầy đủ giấy tờ. Chúng tôi cam kết hoàn tiền 200% nếu phát hiện hàng giả, hàng nhái.</div></div>
      </div>
      <div class="faq-item">
        <button class="faq-question" onclick="toggleFaq(this)"><span>Tôi có thể hủy đơn hàng sau khi đặt không?</span><span class="arrow">▼</span></button>
        <div class="faq-answer"><div class="faq-answer-inner">Bạn có thể hủy đơn hàng <strong>miễn phí</strong> nếu đơn hàng chưa được xác nhận (trạng thái "Chờ xác nhận"). Nếu đơn đã xác nhận hoặc đang vận chuyển, vui lòng liên hệ hotline <strong>1900 1234 56</strong> để được hỗ trợ.</div></div>
      </div>
      <div class="faq-item">
        <button class="faq-question" onclick="toggleFaq(this)"><span>Mã giảm giá hoạt động như thế nào?</span><span class="arrow">▼</span></button>
        <div class="faq-answer"><div class="faq-answer-inner">Khi vào giỏ hàng, nhập mã giảm giá vào ô "Mã giảm giá..." và nhấn "Áp dụng". Giá trị giảm sẽ được trừ trực tiếp vào tổng đơn hàng. Mỗi mã chỉ sử dụng được 1 lần cho mỗi đơn hàng.</div></div>
      </div>
      <div class="faq-item">
        <button class="faq-question" onclick="toggleFaq(this)"><span>HomeVibe có giao hàng vào cuối tuần không?</span><span class="arrow">▼</span></button>
        <div class="faq-answer"><div class="faq-answer-inner">Có! HomeVibe giao hàng <strong>7 ngày/tuần</strong>, kể cả thứ 7 và Chủ nhật. Đối với nội thành TP.HCM và Hà Nội, chúng tôi còn hỗ trợ giao hàng trong 2 giờ với phụ phí nhỏ.</div></div>
      </div>
      <div class="faq-item">
        <button class="faq-question" onclick="toggleFaq(this)"><span>Thanh toán bằng QR code như thế nào?</span><span class="arrow">▼</span></button>
        <div class="faq-answer"><div class="faq-answer-inner">Khi thanh toán, chọn phương thức "Chuyển khoản ngân hàng" hoặc "Ví MoMo/ZaloPay" → Mã QR sẽ hiện ra → Mở app ngân hàng hoặc ví điện tử → Quét mã QR → Xác nhận thanh toán. Mã QR có hiệu lực trong 15 phút.</div></div>
      </div>
      <div class="faq-item">
        <button class="faq-question" onclick="toggleFaq(this)"><span>Sản phẩm bảo hành như thế nào?</span><span class="arrow">▼</span></button>
        <div class="faq-answer"><div class="faq-answer-inner">Tất cả sản phẩm điện tử được bảo hành <strong>12-24 tháng</strong> tại trung tâm bảo hành chính hãng. Đồ gia dụng thường được bảo hành <strong>6-12 tháng</strong>. Thông tin bảo hành cụ thể ghi trên từng sản phẩm.</div></div>
      </div>
    </div>
    <div class="support-contact">
      <h4>🤝 Chưa tìm được câu trả lời?</h4>
      <p>Hotline: <strong>1900 1234 56</strong></p>
      <p>Email: <strong>support@homevibe.vn</strong></p>
      <p>Chat trực tuyến: 8:00 - 21:00 hàng ngày</p>
    </div>
  `
};

function openSupport(tab = 'guide') {
  document.getElementById('supportModal').classList.add('active');
  switchSupportTab(tab);
}

function switchSupportTab(tab) {
  document.querySelectorAll('.support-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === tab);
  });
  document.getElementById('supportContent').innerHTML = supportContent[tab] || '';
}

function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const answer = item.querySelector('.faq-answer');
  const isOpen = item.classList.contains('open');

  // Close all others
  document.querySelectorAll('.faq-item.open').forEach(i => {
    i.classList.remove('open');
    i.querySelector('.faq-answer').style.maxHeight = '0';
  });

  if (!isOpen) {
    item.classList.add('open');
    answer.style.maxHeight = answer.scrollHeight + 'px';
  }
}

// ===== INIT =====
function init() {
  renderCategories();
  renderFeatured();
  renderFilterSidebar();
  updateUI();
}

document.addEventListener('DOMContentLoaded', init);
