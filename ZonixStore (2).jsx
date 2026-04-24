import { useState, useEffect, useContext, createContext, useRef } from "react";

// ─── TRANSLATIONS ────────────────────────────────────────────────────────────
const T = {
  en: {
    dir: "ltr",
    nav_home: "Home", nav_products: "Products",
    hero_sub: "Premium Gaming. Delivered.",
    hero_cta: "Shop Now", hero_browse: "Browse Products",
    giveaway_title: "🎁 Active Giveaways",
    find_title: "Can't Find It?", find_sub: "Tell us what you need — we'll source it for you.",
    find_name: "Your Name", find_item: "Item / Game / Console",
    find_budget: "Budget (EGP)", find_send: "Send Request",
    find_sent: "Request Sent! We'll WhatsApp you shortly.",
    cart_title: "Your Cart", cart_empty: "Your cart is empty.",
    cart_total: "Total", checkout: "Checkout",
    payment_title: "Payment Method",
    cod: "Cash on Delivery", instapay: "Instapay", vodafone: "Vodafone Cash",
    cod_note: "Pay when your order arrives. (Hardware only)",
    instapay_note: "Send to: ipn.eg/S/anasgaming/instapay/4KKHpy",
    vodafone_note: "Send to: 01050256606",
    place_order: "Place Order",
    success_title: "Order Confirmed! 🎮",
    success_msg: "Thank you! We'll contact you shortly.",
    back_home: "Back to Home",
    admin_title: "Admin Panel", admin_pass: "Enter Password",
    admin_login: "Login", admin_wrong: "Wrong password.",
    add_product: "Add Product", edit: "Edit", delete: "Delete",
    orders_title: "Orders",
    prod_name: "Product Name", prod_price: "Price (EGP)", prod_cat: "Category",
    prod_desc: "Description", prod_img: "Image URL", prod_stock: "In Stock",
    save: "Save", cancel: "Cancel",
    cat_hardware: "Hardware", cat_station: "Gaming Station",
    cat_keys: "CD Keys", cat_games: "Games", cat_subs: "Subscriptions",
    cat_accessories: "Accessories", cat_mice: "Gaming Mice", cat_monitors: "Monitors",
    cat_psn: "PSN Cards", cat_xbox: "Xbox Cards",
    cat_steam: "Steam Wallet",
    footer_contact: "Contact Us",
    add_cart: "Add to Cart", out_stock: "Out of Stock",
    qty: "Qty", remove: "Remove",
    theme_dark: "Dark", theme_light: "Light",
    view_details: "View Details",
    filter_all: "All",
    digital_label: "⚡ Digital Products",
    hardware_label: "🔧 Hardware Products",
    add_giveaway: "Add Giveaway", giveaways_tab: "Giveaways",
    give_title: "Giveaway Title", give_title_ar: "Title (AR)", give_ends: "End Date",
    give_img: "Image URL", give_active: "Active (visible on site)",
    login: "Login", signup: "Sign Up", logout: "Logout",
    email: "Email", password: "Password", full_name: "Full Name",
    phone: "Phone Number", confirm_pass: "Confirm Password",
    login_title: "Welcome Back", signup_title: "Create Account",
    no_account: "Don't have an account?", have_account: "Already have an account?",
    customers_tab: "Customers",
  },
  ar: {
    dir: "rtl",
    nav_home: "الرئيسية", nav_products: "المنتجات",
    hero_sub: "ألعاب فاخرة. توصيل سريع.",
    hero_cta: "تسوق الآن", hero_browse: "تصفح المنتجات",
    giveaway_title: "🎁 مسابقات جارية",
    find_title: "لم تجد ما تبحث عنه؟", find_sub: "أخبرنا بما تحتاج — وسنوفّره لك.",
    find_name: "اسمك", find_item: "المنتج / اللعبة / الجهاز",
    find_budget: "الميزانية (جنيه)", find_send: "أرسل الطلب",
    find_sent: "تم الإرسال! سنتواصل معك على واتساب قريباً.",
    cart_title: "سلة التسوق", cart_empty: "السلة فارغة.",
    cart_total: "الإجمالي", checkout: "الدفع",
    payment_title: "طريقة الدفع",
    cod: "الدفع عند الاستلام", instapay: "إنستاباي", vodafone: "فودافون كاش",
    cod_note: "ادفع عند وصول طلبك. (هاردوير فقط)",
    instapay_note: "أرسل إلى: ipn.eg/S/anasgaming/instapay/4KKHpy",
    vodafone_note: "أرسل إلى: 01050256606",
    place_order: "إتمام الطلب",
    success_title: "تم تأكيد طلبك! 🎮",
    success_msg: "شكراً! سنتواصل معك قريباً.",
    back_home: "العودة للرئيسية",
    admin_title: "لوحة الإدارة", admin_pass: "أدخل كلمة المرور",
    admin_login: "دخول", admin_wrong: "كلمة المرور خاطئة.",
    add_product: "إضافة منتج", edit: "تعديل", delete: "حذف",
    orders_title: "الطلبات",
    prod_name: "اسم المنتج", prod_price: "السعر (جنيه)", prod_cat: "الفئة",
    prod_desc: "الوصف", prod_img: "رابط الصورة", prod_stock: "متاح",
    save: "حفظ", cancel: "إلغاء",
    cat_hardware: "هاردوير", cat_station: "ستيشن جيمنج",
    cat_keys: "كودات", cat_games: "ألعاب", cat_subs: "اشتراكات",
    cat_accessories: "إكسسوارات", cat_mice: "ماوس جيمنج", cat_monitors: "شاشات",
    cat_psn: "بطاقات PSN", cat_xbox: "بطاقات Xbox",
    cat_steam: "Steam Wallet",
    footer_contact: "تواصل معنا",
    add_cart: "أضف للسلة", out_stock: "غير متاح",
    qty: "الكمية", remove: "حذف",
    theme_dark: "داكن", theme_light: "فاتح",
    view_details: "عرض التفاصيل",
    filter_all: "الكل",
    digital_label: "⚡ منتجات رقمية",
    hardware_label: "🔧 منتجات هاردوير",
    add_giveaway: "إضافة مسابقة", giveaways_tab: "المسابقات",
    give_title: "عنوان المسابقة", give_title_ar: "العنوان (عربي)", give_ends: "تاريخ الانتهاء",
    give_img: "رابط الصورة", give_active: "نشط (يظهر على الموقع)",
    login: "تسجيل الدخول", signup: "إنشاء حساب", logout: "تسجيل الخروج",
    email: "البريد الإلكتروني", password: "كلمة المرور", full_name: "الاسم الكامل",
    phone: "رقم الهاتف", confirm_pass: "تأكيد كلمة المرور",
    login_title: "مرحباً بعودتك", signup_title: "إنشاء حساب جديد",
    no_account: "ليس لديك حساب؟", have_account: "لديك حساب بالفعل؟",
    customers_tab: "العملاء",
  }
};

// ─── AUTH CONTEXT ─────────────────────────────────────────────────────────────
const AuthCtx = createContext();
function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  // Persisted users list (in memory for demo)
  const [users, setUsers] = useState([
    { id: 1, fullName: "Demo User", email: "demo@zonix.com", phone: "01000000000", password: "demo123", createdAt: "2025-01-15", orders: [] }
  ]);

  const login = (email, password) => {
    const found = users.find(u => u.email === email && u.password === password);
    if (found) { setUser(found); return { ok: true }; }
    return { ok: false, error: "Invalid email or password." };
  };
  const signup = (data) => {
    if (users.find(u => u.email === data.email)) return { ok: false, error: "Email already registered." };
    const newUser = { ...data, id: Date.now(), createdAt: new Date().toISOString().slice(0, 10), orders: [] };
    setUsers(prev => [...prev, newUser]);
    setUser(newUser);
    return { ok: true };
  };
  const logout = () => setUser(null);
  const addOrderToUser = (userId, order) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, orders: [...u.orders, order] } : u));
  };

  return <AuthCtx.Provider value={{ user, users, login, signup, logout, addOrderToUser }}>{children}</AuthCtx.Provider>;
}
const useAuth = () => useContext(AuthCtx);

