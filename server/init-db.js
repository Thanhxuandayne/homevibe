/* ============================================
   HomeVibe — Database Initialization
   ============================================ */

const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'homevibe.db');
const db = new Database(DB_PATH);

// Enable WAL mode for better performance
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

console.log('🗄️  Initializing HomeVibe Database...\n');

// ===== CREATE TABLES =====
db.exec(`
  -- Danh mục sản phẩm
  CREATE TABLE IF NOT EXISTS categories (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    emoji TEXT NOT NULL,
    image TEXT,
    sort_order INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  -- Sản phẩm
  CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    price INTEGER NOT NULL,
    original_price INTEGER,
    category_id TEXT NOT NULL,
    emoji TEXT,
    image TEXT,
    rating REAL DEFAULT 0,
    reviews_count INTEGER DEFAULT 0,
    sold_count INTEGER DEFAULT 0,
    description TEXT,
    specs TEXT,
    stock INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id)
  );

  -- Tags sản phẩm (sale, popular, new, hot)
  CREATE TABLE IF NOT EXISTS product_tags (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    tag TEXT NOT NULL,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
    UNIQUE(product_id, tag)
  );

  -- Người dùng
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT,
    password_hash TEXT NOT NULL,
    avatar TEXT,
    address TEXT,
    is_active BOOLEAN DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  -- Đơn hàng
  CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    user_id INTEGER NOT NULL,
    status TEXT DEFAULT 'pending' CHECK(status IN ('pending', 'confirmed', 'shipping', 'delivered', 'cancelled')),
    subtotal INTEGER NOT NULL,
    discount INTEGER DEFAULT 0,
    total INTEGER NOT NULL,
    coupon_code TEXT,
    payment_method TEXT DEFAULT 'cod',
    shipping_name TEXT NOT NULL,
    shipping_phone TEXT NOT NULL,
    shipping_email TEXT,
    shipping_address TEXT NOT NULL,
    shipping_note TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
  );

  -- Chi tiết đơn hàng
  CREATE TABLE IF NOT EXISTS order_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id TEXT NOT NULL,
    product_id INTEGER NOT NULL,
    product_name TEXT NOT NULL,
    product_price INTEGER NOT NULL,
    quantity INTEGER NOT NULL,
    subtotal INTEGER NOT NULL,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id)
  );

  -- Lịch sử trạng thái đơn hàng
  CREATE TABLE IF NOT EXISTS order_timeline (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    order_id TEXT NOT NULL,
    status TEXT NOT NULL,
    label TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE
  );

  -- Giỏ hàng
  CREATE TABLE IF NOT EXISTS cart_items (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    quantity INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id),
    UNIQUE(user_id, product_id)
  );

  -- Danh sách yêu thích
  CREATE TABLE IF NOT EXISTS wishlist (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    product_id INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id),
    UNIQUE(user_id, product_id)
  );

  -- Mã giảm giá
  CREATE TABLE IF NOT EXISTS coupons (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT UNIQUE NOT NULL,
    discount_value INTEGER NOT NULL,
    discount_type TEXT NOT NULL CHECK(discount_type IN ('percent', 'fixed')),
    min_order INTEGER DEFAULT 0,
    max_uses INTEGER DEFAULT -1,
    used_count INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT 1,
    expires_at DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  -- Đánh giá sản phẩm
  CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    product_id INTEGER NOT NULL,
    user_id INTEGER NOT NULL,
    rating INTEGER NOT NULL CHECK(rating BETWEEN 1 AND 5),
    comment TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (product_id) REFERENCES products(id),
    FOREIGN KEY (user_id) REFERENCES users(id),
    UNIQUE(product_id, user_id)
  );

  -- Indexes
  CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
  CREATE INDEX IF NOT EXISTS idx_products_price ON products(price);
  CREATE INDEX IF NOT EXISTS idx_products_rating ON products(rating);
  CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
  CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
  CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);
  CREATE INDEX IF NOT EXISTS idx_cart_user ON cart_items(user_id);
  CREATE INDEX IF NOT EXISTS idx_wishlist_user ON wishlist(user_id);
`);

console.log('✅ Tables created successfully!\n');

// ===== SEED DATA =====

