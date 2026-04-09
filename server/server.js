/* ============================================
   HomeVibe — Express API Server
   ============================================ */

const express = require('express');
const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;
const DB_PATH = path.join(__dirname, 'homevibe.db');

// Check if database exists, auto-init if not
const fs = require('fs');
if (!fs.existsSync(DB_PATH)) {
  console.log('⚠️  Database not found! Auto-initializing...');
  require('child_process').execSync(`node ${path.join(__dirname, 'init-db.js')}`, { stdio: 'inherit' });
}

const db = new Database(DB_PATH);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..'))); // Serve frontend

// ===== PRODUCTS API =====
app.get('/api/products', (req, res) => {
  const { category, search, min_price, max_price, min_rating, sort, page = 1, limit = 12 } = req.query;

  let sql = `SELECT p.*, GROUP_CONCAT(pt.tag) as tags FROM products p LEFT JOIN product_tags pt ON p.id = pt.product_id WHERE p.is_active = 1`;
  const params = [];

  if (category) { sql += ` AND p.category_id = ?`; params.push(category); }
  if (search) { sql += ` AND (p.name LIKE ? OR p.description LIKE ?)`; params.push(`%${search}%`, `%${search}%`); }
  if (min_price) { sql += ` AND p.price >= ?`; params.push(parseInt(min_price)); }
  if (max_price) { sql += ` AND p.price <= ?`; params.push(parseInt(max_price)); }
  if (min_rating) { sql += ` AND p.rating >= ?`; params.push(parseFloat(min_rating)); }

  sql += ` GROUP BY p.id`;

  switch (sort) {
    case 'price-asc': sql += ` ORDER BY p.price ASC`; break;
    case 'price-desc': sql += ` ORDER BY p.price DESC`; break;
    case 'newest': sql += ` ORDER BY p.created_at DESC`; break;
    case 'rating': sql += ` ORDER BY p.rating DESC`; break;
    default: sql += ` ORDER BY p.sold_count DESC`;
  }

  const offset = (parseInt(page) - 1) * parseInt(limit);
  sql += ` LIMIT ? OFFSET ?`;
  params.push(parseInt(limit), offset);

  const products = db.prepare(sql).all(...params);
  const total = db.prepare(`SELECT COUNT(DISTINCT p.id) as count FROM products p WHERE p.is_active = 1`).get().count;

  res.json({
    products: products.map(p => ({ ...p, tags: p.tags ? p.tags.split(',') : [] })),
    total,
    page: parseInt(page),
    totalPages: Math.ceil(total / parseInt(limit))
  });
});

app.get('/api/products/:id', (req, res) => {
  const product = db.prepare(`
    SELECT p.*, GROUP_CONCAT(pt.tag) as tags 
    FROM products p LEFT JOIN product_tags pt ON p.id = pt.product_id 
    WHERE p.id = ? GROUP BY p.id
  `).get(req.params.id);

  if (!product) return res.status(404).json({ error: 'Sản phẩm không tồn tại' });
  product.tags = product.tags ? product.tags.split(',') : [];

  const related = db.prepare(`
    SELECT p.*, GROUP_CONCAT(pt.tag) as tags 
    FROM products p LEFT JOIN product_tags pt ON p.id = pt.product_id 
    WHERE p.category_id = ? AND p.id != ? AND p.is_active = 1 
    GROUP BY p.id LIMIT 4
  `).all(product.category_id, product.id);

  res.json({ product, related: related.map(r => ({ ...r, tags: r.tags ? r.tags.split(',') : [] })) });
});

// ===== CATEGORIES API =====
app.get('/api/categories', (req, res) => {
  const categories = db.prepare(`
    SELECT c.*, COUNT(p.id) as product_count 
    FROM categories c LEFT JOIN products p ON c.id = p.category_id AND p.is_active = 1 
    GROUP BY c.id ORDER BY c.sort_order
  `).all();
  res.json(categories);
});

// ===== AUTH API =====
app.post('/api/auth/register', (req, res) => {
  const { name, email, phone, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ error: 'Thiếu thông tin bắt buộc' });

  const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
  if (existing) return res.status(409).json({ error: 'Email đã được đăng ký' });

  const hash = bcrypt.hashSync(password, 10);
  const result = db.prepare('INSERT INTO users (name, email, phone, password_hash) VALUES (?, ?, ?, ?)').run(name, email, phone || null, hash);

  const user = db.prepare('SELECT id, name, email, phone, created_at FROM users WHERE id = ?').get(result.lastInsertRowid);
  res.status(201).json({ message: 'Đăng ký thành công!', user });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = db.prepare('SELECT * FROM users WHERE email = ? AND is_active = 1').get(email);
  if (!user || !bcrypt.compareSync(password, user.password_hash)) {
    return res.status(401).json({ error: 'Email hoặc mật khẩu không đúng' });
  }
  const { password_hash, ...safeUser } = user;
  res.json({ message: 'Đăng nhập thành công!', user: safeUser });
});