// ─── CART CONTEXT ─────────────────────────────────────────────────────────────
const CartCtx = createContext();
function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const add = (product) => {
    setItems(prev => {
      const ex = prev.find(i => i.id === product.id);
      if (ex) return prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
  };
  const remove = (id) => setItems(prev => prev.filter(i => i.id !== id));
  const updateQty = (id, qty) => {
    if (qty < 1) return remove(id);
    setItems(prev => prev.map(i => i.id === id ? { ...i, qty } : i));
  };
  const clear = () => setItems([]);
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  return <CartCtx.Provider value={{ items, add, remove, updateQty, clear, total }}>{children}</CartCtx.Provider>;
}
const useCart = () => useContext(CartCtx);

// ─── CATEGORY DEFINITIONS (no chairs, no sim) ─────────────────────────────────
const PHYSICAL_CATS = ["hardware", "station", "accessories", "mice", "monitors"];
const DIGITAL_CATS  = ["keys", "games", "subs", "psn", "xbox", "steam"];

const ALL_CATS = [
  { id: "hardware",     group: "physical", icon: "🖥️" },
  { id: "station",      group: "physical", icon: "🎮" },
  { id: "accessories",  group: "physical", icon: "🎧" },
  { id: "mice",         group: "physical", icon: "🖱️" },
  { id: "monitors",     group: "physical", icon: "🖥️" },
  { id: "keys",         group: "digital",  icon: "🔑" },
  { id: "games",        group: "digital",  icon: "🕹️" },
  { id: "subs",         group: "digital",  icon: "⭐" },
  { id: "psn",          group: "digital",  icon: "🎮" },
  { id: "xbox",         group: "digital",  icon: "🟢" },
  { id: "steam",        group: "digital",  icon: "💨" },
];

// ─── INITIAL PRODUCTS (no chairs, no sim) ────────────────────────────────────
const INITIAL_PRODUCTS = [
  { id: 1,  name: "PS5 Console Bundle",          nameAr: "باقة PS5",                    price: 32000, category: "station",      desc: "PlayStation 5 + 2 Controllers + 3 Games",            descAr: "بلايستيشن 5 + 2 يد تحكم + 3 ألعاب",          img: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=600&q=80", inStock: true  },
  { id: 2,  name: "Gaming Headset Pro",           nameAr: "سماعة جيمنج برو",             price: 2800,  category: "accessories",  desc: "7.1 Surround Sound, RGB, USB",                       descAr: "صوت محيطي 7.1، RGB، USB",                     img: "https://images.unsplash.com/photo-1599669454699-248893623440?w=600&q=80", inStock: true  },
  { id: 3,  name: "Xbox Game Pass Ultimate (3M)", nameAr: "Xbox Game Pass ألتيميت 3 شهور", price: 750, category: "xbox",        desc: "3-Month Xbox Game Pass Ultimate Code",               descAr: "كود اشتراك 3 شهور",                            img: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=600&q=80", inStock: true  },
  { id: 4,  name: "GTA VI - PS5 Key",            nameAr: "كود GTA VI - PS5",             price: 1200,  category: "keys",         desc: "Digital key for GTA VI PS5 version",                 descAr: "كود رقمي لـ GTA VI بلايستيشن 5",              img: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=600&q=80", inStock: true  },
  { id: 6,  name: "Mechanical Gaming Keyboard",   nameAr: "كيبورد ميكانيكي جيمنج",       price: 3500,  category: "hardware",     desc: "RGB Mechanical, Cherry MX Red Switches",             descAr: "ميكانيكي RGB، مفاتيح Cherry MX Red",           img: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600&q=80", inStock: false },
  { id: 7,  name: "Gaming Mouse RGB",             nameAr: "ماوس جيمنج RGB",              price: 1200,  category: "mice",         desc: "16000 DPI, Programmable Buttons, Lightweight",       descAr: "16000 DPI، أزرار قابلة للبرمجة",              img: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=600&q=80", inStock: true  },
  { id: 8,  name: "24\" 144Hz Gaming Monitor",   nameAr: "شاشة جيمنج 24 بوصة 144Hz",    price: 7500,  category: "monitors",     desc: "1ms, IPS, FreeSync, 144Hz",                          descAr: "1ms، IPS، FreeSync، 144Hz",                   img: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=600&q=80", inStock: true  },
  { id: 10, name: "PSN Card 100 EGP",             nameAr: "بطاقة PSN 100 جنيه",          price: 120,   category: "psn",          desc: "PlayStation Network Gift Card (EGP)",                descAr: "بطاقة PSN بالجنيه المصري",                     img: "https://images.unsplash.com/photo-1607082349566-187342175e2f?w=600&q=80", inStock: true  },
  { id: 11, name: "Steam Wallet 50 USD",          nameAr: "Steam Wallet 50 دولار",        price: 2500,  category: "steam",        desc: "Steam Wallet Code — Global",                         descAr: "كود Steam Wallet — عالمي",                     img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&q=80", inStock: true  },
  { id: 12, name: "Netflix Premium (1M)",         nameAr: "نتفليكس بريميوم شهر",         price: 250,   category: "subs",         desc: "1-Month Netflix Premium Subscription",               descAr: "اشتراك نتفليكس بريميوم شهر",                  img: "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=600&q=80", inStock: true  },
];

const INITIAL_GIVEAWAYS = [
  { id: 1, title: "Win PS5 + 5 Games!",    titleAr: "اربح PS5 + 5 ألعاب!",    ends: "May 15, 2025", img: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=800&q=80", active: false },
  { id: 2, title: "Xbox Series X Giveaway", titleAr: "مسابقة Xbox Series X",   ends: "May 22, 2025", img: "https://images.unsplash.com/photo-1621259182978-fbf93132d53d?w=800&q=80", active: false },
];

// ─── EMAIL SIMULATION ─────────────────────────────────────────────────────────
// In a real deployment this would call a backend endpoint (e.g. EmailJS / server-side mailer)
// For demo: we log the email payload and show it in the admin
const EMAIL_LOG = [];
function sendOrderEmail(orderData) {
  const subject = `🎮 New Order #${orderData.orderId} — ${orderData.total.toLocaleString()} EGP`;
  const body = `
NEW ORDER RECEIVED — ZONIX STORE
================================
Order ID   : ${orderData.orderId}
Date       : ${new Date().toLocaleString()}
Payment    : ${orderData.payment.toUpperCase()}

CUSTOMER INFO
─────────────
Name       : ${orderData.customer.fullName || orderData.customer.name || "N/A"}
Email      : ${orderData.customer.email || "N/A"}
Phone      : ${orderData.customer.phone || "N/A"}
${orderData.customer.address ? `Address    : ${orderData.customer.address}` : ""}
${orderData.customer.discord ? `Discord    : ${orderData.customer.discord}` : ""}
${orderData.customer.whatsapp ? `WhatsApp   : ${orderData.customer.whatsapp}` : ""}
${orderData.customer.transactionRef ? `Payment Ref: ${orderData.customer.transactionRef}` : ""}

ORDER ITEMS
─────────────
${orderData.items.map(i => `• ${i.name} ×${i.qty}  →  ${(i.price * i.qty).toLocaleString()} EGP`).join("\n")}

TOTAL      : ${orderData.total.toLocaleString()} EGP

Admin Panel: /access-portal
  `;
  // Store in global log for admin panel visibility
  const entry = { subject, body, to: ["gameszonix@gmail.com", "sllew541@gmail.com"], sentAt: new Date().toISOString(), orderId: orderData.orderId };
  EMAIL_LOG.push(entry);
  // In browser environment, we'd call EmailJS or a backend here
  console.log("📧 Email would be sent to:", entry.to.join(", "));
  console.log(body);
  return entry;
}

// ─── STYLES ──────────────────────────────────────────────────────────────────
const styles = `
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&family=Orbitron:wght@400;700;900&family=Cairo:wght@400;600;700&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg: #090909;
  --bg2: #0f0f0f;
  --bg3: #161616;
  --gold: #C9A84C;
  --gold2: #F5D78E;
  --gold3: #8B6914;
  --purple: #8B2FC9;
  --purple2: #BF5FFF;
  --purple3: #4A0080;
  --text: #F0E6CC;
  --muted: #7A6B4E;
  --border: rgba(201,168,76,0.2);
  --glow: 0 0 20px rgba(139,47,201,0.4), 0 0 40px rgba(139,47,201,0.15);
  --glow-gold: 0 0 15px rgba(201,168,76,0.5);
  --card-bg: rgba(15,15,15,0.95);
  --font-en: 'Rajdhani', sans-serif;
  --font-display: 'Orbitron', sans-serif;
  --font-ar: 'Cairo', sans-serif;
}

[data-theme="light"] {
  --bg: #F5F0E8;
  --bg2: #EDE6D6;
  --bg3: #E0D6C0;
  --text: #1A1208;
  --muted: #6B5A30;
  --border: rgba(139,47,201,0.2);
  --card-bg: rgba(255,250,240,0.97);
}

html { scroll-behavior: smooth; }
body {
  background: var(--bg); color: var(--text);
  font-family: var(--font-en); min-height: 100vh; overflow-x: hidden;
}
[dir="rtl"] body { font-family: var(--font-ar); }

::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: var(--bg); }
::-webkit-scrollbar-thumb { background: var(--gold3); border-radius: 3px; }

/* NAVBAR */
.navbar {
  position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 32px; height: 70px;
  background: rgba(9,9,9,0.92); backdrop-filter: blur(20px);
  border-bottom: 1px solid var(--border);
}
[data-theme="light"] .navbar { background: rgba(245,240,232,0.95); }

.nav-logo {
  display: flex; align-items: center; gap: 10px;
  font-family: var(--font-display); font-size: 1.4rem; font-weight: 900;
  color: var(--gold); text-decoration: none; letter-spacing: 3px; cursor: pointer;
}
.nav-logo span { color: var(--purple2); }

.nav-links { display: flex; gap: 8px; align-items: center; }
.nav-link {
  color: var(--text); text-decoration: none; padding: 8px 16px;
  font-size: 0.9rem; font-weight: 600; letter-spacing: 1px;
  border: 1px solid transparent; border-radius: 4px;
  transition: all 0.2s; text-transform: uppercase; cursor: pointer; background: none;
}
.nav-link:hover { color: var(--gold); border-color: var(--border); }
.nav-right { display: flex; align-items: center; gap: 8px; }
.icon-btn {
  background: none; border: 1px solid var(--border); border-radius: 4px;
  color: var(--text); padding: 8px 12px; cursor: pointer;
  font-size: 0.8rem; font-weight: 600; letter-spacing: 1px;
  transition: all 0.2s; display: flex; align-items: center; gap: 6px;
  font-family: var(--font-en);
}
.icon-btn:hover { border-color: var(--gold); color: var(--gold); }
.cart-btn {
  position: relative; background: linear-gradient(135deg, var(--gold3), var(--gold));
  border: none; border-radius: 4px; color: #090909;
  padding: 8px 16px; cursor: pointer; font-weight: 700;
  font-size: 0.85rem; letter-spacing: 1px; transition: all 0.2s; font-family: var(--font-en);
}
.cart-btn:hover { box-shadow: var(--glow-gold); transform: translateY(-1px); }
.cart-badge {
  position: absolute; top: -8px; right: -8px;
  background: var(--purple); color: white; border-radius: 50%;
  width: 20px; height: 20px; font-size: 0.7rem;
  display: flex; align-items: center; justify-content: center; font-weight: 700;
}
.user-pill {
  display: flex; align-items: center; gap: 8px;
  background: rgba(201,168,76,0.1); border: 1px solid var(--border);
  border-radius: 4px; padding: 6px 12px; font-size: 0.8rem;
  color: var(--gold); font-weight: 600; letter-spacing: 0.5px;
}
.user-pill .logout-x {
  background: none; border: none; color: var(--muted); cursor: pointer;
  font-size: 0.85rem; padding: 0; margin-left: 4px; transition: color 0.2s;
}
.user-pill .logout-x:hover { color: #ff4444; }

/* AUTH PAGE */
.auth-page {
  min-height: 100vh; display: flex; align-items: center; justify-content: center;
  padding: 100px 20px 40px; background: var(--bg);
  position: relative; overflow: hidden;
}
.auth-bg {
  position: absolute; inset: 0;
  background: radial-gradient(ellipse 60% 50% at 50% 30%, rgba(139,47,201,0.1) 0%, transparent 70%);
}
.auth-box {
  position: relative; z-index: 1; width: 100%; max-width: 480px;
  background: var(--bg3); border: 1px solid var(--border); border-radius: 8px;
  padding: 48px 40px; box-shadow: 0 0 60px rgba(139,47,201,0.15);
}
.auth-logo { font-family: var(--font-display); font-size: 1.6rem; font-weight: 900;
  color: var(--gold); letter-spacing: 4px; margin-bottom: 8px; text-align: center; }
.auth-logo span { color: var(--purple2); }
.auth-tagline { font-size: 0.8rem; color: var(--muted); text-align: center; letter-spacing: 2px; margin-bottom: 36px; }
.auth-title { font-family: var(--font-display); font-size: 1.1rem; letter-spacing: 2px; color: var(--gold2); margin-bottom: 28px; }
.auth-switch { margin-top: 24px; text-align: center; font-size: 0.85rem; color: var(--muted); }
.auth-switch button { background: none; border: none; color: var(--purple2); cursor: pointer; font-weight: 700; margin-left: 4px; text-decoration: underline; }
.auth-error { background: rgba(255,68,68,0.1); border: 1px solid rgba(255,68,68,0.3); border-radius: 4px; padding: 10px 14px; color: #ff6666; font-size: 0.85rem; margin-bottom: 16px; }

/* HERO */
.hero {
  min-height: 100vh; display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  text-align: center; padding: 120px 32px 80px; position: relative; overflow: hidden;
}
.hero-bg {
  position: absolute; inset: 0; z-index: 0;
  background:
    radial-gradient(ellipse 60% 50% at 50% 30%, rgba(139,47,201,0.12) 0%, transparent 70%),
    radial-gradient(ellipse 40% 40% at 20% 80%, rgba(201,168,76,0.06) 0%, transparent 60%),
    var(--bg);
}
.hero-grid {
  position: absolute; inset: 0; z-index: 0;
  background-image:
    linear-gradient(rgba(201,168,76,0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(201,168,76,0.04) 1px, transparent 1px);
  background-size: 60px 60px;
}
.hero-content { position: relative; z-index: 1; max-width: 800px; }

.hero-logo-wrap {
  margin-bottom: 32px;
  filter: drop-shadow(0 0 30px rgba(139,47,201,0.5)) drop-shadow(0 0 60px rgba(201,168,76,0.2));
  animation: float 4s ease-in-out infinite;
}
@keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-12px); } }

.hero-title {
  font-family: var(--font-display); font-size: clamp(2.5rem, 6vw, 5rem);
  font-weight: 900; letter-spacing: 8px;
  background: linear-gradient(135deg, var(--gold2) 0%, var(--gold) 50%, var(--purple2) 100%);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
  margin-bottom: 16px;
}
.hero-sub { font-size: 1.1rem; color: var(--muted); letter-spacing: 3px; text-transform: uppercase; margin-bottom: 40px; }
.hero-btns { display: flex; gap: 16px; justify-content: center; flex-wrap: wrap; }

/* BUTTONS */
.btn-primary {
  background: linear-gradient(135deg, var(--gold3), var(--gold));
  border: none; color: #090909; padding: 14px 32px; cursor: pointer;
  font-family: var(--font-display); font-weight: 700; font-size: 0.9rem;
  letter-spacing: 2px; text-transform: uppercase;
  clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%);
  transition: all 0.2s;
}
.btn-primary:hover { box-shadow: var(--glow-gold); transform: translateY(-2px); }
.btn-primary:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
.btn-outline {
  background: transparent; border: 1px solid var(--gold); color: var(--gold);
  padding: 14px 32px; cursor: pointer; font-family: var(--font-display);
  font-weight: 600; font-size: 0.85rem; letter-spacing: 2px; text-transform: uppercase;
  border-radius: 2px; transition: all 0.2s;
}
.btn-outline:hover { background: rgba(201,168,76,0.1); box-shadow: var(--glow-gold); }

/* SECTIONS */
.section { max-width: 1280px; margin: 0 auto; padding: 80px 32px; }
.section-title {
  font-family: var(--font-display); font-size: clamp(1.2rem, 3vw, 1.8rem);
  font-weight: 700; letter-spacing: 4px; color: var(--gold2); margin-bottom: 12px;
}
.section-line { width: 60px; height: 2px; background: linear-gradient(90deg, var(--gold), var(--purple)); margin-bottom: 40px; }

/* TRUST BAR */
.trust-bar {
  display: flex; justify-content: center; flex-wrap: wrap; gap: 0;
  border-top: 1px solid var(--border); border-bottom: 1px solid var(--border);
  background: var(--bg2);
}
.trust-item {
  display: flex; flex-direction: column; align-items: center; gap: 6px;
  padding: 20px 32px; border-right: 1px solid var(--border);
  transition: background 0.2s;
}
.trust-item:last-child { border-right: none; }
.trust-item:hover { background: rgba(201,168,76,0.04); }
.trust-icon { font-size: 1.4rem; }
.trust-label { font-size: 0.72rem; letter-spacing: 1.5px; text-transform: uppercase; color: var(--muted); }

/* STATS */
.stats-strip { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1px; background: var(--border); border: 1px solid var(--border); border-radius: 4px; overflow: hidden; }
.stat-item { background: var(--bg3); padding: 32px 24px; text-align: center; transition: background 0.2s; }
.stat-item:hover { background: rgba(201,168,76,0.05); }
.stat-num { font-family: var(--font-display); font-size: 1.8rem; font-weight: 900; color: var(--gold); }
.stat-desc { font-size: 0.78rem; color: var(--muted); letter-spacing: 1.5px; text-transform: uppercase; margin-top: 6px; }

/* PRODUCTS */
.products-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 24px; }
.product-card { background: var(--card-bg); border: 1px solid var(--border); border-radius: 4px; overflow: hidden; transition: all 0.3s; }
.product-card:hover { border-color: rgba(201,168,76,0.5); transform: translateY(-4px); box-shadow: 0 20px 40px rgba(0,0,0,0.3), var(--glow); }
.img-wrap { position: relative; aspect-ratio: 16/10; overflow: hidden; }
.img-wrap img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s; }
.product-card:hover .img-wrap img { transform: scale(1.05); }
.cat-badge {
  position: absolute; top: 12px; left: 12px;
  padding: 4px 10px; border-radius: 2px; font-size: 0.7rem; font-weight: 700;
  letter-spacing: 1px; text-transform: uppercase;
}
.cat-badge.physical { background: rgba(201,168,76,0.2); color: var(--gold); border: 1px solid rgba(201,168,76,0.4); }
.cat-badge.digital { background: rgba(139,47,201,0.2); color: var(--purple2); border: 1px solid rgba(139,47,201,0.4); }
.out-badge { position: absolute; inset: 0; background: rgba(0,0,0,0.6); display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-size: 0.85rem; letter-spacing: 2px; color: #ff4444; }
.card-body { padding: 20px; }
.card-body h3 { font-size: 1rem; font-weight: 700; margin-bottom: 6px; line-height: 1.3; }
.card-desc { font-size: 0.82rem; color: var(--muted); margin-bottom: 16px; line-height: 1.5; }
.card-footer { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.price { font-family: var(--font-display); font-size: 1.05rem; color: var(--gold); font-weight: 700; }
.add-btn { background: linear-gradient(135deg, var(--purple3), var(--purple)); border: none; color: white; padding: 8px 14px; cursor: pointer; font-size: 0.78rem; font-weight: 700; letter-spacing: 1px; border-radius: 2px; transition: all 0.2s; }
.add-btn:hover { box-shadow: var(--glow); }
.add-btn:disabled { opacity: 0.4; cursor: not-allowed; }

/* FILTER BAR */
.filter-bar { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 32px; }
.filter-btn { background: none; border: 1px solid var(--border); color: var(--muted); padding: 8px 16px; cursor: pointer; font-size: 0.78rem; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; border-radius: 2px; transition: all 0.2s; font-family: var(--font-en); }
.filter-btn:hover, .filter-btn.active { border-color: var(--gold); color: var(--gold); background: rgba(201,168,76,0.08); }
.filter-btn.digital-filter:hover, .filter-btn.digital-filter.active { border-color: var(--purple2); color: var(--purple2); background: rgba(139,47,201,0.08); }

/* CAT GROUP */
.cat-group-header { display: flex; align-items: center; gap: 16px; margin: 40px 0 20px; }
.cat-group-label { font-family: var(--font-display); font-size: 0.85rem; letter-spacing: 2px; white-space: nowrap; }
.cat-group-label.physical { color: var(--gold); }
.cat-group-label.digital { color: var(--purple2); }
.cat-group-line { flex: 1; height: 1px; }
.cat-group-line.physical { background: linear-gradient(90deg, var(--gold3), transparent); }
.cat-group-line.digital { background: linear-gradient(90deg, var(--purple3), transparent); }

/* DETAIL */
.detail-page { max-width: 1280px; margin: 0 auto; padding: 120px 32px 80px; }
.back-link { background: none; border: none; color: var(--muted); cursor: pointer; font-size: 0.85rem; letter-spacing: 1px; margin-bottom: 32px; display: inline-block; transition: color 0.2s; padding: 0; }
.back-link:hover { color: var(--gold); }
.detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: start; }
.detail-img img { width: 100%; border-radius: 4px; border: 1px solid var(--border); }
.detail-name { font-family: var(--font-display); font-size: 1.8rem; font-weight: 700; margin: 16px 0 12px; line-height: 1.2; }
.detail-desc { color: var(--muted); line-height: 1.7; margin-bottom: 24px; }
.detail-price { font-family: var(--font-display); font-size: 2rem; color: var(--gold); font-weight: 900; margin-bottom: 24px; }

/* PAYMENT INFO */
.payment-info-box { background: var(--bg3); border: 1px solid var(--border); border-radius: 4px; padding: 24px; margin-top: 32px; }
.payment-info-title { font-family: var(--font-display); font-size: 0.85rem; letter-spacing: 2px; color: var(--gold); margin-bottom: 16px; }
.payment-methods-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 12px; }
.pm-card { background: var(--bg2); border: 1px solid var(--border); border-radius: 4px; padding: 16px; text-align: center; }
.pm-card-icon { font-size: 1.6rem; margin-bottom: 8px; }
.pm-card-name { font-size: 0.82rem; font-weight: 700; letter-spacing: 1px; color: var(--text); margin-bottom: 4px; }
.pm-card-note { font-size: 0.72rem; color: var(--muted); word-break: break-all; }
.pm-card-note a { color: var(--purple2); text-decoration: none; }
.cod-only { border-color: rgba(201,168,76,0.4); }
.pm-cod-label { font-size: 0.65rem; background: rgba(201,168,76,0.15); color: var(--gold); border-radius: 2px; padding: 2px 6px; margin-top: 6px; display: inline-block; letter-spacing: 1px; text-transform: uppercase; }

/* CART DRAWER */
.cart-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.7); z-index: 1100; opacity: 0; pointer-events: none; transition: opacity 0.3s; }
.cart-overlay.open { opacity: 1; pointer-events: all; }
.cart-drawer {
  position: fixed; top: 0; right: 0; bottom: 0; width: min(460px, 100vw); z-index: 1101;
  background: var(--bg2); border-left: 1px solid var(--border);
  display: flex; flex-direction: column; transform: translateX(100%); transition: transform 0.35s cubic-bezier(0.4, 0, 0.2, 1);
}
[dir="rtl"] .cart-drawer { right: auto; left: 0; border-left: none; border-right: 1px solid var(--border); transform: translateX(-100%); }
.cart-drawer.open { transform: translateX(0); }
.cart-header { display: flex; align-items: center; justify-content: space-between; padding: 20px 24px; border-bottom: 1px solid var(--border); }
.cart-header h2 { font-family: var(--font-display); font-size: 1rem; letter-spacing: 3px; color: var(--gold); }
.close-btn { background: none; border: none; color: var(--muted); font-size: 1.2rem; cursor: pointer; padding: 4px; transition: color 0.2s; }
.close-btn:hover { color: var(--gold); }
.cart-items { flex: 1; overflow-y: auto; padding: 16px 24px; }
.cart-empty { text-align: center; color: var(--muted); padding: 60px 0; font-size: 0.9rem; letter-spacing: 1px; }
.cart-item { display: flex; gap: 16px; padding: 16px 0; border-bottom: 1px solid var(--border); }
.cart-item img { width: 70px; height: 70px; object-fit: cover; border-radius: 4px; border: 1px solid var(--border); flex-shrink: 0; }
.cart-item-info { flex: 1; }
.cart-item-name { font-size: 0.9rem; font-weight: 600; margin-bottom: 4px; }
.cart-item-price { font-family: var(--font-display); color: var(--gold); font-size: 0.9rem; margin-bottom: 8px; }
.cart-qty { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.qty-btn { background: var(--bg3); border: 1px solid var(--border); color: var(--text); width: 26px; height: 26px; cursor: pointer; font-size: 1rem; display: flex; align-items: center; justify-content: center; border-radius: 2px; transition: all 0.2s; }
.qty-btn:hover { border-color: var(--gold); color: var(--gold); }
.qty-val { font-weight: 700; min-width: 20px; text-align: center; font-size: 0.9rem; }
.rm-btn { background: none; border: none; color: var(--muted); cursor: pointer; font-size: 0.75rem; padding: 4px 8px; border-radius: 2px; transition: all 0.2s; }
.rm-btn:hover { color: #ff4444; background: rgba(255,68,68,0.1); }

/* CART FOOTER */
.cart-footer { border-top: 1px solid var(--border); padding: 20px 24px; }
.cart-total-row { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.cart-total-label { color: var(--muted); font-size: 0.85rem; letter-spacing: 1px; text-transform: uppercase; }
.cart-total-val { font-family: var(--font-display); font-size: 1.3rem; color: var(--gold); font-weight: 900; }
.checkout-section { border-top: 1px solid var(--border); padding-top: 20px; }
.checkout-title { font-size: 0.78rem; color: var(--muted); letter-spacing: 1.5px; text-transform: uppercase; margin-bottom: 12px; }
.payment-options { display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; }
.payment-opt { display: flex; align-items: flex-start; gap: 10px; background: var(--bg3); border: 1px solid var(--border); border-radius: 4px; padding: 12px 14px; cursor: pointer; transition: all 0.2s; }
.payment-opt.selected { border-color: var(--gold); background: rgba(201,168,76,0.08); }
.payment-opt input { margin-top: 2px; accent-color: var(--gold); flex-shrink: 0; }
.payment-opt-label { display: block; font-size: 0.88rem; font-weight: 700; margin-bottom: 2px; }
.payment-opt-note { display: block; font-size: 0.73rem; color: var(--muted); word-break: break-all; }
.checkout-btn { width: 100%; background: linear-gradient(135deg, var(--gold3), var(--gold)); border: none; color: #090909; padding: 16px; cursor: pointer; font-family: var(--font-display); font-weight: 700; font-size: 0.9rem; letter-spacing: 2px; text-transform: uppercase; border-radius: 2px; transition: all 0.2s; }
.checkout-btn:hover { box-shadow: var(--glow-gold); }

/* CHECKOUT FORM DRAWER */
.checkout-form-section { padding: 20px 24px; border-top: 1px solid var(--border); max-height: 50vh; overflow-y: auto; }
.checkout-form-section h4 { font-family: var(--font-display); font-size: 0.8rem; letter-spacing: 2px; color: var(--gold2); margin-bottom: 16px; }
.checkout-note-box { background: rgba(139,47,201,0.1); border: 1px solid rgba(139,47,201,0.25); border-radius: 4px; padding: 12px 14px; font-size: 0.78rem; color: var(--purple2); margin-bottom: 16px; line-height: 1.6; }
.checkout-note-box.hardware { background: rgba(201,168,76,0.08); border-color: rgba(201,168,76,0.25); color: var(--gold); }

/* FORM INPUTS */
.form-input {
  width: 100%; background: var(--bg); border: 1px solid var(--border);
  color: var(--text); padding: 10px 14px; border-radius: 4px; font-size: 0.88rem;
  font-family: var(--font-en); outline: none; transition: border-color 0.2s; display: block;
}
.form-input:focus { border-color: var(--gold); }
.form-input::placeholder { color: var(--muted); }
.form-label { display: block; font-size: 0.72rem; color: var(--muted); letter-spacing: 1px; text-transform: uppercase; margin-bottom: 5px; }
.form-group { margin-bottom: 14px; }
.form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px; }
.form-check { display: flex; align-items: center; gap: 8px; cursor: pointer; font-size: 0.88rem; }
.form-check input { accent-color: var(--gold); }
.form-success { background: rgba(0,200,100,0.1); border: 1px solid rgba(0,200,100,0.3); color: #00c864; padding: 12px 16px; border-radius: 4px; font-size: 0.88rem; }

/* SUCCESS PAGE */
.success-page { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 120px 32px 80px; text-align: center; }
.success-icon { font-size: 5rem; margin-bottom: 24px; animation: float 3s ease-in-out infinite; }
.success-title { font-family: var(--font-display); font-size: 2rem; letter-spacing: 4px; color: var(--gold); margin-bottom: 16px; }
.success-msg { color: var(--muted); font-size: 1rem; letter-spacing: 1px; margin-bottom: 40px; }

/* ADMIN */
.admin-page { min-height: 100vh; background: var(--bg); padding: 40px 32px; }
.admin-login-wrap { min-height: 100vh; display: flex; align-items: center; justify-content: center; }
.admin-login-box { background: var(--bg3); border: 1px solid var(--border); border-radius: 8px; padding: 48px 40px; width: 100%; max-width: 400px; text-align: center; }
.admin-login-box h2 { font-family: var(--font-display); font-size: 1.5rem; letter-spacing: 4px; color: var(--gold); margin-bottom: 8px; }
.admin-login-subtitle { color: var(--muted); font-size: 0.8rem; letter-spacing: 2px; margin-bottom: 32px; }
.admin-tabs { display: flex; gap: 4px; flex-wrap: wrap; margin-bottom: 32px; border-bottom: 1px solid var(--border); }
.admin-tab { background: none; border: none; border-bottom: 2px solid transparent; color: var(--muted); padding: 12px 20px; cursor: pointer; font-size: 0.8rem; letter-spacing: 1.5px; text-transform: uppercase; font-weight: 600; transition: all 0.2s; margin-bottom: -1px; font-family: var(--font-en); }
.admin-tab.active { color: var(--gold); border-bottom-color: var(--gold); }
.admin-tab:hover { color: var(--gold); }
.admin-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 20px; }
.admin-card { background: var(--bg3); border: 1px solid var(--border); border-radius: 4px; overflow: hidden; }
.admin-card img { width: 100%; height: 150px; object-fit: cover; }
.admin-card-body { padding: 16px; }
.admin-card-name { font-weight: 700; margin-bottom: 6px; font-size: 0.9rem; }
.admin-card-price { font-size: 0.8rem; color: var(--muted); margin-bottom: 12px; }
.admin-card-btns { display: flex; gap: 8px; }
.edit-btn { background: rgba(201,168,76,0.15); border: 1px solid rgba(201,168,76,0.3); color: var(--gold); padding: 6px 14px; cursor: pointer; font-size: 0.78rem; font-weight: 700; border-radius: 2px; transition: all 0.2s; }
.edit-btn:hover { background: rgba(201,168,76,0.25); }
.del-btn { background: rgba(255,68,68,0.1); border: 1px solid rgba(255,68,68,0.3); color: #ff6666; padding: 6px 14px; cursor: pointer; font-size: 0.78rem; font-weight: 700; border-radius: 2px; transition: all 0.2s; }
.del-btn:hover { background: rgba(255,68,68,0.2); }
.toggle-btn { background: rgba(139,47,201,0.15); border: 1px solid rgba(139,47,201,0.3); color: var(--purple2); padding: 6px 14px; cursor: pointer; font-size: 0.78rem; font-weight: 700; border-radius: 2px; transition: all 0.2s; }

/* ORDERS TABLE */
.orders-table { width: 100%; border-collapse: collapse; font-size: 0.85rem; }
.orders-table th { background: var(--bg3); color: var(--muted); font-size: 0.72rem; letter-spacing: 1.5px; text-transform: uppercase; padding: 12px 16px; border-bottom: 1px solid var(--border); text-align: left; }
.orders-table td { padding: 14px 16px; border-bottom: 1px solid rgba(201,168,76,0.08); vertical-align: top; }
.orders-table tr:hover td { background: rgba(201,168,76,0.03); }
.badge-cod { background: rgba(201,168,76,0.15); color: var(--gold); border: 1px solid rgba(201,168,76,0.3); padding: 3px 8px; border-radius: 2px; font-size: 0.72rem; font-weight: 700; }
.badge-prepaid { background: rgba(0,200,100,0.1); color: #00c864; border: 1px solid rgba(0,200,100,0.3); padding: 3px 8px; border-radius: 2px; font-size: 0.72rem; font-weight: 700; }
.badge-digital { background: rgba(139,47,201,0.15); color: var(--purple2); border: 1px solid rgba(139,47,201,0.3); padding: 3px 8px; border-radius: 2px; font-size: 0.72rem; font-weight: 700; }

/* CUSTOMER TABLE */
.customer-row { cursor: pointer; }
.customer-row:hover td { background: rgba(201,168,76,0.05); }
.expand-section { background: var(--bg3); }
.expand-section td { padding: 16px 24px; }
.customer-detail-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.customer-detail-block { background: var(--bg2); border: 1px solid var(--border); border-radius: 4px; padding: 14px; }
.customer-detail-block h5 { font-size: 0.72rem; letter-spacing: 1.5px; color: var(--muted); text-transform: uppercase; margin-bottom: 10px; }
.customer-detail-block p { font-size: 0.82rem; margin-bottom: 4px; }
.customer-detail-block p span { color: var(--muted); }

/* MODAL */
.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.8); z-index: 2000; display: flex; align-items: center; justify-content: center; padding: 20px; }
.modal { background: var(--bg3); border: 1px solid var(--border); border-radius: 8px; padding: 32px; width: 100%; max-width: 600px; max-height: 90vh; overflow-y: auto; }
.modal h3 { font-family: var(--font-display); font-size: 1rem; letter-spacing: 3px; color: var(--gold); margin-bottom: 24px; }
.modal-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 12px; }
.modal-btns { display: flex; gap: 12px; margin-top: 8px; }

/* GIVEAWAY */
.giveaway-admin-card { background: var(--bg3); border: 1px solid var(--border); border-radius: 4px; overflow: hidden; }
.giveaway-admin-card img { width: 100%; height: 140px; object-fit: cover; }
.giveaway-admin-body { padding: 16px; }
.giveaway-active-badge { font-size: 0.72rem; font-weight: 700; letter-spacing: 1px; padding: 4px 10px; border-radius: 2px; display: inline-block; margin-bottom: 10px; }
.giveaway-active-badge.active { background: rgba(0,200,100,0.15); color: #00c864; border: 1px solid rgba(0,200,100,0.3); }
.giveaway-active-badge.inactive { background: rgba(100,100,100,0.15); color: var(--muted); border: 1px solid rgba(100,100,100,0.2); }

/* CAROUSEL */
.carousel-wrap { position: relative; overflow: hidden; border-radius: 4px; border: 1px solid var(--border); height: 360px; }
.carousel-track { display: flex; height: 100%; transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1); }
.carousel-slide { min-width: 100%; position: relative; }
.carousel-slide img { width: 100%; height: 100%; object-fit: cover; }
.carousel-info { position: absolute; bottom: 0; left: 0; right: 0; padding: 24px 32px; background: linear-gradient(transparent, rgba(0,0,0,0.85)); }
.carousel-info h3 { font-family: var(--font-display); font-size: 1.4rem; color: var(--gold2); margin-bottom: 8px; }
.carousel-info p { color: var(--muted); font-size: 0.85rem; margin-bottom: 16px; }
.join-btn { background: linear-gradient(135deg, var(--gold3), var(--gold)); border: none; color: #090909; padding: 10px 24px; cursor: pointer; font-weight: 700; font-size: 0.85rem; letter-spacing: 1px; border-radius: 2px; }
.carousel-arrow { position: absolute; top: 50%; transform: translateY(-50%); background: rgba(0,0,0,0.6); border: 1px solid var(--border); color: var(--gold); width: 40px; height: 40px; cursor: pointer; font-size: 1.4rem; display: flex; align-items: center; justify-content: center; border-radius: 50%; transition: all 0.2s; z-index: 1; }
.carousel-arrow:hover { background: rgba(201,168,76,0.2); }
.carousel-arrow.left { left: 16px; }
.carousel-arrow.right { right: 16px; }
.carousel-dots { display: flex; gap: 8px; justify-content: center; margin-top: 16px; }
.carousel-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--border); cursor: pointer; transition: all 0.2s; }
.carousel-dot.active { background: var(--gold); }

/* FIND FORM */
.find-form { background: var(--bg3); border: 1px solid var(--border); border-radius: 4px; padding: 32px; }
.find-form p { color: var(--muted); margin-bottom: 24px; font-size: 0.9rem; }

/* FOOTER */
footer { background: var(--bg2); border-top: 1px solid var(--border); padding: 60px 32px 32px; }
.footer-grid { display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 40px; max-width: 1280px; margin: 0 auto 40px; }
.footer-logo { font-family: var(--font-display); font-size: 1.4rem; font-weight: 900; color: var(--gold); letter-spacing: 3px; margin-bottom: 16px; }
.footer-tagline { font-size: 0.82rem; color: var(--muted); line-height: 1.7; }
.footer-col h4 { font-family: var(--font-display); font-size: 0.85rem; letter-spacing: 2px; color: var(--gold); margin-bottom: 16px; }
.footer-link { display: block; color: var(--muted); font-size: 0.85rem; margin-bottom: 10px; text-decoration: none; transition: color 0.2s; }
.footer-link:hover { color: var(--gold); }
.footer-bottom { max-width: 1280px; margin: 0 auto; padding-top: 24px; border-top: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; }
.footer-copy { color: var(--muted); font-size: 0.8rem; }
.social-links { display: flex; gap: 12px; }
.social-btn { width: 36px; height: 36px; border: 1px solid var(--border); border-radius: 4px; display: flex; align-items: center; justify-content: center; color: var(--muted); text-decoration: none; font-size: 1rem; transition: all 0.2s; }
.social-btn:hover { border-color: var(--gold); color: var(--gold); }

/* EMAIL LOG */
.email-log-card { background: var(--bg3); border: 1px solid rgba(0,200,100,0.2); border-radius: 4px; padding: 16px; margin-bottom: 12px; }
.email-log-subject { font-weight: 700; color: var(--gold2); font-size: 0.9rem; margin-bottom: 6px; }
.email-log-meta { font-size: 0.72rem; color: var(--muted); margin-bottom: 12px; letter-spacing: 0.5px; }
.email-log-body { font-size: 0.78rem; color: var(--muted); white-space: pre-wrap; background: var(--bg); border: 1px solid var(--border); border-radius: 4px; padding: 12px; max-height: 200px; overflow-y: auto; font-family: monospace; }

@media (max-width: 1024px) {
  .footer-grid { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 900px) {
  .stats-strip { grid-template-columns: repeat(2, 1fr); }
  .detail-grid { grid-template-columns: 1fr; }
}
@media (max-width: 768px) {
  .navbar { padding: 0 16px; }
  .nav-links { display: none; }
  .footer-grid { grid-template-columns: 1fr; }
  .form-grid { grid-template-columns: 1fr; }
  .modal-grid { grid-template-columns: 1fr; }
  .stats-strip { grid-template-columns: repeat(2, 1fr); margin: 0 16px; }
  .payment-methods-grid { grid-template-columns: 1fr; }
  .customer-detail-grid { grid-template-columns: 1fr; }
}
`;

// ─── LOGO / NAV ───────────────────────────────────────────────────────────────
function NavLogo({ onClick }) {
  return (
    <a className="nav-logo" onClick={onClick}>
      <svg width="36" height="36" viewBox="0 0 100 100" fill="none" style={{ borderRadius: "50%", border: "1.5px solid rgba(201,168,76,0.4)", background: "#090909", flexShrink: 0 }}>
        <defs><linearGradient id="ng" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#F5D78E"/><stop offset="100%" stopColor="#8B6914"/></linearGradient></defs>
        <text x="50" y="70" textAnchor="middle" fontSize="72" fontWeight="900" fill="url(#ng)" fontFamily="Orbitron, sans-serif">Z</text>
      </svg>
      ZON<span>IX</span>
    </a>
  );
}

function HeroLogo() {
  return (
    <svg width="160" height="160" viewBox="0 0 200 200" fill="none" style={{ borderRadius: "50%", border: "2px solid rgba(201,168,76,0.35)", background: "#090909" }}>
      <defs>
        <linearGradient id="hg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#F5D78E"/><stop offset="100%" stopColor="#8B6914"/></linearGradient>
        <linearGradient id="pg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#BF5FFF"/><stop offset="100%" stopColor="#4A0080"/></linearGradient>
      </defs>
      <ellipse cx="100" cy="130" rx="55" ry="45" stroke="url(#pg)" strokeWidth="2.5" fill="none" opacity="0.7"/>
      <text x="100" y="145" textAnchor="middle" fontSize="110" fontWeight="900" fill="url(#hg)" fontFamily="Orbitron, sans-serif">Z</text>
    </svg>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar({ page, setPage, lang, setLang, theme, setTheme, cartOpen, setCartOpen }) {
  const { items } = useCart();
  const { user, logout } = useAuth();
  const t = T[lang];
  const count = items.reduce((s, i) => s + i.qty, 0);
  return (
    <nav className="navbar">
      <NavLogo onClick={() => setPage("home")} />
      <div className="nav-links">
        <button className="nav-link" onClick={() => setPage("home")}>{t.nav_home}</button>
        <button className="nav-link" onClick={() => setPage("products")}>{t.nav_products}</button>
      </div>
      <div className="nav-right">
        <button className="icon-btn" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>{theme === "dark" ? "☀️" : "🌙"}</button>
        <button className="icon-btn" onClick={() => setLang(lang === "en" ? "ar" : "en")}>{lang === "en" ? "عربي" : "EN"}</button>
        {user ? (
          <div className="user-pill">
            👤 {user.fullName.split(" ")[0]}
            <button className="logout-x" onClick={logout} title={t.logout}>✕</button>
          </div>
        ) : (
          <button className="icon-btn" onClick={() => setPage("auth")}>{t.login} / {t.signup}</button>
        )}
        <button className="cart-btn" onClick={() => setCartOpen(true)}>
          🛒 {t.cart_title}
          {count > 0 && <span className="cart-badge">{count}</span>}
        </button>
      </div>
    </nav>
  );
}

// ─── AUTH PAGE ────────────────────────────────────────────────────────────────
function AuthPage({ lang, setPage }) {
  const t = T[lang];
  const { login, signup } = useAuth();
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ email: "", password: "", fullName: "", phone: "", confirmPass: "" });
  const [error, setError] = useState("");
  const handle = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = () => {
    setError("");
    if (mode === "login") {
      if (!form.email || !form.password) { setError("Please fill all fields."); return; }
      const r = login(form.email, form.password);
      if (r.ok) setPage("home"); else setError(r.error);
    } else {
      if (!form.email || !form.password || !form.fullName || !form.phone) { setError("Please fill all required fields."); return; }
      if (form.password !== form.confirmPass) { setError("Passwords do not match."); return; }
      if (form.password.length < 6) { setError("Password must be at least 6 characters."); return; }
      const r = signup({ email: form.email, password: form.password, fullName: form.fullName, phone: form.phone });
      if (r.ok) setPage("home"); else setError(r.error);
    }
  };

  return (
    <div className="auth-page" dir={T[lang].dir}>
      <div className="auth-bg" />
      <div className="auth-box">
        <div className="auth-logo">ZON<span>IX</span></div>
        <div className="auth-tagline">EGYPT'S GAMING STORE</div>
        <div className="auth-title">{mode === "login" ? t.login_title : t.signup_title}</div>
        {error && <div className="auth-error">⚠️ {error}</div>}
        {mode === "signup" && (
          <>
            <div className="form-group">
              <label className="form-label">{t.full_name} *</label>
              <input className="form-input" name="fullName" value={form.fullName} onChange={handle} placeholder="Ahmed Mohamed" />
            </div>
            <div className="form-group">
              <label className="form-label">{t.phone} *</label>
              <input className="form-input" name="phone" value={form.phone} onChange={handle} placeholder="01XXXXXXXXX" />
            </div>
          </>
        )}
        <div className="form-group">
          <label className="form-label">{t.email} *</label>
          <input className="form-input" name="email" type="email" value={form.email} onChange={handle} placeholder="you@example.com" />
        </div>
        <div className="form-group">
          <label className="form-label">{t.password} *</label>
          <input className="form-input" name="password" type="password" value={form.password} onChange={handle} placeholder="••••••••" onKeyDown={e => e.key === "Enter" && submit()} />
        </div>
        {mode === "signup" && (
          <div className="form-group">
            <label className="form-label">{t.confirm_pass} *</label>
            <input className="form-input" name="confirmPass" type="password" value={form.confirmPass} onChange={handle} placeholder="••••••••" onKeyDown={e => e.key === "Enter" && submit()} />
          </div>
        )}
        <button className="btn-primary" style={{ clipPath: "none", borderRadius: 2, width: "100%", marginTop: 8 }} onClick={submit}>
          {mode === "login" ? t.login : t.signup}
        </button>
        <div className="auth-switch">
          {mode === "login" ? t.no_account : t.have_account}
          <button onClick={() => { setMode(mode === "login" ? "signup" : "login"); setError(""); }}>
            {mode === "login" ? t.signup : t.login}
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── PAYMENT INFO SECTION ────────────────────────────────────────────────────
function PaymentInfoSection({ lang, isHardware }) {
  return (
    <div className="payment-info-box">
      <div className="payment-info-title">💳 Accepted Payment Methods</div>
      <div className="payment-methods-grid">
        <div className="pm-card">
          <div className="pm-card-icon">📲</div>
          <div className="pm-card-name">Vodafone Cash</div>
          <div className="pm-card-note">01050256606</div>
        </div>
        <div className="pm-card">
          <div className="pm-card-icon">🏦</div>
          <div className="pm-card-name">Instapay</div>
          <div className="pm-card-note"><a href="https://ipn.eg/S/anasgaming/instapay/4KKHpy" target="_blank" rel="noreferrer">ipn.eg/S/anasgaming/instapay/4KKHpy</a></div>
        </div>
        {isHardware && (
          <div className="pm-card cod-only">
            <div className="pm-card-icon">🚚</div>
            <div className="pm-card-name">Cash on Delivery</div>
            <div className="pm-card-note">Pay when your order arrives.</div>
            <div className="pm-cod-label">Hardware Only</div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── CART DRAWER WITH CHECKOUT FORM ──────────────────────────────────────────
function CartDrawer({ open, onClose, lang, onSuccess }) {
  const { items, remove, updateQty, clear, total } = useCart();
  const { user, addOrderToUser } = useAuth();
  const t = T[lang];
  const [payment, setPayment] = useState("instapay");
  const [step, setStep] = useState("cart"); // cart | checkout | confirm
  const [customerInfo, setCustomerInfo] = useState({
    fullName: user?.fullName || "", email: user?.email || "", phone: user?.phone || "",
    address: "", discord: "", whatsapp: "", transactionRef: ""
  });

  useEffect(() => {
    if (user) setCustomerInfo(c => ({ ...c, fullName: user.fullName, email: user.email, phone: user.phone }));
  }, [user]);

  const hasPhysical = items.some(i => PHYSICAL_CATS.includes(i.category));
  const hasDigital  = items.some(i => DIGITAL_CATS.includes(i.category));

  const paymentMethods = [
    ...(hasPhysical ? [{ id: "cod", label: t.cod, note: t.cod_note }] : []),
    { id: "instapay", label: t.instapay, note: "ipn.eg/S/anasgaming/instapay/4KKHpy" },
    { id: "vodafone", label: t.vodafone, note: "01050256606" },
  ];

  const handleCi = (e) => setCustomerInfo(c => ({ ...c, [e.target.name]: e.target.value }));

  const placeOrder = () => {
    const orderId = "ORD-" + Date.now().toString().slice(-6);
    const orderData = {
      orderId, items: [...items], payment, total,
      customer: customerInfo, isLoggedIn: !!user,
      date: new Date().toISOString().slice(0, 10),
      type: hasPhysical ? "hardware" : "digital"
    };
    // Send email notification
    const emailEntry = sendOrderEmail(orderData);
    // Track order on user account
    if (user) addOrderToUser(user.id, { ...orderData, emailEntry });
    clear(); onClose(); setStep("cart");
    onSuccess(orderData);
  };

  const canCheckout = () => {
    if (!customerInfo.fullName || !customerInfo.email || !customerInfo.phone) return false;
    if (hasPhysical && !customerInfo.address) return false;
    if (payment !== "cod" && !customerInfo.transactionRef) return false;
    return true;
  };

  return (
    <>
      <div className={`cart-overlay${open ? " open" : ""}`} onClick={onClose} />
      <div className={`cart-drawer${open ? " open" : ""}`} dir={T[lang].dir}>
        <div className="cart-header">
          <h2>{step === "checkout" ? "Checkout" : t.cart_title}</h2>
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            {step === "checkout" && <button className="close-btn" onClick={() => setStep("cart")}>← Back</button>}
            <button className="close-btn" onClick={onClose}>✕</button>
          </div>
        </div>

        {step === "cart" && (
          <>
            <div className="cart-items">
              {items.length === 0 ? <div className="cart-empty">🛒 {t.cart_empty}</div> : items.map(item => {
                const name = lang === "ar" ? item.nameAr : item.name;
                return (
                  <div className="cart-item" key={item.id}>
                    <img src={item.img} alt={name} />
                    <div className="cart-item-info">
                      <div className="cart-item-name">{name}</div>
                      <div className="cart-item-price">{(item.price * item.qty).toLocaleString()} EGP</div>
                      <div className="cart-qty">
                        <button className="qty-btn" onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                        <span className="qty-val">{item.qty}</span>
                        <button className="qty-btn" onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                        <button className="rm-btn" onClick={() => remove(item.id)}>✕ {t.remove}</button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            {items.length > 0 && (
              <div className="cart-footer">
                <div className="cart-total-row">
                  <span className="cart-total-label">{t.cart_total}</span>
                  <span className="cart-total-val">{total.toLocaleString()} EGP</span>
                </div>
                <button className="checkout-btn" onClick={() => setStep("checkout")}>{t.checkout} →</button>
              </div>
            )}
          </>
        )}

        {step === "checkout" && (
          <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
            <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px" }}>
              {/* CUSTOMER INFO */}
              <div style={{ marginBottom: 24 }}>
                <h4 style={{ fontFamily: "var(--font-display)", fontSize: "0.78rem", letterSpacing: 2, color: "var(--gold2)", marginBottom: 16, textTransform: "uppercase" }}>
                  👤 Customer Information
                </h4>
                <div className="form-group">
                  <label className="form-label">Full Name *</label>
                  <input className="form-input" name="fullName" value={customerInfo.fullName} onChange={handleCi} placeholder="Ahmed Mohamed" />
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address *</label>
                  <input className="form-input" name="email" type="email" value={customerInfo.email} onChange={handleCi} placeholder="you@example.com" />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number *</label>
                  <input className="form-input" name="phone" value={customerInfo.phone} onChange={handleCi} placeholder="01XXXXXXXXX" />
                </div>

                {/* HARDWARE EXTRA FIELDS */}
                {hasPhysical && (
                  <>
                    <div className="checkout-note-box hardware" style={{ marginTop: 12 }}>
                      🔧 <strong>Hardware Order:</strong> Complete shipping address required. Cash on Delivery available, or prepay via Instapay/Vodafone Cash then send proof.
                    </div>
                    <div className="form-group">
                      <label className="form-label">Full Shipping Address * (Building, Street, City)</label>
                      <input className="form-input" name="address" value={customerInfo.address} onChange={handleCi} placeholder="Apt 12, 15 Hassan St, Nasr City, Cairo" />
                    </div>
                  </>
                )}

                {/* DIGITAL EXTRA FIELDS */}
                {hasDigital && (
                  <>
                    <div className="checkout-note-box" style={{ marginTop: 12 }}>
                      ⚡ <strong>Digital Product:</strong> Your key/account will be sent to your email. Prepaid only — send payment proof reference below.
                    </div>
                    <div className="form-group">
                      <label className="form-label">Discord Username (optional)</label>
                      <input className="form-input" name="discord" value={customerInfo.discord} onChange={handleCi} placeholder="YourName#1234" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">WhatsApp Username (optional)</label>
                      <input className="form-input" name="whatsapp" value={customerInfo.whatsapp} onChange={handleCi} placeholder="01XXXXXXXXX" />
                    </div>
                  </>
                )}
              </div>

              {/* PAYMENT */}
              <div>
                <h4 style={{ fontFamily: "var(--font-display)", fontSize: "0.78rem", letterSpacing: 2, color: "var(--gold2)", marginBottom: 16, textTransform: "uppercase" }}>
                  💳 {t.payment_title}
                </h4>
                <div className="payment-options">
                  {paymentMethods.map(pm => (
                    <label key={pm.id} className={`payment-opt${payment === pm.id ? " selected" : ""}`} onClick={() => setPayment(pm.id)}>
                      <input type="radio" name="payment" value={pm.id} checked={payment === pm.id} readOnly />
                      <div>
                        <span className="payment-opt-label">{pm.label}</span>
                        <span className="payment-opt-note">{pm.note}</span>
                      </div>
                    </label>
                  ))}
                </div>

                {payment !== "cod" && (
                  <div className="form-group">
                    <label className="form-label">Transaction Reference / Screenshot Note *</label>
                    <input className="form-input" name="transactionRef" value={customerInfo.transactionRef} onChange={handleCi} placeholder="Paste your transaction ID or reference here" />
                    <p style={{ fontSize: "0.72rem", color: "var(--muted)", marginTop: 4 }}>Complete the transfer first, then enter the reference number above.</p>
                  </div>
                )}
              </div>

              {/* ORDER SUMMARY */}
              <div style={{ marginTop: 20, background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 4, padding: 16 }}>
                <div style={{ fontSize: "0.72rem", color: "var(--muted)", letterSpacing: 1, marginBottom: 10, textTransform: "uppercase" }}>Order Summary</div>
                {items.map(item => (
                  <div key={item.id} style={{ display: "flex", justifyContent: "space-between", fontSize: "0.82rem", marginBottom: 6 }}>
                    <span>{lang === "ar" ? item.nameAr : item.name} ×{item.qty}</span>
                    <span style={{ color: "var(--gold)" }}>{(item.price * item.qty).toLocaleString()} EGP</span>
                  </div>
                ))}
                <div style={{ borderTop: "1px solid var(--border)", marginTop: 10, paddingTop: 10, display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
                  <span>Total</span>
                  <span style={{ color: "var(--gold)", fontFamily: "var(--font-display)" }}>{total.toLocaleString()} EGP</span>
                </div>
              </div>
            </div>

            <div style={{ padding: "16px 24px", borderTop: "1px solid var(--border)" }}>
              {!canCheckout() && <p style={{ fontSize: "0.75rem", color: "var(--muted)", marginBottom: 10, textAlign: "center" }}>⚠️ Fill all required (*) fields to proceed</p>}
              <button className="checkout-btn" onClick={placeOrder} disabled={!canCheckout()} style={{ opacity: canCheckout() ? 1 : 0.5 }}>
                ✅ {t.place_order}
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

// ─── GIVEAWAY CAROUSEL ────────────────────────────────────────────────────────
function GiveawayCarousel({ lang, giveaways }) {
  const [idx, setIdx] = useState(0);
  const t = T[lang];
  const active = giveaways.filter(g => g.active);
  useEffect(() => {
    if (active.length === 0) return;
    const timer = setInterval(() => setIdx(i => (i + 1) % active.length), 4000);
    return () => clearInterval(timer);
  }, [active.length]);
  if (active.length === 0) return null;
  const g = active[idx % active.length];
  return (
    <div className="section">
      <div className="section-title">{t.giveaway_title}</div>
      <div className="section-line" />
      <div className="carousel-wrap">
        <div className="carousel-track" style={{ transform: `translateX(${lang === "ar" ? idx * 100 : -idx * 100}%)` }}>
          {active.map(gw => (
            <div className="carousel-slide" key={gw.id}>
              <img src={gw.img} alt={gw.title} />
              <div className="carousel-info">
                <h3>{lang === "ar" ? gw.titleAr : gw.title}</h3>
                <p>Ends: {gw.ends}</p>
                <button className="join-btn">JOIN NOW →</button>
              </div>
            </div>
          ))}
        </div>
        {active.length > 1 && <>
          <button className="carousel-arrow left" onClick={() => setIdx(i => (i - 1 + active.length) % active.length)}>‹</button>
          <button className="carousel-arrow right" onClick={() => setIdx(i => (i + 1) % active.length)}>›</button>
        </>}
      </div>
      {active.length > 1 && <div className="carousel-dots">{active.map((_, i) => <span key={i} className={`carousel-dot${i === idx ? " active" : ""}`} onClick={() => setIdx(i)} />)}</div>}
    </div>
  );
}

// ─── FIND IT FORM ─────────────────────────────────────────────────────────────
function FindItForm({ lang }) {
  const t = T[lang];
  const [form, setForm] = useState({ name: "", item: "", budget: "" });
  const [sent, setSent] = useState(false);
  const handle = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));
  const submit = () => {
    if (!form.name || !form.item) return;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", item: "", budget: "" });
  };
  return (
    <div className="section" style={{ paddingTop: 0 }}>
      <div className="section-title">{t.find_title}</div>
      <div className="section-line" />
      <div className="find-form">
        <p>{t.find_sub}</p>
        {sent ? <div className="form-success">✅ {t.find_sent}</div> : (
          <>
            <div className="form-grid">
              <div><label className="form-label">{t.find_name}</label><input className="form-input" name="name" value={form.name} onChange={handle} placeholder={t.find_name} /></div>
              <div><label className="form-label">{t.find_budget}</label><input className="form-input" name="budget" value={form.budget} onChange={handle} placeholder="e.g. 5000" type="number" /></div>
            </div>
            <div style={{ marginBottom: 20 }}>
              <label className="form-label">{t.find_item}</label>
              <input className="form-input" name="item" value={form.item} onChange={handle} placeholder={t.find_item} />
            </div>
            <button className="btn-primary" style={{ clipPath: "none", borderRadius: 2 }} onClick={submit}>{t.find_send} →</button>
          </>
        )}
      </div>
    </div>
  );
}

// ─── PRODUCT CARD ─────────────────────────────────────────────────────────────
function ProductCard({ product, lang, onView }) {
  const { add } = useCart();
  const t = T[lang];
  const isDigital = DIGITAL_CATS.includes(product.category);
  const name = lang === "ar" ? product.nameAr : product.name;
  const desc = lang === "ar" ? product.descAr : product.desc;
  const catInfo = ALL_CATS.find(c => c.id === product.category);
  return (
    <div className="product-card">
      <div className="img-wrap" style={{ cursor: "pointer" }} onClick={() => onView(product)}>
        <img src={product.img} alt={name} />
        <span className={`cat-badge ${isDigital ? "digital" : "physical"}`}>{catInfo?.icon} {t[`cat_${product.category}`] || product.category}</span>
        {!product.inStock && <div className="out-badge">{t.out_stock}</div>}
      </div>
      <div className="card-body">
        <h3>{name}</h3>
        <p className="card-desc">{desc}</p>
        <div className="card-footer">
          <span className="price">{product.price.toLocaleString()} EGP</span>
          <button className="add-btn" onClick={() => add(product)} disabled={!product.inStock}>{product.inStock ? t.add_cart : t.out_stock}</button>
        </div>
      </div>
    </div>
  );
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
function HomePage({ lang, setPage, products, giveaways }) {
  const t = T[lang];
  const featured = products.filter(p => p.inStock).slice(0, 6);
  return (
    <>
      <section className="hero">
        <div className="hero-bg" /><div className="hero-grid" />
        <div className="hero-content">
          <div className="hero-logo-wrap"><HeroLogo /></div>
          <h1 className="hero-title">ZONIX</h1>
          <p className="hero-sub">{t.hero_sub}</p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={() => setPage("products")}>{t.hero_cta}</button>
            <button className="btn-outline" onClick={() => document.getElementById("products-section")?.scrollIntoView({ behavior: "smooth" })}>{t.hero_browse}</button>
          </div>
        </div>
      </section>
      <div className="trust-bar">
        {[{ icon: "⚡", label: "Instant Delivery" }, { icon: "🔒", label: "Secure Payment" }, { icon: "💬", label: "WhatsApp Support" }, { icon: "🇪🇬", label: "Egypt-Wide Shipping" }, { icon: "✅", label: "100% Authentic" }].map(b => (
          <div className="trust-item" key={b.label}><div className="trust-icon">{b.icon}</div><div className="trust-label">{b.label}</div></div>
        ))}
      </div>
      <div style={{ padding: "40px 0" }}>
        <div className="stats-strip" style={{ margin: "0 auto", maxWidth: 1280 }}>
          {[{ num: "5,000+", desc: "Happy Customers" }, { num: "500+", desc: "Products" }, { num: "24/7", desc: "Support" }, { num: "99%", desc: "Satisfaction Rate" }].map(s => (
            <div className="stat-item" key={s.desc}><div className="stat-num">{s.num}</div><div className="stat-desc">{s.desc}</div></div>
          ))}
        </div>
      </div>
      <div id="products-section" className="section">
        <div className="section-title">{t.nav_products}</div>
        <div className="section-line" />
        <div className="products-grid">
          {featured.map(p => <ProductCard key={p.id} product={p} lang={lang} onView={() => setPage("products")} />)}
        </div>
        <div style={{ textAlign: "center", marginTop: 32 }}>
          <button className="btn-outline" onClick={() => setPage("products")}>{t.hero_browse} →</button>
        </div>
      </div>
      <div className="section" style={{ paddingTop: 0 }}>
        <div className="section-title">💳 Payment Methods</div>
        <div className="section-line" />
        <PaymentInfoSection lang={lang} isHardware={true} />
      </div>
      <GiveawayCarousel lang={lang} giveaways={giveaways} />
      <FindItForm lang={lang} />
    </>
  );
}

// ─── PRODUCTS PAGE ────────────────────────────────────────────────────────────
function ProductsPage({ lang, products, setDetailProduct, setPage }) {
  const t = T[lang];
  const [filter, setFilter] = useState("all");
  const physicalCats = ["hardware", "station", "accessories", "mice", "monitors"];
  const digitalCats  = ["keys", "games", "subs", "psn", "xbox", "steam"];

  return (
    <div className="section" style={{ paddingTop: 120 }}>
      <div className="section-title">{t.nav_products}</div>
      <div className="section-line" />
      <div className="filter-bar">
        <button className={`filter-btn${filter === "all" ? " active" : ""}`} onClick={() => setFilter("all")}>{t.filter_all}</button>
        <button className={`filter-btn${filter === "__physical__" ? " active" : ""}`} onClick={() => setFilter("__physical__")}>🔧 {t.hardware_label}</button>
        <button className={`filter-btn digital-filter${filter === "__digital__" ? " active" : ""}`} onClick={() => setFilter("__digital__")}>⚡ {t.digital_label}</button>
      </div>

      {(filter === "all" || filter === "__physical__") && (
        <>
          <div className="cat-group-header">
            <span className="cat-group-label physical">🔧 Hardware Products</span>
            <div className="cat-group-line physical" />
          </div>
          <div className="filter-bar" style={{ marginBottom: 20 }}>
            {physicalCats.map(c => (
              <button key={c} className={`filter-btn${filter === c ? " active" : ""}`} onClick={() => setFilter(c)}>
                {ALL_CATS.find(x => x.id === c)?.icon} {t[`cat_${c}`] || c}
              </button>
            ))}
          </div>
          <div className="products-grid">
            {products.filter(p => PHYSICAL_CATS.includes(p.category)).filter(p => filter === "all" || filter === "__physical__" || p.category === filter).map(p => (
              <ProductCard key={p.id} product={p} lang={lang} onView={prod => { setDetailProduct(prod); setPage("detail"); }} />
            ))}
          </div>
          <PaymentInfoSection lang={lang} isHardware={true} />
        </>
      )}

      {PHYSICAL_CATS.includes(filter) && (
        <div className="products-grid">
          {products.filter(p => p.category === filter).map(p => (
            <ProductCard key={p.id} product={p} lang={lang} onView={prod => { setDetailProduct(prod); setPage("detail"); }} />
          ))}
          <PaymentInfoSection lang={lang} isHardware={true} />
        </div>
      )}

      {(filter === "all" || filter === "__digital__") && (
        <>
          <div className="cat-group-header" style={{ marginTop: filter === "all" ? 40 : 0 }}>
            <span className="cat-group-label digital">⚡ Digital Products</span>
            <div className="cat-group-line digital" />
          </div>
          <div className="filter-bar" style={{ marginBottom: 20 }}>
            {digitalCats.map(c => (
              <button key={c} className={`filter-btn digital-filter${filter === c ? " active" : ""}`} onClick={() => setFilter(c)}>
                {ALL_CATS.find(x => x.id === c)?.icon} {t[`cat_${c}`] || c}
              </button>
            ))}
          </div>
          <div className="products-grid">
            {products.filter(p => DIGITAL_CATS.includes(p.category)).filter(p => filter === "all" || filter === "__digital__" || p.category === filter).map(p => (
              <ProductCard key={p.id} product={p} lang={lang} onView={prod => { setDetailProduct(prod); setPage("detail"); }} />
            ))}
          </div>
          <PaymentInfoSection lang={lang} isHardware={false} />
        </>
      )}

      {DIGITAL_CATS.includes(filter) && (
        <div className="products-grid">
          {products.filter(p => p.category === filter).map(p => (
            <ProductCard key={p.id} product={p} lang={lang} onView={prod => { setDetailProduct(prod); setPage("detail"); }} />
          ))}
          <PaymentInfoSection lang={lang} isHardware={false} />
        </div>
      )}
    </div>
  );
}

// ─── PRODUCT DETAIL ───────────────────────────────────────────────────────────
function ProductDetailPage({ product, lang, setPage }) {
  const { add } = useCart();
  const t = T[lang];
  if (!product) return null;
  const name = lang === "ar" ? product.nameAr : product.name;
  const desc = lang === "ar" ? product.descAr : product.desc;
  const isDigital = DIGITAL_CATS.includes(product.category);
  const catInfo = ALL_CATS.find(c => c.id === product.category);
  return (
    <div className="detail-page">
      <button className="back-link" onClick={() => setPage("products")}>← {t.nav_products}</button>
      <div className="detail-grid">
        <div className="detail-img"><img src={product.img} alt={name} /></div>
        <div className="detail-info">
          <span className={`cat-badge ${isDigital ? "digital" : "physical"}`} style={{ position: "static", display: "inline-block" }}>{catInfo?.icon} {t[`cat_${product.category}`] || product.category}</span>
          <h1 className="detail-name">{name}</h1>
          <p className="detail-desc">{desc}</p>
          <div className="detail-price">{product.price.toLocaleString()} EGP</div>
          <button className="btn-primary" style={{ clipPath: "none", borderRadius: 2 }} onClick={() => add(product)} disabled={!product.inStock}>{product.inStock ? `🛒 ${t.add_cart}` : t.out_stock}</button>
          <PaymentInfoSection lang={lang} isHardware={!isDigital} />
        </div>
      </div>
    </div>
  );
}

// ─── SUCCESS PAGE ─────────────────────────────────────────────────────────────
function SuccessPage({ lang, setPage, order }) {
  const t = T[lang];
  return (
    <div className="success-page">
      <div className="success-icon">🎮</div>
      <h1 className="success-title">{t.success_title}</h1>
      <p className="success-msg">{t.success_msg}</p>
      {order && (
        <div style={{ background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 4, padding: 24, marginBottom: 32, maxWidth: 480, width: "100%", textAlign: "left" }}>
          <div style={{ color: "var(--muted)", fontSize: "0.8rem", letterSpacing: 1, marginBottom: 12, textTransform: "uppercase" }}>Order #{order.orderId}</div>
          <div style={{ marginBottom: 16, fontSize: "0.85rem" }}>
            <div>👤 {order.customer.fullName}</div>
            <div>📧 {order.customer.email}</div>
            <div>📱 {order.customer.phone}</div>
            {order.customer.address && <div>📍 {order.customer.address}</div>}
          </div>
          {order.items.map(item => (
            <div key={item.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: "0.88rem" }}>
              <span>{lang === "ar" ? item.nameAr : item.name} ×{item.qty}</span>
              <span style={{ color: "var(--gold)" }}>{(item.price * item.qty).toLocaleString()} EGP</span>
            </div>
          ))}
          <div style={{ borderTop: "1px solid var(--border)", marginTop: 12, paddingTop: 12, display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
            <span>Total</span>
            <span style={{ color: "var(--gold)", fontFamily: "var(--font-display)" }}>{order.total.toLocaleString()} EGP</span>
          </div>
          <div style={{ marginTop: 12, color: "var(--purple2)", fontSize: "0.85rem" }}>Payment: {order.payment.toUpperCase()}</div>
          <div style={{ marginTop: 8, color: "var(--muted)", fontSize: "0.75rem" }}>📧 Order confirmation sent to: gameszonix@gmail.com</div>
        </div>
      )}
      <button className="btn-primary" style={{ clipPath: "none", borderRadius: 2 }} onClick={() => setPage("home")}>{t.back_home}</button>
    </div>
  );
}

// ─── ADMIN PANEL ──────────────────────────────────────────────────────────────
const ADMIN_PASS = "zonix2024";

function AdminPanel({ lang, products, setProducts, giveaways, setGiveaways, allOrders, allUsers }) {
  const t = T[lang];
  const [auth, setAuth]   = useState(false);
  const [pass, setPass]   = useState("");
  const [err, setErr]     = useState(false);
  const [tab, setTab]     = useState("products");
  const [modal, setModal] = useState(null);
  const [form, setForm]   = useState({});
  const [expandedCustomer, setExpandedCustomer] = useState(null);
  const [expandedEmail, setExpandedEmail] = useState(null);

  const login = () => { if (pass === ADMIN_PASS) { setAuth(true); setErr(false); } else setErr(true); };
  const openAdd  = () => { setForm({ name: "", nameAr: "", price: "", category: "hardware", desc: "", descAr: "", img: "", inStock: true }); setModal("add"); };
  const openEdit = (p) => { setForm({ ...p }); setModal("edit"); };
  const del = (id) => setProducts(ps => ps.filter(p => p.id !== id));
  const saveProduct = () => {
    if (modal === "add") setProducts(ps => [...ps, { ...form, id: Date.now(), price: Number(form.price) }]);
    else setProducts(ps => ps.map(p => p.id === form.id ? { ...form, price: Number(form.price) } : p));
    setModal(null);
  };
  const openAddGiveaway  = () => { setForm({ title: "", titleAr: "", ends: "", img: "", active: false }); setModal("add-giveaway"); };
  const openEditGiveaway = (g) => { setForm({ ...g }); setModal("edit-giveaway"); };
  const delGiveaway  = (id) => setGiveaways(gs => gs.filter(g => g.id !== id));
  const toggleActive = (id) => setGiveaways(gs => gs.map(g => g.id === id ? { ...g, active: !g.active } : g));
  const saveGiveaway = () => {
    if (modal === "add-giveaway") setGiveaways(gs => [...gs, { ...form, id: Date.now() }]);
    else setGiveaways(gs => gs.map(g => g.id === form.id ? { ...form } : g));
    setModal(null);
  };

  if (!auth) return (
    <div className="admin-page">
      <div className="admin-login-wrap">
        <div className="admin-login-box">
          <h2>{t.admin_title}</h2>
          <div className="admin-login-subtitle">🔒 Secure Access Portal</div>
          <input className="form-input" type="password" placeholder={t.admin_pass} value={pass}
            onChange={e => setPass(e.target.value)} onKeyDown={e => e.key === "Enter" && login()}
            style={{ marginBottom: 12 }} />
          {err && <div style={{ color: "#ff4444", fontSize: "0.85rem", marginBottom: 12 }}>{t.admin_wrong}</div>}
          <button className="btn-primary" style={{ clipPath: "none", borderRadius: 2, width: "100%" }} onClick={login}>{t.admin_login}</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="admin-page">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
        <div>
          <div className="section-title">{t.admin_title}</div>
          <div className="section-line" style={{ marginBottom: 0 }} />
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {tab === "products"  && <button className="btn-primary" style={{ clipPath: "none", borderRadius: 2 }} onClick={openAdd}>+ {t.add_product}</button>}
          {tab === "giveaways" && <button className="btn-primary" style={{ clipPath: "none", borderRadius: 2 }} onClick={openAddGiveaway}>+ {t.add_giveaway}</button>}
        </div>
      </div>

      <div className="admin-tabs">
        {["products", "giveaways", "orders", "customers", "emails"].map(tabId => (
          <button key={tabId} className={`admin-tab${tab === tabId ? " active" : ""}`} onClick={() => setTab(tabId)}>
            {{ products: "📦 " + t.nav_products, giveaways: "🎁 " + t.giveaways_tab, orders: "📋 " + t.orders_title, customers: "👥 " + t.customers_tab, emails: "📧 Emails Sent" }[tabId]}
          </button>
        ))}
      </div>

      {/* PRODUCTS TAB */}
      {tab === "products" && (
        <div className="admin-grid">
          {products.map(p => (
            <div className="admin-card" key={p.id}>
              <img src={p.img} alt={p.name} />
              <div className="admin-card-body">
                <div className="admin-card-name">{p.name}</div>
                <div className="admin-card-price">{Number(p.price).toLocaleString()} EGP — {p.inStock ? "✅ In Stock" : "❌ Out"} — {T.en[`cat_${p.category}`] || p.category}</div>
                <div className="admin-card-btns">
                  <button className="edit-btn" onClick={() => openEdit(p)}>{t.edit}</button>
                  <button className="del-btn" onClick={() => del(p.id)}>{t.delete}</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* GIVEAWAYS TAB */}
      {tab === "giveaways" && (
        <div className="admin-grid">
          {giveaways.map(g => (
            <div className="giveaway-admin-card" key={g.id}>
              <img src={g.img} alt={g.title} />
              <div className="giveaway-admin-body">
                <div className={`giveaway-active-badge ${g.active ? "active" : "inactive"}`}>{g.active ? "🟢 LIVE ON SITE" : "⚫ HIDDEN"}</div>
                <div className="admin-card-name">{g.title}</div>
                <div style={{ color: "var(--muted)", fontSize: "0.8rem", marginBottom: 12 }}>Ends: {g.ends}</div>
                <div className="admin-card-btns" style={{ flexWrap: "wrap", gap: 6 }}>
                  <button className="toggle-btn" onClick={() => toggleActive(g.id)}>{g.active ? "Hide" : "Go Live"}</button>
                  <button className="edit-btn" onClick={() => openEditGiveaway(g)}>{t.edit}</button>
                  <button className="del-btn" onClick={() => delGiveaway(g.id)}>{t.delete}</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ORDERS TAB */}
      {tab === "orders" && (
        <div style={{ overflowX: "auto" }}>
          {allOrders.length === 0 && <div style={{ color: "var(--muted)", padding: 40, textAlign: "center" }}>No orders yet. Orders will appear here when customers checkout.</div>}
          {allOrders.length > 0 && (
            <table className="orders-table">
              <thead>
                <tr>
                  <th>Order ID</th><th>Date</th><th>Customer</th><th>Email</th><th>Phone</th>
                  <th>Address</th><th>Items</th><th>Total</th><th>Payment</th><th>Ref</th><th>Type</th>
                </tr>
              </thead>
              <tbody>
                {allOrders.map(o => (
                  <tr key={o.orderId}>
                    <td style={{ color: "var(--gold)", fontFamily: "var(--font-display)", fontSize: "0.78rem" }}>{o.orderId}</td>
                    <td style={{ color: "var(--muted)", fontSize: "0.78rem" }}>{o.date}</td>
                    <td style={{ fontWeight: 700 }}>{o.customer.fullName}</td>
                    <td style={{ color: "var(--muted)", fontSize: "0.78rem" }}>{o.customer.email}</td>
                    <td style={{ fontSize: "0.82rem" }}>{o.customer.phone}</td>
                    <td style={{ fontSize: "0.78rem", color: "var(--muted)", maxWidth: 140 }}>{o.customer.address || "—"}</td>
                    <td style={{ fontSize: "0.78rem" }}>{o.items.map(i => `${i.name} ×${i.qty}`).join(", ")}</td>
                    <td style={{ color: "var(--gold)", fontFamily: "var(--font-display)", fontWeight: 700 }}>{o.total.toLocaleString()} EGP</td>
                    <td><span className={o.payment === "cod" ? "badge-cod" : "badge-prepaid"}>{o.payment.toUpperCase()}</span></td>
                    <td style={{ fontSize: "0.75rem", color: "var(--muted)" }}>{o.customer.transactionRef || "—"}</td>
                    <td><span className={o.type === "digital" ? "badge-digital" : "badge-cod"}>{o.type}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* CUSTOMERS TAB */}
      {tab === "customers" && (
        <div style={{ overflowX: "auto" }}>
          <table className="orders-table">
            <thead>
              <tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Joined</th><th>Password</th><th>Orders</th><th>Details</th></tr>
            </thead>
            <tbody>
              {allUsers.map(u => (
                <>
                  <tr key={u.id} className="customer-row">
                    <td style={{ color: "var(--muted)", fontSize: "0.75rem" }}>{u.id}</td>
                    <td style={{ fontWeight: 700 }}>{u.fullName}</td>
                    <td style={{ color: "var(--purple2)", fontSize: "0.82rem" }}>{u.email}</td>
                    <td>{u.phone}</td>
                    <td style={{ color: "var(--muted)", fontSize: "0.78rem" }}>{u.createdAt}</td>
                    <td><span style={{ fontFamily: "monospace", fontSize: "0.75rem", background: "var(--bg2)", padding: "2px 8px", borderRadius: 2 }}>{u.password}</span></td>
                    <td><span style={{ color: "var(--gold)", fontWeight: 700 }}>{u.orders?.length || 0}</span></td>
                    <td>
                      <button className="edit-btn" style={{ fontSize: "0.72rem" }} onClick={() => setExpandedCustomer(expandedCustomer === u.id ? null : u.id)}>
                        {expandedCustomer === u.id ? "▲ Hide" : "▼ Show"}
                      </button>
                    </td>
                  </tr>
                  {expandedCustomer === u.id && u.orders?.length > 0 && (
                    <tr className="expand-section">
                      <td colSpan={8}>
                        <div style={{ fontFamily: "var(--font-display)", fontSize: "0.72rem", letterSpacing: 1.5, color: "var(--gold)", marginBottom: 12 }}>ORDER HISTORY</div>
                        {u.orders.map(o => (
                          <div key={o.orderId} style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 4, padding: 12, marginBottom: 8, fontSize: "0.82rem" }}>
                            <span style={{ color: "var(--gold)", marginRight: 12, fontFamily: "var(--font-display)" }}>{o.orderId}</span>
                            <span style={{ marginRight: 12 }}>{o.date}</span>
                            <span style={{ color: "var(--gold)", fontWeight: 700 }}>{o.total.toLocaleString()} EGP</span>
                            <span style={{ marginLeft: 12, color: "var(--muted)" }}>{o.payment.toUpperCase()}</span>
                            {o.customer.address && <span style={{ marginLeft: 12, color: "var(--muted)", fontSize: "0.75rem" }}>📍 {o.customer.address}</span>}
                          </div>
                        ))}
                      </td>
                    </tr>
                  )}
                  {expandedCustomer === u.id && (!u.orders || u.orders.length === 0) && (
                    <tr className="expand-section"><td colSpan={8} style={{ color: "var(--muted)", fontSize: "0.82rem" }}>No orders yet.</td></tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* EMAILS SENT TAB */}
      {tab === "emails" && (
        <div>
          <div style={{ color: "var(--muted)", fontSize: "0.8rem", marginBottom: 20, background: "var(--bg3)", border: "1px solid var(--border)", padding: "12px 16px", borderRadius: 4 }}>
            📧 Emails are automatically sent to <strong style={{ color: "var(--gold)" }}>gameszonix@gmail.com</strong> and <strong style={{ color: "var(--gold)" }}>sllew541@gmail.com</strong> when an order is placed. In a production environment with EmailJS or a server, these would be delivered directly. Below is a log of all emails queued.
          </div>
          {EMAIL_LOG.length === 0 && <div style={{ color: "var(--muted)", padding: 40, textAlign: "center" }}>No emails sent yet. Place an order to see logs here.</div>}
          {EMAIL_LOG.map((e, i) => (
            <div className="email-log-card" key={i}>
              <div className="email-log-subject">📧 {e.subject}</div>
              <div className="email-log-meta">To: {e.to.join(", ")} · Sent: {new Date(e.sentAt).toLocaleString()}</div>
              <button className="edit-btn" style={{ marginBottom: 8, fontSize: "0.72rem" }} onClick={() => setExpandedEmail(expandedEmail === i ? null : i)}>
                {expandedEmail === i ? "▲ Hide Email Body" : "▼ View Email Body"}
              </button>
              {expandedEmail === i && <div className="email-log-body">{e.body}</div>}
            </div>
          ))}
        </div>
      )}

      {/* PRODUCT MODAL */}
      {(modal === "add" || modal === "edit") && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h3>{modal === "add" ? t.add_product : t.edit}</h3>
            <div className="modal-grid">
              <div><label className="form-label">{t.prod_name} (EN)</label><input className="form-input" value={form.name || ""} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} /></div>
              <div><label className="form-label">{t.prod_name} (AR)</label><input className="form-input" value={form.nameAr || ""} onChange={e => setForm(f => ({ ...f, nameAr: e.target.value }))} dir="rtl" /></div>
              <div><label className="form-label">{t.prod_price}</label><input className="form-input" type="number" value={form.price || ""} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} /></div>
              <div>
                <label className="form-label">{t.prod_cat}</label>
                <select className="form-input" value={form.category || "hardware"} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                  {ALL_CATS.map(c => <option key={c.id} value={c.id}>{c.icon} {T.en[`cat_${c.id}`] || c.id} ({c.group})</option>)}
                </select>
              </div>
            </div>
            <div style={{ marginBottom: 12 }}><label className="form-label">{t.prod_desc} (EN)</label><input className="form-input" value={form.desc || ""} onChange={e => setForm(f => ({ ...f, desc: e.target.value }))} /></div>
            <div style={{ marginBottom: 12 }}><label className="form-label">{t.prod_desc} (AR)</label><input className="form-input" value={form.descAr || ""} onChange={e => setForm(f => ({ ...f, descAr: e.target.value }))} dir="rtl" /></div>
            <div style={{ marginBottom: 12 }}><label className="form-label">{t.prod_img}</label><input className="form-input" value={form.img || ""} onChange={e => setForm(f => ({ ...f, img: e.target.value }))} placeholder="https://..." /></div>
            <label className="form-check" style={{ marginBottom: 20 }}>
              <input type="checkbox" checked={!!form.inStock} onChange={e => setForm(f => ({ ...f, inStock: e.target.checked }))} />
              {t.prod_stock}
            </label>
            <div className="modal-btns">
              <button className="btn-primary" style={{ clipPath: "none", borderRadius: 2, flex: 1 }} onClick={saveProduct}>{t.save}</button>
              <button className="btn-outline" style={{ clipPath: "none", borderRadius: 2, flex: 1 }} onClick={() => setModal(null)}>{t.cancel}</button>
            </div>
          </div>
        </div>
      )}

      {/* GIVEAWAY MODAL */}
      {(modal === "add-giveaway" || modal === "edit-giveaway") && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h3>{modal === "add-giveaway" ? t.add_giveaway : "Edit Giveaway"}</h3>
            <div style={{ marginBottom: 12 }}><label className="form-label">{t.give_title} (EN)</label><input className="form-input" value={form.title || ""} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} /></div>
            <div style={{ marginBottom: 12 }}><label className="form-label">{t.give_title_ar}</label><input className="form-input" value={form.titleAr || ""} onChange={e => setForm(f => ({ ...f, titleAr: e.target.value }))} dir="rtl" /></div>
            <div style={{ marginBottom: 12 }}><label className="form-label">{t.give_ends}</label><input className="form-input" value={form.ends || ""} onChange={e => setForm(f => ({ ...f, ends: e.target.value }))} placeholder="e.g. June 1, 2025" /></div>
            <div style={{ marginBottom: 20 }}><label className="form-label">{t.give_img}</label><input className="form-input" value={form.img || ""} onChange={e => setForm(f => ({ ...f, img: e.target.value }))} placeholder="https://..." /></div>
            <label className="form-check" style={{ marginBottom: 20 }}>
              <input type="checkbox" checked={!!form.active} onChange={e => setForm(f => ({ ...f, active: e.target.checked }))} />
              {t.give_active}
            </label>
            <div className="modal-btns">
              <button className="btn-primary" style={{ clipPath: "none", borderRadius: 2, flex: 1 }} onClick={saveGiveaway}>{t.save}</button>
              <button className="btn-outline" style={{ clipPath: "none", borderRadius: 2, flex: 1 }} onClick={() => setModal(null)}>{t.cancel}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer({ lang }) {
  const t = T[lang];
  return (
    <footer>
      <div className="footer-grid">
        <div>
          <div className="footer-logo">ZONIX</div>
          <p className="footer-tagline">Egypt's premier destination for gaming hardware, digital keys, and accessories. Premium quality. Fast delivery.</p>
          <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 6 }}>
            <span style={{ fontSize: "0.78rem", color: "var(--muted)", letterSpacing: 1 }}>📲 Vodafone Cash: 01050256606</span>
            <span style={{ fontSize: "0.78rem", color: "var(--muted)", letterSpacing: 1 }}>🏦 Instapay: ipn.eg/S/anasgaming/instapay/4KKHpy</span>
          </div>
        </div>
        <div className="footer-col">
          <h4>NAVIGATE</h4>
          <span className="footer-link" style={{ cursor: "pointer" }}>{t.nav_home}</span>
          <span className="footer-link" style={{ cursor: "pointer" }}>{t.nav_products}</span>
        </div>
        <div className="footer-col">
          <h4>CATEGORIES</h4>
          <span className="footer-link">🔧 Hardware</span>
          <span className="footer-link">🎮 Gaming Stations</span>
          <span className="footer-link">🎧 Accessories</span>
          <span className="footer-link">⚡ Digital Keys</span>
          <span className="footer-link">⭐ Subscriptions</span>
        </div>
        <div className="footer-col">
          <h4>{t.footer_contact}</h4>
          <a className="footer-link" href="https://wa.me/201050256606" target="_blank" rel="noreferrer">📱 WhatsApp: 01050256606</a>
          <a className="footer-link" href="tel:01130536922">📞 01130536922</a>
          <a className="footer-link" href="mailto:gameszonix@gmail.com">✉️ gameszonix@gmail.com</a>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-copy">© 2025 ZONIX. All rights reserved. Crafted in Egypt 🇪🇬</div>
        <div className="social-links">
          <a className="social-btn" href="https://wa.me/201050256606" target="_blank" rel="noreferrer">💬</a>
          <a className="social-btn" href="mailto:gameszonix@gmail.com">✉️</a>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [page, setPage]           = useState("home");
  const [lang, setLang]           = useState("en");
  const [theme, setTheme]         = useState("dark");
  const [cartOpen, setCartOpen]   = useState(false);
  const [detailProduct, setDetailProduct] = useState(null);
  const [products, setProducts]   = useState(INITIAL_PRODUCTS);
  const [giveaways, setGiveaways] = useState(INITIAL_GIVEAWAYS);
  const [order, setOrder]         = useState(null);
  const [allOrders, setAllOrders] = useState([]);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.setAttribute("dir", T[lang].dir);
  }, [theme, lang]);

  const isAdmin = page === "access-portal";

  return (
    <AuthProvider>
      <AuthConsumerApp
        page={page} setPage={setPage} lang={lang} setLang={setLang}
        theme={theme} setTheme={setTheme} cartOpen={cartOpen} setCartOpen={setCartOpen}
        detailProduct={detailProduct} setDetailProduct={setDetailProduct}
        products={products} setProducts={setProducts}
        giveaways={giveaways} setGiveaways={setGiveaways}
        order={order} setOrder={setOrder} isAdmin={isAdmin}
        allOrders={allOrders} setAllOrders={setAllOrders}
      />
    </AuthProvider>
  );
}

function AuthConsumerApp({ page, setPage, lang, setLang, theme, setTheme, cartOpen, setCartOpen,
  detailProduct, setDetailProduct, products, setProducts, giveaways, setGiveaways,
  order, setOrder, isAdmin, allOrders, setAllOrders }) {
  const { users } = useAuth();

  const handleSuccess = (ord) => {
    setAllOrders(prev => [ord, ...prev]);
    setOrder(ord);
    setPage("success");
  };

  return (
    <CartProvider>
      <style>{styles}</style>
      {!isAdmin && page !== "auth" && (
        <Navbar page={page} setPage={setPage} lang={lang} setLang={setLang}
          theme={theme} setTheme={setTheme} cartOpen={cartOpen} setCartOpen={setCartOpen} />
      )}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} lang={lang} onSuccess={handleSuccess} />

      <main>
        {page === "home"     && <HomePage lang={lang} setPage={setPage} products={products} giveaways={giveaways} />}
        {page === "products" && <ProductsPage lang={lang} products={products} setDetailProduct={setDetailProduct} setPage={setPage} />}
        {page === "detail"   && <ProductDetailPage product={detailProduct} lang={lang} setPage={setPage} />}
        {page === "success"  && <SuccessPage lang={lang} setPage={setPage} order={order} />}
        {page === "auth"     && <AuthPage lang={lang} setPage={setPage} />}
        {isAdmin && <AdminPanel lang={lang} products={products} setProducts={setProducts} giveaways={giveaways} setGiveaways={setGiveaways} allOrders={allOrders} allUsers={users} />}
      </main>

      {page !== "success" && !isAdmin && page !== "auth" && <Footer lang={lang} />}

      {/* Hidden admin trigger: double-click bottom-right corner */}
      {page !== "success" && !isAdmin && (
        <div style={{ position: "fixed", bottom: 8, right: 8, width: 20, height: 20, opacity: 0, cursor: "default", zIndex: 9999 }}
          onDoubleClick={() => setPage("access-portal")} title="" />
      )}
    </CartProvider>
  );
}