// Categories
const insertCategory = db.prepare('INSERT OR IGNORE INTO categories (id, name, emoji, sort_order) VALUES (?, ?, ?, ?)');
const categoriesData = [
  ['kitchen', 'Nhà Bếp', '🍳', 1],
  ['cleaning', 'Vệ Sinh', '🧹', 2],
  ['bathroom', 'Phòng Tắm', '🚿', 3],
  ['living', 'Phòng Khách', '🛋️', 4],
  ['bedroom', 'Phòng Ngủ', '🛏️', 5],
  ['decoration', 'Trang Trí', '🌿', 6]
];

const insertCategoryMany = db.transaction((cats) => {
  for (const c of cats) insertCategory.run(...c);
});
insertCategoryMany(categoriesData);
console.log(`📂 ${categoriesData.length} categories added`);

// Products
const insertProduct = db.prepare(`
  INSERT OR IGNORE INTO products (id, name, price, original_price, category_id, emoji, image, rating, reviews_count, sold_count, description, specs, stock)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
`);

const insertTag = db.prepare('INSERT OR IGNORE INTO product_tags (product_id, tag) VALUES (?, ?)');

const productsData = [
  [1,'Bộ Nồi Inox Cao Cấp 5 Món',1290000,1890000,'kitchen','🍳','images/products/p1.png',4.8,234,1520,'Bộ nồi inox 304 cao cấp gồm 5 món, chống dính, bền đẹp.','Chất liệu: Inox 304 | Gồm: 3 nồi + 2 quánh | Bảo hành: 24 tháng',50,['sale','popular']],
  [2,'Chảo Chống Dính Ceramic',450000,650000,'kitchen','🥘','images/products/p2.png',4.6,189,980,'Chảo ceramic chống dính 3 lớp, không chứa PFOA.','Đường kính: 28cm | Chất liệu: Ceramic | Bảo hành: 12 tháng',120,['sale']],
  [3,'Bộ Dao Nhà Bếp 7 Món',890000,1200000,'kitchen','🔪','images/products/p3.png',4.7,156,760,'Bộ dao 7 món thép không gỉ cao cấp với khối gỗ đựng sang trọng.','Chất liệu: Thép không gỉ | Gồm: 6 dao + khối gỗ | Xuất xứ: Đức',85,['popular']],
  [4,'Máy Xay Sinh Tố Đa Năng',1590000,2100000,'kitchen','🥤','images/products/p4.png',4.9,312,2100,'Máy xay đa năng 1000W, 6 lưỡi dao, xay nhuyễn mọi nguyên liệu.','Công suất: 1000W | Dung tích: 1.5L | Lưỡi: 6 lưỡi thép',45,['sale','popular','new']],
  [5,'Nồi Cơm Điện Thông Minh',2190000,2990000,'kitchen','🍚','images/products/p5.png',4.8,278,1800,'Nồi cơm điện tử cao cấp, 12 chế độ nấu.','Dung tích: 1.8L | Công suất: 860W | Chế độ: 12 chương trình',60,['new','popular']],
  [6,'Robot Hút Bụi Thông Minh',4590000,5990000,'cleaning','🤖','images/products/p6.png',4.9,445,3200,'Robot hút bụi lau nhà tự động, điều khiển qua app.','Pin: 5200mAh | Lực hút: 2700Pa | Thời gian: 150 phút',30,['sale','popular','hot']],
  [7,'Máy Hút Bụi Cầm Tay',1290000,1690000,'cleaning','💨','images/products/p7.png',4.5,198,890,'Máy hút bụi không dây, nhẹ, hút mạnh.','Công suất: 250W | Pin: 2500mAh | Trọng lượng: 1.5kg',75,['sale']],
  [8,'Bộ Dụng Cụ Vệ Sinh 10 Món',350000,490000,'cleaning','🧽','images/products/p8.png',4.3,567,4500,'Bộ 10 món dụng cụ vệ sinh nhà cửa đa năng.','Gồm: chổi, cây lau, bàn chải, khăn, xô | Chất liệu nhựa PP',200,['popular']],
  [9,'Máy Lau Sàn Tự Động',3290000,4190000,'cleaning','🧹','images/products/p9.png',4.7,234,1200,'Máy lau sàn không dây, tự làm sạch.','Pin: 4000mAh | Thời gian: 45 phút | Bình nước: 720ml',40,['new','sale']],
  [10,'Thùng Rác Thông Minh Cảm Ứng',890000,1190000,'cleaning','🗑️','images/products/p10.png',4.4,145,670,'Thùng rác cảm ứng tự động mở nắp, inox cao cấp.','Dung tích: 12L | Chất liệu: Inox 304 | Pin: 4 pin AA',90,['new']],
  [11,'Bộ Phụ Kiện Phòng Tắm Inox',1090000,1490000,'bathroom','🚿','images/products/p11.png',4.6,178,850,'Bộ 6 phụ kiện phòng tắm inox 304, chống gỉ.','Gồm: giá khăn, móc, kệ xà phòng, giá bàn chải | Inox 304',65,['sale','popular']],
  [12,'Tủ Gương Phòng Tắm LED',2490000,3290000,'bathroom','🪞','images/products/p12.png',4.8,98,420,'Tủ gương LED cảm ứng, chống sương mù.','Kích thước: 60x80cm | LED: 6500K | Chống thấm: IP44',25,['new','sale']],
  [13,'Kệ Góc Phòng Tắm 3 Tầng',590000,790000,'bathroom','🛁','images/products/p13.png',4.4,234,1100,'Kệ góc 3 tầng nhôm mạ chrome, chống nước.','Chất liệu: Nhôm mạ chrome | Kích thước: 25x25x60cm',150,['sale']],
  [14,'Vòi Sen Tăng Áp Cao Cấp',790000,990000,'bathroom','💦','images/products/p14.png',4.5,312,1500,'Vòi sen tăng áp 3 chế độ phun, tiết kiệm 50%.','Chất liệu: ABS mạ chrome | Chế độ: 3 | Tiết kiệm: 50% nước',180,['popular']],
  [15,'Máy Sấy Tóc Ion Âm',690000,950000,'bathroom','💇','images/products/p15.png',4.6,267,1300,'Máy sấy tóc 2200W ion âm, bảo vệ tóc.','Công suất: 2200W | Ion âm | 3 mức nhiệt + mát',95,['sale','popular']],
  [16,'Đèn Sàn Trang Trí Nordic',1890000,2490000,'living','💡','images/products/p16.png',4.7,134,560,'Đèn sàn phong cách Bắc Âu, chụp vải linen.','Chiều cao: 160cm | Đui: E27 | Chất liệu: Kim loại + vải linen',35,['sale','new']],
  [17,'Kệ Sách Gỗ 5 Tầng',2290000,2890000,'living','📚','images/products/p17.png',4.8,89,340,'Kệ sách gỗ tự nhiên 5 tầng, thiết kế hiện đại.','Kích thước: 80x30x180cm | Chất liệu: Gỗ cao su | Tải: 50kg/tầng',20,['popular']],
  [18,'Đèn cây cao',590000,790000,'living','🕐','images/products/p18.png',4.5,245,1200,'Đèn cây cao phong cách minimal hiện đại.','Chiều cao: 165cm | Đui: E27 | Chất liệu: Kim loại + vải',110,['sale']],
  [19,'Bộ Khung Ảnh Treo Tường',450000,590000,'living','🖼️','images/products/p19.png',4.3,178,890,'Bộ 6 khung ảnh treo tường nhiều kích cỡ.','Gồm: 6 khung (3 cỡ) | Chất liệu: Gỗ MDF | Kèm đinh treo',130,['sale']],
  [20,'Thảm Trải Sàn Vintage',1190000,1590000,'living','🧶','images/products/p20.png',4.6,156,720,'Thảm trải sàn họa tiết vintage, chống trượt.','Kích thước: 160x230cm | Chất liệu: Polyester | Chống trượt',45,['popular','new']],
  [21,'Bộ Nồi Inox Cao Cấp 5 Món (Xịn)',1490000,1990000,'bedroom','🛏️','images/products/p21.png',4.9,389,2800,'Bộ nồi inox cao cấp phiên bản xịn.','Gồm: 5 nồi + phụ kiện | Inox 304 | Bảo hành: 36 tháng',55,['popular','sale']],
  [22,'Máy sấy',390000,490000,'bedroom','🌙','images/products/p22.png',4.4,234,1500,'Máy sấy đa năng, nhỏ gọn, tiện lợi.','Công suất: 1800W | 3 mức nhiệt | Gập gọn',160,['sale']],
  [23,'Gối Cao Su Non Massage',690000,890000,'bedroom','😴','images/products/p23.png',4.7,312,1900,'Gối cao su non kiểu massage, hỗ trợ cột sống cổ.','Kích thước: 50x30x10cm | Chất liệu: Memory foam | Vỏ: Tencel',80,['popular']],
  [24,'Tủ Đầu Giường Gỗ Sồi',1890000,2390000,'bedroom','🪵','images/products/p24.png',4.6,87,380,'Tủ đầu giường gỗ sồi tự nhiên, 2 ngăn kéo.','Kích thước: 45x40x55cm | Chất liệu: Gỗ sồi | 2 ngăn kéo',30,['new']],
  [25,'Máy hút bụi',590000,790000,'bedroom','💧','images/products/p25.png',4.5,267,1400,'Máy hút bụi mini cầm tay, nhẹ, tiện lợi.','Công suất: 120W | Pin: 2000mAh | Trọng lượng: 0.8kg',100,['sale','popular']],
  [26,'Bình Hoa Gốm Sứ Nghệ Thuật',490000,690000,'decoration','🏺','images/products/p26.png',4.5,145,780,'Bình hoa gốm sứ thủ công, phong cách Nhật.','Chiều cao: 25cm | Chất liệu: Gốm sứ | Thủ công 100%',70,['sale']],
  [27,'Bộ Nến Thơm Lavender 3 Món',350000,490000,'decoration','🕯️','images/products/p27.png',4.4,312,2100,'Bộ 3 nến thơm lavender, sáp tự nhiên.','Gồm: 3 nến | Sáp: Đậu nành | Mùi: Lavender | Cháy: 45h/nến',140,['sale','popular']],
  [28,'Kệ đỡ',790000,990000,'decoration','🎨','images/products/p28.png',4.6,178,920,'Kệ đỡ trang trí đa năng, chất liệu gỗ.','Kích thước: 40x25x30cm | Chất liệu: Gỗ thông | Chịu tải: 10kg',50,['popular','new']],
  [29,'Cây Giả Trang Trí Bonsai',290000,390000,'decoration','🌿','images/products/p29.png',4.3,234,1600,'Cây bonsai giả trang trí, chậu xi măng.','Chiều cao: 20cm | Chất liệu: Nhựa PE + xi măng',200,['sale']],
  [30,'Bộ Hộp Đựng Trang Trí',450000,590000,'decoration','📦','images/products/p30.png',4.4,123,670,'Bộ 3 hộp trang trí mây tre đan, đa năng.','Gồm: 3 hộp (S/M/L) | Chất liệu: Mây tre | Handmade',85,['new']]
];