// ===== CART API =====
app.get('/api/cart/:userId', (req, res) => {
  const items = db.prepare(`
    SELECT ci.*, p.name, p.price, p.image, p.emoji, p.category_id, p.stock
    FROM cart_items ci JOIN products p ON ci.product_id = p.id
    WHERE ci.user_id = ?
  `).all(req.params.userId);
  res.json(items);
});

app.post('/api/cart', (req, res) => {
  const { user_id, product_id, quantity = 1 } = req.body;
  try {
    db.prepare(`INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?) 
      ON CONFLICT(user_id, product_id) DO UPDATE SET quantity = quantity + ?`).run(user_id, product_id, quantity, quantity);
    res.json({ message: 'Đã thêm vào giỏ hàng' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.put('/api/cart/:userId/:productId', (req, res) => {
  const { quantity } = req.body;
  if (quantity <= 0) {
    db.prepare('DELETE FROM cart_items WHERE user_id = ? AND product_id = ?').run(req.params.userId, req.params.productId);
  } else {
    db.prepare('UPDATE cart_items SET quantity = ? WHERE user_id = ? AND product_id = ?').run(quantity, req.params.userId, req.params.productId);
  }
  res.json({ message: 'Đã cập nhật giỏ hàng' });
});

app.delete('/api/cart/:userId/:productId', (req, res) => {
  db.prepare('DELETE FROM cart_items WHERE user_id = ? AND product_id = ?').run(req.params.userId, req.params.productId);
  res.json({ message: 'Đã xóa khỏi giỏ hàng' });
});

// ===== WISHLIST API =====
app.get('/api/wishlist/:userId', (req, res) => {
  const items = db.prepare(`
    SELECT w.*, p.name, p.price, p.original_price, p.image, p.emoji, p.category_id
    FROM wishlist w JOIN products p ON w.product_id = p.id
    WHERE w.user_id = ?
  `).all(req.params.userId);
  res.json(items);
});

app.post('/api/wishlist', (req, res) => {
  const { user_id, product_id } = req.body;
  const existing = db.prepare('SELECT id FROM wishlist WHERE user_id = ? AND product_id = ?').get(user_id, product_id);
  if (existing) {
    db.prepare('DELETE FROM wishlist WHERE id = ?').run(existing.id);
    res.json({ message: 'Đã xóa khỏi yêu thích', action: 'removed' });
  } else {
    db.prepare('INSERT INTO wishlist (user_id, product_id) VALUES (?, ?)').run(user_id, product_id);
    res.json({ message: 'Đã thêm vào yêu thích', action: 'added' });
  }
});

// ===== ORDERS API =====
app.post('/api/orders', (req, res) => {
  const { user_id, items, coupon_code, payment_method, shipping } = req.body;

  const orderTransaction = db.transaction(() => {
    // Calculate totals
    let subtotal = 0;
    const orderItems = [];
    for (const item of items) {
      const product = db.prepare('SELECT * FROM products WHERE id = ?').get(item.product_id);
      if (!product) throw new Error(`Sản phẩm ID ${item.product_id} không tồn tại`);
      const itemTotal = product.price * item.quantity;
      subtotal += itemTotal;
      orderItems.push({ ...item, product, subtotal: itemTotal });
    }

    // Apply coupon
    let discount = 0;
    if (coupon_code) {
      const coupon = db.prepare('SELECT * FROM coupons WHERE code = ? AND is_active = 1').get(coupon_code);
      if (coupon) {
        discount = coupon.discount_type === 'percent' ? Math.round(subtotal * coupon.discount_value / 100) : coupon.discount_value;
        db.prepare('UPDATE coupons SET used_count = used_count + 1 WHERE id = ?').run(coupon.id);
      }
    }

    const total = subtotal - discount;
    const orderId = 'HV' + Date.now().toString(36).toUpperCase();

    // Create order
    db.prepare(`INSERT INTO orders (id, user_id, subtotal, discount, total, coupon_code, payment_method, shipping_name, shipping_phone, shipping_email, shipping_address, shipping_note)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(
      orderId, user_id, subtotal, discount, total, coupon_code || null,
      payment_method || 'cod', shipping.name, shipping.phone, shipping.email || null, shipping.address, shipping.note || null
    );

    // Create order items
    const insertOrderItem = db.prepare(`INSERT INTO order_items (order_id, product_id, product_name, product_price, quantity, subtotal) VALUES (?, ?, ?, ?, ?, ?)`);
    for (const item of orderItems) {
      insertOrderItem.run(orderId, item.product.id, item.product.name, item.product.price, item.quantity, item.subtotal);
      // Update stock
      db.prepare('UPDATE products SET stock = stock - ?, sold_count = sold_count + ? WHERE id = ?').run(item.quantity, item.quantity, item.product.id);
    }

    // Add timeline entry
    db.prepare(`INSERT INTO order_timeline (order_id, status, label) VALUES (?, 'pending', 'Đơn hàng đã đặt')`).run(orderId);

    // Clear cart
    db.prepare('DELETE FROM cart_items WHERE user_id = ?').run(user_id);

    return { orderId, subtotal, discount, total };
  });

  try {
    const result = orderTransaction();
    res.status(201).json({ message: 'Đặt hàng thành công!', order: result });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/api/orders/:userId', (req, res) => {
  const orders = db.prepare('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC').all(req.params.userId);

  for (const order of orders) {
    order.items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(order.id);
    order.timeline = db.prepare('SELECT * FROM order_timeline WHERE order_id = ? ORDER BY created_at ASC').all(order.id);
  }

  res.json(orders);
});

app.patch('/api/orders/:orderId/status', (req, res) => {
  const { status } = req.body;
  const labels = { confirmed: 'Đã xác nhận đơn hàng', shipping: 'Đang vận chuyển', delivered: 'Đã giao thành công', cancelled: 'Đã hủy đơn hàng' };

  db.prepare('UPDATE orders SET status = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?').run(status, req.params.orderId);
  db.prepare('INSERT INTO order_timeline (order_id, status, label) VALUES (?, ?, ?)').run(req.params.orderId, status, labels[status] || status);

  res.json({ message: `Đơn hàng đã được cập nhật: ${labels[status]}` });
});

// ===== COUPONS API =====
app.post('/api/coupons/validate', (req, res) => {
  const { code } = req.body;
  const coupon = db.prepare('SELECT * FROM coupons WHERE code = ? AND is_active = 1').get(code);
  if (!coupon) return res.status(404).json({ error: 'Mã giảm giá không hợp lệ' });
  if (coupon.max_uses > 0 && coupon.used_count >= coupon.max_uses) return res.status(410).json({ error: 'Mã giảm giá đã hết lượt sử dụng' });
  res.json(coupon);
});

// ===== STATS API (Admin) =====
app.get('/api/stats', (req, res) => {
  const totalProducts = db.prepare('SELECT COUNT(*) as count FROM products WHERE is_active = 1').get().count;
  const totalUsers = db.prepare('SELECT COUNT(*) as count FROM users WHERE is_active = 1').get().count;
  const totalOrders = db.prepare('SELECT COUNT(*) as count FROM orders').get().count;
  const totalRevenue = db.prepare("SELECT COALESCE(SUM(total), 0) as total FROM orders WHERE status != 'cancelled'").get().total;
  const recentOrders = db.prepare('SELECT * FROM orders ORDER BY created_at DESC LIMIT 5').all();

  res.json({ totalProducts, totalUsers, totalOrders, totalRevenue, recentOrders });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 HomeVibe API Server running at http://localhost:${PORT}`);
  console.log(`📡 API Endpoints:`);
  console.log(`   GET    /api/products          - Danh sách sản phẩm`);
  console.log(`   GET    /api/products/:id       - Chi tiết sản phẩm`);
  console.log(`   GET    /api/categories         - Danh mục`);
  console.log(`   POST   /api/auth/register      - Đăng ký`);
  console.log(`   POST   /api/auth/login         - Đăng nhập`);
  console.log(`   GET    /api/cart/:userId        - Giỏ hàng`);
  console.log(`   POST   /api/cart               - Thêm giỏ hàng`);
  console.log(`   POST   /api/orders             - Đặt hàng`);
  console.log(`   GET    /api/orders/:userId      - Lịch sử đơn hàng`);
  console.log(`   PATCH  /api/orders/:id/status   - Cập nhật trạng thái`);
  console.log(`   POST   /api/coupons/validate    - Kiểm tra mã giảm giá`);
  console.log(`   GET    /api/stats              - Thống kê (Admin)`);
  console.log(`\n📂 Frontend: http://localhost:${PORT}`);
});