const insertProductsMany = db.transaction((prods) => {
  for (const p of prods) {
    const tags = p.pop(); // last element is tags array
    insertProduct.run(...p);
    for (const tag of tags) {
      insertTag.run(p[0], tag); // p[0] is product id
    }
  }
});
insertProductsMany(productsData);
console.log(`📦 ${productsData.length} products added`);

// Coupons
const insertCoupon = db.prepare('INSERT OR IGNORE INTO coupons (code, discount_value, discount_type) VALUES (?, ?, ?)');
const couponsData = [
  ['HOMEVIBE10', 10, 'percent'],
  ['GIAM50K', 50000, 'fixed'],
  ['WELCOME', 15, 'percent']
];
const insertCouponsMany = db.transaction((cs) => { for (const c of cs) insertCoupon.run(...c); });
insertCouponsMany(couponsData);
console.log(`🎫 ${couponsData.length} coupons added`);

// Demo user
const demoPasswordHash = bcrypt.hashSync('123456', 10);
const insertUser = db.prepare('INSERT OR IGNORE INTO users (name, email, phone, password_hash) VALUES (?, ?, ?, ?)');
insertUser.run('Nguyễn Demo', 'demo@homevibe.vn', '0912345678', demoPasswordHash);
console.log('👤 Demo user created (email: demo@homevibe.vn, pass: 123456)');

console.log('\n🎉 Database initialized successfully!');
console.log(`📁 Database file: ${DB_PATH}`);

db.close();
